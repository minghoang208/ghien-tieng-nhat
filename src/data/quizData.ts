/**
 * Kiến trúc dữ liệu & Bộ máy Lộ trình học tập (Learning Roadmap Engine)
 * ---------------------------------------------------------------------
 * - Trang chủ và bộ tính lộ trình CHỈ đọc `TOPIC_CATALOG` siêu nhẹ (0ms load).
 * - Câu hỏi của từng cấp độ được tách riêng thành 7 module độc lập:
 *   `intro.ts`, `n5.ts`, `n4.ts`, `n3.ts`, `n2.ts`, `n1.ts`, `kaiwa.ts`
 *   và chỉ nạp động (lazy-load + cache) khi người học mở bài ở cấp độ đó.
 */

import {
  GoalRoadmapProgress,
  JlptLevel,
  LearningGoalId,
  MistakesMap,
  ProgressMap,
  QuizQuestion,
  QuizTopic,
  QuizTopicMeta,
  TopicStatus,
} from "../types";
import {
  LEARNING_GOALS,
  LEVEL_DESCRIPTIONS,
  LEVEL_ORDER,
  TOPIC_CATALOG,
  getGoalDef,
} from "./topicCatalog";

export {
  LEARNING_GOALS,
  LEVEL_DESCRIPTIONS,
  LEVEL_ORDER,
  TOPIC_CATALOG,
  getGoalDef,
};

/** Ngưỡng đạt để tính hoàn thành chủ đề: từ 70% (7/10 câu đúng) trở lên */
export const PASS_SCORE_THRESHOLD = 7;

export function isTopicCompleted(
  topicId: string,
  progressMap: ProgressMap
): boolean {
  const rec = progressMap[topicId];
  return Boolean(rec && rec.bestScore >= PASS_SCORE_THRESHOLD);
}

export function getTopicMetaById(topicId: string): QuizTopicMeta | undefined {
  return TOPIC_CATALOG.find((t) => t.topicId === topicId);
}

export function getTopicsMetaByLevel(level: JlptLevel): QuizTopicMeta[] {
  return TOPIC_CATALOG.filter((t) => t.level === level);
}

export interface LevelStageGroup {
  stageNumber: number;
  stageTitle: string;
  topics: QuizTopicMeta[];
  completedCount: number;
  isStageCompleted: boolean;
}

export function getStagesByLevel(
  level: JlptLevel,
  progressMap: ProgressMap
): LevelStageGroup[] {
  const topics = getTopicsMetaByLevel(level);
  const stageMap = new Map<number, LevelStageGroup>();

  for (const topic of topics) {
    let group = stageMap.get(topic.stageNumber);
    if (!group) {
      group = {
        stageNumber: topic.stageNumber,
        stageTitle: topic.stageTitle,
        topics: [],
        completedCount: 0,
        isStageCompleted: false,
      };
      stageMap.set(topic.stageNumber, group);
    }
    group.topics.push(topic);
    if (isTopicCompleted(topic.topicId, progressMap)) {
      group.completedCount += 1;
    }
  }

  return Array.from(stageMap.values())
    .sort((a, b) => a.stageNumber - b.stageNumber)
    .map((g) => ({
      ...g,
      isStageCompleted:
        g.topics.length > 0 && g.completedCount === g.topics.length,
    }));
}

/**
 * Tính toán tiến độ xuyên suốt từ nền tảng lên đến mục tiêu người dùng chọn
 * (VD: Đạt JLPT N3 => Nhập môn -> N5 -> N4 -> N3), trả về % hoàn thành,
 * số chặng còn lại và bài học đề xuất tiếp theo.
 */
export function getGoalRoadmapProgress(
  goalId: LearningGoalId,
  progressMap: ProgressMap
): GoalRoadmapProgress {
  const goal = getGoalDef(goalId);
  const pathTopics: QuizTopicMeta[] = [];

  let totalStages = 0;
  let completedStages = 0;

  for (const level of goal.levels) {
    const stages = getStagesByLevel(level, progressMap);
    totalStages += stages.length;
    for (const st of stages) {
      if (st.isStageCompleted) completedStages += 1;
      pathTopics.push(...st.topics);
    }
  }

  const totalTopics = pathTopics.length;
  const completedTopics = pathTopics.filter((t) =>
    isTopicCompleted(t.topicId, progressMap)
  ).length;
  const percentComplete =
    totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  const firstUncompletedIdx = pathTopics.findIndex(
    (t) => !isTopicCompleted(t.topicId, progressMap)
  );
  const isGoalCompleted = firstUncompletedIdx === -1;

  // If all topics in goal are completed (>= 70%), recommend the topic with lowest bestScore to master 10/10
  let recommendedIdx = firstUncompletedIdx;
  if (recommendedIdx === -1) {
    recommendedIdx = 0;
    let lowestScore = 11;
    pathTopics.forEach((t, idx) => {
      const sc = progressMap[t.topicId]?.bestScore ?? 0;
      if (sc < lowestScore) {
        lowestScore = sc;
        recommendedIdx = idx;
      }
    });
  }

  const recommendedTopic = pathTopics[recommendedIdx] || TOPIC_CATALOG[0];

  return {
    goal,
    pathTopics,
    totalTopics,
    completedTopics,
    percentComplete,
    totalStages,
    completedStages,
    remainingStages: Math.max(0, totalStages - completedStages),
    recommendedTopic,
    recommendedStepNumber: recommendedIdx + 1,
    isGoalCompleted,
  };
}

/**
 * Xác định trạng thái trực quan cho từng thẻ chủ đề trên trang chủ:
 * - "completed": Đã hoàn thành ✓ (>= 70%)
 * - "recommended": Đề xuất học tiếp 🔥
 * - "next": Tiếp theo ngay sau bài đề xuất
 * - "upcoming": Sắp mở khóa / các chặng phía sau
 */
export function getTopicCardStatus(
  topic: QuizTopicMeta,
  goalProgress: GoalRoadmapProgress,
  levelTopics: QuizTopicMeta[],
  progressMap: ProgressMap
): TopicStatus {
  if (isTopicCompleted(topic.topicId, progressMap)) {
    return "completed";
  }

  // Primary recommendation in user's active goal
  if (goalProgress.recommendedTopic.topicId === topic.topicId) {
    return "recommended";
  }

  const inGoalIndex = goalProgress.pathTopics.findIndex(
    (t) => t.topicId === topic.topicId
  );
  if (inGoalIndex >= 0) {
    const recIndex = goalProgress.recommendedStepNumber - 1;
    if (inGoalIndex === recIndex + 1) {
      return "next";
    }
    return "upcoming";
  }

  // When browsing a level outside current goal, highlight the first uncompleted topic of that level
  const firstUncompletedInLevel = levelTopics.findIndex(
    (t) => !isTopicCompleted(t.topicId, progressMap)
  );
  const currentIdxInLevel = levelTopics.findIndex(
    (t) => t.topicId === topic.topicId
  );
  if (currentIdxInLevel === firstUncompletedInLevel) {
    return "recommended";
  }
  if (currentIdxInLevel === firstUncompletedInLevel + 1) {
    return "next";
  }
  return "upcoming";
}

export interface SummaryRecommendation {
  passed: boolean;
  /** Next topic in active goal roadmap (shown prominently when passed >= 70%) */
  nextTopic: QuizTopicMeta | null;
  /** Optional supporting/remedial topic (shown when score < 70%) */
  remedialTopic: QuizTopicMeta | null;
  remedialReason: string | null;
  goalProgress: GoalRoadmapProgress;
}

export function getSummaryRecommendation(
  currentTopicId: string,
  scorePercent: number,
  goalId: LearningGoalId,
  progressMap: ProgressMap
): SummaryRecommendation {
  const passed = scorePercent >= 70;
  const goalProgress = getGoalRoadmapProgress(goalId, progressMap);
  const currentMeta = getTopicMetaById(currentTopicId);

  let nextTopic: QuizTopicMeta | null = null;
  if (passed) {
    // Prefer next uncompleted topic inside the user's goal path
    const idxInGoal = goalProgress.pathTopics.findIndex(
      (t) => t.topicId === currentTopicId
    );
    if (idxInGoal >= 0) {
      // Look forward first in the goal path
      const forwardNext = goalProgress.pathTopics
        .slice(idxInGoal + 1)
        .find((t) => !isTopicCompleted(t.topicId, progressMap));
      nextTopic =
        forwardNext ||
        (goalProgress.recommendedTopic.topicId !== currentTopicId
          ? goalProgress.recommendedTopic
          : goalProgress.pathTopics[idxInGoal + 1] || null);
    } else if (currentMeta) {
      // Learner practiced a topic outside their goal: suggest the next topic in that same level, or return to goal recommendation
      const sameLevel = getTopicsMetaByLevel(currentMeta.level);
      const idxInLevel = sameLevel.findIndex(
        (t) => t.topicId === currentTopicId
      );
      nextTopic =
        sameLevel
          .slice(idxInLevel + 1)
          .find((t) => !isTopicCompleted(t.topicId, progressMap)) ||
        goalProgress.recommendedTopic;
    } else {
      nextTopic = goalProgress.recommendedTopic;
    }
  }

  let remedialTopic: QuizTopicMeta | null = null;
  let remedialReason: string | null = null;
  if (!passed && currentMeta?.remedialTopicId) {
    remedialTopic = getTopicMetaById(currentMeta.remedialTopicId) || null;
    remedialReason = currentMeta.remedialReason || null;
  }

  return {
    passed,
    nextTopic,
    remedialTopic,
    remedialReason,
    goalProgress,
  };
}

// =========================================================================
// DYNAMIC LAZY-LOADER PER LEVEL (Vite auto code-splits each level chunk!)
// =========================================================================

const levelModuleLoaders: Record<JlptLevel, () => Promise<{ LEVEL_TOPICS: QuizTopic[] }>> = {
  "Nhập môn": () => import("./intro"),
  N5: () => import("./n5"),
  N4: () => import("./n4"),
  N3: () => import("./n3"),
  N2: () => import("./n2"),
  N1: () => import("./n1"),
  Kaiwa: () => import("./kaiwa"),
};

const levelTopicsCache = new Map<JlptLevel, QuizTopic[]>();

export async function loadLevelTopics(level: JlptLevel): Promise<QuizTopic[]> {
  const cached = levelTopicsCache.get(level);
  if (cached) return cached;

  const mod = await levelModuleLoaders[level]();
  const topics = mod.LEVEL_TOPICS;
  levelTopicsCache.set(level, topics);
  return topics;
}

export async function loadTopicById(topicId: string): Promise<QuizTopic | null> {
  const meta = getTopicMetaById(topicId);
  if (!meta) return null;

  const levelTopics = await loadLevelTopics(meta.level);
  return levelTopics.find((t) => t.topicId === topicId) || null;
}

export function preloadLevelTopics(level: JlptLevel): void {
  if (levelTopicsCache.has(level)) return;
  void loadLevelTopics(level).catch(() => {
    // Non-fatal background warm-up
  });
}

export const MISTAKE_REVIEW_TOPIC_ID = "__mistake_review__";

/**
 * Builds an on-demand review session of up to 10 questions from the learner's Mistakes Notebook,
 * prioritizing questions missed most often and most recently while lazy-loading only needed levels.
 */
export async function loadMistakeReviewTopic(
  mistakesMap: MistakesMap,
  maxQuestions = 10
): Promise<QuizTopic | null> {
  const sortedEntries = Object.values(mistakesMap)
    .filter((entry) => Boolean(getTopicMetaById(entry.topicId)))
    .sort((a, b) => {
      if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
      return b.lastWrongDate.localeCompare(a.lastWrongDate);
    })
    .slice(0, maxQuestions);

  if (sortedEntries.length === 0) return null;

  const uniqueLevels = Array.from(new Set(sortedEntries.map((e) => e.level)));
  const loadedByLevel = new Map<JlptLevel, QuizTopic[]>();

  await Promise.all(
    uniqueLevels.map(async (lvl) => {
      const topics = await loadLevelTopics(lvl);
      loadedByLevel.set(lvl, topics);
    })
  );

  const reviewQuestions: QuizQuestion[] = [];
  for (const entry of sortedEntries) {
    const levelTopics = loadedByLevel.get(entry.level) || [];
    const topic = levelTopics.find((t) => t.topicId === entry.topicId);
    const question = topic?.questions.find((q) => q.id === entry.questionId);
    if (question && topic) {
      reviewQuestions.push({
        ...question,
        sourceTopicId: topic.topicId,
        sourceLevel: topic.level,
      });
    }
  }

  if (reviewQuestions.length === 0) return null;

  const primaryLevel = reviewQuestions[0].sourceLevel || sortedEntries[0].level;

  return {
    level: primaryLevel,
    topicId: MISTAKE_REVIEW_TOPIC_ID,
    topicTitle: "Ôn tập Câu hay sai",
    subtitle: `Khắc phục ${reviewQuestions.length} câu cần củng cố từ Sổ tay điểm yếu`,
    themeColor: "rose",
    patternId: "petals",
    mascotId: "daruma",
    questions: reviewQuestions,
    isMistakeReview: true,
  };
}
