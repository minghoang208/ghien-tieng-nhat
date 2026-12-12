export type JlptLevel = "Nhập môn" | "N5" | "N4" | "N3" | "N2" | "N1" | "Kaiwa";

export type LearningGoalId =
  | "basic_kaiwa"
  | "jlpt_n5"
  | "jlpt_n4"
  | "jlpt_n3"
  | "jlpt_n2"
  | "jlpt_n1";

export interface LearningGoalDef {
  id: LearningGoalId;
  label: string;
  shortLabel: string;
  description: string;
  levels: JlptLevel[];
}

export type TopicThemeKey =
  | "sky"
  | "sakura"
  | "matcha"
  | "amber"
  | "coral"
  | "mint"
  | "lavender"
  | "indigo"
  | "rose"
  | "slate";

export type TopicPatternKey =
  | "seigaiha"
  | "asanoha"
  | "petals"
  | "leaves"
  | "dots"
  | "waves"
  | "tracks"
  | "coins"
  | "clouds"
  | "grid";

export interface QuizOption {
  /** Main Japanese display text (Kanji or Kana, e.g. "何" or "ありがとうございます") */
  kanji: string;
  /** Hiragana / Furigana reading shown clearly beneath or beside Kanji (optional if kanji is already kana) */
  furigana?: string;
  /** Romaji pronunciation for beginners shown in top strip */
  romaji: string;
  /** Exact Japanese string spoken via TTS (defaults to furigana/kanji if omitted) */
  speechText?: string;
  /** Concise Vietnamese meaning shown in the explanation box */
  meaning: string;
}

export interface QuizQuestion {
  id: string;
  /** Vietnamese question or prompt */
  questionVi: string;
  /** Optional English subtitle cue */
  englishHint?: string;
  /** Japanese prompt / context question line */
  promptJp: string;
  optionA: QuizOption;
  optionB: QuizOption;
  correctOption: "A" | "B";
  /** Concise explanation of usage, grammar, or Kanji for beginners */
  explanation: string;
  /** Original topic ID when surfaced inside a Mistake Review session */
  sourceTopicId?: string;
  /** Original JLPT/Kaiwa level when surfaced inside a Mistake Review session */
  sourceLevel?: JlptLevel;
}

export interface QuizTopicMeta {
  level: JlptLevel;
  topicId: string;
  topicTitle: string;
  subtitle: string;
  stageNumber: number;
  stageTitle: string;
  /** Optional supporting topic recommended when learner scores < 70% */
  remedialTopicId?: string;
  /** Short Vietnamese explanation of why the supporting topic helps */
  remedialReason?: string;
  themeColor: TopicThemeKey;
  patternId: TopicPatternKey;
  mascotId: string;
  questionCount: number;
}

export interface QuizTopic {
  level: JlptLevel;
  topicId: string;
  topicTitle: string;
  subtitle: string;
  themeColor: TopicThemeKey;
  patternId: TopicPatternKey;
  mascotId: string;
  questions: QuizQuestion[];
  /** True when this synthetic topic was assembled from the Mistakes Notebook */
  isMistakeReview?: boolean;
}

export type TopicStatus = "completed" | "recommended" | "next" | "upcoming";

export interface GoalRoadmapProgress {
  goal: LearningGoalDef;
  pathTopics: QuizTopicMeta[];
  totalTopics: number;
  completedTopics: number;
  percentComplete: number;
  totalStages: number;
  completedStages: number;
  remainingStages: number;
  recommendedTopic: QuizTopicMeta;
  recommendedStepNumber: number;
  isGoalCompleted: boolean;
}

export interface TopicProgressRecord {
  bestScore: number; // 0 to 10
  bestPercent: number; // 0 to 100
  attempts: number;
  lastPlayedAt: string; // YYYY-MM-DD
}

export type ProgressMap = Record<string, TopicProgressRecord>;

export interface MistakeEntry {
  questionId: string;
  topicId: string;
  level: JlptLevel;
  /** Number of times missed / remaining review weight (1..99) */
  wrongCount: number;
  /** Local YYYY-MM-DD date when this question was last missed */
  lastWrongDate: string;
}

export type MistakesMap = Record<string, MistakeEntry>;

export interface AnswerRecord {
  question: QuizQuestion;
  selectedOption: "A" | "B" | null; // null if timed out
  isCorrect: boolean;
  timedOut: boolean;
}

export type MilestoneDay = 5 | 10 | 15 | 20 | 30 | 50 | 100 | 200 | 365;

export interface StreakMilestoneBadge {
  days: MilestoneDay;
  title: string;
  jpSubtitle: string;
  tagline: string;
  tierLabel: string;
  primaryColor: string;
  secondaryColor: string;
  glowColor: string;
  accentText: string;
  surfaceBg: string;
  borderColor: string;
}

export interface LearnerProfile {
  displayAlias: string;
  currentStreak: number;
  longestStreak: number;
  /** Local calendar date YYYY-MM-DD when user last completed a lesson */
  lastCompletedDate: string;
  totalLessonsCompleted: number;
  /** Last completed topicId for roadmap continuation */
  lastTopicId: string;
  lastLevel: JlptLevel;
  /** Milestone day thresholds already unlocked */
  unlockedBadgeDays: MilestoneDay[];
  /** Stored Streak Freezes available (0..3). Earned by completing 10 lessons in 1 day. */
  freezeCount: number;
  /** Number of 10-question lessons completed on `lessonsTodayDate` */
  lessonsCompletedToday: number;
  /** Local calendar date YYYY-MM-DD for `lessonsCompletedToday` */
  lessonsTodayDate: string;
}

export interface StreakStatusSnapshot {
  /** Current active streak (including freeze-protected streaks up to 3 missed days) */
  effectiveStreak: number;
  /** True if at least 1 lesson has been completed today */
  completedToday: boolean;
  /** Full calendar days missed between lastCompletedDate and today (0 if today or yesterday) */
  missedDays: number;
  /** True when user missed 1..3 consecutive days and has enough Freezes to rescue the streak */
  isProtectedByFreeze: boolean;
  /** Number of Freezes that will be automatically consumed when completing a lesson today (0..3) */
  freezesNeededToSave: number;
  /** Total Freezes currently stored on profile (0..3) */
  storedFreezes: number;
  /** Freezes remaining after accounting for currently active freeze-protected days (0..3) */
  remainingFreezesAfterSave: number;
  /** Number of lessons completed today (0 if none today) */
  lessonsToday: number;
  /** Progress toward the next +1 Freeze today (0..10) */
  lessonsTowardsNextFreeze: number;
  /** Remaining lessons today to earn +1 Freeze (0 if already at max 3 Freezes) */
  lessonsRemainingForNextFreeze: number;
  /** True if streak was broken because missedDays >= 4 or not enough Freezes */
  streakWasLost: boolean;
}

export interface AuthSession {
  mode: "pin";
  /** 64-char SHA-256 hex digest of normalized nickname + 4-digit PIN */
  ownerId: string;
  /** Learner chosen nickname shown in UI */
  displayAlias: string;
}

export interface LessonCompletionOutcome {
  streakIncrementedToday: boolean;
  newStreak: number;
  previousStreak: number;
  newlyUnlockedBadges: MilestoneDay[];
  /** Number of Freezes automatically consumed on this lesson to rescue a missed 1..3 day gap */
  freezesUsedToday: number;
  /** True if completing this lesson hit a 10-lesson daily milestone and awarded +1 Freeze */
  freezeEarnedThisLesson: boolean;
  /** Updated stored Freeze count after this lesson (0..3) */
  newFreezeCount: number;
  /** Updated lessons completed today after this lesson */
  lessonsCompletedToday: number;
  /** Number of mistakes completely cleared from the notebook during this session */
  mistakesCleared?: number;
  /** Number of mistakes whose wrong count decreased during this session */
  mistakesReduced?: number;
  /** Number of mistakes newly added or incremented during this session */
  mistakesRecorded?: number;
}

export type RoadmapLeadSource = "roadmap_modal" | "pin_profile_modal";

export interface RoadmapProfile {
  /** Learner name or display nickname (1..60 chars) */
  name: string;
  /** Optional email or phone number (0..120 chars) */
  contact: string;
  /** Extracted email address if contact is an email, else empty string */
  email: string;
  /** Extracted phone number if contact is a phone number, else empty string */
  phone: string;
  /** Chosen learning roadmap goal */
  goal: LearningGoalId;
  /** Human-readable Vietnamese label of the selected goal */
  goalLabel: string;
  /** ISO date string of last local save */
  savedAt: string;
}
