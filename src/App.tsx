import React, { useLayoutEffect, useMemo, useState } from 'react';
import { Atom, FlaskConical, Moon, Sigma, Sun } from 'lucide-react';
import { ChemistryModule } from './chemistry/ChemistryModule';
import { CHEMISTRY_TYPES } from './chemistry/data';
import {
  CHEMISTRY_SMART_GENERATORS,
  getChemistryUniqueCountForType,
} from './chemistry/generators';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SubjectHub } from './components/SubjectHub';
import type { StudySubjectId, StudyTheme } from './engine/types';
import { loadTheme, saveTheme } from './engine/utils/storage';
import { MathModule } from './math/MathModule';
import { PhysicsModule } from './physics/PhysicsModule';

type AppView = 'home' | StudySubjectId;

export default function App() {
  const [theme, setTheme] = useState<StudyTheme>(() => loadTheme());
  const [activeView, setActiveView] = useState<AppView>('chemistry');
  const [pendingChapterId, setPendingChapterId] = useState<string | null>(null);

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

  const chemUniqueCount = useMemo(
    () =>
      CHEMISTRY_TYPES.reduce(
        (sum, t) => sum + getChemistryUniqueCountForType(t.id),
        0
      ),
    []
  );
  const chemSmartCount = useMemo(
    () => Object.keys(CHEMISTRY_SMART_GENERATORS).length,
    []
  );

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenSubject = (subject: StudySubjectId, chapterId?: string) => {
    setPendingChapterId(chapterId ?? null);
    setActiveView(subject);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSwitchSubject = (subject: StudySubjectId) => {
    setPendingChapterId(null);
    setActiveView(subject);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenHub = () => {
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (activeView === 'physics') {
    return (
      <>
        <PhysicsModule
          initialChapterId={pendingChapterId}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSetTheme={setTheme}
          onSwitchSubject={handleSwitchSubject}
          onOpenHub={handleOpenHub}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (activeView === 'chemistry') {
    return (
      <>
        <ChemistryModule
          initialChapterId={pendingChapterId}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSetTheme={setTheme}
          onSwitchSubject={handleSwitchSubject}
          onOpenHub={handleOpenHub}
        />
        <OfflineIndicator />
      </>
    );
  }

  if (activeView === 'math') {
    return (
      <>
        <MathModule
          initialChapterId={pendingChapterId}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSetTheme={setTheme}
          onSwitchSubject={handleSwitchSubject}
          onOpenHub={handleOpenHub}
        />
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
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <nav
            aria-label="বিষয় পরিবর্তন"
            className="inline-flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1"
          >
            <button
              type="button"
              onClick={() => handleSwitchSubject('physics')}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Atom className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>পদার্থবিজ্ঞান</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSubject('chemistry')}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>রসায়ন</span>
            </button>
            <button
              type="button"
              onClick={() => handleSwitchSubject('math')}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sigma className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>উচ্চতর গণিত</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={theme === 'dark' ? 'লাইট মোড চালু করো' : 'ডার্ক মোড চালু করো'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">লাইট</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[var(--accent-sage)] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">ডার্ক</span>
              </>
            )}
          </button>
        </div>
      </header>

      <SubjectHub
        chemUniqueCount={chemUniqueCount}
        chemSmartCount={chemSmartCount}
        onOpenSubject={handleOpenSubject}
      />

      <footer className="border-t border-[var(--border-hairline)] py-6 text-center text-xs text-[var(--text-muted)]">
        ভার্সিটি &apos;A&apos; ইউনিট মাস্টার · পদার্থবিজ্ঞান · রসায়ন · উচ্চতর গণিত · JnU · JU · RU · GST · SUST · CU · ১০০% অফলাইন
      </footer>

      <OfflineIndicator />
    </div>
  );
}
