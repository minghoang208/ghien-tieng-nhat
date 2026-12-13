import React, { useEffect } from "react";
import {
  ChevronRight,
  CheckCircle2,
  Flame,
  UserCheck,
  KeyRound,
  Play,
  Trophy,
  Target,
  Lock,
  Sparkles,
  Snowflake,
  ShieldCheck,
  NotebookPen,
  RotateCcw,
  BookmarkCheck,
} from "lucide-react";
import {
  AuthSession,
  JlptLevel,
  LearnerProfile,
  LearningGoalId,
  MistakesMap,
  ProgressMap,
  QuizTopicMeta,
  RoadmapProfile,
  TopicStatus,
} from "../types";
import {
  LEARNING_GOALS,
  LEVEL_DESCRIPTIONS,
  LEVEL_ORDER,
  MISTAKE_REVIEW_TOPIC_ID,
  getGoalRoadmapProgress,
  getStagesByLevel,
  getTopicCardStatus,
  getTopicsMetaByLevel,
  isTopicCompleted,
  preloadLevelTopics,
} from "../data/quizData";
import {
  LESSONS_PER_FREEZE,
  MAX_STREAK_FREEZES,
  STREAK_BADGES,
  getHighestUnlockedBadge,
  getNextMilestoneBadge,
  getStreakStatus,
} from "../data/badgesData";
import { TOPIC_THEMES } from "../utils/themeStyles";
import { MascotThumbnail } from "./MascotThumbnail";
import { TopicPatternSvg } from "./TopicPatternSvg";
import { SparklingBadgeIcon } from "./SparklingBadgeIcon";

interface TopicHubScreenProps {
  selectedLevel: JlptLevel;
  onSelectLevel: (level: JlptLevel) => void;
  learningGoal: LearningGoalId;
  onSelectGoal: (goal: LearningGoalId) => void;
  onSelectTopic: (topicId: string) => void;
  onStartMistakeReview: () => void;
  loadingTopicId: string | null;
  progressMap: ProgressMap;
  mistakesMap: MistakesMap;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  profile: LearnerProfile;
  session: AuthSession | null;
  roadmapProfile: RoadmapProfile | null;
  onOpenLogin: () => void;
  onOpenBadges: () => void;
  onOpenRoadmapModal: () => void;
}

function renderStatusCue(status: TopicStatus) {
  switch (status) {
    case "completed":
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 whitespace-nowrap">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Đã hoàn thành</span>
        </span>
      );
    case "recommended":
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-orange-600 whitespace-nowrap">
          <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500 shrink-0" />
          <span>Đề xuất học tiếp</span>
        </span>
      );
    case "next":
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 whitespace-nowrap">
          <Sparkles className="w-3 h-3 shrink-0" />
          <span>Tiếp theo</span>
        </span>
      );
    case "upcoming":
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 whitespace-nowrap">
          <Lock className="w-3 h-3 shrink-0" />
          <span>Sắp mở khóa</span>
        </span>
      );
  }
}

export const TopicHubScreen: React.FC<TopicHubScreenProps> = ({
  selectedLevel,
  onSelectLevel,
  learningGoal,
  onSelectGoal,
  onSelectTopic,
  onStartMistakeReview,
  loadingTopicId,
  progressMap,
  mistakesMap,
  showFurigana,
  onToggleFurigana,
  profile,
  session,
  roadmapProfile,
  onOpenLogin,
  onOpenBadges,
  onOpenRoadmapModal,
}) => {
  const levelTopics = getTopicsMetaByLevel(selectedLevel);
  const levelStages = getStagesByLevel(selectedLevel, progressMap);
  const goalProgress = getGoalRoadmapProgress(learningGoal, progressMap);

  const mistakeEntries = Object.values(mistakesMap) as Array<
    MistakesMap[string]
  >;
  const mistakeCount = mistakeEntries.length;
  const mistakeLevelBreakdown = LEVEL_ORDER.map((lvl) => ({
    level: lvl,
    count: mistakeEntries.filter((m) => m.level === lvl).length,
  })).filter((item) => item.count > 0);

  // Preload only the currently viewed level & recommended level chunk in background (0ms topic open)
  useEffect(() => {
    preloadLevelTopics(selectedLevel);
    preloadLevelTopics(goalProgress.recommendedTopic.level);
  }, [selectedLevel, goalProgress.recommendedTopic.level]);

  const streakStatus = getStreakStatus(profile);
  const effectiveStreak = streakStatus.effectiveStreak;
  const completedToday = streakStatus.completedToday;
  const isFreezeFull =
    streakStatus.remainingFreezesAfterSave >= MAX_STREAK_FREEZES;
  const highestBadge = getHighestUnlockedBadge(profile.unlockedBadgeDays);
  const nextMilestone = getNextMilestoneBadge(
    effectiveStreak,
    profile.unlockedBadgeDays
  );

  const nextTargetDays = nextMilestone?.days ?? 365;
  const nextProgressPct = nextMilestone
    ? Math.min(100, Math.round((effectiveStreak / nextTargetDays) * 100))
    : 100;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-washi-jp text-slate-900">
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-30 bg-[#FCF9F3]/92 backdrop-blur-md border-b border-[#E5DDD0]/90 pt-safe">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2.5">
          <div className="flex items-center min-w-0">
            <h1 className="flex items-center">
              <img
                src="/assets/aistudio/GHIE__N_TIE__NG_NHA__T_10d93df3.png"
                alt="Ghiền tiếng Nhật"
                className="h-11 sm:h-12 w-auto object-contain select-none"
              />
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Streak, Freeze & Badges Shortcut Button */}
            <button
              type="button"
              onClick={onOpenBadges}
              title={`Chuỗi học liên tiếp: ${effectiveStreak} ngày · Đóng băng chuỗi: ${streakStatus.remainingFreezesAfterSave}/${MAX_STREAK_FREEZES} (bấm để xem huy hiệu & cách nhận Freeze)`}
              aria-label={`Chuỗi ${effectiveStreak} ngày học liên tiếp, ${streakStatus.remainingFreezesAfterSave} đóng băng chuỗi. Bấm để xem chi tiết huy hiệu.`}
              className={`min-h-[38px] px-2.5 sm:px-3 rounded-xl border text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums cursor-pointer transition-colors ${
                streakStatus.isProtectedByFreeze
                  ? "bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100"
                  : completedToday
                  ? "bg-orange-50 border-orange-300 text-orange-800 hover:bg-orange-100"
                  : effectiveStreak > 0
                  ? "bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100"
                  : "bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100"
              }`}
            >
              <span
                className="inline-flex items-center gap-1"
                title="Chuỗi ngày học liên tiếp"
              >
                <Flame
                  className={`w-4 h-4 shrink-0 ${
                    streakStatus.isProtectedByFreeze
                      ? "text-sky-600"
                      : completedToday
                      ? "text-orange-500 fill-orange-500"
                      : effectiveStreak > 0
                      ? "text-amber-600"
                      : "text-slate-500"
                  }`}
                />
                <span>{effectiveStreak} ngày</span>
              </span>
              <span
                className="h-3.5 w-px bg-current opacity-25"
                aria-hidden="true"
              />
              <span
                title="Số lượt Đóng băng (Freeze) giúp giữ chuỗi khi nghỉ học (tối đa 3)"
                className={`inline-flex items-center gap-1 ${
                  streakStatus.remainingFreezesAfterSave > 0 ||
                  streakStatus.isProtectedByFreeze
                    ? "text-sky-700"
                    : "text-slate-600"
                }`}
              >
                <Snowflake className="w-3.5 h-3.5 shrink-0" />
                <span>{streakStatus.remainingFreezesAfterSave}</span>
                <span className="hidden md:inline text-[11px] font-bold">
                  Freeze
                </span>
              </span>
            </button>

            {/* Account / PIN Sync Button */}
            <button
              type="button"
              onClick={onOpenLogin}
              title={
                session
                  ? `Hồ sơ đang đồng bộ: ${session.displayAlias} (bấm để xem tiến độ hoặc đổi tài khoản)`
                  : "Đặt biệt danh & mã PIN 4 số để đồng bộ chuỗi ngày và tiến độ giữa các thiết bị"
              }
              aria-label={
                session
                  ? `Hồ sơ học viên ${session.displayAlias}`
                  : "Lưu tiến độ bằng biệt danh và mã PIN 4 số"
              }
              className={`min-h-[38px] px-3 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                session
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
                  : "bg-slate-900 border-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              {session ? (
                <>
                  <UserCheck className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span className="hidden sm:inline text-[11px] font-semibold text-emerald-800">
                    Hồ sơ:
                  </span>
                  <span className="max-w-[96px] sm:max-w-[130px] truncate">
                    {session.displayAlias}
                  </span>
                </>
              ) : (
                <>
                  <KeyRound className="w-3.5 h-3.5 shrink-0" />
                  <span>Lưu tiến độ</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Horizontal Level Selector Bar */}
        <div className="border-t border-[#ECE4D7] bg-[#FCF9F3]/95">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2">
            <div
              role="tablist"
              aria-label="Chọn cấp độ tiếng Nhật"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
            >
              {LEVEL_ORDER.map((level) => {
                const isActive = level === selectedLevel;
                const topicsInLevel = getTopicsMetaByLevel(level);
                const passedInLevel = topicsInLevel.filter((t) =>
                  isTopicCompleted(t.topicId, progressMap)
                ).length;
                const isInGoal = goalProgress.goal.levels.includes(level);

                return (
                  <button
                    key={level}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectLevel(level)}
                    className={`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                      isActive
                        ? "bg-slate-900 text-white shadow-sm"
                        : isInGoal
                        ? "bg-amber-50/90 text-slate-800 hover:bg-amber-100/80"
                        : "bg-[#EFEAE0]/80 text-slate-600 hover:bg-[#E7E0D3] hover:text-slate-900"
                    }`}
                  >
                    <span>{level}</span>
                    {passedInLevel > 0 && (
                      <span
                        className={`text-[11px] tabular-nums font-semibold ${
                          isActive ? "text-emerald-300" : "text-emerald-700"
                        }`}
                      >
                        {passedInLevel}/{topicsInLevel.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Quiet Community Links Strip Right Under Header */}
      <div className="border-b border-[#E5DDD0]/75 bg-[#F4EFE4]/80 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
          <span className="font-semibold text-[#6F6252] hidden sm:inline">
            Kết nối cộng đồng học tiếng Nhật mỗi ngày
          </span>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="https://www.facebook.com/vituonglaidatn1tiengnhat"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#3D4B5C] hover:text-[#1877F2] transition-colors py-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-3.5 h-3.5 fill-current shrink-0 text-[#1877F2]"
              >
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
              </svg>
              <span>Fanpage: Vì tương lai đạt N1 tiếng Nhật</span>
            </a>

            <span className="text-[#C8BCAE] select-none" aria-hidden="true">
              ·
            </span>

            <a
              href="https://www.tiktok.com/@jpoplovesong"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#3D4B5C] hover:text-slate-950 transition-colors py-0.5"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-3.5 h-3.5 fill-current shrink-0 text-slate-900"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.34 6.34 0 0 0-.86-.06A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z" />
              </svg>
              <span>TikTok: @jpoplovesong</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 pb-safe space-y-6">
        {/* Personalized Learning Goal Roadmap + Daily Streak Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Personalized Learning Goal & Roadmap Card */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-slate-200/85 p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-4">
            {/* Goal Selector Header */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-800">
                  <Target className="w-4 h-4 shrink-0" />
                  <span>Mục tiêu của bạn</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenRoadmapModal}
                  title="Lưu thông tin và mục tiêu lộ trình học tập của bạn"
                  className={`min-h-[30px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    roadmapProfile
                      ? "bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
                      : "bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100"
                  }`}
                >
                  <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="max-w-[130px] truncate">
                    {roadmapProfile
                      ? `Lộ trình: ${roadmapProfile.name}`
                      : "Lưu lộ trình"}
                  </span>
                </button>
              </div>

              {/* Scrollable Goal Selector Buttons */}
              <div
                role="radiogroup"
                aria-label="Chọn mục tiêu học tiếng Nhật"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
              >
                {LEARNING_GOALS.map((goal) => {
                  const selected = goal.id === learningGoal;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => onSelectGoal(goal.id)}
                      className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all border ${
                        selected
                          ? "bg-sky-600 border-sky-600 text-white shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {goal.label}
                    </button>
                  );
                })}
              </div>

              {/* Level Chain + Single Consolidated Primary Goal Progress Indicator */}
              <div className="mt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1 text-[11px] font-bold text-slate-600">
                    {goalProgress.goal.levels.map((lvl, idx) => {
                      const lvlTopics = getTopicsMetaByLevel(lvl);
                      const lvlDone =
                        lvlTopics.length > 0 &&
                        lvlTopics.every((t) =>
                          isTopicCompleted(t.topicId, progressMap)
                        );
                      const isCurrentRecLvl =
                        goalProgress.recommendedTopic.level === lvl;
                      return (
                        <React.Fragment key={lvl}>
                          {idx > 0 && (
                            <span className="text-slate-400" aria-hidden="true">
                              →
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => onSelectLevel(lvl)}
                            className={`cursor-pointer hover:underline ${
                              lvlDone
                                ? "text-emerald-700"
                                : isCurrentRecLvl
                                ? "text-sky-800 font-extrabold"
                                : "text-slate-600"
                            }`}
                          >
                            {lvl}
                            {lvlDone ? " ✓" : ""}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <span className="text-xs font-extrabold text-slate-800 tabular-nums whitespace-nowrap">
                    {goalProgress.percentComplete}% hoàn thành{" "}
                    <span className="font-semibold text-slate-600">
                      ({goalProgress.completedTopics}/{goalProgress.totalTopics} bài)
                    </span>
                  </span>
                </div>

                <div className="mt-1.5 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 transition-all duration-300"
                    style={{ width: `${goalProgress.percentComplete}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Next Recommended Lesson Box */}
            <div className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <MascotThumbnail
                  mascot={goalProgress.recommendedTopic.mascotId}
                  className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-orange-700">
                    <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500 shrink-0" />
                    <span className="truncate">
                      Đề xuất tiếp theo · {goalProgress.recommendedTopic.level} · Chặng{" "}
                      {goalProgress.recommendedTopic.stageNumber}
                    </span>
                  </div>
                  <div className="mt-0.5 text-sm sm:text-base font-extrabold text-slate-900 truncate jp-wrap">
                    {goalProgress.recommendedTopic.topicTitle}
                  </div>
                  <div className="text-xs text-slate-600 truncate jp-wrap">
                    {goalProgress.recommendedTopic.stageTitle}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={loadingTopicId !== null}
                onClick={() =>
                  onSelectTopic(goalProgress.recommendedTopic.topicId)
                }
                className="min-h-[42px] px-3.5 sm:px-4 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 active:scale-[0.985] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer transition-all whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>
                  {loadingTopicId === goalProgress.recommendedTopic.topicId
                    ? "Đang mở..."
                    : "Học tiếp"}
                </span>
              </button>
            </div>
          </div>

          {/* Daily Streak, Freeze & Sparkling Badge Card */}
          <div
            className={`lg:col-span-5 rounded-[24px] border p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-3 ${
              streakStatus.isProtectedByFreeze
                ? "bg-gradient-to-br from-sky-50/95 via-white to-cyan-50/80 border-sky-200/90"
                : "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/75 border-amber-200/80"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBadges}
                className="shrink-0 cursor-pointer hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-amber-500 rounded-2xl"
                aria-label="Mở bộ sưu tập huy hiệu và đóng băng chuỗi"
              >
                <SparklingBadgeIcon
                  days={
                    highestBadge
                      ? highestBadge.days
                      : nextMilestone?.days ?? 5
                  }
                  unlocked={Boolean(highestBadge)}
                  size={66}
                />
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-xs font-extrabold tabular-nums">
                  {streakStatus.isProtectedByFreeze ? (
                    <ShieldCheck className="w-4 h-4 shrink-0 text-sky-600" />
                  ) : (
                    <Flame
                      className={`w-4 h-4 shrink-0 ${
                        completedToday
                          ? "text-orange-500 fill-orange-500"
                          : "text-amber-500"
                      }`}
                    />
                  )}
                  <span
                    className={
                      streakStatus.isProtectedByFreeze
                        ? "text-sky-700"
                        : "text-orange-700"
                    }
                  >
                    Chuỗi {effectiveStreak} ngày liên tiếp
                  </span>
                </div>

                <div className="mt-0.5 text-sm font-extrabold text-slate-900 truncate">
                  {highestBadge
                    ? highestBadge.title
                    : "Chưa mở khóa huy hiệu đầu tiên"}
                </div>

                <p
                  className={`mt-0.5 text-xs leading-snug ${
                    streakStatus.isProtectedByFreeze
                      ? "text-sky-900 font-semibold"
                      : "text-slate-700"
                  }`}
                >
                  {streakStatus.isProtectedByFreeze
                    ? `Đang đóng băng bảo vệ (nghỉ ${streakStatus.missedDays} ngày) — Học 1 bài hôm nay để nối chuỗi!`
                    : completedToday
                    ? "Hôm nay đã giữ chuỗi thành công! Tiếp tục duy trì nhịp học nhé."
                    : "Hoàn thành 1 bài hôm nay để thắp lửa giữ chuỗi."}
                </p>
              </div>
            </div>

            {/* Compact Streak Freeze Strip */}
            <button
              type="button"
              onClick={onOpenBadges}
              className="w-full rounded-2xl bg-sky-50/90 hover:bg-sky-100/80 border border-sky-200/80 px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1 shrink-0">
                  {Array.from({ length: MAX_STREAK_FREEZES }).map((_, idx) => {
                    const isReady = idx < streakStatus.remainingFreezesAfterSave;
                    const isPendingUse =
                      !isReady && idx < streakStatus.storedFreezes;
                    return (
                      <span
                        key={idx}
                        className={`h-6 w-6 rounded-lg border inline-flex items-center justify-center ${
                          isReady
                            ? "bg-sky-500 border-sky-500 text-white"
                            : isPendingUse
                            ? "bg-cyan-100 border-cyan-300 border-dashed text-cyan-600"
                            : "bg-white border-sky-200/80 text-slate-300"
                        }`}
                      >
                        <Snowflake className="w-3.5 h-3.5" />
                      </span>
                    );
                  })}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold text-sky-900 tabular-nums truncate">
                    Đóng băng chuỗi: {streakStatus.remainingFreezesAfterSave}/
                    {MAX_STREAK_FREEZES}
                  </div>
                  <div className="text-[11px] font-semibold text-sky-700/90 tabular-nums truncate">
                    {isFreezeFull
                      ? `Đầy ${MAX_STREAK_FREEZES}/${MAX_STREAK_FREEZES} Freeze · Tự động giữ chuỗi tối đa 3 ngày`
                      : `Hôm nay: ${streakStatus.lessonsTowardsNextFreeze}/${LESSONS_PER_FREEZE} bài → +1 Freeze`}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-sky-500 shrink-0" />
            </button>

            <div className="pt-2 border-t border-amber-900/8">
              {nextMilestone ? (
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-600 tabular-nums">
                    <span className="truncate">
                      Mốc kế tiếp: {nextMilestone.title} ({nextMilestone.days}{" "}
                      ngày)
                    </span>
                    <button
                      type="button"
                      onClick={onOpenBadges}
                      className="text-amber-700 hover:text-amber-900 inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trophy className="w-3 h-3" />
                      <span>
                        {profile.unlockedBadgeDays.length}/{STREAK_BADGES.length}
                      </span>
                    </button>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-amber-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-400 to-rose-500 transition-all duration-300"
                      style={{ width: `${nextProgressPct}%` }}
                    />
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenBadges}
                  className="text-xs font-bold text-amber-800 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Xem toàn bộ bộ sưu tập huy hiệu</span>
                </button>
              )}

              {!session && (
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="mt-2.5 text-[11px] font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>
                    Đặt biệt danh + PIN 4 số để lưu chuỗi & không mất tiến độ
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Mistakes Notebook Quick Launcher (Sổ tay "Câu hay sai") */}
        <section
          className={`rounded-[24px] border p-4 sm:p-5 shadow-xs transition-colors ${
            mistakeCount > 0
              ? "bg-gradient-to-r from-rose-50/90 via-white to-amber-50/70 border-rose-200/85"
              : "bg-white border-slate-200/80"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div
                className={`h-11 w-11 rounded-2xl border flex items-center justify-center shrink-0 ${
                  mistakeCount > 0
                    ? "bg-rose-100/90 border-rose-200 text-rose-700"
                    : "bg-slate-100 border-slate-200 text-slate-500"
                }`}
              >
                <NotebookPen className="w-5 h-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                    Sổ tay Câu hay sai
                  </h2>
                  <span
                    className={`text-xs font-extrabold tabular-nums ${
                      mistakeCount > 0 ? "text-rose-700" : "text-emerald-700"
                    }`}
                  >
                    ·{" "}
                    {mistakeCount > 0
                      ? `${mistakeCount} câu cần ôn`
                      : "Không có câu sai tồn đọng"}
                  </span>
                </div>

                {mistakeCount > 0 ? (
                  <p className="mt-0.5 text-xs text-slate-600 leading-relaxed tabular-nums">
                    Ưu tiên câu sai nhiều nhất (tối đa 10 câu/lượt) · Trả lời
                    đúng sẽ tự động xóa dần khỏi sổ tay.
                    {mistakeLevelBreakdown.length > 0 && (
                      <span className="block sm:inline sm:ml-1.5 font-semibold text-slate-700">
                        {mistakeLevelBreakdown
                          .map((item) => `${item.level}: ${item.count}`)
                          .join(" · ")}
                      </span>
                    )}
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                    Khi làm sai bất kỳ câu nào từ Nhập môn đến N1 &amp; Kaiwa,
                    hệ thống sẽ tự động lưu vào đây để bạn ôn riêng.
                  </p>
                )}
              </div>
            </div>

            {mistakeCount > 0 && (
              <button
                type="button"
                disabled={loadingTopicId !== null}
                onClick={onStartMistakeReview}
                className="min-h-[42px] px-4 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 active:scale-[0.985] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer transition-all whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>
                  {loadingTopicId === MISTAKE_REVIEW_TOPIC_ID
                    ? "Đang chuẩn bị..."
                    : `Ôn câu hay sai (${Math.min(10, mistakeCount)} câu)`}
                </span>
              </button>
            )}
          </div>
        </section>

        {/* Progressive Stages List for Selected Level */}
        <section className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  Lộ trình {selectedLevel}
                </h2>
                <span className="text-xs sm:text-sm text-slate-600 font-semibold tabular-nums whitespace-nowrap">
                  {levelTopics.length} chủ đề · {levelStages.length} chặng
                </span>
              </div>

              {/* Compact Furigana Display Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={showFurigana}
                onClick={onToggleFurigana}
                title={
                  showFurigana
                    ? "Đang bật Furigana trên chữ Hán — Bấm để ẩn luyện đọc Kanji thuần"
                    : "Đang ẩn Furigana (luyện đọc Kanji thuần) — Bấm để bật lại"
                }
                className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  showFurigana
                    ? "bg-sky-50 border-sky-300 text-sky-900 hover:bg-sky-100/80"
                    : "bg-white border-slate-300 text-slate-800 hover:bg-slate-50"
                }`}
              >
                <span className="font-jp font-extrabold text-sm leading-none">
                  {showFurigana ? "あ" : "漢"}
                </span>
                <span>Furigana: {showFurigana ? "Bật" : "Tắt"}</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-4.5 w-8 items-center rounded-full transition-colors ${
                    showFurigana ? "bg-sky-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      showFurigana ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </span>
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-700 leading-relaxed max-w-2xl jp-wrap">
              {LEVEL_DESCRIPTIONS[selectedLevel]}
            </p>
          </div>

          <div className="space-y-6">
            {levelStages.map((stage) => (
              <div key={`${selectedLevel}-stage-${stage.stageNumber}`}>
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`inline-flex h-7 min-w-7 px-2 items-center justify-center rounded-lg text-xs font-black tabular-nums shrink-0 ${
                        stage.isStageCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-900 text-white"
                      }`}
                    >
                      {stage.stageNumber}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                      Chặng {stage.stageNumber}: {stage.stageTitle}
                    </h3>
                  </div>

                  <span
                    className={`text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                      stage.isStageCompleted
                        ? "text-emerald-700"
                        : "text-slate-500"
                    }`}
                  >
                    {stage.isStageCompleted
                      ? "Hoàn thành chặng ✓"
                      : `${stage.completedCount}/${stage.topics.length} bài đạt`}
                  </span>
                </div>

                {/* Topic Cards inside this Stage */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {stage.topics.map((topic: QuizTopicMeta) => {
                    const theme = TOPIC_THEMES[topic.themeColor];
                    const progress = progressMap[topic.topicId];
                    const bestScore = progress?.bestScore ?? null;
                    const totalQ = topic.questionCount;
                    const percent =
                      bestScore !== null
                        ? Math.round((bestScore / totalQ) * 100)
                        : 0;
                    const status = getTopicCardStatus(
                      topic,
                      goalProgress,
                      levelTopics,
                      progressMap
                    );
                    const isOpening = loadingTopicId === topic.topicId;

                    return (
                      <button
                        key={topic.topicId}
                        type="button"
                        disabled={loadingTopicId !== null}
                        onClick={() => onSelectTopic(topic.topicId)}
                        className={`group relative overflow-hidden rounded-[24px] border ${
                          status === "recommended"
                            ? "border-orange-400/90 ring-2 ring-orange-200/80 shadow-sm"
                            : status === "completed"
                            ? "border-emerald-300/90"
                            : theme.border
                        } bg-gradient-to-br ${theme.gradient} p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.985] disabled:opacity-75 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 flex flex-col justify-between min-h-[182px]`}
                      >
                        <TopicPatternSvg
                          patternId={topic.patternId}
                          color={theme.patternTint}
                          opacity={0.09}
                        />

                        {/* Top Row: Status + Title + Mascot */}
                        <div className="relative z-10 flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 mb-1.5">
                              {renderStatusCue(status)}
                              <span
                                className="text-slate-400 text-xs"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                                {totalQ} câu
                              </span>
                            </div>

                            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug text-balance jp-wrap group-hover:text-slate-950">
                              {topic.topicTitle}
                            </h4>
                            <p className="mt-1 text-xs sm:text-[13px] text-slate-700 leading-relaxed jp-wrap">
                              {topic.subtitle}
                            </p>
                          </div>

                          <div className="shrink-0 -mt-1 -mr-1 transition-transform duration-200 group-hover:scale-105">
                            <MascotThumbnail
                              mascot={topic.mascotId}
                              className="w-15 h-15 sm:w-17 sm:h-17"
                            />
                          </div>
                        </div>

                        {/* Bottom Row: High Score Progress + Action Cue */}
                        <div className="relative z-10 mt-4 pt-3 border-t border-slate-900/10">
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                            {bestScore !== null ? (
                              <span className="inline-flex items-center gap-1 text-slate-800 tabular-nums">
                                <span>
                                  Cao nhất:{" "}
                                  <strong>
                                    {bestScore}/{totalQ}
                                  </strong>{" "}
                                  ({percent}%)
                                </span>
                              </span>
                            ) : (
                              <span className="text-slate-600 font-medium">
                                Chưa luyện tập
                              </span>
                            )}

                            <span
                              className={`inline-flex items-center gap-0.5 font-bold ${
                                status === "recommended"
                                  ? "text-orange-700"
                                  : theme.accentText
                              }`}
                            >
                              <span>
                                {isOpening
                                  ? "Đang tải..."
                                  : bestScore !== null
                                  ? "Luyện lại"
                                  : "Bắt đầu"}
                              </span>
                              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>

                          <div className="mt-2 h-1.5 w-full rounded-full bg-white/75 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                status === "completed"
                                  ? "bg-emerald-500"
                                  : theme.accentBg
                              }`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Calm Rustic Japanese Footer with Contact Info & Subtle Creator Credit */}
      <footer className="mt-8 border-t border-[#E5DDD0]/90 bg-[#F3EDE0]/75 pb-safe">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="space-y-1.5 max-w-md">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/aistudio/logo_5df55a71.png"
                  alt=""
                  className="h-6 w-6 rounded-md object-contain opacity-90"
                />
                <span className="text-sm font-extrabold text-[#2F2A24]">
                  Ghiền tiếng Nhật
                </span>
                <span className="text-xs font-semibold text-[#635646]">
                  · ghientiengnhat.io.vn
                </span>
              </div>
              <p className="text-xs text-[#55493C] leading-relaxed jp-wrap">
                <span className="font-jp font-semibold text-[#473D31]">
                  毎日少しずつ
                </span>{" "}
                — Mỗi ngày 10 câu phản xạ nhẹ nhàng từ Nhập môn, JLPT N5–N1 đến
                Kaiwa thực tế.
              </p>
            </div>

            <div className="space-y-1.5 text-xs text-[#4F4438]">
              <div className="font-extrabold text-[#2F2A24]">
                Liên hệ &amp; Cộng đồng
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href="https://www.facebook.com/vituonglaidatn1tiengnhat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-[#1877F2] underline-offset-2 hover:underline transition-colors"
                >
                  Fanpage: Vì tương lai đạt N1 tiếng Nhật
                </a>
                <span className="text-[#A89A89]" aria-hidden="true">
                  ·
                </span>
                <a
                  href="https://www.tiktok.com/@jpoplovesong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-slate-950 underline-offset-2 hover:underline transition-colors"
                >
                  TikTok: @jpoplovesong
                </a>
              </div>
              <p className="text-[11px] text-[#5F5345]">
                Góp ý bài học, báo lỗi từ vựng hoặc hợp tác: nhắn tin trực tiếp
                qua Fanpage.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4DBCC]/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5F5345]">
            <span>© {new Date().getFullYear()} Ghiền tiếng Nhật</span>

            {/* Subtly fading creator signature ("ẩn ẩn hiện hiện") */}
            <span
              tabIndex={0}
              className="creator-ghost inline-flex items-center gap-1.5 font-medium tracking-wide text-[#736452] select-none cursor-default focus:outline-none"
              title="Người dựng ứng dụng: Ming Hoang"
            >
              <span
                aria-hidden="true"
                className="font-jp inline-flex items-center justify-center px-1 py-0.5 rounded border border-[#B95D4B]/45 text-[10px] font-bold text-[#9C4434]/80 leading-none"
              >
                明
              </span>
              <span>Dựng bởi Ming Hoang</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
