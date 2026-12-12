// Multi-tier Japanese Pronunciation (Web Speech ja-JP -> HTMLAudio TTS Fallback) + Synthesized WAV SFX Engine
// Ensures learners hear natural Japanese pronunciation even when their device has no ja-JP OS voice installed.
import { isSafeAudioSourceUrl, sanitizePlainText } from "./security";

interface ToneNote {
  freq: number;
  startSec: number;
  durSec: number;
  gain: number;
  harmonic2?: number;
}

export interface SpeechNotice {
  id: number;
  message: string;
  tone: "info" | "warning";
}

export interface SpeechPlaybackState {
  slotId: string | null;
  status: "idle" | "loading" | "playing";
}

export interface SpeakJapaneseOptions {
  rate?: number;
  silentIfUnavailable?: boolean;
  slotId?: string;
}

type SpeechNoticeListener = (notice: SpeechNotice) => void;
type PlaybackStateListener = (state: SpeechPlaybackState) => void;

/**
 * Generates an in-memory 16-bit mono PCM WAV Blob URL from pure tone notes.
 * Plays reliably via HTMLAudioElement on iOS, iPadOS, Chrome, and cross-origin iframes
 * without AudioContext suspended-state race conditions.
 */
function buildWavBlobUrl(notes: ToneNote[], sampleRate = 22050): string | null {
  if (typeof window === "undefined" || typeof URL === "undefined") return null;

  const totalSec =
    Math.max(...notes.map((n) => n.startSec + n.durSec), 0.2) + 0.04;
  const numSamples = Math.ceil(totalSec * sampleRate);
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    let sample = 0;

    for (const note of notes) {
      if (t >= note.startSec && t <= note.startSec + note.durSec) {
        const localT = t - note.startSec;
        const attack = Math.min(1, localT / 0.012);
        const decay = Math.exp((-4.5 * localT) / note.durSec);
        const env = attack * decay;
        const fundamental = Math.sin(2 * Math.PI * note.freq * localT);
        const overtone = note.harmonic2
          ? note.harmonic2 * Math.sin(2 * Math.PI * note.freq * 2 * localT)
          : 0;
        sample += (fundamental + overtone) * note.gain * env;
      }
    }

    const clamped = Math.max(-0.98, Math.min(0.98, sample));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }

  const blob = new Blob([buffer], { type: "audio/wav" });
  return URL.createObjectURL(blob);
}

export function hasJapaneseChars(text: string): boolean {
  return /[ぁ-んァ-ヶ一-龯々〆ヵヶ]/.test(text);
}

/**
 * Cleans Japanese text before TTS playback: removes control characters, zero-width chars,
 * parenthetical notes, blank placeholders, slash annotations, and redundant whitespace.
 */
export function sanitizeJapaneseSpeechText(rawText: string): string {
  if (typeof rawText !== "string") return "";
  const cleaned = rawText
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s*[（(][^）)]*[）)]\s*/g, " ")
    .replace(/[＿_]+/g, " ")
    .replace(/\s*\/\s*.*$/, "")
    .replace(/[…]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return sanitizePlainText(cleaned, 180);
}

/**
 * Extracts speakable Japanese from prompts or examples (strips blanks like ＿＿＿, parenthetical hints, and Vietnamese notes).
 */
export function extractJapaneseForSpeech(rawText: string): string {
  const cleaned = rawText
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, "")
    .replace(/[（(][^）)]*[）)]/g, " ")
    .replace(/[＿_]+/g, " ")
    .replace(/[「」『』【】]/g, " ")
    .replace(/\s*\/\s*.*$/, "")
    .replace(/[…]+/g, "");
  const jpRuns = cleaned.match(/[ぁ-んァ-ヶ一-龯々〆ヵヶー、。！？・\d\s]+/g);
  const candidate = jpRuns ? jpRuns.join(" ").replace(/\s+/g, " ").trim() : "";
  return sanitizePlainText(candidate, 180);
}

/**
 * Builds the safe, ordered public `<audio>` TTS fallback URLs for a cleaned Japanese string.
 */
export function buildPublicJapaneseTtsUrls(cleanText: string): string[] {
  const q = encodeURIComponent(cleanText);
  return [
    `https://translate.google.com/translate_tts?ie=UTF-8&tl=ja&client=tw-ob&q=${q}`,
    `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=ja&client=gtx&q=${q}`,
  ];
}

/**
 * Picks the best available Japanese voice from a SpeechSynthesisVoice list,
 * prioritizing `ja-JP` or any `ja*` voice and high-quality local voices.
 */
export function selectBestJapaneseVoice(
  voices: readonly SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const jaVoices = voices.filter((v) => {
    const lang = (v.lang || "").toLowerCase().replace("_", "-").trim();
    return lang === "ja-jp" || lang.startsWith("ja");
  });
  if (jaVoices.length === 0) return null;

  const exactJaJp = jaVoices.filter(
    (v) => (v.lang || "").toLowerCase().replace("_", "-").trim() === "ja-jp"
  );
  const byLangPool = exactJaJp.length > 0 ? exactJaJp : jaVoices;

  const localJa = byLangPool.filter((v) => v.localService);
  const pool = localJa.length > 0 ? localJa : byLangPool;

  const preferred = [
    /kyoko/i,
    /o-ren/i,
    /hattori/i,
    /nanami/i,
    /haruka/i,
    /ayumi/i,
    /ichiro/i,
    /google\s*日本語/i,
    /google.*japanese/i,
  ];
  for (const pat of preferred) {
    const found = pool.find((v) => pat.test(v.name || ""));
    if (found) return found;
  }

  return pool[0];
}

class JapaneseAudioEngine {
  private sfxAudio: HTMLAudioElement | null = null;
  private speechAudio: HTMLAudioElement | null = null;
  private sfxUrls: Record<"correct" | "incorrect" | "finish", string | null> = {
    correct: null,
    incorrect: null,
    finish: null,
  };

  // Optional same-origin `/api/tts` cache (used when dev/server proxy is available)
  private ttsBlobCache = new Map<string, string>();
  private ttsInFlight = new Map<string, Promise<string | null>>();
  private serverTtsAvailable: boolean | null = null;

  private cachedJaVoice: SpeechSynthesisVoice | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private speakSeq = 0;
  private noticeSeq = 0;
  private initialized = false;
  private playbackState: SpeechPlaybackState = { slotId: null, status: "idle" };
  private noticeListeners = new Set<SpeechNoticeListener>();
  private playbackListeners = new Set<PlaybackStateListener>();

  constructor() {
    if (typeof window !== "undefined") {
      this.initAudioElements();
      this.initWebSpeechVoices();
    }
  }

  public onSpeechNotice(listener: SpeechNoticeListener): () => void {
    this.noticeListeners.add(listener);
    return () => {
      this.noticeListeners.delete(listener);
    };
  }

  public onPlaybackState(listener: PlaybackStateListener): () => void {
    this.playbackListeners.add(listener);
    try {
      listener(this.playbackState);
    } catch {
      // Ignore
    }
    return () => {
      this.playbackListeners.delete(listener);
    };
  }

  private setPlaybackState(
    slotId: string | null,
    status: "idle" | "loading" | "playing"
  ): void {
    this.playbackState = { slotId, status };
    this.playbackListeners.forEach((fn) => {
      try {
        fn(this.playbackState);
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  private clearPlaybackIfCurrent(seq: number): void {
    if (seq === this.speakSeq) {
      this.setPlaybackState(null, "idle");
    }
  }

  private emitNotice(message: string, tone: "info" | "warning" = "info"): void {
    const notice: SpeechNotice = {
      id: ++this.noticeSeq,
      message,
      tone,
    };
    this.noticeListeners.forEach((fn) => {
      try {
        fn(notice);
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  private hasSpeechSynthesisSupport(): boolean {
    return (
      typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof window.speechSynthesis !== "undefined" &&
      typeof SpeechSynthesisUtterance !== "undefined"
    );
  }

  private initAudioElements(): void {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    // Pre-build crisp, pleasant WAV chimes in memory
    this.sfxUrls.correct = buildWavBlobUrl([
      { freq: 587.33, startSec: 0, durSec: 0.22, gain: 0.42, harmonic2: 0.18 }, // D5
      { freq: 880.0, startSec: 0.08, durSec: 0.34, gain: 0.48, harmonic2: 0.15 }, // A5
    ]);

    this.sfxUrls.incorrect = buildWavBlobUrl([
      { freq: 311.13, startSec: 0, durSec: 0.15, gain: 0.36, harmonic2: 0.22 }, // Eb4
      { freq: 261.63, startSec: 0.1, durSec: 0.26, gain: 0.36, harmonic2: 0.2 }, // C4
    ]);

    this.sfxUrls.finish = buildWavBlobUrl([
      { freq: 523.25, startSec: 0, durSec: 0.28, gain: 0.34, harmonic2: 0.15 }, // C5
      { freq: 659.25, startSec: 0.08, durSec: 0.28, gain: 0.34, harmonic2: 0.15 }, // E5
      { freq: 783.99, startSec: 0.16, durSec: 0.32, gain: 0.36, harmonic2: 0.15 }, // G5
      { freq: 1046.5, startSec: 0.24, durSec: 0.48, gain: 0.42, harmonic2: 0.12 }, // C6
    ]);

    this.sfxAudio = new Audio();
    this.sfxAudio.preload = "auto";
    this.sfxAudio.volume = 0.85;

    this.speechAudio = new Audio();
    this.speechAudio.preload = "auto";
    this.speechAudio.volume = 1.0;
  }

  private refreshVoices(): {
    voices: SpeechSynthesisVoice[];
    jaVoice: SpeechSynthesisVoice | null;
  } {
    if (!this.hasSpeechSynthesisSupport()) {
      this.cachedJaVoice = null;
      return { voices: [], jaVoice: null };
    }
    let voices: SpeechSynthesisVoice[] = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch {
      voices = [];
    }
    this.cachedJaVoice = selectBestJapaneseVoice(voices);
    return { voices, jaVoice: this.cachedJaVoice };
  }

  private initWebSpeechVoices(): void {
    if (!this.hasSpeechSynthesisSupport()) return;
    const handleVoicesChanged = () => {
      this.refreshVoices();
    };
    handleVoicesChanged();
    try {
      window.speechSynthesis.addEventListener(
        "voiceschanged",
        handleVoicesChanged
      );
    } catch {
      try {
        window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
      } catch {
        // Ignore browsers that disallow assigning onvoiceschanged
      }
    }
  }

  /**
   * Waits briefly for browsers where `getVoices()` returns `[]` initially until `voiceschanged` fires.
   */
  private waitForVoicesReady(timeoutMs = 420): Promise<{
    voices: SpeechSynthesisVoice[];
    jaVoice: SpeechSynthesisVoice | null;
  }> {
    const immediate = this.refreshVoices();
    if (immediate.voices.length > 0 || !this.hasSpeechSynthesisSupport()) {
      return Promise.resolve(immediate);
    }

    return new Promise((resolve) => {
      const synth = window.speechSynthesis;
      let done = false;

      const finish = () => {
        if (done) return;
        done = true;
        window.clearTimeout(timerId);
        try {
          synth.removeEventListener("voiceschanged", onChanged);
        } catch {
          // Ignore
        }
        resolve(this.refreshVoices());
      };

      const onChanged = () => {
        const res = this.refreshVoices();
        if (res.voices.length > 0) {
          finish();
        }
      };

      try {
        synth.addEventListener("voiceschanged", onChanged);
      } catch {
        // Fallback timeout below will still re-check getVoices()
      }

      const timerId = window.setTimeout(finish, timeoutMs);
    });
  }

  /**
   * Keeps audio elements & voice list ready on user interaction (especially helpful on iOS Safari).
   */
  public unlock(): void {
    if (typeof window === "undefined") return;
    this.initAudioElements();
    if (this.hasSpeechSynthesisSupport()) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        this.refreshVoices();
      } catch {
        // Ignore
      }
    }
  }

  public stopSpeech(): void {
    this.speakSeq++;
    if (this.speechAudio) {
      try {
        this.speechAudio.onplaying = null;
        this.speechAudio.onended = null;
        this.speechAudio.onerror = null;
        this.speechAudio.pause();
        this.speechAudio.currentTime = 0;
      } catch {
        // Ignore
      }
    }
    if (this.hasSpeechSynthesisSupport()) {
      try {
        window.speechSynthesis.cancel();
        this.activeUtterance = null;
      } catch {
        // Ignore
      }
    }
    this.setPlaybackState(null, "idle");
  }

  private fetchServerTtsBlob(cleanText: string): Promise<string | null> {
    if (this.serverTtsAvailable === false) {
      return Promise.resolve(null);
    }
    const cached = this.ttsBlobCache.get(cleanText);
    if (cached) return Promise.resolve(cached);

    const existing = this.ttsInFlight.get(cleanText);
    if (existing) return existing;

    const task = fetch(`/api/tts?q=${encodeURIComponent(cleanText)}`)
      .then(async (res) => {
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        if (!res.ok || !contentType.includes("audio")) {
          if (res.status === 404 || contentType.includes("text/html")) {
            this.serverTtsAvailable = false;
          }
          return null;
        }
        this.serverTtsAvailable = true;
        const blob = await res.blob();
        if (blob.size < 100) return null;
        const blobUrl = URL.createObjectURL(blob);
        this.ttsBlobCache.set(cleanText, blobUrl);
        return blobUrl;
      })
      .catch(() => {
        this.serverTtsAvailable = false;
        return null;
      })
      .finally(() => {
        this.ttsInFlight.delete(cleanText);
      });

    this.ttsInFlight.set(cleanText, task);
    return task;
  }

  /**
   * Warms up voice list (and optional `/api/tts` cache ONLY when local ja-JP voice is unavailable).
   */
  public preloadJapanese(text: string): void {
    if (typeof window === "undefined") return;
    const { jaVoice } = this.refreshVoices();
    if (jaVoice) return;
    const cleanText = sanitizeJapaneseSpeechText(text);
    if (!cleanText || this.serverTtsAvailable === false) return;
    if (this.ttsBlobCache.has(cleanText)) return;
    void this.fetchServerTtsBlob(cleanText);
  }

  /**
   * Plays a validated audio URL via `<audio>` element with live playing/ended/error tracking
   * and a timeout guard against stalled CORS/network responses.
   */
  private playUrlOnSpeechAudio(
    url: string,
    rate: number,
    seq: number,
    slotId: string | null,
    noReferrer = false
  ): Promise<boolean> {
    return new Promise((resolve) => {
      if (seq !== this.speakSeq) {
        resolve(true);
        return;
      }
      if (!isSafeAudioSourceUrl(url)) {
        resolve(false);
        return;
      }
      this.initAudioElements();
      const audio = this.speechAudio;
      if (!audio) {
        resolve(false);
        return;
      }

      let started = false;
      let settled = false;

      const clearStartHandlers = () => {
        window.clearTimeout(startTimeout);
      };

      const fail = () => {
        if (settled) return;
        settled = true;
        clearStartHandlers();
        audio.onplaying = null;
        audio.onerror = null;
        audio.onended = null;
        resolve(false);
      };

      const markStarted = () => {
        if (started) return;
        started = true;
        clearStartHandlers();
        if (seq === this.speakSeq) {
          this.setPlaybackState(slotId, "playing");
        }
        if (!settled) {
          settled = true;
          resolve(true);
        }
      };

      // Guard against hung network/CORS requests so fallback advances cleanly
      const startTimeout = window.setTimeout(() => {
        if (!started) {
          try {
            audio.pause();
          } catch {
            // Ignore
          }
          fail();
        }
      }, 4500);

      try {
        audio.pause();
        if (noReferrer) {
          audio.setAttribute("referrerpolicy", "no-referrer");
        } else {
          audio.removeAttribute("referrerpolicy");
        }
        audio.src = url;
        audio.playbackRate = Math.max(0.75, Math.min(1.25, rate));
        audio.volume = 1.0;

        audio.onplaying = () => markStarted();
        audio.onended = () => {
          this.clearPlaybackIfCurrent(seq);
        };
        audio.onerror = () => {
          if (!started) {
            fail();
          } else {
            this.clearPlaybackIfCurrent(seq);
          }
        };

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => markStarted())
            .catch(() => fail());
        }
      } catch {
        fail();
      }
    });
  }

  /**
   * Automatic `<audio>` TTS fallback chain when device lacks a local `ja-JP` voice or Web Speech fails:
   * 1) Cached / live same-origin `/api/tts` (if backend proxy is active)
   * 2) Public Google Translate TTS (`translate.google.com`, `client=tw-ob`, `no-referrer`)
   * 3) Secondary public Google Translate TTS (`translate.googleapis.com`, `client=gtx`, `no-referrer`)
   * If all sources fail (e.g., offline or blocked network), emits a concise user-facing notice.
   */
  private async playAudioTtsFallbackChain(
    cleanText: string,
    rate: number,
    seq: number,
    slotId: string | null,
    silentIfUnavailable: boolean
  ): Promise<void> {
    if (seq !== this.speakSeq) return;
    this.setPlaybackState(slotId, "loading");

    // 1. Optional same-origin `/api/tts` (dev / full-stack mode)
    if (this.serverTtsAvailable !== false) {
      const cachedBlob = this.ttsBlobCache.get(cleanText);
      if (cachedBlob) {
        const ok = await this.playUrlOnSpeechAudio(
          cachedBlob,
          rate,
          seq,
          slotId,
          false
        );
        if (ok) return;
      } else {
        const blobUrl = await this.fetchServerTtsBlob(cleanText);
        if (seq !== this.speakSeq) return;
        if (blobUrl) {
          const ok = await this.playUrlOnSpeechAudio(
            blobUrl,
            rate,
            seq,
            slotId,
            false
          );
          if (ok) return;
        }
      }
    }

    // 2. Public Japanese TTS endpoints via <audio> (no OS voice pack needed!)
    const publicUrls = buildPublicJapaneseTtsUrls(cleanText);
    for (const ttsUrl of publicUrls) {
      if (seq !== this.speakSeq) return;
      const ok = await this.playUrlOnSpeechAudio(
        ttsUrl,
        rate,
        seq,
        slotId,
        true
      );
      if (ok) return;
    }

    // 3. All playback channels failed -> clear loading state and show compact indicator
    this.clearPlaybackIfCurrent(seq);
    if (seq !== this.speakSeq || silentIfUnavailable) return;

    this.emitNotice(
      "Không thể phát âm tiếng Nhật lúc này — hãy kiểm tra kết nối mạng hoặc giọng đọc ja-JP.",
      "warning"
    );
  }

  private speakWithWebSpeechVoice(
    cleanText: string,
    jaVoice: SpeechSynthesisVoice,
    rate: number,
    seq: number,
    slotId: string | null,
    silentIfUnavailable: boolean
  ): boolean {
    if (!this.hasSpeechSynthesisSupport() || seq !== this.speakSeq) {
      return false;
    }

    try {
      const synth = window.speechSynthesis;
      // Always flush prior/stalled speech queue before speaking
      synth.cancel();
      if (synth.paused) {
        synth.resume();
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = jaVoice.lang || "ja-JP";
      utterance.voice = jaVoice;
      utterance.rate = Math.max(0.75, Math.min(1.25, rate));
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Mark active immediately (some mobile browsers don't always emit onstart)
      this.setPlaybackState(slotId, "playing");

      // Safety timer in case browser drops onend event on long/interrupted utterances
      const endSafetyTimer = window.setTimeout(() => {
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
          this.clearPlaybackIfCurrent(seq);
        }
      }, 8000);

      utterance.onstart = () => {
        if (seq === this.speakSeq) {
          this.setPlaybackState(slotId, "playing");
        }
      };

      utterance.onend = () => {
        window.clearTimeout(endSafetyTimer);
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
        }
        this.clearPlaybackIfCurrent(seq);
      };

      utterance.onerror = (event) => {
        window.clearTimeout(endSafetyTimer);
        if (this.activeUtterance === utterance) {
          this.activeUtterance = null;
        }
        const errCode = (event?.error || "").toLowerCase();
        // Ignore expected cancellations when learner taps another speaker button
        if (errCode === "canceled" || errCode === "interrupted") {
          return;
        }
        if (seq === this.speakSeq) {
          // Seamlessly fall back to <audio> Japanese TTS if Web Speech errored
          void this.playAudioTtsFallbackChain(
            cleanText,
            rate,
            seq,
            slotId,
            silentIfUnavailable
          );
        }
      };

      this.activeUtterance = utterance;
      synth.speak(utterance);
      return true;
    } catch {
      this.clearPlaybackIfCurrent(seq);
      return false;
    }
  }

  /**
   * Speaks Japanese seamlessly with zero setup required from the learner:
   * 1) Prefers native Web Speech API (`ja-JP`) if available on the device (handling `voiceschanged` & `cancel()`).
   * 2) Automatically falls back to `<audio>` Japanese TTS if the device lacks a `ja-JP` voice or Web Speech fails.
   * 3) Publishes real-time `loading`/`playing`/`idle` state to speaker buttons and shows a compact notice on failure.
   */
  public speakJapanese(
    text: string,
    optionsOrRate: number | SpeakJapaneseOptions = 0.96
  ): void {
    if (typeof window === "undefined") return;
    const cleanText = sanitizeJapaneseSpeechText(text);
    if (!cleanText) return;

    const rate =
      typeof optionsOrRate === "number"
        ? optionsOrRate
        : optionsOrRate.rate ?? 0.96;
    const silentIfUnavailable =
      typeof optionsOrRate === "number"
        ? false
        : Boolean(optionsOrRate.silentIfUnavailable);
    const slotId =
      typeof optionsOrRate === "number" ? null : optionsOrRate.slotId ?? null;

    this.initAudioElements();
    const seq = ++this.speakSeq;

    // Stop any prior HTMLAudio playback cleanly
    if (this.speechAudio) {
      try {
        this.speechAudio.onplaying = null;
        this.speechAudio.onended = null;
        this.speechAudio.onerror = null;
        this.speechAudio.pause();
        this.speechAudio.currentTime = 0;
      } catch {
        // Ignore
      }
    }

    if (!this.hasSpeechSynthesisSupport()) {
      void this.playAudioTtsFallbackChain(
        cleanText,
        rate,
        seq,
        slotId,
        silentIfUnavailable
      );
      return;
    }

    // Re-check getVoices() right inside user tap gesture
    const { voices, jaVoice } = this.refreshVoices();

    if (jaVoice) {
      const started = this.speakWithWebSpeechVoice(
        cleanText,
        jaVoice,
        rate,
        seq,
        slotId,
        silentIfUnavailable
      );
      if (!started) {
        void this.playAudioTtsFallbackChain(
          cleanText,
          rate,
          seq,
          slotId,
          silentIfUnavailable
        );
      }
      return;
    }

    // If getVoices() was initially empty, wait briefly for voiceschanged, then speak or fall back to <audio>
    if (voices.length === 0) {
      this.setPlaybackState(slotId, "loading");
      void this.waitForVoicesReady(420).then(({ jaVoice: loadedJaVoice }) => {
        if (seq !== this.speakSeq) return;
        if (loadedJaVoice) {
          const started = this.speakWithWebSpeechVoice(
            cleanText,
            loadedJaVoice,
            rate,
            seq,
            slotId,
            silentIfUnavailable
          );
          if (started) return;
        }
        void this.playAudioTtsFallbackChain(
          cleanText,
          rate,
          seq,
          slotId,
          silentIfUnavailable
        );
      });
      return;
    }

    // Device has voices loaded, but none are Japanese -> immediately use <audio> TTS fallback!
    void this.playAudioTtsFallbackChain(
      cleanText,
      rate,
      seq,
      slotId,
      silentIfUnavailable
    );
  }

  private playSfx(kind: "correct" | "incorrect" | "finish"): void {
    this.initAudioElements();
    const url = this.sfxUrls[kind];
    const audio = this.sfxAudio;
    if (!url || !audio) return;

    try {
      audio.pause();
      audio.src = url;
      audio.currentTime = 0;
      audio.volume = kind === "incorrect" ? 0.72 : 0.88;
      void audio.play().catch(() => {});
    } catch {
      // Ignore playback errors
    }
  }

  public playCorrectSound(): void {
    this.playSfx("correct");
  }

  public playIncorrectSound(): void {
    this.playSfx("incorrect");
  }

  public playFinishFanfare(): void {
    this.playSfx("finish");
  }
}

export const audioEngine = new JapaneseAudioEngine();
