import React, { useEffect, useRef, useState } from "react";
import { audioEngine } from "../utils/audioEngine";
import { BGM_PLAYLIST } from "../data/bgmManifest";

const SAKURA_PREF_KEY = "ghien_tieng_nhat_sakura_v1";
const BGM_PREF_KEY = "ghien_tieng_nhat_bgm_v1";

const KOTO_FALLBACK: ReadonlyArray<[number, number]> = [
  [440.0, 1], [440.0, 1], [493.88, 2],
  [440.0, 1], [493.88, 1], [587.33, 1], [493.88, 1],
  [440.0, 1], [493.88, 0.5], [440.0, 0.5], [392.0, 2],
  [329.63, 1], [293.66, 1], [329.63, 1], [392.0, 1],
  [329.63, 1.5], [293.66, 0.5], [293.66, 2],
];

function buildShuffledQueue(length: number, avoidFirst = -1): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.length > 1 && arr[0] === avoidFirst) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

class PlaylistBgmPlayer {
  private enabled = false;
  private ducked = false;
  private audio: HTMLAudioElement | null = null;
  private queue: number[] = [];
  private cursor = 0;
  private currentTrackIdx = -1;
  private errorStreak = 0;

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private stepIdx = 0;

  private targetVolume(): number {
    return this.ducked ? 0.06 : 0.24;
  }

  private targetSynthGain(): number {
    return this.ducked ? 0.03 : 0.12;
  }

  public setDucked(isDucked: boolean): void {
    this.ducked = isDucked;
    if (this.audio) {
      this.audio.volume = this.targetVolume();
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.targetSynthGain(), now, 0.12);
    }
  }

  public setEnabled(nextEnabled: boolean): void {
    this.enabled = nextEnabled;
    if (!nextEnabled) {
      this.pause();
    } else {
      void this.tryStart();
    }
  }

  public pause(): void {
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.audio && !this.audio.paused) {
      try {
        this.audio.pause();
      } catch {
        // Ignore
      }
    }
    if (this.ctx && this.ctx.state === "running") {
      void this.ctx.suspend().catch(() => {});
    }
  }

  private ensurePlaylistAudio(): HTMLAudioElement {
    if (this.audio) return this.audio;
    const el = new Audio();
    el.preload = "auto";
    el.onended = () => {
      this.errorStreak = 0;
      this.advanceTrack(true);
    };
    el.onerror = () => {
      this.errorStreak += 1;
      if (this.errorStreak < BGM_PLAYLIST.length) {
        this.advanceTrack(true);
      } else {
        void this.startKotoFallback();
      }
    };
    this.audio = el;
    return el;
  }

  private loadTrackAtCursor(autoPlay: boolean): void {
    if (BGM_PLAYLIST.length === 0) return;
    if (this.queue.length === 0) {
      this.queue = buildShuffledQueue(BGM_PLAYLIST.length);
      this.cursor = 0;
    }
    const idx = this.queue[this.cursor];
    this.currentTrackIdx = idx;
    const el = this.ensurePlaylistAudio();
    const url = BGM_PLAYLIST[idx];
    if (!el.src.endsWith(url)) {
      el.src = url;
    }
    el.volume = this.targetVolume();
    if (autoPlay && this.enabled && !document.hidden) {
      void el.play().catch(() => {});
    }
  }

  private advanceTrack(autoPlay: boolean): void {
    if (BGM_PLAYLIST.length === 0) return;
    this.cursor += 1;
    if (this.cursor >= this.queue.length) {
      this.queue = buildShuffledQueue(BGM_PLAYLIST.length, this.currentTrackIdx);
      this.cursor = 0;
    }
    this.loadTrackAtCursor(autoPlay);
  }

  public skipNext(): void {
    if (BGM_PLAYLIST.length <= 1) return;
    this.errorStreak = 0;
    this.advanceTrack(this.enabled);
  }

  private pluckKoto(freq: number): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1550, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.7);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.75);
  }

  private async startKotoFallback(): Promise<void> {
    if (!this.enabled || document.hidden) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.targetSynthGain(), this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") await this.ctx.resume();
      if (this.ctx.state === "running" && this.stepTimer === null) {
        const loop = () => {
          if (!this.enabled || document.hidden) return;
          const [freq, beats] = KOTO_FALLBACK[this.stepIdx % KOTO_FALLBACK.length];
          this.pluckKoto(freq);
          this.stepIdx = (this.stepIdx + 1) % KOTO_FALLBACK.length;
          this.stepTimer = window.setTimeout(loop, Math.round(beats * 680));
        };
        loop();
      }
    } catch {
      // Waiting for gesture
    }
  }

  public async tryStart(): Promise<void> {
    if (!this.enabled || typeof window === "undefined" || document.hidden) return;
    if (BGM_PLAYLIST.length > 0 && this.errorStreak < BGM_PLAYLIST.length) {
      this.loadTrackAtCursor(true);
      return;
    }
    await this.startKotoFallback();
  }
}

const bgmPlayer = new PlaylistBgmPlayer();

function readBoolPref(key: string, fallback: boolean): boolean {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === "1") return true;
    if (raw === "0") return false;
  } catch {
    // Ignore
  }
  return fallback;
}

function writeBoolPref(key: string, val: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, val ? "1" : "0");
  } catch {
    // Ignore
  }
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayPhase: number;
  swayAmp: number;
  rot: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  fill: string;
}

export const SakuraAmbientLayer: React.FC<{ isQuizScreen?: boolean }> = ({
  isQuizScreen = false,
}) => {
  const [sakuraOn, setSakuraOn] = useState<boolean>(() =>
    readBoolPref(SAKURA_PREF_KEY, true)
  );
  const [bgmOn, setBgmOn] = useState<boolean>(() =>
    readBoolPref(BGM_PREF_KEY, true)
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    bgmPlayer.setEnabled(bgmOn);

    const onGesture = () => {
      if (bgmOn) void bgmPlayer.tryStart();
    };
    const onVis = () => {
      if (document.hidden) bgmPlayer.pause();
      else if (bgmOn) void bgmPlayer.tryStart();
    };

    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("keydown", onGesture, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const unsubPlayback = audioEngine.onPlaybackState((state) => {
      bgmPlayer.setDucked(state.status !== "idle");
    });

    return () => {
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      document.removeEventListener("visibilitychange", onVis);
      unsubPlayback();
    };
  }, [bgmOn]);

  useEffect(() => {
    if (!sakuraOn || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = [
      "rgba(244, 143, 177, 0.46)",
      "rgba(248, 187, 208, 0.56)",
      "rgba(251, 207, 232, 0.52)",
    ];
    const count = width < 640 ? 13 : 18;
    const petals: Petal[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 7 + Math.random() * 6,
      speedY: 0.45 + Math.random() * 0.55,
      driftX: -0.25 + Math.random() * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.35 + Math.random() * 0.45,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.024,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 0.018 + Math.random() * 0.02,
      fill: colors[i % colors.length],
    }));

    let rafId = 0;
    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flip));
      ctx.scale(1, scaleY);
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.65);
      ctx.bezierCurveTo(-s * 0.85, s * 0.2, -s * 0.75, -s * 0.75, -s * 0.16, -s * 0.55);
      ctx.lineTo(0, -s * 0.32);
      ctx.lineTo(s * 0.16, -s * 0.55);
      ctx.bezierCurveTo(s * 0.75, -s * 0.75, s * 0.85, s * 0.2, 0, s * 0.65);
      ctx.closePath();
      ctx.fillStyle = p.fill;
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (const p of petals) {
          p.swayPhase += 0.016;
          p.x += p.driftX + Math.sin(p.swayPhase) * p.swayAmp;
          p.y += p.speedY;
          p.rot += p.rotSpeed;
          p.flip += p.flipSpeed;
          if (p.y > height + 18) {
            p.y = -14;
            p.x = Math.random() * width;
          }
          if (p.x > width + 18) p.x = -14;
          if (p.x < -18) p.x = width + 14;
          drawPetal(p);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [sakuraOn]);

  return (
    <>
      {sakuraOn && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20"
        />
      )}

      <div
        className={`fixed ${
          isQuizScreen
            ? "top-[54px] right-3 sm:right-5"
            : "bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 pb-safe"
        } z-30 flex items-center gap-1 rounded-full bg-[#FCF9F3]/90 backdrop-blur-md border border-[#E5DDD0] px-1.5 py-1 shadow-sm opacity-85 hover:opacity-100 transition-opacity`}
      >
        <button
          type="button"
          aria-pressed={sakuraOn}
          onClick={() =>
            setSakuraOn((v) => {
              const n = !v;
              writeBoolPref(SAKURA_PREF_KEY, n);
              return n;
            })
          }
          title={sakuraOn ? "Tắt hiệu ứng hoa rơi" : "Bật hiệu ứng hoa rơi"}
          className={`h-7 px-2 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
            sakuraOn
              ? "bg-pink-100/90 text-pink-800"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <span aria-hidden="true">🌸</span>
          <span className="hidden sm:inline text-[11px]">Hoa rơi</span>
        </button>

        <button
          type="button"
          aria-pressed={bgmOn}
          onClick={() =>
            setBgmOn((v) => {
              const n = !v;
              writeBoolPref(BGM_PREF_KEY, n);
              return n;
            })
          }
          title={bgmOn ? "Tắt nhạc nền" : "Bật nhạc nền"}
          className={`h-7 px-2 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
            bgmOn
              ? "bg-amber-100/90 text-amber-900"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <span aria-hidden="true">{bgmOn ? "🎵" : "🔇"}</span>
          <span className="hidden sm:inline text-[11px]">Nhạc nền</span>
        </button>

        {bgmOn && BGM_PLAYLIST.length > 1 && (
          <button
            type="button"
            onClick={() => bgmPlayer.skipNext()}
            title="Chuyển sang bài nhạc nền tiếp theo"
            aria-label="Chuyển bài nhạc nền tiếp theo"
            className="h-7 w-7 rounded-full text-xs font-bold inline-flex items-center justify-center text-amber-900 hover:bg-amber-100/90 transition-colors cursor-pointer"
          >
            ⏭
          </button>
        )}
      </div>
    </>
  );
};
