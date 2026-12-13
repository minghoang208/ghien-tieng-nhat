/**
 * Security & input-sanitization primitives for Ghiền tiếng Nhật.
 * Enforces strict defense-in-depth against XSS, HTML/control-character injection,
 * unsafe URL schemes (javascript:/data:/vbscript:), and prototype pollution.
 */

// ASCII control characters (0x00-0x1F, 0x7F-0x9F) + Unicode bidi-override & zero-width spoofing chars
const CONTROL_AND_BIDI_PATTERN =
  "[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]";
const CONTROL_AND_BIDI_RE = new RegExp(CONTROL_AND_BIDI_PATTERN, "g");
const CONTROL_AND_BIDI_TEST_RE = new RegExp(CONTROL_AND_BIDI_PATTERN);

// HTML tags and characters commonly used in HTML/attribute injection
const HTML_TAG_RE = /<[^>]*>/g;
const UNSAFE_HTML_CHARS_RE = /[<>"'`\\]/g;
const UNSAFE_HTML_CHARS_TEST_RE = /[<>"'`\\]/;

// Keys that must never be accepted from untrusted JSON objects (prototype pollution guard)
const FORBIDDEN_OBJECT_KEYS = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

export const NICKNAME_MIN_LENGTH = 2;
export const NICKNAME_MAX_LENGTH = 24;
export const DISPLAY_ALIAS_MAX_LENGTH = 36;

/**
 * Checks whether raw input contains dangerous HTML delimiters or control characters.
 */
export function hasDisallowedNicknameChars(raw: string): boolean {
  return (
    CONTROL_AND_BIDI_TEST_RE.test(raw) ||
    UNSAFE_HTML_CHARS_TEST_RE.test(raw)
  );
}

/**
 * Sanitizes a learner nickname / display alias:
 * - Removes control characters, bidi overrides, HTML tags, and < > " ' ` \
 * - Collapses consecutive whitespace and trims edges
 * - Enforces maximum length
 */
export function sanitizeNickname(
  raw: unknown,
  maxLength: number = NICKNAME_MAX_LENGTH
): string {
  if (typeof raw !== "string") return "";
  const cleaned = raw
    .replace(CONTROL_AND_BIDI_RE, "")
    .replace(HTML_TAG_RE, "")
    .replace(UNSAFE_HTML_CHARS_RE, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.slice(0, maxLength);
}

/**
 * Normalizes a sync account nickname to UPPERCASE, space-free, accent-free ASCII [A-Z0-9].
 * Prevents cross-device mismatch (e.g. "Shin Chan" / "shinchan" -> "SHINCHAN").
 */
export function sanitizePinNickname(
  raw: unknown,
  maxLength: number = NICKNAME_MAX_LENGTH
): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(CONTROL_AND_BIDI_RE, "")
    .normalize("NFKC")
    .replace(/[đĐ]/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/\s+/g, "")
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, maxLength);
}

/**
 * Returns a safe display alias (1..36 chars) with a friendly fallback.
 */
export function formatSafeDisplayAlias(
  raw: unknown,
  fallback = "Học viên"
): string {
  const cleaned = sanitizeNickname(raw, DISPLAY_ALIAS_MAX_LENGTH);
  return cleaned || fallback;
}

/**
 * Extracts only ASCII digits (0-9) and enforces exact 4-digit PIN format.
 */
export function sanitizePin4(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\D/g, "").slice(0, 4);
}

export function isValidPin4(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}

const TELEX_BASE_CHAR_MAP: Record<string, string> = {
  "\u0102": "AW", // Ă
  "\u0103": "AW", // ă
  "\u00C2": "AA", // Â
  "\u00E2": "AA", // â
  "\u00CA": "EE", // Ê
  "\u00EA": "EE", // ê
  "\u00D4": "OO", // Ô
  "\u00F4": "OO", // ô
  "\u01A0": "OW", // Ơ
  "\u01A1": "OW", // ơ
  "\u0110": "DD", // Đ
  "\u0111": "DD", // đ
};

const TELEX_TONE_MARK_MAP: Record<string, string> = {
  "\u0301": "S", // acute (sắc)
  "\u0300": "F", // grave (huyền)
  "\u0309": "R", // hook above (hỏi)
  "\u0303": "X", // tilde (ngã)
  "\u0323": "J", // dot below (nặng)
};

function expandImeCharForCaptcha(
  ch: string,
  prevCharAtIndex: string | undefined
): string {
  if (ch === "\u01B0" || ch === "\u01AF") {
    // Telex turns "w" into "ư"/"Ư", and "u"+"w" into "ư"/"Ư"
    return prevCharAtIndex === "U" ? "UW" : "W";
  }

  const direct = TELEX_BASE_CHAR_MAP[ch];
  if (direct) return direct;

  const nfd = ch.normalize("NFD");
  if (nfd.length === 1) {
    return ch.toUpperCase();
  }

  const base = nfd[0].toUpperCase();
  const marks = nfd.slice(1);
  let out = base;

  if (marks.includes("\u031B")) {
    // Horn mark (ơ / ư with tone)
    if (base === "U") {
      out = prevCharAtIndex === "U" ? "UW" : "W";
    } else if (base === "O") {
      out = "OW";
    }
  } else if (marks.includes("\u0306") && base === "A") {
    // Breve (ă with tone)
    out = "AW";
  } else if (
    marks.includes("\u0302") &&
    (base === "A" || base === "E" || base === "O")
  ) {
    // Circumflex (â / ê / ô with tone)
    out = base + base;
  }

  for (const mark of marks) {
    const toneLetter = TELEX_TONE_MARK_MAP[mark];
    if (toneLetter) {
      out += toneLetter;
    }
  }
  return out;
}

/**
 * Sanitizes visual CAPTCHA input to uppercase ASCII alphanumerics only (max 4 chars).
 * Safely preserves W/w even when Vietnamese Telex (w -> ư, aw -> ă, ow -> ơ, uw -> ư)
 * or Japanese fullwidth IME (ｗ -> W) is active.
 */
export function sanitizeCaptchaInput(
  raw: unknown,
  maxLength = 4,
  prevValue = ""
): string {
  if (typeof raw !== "string") return "";
  const normalized = raw
    .replace(CONTROL_AND_BIDI_RE, "")
    .normalize("NFKC")
    .normalize("NFC");
  const prevUpper = prevValue.toUpperCase();
  const chars = Array.from(normalized);

  let expanded = "";
  for (let i = 0; i < chars.length; i++) {
    expanded += expandImeCharForCaptcha(chars[i], prevUpper[i]);
  }

  return expanded
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, maxLength);
}

export const ROADMAP_NAME_MAX_LENGTH = 60;
export const ROADMAP_CONTACT_MAX_LENGTH = 120;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-().\s]{7,25}$/;

/**
 * Sanitizes a learner name for roadmap profile storage (1..60 chars).
 * Removes control characters, HTML tags, and angle/quote injection characters.
 */
export function sanitizeRoadmapName(raw: unknown): string {
  return sanitizeNickname(raw, ROADMAP_NAME_MAX_LENGTH);
}

/**
 * Sanitizes optional contact input (email or phone number, max 120 chars).
 */
export function sanitizeRoadmapContact(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(CONTROL_AND_BIDI_RE, "")
    .replace(HTML_TAG_RE, "")
    .replace(UNSAFE_HTML_CHARS_RE, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, ROADMAP_CONTACT_MAX_LENGTH);
}

/**
 * Validates and splits optional contact input into structured email / phone fields
 * matching the exact regex and maxLength constraints in firebase-blueprint.json & firestore.rules.
 */
export function parseContactEmailPhone(rawContact: unknown): {
  contact: string;
  email: string;
  phone: string;
  isValid: boolean;
} {
  const contact = sanitizeRoadmapContact(rawContact);
  if (!contact) {
    return { contact: "", email: "", phone: "", isValid: true };
  }
  if (EMAIL_RE.test(contact) && contact.length <= 120) {
    return {
      contact: contact.toLowerCase(),
      email: contact.toLowerCase(),
      phone: "",
      isValid: true,
    };
  }
  const digitsCount = contact.replace(/\D/g, "").length;
  if (
    PHONE_RE.test(contact) &&
    contact.length <= 30 &&
    digitsCount >= 7 &&
    digitsCount <= 15
  ) {
    return {
      contact,
      email: "",
      phone: contact,
      isValid: true,
    };
  }
  return { contact, email: "", phone: "", isValid: false };
}

/**
 * Strips control characters and unsafe angle brackets from short plain-text strings
 * (e.g. speech/TTS query parameters).
 */
export function sanitizePlainText(raw: unknown, maxLength = 200): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(CONTROL_AND_BIDI_RE, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Returns true if a key is safe to assign on a plain JS record (blocks prototype pollution).
 */
export function isSafeRecordKey(key: string): boolean {
  return Boolean(key) && !FORBIDDEN_OBJECT_KEYS.has(key);
}

/**
 * Validates and normalizes an external or relative navigation URL.
 * - Strictly allows only `https:` and `http:` schemes (blocks `javascript:`, `data:`, `vbscript:`, `file:`)
 * - Optionally allows safe same-origin relative paths starting with `/` (blocking protocol-relative `//`)
 */
export function sanitizeSafeUrl(
  rawUrl: unknown,
  allowRelative = true
): string | null {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.replace(CONTROL_AND_BIDI_RE, "").trim();
  if (!trimmed) return null;

  if (allowRelative && trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Validates audio playback URLs before assigning to HTMLAudioElement.src.
 * Permits only:
 * 1) In-memory `blob:` URLs created locally
 * 2) Same-origin `/api/tts` endpoint
 * 3) Official HTTPS Google Translate TTS endpoint
 */
export function isSafeAudioSourceUrl(rawUrl: unknown): boolean {
  if (typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.replace(CONTROL_AND_BIDI_RE, "").trim();
  if (!trimmed) return false;

  if (trimmed.startsWith("blob:")) {
    return true;
  }
  if (trimmed.startsWith("/api/tts?") && !trimmed.startsWith("//")) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    const allowedHosts = new Set([
      "translate.google.com",
      "translate.googleapis.com",
    ]);
    return (
      parsed.protocol === "https:" &&
      allowedHosts.has(parsed.hostname) &&
      parsed.pathname === "/translate_tts"
    );
  } catch {
    return false;
  }
}
