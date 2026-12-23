import { formatBnDecimal } from './bn';
import { PRACTICE_TIME_LIMIT_SECONDS } from './quizEngine';

export interface PracticeTimingStats {
  /** Solve duration in milliseconds for each answered question in the current session */
  durationsMs: number[];
}

export function createPracticeTimingStats(): PracticeTimingStats {
  return { durationsMs: [] };
}

export function recordPracticeQuestionTime(
  stats: PracticeTimingStats,
  elapsedMs: number
): PracticeTimingStats {
  const safeMs = Number.isFinite(elapsedMs) ? Math.max(0, Math.round(elapsedMs)) : 0;
  return {
    durationsMs: [...stats.durationsMs, safeMs],
  };
}

export function undoLastPracticeQuestionTime(
  stats: PracticeTimingStats
): PracticeTimingStats {
  if (stats.durationsMs.length === 0) return stats;
  return {
    durationsMs: stats.durationsMs.slice(0, -1),
  };
}

export function getAverageSolveSeconds(stats: PracticeTimingStats): number | null {
  if (stats.durationsMs.length === 0) return null;
  const totalMs = stats.durationsMs.reduce((sum, ms) => sum + ms, 0);
  return totalMs / stats.durationsMs.length / 1000;
}

export interface PracticeTimerDisplay {
  elapsedSeconds: number;
  isWarning: boolean;
  isOvertime: boolean;
  isStopped: boolean;
  label: string;
}

/**
 * Formats the per-question count-up timer against the 37.5s Varsity target.
 * - Counts up cleanly in 0.5s increments while answering (`0.0 সে.`, `0.5 সে.`, ...)
 * - Freezes at the exact 0.1s solve duration the moment an option is selected
 */
export function formatPracticeTimerDisplay(
  elapsedMs: number,
  isStopped: boolean
): PracticeTimerDisplay {
  const safeSec = Math.max(0, Number.isFinite(elapsedMs) ? elapsedMs / 1000 : 0);
  const displaySec = isStopped
    ? Math.round(safeSec * 10) / 10
    : Math.floor(safeSec * 2) / 2;

  const isOvertime = displaySec > PRACTICE_TIME_LIMIT_SECONDS;
  const isWarning = !isOvertime && displaySec >= PRACTICE_TIME_LIMIT_SECONDS - 10;

  return {
    elapsedSeconds: displaySec,
    isWarning,
    isOvertime,
    isStopped,
    label: `${formatBnDecimal(displaySec, 1)} সে.`,
  };
}
