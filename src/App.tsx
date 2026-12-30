import React, { Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { Atom, FlaskConical, Loader2, Moon, Sigma, Sun } from 'lucide-react';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SubjectHub } from './components/SubjectHub';
import type { StudySubjectId, StudyTheme } from './engine/types';
import { lazyWithRetry, ModuleErrorBoundary } from './engine/utils/lazyWithRetry';
import {
  loadMockHistory,
  MOCK_STORE_UPDATED_EVENT,
} from './engine/utils/mockHistoryStorage';
import {
  loadLastView,
  loadTheme,
  saveLastView,
  saveTheme,
} from './engine/utils/storage';

type AppView = 'home' | StudySubjectId;

const PhysicsModule = lazyWithRetry(() => import('./physics/PhysicsModule'));
const ChemistryModule = lazyWithRetry(() => import('./chemistry/ChemistryModule'));
const MathModule = lazyWithRetry(() => import('./math/MathModule'));
const MockTestModal = lazyWithRetry(() =>
  import('./engine/components/MockTestModal').then((m) => ({ default: m.MockTestModal }))
);
const MockHistoryModal = lazyWithRetry(() =>
  import('./engine/components/MockHistoryModal').then((m) => ({ default: m.MockHistoryModal }))
);

const ALL_SUBJECTS: readonly StudySubjectId[] = ['physics', 'chemistry', 'math'] as const;

const ModuleLoadingFallback: React.FC = () => (
  <div
    data-study-workspace="true"
    className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] px-4 text-[var(--text-primary)]"
  >
    <div className="flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] px-5 py-4 text-sm font-semibold text-[var(--text-secondary)]">
      <Loader2 className="h-4 w-4 animate-spin text-[var(--accent-sage)]" aria-hidden="true" />
      <span>অধ্যায় ও প্রশ্ন ব্যাংক লোড হচ্ছে...</span>
    </div>
  </div>
);

export default function App() {
  const [theme, setTheme] = useState<StudyTheme>(() => loadTheme());
  const [activeView, setActiveView] = useState<AppView>(
    () => loadLastView() ?? 'home'
  );
  const [pendingChapterId, setPendingChapterId] = useState<string | null>(null);
  const [pendingFocusTypeId, setPendingFocusTypeId] = useState<number | null>(null);
  const [hubMockOpen, setHubMockOpen] = useState(false);
  const [hubHistoryOpen, setHubHistoryOpen] = useState(false);
  const [hubHistoryExamId, setHubHistoryExamId] = useState<string | null>(null);
  const [historyCount, setHistoryCount] = useState<number>(() => loadMockHistory().length);

  // Flash-free Warm Charcoal Dark / Kindle Warm Paper Light sync on <html>
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#181715' : '#F5F0E6');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveLastView(activeView);
  }, [activeView]);

  useEffect(() => {
    const syncHistory = () => setHistoryCount(loadMockHistory().length);
    window.addEventListener(MOCK_STORE_UPDATED_EVENT, syncHistory);
    return () => window.removeEventListener(MOCK_STORE_UPDATED_EVENT, syncHistory);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenSubject = (subject: StudySubjectId, chapterId?: string) => {
    setPendingChapterId(chapterId ?? null);
    setPendingFocusTypeId(null);
    setActiveView(subject);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSwitchSubject = (subject: StudySubjectId) => {
    setPendingChapterId(null);
    setPendingFocusTypeId(null);
    setActiveView(subject);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateToSubjectType = (
    subject: StudySubjectId,
    chapterId: string,
    typeId: number
  ) => {
    setHubMockOpen(false);
    setPendingChapterId(chapterId);
    setPendingFocusTypeId(typeId);
    setActiveView(subject);
  };

  const handleOpenHub = () => {
    setPendingChapterId(null);
    setPendingFocusTypeId(null);
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeView === 'physics') {
    return (
      <>
        <ModuleErrorBoundary resetKey="physics" onGoHome={handleOpenHub}>
          <Suspense fallback={<ModuleLoadingFallback />}>
            <PhysicsModule
              initialChapterId={pendingChapterId}
              initialFocusTypeId={pendingFocusTypeId}
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onSetTheme={setTheme}
              onSwitchSubject={handleSwitchSubject}
              onNavigateToSubjectType={handleNavigateToSubjectType}
              onOpenHub={handleOpenHub}
            />
          </Suspense>
        </ModuleErrorBoundary>
        <OfflineIndicator />
      </>
    );
  }

  if (activeView === 'chemistry') {
    return (
      <>
        <ModuleErrorBoundary resetKey="chemistry" onGoHome={handleOpenHub}>
          <Suspense fallback={<ModuleLoadingFallback />}>
            <ChemistryModule
              initialChapterId={pendingChapterId}
              initialFocusTypeId={pendingFocusTypeId}
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onSetTheme={setTheme}
              onSwitchSubject={handleSwitchSubject}
              onNavigateToSubjectType={handleNavigateToSubjectType}
              onOpenHub={handleOpenHub}
            />
          </Suspense>
        </ModuleErrorBoundary>
        <OfflineIndicator />
      </>
    );
  }

  if (activeView === 'math') {
    return (
      <>
        <ModuleErrorBoundary resetKey="math" onGoHome={handleOpenHub}>
          <Suspense fallback={<ModuleLoadingFallback />}>
            <MathModule
              initialChapterId={pendingChapterId}
              initialFocusTypeId={pendingFocusTypeId}
              theme={theme}
              onToggleTheme={handleToggleTheme}
              onSetTheme={setTheme}
              onSwitchSubject={handleSwitchSubject}
              onNavigateToSubjectType={handleNavigateToSubjectType}
              onOpenHub={handleOpenHub}
            />
          </Suspense>
        </ModuleErrorBoundary>
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div
      id="top"
      data-study-workspace="true"
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]"
    >
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-2.5 sm:px-6">
          <nav
            aria-label="বিষয় পরিবর্তন"
            className="inline-flex min-w-0 items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
          >
            <button
              type="button"
              onClick={() => handleSwitchSubject('physics')}
              className="inline-flex h-8 sm:h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Atom className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden mobile-ds-show">পদার্থ</span>
              <span className="hidden sm:inline mobile-ds-hide">পদার্থবিজ্ঞান</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSubject('chemistry')}
              className="inline-flex h-8 sm:h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>রসায়ন</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSubject('math')}
              className="inline-flex h-8 sm:h-7 items-center gap-1 sm:gap-1.5 rounded-md px-2 sm:px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden mobile-ds-show">গণিত</span>
              <span className="hidden sm:inline mobile-ds-hide">উচ্চতর গণিত</span>
            </button>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={theme === 'dark' ? 'লাইট মোড চালু করো' : 'ডার্ক মোড চালু করো'}
              className="inline-flex h-9 min-w-[36px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2 sm:px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline mobile-ds-hide">লাইট</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[var(--accent-sage)] shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline mobile-ds-hide">ডার্ক</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <SubjectHub
        theme={theme}
        historyCount={historyCount}
        onSetTheme={setTheme}
        onOpenSubject={handleOpenSubject}
        onOpenCombinedMock={() => setHubMockOpen(true)}
        onOpenHistory={() => {
          setHubHistoryExamId(null);
          setHubHistoryOpen(true);
        }}
      />

      <footer className="border-t border-[var(--border-hairline)] px-4 py-6 text-center text-xs leading-relaxed text-[var(--text-muted)]">
        ভার্সিটি &apos;A&apos; ইউনিট মাস্টার · পদার্থবিজ্ঞান · রসায়ন · উচ্চতর গণিত · JnU · JU · RU · GST · SUST · CU · ১০০% অফলাইন
      </footer>

      {hubMockOpen && (
        <Suspense fallback={null}>
          <MockTestModal
            isOpen={hubMockOpen}
            defaultSubjects={ALL_SUBJECTS}
            currentSubject={null}
            soundEnabled={true}
            onJumpToWeakType={(chapterId, typeId, targetSubject) => {
              if (targetSubject) {
                handleNavigateToSubjectType(targetSubject, chapterId, typeId);
              }
            }}
            onOpenHistory={(examId) => {
              setHubMockOpen(false);
              setHubHistoryExamId(examId ?? null);
              setHubHistoryOpen(true);
            }}
            onClose={() => setHubMockOpen(false)}
          />
        </Suspense>
      )}

      {hubHistoryOpen && (
        <Suspense fallback={null}>
          <MockHistoryModal
            isOpen={hubHistoryOpen}
            initialExamId={hubHistoryExamId}
            onJumpToType={(chapterId, typeId, targetSubject) => {
              setHubHistoryOpen(false);
              handleNavigateToSubjectType(targetSubject, chapterId, typeId);
            }}
            onClose={() => setHubHistoryOpen(false)}
          />
        </Suspense>
      )}

      <OfflineIndicator />
    </div>
  );
}
