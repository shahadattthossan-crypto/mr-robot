import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eraser,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  ChapterMeta,
  GeneratedQuestion,
  StudyTypeItem,
} from '../types';
import {
  formatBnSignedScore,
  formatCountdownMmSs,
  OPTION_LETTERS_BN,
  toBnDigits,
} from '../utils/bn';
import {
  buildMockTestQuestions,
  evaluateMockTest,
  MOCK_TEST_DURATION_SECONDS,
  MOCK_TEST_QUESTION_COUNT,
  type MockTestQuestionItem,
} from '../utils/quizEngine';
import {
  extractQuestionSourceTag,
  splitSourceTagItems,
} from '../utils/questionMeta';
import { playStudyCue } from '../utils/sound';
import { MathText } from './MathText';

interface MockTestModalProps {
  isOpen: boolean;
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  typeNumberById?: ReadonlyMap<number, number>;
  activeChapterId: string | null;
  getDeckForType: (typeId: number) => GeneratedQuestion[];
  soundEnabled: boolean;
  onRecordMockMistakes: (
    wrongItems: Array<{ question: GeneratedQuestion; selectedIndex: number }>
  ) => void;
  onJumpToWeakType: (chapterId: string, typeId: number) => void;
  onClose: () => void;
}

type MockPhase = 'setup' | 'running' | 'results';

export const MockTestModal: React.FC<MockTestModalProps> = ({
  isOpen,
  chapters,
  types,
  typeNumberById,
  activeChapterId,
  getDeckForType,
  soundEnabled,
  onRecordMockMistakes,
  onJumpToWeakType,
  onClose,
}) => {
  const [scope, setScope] = useState<'all' | 'active'>('all');
  const [phase, setPhase] = useState<MockPhase>('setup');
  const [items, setItems] = useState<MockTestQuestionItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [remainingSec, setRemainingSec] = useState(MOCK_TEST_DURATION_SECONDS);
  const [showReview, setShowReview] = useState(false);

  const endTimestampRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    setPhase('setup');
    setItems([]);
    setCurrentIdx(0);
    setAnswers({});
    setRemainingSec(MOCK_TEST_DURATION_SECONDS);
    setShowReview(false);
    submittedRef.current = false;
  }, [isOpen]);

  const submitExam = useCallback(
    (finalItems: MockTestQuestionItem[], finalAnswers: Record<number, number | null>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const wrongItems: Array<{ question: GeneratedQuestion; selectedIndex: number }> = [];
      finalItems.forEach((item, idx) => {
        const chosen = finalAnswers[idx];
        if (chosen !== null && chosen !== undefined && chosen !== item.question.correctIndex) {
          wrongItems.push({ question: item.question, selectedIndex: chosen });
        }
      });
      if (wrongItems.length > 0) {
        onRecordMockMistakes(wrongItems);
      }
      playStudyCue('complete', soundEnabled);
      setPhase('results');
    },
    [onRecordMockMistakes, soundEnabled]
  );

  // Drift-free 11-minute countdown (auto-submits at 00:00)
  useEffect(() => {
    if (!isOpen || phase !== 'running') return;
    const interval = window.setInterval(() => {
      const left = Math.ceil((endTimestampRef.current - Date.now()) / 1000);
      if (left <= 0) {
        setRemainingSec(0);
        window.clearInterval(interval);
        submitExam(items, answers);
      } else {
        setRemainingSec(left);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [isOpen, phase, items, answers, submitExam]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) ?? chapters[0] ?? null,
    [chapters, activeChapterId]
  );

  const startMockTest = () => {
    const built = buildMockTestQuestions({
      scope,
      activeChapterId: activeChapter?.id ?? null,
      chapters,
      types,
      getDeckForType,
      count: MOCK_TEST_QUESTION_COUNT,
    });
    if (built.length === 0) return;

    submittedRef.current = false;
    setItems(built);
    setCurrentIdx(0);
    setAnswers({});
    setShowReview(false);
    setRemainingSec(MOCK_TEST_DURATION_SECONDS);
    endTimestampRef.current = Date.now() + MOCK_TEST_DURATION_SECONDS * 1000;
    setPhase('running');
  };

  const results = useMemo(() => evaluateMockTest(items, answers), [items, answers]);

  if (!isOpen) return null;

  const currentItem = items[currentIdx];
  const currentParsed = currentItem ? extractQuestionSourceTag(currentItem.question) : null;
  const currentSourceBadges = splitSourceTagItems(currentParsed?.sourceTag ?? null);
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-mock-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="min-w-0">
            <h2 id="study-mock-title" className="text-base font-bold text-[var(--text-primary)]">
              মক টেস্ট (১৫ প্রশ্ন · ১১ মিনিট)
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              সঠিক +১ · ভুল −০.২৫ · স্কিপ ০ (JnU · JU · RU · GST · SUST · CU মানদণ্ড)
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {phase === 'running' && (
              <div
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-bold tabular-nums ${
                  remainingSec <= 60
                    ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]'
                    : 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{formatCountdownMmSs(remainingSec)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="মক টেস্ট বন্ধ করো"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Phase 1: Setup */}
        {phase === 'setup' && (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  পরীক্ষার পরিধি বাছাই করো
                </h3>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setScope('all')}
                    className={`rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                      scope === 'all'
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      সব অধ্যায় (সুষম বণ্টন)
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)]">
                      সব {toBnDigits(chapters.length)}টি অধ্যায় থেকে সমানুপাতিক ১৫টি ইউনিক প্রশ্ন
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={!activeChapter}
                    onClick={() => setScope('active')}
                    className={`rounded-lg border p-4 text-left transition-colors ${
                      !activeChapter
                        ? 'cursor-not-allowed border-[var(--border-hairline)] opacity-50'
                        : scope === 'active'
                        ? 'cursor-pointer border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                        : 'cursor-pointer border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <div className="text-sm font-bold text-[var(--text-primary)]">
                      শুধু বর্তমান অধ্যায়
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)]">
                      {activeChapter ? activeChapter.nameBn : 'কোনো অধ্যায় নেই'}
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-center text-xs tabular-nums">
                <div>
                  <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
                    ১৫টি
                  </div>
                  <div className="text-[var(--text-secondary)]">ইউনিক প্রশ্ন</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[var(--accent-sage)]">
                    ১১:০০
                  </div>
                  <div className="text-[var(--text-secondary)]">অটো-সাবমিট সময়</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[var(--accent-terracotta)]">
                    +১ / −০.২৫
                  </div>
                  <div className="text-[var(--text-secondary)]">নেগেটিভ মার্কিং</div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  disabled={chapters.length === 0 || types.length === 0}
                  onClick={startMockTest}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>মক টেস্ট শুরু করো</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Phase 2: Running */}
        {phase === 'running' && currentItem && (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Clickable 1-15 Question Navigator */}
              <div className="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="প্রশ্ন নেভিগেটর">
                {items.map((_, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[idx] !== null && answers[idx] !== undefined;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`প্রশ্ন ${toBnDigits(idx + 1)}`}
                      className={`h-8 w-8 rounded-md font-mono text-xs font-bold transition-colors tabular-nums cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : isAnswered
                          ? 'border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      {toBnDigits(idx + 1)}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span>{currentItem.chapterNameBn}</span>
                    <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                      টাইপ {toBnDigits(typeNumberById?.get(currentItem.question.typeId) ?? currentItem.question.typeId)}
                    </span>
                  </span>
                  {currentSourceBadges.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]">
                      <span>বিগত বছর:</span>
                      <span className="font-mono">{currentSourceBadges.join(' · ')}</span>
                    </span>
                  )}
                </div>
                <span className="font-mono tabular-nums">
                  উত্তর দেওয়া হয়েছে: {toBnDigits(answeredCount)}/{toBnDigits(items.length)}
                </span>
              </div>

              <div className="mt-2 text-[17px] font-semibold leading-relaxed text-[var(--text-primary)]">
                <span className="mr-1.5 font-mono text-[var(--accent-sage)]">
                  {toBnDigits(currentIdx + 1)}.
                </span>
                <MathText text={currentParsed?.cleanPrompt ?? currentItem.question.prompt} />
              </div>

              <div className="mt-4 space-y-2.5">
                {currentItem.question.options.map((opt, idx) => {
                  const isPicked = answers[currentIdx] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: idx }))}
                      className={`flex min-h-[48px] w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-[15.5px] transition-colors cursor-pointer ${
                        isPicked
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-bold ${
                          isPicked
                            ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {OPTION_LETTERS_BN[idx] ?? toBnDigits(idx + 1)}
                      </span>
                      <MathText text={opt} />
                    </button>
                  );
                })}
              </div>

              {answers[currentIdx] !== null && answers[currentIdx] !== undefined && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: null }))}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-terracotta)] cursor-pointer"
                  >
                    <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>উত্তর মুছে স্কিপ করো</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>আগেরটি</span>
                </button>
                <button
                  type="button"
                  disabled={currentIdx + 1 >= items.length}
                  onClick={() => setCurrentIdx((i) => Math.min(items.length - 1, i + 1))}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] disabled:opacity-40 cursor-pointer"
                >
                  <span>পরেরটি</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => submitExam(items, answers)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
              >
                <Flag className="h-4 w-4" aria-hidden="true" />
                <span>সাবমিট করো</span>
              </button>
            </div>
          </>
        )}

        {/* Phase 3: Results */}
        {phase === 'results' && (
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5 text-center">
              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                মক টেস্ট ফলাফল
              </div>
              <div className="mt-1 font-mono text-3xl font-bold tabular-nums text-[var(--accent-sage)]">
                {formatBnSignedScore(results.netScore)} / {toBnDigits(results.total)}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                <span className="text-[var(--accent-sage)]">
                  ✓ সঠিক: {toBnDigits(results.correct)}
                </span>
                <span className="text-[var(--accent-terracotta)]">
                  ✕ ভুল: {toBnDigits(results.wrong)} (−{toBnDigits(results.negativePenalty.toFixed(2))})
                </span>
                <span className="text-[var(--text-secondary)]">
                  − স্কিপ: {toBnDigits(results.skipped)}
                </span>
              </div>
            </div>

            {/* Per-chapter summary */}
            {results.chapterBreakdown.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  অধ্যায়ভিত্তিক সারসংক্ষেপ
                </h3>
                <div className="mt-2 space-y-2">
                  {results.chapterBreakdown.map((ch) => (
                    <div
                      key={ch.chapterId}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-semibold text-[var(--text-primary)]">
                        {ch.chapterNameBn}
                      </span>
                      <span className="font-mono text-xs tabular-nums flex items-center gap-3">
                        <span className="text-[var(--accent-sage)]">
                          ✓{toBnDigits(ch.correct)}
                        </span>
                        <span className="text-[var(--accent-terracotta)]">
                          ✕{toBnDigits(ch.wrong)}
                        </span>
                        <span className="text-[var(--text-muted)]">−{toBnDigits(ch.skipped)}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Weak Types 1-Click Jump */}
            {results.weakTypes.length > 0 ? (
              <div>
                <h3 className="text-sm font-bold text-[var(--accent-terracotta)]">
                  দুর্বল টাইপসমূহ (১-ক্লিক জাম্প)
                </h3>
                <div className="mt-2 space-y-2">
                  {results.weakTypes.map((wt) => (
                    <div
                      key={wt.typeId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-3.5 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent-terracotta)]">
                          <span className="rounded border border-[var(--accent-terracotta-border)] bg-[var(--bg-card)] px-1.5 py-0.5 tabular-nums">
                            টাইপ {toBnDigits(typeNumberById?.get(wt.typeId) ?? wt.typeId)}
                          </span>
                          <span>({toBnDigits(wt.wrongCount)} ভুল)</span>
                        </span>
                        <div className="truncate font-medium text-[var(--text-primary)]">
                          <MathText text={wt.typeTitle} />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToWeakType(wt.chapterId, wt.typeId)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-[var(--accent-terracotta)] px-3 py-1.5 text-xs font-semibold text-[#FAF7F0] hover:opacity-90 cursor-pointer"
                      >
                        <span>বিস্তারিত দেখো</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-4 py-3 text-sm font-semibold text-[var(--accent-sage)]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>অসাধারণ! কোনো ভুল উত্তর হয়নি।</span>
              </div>
            )}

            {/* Full Review Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowReview((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
              >
                {showReview ? (
                  <>
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                    <span>সম্পূর্ণ রিভিউ লুকাও</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>সব ১৫টি প্রশ্নের রিভিউ দেখো</span>
                  </>
                )}
              </button>

              {showReview && (
                <div className="mt-3 space-y-3">
                  {items.map((item, idx) => {
                    const picked = answers[idx];
                    const isCorrect = picked === item.question.correctIndex;
                    const isSkipped = picked === null || picked === undefined;
                    const parsed = extractQuestionSourceTag(item.question);
                    const tags = splitSourceTagItems(parsed.sourceTag);
                    return (
                      <div
                        key={item.question.signature}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-sm"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[var(--text-muted)]">
                              প্রশ্ন {toBnDigits(idx + 1)} · টাইপ {toBnDigits(typeNumberById?.get(item.question.typeId) ?? item.question.typeId)}
                            </span>
                            {tags.length > 0 && (
                              <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]">
                                {tags.join(' · ')}
                              </span>
                            )}
                          </div>
                          <span
                            className={`font-semibold ${
                              isSkipped
                                ? 'text-[var(--text-muted)]'
                                : isCorrect
                                ? 'text-[var(--accent-sage)]'
                                : 'text-[var(--accent-terracotta)]'
                            }`}
                          >
                            {isSkipped ? 'স্কিপ (০)' : isCorrect ? 'সঠিক (+১)' : 'ভুল (−০.২৫)'}
                          </span>
                        </div>
                        <p className="mt-1 font-semibold text-[var(--text-primary)]">
                          <MathText text={parsed.cleanPrompt} />
                        </p>
                        <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                          <div className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2.5 py-1.5 text-[var(--text-primary)]">
                            <span className="font-semibold text-[var(--accent-sage)]">সঠিক: </span>
                            <MathText text={item.question.options[item.question.correctIndex]} />
                          </div>
                          {!isSkipped && !isCorrect && (
                            <div className="rounded border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-2.5 py-1.5 text-[var(--text-primary)]">
                              <span className="font-semibold text-[var(--accent-terracotta)]">তোমার উত্তর: </span>
                              <MathText text={item.question.options[picked]} />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-[var(--border-hairline)] pt-4">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>নতুন মক টেস্ট</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
              >
                সম্পন্ন
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
