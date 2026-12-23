import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  NotebookPen,
  Play,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import type { MistakeRecord, StudyTypeItem } from '../types';
import { OPTION_LETTERS_BN, toBnDigits } from '../utils/bn';
import {
  extractQuestionSourceTag,
  splitSourceTagItems,
} from '../utils/questionMeta';
import { playStudyCue } from '../utils/sound';
import { MathText } from './MathText';

interface MistakeNotebookModalProps {
  isOpen: boolean;
  mistakes: MistakeRecord[];
  typesById: Map<number, StudyTypeItem>;
  typeNumberById?: ReadonlyMap<number, number>;
  soundEnabled: boolean;
  onDeleteOne: (signature: string) => void;
  onClearAll: () => void;
  onRepracticeCorrect: (record: MistakeRecord) => void;
  onJumpToType: (chapterId: string, typeId: number) => void;
  onClose: () => void;
}

export const MistakeNotebookModal: React.FC<MistakeNotebookModalProps> = ({
  isOpen,
  mistakes,
  typesById,
  typeNumberById,
  soundEnabled,
  onDeleteOne,
  onClearAll,
  onRepracticeCorrect,
  onJumpToType,
  onClose,
}) => {
  const [expandedSig, setExpandedSig] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Built-in Re-Practice Mode state
  const [repracticeActive, setRepracticeActive] = useState(false);
  const [repracticeQueue, setRepracticeQueue] = useState<MistakeRecord[]>([]);
  const [repracticeIdx, setRepracticeIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [clearedInSession, setClearedInSession] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClearAll(false);
      setRepracticeActive(false);
      setPickedIdx(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const startRepractice = () => {
    if (mistakes.length === 0) return;
    setRepracticeQueue([...mistakes]);
    setRepracticeIdx(0);
    setPickedIdx(null);
    setClearedInSession(0);
    setRepracticeActive(true);
  };

  const currentRepractice = repracticeQueue[repracticeIdx] ?? null;

  const handleRepracticeAnswer = (optIdx: number) => {
    if (!currentRepractice || pickedIdx !== null) return;
    setPickedIdx(optIdx);
    const isRight = optIdx === currentRepractice.question.correctIndex;
    playStudyCue(isRight ? 'correct' : 'wrong', soundEnabled);
    if (isRight) {
      setClearedInSession((c) => c + 1);
      onRepracticeCorrect(currentRepractice);
    }
  };

  const handleNextRepractice = () => {
    if (repracticeIdx + 1 < repracticeQueue.length) {
      setRepracticeIdx((i) => i + 1);
      setPickedIdx(null);
    } else {
      playStudyCue('complete', soundEnabled);
      setRepracticeActive(false);
      setPickedIdx(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-mistakes-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-5 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <NotebookPen className="h-5 w-5 shrink-0 text-[var(--accent-terracotta)]" aria-hidden="true" />
            <div className="min-w-0">
              <h2 id="study-mistakes-title" className="text-base font-bold text-[var(--text-primary)]">
                ভুলের খাতা ({toBnDigits(mistakes.length)}টি সংরক্ষিত)
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                ভুলগুলো স্বয়ংক্রিয়ভাবে জমা হয় · রি-প্র্যাকটিসে সঠিক করলে নিজে থেকেই মুছে যাবে
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ভুলের খাতা বন্ধ করো"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Built-in Re-Practice Mode */}
        {repracticeActive && currentRepractice ? (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)] font-mono tabular-nums">
              <span className="font-semibold text-[var(--accent-sage)]">
                রি-প্র্যাকটিস: {toBnDigits(repracticeIdx + 1)}/{toBnDigits(repracticeQueue.length)}
              </span>
              <span>সংশোধিত: {toBnDigits(clearedInSession)}</span>
            </div>

            {(() => {
              const parsed = extractQuestionSourceTag(currentRepractice.question);
              const tags = splitSourceTagItems(parsed.sourceTag);
              return (
                <>
                  {tags.length > 0 && (
                    <div className="mt-2.5 inline-flex items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]">
                      <span>বিগত বছর:</span>
                      <span className="font-mono">{tags.join(' · ')}</span>
                    </div>
                  )}
                  <div className="mt-2 text-[17px] font-semibold leading-relaxed text-[var(--text-primary)]">
                    <MathText text={parsed.cleanPrompt} />
                  </div>
                </>
              );
            })()}

            <div className="mt-4 space-y-2.5">
              {currentRepractice.question.options.map((opt, idx) => {
                const answered = pickedIdx !== null;
                const isSelected = pickedIdx === idx;
                const isRight = idx === currentRepractice.question.correctIndex;
                let cls =
                  'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]';
                if (answered) {
                  if (isRight) {
                    cls =
                      'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]';
                  } else if (isSelected && !isRight) {
                    cls =
                      'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] text-[var(--text-primary)]';
                  } else {
                    cls =
                      'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50 text-[var(--text-muted)] opacity-75';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={answered}
                    onClick={() => handleRepracticeAnswer(idx)}
                    className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[15.5px] transition-colors ${
                      answered ? 'cursor-default' : 'cursor-pointer'
                    } ${cls}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                        {OPTION_LETTERS_BN[idx] ?? toBnDigits(idx + 1)}
                      </span>
                      <MathText text={opt} />
                    </span>
                    {answered && isRight && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                    )}
                    {answered && isSelected && !isRight && (
                      <XCircle className="h-4 w-4 shrink-0 text-[var(--accent-terracotta)]" />
                    )}
                  </button>
                );
              })}
            </div>

            {pickedIdx !== null && (
              <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-sm">
                <div className="font-semibold">
                  {pickedIdx === currentRepractice.question.correctIndex ? (
                    <span className="text-[var(--accent-sage)]">
                      ✓ দারুণ! ভুলের খাতা থেকে স্বয়ংক্রিয়ভাবে মুছে গেছে।
                    </span>
                  ) : (
                    <span className="text-[var(--accent-terracotta)]">
                      ✕ এখনো ভুল হয়েছে — ব্যাখ্যা দেখে আরেকবার মনে রাখো।
                    </span>
                  )}
                </div>
                <div className="mt-2 text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">সূত্র/নিয়ম: </span>
                  <MathText text={currentRepractice.question.explanation.formulaUsed} />
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setRepracticeActive(false)}
                className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                তালিকায় ফেরো
              </button>
              {pickedIdx !== null && (
                <button
                  type="button"
                  onClick={handleNextRepractice}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                >
                  <span>
                    {repracticeIdx + 1 < repracticeQueue.length ? 'পরবর্তী ভুল' : 'রি-প্র্যাকটিস শেষ'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Action Bar */}
            {mistakes.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3">
                <button
                  type="button"
                  onClick={startRepractice}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-1.5 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>সব ভুল রি-প্র্যাকটিস করো ({toBnDigits(mistakes.length)})</span>
                </button>

                {!confirmClearAll ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:opacity-90 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>সব মুছো</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll();
                        setConfirmClearAll(false);
                      }}
                      className="min-h-[36px] rounded-lg bg-[var(--accent-terracotta)] px-3 py-1.5 text-xs font-semibold text-[#FAF7F0] hover:opacity-90 cursor-pointer"
                    >
                      নিশ্চিত সব মুছবে?
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearAll(false)}
                      className="min-h-[36px] rounded-lg border border-[var(--border-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
                    >
                      বাতিল
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {mistakes.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-8 text-center">
                  <div className="text-base font-bold text-[var(--text-primary)]">
                    কোনো ভুল জমা নেই
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    প্র্যাকটিস, স্মার্ট প্র্যাকটিস বা মক টেস্টে কোনো প্রশ্ন ভুল হলে সেটি এখানে স্বয়ংক্রিয়ভাবে জমা হবে।
                  </p>
                </div>
              ) : (
                mistakes.map((rec) => {
                  const typeMeta = typesById.get(rec.typeId);
                  const isOpenExp = expandedSig === rec.signature;
                  const parsed = extractQuestionSourceTag(rec.question);
                  const tags = splitSourceTagItems(parsed.sourceTag);
                  return (
                    <article
                      key={rec.signature}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[var(--accent-sage)]">
                            <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 text-[11px] font-bold tabular-nums">
                              টাইপ {toBnDigits(typeNumberById?.get(rec.typeId) ?? rec.typeId)}
                            </span>
                            <MathText text={rec.question.formulaLabel} />
                          </span>
                          {tags.length > 0 && (
                            <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]">
                              {tags.join(' · ')}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {typeMeta && (
                            <button
                              type="button"
                              onClick={() => onJumpToType(typeMeta.chapterId, typeMeta.id)}
                              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-amber)] hover:underline cursor-pointer"
                            >
                              <span>টাইপটি দেখো</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onDeleteOne(rec.signature)}
                            aria-label="এই ভুলটি মুছে ফেলো"
                            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--accent-terracotta-soft)] hover:text-[var(--accent-terracotta)] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="mt-2 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                        <MathText text={parsed.cleanPrompt} />
                      </p>

                      {/* Side-by-side wrong vs correct */}
                      <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                        <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-3 py-2 text-[var(--text-primary)]">
                          <span className="font-bold text-[var(--accent-terracotta)]">তোমার ভুল উত্তর: </span>
                          <MathText text={rec.question.options[rec.selectedIndex] ?? '—'} />
                        </div>
                        <div className="rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 py-2 text-[var(--text-primary)]">
                          <span className="font-bold text-[var(--accent-sage)]">সঠিক উত্তর: </span>
                          <MathText text={rec.question.options[rec.question.correctIndex] ?? '—'} />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedSig(isOpenExp ? null : rec.signature)}
                        aria-expanded={isOpenExp}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-sage)] cursor-pointer"
                      >
                        <span>ব্যাখ্যা {isOpenExp ? 'লুকাও' : 'দেখো'}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            isOpenExp ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpenExp && (
                        <div className="mt-2 space-y-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <div>
                            <strong className="text-[var(--text-primary)]">সূত্র/নিয়ম: </strong>
                            <MathText text={rec.question.explanation.formulaUsed} />
                          </div>
                          <div>
                            <strong className="text-[var(--text-primary)]">কেন এটি সঠিক: </strong>
                            <MathText text={rec.question.explanation.whyThisValue} />
                          </div>
                          {rec.question.explanation.steps.length > 0 && (
                            <ol className="list-decimal space-y-0.5 pl-4">
                              {rec.question.explanation.steps.map((s, i) => (
                                <li key={i}>
                                  <MathText text={s} />
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
