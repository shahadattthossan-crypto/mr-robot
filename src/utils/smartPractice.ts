import type { SmartStage, SmartTypeProgress, TypeProgress } from '../types/chemistry';
import { getCorePatternDefs } from './chemMathGenerator';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function toBanglaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function createDefaultSmartProgress(totalCorePatterns: number): SmartTypeProgress {
  return {
    totalCorePatterns,
    attemptedCorePatternIds: [],
    masteredPatternIds: [],
    mistakePatternQueue: [],
    topicCovered: false,
    infiniteRoundsCompleted: 0,
  };
}

/**
 * Reconciles persisted SmartTypeProgress against current valid core pattern IDs
 * so offline reload stays clean even across future pattern additions.
 */
export function normalizeSmartProgress(
  raw: Partial<SmartTypeProgress> | undefined,
  validPatternIds: readonly string[]
): SmartTypeProgress {
  const validSet = new Set(validPatternIds);
  const totalCorePatterns = validPatternIds.length;

  const dedupeValid = (arr: unknown): string[] => {
    if (!Array.isArray(arr)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of arr) {
      if (typeof item === 'string' && validSet.has(item) && !seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
    return out;
  };

  const attemptedCorePatternIds = dedupeValid(raw?.attemptedCorePatternIds);
  const masteredPatternIds = dedupeValid(raw?.masteredPatternIds);
  const mistakePatternQueue = dedupeValid(raw?.mistakePatternQueue);

  const allCoreAttempted =
    totalCorePatterns > 0 && attemptedCorePatternIds.length >= totalCorePatterns;
  const topicCovered =
    totalCorePatterns > 0 && allCoreAttempted && mistakePatternQueue.length === 0;

  return {
    totalCorePatterns,
    attemptedCorePatternIds,
    masteredPatternIds,
    mistakePatternQueue,
    topicCovered,
    infiniteRoundsCompleted:
      typeof raw?.infiniteRoundsCompleted === 'number' && raw.infiniteRoundsCompleted >= 0
        ? raw.infiniteRoundsCompleted
        : 0,
  };
}

/**
 * Pure state-transition reducer for recording a single answer in Smart Mastery mode.
 */
export function applySmartAnswer(
  prev: SmartTypeProgress,
  stage: SmartStage,
  patternId: string | undefined,
  isCorrect: boolean,
  validPatternIds: readonly string[]
): SmartTypeProgress {
  const base = normalizeSmartProgress(prev, validPatternIds);
  if (!patternId || !validPatternIds.includes(patternId)) {
    return base;
  }

  const attemptedSet = new Set(base.attemptedCorePatternIds);
  const masteredSet = new Set(base.masteredPatternIds);
  let mistakeQueue = [...base.mistakePatternQueue];

  if (stage === 'core') {
    attemptedSet.add(patternId);
    if (isCorrect) {
      masteredSet.add(patternId);
      mistakeQueue = mistakeQueue.filter((id) => id !== patternId);
    } else if (!mistakeQueue.includes(patternId)) {
      mistakeQueue.push(patternId);
    }
  } else if (stage === 'mistakes') {
    attemptedSet.add(patternId);
    if (isCorrect) {
      masteredSet.add(patternId);
      mistakeQueue = mistakeQueue.filter((id) => id !== patternId);
    } else if (!mistakeQueue.includes(patternId)) {
      mistakeQueue.push(patternId);
    }
  } else if (stage === 'infinite') {
    // Stage 3 preserves topicCovered; still track mastered if correct
    if (isCorrect) {
      masteredSet.add(patternId);
    }
  }

  const attemptedCorePatternIds = validPatternIds.filter((id) => attemptedSet.has(id));
  const masteredPatternIds = validPatternIds.filter((id) => masteredSet.has(id));
  const allCoreAttempted =
    validPatternIds.length > 0 && attemptedCorePatternIds.length >= validPatternIds.length;
  const topicCovered =
    base.topicCovered || (allCoreAttempted && mistakeQueue.length === 0);

  return {
    totalCorePatterns: validPatternIds.length,
    attemptedCorePatternIds,
    masteredPatternIds,
    mistakePatternQueue: mistakeQueue,
    topicCovered,
    infiniteRoundsCompleted: base.infiniteRoundsCompleted,
  };
}

export function markInfiniteRoundCompleted(
  prev: SmartTypeProgress,
  validPatternIds: readonly string[]
): SmartTypeProgress {
  const base = normalizeSmartProgress(prev, validPatternIds);
  return {
    ...base,
    infiniteRoundsCompleted: base.infiniteRoundsCompleted + 1,
  };
}

export interface SmartStatusSummary {
  nextStage: SmartStage;
  statusKind: 'core' | 'mistakes' | 'covered';
  statusLabel: string;
  attemptedCoreCount: number;
  masteredCoreCount: number;
  totalCoreCount: number;
  mistakeCount: number;
  topicCovered: boolean;
  normalized: SmartTypeProgress;
}

/**
 * Computes the current Smart Mastery status & next stage for a MasterType card or launcher.
 */
export function getSmartTopicStatus(
  generatorKey: string | undefined,
  progress?: TypeProgress
): SmartStatusSummary {
  const defs = getCorePatternDefs(generatorKey);
  const validIds = defs.map((d) => d.id);
  const normalized = normalizeSmartProgress(progress?.smart, validIds);
  const totalCoreCount = validIds.length;
  const attemptedCoreCount = normalized.attemptedCorePatternIds.length;
  const masteredCoreCount = normalized.masteredPatternIds.length;
  const mistakeCount = normalized.mistakePatternQueue.length;

  if (normalized.topicCovered && mistakeCount === 0) {
    return {
      nextStage: 'infinite',
      statusKind: 'covered',
      statusLabel: 'টপিক কভার্ড ✓',
      attemptedCoreCount,
      masteredCoreCount,
      totalCoreCount,
      mistakeCount: 0,
      topicCovered: true,
      normalized,
    };
  }

  if (attemptedCoreCount >= totalCoreCount && mistakeCount > 0) {
    return {
      nextStage: 'mistakes',
      statusKind: 'mistakes',
      statusLabel: `ভুল সংশোধন বাকি (${toBanglaDigits(mistakeCount)}টি)`,
      attemptedCoreCount,
      masteredCoreCount,
      totalCoreCount,
      mistakeCount,
      topicCovered: false,
      normalized,
    };
  }

  const label =
    attemptedCoreCount > 0
      ? `কোর বাকি (${toBanglaDigits(attemptedCoreCount)}/${toBanglaDigits(totalCoreCount)})`
      : 'কোর বাকি';

  return {
    nextStage: 'core',
    statusKind: 'core',
    statusLabel: label,
    attemptedCoreCount,
    masteredCoreCount,
    totalCoreCount,
    mistakeCount,
    topicCovered: false,
    normalized,
  };
}
