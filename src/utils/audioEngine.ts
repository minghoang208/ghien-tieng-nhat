// Multi-tier Japanese Pronunciation & Synthesized WAV Sound Effects Engine
// Works reliably across AI Studio preview iframe, iOS/iPadOS Safari, Chrome, Edge,
// AND static hosting (Cloudflare Pages / GitHub Pages via /api/tts -> direct TTS MP3 -> Web Speech API).
import { isSafeAudioSourceUrl, sanitizePlainText } from "./security";

interface ToneNote {
  freq: number;
  startSec: number;
  durSec: number;
  gain: number;
  harmonic2?: number;
}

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
 * Extracts speakable Japanese from prompts or examples (strips blanks like ＿＿＿, parenthetical hints, and Vietnamese notes).
 */
export function extractJapaneseForSpeech(rawText: string): string {
  const cleaned = rawText
    .replace(/[（(][^）)]*[）)]/g, " ")
    .replace(/[＿_]+/g, " ")
    .replace(/[「」『』【】]/g, " ")
    .replace(/\s*\/\s*.*$/, "")
    .replace(/[…]+/g, "");
  const jpRuns = cleaned.match(/[ぁ-んァ-ヶ一-龯々〆ヵヶー、。！？・\d\s]+/g);
  const candidate = jpRuns ? jpRuns.join(" ").replace(/\s+/g, " ").trim() : "";
  return sanitizePlainText(candidate, 180);
}

class JapaneseAudioEngine {
  private sfxAudio: HTMLAudioElement | null = null;
  private speechAudio: HTMLAudioElement | null = null;
  private sfxUrls: Record<"correct" | "incorrect" | "finish", string | null> = {
    correct: null,
    incorrect: null,
    finish: null,
  };

  // Cached Blob URLs for instant zero-latency Japanese MP3 playback
  private ttsBlobCache = new Map<string, string>();
  private ttsInFlight = new Map<string, Promise<string | null>>();
  private serverTtsAvailable: boolean | null = null;

  private cachedJaVoice: SpeechSynthesisVoice | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private speakSeq = 0;
  private initialized = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.initAudioElements();
      this.initWebSpeechVoices();
    }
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

  private initWebSpeechVoices(): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const load = () => {
      this.cachedJaVoice = this.pickBestJapaneseVoice();
    };
    load();
    try {
      window.speechSynthesis.addEventListener("voiceschanged", load);
    } catch {
      try {
        window.speechSynthesis.onvoiceschanged = load;
      } catch {
        // Ignore browsers that disallow assigning onvoiceschanged
      }
    }
  }

  private pickBestJapaneseVoice(): SpeechSynthesisVoice | null {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return null;
    }
    let voices: SpeechSynthesisVoice[] = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch {
      return null;
    }
    if (voices.length === 0) return null;

    const jaVoices = voices.filter((v) => {
      const lang = (v.lang || "").toLowerCase().replace("_", "-");
      return lang === "ja-jp" || lang.startsWith("ja");
    });
    if (jaVoices.length === 0) return null;

    const localJa = jaVoices.filter((v) => v.localService);
    const pool = localJa.length > 0 ? localJa : jaVoices;

    const preferred = [
      /kyoko/i,
      /o-ren/i,
      /hattori/i,
      /nanami/i,
      /haruka/i,
      /google\s*日本語/i,
      /google.*japanese/i,
    ];
    for (const pat of preferred) {
      const found = pool.find((v) => pat.test(v.name));
      if (found) return found;
    }
    return pool[0];
  }

  private sanitizeForSpeech(rawText: string): string {
    return sanitizePlainText(
      rawText
        .replace(/\s*[（(][^）)]*[）)]\s*/g, "")
        .replace(/[＿_]+/g, " ")
        .replace(/\s*\/\s*.*$/, "")
        .replace(/[…]+/g, ""),
      180
    );
  }

  /**
   * Keeps audio elements ready on user interaction (especially helpful on iOS Safari).
   */
  public unlock(): void {
    if (typeof window === "undefined") return;
    this.initAudioElements();
    if ("speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        if (!this.cachedJaVoice) {
          this.cachedJaVoice = this.pickBestJapaneseVoice();
        }
      } catch {
        // Ignore
      }
    }
  }

  public stopSpeech(): void {
    this.speakSeq++;
    if (this.speechAudio) {
      try {
        this.speechAudio.pause();
        this.speechAudio.currentTime = 0;
      } catch {
        // Ignore
      }
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
        this.activeUtterance = null;
      } catch {
        // Ignore
      }
    }
  }

  /**
   * Fetches same-origin `/api/tts` MP3 into a local Blob URL for instant zero-latency playback.
   * Automatically disables server fetch if running on static hosting (e.g., GitHub Pages).
   */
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
          // On GitHub Pages static hosting, /api/tts returns 404 or index.html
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
      .catch(() => null)
      .finally(() => {
        this.ttsInFlight.delete(cleanText);
      });

    this.ttsInFlight.set(cleanText, task);
    return task;
  }

  /**
   * Preloads Japanese MP3 audio for upcoming options while the learner reads the question,
   * so clicking an answer or speaker button plays with 0ms delay!
   */
  public preloadJapanese(text: string): void {
    const cleanText = this.sanitizeForSpeech(text);
    if (!cleanText || this.serverTtsAvailable === false) return;
    if (this.ttsBlobCache.has(cleanText)) return;
    void this.fetchServerTtsBlob(cleanText);
  }

  private playUrlOnSpeechAudio(
    url: string,
    rate: number,
    seq: number,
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

      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        audio.onplaying = null;
        audio.onerror = null;
        resolve(ok);
      };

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

        audio.onplaying = () => done(true);
        audio.onerror = () => done(false);

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => done(true))
            .catch(() => done(false));
        }
      } catch {
        done(false);
      }
    });
  }

  private speakViaWebSpeechFallback(cleanText: string, rate: number): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }
      if (!this.cachedJaVoice) {
        this.cachedJaVoice = this.pickBestJapaneseVoice();
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "ja-JP";
      utterance.rate = rate;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      if (this.cachedJaVoice) {
        utterance.voice = this.cachedJaVoice;
      }
      utterance.onend = () => {
        if (this.activeUtterance === utterance) this.activeUtterance = null;
      };
      utterance.onerror = () => {
        if (this.activeUtterance === utterance) this.activeUtterance = null;
      };
      this.activeUtterance = utterance;
      synth.speak(utterance);
    } catch {
      // Fail gracefully
    }
  }

  /**
   * Speaks Japanese naturally with guaranteed playback:
   * 1) Instant cached Blob URL (preloaded from `/api/tts`) -> 0ms delay!
   * 2) Live `/api/tts` MP3 stream (same-origin, works in all iframes & OSes)
   * 3) Direct Google Translate TTS MP3 (`no-referrer`, works on GitHub Pages static hosting!)
   * 4) Native Web Speech API (`ja-JP`) offline fallback
   */
  public speakJapanese(text: string, rate = 0.96): void {
    if (typeof window === "undefined") return;
    const cleanText = this.sanitizeForSpeech(text);
    if (!cleanText) return;

    this.initAudioElements();
    const seq = ++this.speakSeq;

    // 1. Instant synchronous playback if already preloaded into memory Blob URL
    const cachedBlobUrl = this.ttsBlobCache.get(cleanText);
    if (cachedBlobUrl) {
      void this.playUrlOnSpeechAudio(cachedBlobUrl, rate, seq).then((ok) => {
        if (!ok && seq === this.speakSeq) {
          this.speakViaWebSpeechFallback(cleanText, rate);
        }
      });
      return;
    }

    // 2. Direct same-origin `/api/tts` stream (starts synchronously inside user tap!)
    const tryDirectFallback = () => {
      if (seq !== this.speakSeq) return;
      const directGoogleTtsUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=ja&client=gtx&q=${encodeURIComponent(
        cleanText
      )}`;
      void this.playUrlOnSpeechAudio(directGoogleTtsUrl, rate, seq, true).then(
        (directOk) => {
          if (!directOk && seq === this.speakSeq) {
            this.speakViaWebSpeechFallback(cleanText, rate);
          }
        }
      );
    };

    if (this.serverTtsAvailable !== false) {
      const serverUrl = `/api/tts?q=${encodeURIComponent(cleanText)}`;
      void this.playUrlOnSpeechAudio(serverUrl, rate, seq).then((ok) => {
        if (ok) {
          this.serverTtsAvailable = true;
          // Also warm Blob cache in background for instant replays
          void this.fetchServerTtsBlob(cleanText);
        } else if (seq === this.speakSeq) {
          this.serverTtsAvailable = false;
          tryDirectFallback();
        }
      });
      return;
    }

    // 3. Static hosting path (GitHub Pages): direct TTS MP3 -> Web Speech API
    tryDirectFallback();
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
