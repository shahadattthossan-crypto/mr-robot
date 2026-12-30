import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Infinity as InfinityIcon,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartProgressMap,
  SmartStage,
  StudyTypeItem,
} from '../types';
import { formatBnDecimal, OPTION_LETTERS_BN, toBnDigits } from '../utils/bn';
import { PRACTICE_TIME_LIMIT_SECONDS } from '../utils/quizEngine';
import { buildSmartBatch, getSmartTopicStatus } from '../utils/smartPractice';
import { playStudyCue } from '../utils/sound';
import { MathText } from './MathText';

interface SmartPracticeModalProps {
  isOpen: boolean;
  typeItem: StudyTypeItem | null;
  displayNumber?: number;
  patterns: readonly SmartPatternDef[];
  smartProgressMap: SmartProgressMap;
  soundEnabled: boolean;
  onRecordSmartAnswer: (
    typeId: number,
    question: GeneratedQuestion,
    selectedIndex: number,
    isCorrect: boolean,
    stage: SmartStage
  ) => void;
  onCompleteInfiniteRound: (typeId: number) => void;
  onClose: () => void;
}

const STAGE_LABEL: Record<SmartStage, string> = {
  core: 'ধাপ ১/৩: কোর কভারেজ (সব প্যাটার্ন)',
  mistakes: 'ধাপ ২/৩: ভুল সংশোধন (নতুন ভ্যারিয়েশন)',
  infinite: 'ধাপ ৩/৩: আনলিমিটেড ইনফিনিট প্র্যাকটিস',
};

export const SmartPracticeModal: React.FC<SmartPracticeModalProps> = ({
  isOpen,
  typeItem,
  displayNumber,
  patterns,
  smartProgressMap,
  soundEnabled,
  onRecordSmartAnswer,
  onCompleteInfiniteRound,
  onClose,
}) => {
  const [stage, setStage] = useState<SmartStage>('core');
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [batchCorrect, setBatchCorrect] = useState(0);
  const [batchWrong, setBatchWrong] = useState(0);
  const [transitionNotice, setTransitionNotice] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  const startTimestampRef = useRef<number>(Date.now());
  const timeoutCuePlayedRef = useRef<boolean>(false);
  const smartProgressRef = useRef(smartProgressMap);
  smartProgressRef.current = smartProgressMap;

  const launchStage = useCallback(
    (targetStage: SmartStage, notice: string | null = null) => {
      if (!typeItem || patterns.length === 0) return;
      const status = getSmartTopicStatus(patterns, smartProgressRef.current[typeItem.id]);
      const batch = buildSmartBatch(patterns, targetStage, status.normalized, 10);
      setStage(targetStage);
      setQuestions(batch);
      setCurrentIdx(0);
      setSelectedIdx(null);
      setBatchCorrect(0);
      setBatchWrong(0);
      setTransitionNotice(notice);
      setFinished(batch.length === 0);
      setElapsedMs(0);
      startTimestampRef.current = Date.now();
      timeoutCuePlayedRef.current = false;
    },
    [typeItem, patterns]
  );

  useEffect(() => {
    if (!isOpen || !typeItem || patterns.length === 0) {
      setQuestions([]);
      return;
    }
    const status = getSmartTopicStatus(patterns, smartProgressRef.current[typeItem.id]);
    const initialNotice =
      status.nextStage === 'mistakes'
        ? `আগের ${toBnDigits(status.mistakeCount)}টি ভুল প্যাটার্ন সংশোধন বাকি আছে — সবগুলো সঠিক করলেই টপিক কভার্ড হবে।`
        : null;
    launchStage(status.nextStage, initialNotice);
  }, [isOpen, typeItem?.id, patterns, launchStage]);

  const currentQuestion = !finished ? questions[currentIdx] ?? null : null;

  useEffect(() => {
    if (!isOpen || !currentQuestion || selectedIdx !== null) return;
    const interval = window.setInterval(() => {
      const nowElapsed = Date.now() - startTimestampRef.current;
      setElapsedMs(nowElapsed);
      if (!timeoutCuePlayedRef.current && nowElapsed >= PRACTICE_TIME_LIMIT_SECONDS * 1000) {
        timeoutCuePlayedRef.current = true;
        playStudyCue('timeout', soundEnabled);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [isOpen, currentQuestion, selectedIdx, soundEnabled]);

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!typeItem || !currentQuestion || selectedIdx !== null) return;
      setSelectedIdx(optIdx);
      setElapsedMs(Date.now() - startTimestampRef.current);

      const isRight = optIdx === currentQuestion.correctIndex;
      playStudyCue(isRight ? 'correct' : 'wrong', soundEnabled);
      if (isRight) setBatchCorrect((c) => c + 1);
      else setBatchWrong((w) => w + 1);

      onRecordSmartAnswer(typeItem.id, currentQuestion, optIdx, isRight, stage);
    },
    [typeItem, currentQuestion, selectedIdx, soundEnabled, onRecordSmartAnswer, stage]
  );

  const handleNext = useCallback(() => {
    if (!typeItem) return;

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setElapsedMs(0);
      startTimestampRef.current = Date.now();
      timeoutCuePlayedRef.current = false;
      return;
    }

    // End of batch -> evaluate next stage via live ref
    const latestStatus = getSmartTopicStatus(patterns, smartProgressRef.current[typeItem.id]);

    if ((stage === 'core' || stage === 'mistakes') && latestStatus.mistakeCount > 0) {
      launchStage(
        'mistakes',
        `${
          stage === 'core' ? 'ধাপ ১ সম্পন্ন! ' : ''
        }যে ${toBnDigits(latestStatus.mistakeCount)}টি প্যাটার্নে ভুল হয়েছে, সেগুলো নতুন ভ্যারিয়েশনে রিভিশন চালু হয়েছে।`
      );
      return;
    }

    if (stage === 'infinite') {
      onCompleteInfiniteRound(typeItem.id);
    }

    playStudyCue('complete', soundEnabled);
    setFinished(true);
  }, [typeItem, currentIdx, questions.length, patterns, stage, launchStage, onCompleteInfiniteRound, soundEnabled]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (finished || !currentQuestion) return;
      if (selectedIdx === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          e.preventDefault();
          handleSelectOption(idx);
        }
      } else if (e.key === 'Enter' && selectedIdx !== null) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, finished, currentQuestion, selectedIdx, handleSelectOption, handleNext, onClose]);

  const timerDisplay = useMemo(() => {
    const halfStepSec = Math.floor((elapsedMs / 1000) * 2) / 2;
    if (halfStepSec <= PRACTICE_TIME_LIMIT_SECONDS) {
      const remaining = Math.max(0, PRACTICE_TIME_LIMIT_SECONDS - halfStepSec);
      return {
        isOvertime: false,
        isWarning: remaining <= 10,
        label: `${formatBnDecimal(remaining, 1)} সে.`,
      };
    }
    const overtime = halfStepSec - PRACTICE_TIME_LIMIT_SECONDS;
    return {
      isOvertime: true,
      isWarning: false,
      label: `অতিরিক্ত +${formatBnDecimal(overtime, 1)} সে.`,
    };
  }, [elapsedMs]);

  if (!isOpen || !typeItem) return null;

  const liveStatus = getSmartTopicStatus(patterns, smartProgressMap[typeItem.id]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-black/65 p-0 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="smart-practice-title"
    >
      <div className="flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-2xl flex-col overflow-hidden rounded-none sm:rounded-xl border-0 sm:border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-2.5 sm:gap-3 border-b border-[var(--border-hairline)] px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 text-[0.8125rem] sm:text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--accent-amber)]">
                {STAGE_LABEL[stage]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[0.75rem] sm:text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                টাইপ {toBnDigits(displayNumber ?? typeItem.id)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {liveStatus.statusLabel}
              </span>
            </div>
            <h2
              id="smart-practice-title"
              className="mt-0.5 truncate text-base font-bold text-[var(--text-primary)]"
            >
              <MathText text={typeItem.title} />
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="স্মার্ট প্র্যাকটিস বন্ধ করো"
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Finished Celebration & Infinite Unlock */}
        {finished ? (
          <div className="flex-1 overflow-y-auto p-6 text-center sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <Trophy className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
              {stage === 'infinite'
                ? `ইনফিনিট রাউন্ড #${toBnDigits(liveStatus.infiniteRoundsCompleted)} সম্পন্ন!`
                : 'টপিক কভার্ড ✓ — সব কোর প্যাটার্ন কমপ্লিট!'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              এই রাউন্ডে সঠিক {toBnDigits(batchCorrect)}টি · ভুল {toBnDigits(batchWrong)}টি।
              {liveStatus.topicCovered
                ? ' এখন তুমি চাইলে আনলিমিটেড নতুন জেনারেটেড প্রশ্ন প্র্যাকটিস করতে পারো!'
                : ''}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => launchStage('infinite', null)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-amber-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-amber-text)] transition-colors hover:bg-[var(--btn-amber-hover)] cursor-pointer"
              >
                <InfinityIcon className="h-4 w-4" aria-hidden="true" />
                <span>আনলিমিটেড প্র্যাকটিস (১০ প্রশ্ন)</span>
              </button>
              <button
                type="button"
                onClick={() => launchStage('core', null)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>কোর রাউন্ড রিপিট</span>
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
            <div className="flex-1 overflow-y-auto px-3.5 py-4 sm:px-6 sm:py-5">
              {transitionNotice && (
                <div className="mb-4 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--accent-amber)]">
                  {transitionNotice}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[var(--text-secondary)]">
                  <span>
                    প্রশ্ন {toBnDigits(currentIdx + 1)}/{toBnDigits(questions.length)}
                  </span>
                  {currentQuestion.patternLabel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans font-semibold text-[var(--accent-sage)]">
                        <MathText text={currentQuestion.patternLabel} />
                      </span>
                    </>
                  )}
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums ${
                    timerDisplay.isOvertime
                      ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]'
                      : timerDisplay.isWarning
                      ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{timerDisplay.label}</span>
                </div>
              </div>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-amber)] transition-all duration-200"
                  style={{
                    width: `${Math.round(
                      ((currentIdx + (selectedIdx !== null ? 1 : 0)) / Math.max(1, questions.length)) *
                        100
                    )}%`,
                  }}
                />
              </div>

              <div className="mt-4 text-[1.125rem] sm:text-[17px] font-semibold leading-[1.68] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={currentQuestion.prompt} />
              </div>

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
                      className={`flex min-h-[52px] sm:min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 sm:px-4 py-3 text-left text-[1rem] sm:text-[15.5px] leading-[1.55] transition-colors ${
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

              {selectedIdx !== null && (
                <div className="mt-4 space-y-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-[0.9375rem] leading-[1.7] sm:text-sm sm:leading-normal">
                  <div className="font-bold">
                    {selectedIdx === currentQuestion.correctIndex ? (
                      <span className="text-[var(--accent-sage)]">
                        ✓ সঠিক! এই প্যাটার্নটি কভার হয়েছে
                      </span>
                    ) : (
                      <span className="text-[var(--accent-terracotta)]">
                        ✕ ভুল — ধাপ ২-এ নতুন ভ্যারিয়েশনে আবার প্র্যাকটিস করানো হবে
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-[var(--text-secondary)]">
                    <div>
                      <strong className="text-[var(--accent-sage)]">ব্যবহৃত সূত্র/নিয়ম: </strong>
                      <MathText text={currentQuestion.explanation.formulaUsed} />
                    </div>
                    <div>
                      <strong className="text-[var(--accent-amber)]">কেন এটি সঠিক: </strong>
                      <MathText text={currentQuestion.explanation.whyThisValue} />
                    </div>
                    {currentQuestion.explanation.steps.length > 0 && (
                      <ol className="list-decimal space-y-1 pl-5">
                        {currentQuestion.explanation.steps.map((s, i) => (
                          <li key={i}>
                            <MathText text={s} />
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3 pb-safe sm:px-5">
              <div className="hidden text-xs text-[var(--text-muted)] sm:block">
                শর্টকাট: ১–৪ উত্তর · Enter পরবর্তী · Esc বন্ধ
              </div>
              <div className="ml-auto w-full sm:w-auto">
                {selectedIdx !== null && (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex min-h-[46px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-[0.9375rem] sm:text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4 hidden" aria-hidden="true" />
                    <span>
                      {currentIdx + 1 < questions.length ? 'পরবর্তী প্রশ্ন' : 'রাউন্ড শেষ করো'}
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
