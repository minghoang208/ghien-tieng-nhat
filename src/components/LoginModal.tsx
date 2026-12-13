import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  X,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  LogOut,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  Copy,
  Check,
  UserPlus,
  LogIn,
} from "lucide-react";
import { AuthSession, LearnerProfile } from "../types";
import { getEffectiveCurrentStreak } from "../data/badgesData";
import { PinAuthError, PinAuthMode } from "../utils/cloudSync";
import {
  NICKNAME_MAX_LENGTH,
  NICKNAME_MIN_LENGTH,
  isValidPin4,
  sanitizeCaptchaInput,
  sanitizePin4,
  sanitizePinNickname,
} from "../utils/security";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: AuthSession | null;
  profile: LearnerProfile;
  onPinLogin: (
    nickname: string,
    pin4: string,
    mode: PinAuthMode,
    isSwitchingAccount: boolean
  ) => Promise<{ isReturningUser: boolean }>;
  onSignOut: () => void;
}

interface SavedRecoveryInfo {
  nickname: string;
  pin4: string;
  mode: PinAuthMode;
}

const CAPTCHA_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateCaptchaCode(length = 4): string {
  const bytes = new Uint8Array(length);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes)
    .map((b) => CAPTCHA_ALPHABET[b % CAPTCHA_ALPHABET.length])
    .join("");
}

function drawCaptchaToCanvas(canvas: HTMLCanvasElement, code: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#F1F5F9");
  bg.addColorStop(0.5, "#EEF2FF");
  bg.addColorStop(1, "#FFF1F2");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const curveColors = ["#94A3B8", "#818CF8", "#FB7185", "#38BDF8"];
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = curveColors[i % curveColors.length];
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, Math.random() * h);
    ctx.bezierCurveTo(
      w * 0.3,
      Math.random() * h,
      w * 0.7,
      Math.random() * h,
      w,
      Math.random() * h
    );
    ctx.stroke();
  }

  for (let i = 0; i < 36; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#64748B" : "#6366F1";
    ctx.globalAlpha = 0.2;
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  const charColors = ["#0F172A", "#1E3A8A", "#9F1239", "#065F46"];
  const step = (w - 24) / code.length;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const x = 16 + i * step + step * 0.35;
    const y = h * 0.56 + (Math.random() * 6 - 3);
    const angle = (Math.random() - 0.5) * 0.38;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = `900 ${24 + Math.floor(Math.random() * 4)}px "Plus Jakarta Sans", monospace`;
    ctx.fillStyle = charColors[i % charColors.length];
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
}

async function copyRecoveryText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== "undefined") {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  session,
  profile,
  onPinLogin,
  onSignOut,
}) => {
  const [authMode, setAuthMode] = useState<PinAuthMode>("register");
  const [nickname, setNickname] = useState("");
  const [pinDigits, setPinDigits] = useState<[string, string, string, string]>([
    "",
    "",
    "",
    "",
  ]);
  const [showPin, setShowPin] = useState(true);
  const [captchaCode, setCaptchaCode] = useState<string>(() =>
    generateCaptchaCode()
  );
  const [captchaInput, setCaptchaInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [suggestLoginTab, setSuggestLoginTab] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [switchingAccount, setSwitchingAccount] = useState(false);
  const [savedRecoveryInfo, setSavedRecoveryInfo] =
    useState<SavedRecoveryInfo | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pinInputRefs = useRef<Array<HTMLInputElement | null>>([
    null,
    null,
    null,
    null,
  ]);

  const refreshCaptcha = useCallback(() => {
    const nextCode = generateCaptchaCode();
    setCaptchaCode(nextCode);
    setCaptchaInput("");
  }, []);

  const wasOpenRef = useRef(false);

  useEffect(() => {
    const justOpened = isOpen && !wasOpenRef.current;
    wasOpenRef.current = isOpen;

    if (justOpened) {
      setErrorMsg(null);
      setSuggestLoginTab(false);
      setSwitchingAccount(false);
      setSavedRecoveryInfo(null);
      setCopyStatus("idle");
      setAuthMode(session ? "login" : "register");
      refreshCaptcha();
    }
  }, [isOpen, refreshCaptcha, session]);

  useEffect(() => {
    if (isOpen && canvasRef.current && !savedRecoveryInfo) {
      drawCaptchaToCanvas(canvasRef.current, captchaCode);
    }
  }, [isOpen, captchaCode, switchingAccount, session, savedRecoveryInfo, authMode]);

  if (!isOpen) return null;

  const showLoginForm = (!session || switchingAccount) && !savedRecoveryInfo;
  const effectiveStreak = getEffectiveCurrentStreak(profile);

  const handleCloseModal = () => {
    setSavedRecoveryInfo(null);
    setCopyStatus("idle");
    onClose();
  };

  const handleSwitchTab = (nextMode: PinAuthMode) => {
    setAuthMode(nextMode);
    setErrorMsg(null);
    setSuggestLoginTab(false);
  };

  const handlePinChange = (index: number, rawVal: string) => {
    const digitsOnly = rawVal.replace(/\D/g, "");
    if (!digitsOnly) {
      const next = [...pinDigits] as [string, string, string, string];
      next[index] = "";
      setPinDigits(next);
      return;
    }

    // Handle paste of up to 4 digits
    if (digitsOnly.length > 1) {
      const next = [...pinDigits] as [string, string, string, string];
      for (let i = 0; i < 4 && index + i < 4; i++) {
        if (digitsOnly[i]) {
          next[index + i] = digitsOnly[i];
        }
      }
      setPinDigits(next);
      const focusIdx = Math.min(3, index + digitsOnly.length);
      pinInputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...pinDigits] as [string, string, string, string];
    next[index] = digitsOnly[0];
    setPinDigits(next);
    if (index < 3) {
      pinInputRefs.current[index + 1]?.focus();
    }
  };

  const handlePinKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !pinDigits[index] && index > 0) {
      pinInputRefs.current[index - 1]?.focus();
    }
  };

  const handleCopyRecovery = async () => {
    if (!savedRecoveryInfo) return;
    const text = `Biệt danh: ${savedRecoveryInfo.nickname} | PIN: ${savedRecoveryInfo.pin4}`;
    const ok = await copyRecoveryText(text);
    setCopyStatus(ok ? "copied" : "error");
    window.setTimeout(() => setCopyStatus("idle"), 2800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuggestLoginTab(false);

    const cleanedName = sanitizePinNickname(nickname, NICKNAME_MAX_LENGTH);
    if (
      cleanedName.length < NICKNAME_MIN_LENGTH ||
      cleanedName.length > NICKNAME_MAX_LENGTH
    ) {
      setErrorMsg(
        "Biệt danh cần từ 2 đến 24 ký tự chữ không dấu hoặc số (VD: SHINCHAN, MOCHI99)."
      );
      return;
    }

    const pin4 = sanitizePin4(pinDigits.join(""));
    if (!isValidPin4(pin4)) {
      setErrorMsg("Vui lòng nhập đủ 4 chữ số cho mã PIN cá nhân.");
      return;
    }

    if (sanitizeCaptchaInput(captchaInput, 4) !== captchaCode) {
      setErrorMsg(
        "Mã xác nhận chống robot chưa khớp. Vui lòng nhập lại mã mới."
      );
      refreshCaptcha();
      return;
    }

    setSubmitting(true);
    try {
      await onPinLogin(cleanedName, pin4, authMode, switchingAccount);
      setSavedRecoveryInfo({
        nickname: cleanedName,
        pin4,
        mode: authMode,
      });
      setSwitchingAccount(false);
      setNickname("");
      setPinDigits(["", "", "", ""]);
      setCaptchaInput("");
    } catch (err) {
      if (err instanceof PinAuthError) {
        setErrorMsg(err.message);
        setSuggestLoginTab(err.code === "ACCOUNT_EXISTS");
      } else {
        setErrorMsg(
          "Không thể đồng bộ lúc này. Vui lòng kiểm tra kết nối mạng và thử lại."
        );
      }
      refreshCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogoutClick = () => {
    onSignOut();
    setSwitchingAccount(false);
    setSavedRecoveryInfo(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={handleCloseModal}
    >
      <div
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto bg-white rounded-[28px] border border-slate-200 shadow-2xl animate-soft-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 sticky top-0 bg-white/95 backdrop-blur-xs z-10">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-rose-500 text-white inline-flex items-center justify-center shadow-xs shrink-0">
              <KeyRound className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="login-modal-title"
                className="text-base sm:text-lg font-extrabold text-slate-900"
              >
                {savedRecoveryInfo
                  ? "Lưu thông tin khôi phục"
                  : showLoginForm
                  ? "Biệt danh & Mã PIN 4 số"
                  : "Hồ sơ học tập"}
              </h2>
              <p className="text-xs text-slate-600">
                Đồng bộ chuỗi ngày, huy hiệu &amp; lộ trình — không cần email
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Đóng hộp thoại lưu tiến độ"
            className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Post-Save / Post-Login Recovery Confirmation Card */}
          {savedRecoveryInfo ? (
            <div className="space-y-4">
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-xs sm:text-sm font-semibold text-emerald-900 flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold">
                    {savedRecoveryInfo.mode === "register"
                      ? `Đã tạo hồ sơ "${savedRecoveryInfo.nickname}" thành công!`
                      : `Chào mừng ${savedRecoveryInfo.nickname} trở lại!`}
                  </div>
                  <p className="mt-1 text-xs font-medium text-emerald-800 leading-relaxed">
                    {savedRecoveryInfo.mode === "register"
                      ? "Hãy sao chép Biệt danh & Mã PIN bên dưới để lưu vào Ghi chú, dùng khi đăng nhập trên điện thoại hoặc máy tính khác."
                      : "Đã khôi phục toàn bộ chuỗi ngày học, huy hiệu và tiến độ từ đám mây về thiết bị này."}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5">
                    <div className="text-[11px] font-bold text-slate-600">
                      Biệt danh
                    </div>
                    <div className="mt-0.5 text-base font-black tracking-wide text-slate-900 break-all">
                      {savedRecoveryInfo.nickname}
                    </div>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/80 px-3 py-2.5">
                    <div className="text-[11px] font-bold text-slate-600">
                      Mã PIN 4 số
                    </div>
                    <div className="mt-0.5 text-base font-black tracking-widest text-slate-900 tabular-nums">
                      {savedRecoveryInfo.pin4}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyRecovery()}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.985] text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Đã sao chép! Hãy dán vào Ghi chú</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" />
                      <span>Sao chép Biệt danh &amp; PIN</span>
                    </>
                  )}
                </button>

                {copyStatus === "error" && (
                  <p className="text-xs font-semibold text-rose-700 text-center">
                    Trình duyệt chặn sao chép tự động — bạn hãy chụp màn hình
                    hoặc ghi chú lại thông tin ở trên.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="w-full min-h-[46px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                Tiếp tục học ngay
              </button>
            </div>
          ) : !showLoginForm && session ? (
            /* Logged-in Profile Overview */
            <div className="space-y-4">
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4">
                <div className="text-xs font-semibold text-emerald-700">
                  Đang đồng bộ tự động (Biệt danh + PIN 4 số)
                </div>
                <div className="mt-1 text-lg font-extrabold text-slate-900 break-words">
                  {session.displayAlias}
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200/70 grid grid-cols-3 gap-2 text-center tabular-nums">
                  <div>
                    <div className="text-lg font-black text-orange-600">
                      {effectiveStreak}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      Chuỗi hiện tại
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-slate-900">
                      {profile.totalLessonsCompleted}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      Bài đã học
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-amber-600">
                      {profile.unlockedBadgeDays.length}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600">
                      Huy hiệu
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setErrorMsg(null);
                    setSuggestLoginTab(false);
                    setSwitchingAccount(true);
                  }}
                  disabled={submitting}
                  className="min-h-[44px] px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer transition-colors"
                >
                  Đổi tài khoản khác
                </button>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  disabled={submitting}
                  className="min-h-[44px] px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          ) : (
            /* Auth Form with 2 Distinct Tabs: Register vs Login */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Mode Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Chọn chế độ hồ sơ"
                className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-100 border border-slate-200/80"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === "register"}
                  onClick={() => handleSwitchTab("register")}
                  className={`min-h-[40px] px-2.5 rounded-xl text-xs sm:text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    authMode === "register"
                      ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span>Tạo hồ sơ mới</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === "login"}
                  onClick={() => handleSwitchTab("login")}
                  className={`min-h-[40px] px-2.5 rounded-xl text-xs sm:text-[13px] font-extrabold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    authMode === "login"
                      ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>Đăng nhập / Đồng bộ</span>
                </button>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                {authMode === "register" ? (
                  <>
                    Tạo mới một <strong>Biệt danh</strong> kèm{" "}
                    <strong>mã PIN 4 số</strong> để lưu chuỗi ngày học &amp;
                    tiến độ lên đám mây. Hệ thống sẽ kiểm tra để không trùng với
                    tài khoản đã có.
                  </>
                ) : (
                  <>
                    Nhập đúng <strong>Biệt danh</strong> và{" "}
                    <strong>mã PIN 4 số</strong> bạn đã tạo trước đó để tải lại
                    chuỗi ngày, huy hiệu &amp; tiến độ về thiết bị này.
                  </>
                )}
              </p>

              {errorMsg && (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-[13px] font-semibold text-rose-800 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{errorMsg}</span>
                  </div>
                  {suggestLoginTab && (
                    <button
                      type="button"
                      onClick={() => handleSwitchTab("login")}
                      className="text-xs font-extrabold text-sky-800 hover:text-sky-950 underline underline-offset-2 cursor-pointer"
                    >
                      Chuyển ngay sang tab Đăng nhập / Đồng bộ →
                    </button>
                  )}
                </div>
              )}

              {/* Nickname Field (Auto UPPERCASE, space-free, accent-free [A-Z0-9]) */}
              <div>
                <label
                  htmlFor="learner-nickname-input"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Biệt danh của bạn
                </label>
                <input
                  id="learner-nickname-input"
                  type="text"
                  required
                  maxLength={NICKNAME_MAX_LENGTH}
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  autoComplete="username"
                  value={nickname}
                  onChange={(e) =>
                    setNickname(
                      sanitizePinNickname(e.target.value, NICKNAME_MAX_LENGTH)
                    )
                  }
                  onCompositionEnd={(e) =>
                    setNickname(
                      sanitizePinNickname(
                        e.currentTarget.value,
                        NICKNAME_MAX_LENGTH
                      )
                    )
                  }
                  placeholder="VD: SHINCHAN, MOCHI99..."
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-extrabold tracking-wide uppercase placeholder:text-slate-500 placeholder:normal-case placeholder:tracking-normal placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
                <p className="mt-1.5 text-[11px] font-medium text-slate-600">
                  Tự động viết IN HOA, liền không dấu cách (VD: SHINCHAN).
                </p>
              </div>

              {/* 4-Digit Numeric PIN Input */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Mã PIN 4 số bí mật
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPin((v) => !v)}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    {showPin ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Ẩn số</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Hiện số</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {pinDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        pinInputRefs.current[idx] = el;
                      }}
                      type={showPin ? "text" : "password"}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={4}
                      aria-label={`Số thứ ${idx + 1} của mã PIN`}
                      value={digit}
                      onChange={(e) => handlePinChange(idx, e.target.value)}
                      onKeyDown={(e) => handlePinKeyDown(idx, e)}
                      placeholder="•"
                      className="h-13 w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white text-center text-xl font-black text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
                    />
                  ))}
                </div>
              </div>

              {/* Compact Anti-bot Visual Canvas CAPTCHA (W/w & IME-safe) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="captcha-input"
                    className="text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Mã chống robot (CAPTCHA)</span>
                  </label>
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    className="text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Đổi mã</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <canvas
                    ref={canvasRef}
                    width={148}
                    height={46}
                    className="rounded-xl border border-slate-200 shrink-0 select-none"
                    aria-label="Hình ảnh mã xác nhận chống robot"
                  />
                  <input
                    id="captcha-input"
                    type="text"
                    required
                    maxLength={8}
                    inputMode="text"
                    autoCapitalize="characters"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    value={captchaInput}
                    onChange={(e) => {
                      const next = sanitizeCaptchaInput(
                        e.target.value,
                        4,
                        captchaInput
                      );
                      setCaptchaInput(next);
                    }}
                    onCompositionEnd={(e) => {
                      const next = sanitizeCaptchaInput(
                        e.currentTarget.value,
                        4,
                        captchaInput
                      );
                      setCaptchaInput(next);
                    }}
                    placeholder="Nhập 4 ký tự"
                    className="flex-1 min-w-0 min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base font-extrabold tracking-widest uppercase placeholder:text-slate-500 placeholder:tracking-normal placeholder:font-medium placeholder:text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      {authMode === "register"
                        ? "Đang kiểm tra & tạo hồ sơ..."
                        : "Đang kiểm tra & tải tiến độ..."}
                    </span>
                  </>
                ) : (
                  <span>
                    {authMode === "register"
                      ? "Tạo hồ sơ & Lưu tiến độ"
                      : "Đăng nhập & Tải tiến độ"}
                  </span>
                )}
              </button>

              {switchingAccount && (
                <button
                  type="button"
                  onClick={() => setSwitchingAccount(false)}
                  className="w-full text-xs font-bold text-slate-600 hover:text-slate-900 py-1 cursor-pointer"
                >
                  Quay lại hồ sơ hiện tại
                </button>
              )}
            </form>
          )}

          {/* Support Footer */}
          <div className="pt-3 border-t border-slate-100 text-center">
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              Quên Biệt danh hoặc Mã PIN? Liên hệ{" "}
              <a
                href="https://www.facebook.com/vituonglaidatn1tiengnhat"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-sky-700 hover:text-sky-900 underline underline-offset-2"
              >
                Fanpage Ghiền tiếng Nhật
              </a>{" "}
              để được hỗ trợ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
