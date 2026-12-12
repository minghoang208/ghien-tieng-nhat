import React, { useEffect, useRef } from "react";
import { renderAnimatedMascotFrame } from "../utils/mascotRenderer";

interface MascotRunnerBarProps {
  mascotId: string;
  /** Progress from 0 to 1 across the track */
  progress: number;
  /** Whether the mascot is actively running */
  isRunning: boolean;
  /** Timer enabled (15s countdown) vs Free study mode */
  timerEnabled: boolean;
  /** Seconds remaining when timerEnabled is true */
  remainingSeconds: number;
  /** Current question number (1-10) for free-study label */
  currentIndex: number;
  totalQuestions: number;
}

/**
 * Signature pastel lime-green timeline bar with an animated handcrafted
 * vector mascot trotting smoothly across the top edge.
 */
export const MascotRunnerBar: React.FC<MascotRunnerBarProps> = ({
  mascotId,
  progress,
  isRunning,
  timerEnabled,
  remainingSeconds,
  currentIndex,
  totalQuestions,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isRunningRef = useRef(isRunning);
  const mascotRef = useRef(mascotId);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    mascotRef.current = mascotId;
  }, [mascotId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const elapsedSec = (now - start) / 1000;
      renderAnimatedMascotFrame(
        canvas,
        mascotRef.current,
        elapsedSec,
        !isRunningRef.current
      );
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const clampedProgress = Math.max(0, Math.min(1, progress));
  const isUrgent = timerEnabled && remainingSeconds <= 4 && isRunning;
  const mascotLeftPercent = 4 + clampedProgress * 88;

  return (
    <div className="w-full pt-8 sm:pt-9 pb-0.5 select-none">
      <div className="relative w-full">
        {/* Animated Mascot riding along the progress bar */}
        <div
          className="pointer-events-none absolute -top-11 sm:-top-12 -translate-x-1/2 will-change-transform"
          style={{
            left: `${mascotLeftPercent}%`,
            transition: timerEnabled
              ? "left 100ms linear"
              : "left 300ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <canvas
            ref={canvasRef}
            width={112}
            height={112}
            aria-hidden="true"
            className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-sm"
          />
        </div>

        {/* Pastel Lime Capsule Track */}
        <div className="h-4 sm:h-4.5 w-full rounded-full bg-[#E3F8D9] border border-[#C3EBAC] overflow-hidden shadow-inner">
          <div
            className={`h-full rounded-full transition-colors duration-200 ${
              isUrgent ? "bg-amber-500" : "bg-[#84CC16]"
            }`}
            style={{
              width: `${Math.max(5, clampedProgress * 100)}%`,
              transition: timerEnabled
                ? "width 100ms linear"
                : "width 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </div>
      </div>

      {/* Quiet status caption below timeline */}
      <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-slate-600">
        <span>
          {timerEnabled
            ? "Chọn đáp án A hoặc B trước khi hết giờ"
            : "Chế độ tự do · Không giới hạn thời gian"}
        </span>
        <span
          className={`tabular-nums font-bold ${
            isUrgent ? "text-rose-600" : "text-slate-700"
          }`}
        >
          {timerEnabled
            ? `${Math.ceil(remainingSeconds)} giây`
            : `Tiến độ ${currentIndex + 1}/${totalQuestions}`}
        </span>
      </div>
    </div>
  );
};
