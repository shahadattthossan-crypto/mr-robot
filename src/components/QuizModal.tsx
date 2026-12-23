import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Infinity as InfinityIcon,
  RefreshCw,
  RotateCcw,
  Target,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type {
  MasterType,
  QuizMode,
  QuizQuestion,
  SmartStage,
  TypeProgress,
} from '../types/chemistry';
import {
  calculateAdmissionScore,
  CORRECT_SCORE,
  formatTimerState,
  WRONG_PENALTY,
} from '../utils/quizEngine';
import { getSmartTopicStatus, toBanglaDigits } from '../utils/smartPractice';
import type { SmartAnswerContext } from '../utils/storage';

interface QuizModalProps {
  isOpen: boolean;
  type: MasterType | null;
  mode: QuizMode;
  smartStage?: SmartStage;
  transitionNotice?: string | null;
  questions: QuizQuestion[];
  typeProgress?: TypeProgress;
  onAnswerRecorded: (
    typeId: string,
    questionId: string,
    isCorrect: boolean,
    isStatic: boolean,
    smartCtx?: SmartAnswerContext
  ) => void;
  onFinishSmartBatch: (type: MasterType, completedStage: SmartStage) => boolean;
  onStartInfiniteMode: (type: MasterType) => void;
  onRestartStatic: (type: MasterType) => void;
  onStartSmartPractice?: (type: MasterType) => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['ক', 'খ', 'গ', 'ঘ'] as const;

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  type,
  mode,
  smartStage = 'core',
  transitionNotice,
  questions,
  typeProgress,
  onAnswerRecorded,
  onFinishSmartBatch,
  onStartInfiniteMode,
  onRestartStatic,
  onStartSmartPractice,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWrong, setSessionWrong] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Reset session whenever a new question batch or stage loads
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setElapsedSeconds(0);
    setSessionCorrect(0);
    setSessionWrong(0);
    setIsFinished(false);
  }, [questions, type, mode, smartStage, isOpen]);

  // 30-second countdown -> overtime counter (NO auto-reveal!)
  useEffect(() => {
    if (!isOpen || isFinished || selectedOption !== null || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, isFinished, selectedOption, questions.length, currentIndex]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !type || questions.length === 0) return null;

  const safeIndex = currentIndex < questions.length ? currentIndex : 0;
  const currentQ = questions[safeIndex];
  const timerState = formatTimerState(elapsedSeconds);
  const summary = calculateAdmissionScore(sessionCorrect, sessionWrong, 0);
  const isAgri = type.trackId === 'agri';
  const isSmart = mode === 'smart';
  const smartStatus = isSmart ? getSmartTopicStatus(type.generatorKey, typeProgress) : null;

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
    } else {
      setSessionWrong((w) => w + 1);
    }
    onAnswerRecorded(
      type.id,
      currentQ.id,
      isCorrect,
      mode === 'static',
      isSmart
        ? {
            stage: smartStage,
            patternId: currentQ.patternId,
            generatorKey: type.generatorKey,
          }
        : undefined
    );
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setElapsedSeconds(0);
    } else if (isSmart) {
      // Returns true if automatically transitioning into Stage 2 (Mistake Fix)
      const transitioned = onFinishSmartBatch(type, smartStage);
      if (!transitioned) {
        setIsFinished(true);
      }
    } else {
      setIsFinished(true);
    }
  };

  const formattedSessionNet =
    summary.netScore >= 0 ? `+${summary.netScore.toFixed(2)}` : summary.netScore.toFixed(2);

  // Stage badge & progress calculations for Smart Mastery mode
  let stageBadgeText = '';
  let stageAccentClass = 'text-[var(--accent-sage)]';
  let progressBarColor = 'bg-[var(--accent-sage)]';
  let progressPercent = ((currentIndex + 1) / questions.length) * 100;

  if (isSmart && smartStatus) {
    if (smartStage === 'core') {
      stageBadgeText = `ধাপ ১/৩: কোর কভারেজ (${toBanglaDigits(smartStatus.attemptedCoreCount)}/${toBanglaDigits(smartStatus.totalCoreCount)}টি ইউনিক টাইপ সম্পন্ন)`;
      stageAccentClass = 'text-[var(--accent-amber)]';
      progressBarColor = 'bg-[var(--accent-amber)]';
      progressPercent =
        smartStatus.totalCoreCount > 0
          ? Math.max(
              5,
              Math.round((smartStatus.attemptedCoreCount / smartStatus.totalCoreCount) * 100)
            )
          : 0;
    } else if (smartStage === 'mistakes') {
      const answeredInBatch = currentIndex + (selectedOption !== null ? 1 : 0);
      stageBadgeText = `ধাপ ২/৩: ভুল সংশোধন (বাকি ${toBanglaDigits(smartStatus.mistakeCount)}টি ভুল প্যাটার্ন)`;
      stageAccentClass = 'text-[var(--accent-terracotta)]';
      progressBarColor = 'bg-[var(--accent-terracotta)]';
      progressPercent = Math.max(
        8,
        Math.round((answeredInBatch / Math.max(1, questions.length)) * 100)
      );
    } else {
      stageBadgeText = 'ধাপ ৩/৩: অসীম প্র্যাকটিস · টপিক কভার্ড ✓';
      stageAccentClass = 'text-[var(--accent-sage)]';
      progressBarColor = 'bg-[var(--accent-sage)]';
      progressPercent = Math.round(
        ((currentIndex + (selectedOption !== null ? 1 : 0)) / Math.max(1, questions.length)) * 100
      );
    }
  }

  const isLastQuestion = currentIndex + 1 === questions.length;
  const willAutoStartMistakes =
    isSmart &&
    isLastQuestion &&
    selectedOption !== null &&
    (smartStage === 'core' || smartStage === 'mistakes') &&
    (smartStatus?.mistakeCount ?? 0) > 0;

  let nextButtonLabel = 'পরবর্তী প্রশ্ন';
  if (isLastQuestion) {
    if (willAutoStartMistakes && smartStatus) {
      nextButtonLabel =
        smartStage === 'core'
          ? `ভুল সংশোধন শুরু করো (${toBanglaDigits(smartStatus.mistakeCount)}টি ভুল)`
          : `বাকি ভুল সংশোধন করো (${toBanglaDigits(smartStatus.mistakeCount)}টি)`;
    } else {
      nextButtonLabel = 'ফলাফল দেখো';
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/85 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)]">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[var(--text-secondary)]">
              <span className={`inline-flex items-center gap-1 font-semibold ${stageAccentClass}`}>
                {isSmart ? (
                  smartStage === 'core' ? (
                    <>
                      <Target className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isAgri ? 'Agri স্মার্ট প্র্যাকটিস' : 'স্মার্ট প্র্যাকটিস'}
                      </span>
                    </>
                  ) : smartStage === 'mistakes' ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>ভুল সংশোধন রাউন্ড</span>
                    </>
                  ) : (
                    <>
                      <InfinityIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {isAgri ? 'Agri অসীম প্র্যাকটিস' : 'অসীম প্র্যাকটিস'}
                      </span>
                    </>
                  )
                ) : (
                  <>
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isAgri
                        ? 'Cluster Agri · BAU · SAU প্রশ্নব্যাংক'
                        : 'JU · CU · RU · GST · JnU প্রশ্নব্যাংক'}
                    </span>
                  </>
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                সঠিক +{CORRECT_SCORE.toFixed(2)} / ভুল -{WRONG_PENALTY.toFixed(2)}
              </span>
            </div>
            <h2
              id="quiz-modal-title"
              className="mt-0.5 truncate text-[16px] font-bold text-[var(--text-primary)]"
            >
              টাইপ {type.typeNumber}: {type.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="কুইজ বন্ধ করুন"
            className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {!isFinished ? (
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {/* Smart Mastery Stage Banner */}
            {isSmart && smartStatus && (
              <div
                className={`mb-4 rounded-lg border px-3.5 py-2.5 ${
                  smartStage === 'mistakes'
                    ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)]'
                    : smartStage === 'infinite'
                    ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)]'
                    : 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                  <span className={`inline-flex items-center gap-1.5 ${stageAccentClass}`}>
                    {smartStage === 'core' && <Target className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    {smartStage === 'mistakes' && (
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {smartStage === 'infinite' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{stageBadgeText}</span>
                  </span>
                  <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                    {smartStage === 'core'
                      ? `এই সেটে ${toBanglaDigits(currentIndex + 1)}/${toBanglaDigits(questions.length)}`
                      : smartStage === 'mistakes'
                      ? `ভুল ${toBanglaDigits(currentIndex + 1)}/${toBanglaDigits(questions.length)}`
                      : `প্রশ্ন ${toBanglaDigits(currentIndex + 1)}/${toBanglaDigits(questions.length)}`}
                  </span>
                </div>

                {transitionNotice && currentIndex === 0 && (
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-terracotta)]" aria-hidden="true" />
                    <span>{transitionNotice}</span>
                  </p>
                )}
              </div>
            )}

            {/* Progress & 30s Timer Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm tabular-nums">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span>
                  প্রশ্ন <strong className="text-[var(--text-primary)]">{currentIndex + 1}</strong> /{' '}
                  {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  নেট:{' '}
                  <strong
                    className={
                      summary.netScore < 0
                        ? 'text-[var(--accent-terracotta)]'
                        : 'text-[var(--accent-sage)]'
                    }
                  >
                    {formattedSessionNet}
                  </strong>
                </span>
              </div>

              <div
                className={`inline-flex items-center gap-1.5 font-chem text-sm font-semibold ${
                  timerState.isOvertime
                    ? 'text-[var(--accent-terracotta)]'
                    : timerState.secondsValue <= 10
                    ? 'text-[var(--accent-amber)]'
                    : 'text-[var(--text-secondary)]'
                }`}
                aria-label="প্রশ্নের সময়"
              >
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{timerState.label}</span>
              </div>
            </div>

            {/* Stage Progress Bar */}
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className={`h-full rounded-full transition-all duration-200 ${progressBarColor}`}
                style={{ width: `${Math.min(100, progressPercent)}%` }}
              />
            </div>

            {/* Source & Unique Sub-Pattern Metadata */}
            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
              {!isSmart ? (
                <span className="font-semibold text-[var(--accent-sage)]">
                  বিগত পরীক্ষার উৎস (ACS QB): {currentQ.sourceTag}
                </span>
              ) : (
                <span>উৎস: {currentQ.sourceTag}</span>
              )}
              {currentQ.patternLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--text-secondary)]">
                    ইউনিক প্যাটার্ন: {currentQ.patternLabel}
                  </span>
                </>
              )}
            </div>

            {/* Question Stem + Inline Exam Source Tag for Static Question Bank */}
            <p className="mt-1.5 text-[18px] font-semibold leading-[1.72] text-[var(--text-primary)] sm:text-[19px]">
              <span>{currentQ.question}</span>
              {!isSmart && currentQ.sourceTag && (
                <span
                  data-testid="question-exam-tag"
                  className="ml-2 inline-block align-baseline font-chem text-[13.5px] font-semibold tracking-tight text-[var(--accent-amber)] sm:text-[14.5px]"
                >
                  [{currentQ.sourceTag}]
                </span>
              )}
            </p>

            {/* 4 Unique Options */}
            <div className="mt-5 space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isAnswered = selectedOption !== null;
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQ.correctIndex;

                let stateClasses =
                  'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]';

                if (isAnswered) {
                  if (isCorrectOpt) {
                    stateClasses =
                      'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]';
                  } else if (isSelected && !isCorrectOpt) {
                    stateClasses =
                      'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] text-[var(--text-primary)]';
                  } else {
                    stateClasses =
                      'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 text-[var(--text-muted)]';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[16.5px] leading-[1.6] transition-colors duration-150 ${stateClasses} ${
                      isAnswered ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-card)] text-xs font-bold text-[var(--text-secondary)]">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span>{opt}</span>
                    </span>

                    {isAnswered && isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-sage)] shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        সঠিক
                      </span>
                    )}
                    {isAnswered && isSelected && !isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-terracotta)] shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        ভুল (-0.25)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation + Shortcut Box after answering */}
            {selectedOption !== null && (
              <div className="mt-5 space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                  {selectedOption === currentQ.correctIndex ? (
                    <span className="text-[var(--accent-sage)]">
                      ✓ সঠিক উত্তর! (+1.00 নম্বর)
                    </span>
                  ) : (
                    <span className="text-[var(--accent-terracotta)]">
                      ✕ ভুল উত্তর (−0.25 নম্বর) — সঠিক উত্তর: {OPTION_LETTERS[currentQ.correctIndex]}
                    </span>
                  )}

                  {isSmart && selectedOption !== currentQ.correctIndex && smartStage !== 'infinite' && (
                    <span className="text-xs font-semibold text-[var(--accent-terracotta)]">
                      ভুল সংশোধন তালিকায় যুক্ত হয়েছে
                    </span>
                  )}
                </div>

                <p className="text-[16px] leading-[1.75] text-[var(--text-primary)]">
                  <strong className="font-semibold text-[var(--text-secondary)]">ব্যাখ্যা: </strong>
                  {currentQ.explanation}
                </p>

                <div className="flex items-start gap-2 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3.5 py-2.5 text-[15.5px] leading-[1.7] text-[var(--text-primary)]">
                  <Zap
                    className="mt-1 h-4 w-4 text-[var(--accent-sage)] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[var(--accent-sage)]">শর্টকাট: </strong>
                    {currentQ.shortcutTrick}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Summary View */
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
            {isSmart && smartStatus?.topicCovered ? (
              <div className="rounded-xl border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] p-5 text-center">
                <div className="inline-flex items-center gap-2 text-base font-bold text-[var(--accent-sage)]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>টপিক কভার্ড ✓</span>
                </div>
                <p className="mx-auto mt-2 max-w-lg text-[15.5px] leading-[1.7] text-[var(--text-primary)]">
                  {smartStage === 'infinite'
                    ? 'অতিরিক্ত ১০টি ইনফিনিট প্র্যাকটিস সম্পন্ন হয়েছে! চাইলে আরও নতুন ১০টি নিয়ে চালিয়ে যেতে পারো।'
                    : `এই টপিকের সব ${toBanglaDigits(smartStatus.totalCoreCount)}টি ইউনিক প্যাটার্ন, সূত্র ও ফাঁদ ১০০% কভার হয়েছে! চাইলে এখনই নিশ্চিন্তে থামতে পারো অথবা অতিরিক্ত অনুশীলনের জন্য ইনফিনিট প্র্যাকটিস চালু করতে পারো।`}
                </p>
              </div>
            ) : null}

            <div className="mt-5 text-center">
              <div className="text-sm font-medium text-[var(--text-secondary)]">
                {isSmart
                  ? smartStage === 'infinite'
                    ? 'ধাপ ৩/৩: অসীম প্র্যাকটিস সম্পন্ন'
                    : 'স্মার্ট মাস্টারি সম্পন্ন হয়েছে'
                  : 'প্র্যাকটিস সম্পন্ন হয়েছে'}
              </div>
              <h3 className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
                নেট স্কোর:{' '}
                <span
                  className={`tabular-nums ${
                    summary.netScore < 0
                      ? 'text-[var(--accent-terracotta)]'
                      : 'text-[var(--accent-sage)]'
                  }`}
                >
                  {formattedSessionNet}
                </span>{' '}
                / {questions.length}
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center tabular-nums">
              <div className="rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-sage)]">{summary.correct}</div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">সঠিক (+1.00)</div>
              </div>
              <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-terracotta)]">
                  {summary.wrong}
                </div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">ভুল (−0.25)</div>
              </div>
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4">
                <div className="text-2xl font-bold text-[var(--accent-amber)]">
                  {summary.accuracyPercent}%
                </div>
                <div className="mt-1 text-sm text-[var(--text-secondary)]">সঠিকতার হার</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              {isSmart ? (
                smartStatus?.topicCovered ? (
                  <button
                    type="button"
                    onClick={() => onStartInfiniteMode(type)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--btn-amber-bg)] px-5 py-2.5 text-[15.5px] font-semibold text-[var(--btn-amber-text)] transition-colors hover:bg-[var(--btn-amber-hover)] cursor-pointer"
                  >
                    <InfinityIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>ইনফিনিট প্র্যাকটিস চালু করো (আরও নতুন ১০টি)</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartSmartPractice?.(type)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--btn-amber-bg)] px-5 py-2.5 text-[15.5px] font-semibold text-[var(--btn-amber-text)] transition-colors hover:bg-[var(--btn-amber-hover)] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>বাকি ধাপ চালিয়ে যাও</span>
                  </button>
                )
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onRestartStatic(type)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[15.5px] font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>আবার প্র্যাকটিস করো</span>
                  </button>
                  {type.hasDynamicGenerator && onStartSmartPractice && (
                    <button
                      type="button"
                      onClick={() => onStartSmartPractice(type)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-5 py-2.5 text-[15.5px] font-semibold text-[var(--accent-amber)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
                    >
                      <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>স্মার্ট প্র্যাকটিস শুরু করো</span>
                    </button>
                  )}
                </>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-2.5 text-[15.5px] font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                নোটে ফিরে যাও
              </button>
            </div>
          </div>
        )}

        {/* Footer Action Bar */}
        {!isFinished && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3.5 sm:px-6">
            <span className="text-sm text-[var(--text-secondary)]">
              {selectedOption === null
                ? 'সঠিক অপশনটি বেছে নাও (সময় শেষ হলেও অটো-রিভিল হবে না)'
                : willAutoStartMistakes
                ? 'কোর রাউন্ডে ভুল ছিল — এখন ভুল সংশোধন রাউন্ড চালু হবে'
                : 'ব্যাখ্যা পড়ে পরবর্তী প্রশ্নে যাও'}
            </span>

            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleNext}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedOption === null
                  ? 'bg-[var(--bg-hover)] text-[var(--text-muted)] cursor-not-allowed'
                  : willAutoStartMistakes
                  ? 'bg-[var(--accent-terracotta)] text-[#181715] hover:opacity-90 cursor-pointer'
                  : 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer'
              }`}
            >
              <span>{nextButtonLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
