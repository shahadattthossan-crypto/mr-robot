import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  GraduationCap,
  History,
  Layers,
  Loader2,
  RotateCcw,
  Shuffle,
  Timer,
  X,
} from 'lucide-react';
import { SUBJECT_LABELS_BN } from '../../data/subjectStats';
import {
  getFullBankChaptersByPaper,
  getFullBankMetaByChapterId,
  getFullBankRegistryForSubject,
} from '../../data/fullBankRegistry';
import type { FullBankChapterData, FullBankChapterMeta } from '../../physics/fullBank/types';
import { VARSITY_TAGS, type StudySubjectId, type VarsityTag } from '../types';
import { formatBnSignedScore, OPTION_LETTERS_BN, toBnDigits } from '../utils/bn';
import {
  buildFullTypeExamItems,
  buildVarsityExamItems,
  computeChapterVarsityCounts,
  evaluateFullTypeExam,
  formatStopwatchBn,
  VARSITY_LABELS_BN,
  type FullTypeExamItem,
} from '../utils/fullTypeExamEngine';
import {
  appendMockExamRecord,
  buildMockExamHistoryRecord,
  formatSecondsBn,
  getNextExamNumber,
  loadBookmarkedQuestions,
  toggleBookmarkedQuestionInStorage,
  type MockExamHistoryRecord,
} from '../utils/mockHistoryStorage';
import { extractQuestionSourceTag, splitSourceTagItems } from '../utils/questionMeta';
import type { MockTestQuestionItem } from '../utils/quizEngine';
import { playStudyCue } from '../utils/sound';
import { MathText } from './MathText';

interface FullTypeExamModalProps {
  isOpen: boolean;
  subject?: StudySubjectId;
  initialChapterId?: string | null;
  soundEnabled: boolean;
  onOpenHistory?: (examId?: string) => void;
  onClose: () => void;
}

type ExamPhase = 'setup' | 'running' | 'results';
type ExamSelectionMode = 'type' | 'varsity';
type ReviewFilter = 'all' | 'wrong' | 'correct' | 'skipped' | 'bookmarked';

export const FullTypeExamModal: React.FC<FullTypeExamModalProps> = ({
  isOpen,
  subject = 'physics',
  initialChapterId = null,
  soundEnabled,
  onOpenHistory,
  onClose,
}) => {
  const subjectRegistry = useMemo(() => getFullBankRegistryForSubject(subject), [subject]);
  const subjectNameBn = SUBJECT_LABELS_BN[subject];

  const initialMeta = useMemo<FullBankChapterMeta>(() => {
    return (
      getFullBankMetaByChapterId(subject, initialChapterId) ??
      subjectRegistry.find((c) => c.sourceKind === 'full-md') ??
      subjectRegistry[0]
    );
  }, [subject, initialChapterId, subjectRegistry]);

  const [selectedPaper, setSelectedPaper] = useState<1 | 2>(initialMeta.paper);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initialMeta.chapterId);
  const [examMode, setExamMode] = useState<ExamSelectionMode>('type');
  const [loadedChapter, setLoadedChapter] = useState<FullBankChapterData | null>(null);
  const [loadingChapter, setLoadingChapter] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedTypeKeys, setSelectedTypeKeys] = useState<string[]>([]);
  const [selectedVarsities, setSelectedVarsities] = useState<VarsityTag[]>([]);
  const [shuffleQuestions, setShuffleQuestions] = useState(false);

  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [items, setItems] = useState<FullTypeExamItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [totalElapsedSec, setTotalElapsedSec] = useState(0);
  const [currentQuestionSec, setCurrentQuestionSec] = useState(0);
  const [finalQuestionTimesMs, setFinalQuestionTimesMs] = useState<Record<number, number>>({});
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [savedExamRecord, setSavedExamRecord] = useState<MockExamHistoryRecord | null>(null);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);
  const [bookmarkedSigs, setBookmarkedSigs] = useState<Set<string>>(
    () => new Set(loadBookmarkedQuestions().map((r) => r.signature))
  );

  const examStartedAtRef = useRef<number>(0);
  const questionTimesMsRef = useRef<Record<number, number>>({});
  const questionEnteredAtRef = useRef<number>(0);
  const currentIdxRef = useRef<number>(0);

  // Reset modal when opened
  useEffect(() => {
    if (!isOpen) return;
    setSelectedPaper(initialMeta.paper);
    setSelectedChapterId(initialMeta.chapterId);
    setExamMode('type');
    setShuffleQuestions(false);
    setPhase('setup');
    setItems([]);
    setCurrentIdx(0);
    currentIdxRef.current = 0;
    setAnswers({});
    setTotalElapsedSec(0);
    setCurrentQuestionSec(0);
    setFinalQuestionTimesMs({});
    setReviewFilter('all');
    setSavedExamRecord(null);
    setExitConfirmOpen(false);
    setSubmitConfirmOpen(false);
    setBookmarkedSigs(new Set(loadBookmarkedQuestions().map((r) => r.signature)));
    questionTimesMsRef.current = {};
  }, [isOpen, initialMeta]);

  const paperChapters = useMemo(
    () => getFullBankChaptersByPaper(subject, selectedPaper),
    [subject, selectedPaper]
  );

  const activeChapterMeta = useMemo(
    () => getFullBankMetaByChapterId(subject, selectedChapterId) ?? paperChapters[0] ?? null,
    [subject, selectedChapterId, paperChapters]
  );

  // Lazy-load the selected chapter's full bank whenever selection changes in setup
  useEffect(() => {
    if (!isOpen || !activeChapterMeta) return;
    let cancelled = false;
    setLoadingChapter(true);
    setLoadError(null);
    setLoadedChapter(null);
    setSelectedTypeKeys([]);
    setSelectedVarsities([]);

    activeChapterMeta
      .loadChapter()
      .then((data) => {
        if (cancelled) return;
        setLoadedChapter(data);
        if (data.types.length > 0) {
          setSelectedTypeKeys([data.types[0].typeKey]);
        }
        const vCounts = computeChapterVarsityCounts(data);
        const firstAvailableVarsity = VARSITY_TAGS.find((v) => vCounts[v] > 0);
        setSelectedVarsities(firstAvailableVarsity ? [firstAvailableVarsity] : []);
        setLoadingChapter(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError('অধ্যায়ের প্রশ্ন ব্যাংক লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করো।');
        setLoadingChapter(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, activeChapterMeta]);

  const flushCurrentQuestionTime = useCallback(() => {
    const idx = currentIdxRef.current;
    const enteredAt = questionEnteredAtRef.current;
    if (enteredAt > 0) {
      const delta = Math.max(0, Date.now() - enteredAt);
      questionTimesMsRef.current[idx] = (questionTimesMsRef.current[idx] ?? 0) + delta;
      questionEnteredAtRef.current = Date.now();
    }
  }, []);

  const navigateToQuestion = useCallback(
    (nextIdx: number) => {
      if (nextIdx === currentIdxRef.current) return;
      flushCurrentQuestionTime();
      currentIdxRef.current = nextIdx;
      setCurrentIdx(nextIdx);
      const prevMs = questionTimesMsRef.current[nextIdx] ?? 0;
      setCurrentQuestionSec(Math.floor(prevMs / 1000));
    },
    [flushCurrentQuestionTime]
  );

  // Pure Stopwatch (counts UP — NO countdown, NO limit, NO auto-submit)
  useEffect(() => {
    if (!isOpen || phase !== 'running') return;
    const interval = window.setInterval(() => {
      const now = Date.now();
      const totalSec = Math.max(0, Math.floor((now - examStartedAtRef.current) / 1000));
      setTotalElapsedSec(totalSec);

      const idx = currentIdxRef.current;
      const accumulatedMs = questionTimesMsRef.current[idx] ?? 0;
      const liveDeltaMs = Math.max(0, now - questionEnteredAtRef.current);
      setCurrentQuestionSec(Math.floor((accumulatedMs + liveDeltaMs) / 1000));
    }, 250);
    return () => window.clearInterval(interval);
  }, [isOpen, phase]);

  const handleToggleQuestionBookmark = useCallback((item: FullTypeExamItem) => {
    const updated = toggleBookmarkedQuestionInStorage({
      signature: item.question.signature,
      subject: item.subject,
      subjectNameBn: SUBJECT_LABELS_BN[item.subject],
      chapterId: item.chapterId,
      chapterNameBn: item.chapterNameBn,
      typeId: item.mappedTypeId ?? item.question.typeId,
      typeDisplayNumber: item.typeNumber,
      typeTitle: item.typeTitle,
      question: item.question,
      bookmarkedAt: Date.now(),
    });
    setBookmarkedSigs(new Set(updated.map((r) => r.signature)));
  }, []);

  // Keyboard shortcuts during running exam
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (phase === 'running') {
          if (exitConfirmOpen) setExitConfirmOpen(false);
          else if (submitConfirmOpen) setSubmitConfirmOpen(false);
          else setExitConfirmOpen(true);
        } else {
          onClose();
        }
        return;
      }

      if (phase !== 'running' || exitConfirmOpen || submitConfirmOpen) return;
      const activeItem = items[currentIdx];
      if (!activeItem) return;

      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < activeItem.question.options.length) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [currentIdx]: idx }));
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIdx > 0) {
          e.preventDefault();
          navigateToQuestion(currentIdx - 1);
        }
      } else if (e.key === 'ArrowRight') {
        if (currentIdx + 1 < items.length) {
          e.preventDefault();
          navigateToQuestion(currentIdx + 1);
        }
      } else if (e.key === '0' || e.key === 'Backspace') {
        if (answers[currentIdx] !== null && answers[currentIdx] !== undefined) {
          e.preventDefault();
          setAnswers((prev) => ({ ...prev, [currentIdx]: null }));
        }
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        handleToggleQuestionBookmark(activeItem);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isOpen,
    phase,
    exitConfirmOpen,
    submitConfirmOpen,
    items,
    currentIdx,
    answers,
    navigateToQuestion,
    handleToggleQuestionBookmark,
    onClose,
  ]);

  const varsityCounts = useMemo<Record<VarsityTag, number>>(() => {
    if (!loadedChapter) {
      return { JnU: 0, JU: 0, RU: 0, GST: 0, SUST: 0, CU: 0 };
    }
    return computeChapterVarsityCounts(loadedChapter);
  }, [loadedChapter]);

  const availableVarsities = useMemo<VarsityTag[]>(
    () => VARSITY_TAGS.filter((v) => varsityCounts[v] > 0),
    [varsityCounts]
  );

  const allTargetVarsitiesUniqueCount = useMemo(() => {
    if (!loadedChapter || availableVarsities.length === 0) return 0;
    return buildVarsityExamItems(loadedChapter, availableVarsities).length;
  }, [loadedChapter, availableVarsities]);

  const selectedQuestionCount = useMemo(() => {
    if (!loadedChapter) return 0;
    if (examMode === 'varsity') {
      if (selectedVarsities.length === 0) return 0;
      return buildVarsityExamItems(loadedChapter, selectedVarsities).length;
    }
    const set = new Set(selectedTypeKeys);
    return loadedChapter.types
      .filter((t) => set.has(t.typeKey))
      .reduce((sum, t) => sum + t.questions.length, 0);
  }, [loadedChapter, examMode, selectedTypeKeys, selectedVarsities]);

  const handlePaperChange = (paper: 1 | 2) => {
    if (paper === selectedPaper) return;
    setSelectedPaper(paper);
    const list = getFullBankChaptersByPaper(subject, paper);
    const preferred = list.find((c) => c.sourceKind === 'full-md') ?? list[0];
    if (preferred) {
      setSelectedChapterId(preferred.chapterId);
    }
  };

  const handleToggleType = (typeKey: string) => {
    setSelectedTypeKeys((prev) =>
      prev.includes(typeKey) ? prev.filter((k) => k !== typeKey) : [...prev, typeKey]
    );
  };

  const handleSelectAllTypes = () => {
    if (!loadedChapter) return;
    if (selectedTypeKeys.length === loadedChapter.types.length) {
      setSelectedTypeKeys([loadedChapter.types[0]?.typeKey].filter(Boolean));
    } else {
      setSelectedTypeKeys(loadedChapter.types.map((t) => t.typeKey));
    }
  };

  const handleToggleVarsity = (tag: VarsityTag) => {
    if (varsityCounts[tag] === 0) return;
    setSelectedVarsities((prev) =>
      prev.includes(tag) ? prev.filter((v) => v !== tag) : [...prev, tag]
    );
  };

  const handleSelectAllVarsities = () => {
    if (availableVarsities.length === 0) return;
    if (selectedVarsities.length === availableVarsities.length) {
      setSelectedVarsities([availableVarsities[0]]);
    } else {
      setSelectedVarsities([...availableVarsities]);
    }
  };

  const handleStartExam = () => {
    if (!loadedChapter) return;
    const built =
      examMode === 'varsity'
        ? selectedVarsities.length > 0
          ? buildVarsityExamItems(loadedChapter, selectedVarsities, { shuffleQuestions })
          : []
        : selectedTypeKeys.length > 0
        ? buildFullTypeExamItems(loadedChapter, selectedTypeKeys, { shuffleQuestions })
        : [];
    if (built.length === 0) return;

    const now = Date.now();
    examStartedAtRef.current = now;
    questionEnteredAtRef.current = now;
    questionTimesMsRef.current = {};
    currentIdxRef.current = 0;

    setItems(built);
    setCurrentIdx(0);
    setAnswers({});
    setTotalElapsedSec(0);
    setCurrentQuestionSec(0);
    setFinalQuestionTimesMs({});
    setReviewFilter('all');
    setSavedExamRecord(null);
    setExitConfirmOpen(false);
    setSubmitConfirmOpen(false);
    setPhase('running');
  };

  const handleConfirmSubmit = () => {
    flushCurrentQuestionTime();
    const completedAt = Date.now();
    const elapsedSec = Math.max(1, Math.round((completedAt - examStartedAtRef.current) / 1000));
    const snapshotTimes: Record<number, number> = { ...questionTimesMsRef.current };

    setTotalElapsedSec(elapsedSec);
    setFinalQuestionTimesMs(snapshotTimes);
    setSubmitConfirmOpen(false);
    setExitConfirmOpen(false);
    setPhase('results');

    // Save into global Mock History for revisit + per-question timing review
    if (loadedChapter && items.length > 0) {
      const paperBn = loadedChapter.paper === 1 ? '১ম পত্র' : '২য় পত্র';
      let scopeLabel: string;
      if (examMode === 'varsity') {
        const vLabel =
          selectedVarsities.length === availableVarsities.length && availableVarsities.length > 1
            ? 'সব টার্গেট ভার্সিটি'
            : selectedVarsities.join(', ');
        scopeLabel = `ভার্সিটি টেস্ট (${paperBn}) · ${loadedChapter.chapterNameBn} · ${vLabel}`;
      } else {
        const chosenSections = loadedChapter.types.filter((t) =>
          selectedTypeKeys.includes(t.typeKey)
        );
        const typeLabel =
          chosenSections.length === loadedChapter.types.length
            ? 'সব টাইপ'
            : chosenSections.length === 1
            ? chosenSections[0].typeNumber > 0
              ? `টাইপ ${toBnDigits(chosenSections[0].typeNumber)}: ${chosenSections[0].title}`
              : chosenSections[0].title
            : `${toBnDigits(chosenSections.length)}টি টাইপ`;
        scopeLabel = `পূর্ণাঙ্গ টাইপ টেস্ট (${paperBn}) · ${loadedChapter.chapterNameBn} · ${typeLabel}`;
      }

      const mockItems: MockTestQuestionItem[] = items.map((it) => ({
        subject: it.subject,
        subjectNameBn: SUBJECT_LABELS_BN[it.subject],
        chapterId: it.chapterId,
        chapterNameBn: it.chapterNameBn,
        typeTitle: it.typeTitle,
        question: it.question,
      }));
      const typeDisplayMap = new Map<number, number>();
      items.forEach((it) => {
        typeDisplayMap.set(it.question.typeId, it.typeNumber);
      });

      const examNumber = getNextExamNumber();
      const record = buildMockExamHistoryRecord({
        examNumber,
        completedAt,
        subjects: [subject],
        scopeLabel,
        durationLimitSec: 0,
        totalElapsedSec: elapsedSec,
        items: mockItems,
        answers,
        questionTimesMs: snapshotTimes,
        fallbackSubject: subject,
        getDisplayTypeNumber: (_subj, typeId) => typeDisplayMap.get(typeId) ?? 1,
      });
      appendMockExamRecord(record);
      setSavedExamRecord(record);
    }

    playStudyCue('complete', soundEnabled);
  };

  const summary = useMemo(
    () => evaluateFullTypeExam(items, answers, finalQuestionTimesMs, totalElapsedSec),
    [items, answers, finalQuestionTimesMs, totalElapsedSec]
  );

  const filteredReviewItems = useMemo(() => {
    return items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item, idx }) => {
        const picked = answers[idx];
        const isSkipped = picked === null || picked === undefined;
        const isCorrect = !isSkipped && picked === item.question.correctIndex;
        if (reviewFilter === 'wrong') return !isSkipped && !isCorrect;
        if (reviewFilter === 'correct') return isCorrect;
        if (reviewFilter === 'skipped') return isSkipped;
        if (reviewFilter === 'bookmarked') return bookmarkedSigs.has(item.question.signature);
        return true;
      });
  }, [items, answers, reviewFilter, bookmarkedSigs]);

  if (!isOpen) return null;

  const currentItem = items[currentIdx];
  const currentParsed = currentItem ? extractQuestionSourceTag(currentItem.question) : null;
  const currentSourceBadges = splitSourceTagItems(currentParsed?.sourceTag ?? null);
  const currentIsBookmarked = currentItem
    ? bookmarkedSigs.has(currentItem.question.signature)
    : false;
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const fullMdCount = subjectRegistry.filter((c) => c.sourceKind === 'full-md').length;

  const requestClose = () => {
    if (phase === 'running') {
      setSubmitConfirmOpen(false);
      setExitConfirmOpen(true);
    } else {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-black/65 p-0 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-type-exam-title"
      data-testid="full-type-exam-modal"
    >
      <div className="relative flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-4xl flex-col overflow-hidden rounded-none sm:rounded-xl border-0 sm:border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-[var(--border-hairline)] px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <Timer className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="full-type-exam-title"
                className="truncate text-[0.96875rem] sm:text-base font-bold text-[var(--text-primary)]"
              >
                {phase === 'setup'
                  ? `${subjectNameBn} — টাইপ ও ভার্সিটি পরীক্ষা`
                  : phase === 'running'
                  ? `${loadedChapter?.chapterNameBn ?? ''} · ${toBnDigits(currentIdx + 1)}/${toBnDigits(items.length)}`
                  : `ফলাফল ও ব্যাখ্যা — ${loadedChapter?.chapterNameBn ?? ''}`}
              </h2>
              <p className="truncate text-[0.78125rem] sm:text-xs text-[var(--text-secondary)]">
                {phase === 'setup'
                  ? 'পত্র → অধ্যায় → টাইপ বা ভার্সিটি বাছাই · কাউন্টডাউন ছাড়া Stopwatch'
                  : phase === 'running'
                  ? 'কাউন্টডাউন নেই — প্রতি প্রশ্নে ব্যয়িত সময় গণনা হচ্ছে'
                  : `মোট সময়: ${formatStopwatchBn(summary.totalTimeSec)} · গড়: ${formatSecondsBn(summary.avgTimePerQuestionSec)}/প্রশ্ন`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {phase === 'running' && (
              <div
                data-testid="full-type-stopwatch"
                className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2.5 sm:px-3 py-1.5 font-mono text-xs font-bold text-[var(--accent-sage)] tabular-nums"
                title="মোট ব্যয়িত সময় (Stopwatch)"
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{formatStopwatchBn(totalElapsedSec)}</span>
                <span className="hidden sm:inline text-[11px] font-medium text-[var(--text-secondary)]">
                  · এই প্রশ্নে {formatStopwatchBn(currentQuestionSec)}
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={requestClose}
              aria-label="পূর্ণাঙ্গ টাইপ পরীক্ষা বন্ধ করো"
              className="inline-flex h-10 w-10 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* ==================== PHASE 1: SETUP ==================== */}
        {phase === 'setup' && (
          <>
            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 sm:px-5 sm:py-4 space-y-4 sm:space-y-5">
              {/* Step 1: Paper Selector */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                    ১. পত্র নির্বাচন ({subjectNameBn})
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {fullMdCount === subjectRegistry.length
                      ? `সব ${toBnDigits(fullMdCount)}টি অধ্যায়েই সম্পূর্ণ MD ব্যাংক যুক্ত ✓`
                      : `সম্পূর্ণ MD ব্যাংক যুক্ত: ${toBnDigits(fullMdCount)}টি অধ্যায় · বাকিগুলো বাছাইকৃত`}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {([1, 2] as const).map((paper) => {
                    const active = selectedPaper === paper;
                    const paperList = getFullBankChaptersByPaper(subject, paper);
                    const count = paperList.length;
                    const mdCount = paperList.filter((c) => c.sourceKind === 'full-md').length;
                    return (
                      <button
                        key={paper}
                        type="button"
                        data-testid={`full-type-paper-${paper}`}
                        aria-pressed={active}
                        onClick={() => handlePaperChange(paper)}
                        className={`flex min-h-[48px] items-center justify-between gap-1.5 sm:gap-2 rounded-xl border px-3 sm:px-4 py-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-[0.9375rem] sm:text-sm font-bold text-[var(--text-primary)] truncate">
                            {paper === 1 ? '১ম পত্র' : '২য় পত্র'}
                          </div>
                          <div className="text-[0.75rem] sm:text-[11px] text-[var(--text-secondary)] tabular-nums">
                            {toBnDigits(count)} অধ্যায় · MD: {toBnDigits(mdCount)}
                          </div>
                        </div>
                        {active && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Chapter Selector */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  ২. অধ্যায় নির্বাচন
                </span>
                <div data-mobile-stack="true" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {paperChapters.map((ch) => {
                    const active = ch.chapterId === selectedChapterId;
                    const isFullMd = ch.sourceKind === 'full-md';
                    return (
                      <button
                        key={ch.chapterId}
                        type="button"
                        data-testid={`full-type-chapter-${ch.chapterId}`}
                        aria-pressed={active}
                        onClick={() => setSelectedChapterId(ch.chapterId)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[0.9375rem] sm:text-sm font-semibold">
                            অধ্যায় {toBnDigits(ch.chapterNumber)}: {ch.chapterNameBn}
                          </div>
                          <div className="mt-0.5 text-[0.75rem] sm:text-[11px] text-[var(--text-secondary)] tabular-nums">
                            {toBnDigits(ch.typeCount)} টাইপ · মোট {toBnDigits(ch.mcqCount)}টি MCQ
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded border px-1.5 py-0.5 text-[10.5px] font-bold ${
                            isFullMd
                              ? 'border-[var(--accent-sage-border)] bg-[var(--bg-card)] text-[var(--accent-sage)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-muted)]'
                          }`}
                        >
                          {isFullMd ? 'সম্পূর্ণ MD ✓' : 'বাছাইকৃত'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Source status notice for curated chapters */}
              {activeChapterMeta && activeChapterMeta.sourceKind === 'curated' && (
                <div className="rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  <strong>নোট:</strong> এই অধ্যায়ের মূল MD ফাইলটি এখনো আপলোড করা হয়নি, তাই এখন
                  অ্যাপের বাছাইকৃত {toBnDigits(activeChapterMeta.mcqCount)}টি MCQ দিয়ে Stopwatch
                  টাইপ টেস্ট দিতে পারবে। অধ্যায়টির মূল MD ফাইল দিলে এখানকার সব প্রশ্ন স্বয়ংক্রিয়ভাবে
                  ১০০% সম্পূর্ণ MD প্রশ্ন হয়ে যাবে।
                </div>
              )}

              {/* Step 3: Mode Switcher (Type-Wise vs Varsity-Wise) */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                  ৩. পরীক্ষার ধরন বাছাই করো
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="full-exam-mode-type"
                    aria-pressed={examMode === 'type'}
                    onClick={() => setExamMode('type')}
                    className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      examMode === 'type'
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Layers
                        className={`h-4 w-4 shrink-0 ${
                          examMode === 'type'
                            ? 'text-[var(--accent-sage)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[var(--text-primary)]">
                          টাইপভিত্তিক পরীক্ষা
                        </div>
                        <div className="truncate text-[10.5px] text-[var(--text-secondary)]">
                          ১টি, একাধিক বা সব টাইপ
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    data-testid="full-exam-mode-varsity"
                    aria-pressed={examMode === 'varsity'}
                    onClick={() => setExamMode('varsity')}
                    className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      examMode === 'varsity'
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <GraduationCap
                        className={`h-4 w-4 shrink-0 ${
                          examMode === 'varsity'
                            ? 'text-[var(--accent-sage)]'
                            : 'text-[var(--text-muted)]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[var(--text-primary)]">
                          ভার্সিটি-ভিত্তিক পরীক্ষা
                        </div>
                        <div className="truncate text-[10.5px] text-[var(--text-secondary)]">
                          JnU · JU · RU · GST · SUST · CU
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Step 4: Type Selector OR Varsity Selector */}
              {examMode === 'type' ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>৪. টাইপ নির্বাচন (১টি, একাধিক বা সব টাইপ)</span>
                    </span>
                    {loadedChapter && loadedChapter.types.length > 1 && (
                      <button
                        type="button"
                        data-testid="full-type-select-all"
                        onClick={handleSelectAllTypes}
                        className="text-xs font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                      >
                        {selectedTypeKeys.length === loadedChapter.types.length
                          ? 'শুধু ১ম টাইপ রাখো'
                          : `সব ${toBnDigits(loadedChapter.types.length)}টি টাইপ নির্বাচন করো (${toBnDigits(loadedChapter.totalMcqCount)} প্রশ্ন)`}
                      </button>
                    )}
                  </div>

                  {loadingChapter && (
                    <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 text-xs text-[var(--text-secondary)]">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>অধ্যায়ের সম্পূর্ণ প্রশ্ন ব্যাংক লোড হচ্ছে...</span>
                    </div>
                  )}

                  {loadError && (
                    <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] p-3 text-xs text-[var(--accent-terracotta)]">
                      {loadError}
                    </div>
                  )}

                  {loadedChapter && !loadingChapter && (
                    <div data-mobile-stack="true" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {loadedChapter.types.map((sec) => {
                        const picked = selectedTypeKeys.includes(sec.typeKey);
                        return (
                          <button
                            key={sec.typeKey}
                            type="button"
                            aria-pressed={picked}
                            onClick={() => handleToggleType(sec.typeKey)}
                            className={`flex items-center justify-between gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                              picked
                                ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                            }`}
                          >
                            <div className="flex items-start gap-2 min-w-0">
                              <span
                                className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                  picked
                                    ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                                    : 'border-[var(--border-strong)] bg-[var(--bg-card)]'
                                }`}
                              >
                                {picked && <Check className="h-3 w-3" aria-hidden="true" />}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[0.875rem] sm:text-xs font-bold text-[var(--text-primary)] leading-snug">
                                  {sec.typeNumber > 0
                                    ? `টাইপ ${toBnDigits(sec.typeNumber)}: ${sec.title}`
                                    : sec.title}
                                </div>
                              </div>
                            </div>
                            <span className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--text-secondary)] tabular-nums">
                              {toBnDigits(sec.questions.length)}টি
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>৪. ভার্সিটি নির্বাচন (১টি, একাধিক বা সবগুলো)</span>
                    </span>
                    {loadedChapter && availableVarsities.length > 1 && (
                      <button
                        type="button"
                        data-testid="full-varsity-select-all"
                        onClick={handleSelectAllVarsities}
                        className="text-xs font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                      >
                        {selectedVarsities.length === availableVarsities.length
                          ? `শুধু ${availableVarsities[0]} রাখো`
                          : `সব ভার্সিটি নির্বাচন করো (${toBnDigits(allTargetVarsitiesUniqueCount)} প্রশ্ন)`}
                      </button>
                    )}
                  </div>

                  {loadingChapter && (
                    <div className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-6 text-xs text-[var(--text-secondary)]">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>অধ্যায়ের ভার্সিটি প্রশ্ন হিসাব হচ্ছে...</span>
                    </div>
                  )}

                  {loadError && (
                    <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] p-3 text-xs text-[var(--accent-terracotta)]">
                      {loadError}
                    </div>
                  )}

                  {loadedChapter && !loadingChapter && (
                    <>
                      <div data-mobile-stack="true" className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {VARSITY_TAGS.map((tag) => {
                          const count = varsityCounts[tag];
                          const picked = selectedVarsities.includes(tag);
                          const isDisabled = count === 0;
                          return (
                            <button
                              key={tag}
                              type="button"
                              data-testid={`full-varsity-chip-${tag}`}
                              disabled={isDisabled}
                              aria-pressed={picked}
                              onClick={() => handleToggleVarsity(tag)}
                              className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                                isDisabled
                                  ? 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] opacity-45 cursor-not-allowed'
                                  : picked
                                  ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)] cursor-pointer'
                                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer'
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                    picked
                                      ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                                      : 'border-[var(--border-strong)] bg-[var(--bg-card)]'
                                  }`}
                                >
                                  {picked && <Check className="h-3 w-3" aria-hidden="true" />}
                                </span>
                                <span className="truncate text-[0.875rem] sm:text-xs font-bold text-[var(--text-primary)]">
                                  {VARSITY_LABELS_BN[tag]}
                                </span>
                              </div>
                              <span className="shrink-0 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--text-secondary)] tabular-nums">
                                {toBnDigits(count)}টি
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {varsityCounts.SUST === 0 && varsityCounts.GST > 0 && (
                        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                          টিপস: সাস্ট (SUST) ২০২০–২৪ সালে গুচ্ছ (GST)-র অধীনে পরীক্ষা নিয়েছে, তাই সাস্টের বিগত প্রশ্নগুলো গুচ্ছ (GST)-তেও পাবে।
                        </p>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Shuffle Option */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-3">
                <label className="inline-flex items-center gap-2.5 text-xs font-semibold text-[var(--text-primary)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={shuffleQuestions}
                    onChange={(e) => setShuffleQuestions(e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--accent-sage)] cursor-pointer"
                  />
                  <Shuffle className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  <span>প্রশ্নের ক্রম এলোমেলো (Shuffle) করো</span>
                </label>
                <span className="text-[11px] text-[var(--text-muted)]">
                  বন্ধ রাখলে মূল অধ্যায়ের ধারাবাহিক ক্রমে প্রশ্ন আসবে (রিপিট ছাড়া)
                </span>
              </div>
            </div>

            {/* Setup Footer */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3 pb-safe sm:px-5 sm:py-3.5">
              <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                নির্বাচিত:{' '}
                <strong className="text-[var(--text-primary)]">
                  {examMode === 'varsity'
                    ? `${toBnDigits(selectedVarsities.length)}টি ভার্সিটি · মোট ${toBnDigits(selectedQuestionCount)}টি প্রশ্ন`
                    : `${toBnDigits(selectedTypeKeys.length)}টি টাইপ · মোট ${toBnDigits(selectedQuestionCount)}টি প্রশ্ন`}
                </strong>{' '}
                · Stopwatch
              </div>
              <button
                type="button"
                data-testid="full-type-start-btn"
                disabled={loadingChapter || selectedQuestionCount === 0}
                onClick={handleStartExam}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:opacity-45 cursor-pointer tabular-nums"
              >
                <Timer className="h-4 w-4" aria-hidden="true" />
                <span>পরীক্ষা শুরু করো ({toBnDigits(selectedQuestionCount)} প্রশ্ন)</span>
              </button>
            </div>
          </>
        )}

        {/* ==================== PHASE 2: RUNNING (STOPWATCH ONLY) ==================== */}
        {phase === 'running' && currentItem && currentParsed && (
          <>
            {/* Question Number Grid */}
            <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 sm:px-5">
              <div className="flex items-center justify-between gap-2 mb-2 text-[11px] text-[var(--text-secondary)] tabular-nums">
                <span className="shrink-0">
                  উত্তর:{' '}
                  <strong className="text-[var(--accent-sage)]">{toBnDigits(answeredCount)}</strong> /{' '}
                  {toBnDigits(items.length)}
                </span>
                <span className="truncate">
                  {currentItem.typeNumber > 0
                    ? `টাইপ ${toBnDigits(currentItem.typeNumber)}: ${currentItem.typeTitle}`
                    : currentItem.typeTitle}
                </span>
              </div>
              <div className="flex max-h-[68px] flex-wrap gap-1.5 overflow-y-auto pr-1">
                {items.map((_, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[idx] !== null && answers[idx] !== undefined;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => navigateToQuestion(idx)}
                      aria-label={`প্রশ্ন ${toBnDigits(idx + 1)}`}
                      className={`h-8 min-w-[34px] sm:h-7 sm:min-w-[30px] rounded-md border px-1.5 font-mono text-xs sm:text-[11px] font-bold transition-colors tabular-nums cursor-pointer ${
                        isCurrent
                          ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : isAnswered
                          ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      {toBnDigits(idx + 1)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Question Body */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 sm:px-5 sm:py-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--text-primary)] tabular-nums">
                    প্রশ্ন {toBnDigits(currentIdx + 1)} / {toBnDigits(items.length)}
                  </span>
                  {currentSourceBadges.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleQuestionBookmark(currentItem)}
                  aria-pressed={currentIsBookmarked}
                  aria-label={currentIsBookmarked ? 'বুকমার্ক সরাও' : 'প্রশ্নটি বুকমার্ক করো'}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    currentIsBookmarked
                      ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={currentIsBookmarked ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{currentIsBookmarked ? 'বুকমার্কড' : 'বুকমার্ক'}</span>
                </button>
              </div>

              <div className="mb-4 text-[1.09375rem] sm:text-[16.5px] font-semibold leading-[1.68] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={currentParsed.cleanPrompt} />
              </div>

              <div className="space-y-2.5">
                {currentItem.question.options.map((opt, idx) => {
                  const isPicked = answers[currentIdx] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: idx }))}
                      className={`flex min-h-[52px] sm:min-h-[48px] w-full items-center gap-3 rounded-lg border px-3.5 sm:px-4 py-3 text-left text-[1rem] sm:text-[15px] leading-[1.55] transition-colors cursor-pointer ${
                        isPicked
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded border font-mono text-[0.8125rem] sm:text-xs font-bold ${
                          isPicked
                            ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {OPTION_LETTERS_BN[idx] ?? toBnDigits(idx + 1)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <MathText text={opt} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {answers[currentIdx] !== null && answers[currentIdx] !== undefined && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: null }))}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-terracotta)] cursor-pointer"
                  >
                    <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>উত্তর মুছে স্কিপ করো</span>
                  </button>
                </div>
              )}
            </div>

            {/* Running Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 pb-safe sm:px-5 sm:py-3">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => navigateToQuestion(Math.max(0, currentIdx - 1))}
                  className="inline-flex min-h-[42px] sm:min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>আগেরটি</span>
                </button>
                <button
                  type="button"
                  disabled={currentIdx + 1 >= items.length}
                  onClick={() => navigateToQuestion(Math.min(items.length - 1, currentIdx + 1))}
                  className="inline-flex min-h-[42px] sm:min-h-[38px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] disabled:opacity-40 cursor-pointer"
                >
                  <span>পরেরটি</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="hidden text-[11px] text-[var(--text-muted)] md:inline ml-1">
                  ১–৪ উত্তর · ←/→ নেভিগেট · B বুকমার্ক
                </span>
              </div>

              <button
                type="button"
                data-testid="full-type-submit-btn"
                onClick={() => {
                  setExitConfirmOpen(false);
                  setSubmitConfirmOpen(true);
                }}
                className="inline-flex min-h-[42px] sm:min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
              >
                <Flag className="h-4 w-4" aria-hidden="true" />
                <span>সাবমিট করো</span>
              </button>
            </div>

            {/* Exit Confirmation Overlay */}
            {exitConfirmOpen && (
              <div
                data-testid="full-type-exit-confirm"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4"
              >
                <div className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 shadow-2xl space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]">
                      <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        চলমান পরীক্ষা বন্ধ করতে চাও?
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        এখন বন্ধ করলে তোমার দেওয়া {toBnDigits(answeredCount)}টি উত্তর এবং{' '}
                        {formatStopwatchBn(totalElapsedSec)} সময়ের হিসাব সেভ হবে না।
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-testid="full-type-exit-cancel"
                      onClick={() => setExitConfirmOpen(false)}
                      className="min-h-[38px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                    >
                      পরীক্ষা চালিয়ে যাও
                    </button>
                    <button
                      type="button"
                      data-testid="full-type-exit-confirm-btn"
                      onClick={onClose}
                      className="min-h-[38px] rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:opacity-90 cursor-pointer"
                    >
                      হ্যাঁ, বন্ধ করো
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Confirmation Overlay */}
            {submitConfirmOpen && (
              <div
                data-testid="full-type-submit-confirm"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4"
              >
                <div className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 shadow-2xl space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
                      <Flag className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        পরীক্ষাটি কি সাবমিট করবে?
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] font-mono tabular-nums">
                        উত্তর দিয়েছ:{' '}
                        <strong className="text-[var(--accent-sage)]">
                          {toBnDigits(answeredCount)}টি
                        </strong>{' '}
                        · স্কিপ বাকি:{' '}
                        <strong className="text-[var(--text-primary)]">
                          {toBnDigits(Math.max(0, items.length - answeredCount))}টি
                        </strong>{' '}
                        · মোট সময়: {formatStopwatchBn(totalElapsedSec)}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-testid="full-type-submit-cancel"
                      onClick={() => setSubmitConfirmOpen(false)}
                      className="min-h-[38px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                    >
                      ফিরে যাও
                    </button>
                    <button
                      type="button"
                      data-testid="full-type-submit-confirm-btn"
                      onClick={handleConfirmSubmit}
                      className="min-h-[38px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                    >
                      হ্যাঁ, সাবমিট করো
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ==================== PHASE 3: RESULTS & FULL EXPLANATIONS ==================== */}
        {phase === 'results' && (
          <>
            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 sm:px-5 sm:py-4 space-y-4">
              {/* Summary Stat Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 font-mono tabular-nums">
                <div className="rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] p-3 text-center">
                  <div className="text-lg font-bold text-[var(--accent-sage)]">
                    {formatBnSignedScore(summary.netScore)}/{toBnDigits(summary.total)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">নেট স্কোর</div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                  <div className="text-lg font-bold text-[var(--accent-sage)]">
                    {toBnDigits(summary.correct)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">সঠিক (+১)</div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                  <div className="text-lg font-bold text-[var(--accent-terracotta)]">
                    {toBnDigits(summary.wrong)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">ভুল (−০.২৫)</div>
                </div>
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                  <div className="text-lg font-bold text-[var(--text-primary)]">
                    {formatStopwatchBn(summary.totalTimeSec)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">মোট সময়</div>
                </div>
                <div className="col-span-2 sm:col-span-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 text-center">
                  <div className="text-lg font-bold text-[var(--accent-amber)]">
                    {formatSecondsBn(summary.avgTimePerQuestionSec)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">গড় / প্রশ্ন</div>
                </div>
              </div>

              {/* Type-wise breakdown when > 1 type */}
              {summary.typeBreakdown.length > 1 && (
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 space-y-2">
                  <h3 className="text-xs font-bold text-[var(--text-primary)]">
                    টাইপভিত্তিক বিশ্লেষণ
                  </h3>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs">
                    {summary.typeBreakdown.map((tb) => (
                      <div
                        key={tb.typeKey}
                        className="flex items-center justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 py-2 tabular-nums"
                      >
                        <span className="truncate font-semibold text-[var(--text-primary)]">
                          {tb.typeNumber > 0
                            ? `টাইপ ${toBnDigits(tb.typeNumber)}: ${tb.typeTitle}`
                            : tb.typeTitle}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                          <span className="text-[var(--accent-sage)]">{toBnDigits(tb.correct)}✓</span>{' '}
                          ·{' '}
                          <span className="text-[var(--accent-terracotta)]">
                            {toBnDigits(tb.wrong)}✗
                          </span>{' '}
                          · {formatStopwatchBn(tb.totalTimeSec)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Filter Chips for Question Review */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      ['all', `সব (${toBnDigits(items.length)})`],
                      ['wrong', `ভুল (${toBnDigits(summary.wrong)})`],
                      ['correct', `সঠিক (${toBnDigits(summary.correct)})`],
                      ['skipped', `স্কিপ (${toBnDigits(summary.skipped)})`],
                      ['bookmarked', 'বুকমার্কড'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={reviewFilter === key}
                      onClick={() => setReviewFilter(key)}
                      className={`min-h-[32px] rounded-lg border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                        reviewFilter === key
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-[var(--text-muted)]">
                  পরীক্ষাটি হিস্ট্রিতে সেভ হয়েছে
                </span>
              </div>

              {/* Full Question-by-Question Review with Explanations & Per-Question Seconds */}
              <div className="space-y-3">
                {filteredReviewItems.map(({ item, idx }) => {
                  const picked = answers[idx];
                  const isSkipped = picked === null || picked === undefined;
                  const isCorrect = !isSkipped && picked === item.question.correctIndex;
                  const parsed = extractQuestionSourceTag(item.question);
                  const tags = splitSourceTagItems(parsed.sourceTag);
                  const timeSpentSec =
                    Math.round(((finalQuestionTimesMs[idx] ?? 0) / 1000) * 10) / 10;
                  const isSaved = bookmarkedSigs.has(item.question.signature);

                  return (
                    <article
                      key={`${item.question.signature}:${idx}`}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-sm space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-[var(--text-muted)]">
                            প্রশ্ন {toBnDigits(idx + 1)} ·{' '}
                            {item.typeNumber > 0
                              ? `টাইপ ${toBnDigits(item.typeNumber)}`
                              : 'অন্যান্য'}
                          </span>
                          {tags.length > 0 && (
                            <span className="rounded border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-[var(--accent-amber)]">
                              {tags.join(' · ')}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {formatSecondsBn(timeSpentSec)}
                          </span>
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
                          <button
                            type="button"
                            onClick={() => handleToggleQuestionBookmark(item)}
                            aria-pressed={isSaved}
                            className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[11px] font-semibold cursor-pointer ${
                              isSaved
                                ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                                : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <Bookmark
                              className="h-3 w-3"
                              fill={isSaved ? 'currentColor' : 'none'}
                              aria-hidden="true"
                            />
                            <span>{isSaved ? 'বুকমার্কড' : 'বুকমার্ক'}</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-[1rem] sm:text-sm font-semibold leading-[1.65] sm:leading-relaxed text-[var(--text-primary)]">
                        <MathText text={parsed.cleanPrompt} />
                      </p>

                      <div data-mobile-stack="true" className="grid grid-cols-1 gap-1.5 text-[0.875rem] sm:text-xs sm:grid-cols-2">
                        <div className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2.5 py-1.5 text-[var(--text-primary)]">
                          <span className="font-semibold text-[var(--accent-sage)]">সঠিক: </span>
                          <MathText text={item.question.options[item.question.correctIndex]} />
                        </div>
                        {!isSkipped && !isCorrect && (
                          <div className="rounded border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-2.5 py-1.5 text-[var(--text-primary)]">
                            <span className="font-semibold text-[var(--accent-terracotta)]">
                              তোমার উত্তর:{' '}
                            </span>
                            <MathText text={item.question.options[picked]} />
                          </div>
                        )}
                      </div>

                      {/* Full MD Explanation */}
                      <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 text-[0.875rem] leading-[1.68] sm:text-xs sm:leading-relaxed text-[var(--text-secondary)] space-y-1">
                        <div>
                          <strong className="text-[var(--text-primary)]">ব্যাখ্যা: </strong>
                          <MathText text={item.question.explanation.whyThisValue} />
                        </div>
                        {item.question.explanation.steps.length > 0 && (
                          <ul className="mt-1 list-disc space-y-0.5 pl-4">
                            {item.question.explanation.steps.map((st, sIdx) => (
                              <li key={sIdx}>
                                <MathText text={st} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Results Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3 pb-safe sm:px-5">
              {onOpenHistory && savedExamRecord ? (
                <button
                  type="button"
                  onClick={() => onOpenHistory(savedExamRecord.id)}
                  className="inline-flex min-h-[40px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-sage)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  <History className="h-4 w-4" aria-hidden="true" />
                  <span>হিস্ট্রি</span>
                </button>
              ) : (
                <div />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex min-h-[40px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 sm:px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>আবার দাও</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[40px] sm:min-h-[38px] rounded-lg bg-[var(--btn-primary-bg)] px-4 sm:px-5 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                >
                  সম্পন্ন
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
