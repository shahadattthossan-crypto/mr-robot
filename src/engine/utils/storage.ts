import type {
  GeneratedQuestion,
  MasteryMap,
  MistakeRecord,
  SmartProgressMap,
  StudySubjectId,
  StudyTheme,
  SubjectBackupPayload,
} from '../types';

export const MAX_MISTAKE_RECORDS = 40;
export const SHARED_THEME_STORAGE_KEY = 'varsity_study_v1_theme';
export const LAST_VIEW_STORAGE_KEY = 'varsity_study_v1_last_view';

export interface SubjectStorageKeys {
  mastery: string;
  smartProgress: string;
  mistakes: string;
  bookmarks: string;
  lastChapter: string;
  sound: string;
  theme: string;
}

export function getSubjectStorageKeys(prefix: string): SubjectStorageKeys {
  return {
    mastery: `${prefix}_mastery`,
    smartProgress: `${prefix}_smart`,
    mistakes: `${prefix}_mistakes`,
    bookmarks: `${prefix}_bookmarks`,
    lastChapter: `${prefix}_last_chapter`,
    sound: `${prefix}_sound`,
    theme: `${prefix}_theme`,
  };
}

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function loadMastery(keys: SubjectStorageKeys): MasteryMap {
  if (!canUseStorage()) return {};
  try {
    const raw = window.localStorage.getItem(keys.mastery);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: MasteryMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      const id = Number(k);
      if (!Number.isInteger(id) || id <= 0 || !v || typeof v !== 'object') continue;
      const obj = v as Record<string, unknown>;
      const sigs = Array.isArray(obj.masteredSignatures)
        ? Array.from(
            new Set(
              obj.masteredSignatures.filter((s): s is string => typeof s === 'string' && s.length > 0)
            )
          )
        : [];
      clean[id] = {
        correct: typeof obj.correct === 'number' && Number.isFinite(obj.correct) ? Math.max(0, obj.correct) : 0,
        total: typeof obj.total === 'number' && Number.isFinite(obj.total) ? Math.max(0, obj.total) : 0,
        masteredSignatures: sigs,
      };
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveMastery(keys: SubjectStorageKeys, mastery: MasteryMap): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(keys.mastery, JSON.stringify(mastery));
  } catch {
    // Ignore quota errors
  }
}

export function loadSmartProgress(keys: SubjectStorageKeys): SmartProgressMap {
  if (!canUseStorage()) return {};
  try {
    const raw = window.localStorage.getItem(keys.smartProgress);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: SmartProgressMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      const id = Number(k);
      if (!Number.isInteger(id) || id <= 0 || !v || typeof v !== 'object') continue;
      const obj = v as Record<string, unknown>;
      clean[id] = {
        attemptedPatternIds: Array.isArray(obj.attemptedPatternIds)
          ? Array.from(new Set(obj.attemptedPatternIds.filter((s): s is string => typeof s === 'string')))
          : [],
        mistakePatternQueue: Array.isArray(obj.mistakePatternQueue)
          ? Array.from(new Set(obj.mistakePatternQueue.filter((s): s is string => typeof s === 'string')))
          : [],
        topicCovered: Boolean(obj.topicCovered),
        infiniteRoundsCompleted:
          typeof obj.infiniteRoundsCompleted === 'number' && Number.isFinite(obj.infiniteRoundsCompleted)
            ? Math.max(0, Math.floor(obj.infiniteRoundsCompleted))
            : 0,
      };
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveSmartProgress(keys: SubjectStorageKeys, progress: SmartProgressMap): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(keys.smartProgress, JSON.stringify(progress));
  } catch {
    // Ignore
  }
}

export function loadMistakes(keys: SubjectStorageKeys): MistakeRecord[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(keys.mistakes);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is MistakeRecord =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as MistakeRecord).signature === 'string' &&
          typeof (item as MistakeRecord).typeId === 'number' &&
          Boolean((item as MistakeRecord).question) &&
          Array.isArray((item as MistakeRecord).question.options)
      )
      .slice(0, MAX_MISTAKE_RECORDS);
  } catch {
    return [];
  }
}

export function saveMistakes(keys: SubjectStorageKeys, mistakes: MistakeRecord[]): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(
      keys.mistakes,
      JSON.stringify(mistakes.slice(0, MAX_MISTAKE_RECORDS))
    );
  } catch {
    // Ignore
  }
}

export function loadSound(keys: SubjectStorageKeys): boolean {
  if (!canUseStorage()) return true;
  try {
    const raw = window.localStorage.getItem(keys.sound);
    if (raw === 'off' || raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveSound(keys: SubjectStorageKeys, enabled: boolean): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(keys.sound, enabled ? 'on' : 'off');
  } catch {
    // Ignore
  }
}

export function loadTheme(keys?: SubjectStorageKeys): StudyTheme {
  if (!canUseStorage()) return 'dark';
  try {
    const shared = window.localStorage.getItem(SHARED_THEME_STORAGE_KEY);
    if (shared === 'light' || shared === 'dark') return shared;
    if (keys) {
      const scoped = window.localStorage.getItem(keys.theme);
      if (scoped === 'light' || scoped === 'dark') return scoped;
    }
    return 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: StudyTheme, keys?: SubjectStorageKeys): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(SHARED_THEME_STORAGE_KEY, theme);
    if (keys) {
      window.localStorage.setItem(keys.theme, theme);
    }
  } catch {
    // Ignore
  }
}

export function loadBookmarks(keys: SubjectStorageKeys): number[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(keys.bookmarks);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(parsed.filter((id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0))
    );
  } catch {
    return [];
  }
}

export function saveBookmarks(keys: SubjectStorageKeys, typeIds: readonly number[]): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(keys.bookmarks, JSON.stringify(Array.from(new Set(typeIds))));
  } catch {
    // Ignore
  }
}

export function toggleBookmarkId(prev: readonly number[], typeId: number): number[] {
  if (prev.includes(typeId)) {
    return prev.filter((id) => id !== typeId);
  }
  return [...prev, typeId];
}

export function loadLastView(): 'home' | StudySubjectId | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(LAST_VIEW_STORAGE_KEY);
    if (raw === 'home' || raw === 'physics' || raw === 'chemistry' || raw === 'math') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLastView(view: 'home' | StudySubjectId): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(LAST_VIEW_STORAGE_KEY, view);
  } catch {
    // Ignore
  }
}

export function loadLastChapterId(keys: SubjectStorageKeys): string | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(keys.lastChapter);
    return raw && raw.trim().length > 0 ? raw : null;
  } catch {
    return null;
  }
}

export function saveLastChapterId(keys: SubjectStorageKeys, chapterId: string): void {
  if (!canUseStorage() || !chapterId) return;
  try {
    window.localStorage.setItem(keys.lastChapter, chapterId);
  } catch {
    // Ignore
  }
}

export function appendMistakesToSubjectStorage(
  storagePrefix: string,
  wrongItems: ReadonlyArray<{ question: GeneratedQuestion; selectedIndex: number }>
): void {
  if (!canUseStorage() || wrongItems.length === 0) return;
  const keys = getSubjectStorageKeys(storagePrefix);
  let current = loadMistakes(keys);
  const now = Date.now();
  wrongItems.forEach((item, offset) => {
    current = upsertMistakeRecord(current, {
      signature: item.question.signature,
      typeId: item.question.typeId,
      question: item.question,
      selectedIndex: item.selectedIndex,
      recordedAt: now + offset,
    });
  });
  saveMistakes(keys, current);
}

export function clearSubjectProgress(keys: SubjectStorageKeys): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(keys.mastery);
    window.localStorage.removeItem(keys.smartProgress);
    window.localStorage.removeItem(keys.mistakes);
    window.localStorage.removeItem(keys.bookmarks);
  } catch {
    // Ignore
  }
}

export function recordMasteryAnswer(
  prev: MasteryMap,
  typeId: number,
  signature: string,
  isCorrect: boolean
): MasteryMap {
  const existing = prev[typeId] ?? { correct: 0, total: 0, masteredSignatures: [] };
  const nextSigs =
    isCorrect && !existing.masteredSignatures.includes(signature)
      ? [...existing.masteredSignatures, signature]
      : existing.masteredSignatures;

  return {
    ...prev,
    [typeId]: {
      correct: existing.correct + (isCorrect ? 1 : 0),
      total: existing.total + 1,
      masteredSignatures: nextSigs,
    },
  };
}

export function upsertMistakeRecord(
  prev: readonly MistakeRecord[],
  record: MistakeRecord
): MistakeRecord[] {
  const filtered = prev.filter((item) => item.signature !== record.signature);
  return [record, ...filtered].slice(0, MAX_MISTAKE_RECORDS);
}

export function removeMistakeBySignature(
  prev: readonly MistakeRecord[],
  signature: string
): MistakeRecord[] {
  return prev.filter((item) => item.signature !== signature);
}

export function buildSubjectBackupJson(params: {
  subject: StudySubjectId;
  mastery: MasteryMap;
  smartProgress?: SmartProgressMap;
  mistakes: MistakeRecord[];
  bookmarkedTypeIds?: number[];
  soundEnabled: boolean;
  theme: StudyTheme;
}): string {
  const payload: SubjectBackupPayload = {
    version: 1,
    subject: params.subject,
    exportedAt: new Date().toISOString(),
    mastery: params.mastery,
    smartProgress: params.smartProgress ?? {},
    mistakes: params.mistakes.slice(0, MAX_MISTAKE_RECORDS),
    bookmarkedTypeIds: Array.from(new Set(params.bookmarkedTypeIds ?? [])),
    soundEnabled: params.soundEnabled,
    theme: params.theme,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseSubjectBackupJson(
  rawJson: string,
  expectedSubject?: StudySubjectId
): { ok: true; data: SubjectBackupPayload } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return { ok: false, error: 'সঠিক ব্যাকআপ ফাইল নয় (version mismatch)।' };
    }
    if (
      expectedSubject &&
      typeof parsed.subject === 'string' &&
      parsed.subject !== expectedSubject
    ) {
      return { ok: false, error: 'ভিন্ন বিষয়ের ব্যাকআপ ফাইল সিলেক্ট করা হয়েছে।' };
    }
    if (!parsed.mastery || typeof parsed.mastery !== 'object') {
      return { ok: false, error: 'ফাইলে mastery ডেটা পাওয়া যায়নি।' };
    }
    if (!Array.isArray(parsed.mistakes)) {
      return { ok: false, error: 'ফাইলে ভুলের খাতার ডেটা সঠিক নয়।' };
    }

    const theme: StudyTheme = parsed.theme === 'light' ? 'light' : 'dark';
    const soundEnabled = typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true;

    const cleanMastery: MasteryMap = {};
    for (const [k, v] of Object.entries(parsed.mastery as Record<string, unknown>)) {
      const id = Number(k);
      if (!Number.isInteger(id) || id <= 0 || !v || typeof v !== 'object') continue;
      const obj = v as Record<string, unknown>;
      cleanMastery[id] = {
        correct: typeof obj.correct === 'number' ? Math.max(0, obj.correct) : 0,
        total: typeof obj.total === 'number' ? Math.max(0, obj.total) : 0,
        masteredSignatures: Array.isArray(obj.masteredSignatures)
          ? Array.from(new Set(obj.masteredSignatures.filter((s): s is string => typeof s === 'string')))
          : [],
      };
    }

    const cleanSmart: SmartProgressMap = {};
    if (parsed.smartProgress && typeof parsed.smartProgress === 'object') {
      for (const [k, v] of Object.entries(parsed.smartProgress as Record<string, unknown>)) {
        const id = Number(k);
        if (!Number.isInteger(id) || id <= 0 || !v || typeof v !== 'object') continue;
        const obj = v as Record<string, unknown>;
        cleanSmart[id] = {
          attemptedPatternIds: Array.isArray(obj.attemptedPatternIds)
            ? Array.from(new Set(obj.attemptedPatternIds.filter((s): s is string => typeof s === 'string')))
            : [],
          mistakePatternQueue: Array.isArray(obj.mistakePatternQueue)
            ? Array.from(new Set(obj.mistakePatternQueue.filter((s): s is string => typeof s === 'string')))
            : [],
          topicCovered: Boolean(obj.topicCovered),
          infiniteRoundsCompleted:
            typeof obj.infiniteRoundsCompleted === 'number' ? Math.max(0, Math.floor(obj.infiniteRoundsCompleted)) : 0,
        };
      }
    }

    const cleanMistakes = (parsed.mistakes as unknown[])
      .filter(
        (m): m is MistakeRecord =>
          Boolean(m) &&
          typeof m === 'object' &&
          typeof (m as MistakeRecord).signature === 'string' &&
          typeof (m as MistakeRecord).typeId === 'number' &&
          Boolean((m as MistakeRecord).question)
      )
      .slice(0, MAX_MISTAKE_RECORDS);

    const cleanBookmarks = Array.isArray(parsed.bookmarkedTypeIds)
      ? Array.from(
          new Set(
            (parsed.bookmarkedTypeIds as unknown[]).filter(
              (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0
            )
          )
        )
      : [];

    const parsedSubj: StudySubjectId =
      parsed.subject === 'chemistry' || parsed.subject === 'physics' || parsed.subject === 'math'
        ? parsed.subject
        : expectedSubject ?? 'physics';

    return {
      ok: true,
      data: {
        version: 1,
        subject: parsedSubj,
        exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : new Date().toISOString(),
        mastery: cleanMastery,
        smartProgress: cleanSmart,
        mistakes: cleanMistakes,
        bookmarkedTypeIds: cleanBookmarks,
        soundEnabled,
        theme,
      },
    };
  } catch {
    return { ok: false, error: 'JSON ফাইলটি পড়া যায়নি বা ফরম্যাট ত্রুটিপূর্ণ।' };
  }
}
