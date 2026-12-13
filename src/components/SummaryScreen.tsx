import React, { useEffect, useState } from "react";
import {
  RotateCcw,
  LayoutGrid,
  Volume2,
  CheckCircle2,
  Award,
  ChevronDown,
  ChevronUp,
  Flame,
  ArrowRight,
  KeyRound,
  Trophy,
  Target,
  BookOpen,
  Snowflake,
  ShieldCheck,
  NotebookPen,
  Copy,
  Check,
  Download,
  Share2,
  Loader2,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  AnswerRecord,
  AuthSession,
  LearnerProfile,
  LearningGoalId,
  LessonCompletionOutcome,
  MistakesMap,
  ProgressMap,
  QuizOption,
  QuizTopic,
} from "../types";
import { TOPIC_THEMES } from "../utils/themeStyles";
import {
  SpeechPlaybackState,
  audioEngine,
  extractJapaneseForSpeech,
  hasJapaneseChars,
} from "../utils/audioEngine";
import {
  MISTAKE_REVIEW_TOPIC_ID,
  getSummaryRecommendation,
  preloadLevelTopics,
} from "../data/quizData";
import {
  LESSONS_PER_FREEZE,
  MAX_STREAK_FREEZES,
  getBadgeByDays,
  getHighestUnlockedBadge,
  getNextMilestoneBadge,
  getStreakStatus,
} from "../data/badgesData";
import { formatSafeDisplayAlias } from "../utils/security";
import {
  buildShareSummaryText,
  downloadAchievementCardPng,
} from "../utils/shareCardCanvas";
import { MascotThumbnail } from "./MascotThumbnail";
import { TopicPatternSvg } from "./TopicPatternSvg";
import { SparklingBadgeIcon } from "./SparklingBadgeIcon";

interface SummaryScreenProps {
  topic: QuizTopic;
  records: AnswerRecord[];
  bestScore: number;
  isNewBest: boolean;
  soundEnabled: boolean;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  learningGoal: LearningGoalId;
  progressMap: ProgressMap;
  mistakesMap: MistakesMap;
  profile: LearnerProfile;
  session: AuthSession | null;
  outcome: LessonCompletionOutcome | null;
  loadingTopicId: string | null;
  onRetry: () => void;
  onStartTopicById: (topicId: string) => void;
  onStartMistakeReview: () => void;
  onBackToTopics: () => void;
  onOpenLogin: () => void;
  onOpenBadges: () => void;
}

function getPraiseByScore(
  percent: number,
  isMistakeReview?: boolean
): { title: string; subtitle: string } {
  if (isMistakeReview) {
    if (percent === 100) {
      return {
        title: "Càn quét sạch điểm yếu!",
        subtitle:
          "Bạn đã trả lời đúng toàn bộ lượt ôn câu hay sai. Các câu đạt chuẩn đã được xóa khỏi sổ tay!",
      };
    }
    if (percent >= 70) {
      return {
        title: "Tiến bộ rõ rệt!",
        subtitle:
          "Những câu bạn làm đúng đã được giảm lỗi hoặc xóa khỏi sổ tay. Tiếp tục giữ nhịp nhé!",
      };
    }
    return {
      title: "Ôn lại là cách nhớ lâu nhất!",
      subtitle:
        "Nghe phát âm và xem giải thích các câu còn nhầm bên dưới rồi làm thêm lượt nữa nhé!",
    };
  }

  if (percent === 100) {
    return {
      title: "Xuất sắc tuyệt đối!",
      subtitle:
        "Bạn đã nắm trọn cả 10 câu không sai một nhịp nào. Sẵn sàng tiến sang bước kế tiếp!",
    };
  }
  if (percent >= 80) {
    return {
      title: "Rất ấn tượng!",
      subtitle:
        "Phản xạ tiếng Nhật của bạn cực kỳ tốt. Bạn đã vượt qua bài học này để mở bước tiếp theo!",
    };
  }
  if (percent >= 70) {
    return {
      title: "Đã đạt chuẩn hoàn thành!",
      subtitle:
        "Bạn đạt từ 70% trở lên và hoàn thành chủ đề này trong lộ trình. Ôn nhanh vài câu nhầm rồi học tiếp nhé!",
    };
  }
  return {
    title: "Cần củng cố thêm một chút!",
    subtitle:
      "Đạt từ 70% (7/10) để hoàn thành chặng này. Nghe lại phát âm hoặc làm bài bổ trợ bên dưới là vững ngay!",
  };
}

function renderRubyOption(option: QuizOption, showFurigana: boolean) {
  const hasDistinctFurigana = Boolean(
    option.furigana && option.furigana.trim() !== option.kanji.trim()
  );
  if (showFurigana && hasDistinctFurigana) {
    return (
      <ruby>
        {option.kanji}
        <rp>(</rp>
        <rt className="font-jp text-[11px] font-semibold text-slate-600">
          {option.furigana}
        </rt>
        <rp>)</rp>
      </ruby>
    );
  }
  return option.kanji;
}

async function copyTextSafely(text: string): Promise<boolean> {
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

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  topic,
  records,
  bestScore,
  isNewBest,
  soundEnabled,
  showFurigana,
  onToggleFurigana,
  learningGoal,
  progressMap,
  mistakesMap,
  profile,
  session,
  outcome,
  loadingTopicId,
  onRetry,
  onStartTopicById,
  onStartMistakeReview,
  onBackToTopics,
  onOpenLogin,
  onOpenBadges,
}) => {
  const total = records.length || 10;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const score100 = Math.round((correctCount / total) * 100);
  const wrongRecords = records.filter((r) => !r.isCorrect);
  const [showAllReview, setShowAllReview] = useState(false);

  const [copyFeedback, setCopyFeedback] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const [downloadState, setDownloadState] = useState<
    "idle" | "saving" | "done" | "error"
  >("idle");
  const [playback, setPlayback] = useState<SpeechPlaybackState>({
    slotId: null,
    status: "idle",
  });

  useEffect(() => {
    return audioEngine.onPlaybackState(setPlayback);
  }, []);

  const theme = TOPIC_THEMES[topic.themeColor];
  const praise = getPraiseByScore(score100, topic.isMistakeReview);

  const recommendation = getSummaryRecommendation(
    topic.topicId,
    score100,
    learningGoal,
    progressMap
  );

  // Preload recommended or remedial topic's level chunk so clicking opens instantaneously
  useEffect(() => {
    if (recommendation.nextTopic) {
      preloadLevelTopics(recommendation.nextTopic.level);
    }
    if (recommendation.remedialTopic) {
      preloadLevelTopics(recommendation.remedialTopic.level);
    }
  }, [recommendation.nextTopic, recommendation.remedialTopic]);

  const newlyUnlocked = outcome?.newlyUnlockedBadges ?? [];
  const featuredNewBadge =
    newlyUnlocked.length > 0
      ? getBadgeByDays(newlyUnlocked[newlyUnlocked.length - 1])
      : null;

  const streakStatus = getStreakStatus(profile);
  const currentStreak = outcome?.newStreak ?? streakStatus.effectiveStreak;
  const highestBadge = getHighestUnlockedBadge(profile.unlockedBadgeDays);
  const nextMilestone = getNextMilestoneBadge(
    currentStreak,
    profile.unlockedBadgeDays
  );
  const freezesUsedToday = outcome?.freezesUsedToday ?? 0;
  const freezeEarnedThisLesson = outcome?.freezeEarnedThisLesson ?? false;

  const mistakesCleared = outcome?.mistakesCleared ?? 0;
  const mistakesReduced = outcome?.mistakesReduced ?? 0;
  const mistakesRecorded = outcome?.mistakesRecorded ?? 0;
  const remainingMistakeCount = Object.keys(mistakesMap).length;

  const safeDisplayAlias = formatSafeDisplayAlias(
    session?.displayAlias || profile.displayAlias,
    "Học viên"
  );

  const sharePayload = {
    displayAlias: safeDisplayAlias,
    goalLabel: recommendation.goalProgress.goal.label,
    levelLabel: topic.isMistakeReview ? "Ôn điểm yếu" : topic.level,
    topicTitle: topic.topicTitle,
    score100,
    correctCount,
    totalQuestions: total,
    currentStreak,
    siteUrl: "https://ghientiengnhat.io.vn",
  };

  useEffect(() => {
    if (soundEnabled) {
      audioEngine.playFinishFanfare();
    }
    if (score100 >= 70 || newlyUnlocked.length > 0 || freezeEarnedThisLesson) {
      try {
        confetti({
          particleCount:
            newlyUnlocked.length > 0 || freezeEarnedThisLesson ? 110 : 70,
          spread: newlyUnlocked.length > 0 || freezeEarnedThisLesson ? 90 : 75,
          origin: { x: 0.5, y: 0.35 },
          colors: ["#10B981", "#38BDF8", "#F59E0B", "#EC4899", "#F97316"],
          disableForReducedMotion: true,
        });
      } catch {
        // Ignore confetti errors
      }
    }
    return () => audioEngine.stopSpeech();
  }, [score100, soundEnabled, newlyUnlocked.length, freezeEarnedThisLesson]);

  const speakOpt = (opt: QuizOption, slotId: string) => {
    audioEngine.unlock();
    audioEngine.speakJapanese(opt.speechText || opt.furigana || opt.kanji, {
      slotId,
    });
  };

  const speakPrompt = (promptJp: string, slotId: string) => {
    const clean = extractJapaneseForSpeech(promptJp);
    if (!clean) return;
    audioEngine.unlock();
    audioEngine.speakJapanese(clean, { slotId });
  };

  const renderSpeakerIcon = (slotId: string, sizeClass = "w-4 h-4") => {
    if (playback.slotId === slotId && playback.status === "loading") {
      return <Loader2 className={`${sizeClass} animate-spin`} />;
    }
    if (playback.slotId === slotId && playback.status === "playing") {
      return <Volume2 className={`${sizeClass} animate-pulse`} />;
    }
    return <Volume2 className={sizeClass} />;
  };

  const isSlotActive = (slotId: string) =>
    playback.slotId === slotId && playback.status !== "idle";

  const handleCopyShare = async () => {
    const text = buildShareSummaryText(sharePayload);
    const ok = await copyTextSafely(text);
    setCopyFeedback(ok ? "copied" : "error");
    window.setTimeout(() => setCopyFeedback("idle"), 2600);
  };

  const handleDownloadCard = async () => {
    setDownloadState("saving");
    try {
      const ok = await downloadAchievementCardPng(sharePayload);
      setDownloadState(ok ? "done" : "error");
    } catch {
      setDownloadState("error");
    }
    window.setTimeout(() => setDownloadState("idle"), 2800);
  };

  const reviewItems = showAllReview ? records : wrongRecords;
  const showMistakeBanner =
    topic.isMistakeReview ||
    mistakesCleared > 0 ||
    mistakesReduced > 0 ||
    mistakesRecorded > 0;

  return (
    <div className="min-h-[100dvh] bg-washi-jp text-slate-900 py-5 sm:py-8 px-4 pb-safe">
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Hero Score Summary Card */}
        <section
          className={`relative overflow-hidden rounded-[28px] border ${theme.border} bg-gradient-to-br ${theme.gradient} p-6 sm:p-7 text-center shadow-sm`}
        >
          <TopicPatternSvg
            patternId={topic.patternId}
            color={theme.patternTint}
            opacity={0.09}
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="text-xs sm:text-sm font-bold text-slate-600 mb-2">
              {topic.topicTitle} ·{" "}
              {topic.isMistakeReview ? "Sổ tay điểm yếu" : topic.level}
            </div>

            <MascotThumbnail
              mascot={topic.mascotId}
              className="w-20 h-20 sm:w-22 sm:h-22 mb-2"
            />

            <div className="flex items-baseline justify-center gap-1.5 tabular-nums">
              <span className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900">
                {score100}
              </span>
              <span className="text-xl font-bold text-slate-500">/ 100</span>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-semibold text-slate-700 tabular-nums">
              <span>
                Đúng{" "}
                <strong
                  className={
                    score100 >= 70 ? "text-emerald-700" : "text-amber-700"
                  }
                >
                  {correctCount}/{total}
                </strong>{" "}
                câu
              </span>
              {!topic.isMistakeReview && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Kỷ lục chủ đề:{" "}
                    <strong>
                      {bestScore}/{total}
                    </strong>
                  </span>
                </>
              )}
              {isNewBest && correctCount > 0 && !topic.isMistakeReview && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                    <Award className="w-4 h-4" />
                    Kỷ lục mới
                  </span>
                </>
              )}
            </div>

            <h2 className="mt-3.5 text-xl sm:text-2xl font-extrabold text-slate-900">
              {praise.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 max-w-md leading-relaxed">
              {praise.subtitle}
            </p>
          </div>
        </section>

        {/* Mistakes Notebook Progress Banner */}
        {showMistakeBanner && (
          <section className="rounded-[24px] border border-rose-200/85 bg-gradient-to-r from-rose-50/80 via-white to-emerald-50/60 p-4 sm:p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-rose-100 border border-rose-200 text-rose-700 flex items-center justify-center shrink-0">
                  <NotebookPen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Cập nhật Sổ tay Câu hay sai
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-slate-700 tabular-nums">
                    {mistakesCleared > 0 && (
                      <span className="text-emerald-700 font-bold">
                        Đã xóa sạch {mistakesCleared} câu đã thuộc
                      </span>
                    )}
                    {mistakesReduced > 0 && (
                      <span className="text-sky-700 font-bold">
                        {mistakesCleared > 0 ? "· " : ""}Giảm mức sai{" "}
                        {mistakesReduced} câu
                      </span>
                    )}
                    {mistakesRecorded > 0 && (
                      <span className="text-rose-700">
                        {mistakesCleared > 0 || mistakesReduced > 0 ? "· " : ""}
                        Lưu thêm {mistakesRecorded} câu cần ôn
                      </span>
                    )}
                    <span className="text-slate-500">
                      · Hiện còn <strong>{remainingMistakeCount}</strong> câu
                      trong sổ tay
                    </span>
                  </div>
                </div>
              </div>

              {remainingMistakeCount > 0 && (
                <button
                  type="button"
                  disabled={loadingTopicId !== null}
                  onClick={onStartMistakeReview}
                  className="min-h-[40px] px-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>
                    {loadingTopicId === MISTAKE_REVIEW_TOPIC_ID
                      ? "Đang mở..."
                      : `Ôn tiếp (${Math.min(10, remainingMistakeCount)} câu)`}
                  </span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Smart Next-Step Recommendation Card (>=70% Advance vs <70% Consolidate) */}
        {recommendation.passed && recommendation.nextTopic ? (
          <section className="rounded-[24px] border border-sky-200 bg-gradient-to-br from-sky-50/95 via-white to-indigo-50/75 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-sky-700">
              <span className="inline-flex items-center gap-1.5">
                <Target className="w-4 h-4 shrink-0" />
                <span>
                  Bước tiếp theo trong lộ trình {recommendation.goalProgress.goal.label}
                </span>
              </span>
              <span className="tabular-nums whitespace-nowrap shrink-0 text-slate-600">
                {recommendation.goalProgress.percentComplete}% mục tiêu
              </span>
            </div>

            <div className="mt-2 h-1.5 w-full rounded-full bg-sky-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
                style={{
                  width: `${recommendation.goalProgress.percentComplete}%`,
                }}
              />
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <MascotThumbnail
                mascot={recommendation.nextTopic.mascotId}
                className="w-15 h-15 sm:w-16 sm:h-16 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-indigo-700">
                  {recommendation.nextTopic.level} · Chặng{" "}
                  {recommendation.nextTopic.stageNumber}:{" "}
                  {recommendation.nextTopic.stageTitle}
                </div>
                <h3 className="mt-0.5 text-base sm:text-lg font-extrabold text-slate-900 leading-snug jp-wrap">
                  {recommendation.nextTopic.topicTitle}
                </h3>
                <p className="mt-0.5 text-xs text-slate-700 leading-relaxed jp-wrap">
                  {recommendation.nextTopic.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                disabled={loadingTopicId !== null}
                onClick={() =>
                  onStartTopicById(recommendation.nextTopic!.topicId)
                }
                className="w-full min-h-[48px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 active:scale-[0.985] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>
                  {loadingTopicId === recommendation.nextTopic.topicId
                    ? "Đang tải bài học..."
                    : "Học tiếp bài gợi ý"}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onRetry}
                  className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>
                    {topic.isMistakeReview
                      ? remainingMistakeCount > 0
                        ? "Ôn tiếp câu sai"
                        : "Về trang chủ"
                      : "Làm lại bài này"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onBackToTopics}
                  className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <LayoutGrid className="w-4 h-4" />
                  <span>Xem toàn lộ trình</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-[24px] border border-amber-200 bg-gradient-to-br from-amber-50/90 via-white to-rose-50/60 p-5 shadow-sm space-y-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>
                  {recommendation.passed
                    ? `Bạn đã hoàn thành toàn bộ lộ trình ${recommendation.goalProgress.goal.label}!`
                    : "Gợi ý củng cố trước khi sang chặng mới"}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {recommendation.passed
                  ? "Bạn có thể nâng mục tiêu lên cấp độ JLPT tiếp theo ngay trên trang chủ hoặc ôn lại chủ đề này để chạm mốc 100 điểm."
                  : `Bạn đang đạt ${score100}%. Hãy ôn lại bài này để vượt mốc 70% hoặc luyện nhanh chủ đề bổ trợ liên quan ngay bên dưới.`}
              </p>
            </div>

            {/* Optional Supporting Remedial Topic when < 70% */}
            {!recommendation.passed && recommendation.remedialTopic && (
              <div className="rounded-2xl bg-white border border-amber-200/80 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <MascotThumbnail
                    mascot={recommendation.remedialTopic.mascotId}
                    className="w-12 h-12 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-extrabold text-amber-700">
                      Chủ đề bổ trợ khuyên ôn ·{" "}
                      {recommendation.remedialTopic.level}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 truncate">
                      {recommendation.remedialTopic.topicTitle}
                    </div>
                    {recommendation.remedialReason && (
                      <p className="mt-0.5 text-xs text-slate-600 leading-snug">
                        {recommendation.remedialReason}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={loadingTopicId !== null}
                  onClick={() =>
                    onStartTopicById(recommendation.remedialTopic!.topicId)
                  }
                  className="min-h-[40px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <span>Ôn bổ trợ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onRetry}
                className="min-h-[48px] px-5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.985] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>
                  {topic.isMistakeReview
                    ? "Ôn tiếp câu hay sai"
                    : "Ôn lại bài này ngay"}
                </span>
              </button>

              <button
                type="button"
                onClick={onBackToTopics}
                className="min-h-[48px] px-5 rounded-xl bg-white hover:bg-slate-50 active:scale-[0.985] text-slate-900 border border-slate-200 text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Chọn chủ đề khác</span>
              </button>
            </div>
          </section>
        )}

        {/* Newly Unlocked Sparkling Badge Celebration OR Daily Streak Status */}
        <section className="bg-white rounded-[24px] border border-amber-200/80 shadow-xs p-5">
          {featuredNewBadge ? (
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <SparklingBadgeIcon
                days={featuredNewBadge.days}
                unlocked={true}
                size={88}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                  Mở khóa huy hiệu lấp lánh mới!
                </div>
                <h3 className="mt-0.5 text-lg sm:text-xl font-black text-slate-900">
                  {featuredNewBadge.title} ({featuredNewBadge.days} ngày)
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {featuredNewBadge.tagline}
                </p>
                <button
                  type="button"
                  onClick={onOpenBadges}
                  className="mt-2.5 text-xs font-bold text-amber-700 hover:text-amber-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5" />
                  <span>Xem bộ sưu tập huy hiệu</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <SparklingBadgeIcon
                  days={
                    highestBadge
                      ? highestBadge.days
                      : nextMilestone?.days ?? 5
                  }
                  unlocked={Boolean(highestBadge)}
                  size={58}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-sm font-extrabold text-orange-700 tabular-nums">
                    <Flame className="w-4 h-4 text-orange-500 fill-orange-500 shrink-0" />
                    <span>
                      Chuỗi hiện tại: {currentStreak} ngày
                      {outcome?.streakIncrementedToday ? " (+1 hôm nay!)" : ""}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {nextMilestone
                      ? `Còn ${Math.max(
                          1,
                          nextMilestone.days - currentStreak
                        )} ngày nữa để mở khóa huy hiệu "${
                          nextMilestone.title
                        }" (${nextMilestone.days} ngày).`
                      : "Bạn đã sở hữu đầy đủ các huy hiệu chuỗi ngày cao quý nhất!"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenBadges}
                className="min-h-[38px] px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Xem huy hiệu
              </button>
            </div>
          )}

          {/* Streak Freeze Status Strip (Auto-rescued, Earned +1, or Daily 10-lesson progress) */}
          <div className="mt-3.5 pt-3.5 border-t border-slate-100 space-y-2">
            {freezesUsedToday > 0 && (
              <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-sky-900">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                <span>
                  Đã tự động dùng {freezesUsedToday} Đóng băng (Freeze) để cứu
                  chuỗi {currentStreak} ngày của bạn!
                </span>
              </div>
            )}

            {freezeEarnedThisLesson && (
              <div className="rounded-xl bg-gradient-to-r from-sky-50 via-cyan-50 to-indigo-50 border border-sky-200 px-3.5 py-2.5 flex items-center gap-2 text-xs font-extrabold text-sky-900">
                <Snowflake className="w-4 h-4 text-sky-600 shrink-0" />
                <span>
                  Chúc mừng! Hoàn thành {streakStatus.lessonsToday} bài hôm nay
                  → Nhận +1 Freeze bảo vệ chuỗi ({streakStatus.storedFreezes}/
                  {MAX_STREAK_FREEZES})!
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-sky-800 tabular-nums">
                <Snowflake className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <span>
                  Kho Freeze: {streakStatus.storedFreezes}/{MAX_STREAK_FREEZES}
                </span>
              </span>
              <span className="text-slate-600 font-semibold tabular-nums">
                {streakStatus.storedFreezes >= MAX_STREAK_FREEZES
                  ? `Đã đầy ${MAX_STREAK_FREEZES}/${MAX_STREAK_FREEZES} Freeze · Hôm nay: ${streakStatus.lessonsToday} bài`
                  : `Hôm nay: ${streakStatus.lessonsTowardsNextFreeze}/${LESSONS_PER_FREEZE} bài (còn ${streakStatus.lessonsRemainingForNextFreeze} bài → +1 Freeze)`}
              </span>
            </div>
          </div>

          {!session && (
            <div className="mt-3.5 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-600">
                Đặt biệt danh + PIN 4 số để lưu chuỗi{" "}
                <strong>{currentStreak} ngày</strong> &amp; tiếp tục học vào
                ngày mai.
              </span>
              <button
                type="button"
                onClick={onOpenLogin}
                className="text-xs font-extrabold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Lưu tiến độ →</span>
              </button>
            </div>
          )}
        </section>

        {/* Branded Achievement Share Card (Thẻ chia sẻ thành tích) */}
        <section className="bg-white rounded-[24px] border border-slate-200/85 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Share2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Thẻ chia sẻ thành tích</span>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              ghientiengnhat.io.vn
            </span>
          </div>

          {/* Pure JSX Preview of the Exported Share Card */}
          <div className="relative overflow-hidden rounded-[20px] border border-slate-200/90 bg-gradient-to-br from-sky-50/90 via-white to-orange-50/80 p-4 sm:p-5">
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-sky-500 via-indigo-500 to-orange-500"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src="/assets/aistudio/logo_5df55a71.png"
                  alt=""
                  className="h-7 w-7 rounded-lg object-contain shrink-0"
                />
                <span className="text-sm font-black text-slate-900 truncate">
                  Ghiền tiếng Nhật
                </span>
              </div>
              <span className="text-[11px] font-bold text-sky-700 whitespace-nowrap shrink-0">
                ghientiengnhat.io.vn
              </span>
            </div>

            <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-base sm:text-lg font-black text-slate-900 truncate">
                  {safeDisplayAlias}
                </div>
                <div className="text-xs font-bold text-slate-600">
                  Mục tiêu: {recommendation.goalProgress.goal.label} ·{" "}
                  {topic.isMistakeReview ? "Ôn điểm yếu" : topic.level}
                </div>
                <div className="text-xs font-semibold text-slate-500 truncate">
                  Bài học: {topic.topicTitle}
                </div>
                <div className="pt-1 flex items-center gap-1.5 text-xs font-extrabold text-orange-700 tabular-nums">
                  <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 shrink-0" />
                  <span>Chuỗi {currentStreak} ngày liên tiếp</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/95 border border-slate-200/80 px-4 py-3 text-center shrink-0 sm:min-w-[136px]">
                <div className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wide">
                  Điểm số
                </div>
                <div className="mt-0.5 flex items-baseline justify-center gap-1 tabular-nums">
                  <span className="text-3xl font-black text-slate-900">
                    {score100}
                  </span>
                  <span className="text-xs font-bold text-slate-400">/100</span>
                </div>
                <div className="text-[11px] font-semibold text-slate-500 tabular-nums">
                  {correctCount}/{total} câu đúng
                </div>
              </div>
            </div>
          </div>

          {/* Share Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => void handleCopyShare()}
              className="min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.985] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {copyFeedback === "copied" ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Đã sao chép thành tích!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Sao chép link &amp; thành tích</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={downloadState === "saving"}
              onClick={() => void handleDownloadCard()}
              className="min-h-[44px] px-4 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 disabled:opacity-60 active:scale-[0.985] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {downloadState === "done" ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Đã tải ảnh thẻ PNG!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" />
                  <span>
                    {downloadState === "saving"
                      ? "Đang tạo ảnh..."
                      : "Tải ảnh thẻ (PNG)"}
                  </span>
                </>
              )}
            </button>
          </div>

          {(copyFeedback === "error" || downloadState === "error") && (
            <p className="text-xs text-rose-600 font-semibold">
              {copyFeedback === "error"
                ? "Trình duyệt chặn sao chép tự động — bạn có thể chụp màn hình thẻ thành tích ở trên."
                : "Không thể tải ảnh tự động trên trình duyệt này — bạn có thể chụp màn hình thẻ ở trên."}
            </p>
          )}
        </section>

        {/* Quick Review Section */}
        <section className="bg-white rounded-[24px] border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {wrongRecords.length > 0 && !showAllReview
                  ? `Xem lại các câu làm sai (${wrongRecords.length})`
                  : `Toàn bộ từ vựng trong bài (${records.length})`}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Bấm biểu tượng loa để luyện nghe phát âm tiếng Nhật (ja-JP)
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={showFurigana}
                onClick={onToggleFurigana}
                className={`min-h-[34px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap ${
                  showFurigana
                    ? "bg-sky-50 border-sky-200 text-sky-800"
                    : "bg-slate-50 border-slate-200 text-slate-600"
                }`}
              >
                <span className="font-jp font-extrabold">
                  {showFurigana ? "あ" : "漢"}
                </span>
                <span>Furigana: {showFurigana ? "Bật" : "Tắt"}</span>
              </button>

              {wrongRecords.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllReview((v) => !v)}
                  className="text-xs font-bold text-sky-700 hover:text-sky-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {showAllReview ? "Chỉ xem câu sai" : `Xem cả ${records.length} câu`}
                  </span>
                  {showAllReview ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          </div>

          {wrongRecords.length === 0 && !showAllReview ? (
            <div className="py-7 text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800">
                Không có câu nào sai! Bạn đã làm trọn vẹn {total}/{total} câu.
              </p>
              <button
                type="button"
                onClick={() => setShowAllReview(true)}
                className="mt-3 text-xs font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Mở xem lại cả {total} câu để ôn nghe
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 mt-1">
              {reviewItems.map((rec) => {
                const correctOpt =
                  rec.question.correctOption === "A"
                    ? rec.question.optionA
                    : rec.question.optionB;
                const chosenOpt =
                  rec.selectedOption === "A"
                    ? rec.question.optionA
                    : rec.selectedOption === "B"
                    ? rec.question.optionB
                    : null;
                const hasSpeakablePrompt =
                  hasJapaneseChars(rec.question.promptJp) &&
                  Boolean(extractJapaneseForSpeech(rec.question.promptJp));

                return (
                  <div
                    key={rec.question.id}
                    className="py-4 first:pt-3 last:pb-1"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <p className="text-sm font-bold text-slate-900">
                            {rec.question.questionVi}
                          </p>
                          {rec.question.sourceLevel && (
                            <span className="text-[11px] font-bold text-slate-400">
                              · {rec.question.sourceLevel}
                            </span>
                          )}
                        </div>

                        {rec.question.promptJp && (
                          <div className="mt-1 flex items-center gap-1.5">
                            <span className="font-jp text-xs font-semibold text-slate-600">
                              {rec.question.promptJp}
                            </span>
                            {hasSpeakablePrompt && (
                              <button
                                type="button"
                                onClick={() =>
                                  speakPrompt(
                                    rec.question.promptJp,
                                    `prompt-${rec.question.id}`
                                  )
                                }
                                aria-label="Nghe câu ví dụ tiếng Nhật"
                                aria-busy={
                                  playback.slotId ===
                                    `prompt-${rec.question.id}` &&
                                  playback.status === "loading"
                                }
                                className={`h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                                  isSlotActive(`prompt-${rec.question.id}`)
                                    ? "bg-sky-500 text-white ring-2 ring-sky-200"
                                    : "bg-slate-100 hover:bg-sky-100 hover:text-sky-700 text-slate-500"
                                }`}
                              >
                                {renderSpeakerIcon(
                                  `prompt-${rec.question.id}`,
                                  "w-3.5 h-3.5"
                                )}
                              </button>
                            )}
                          </div>
                        )}

                        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-xs font-bold text-emerald-700">
                            Đáp án đúng:
                          </span>
                          <span className="font-jp text-base font-black text-slate-900">
                            {renderRubyOption(correctOpt, showFurigana)}
                          </span>
                          <span className="text-xs font-medium text-slate-600 whitespace-normal break-words">
                            · {correctOpt.romaji}
                          </span>
                        </div>

                        {!rec.isCorrect && (
                          <div className="mt-1.5 flex items-center gap-1.5 flex-wrap text-xs font-semibold text-rose-600">
                            <span>
                              {rec.timedOut
                                ? "Bạn đã hết thời gian ở câu này"
                                : `Bạn đã chọn: ${chosenOpt?.kanji} (${chosenOpt?.meaning})`}
                            </span>
                            {!rec.timedOut && chosenOpt && (
                              <button
                                type="button"
                                onClick={() =>
                                  speakOpt(
                                    chosenOpt,
                                    `chosen-${rec.question.id}`
                                  )
                                }
                                aria-label={`Nghe đáp án đã chọn ${chosenOpt.kanji}`}
                                aria-busy={
                                  playback.slotId ===
                                    `chosen-${rec.question.id}` &&
                                  playback.status === "loading"
                                }
                                className={`h-6 w-6 rounded-md inline-flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                                  isSlotActive(`chosen-${rec.question.id}`)
                                    ? "bg-sky-500 text-white ring-2 ring-sky-200"
                                    : "bg-rose-50 hover:bg-rose-100 text-rose-600"
                                }`}
                              >
                                {renderSpeakerIcon(
                                  `chosen-${rec.question.id}`,
                                  "w-3.5 h-3.5"
                                )}
                              </button>
                            )}
                          </div>
                        )}

                        <p className="mt-1.5 text-xs text-slate-700 leading-relaxed jp-wrap">
                          {rec.question.explanation}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          speakOpt(correctOpt, `correct-${rec.question.id}`)
                        }
                        aria-label={`Nghe phát âm ${correctOpt.kanji}`}
                        aria-busy={
                          playback.slotId === `correct-${rec.question.id}` &&
                          playback.status === "loading"
                        }
                        className={`h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                          isSlotActive(`correct-${rec.question.id}`)
                            ? "bg-sky-500 text-white ring-2 ring-sky-200"
                            : "bg-slate-100 hover:bg-sky-100 hover:text-sky-700 text-slate-600"
                        }`}
                      >
                        {renderSpeakerIcon(
                          `correct-${rec.question.id}`,
                          "w-4 h-4"
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
