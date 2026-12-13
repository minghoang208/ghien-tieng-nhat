import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import {
  AuthSession,
  JlptLevel,
  LearnerProfile,
  LearningGoalId,
  MilestoneDay,
  MistakeEntry,
  MistakesMap,
  ProgressMap,
  RoadmapLeadSource,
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
  DISPLAY_ALIAS_MAX_LENGTH,
  formatSafeDisplayAlias,
  isSafeRecordKey,
  parseContactEmailPhone,
  sanitizeNickname,
  sanitizePin4,
  sanitizePinNickname,
  sanitizeRoadmapName,
} from "./security";

export type PinAuthMode = "register" | "login";

export type PinAuthErrorCode = "ACCOUNT_EXISTS" | "ACCOUNT_NOT_FOUND";

export class PinAuthError extends Error {
  readonly code: PinAuthErrorCode;

  constructor(code: PinAuthErrorCode, message: string) {
    super(message);
    this.name = "PinAuthError";
    this.code = code;
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Pure-JS SHA-256 fallback (RFC 6234) so key derivation works even in non-HTTPS or restricted contexts
 * where `window.crypto.subtle` may be unavailable.
 */
function sha256FallbackHex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c,
    0x1f83d9ab, 0x5be0cd19,
  ]);

  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(7, w[i - 15]) ^ rotr(18, w[i - 15]) ^ (w[i - 15] >>> 3);
      const s1 = rotr(17, w[i - 2]) ^ rotr(19, w[i - 2]) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H)
    .map((v) => v.toString(16).padStart(8, "0"))
    .join("");
}

/**
 * Clean user nickname for display (1..36 chars), stripping control chars & HTML delimiters.
 */
export function formatNickname(rawNickname: string): string {
  return formatSafeDisplayAlias(rawNickname, "Học viên");
}

/**
 * Converts normalized nickname + 4-digit PIN into a deterministic 64-char SHA-256 hex digest.
 * Neither the PIN nor any personal info is ever stored in Firestore.
 */
export async function hashNicknamePinToKey(
  rawNickname: string,
  pin4: string
): Promise<string> {
  const normalizedPinName = sanitizePinNickname(
    rawNickname,
    DISPLAY_ALIAS_MAX_LENGTH
  );
  const normalizedName = (
    normalizedPinName || sanitizeNickname(rawNickname, DISPLAY_ALIAS_MAX_LENGTH)
  ).toLowerCase();
  const normalizedPin = sanitizePin4(pin4);
  const payload = `ghien-tieng-nhat-pin-v1:${normalizedName}:${normalizedPin}`;

  if (typeof globalThis !== "undefined" && globalThis.crypto?.subtle) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(payload);
      const hashBuffer = await globalThis.crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      // Fall back to pure-JS SHA-256 below
    }
  }
  return sha256FallbackHex(payload);
}

function sanitizeLevel(value: unknown): JlptLevel {
  if (typeof value === "string" && (LEVEL_ORDER as string[]).includes(value)) {
    return value as JlptLevel;
  }
  return "Nhập môn";
}

function sanitizeTopicId(value: unknown): string {
  if (
    typeof value === "string" &&
    value.length <= 80 &&
    /^[a-zA-Z0-9_-]*$/.test(value)
  ) {
    return value;
  }
  return "";
}

function sanitizeDateStr(value: unknown): string {
  if (
    typeof value === "string" &&
    /^(|[0-9]{4}-[0-9]{2}-[0-9]{2})$/.test(value)
  ) {
    return value;
  }
  return "";
}

function normalizePlayedDate(raw?: string): string {
  if (raw && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(raw)) return raw;
  if (raw && raw.length >= 10 && /^[0-9]{4}-[0-9]{2}-[0-9]{2}/.test(raw)) {
    return raw.slice(0, 10);
  }
  return getLocalDateStr();
}

function mergeProfiles(
  cloud: LearnerProfile | null,
  local: LearnerProfile | null,
  aliasFallback: string
): LearnerProfile {
  if (!cloud) {
    const base = local || {
      displayAlias: formatNickname(aliasFallback),
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: "",
      totalLessonsCompleted: 0,
      lastTopicId: "",
      lastLevel: "Nhập môn" as JlptLevel,
      unlockedBadgeDays: [] as MilestoneDay[],
      freezeCount: 0,
      lessonsCompletedToday: 0,
      lessonsTodayDate: "",
    };
    const longest = Math.max(base.longestStreak, base.currentStreak);
    return {
      ...base,
      displayAlias: formatNickname(aliasFallback),
      longestStreak: longest,
      lastTopicId: sanitizeTopicId(base.lastTopicId),
      lastLevel: sanitizeLevel(base.lastLevel),
      lastCompletedDate: sanitizeDateStr(base.lastCompletedDate),
      unlockedBadgeDays: computeUnlockedBadgeDays(
        longest,
        base.unlockedBadgeDays
      ),
      freezeCount: clampFreezeCount(base.freezeCount),
      lessonsCompletedToday: clampLessonsToday(base.lessonsCompletedToday),
      lessonsTodayDate: sanitizeDateStr(base.lessonsTodayDate),
    };
  }

  if (!local) {
    return cloud;
  }

  const useLocalStreak =
    local.lastCompletedDate &&
    (!cloud.lastCompletedDate ||
      local.lastCompletedDate > cloud.lastCompletedDate);

  const currentStreak = useLocalStreak
    ? Math.max(local.currentStreak, cloud.currentStreak)
    : cloud.currentStreak;
  const longestStreak = Math.max(
    cloud.longestStreak,
    local.longestStreak,
    currentStreak
  );
  const lastCompletedDate = useLocalStreak
    ? local.lastCompletedDate
    : cloud.lastCompletedDate;
  const totalLessonsCompleted = Math.max(
    cloud.totalLessonsCompleted,
    local.totalLessonsCompleted
  );
  const lastTopicId =
    (useLocalStreak && local.lastTopicId) ||
    cloud.lastTopicId ||
    local.lastTopicId ||
    "";
  const lastLevel =
    (useLocalStreak ? local.lastLevel : cloud.lastLevel) || "Nhập môn";

  // Preserve the freshest daily counter & highest valid freeze count on guest merge
  const cloudTodayDate = sanitizeDateStr(cloud.lessonsTodayDate);
  const localTodayDate = sanitizeDateStr(local.lessonsTodayDate);
  let lessonsTodayDate = cloudTodayDate;
  let lessonsCompletedToday = clampLessonsToday(cloud.lessonsCompletedToday);
  if (localTodayDate && (!cloudTodayDate || localTodayDate > cloudTodayDate)) {
    lessonsTodayDate = localTodayDate;
    lessonsCompletedToday = clampLessonsToday(local.lessonsCompletedToday);
  } else if (localTodayDate && localTodayDate === cloudTodayDate) {
    lessonsCompletedToday = Math.max(
      clampLessonsToday(cloud.lessonsCompletedToday),
      clampLessonsToday(local.lessonsCompletedToday)
    );
  }

  const freezeCount = useLocalStreak
    ? clampFreezeCount(local.freezeCount)
    : Math.max(
        clampFreezeCount(cloud.freezeCount),
        localTodayDate === cloudTodayDate ? clampFreezeCount(local.freezeCount) : 0
      );

  return {
    displayAlias: cloud.displayAlias || formatNickname(aliasFallback),
    currentStreak,
    longestStreak,
    lastCompletedDate: sanitizeDateStr(lastCompletedDate),
    totalLessonsCompleted,
    lastTopicId: sanitizeTopicId(lastTopicId),
    lastLevel: sanitizeLevel(lastLevel),
    unlockedBadgeDays: computeUnlockedBadgeDays(longestStreak, [
      ...cloud.unlockedBadgeDays,
      ...local.unlockedBadgeDays,
    ]),
    freezeCount: clampFreezeCount(freezeCount),
    lessonsCompletedToday,
    lessonsTodayDate,
  };
}

function mergeProgressMaps(
  cloudMap: ProgressMap,
  localMap: ProgressMap | null
): ProgressMap {
  const merged: ProgressMap = { ...cloudMap };
  if (!localMap) return merged;

  for (const [topicId, localRec] of Object.entries(localMap)) {
    if (!isSafeRecordKey(topicId) || !/^[a-zA-Z0-9_-]{1,80}$/.test(topicId)) {
      continue;
    }
    const cloudRec = merged[topicId];
    if (!cloudRec) {
      merged[topicId] = {
        bestScore: Math.min(10, Math.max(0, Math.round(localRec.bestScore))),
        bestPercent: Math.min(
          100,
          Math.max(0, Math.round(localRec.bestPercent))
        ),
        attempts: Math.max(1, Math.round(localRec.attempts || 1)),
        lastPlayedAt: normalizePlayedDate(localRec.lastPlayedAt),
      };
    } else {
      merged[topicId] = {
        bestScore: Math.max(cloudRec.bestScore, localRec.bestScore),
        bestPercent: Math.max(cloudRec.bestPercent, localRec.bestPercent),
        attempts: Math.max(cloudRec.attempts, localRec.attempts),
        lastPlayedAt:
          normalizePlayedDate(localRec.lastPlayedAt) >
          normalizePlayedDate(cloudRec.lastPlayedAt)
            ? normalizePlayedDate(localRec.lastPlayedAt)
            : normalizePlayedDate(cloudRec.lastPlayedAt),
      };
    }
  }
  return merged;
}

async function fetchTopicProgressMap(learnerKey: string): Promise<ProgressMap> {
  const path = `learners/${learnerKey}/topicProgress`;
  try {
    const q = query(
      collection(db, "learners", learnerKey, "topicProgress"),
      where("ownerId", "==", learnerKey),
      limit(100)
    );
    const snap = await getDocs(q);
    const map: ProgressMap = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (
        typeof d.topicId === "string" &&
        isSafeRecordKey(d.topicId) &&
        /^[a-zA-Z0-9_-]{1,80}$/.test(d.topicId)
      ) {
        map[d.topicId] = {
          bestScore: Number(d.bestScore) || 0,
          bestPercent: Number(d.bestPercent) || 0,
          attempts: Math.max(1, Number(d.attempts) || 1),
          lastPlayedAt:
            typeof d.lastPlayedDate === "string"
              ? d.lastPlayedDate
              : getLocalDateStr(),
        };
      }
    });
    return map;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

async function upsertTopicProgressDoc(
  learnerKey: string,
  topicId: string,
  record: TopicProgressRecord,
  cloudExisting?: TopicProgressRecord
): Promise<void> {
  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(topicId)) return;
  const ref = doc(db, "learners", learnerKey, "topicProgress", topicId);
  const path = `learners/${learnerKey}/topicProgress/${topicId}`;

  const bestScore = Math.min(
    10,
    Math.max(cloudExisting?.bestScore ?? 0, Math.round(record.bestScore))
  );
  const bestPercent = Math.min(
    100,
    Math.max(cloudExisting?.bestPercent ?? 0, Math.round(record.bestPercent))
  );
  const attempts = Math.max(
    1,
    cloudExisting?.attempts ?? 0,
    Math.round(record.attempts || 1)
  );
  const lastPlayedDate = normalizePlayedDate(record.lastPlayedAt);

  try {
    if (cloudExisting) {
      await updateDoc(ref, {
        bestScore,
        bestPercent,
        attempts,
        lastPlayedDate,
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        const d = existingSnap.data();
        await updateDoc(ref, {
          bestScore: Math.max(Number(d.bestScore) || 0, bestScore),
          bestPercent: Math.max(Number(d.bestPercent) || 0, bestPercent),
          attempts: Math.max(Number(d.attempts) || 1, attempts),
          lastPlayedDate,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ownerId: learnerKey,
          topicId,
          bestScore,
          bestPercent,
          attempts,
          lastPlayedDate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

function mergeMistakesMaps(
  cloudMap: MistakesMap,
  localMap: MistakesMap | null
): MistakesMap {
  const merged: MistakesMap = { ...cloudMap };
  if (!localMap) return merged;

  for (const [qId, localRec] of Object.entries(localMap)) {
    if (
      !isSafeRecordKey(qId) ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(qId) ||
      !isSafeRecordKey(localRec.topicId) ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(localRec.topicId)
    ) {
      continue;
    }
    const cloudRec = merged[qId];
    if (!cloudRec) {
      merged[qId] = {
        questionId: qId,
        topicId: localRec.topicId,
        level: sanitizeLevel(localRec.level),
        wrongCount: Math.min(99, Math.max(1, Math.round(localRec.wrongCount || 1))),
        lastWrongDate: normalizePlayedDate(localRec.lastWrongDate),
      };
    } else {
      const localDate = normalizePlayedDate(localRec.lastWrongDate);
      const cloudDate = normalizePlayedDate(cloudRec.lastWrongDate);
      merged[qId] = {
        questionId: qId,
        topicId: cloudRec.topicId,
        level: sanitizeLevel(cloudRec.level),
        wrongCount: Math.min(
          99,
          Math.max(cloudRec.wrongCount, Math.round(localRec.wrongCount || 1))
        ),
        lastWrongDate: localDate > cloudDate ? localDate : cloudDate,
      };
    }
  }
  return merged;
}

async function fetchMistakesMap(learnerKey: string): Promise<MistakesMap> {
  const path = `learners/${learnerKey}/mistakes`;
  try {
    const q = query(
      collection(db, "learners", learnerKey, "mistakes"),
      where("ownerId", "==", learnerKey),
      limit(100)
    );
    const snap = await getDocs(q);
    const map: MistakesMap = {};
    snap.forEach((docSnap) => {
      const d = docSnap.data();
      if (
        typeof d.questionId === "string" &&
        isSafeRecordKey(d.questionId) &&
        /^[a-zA-Z0-9_-]{1,80}$/.test(d.questionId) &&
        typeof d.topicId === "string" &&
        isSafeRecordKey(d.topicId) &&
        /^[a-zA-Z0-9_-]{1,80}$/.test(d.topicId)
      ) {
        map[d.questionId] = {
          questionId: d.questionId,
          topicId: d.topicId,
          level: sanitizeLevel(d.level),
          wrongCount: Math.min(99, Math.max(1, Math.floor(Number(d.wrongCount) || 1))),
          lastWrongDate: normalizePlayedDate(
            typeof d.lastWrongDate === "string" ? d.lastWrongDate : undefined
          ),
        };
      }
    });
    return map;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

async function upsertMistakeDoc(
  learnerKey: string,
  entry: MistakeEntry,
  cloudExisting?: MistakeEntry
): Promise<void> {
  if (
    !isSafeRecordKey(entry.questionId) ||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(entry.questionId) ||
    !isSafeRecordKey(entry.topicId) ||
    !/^[a-zA-Z0-9_-]{1,80}$/.test(entry.topicId)
  ) {
    return;
  }
  const ref = doc(db, "learners", learnerKey, "mistakes", entry.questionId);
  const path = `learners/${learnerKey}/mistakes/${entry.questionId}`;
  const wrongCount = Math.min(99, Math.max(1, Math.round(entry.wrongCount || 1)));
  const lastWrongDate = normalizePlayedDate(entry.lastWrongDate);
  const level = sanitizeLevel(entry.level);

  try {
    if (cloudExisting) {
      await updateDoc(ref, {
        topicId: entry.topicId,
        level,
        wrongCount,
        lastWrongDate,
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await updateDoc(ref, {
          topicId: entry.topicId,
          level,
          wrongCount,
          lastWrongDate,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ownerId: learnerKey,
          questionId: entry.questionId,
          topicId: entry.topicId,
          level,
          wrongCount,
          lastWrongDate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

async function deleteMistakeDoc(
  learnerKey: string,
  questionId: string
): Promise<void> {
  if (!isSafeRecordKey(questionId) || !/^[a-zA-Z0-9_-]{1,80}$/.test(questionId)) {
    return;
  }
  const ref = doc(db, "learners", learnerKey, "mistakes", questionId);
  const path = `learners/${learnerKey}/mistakes/${questionId}`;
  try {
    await deleteDoc(ref);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

async function syncProfileByLearnerKey(
  learnerKey: string,
  displayAlias: string,
  localProfile: LearnerProfile,
  localProgress: ProgressMap,
  localMistakes: MistakesMap,
  mergeLocalGuest: boolean,
  authMode?: PinAuthMode
): Promise<{
  session: AuthSession;
  profile: LearnerProfile;
  progressMap: ProgressMap;
  mistakesMap: MistakesMap;
  isReturningUser: boolean;
}> {
  const alias = formatNickname(displayAlias);
  const profileRef = doc(db, "learners", learnerKey);
  const profilePath = `learners/${learnerKey}`;

  let existingCloudProfile: LearnerProfile | null = null;
  try {
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const d = snap.data();
      const longest = Math.max(
        Number(d.longestStreak) || 0,
        Number(d.currentStreak) || 0
      );
      existingCloudProfile = {
        displayAlias: formatSafeDisplayAlias(d.displayAlias, alias),
        currentStreak: Number(d.currentStreak) || 0,
        longestStreak: longest,
        lastCompletedDate: sanitizeDateStr(d.lastCompletedDate),
        totalLessonsCompleted: Number(d.totalLessonsCompleted) || 0,
        lastTopicId: sanitizeTopicId(d.lastTopicId),
        lastLevel: sanitizeLevel(d.lastLevel),
        unlockedBadgeDays: computeUnlockedBadgeDays(
          longest,
          Array.isArray(d.unlockedBadgeDays)
            ? (d.unlockedBadgeDays as MilestoneDay[])
            : []
        ),
        freezeCount: clampFreezeCount(d.freezeCount),
        lessonsCompletedToday: clampLessonsToday(d.lessonsCompletedToday),
        lessonsTodayDate: sanitizeDateStr(d.lessonsTodayDate),
      };
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, profilePath);
  }

  const isReturningUser = existingCloudProfile !== null;

  // Guard 1: Prevent overwriting an existing profile when creating a new account
  if (authMode === "register" && isReturningUser) {
    throw new PinAuthError(
      "ACCOUNT_EXISTS",
      "Tài khoản với Biệt danh và Mã PIN này đã tồn tại. Nếu là bạn đang đổi thiết bị, hãy chọn tab Đăng nhập; nếu không, vui lòng đổi Biệt danh hoặc Mã PIN khác."
    );
  }

  // Guard 2: Prevent creating a blank record when logging into an existing account
  if (authMode === "login" && !isReturningUser) {
    throw new PinAuthError(
      "ACCOUNT_NOT_FOUND",
      "Không tìm thấy hồ sơ khớp Biệt danh và Mã PIN này. Vui lòng kiểm tra lại."
    );
  }
  const [cloudProgress, cloudMistakes] = isReturningUser
    ? await Promise.all([
        fetchTopicProgressMap(learnerKey),
        fetchMistakesMap(learnerKey).catch(() => ({} as MistakesMap)),
      ])
    : [{}, {} as MistakesMap];

  const mergedProfile = mergeProfiles(
    existingCloudProfile,
    mergeLocalGuest ? localProfile : null,
    alias
  );
  const mergedProgress = mergeProgressMaps(
    cloudProgress,
    mergeLocalGuest ? localProgress : null
  );
  const mergedMistakes = mergeMistakesMaps(
    cloudMistakes,
    mergeLocalGuest ? localMistakes : null
  );

  // Create or update parent profile BEFORE touching topicProgress (satisfies exists() rule)
  try {
    if (!isReturningUser) {
      await setDoc(profileRef, {
        learnerKey,
        displayAlias: mergedProfile.displayAlias,
        currentStreak: mergedProfile.currentStreak,
        longestStreak: Math.max(
          mergedProfile.longestStreak,
          mergedProfile.currentStreak
        ),
        lastCompletedDate: mergedProfile.lastCompletedDate,
        totalLessonsCompleted: mergedProfile.totalLessonsCompleted,
        lastTopicId: mergedProfile.lastTopicId,
        lastLevel: mergedProfile.lastLevel,
        unlockedBadgeDays: mergedProfile.unlockedBadgeDays,
        freezeCount: clampFreezeCount(mergedProfile.freezeCount),
        lessonsCompletedToday: clampLessonsToday(
          mergedProfile.lessonsCompletedToday
        ),
        lessonsTodayDate: sanitizeDateStr(mergedProfile.lessonsTodayDate),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else if (
      mergedProfile.totalLessonsCompleted >
        existingCloudProfile!.totalLessonsCompleted ||
      mergedProfile.longestStreak > existingCloudProfile!.longestStreak ||
      mergedProfile.lastCompletedDate > existingCloudProfile!.lastCompletedDate ||
      mergedProfile.freezeCount !== existingCloudProfile!.freezeCount ||
      mergedProfile.lessonsCompletedToday >
        existingCloudProfile!.lessonsCompletedToday
    ) {
      await updateDoc(profileRef, {
        currentStreak: mergedProfile.currentStreak,
        longestStreak: Math.max(
          mergedProfile.longestStreak,
          mergedProfile.currentStreak,
          existingCloudProfile!.longestStreak
        ),
        lastCompletedDate: mergedProfile.lastCompletedDate,
        totalLessonsCompleted: Math.max(
          mergedProfile.totalLessonsCompleted,
          existingCloudProfile!.totalLessonsCompleted
        ),
        lastTopicId: mergedProfile.lastTopicId,
        lastLevel: mergedProfile.lastLevel,
        unlockedBadgeDays: mergedProfile.unlockedBadgeDays,
        freezeCount: clampFreezeCount(mergedProfile.freezeCount),
        lessonsCompletedToday: clampLessonsToday(
          mergedProfile.lessonsCompletedToday
        ),
        lessonsTodayDate: sanitizeDateStr(mergedProfile.lessonsTodayDate),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, profilePath);
  }

  const syncTasks: Promise<void>[] = [];
  for (const [topicId, rec] of Object.entries(mergedProgress)) {
    const cloudRec = cloudProgress[topicId];
    if (
      !cloudRec ||
      rec.bestScore > cloudRec.bestScore ||
      rec.attempts > cloudRec.attempts
    ) {
      syncTasks.push(
        upsertTopicProgressDoc(learnerKey, topicId, rec, cloudRec)
      );
    }
  }
  for (const [qId, rec] of Object.entries(mergedMistakes)) {
    const cloudRec = cloudMistakes[qId];
    if (
      !cloudRec ||
      rec.wrongCount > cloudRec.wrongCount ||
      rec.lastWrongDate > cloudRec.lastWrongDate
    ) {
      syncTasks.push(upsertMistakeDoc(learnerKey, rec, cloudRec));
    }
  }
  if (syncTasks.length > 0) {
    await Promise.all(syncTasks);
  }

  return {
    session: {
      mode: "pin",
      ownerId: learnerKey,
      displayAlias: mergedProfile.displayAlias,
    },
    profile: mergedProfile,
    progressMap: mergedProgress,
    mistakesMap: mergedMistakes,
    isReturningUser,
  };
}

/**
 * Register a new profile OR log in to an existing profile using normalized Nickname + 4-digit PIN.
 */
export async function signInWithNicknamePin(
  rawNickname: string,
  pin4: string,
  localProfile: LearnerProfile,
  localProgress: ProgressMap,
  localMistakes: MistakesMap,
  mergeLocalGuest = true,
  mode: PinAuthMode = "login"
) {
  const normalizedNickname = sanitizePinNickname(rawNickname);
  const learnerKey = await hashNicknamePinToKey(normalizedNickname, pin4);
  return syncProfileByLearnerKey(
    learnerKey,
    normalizedNickname,
    localProfile,
    localProgress,
    localMistakes,
    mergeLocalGuest,
    mode
  );
}

/**
 * Silently restores latest cloud state on boot using the saved hashed session key (no PIN stored!).
 */
export async function refreshLearnerSession(
  session: AuthSession,
  localProfile: LearnerProfile,
  localProgress: ProgressMap,
  localMistakes: MistakesMap
) {
  return syncProfileByLearnerKey(
    session.ownerId,
    session.displayAlias,
    localProfile,
    localProgress,
    localMistakes,
    true
  );
}

/**
 * Persists a completed lesson (streak + roadmap + topic score + mistake notebook deltas) to Firestore.
 */
export async function syncCompletedLessonToCloud(
  session: AuthSession,
  updatedProfile: LearnerProfile,
  topicId: string | null,
  updatedTopicRecord: TopicProgressRecord | null,
  mistakeUpserts: MistakeEntry[] = [],
  mistakeRemovals: string[] = []
): Promise<void> {
  const learnerKey = session.ownerId;
  const profileRef = doc(db, "learners", learnerKey);
  const profilePath = `learners/${learnerKey}`;

  try {
    const existingSnap = await getDoc(profileRef);
    if (!existingSnap.exists()) {
      await setDoc(profileRef, {
        learnerKey,
        displayAlias: updatedProfile.displayAlias,
        currentStreak: updatedProfile.currentStreak,
        longestStreak: Math.max(
          updatedProfile.longestStreak,
          updatedProfile.currentStreak
        ),
        lastCompletedDate: updatedProfile.lastCompletedDate,
        totalLessonsCompleted: updatedProfile.totalLessonsCompleted,
        lastTopicId: sanitizeTopicId(updatedProfile.lastTopicId),
        lastLevel: sanitizeLevel(updatedProfile.lastLevel),
        unlockedBadgeDays: updatedProfile.unlockedBadgeDays,
        freezeCount: clampFreezeCount(updatedProfile.freezeCount),
        lessonsCompletedToday: clampLessonsToday(
          updatedProfile.lessonsCompletedToday
        ),
        lessonsTodayDate: sanitizeDateStr(updatedProfile.lessonsTodayDate),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const d = existingSnap.data();
      const cloudLongest = Number(d.longestStreak) || 0;
      const cloudTotal = Number(d.totalLessonsCompleted) || 0;
      const safeLongest = Math.max(
        cloudLongest,
        updatedProfile.longestStreak,
        updatedProfile.currentStreak
      );
      const safeTotal = Math.max(
        cloudTotal,
        updatedProfile.totalLessonsCompleted
      );
      const safeBadges = computeUnlockedBadgeDays(safeLongest, [
        ...(Array.isArray(d.unlockedBadgeDays)
          ? (d.unlockedBadgeDays as MilestoneDay[])
          : []),
        ...updatedProfile.unlockedBadgeDays,
      ]);

      await updateDoc(profileRef, {
        currentStreak: updatedProfile.currentStreak,
        longestStreak: safeLongest,
        lastCompletedDate: updatedProfile.lastCompletedDate,
        totalLessonsCompleted: safeTotal,
        lastTopicId: sanitizeTopicId(updatedProfile.lastTopicId),
        lastLevel: sanitizeLevel(updatedProfile.lastLevel),
        unlockedBadgeDays: safeBadges,
        freezeCount: clampFreezeCount(updatedProfile.freezeCount),
        lessonsCompletedToday: clampLessonsToday(
          updatedProfile.lessonsCompletedToday
        ),
        lessonsTodayDate: sanitizeDateStr(updatedProfile.lessonsTodayDate),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, profilePath);
  }

  const followUps: Promise<void>[] = [];
  if (topicId && updatedTopicRecord) {
    followUps.push(
      upsertTopicProgressDoc(learnerKey, topicId, updatedTopicRecord)
    );
  }
  for (const entry of mistakeUpserts) {
    followUps.push(upsertMistakeDoc(learnerKey, entry));
  }
  for (const removedId of mistakeRemovals) {
    followUps.push(deleteMistakeDoc(learnerKey, removedId));
  }
  if (followUps.length > 0) {
    await Promise.all(followUps);
  }
}

export interface SaveRoadmapLeadInput {
  name: string;
  contact?: string;
  goal: LearningGoalId;
  source: RoadmapLeadSource;
}

/**
 * Fires Google Analytics 4 event `save_roadmap_profile` safely if `window.gtag` is available.
 */
export function trackSaveRoadmapProfileEvent(
  goal: LearningGoalId,
  goalLabel?: string
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  try {
    window.gtag("event", "save_roadmap_profile", {
      goal,
      ...(goalLabel ? { goal_label: goalLabel } : {}),
    });
  } catch {
    // Never block UX on analytics errors
  }
}

/**
 * Creates a write-only document in Firestore collection `roadmap_leads` containing
 * sanitized learner info, selected learning goal, and `createdAt: serverTimestamp()`.
 */
export async function saveRoadmapLeadToFirestore(
  input: SaveRoadmapLeadInput
): Promise<{
  id: string;
  name: string;
  contact: string;
  email: string;
  phone: string;
  goal: LearningGoalId;
  goalLabel: string;
}> {
  const safeName = sanitizeRoadmapName(input.name);
  if (!safeName) {
    throw new Error("Tên học viên không hợp lệ.");
  }

  const goalDef =
    LEARNING_GOALS.find((g) => g.id === input.goal) ?? LEARNING_GOALS[1];
  const parsedContact = parseContactEmailPhone(input.contact ?? "");
  if (!parsedContact.isValid) {
    throw new Error("Email hoặc số điện thoại chưa đúng định dạng.");
  }

  const leadPayload = {
    name: safeName,
    contact: parsedContact.contact,
    email: parsedContact.email,
    phone: parsedContact.phone,
    goal: goalDef.id,
    goalLabel: goalDef.label.slice(0, 60),
    source: input.source,
    createdAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, "roadmap_leads"), leadPayload);
    return {
      id: docRef.id,
      name: leadPayload.name,
      contact: leadPayload.contact,
      email: leadPayload.email,
      phone: leadPayload.phone,
      goal: goalDef.id,
      goalLabel: leadPayload.goalLabel,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, "roadmap_leads");
  }
}
