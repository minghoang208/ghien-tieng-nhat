import React, { useEffect, useState } from "react";
import {
  X,
  BookmarkCheck,
  Target,
  User,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { LearningGoalId, RoadmapProfile } from "../types";
import { LEARNING_GOALS } from "../data/quizData";
import {
  ROADMAP_CONTACT_MAX_LENGTH,
  ROADMAP_NAME_MAX_LENGTH,
  hasDisallowedNicknameChars,
  parseContactEmailPhone,
  sanitizeRoadmapName,
} from "../utils/security";

interface RoadmapProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentGoal: LearningGoalId;
  savedProfile: RoadmapProfile | null;
  defaultName?: string;
  onSaveRoadmapProfile: (input: {
    name: string;
    contact: string;
    goal: LearningGoalId;
  }) => Promise<{ cloudSaved: boolean }>;
}

export const RoadmapProfileModal: React.FC<RoadmapProfileModalProps> = ({
  isOpen,
  onClose,
  currentGoal,
  savedProfile,
  defaultName = "",
  onSaveRoadmapProfile,
}) => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedGoal, setSelectedGoal] =
    useState<LearningGoalId>(currentGoal);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setName(savedProfile?.name || defaultName || "");
      setContact(savedProfile?.contact || "");
      setSelectedGoal(currentGoal);
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [isOpen, currentGoal, savedProfile, defaultName]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (hasDisallowedNicknameChars(name)) {
      setErrorMsg(
        "Tên không được chứa ký tự đặc biệt (<, >, \", ', \\) hoặc ký tự điều khiển."
      );
      return;
    }

    const cleanedName = sanitizeRoadmapName(name);
    if (cleanedName.length < 2 || cleanedName.length > ROADMAP_NAME_MAX_LENGTH) {
      setErrorMsg("Vui lòng nhập tên hoặc biệt danh từ 2 đến 60 ký tự.");
      return;
    }

    const parsedContact = parseContactEmailPhone(contact);
    if (!parsedContact.isValid) {
      setErrorMsg(
        "Email hoặc số điện thoại chưa đúng định dạng (có thể để trống nếu không muốn nhập)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await onSaveRoadmapProfile({
        name: cleanedName,
        contact: parsedContact.contact,
        goal: selectedGoal,
      });
      const goalLabel =
        LEARNING_GOALS.find((g) => g.id === selectedGoal)?.label ?? selectedGoal;
      setSuccessMsg(
        result.cloudSaved
          ? `Đã lưu lộ trình ${goalLabel} cho ${cleanedName}!`
          : `Đã lưu lộ trình ${goalLabel} trên thiết bị (đồng bộ đám mây tạm gián đoạn).`
      );
      window.setTimeout(() => {
        onClose();
      }, 1000);
    } catch {
      setErrorMsg("Không thể lưu lộ trình lúc này. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="roadmap-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-[28px] border border-slate-200 shadow-2xl overflow-hidden animate-soft-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-sky-600 text-white inline-flex items-center justify-center shadow-xs shrink-0">
              <BookmarkCheck className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="roadmap-modal-title"
                className="text-base sm:text-lg font-extrabold text-slate-900"
              >
                Lưu lộ trình học tập
              </h2>
              <p className="text-xs text-slate-500">
                Cá nhân hóa mục tiêu &amp; lưu hồ sơ học tiếng Nhật của bạn
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại lưu lộ trình"
            className="h-9 w-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {successMsg && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm font-semibold text-rose-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Learner Name */}
          <div>
            <label
              htmlFor="roadmap-name-input"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5"
            >
              <User className="w-3.5 h-3.5 text-sky-600" />
              <span>Tên hoặc biệt danh của bạn</span>
            </label>
            <input
              id="roadmap-name-input"
              type="text"
              required
              maxLength={ROADMAP_NAME_MAX_LENGTH}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Minh Anh, Mochi, Kenji..."
              className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold placeholder:text-slate-400 placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>

          {/* Optional Email or Phone */}
          <div>
            <label
              htmlFor="roadmap-contact-input"
              className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700 mb-1.5"
            >
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sky-600" />
                <span>Email hoặc SĐT</span>
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                Không bắt buộc
              </span>
            </label>
            <input
              id="roadmap-contact-input"
              type="text"
              maxLength={ROADMAP_CONTACT_MAX_LENGTH}
              autoComplete="email"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="VD: ban@gmail.com hoặc 09xx xxx xxx"
              className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>

          {/* Learning Goal Picker */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-2">
              <Target className="w-3.5 h-3.5 text-sky-600" />
              <span>Mục tiêu học tập của bạn</span>
            </div>
            <div
              role="radiogroup"
              aria-label="Chọn mục tiêu lưu lộ trình"
              className="grid grid-cols-2 gap-2"
            >
              {LEARNING_GOALS.map((goal) => {
                const isSelected = goal.id === selectedGoal;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-sky-50 border-sky-500 text-sky-900 ring-1 ring-sky-500/30"
                        : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <div className="text-xs font-extrabold leading-tight">
                      {goal.label}
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium text-slate-500 truncate">
                      {goal.levels.join(" → ")}
                    </div>
                  </button>
                );
              })}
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
                <span>Đang lưu lộ trình...</span>
              </>
            ) : (
              <>
                <BookmarkCheck className="w-4 h-4" />
                <span>Lưu lộ trình học tập</span>
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-400 text-center leading-relaxed">
            Thông tin chỉ dùng để lưu lộ trình cá nhân và bảo mật riêng tư, không
            hiển thị công khai.
          </p>
        </form>
      </div>
    </div>
  );
};
