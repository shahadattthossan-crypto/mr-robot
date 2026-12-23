import type {
  ChapterMeta,
  GeneratedQuestion,
  MasteryMap,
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
  chapterId: string;
  chapterNameBn: string;
  typeTitle: string;
}

export interface MockTestBuildOptions {
  scope: 'all' | 'active';
  activeChapterId: string | null;
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  getDeckForType: (typeId: number) => GeneratedQuestion[];
  count?: number;
  rng?: () => number;
}

export function buildMockTestQuestions(options: MockTestBuildOptions): MockTestQuestionItem[] {
  const {
    scope,
    activeChapterId,
    chapters,
    types,
    getDeckForType,
    count = MOCK_TEST_QUESTION_COUNT,
    rng = Math.random,
  } = options;

  if (chapters.length === 0 || types.length === 0 || count <= 0) {
    return [];
  }

  const chapterMap = new Map(chapters.map((c) => [c.id, c]));
  const eligibleChapters =
    scope === 'active' && activeChapterId
      ? chapters.filter((c) => c.id === activeChapterId)
      : [...chapters];

  if (eligibleChapters.length === 0) return [];

  const buckets: MockTestQuestionItem[][] = [];

  for (const ch of eligibleChapters) {
    const chTypes = types.filter((t) => t.chapterId === ch.id);
    const items: MockTestQuestionItem[] = [];
    for (const t of chTypes) {
      const deck = getDeckForType(t.id);
      for (const q of deck) {
        items.push({
          question: shuffleQuestionOptions(q, rng),
          chapterId: ch.id,
          chapterNameBn: chapterMap.get(ch.id)?.nameBn ?? ch.nameBn,
          typeTitle: t.title,
        });
      }
    }
    if (items.length > 0) {
      buckets.push(shuffleArray(items, rng));
    }
  }

  if (buckets.length === 0) return [];

  const selected: MockTestQuestionItem[] = [];
  const usedSignatures = new Set<string>();
  const cursors = buckets.map(() => 0);

  let progressed = true;
  while (selected.length < count && progressed) {
    progressed = false;
    for (let b = 0; b < buckets.length && selected.length < count; b++) {
      while (cursors[b] < buckets[b].length) {
        const candidate = buckets[b][cursors[b]];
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

  return shuffleArray(selected, rng);
}

export interface MockChapterSummary {
  chapterId: string;
  chapterNameBn: string;
  correct: number;
  wrong: number;
  skipped: number;
  total: number;
}

export interface MockWeakTypeItem {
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

  const chapterAgg = new Map<string, MockChapterSummary>();
  const weakAgg = new Map<number, MockWeakTypeItem>();

  items.forEach((item, idx) => {
    const picked = answers[idx];
    const chKey = item.chapterId;
    const chEntry = chapterAgg.get(chKey) ?? {
      chapterId: item.chapterId,
      chapterNameBn: item.chapterNameBn,
      correct: 0,
      wrong: 0,
      skipped: 0,
      total: 0,
    };
    chEntry.total += 1;

    if (picked === null || picked === undefined) {
      skipped += 1;
      chEntry.skipped += 1;
    } else if (picked === item.question.correctIndex) {
      correct += 1;
      chEntry.correct += 1;
    } else {
      wrong += 1;
      chEntry.wrong += 1;
      const existingWeak = weakAgg.get(item.question.typeId);
      if (existingWeak) {
        existingWeak.wrongCount += 1;
      } else {
        weakAgg.set(item.question.typeId, {
          typeId: item.question.typeId,
          chapterId: item.chapterId,
          chapterNameBn: item.chapterNameBn,
          typeTitle: item.typeTitle,
          wrongCount: 1,
        });
      }
    }

    chapterAgg.set(chKey, chEntry);
  });

  const negativePenalty = Number((wrong * 0.25).toFixed(2));
  const netScore = Number((correct - negativePenalty).toFixed(2));
  const attempted = correct + wrong;
  const accuracyPercent = safePercent(correct, attempted);

  return {
    total: items.length,
    correct,
    wrong,
    skipped,
    negativePenalty,
    netScore,
    accuracyPercent,
    chapterBreakdown: Array.from(chapterAgg.values()),
    weakTypes: Array.from(weakAgg.values()).sort((a, b) => b.wrongCount - a.wrongCount),
  };
}
