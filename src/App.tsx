import React, { useEffect, useState } from "react";
import {
  AnswerRecord,
  AuthSession,
  JlptLevel,
  LearnerProfile,
  LearningGoalId,
  LessonCompletionOutcome,
  MistakesMap,
  ProgressMap,
  QuizTopic,
} from "./types";
import {
  MISTAKE_REVIEW_TOPIC_ID,
  loadMistakeReviewTopic,
  loadTopicById,
} from "./data/quizData";
import { applyLessonCompletionToProfile } from "./data/badgesData";
import {
  DEFAULT_PROFILE,
  applyQuizRecordsToMistakes,
  loadLearnerProfile,
  loadMistakesMap,
  loadProgressMap,
  loadSavedSession,
  loadUserPrefs,
  saveAuthSession,
  saveLearnerProfile,
  saveMistakesMap,
  saveProgressMapBulk,
  saveTopicScore,
  saveUserPrefs,
} from "./utils/storage";
import {
  refreshLearnerSession,
  signInWithNicknamePin,
  syncCompletedLessonToCloud,
} from "./utils/cloudSync";
import { audioEngine, SpeechNotice } from "./utils/audioEngine";
import { VolumeX, X } from "lucide-react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { TopicHubScreen } from "./components/TopicHubScreen";
import { QuizScreen } from "./components/QuizScreen";
import { SummaryScreen } from "./components/SummaryScreen";
import { LoginModal } from "./components/LoginModal";
import { BadgeShowcaseModal } from "./components/BadgeShowcaseModal";

type ScreenState = "hub" | "quiz" | "summary";

function GhienTiengNhatApp() {
  const initialPrefs = loadUserPrefs();

  const [screen, setScreen] = useState<ScreenState>("hub");
  const [selectedLevel, setSelectedLevel] = useState<JlptLevel>(
    initialPrefs.selectedLevel
  );
  const [learningGoal, setLearningGoal] = useState<LearningGoalId>(
    initialPrefs.learningGoal
  );
  const [timerEnabled, setTimerEnabled] = useState<boolean>(
    initialPrefs.timerEnabled
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(
    initialPrefs.soundEnabled
  );
  const [showFurigana, setShowFurigana] = useState<boolean>(
    initialPrefs.showFurigana
  );

  const [progressMap, setProgressMap] = useState<ProgressMap>(() =>
    loadProgressMap()
  );
  const [mistakesMap, setMistakesMap] = useState<MistakesMap>(() =>
    loadMistakesMap()
  );
  const [profile, setProfile] = useState<LearnerProfile>(() =>
    loadLearnerProfile()
  );
  const [session, setSession] = useState<AuthSession | null>(() =>
    loadSavedSession()
  );

  const [activeTopic, setActiveTopic] = useState<QuizTopic | null>(null);
  const [loadingTopicId, setLoadingTopicId] = useState<string | null>(null);
  const [sessionSeed, setSessionSeed] = useState<number>(0);
  const [lastRecords, setLastRecords] = useState<AnswerRecord[]>([]);
  const [lastIsNewBest, setLastIsNewBest] = useState<boolean>(false);
  const [lastOutcome, setLastOutcome] =
    useState<LessonCompletionOutcome | null>(null);

  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [badgeModalOpen, setBadgeModalOpen] = useState<boolean>(false);
  const [speechNotice, setSpeechNotice] = useState<SpeechNotice | null>(null);

  useEffect(() => {
    let hideTimer: number | null = null;
    const unsubscribe = audioEngine.onSpeechNotice((notice) => {
      setSpeechNotice(notice);
      if (hideTimer) window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setSpeechNotice((curr) => (curr?.id === notice.id ? null : curr));
      }, 4200);
    });
    return () => {
      unsubscribe();
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  // Silently restore latest cloud state on boot using saved hashed session key
  useEffect(() => {
    let active = true;

    const saved = loadSavedSession();
    if (saved) {
      void refreshLearnerSession(
        saved,
        loadLearnerProfile(),
        loadProgressMap(),
        loadMistakesMap()
      )
        .then((res) => {
          if (!active) return;
          setSession(res.session);
          setProfile(res.profile);
          setProgressMap(res.progressMap);
          setMistakesMap(res.mistakesMap);
          saveAuthSession(res.session);
          saveLearnerProfile(res.profile);
          saveProgressMapBulk(res.progressMap);
          saveMistakesMap(res.mistakesMap);
        })
        .catch(() => {
          // Offline or transient issue: localStorage state remains fully usable
        });
    }

    return () => {
      active = false;
    };
  }, []);

  const handleSelectLevel = (level: JlptLevel) => {
    setSelectedLevel(level);
    saveUserPrefs({ selectedLevel: level });
  };

  const handleSelectGoal = (goal: LearningGoalId) => {
    setLearningGoal(goal);
    saveUserPrefs({ learningGoal: goal });
  };

  const handleToggleTimer = () => {
    setTimerEnabled((prev) => {
      const next = !prev;
      saveUserPrefs({ timerEnabled: next });
      return next;
    });
  };

  const handleToggleSound = () => {
    audioEngine.unlock();
    setSoundEnabled((prev) => {
      const next = !prev;
      saveUserPrefs({ soundEnabled: next });
      return next;
    });
  };

  const handleToggleFurigana = () => {
    setShowFurigana((prev) => {
      const next = !prev;
      saveUserPrefs({ showFurigana: next });
      return next;
    });
  };

  const handleStartTopicById = async (topicId: string) => {
    audioEngine.unlock();
    setLoadingTopicId(topicId);
    try {
      const topic = await loadTopicById(topicId);
      if (!topic) return;
      setActiveTopic(topic);
      setSelectedLevel(topic.level);
      saveUserPrefs({ selectedLevel: topic.level });
      setLastRecords([]);
      setLastIsNewBest(false);
      setLastOutcome(null);
      setSessionSeed((s) => s + 1);
      setScreen("quiz");
    } finally {
      setLoadingTopicId(null);
    }
  };

  const handleStartMistakeReview = async (overrideMap?: MistakesMap) => {
    const sourceMap = overrideMap ?? mistakesMap;
    if (Object.keys(sourceMap).length === 0) {
      setScreen("hub");
      setActiveTopic(null);
      return;
    }
    audioEngine.unlock();
    setLoadingTopicId(MISTAKE_REVIEW_TOPIC_ID);
    try {
      const reviewTopic = await loadMistakeReviewTopic(sourceMap, 10);
      if (!reviewTopic) {
        setScreen("hub");
        setActiveTopic(null);
        return;
      }
      setActiveTopic(reviewTopic);
      setLastRecords([]);
      setLastIsNewBest(false);
      setLastOutcome(null);
      setSessionSeed((s) => s + 1);
      setScreen("quiz");
    } finally {
      setLoadingTopicId(null);
    }
  };

  const handleFinishQuiz = (records: AnswerRecord[]) => {
    if (!activeTopic) return;
    const correctCount = records.filter((r) => r.isCorrect).length;
    const isReview = Boolean(activeTopic.isMistakeReview);

    let updatedMap = progressMap;
    let isNewBest = false;
    let updatedTopicRecord = null;

    if (!isReview) {
      const savedScore = saveTopicScore(
        activeTopic.topicId,
        correctCount,
        records.length
      );
      updatedMap = savedScore.progressMap;
      isNewBest = savedScore.isNewBest;
      updatedTopicRecord = savedScore.record;
      setProgressMap(updatedMap);
    }

    const mistakeResult = applyQuizRecordsToMistakes(
      mistakesMap,
      activeTopic,
      records
    );
    saveMistakesMap(mistakeResult.nextMap);
    setMistakesMap(mistakeResult.nextMap);

    const streakResult = applyLessonCompletionToProfile(
      profile,
      isReview ? profile.lastTopicId : activeTopic.topicId,
      isReview ? profile.lastLevel : activeTopic.level
    );

    saveLearnerProfile(streakResult.nextProfile);
    setProfile(streakResult.nextProfile);
    setLastRecords(records);
    setLastIsNewBest(isNewBest);
    setLastOutcome({
      streakIncrementedToday: streakResult.streakIncrementedToday,
      newStreak: streakResult.nextProfile.currentStreak,
      previousStreak: streakResult.previousStreak,
      newlyUnlockedBadges: streakResult.newlyUnlockedBadges,
      freezesUsedToday: streakResult.freezesUsedToday,
      freezeEarnedThisLesson: streakResult.freezeEarnedThisLesson,
      newFreezeCount: streakResult.newFreezeCount,
      lessonsCompletedToday: streakResult.lessonsCompletedToday,
      mistakesCleared: mistakeResult.clearedCount,
      mistakesReduced: mistakeResult.reducedCount,
      mistakesRecorded: mistakeResult.recordedCount,
    });
    setScreen("summary");

    // Background sync to Firebase Firestore when logged in
    if (session) {
      void syncCompletedLessonToCloud(
        session,
        streakResult.nextProfile,
        isReview ? null : activeTopic.topicId,
        updatedTopicRecord,
        mistakeResult.upserted,
        mistakeResult.removedIds
      ).catch(() => {
        // Local progress remains preserved safely
      });
    }
  };

  const handleRetryTopic = () => {
    if (!activeTopic) return;
    if (activeTopic.isMistakeReview) {
      void handleStartMistakeReview(mistakesMap);
      return;
    }
    audioEngine.unlock();
    setLastRecords([]);
    setLastIsNewBest(false);
    setLastOutcome(null);
    setSessionSeed((s) => s + 1);
    setScreen("quiz");
  };

  const handleBackToHub = () => {
    setScreen("hub");
    setActiveTopic(null);
  };

  const handlePinLogin = async (
    nickname: string,
    pin4: string,
    isSwitchingAccount: boolean
  ) => {
    const shouldMergeLocal = !session && !isSwitchingAccount;
    const res = await signInWithNicknamePin(
      nickname,
      pin4,
      profile,
      progressMap,
      mistakesMap,
      shouldMergeLocal
    );
    setSession(res.session);
    setProfile(res.profile);
    setProgressMap(res.progressMap);
    setMistakesMap(res.mistakesMap);
    saveAuthSession(res.session);
    saveLearnerProfile(res.profile);
    saveProgressMapBulk(res.progressMap);
    saveMistakesMap(res.mistakesMap);
    if (res.profile.lastLevel) {
      setSelectedLevel(res.profile.lastLevel);
      saveUserPrefs({ selectedLevel: res.profile.lastLevel });
    }
    return { isReturningUser: res.isReturningUser };
  };

  const handleSignOut = () => {
    setSession(null);
    saveAuthSession(null);
    setProfile(DEFAULT_PROFILE);
    setProgressMap({});
    setMistakesMap({});
    saveLearnerProfile(DEFAULT_PROFILE);
    saveProgressMapBulk({});
    saveMistakesMap({});
  };

  return (
    <>
      {screen === "quiz" && activeTopic ? (
        <QuizScreen
          key={`${activeTopic.topicId}-${sessionSeed}`}
          topic={activeTopic}
          timerEnabled={timerEnabled}
          soundEnabled={soundEnabled}
          showFurigana={showFurigana}
          onToggleTimer={handleToggleTimer}
          onToggleSound={handleToggleSound}
          onToggleFurigana={handleToggleFurigana}
          onExit={handleBackToHub}
          onFinish={handleFinishQuiz}
        />
      ) : screen === "summary" && activeTopic ? (
        <SummaryScreen
          topic={activeTopic}
          records={lastRecords}
          bestScore={
            activeTopic.isMistakeReview
              ? lastRecords.filter((r) => r.isCorrect).length
              : progressMap[activeTopic.topicId]?.bestScore ?? 0
          }
          isNewBest={lastIsNewBest}
          soundEnabled={soundEnabled}
          showFurigana={showFurigana}
          onToggleFurigana={handleToggleFurigana}
          learningGoal={learningGoal}
          progressMap={progressMap}
          mistakesMap={mistakesMap}
          profile={profile}
          session={session}
          outcome={lastOutcome}
          loadingTopicId={loadingTopicId}
          onRetry={handleRetryTopic}
          onStartTopicById={handleStartTopicById}
          onStartMistakeReview={() => void handleStartMistakeReview(mistakesMap)}
          onBackToTopics={handleBackToHub}
          onOpenLogin={() => setLoginModalOpen(true)}
          onOpenBadges={() => setBadgeModalOpen(true)}
        />
      ) : (
        <TopicHubScreen
          selectedLevel={selectedLevel}
          onSelectLevel={handleSelectLevel}
          learningGoal={learningGoal}
          onSelectGoal={handleSelectGoal}
          onSelectTopic={handleStartTopicById}
          onStartMistakeReview={() => void handleStartMistakeReview(mistakesMap)}
          loadingTopicId={loadingTopicId}
          progressMap={progressMap}
          mistakesMap={mistakesMap}
          showFurigana={showFurigana}
          onToggleFurigana={handleToggleFurigana}
          profile={profile}
          session={session}
          onOpenLogin={() => setLoginModalOpen(true)}
          onOpenBadges={() => setBadgeModalOpen(true)}
        />
      )}

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        session={session}
        profile={profile}
        onPinLogin={handlePinLogin}
        onSignOut={handleSignOut}
      />

      <BadgeShowcaseModal
        isOpen={badgeModalOpen}
        onClose={() => setBadgeModalOpen(false)}
        profile={profile}
      />

      {speechNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md pb-safe pointer-events-none"
        >
          <div className="pointer-events-auto animate-soft-pop rounded-2xl bg-[#2E2924]/95 text-[#FAF6EE] border border-[#564B3F] shadow-lg px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-[13px] leading-snug">
            <VolumeX className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="flex-1 font-medium">{speechNotice.message}</span>
            <button
              type="button"
              onClick={() => setSpeechNotice(null)}
              aria-label="Đóng thông báo phát âm"
              className="h-7 w-7 rounded-lg hover:bg-white/10 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <GhienTiengNhatApp />
    </ErrorBoundary>
  );
}
