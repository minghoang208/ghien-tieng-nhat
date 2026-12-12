import React from "react";
import { X, Flame, Lock, CheckCircle2, Snowflake, ShieldCheck } from "lucide-react";
import { LearnerProfile, MilestoneDay } from "../types";
import {
  LESSONS_PER_FREEZE,
  MAX_CONSECUTIVE_FREEZE_DAYS,
  MAX_STREAK_FREEZES,
  STREAK_BADGES,
  getNextMilestoneBadge,
  getStreakStatus,
} from "../data/badgesData";
import { SparklingBadgeIcon } from "./SparklingBadgeIcon";

interface BadgeShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: LearnerProfile;
}

export const BadgeShowcaseModal: React.FC<BadgeShowcaseModalProps> = ({
  isOpen,
  onClose,
  profile,
}) => {
  if (!isOpen) return null;

  const streakStatus = getStreakStatus(profile);
  const effectiveStreak = streakStatus.effectiveStreak;
  const unlockedSet = new Set<MilestoneDay>(profile.unlockedBadgeDays);
  const nextBadge = getNextMilestoneBadge(
    effectiveStreak,
    profile.unlockedBadgeDays
  );

  const progressToNext = nextBadge
    ? Math.min(100, Math.round((effectiveStreak / nextBadge.days) * 100))
    : 100;

  const freezeProgressPct = Math.min(
    100,
    Math.round(
      (streakStatus.lessonsTowardsNextFreeze / LESSONS_PER_FREEZE) * 100
    )
  );
  const isFreezeFull =
    streakStatus.remainingFreezesAfterSave >= MAX_STREAK_FREEZES;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badges-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88dvh] flex flex-col bg-white rounded-[28px] border border-slate-200 shadow-2xl overflow-hidden animate-soft-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-gradient-to-r from-amber-50/80 via-white to-rose-50/70">
          <div>
            <h2
              id="badges-modal-title"
              className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight"
            >
              Bộ sưu tập Huy hiệu & Đóng băng chuỗi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
              Đã mở khóa{" "}
              <strong className="text-slate-900">
                {profile.unlockedBadgeDays.length}/{STREAK_BADGES.length}
              </strong>{" "}
              huy hiệu · Kỷ lục chuỗi:{" "}
              <strong className="text-orange-600">
                {profile.longestStreak} ngày
              </strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng huy hiệu"
            className="h-10 w-10 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto">
          {/* Next Milestone Progress Banner */}
          <div className="px-5 sm:px-6 py-3.5 bg-slate-50/90 border-b border-slate-100">
            {nextBadge ? (
              <div className="flex items-center gap-3.5">
                <SparklingBadgeIcon
                  days={nextBadge.days}
                  unlocked={false}
                  size={52}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-slate-800 truncate">
                      Mục tiêu tiếp theo: {nextBadge.title} ({nextBadge.days} ngày)
                    </span>
                    <span className="font-extrabold text-orange-600 tabular-nums shrink-0">
                      {effectiveStreak}/{nextBadge.days} ngày
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 via-amber-500 to-rose-500 transition-all duration-300"
                      style={{ width: `${progressToNext}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] sm:text-xs text-slate-500">
                    Còn{" "}
                    <strong className="text-slate-700">
                      {Math.max(1, nextBadge.days - effectiveStreak)} ngày
                    </strong>{" "}
                    liên tiếp nữa để mở khóa huy hiệu lấp lánh hạng{" "}
                    <span className="font-semibold text-slate-700">
                      {nextBadge.tierLabel}
                    </span>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm font-bold text-amber-800">
                <Flame className="w-5 h-5 text-orange-500 shrink-0" />
                <span>
                  Bạn đã chinh phục trọn vẹn tất cả các mốc huy hiệu huyền thoại!
                </span>
              </div>
            )}
          </div>

          {/* Streak Freeze Vault & Daily 10-Lesson Tracker */}
          <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-sky-50/95 via-cyan-50/60 to-white border-b border-sky-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-10 w-10 rounded-2xl bg-sky-500 text-white inline-flex items-center justify-center shadow-xs shrink-0">
                  <Snowflake className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Đóng băng chuỗi (Streak Freeze)
                    </h3>
                    <span className="text-xs font-extrabold text-sky-700 tabular-nums">
                      {streakStatus.remainingFreezesAfterSave}/{MAX_STREAK_FREEZES}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-snug mt-0.5">
                    Tự động giữ chuỗi khi quên học (tối đa{" "}
                    <strong>{MAX_CONSECUTIVE_FREEZE_DAYS} ngày liên tiếp</strong>, sang ngày thứ 4 sẽ mất chuỗi).
                  </p>
                </div>
              </div>

              {/* 3 Visual Ice Shield Slots */}
              <div
                className="flex items-center gap-2 shrink-0"
                aria-label={`Đang có ${streakStatus.remainingFreezesAfterSave} trên ${MAX_STREAK_FREEZES} lượt đóng băng chuỗi`}
              >
                {Array.from({ length: MAX_STREAK_FREEZES }).map((_, idx) => {
                  const isActive = idx < streakStatus.remainingFreezesAfterSave;
                  const isPendingUse =
                    !isActive && idx < streakStatus.storedFreezes;
                  return (
                    <div
                      key={idx}
                      title={
                        isActive
                          ? `Freeze #${idx + 1}: Sẵn sàng bảo vệ`
                          : isPendingUse
                          ? `Freeze #${idx + 1}: Đang bảo vệ ngày bạn quên học`
                          : `Ô Freeze #${idx + 1}: Chưa có`
                      }
                      className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-sky-100 border-sky-300 text-sky-600 shadow-xs"
                          : isPendingUse
                          ? "bg-cyan-50 border-cyan-300 border-dashed text-cyan-500"
                          : "bg-white/80 border-slate-200 text-slate-300"
                      }`}
                    >
                      <Snowflake className="w-4 h-4" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Freeze Rescue Notice when returning after 1..3 missed days */}
            {streakStatus.isProtectedByFreeze && (
              <div className="mt-3 rounded-xl bg-sky-100/80 border border-sky-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-sky-900">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span>
                  Chuỗi <strong>{effectiveStreak} ngày</strong> đang được{" "}
                  <strong>{streakStatus.freezesNeededToSave} Freeze</strong> tự
                  động che chắn cho {streakStatus.missedDays} ngày bạn vừa bỏ
                  lỡ. Hoàn thành 1 bài hôm nay để nối chuỗi ngay!
                </span>
              </div>
            )}

            {/* Daily 10-lesson progress bar toward +1 Freeze */}
            <div className="mt-3 pt-2.5 border-t border-sky-200/60">
              <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-bold tabular-nums">
                <span className="text-slate-700">
                  {isFreezeFull
                    ? "Kho Đóng băng đã đầy (3/3) — an tâm giữ chuỗi!"
                    : `Tiến độ hôm nay: ${streakStatus.lessonsTowardsNextFreeze}/${LESSONS_PER_FREEZE} bài → Nhận +1 Freeze`}
                </span>
                <span className="text-sky-700 whitespace-nowrap shrink-0">
                  {isFreezeFull
                    ? `Hôm nay: ${streakStatus.lessonsToday} bài`
                    : `Còn ${streakStatus.lessonsRemainingForNextFreeze} bài`}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full rounded-full bg-sky-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${freezeProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Badges Trophy Wall */}
          <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {STREAK_BADGES.map((badge) => {
              const isUnlocked = unlockedSet.has(badge.days);
              return (
                <div
                  key={badge.days}
                  className={`rounded-2xl border p-4 flex flex-col items-center text-center transition-all ${
                    isUnlocked
                      ? `${badge.surfaceBg} ${badge.borderColor} shadow-xs`
                      : "bg-slate-50/70 border-slate-200/80 opacity-85"
                  }`}
                >
                  <SparklingBadgeIcon
                    days={badge.days}
                    unlocked={isUnlocked}
                    size={76}
                  />

                  <div className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {badge.tierLabel}
                  </div>
                  <h3
                    className={`mt-0.5 text-sm font-extrabold leading-snug ${
                      isUnlocked ? "text-slate-900" : "text-slate-600"
                    }`}
                  >
                    {badge.title}
                  </h3>
                  <div className="font-jp text-[11px] font-semibold text-slate-500 mt-0.5">
                    {badge.jpSubtitle}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {badge.tagline}
                  </p>

                  <div className="mt-3 pt-2.5 w-full border-t border-slate-900/6 flex items-center justify-center gap-1 text-xs font-bold">
                    {isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đã sở hữu
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Lock className="w-3.5 h-3.5" />
                        Giữ chuỗi {badge.days} ngày
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
