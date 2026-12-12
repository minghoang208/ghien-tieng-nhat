import {
  LearnerProfile,
  MilestoneDay,
  StreakMilestoneBadge,
  StreakStatusSnapshot,
} from "../types";

export const ALLOWED_MILESTONE_DAYS: MilestoneDay[] = [
  5, 10, 15, 20, 30, 50, 100, 200, 365,
];

export const MAX_STREAK_FREEZES = 3;
export const LESSONS_PER_FREEZE = 10;
export const MAX_CONSECUTIVE_FREEZE_DAYS = 3;

export const STREAK_BADGES: StreakMilestoneBadge[] = [
  {
    days: 5,
    title: "Tân Binh Lửa Hồng",
    jpSubtitle: "五日間の炎",
    tagline: "5 ngày liên tiếp giữ lửa học tiếng Nhật không gián đoạn",
    tierLabel: "Đồng Ánh Dương",
    primaryColor: "#F97316",
    secondaryColor: "#FDE047",
    glowColor: "rgba(249, 115, 22, 0.35)",
    accentText: "text-orange-700",
    surfaceBg: "bg-orange-50/80",
    borderColor: "border-orange-200",
  },
  {
    days: 10,
    title: "Kiếm Khách Khai Đao",
    jpSubtitle: "十日間の斬鉄",
    tagline: "10 ngày rèn phản xạ sắc bén như lưỡi Katana mới rèn",
    tierLabel: "Bạch Kim Sắc",
    primaryColor: "#0EA5E9",
    secondaryColor: "#BAE6FD",
    glowColor: "rgba(14, 165, 233, 0.35)",
    accentText: "text-sky-700",
    surfaceBg: "bg-sky-50/80",
    borderColor: "border-sky-200",
  },
  {
    days: 15,
    title: "Sứ Giả Đền Torii",
    jpSubtitle: "十五日の鳥居",
    tagline: "15 ngày bền bỉ băng qua cánh cổng linh thiêng đất Kyoto",
    tierLabel: "Ngọc Lục Bảo",
    primaryColor: "#10B981",
    secondaryColor: "#A7F3D0",
    glowColor: "rgba(16, 185, 129, 0.35)",
    accentText: "text-emerald-700",
    surfaceBg: "bg-emerald-50/80",
    borderColor: "border-emerald-200",
  },
  {
    days: 20,
    title: "Võ Sĩ Đạo Nhật Bản",
    jpSubtitle: "二十日の武士道",
    tagline: "20 ngày kỷ luật thép, hình thành thói quen học vững chắc",
    tierLabel: "Lam Ngọc Hoàng Gia",
    primaryColor: "#4F46E5",
    secondaryColor: "#C7D2FE",
    glowColor: "rgba(79, 70, 229, 0.35)",
    accentText: "text-indigo-700",
    surfaceBg: "bg-indigo-50/80",
    borderColor: "border-indigo-200",
  },
  {
    days: 30,
    title: "Đại Sư Phú Sĩ",
    jpSubtitle: "三十日の富士覇者",
    tagline: "Trọn 1 tháng chinh phục đỉnh tuyết trắng bằng ý chí kiên định",
    tierLabel: "Vàng Ròng Phú Sĩ",
    primaryColor: "#D97706",
    secondaryColor: "#FEF08A",
    glowColor: "rgba(217, 119, 6, 0.42)",
    accentText: "text-amber-700",
    surfaceBg: "bg-amber-50/85",
    borderColor: "border-amber-200",
  },
  {
    days: 50,
    title: "Chiến Thần Anh Đào",
    jpSubtitle: "五十日の桜戦神",
    tagline: "50 ngày rực rỡ sắc anh đào, phản xạ tiếng Nhật như hơi thở",
    tierLabel: "Thạch Anh Tím",
    primaryColor: "#9333EA",
    secondaryColor: "#F5D0FE",
    glowColor: "rgba(147, 51, 234, 0.4)",
    accentText: "text-purple-700",
    surfaceBg: "bg-purple-50/85",
    borderColor: "border-purple-200",
  },
  {
    days: 100,
    title: "Huyền Thoại Xứ Phù Tang",
    jpSubtitle: "百日の伝説龍",
    tagline: "100 ngày bất khả chiến bại — bậc thầy ghiền tiếng Nhật thực thụ",
    tierLabel: "Kim Cương Rồng Thần",
    primaryColor: "#E11D48",
    secondaryColor: "#FDE68A",
    glowColor: "rgba(225, 29, 72, 0.42)",
    accentText: "text-rose-700",
    surfaceBg: "bg-rose-50/85",
    borderColor: "border-rose-200",
  },
  {
    days: 200,
    title: "Phượng Hoàng Thái Dương",
    jpSubtitle: "二百日の太陽鳳凰",
    tagline: "200 ngày tỏa sáng bền bỉ như ánh bình minh xứ sở mặt trời mọc",
    tierLabel: "Hồng Ngọc Nhật Quang",
    primaryColor: "#EA580C",
    secondaryColor: "#FECDD3",
    glowColor: "rgba(234, 88, 12, 0.45)",
    accentText: "text-orange-800",
    surfaceBg: "bg-orange-50/90",
    borderColor: "border-orange-300",
  },
  {
    days: 365,
    title: "Độc Cô Cầu Bại Nhật Ngữ",
    jpSubtitle: "一年制覇・天界王冠",
    tagline: "Trọn 365 ngày không bỏ cuộc — đỉnh cao tuyệt đối của kỷ luật",
    tierLabel: "Vương Miện Tinh Tú",
    primaryColor: "#0F172A",
    secondaryColor: "#FDE047",
    glowColor: "rgba(234, 179, 8, 0.5)",
    accentText: "text-slate-900",
    surfaceBg: "bg-amber-50/95",
    borderColor: "border-amber-300",
  },
];

export function getBadgeByDays(days: MilestoneDay): StreakMilestoneBadge {
  return STREAK_BADGES.find((b) => b.days === days) || STREAK_BADGES[0];
}

/** Format local date as YYYY-MM-DD (avoids UTC midnight timezone drift for Vietnam UTC+7) */
export function getLocalDateStr(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getYesterdayLocalDateStr(now: Date = new Date()): string {
  const prev = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return getLocalDateStr(prev);
}

/**
 * Exact difference in calendar days between two YYYY-MM-DD strings (to - from).
 * Uses UTC midnight on the parsed calendar components to stay immune to DST transitions.
 */
export function diffCalendarDays(fromDateStr: string, toDateStr: string): number {
  const matchFrom = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fromDateStr);
  const matchTo = /^(\d{4})-(\d{2})-(\d{2})$/.exec(toDateStr);
  if (!matchFrom || !matchTo) return Number.POSITIVE_INFINITY;

  const fromUtc = Date.UTC(
    Number(matchFrom[1]),
    Number(matchFrom[2]) - 1,
    Number(matchFrom[3])
  );
  const toUtc = Date.UTC(
    Number(matchTo[1]),
    Number(matchTo[2]) - 1,
    Number(matchTo[3])
  );
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

export function clampFreezeCount(value: unknown): number {
  const n = Math.floor(Number(value) || 0);
  return Math.max(0, Math.min(MAX_STREAK_FREEZES, n));
}

export function clampLessonsToday(value: unknown): number {
  const n = Math.floor(Number(value) || 0);
  return Math.max(0, Math.min(1000, n));
}

/**
 * Full status snapshot of the learner's streak & Streak Freeze protection right now:
 * - missedDays === 0 (today or yesterday) -> streak alive, 0 freezes needed
 * - 1 <= missedDays <= 3 AND storedFreezes >= missedDays -> streak automatically frozen & protected!
 * - missedDays >= 4 (4th missed day!) OR storedFreezes < missedDays -> streak lost (0)
 */
export function getStreakStatus(
  profile: Pick<
    LearnerProfile,
    | "currentStreak"
    | "lastCompletedDate"
    | "freezeCount"
    | "lessonsCompletedToday"
    | "lessonsTodayDate"
  >,
  now: Date = new Date()
): StreakStatusSnapshot {
  const today = getLocalDateStr(now);
  const storedFreezes = clampFreezeCount(profile.freezeCount);
  const lessonsToday =
    profile.lessonsTodayDate === today
      ? clampLessonsToday(profile.lessonsCompletedToday)
      : 0;

  const completedToday = profile.lastCompletedDate === today;

  let effectiveStreak = 0;
  let missedDays = 0;
  let isProtectedByFreeze = false;
  let freezesNeededToSave = 0;
  let streakWasLost = false;

  if (profile.lastCompletedDate && profile.currentStreak > 0) {
    const daysDiff = diffCalendarDays(profile.lastCompletedDate, today);

    if (daysDiff <= 1) {
      // Same day (0) or consecutive day (1): alive with 0 freezes needed
      effectiveStreak = profile.currentStreak;
      missedDays = 0;
    } else {
      missedDays = daysDiff - 1;
      if (
        missedDays >= 1 &&
        missedDays <= MAX_CONSECUTIVE_FREEZE_DAYS &&
        storedFreezes >= missedDays
      ) {
        // Automatically shielded by 1..3 Freezes!
        effectiveStreak = profile.currentStreak;
        isProtectedByFreeze = true;
        freezesNeededToSave = missedDays;
      } else {
        // 4+ consecutive missed days OR not enough freezes -> streak reset
        effectiveStreak = 0;
        streakWasLost = true;
      }
    }
  }

  const remainingFreezesAfterSave = Math.max(
    0,
    storedFreezes - freezesNeededToSave
  );
  const modToday = lessonsToday % LESSONS_PER_FREEZE;
  const lessonsTowardsNextFreeze =
    remainingFreezesAfterSave >= MAX_STREAK_FREEZES
      ? LESSONS_PER_FREEZE
      : modToday;
  const lessonsRemainingForNextFreeze =
    remainingFreezesAfterSave >= MAX_STREAK_FREEZES
      ? 0
      : LESSONS_PER_FREEZE - modToday;

  return {
    effectiveStreak,
    completedToday,
    missedDays,
    isProtectedByFreeze,
    freezesNeededToSave,
    storedFreezes,
    remainingFreezesAfterSave,
    lessonsToday,
    lessonsTowardsNextFreeze,
    lessonsRemainingForNextFreeze,
    streakWasLost,
  };
}

/**
 * Computes the active streak count to display RIGHT NOW (respecting automatic Streak Freeze protection up to 3 missed days).
 */
export function getEffectiveCurrentStreak(
  profile: Pick<
    LearnerProfile,
    | "currentStreak"
    | "lastCompletedDate"
    | "freezeCount"
    | "lessonsCompletedToday"
    | "lessonsTodayDate"
  >,
  now: Date = new Date()
): number {
  return getStreakStatus(profile, now).effectiveStreak;
}

export function hasCompletedToday(
  profile: Pick<LearnerProfile, "lastCompletedDate">,
  now: Date = new Date()
): boolean {
  return profile.lastCompletedDate === getLocalDateStr(now);
}

export function computeUnlockedBadgeDays(
  longestStreak: number,
  existing: MilestoneDay[] = []
): MilestoneDay[] {
  const set = new Set<MilestoneDay>(
    existing.filter((d) => ALLOWED_MILESTONE_DAYS.includes(d))
  );
  for (const milestone of ALLOWED_MILESTONE_DAYS) {
    if (longestStreak >= milestone) {
      set.add(milestone);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

/**
 * Pure update function when the learner finishes a 10-question lesson:
 * - Automatically applies 1..3 Freezes if returning after 1..3 missed days (never loses streak by forgetting to click!)
 * - Breaks streak if >= 4 consecutive missed days or insufficient Freezes
 * - Tracks lessonsCompletedToday and awards +1 Freeze every 10 lessons in a day (capped at 3)
 */
export function applyLessonCompletionToProfile(
  prev: LearnerProfile,
  topicId: string,
  level: LearnerProfile["lastLevel"],
  now: Date = new Date()
): {
  nextProfile: LearnerProfile;
  streakIncrementedToday: boolean;
  previousStreak: number;
  newlyUnlockedBadges: MilestoneDay[];
  freezesUsedToday: number;
  freezeEarnedThisLesson: boolean;
  newFreezeCount: number;
  lessonsCompletedToday: number;
} {
  const today = getLocalDateStr(now);
  const status = getStreakStatus(prev, now);
  const previousStreak = status.effectiveStreak;

  let nextCurrentStreak = prev.currentStreak;
  let streakIncrementedToday = false;
  let freezesUsedToday = 0;
  let nextFreezeCount = status.storedFreezes;

  if (status.completedToday) {
    // Already completed at least 1 lesson today: preserve streak
    nextCurrentStreak = Math.max(1, prev.currentStreak);
  } else if (prev.lastCompletedDate && prev.currentStreak > 0 && status.missedDays === 0) {
    // Consecutive day (yesterday): increment streak without spending freeze
    nextCurrentStreak = Math.max(1, prev.currentStreak) + 1;
    streakIncrementedToday = true;
  } else if (status.isProtectedByFreeze && status.freezesNeededToSave > 0) {
    // Automatically rescue streak using 1..3 Freezes for missed days, then +1 for today!
    freezesUsedToday = status.freezesNeededToSave;
    nextFreezeCount = Math.max(0, nextFreezeCount - freezesUsedToday);
    nextCurrentStreak = Math.max(1, prev.currentStreak) + 1;
    streakIncrementedToday = true;
  } else {
    // Fresh start (first lesson ever, or >=4 missed days, or not enough freezes)
    nextCurrentStreak = 1;
    streakIncrementedToday = true;
  }

  // Daily lesson counter -> every 10 lessons in 1 calendar day earns +1 Freeze (max 3)
  const nextLessonsToday = clampLessonsToday(status.lessonsToday + 1);
  let freezeEarnedThisLesson = false;
  if (
    nextLessonsToday > 0 &&
    nextLessonsToday % LESSONS_PER_FREEZE === 0 &&
    nextFreezeCount < MAX_STREAK_FREEZES
  ) {
    nextFreezeCount = Math.min(MAX_STREAK_FREEZES, nextFreezeCount + 1);
    freezeEarnedThisLesson = true;
  }

  const nextLongestStreak = Math.max(prev.longestStreak, nextCurrentStreak);
  const prevBadgeSet = new Set<MilestoneDay>(prev.unlockedBadgeDays);
  const nextBadges = computeUnlockedBadgeDays(
    nextLongestStreak,
    prev.unlockedBadgeDays
  );
  const newlyUnlockedBadges = nextBadges.filter((d) => !prevBadgeSet.has(d));

  const nextProfile: LearnerProfile = {
    ...prev,
    currentStreak: nextCurrentStreak,
    longestStreak: nextLongestStreak,
    lastCompletedDate: today,
    totalLessonsCompleted: prev.totalLessonsCompleted + 1,
    lastTopicId: topicId,
    lastLevel: level,
    unlockedBadgeDays: nextBadges,
    freezeCount: nextFreezeCount,
    lessonsCompletedToday: nextLessonsToday,
    lessonsTodayDate: today,
  };

  return {
    nextProfile,
    streakIncrementedToday,
    previousStreak,
    newlyUnlockedBadges,
    freezesUsedToday,
    freezeEarnedThisLesson,
    newFreezeCount: nextFreezeCount,
    lessonsCompletedToday: nextLessonsToday,
  };
}

export function getHighestUnlockedBadge(
  unlockedBadgeDays: MilestoneDay[]
): StreakMilestoneBadge | null {
  if (!unlockedBadgeDays.length) return null;
  const maxDay = Math.max(...unlockedBadgeDays) as MilestoneDay;
  return getBadgeByDays(maxDay);
}

export function getNextMilestoneBadge(
  effectiveStreak: number,
  unlockedBadgeDays: MilestoneDay[]
): StreakMilestoneBadge | null {
  const unlockedSet = new Set(unlockedBadgeDays);
  for (const badge of STREAK_BADGES) {
    if (!unlockedSet.has(badge.days) || effectiveStreak < badge.days) {
      if (!unlockedSet.has(badge.days)) return badge;
    }
  }
  return null;
}
