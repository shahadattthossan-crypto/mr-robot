import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartProgressMap,
  SmartStage,
  SmartTypeProgress,
} from '../types';
import { toBnDigits } from './bn';
import { shuffleArray } from './masteryQueue';

export interface SmartTopicStatus {
  totalPatterns: number;
  attemptedCount: number;
  mistakeCount: number;
  topicCovered: boolean;
  nextStage: SmartStage;
  statusLabel: string;
  infiniteRoundsCompleted: number;
  normalized: SmartTypeProgress;
}

export function createEmptySmartTypeProgress(): SmartTypeProgress {
  return {
    attemptedPatternIds: [],
    mistakePatternQueue: [],
    topicCovered: false,
    infiniteRoundsCompleted: 0,
  };
}

export function normalizeSmartTypeProgress(
  raw: SmartTypeProgress | undefined,
  validPatternIds: readonly string[]
): SmartTypeProgress {
  const validSet = new Set(validPatternIds);
  if (!raw) return createEmptySmartTypeProgress();

  const attempted = Array.from(
    new Set((raw.attemptedPatternIds ?? []).filter((id) => validSet.has(id)))
  );
  const mistakes = Array.from(
    new Set((raw.mistakePatternQueue ?? []).filter((id) => validSet.has(id)))
  );
  const allAttempted = validPatternIds.length > 0 && attempted.length >= validPatternIds.length;
  const topicCovered = Boolean(raw.topicCovered) || (allAttempted && mistakes.length === 0);

  return {
    attemptedPatternIds: attempted,
    mistakePatternQueue: topicCovered ? [] : mistakes,
    topicCovered,
    infiniteRoundsCompleted:
      typeof raw.infiniteRoundsCompleted === 'number' && Number.isFinite(raw.infiniteRoundsCompleted)
        ? Math.max(0, Math.floor(raw.infiniteRoundsCompleted))
        : 0,
  };
}

export function getSmartTopicStatus(
  patterns: readonly SmartPatternDef[],
  raw: SmartTypeProgress | undefined
): SmartTopicStatus {
  const validIds = patterns.map((p) => p.id);
  const normalized = normalizeSmartTypeProgress(raw, validIds);
  const totalPatterns = patterns.length;
  const attemptedCount = normalized.attemptedPatternIds.length;
  const mistakeCount = normalized.mistakePatternQueue.length;

  if (totalPatterns === 0) {
    return {
      totalPatterns: 0,
      attemptedCount: 0,
      mistakeCount: 0,
      topicCovered: false,
      nextStage: 'core',
      statusLabel: 'কোর বাকি',
      infiniteRoundsCompleted: 0,
      normalized,
    };
  }

  if (normalized.topicCovered) {
    return {
      totalPatterns,
      attemptedCount: totalPatterns,
      mistakeCount: 0,
      topicCovered: true,
      nextStage: 'infinite',
      statusLabel: 'টপিক কভার্ড ✓',
      infiniteRoundsCompleted: normalized.infiniteRoundsCompleted,
      normalized,
    };
  }

  if (attemptedCount < totalPatterns) {
    return {
      totalPatterns,
      attemptedCount,
      mistakeCount,
      topicCovered: false,
      nextStage: 'core',
      statusLabel:
        attemptedCount > 0
          ? `কোর (${toBnDigits(attemptedCount)}/${toBnDigits(totalPatterns)})`
          : `কোর (০/${toBnDigits(totalPatterns)})`,
      infiniteRoundsCompleted: normalized.infiniteRoundsCompleted,
      normalized,
    };
  }

  return {
    totalPatterns,
    attemptedCount,
    mistakeCount,
    topicCovered: false,
    nextStage: 'mistakes',
    statusLabel: `ভুল সংশোধন (${toBnDigits(mistakeCount)})`,
    infiniteRoundsCompleted: normalized.infiniteRoundsCompleted,
    normalized,
  };
}

export function recordSmartPatternAnswer(
  prevMap: SmartProgressMap,
  typeId: number,
  patternId: string,
  isCorrect: boolean,
  stage: SmartStage,
  validPatternIds: readonly string[]
): SmartProgressMap {
  const current = normalizeSmartTypeProgress(prevMap[typeId], validPatternIds);

  if (stage === 'infinite') {
    return {
      ...prevMap,
      [typeId]: {
        ...current,
        topicCovered: true,
      },
    };
  }

  const nextAttempted = current.attemptedPatternIds.includes(patternId)
    ? [...current.attemptedPatternIds]
    : [...current.attemptedPatternIds, patternId];

  let nextMistakes: string[];
  if (isCorrect) {
    nextMistakes = current.mistakePatternQueue.filter((id) => id !== patternId);
  } else {
    nextMistakes = current.mistakePatternQueue.includes(patternId)
      ? [...current.mistakePatternQueue]
      : [...current.mistakePatternQueue, patternId];
  }

  const allAttempted = validPatternIds.length > 0 && nextAttempted.length >= validPatternIds.length;
  const nextCovered = allAttempted && nextMistakes.length === 0;

  return {
    ...prevMap,
    [typeId]: {
      attemptedPatternIds: nextAttempted,
      mistakePatternQueue: nextCovered ? [] : nextMistakes,
      topicCovered: nextCovered,
      infiniteRoundsCompleted: current.infiniteRoundsCompleted,
    },
  };
}

export function recordSmartInfiniteRound(
  prevMap: SmartProgressMap,
  typeId: number,
  validPatternIds: readonly string[]
): SmartProgressMap {
  const current = normalizeSmartTypeProgress(prevMap[typeId], validPatternIds);
  return {
    ...prevMap,
    [typeId]: {
      ...current,
      topicCovered: true,
      infiniteRoundsCompleted: current.infiniteRoundsCompleted + 1,
    },
  };
}

export function buildSmartBatch(
  patterns: readonly SmartPatternDef[],
  stage: SmartStage,
  progress: SmartTypeProgress,
  infiniteCount = 10,
  rng: () => number = Math.random
): GeneratedQuestion[] {
  if (patterns.length === 0) return [];

  if (stage === 'core') {
    const done = new Set(progress.attemptedPatternIds);
    const remaining = patterns.filter((p) => !done.has(p.id));
    const target = remaining.length > 0 ? remaining : [...patterns];
    return target.map((p) => ({
      ...p.generate('core', rng),
      patternId: p.id,
      patternLabel: p.label,
    }));
  }

  if (stage === 'mistakes') {
    const patternMap = new Map(patterns.map((p) => [p.id, p]));
    const queue = progress.mistakePatternQueue
      .map((id) => patternMap.get(id))
      .filter((p): p is SmartPatternDef => Boolean(p));
    return queue.map((p) => ({
      ...p.generate('mistakes', rng),
      patternId: p.id,
      patternLabel: p.label,
    }));
  }

  // Stage 3: Infinite fresh variations
  const out: GeneratedQuestion[] = [];
  let pool = shuffleArray(patterns, rng);
  let cursor = 0;
  for (let i = 0; i < infiniteCount; i++) {
    if (cursor >= pool.length) {
      pool = shuffleArray(patterns, rng);
      cursor = 0;
    }
    const p = pool[cursor++];
    out.push({
      ...p.generate('infinite', rng),
      patternId: p.id,
      patternLabel: p.label,
    });
  }
  return out;
}
