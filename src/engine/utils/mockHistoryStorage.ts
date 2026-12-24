import type { GeneratedQuestion, StudySubjectId } from '../types';
import { toBnDigits } from './bn';
import {
  evaluateMockTest,
  type MockChapterSummary,
  type MockSubjectSummary,
  type MockTestQuestionItem,
  type MockWeakTypeItem,
} from './quizEngine';

export type MockQuestionStatus = 'correct' | 'wrong' | 'skipped';

export interface MockHistoryQuestionEntry {
  subject: StudySubjectId;
  subjectNameBn: string;
  chapterId: string;
  chapterNameBn: string;
  typeId: number;
  typeDisplayNumber: number;
  typeTitle: string;
  question: GeneratedQuestion;
  selectedIndex: number | null;
  status: MockQuestionStatus;
  timeSpentSec: number;
}

export interface MockExamHistoryRecord {
  id: string;
  examNumber: number;
  completedAt: number;
  subjects: StudySubjectId[];
  scopeLabel: string;
  totalQuestions: number;
  durationLimitSec: number;
  totalElapsedSec: number;
  correct: number;
  wrong: number;
  skipped: number;
  negativePenalty: number;
  netScore: number;
  accuracyPercent: number;
  avgTimePerQuestionSec: number;
  subjectBreakdown: MockSubjectSummary[];
  chapterBreakdown: MockChapterSummary[];
  weakTypes: MockWeakTypeItem[];
  items: MockHistoryQuestionEntry[];
}

export interface BookmarkedQuestionRecord {
  signature: string;
  subject: StudySubjectId;
  subjectNameBn: string;
  chapterId: string;
  chapterNameBn: string;
  typeId: number;
  typeDisplayNumber: number;
  typeTitle: string;
  question: GeneratedQuestion;
  bookmarkedAt: number;
}

export type MockSeenMap = Record<StudySubjectId, string[]>;

export const MOCK_HISTORY_STORAGE_KEY = 'varsity_mock_history_v1';
export const MOCK_EXAM_COUNTER_KEY = 'varsity_mock_exam_counter_v1';
export const MOCK_SEEN_STORAGE_KEY = 'varsity_mock_seen_v1';
export const SAVED_QUESTIONS_STORAGE_KEY = 'varsity_saved_questions_v1';
export const MOCK_STORE_UPDATED_EVENT = 'varsity-mock-store-updated';

export const MAX_MOCK_HISTORY_RECORDS = 50;
export const MAX_BOOKMARKED_QUESTIONS = 250;

const SUBJECT_NAMES_BN: Record<StudySubjectId, string> = {
  physics: 'পদার্থবিজ্ঞান',
  chemistry: 'রসায়ন',
  math: 'উচ্চতর গণিত',
};

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function notifyMockStoreUpdated(): void {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent(MOCK_STORE_UPDATED_EVENT));
  }
}

export function createEmptySeenMap(): MockSeenMap {
  return {
    physics: [],
    chemistry: [],
    math: [],
  };
}

export function loadMockSeenMap(): MockSeenMap {
  if (!canUseStorage()) return createEmptySeenMap();
  try {
    const raw = window.localStorage.getItem(MOCK_SEEN_STORAGE_KEY);
    if (!raw) return createEmptySeenMap();
    const parsed = JSON.parse(raw) as Partial<Record<StudySubjectId, unknown>>;
    const sanitize = (val: unknown): string[] =>
      Array.isArray(val)
        ? Array.from(new Set(val.filter((s): s is string => typeof s === 'string' && s.length > 0)))
        : [];
    return {
      physics: sanitize(parsed.physics),
      chemistry: sanitize(parsed.chemistry),
      math: sanitize(parsed.math),
    };
  } catch {
    return createEmptySeenMap();
  }
}

export function saveMockSeenMap(map: MockSeenMap): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(MOCK_SEEN_STORAGE_KEY, JSON.stringify(map));
    notifyMockStoreUpdated();
  } catch {
    // Ignore quota errors
  }
}

/**
 * Pure merge helper: appends newly seen signatures per subject (deduplicated).
 */
export function mergeSeenSignatures(
  prev: MockSeenMap,
  entries: ReadonlyArray<{ subject: StudySubjectId; signature: string }>
): MockSeenMap {
  const nextSets: Record<StudySubjectId, Set<string>> = {
    physics: new Set(prev.physics),
    chemistry: new Set(prev.chemistry),
    math: new Set(prev.math),
  };
  for (const entry of entries) {
    if (entry.signature) {
      nextSets[entry.subject].add(entry.signature);
    }
  }
  return {
    physics: Array.from(nextSets.physics),
    chemistry: Array.from(nextSets.chemistry),
    math: Array.from(nextSets.math),
  };
}

export function markMockQuestionsSeen(
  entries: ReadonlyArray<{ subject: StudySubjectId; signature: string }>
): MockSeenMap {
  const updated = mergeSeenSignatures(loadMockSeenMap(), entries);
  saveMockSeenMap(updated);
  return updated;
}

export function resetMockSeenMap(subject?: StudySubjectId): MockSeenMap {
  const current = loadMockSeenMap();
  const next: MockSeenMap = subject
    ? { ...current, [subject]: [] }
    : createEmptySeenMap();
  saveMockSeenMap(next);
  return next;
}

/**
 * Pure helper to build a complete MockExamHistoryRecord on exam submission.
 */
export function buildMockExamHistoryRecord(params: {
  examNumber: number;
  completedAt: number;
  subjects: readonly StudySubjectId[];
  scopeLabel: string;
  durationLimitSec: number;
  totalElapsedSec: number;
  items: readonly MockTestQuestionItem[];
  answers: Record<number, number | null>;
  questionTimesMs: Record<number, number>;
  fallbackSubject?: StudySubjectId;
  getDisplayTypeNumber: (subject: StudySubjectId | undefined, typeId: number) => number;
}): MockExamHistoryRecord {
  const {
    examNumber,
    completedAt,
    subjects,
    scopeLabel,
    durationLimitSec,
    totalElapsedSec,
    items,
    answers,
    questionTimesMs,
    fallbackSubject = 'physics',
    getDisplayTypeNumber,
  } = params;

  const evaluation = evaluateMockTest(items, answers);
  const attempted = evaluation.correct + evaluation.wrong;
  const accuracyPercent =
    attempted > 0 ? Math.round((evaluation.correct / attempted) * 100) : 0;

  let sumTimeSec = 0;
  const historyItems: MockHistoryQuestionEntry[] = items.map((item, idx) => {
    const subj: StudySubjectId = item.subject ?? fallbackSubject;
    const picked = answers[idx] ?? null;
    const status: MockQuestionStatus =
      picked === null || picked === undefined
        ? 'skipped'
        : picked === item.question.correctIndex
        ? 'correct'
        : 'wrong';
    const rawMs = Math.max(0, questionTimesMs[idx] ?? 0);
    const timeSpentSec = Math.round(rawMs / 100) / 10;
    sumTimeSec += timeSpentSec;

    return {
      subject: subj,
      subjectNameBn: item.subjectNameBn ?? SUBJECT_NAMES_BN[subj],
      chapterId: item.chapterId,
      chapterNameBn: item.chapterNameBn,
      typeId: item.question.typeId,
      typeDisplayNumber: getDisplayTypeNumber(subj, item.question.typeId),
      typeTitle: item.typeTitle,
      question: item.question,
      selectedIndex: picked,
      status,
      timeSpentSec,
    };
  });

  const avgTimePerQuestionSec =
    items.length > 0 ? Math.round((sumTimeSec / items.length) * 10) / 10 : 0;

  return {
    id: `mock-${completedAt}-${examNumber}`,
    examNumber,
    completedAt,
    subjects: [...subjects],
    scopeLabel,
    totalQuestions: items.length,
    durationLimitSec,
    totalElapsedSec: Math.max(0, Math.round(totalElapsedSec)),
    correct: evaluation.correct,
    wrong: evaluation.wrong,
    skipped: evaluation.skipped,
    negativePenalty: evaluation.negativePenalty,
    netScore: evaluation.netScore,
    accuracyPercent,
    avgTimePerQuestionSec,
    subjectBreakdown: evaluation.subjectBreakdown,
    chapterBreakdown: evaluation.chapterBreakdown,
    weakTypes: evaluation.weakTypes,
    items: historyItems,
  };
}

export function loadMockHistory(): MockExamHistoryRecord[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(MOCK_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is MockExamHistoryRecord =>
        Boolean(r) &&
        typeof r === 'object' &&
        typeof (r as MockExamHistoryRecord).id === 'string' &&
        Array.isArray((r as MockExamHistoryRecord).items)
    );
  } catch {
    return [];
  }
}

export function saveMockHistory(records: readonly MockExamHistoryRecord[]): void {
  if (!canUseStorage()) return;
  try {
    const trimmed = records.slice(0, MAX_MOCK_HISTORY_RECORDS);
    window.localStorage.setItem(MOCK_HISTORY_STORAGE_KEY, JSON.stringify(trimmed));
    notifyMockStoreUpdated();
  } catch {
    // If localStorage hits quota, aggressively trim oldest history records and retry once
    try {
      const compact = records.slice(0, 15);
      window.localStorage.setItem(MOCK_HISTORY_STORAGE_KEY, JSON.stringify(compact));
      notifyMockStoreUpdated();
    } catch {
      // Ignore
    }
  }
}

export function getNextExamNumber(): number {
  const existing = loadMockHistory();
  const maxExisting = existing.reduce((m, r) => Math.max(m, r.examNumber || 0), 0);
  if (!canUseStorage()) return maxExisting + 1;
  try {
    const raw = window.localStorage.getItem(MOCK_EXAM_COUNTER_KEY);
    const saved = raw ? Number.parseInt(raw, 10) : 0;
    const base = Number.isFinite(saved) ? Math.max(saved, maxExisting) : maxExisting;
    const next = base + 1;
    window.localStorage.setItem(MOCK_EXAM_COUNTER_KEY, String(next));
    return next;
  } catch {
    return maxExisting + 1;
  }
}

export function appendMockExamRecord(record: MockExamHistoryRecord): MockExamHistoryRecord[] {
  const prev = loadMockHistory().filter((r) => r.id !== record.id);
  const next = [record, ...prev].slice(0, MAX_MOCK_HISTORY_RECORDS);
  saveMockHistory(next);
  return next;
}

export function deleteMockExamRecord(id: string): MockExamHistoryRecord[] {
  const next = loadMockHistory().filter((r) => r.id !== id);
  saveMockHistory(next);
  return next;
}

export function clearMockHistory(): void {
  saveMockHistory([]);
}

/**
 * Pure toggle helper for question-level bookmarks (newest first, deduplicated by signature).
 */
export function toggleBookmarkedQuestion(
  prev: readonly BookmarkedQuestionRecord[],
  record: BookmarkedQuestionRecord
): BookmarkedQuestionRecord[] {
  const exists = prev.some((r) => r.signature === record.signature);
  if (exists) {
    return prev.filter((r) => r.signature !== record.signature);
  }
  return [record, ...prev].slice(0, MAX_BOOKMARKED_QUESTIONS);
}

export function loadBookmarkedQuestions(): BookmarkedQuestionRecord[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(SAVED_QUESTIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is BookmarkedQuestionRecord =>
        Boolean(r) &&
        typeof r === 'object' &&
        typeof (r as BookmarkedQuestionRecord).signature === 'string' &&
        Boolean((r as BookmarkedQuestionRecord).question)
    );
  } catch {
    return [];
  }
}

export function saveBookmarkedQuestions(records: readonly BookmarkedQuestionRecord[]): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(
      SAVED_QUESTIONS_STORAGE_KEY,
      JSON.stringify(records.slice(0, MAX_BOOKMARKED_QUESTIONS))
    );
    notifyMockStoreUpdated();
  } catch {
    // Ignore quota
  }
}

export function toggleBookmarkedQuestionInStorage(
  record: BookmarkedQuestionRecord
): BookmarkedQuestionRecord[] {
  const next = toggleBookmarkedQuestion(loadBookmarkedQuestions(), record);
  saveBookmarkedQuestions(next);
  return next;
}

export function removeBookmarkedQuestionInStorage(signature: string): BookmarkedQuestionRecord[] {
  const next = loadBookmarkedQuestions().filter((r) => r.signature !== signature);
  saveBookmarkedQuestions(next);
  return next;
}

const BN_MONTHS = [
  'জানু',
  'ফেব্রু',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টে',
  'অক্টো',
  'নভে',
  'ডিসে',
] as const;

export function formatBengaliDateTime(timestamp: number): string {
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return '';
  const day = toBnDigits(d.getDate());
  const month = BN_MONTHS[d.getMonth()] ?? '';
  const hours24 = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const period =
    hours24 < 5
      ? 'রাত'
      : hours24 < 12
      ? 'সকাল'
      : hours24 < 16
      ? 'দুপুর'
      : hours24 < 19
      ? 'বিকাল'
      : 'রাত';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${day} ${month} · ${period} ${toBnDigits(hours12)}:${toBnDigits(minutes)}`;
}

export function formatSecondsBn(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  if (safe < 60) {
    const text = safe % 1 === 0 ? String(Math.round(safe)) : safe.toFixed(1);
    return `${toBnDigits(text)} সে.`;
  }
  const mins = Math.floor(safe / 60);
  const rem = Math.round(safe % 60);
  return `${toBnDigits(mins)} মি. ${toBnDigits(String(rem).padStart(2, '0'))} সে.`;
}
