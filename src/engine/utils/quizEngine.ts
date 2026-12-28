import type {
  ChapterMeta,
  GeneratedQuestion,
  MasteryMap,
  StudySubjectId,
  StudyTypeItem,
} from '../types';
import { safePercent } from './bn';
import { shuffleArray, shuffleQuestionOptions } from './masteryQueue';

export const PRACTICE_TIME_LIMIT_SECONDS = 37.5;
export const MOCK_TEST_QUESTION_COUNT = 15;
export const MOCK_TEST_DURATION_SECONDS = 11 * 60; // 660s (11 minutes)

export interface TypeMasteryProgress {
  masteredCount: number;
  uniqueTotal: number;
  percent: number;
  isComplete: boolean;
}

export interface OverallStudyStats {
  completedTypes: number;
  totalTypes: number;
  masteredUnique: number;
  totalUnique: number;
  overallPercent: number;
}

export interface ChapterStats {
  chapterId: string;
  completedTypes: number;
  totalTypes: number;
  masteredUnique: number;
  totalUnique: number;
  percent: number;
}

export function getTypeMasteryProgress(
  typeId: number,
  uniqueTotal: number,
  masteryMap: MasteryMap
): TypeMasteryProgress {
  const entry = masteryMap[typeId];
  const rawMastered = entry?.masteredSignatures?.length ?? 0;
  const masteredCount = uniqueTotal > 0 ? Math.min(rawMastered, uniqueTotal) : 0;
  const percent = safePercent(masteredCount, uniqueTotal);
  const isComplete = uniqueTotal > 0 && masteredCount >= uniqueTotal;
  return { masteredCount, uniqueTotal, percent, isComplete };
}

export function computeOverallStudyStats(
  types: readonly StudyTypeItem[],
  getUniqueCount: (typeId: number) => number,
  masteryMap: MasteryMap
): OverallStudyStats {
  if (types.length === 0) {
    return {
      completedTypes: 0,
      totalTypes: 0,
      masteredUnique: 0,
      totalUnique: 0,
      overallPercent: 0,
    };
  }

  let completedTypes = 0;
  let masteredUnique = 0;
  let totalUnique = 0;

  for (const t of types) {
    const uTotal = Math.max(0, getUniqueCount(t.id));
    const prog = getTypeMasteryProgress(t.id, uTotal, masteryMap);
    totalUnique += uTotal;
    masteredUnique += prog.masteredCount;
    if (prog.isComplete) completedTypes += 1;
  }

  return {
    completedTypes,
    totalTypes: types.length,
    masteredUnique,
    totalUnique,
    overallPercent: safePercent(masteredUnique, totalUnique),
  };
}

export function computeChapterStats(
  chapterId: string,
  types: readonly StudyTypeItem[],
  getUniqueCount: (typeId: number) => number,
  masteryMap: MasteryMap
): ChapterStats {
  const chapterTypes = types.filter((t) => t.chapterId === chapterId);
  const overall = computeOverallStudyStats(chapterTypes, getUniqueCount, masteryMap);
  return {
    chapterId,
    completedTypes: overall.completedTypes,
    totalTypes: overall.totalTypes,
    masteredUnique: overall.masteredUnique,
    totalUnique: overall.totalUnique,
    percent: overall.overallPercent,
  };
}

export function pickRandomPracticeType(
  types: readonly StudyTypeItem[],
  getUniqueCount: (typeId: number) => number,
  masteryMap: MasteryMap,
  rng: () => number = Math.random
): StudyTypeItem | null {
  const playable = types.filter((t) => getUniqueCount(t.id) > 0);
  if (playable.length === 0) return null;

  const unmastered = playable.filter((t) => {
    const uTotal = getUniqueCount(t.id);
    return !getTypeMasteryProgress(t.id, uTotal, masteryMap).isComplete;
  });

  const pool = unmastered.length > 0 ? unmastered : playable;
  const idx = Math.floor(rng() * pool.length);
  return pool[idx] ?? pool[0] ?? null;
}

export interface MockTestQuestionItem {
  question: GeneratedQuestion;
  subject?: StudySubjectId;
  subjectNameBn?: string;
  chapterId: string;
  chapterNameBn: string;
  typeTitle: string;
}

export interface MockTestBuildOptions {
  scope: 'all' | 'active';
  activeChapterId: string | null;
  /** Optional explicit multi-chapter whitelist (overrides scope/activeChapterId when non-empty) */
  chapterIds?: readonly string[];
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  getDeckForType: (typeId: number) => GeneratedQuestion[];
  /** Optional type-level filter when taking a type-specific mock test inside a chapter */
  typeIds?: readonly number[];
  /** Previously seen mock-test question signatures (prioritizes unseen questions first!) */
  seenSignatures?: ReadonlySet<string>;
  count?: number;
  rng?: () => number;
}

/**
 * Builds a chapter-balanced Varsity Mock Test.
 * When `seenSignatures` is provided, runs a 2-pass round-robin across chapters:
 *   Pass 1: draws ONLY unseen questions evenly across chapters until quota or unseen pool exhausted.
 *   Pass 2: wraps around to previously seen questions only if unseen pool runs out.
 */
export function buildMockTestQuestions(options: MockTestBuildOptions): MockTestQuestionItem[] {
  const {
    scope,
    activeChapterId,
    chapterIds,
    chapters,
    types,
    getDeckForType,
    typeIds,
    seenSignatures,
    count = MOCK_TEST_QUESTION_COUNT,
    rng = Math.random,
  } = options;

  if (chapters.length === 0 || types.length === 0 || count <= 0) {
    return [];
  }

  const chapterMap = new Map(chapters.map((c) => [c.id, c]));
  const explicitChapterSet =
    chapterIds && chapterIds.length > 0 ? new Set(chapterIds) : null;
  const eligibleChapters = explicitChapterSet
    ? chapters.filter((c) => explicitChapterSet.has(c.id))
    : scope === 'active' && activeChapterId
    ? chapters.filter((c) => c.id === activeChapterId)
    : [...chapters];

  if (eligibleChapters.length === 0) return [];

  const allowedTypeSet =
    typeIds && typeIds.length > 0 ? new Set(typeIds) : null;

  const unseenBuckets: MockTestQuestionItem[][] = [];
  const seenBuckets: MockTestQuestionItem[][] = [];

  for (const ch of eligibleChapters) {
    const chTypes = types.filter(
      (t) => t.chapterId === ch.id && (!allowedTypeSet || allowedTypeSet.has(t.id))
    );
    const unseenItems: MockTestQuestionItem[] = [];
    const seenItems: MockTestQuestionItem[] = [];
    for (const t of chTypes) {
      const deck = getDeckForType(t.id);
      for (const q of deck) {
        const entry: MockTestQuestionItem = {
          question: shuffleQuestionOptions(q, rng),
          chapterId: ch.id,
          chapterNameBn: chapterMap.get(ch.id)?.nameBn ?? ch.nameBn,
          typeTitle: t.title,
        };
        if (seenSignatures && seenSignatures.has(q.signature)) {
          seenItems.push(entry);
        } else {
          unseenItems.push(entry);
        }
      }
    }
    if (unseenItems.length > 0) {
      unseenBuckets.push(shuffleArray(unseenItems, rng));
    }
    if (seenItems.length > 0) {
      seenBuckets.push(shuffleArray(seenItems, rng));
    }
  }

  if (unseenBuckets.length === 0 && seenBuckets.length === 0) return [];

  const selected: MockTestQuestionItem[] = [];
  const usedSignatures = new Set<string>();

  const pullRoundRobin = (buckets: MockTestQuestionItem[][]) => {
    if (buckets.length === 0 || selected.length >= count) return;
    const orderedBuckets = shuffleArray(buckets, rng);
    const cursors = orderedBuckets.map(() => 0);
    let progressed = true;
    while (selected.length < count && progressed) {
      progressed = false;
      for (let b = 0; b < orderedBuckets.length && selected.length < count; b++) {
        while (cursors[b] < orderedBuckets[b].length) {
          const candidate = orderedBuckets[b][cursors[b]];
          cursors[b] += 1;
          if (!usedSignatures.has(candidate.question.signature)) {
            usedSignatures.add(candidate.question.signature);
            selected.push(candidate);
            progressed = true;
            break;
          }
        }
      }
    }
  };

  // Pass 1: 100% unseen questions first across all chapters
  pullRoundRobin(unseenBuckets);
  // Pass 2: Graceful wrap-around only if unseen pool has fewer than `count` questions left
  pullRoundRobin(seenBuckets);

  return shuffleArray(selected, rng);
}

export interface MultiSubjectMockSource {
  subject: StudySubjectId;
  subjectNameBn: string;
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  getDeckForType: (typeId: number) => GeneratedQuestion[];
  scope?: 'all' | 'active';
  activeChapterId?: string | null;
  chapterIds?: readonly string[];
  typeIds?: readonly number[];
  seenSignatures?: ReadonlySet<string>;
}

export interface MultiSubjectMockBuildOptions {
  sources: readonly MultiSubjectMockSource[];
  perSubjectCount: number;
  rng?: () => number;
}

/**
 * Builds a balanced 1-, 2-, or 3-subject Varsity 'A' Unit Mock Test.
 * Questions are grouped cleanly by subject (Physics -> Chemistry -> Math) just like a real exam paper,
 * with unseen-first chapter-balanced selection inside each subject and zero cross-subject ID collisions.
 */
export function buildMultiSubjectMockTestQuestions(
  options: MultiSubjectMockBuildOptions
): MockTestQuestionItem[] {
  const { sources, perSubjectCount, rng = Math.random } = options;
  if (sources.length === 0 || perSubjectCount <= 0) return [];

  const combined: MockTestQuestionItem[] = [];
  for (const src of sources) {
    const items = buildMockTestQuestions({
      scope: src.scope ?? 'all',
      activeChapterId: src.activeChapterId ?? null,
      chapterIds: src.chapterIds,
      chapters: src.chapters,
      types: src.types,
      getDeckForType: src.getDeckForType,
      typeIds: src.typeIds,
      seenSignatures: src.seenSignatures,
      count: perSubjectCount,
      rng,
    });
    for (const item of items) {
      combined.push({
        ...item,
        subject: src.subject,
        subjectNameBn: src.subjectNameBn,
      });
    }
  }
  return combined;
}

export interface MockSubjectSummary {
  subject: StudySubjectId;
  subjectNameBn: string;
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
  negativePenalty: number;
  netScore: number;
  accuracyPercent: number;
}

export interface MockChapterSummary {
  subject?: StudySubjectId;
  subjectNameBn?: string;
  chapterId: string;
  chapterNameBn: string;
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
}

export interface MockWeakTypeItem {
  subject?: StudySubjectId;
  subjectNameBn?: string;
  typeId: number;
  chapterId: string;
  chapterNameBn: string;
  typeTitle: string;
  wrongCount: number;
}

export interface MockTestEvaluation {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  negativePenalty: number;
  netScore: number;
  accuracyPercent: number;
  subjectBreakdown: MockSubjectSummary[];
  chapterBreakdown: MockChapterSummary[];
  weakTypes: MockWeakTypeItem[];
}

export function evaluateMockTest(
  items: readonly MockTestQuestionItem[],
  answers: Record<number, number | null>
): MockTestEvaluation {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  const subjectAgg = new Map<
    StudySubjectId,
    { subject: StudySubjectId; subjectNameBn: string; correct: number; wrong: number; skipped: number; total: number }
  >();
  const chapterAgg = new Map<string, MockChapterSummary>();
  const weakAgg = new Map<string, MockWeakTypeItem>();

  items.forEach((item, idx) => {
    const picked = answers[idx];
    const chKey = `${item.subject ?? 'single'}:${item.chapterId}`;
    const chEntry = chapterAgg.get(chKey) ?? {
      subject: item.subject,
      subjectNameBn: item.subjectNameBn,
      chapterId: item.chapterId,
      chapterNameBn: item.chapterNameBn,
      correct: 0,
      wrong: 0,
      skipped: 0,
      total: 0,
    };
    chEntry.total += 1;

    const subjEntry = item.subject
      ? subjectAgg.get(item.subject) ?? {
          subject: item.subject,
          subjectNameBn: item.subjectNameBn ?? item.subject,
          correct: 0,
          wrong: 0,
          skipped: 0,
          total: 0,
        }
      : null;
    if (subjEntry) subjEntry.total += 1;

    if (picked === null || picked === undefined) {
      skipped += 1;
      chEntry.skipped += 1;
      if (subjEntry) subjEntry.skipped += 1;
    } else if (picked === item.question.correctIndex) {
      correct += 1;
      chEntry.correct += 1;
      if (subjEntry) subjEntry.correct += 1;
    } else {
      wrong += 1;
      chEntry.wrong += 1;
      if (subjEntry) subjEntry.wrong += 1;
      const weakKey = `${item.subject ?? 'single'}:${item.question.typeId}`;
      const existingWeak = weakAgg.get(weakKey);
      if (existingWeak) {
        existingWeak.wrongCount += 1;
      } else {
        weakAgg.set(weakKey, {
          subject: item.subject,
          subjectNameBn: item.subjectNameBn,
          typeId: item.question.typeId,
          chapterId: item.chapterId,
          chapterNameBn: item.chapterNameBn,
          typeTitle: item.typeTitle,
          wrongCount: 1,
        });
      }
    }

    chapterAgg.set(chKey, chEntry);
    if (item.subject && subjEntry) {
      subjectAgg.set(item.subject, subjEntry);
    }
  });

  const negativePenalty = Number((wrong * 0.25).toFixed(2));
  const netScore = Number((correct - negativePenalty).toFixed(2));
  const attempted = correct + wrong;
  const accuracyPercent = safePercent(correct, attempted);

  const subjectBreakdown: MockSubjectSummary[] = Array.from(subjectAgg.values()).map((s) => {
    const sNeg = Number((s.wrong * 0.25).toFixed(2));
    return {
      ...s,
      negativePenalty: sNeg,
      netScore: Number((s.correct - sNeg).toFixed(2)),
      accuracyPercent: safePercent(s.correct, s.correct + s.wrong),
    };
  });

  return {
    total: items.length,
    correct,
    wrong,
    skipped,
    negativePenalty,
    netScore,
    accuracyPercent,
    subjectBreakdown,
    chapterBreakdown: Array.from(chapterAgg.values()),
    weakTypes: Array.from(weakAgg.values()).sort((a, b) => b.wrongCount - a.wrongCount),
  };
}
