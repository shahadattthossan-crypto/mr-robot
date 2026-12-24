import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Check,
  CheckCircle2,
  Clock,
  Eraser,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  FlaskConical,
  Loader2,
  Play,
  RotateCcw,
  Sigma,
  X,
} from 'lucide-react';
import {
  loadSubjectBundle,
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
  const [selectedPresetId, setSelectedPresetId] = useState<string>(() =>
    defaultPresetForCount(initialSubjects.length)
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

  const endTimestampRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedSubjects(initialSubjects);
    setScope('all');
    setSelectedPresetId(defaultPresetForCount(initialSubjects.length));
    setPhase('setup');
    setLoadingBundles(false);
    setLoadError(null);
    setItems([]);
    setCurrentIdx(0);
    setAnswers({});
    setRemainingSec(MOCK_TEST_DURATION_SECONDS);
    setShowReview(false);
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
      }
      return next;
    });
  };

  const submitExam = useCallback(
    (finalItems: MockTestQuestionItem[], finalAnswers: Record<number, number | null>) => {
      if (submittedRef.current) return;
      submittedRef.current = true;

      const groupedBySubject: Record<
        StudySubjectId,
        Array<{ question: GeneratedQuestion; selectedIndex: number }>
      > = {
        physics: [],
        chemistry: [],
        math: [],
      };
      const currentSubjWrong: Array<{ question: GeneratedQuestion; selectedIndex: number }> = [];

      finalItems.forEach((item, idx) => {
        const chosen = finalAnswers[idx];
        if (chosen !== null && chosen !== undefined && chosen !== item.question.correctIndex) {
          const rec = { question: item.question, selectedIndex: chosen };
          const targetSubj = item.subject ?? currentSubject;
          if (targetSubj) {
            groupedBySubject[targetSubj].push(rec);
          }
          if (!currentSubject || targetSubj === currentSubject) {
            currentSubjWrong.push(rec);
          }
        }
      });

      // Update active workspace state immediately if open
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

      playStudyCue('complete', soundEnabled);
      setPhase('results');
    },
    [currentSubject, onRecordMockMistakes, soundEnabled]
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

  const canUseActiveChapterScope =
    selectedSubjects.length === 1 &&
    currentSubject !== null &&
    selectedSubjects[0] === currentSubject &&
    activeChapter !== null;

  const startMockTest = async () => {
    setLoadError(null);
    const chosenSubjects = ORDERED_SUBJECTS.filter((s) => selectedSubjects.includes(s));
    if (chosenSubjects.length === 0) return;

    // Fast synchronous path: single-subject matching current workspace
    if (
      chosenSubjects.length === 1 &&
      currentSubject &&
      chosenSubjects[0] === currentSubject &&
      getDeckForType &&
      chapters.length > 0 &&
      types.length > 0
    ) {
      const built = buildMockTestQuestions({
        scope: canUseActiveChapterScope ? scope : 'all',
        activeChapterId: activeChapter?.id ?? null,
        chapters,
        types,
        getDeckForType,
        count: activePreset.perSubject,
      }).map((item) => ({
        ...item,
        subject: currentSubject,
        subjectNameBn: SUBJECT_LABELS_BN[currentSubject],
      }));
      if (built.length === 0) return;

      submittedRef.current = false;
      setTypeNumberMaps({
        [currentSubject]: typeNumberById ?? buildChapterTypeNumberMap(types),
      });
      setItems(built);
      setCurrentIdx(0);
      setAnswers({});
      setShowReview(false);
      setRemainingSec(activePreset.durationSec);
      endTimestampRef.current = Date.now() + activePreset.durationSec * 1000;
      setPhase('running');
      return;
    }

    // Dynamic lazy load path for 2-subject, 3-subject, or cross-subject mock test
    setLoadingBundles(true);
    try {
      const loadedSources: MultiSubjectMockSource[] = await Promise.all(
        chosenSubjects.map(async (subj) => {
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

      submittedRef.current = false;
      setTypeNumberMaps(maps);
      setItems(built);
      setCurrentIdx(0);
      setAnswers({});
      setShowReview(false);
      setRemainingSec(activePreset.durationSec);
      endTimestampRef.current = Date.now() + activePreset.durationSec * 1000;
      setLoadingBundles(false);
      setPhase('running');
    } catch {
      setLoadError('বিষয়ের প্রশ্ন লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করো।');
      setLoadingBundles(false);
    }
  };

  const results = useMemo(() => evaluateMockTest(items, answers), [items, answers]);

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

  const getDisplayTypeNumber = (subj: StudySubjectId | undefined, typeId: number): number => {
    if (subj && typeNumberMaps[subj]) {
      return typeNumberMaps[subj]!.get(typeId) ?? typeId;
    }
    if (typeNumberById) {
      return typeNumberById.get(typeId) ?? typeId;
    }
    return typeId;
  };

  if (!isOpen) return null;

  const currentItem = items[currentIdx];
  const currentParsed = currentItem ? extractQuestionSourceTag(currentItem.question) : null;
  const currentSourceBadges = splitSourceTagItems(currentParsed?.sourceTag ?? null);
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
              {phase === 'setup'
                ? `মক টেস্ট (${modeBadgeLabel})`
                : `মক টেস্ট (${toBnDigits(items.length)} প্রশ্ন)`}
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

                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {ORDERED_SUBJECTS.map((subj) => {
                    const checked = selectedSubjects.includes(subj);
                    const stats = SUBJECT_SUMMARY_STATS[subj];
                    return (
                      <button
                        key={subj}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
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
                            {toBnDigits(stats.readyChapters)} অধ্যায় · {toBnDigits(stats.uniqueQuestions)} প্রশ্ন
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

              {/* Optional Scope Selector when single current subject is selected */}
              {canUseActiveChapterScope && (
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    অধ্যায় পরিসর ({SUBJECT_LABELS_BN[currentSubject!]})
                  </h3>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setScope('all')}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        scope === 'all'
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
                      onClick={() => setScope('active')}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        scope === 'active'
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <div className="text-sm font-bold text-[var(--text-primary)]">
                        শুধু বর্তমান অধ্যায়
                      </div>
                      <div className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                        {activeChapter?.nameBn}
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Question Count & Duration Preset */}
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  ২. প্রশ্ন সংখ্যা ও সময় বাছাই করো
                </h3>
                <div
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
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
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
                        onClick={() => setCurrentIdx(sec.startIdx)}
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

              {/* Clickable Question Navigator (scoped to active subject section when multi-subject) */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="navigation"
                aria-label="প্রশ্ন নেভিগেটর"
              >
                {items.slice(navStart, navEnd + 1).map((_, offset) => {
                  const idx = navStart + offset;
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
                <span className="font-mono tabular-nums">
                  মোট উত্তর: {toBnDigits(answeredCount)}/{toBnDigits(items.length)}
                </span>
              </div>

              <div className="mt-2.5 text-[17px] font-semibold leading-relaxed text-[var(--text-primary)]">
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

            {/* Subject-wise Breakdown (when 2+ subjects selected) */}
            {results.subjectBreakdown.length > 1 && (
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  বিষয়ভিত্তিক ফলাফল
                </h3>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
                    <span>সব {toBnDigits(items.length)}টি প্রশ্নের রিভিউ দেখো</span>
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
                        key={`${item.subject ?? 's'}:${item.question.signature}:${idx}`}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-sm"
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
                              <span className="font-semibold text-[var(--accent-terracotta)]">
                                তোমার উত্তর:{' '}
                              </span>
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
