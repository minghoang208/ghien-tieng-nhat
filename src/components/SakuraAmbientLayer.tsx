import React, { useEffect, useRef, useState } from "react";
import { audioEngine } from "../utils/audioEngine";

const SAKURA_PREF_KEY = "ghien_tieng_nhat_sakura_v1";
const BGM_PREF_KEY = "ghien_tieng_nhat_bgm_v1";
const CUSTOM_BGM_PATH = "/audio/bgm-sakura.mp3";

const KOTO_MELODY: ReadonlyArray<[number, number]> = [
  [440.0, 1], [440.0, 1], [493.88, 2],
  [440.0, 1], [440.0, 1], [493.88, 2],
  [440.0, 1], [493.88, 1], [587.33, 1], [493.88, 1],
  [440.0, 1], [493.88, 0.5], [440.0, 0.5], [392.0, 2],
  [329.63, 1], [293.66, 1], [329.63, 1], [392.0, 1],
  [329.63, 1.5], [293.66, 0.5], [293.66, 2],
  [587.33, 1], [659.25, 1], [587.33, 1], [493.88, 1],
  [440.0, 1], [493.88, 1], [392.0, 2],
  [329.63, 1], [392.0, 1], [440.0, 1], [493.88, 1],
  [440.0, 2], [293.66, 2],
];

class TraditionalJapaneseBgm {
  private enabled = false;
  private ducked = false;
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private customMode: "unknown" | "available" | "none" = "unknown";
  private stepIdx = 0;

  private targetGain(): number {
    return this.ducked ? 0.032 : 0.13;
  }

  private targetHtmlVolume(): number {
    return this.ducked ? 0.06 : 0.22;
  }

  public setDucked(isDucked: boolean): void {
    this.ducked = isDucked;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.targetGain(), now, 0.12);
    }
    if (this.customAudio) {
      this.customAudio.volume = this.targetHtmlVolume();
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
    if (this.customAudio && !this.customAudio.paused) {
      try {
        this.customAudio.pause();
      } catch {
        // Ignore
      }
    }
    if (this.ctx && this.ctx.state === "running") {
      void this.ctx.suspend().catch(() => {});
    }
  }

  private async checkCustomMp3(): Promise<boolean> {
    if (this.customMode === "available") return true;
    if (this.customMode === "none") return false;
    try {
      const res = await fetch(CUSTOM_BGM_PATH, { method: "HEAD" });
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (res.ok && ct.includes("audio")) {
        this.customMode = "available";
        return true;
      }
    } catch {
      // Ignore
    }
    this.customMode = "none";
    return false;
  }

  private pluckKoto(freq: number, isBass = false): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(isBass ? 750 : 1650, now);

    const peak = isBass ? 0.24 : 0.34;
    const decay = isBass ? 2.4 : 1.75;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.22, now);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + decay + 0.05);
    osc2.stop(now + decay + 0.05);
  }

  private scheduleNextNote(): void {
    if (!this.enabled || document.hidden) return;
    const [freq, beats] = KOTO_MELODY[this.stepIdx % KOTO_MELODY.length];
    this.pluckKoto(freq, false);
    if (this.stepIdx % 4 === 0) {
      this.pluckKoto(this.stepIdx % 8 === 0 ? 146.83 : 220.0, true);
    }
    this.stepIdx = (this.stepIdx + 1) % KOTO_MELODY.length;
    this.stepTimer = window.setTimeout(() => {
      this.scheduleNextNote();
    }, Math.round(beats * 680));
  }

  public async tryStart(): Promise<void> {
    if (!this.enabled || typeof window === "undefined" || document.hidden) {
      return;
    }

    const hasCustom = await this.checkCustomMp3();
    if (!this.enabled) return;

    if (hasCustom) {
      try {
        if (!this.customAudio) {
          this.customAudio = new Audio(CUSTOM_BGM_PATH);
          this.customAudio.loop = true;
          this.customAudio.preload = "auto";
        }
        this.customAudio.volume = this.targetHtmlVolume();
        if (this.customAudio.paused) {
          await this.customAudio.play();
        }
        return;
      } catch {
        // Blocked until user gesture
        return;
      }
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.targetGain(), this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      if (this.ctx.state === "running" && this.stepTimer === null) {
        this.scheduleNextNote();
      }
    } catch {
      // Waiting for user gesture
    }
  }
}

const bgmPlayer = new TraditionalJapaneseBgm();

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

  // Sync background music with toggle, user gesture unlock, speech ducking, and tab visibility
  useEffect(() => {
    bgmPlayer.setEnabled(bgmOn);

    const onFirstGesture = () => {
      if (bgmOn) void bgmPlayer.tryStart();
    };
    const onVisChange = () => {
      if (document.hidden) {
        bgmPlayer.pause();
      } else if (bgmOn) {
        void bgmPlayer.tryStart();
      }
    };

    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
    document.addEventListener("visibilitychange", onVisChange);

    const unsubPlayback = audioEngine.onPlaybackState((state) => {
      bgmPlayer.setDucked(state.status !== "idle");
    });

    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
      document.removeEventListener("visibilitychange", onVisChange);
      unsubPlayback();
    };
  }, [bgmOn]);

  // Lightweight 60fps falling sakura petals canvas
  useEffect(() => {
    if (!sakuraOn || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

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

  const toggleSakura = () => {
    setSakuraOn((prev) => {
      const next = !prev;
      writeBoolPref(SAKURA_PREF_KEY, next);
      return next;
    });
  };

  const toggleBgm = () => {
    setBgmOn((prev) => {
      const next = !prev;
      writeBoolPref(BGM_PREF_KEY, next);
      return next;
    });
  };

  return (
    <>
      {sakuraOn && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-20"
        />
      )}

      {/* Discreet Floating Ambient Controls (Sakura + Traditional Japanese Loop) */}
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
          onClick={toggleSakura}
          title={
            sakuraOn
              ? "Hiệu ứng hoa anh đào đang BẬT — Bấm để tắt"
              : "Hiệu ứng hoa anh đào đang TẮT — Bấm để bật"
          }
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
          onClick={toggleBgm}
          title={
            bgmOn
              ? "Nhạc nền Koto Nhật Bản đang BẬT — Bấm để tắt"
              : "Nhạc nền Koto Nhật Bản đang TẮT — Bấm để bật"
          }
          className={`h-7 px-2 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
            bgmOn
              ? "bg-amber-100/90 text-amber-900"
              : "text-slate-400 hover:text-slate-600"
          }`}
        >
          <span aria-hidden="true">{bgmOn ? "🎵" : "🔇"}</span>
          <span className="hidden sm:inline text-[11px]">Nhạc nền</span>
        </button>
      </div>
    </>
  );
};
