import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  ClipboardCheck,
  Download,
  FlaskConical,
  History,
  LayoutGrid,
  List,
  Moon,
  NotebookPen,
  RotateCcw,
  Search,
  Shuffle,
  Sigma,
  SlidersHorizontal,
  Sun,
  Timer,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  PRIORITY_LABELS,
  VARSITY_TAGS,
  type ChapterMeta,
  type GeneratedQuestion,
  type MasteryMap,
  type MistakeRecord,
  type PriorityTier,
  type SmartPatternDef,
  type SmartProgressMap,
  type SmartStage,
  type StudySubjectId,
  type StudyTheme,
  type StudyTypeItem,
  type VarsityTag,
} from '../types';
import { toBnDigits } from '../utils/bn';
import {
  computeChapterStats,
  computeOverallStudyStats,
  getTypeMasteryProgress,
  pickRandomPracticeType,
} from '../utils/quizEngine';
import {
  getSmartTopicStatus,
  recordSmartInfiniteRound,
  recordSmartPatternAnswer,
} from '../utils/smartPractice';
import {
  applyFullAppBackup,
  buildFullAppBackupJson,
  clearSubjectProgress,
  getSubjectStorageKeys,
  loadBookmarks,
  loadLastChapterId,
  loadMastery,
  loadMistakes,
  loadSmartProgress,
  loadSound,
  parseFullAppBackupJson,
  parseSubjectBackupJson,
  recordMasteryAnswer,
  removeMistakeBySignature,
  saveBookmarks,
  saveLastChapterId,
  saveMastery,
  saveMistakes,
  saveSmartProgress,
  saveSound,
  toggleBookmarkId,
  upsertMistakeRecord,
} from '../utils/storage';
import { buildChapterTypeNumberMap, computePriorityTierCounts } from '../utils/questionMeta';
import {
  loadMockHistory,
  MOCK_STORE_UPDATED_EVENT,
} from '../utils/mockHistoryStorage';
import { hasFullBankForSubject } from '../../data/fullBankRegistry';
import { PWAInstallButton } from '../../components/PWAInstallButton';
import { TypeCard } from './TypeCard';
import { TypeSidebarToc } from './TypeSidebarToc';
import { MobileTocDrawer } from './MobileTocDrawer';
import { PracticeModal } from './PracticeModal';
import { SmartPracticeModal } from './SmartPracticeModal';
import { lazyWithRetry } from '../utils/lazyWithRetry';
import { MistakeNotebookModal } from './MistakeNotebookModal';

const MockTestModal = lazyWithRetry(() =>
  import('./MockTestModal').then((m) => ({ default: m.MockTestModal }))
);
const MockHistoryModal = lazyWithRetry(() =>
  import('./MockHistoryModal').then((m) => ({ default: m.MockHistoryModal }))
);
const FullTypeExamModal = lazyWithRetry(() =>
  import('./FullTypeExamModal').then((m) => ({ default: m.FullTypeExamModal }))
);

interface SubjectStudyWorkspaceProps {
  subject: StudySubjectId;
  storagePrefix: string;
  brandLabel: string;
  emptyStateTitle: string;
  emptyStateSubtitle: string;
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  initialChapterId?: string | null;
  initialFocusTypeId?: number | null;
  getDeckForType: (typeId: number) => GeneratedQuestion[];
  getUniqueCountForType: (typeId: number) => number;
  getSmartPatternsForType: (typeId: number) => readonly SmartPatternDef[];
  theme: StudyTheme;
  onToggleTheme: () => void;
  onSetTheme: (theme: StudyTheme) => void;
  onSwitchSubject: (subject: StudySubjectId) => void;
  onNavigateToSubjectType?: (subject: StudySubjectId, chapterId: string, typeId: number) => void;
  onOpenHub: () => void;
}

type VarsityFilter = 'all' | VarsityTag;
type PriorityFilter = 'all' | PriorityTier;

const SUBJECT_GENITIVE_BN: Record<StudySubjectId, string> = {
  physics: 'পদার্থবিজ্ঞানের',
  chemistry: 'রসায়নের',
  math: 'উচ্চতর গণিতের',
};

function matchesSearchQuery(
  item: StudyTypeItem,
  displayNumber: number,
  normalizedQuery: string
): boolean {
  if (!normalizedQuery) return true;
  const haystacks = [
    String(displayNumber),
    toBnDigits(displayNumber),
    `টাইপ ${displayNumber}`,
    `টাইপ ${toBnDigits(displayNumber)}`,
    item.title,
    item.speedShortcut,
    item.varsityTrap,
    item.backgroundConcept,
    item.writtenTip ?? '',
    ...item.varsityTags,
    ...item.examTags,
    ...(item.mustKnowSummary ?? []),
    ...item.shortcutBreakdown,
    ...item.whenAndUnits,
    ...item.solvingCards.flatMap((c) => [c.label, c.latex ?? '', c.rule ?? '', c.note ?? '']),
  ];
  return haystacks.some((h) => h.toLowerCase().includes(normalizedQuery));
}

export const SubjectStudyWorkspace: React.FC<SubjectStudyWorkspaceProps> = ({
  subject,
  storagePrefix,
  brandLabel,
  emptyStateTitle,
  emptyStateSubtitle,
  chapters,
  types,
  initialChapterId,
  initialFocusTypeId,
  getDeckForType,
  getUniqueCountForType,
  getSmartPatternsForType,
  theme,
  onToggleTheme,
  onSetTheme,
  onSwitchSubject,
  onNavigateToSubjectType,
  onOpenHub,
}) => {
  const storageKeys = useMemo(() => getSubjectStorageKeys(storagePrefix), [storagePrefix]);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSound(storageKeys));
  const [masteryMap, setMasteryMap] = useState<MasteryMap>(() => loadMastery(storageKeys));
  const [smartProgressMap, setSmartProgressMap] = useState<SmartProgressMap>(() =>
    loadSmartProgress(storageKeys)
  );
  const [mistakes, setMistakes] = useState<MistakeRecord[]>(() => loadMistakes(storageKeys));
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => loadBookmarks(storageKeys));

  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialChapterId && chapters.some((c) => c.id === initialChapterId)) {
      return initialChapterId;
    }
    const savedChapter = loadLastChapterId(storageKeys);
    if (savedChapter && chapters.some((c) => c.id === savedChapter)) {
      return savedChapter;
    }
    return chapters[0]?.id ?? '';
  });
  const [searchAllChapters, setSearchAllChapters] = useState(false);
  const [varsityFilter, setVarsityFilter] = useState<VarsityFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Accordion expansion per Type ID (collapsed by default!)
  const [expandedIds, setExpandedIds] = useState<Set<number>>(() => new Set());
  const [activeTypeId, setActiveTypeId] = useState<number | null>(null);

  // Inline 2-step reset confirmation & mobile ergonomics drawers
  const [confirmReset, setConfirmReset] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [mobileChapterSheetOpen, setMobileChapterSheetOpen] = useState(false);

  // Modals
  const [practiceType, setPracticeType] = useState<StudyTypeItem | null>(null);
  const [smartPracticeType, setSmartPracticeType] = useState<StudyTypeItem | null>(null);
  const [mockOpen, setMockOpen] = useState(false);
  const [fullTypeExamOpen, setFullTypeExamOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyInitialExamId, setHistoryInitialExamId] = useState<string | null>(null);
  const [historyCount, setHistoryCount] = useState<number>(() => loadMockHistory().length);
  const [mistakesOpen, setMistakesOpen] = useState(false);

  // JSON Backup feedback
  const [backupNotice, setBackupNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activeMobileFilterCount =
    (varsityFilter !== 'all' ? 1 : 0) + (priorityFilter !== 'all' ? 1 : 0);

  useEffect(() => {
    if (initialChapterId && chapters.some((c) => c.id === initialChapterId)) {
      setActiveChapterId(initialChapterId);
      setSearchAllChapters(false);
    }
  }, [initialChapterId, chapters]);

  useEffect(() => {
    if (initialFocusTypeId == null) return;
    setSearchAllChapters(false);
    setVarsityFilter('all');
    setPriorityFilter('all');
    setBookmarksOnly(false);
    setSearchQuery('');
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(initialFocusTypeId);
      return next;
    });
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`study-type-${subject}-${initialFocusTypeId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [initialFocusTypeId, subject]);

  useEffect(() => {
    if (activeChapterId) {
      saveLastChapterId(storageKeys, activeChapterId);
    }
  }, [storageKeys, activeChapterId]);

  useEffect(() => {
    saveMastery(storageKeys, masteryMap);
  }, [storageKeys, masteryMap]);

  useEffect(() => {
    saveSmartProgress(storageKeys, smartProgressMap);
  }, [storageKeys, smartProgressMap]);

  useEffect(() => {
    saveMistakes(storageKeys, mistakes);
  }, [storageKeys, mistakes]);

  useEffect(() => {
    saveBookmarks(storageKeys, bookmarkedIds);
  }, [storageKeys, bookmarkedIds]);

  useEffect(() => {
    saveSound(storageKeys, soundEnabled);
  }, [storageKeys, soundEnabled]);

  useEffect(() => {
    const syncHistory = () => setHistoryCount(loadMockHistory().length);
    window.addEventListener(MOCK_STORE_UPDATED_EVENT, syncHistory);
    return () => window.removeEventListener(MOCK_STORE_UPDATED_EVENT, syncHistory);
  }, []);

  const hasChapters = chapters.length > 0;
  const hasPlayableQuestions = useMemo(
    () => types.some((t) => getUniqueCountForType(t.id) > 0),
    [types, getUniqueCountForType]
  );

  const typesById = useMemo(() => new Map(types.map((t) => [t.id, t])), [types]);
  const typeNumberById = useMemo(() => buildChapterTypeNumberMap(types), [types]);

  const overallStats = useMemo(
    () => computeOverallStudyStats(types, getUniqueCountForType, masteryMap),
    [types, getUniqueCountForType, masteryMap]
  );

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) ?? chapters[0] ?? null,
    [chapters, activeChapterId]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const chapterTypes = useMemo(() => {
    if (!activeChapter) return [];
    return types.filter((t) => t.chapterId === activeChapter.id);
  }, [types, activeChapter]);

  const scopeBaseTypes = useMemo(() => {
    return searchAllChapters || !activeChapter ? types : chapterTypes;
  }, [types, activeChapter, searchAllChapters, chapterTypes]);

  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const handleToggleBookmark = useCallback((typeId: number) => {
    setBookmarkedIds((prev) => toggleBookmarkId(prev, typeId));
  }, []);

  const passesBaseSearchAndVarsity = useCallback(
    (item: StudyTypeItem) => {
      if (varsityFilter !== 'all' && !item.varsityTags.includes(varsityFilter)) return false;
      const displayNumber = typeNumberById.get(item.id) ?? item.id;
      if (!matchesSearchQuery(item, displayNumber, normalizedQuery)) return false;
      return true;
    },
    [varsityFilter, normalizedQuery, typeNumberById]
  );

  const passesNonPriorityFilters = useCallback(
    (item: StudyTypeItem) => {
      if (!passesBaseSearchAndVarsity(item)) return false;
      if (bookmarksOnly && !bookmarkedSet.has(item.id)) return false;
      return true;
    },
    [passesBaseSearchAndVarsity, bookmarksOnly, bookmarkedSet]
  );

  const passesFilters = useCallback(
    (item: StudyTypeItem) => {
      if (!passesNonPriorityFilters(item)) return false;
      if (priorityFilter !== 'all' && item.tier !== priorityFilter) return false;
      return true;
    },
    [passesNonPriorityFilters, priorityFilter]
  );

  const tierCounts = useMemo(
    () => computePriorityTierCounts(scopeBaseTypes.filter(passesNonPriorityFilters)),
    [scopeBaseTypes, passesNonPriorityFilters]
  );

  const bookmarkedInScopeCount = useMemo(
    () =>
      scopeBaseTypes.filter(
        (item) => passesBaseSearchAndVarsity(item) && bookmarkedSet.has(item.id)
      ).length,
    [scopeBaseTypes, passesBaseSearchAndVarsity, bookmarkedSet]
  );

  const visibleTypes = useMemo(
    () => scopeBaseTypes.filter(passesFilters),
    [scopeBaseTypes, passesFilters]
  );

  const visibleTypeIds = useMemo(
    () => new Set(visibleTypes.map((t) => t.id)),
    [visibleTypes]
  );

  const crossChapterMatchCount = useMemo(() => {
    if (!normalizedQuery || searchAllChapters || visibleTypes.length > 0) return 0;
    return types.filter(passesFilters).length;
  }, [types, normalizedQuery, searchAllChapters, visibleTypes.length, passesFilters]);

  // Track currently visible TypeCard for desktop sticky sidebar highlight
  useEffect(() => {
    if (visibleTypes.length === 0) {
      setActiveTypeId(null);
      return;
    }
    setActiveTypeId((prev) =>
      prev !== null && visibleTypes.some((t) => t.id === prev) ? prev : visibleTypes[0].id
    );

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const elements = visibleTypes
      .map((t) => document.getElementById(`study-type-${subject}-${t.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visibleMap = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const rawId = entry.target.id.replace(`study-type-${subject}-`, '');
          const idNum = Number(rawId);
          if (!Number.isFinite(idNum)) continue;
          if (entry.isIntersecting) {
            visibleMap.set(idNum, entry.boundingClientRect.top);
          } else {
            visibleMap.delete(idNum);
          }
        }
        if (visibleMap.size > 0) {
          let bestId: number | null = null;
          let bestTop = Number.POSITIVE_INFINITY;
          for (const [idNum, top] of visibleMap.entries()) {
            const dist = Math.abs(top - 96);
            if (dist < bestTop) {
              bestTop = dist;
              bestId = idNum;
            }
          }
          if (bestId !== null) setActiveTypeId(bestId);
        }
      },
      { rootMargin: '-84px 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleTypes, subject]);

  const allVisibleExpanded =
    visibleTypes.length > 0 && visibleTypes.every((t) => expandedIds.has(t.id));

  const toggleExpandOne = (typeId: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(typeId)) next.delete(typeId);
      else next.add(typeId);
      return next;
    });
  };

  const handleToggleExpandAll = () => {
    if (visibleTypes.length === 0) return;
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleExpanded) {
        visibleTypes.forEach((t) => next.delete(t.id));
      } else {
        visibleTypes.forEach((t) => next.add(t.id));
      }
      return next;
    });
  };

  const handleRandomPractice = () => {
    if (!hasChapters || !hasPlayableQuestions) return;
    const picked = pickRandomPracticeType(types, getUniqueCountForType, masteryMap);
    if (picked) {
      setPracticeType(picked);
    }
  };

  const handleRecordPracticeAnswer = useCallback(
    (typeId: number, question: GeneratedQuestion, selectedIndex: number, isCorrect: boolean) => {
      setMasteryMap((prev) => recordMasteryAnswer(prev, typeId, question.signature, isCorrect));
      if (!isCorrect) {
        setMistakes((prev) =>
          upsertMistakeRecord(prev, {
            signature: question.signature,
            typeId,
            question,
            selectedIndex,
            recordedAt: Date.now(),
          })
        );
      }
    },
    []
  );

  const handleRecordSmartAnswer = useCallback(
    (
      typeId: number,
      question: GeneratedQuestion,
      selectedIndex: number,
      isCorrect: boolean,
      stage: SmartStage
    ) => {
      const patterns = getSmartPatternsForType(typeId);
      const validIds = patterns.map((p) => p.id);
      if (question.patternId) {
        setSmartProgressMap((prev) =>
          recordSmartPatternAnswer(prev, typeId, question.patternId!, isCorrect, stage, validIds)
        );
      }
      if (!isCorrect) {
        setMistakes((prev) =>
          upsertMistakeRecord(prev, {
            signature: question.signature,
            typeId,
            question,
            selectedIndex,
            recordedAt: Date.now(),
          })
        );
      }
    },
    [getSmartPatternsForType]
  );

  const handleCompleteInfiniteRound = useCallback(
    (typeId: number) => {
      const patterns = getSmartPatternsForType(typeId);
      const validIds = patterns.map((p) => p.id);
      setSmartProgressMap((prev) => recordSmartInfiniteRound(prev, typeId, validIds));
    },
    [getSmartPatternsForType]
  );

  const handleRestoreUndoSnapshot = useCallback(
    (prevMastery: MasteryMap, prevMistakes: MistakeRecord[]) => {
      setMasteryMap(prevMastery);
      setMistakes(prevMistakes);
    },
    []
  );

  const handleRecordMockMistakes = useCallback(
    (wrongItems: Array<{ question: GeneratedQuestion; selectedIndex: number }>) => {
      setMistakes((prev) => {
        let next = prev;
        const now = Date.now();
        wrongItems.forEach((item, offset) => {
          next = upsertMistakeRecord(next, {
            signature: item.question.signature,
            typeId: item.question.typeId,
            question: item.question,
            selectedIndex: item.selectedIndex,
            recordedAt: now + offset,
          });
        });
        return next;
      });
    },
    []
  );

  const handleJumpToTypeCard = useCallback(
    (chapterId: string, typeId: number) => {
      setMockOpen(false);
      setMistakesOpen(false);
      setActiveChapterId(chapterId);
      setSearchAllChapters(false);
      setVarsityFilter('all');
      setPriorityFilter('all');
      setBookmarksOnly(false);
      setSearchQuery('');
      setExpandedIds((prev) => {
        const next = new Set(prev);
        next.add(typeId);
        return next;
      });

      window.setTimeout(() => {
        const el = document.getElementById(`study-type-${subject}-${typeId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
    },
    [subject]
  );

  const handleJumpFromMock = useCallback(
    (chapterId: string, typeId: number, targetSubject?: StudySubjectId) => {
      if (targetSubject && targetSubject !== subject && onNavigateToSubjectType) {
        setMockOpen(false);
        onNavigateToSubjectType(targetSubject, chapterId, typeId);
        return;
      }
      handleJumpToTypeCard(chapterId, typeId);
    },
    [subject, onNavigateToSubjectType, handleJumpToTypeCard]
  );

  const handleSidebarJumpToType = useCallback(
    (typeId: number) => {
      setActiveTypeId(typeId);
      const isCurrentlyVisible = visibleTypeIds.has(typeId);
      if (!isCurrentlyVisible) {
        setPriorityFilter('all');
        setVarsityFilter('all');
        setBookmarksOnly(false);
        setSearchQuery('');
      }
      window.setTimeout(
        () => {
          const el = document.getElementById(`study-type-${subject}-${typeId}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        },
        isCurrentlyVisible ? 0 : 80
      );
    },
    [subject, visibleTypeIds]
  );

  const handleGoToNextType = () => {
    if (!practiceType) return;
    const idx = types.findIndex((t) => t.id === practiceType.id);
    if (idx >= 0 && idx + 1 < types.length) {
      setPracticeType(types[idx + 1]);
    } else {
      setPracticeType(null);
    }
  };

  const handleConfirmReset = () => {
    clearSubjectProgress(storageKeys);
    setMasteryMap({});
    setSmartProgressMap({});
    setMistakes([]);
    setBookmarkedIds([]);
    setBookmarksOnly(false);
    setConfirmReset(false);
    setBackupNotice({
      kind: 'ok',
      text: `${SUBJECT_GENITIVE_BN[subject]} সব প্রগ্রেস, স্মার্ট প্র্যাকটিস, বুকমার্ক ও ভুলের খাতা রিসেট হয়েছে।`,
    });
  };

  const handleExportJson = () => {
    const json = buildFullAppBackupJson({ theme });
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `varsity-a-unit-full-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setBackupNotice({
      kind: 'ok',
      text: 'সম্পূর্ণ ব্যাকআপ (৩ বিষয় + মক হিস্ট্রি + বুকমার্ক) ডাউনলোড হয়েছে।',
    });
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const fullParsed = parseFullAppBackupJson(raw);
      if (fullParsed.ok) {
        applyFullAppBackup(fullParsed.data);
        const slice = fullParsed.data.subjects[subject];
        setMasteryMap(slice.mastery);
        setSmartProgressMap(slice.smartProgress);
        setMistakes(slice.mistakes);
        setBookmarkedIds(slice.bookmarkedTypeIds);
        setSoundEnabled(slice.soundEnabled);
        onSetTheme(fullParsed.data.theme);
        setBackupNotice({
          kind: 'ok',
          text: 'সম্পূর্ণ ব্যাকআপ (৩ বিষয় + হিস্ট্রি + বুকমার্ক) রিস্টোর হয়েছে!',
        });
        return;
      }

      const parsed = parseSubjectBackupJson(raw, subject);
      if (!parsed.ok) {
        setBackupNotice({ kind: 'err', text: parsed.error });
      } else {
        setMasteryMap(parsed.data.mastery);
        setSmartProgressMap(parsed.data.smartProgress ?? {});
        setMistakes(parsed.data.mistakes);
        setBookmarkedIds(parsed.data.bookmarkedTypeIds ?? []);
        setSoundEnabled(parsed.data.soundEnabled);
        onSetTheme(parsed.data.theme);
        setBackupNotice({ kind: 'ok', text: 'ব্যাকআপ সফলভাবে রিস্টোর হয়েছে!' });
      }
    };
    reader.onerror = () => {
      setBackupNotice({ kind: 'err', text: 'ফাইলটি পড়া যায়নি।' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const practiceTypeIndex = practiceType
    ? types.findIndex((t) => t.id === practiceType.id)
    : -1;
  const hasNextPracticeType =
    practiceTypeIndex >= 0 && practiceTypeIndex + 1 < types.length;

  const activePracticeDeck = useMemo(
    () => (practiceType ? getDeckForType(practiceType.id) : []),
    [practiceType, getDeckForType]
  );

  const practiceSmartPatterns = practiceType ? getSmartPatternsForType(practiceType.id) : [];
  const practiceSmartStatus =
    practiceType && practiceSmartPatterns.length > 0
      ? getSmartTopicStatus(practiceSmartPatterns, smartProgressMap[practiceType.id])
      : null;

  const activeSmartPatterns = smartPracticeType
    ? getSmartPatternsForType(smartPracticeType.id)
    : [];

  return (
    <div
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-150"
      data-study-workspace="true"
      data-testid={`${subject}-module-root`}
    >
      {/* Compact Sticky Header with 3-Subject Switcher + Live Mastery + Sound + Theme */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-6 lg:px-8">
          {/* Zone 1: Subject Hub trigger + 3-Subject Switcher (পদার্থবিজ্ঞান | রসায়ন | উচ্চতর গণিত) */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <button
              type="button"
              onClick={onOpenHub}
              aria-label="সব বিষয় (ব্যাক পেজ)"
              title="সব বিষয় ও অধ্যায় তালিকা"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] lg:w-auto lg:px-2.5 whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
              <span className="hidden lg:inline">সব বিষয়</span>
            </button>

            <nav
              aria-label="বিষয় পরিবর্তন"
              className="inline-flex min-w-0 items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
            >
              <button
                type="button"
                onClick={() => onSwitchSubject('physics')}
                aria-current={subject === 'physics' ? 'page' : undefined}
                className={`inline-flex h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === 'physics'
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Atom className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="sm:hidden mobile-ds-show">পদার্থ</span>
                <span className="hidden sm:inline mobile-ds-hide">পদার্থবিজ্ঞান</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchSubject('chemistry')}
                aria-current={subject === 'chemistry' ? 'page' : undefined}
                className={`inline-flex h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === 'chemistry'
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>রসায়ন</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchSubject('math')}
                aria-current={subject === 'math' ? 'page' : undefined}
                className={`inline-flex h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === 'math'
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="sm:hidden mobile-ds-show">গণিত</span>
                <span className="hidden sm:inline mobile-ds-hide">উচ্চতর গণিত</span>
              </button>
            </nav>
          </div>

          {/* Zone 2: Live Mastery Readout (Safe 0/0, ZERO NaN) */}
          <div
            className="hidden lg:flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] font-mono tabular-nums whitespace-nowrap"
            aria-label={`${brandLabel} মাস্টারি পরিসংখ্যান`}
          >
            <span>
              কমপ্লিট টাইপ:{' '}
              <strong className="text-[var(--text-primary)]">
                {toBnDigits(overallStats.completedTypes)}/{toBnDigits(overallStats.totalTypes)}
              </strong>
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
            <span>
              ইউনিক প্রশ্ন:{' '}
              <strong className="text-[var(--accent-sage)]">
                {toBnDigits(overallStats.masteredUnique)}/{toBnDigits(overallStats.totalUnique)}
              </strong>
            </span>
          </div>

          {/* Zone 3: PWA Install + Sound Toggle + Light/Dark Toggle */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'সাউন্ড মিউট করো' : 'সাউন্ড চালু করো'}
              className="inline-flex h-9 w-9 md:w-auto items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] md:px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[var(--accent-sage)] shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline mobile-ds-hide">সাউন্ড</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-[var(--text-muted)] shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline mobile-ds-hide">মিউট</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'লাইট মোড চালু করো' : 'ডার্ক মোড চালু করো'}
              className="inline-flex h-9 w-9 md:w-auto items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] md:px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline mobile-ds-hide">লাইট</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--accent-sage)] shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline mobile-ds-hide">ডার্ক</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-3 pb-24 pt-3.5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-16 space-y-3.5 sm:space-y-5">
        {/* Compact Mastery Readout on Tablet & Mobile */}
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2.5 text-[13px] sm:text-xs font-mono tabular-nums lg:hidden">
          <span className="text-[var(--text-secondary)]">
            কমপ্লিট:{' '}
            <strong className="text-[var(--text-primary)]">
              {toBnDigits(overallStats.completedTypes)}/{toBnDigits(overallStats.totalTypes)}
            </strong>{' '}
            টাইপ
          </span>
          <span className="text-[var(--text-secondary)]">
            প্রশ্ন:{' '}
            <strong className="text-[var(--accent-sage)]">
              {toBnDigits(overallStats.masteredUnique)}/{toBnDigits(overallStats.totalUnique)}
            </strong>
          </span>
        </div>

        {/* Quick Action Bar — Crisp 2-col thumb grid on mobile, inline flex bar on sm+ */}
        <section
          aria-label="দ্রুত প্র্যাকটিস ও মক টেস্ট বার"
          className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-2.5 sm:flex sm:flex-wrap sm:items-center sm:p-3"
        >
          <button
            type="button"
            disabled={!hasChapters || !hasPlayableQuestions}
            title={!hasChapters || !hasPlayableQuestions ? 'অধ্যায় যুক্ত করলে চালু হবে' : undefined}
            onClick={handleRandomPractice}
            className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg px-2.5 sm:px-3.5 py-2 text-[14px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              !hasChapters || !hasPlayableQuestions
                ? 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                : 'cursor-pointer bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]'
            }`}
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">প্র্যাকটিস (৩৭.৫s)</span>
            <span className="hidden sm:inline">র‍্যান্ডম ৩৭.৫s প্র্যাকটিস</span>
          </button>

          <button
            type="button"
            disabled={!hasChapters || !hasPlayableQuestions}
            title={!hasChapters || !hasPlayableQuestions ? 'অধ্যায় যুক্ত করলে চালু হবে' : undefined}
            onClick={() => setMockOpen(true)}
            className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg border px-2.5 sm:px-3.5 py-2 text-[14px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              !hasChapters || !hasPlayableQuestions
                ? 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                : 'cursor-pointer border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">মক টেস্ট</span>
            <span className="hidden sm:inline">মক টেস্ট (১–৩ বিষয়)</span>
          </button>

          {hasFullBankForSubject(subject) && (
            <button
              type="button"
              data-testid="workspace-full-type-exam-btn"
              onClick={() => setFullTypeExamOpen(true)}
              className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2.5 sm:px-3.5 py-2 text-[13.5px] sm:text-sm font-semibold text-[var(--accent-amber)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>টাইপ ও ভার্সিটি টেস্ট</span>
            </button>
          )}

          <button
            type="button"
            data-testid="workspace-mock-history-btn"
            onClick={() => {
              setHistoryInitialExamId(null);
              setHistoryOpen(true);
            }}
            className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 sm:px-3.5 py-2 text-[14px] sm:text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            <History className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
            <span>হিস্ট্রি ({toBnDigits(historyCount)})</span>
          </button>

          <button
            type="button"
            onClick={() => setMistakesOpen(true)}
            className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center sm:justify-start gap-1.5 sm:gap-2 rounded-lg border px-2.5 sm:px-3.5 py-2 text-[14px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
              mistakes.length > 0
                ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)] hover:bg-[var(--bg-hover)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <NotebookPen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ভুলের খাতা ({toBnDigits(mistakes.length)})</span>
          </button>

          {/* 2-step Inline Confirmed Reset */}
          <div
            className={`flex items-center justify-center sm:ml-auto sm:justify-end gap-1.5 ${
              confirmReset ? 'col-span-2 sm:col-span-1' : ''
            }`}
          >
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[44px] sm:min-h-[40px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-2 text-[13.5px] sm:text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-terracotta-border)] hover:text-[var(--accent-terracotta)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>রিসেট</span>
              </button>
            ) : (
              <div className="flex w-full sm:w-auto items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="min-h-[40px] flex-1 sm:flex-none rounded-lg bg-[var(--accent-terracotta)] px-3 py-1.5 text-xs font-semibold text-[#FAF7F0] hover:opacity-90 whitespace-nowrap cursor-pointer"
                >
                  নিশ্চিত রিসেট?
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] flex-1 sm:flex-none rounded-lg border border-[var(--border-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
                >
                  বাতিল
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Chapter Selector: Single-row swipeable rail + Bottom-sheet picker on Mobile, Multi-row wrapping tabs on Desktop (lg+) */}
        {hasChapters && (
          <section aria-label="অধ্যায়সমূহ" className="space-y-2">
            <div className="flex items-center gap-2 lg:block">
              {chapters.length > 3 && (
                <button
                  type="button"
                  data-testid="mobile-chapter-picker-btn"
                  onClick={() => setMobileChapterSheetOpen(true)}
                  className="lg:hidden inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 py-2 text-[0.84375rem] font-bold text-[var(--accent-sage)] whitespace-nowrap cursor-pointer"
                >
                  <List className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>অধ্যায় ({toBnDigits(chapters.length)})</span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              )}

              <div
                className="flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:flex-wrap lg:gap-2 lg:overflow-visible lg:pb-0"
                role="tablist"
                aria-label="অধ্যায় ট্যাব"
              >
                {chapters.map((ch) => {
                  const isSelected = !searchAllChapters && ch.id === activeChapter?.id;
                  const chStats = computeChapterStats(
                    ch.id,
                    types,
                    getUniqueCountForType,
                    masteryMap
                  );
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        setSearchAllChapters(false);
                      }}
                      className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border px-3.5 py-2 text-[14.5px] sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'border-[var(--btn-primary-bg)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{ch.nameBn}</span>
                      <span
                        className={`font-mono text-[11px] sm:text-xs tabular-nums ${
                          isSelected ? 'opacity-85' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {chStats.totalUnique > 0
                          ? `${toBnDigits(chStats.percent)}%`
                          : `${toBnDigits(ch.typeCount)} টাইপ`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Segmented Filters (Varsity + Priority) + Live Search — Compact collapsible bar on Mobile, always open on md+ */}
        <section
          aria-label="ফিল্টার ও সার্চ"
          className="space-y-2.5 sm:space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3 sm:p-4"
        >
          {/* Mobile Compact Top Row: Search Input + Filter Toggle + Bookmark Icon */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="টাইপ বা সূত্র খুঁজো..."
                aria-label="টাইপ খুঁজো"
                className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-2 pl-9 pr-8 text-base text-[var(--text-primary)] placeholder:text-[14.5px] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:bg-[var(--bg-card)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchAllChapters(false);
                  }}
                  aria-label="সার্চ মুছে ফেলো"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              data-testid="mobile-filters-toggle"
              aria-expanded={mobileFiltersOpen}
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                mobileFiltersOpen || activeMobileFilterCount > 0
                  ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>ফিল্টার</span>
              {activeMobileFilterCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-1 font-mono text-[10px] font-bold text-[var(--btn-primary-text)] tabular-nums">
                  {toBnDigits(activeMobileFilterCount)}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBookmarksOnly((v) => !v)}
              aria-pressed={bookmarksOnly}
              aria-label={`বুকমার্ক ফিল্টার (${toBnDigits(bookmarkedInScopeCount)})`}
              className={`inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                bookmarksOnly
                  ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <Bookmark
                className="h-4 w-4 shrink-0"
                fill={bookmarksOnly ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              {bookmarkedInScopeCount > 0 && (
                <span className="font-mono text-[11px]">{toBnDigits(bookmarkedInScopeCount)}</span>
              )}
            </button>
          </div>

          {/* Expandable Varsity & Priority Filters (always visible on md+, toggled on mobile) */}
          <div
            className={`${
              mobileFiltersOpen ? 'flex' : 'hidden md:flex'
            } flex-col gap-2.5 sm:gap-3 lg:flex-row lg:items-center lg:justify-between`}
          >
            {/* Varsity Segmented Filter: JnU | JU | RU | GST | SUST | CU (wraps cleanly on mobile so CU never clips) */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 md:flex-nowrap md:overflow-x-auto md:no-scrollbar">
              <button
                type="button"
                onClick={() => setVarsityFilter('all')}
                aria-pressed={varsityFilter === 'all'}
                className={`min-h-[34px] rounded-md px-2.5 sm:px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  varsityFilter === 'all'
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                সব ভার্সিটি
              </button>
              {VARSITY_TAGS.map((tag) => {
                const active = varsityFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setVarsityFilter(tag)}
                    aria-pressed={active}
                    className={`min-h-[34px] rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Priority Segmented Filter + Revision Bookmark Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 md:flex-nowrap md:overflow-x-auto md:no-scrollbar">
                <button
                  type="button"
                  onClick={() => setPriorityFilter('all')}
                  aria-pressed={priorityFilter === 'all'}
                  className={`min-h-[34px] rounded-md px-2.5 sm:px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    priorityFilter === 'all'
                      ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  সব গুরুত্ব ({toBnDigits(tierCounts.all)})
                </button>
                {(['high', 'medium', 'low'] as const).map((tier) => {
                  const active = priorityFilter === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setPriorityFilter(tier)}
                      aria-pressed={active}
                      className={`min-h-[34px] rounded-md px-2.5 sm:px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {PRIORITY_LABELS[tier]} ({toBnDigits(tierCounts[tier])})
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setBookmarksOnly((v) => !v)}
                aria-pressed={bookmarksOnly}
                data-testid="filter-bookmarks-toggle"
                className={`hidden md:inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                  bookmarksOnly
                    ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Bookmark
                  className="h-3.5 w-3.5 shrink-0"
                  fill={bookmarksOnly ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>বুকমার্ক ({toBnDigits(bookmarkedInScopeCount)})</span>
              </button>
            </div>
          </div>

          {/* Desktop Live Search Input (hidden on mobile because it's already in the compact top row) */}
          <div className="relative hidden md:block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="টাইপ নম্বর, সূত্র, বিক্রিয়া, শর্টকাট, ট্যাগ বা ফাঁদ খুঁজো..."
              aria-label="টাইপ খুঁজো"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-2.5 pl-9 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sage)] focus:bg-[var(--bg-card)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchAllChapters(false);
                }}
                aria-label="সার্চ মুছে ফেলো"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* Active Chapter Strip OR Empty Plug-and-Play Ready-State Card */}
        {!hasChapters ? (
          <section
            aria-label={`${brandLabel} ইঞ্জিন প্রস্তুত`}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-10 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="mx-auto mt-4 max-w-2xl font-serif-bn text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl [text-wrap:balance]">
              {emptyStateTitle}
            </h1>

            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {emptyStateSubtitle}
            </p>

            <div className="mx-auto mt-6 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
                <div className="font-mono text-xs font-bold text-[var(--accent-sage)]">
                  ০১ · ১০-সেকেন্ড স্ক্যান
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  কার্ডের সামনে শুধু KaTeX সূত্র গ্রিড ও ১-লাইনের শর্টকাট — ব্যাখ্যা ও উদাহরণ থাকবে
                  বিস্তারিত জানুন ড্রয়ারে।
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
                <div className="font-mono text-xs font-bold text-[var(--accent-amber)]">
                  ০২ · ৩-ধাপ স্মার্ট প্র্যাকটিস
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  টাইপ শেষ করলেই জেনারেটেড ভ্যারিয়েশন (কোর → ভুল সংশোধন → টপিক কভার্ড ✓ → আনলিমিটেড
                  প্র্যাকটিস)।
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5">
                <div className="font-mono text-xs font-bold text-[var(--accent-terracotta)]">
                  ০৩ · ১–৩ বিষয় মক টেস্ট
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  ১–৩ বিষয় ও অধ্যায় বাছাই, +১/−০.২৫ স্কোরিং, দুর্বল টাইপে ১-ক্লিক জাম্প এবং আলাদা ভুলের খাতা।
                </p>
              </div>
            </div>
          </section>
        ) : (
          <div
            data-mobile-stack="true"
            className={
              !searchAllChapters && activeChapter && chapterTypes.length > 0
                ? 'lg:grid lg:grid-cols-[244px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-6 xl:gap-7'
                : ''
            }
          >
            {/* Desktop Sticky Left Sidebar TOC (Visible on lg+ fullscreen/desktop) */}
            {!searchAllChapters && activeChapter && chapterTypes.length > 0 && (
              <TypeSidebarToc
                chapter={activeChapter}
                chapterTypes={chapterTypes}
                typeNumberById={typeNumberById}
                visibleTypeIds={visibleTypeIds}
                activeTypeId={activeTypeId}
                priorityFilter={priorityFilter}
                tierCounts={tierCounts}
                masteryMap={masteryMap}
                bookmarkedIds={bookmarkedSet}
                getUniqueCountForType={getUniqueCountForType}
                onSelectPriority={setPriorityFilter}
                onJumpToType={handleSidebarJumpToType}
              />
            )}

            <div className="min-w-0 space-y-4">
              {/* Active Chapter Strip + Global Expand/Collapse Toggle */}
              {activeChapter && (
                <section className="flex flex-col gap-2.5 sm:gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-[13px] sm:text-xs text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-sage)]">
                        {searchAllChapters ? 'সব অধ্যায়ের ফলাফল' : activeChapter.paperInfo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChapter.examHighlight}</span>
                    </div>
                    <h1 className="mt-1 sm:mt-0.5 font-serif-bn text-[20px] font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                      {searchAllChapters
                        ? `সার্চ ফলাফল (${toBnDigits(visibleTypes.length)}টি টাইপ)`
                        : `${activeChapter.nameBn} (${activeChapter.nameEn})`}
                    </h1>
                    {!searchAllChapters && (
                      <p className="mt-1 sm:mt-0.5 text-[14.5px] sm:text-xs leading-relaxed text-[var(--text-secondary)]">
                        {activeChapter.shortDesc}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {searchAllChapters && (
                      <button
                        type="button"
                        onClick={() => setSearchAllChapters(false)}
                        className="min-h-[38px] rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                      >
                        বর্তমান অধ্যায়ে ফেরো
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={visibleTypes.length === 0}
                      onClick={handleToggleExpandAll}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] disabled:opacity-40 whitespace-nowrap cursor-pointer"
                    >
                      {allVisibleExpanded ? (
                        <>
                          <ChevronsDownUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>সব বিস্তারিত বন্ধ করো</span>
                        </>
                      ) : (
                        <>
                          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>সব বিস্তারিত খোলো</span>
                        </>
                      )}
                    </button>
                  </div>
                </section>
              )}

              {/* Type Cards List or Cross-Chapter Search Jump */}
              {visibleTypes.length === 0 ? (
                <section className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center">
                  <p className="text-sm text-[var(--text-secondary)]">
                    এই ফিল্টার বা সার্চে কোনো টাইপ পাওয়া যায়নি।
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    {crossChapterMatchCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setSearchAllChapters(true)}
                        className="min-h-[40px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] cursor-pointer"
                      >
                        সব অধ্যায়ে দেখো ({toBnDigits(crossChapterMatchCount)})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setVarsityFilter('all');
                        setPriorityFilter('all');
                        setBookmarksOnly(false);
                        setSearchQuery('');
                        setSearchAllChapters(false);
                      }}
                      className="min-h-[40px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                    >
                      ফিল্টার রিসেট করো
                    </button>
                  </div>
                </section>
              ) : (
                <section className="space-y-5 sm:space-y-6" aria-label="টাইপ তালিকা">
                  {visibleTypes.map((item) => {
                    const uniqueTotal = getUniqueCountForType(item.id);
                    const prog = getTypeMasteryProgress(item.id, uniqueTotal, masteryMap);
                    const smartPatterns = getSmartPatternsForType(item.id);
                    const smartStatus =
                      smartPatterns.length > 0
                        ? getSmartTopicStatus(smartPatterns, smartProgressMap[item.id])
                        : null;
                    return (
                      <TypeCard
                        key={item.id}
                        subject={subject}
                        item={item}
                        displayNumber={typeNumberById.get(item.id) ?? item.id}
                        uniqueTotal={uniqueTotal}
                        masteredCount={prog.masteredCount}
                        smartStatus={smartStatus}
                        isExpanded={expandedIds.has(item.id)}
                        isBookmarked={bookmarkedSet.has(item.id)}
                        onToggleBookmark={() => handleToggleBookmark(item.id)}
                        onToggleExpand={() => toggleExpandOne(item.id)}
                        onStartPractice={(picked) => setPracticeType(picked)}
                        onStartSmartPractice={(picked) => setSmartPracticeType(picked)}
                      />
                    );
                  })}
                </section>
              )}
            </div>
          </div>
        )}

        {/* Mobile Floating TOC Button + Slide-up Bottom Sheet (visible below lg) */}
        {!searchAllChapters && activeChapter && chapterTypes.length > 0 && (
          <MobileTocDrawer
            chapter={activeChapter}
            chapterTypes={chapterTypes}
            typeNumberById={typeNumberById}
            visibleTypeIds={visibleTypeIds}
            activeTypeId={activeTypeId}
            priorityFilter={priorityFilter}
            tierCounts={tierCounts}
            masteryMap={masteryMap}
            bookmarkedIds={bookmarkedSet}
            bookmarksOnly={bookmarksOnly}
            getUniqueCountForType={getUniqueCountForType}
            onSelectPriority={setPriorityFilter}
            onToggleBookmarksOnly={() => setBookmarksOnly((v) => !v)}
            onJumpToType={handleSidebarJumpToType}
            hidden={
              practiceType !== null ||
              smartPracticeType !== null ||
              mockOpen ||
              fullTypeExamOpen ||
              historyOpen ||
              mistakesOpen ||
              mobileChapterSheetOpen
            }
          />
        )}

        {/* Mobile Chapter Picker Bottom Sheet (1-tap jump across all chapters on phone) */}
        {mobileChapterSheetOpen && hasChapters && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-chapter-sheet-title"
            data-testid="mobile-chapter-sheet"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileChapterSheetOpen(false);
            }}
          >
            <div className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xl">
              <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
                <div className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 pb-3 pt-1">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-[var(--accent-sage)]">
                    {brandLabel} · মোট {toBnDigits(chapters.length)} অধ্যায়
                  </div>
                  <h2
                    id="mobile-chapter-sheet-title"
                    className="font-serif-bn text-base font-bold text-[var(--text-primary)]"
                  >
                    অধ্যায় বাছাই করো
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileChapterSheetOpen(false)}
                  aria-label="অধ্যায় তালিকা বন্ধ করো"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-3 pb-safe space-y-1.5">
                {chapters.map((ch) => {
                  const isSelected = !searchAllChapters && ch.id === activeChapter?.id;
                  const chStats = computeChapterStats(
                    ch.id,
                    types,
                    getUniqueCountForType,
                    masteryMap
                  );
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setActiveChapterId(ch.id);
                        setSearchAllChapters(false);
                        setMobileChapterSheetOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium text-[var(--text-secondary)]">
                          {ch.paperInfo}
                        </div>
                        <div className="mt-0.5 text-[14.5px] font-bold leading-snug text-[var(--text-primary)]">
                          {ch.nameBn}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent-sage)] tabular-nums">
                          {chStats.totalUnique > 0
                            ? `${toBnDigits(chStats.percent)}%`
                            : `${toBnDigits(ch.typeCount)} টাইপ`}
                        </span>
                        {isSelected && (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[var(--accent-sage)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer with Unified Full-App JSON Backup Export/Import */}
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-card)] py-5">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-xs text-[var(--text-secondary)]">
            {brandLabel} · JnU · JU · RU · GST · SUST · CU · ১০০% অফলাইন
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {backupNotice && (
              <span
                className={`text-xs font-medium ${
                  backupNotice.kind === 'ok'
                    ? 'text-[var(--accent-sage)]'
                    : 'text-[var(--accent-terracotta)]'
                }`}
              >
                {backupNotice.text}
              </span>
            )}

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>পূর্ণ অ্যাপ ব্যাকআপ</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>ব্যাকআপ ইমপোর্ট</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportJsonFile}
              className="hidden"
              aria-label="সম্পূর্ণ অ্যাপ JSON ব্যাকআপ ইমপোর্ট ফাইল"
            />
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PracticeModal
        subject={subject}
        isOpen={practiceType !== null}
        typeItem={practiceType}
        chapterNameBn={
          practiceType
            ? (chapters.find((c) => c.id === practiceType.chapterId)?.nameBn ?? '')
            : ''
        }
        displayNumber={
          practiceType ? (typeNumberById.get(practiceType.id) ?? practiceType.id) : undefined
        }
        fullUniqueDeck={activePracticeDeck}
        masteryMap={masteryMap}
        mistakes={mistakes}
        soundEnabled={soundEnabled}
        hasNextType={hasNextPracticeType}
        hasSmartPractice={practiceSmartPatterns.length > 0}
        smartStatusLabel={practiceSmartStatus?.statusLabel}
        onRecordAnswer={handleRecordPracticeAnswer}
        onRestoreUndoSnapshot={handleRestoreUndoSnapshot}
        onStartSmartPractice={() => {
          const target = practiceType;
          setPracticeType(null);
          if (target) setSmartPracticeType(target);
        }}
        onGoToNextType={handleGoToNextType}
        onClose={() => setPracticeType(null)}
      />

      <SmartPracticeModal
        isOpen={smartPracticeType !== null}
        typeItem={smartPracticeType}
        displayNumber={
          smartPracticeType
            ? (typeNumberById.get(smartPracticeType.id) ?? smartPracticeType.id)
            : undefined
        }
        patterns={activeSmartPatterns}
        smartProgressMap={smartProgressMap}
        soundEnabled={soundEnabled}
        onRecordSmartAnswer={handleRecordSmartAnswer}
        onCompleteInfiniteRound={handleCompleteInfiniteRound}
        onClose={() => setSmartPracticeType(null)}
      />

      {mockOpen && (
        <Suspense fallback={null}>
          <MockTestModal
            isOpen={mockOpen}
            defaultSubjects={[subject]}
            currentSubject={subject}
            chapters={chapters}
            types={types}
            typeNumberById={typeNumberById}
            activeChapterId={activeChapter?.id ?? null}
            getDeckForType={getDeckForType}
            soundEnabled={soundEnabled}
            onRecordMockMistakes={handleRecordMockMistakes}
            onJumpToWeakType={handleJumpFromMock}
            onOpenHistory={(examId) => {
              setMockOpen(false);
              setHistoryInitialExamId(examId ?? null);
              setHistoryOpen(true);
            }}
            onClose={() => setMockOpen(false)}
          />
        </Suspense>
      )}

      {hasFullBankForSubject(subject) && fullTypeExamOpen && (
        <Suspense fallback={null}>
          <FullTypeExamModal
            isOpen={fullTypeExamOpen}
            subject={subject}
            initialChapterId={activeChapter?.id ?? null}
            soundEnabled={soundEnabled}
            onOpenHistory={(examId) => {
              setFullTypeExamOpen(false);
              setHistoryInitialExamId(examId ?? null);
              setHistoryOpen(true);
            }}
            onClose={() => setFullTypeExamOpen(false)}
          />
        </Suspense>
      )}

      {historyOpen && (
        <Suspense fallback={null}>
          <MockHistoryModal
            isOpen={historyOpen}
            initialExamId={historyInitialExamId}
            onJumpToType={(chapterId, typeId, targetSubject) => {
              setHistoryOpen(false);
              handleJumpFromMock(chapterId, typeId, targetSubject);
            }}
            onClose={() => setHistoryOpen(false)}
          />
        </Suspense>
      )}

      <MistakeNotebookModal
        subject={subject}
        chapters={chapters}
        isOpen={mistakesOpen}
        mistakes={mistakes}
        typesById={typesById}
        typeNumberById={typeNumberById}
        soundEnabled={soundEnabled}
        onDeleteOne={(sig) => setMistakes((prev) => removeMistakeBySignature(prev, sig))}
        onClearAll={() => setMistakes([])}
        onRepracticeCorrect={(rec) => {
          setMistakes((prev) => removeMistakeBySignature(prev, rec.signature));
          setMasteryMap((prev) => recordMasteryAnswer(prev, rec.typeId, rec.signature, true));
        }}
        onJumpToType={handleJumpToTypeCard}
        onClose={() => setMistakesOpen(false)}
      />
    </div>
  );
};
