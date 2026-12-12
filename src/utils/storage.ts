import {
  AnswerRecord,
  AuthSession,
  JlptLevel,
  LearnerProfile,
  LearningGoalId,
  MistakeEntry,
  MistakesMap,
  ProgressMap,
  QuizTopic,
  RoadmapProfile,
  TopicProgressRecord,
} from "../types";
import {
  clampFreezeCount,
  clampLessonsToday,
  computeUnlockedBadgeDays,
  getLocalDateStr,
} from "../data/badgesData";
import { LEARNING_GOALS, LEVEL_ORDER } from "../data/quizData";
import {
  formatSafeDisplayAlias,
  isSafeRecordKey,
  parseContactEmailPhone,
  sanitizeRoadmapName,
} from "./security";

const PROGRESS_KEY = "ghien_tieng_nhat_progress_v1";
const PREFS_KEY = "ghien_tieng_nhat_prefs_v1";
const PROFILE_KEY = "ghien_tieng_nhat_profile_v2";
const SESSION_KEY = "ghien_tieng_nhat_session_v2";
const MISTAKES_KEY = "ghien_tieng_nhat_mistakes_v1";
const ROADMAP_PROFILE_KEY = "ghien_tieng_nhat_roadmap_profile_v1";

export interface UserPrefs {
  selectedLevel: JlptLevel;
  learningGoal: LearningGoalId;
  timerEnabled: boolean;
  soundEnabled: boolean;
  showFurigana: boolean;
}

const DEFAULT_PREFS: UserPrefs = {
  selectedLevel: "Nhập môn",
  learningGoal: "jlpt_n5",
  timerEnabled: true,
  soundEnabled: true,
  showFurigana: true,
};

export const DEFAULT_PROFILE: LearnerProfile = {
  displayAlias: "Học viên",
  currentStreak: 0,
  longestStreak: 0,
  lastCompletedDate: "",
  totalLessonsCompleted: 0,
  lastTopicId: "",
  lastLevel: "Nhập môn",
  unlockedBadgeDays: [],
  freezeCount: 0,
  lessonsCompletedToday: 0,
  lessonsTodayDate: "",
};

export function loadProgressMap(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const safeMap: ProgressMap = {};
    for (const [topicId, rec] of Object.entries(parsed)) {
      if (
        !isSafeRecordKey(topicId) ||
        !/^[a-zA-Z0-9_-]{1,80}$/.test(topicId) ||
        !rec ||
        typeof rec !== "object"
      ) {
        continue;
      }
      const r = rec as Record<string, unknown>;
      safeMap[topicId] = {
        bestScore: Math.min(10, Math.max(0, Math.round(Number(r.bestScore) || 0))),
        bestPercent: Math.min(
          100,
          Math.max(0, Math.round(Number(r.bestPercent) || 0))
        ),
        attempts: Math.min(
          100000,
          Math.max(1, Math.round(Number(r.attempts) || 1))
        ),
        lastPlayedAt:
          typeof r.lastPlayedAt === "string" &&
          /^[0-9]{4}-[0-9]{2}-[0-9]{2}/.test(r.lastPlayedAt)
            ? r.lastPlayedAt.slice(0, 10)
            : getLocalDateStr(),
      };
    }
    return safeMap;
  } catch {
    return {};
  }
}

export function saveProgressMapBulk(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

export function saveTopicScore(
  topicId: string,
  score: number,
  total: number
): { progressMap: ProgressMap; isNewBest: boolean; record: TopicProgressRecord } {
  const currentMap = loadProgressMap();
  const prev = currentMap[topicId];
  const percent = Math.round((score / Math.max(1, total)) * 100);
  const isNewBest = !prev || score > prev.bestScore;

  const updatedRecord: TopicProgressRecord = {
    bestScore: prev ? Math.max(prev.bestScore, score) : score,
    bestPercent: prev ? Math.max(prev.bestPercent, percent) : percent,
    attempts: (prev?.attempts || 0) + 1,
    lastPlayedAt: getLocalDateStr(),
  };

  const nextMap: ProgressMap = {
    ...currentMap,
    [topicId]: updatedRecord,
  };

  saveProgressMapBulk(nextMap);

  return { progressMap: nextMap, isNewBest, record: updatedRecord };
}

export function loadLearnerProfile(): LearnerProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_PROFILE;
    const safeCurrentStreak = Math.min(
      9999,
      Math.max(0, Math.floor(Number(parsed.currentStreak) || 0))
    );
    const longestStreak = Math.min(
      9999,
      Math.max(
        Math.floor(Number(parsed.longestStreak) || 0),
        safeCurrentStreak
      )
    );
    const safeLevel =
      typeof parsed.lastLevel === "string" &&
      (LEVEL_ORDER as string[]).includes(parsed.lastLevel)
        ? (parsed.lastLevel as JlptLevel)
        : DEFAULT_PROFILE.lastLevel;

    return {
      ...DEFAULT_PROFILE,
      displayAlias: formatSafeDisplayAlias(
        parsed.displayAlias,
        DEFAULT_PROFILE.displayAlias
      ),
      currentStreak: safeCurrentStreak,
      longestStreak,
      lastCompletedDate:
        typeof parsed.lastCompletedDate === "string" &&
        /^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$/.test(parsed.lastCompletedDate)
          ? parsed.lastCompletedDate
          : "",
      totalLessonsCompleted: Math.min(
        100000,
        Math.max(0, Math.floor(Number(parsed.totalLessonsCompleted) || 0))
      ),
      lastTopicId:
        typeof parsed.lastTopicId === "string" &&
        /^[a-zA-Z0-9_-]{0,80}$/.test(parsed.lastTopicId)
          ? parsed.lastTopicId
          : "",
      lastLevel: safeLevel,
      unlockedBadgeDays: computeUnlockedBadgeDays(
        longestStreak,
        Array.isArray(parsed.unlockedBadgeDays) ? parsed.unlockedBadgeDays : []
      ),
      freezeCount: clampFreezeCount(parsed.freezeCount),
      lessonsCompletedToday: clampLessonsToday(parsed.lessonsCompletedToday),
      lessonsTodayDate:
        typeof parsed.lessonsTodayDate === "string" &&
        /^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$/.test(parsed.lessonsTodayDate)
          ? parsed.lessonsTodayDate
          : "",
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveLearnerProfile(profile: LearnerProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}

export function loadSavedSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      parsed.mode === "pin" &&
      typeof parsed.ownerId === "string" &&
      /^[a-f0-9]{64}$/.test(parsed.ownerId) &&
      typeof parsed.displayAlias === "string" &&
      parsed.displayAlias.length > 0
    ) {
      return {
        mode: "pin",
        ownerId: parsed.ownerId,
        displayAlias: formatSafeDisplayAlias(parsed.displayAlias),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!session) {
      window.localStorage.removeItem(SESSION_KEY);
    } else {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors
  }
}

export function loadUserPrefs(): UserPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return DEFAULT_PREFS;
    const validGoalIds = LEARNING_GOALS.map((g) => g.id);
    return {
      selectedLevel:
        typeof parsed.selectedLevel === "string" &&
        (LEVEL_ORDER as string[]).includes(parsed.selectedLevel)
          ? (parsed.selectedLevel as JlptLevel)
          : DEFAULT_PREFS.selectedLevel,
      learningGoal:
        typeof parsed.learningGoal === "string" &&
        (validGoalIds as string[]).includes(parsed.learningGoal)
          ? (parsed.learningGoal as LearningGoalId)
          : DEFAULT_PREFS.learningGoal,
      timerEnabled:
        typeof parsed.timerEnabled === "boolean"
          ? parsed.timerEnabled
          : DEFAULT_PREFS.timerEnabled,
      soundEnabled:
        typeof parsed.soundEnabled === "boolean"
          ? parsed.soundEnabled
          : DEFAULT_PREFS.soundEnabled,
      showFurigana:
        typeof parsed.showFurigana === "boolean"
          ? parsed.showFurigana
          : DEFAULT_PREFS.showFurigana,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveUserPrefs(prefs: Partial<UserPrefs>): UserPrefs {
  const next = { ...loadUserPrefs(), ...prefs };
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function loadMistakesMap(): MistakesMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(MISTAKES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const safeMap: MistakesMap = {};
    for (const [questionId, entry] of Object.entries(parsed)) {
      if (
        !isSafeRecordKey(questionId) ||
        !/^[a-zA-Z0-9_-]{1,80}$/.test(questionId) ||
        !entry ||
        typeof entry !== "object"
      ) {
        continue;
      }
      const e = entry as Record<string, unknown>;
      const topicId =
        typeof e.topicId === "string" &&
        isSafeRecordKey(e.topicId) &&
        /^[a-zA-Z0-9_-]{1,80}$/.test(e.topicId)
          ? e.topicId
          : "";
      if (!topicId) continue;
      const level =
        typeof e.level === "string" &&
        (LEVEL_ORDER as string[]).includes(e.level)
          ? (e.level as JlptLevel)
          : "Nhập môn";
      const wrongCount = Math.min(
        99,
        Math.max(1, Math.floor(Number(e.wrongCount) || 1))
      );
      const lastWrongDate =
        typeof e.lastWrongDate === "string" &&
        /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(e.lastWrongDate)
          ? e.lastWrongDate
          : getLocalDateStr();
      safeMap[questionId] = {
        questionId,
        topicId,
        level,
        wrongCount,
        lastWrongDate,
      };
    }
    return safeMap;
  } catch {
    return {};
  }
}

export function saveMistakesMap(map: MistakesMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MISTAKES_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Pure update for the Mistakes Notebook after completing a quiz or review session:
 * - Wrong or timed-out answers are recorded (or have their wrongCount incremented).
 * - Correct answers on existing notebook entries decrement wrongCount (and remove the entry once it reaches 0).
 */
export function applyQuizRecordsToMistakes(
  prevMap: MistakesMap,
  topic: QuizTopic,
  records: AnswerRecord[],
  today: string = getLocalDateStr()
): {
  nextMap: MistakesMap;
  upserted: MistakeEntry[];
  removedIds: string[];
  clearedCount: number;
  reducedCount: number;
  recordedCount: number;
} {
  const nextMap: MistakesMap = { ...prevMap };
  const upsertedMap = new Map<string, MistakeEntry>();
  const removedSet = new Set<string>();
  let clearedCount = 0;
  let reducedCount = 0;
  let recordedCount = 0;

  for (const rec of records) {
    const qId = rec.question.id;
    const sourceTopicId = rec.question.sourceTopicId || topic.topicId;
    const sourceLevel = rec.question.sourceLevel || topic.level;

    if (
      !isSafeRecordKey(qId) ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(qId) ||
      !isSafeRecordKey(sourceTopicId) ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(sourceTopicId) ||
      sourceTopicId === "__mistake_review__"
    ) {
      continue;
    }

    const existing = nextMap[qId];

    if (!rec.isCorrect) {
      const updated: MistakeEntry = {
        questionId: qId,
        topicId: sourceTopicId,
        level: sourceLevel,
        wrongCount: Math.min(99, (existing?.wrongCount || 0) + 1),
        lastWrongDate: today,
      };
      nextMap[qId] = updated;
      upsertedMap.set(qId, updated);
      removedSet.delete(qId);
      recordedCount += 1;
    } else if (existing) {
      if (existing.wrongCount <= 1) {
        delete nextMap[qId];
        upsertedMap.delete(qId);
        removedSet.add(qId);
        clearedCount += 1;
      } else {
        const reduced: MistakeEntry = {
          ...existing,
          wrongCount: existing.wrongCount - 1,
        };
        nextMap[qId] = reduced;
        upsertedMap.set(qId, reduced);
        reducedCount += 1;
      }
    }
  }

  return {
    nextMap,
    upserted: Array.from(upsertedMap.values()),
    removedIds: Array.from(removedSet),
    clearedCount,
    reducedCount,
    recordedCount,
  };
}

export function loadRoadmapProfile(): RoadmapProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ROADMAP_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const name = sanitizeRoadmapName(parsed.name);
    if (!name) return null;
    const goalDef = LEARNING_GOALS.find((g) => g.id === parsed.goal);
    if (!goalDef) return null;
    const parsedContact = parseContactEmailPhone(
      typeof parsed.contact === "string"
        ? parsed.contact
        : typeof parsed.email === "string" && parsed.email
        ? parsed.email
        : typeof parsed.phone === "string"
        ? parsed.phone
        : ""
    );
    return {
      name,
      contact: parsedContact.isValid ? parsedContact.contact : "",
      email: parsedContact.isValid ? parsedContact.email : "",
      phone: parsedContact.isValid ? parsedContact.phone : "",
      goal: goalDef.id,
      goalLabel: goalDef.label,
      savedAt:
        typeof parsed.savedAt === "string" && parsed.savedAt.length <= 40
          ? parsed.savedAt
          : getLocalDateStr(),
    };
  } catch {
    return null;
  }
}

export function saveRoadmapProfile(profile: RoadmapProfile): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ROADMAP_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors
  }
}
