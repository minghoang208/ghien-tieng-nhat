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
} from "lucide-react";
import { AuthSession, LearnerProfile } from "../types";
import { getEffectiveCurrentStreak } from "../data/badgesData";
import {
  NICKNAME_MAX_LENGTH,
  NICKNAME_MIN_LENGTH,
  hasDisallowedNicknameChars,
  isValidPin4,
  sanitizeCaptchaInput,
  sanitizeNickname,
  sanitizePin4,
} from "../utils/security";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: AuthSession | null;
  profile: LearnerProfile;
  onPinLogin: (
    nickname: string,
    pin4: string,
    isSwitchingAccount: boolean
  ) => Promise<{ isReturningUser: boolean }>;
  onSignOut: () => void;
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

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  session,
  profile,
  onPinLogin,
  onSignOut,
}) => {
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
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [switchingAccount, setSwitchingAccount] = useState(false);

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

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setSuccessMsg(null);
      setSwitchingAccount(false);
      refreshCaptcha();
    }
  }, [isOpen, refreshCaptcha]);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      drawCaptchaToCanvas(canvasRef.current, captchaCode);
    }
  }, [isOpen, captchaCode, switchingAccount, session]);

  if (!isOpen) return null;

  const showLoginForm = !session || switchingAccount;
  const effectiveStreak = getEffectiveCurrentStreak(profile);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (hasDisallowedNicknameChars(nickname)) {
      setErrorMsg(
        "Biệt danh không được chứa ký tự đặc biệt (<, >, \", ', \\) hoặc ký tự điều khiển."
      );
      return;
    }

    const cleanedName = sanitizeNickname(nickname, NICKNAME_MAX_LENGTH);
    if (
      cleanedName.length < NICKNAME_MIN_LENGTH ||
      cleanedName.length > NICKNAME_MAX_LENGTH
    ) {
      setErrorMsg("Biệt danh cần dài từ 2 đến 24 ký tự (VD: Mochi, Sakura...).");
      return;
    }

    const pin4 = sanitizePin4(pinDigits.join(""));
    if (!isValidPin4(pin4)) {
      setErrorMsg("Vui lòng nhập đủ 4 chữ số cho mã PIN cá nhân.");
      return;
    }

    if (sanitizeCaptchaInput(captchaInput) !== captchaCode) {
      setErrorMsg("Mã xác nhận chống robot chưa khớp. Vui lòng nhập lại mã mới.");
      refreshCaptcha();
      return;
    }

    setSubmitting(true);
    try {
      const res = await onPinLogin(cleanedName, pin4, switchingAccount);
      setSuccessMsg(
        res.isReturningUser
          ? `Chào mừng ${cleanedName} trở lại! Đã khôi phục chuỗi ngày học và toàn bộ tiến độ.`
          : `Đã tạo hồ sơ "${cleanedName}"! Hôm sau nhập lại biệt danh + PIN 4 số này là tiếp tục ngay.`
      );
      setSwitchingAccount(false);
      setNickname("");
      setPinDigits(["", "", "", ""]);
      setCaptchaInput("");
      setTimeout(() => {
        onClose();
      }, 1050);
    } catch {
      setErrorMsg(
        "Không thể đồng bộ lúc này. Vui lòng kiểm tra kết nối mạng và thử lại."
      );
      refreshCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogoutClick = () => {
    onSignOut();
    setSwitchingAccount(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-[28px] border border-slate-200 shadow-2xl overflow-hidden animate-soft-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-rose-500 text-white inline-flex items-center justify-center shadow-xs shrink-0">
              <KeyRound className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="login-modal-title"
                className="text-base sm:text-lg font-extrabold text-slate-900"
              >
                {showLoginForm ? "Biệt danh & Mã PIN 4 số" : "Hồ sơ học tập"}
              </h2>
              <p className="text-xs text-slate-500">
                Đồng bộ chuỗi ngày, huy hiệu & lộ trình — không cần email
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại lưu tiến độ"
            className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {successMsg && (
            <div className="mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!showLoginForm && session ? (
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
                    <div className="text-[11px] font-semibold text-slate-500">
                      Chuỗi hiện tại
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-slate-900">
                      {profile.totalLessonsCompleted}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      Bài đã học
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-black text-amber-600">
                      {profile.unlockedBadgeDays.length}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      Huy hiệu
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSwitchingAccount(true)}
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
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                Đặt một <strong>biệt danh</strong> tùy thích kèm{" "}
                <strong>mã PIN 4 số</strong> để lưu chuỗi ngày học & huy hiệu.
                Khi đổi máy (iPad ↔ iPhone), chỉ cần nhập đúng biệt danh + 4 số
                này là tiếp tục ngay.
              </p>

              {/* Nickname Field */}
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
                  maxLength={24}
                  autoComplete="username"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="VD: Mochi, Sakura, Kenji..."
                  className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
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
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 cursor-pointer"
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
                      className="h-13 w-full rounded-xl border border-slate-300 bg-slate-50/70 focus:bg-white text-center text-xl font-black text-slate-900 tabular-nums placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
                    />
                  ))}
                </div>
              </div>

              {/* Compact Anti-bot Visual Canvas CAPTCHA */}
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
                    className="text-xs font-bold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 cursor-pointer"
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
                    <span>Đang đồng bộ dữ liệu...</span>
                  </>
                ) : (
                  <span>Lưu & Tiếp tục bài học</span>
                )}
              </button>

              {switchingAccount && (
                <button
                  type="button"
                  onClick={() => setSwitchingAccount(false)}
                  className="w-full text-xs font-bold text-slate-500 hover:text-slate-700 py-1 cursor-pointer"
                >
                  Quay lại hồ sơ hiện tại
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
