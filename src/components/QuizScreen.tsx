import React, { useEffect, useMemo, useState, useCallback } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Infinity as InfinityIcon,
  Loader2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import confetti from "canvas-confetti";
import { AnswerRecord, QuizOption, QuizQuestion, QuizTopic } from "../types";
import { TOPIC_THEMES } from "../utils/themeStyles";
import {
  SpeechPlaybackState,
  audioEngine,
  extractJapaneseForSpeech,
  hasJapaneseChars,
} from "../utils/audioEngine";
import { TopicPatternSvg } from "./TopicPatternSvg";
import { MascotRunnerBar } from "./MascotRunnerBar";

const QUESTION_TIMER_SECONDS = 15;

interface QuizScreenProps {
  topic: QuizTopic;
  timerEnabled: boolean;
  soundEnabled: boolean;
  showFurigana: boolean;
  onToggleTimer: () => void;
  onToggleSound: () => void;
  onToggleFurigana: () => void;
  onExit: () => void;
  onFinish: (records: AnswerRecord[]) => void;
}

/**
 * Randomly balances A/B option slots at session start so learners never
 * guess by position and every retry feels fresh.
 */
function prepareSessionQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  return questions.map((q) => {
    const shouldSwap = Math.random() < 0.5;
    if (!shouldSwap) return q;
    return {
      ...q,
      optionA: q.optionB,
      optionB: q.optionA,
      correctOption: q.correctOption === "A" ? "B" : "A",
    };
  });
}

function getSpeechString(option: QuizOption): string {
  return option.speechText || option.furigana || option.kanji;
}

function isLongOrPhraseOption(option: QuizOption): boolean {
  return option.kanji.length >= 9 || /[、。！？\s]/.test(option.kanji);
}

function getJapaneseSizeClass(kanji: string): string {
  const len = kanji.length;
  if (len <= 4) return "text-3xl sm:text-4xl";
  if (len <= 10) return "text-2xl sm:text-[32px]";
  if (len <= 20) return "text-[22px] sm:text-[28px]";
  return "text-xl sm:text-[25px]";
}

function toHira(str: string): string {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

export function renderRubyText(
  option: QuizOption,
  showFurigana: boolean,
  rtClassName = "font-jp text-xs sm:text-[13px] font-bold text-slate-600"
): React.ReactNode {
  const kanji = option.kanji;
  const furigana = option.furigana?.trim() || "";
  if (!showFurigana || !furigana || furigana === kanji.trim()) {
    return kanji;
  }

  const tokens = kanji.match(/[一-龯々〆ヵヶ]+|[^一-龯々〆ヵヶ]+/g);
  if (!tokens || tokens.length === 0) return kanji;

  const normFuri = toHira(furigana);
  let fIdx = 0;
  const nodes: React.ReactNode[] = [];
  let aligned = true;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const isKanjiRun = /^[一-龯々〆ヵヶ]+$/.test(tok);

    if (!isKanjiRun) {
      const normTok = toHira(tok);
      if (normFuri.startsWith(normTok, fIdx)) {
        fIdx += normTok.length;
        nodes.push(<React.Fragment key={i}>{tok}</React.Fragment>);
      } else {
        aligned = false;
        break;
      }
    } else {
      let nextAnchor = "";
      for (let j = i + 1; j < tokens.length; j++) {
        if (!/^[一-龯々〆ヵヶ]+$/.test(tokens[j])) {
          nextAnchor = toHira(tokens[j]);
          break;
        }
      }

      if (!nextAnchor) {
        const reading = furigana.slice(fIdx);
        if (!reading) {
          aligned = false;
          break;
        }
        fIdx = furigana.length;
        nodes.push(
          <ruby key={i}>
            {tok}
            <rp>(</rp>
            <rt className={rtClassName}>{reading}</rt>
            <rp>)</rp>
          </ruby>
        );
      } else {
        const searchFrom = fIdx + tok.length;
        const foundAt = normFuri.indexOf(nextAnchor, searchFrom);
        if (foundAt === -1) {
          aligned = false;
          break;
        }
        const reading = furigana.slice(fIdx, foundAt);
        fIdx = foundAt;
        nodes.push(
          <ruby key={i}>
            {tok}
            <rp>(</rp>
            <rt className={rtClassName}>{reading}</rt>
            <rp>)</rp>
          </ruby>
        );
      }
    }
  }

  if (aligned && fIdx === furigana.length) {
    return nodes;
  }

  return (
    <ruby>
      {kanji}
      <rp>(</rp>
      <rt className={rtClassName}>{furigana}</rt>
      <rp>)</rp>
    </ruby>
  );
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  topic,
  timerEnabled,
  soundEnabled,
  showFurigana,
  onToggleTimer,
  onToggleSound,
  onToggleFurigana,
  onExit,
  onFinish,
}) => {
  const sessionQuestions = useMemo(
    () => prepareSessionQuestions(topic.questions),
    [topic]
  );

  const totalQuestions = sessionQuestions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<"A" | "B" | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    QUESTION_TIMER_SECONDS
  );
  const [playback, setPlayback] = useState<SpeechPlaybackState>({
    slotId: null,
    status: "idle",
  });

  const isAnswered = selectedOption !== null || timedOut;
  const currentQuestion = sessionQuestions[currentIndex];
  const theme = TOPIC_THEMES[topic.themeColor];

  useEffect(() => {
    return audioEngine.onPlaybackState(setPlayback);
  }, []);

  const triggerSpeakText = useCallback(
    (
      text: string,
      slot: "A" | "B" | "answer" | "prompt" | "expA" | "expB",
      silentIfUnavailable = false,
      delayMs = 0
    ) => {
      if (!text) return;
      audioEngine.unlock();
      audioEngine.speakJapanese(text, {
        silentIfUnavailable,
        slotId: slot,
        delayMs,
      });
    },
    []
  );

  const triggerSpeak = useCallback(
    (
      option: QuizOption,
      slot: "A" | "B" | "answer" | "expA" | "expB",
      silentIfUnavailable = false,
      delayMs = 0
    ) => {
      triggerSpeakText(
        getSpeechString(option),
        slot,
        silentIfUnavailable,
        delayMs
      );
    },
    [triggerSpeakText]
  );

  const renderSpeakerIcon = (
    slot: "A" | "B" | "answer" | "prompt" | "expA" | "expB",
    sizeClass = "w-4 h-4"
  ) => {
    if (playback.slotId === slot && playback.status === "loading") {
      return <Loader2 className={`${sizeClass} animate-spin`} />;
    }
    if (playback.slotId === slot && playback.status === "playing") {
      return <Volume2 className={`${sizeClass} animate-pulse`} />;
    }
    return <Volume2 className={sizeClass} />;
  };

  const isSlotActive = (
    slot: "A" | "B" | "answer" | "prompt" | "expA" | "expB"
  ) => playback.slotId === slot && playback.status !== "idle";

  const promptSpeechText = useMemo(() => {
    if (!currentQuestion || !hasJapaneseChars(currentQuestion.promptJp)) {
      return "";
    }
    return extractJapaneseForSpeech(currentQuestion.promptJp);
  }, [currentQuestion]);

  // Preload Japanese option pronunciations while learner reads the question
  useEffect(() => {
    if (!currentQuestion) return;
    audioEngine.preloadJapanese(getSpeechString(currentQuestion.optionA));
    audioEngine.preloadJapanese(getSpeechString(currentQuestion.optionB));
  }, [currentQuestion]);

  // Stop speech when leaving the quiz screen
  useEffect(() => {
    return () => {
      audioEngine.stopSpeech();
    };
  }, []);

  // Lock answer (either via user tap or timeout)
  const submitAnswer = useCallback(
    (choice: "A" | "B" | null, isTimeout: boolean) => {
      if (isAnswered) return;

      const isCorrect = !isTimeout && choice === currentQuestion.correctOption;
      setSelectedOption(choice);
      setTimedOut(isTimeout);

      const newRecord: AnswerRecord = {
        question: currentQuestion,
        selectedOption: choice,
        isCorrect,
        timedOut: isTimeout,
      };
      setRecords((prev) => [...prev, newRecord]);

      if (soundEnabled) {
        audioEngine.unlock();
        if (isCorrect) {
          audioEngine.playCorrectSound();
        } else {
          audioEngine.playIncorrectSound();
        }

        // Speak after brief post-chime delay so iOS AVAudioSession does not clash with SFX chime
        const correctOpt =
          currentQuestion.correctOption === "A"
            ? currentQuestion.optionA
            : currentQuestion.optionB;
        triggerSpeak(correctOpt, "answer", true, 220);
      }

      if (isCorrect) {
        try {
          confetti({
            particleCount: 42,
            spread: 60,
            origin: { x: choice === "A" ? 0.3 : 0.7, y: 0.58 },
            colors: ["#10B981", "#38BDF8", "#F59E0B", "#FB7185"],
            disableForReducedMotion: true,
          });
        } catch {
          // Ignore confetti errors
        }
      }
    },
    [currentQuestion, isAnswered, soundEnabled, triggerSpeak]
  );

  // 15-second countdown loop when timerEnabled is active
  useEffect(() => {
    if (!timerEnabled || isAnswered) return;

    setRemainingSeconds(QUESTION_TIMER_SECONDS);
    const startTs = performance.now();

    const intervalId = window.setInterval(() => {
      const elapsed = (performance.now() - startTs) / 1000;
      const left = Math.max(0, QUESTION_TIMER_SECONDS - elapsed);
      setRemainingSeconds(left);

      if (left <= 0) {
        window.clearInterval(intervalId);
        submitAnswer(null, true);
      }
    }, 80);

    return () => window.clearInterval(intervalId);
  }, [currentIndex, timerEnabled, isAnswered, submitAnswer]);

  const handleNext = useCallback(() => {
    audioEngine.stopSpeech();
    if (currentIndex + 1 >= totalQuestions) {
      onFinish(records);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setTimedOut(false);
    setRemainingSeconds(QUESTION_TIMER_SECONDS);
  }, [currentIndex, onFinish, records, totalQuestions]);

  // Keyboard shortcuts for iPad keyboard / desktop convenience
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!isAnswered) {
        if (e.key === "1" || e.key.toLowerCase() === "a") {
          submitAnswer("A", false);
        } else if (e.key === "2" || e.key.toLowerCase() === "b") {
          submitAnswer("B", false);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, isAnswered, submitAnswer]);

  const correctCount = records.filter((r) => r.isCorrect).length;
  const correctOpt =
    currentQuestion.correctOption === "A"
      ? currentQuestion.optionA
      : currentQuestion.optionB;

  const runnerProgress = timerEnabled
    ? Math.min(1, (QUESTION_TIMER_SECONDS - remainingSeconds) / QUESTION_TIMER_SECONDS)
    : (currentIndex + (isAnswered ? 1 : 0.15)) / totalQuestions;

  const useStackedOptions =
    isLongOrPhraseOption(currentQuestion.optionA) ||
    isLongOrPhraseOption(currentQuestion.optionB);

  const renderDuelOption = (slot: "A" | "B", option: QuizOption) => {
    const isCorrectCard = currentQuestion.correctOption === slot;
    const isChosenCard = selectedOption === slot;

    let cardClasses =
      slot === "A"
        ? "bg-white border-[#EF4444] hover:bg-rose-50/40"
        : "bg-white border-[#0EA5E9] hover:bg-sky-50/40";
    let dividerClass = slot === "A" ? "border-[#EF4444]/85" : "border-[#0EA5E9]/85";
    let slotLetterClass =
      slot === "A" ? "text-[#DC2626]" : "text-[#0284C7]";

    if (isAnswered) {
      if (isCorrectCard) {
        cardClasses =
          "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200/80";
        dividerClass = "border-emerald-300";
        slotLetterClass = "text-emerald-700";
      } else if (isChosenCard) {
        cardClasses = "bg-rose-50 border-rose-400";
        dividerClass = "border-rose-300";
        slotLetterClass = "text-rose-700";
      } else {
        cardClasses = "bg-white/75 border-slate-200 opacity-60";
        dividerClass = "border-slate-200";
        slotLetterClass = "text-slate-400";
      }
    }

    const isSpeakingThis = isSlotActive(slot);
    const showRomajiStrip = showFurigana || isAnswered;

    return (
      <div
        className={`relative rounded-[20px] sm:rounded-[24px] border-[2.5px] sm:border-[3px] shadow-sm transition-all duration-200 flex flex-col overflow-hidden ${cardClasses} ${
          !isAnswered ? "active:scale-[0.98]" : ""
        }`}
      >
        {/* Top Romaji Strip + Standalone Speaker Button */}
        <div
          className={`flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 border-b-[1.5px] ${dividerClass} bg-white/60`}
        >
          <span
            className={`text-xs sm:text-sm font-extrabold shrink-0 ${slotLetterClass}`}
          >
            {slot}
          </span>

          <span
            className={`min-w-0 flex-1 px-1.5 text-center text-xs sm:text-[13px] font-bold leading-snug whitespace-normal break-words ${
              showRomajiStrip ? "text-slate-700" : "text-slate-600 italic"
            }`}
          >
            {showRomajiStrip ? option.romaji : "Tự đọc Kanji"}
          </span>

          <button
            type="button"
            aria-label={`Nghe phát âm đáp án ${slot}`}
            aria-busy={playback.slotId === slot && playback.status === "loading"}
            onClick={() => triggerSpeak(option, slot)}
            className={`relative z-20 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 ${
              isSpeakingThis
                ? "bg-sky-500 text-white ring-2 ring-sky-200"
                : "bg-slate-100/90 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
            }`}
          >
            {renderSpeakerIcon(slot, "w-4 h-4")}
          </button>
        </div>

        {/* Main Tappable Japanese Answer Area */}
        <button
          type="button"
          disabled={isAnswered}
          onClick={() => submitAnswer(slot, false)}
          className={`flex-1 w-full px-4 sm:px-7 ${
            useStackedOptions
              ? isAnswered
                ? "py-2.5 sm:py-3.5 min-h-[78px] sm:min-h-[92px]"
                : "py-4 sm:py-5 min-h-[94px] sm:min-h-[112px]"
              : "py-4 sm:py-5 min-h-[112px] sm:min-h-[140px]"
          } flex flex-col items-center justify-center text-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-500 ${
            isAnswered ? "cursor-default" : "cursor-pointer"
          }`}
        >
          <span
            className={`w-full max-w-full min-w-0 font-jp font-black text-slate-900 ${
              showFurigana ? "leading-[2.05]" : "leading-[1.5]"
            } whitespace-normal break-words ${getJapaneseSizeClass(
              option.kanji
            )}`}
          >
            {renderRubyText(
              option,
              showFurigana,
              "font-jp text-xs sm:text-[13px] font-bold text-slate-600 tracking-tight"
            )}
          </span>

          {/* Explicit text + icon state indicator (never color alone) */}
          {isAnswered && (isCorrectCard || isChosenCard) && (
            <span
              className={`mt-2 inline-flex items-center gap-1 text-xs font-extrabold ${
                isCorrectCard ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {isCorrectCard ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Đúng</span>
                </>
              ) : (
                <>
                  <X className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Sai</span>
                </>
              )}
            </span>
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="h-[100dvh] w-full overflow-hidden flex flex-col bg-washi-jp text-slate-900">
      {/* Compact Top Control Bar */}
      <header className="shrink-0 bg-[#FCF9F3]/92 backdrop-blur-md border-b border-[#E5DDD0]/85 pt-safe">
        <div className="max-w-2xl mx-auto px-3 sm:px-5 h-13 flex items-center justify-between gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.stopSpeech();
              onExit();
            }}
            className="min-h-[40px] px-2 sm:px-2.5 -ml-1.5 rounded-xl inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="hidden xs:inline sm:inline">Chủ đề</span>
          </button>

          {/* Question Progress Counter */}
          <div className="flex flex-col items-center min-w-0">
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 tabular-nums whitespace-nowrap">
              Câu {currentIndex + 1} / {totalQuestions}
            </span>
            <div className="mt-1 flex items-center gap-1" aria-hidden="true">
              {sessionQuestions.map((q, idx) => {
                const rec = records[idx];
                let segClass = "bg-slate-200";
                if (rec) {
                  segClass = rec.isCorrect ? "bg-emerald-500" : "bg-rose-400";
                } else if (idx === currentIndex) {
                  segClass = "bg-slate-800";
                }
                return (
                  <span
                    key={q.id}
                    className={`h-1.5 w-2.5 sm:w-4 rounded-full transition-colors ${segClass}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Interactive Study Mode, Furigana & Audio Toggles */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              aria-pressed={showFurigana}
              onClick={onToggleFurigana}
              title={
                showFurigana
                  ? "Furigana đang BẬT — Bấm để tắt và luyện đọc Kanji thuần"
                  : "Furigana đang TẮT — Bấm để bật cách đọc Hiragana trên Kanji"
              }
              className={`min-h-[38px] px-2 sm:px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 border transition-colors cursor-pointer whitespace-nowrap ${
                showFurigana
                  ? "bg-sky-50 border-sky-200 text-sky-800"
                  : "bg-slate-100 border-slate-200 text-slate-600"
              }`}
            >
              <span className="font-jp font-extrabold text-[13px] leading-none">
                {showFurigana ? "あ" : "漢"}
              </span>
              <span className="hidden sm:inline">Furigana</span>
            </button>

            <button
              type="button"
              onClick={onToggleTimer}
              title={
                timerEnabled
                  ? "Đang bật đếm ngược 15 giây — Bấm để chuyển sang học tự do"
                  : "Đang học tự do — Bấm để bật đếm ngược 15 giây"
              }
              className={`min-h-[38px] px-2 sm:px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 border transition-colors cursor-pointer whitespace-nowrap ${
                timerEnabled
                  ? "bg-amber-50 border-amber-200 text-amber-800"
                  : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              {timerEnabled ? (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  <span className="tabular-nums">15s</span>
                </>
              ) : (
                <>
                  <InfinityIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tự do</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? "Tắt âm thanh tự động" : "Bật âm thanh tự động"}
              className={`min-h-[38px] min-w-[38px] rounded-xl inline-flex items-center justify-center border transition-colors cursor-pointer ${
                soundEnabled
                  ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  : "bg-slate-100 border-slate-200 text-slate-400"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Pastel Card Stage — strictly fits remaining 100dvh */}
      <main className="flex-1 min-h-0 w-full max-w-2xl mx-auto px-3 sm:px-5 py-2.5 sm:py-4 pb-safe flex flex-col">
        <div
          className={`relative flex-1 min-h-0 rounded-[26px] sm:rounded-[32px] border ${theme.border} bg-gradient-to-b ${theme.gradient} shadow-sm overflow-hidden flex flex-col justify-between p-3.5 sm:p-5 gap-2.5 sm:gap-4`}
        >
          {/* Subtle Contextual SVG Background Pattern */}
          <TopicPatternSvg
            patternId={topic.patternId}
            color={theme.patternTint}
            opacity={0.075}
          />

          {/* Quiet Topic Metadata Line */}
          <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-bold text-slate-700 shrink-0">
            <span className="truncate">
              {topic.topicTitle}{" "}
              <span className="text-slate-400 font-normal">·</span>{" "}
              <span className={theme.accentText}>
                {topic.isMistakeReview && currentQuestion.sourceLevel
                  ? `Ôn lỗi ${currentQuestion.sourceLevel}`
                  : topic.level}
              </span>
            </span>
            <span className="tabular-nums text-slate-600 shrink-0">
              Đúng {correctCount}/{totalQuestions}
            </span>
          </div>

          {/* Elevated White Question Card */}
          <div className="relative z-10 bg-white rounded-[22px] sm:rounded-[26px] border border-white/90 shadow-[0_10px_28px_rgba(15,23,42,0.07)] px-4 sm:px-7 py-4 sm:py-6 flex flex-col items-center justify-center text-center shrink-0">
            {currentQuestion.englishHint && (
              <p className="text-xs sm:text-sm font-semibold italic text-slate-600 mb-1">
                {currentQuestion.englishHint}
              </p>
            )}
            <h2 className="text-xl sm:text-2xl md:text-[28px] font-extrabold text-slate-900 leading-snug text-balance jp-wrap">
              {currentQuestion.questionVi}
            </h2>
            <div className="mt-1.5 flex items-center justify-center gap-2 max-w-full">
              <p className="text-xs sm:text-sm font-bold text-slate-600 font-jp whitespace-normal break-words">
                {currentQuestion.promptJp}
              </p>
              {promptSpeechText && (
                <button
                  type="button"
                  onClick={() => triggerSpeakText(promptSpeechText, "prompt")}
                  aria-label="Nghe phát âm câu hỏi tiếng Nhật"
                  aria-busy={
                    playback.slotId === "prompt" &&
                    playback.status === "loading"
                  }
                  title="Nghe phát âm tiếng Nhật"
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-500 ${
                    isSlotActive("prompt")
                      ? "bg-sky-500 text-white ring-2 ring-sky-200"
                      : "bg-slate-100 text-slate-600 hover:bg-sky-100 hover:text-sky-700"
                  }`}
                >
                  {renderSpeakerIcon("prompt", "w-3.5 h-3.5")}
                </button>
              )}
            </div>
          </div>

          {/* 2 Big Duel Option Cards (A vs B) */}
          <div
            className={`relative z-10 grid ${
              useStackedOptions
                ? "grid-cols-1 gap-2.5 sm:gap-3.5"
                : "grid-cols-2 gap-3 sm:gap-4"
            } shrink-0`}
          >
            {renderDuelOption("A", currentQuestion.optionA)}
            {renderDuelOption("B", currentQuestion.optionB)}
          </div>

          {/* Bottom Dynamic Zone: Running Mascot Timeline OR Detailed Explanation + Next CTA */}
          <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-end">
            {!isAnswered ? (
              <MascotRunnerBar
                mascotId={topic.mascotId}
                progress={runnerProgress}
                isRunning={true}
                timerEnabled={timerEnabled}
                remainingSeconds={remainingSeconds}
                currentIndex={currentIndex}
                totalQuestions={totalQuestions}
              />
            ) : (
              <div className="animate-soft-pop bg-white/95 backdrop-blur-sm rounded-[20px] sm:rounded-[22px] border border-slate-200/90 shadow-sm p-3 sm:p-4 flex flex-col gap-2.5 max-h-full overflow-hidden">
                {/* Scrollable inner note if phone height is very short */}
                <div className="overflow-y-auto min-h-0 space-y-2 pr-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`text-sm font-extrabold ${
                          selectedOption === currentQuestion.correctOption && !timedOut
                            ? "text-emerald-700"
                            : "text-rose-700"
                        }`}
                      >
                        {timedOut
                          ? "Hết giờ rồi!"
                          : selectedOption === currentQuestion.correctOption
                          ? "Chính xác!"
                          : "Chưa đúng rồi"}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs font-semibold text-slate-600 truncate">
                        Giải thích &amp; Nhận xét
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => triggerSpeak(correctOpt, "answer")}
                      aria-busy={
                        playback.slotId === "answer" &&
                        playback.status === "loading"
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                        isSlotActive("answer")
                          ? "bg-sky-500 text-white ring-2 ring-sky-200"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {renderSpeakerIcon("answer", "w-3.5 h-3.5")}
                      <span>
                        {playback.slotId === "answer" &&
                        playback.status === "loading"
                          ? "Đang tải..."
                          : playback.slotId === "answer" &&
                            playback.status === "playing"
                          ? "Đang phát..."
                          : "Nghe đáp án"}
                      </span>
                    </button>
                  </div>

                  {/* Meanings of both Option A and Option B with inline speaker buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-slate-700 flex items-center justify-between gap-2">
                      <div className="min-w-0 whitespace-normal break-words">
                        <strong className="text-rose-600">A</strong>{" "}
                        <span className="font-jp font-bold text-slate-900">
                          {renderRubyText(
                            currentQuestion.optionA,
                            showFurigana,
                            "text-[10px] font-semibold text-slate-500"
                          )}
                        </span>
                        <span>: {currentQuestion.optionA.meaning}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerSpeak(currentQuestion.optionA, "expA")}
                        aria-label="Nghe đáp án A"
                        aria-busy={
                          playback.slotId === "expA" &&
                          playback.status === "loading"
                        }
                        className={`h-7 w-7 rounded-lg inline-flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                          isSlotActive("expA")
                            ? "bg-sky-500 text-white ring-2 ring-sky-200"
                            : "bg-white text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                        }`}
                      >
                        {renderSpeakerIcon("expA", "w-3.5 h-3.5")}
                      </button>
                    </div>

                    <div className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-slate-700 flex items-center justify-between gap-2">
                      <div className="min-w-0 whitespace-normal break-words">
                        <strong className="text-sky-600">B</strong>{" "}
                        <span className="font-jp font-bold text-slate-900">
                          {renderRubyText(
                            currentQuestion.optionB,
                            showFurigana,
                            "text-[10px] font-semibold text-slate-500"
                          )}
                        </span>
                        <span>: {currentQuestion.optionB.meaning}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerSpeak(currentQuestion.optionB, "expB")}
                        aria-label="Nghe đáp án B"
                        aria-busy={
                          playback.slotId === "expB" &&
                          playback.status === "loading"
                        }
                        className={`h-7 w-7 rounded-lg inline-flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                          isSlotActive("expB")
                            ? "bg-sky-500 text-white ring-2 ring-sky-200"
                            : "bg-white text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                        }`}
                      >
                        {renderSpeakerIcon("expB", "w-3.5 h-3.5")}
                      </button>
                    </div>
                  </div>

                  {/* Beginner-friendly usage & Kanji note */}
                  <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed whitespace-normal break-words jp-wrap">
                    {currentQuestion.explanation}
                  </p>
                </div>

                {/* Primary Next Question CTA anchored in thumb zone */}
                <button
                  type="button"
                  onClick={handleNext}
                  className="shrink-0 w-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 >= totalQuestions
                      ? "Xem bảng tổng kết"
                      : "Câu tiếp theo"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
