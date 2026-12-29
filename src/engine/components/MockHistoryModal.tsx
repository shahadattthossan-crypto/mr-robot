import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FlaskConical,
  History,
  Play,
  RotateCcw,
  Sigma,
  Trash2,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { SUBJECT_LABELS_BN } from '../../data/subjectStats';
import type { GeneratedQuestion, StudySubjectId } from '../types';
import {
  formatBnSignedScore,
  OPTION_LETTERS_BN,
  toBnDigits,
} from '../utils/bn';
import { shuffleArray, shuffleQuestionOptions } from '../utils/masteryQueue';
import {
  clearMockHistory,
  deleteMockExamRecord,
  formatBengaliDateTime,
  formatSecondsBn,
  loadBookmarkedQuestions,
  loadMockHistory,
  removeBookmarkedQuestionInStorage,
  toggleBookmarkedQuestionInStorage,
  type BookmarkedQuestionRecord,
  type MockExamHistoryRecord,
  type MockHistoryQuestionEntry,
} from '../utils/mockHistoryStorage';
import { extractQuestionSourceTag, splitSourceTagItems } from '../utils/questionMeta';
import { MathText } from './MathText';

interface MockHistoryModalProps {
  isOpen: boolean;
  /** Optional exam ID to open directly in detail view (e.g., right after finishing a mock test) */
  initialExamId?: string | null;
  /** Optional initial tab ('exams' | 'bookmarks') */
  initialTab?: 'exams' | 'bookmarks';
  onJumpToType: (chapterId: string, typeId: number, targetSubject: StudySubjectId) => void;
  onClose: () => void;
}

type HistoryTab = 'exams' | 'bookmarks';
type QuestionFilter = 'all' | 'wrong' | 'correct' | 'skipped' | 'bookmarked';
type SubjectFilter = 'all' | StudySubjectId;

const SUBJECT_ICON: Record<StudySubjectId, React.ReactNode> = {
  physics: <Atom className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  chemistry: <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
  math: <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />,
};

export const MockHistoryModal: React.FC<MockHistoryModalProps> = ({
  isOpen,
  initialExamId = null,
  initialTab = 'exams',
  onJumpToType,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<HistoryTab>(initialTab);
  const [exams, setExams] = useState<MockExamHistoryRecord[]>([]);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<BookmarkedQuestionRecord[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string | null>(initialExamId);
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');
  const [bookmarkSubjectFilter, setBookmarkSubjectFilter] = useState<SubjectFilter>('all');
  const [revealedBookmarkSigs, setRevealedBookmarkSigs] = useState<Set<string>>(() => new Set());
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Interactive Bookmark Revision Quiz state
  const [quizActive, setQuizActive] = useState(false);
  const [quizDeck, setQuizDeck] = useState<
    Array<{ record: BookmarkedQuestionRecord; shuffledQuestion: GeneratedQuestion }>
  >([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizWrongCount, setQuizWrongCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setExams(loadMockHistory());
    setBookmarkedQuestions(loadBookmarkedQuestions());
    setActiveTab(initialTab);
    setSelectedExamId(initialExamId);
    setQuestionFilter('all');
    setBookmarkSubjectFilter('all');
    setRevealedBookmarkSigs(new Set());
    setConfirmClearAll(false);
    setQuizActive(false);
    setQuizFinished(false);
    setQuizPicked(null);
  }, [isOpen, initialExamId, initialTab]);

  const currentQuizItem = quizDeck[quizIdx] ?? null;

  const handleQuizSelect = useCallback(
    (optIdx: number) => {
      if (!currentQuizItem || quizPicked !== null) return;
      setQuizPicked(optIdx);
      if (optIdx === currentQuizItem.shuffledQuestion.correctIndex) {
        setQuizCorrectCount((c) => c + 1);
      } else {
        setQuizWrongCount((w) => w + 1);
      }
    },
    [currentQuizItem, quizPicked]
  );

  const handleQuizNext = useCallback(() => {
    if (quizIdx + 1 < quizDeck.length) {
      setQuizIdx((i) => i + 1);
      setQuizPicked(null);
    } else {
      setQuizFinished(true);
    }
  }, [quizIdx, quizDeck.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (quizActive) {
          setQuizActive(false);
          setQuizFinished(false);
          setQuizPicked(null);
        } else {
          onClose();
        }
        return;
      }
      if (!quizActive || quizFinished || !currentQuizItem) return;
      if (quizPicked === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuizItem.shuffledQuestion.options.length) {
          e.preventDefault();
          handleQuizSelect(idx);
        }
      } else if (e.key === 'Enter' && quizPicked !== null) {
        e.preventDefault();
        handleQuizNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, quizActive, quizFinished, currentQuizItem, quizPicked, handleQuizSelect, handleQuizNext, onClose]);

  const bookmarkedSigSet = useMemo(
    () => new Set(bookmarkedQuestions.map((b) => b.signature)),
    [bookmarkedQuestions]
  );

  const selectedExam = useMemo(
    () => exams.find((e) => e.id === selectedExamId) ?? null,
    [exams, selectedExamId]
  );

  const overviewStats = useMemo(() => {
    if (exams.length === 0) return null;
    let sumPercent = 0;
    let bestScoreRatio = -Infinity;
    let bestLabel = '';
    let sumAvgSec = 0;
    for (const ex of exams) {
      const ratio = ex.totalQuestions > 0 ? (ex.netScore / ex.totalQuestions) * 100 : 0;
      sumPercent += ratio;
      sumAvgSec += ex.avgTimePerQuestionSec;
      if (ratio > bestScoreRatio) {
        bestScoreRatio = ratio;
        bestLabel = `${formatBnSignedScore(ex.netScore)}/${toBnDigits(ex.totalQuestions)}`;
      }
    }
    return {
      totalExams: exams.length,
      avgPercent: Math.round(sumPercent / exams.length),
      bestLabel,
      avgTimeSec: Math.round((sumAvgSec / exams.length) * 10) / 10,
    };
  }, [exams]);

  const filteredExamItems = useMemo(() => {
    if (!selectedExam) return [];
    return selectedExam.items
      .map((entry, idx) => ({ entry, idx }))
      .filter(({ entry }) => {
        if (questionFilter === 'wrong') return entry.status === 'wrong';
        if (questionFilter === 'correct') return entry.status === 'correct';
        if (questionFilter === 'skipped') return entry.status === 'skipped';
        if (questionFilter === 'bookmarked') return bookmarkedSigSet.has(entry.question.signature);
        return true;
      });
  }, [selectedExam, questionFilter, bookmarkedSigSet]);

  const filteredBookmarks = useMemo(() => {
    if (bookmarkSubjectFilter === 'all') return bookmarkedQuestions;
    return bookmarkedQuestions.filter((b) => b.subject === bookmarkSubjectFilter);
  }, [bookmarkedQuestions, bookmarkSubjectFilter]);

  if (!isOpen) return null;

  const handleToggleEntryBookmark = (entry: MockHistoryQuestionEntry) => {
    const next = toggleBookmarkedQuestionInStorage({
      signature: entry.question.signature,
      subject: entry.subject,
      subjectNameBn: entry.subjectNameBn,
      chapterId: entry.chapterId,
      chapterNameBn: entry.chapterNameBn,
      typeId: entry.typeId,
      typeDisplayNumber: entry.typeDisplayNumber,
      typeTitle: entry.typeTitle,
      question: entry.question,
      bookmarkedAt: Date.now(),
    });
    setBookmarkedQuestions(next);
  };

  const handleRemoveBookmark = (signature: string) => {
    setBookmarkedQuestions(removeBookmarkedQuestionInStorage(signature));
  };

  const handleDeleteExam = (examId: string) => {
    const next = deleteMockExamRecord(examId);
    setExams(next);
    if (selectedExamId === examId) {
      setSelectedExamId(null);
    }
  };

  const handleConfirmClearAll = () => {
    clearMockHistory();
    setExams([]);
    setSelectedExamId(null);
    setConfirmClearAll(false);
  };

  const toggleRevealBookmark = (sig: string) => {
    setRevealedBookmarkSigs((prev) => {
      const next = new Set(prev);
      if (next.has(sig)) next.delete(sig);
      else next.add(sig);
      return next;
    });
  };

  const allBookmarksRevealed =
    filteredBookmarks.length > 0 &&
    filteredBookmarks.every((b) => revealedBookmarkSigs.has(b.signature));

  const toggleRevealAllBookmarks = () => {
    setRevealedBookmarkSigs((prev) => {
      const next = new Set(prev);
      if (allBookmarksRevealed) {
        filteredBookmarks.forEach((b) => next.delete(b.signature));
      } else {
        filteredBookmarks.forEach((b) => next.add(b.signature));
      }
      return next;
    });
  };

  const startBookmarkQuiz = () => {
    if (filteredBookmarks.length === 0) return;
    const shuffled = shuffleArray(filteredBookmarks).map((record) => ({
      record,
      shuffledQuestion: shuffleQuestionOptions(record.question),
    }));
    setQuizDeck(shuffled);
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizCorrectCount(0);
    setQuizWrongCount(0);
    setQuizFinished(false);
    setQuizActive(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-black/65 p-0 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-history-title"
      data-testid="mock-history-modal"
    >
      <div className="flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-4xl flex-col overflow-hidden rounded-none sm:rounded-xl border-0 sm:border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2.5 sm:gap-3 border-b border-[var(--border-hairline)] px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <History className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="mock-history-title" className="truncate text-[15px] sm:text-base font-bold text-[var(--text-primary)]">
                পরীক্ষার হিস্ট্রি ও বুকমার্কড প্রশ্ন
              </h2>
              <p className="truncate text-[11px] sm:text-xs text-[var(--text-secondary)]">
                মক টেস্টের উত্তর, সময়, ব্যাখ্যা ও সংরক্ষিত প্রশ্ন
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="হিস্ট্রি বন্ধ করো"
            className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 2-Tab Bar: Exam History vs Bookmarked Questions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 sm:px-5">
          <div className="inline-flex max-w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'exams'}
              data-testid="history-tab-exams"
              onClick={() => {
                setActiveTab('exams');
                setQuizActive(false);
                setQuizFinished(false);
              }}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold transition-colors tabular-nums cursor-pointer ${
                activeTab === 'exams'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <History className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>পরীক্ষার হিস্ট্রি ({toBnDigits(exams.length)})</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'bookmarks'}
              data-testid="history-tab-bookmarks"
              onClick={() => setActiveTab('bookmarks')}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold transition-colors tabular-nums cursor-pointer ${
                activeTab === 'bookmarks'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>বুকমার্কড প্রশ্ন ({toBnDigits(bookmarkedQuestions.length)})</span>
            </button>
          </div>

          {activeTab === 'exams' && !selectedExam && exams.length > 0 && (
            <div className="flex items-center gap-1.5">
              {!confirmClearAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-terracotta-border)] hover:text-[var(--accent-terracotta)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>সব মুছো</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleConfirmClearAll}
                    className="min-h-[32px] rounded-md bg-[var(--accent-terracotta)] px-2.5 py-1 text-xs font-semibold text-[#FAF7F0] cursor-pointer"
                  >
                    নিশ্চিত মুছবে?
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(false)}
                    className="min-h-[32px] rounded-md border border-[var(--border-hairline)] px-2.5 py-1 text-xs text-[var(--text-secondary)] cursor-pointer"
                  >
                    বাতিল
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 pb-safe sm:p-6">
          {/* TAB 1: EXAMS LIST OR DETAIL VIEW */}
          {activeTab === 'exams' && (
            <>
              {!selectedExam ? (
                exams.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-10 text-center">
                    <History
                      className="mx-auto h-8 w-8 text-[var(--text-muted)]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                      এখনো কোনো মক টেস্ট দেওয়া হয়নি
                    </h3>
                    <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                      যেকোনো মক টেস্ট সাবমিট করলেই সেটি পরীক্ষা #১, #২... হিসেবে এখানে অটো-সেভ হয়ে যাবে—প্রশ্নভিত্তিক উত্তর, কত সেকেন্ডে দিয়েছ এবং পূর্ণাঙ্গ ব্যাখ্যাসহ।
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Compact Performance Summary Strip */}
                    {overviewStats && (
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                          <div className="font-mono text-lg font-bold text-[var(--text-primary)] tabular-nums">
                            {toBnDigits(overviewStats.totalExams)}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">মোট পরীক্ষা</div>
                        </div>
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                          <div className="font-mono text-lg font-bold text-[var(--accent-sage)] tabular-nums">
                            {toBnDigits(overviewStats.avgPercent)}%
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">গড় নম্বর হার</div>
                        </div>
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                          <div className="font-mono text-lg font-bold text-[var(--accent-amber)] tabular-nums">
                            {overviewStats.bestLabel}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">সর্বোচ্চ স্কোর</div>
                        </div>
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                          <div className="font-mono text-lg font-bold text-[var(--text-primary)] tabular-nums">
                            {formatSecondsBn(overviewStats.avgTimeSec)}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">গড় সময়/প্রশ্ন</div>
                        </div>
                      </div>
                    )}

                    {/* Saved Exams List */}
                    <div className="space-y-3">
                      {exams.map((ex) => (
                        <article
                          key={ex.id}
                          className="flex flex-col gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 transition-colors hover:border-[var(--accent-sage-border)] sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent-sage)] tabular-nums">
                                পরীক্ষা #{toBnDigits(ex.examNumber)}
                              </span>
                              <span className="text-sm font-bold text-[var(--text-primary)]">
                                {ex.scopeLabel}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)] font-mono tabular-nums">
                              <span>{formatBengaliDateTime(ex.completedAt)}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[var(--accent-sage)]">
                                ✓{toBnDigits(ex.correct)}
                              </span>
                              <span className="text-[var(--accent-terracotta)]">
                                ✕{toBnDigits(ex.wrong)}
                              </span>
                              <span>−{toBnDigits(ex.skipped)}</span>
                              <span aria-hidden="true">·</span>
                              <span>মোট {formatSecondsBn(ex.totalElapsedSec)}</span>
                              <span>(গড় {formatSecondsBn(ex.avgTimePerQuestionSec)}/প্রশ্ন)</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-2 sm:justify-end shrink-0">
                            <div className="text-right font-mono tabular-nums mr-1">
                              <div className="text-base font-bold text-[var(--accent-sage)]">
                                {formatBnSignedScore(ex.netScore)} / {toBnDigits(ex.totalQuestions)}
                              </div>
                              <div className="text-[11px] text-[var(--text-muted)]">
                                নির্ভুলতা {toBnDigits(ex.accuracyPercent)}%
                              </div>
                            </div>

                            <button
                              type="button"
                              data-testid={`open-exam-detail-${ex.examNumber}`}
                              onClick={() => {
                                setSelectedExamId(ex.id);
                                setQuestionFilter('all');
                              }}
                              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] whitespace-nowrap cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>রিভিউ দেখো</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteExam(ex.id)}
                              aria-label={`পরীক্ষা #${toBnDigits(ex.examNumber)} মুছো`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--accent-terracotta-border)] hover:text-[var(--accent-terracotta)] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                /* Detailed View for a Single Saved Exam */
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedExamId(null)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>সব পরীক্ষায় ফেরো</span>
                    </button>

                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {formatBengaliDateTime(selectedExam.completedAt)}
                    </span>
                  </div>

                  {/* Exam Scorecard */}
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent-sage)]">
                            পরীক্ষা #{toBnDigits(selectedExam.examNumber)}
                          </span>
                          <h3 className="text-base font-bold text-[var(--text-primary)]">
                            {selectedExam.scopeLabel}
                          </h3>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                          <span className="text-[var(--accent-sage)]">
                            ✓ সঠিক: {toBnDigits(selectedExam.correct)}
                          </span>
                          <span className="text-[var(--accent-terracotta)]">
                            ✕ ভুল: {toBnDigits(selectedExam.wrong)} (−
                            {toBnDigits(selectedExam.negativePenalty.toFixed(2))})
                          </span>
                          <span>− স্কিপ: {toBnDigits(selectedExam.skipped)}</span>
                          <span>· সময়: {formatSecondsBn(selectedExam.totalElapsedSec)}</span>
                          <span>· গড়: {formatSecondsBn(selectedExam.avgTimePerQuestionSec)}/প্রশ্ন</span>
                        </div>
                      </div>

                      <div className="text-left sm:text-right font-mono tabular-nums">
                        <div className="text-2xl font-bold text-[var(--accent-sage)]">
                          {formatBnSignedScore(selectedExam.netScore)} /{' '}
                          {toBnDigits(selectedExam.totalQuestions)}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">
                          নির্ভুলতা {toBnDigits(selectedExam.accuracyPercent)}%
                        </div>
                      </div>
                    </div>

                    {/* Subject Breakdown for Multi-Subject Exams */}
                    {selectedExam.subjectBreakdown.length > 1 && (
                      <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--border-hairline)] pt-3.5 sm:grid-cols-3">
                        {selectedExam.subjectBreakdown.map((sb) => (
                          <div
                            key={sb.subject}
                            className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-2 text-xs"
                          >
                            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                              <span className="text-[var(--accent-sage)]">
                                {SUBJECT_ICON[sb.subject]}
                              </span>
                              <span>{sb.subjectNameBn}</span>
                            </span>
                            <span className="font-mono font-bold text-[var(--accent-sage)] tabular-nums">
                              {formatBnSignedScore(sb.netScore)}/{toBnDigits(sb.total)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Filter Bar for Exam Questions */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: 'all', label: `সব (${toBnDigits(selectedExam.items.length)})` },
                        { id: 'wrong', label: `ভুল (${toBnDigits(selectedExam.wrong)})` },
                        { id: 'correct', label: `সঠিক (${toBnDigits(selectedExam.correct)})` },
                        { id: 'skipped', label: `স্কিপ (${toBnDigits(selectedExam.skipped)})` },
                        {
                          id: 'bookmarked',
                          label: `বুকমার্ক (${toBnDigits(
                            selectedExam.items.filter((it) =>
                              bookmarkedSigSet.has(it.question.signature)
                            ).length
                          )})`,
                        },
                      ] as const
                    ).map((f) => {
                      const active = questionFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setQuestionFilter(f.id)}
                          className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Question-by-Question Review Cards */}
                  {filteredExamItems.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-secondary)]">
                      এই ফিল্টারে কোনো প্রশ্ন নেই।
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {filteredExamItems.map(({ entry, idx }) => {
                        const parsed = extractQuestionSourceTag(entry.question);
                        const tags = splitSourceTagItems(parsed.sourceTag);
                        const isSaved = bookmarkedSigSet.has(entry.question.signature);

                        return (
                          <article
                            key={`${entry.subject}:${entry.question.signature}:${idx}`}
                            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-sm space-y-3"
                          >
                            {/* Top Meta + Time + Status + Bookmark */}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                                  প্রশ্ন {toBnDigits(idx + 1)}
                                </span>
                                <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                                <span className="text-[var(--text-secondary)]">
                                  {entry.subjectNameBn} · {entry.chapterNameBn}
                                </span>
                                <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-sage)]">
                                  টাইপ {toBnDigits(entry.typeDisplayNumber)}
                                </span>
                                {tags.length > 0 && (
                                  <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]">
                                    {tags.join(' · ')}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                                  <Clock className="h-3 w-3 text-[var(--accent-sage)]" aria-hidden="true" />
                                  <span>{formatSecondsBn(entry.timeSpentSec)}</span>
                                </span>

                                <span
                                  className={`font-semibold ${
                                    entry.status === 'correct'
                                      ? 'text-[var(--accent-sage)]'
                                      : entry.status === 'wrong'
                                      ? 'text-[var(--accent-terracotta)]'
                                      : 'text-[var(--text-muted)]'
                                  }`}
                                >
                                  {entry.status === 'correct'
                                    ? 'সঠিক (+১)'
                                    : entry.status === 'wrong'
                                    ? 'ভুল (−০.২৫)'
                                    : 'স্কিপ (০)'}
                                </span>

                                <button
                                  type="button"
                                  data-testid={`history-bookmark-q-${idx}`}
                                  aria-pressed={isSaved}
                                  onClick={() => handleToggleEntryBookmark(entry)}
                                  className={`inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    isSaved
                                      ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                                      : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                  }`}
                                >
                                  <Bookmark
                                    className="h-3.5 w-3.5"
                                    fill={isSaved ? 'currentColor' : 'none'}
                                    aria-hidden="true"
                                  />
                                  <span>{isSaved ? 'বুকমার্কড' : 'বুকমার্ক'}</span>
                                </button>
                              </div>
                            </div>

                            {/* Question Prompt */}
                            <div className="text-[15.5px] font-semibold leading-relaxed text-[var(--text-primary)]">
                              <MathText text={parsed.cleanPrompt} />
                            </div>

                            {/* All 4 Options with User Answer vs Correct Answer */}
                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {entry.question.options.map((opt, oIdx) => {
                                const isCorrectOpt = oIdx === entry.question.correctIndex;
                                const isUserPicked = entry.selectedIndex === oIdx;
                                const isWrongPicked = isUserPicked && !isCorrectOpt;

                                return (
                                  <div
                                    key={oIdx}
                                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                                      isCorrectOpt
                                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                                        : isWrongPicked
                                        ? 'border-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] text-[var(--text-primary)]'
                                        : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="font-mono font-bold">
                                        {OPTION_LETTERS_BN[oIdx] ?? toBnDigits(oIdx + 1)}.
                                      </span>
                                      <MathText text={opt} />
                                    </div>
                                    {isCorrectOpt && (
                                      <span className="shrink-0 font-bold text-[var(--accent-sage)]">
                                        সঠিক ✓
                                      </span>
                                    )}
                                    {isWrongPicked && (
                                      <span className="shrink-0 font-bold text-[var(--accent-terracotta)]">
                                        তোমার উত্তর ✕
                                      </span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            {/* Full Explanation + Jump to Type */}
                            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                              <div>
                                <strong className="text-[var(--text-primary)]">সূত্র: </strong>
                                <MathText text={entry.question.explanation.formulaUsed} />
                              </div>
                              <div>
                                <strong className="text-[var(--text-primary)]">ব্যাখ্যা: </strong>
                                <MathText text={entry.question.explanation.whyThisValue} />
                              </div>
                              {entry.question.explanation.steps.length > 0 && (
                                <ul className="list-disc space-y-0.5 pl-4">
                                  {entry.question.explanation.steps.map((st, sIdx) => (
                                    <li key={sIdx}>
                                      <MathText text={st} />
                                    </li>
                                  ))}
                                </ul>
                              )}
                              <div className="pt-1.5 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    onJumpToType(entry.chapterId, entry.typeId, entry.subject);
                                  }}
                                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                                >
                                  <span>টাইপ {toBnDigits(entry.typeDisplayNumber)}-এ যাও</span>
                                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* TAB 2: BOOKMARKED QUESTIONS REVISION DECK */}
          {activeTab === 'bookmarks' && (
            <>
              {bookmarkedQuestions.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-10 text-center">
                  <Bookmark
                    className="mx-auto h-8 w-8 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                    কোনো প্রশ্ন এখনো বুকমার্ক করা হয়নি
                  </h3>
                  <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
                    প্র্যাকটিস, ভুলের খাতা, মক টেস্ট অথবা পরীক্ষার হিস্ট্রি থেকে যেকোনো প্রশ্নের{' '}
                    <strong>বুকমার্ক</strong> বাটনে চাপ দিলে সেটি এখানে সংরক্ষিত হয়ে থাকবে।
                  </p>
                </div>
              ) : quizActive ? (
                /* Interactive Bookmark Revision Quiz */
                quizFinished ? (
                  <div className="mx-auto max-w-lg rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
                      <Trophy className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        বুকমার্ক কুইজ সম্পন্ন!
                      </h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        মোট {toBnDigits(quizDeck.length)}টি বুকমার্কড প্রশ্নের অনুশীলন শেষ হয়েছে।
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                      <div className="rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] p-3">
                        <div className="text-lg font-bold text-[var(--accent-sage)]">
                          {toBnDigits(quizCorrectCount)}
                        </div>
                        <div className="text-[var(--text-secondary)]">সঠিক</div>
                      </div>
                      <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] p-3">
                        <div className="text-lg font-bold text-[var(--accent-terracotta)]">
                          {toBnDigits(quizWrongCount)}
                        </div>
                        <div className="text-[var(--text-secondary)]">ভুল</div>
                      </div>
                      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3">
                        <div className="text-lg font-bold text-[var(--text-primary)]">
                          {toBnDigits(
                            quizDeck.length > 0
                              ? Math.round((quizCorrectCount / quizDeck.length) * 100)
                              : 0
                          )}
                          %
                        </div>
                        <div className="text-[var(--text-secondary)]">নির্ভুলতা</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={startBookmarkQuiz}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>আবার কুইজ দাও</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setQuizActive(false);
                          setQuizFinished(false);
                        }}
                        className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                      >
                        বুকমার্ক তালিকায় ফেরো
                      </button>
                    </div>
                  </div>
                ) : currentQuizItem ? (
                  <div className="space-y-4" data-testid="bookmark-quiz-view">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 font-bold text-[var(--accent-amber)]">
                          বুকমার্ক কুইজ · {toBnDigits(quizIdx + 1)}/{toBnDigits(quizDeck.length)}
                        </span>
                        <span className="text-[var(--accent-sage)]">
                          ✓ {toBnDigits(quizCorrectCount)}
                        </span>
                        <span className="text-[var(--accent-terracotta)]">
                          ✕ {toBnDigits(quizWrongCount)}
                        </span>
                      </div>
                      <span className="font-sans text-[var(--text-secondary)]">
                        {currentQuizItem.record.subjectNameBn} · {currentQuizItem.record.chapterNameBn} · টাইপ{' '}
                        {toBnDigits(currentQuizItem.record.typeDisplayNumber)}
                      </span>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-amber)] transition-all duration-200"
                        style={{
                          width: `${Math.round(
                            ((quizIdx + (quizPicked !== null ? 1 : 0)) / Math.max(1, quizDeck.length)) * 100
                          )}%`,
                        }}
                      />
                    </div>

                    {(() => {
                      const parsed = extractQuestionSourceTag(currentQuizItem.shuffledQuestion);
                      const tags = splitSourceTagItems(parsed.sourceTag);
                      return (
                        <div className="space-y-2">
                          {tags.length > 0 && (
                            <div className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]">
                              <span>বিগত বছর:</span>
                              <span className="font-mono">{tags.join(' · ')}</span>
                            </div>
                          )}
                          <div className="text-[17px] font-semibold leading-relaxed text-[var(--text-primary)]">
                            <MathText text={parsed.cleanPrompt} />
                          </div>
                        </div>
                      );
                    })()}

                    <div className="space-y-2.5">
                      {currentQuizItem.shuffledQuestion.options.map((opt, oIdx) => {
                        const answered = quizPicked !== null;
                        const isSelected = quizPicked === oIdx;
                        const isRight = oIdx === currentQuizItem.shuffledQuestion.correctIndex;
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
                            key={oIdx}
                            type="button"
                            disabled={answered}
                            onClick={() => handleQuizSelect(oIdx)}
                            className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[15.5px] transition-colors ${
                              answered ? 'cursor-default' : 'cursor-pointer'
                            } ${cls}`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-xs font-bold">
                                {OPTION_LETTERS_BN[oIdx] ?? toBnDigits(oIdx + 1)}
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

                    {quizPicked !== null && (
                      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                        <div className="text-sm font-semibold">
                          {quizPicked === currentQuizItem.shuffledQuestion.correctIndex ? (
                            <span className="text-[var(--accent-sage)]">✓ সঠিক উত্তর!</span>
                          ) : (
                            <span className="text-[var(--accent-terracotta)]">
                              ✕ ভুল হয়েছে — নিচের ব্যাখ্যা দেখে নাও।
                            </span>
                          )}
                        </div>
                        <div className="border-t border-[var(--border-hairline)] pt-2">
                          <strong className="text-[var(--text-primary)]">সূত্র: </strong>
                          <MathText text={currentQuizItem.shuffledQuestion.explanation.formulaUsed} />
                        </div>
                        <div>
                          <strong className="text-[var(--text-primary)]">ব্যাখ্যা: </strong>
                          <MathText text={currentQuizItem.shuffledQuestion.explanation.whyThisValue} />
                        </div>
                        {currentQuizItem.shuffledQuestion.explanation.steps.length > 0 && (
                          <ul className="list-disc space-y-0.5 pl-4">
                            {currentQuizItem.shuffledQuestion.explanation.steps.map((st, sIdx) => (
                              <li key={sIdx}>
                                <MathText text={st} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setQuizActive(false);
                            setQuizPicked(null);
                          }}
                          className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                        >
                          তালিকায় ফেরো
                        </button>
                        <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
                          শর্টকাট: ১–৪ উত্তর · Enter পরবর্তী
                        </span>
                      </div>

                      {quizPicked !== null && (
                        <button
                          type="button"
                          onClick={handleQuizNext}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                        >
                          <span>
                            {quizIdx + 1 < quizDeck.length ? 'পরবর্তী প্রশ্ন' : 'কুইজ ফলাফল'}
                          </span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                ) : null
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['all', 'physics', 'chemistry', 'math'] as const).map((subj) => {
                        const cnt =
                          subj === 'all'
                            ? bookmarkedQuestions.length
                            : bookmarkedQuestions.filter((b) => b.subject === subj).length;
                        const active = bookmarkSubjectFilter === subj;
                        return (
                          <button
                            key={subj}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setBookmarkSubjectFilter(subj)}
                            className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                              active
                                ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {subj === 'all' ? 'সব বিষয়' : SUBJECT_LABELS_BN[subj]} ({toBnDigits(cnt)})
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {filteredBookmarks.length > 0 && (
                        <button
                          type="button"
                          data-testid="start-bookmark-quiz-btn"
                          onClick={startBookmarkQuiz}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer tabular-nums"
                        >
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>কুইজ দাও ({toBnDigits(filteredBookmarks.length)})</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={toggleRevealAllBookmarks}
                        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                      >
                        {allBookmarksRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>সব উত্তর লুকাও</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>সব উত্তর দেখাও</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {filteredBookmarks.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-6 text-center text-xs text-[var(--text-secondary)]">
                      এই বিষয়ে কোনো বুকমার্কড প্রশ্ন নেই।
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {filteredBookmarks.map((bm, idx) => {
                        const parsed = extractQuestionSourceTag(bm.question);
                        const tags = splitSourceTagItems(parsed.sourceTag);
                        const isRevealed = revealedBookmarkSigs.has(bm.signature);

                        return (
                          <article
                            key={bm.signature}
                            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-sm space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono font-bold text-[var(--accent-amber)] tabular-nums">
                                  #{toBnDigits(idx + 1)}
                                </span>
                                <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
                                  {SUBJECT_ICON[bm.subject]}
                                  <span>{bm.subjectNameBn}</span>
                                </span>
                                <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
                                <span className="text-[var(--text-secondary)]">{bm.chapterNameBn}</span>
                                <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-sage)]">
                                  টাইপ {toBnDigits(bm.typeDisplayNumber)}
                                </span>
                                {tags.length > 0 && (
                                  <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]">
                                    {tags.join(' · ')}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleRemoveBookmark(bm.signature)}
                                className="inline-flex min-h-[30px] items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-1 text-xs font-semibold text-[var(--accent-amber)] hover:opacity-85 cursor-pointer"
                              >
                                <Bookmark className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
                                <span>সরাও</span>
                              </button>
                            </div>

                            <div className="text-[15.5px] font-semibold leading-relaxed text-[var(--text-primary)]">
                              <MathText text={parsed.cleanPrompt} />
                            </div>

                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {bm.question.options.map((opt, oIdx) => {
                                const highlightCorrect =
                                  isRevealed && oIdx === bm.question.correctIndex;
                                return (
                                  <div
                                    key={oIdx}
                                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                                      highlightCorrect
                                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                                        : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="font-mono font-bold">
                                        {OPTION_LETTERS_BN[oIdx] ?? toBnDigits(oIdx + 1)}.
                                      </span>
                                      <MathText text={opt} />
                                    </div>
                                    {highlightCorrect && (
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </div>
                                );
                              })}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => toggleRevealBookmark(bm.signature)}
                                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-sage)] hover:bg-[var(--bg-hover)] cursor-pointer"
                              >
                                {isRevealed ? (
                                  <>
                                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>উত্তর ও ব্যাখ্যা লুকাও</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                    <span>উত্তর ও ব্যাখ্যা দেখো</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onJumpToType(bm.chapterId, bm.typeId, bm.subject);
                                }}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                              >
                                <span>টাইপ {toBnDigits(bm.typeDisplayNumber)}-এ যাও</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            {isRevealed && (
                              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                                <div>
                                  <strong className="text-[var(--text-primary)]">সূত্র: </strong>
                                  <MathText text={bm.question.explanation.formulaUsed} />
                                </div>
                                <div>
                                  <strong className="text-[var(--text-primary)]">ব্যাখ্যা: </strong>
                                  <MathText text={bm.question.explanation.whyThisValue} />
                                </div>
                                {bm.question.explanation.steps.length > 0 && (
                                  <ul className="list-disc space-y-0.5 pl-4">
                                    {bm.question.explanation.steps.map((st, sIdx) => (
                                      <li key={sIdx}>
                                        <MathText text={st} />
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
