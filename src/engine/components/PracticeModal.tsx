import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Gauge,
  PauseCircle,
  RotateCcw,
  SkipForward,
  Sparkles,
  Trophy,
  Undo2,
  X,
  XCircle,
} from 'lucide-react';
import { SUBJECT_LABELS_BN } from '../../data/subjectStats';
import type {
  GeneratedQuestion,
  MasteryMap,
  MistakeRecord,
  StudySubjectId,
  StudyTypeItem,
} from '../types';
import { formatBnDecimal, OPTION_LETTERS_BN, toBnDigits } from '../utils/bn';
import {
  advancePracticeDeck,
  createInitialPracticeDeck,
  enqueueWrongQuestion,
  type PracticeDeckState,
} from '../utils/masteryQueue';
import {
  loadBookmarkedQuestions,
  toggleBookmarkedQuestionInStorage,
} from '../utils/mockHistoryStorage';
import {
  createPracticeTimingStats,
  formatPracticeTimerDisplay,
  getAverageSolveSeconds,
  recordPracticeQuestionTime,
  undoLastPracticeQuestionTime,
  type PracticeTimingStats,
} from '../utils/practiceTiming';
import {
  extractQuestionSourceTag,
  splitSourceTagItems,
} from '../utils/questionMeta';
import { PRACTICE_TIME_LIMIT_SECONDS } from '../utils/quizEngine';
import { playStudyCue } from '../utils/sound';
import { MathText } from './MathText';

interface PracticeModalProps {
  subject: StudySubjectId;
  chapterNameBn?: string;
  isOpen: boolean;
  typeItem: StudyTypeItem | null;
  displayNumber?: number;
  fullUniqueDeck: GeneratedQuestion[];
  masteryMap: MasteryMap;
  mistakes: MistakeRecord[];
  soundEnabled: boolean;
  hasNextType: boolean;
  hasSmartPractice: boolean;
  smartStatusLabel?: string;
  onRecordAnswer: (
    typeId: number,
    question: GeneratedQuestion,
    selectedIndex: number,
    isCorrect: boolean
  ) => void;
  onRestoreUndoSnapshot: (prevMastery: MasteryMap, prevMistakes: MistakeRecord[]) => void;
  onStartSmartPractice: () => void;
  onGoToNextType: () => void;
  onClose: () => void;
}

interface UndoSnapshot {
  prevMastery: MasteryMap;
  prevMistakes: MistakeRecord[];
  prevWrongQueue: GeneratedQuestion[];
  prevRoundCorrect: number;
  prevRoundWrong: number;
  elapsedAtAnswerMs: number;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({
  subject,
  chapterNameBn = '',
  isOpen,
  typeItem,
  displayNumber,
  fullUniqueDeck,
  masteryMap,
  mistakes,
  soundEnabled,
  hasNextType,
  hasSmartPractice,
  smartStatusLabel,
  onRecordAnswer,
  onRestoreUndoSnapshot,
  onStartSmartPractice,
  onGoToNextType,
  onClose,
}) => {
  const [deckState, setDeckState] = useState<PracticeDeckState | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [undoUsedForQuestion, setUndoUsedForQuestion] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<UndoSnapshot | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [timingStats, setTimingStats] = useState<PracticeTimingStats>(
    createPracticeTimingStats
  );
  const [bookmarkedSigs, setBookmarkedSigs] = useState<Set<string>>(() => new Set());

  const startTimestampRef = useRef<number>(Date.now());
  const timeoutCuePlayedRef = useRef<boolean>(false);
  const masteryRef = useRef(masteryMap);
  masteryRef.current = masteryMap;
  const mistakesRef = useRef(mistakes);
  mistakesRef.current = mistakes;
  const typeItemRef = useRef(typeItem);
  typeItemRef.current = typeItem;
  const fullUniqueDeckRef = useRef(fullUniqueDeck);
  fullUniqueDeckRef.current = fullUniqueDeck;

  const startSession = useCallback((forceFullDeck = false) => {
    const activeType = typeItemRef.current;
    if (!activeType) return;
    const masteredSigs = forceFullDeck
      ? []
      : masteryRef.current[activeType.id]?.masteredSignatures ?? [];
    const initial = createInitialPracticeDeck(fullUniqueDeckRef.current, masteredSigs);
    setDeckState(initial);
    setSelectedIdx(null);
    setUndoUsedForQuestion(false);
    setUndoSnapshot(null);
    setElapsedMs(0);
    setTimingStats(createPracticeTimingStats());
    startTimestampRef.current = Date.now();
    timeoutCuePlayedRef.current = false;
  }, []);

  useEffect(() => {
    if (!isOpen || !typeItem) {
      setDeckState(null);
      return;
    }
    setBookmarkedSigs(new Set(loadBookmarkedQuestions().map((r) => r.signature)));
    startSession(false);
  }, [isOpen, typeItem?.id, startSession]);

  const currentQuestion: GeneratedQuestion | null =
    deckState && !deckState.completed ? deckState.deck[deckState.currentIndex] ?? null : null;

  const handleToggleCurrentBookmark = useCallback(() => {
    if (!currentQuestion || !typeItem) return;
    const updated = toggleBookmarkedQuestionInStorage({
      signature: currentQuestion.signature,
      subject,
      subjectNameBn: SUBJECT_LABELS_BN[subject],
      chapterId: typeItem.chapterId,
      chapterNameBn,
      typeId: typeItem.id,
      typeDisplayNumber: displayNumber ?? typeItem.id,
      typeTitle: typeItem.title,
      question: currentQuestion,
      bookmarkedAt: Date.now(),
    });
    setBookmarkedSigs(new Set(updated.map((r) => r.signature)));
  }, [currentQuestion, typeItem, subject, chapterNameBn, displayNumber]);

  // Drift-free 37.5s timer (250ms poll, 0.5s display) — NEVER locks options or auto-reveals
  useEffect(() => {
    if (!isOpen || !currentQuestion || selectedIdx !== null) return;

    const interval = window.setInterval(() => {
      const nowElapsed = Date.now() - startTimestampRef.current;
      setElapsedMs(nowElapsed);
      if (
        !timeoutCuePlayedRef.current &&
        nowElapsed >= PRACTICE_TIME_LIMIT_SECONDS * 1000
      ) {
        timeoutCuePlayedRef.current = true;
        playStudyCue('timeout', soundEnabled);
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isOpen, currentQuestion, selectedIdx, soundEnabled]);

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!typeItem || !deckState || !currentQuestion || selectedIdx !== null) return;

      const nowElapsed = Date.now() - startTimestampRef.current;
      setElapsedMs(nowElapsed);
      setTimingStats((prev) => recordPracticeQuestionTime(prev, nowElapsed));

      const snapshot: UndoSnapshot = {
        prevMastery: structuredClone(masteryRef.current),
        prevMistakes: structuredClone(mistakesRef.current),
        prevWrongQueue: [...deckState.wrongQueue],
        prevRoundCorrect: deckState.roundCorrect,
        prevRoundWrong: deckState.roundWrong,
        elapsedAtAnswerMs: nowElapsed,
      };
      setUndoSnapshot(snapshot);
      setSelectedIdx(optIdx);

      const isCorrect = optIdx === currentQuestion.correctIndex;
      playStudyCue(isCorrect ? 'correct' : 'wrong', soundEnabled);
      onRecordAnswer(typeItem.id, currentQuestion, optIdx, isCorrect);

      setDeckState((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          roundCorrect: prev.roundCorrect + (isCorrect ? 1 : 0),
          roundWrong: prev.roundWrong + (isCorrect ? 0 : 1),
          wrongQueue: isCorrect
            ? prev.wrongQueue
            : enqueueWrongQuestion(prev.wrongQueue, currentQuestion),
        };
      });
    },
    [typeItem, deckState, currentQuestion, selectedIdx, soundEnabled, onRecordAnswer]
  );

  const handleUndo = useCallback(() => {
    if (selectedIdx === null || undoUsedForQuestion || !undoSnapshot) return;

    onRestoreUndoSnapshot(undoSnapshot.prevMastery, undoSnapshot.prevMistakes);
    setDeckState((prev) =>
      prev
        ? {
            ...prev,
            wrongQueue: undoSnapshot.prevWrongQueue,
            roundCorrect: undoSnapshot.prevRoundCorrect,
            roundWrong: undoSnapshot.prevRoundWrong,
          }
        : prev
    );
    setTimingStats((prev) => undoLastPracticeQuestionTime(prev));
    setSelectedIdx(null);
    setUndoUsedForQuestion(true);
    setUndoSnapshot(null);

    startTimestampRef.current = Date.now() - undoSnapshot.elapsedAtAnswerMs;
    setElapsedMs(undoSnapshot.elapsedAtAnswerMs);
  }, [selectedIdx, undoUsedForQuestion, undoSnapshot, onRestoreUndoSnapshot]);

  const handleNext = useCallback(() => {
    if (!deckState) return;
    const nextState = advancePracticeDeck(deckState);
    setDeckState(nextState);
    setSelectedIdx(null);
    setUndoUsedForQuestion(false);
    setUndoSnapshot(null);
    setElapsedMs(0);
    startTimestampRef.current = Date.now();
    timeoutCuePlayedRef.current = false;

    if (nextState.completed) {
      playStudyCue('complete', soundEnabled);
    }
  }, [deckState, soundEnabled]);

  const handleSkipLater = useCallback(() => {
    if (!deckState || !currentQuestion || selectedIdx !== null) return;
    const queued: PracticeDeckState = {
      ...deckState,
      wrongQueue: enqueueWrongQuestion(deckState.wrongQueue, currentQuestion),
    };
    const nextState = advancePracticeDeck(queued);
    setDeckState(nextState);
    setSelectedIdx(null);
    setUndoUsedForQuestion(false);
    setUndoSnapshot(null);
    setElapsedMs(0);
    startTimestampRef.current = Date.now();
    timeoutCuePlayedRef.current = false;
  }, [deckState, currentQuestion, selectedIdx]);

  // Keyboard shortcuts: 1-4 select, Z undo, Enter next, Esc close
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (!deckState || deckState.completed) return;

      if (selectedIdx === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if ((e.key === 'z' || e.key === 'Z') && selectedIdx !== null && !undoUsedForQuestion) {
        e.preventDefault();
        handleUndo();
      } else if (e.key === 'Enter' && selectedIdx !== null) {
        e.preventDefault();
        handleNext();
      } else if ((e.key === 'b' || e.key === 'B') && currentQuestion) {
        e.preventDefault();
        handleToggleCurrentBookmark();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isOpen,
    deckState,
    selectedIdx,
    currentQuestion,
    undoUsedForQuestion,
    handleSelectOption,
    handleUndo,
    handleNext,
    handleToggleCurrentBookmark,
    onClose,
  ]);

  const timerDisplay = useMemo(
    () => formatPracticeTimerDisplay(elapsedMs, selectedIdx !== null),
    [elapsedMs, selectedIdx]
  );

  const averageSolveSeconds = useMemo(
    () => getAverageSolveSeconds(timingStats),
    [timingStats]
  );

  if (!isOpen || !typeItem || !deckState) return null;

  const totalUnique = fullUniqueDeck.length;
  const masteredNow = Math.min(
    masteryMap[typeItem.id]?.masteredSignatures?.length ?? 0,
    totalUnique
  );
  const isChem = subject === 'chemistry';
  const parsedQuestion = currentQuestion
    ? extractQuestionSourceTag(currentQuestion)
    : null;
  const sourceBadges = splitSourceTagItems(parsedQuestion?.sourceTag ?? null);

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-black/65 p-0 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-practice-title"
    >
      <div className="flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-2xl flex-col overflow-hidden rounded-none sm:rounded-xl border-0 sm:border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-2.5 sm:gap-3 border-b border-[var(--border-hairline)] px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 text-[0.8125rem] sm:text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--accent-sage)]">
                {deckState.round > 1
                  ? `ভুলের রিভিশন (রাউন্ড ${toBnDigits(deckState.round)})`
                  : 'ইউনিক প্র্যাকটিস (রাউন্ড ১)'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[0.75rem] sm:text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                টাইপ {toBnDigits(displayNumber ?? typeItem.id)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {toBnDigits(masteredNow)}/{toBnDigits(totalUnique)}
              </span>
            </div>
            <h2
              id="study-practice-title"
              className="mt-0.5 truncate text-base font-bold text-[var(--text-primary)]"
            >
              <MathText text={typeItem.title} />
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="প্র্যাকটিস বন্ধ করো"
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Completed Screen */}
        {deckState.completed ? (
          <div className="flex-1 overflow-y-auto p-6 text-center sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <Trophy className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
              টাইপ {toBnDigits(displayNumber ?? typeItem.id)} ১০০% কমপ্লিট!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              এই টাইপের সব {toBnDigits(totalUnique)}টি ইউনিক প্রশ্ন ও ভুলের রিভিশন সফলভাবে শেষ
              করেছ।
              {hasSmartPractice
                ? ' এবার স্মার্ট প্র্যাকটিসে জেনারেটেড ভ্যারিয়েশনগুলো কভার করে টাইপটি পাকা করো!'
                : ' এখন পরবর্তী টাইপে এগিয়ে যাও।'}
            </p>
            {averageSolveSeconds !== null && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent-sage)] tabular-nums">
                <Gauge className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  সেশন গড় সময়: {formatBnDecimal(averageSolveSeconds, 1)} সে./প্রশ্ন ({toBnDigits(timingStats.durationsMs.length)} প্রশ্ন)
                </span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {hasSmartPractice && (
                <button
                  type="button"
                  onClick={onStartSmartPractice}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-amber-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-amber-text)] transition-colors hover:bg-[var(--btn-amber-hover)] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>
                    স্মার্ট প্র্যাকটিস শুরু করো
                    {smartStatusLabel ? ` (${smartStatusLabel})` : ''}
                  </span>
                </button>
              )}
              {hasNextType && (
                <button
                  type="button"
                  onClick={onGoToNextType}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                >
                  <span>পরবর্তী টাইপে যাও</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => startSession(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>সব প্রশ্ন আবার প্র্যাকটিস</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                বন্ধ করো
              </button>
            </div>
          </div>
        ) : currentQuestion ? (
          <>
            {/* Question Progress + 37.5s Drift-Free Timer */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[0.8125rem] sm:text-xs font-medium text-[var(--text-secondary)] font-mono tabular-nums">
                  <span>
                    প্রশ্ন {toBnDigits(deckState.currentIndex + 1)}/{toBnDigits(deckState.deck.length)}
                  </span>
                  {deckState.wrongQueue.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--accent-terracotta)]">
                        রিভিশন কিউ: {toBnDigits(deckState.wrongQueue.length)}
                      </span>
                    </>
                  )}
                </div>

                {/* Live Per-Question Average Time + Stoppable Solve Timer */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    data-testid="practice-avg-time"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--accent-sage)] tabular-nums"
                    title="এই সেশনে প্রতি প্রশ্নে গড় সময়"
                  >
                    <Gauge className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      গড়:{' '}
                      {averageSolveSeconds !== null
                        ? `${formatBnDecimal(averageSolveSeconds, 1)} সে./প্রশ্ন`
                        : '—'}
                    </span>
                  </div>

                  <div
                    data-testid="practice-question-timer"
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      timerDisplay.isStopped
                        ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                        : timerDisplay.isOvertime
                        ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]'
                        : timerDisplay.isWarning
                        ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {timerDisplay.isStopped ? (
                      <PauseCircle className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
                    ) : (
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {timerDisplay.isStopped
                        ? `সময়: ${timerDisplay.label}`
                        : timerDisplay.label}
                    </span>
                  </div>
                </div>
              </div>

              {/* Slim Deck Progress Bar */}
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-sage)] transition-all duration-200"
                  style={{
                    width: `${Math.round(
                      ((deckState.currentIndex + (selectedIdx !== null ? 1 : 0)) /
                        Math.max(1, deckState.deck.length)) *
                        100
                    )}%`,
                  }}
                />
              </div>

              {/* Formula / Rule Label + Past-Year University Source Tag + Bookmark */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="text-[0.8125rem] sm:text-xs font-semibold text-[var(--accent-sage)]">
                  {isChem ? 'টপিক' : 'সূত্র'} #{toBnDigits(currentQuestion.formulaIndex + 1)} ·{' '}
                  <MathText text={currentQuestion.formulaLabel} />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {sourceBadges.length > 0 && (
                    <div
                      data-testid="question-source-tag"
                      className="inline-flex flex-wrap items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]"
                    >
                      <span>বিগত বছর:</span>
                      <span className="font-mono">{sourceBadges.join(' · ')}</span>
                    </div>
                  )}

                  {(() => {
                    const isSaved = bookmarkedSigs.has(currentQuestion.signature);
                    return (
                      <button
                        type="button"
                        data-testid="practice-bookmark-btn"
                        aria-pressed={isSaved}
                        onClick={handleToggleCurrentBookmark}
                        className={`inline-flex min-h-[28px] items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isSaved
                            ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Bookmark
                          className="h-3.5 w-3.5 shrink-0"
                          fill={isSaved ? 'currentColor' : 'none'}
                          aria-hidden="true"
                        />
                        <span>{isSaved ? 'বুকমার্কড' : 'বুকমার্ক'}</span>
                      </button>
                    );
                  })()}
                </div>
              </div>

              {/* Prompt */}
              <div className="mt-2 text-[1.125rem] sm:text-[17px] font-semibold leading-[1.68] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={parsedQuestion?.cleanPrompt ?? currentQuestion.prompt} />
              </div>

              {/* Options */}
              <div className="mt-4 space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedIdx !== null;
                  const isSelected = selectedIdx === idx;
                  const isRight = idx === currentQuestion.correctIndex;

                  let btnStyle =
                    'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-sage)] hover:bg-[var(--bg-hover)]';
                  if (isAnswered) {
                    if (isRight) {
                      btnStyle =
                        'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]';
                    } else if (isSelected && !isRight) {
                      btnStyle =
                        'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] text-[var(--text-primary)]';
                    } else {
                      btnStyle =
                        'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex min-h-[52px] sm:min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 sm:px-4 py-3 text-left text-[1rem] sm:text-[15.5px] leading-[1.55] transition-colors duration-150 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex h-7 w-7 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-[0.8125rem] sm:text-xs font-bold">
                          {OPTION_LETTERS_BN[idx] ?? toBnDigits(idx + 1)}
                        </span>
                        <span className="min-w-0 font-medium">
                          <MathText text={opt} />
                        </span>
                      </span>

                      {isAnswered && isRight && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--accent-sage)]">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>সঠিক</span>
                        </span>
                      )}
                      {isAnswered && isSelected && !isRight && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--accent-terracotta)]">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>ভুল</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Post-Answer 3-Part Crisp Explanation + Undo (Z) */}
              {selectedIdx !== null && (
                <div className="mt-4 space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-[0.9375rem] leading-[1.7] sm:text-sm sm:leading-normal">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-bold">
                      {selectedIdx === currentQuestion.correctIndex ? (
                        <span className="text-[var(--accent-sage)]">
                          ✓ সঠিক উত্তর! ({timerDisplay.label})
                        </span>
                      ) : (
                        <span className="text-[var(--accent-terracotta)]">
                          ✕ ভুল উত্তর ({timerDisplay.label}) — রিভিশন ও ভুলের খাতায় যুক্ত হয়েছে
                        </span>
                      )}
                    </div>

                    {!undoUsedForQuestion && undoSnapshot && (
                      <button
                        type="button"
                        onClick={handleUndo}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
                      >
                        <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>ভুল ক্লিক? আনডু (Z)</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-[var(--border-hairline)] pt-3 text-[var(--text-secondary)]">
                    <div>
                      <span className="font-semibold text-[var(--accent-sage)]">
                        ব্যবহৃত সূত্র/নিয়ম:{' '}
                      </span>
                      <MathText text={currentQuestion.explanation.formulaUsed} />
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--accent-amber)]">
                        কেন এটি সঠিক:{' '}
                      </span>
                      <MathText text={currentQuestion.explanation.whyThisValue} />
                    </div>
                    {currentQuestion.explanation.steps.length > 0 && (
                      <div>
                        <div className="font-semibold text-[var(--text-primary)]">
                          দ্রুত সলভ ধাপ:
                        </div>
                        <ol className="mt-1 list-decimal space-y-1 pl-5">
                          {currentQuestion.explanation.steps.map((step, i) => (
                            <li key={i}>
                              <MathText text={step} />
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3 pb-safe sm:px-5">
              <div className="hidden text-xs text-[var(--text-muted)] sm:block">
                শর্টকাট: ১–৪ উত্তর · B বুকমার্ক · Z আনডু · Enter পরবর্তী · Esc বন্ধ
              </div>

              <div className="ml-auto flex w-full sm:w-auto items-center justify-end gap-2">
                {selectedIdx === null ? (
                  <button
                    type="button"
                    onClick={handleSkipLater}
                    className="inline-flex min-h-[46px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2 text-[0.9375rem] sm:text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" aria-hidden="true" />
                    <span>পরে করো</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[46px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-[0.9375rem] sm:text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                  >
                    <span>
                      {deckState.currentIndex + 1 < deckState.deck.length
                        ? 'পরবর্তী প্রশ্ন'
                        : deckState.wrongQueue.length > 0
                        ? 'ভুলের রিভিশন শুরু করো'
                        : 'ফলাফল দেখো'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};
