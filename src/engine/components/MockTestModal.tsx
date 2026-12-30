import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Atom,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eraser,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  FlaskConical,
  History,
  Loader2,
  Play,
  RotateCcw,
  Sigma,
  Sparkles,
  X,
} from 'lucide-react';
import {
  loadSubjectBundle,
  READY_CHAPTERS_INDEX,
  SUBJECT_LABELS_BN,
  SUBJECT_STORAGE_PREFIX,
  SUBJECT_SUMMARY_STATS,
} from '../../data/subjectStats';
import type {
  ChapterMeta,
  GeneratedQuestion,
  StudySubjectId,
  StudyTypeItem,
} from '../types';
import {
  formatBnSignedScore,
  formatCountdownMmSs,
  OPTION_LETTERS_BN,
  toBnDigits,
} from '../utils/bn';
import {
  appendMockExamRecord,
  buildMockExamHistoryRecord,
  formatSecondsBn,
  getNextExamNumber,
  loadBookmarkedQuestions,
  loadMockSeenMap,
  markMockQuestionsSeen,
  resetMockSeenMap,
  toggleBookmarkedQuestionInStorage,
  type MockExamHistoryRecord,
  type MockSeenMap,
} from '../utils/mockHistoryStorage';
import {
  buildMockTestQuestions,
  buildMultiSubjectMockTestQuestions,
  evaluateMockTest,
  MOCK_TEST_DURATION_SECONDS,
  MOCK_TEST_QUESTION_COUNT,
  type MockTestQuestionItem,
  type MultiSubjectMockSource,
} from '../utils/quizEngine';
import {
  buildChapterTypeNumberMap,
  extractQuestionSourceTag,
  splitSourceTagItems,
} from '../utils/questionMeta';
import { playStudyCue } from '../utils/sound';
import { appendMistakesToSubjectStorage } from '../utils/storage';
import { MathText } from './MathText';

interface MockTestModalProps {
  isOpen: boolean;
  /** Pre-selected subject(s) when modal opens (e.g., [currentSubject] in workspace, or all 3 in SubjectHub) */
  defaultSubjects?: readonly StudySubjectId[];
  /** Current workspace subject if opened from inside a subject workspace */
  currentSubject?: StudySubjectId | null;
  chapters?: readonly ChapterMeta[];
  types?: readonly StudyTypeItem[];
  typeNumberById?: ReadonlyMap<number, number>;
  activeChapterId?: string | null;
  getDeckForType?: (typeId: number) => GeneratedQuestion[];
  soundEnabled: boolean;
  onRecordMockMistakes?: (
    wrongItems: Array<{ question: GeneratedQuestion; selectedIndex: number }>
  ) => void;
  onJumpToWeakType: (
    chapterId: string,
    typeId: number,
    targetSubject?: StudySubjectId
  ) => void;
  onOpenHistory?: (examId?: string) => void;
  onClose: () => void;
}

type MockPhase = 'setup' | 'running' | 'results';

interface MockPreset {
  id: string;
  perSubject: number;
  totalQuestions: number;
  durationSec: number;
  label: string;
  detail: string;
}

const ORDERED_SUBJECTS: readonly StudySubjectId[] = ['physics', 'chemistry', 'math'] as const;

const SUBJECT_ICON: Record<StudySubjectId, React.ReactNode> = {
  physics: <Atom className="h-4 w-4 shrink-0" aria-hidden="true" />,
  chemistry: <FlaskConical className="h-4 w-4 shrink-0" aria-hidden="true" />,
  math: <Sigma className="h-4 w-4 shrink-0" aria-hidden="true" />,
};

function getPresetsForSubjectCount(subjectCount: number): MockPreset[] {
  if (subjectCount === 1) {
    return [
      {
        id: 's1-15',
        perSubject: MOCK_TEST_QUESTION_COUNT,
        totalQuestions: 15,
        durationSec: MOCK_TEST_DURATION_SECONDS,
        label: '১৫ প্রশ্ন · ১১ মিনিট',
        detail: 'স্ট্যান্ডার্ড দ্রুত মক',
      },
      {
        id: 's1-25',
        perSubject: 25,
        totalQuestions: 25,
        durationSec: 18 * 60,
        label: '২৫ প্রশ্ন · ১৮ মিনিট',
        detail: 'পূর্ণাঙ্গ অধ্যায় যাচাই',
      },
    ];
  }
  if (subjectCount === 2) {
    return [
      {
        id: 's2-10',
        perSubject: 10,
        totalQuestions: 20,
        durationSec: 15 * 60,
        label: '২০ প্রশ্ন · ১৫ মিনিট',
        detail: 'প্রতি বিষয়ে ১০টি করে',
      },
      {
        id: 's2-15',
        perSubject: 15,
        totalQuestions: 30,
        durationSec: 22 * 60,
        label: '৩০ প্রশ্ন · ২২ মিনিট',
        detail: 'প্রতি বিষয়ে ১৫টি করে',
      },
    ];
  }
  return [
    {
      id: 's3-10',
      perSubject: 10,
      totalQuestions: 30,
      durationSec: 22 * 60,
      label: '৩০ প্রশ্ন · ২২ মিনিট',
      detail: 'প্রতি বিষয়ে ১০টি (দ্রুত)',
    },
    {
      id: 's3-15',
      perSubject: 15,
      totalQuestions: 45,
      durationSec: 33 * 60,
      label: '৪৫ প্রশ্ন · ৩৩ মিনিট',
      detail: 'প্রতি বিষয়ে ১৫টি (স্ট্যান্ডার্ড)',
    },
    {
      id: 's3-20',
      perSubject: 20,
      totalQuestions: 60,
      durationSec: 45 * 60,
      label: '৬০ প্রশ্ন · ৪৫ মিনিট',
      detail: "প্রতি বিষয়ে ২০টি (ফুল 'A' ইউনিট)",
    },
  ];
}

function defaultPresetForCount(subjectCount: number): string {
  if (subjectCount === 1) return 's1-15';
  if (subjectCount === 2) return 's2-15';
  return 's3-15';
}

export const MockTestModal: React.FC<MockTestModalProps> = ({
  isOpen,
  defaultSubjects,
  currentSubject = null,
  chapters = [],
  types = [],
  typeNumberById,
  activeChapterId = null,
  getDeckForType,
  soundEnabled,
  onRecordMockMistakes,
  onJumpToWeakType,
  onOpenHistory,
  onClose,
}) => {
  const initialSubjects = useMemo<StudySubjectId[]>(() => {
    if (defaultSubjects && defaultSubjects.length > 0) {
      return ORDERED_SUBJECTS.filter((s) => defaultSubjects.includes(s));
    }
    if (currentSubject) return [currentSubject];
    return [...ORDERED_SUBJECTS];
  }, [defaultSubjects, currentSubject]);

  const [selectedSubjects, setSelectedSubjects] = useState<StudySubjectId[]>(initialSubjects);
  const [scope, setScope] = useState<'all' | 'active'>('all');
  const [selectedChaptersBySubject, setSelectedChaptersBySubject] = useState<
    Record<StudySubjectId, string[]>
  >({ physics: [], chemistry: [], math: [] });
  const [chapterPickerOpen, setChapterPickerOpen] = useState(false);
  const [selectedTypeIds, setSelectedTypeIds] = useState<number[]>([]);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(() =>
    defaultPresetForCount(initialSubjects.length)
  );
  const [seenMap, setSeenMap] = useState<MockSeenMap>(() => loadMockSeenMap());
  const [bookmarkedSigs, setBookmarkedSigs] = useState<Set<string>>(
    () => new Set(loadBookmarkedQuestions().map((r) => r.signature))
  );
  const [phase, setPhase] = useState<MockPhase>('setup');
  const [loadingBundles, setLoadingBundles] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [items, setItems] = useState<MockTestQuestionItem[]>([]);
  const [typeNumberMaps, setTypeNumberMaps] = useState<
    Partial<Record<StudySubjectId, ReadonlyMap<number, number>>>
  >({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [remainingSec, setRemainingSec] = useState(MOCK_TEST_DURATION_SECONDS);
  const [showReview, setShowReview] = useState(false);
  const [savedExamRecord, setSavedExamRecord] = useState<MockExamHistoryRecord | null>(null);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [submitConfirmOpen, setSubmitConfirmOpen] = useState(false);

  const endTimestampRef = useRef<number>(0);
  const examStartedAtRef = useRef<number>(0);
  const examDurationLimitRef = useRef<number>(MOCK_TEST_DURATION_SECONDS);
  const examScopeLabelRef = useRef<string>('');
  const questionTimesMsRef = useRef<Record<number, number>>({});
  const questionEnteredAtRef = useRef<number>(0);
  const currentIdxRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedSubjects(initialSubjects);
    setScope('all');
    setSelectedChaptersBySubject({ physics: [], chemistry: [], math: [] });
    setChapterPickerOpen(false);
    setSelectedTypeIds([]);
    setSelectedPresetId(defaultPresetForCount(initialSubjects.length));
    setSeenMap(loadMockSeenMap());
    setBookmarkedSigs(new Set(loadBookmarkedQuestions().map((r) => r.signature)));
    setPhase('setup');
    setLoadingBundles(false);
    setLoadError(null);
    setItems([]);
    setCurrentIdx(0);
    currentIdxRef.current = 0;
    setAnswers({});
    setRemainingSec(MOCK_TEST_DURATION_SECONDS);
    setShowReview(false);
    setSavedExamRecord(null);
    setExitConfirmOpen(false);
    setSubmitConfirmOpen(false);
    questionTimesMsRef.current = {};
    submittedRef.current = false;
  }, [isOpen, initialSubjects]);

  const presets = useMemo(
    () => getPresetsForSubjectCount(selectedSubjects.length),
    [selectedSubjects.length]
  );

  const activePreset = useMemo(
    () => presets.find((p) => p.id === selectedPresetId) ?? presets[0],
    [presets, selectedPresetId]
  );

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) ?? chapters[0] ?? null,
    [chapters, activeChapterId]
  );

  const activeChapterTypes = useMemo(() => {
    if (!activeChapter) return [];
    return types.filter((t) => t.chapterId === activeChapter.id);
  }, [types, activeChapter]);

  const canUseActiveChapterScope =
    selectedSubjects.length === 1 &&
    currentSubject !== null &&
    selectedSubjects[0] === currentSubject &&
    activeChapter !== null;

  const getDisplayTypeNumber = useCallback(
    (subj: StudySubjectId | undefined, typeId: number): number => {
      if (subj && typeNumberMaps[subj]) {
        return typeNumberMaps[subj]!.get(typeId) ?? typeId;
      }
      if (typeNumberById) {
        return typeNumberById.get(typeId) ?? typeId;
      }
      return typeId;
    },
    [typeNumberMaps, typeNumberById]
  );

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
    },
    [flushCurrentQuestionTime]
  );

  const handleToggleSubject = (subj: StudySubjectId) => {
    setSelectedSubjects((prev) => {
      const exists = prev.includes(subj);
      let next: StudySubjectId[];
      if (exists) {
        if (prev.length <= 1) return prev; // Keep at least 1 subject selected
        next = prev.filter((s) => s !== subj);
      } else {
        next = ORDERED_SUBJECTS.filter((s) => prev.includes(s) || s === subj);
      }
      setSelectedPresetId(defaultPresetForCount(next.length));
      if (next.length > 1 || next[0] !== currentSubject) {
        setScope('all');
        setSelectedTypeIds([]);
      }
      return next;
    });
  };

  const handleToggleTypeChip = (typeId: number) => {
    setSelectedTypeIds((prev) =>
      prev.includes(typeId) ? prev.filter((id) => id !== typeId) : [...prev, typeId]
    );
  };

  const handleToggleChapterChoice = (subj: StudySubjectId, chapterId: string) => {
    setSelectedChaptersBySubject((prev) => {
      const list = prev[subj];
      const nextList = list.includes(chapterId)
        ? list.filter((id) => id !== chapterId)
        : [...list, chapterId];
      return { ...prev, [subj]: nextList };
    });
    if (subj === currentSubject) {
      setScope('all');
      setSelectedTypeIds([]);
    }
  };

  const handleClearSubjectChapters = (subj: StudySubjectId) => {
    setSelectedChaptersBySubject((prev) => ({ ...prev, [subj]: [] }));
  };

  const totalCustomChaptersSelected = useMemo(
    () =>
      selectedSubjects.reduce(
        (sum, subj) => sum + (selectedChaptersBySubject[subj]?.length ?? 0),
        0
      ),
    [selectedSubjects, selectedChaptersBySubject]
  );

  const requestCloseModal = useCallback(() => {
    if (phase === 'running') {
      setSubmitConfirmOpen(false);
      setExitConfirmOpen(true);
    } else {
      onClose();
    }
  }, [phase, onClose]);

  const handleToggleQuestionBookmark = useCallback(
    (item: MockTestQuestionItem) => {
      const subj: StudySubjectId = item.subject ?? currentSubject ?? 'physics';
      const updated = toggleBookmarkedQuestionInStorage({
        signature: item.question.signature,
        subject: subj,
        subjectNameBn: item.subjectNameBn ?? SUBJECT_LABELS_BN[subj],
        chapterId: item.chapterId,
        chapterNameBn: item.chapterNameBn,
        typeId: item.question.typeId,
        typeDisplayNumber: getDisplayTypeNumber(subj, item.question.typeId),
        typeTitle: item.typeTitle,
        question: item.question,
        bookmarkedAt: Date.now(),
      });
      setBookmarkedSigs(new Set(updated.map((r) => r.signature)));
    },
    [currentSubject, getDisplayTypeNumber]
  );

  const submitExam = useCallback(
    (finalItems: MockTestQuestionItem[], finalAnswers: Record<number, number | null>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      flushCurrentQuestionTime();

      const completedAt = Date.now();
      const totalElapsedSec = Math.max(
        1,
        Math.round((completedAt - examStartedAtRef.current) / 1000)
      );

      const groupedBySubject: Record<
        StudySubjectId,
        Array<{ question: GeneratedQuestion; selectedIndex: number }>
      > = {
        physics: [],
        chemistry: [],
        math: [],
      };
      const currentSubjWrong: Array<{ question: GeneratedQuestion; selectedIndex: number }> = [];
      const seenEntries: Array<{ subject: StudySubjectId; signature: string }> = [];

      finalItems.forEach((item, idx) => {
        const targetSubj: StudySubjectId = item.subject ?? currentSubject ?? 'physics';
        seenEntries.push({ subject: targetSubj, signature: item.question.signature });

        const chosen = finalAnswers[idx];
        if (chosen !== null && chosen !== undefined && chosen !== item.question.correctIndex) {
          const rec = { question: item.question, selectedIndex: chosen };
          groupedBySubject[targetSubj].push(rec);
          if (!currentSubject || targetSubj === currentSubject) {
            currentSubjWrong.push(rec);
          }
        }
      });

      // Mark all questions in this completed mock test as seen (for unseen-first prioritization!)
      const updatedSeen = markMockQuestionsSeen(seenEntries);
      setSeenMap(updatedSeen);

      // Update active workspace mistake state immediately if open
      if (currentSubjWrong.length > 0 && onRecordMockMistakes) {
        onRecordMockMistakes(currentSubjWrong);
      }

      // Persist mistakes for any other selected subjects directly to their isolated localStorage
      ORDERED_SUBJECTS.forEach((subj) => {
        const list = groupedBySubject[subj];
        if (list.length === 0) return;
        if (subj === currentSubject && onRecordMockMistakes) return;
        appendMistakesToSubjectStorage(SUBJECT_STORAGE_PREFIX[subj], list);
      });

      // Save full per-exam history record (with per-question timing, answers, explanations)
      const examNumber = getNextExamNumber();
      const examSubjects = ORDERED_SUBJECTS.filter((s) =>
        finalItems.some((it) => (it.subject ?? currentSubject ?? 'physics') === s)
      );
      const record = buildMockExamHistoryRecord({
        examNumber,
        completedAt,
        subjects: examSubjects.length > 0 ? examSubjects : selectedSubjects,
        scopeLabel: examScopeLabelRef.current,
        durationLimitSec: examDurationLimitRef.current,
        totalElapsedSec,
        items: finalItems,
        answers: finalAnswers,
        questionTimesMs: { ...questionTimesMsRef.current },
        fallbackSubject: currentSubject ?? 'physics',
        getDisplayTypeNumber,
      });
      appendMockExamRecord(record);
      setSavedExamRecord(record);

      playStudyCue('complete', soundEnabled);
      setExitConfirmOpen(false);
      setSubmitConfirmOpen(false);
      setPhase('results');
    },
    [
      currentSubject,
      flushCurrentQuestionTime,
      getDisplayTypeNumber,
      onRecordMockMistakes,
      selectedSubjects,
      soundEnabled,
    ]
  );

  // Drift-free countdown (auto-submits at 00:00)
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

  // Keyboard shortcuts: safe Esc confirmation + 1-4 answer, ArrowLeft/ArrowRight nav, 0/Backspace skip, B bookmark
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (phase === 'running') {
          if (exitConfirmOpen) {
            setExitConfirmOpen(false);
          } else if (submitConfirmOpen) {
            setSubmitConfirmOpen(false);
          } else {
            setExitConfirmOpen(true);
          }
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

  const computeScopeLabel = (chosenSubjects: StudySubjectId[]): string => {
    if (chosenSubjects.length === 1) {
      const subj = chosenSubjects[0];
      const subjLabel = SUBJECT_LABELS_BN[subj];
      const customIds = selectedChaptersBySubject[subj] ?? [];
      if (customIds.length > 0) {
        if (customIds.length === 1) {
          const chName =
            READY_CHAPTERS_INDEX[subj].find((c) => c.id === customIds[0])?.nameBn ??
            chapters.find((c) => c.id === customIds[0])?.nameBn ??
            '১ অধ্যায়';
          return `${subjLabel} · ${chName}`;
        }
        return `${subjLabel} · নির্বাচিত ${toBnDigits(customIds.length)} অধ্যায়`;
      }
      if (canUseActiveChapterScope && scope === 'active' && activeChapter) {
        if (selectedTypeIds.length > 0) {
          const typeNums = selectedTypeIds
            .map((id) => toBnDigits(getDisplayTypeNumber(currentSubject!, id)))
            .join(', ');
          return `${subjLabel} · ${activeChapter.nameBn} (টাইপ ${typeNums})`;
        }
        return `${subjLabel} · ${activeChapter.nameBn}`;
      }
      return `${subjLabel} · সব অধ্যায়`;
    }
    const customTotal = chosenSubjects.reduce(
      (sum, s) => sum + (selectedChaptersBySubject[s]?.length ?? 0),
      0
    );
    const suffix = customTotal > 0 ? ` (নির্বাচিত ${toBnDigits(customTotal)} অধ্যায়)` : '';
    if (chosenSubjects.length === 2) {
      return `${SUBJECT_LABELS_BN[chosenSubjects[0]]} + ${SUBJECT_LABELS_BN[chosenSubjects[1]]}${suffix}`;
    }
    return `৩ বিষয় পূর্ণাঙ্গ 'A' ইউনিট${suffix}`;
  };

  const startMockTest = async () => {
    setLoadError(null);
    const chosenSubjects = ORDERED_SUBJECTS.filter((s) => selectedSubjects.includes(s));
    if (chosenSubjects.length === 0) return;

    const latestSeen = loadMockSeenMap();
    setSeenMap(latestSeen);
    const label = computeScopeLabel(chosenSubjects);

    // Fast synchronous path: single-subject matching current workspace
    if (
      chosenSubjects.length === 1 &&
      currentSubject &&
      chosenSubjects[0] === currentSubject &&
      getDeckForType &&
      chapters.length > 0 &&
      types.length > 0
    ) {
      const effectiveScope = canUseActiveChapterScope ? scope : 'all';
      const customChapterIds = selectedChaptersBySubject[currentSubject] ?? [];
      const built = buildMockTestQuestions({
        scope: effectiveScope,
        activeChapterId: activeChapter?.id ?? null,
        chapterIds: customChapterIds.length > 0 ? customChapterIds : undefined,
        chapters,
        types,
        getDeckForType,
        typeIds:
          customChapterIds.length === 0 &&
          effectiveScope === 'active' &&
          selectedTypeIds.length > 0
            ? selectedTypeIds
            : undefined,
        seenSignatures: new Set(latestSeen[currentSubject]),
        count: activePreset.perSubject,
      }).map((item) => ({
        ...item,
        subject: currentSubject,
        subjectNameBn: SUBJECT_LABELS_BN[currentSubject],
      }));
      if (built.length === 0) {
        setLoadError('নির্বাচিত অংশে কোনো প্রশ্ন পাওয়া যায়নি।');
        return;
      }

      const now = Date.now();
      submittedRef.current = false;
      examStartedAtRef.current = now;
      examDurationLimitRef.current = activePreset.durationSec;
      examScopeLabelRef.current = label;
      questionTimesMsRef.current = {};
      questionEnteredAtRef.current = now;
      currentIdxRef.current = 0;

      setTypeNumberMaps({
        [currentSubject]: typeNumberById ?? buildChapterTypeNumberMap(types),
      });
      setItems(built);
      setCurrentIdx(0);
      setAnswers({});
      setShowReview(false);
      setSavedExamRecord(null);
      setRemainingSec(activePreset.durationSec);
      endTimestampRef.current = now + activePreset.durationSec * 1000;
      setPhase('running');
      return;
    }

    // Dynamic lazy load path for 2-subject, 3-subject, or cross-subject mock test
    setLoadingBundles(true);
    try {
      const loadedSources: MultiSubjectMockSource[] = await Promise.all(
        chosenSubjects.map(async (subj) => {
          const seenSet = new Set(latestSeen[subj]);
          const customChapterIds = selectedChaptersBySubject[subj] ?? [];
          if (
            subj === currentSubject &&
            getDeckForType &&
            chapters.length > 0 &&
            types.length > 0
          ) {
            return {
              subject: subj,
              subjectNameBn: SUBJECT_LABELS_BN[subj],
              chapters,
              types,
              getDeckForType,
              scope: 'all' as const,
              chapterIds: customChapterIds.length > 0 ? customChapterIds : undefined,
              seenSignatures: seenSet,
            };
          }
          const bundle = await loadSubjectBundle(subj);
          return {
            subject: bundle.subject,
            subjectNameBn: bundle.subjectNameBn,
            chapters: bundle.chapters,
            types: bundle.types,
            getDeckForType: bundle.getDeckForType,
            scope: 'all' as const,
            chapterIds: customChapterIds.length > 0 ? customChapterIds : undefined,
            seenSignatures: seenSet,
          };
        })
      );

      const maps: Partial<Record<StudySubjectId, ReadonlyMap<number, number>>> = {};
      loadedSources.forEach((src) => {
        maps[src.subject] = buildChapterTypeNumberMap(src.types);
      });

      const built = buildMultiSubjectMockTestQuestions({
        sources: loadedSources,
        perSubjectCount: activePreset.perSubject,
      });

      if (built.length === 0) {
        setLoadError('প্রশ্ন লোড করা যায়নি। আবার চেষ্টা করো।');
        setLoadingBundles(false);
        return;
      }

      const now = Date.now();
      submittedRef.current = false;
      examStartedAtRef.current = now;
      examDurationLimitRef.current = activePreset.durationSec;
      examScopeLabelRef.current = label;
      questionTimesMsRef.current = {};
      questionEnteredAtRef.current = now;
      currentIdxRef.current = 0;

      setTypeNumberMaps(maps);
      setItems(built);
      setCurrentIdx(0);
      setAnswers({});
      setShowReview(false);
      setSavedExamRecord(null);
      setRemainingSec(activePreset.durationSec);
      endTimestampRef.current = now + activePreset.durationSec * 1000;
      setLoadingBundles(false);
      setPhase('running');
    } catch {
      setLoadError('বিষয়ের প্রশ্ন লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করো।');
      setLoadingBundles(false);
    }
  };

  const results = useMemo(() => evaluateMockTest(items, answers), [items, answers]);

  const unseenSummary = useMemo(() => {
    let totalAvailable = 0;
    let totalSeen = 0;
    for (const subj of selectedSubjects) {
      const total = SUBJECT_SUMMARY_STATS[subj].uniqueQuestions;
      const seenCount = Math.min(total, seenMap[subj]?.length ?? 0);
      totalAvailable += total;
      totalSeen += seenCount;
    }
    return {
      totalAvailable,
      totalSeen,
      remainingUnseen: Math.max(0, totalAvailable - totalSeen),
    };
  }, [selectedSubjects, seenMap]);

  const subjectSections = useMemo(() => {
    const sections: Array<{
      subject: StudySubjectId;
      subjectNameBn: string;
      startIdx: number;
      endIdx: number;
      answered: number;
    }> = [];
    items.forEach((item, idx) => {
      if (!item.subject) return;
      const last = sections[sections.length - 1];
      const isAns = answers[idx] !== null && answers[idx] !== undefined;
      if (last && last.subject === item.subject) {
        last.endIdx = idx;
        if (isAns) last.answered += 1;
      } else {
        sections.push({
          subject: item.subject,
          subjectNameBn: item.subjectNameBn ?? SUBJECT_LABELS_BN[item.subject],
          startIdx: idx,
          endIdx: idx,
          answered: isAns ? 1 : 0,
        });
      }
    });
    return sections;
  }, [items, answers]);

  if (!isOpen) return null;

  const currentItem = items[currentIdx];
  const currentParsed = currentItem ? extractQuestionSourceTag(currentItem.question) : null;
  const currentSourceBadges = splitSourceTagItems(currentParsed?.sourceTag ?? null);
  const currentIsBookmarked = currentItem
    ? bookmarkedSigs.has(currentItem.question.signature)
    : false;
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const isMultiSubjectRunning = subjectSections.length > 1;
  const activeSection = isMultiSubjectRunning
    ? subjectSections.find((sec) => currentIdx >= sec.startIdx && currentIdx <= sec.endIdx) ??
      subjectSections[0]
    : null;

  const navStart = activeSection ? activeSection.startIdx : 0;
  const navEnd = activeSection ? activeSection.endIdx : items.length - 1;

  const modeBadgeLabel =
    selectedSubjects.length === 1
      ? `১ বিষয় · ${SUBJECT_LABELS_BN[selectedSubjects[0]]}`
      : selectedSubjects.length === 2
      ? '২ বিষয় সমন্বিত'
      : "৩ বিষয় পূর্ণাঙ্গ 'A' ইউনিট";

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center bg-black/65 p-0 sm:p-5 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-mock-title"
    >
      <div className="relative flex h-[100dvh] sm:h-auto sm:max-h-[92vh] w-full sm:max-w-3xl flex-col overflow-hidden rounded-none sm:rounded-xl border-0 sm:border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 border-b border-[var(--border-hairline)] px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <h2 id="study-mock-title" className="truncate text-[0.96875rem] sm:text-base font-bold text-[var(--text-primary)]">
              {phase === 'setup'
                ? `মক টেস্ট (${modeBadgeLabel})`
                : phase === 'results' && savedExamRecord
                ? `পরীক্ষা #${toBnDigits(savedExamRecord.examNumber)} · ফলাফল`
                : `মক টেস্ট (${toBnDigits(items.length)} প্রশ্ন)`}
            </h2>
            <p className="truncate text-[0.78125rem] sm:text-xs text-[var(--text-secondary)]">
              সঠিক +১ · ভুল −০.২৫ · স্কিপ ০ · অটো-সেভ
            </p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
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
              onClick={requestCloseModal}
              aria-label="মক টেস্ট বন্ধ করো"
              className="inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Phase 1: Setup */}
        {phase === 'setup' && (
          <div className="flex-1 overflow-y-auto px-3.5 py-4 pb-safe sm:p-6">
            <div className="space-y-5">
              {/* Step 1: Select 1, 2, or 3 Subjects */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    ১. বিষয় নির্বাচন করো (১, ২ বা ৩টি বিষয়)
                  </h3>
                  <span className="text-xs font-medium text-[var(--accent-sage)]">
                    {toBnDigits(selectedSubjects.length)}টি নির্বাচিত
                  </span>
                </div>

                <div data-mobile-stack="true" className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {ORDERED_SUBJECTS.map((subj) => {
                    const checked = selectedSubjects.includes(subj);
                    const stats = SUBJECT_SUMMARY_STATS[subj];
                    const seenCount = Math.min(stats.uniqueQuestions, seenMap[subj]?.length ?? 0);
                    const unseenLeft = Math.max(0, stats.uniqueQuestions - seenCount);
                    return (
                      <button
                        key={subj}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        data-testid={`mock-subject-${subj}`}
                        onClick={() => handleToggleSubject(subj)}
                        className={`flex items-start justify-between gap-2.5 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                          checked
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-sm font-bold text-[var(--text-primary)]">
                            <span
                              className={
                                checked ? 'text-[var(--accent-sage)]' : 'text-[var(--text-muted)]'
                              }
                            >
                              {SUBJECT_ICON[subj]}
                            </span>
                            <span className="truncate">{SUBJECT_LABELS_BN[subj]}</span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                            {toBnDigits(stats.readyChapters)} অধ্যায় · নতুন বাকি{' '}
                            <strong className="text-[var(--text-primary)]">
                              {toBnDigits(unseenLeft)}
                            </strong>
                            /{toBnDigits(stats.uniqueQuestions)}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked
                              ? 'border-[var(--accent-sage)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-card)]'
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Scope Selector (All Chapters vs Active Chapter + Optional Type Selection) */}
              {canUseActiveChapterScope && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    অধ্যায় ও টাইপ পরিসর ({SUBJECT_LABELS_BN[currentSubject!]})
                  </h3>
                  <div data-mobile-stack="true" className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          setScope('all');
                          setSelectedTypeIds([]);
                          if (currentSubject) handleClearSubjectChapters(currentSubject);
                        }}
                        className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                          scope === 'all' &&
                          (currentSubject
                            ? (selectedChaptersBySubject[currentSubject]?.length ?? 0) === 0
                            : true)
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="text-sm font-bold text-[var(--text-primary)]">
                          সব অধ্যায় (সুষম বণ্টন)
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          সব {toBnDigits(chapters.length)}টি অধ্যায় থেকে সমানুপাতিক প্রশ্ন
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setScope('active');
                          if (currentSubject) handleClearSubjectChapters(currentSubject);
                        }}
                        data-testid="mock-scope-active-chapter"
                        className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                          scope === 'active' &&
                          (currentSubject
                            ? (selectedChaptersBySubject[currentSubject]?.length ?? 0) === 0
                            : true)
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="text-sm font-bold text-[var(--text-primary)]">
                          শুধু বর্তমান অধ্যায় (অথবা নির্দিষ্ট টাইপ)
                        </div>
                        <div className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                          {activeChapter?.nameBn}
                        </div>
                      </button>
                    </div>

                    {/* Optional Type-wise Picker when active chapter is selected */}
                    {scope === 'active' &&
                      (currentSubject
                        ? (selectedChaptersBySubject[currentSubject]?.length ?? 0) === 0
                        : true) &&
                      activeChapterTypes.length > 1 && (
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[var(--text-secondary)]">
                              টাইপ নির্বাচন (ঐচ্ছিক):{' '}
                              <strong className="text-[var(--text-primary)]">
                                {selectedTypeIds.length === 0
                                  ? `সব ${toBnDigits(activeChapterTypes.length)}টি টাইপ`
                                  : `${toBnDigits(selectedTypeIds.length)}টি টাইপ নির্বাচিত`}
                              </strong>
                            </span>
                            {selectedTypeIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedTypeIds([])}
                                className="text-xs font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                              >
                                সব টাইপ নাও
                              </button>
                            )}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {activeChapterTypes.map((t) => {
                              const picked = selectedTypeIds.includes(t.id);
                              const num = getDisplayTypeNumber(currentSubject!, t.id);
                              return (
                                <button
                                  key={t.id}
                                  type="button"
                                  aria-pressed={picked}
                                  onClick={() => handleToggleTypeChip(t.id)}
                                  className={`min-h-[32px] rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                    picked
                                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                                      : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                  }`}
                                >
                                  টাইপ {toBnDigits(num)}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                  </div>
                )}

                {/* Collapsible Multi-Chapter Custom Picker (works for 1, 2, or 3 subjects!) */}
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                  <button
                    type="button"
                    data-testid="mock-multi-chapter-toggle"
                    aria-expanded={chapterPickerOpen}
                    onClick={() => setChapterPickerOpen((v) => !v)}
                    className="flex min-h-[42px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>
                      নির্দিষ্ট অধ্যায় বাছাই করো (ঐচ্ছিক · একাধিক অধ্যায়)
                      {totalCustomChaptersSelected > 0 && (
                        <span className="ml-2 rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                          {toBnDigits(totalCustomChaptersSelected)} অধ্যায় নির্বাচিত
                        </span>
                      )}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                        chapterPickerOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {chapterPickerOpen && (
                    <div
                      data-testid="mock-multi-chapter-panel"
                      className="space-y-3 border-t border-[var(--border-hairline)] px-3.5 py-3"
                    >
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        কোনো অধ্যায় টিক না দিলে ওই বিষয়ের সব অধ্যায় থেকে প্রশ্ন নেওয়া হবে।
                      </p>
                      {selectedSubjects.map((subj) => {
                        const subjChapters = READY_CHAPTERS_INDEX[subj];
                        const pickedList = selectedChaptersBySubject[subj] ?? [];
                        return (
                          <div key={subj} className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                                <span className="text-[var(--accent-sage)]">
                                  {SUBJECT_ICON[subj]}
                                </span>
                                <span>{SUBJECT_LABELS_BN[subj]}</span>
                                <span className="font-normal text-[var(--text-muted)] tabular-nums">
                                  (
                                  {pickedList.length === 0
                                    ? `সব ${toBnDigits(subjChapters.length)} অধ্যায়`
                                    : `${toBnDigits(pickedList.length)}/${toBnDigits(subjChapters.length)}`}
                                  )
                                </span>
                              </span>
                              {pickedList.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => handleClearSubjectChapters(subj)}
                                  className="text-[11px] font-semibold text-[var(--accent-sage)] hover:underline cursor-pointer"
                                >
                                  সব অধ্যায় নাও
                                </button>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {subjChapters.map((ch) => {
                                const isPicked = pickedList.includes(ch.id);
                                return (
                                  <button
                                    key={ch.id}
                                    type="button"
                                    aria-pressed={isPicked}
                                    data-testid={`mock-ch-chip-${subj}-${ch.id}`}
                                    onClick={() => handleToggleChapterChoice(subj, ch.id)}
                                    className={`min-h-[30px] rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                                      isPicked
                                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] font-semibold text-[var(--accent-sage)]'
                                        : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                    }`}
                                  >
                                    {ch.nameBn}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              {/* Step 2: Question Count & Duration Preset */}
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  ২. প্রশ্ন সংখ্যা ও সময় বাছাই করো
                </h3>
                <div
                  data-mobile-stack="true"
                  className={`mt-2.5 grid grid-cols-1 gap-2.5 ${
                    presets.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                  }`}
                >
                  {presets.map((preset) => {
                    const isSelected = activePreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setSelectedPresetId(preset.id)}
                        className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="font-mono text-sm font-bold text-[var(--text-primary)] tabular-nums">
                          {preset.label}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                          {preset.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Unseen-First Priority Info Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)]/70 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 text-[var(--text-primary)]">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                    aria-hidden="true"
                  />
                  <span>
                    আগে না-আসা প্রশ্ন অগ্রাধিকার চালু আছে · নতুন বাকি{' '}
                    <strong className="font-mono text-[var(--accent-sage)] tabular-nums">
                      {toBnDigits(unseenSummary.remainingUnseen)}/{toBnDigits(unseenSummary.totalAvailable)}
                    </strong>
                  </span>
                </div>
                {unseenSummary.totalSeen > 0 && (
                  <button
                    type="button"
                    onClick={() => setSeenMap(resetMockSeenMap())}
                    className="font-semibold text-[var(--text-secondary)] underline-offset-2 hover:text-[var(--text-primary)] hover:underline cursor-pointer"
                  >
                    নতুন সাইকেল রিসেট
                  </button>
                )}
              </div>

              {/* Exam Summary Strip */}
              <div className="grid grid-cols-3 gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-center text-xs tabular-nums">
                <div>
                  <div className="font-mono text-lg font-bold text-[var(--text-primary)]">
                    {toBnDigits(activePreset.totalQuestions)}টি
                  </div>
                  <div className="text-[var(--text-secondary)]">মোট ইউনিক প্রশ্ন</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[var(--accent-sage)]">
                    {formatCountdownMmSs(activePreset.durationSec)}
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

              {loadError && (
                <div className="rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent-terracotta)]">
                  {loadError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  data-testid="mock-start-btn"
                  disabled={loadingBundles || selectedSubjects.length === 0}
                  onClick={() => void startMockTest()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {loadingBundles ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>প্রশ্ন তৈরি হচ্ছে...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>মক টেস্ট শুরু করো</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Phase 2: Running */}
        {phase === 'running' && currentItem && (
          <>
            <div className="flex-1 overflow-y-auto px-3.5 py-4 sm:px-6 sm:py-5">
              {/* Subject Section Switcher Tabs (shown when 2+ subjects selected) */}
              {isMultiSubjectRunning && (
                <div
                  className="mb-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
                  role="tablist"
                  aria-label="মক টেস্ট বিষয় সেকশন"
                >
                  {subjectSections.map((sec) => {
                    const isSecActive = activeSection?.subject === sec.subject;
                    const secTotal = sec.endIdx - sec.startIdx + 1;
                    return (
                      <button
                        key={sec.subject}
                        type="button"
                        role="tab"
                        aria-selected={isSecActive}
                        onClick={() => navigateToQuestion(sec.startIdx)}
                        className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-md px-3 py-1 text-xs font-bold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                          isSecActive
                            ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {SUBJECT_ICON[sec.subject]}
                        <span>{sec.subjectNameBn}</span>
                        <span className="font-mono text-[11px] opacity-85">
                          ({toBnDigits(sec.answered)}/{toBnDigits(secTotal)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Clickable Question Navigator */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="navigation"
                aria-label="প্রশ্ন নেভিগেটর"
              >
                {items.slice(navStart, navEnd + 1).map((navItem, offset) => {
                  const idx = navStart + offset;
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[idx] !== null && answers[idx] !== undefined;
                  const isSaved = bookmarkedSigs.has(navItem.question.signature);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => navigateToQuestion(idx)}
                      aria-label={`প্রশ্ন ${toBnDigits(idx + 1)}`}
                      className={`relative h-8 w-8 rounded-md font-mono text-xs font-bold transition-colors tabular-nums cursor-pointer ${
                        isCurrent
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : isAnswered
                          ? 'border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      {toBnDigits(idx + 1)}
                      {isSaved && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--accent-amber)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5">
                    {isMultiSubjectRunning && currentItem.subjectNameBn && (
                      <>
                        <span className="font-bold text-[var(--text-primary)]">
                          {currentItem.subjectNameBn}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{currentItem.chapterNameBn}</span>
                    <span className="rounded border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                      টাইপ{' '}
                      {toBnDigits(
                        getDisplayTypeNumber(currentItem.subject, currentItem.question.typeId)
                      )}
                    </span>
                  </span>
                  {currentSourceBadges.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]">
                      <span>বিগত বছর:</span>
                      <span className="font-mono">{currentSourceBadges.join(' · ')}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono tabular-nums">
                    উত্তর: {toBnDigits(answeredCount)}/{toBnDigits(items.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleQuestionBookmark(currentItem)}
                    aria-pressed={currentIsBookmarked}
                    data-testid="mock-running-bookmark-btn"
                    className={`inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      currentIsBookmarked
                        ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Bookmark
                      className="h-3.5 w-3.5 shrink-0"
                      fill={currentIsBookmarked ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                    <span>{currentIsBookmarked ? 'বুকমার্কড' : 'বুকমার্ক'}</span>
                  </button>
                </div>
              </div>

              <div className="mt-2.5 text-[1.09375rem] sm:text-[17px] font-semibold leading-[1.68] sm:leading-relaxed text-[var(--text-primary)]">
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
                      className={`flex min-h-[52px] sm:min-h-[48px] w-full items-center gap-3 rounded-lg border px-3.5 sm:px-4 py-3 text-left text-[1rem] sm:text-[15.5px] leading-[1.55] transition-colors cursor-pointer ${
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
                data-testid="mock-submit-btn"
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

            {/* Safe Inline Exit Confirmation Overlay (prevents accidental Esc/X exam loss) */}
            {exitConfirmOpen && (
              <div
                data-testid="mock-exit-confirm"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
              >
                <div className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 shadow-2xl space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]">
                      <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">
                        চলমান মক টেস্ট বন্ধ করতে চাও?
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        এখন বন্ধ করলে তোমার দেওয়া {toBnDigits(answeredCount)}টি উত্তর সেভ হবে না এবং পরীক্ষাটি বাতিল হয়ে যাবে।
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-testid="mock-exit-cancel-btn"
                      onClick={() => setExitConfirmOpen(false)}
                      className="min-h-[38px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                    >
                      পরীক্ষা চালিয়ে যাও
                    </button>
                    <button
                      type="button"
                      data-testid="mock-exit-confirm-btn"
                      onClick={onClose}
                      className="min-h-[38px] rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:opacity-90 cursor-pointer"
                    >
                      হ্যাঁ, বন্ধ করো
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Safe Inline Submit Confirmation Overlay */}
            {submitConfirmOpen && (
              <div
                data-testid="mock-submit-confirm"
                className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[1px]"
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
                        উত্তর দিয়েছ: <strong className="text-[var(--accent-sage)]">{toBnDigits(answeredCount)}টি</strong> · স্কিপ বাকি:{' '}
                        <strong className="text-[var(--text-primary)]">
                          {toBnDigits(Math.max(0, items.length - answeredCount))}টি
                        </strong>{' '}
                        · সময় বাকি: {formatCountdownMmSs(remainingSec)}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      data-testid="mock-submit-cancel-btn"
                      onClick={() => setSubmitConfirmOpen(false)}
                      className="min-h-[38px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                    >
                      ফিরে যাও
                    </button>
                    <button
                      type="button"
                      data-testid="mock-submit-confirm-btn"
                      onClick={() => submitExam(items, answers)}
                      className="min-h-[38px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                    >
                      নিশ্চিত সাবমিট করো
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Phase 3: Results */}
        {phase === 'results' && (
          <div className="flex-1 overflow-y-auto px-3.5 py-4 pb-safe sm:px-6 sm:py-5 space-y-5">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-5 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
                <span>
                  {savedExamRecord
                    ? `পরীক্ষা #${toBnDigits(savedExamRecord.examNumber)} · হিস্ট্রিতে সেভ হয়েছে`
                    : 'মক টেস্ট ফলাফল'}
                </span>
                {savedExamRecord && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-[var(--accent-sage)]">
                      মোট সময়: {formatSecondsBn(savedExamRecord.totalElapsedSec)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      গড়: {formatSecondsBn(savedExamRecord.avgTimePerQuestionSec)}/প্রশ্ন
                    </span>
                  </>
                )}
              </div>
              <div className="mt-1.5 font-mono text-3xl font-bold tabular-nums text-[var(--accent-sage)]">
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

            {/* Subject-wise Breakdown (when 2+ subjects selected) */}
            {results.subjectBreakdown.length > 1 && (
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  বিষয়ভিত্তিক ফলাফল
                </h3>
                <div data-mobile-stack="true" className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {results.subjectBreakdown.map((sb) => (
                    <div
                      key={sb.subject}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                          <span className="text-[var(--accent-sage)]">
                            {SUBJECT_ICON[sb.subject]}
                          </span>
                          <span>{sb.subjectNameBn}</span>
                        </span>
                        <span className="font-mono text-sm font-bold text-[var(--accent-sage)] tabular-nums">
                          {formatBnSignedScore(sb.netScore)}/{toBnDigits(sb.total)}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[11px] tabular-nums">
                        <span className="text-[var(--accent-sage)]">
                          ✓{toBnDigits(sb.correct)}
                        </span>
                        <span className="text-[var(--accent-terracotta)]">
                          ✕{toBnDigits(sb.wrong)}
                        </span>
                        <span className="text-[var(--text-muted)]">
                          −{toBnDigits(sb.skipped)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Per-chapter summary */}
            {results.chapterBreakdown.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  অধ্যায়ভিত্তিক সারসংক্ষেপ
                </h3>
                <div className="mt-2 space-y-2">
                  {results.chapterBreakdown.map((ch) => (
                    <div
                      key={`${ch.subject ?? 'single'}:${ch.chapterId}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-sm"
                    >
                      <span className="min-w-0 truncate font-semibold text-[var(--text-primary)]">
                        {results.subjectBreakdown.length > 1 && ch.subjectNameBn && (
                          <span className="mr-1.5 text-xs font-medium text-[var(--text-muted)]">
                            [{ch.subjectNameBn}]
                          </span>
                        )}
                        {ch.chapterNameBn}
                      </span>
                      <span className="font-mono text-xs tabular-nums flex shrink-0 items-center gap-3">
                        <span className="text-[var(--accent-sage)]">
                          ✓{toBnDigits(ch.correct)}
                        </span>
                        <span className="text-[var(--accent-terracotta)]">
                          ✕{toBnDigits(ch.wrong)}
                        </span>
                        <span className="text-[var(--text-muted)]">
                          −{toBnDigits(ch.skipped)}
                        </span>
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
                      key={`${wt.subject ?? 'single'}:${wt.typeId}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] px-3.5 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="inline-flex flex-wrap items-center gap-1.5 font-mono text-xs font-bold text-[var(--accent-terracotta)]">
                          {results.subjectBreakdown.length > 1 && wt.subjectNameBn && (
                            <span className="text-[var(--text-secondary)]">
                              {wt.subjectNameBn} ·
                            </span>
                          )}
                          <span className="rounded border border-[var(--accent-terracotta-border)] bg-[var(--bg-card)] px-1.5 py-0.5 tabular-nums">
                            টাইপ {toBnDigits(getDisplayTypeNumber(wt.subject, wt.typeId))}
                          </span>
                          <span>({toBnDigits(wt.wrongCount)} ভুল)</span>
                        </span>
                        <div className="truncate font-medium text-[var(--text-primary)]">
                          <MathText text={wt.typeTitle} />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToWeakType(wt.chapterId, wt.typeId, wt.subject)}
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

            {/* Full Review Toggle (with Time Spent, Bookmark Button, & Full Explanation) */}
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
                    <span>সব {toBnDigits(items.length)}টি প্রশ্নের উত্তর, সময় ও ব্যাখ্যা দেখো</span>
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
                    const timeSpentSec = savedExamRecord?.items[idx]?.timeSpentSec ?? 0;
                    const isSaved = bookmarkedSigs.has(item.question.signature);

                    return (
                      <div
                        key={`${item.subject ?? 's'}:${item.question.signature}:${idx}`}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 text-sm space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[var(--text-muted)]">
                              প্রশ্ন {toBnDigits(idx + 1)}
                              {results.subjectBreakdown.length > 1 && item.subjectNameBn
                                ? ` · ${item.subjectNameBn}`
                                : ''}
                              {' · '}টাইপ{' '}
                              {toBnDigits(
                                getDisplayTypeNumber(item.subject, item.question.typeId)
                              )}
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
                              aria-label={isSaved ? 'বুকমার্ক সরাও' : 'প্রশ্নটি বুকমার্ক করো'}
                              className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[11px] font-semibold transition-colors cursor-pointer ${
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

                        {/* Explanation Box */}
                        <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 text-[0.875rem] leading-[1.68] sm:text-xs sm:leading-relaxed text-[var(--text-secondary)] space-y-1">
                          <div>
                            <strong className="text-[var(--text-primary)]">সূত্র: </strong>
                            <MathText text={item.question.explanation.formulaUsed} />
                          </div>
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
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-4">
              {onOpenHistory && savedExamRecord ? (
                <button
                  type="button"
                  onClick={() => onOpenHistory(savedExamRecord.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-sage)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  <History className="h-4 w-4" aria-hidden="true" />
                  <span>হিস্ট্রিতে দেখো</span>
                </button>
              ) : (
                <div />
              )}

              <div className="flex flex-wrap items-center gap-2">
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
          </div>
        )}
      </div>
    </div>
  );
};
