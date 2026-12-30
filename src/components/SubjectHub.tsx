import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Atom,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FlaskConical,
  History,
  Sigma,
  Upload,
} from 'lucide-react';
import { SUBJECT_DIRECTORY, type SyllabusChapter } from '../data/subjects';
import { SUBJECT_SUMMARY_STATS } from '../data/subjectStats';
import type { StudySubjectId, StudyTheme } from '../engine/types';
import { toBnDigits } from '../engine/utils/bn';
import {
  applyFullAppBackup,
  buildFullAppBackupJson,
  parseFullAppBackupJson,
} from '../engine/utils/storage';

interface SubjectHubProps {
  theme: StudyTheme;
  historyCount: number;
  onSetTheme: (theme: StudyTheme) => void;
  onOpenSubject: (subject: StudySubjectId, chapterId?: string) => void;
  onOpenCombinedMock: () => void;
  onOpenHistory: () => void;
}

const SUBJECT_ICON: Record<StudySubjectId, React.ReactNode> = {
  physics: <Atom className="h-5 w-5" aria-hidden="true" />,
  chemistry: <FlaskConical className="h-5 w-5" aria-hidden="true" />,
  math: <Sigma className="h-5 w-5" aria-hidden="true" />,
};

const CHEM_CHAPTER_ROUTE: Record<string, string> = {
  qualitative: 'ch02-qualitative',
  periodic: 'ch03-periodic',
  chem_change: 'ch04-chemical-changes',
  environmental: 'p2-ch01-environmental',
};

const PHYSICS_CHAPTER_ROUTE: Record<string, string> = {
  'phy-1-1': 'p1-ch01-measurement',
  'phy-1-2': 'ch02-vector',
  'phy-1-3': 'ch03-kinematics',
  'phy-1-4': 'ch04-newtonian',
  'phy-1-5': 'ch05-work-power-energy',
  'phy-1-6': 'ch06-gravitation',
  'phy-1-7': 'ch07-structural-properties',
  'phy-1-8': 'ch08-periodic-motion',
  'phy-1-9': 'ch09-waves',
  'phy-1-10': 'ch10-ideal-gas',
  'phy-2-1': 'p2-ch01-thermodynamics',
  'phy-2-2': 'p2-ch02-electrostatics',
  'phy-2-3': 'p2-ch03-current-electricity',
  'phy-2-6': 'p2-ch06-geometrical-optics',
  'phy-2-7': 'p2-ch07-physical-optics',
  'phy-2-8': 'p2-ch08-modern-physics',
  'phy-2-9': 'p2-ch09-nuclear-physics',
  'phy-2-10': 'p2-ch10-semiconductor',
  'phy-2-11': 'p2-ch11-astronomy',
};

const MATH_CHAPTER_ROUTE: Record<string, string> = {
  'math-1-1': 'ch01-matrix',
  'math-1-2': 'ch02-vector',
  'math-1-3': 'ch03-straight-line',
  'math-1-4': 'ch04-circle',
  'math-1-7': 'ch07-trigonometry',
  'math-1-8': 'ch08-functions',
  'math-1-9': 'ch09-differentiation',
  'math-1-10': 'ch10-integration',
  'math-2-3': 'ch03-complex',
  'math-2-4': 'p2-ch04-polynomial',
  'math-2-5': 'p2-ch05-binomial',
  'math-2-6': 'ch06-conics',
  'math-2-7': 'ch07-inverse-trig',
};

export const SubjectHub: React.FC<SubjectHubProps> = ({
  theme,
  historyCount,
  onSetTheme,
  onOpenSubject,
  onOpenCombinedMock,
  onOpenHistory,
}) => {
  const [previewSubject, setPreviewSubject] = useState<StudySubjectId>('physics');
  const [backupNotice, setBackupNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const fullBackupInputRef = useRef<HTMLInputElement | null>(null);

  const phyStats = SUBJECT_SUMMARY_STATS.physics;
  const chemStats = SUBJECT_SUMMARY_STATS.chemistry;
  const mathStats = SUBJECT_SUMMARY_STATS.math;

  const totalUniqueQuestions =
    phyStats.uniqueQuestions + chemStats.uniqueQuestions + mathStats.uniqueQuestions;

  const activeDir =
    SUBJECT_DIRECTORY.find((s) => s.id === previewSubject) ?? SUBJECT_DIRECTORY[0];
  const paper1 = activeDir.chapters.filter((c) => c.paper === 1);
  const paper2 = activeDir.chapters.filter((c) => c.paper === 2);

  const handleChapterClick = (subjectId: StudySubjectId, ch: SyllabusChapter) => {
    if (ch.status !== 'ready') return;
    if (subjectId === 'chemistry' && ch.chemChapterId && CHEM_CHAPTER_ROUTE[ch.chemChapterId]) {
      onOpenSubject('chemistry', CHEM_CHAPTER_ROUTE[ch.chemChapterId]);
      return;
    }
    if (subjectId === 'physics' && PHYSICS_CHAPTER_ROUTE[ch.id]) {
      onOpenSubject('physics', PHYSICS_CHAPTER_ROUTE[ch.id]);
      return;
    }
    if (subjectId === 'math' && MATH_CHAPTER_ROUTE[ch.id]) {
      onOpenSubject('math', MATH_CHAPTER_ROUTE[ch.id]);
      return;
    }
  };

  const handleExportFullBackup = () => {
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
      text: 'সম্পূর্ণ অ্যাপের ব্যাকআপ (৩ বিষয় + হিস্ট্রি + বুকমার্ক) ডাউনলোড হয়েছে।',
    });
  };

  const handleImportFullBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseFullAppBackupJson(raw);
      if (!parsed.ok) {
        setBackupNotice({ kind: 'err', text: parsed.error });
      } else {
        applyFullAppBackup(parsed.data);
        onSetTheme(parsed.data.theme);
        setBackupNotice({
          kind: 'ok',
          text: 'সম্পূর্ণ ব্যাকআপ (৩ বিষয়, মক হিস্ট্রি ও বুকমার্ক) সফলভাবে রিস্টোর হয়েছে!',
        });
      }
    };
    reader.onerror = () => {
      setBackupNotice({ kind: 'err', text: 'ব্যাকআপ ফাইলটি পড়া যায়নি।' });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <main className="mx-auto max-w-6xl px-3.5 pb-16 pt-4 sm:px-6 sm:pt-8">
      {/* Hero Section */}
      <section className="border-b border-[var(--border-hairline)] pb-4 sm:pb-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--accent-sage)]">
            JnU · JU · RU · GST · SUST · CU ভার্সিটি &apos;A&apos; ইউনিট
          </span>
          <span aria-hidden="true">·</span>
          <span>১০০% অফলাইন</span>
        </div>

        <h1 className="mt-1.5 sm:mt-2 max-w-3xl font-serif-bn text-[23px] sm:text-3xl font-bold leading-snug text-[var(--text-primary)] [text-wrap:balance]">
          বিষয় নির্বাচন করো — পদার্থবিজ্ঞান, রসায়ন ও উচ্চতর গণিত
        </h1>

        {/* Concise 2-line summary on mobile so Subject Cards appear right near the fold */}
        <p className="mt-2 sm:hidden text-[15.5px] leading-relaxed text-[var(--text-secondary)] tabular-nums">
          অল্প দেখে দ্রুত সলভ → না বুঝলে <strong>বিস্তারিত জানুন</strong>। পদার্থ (
          {toBnDigits(phyStats.readyChapters)}), রসায়ন ({toBnDigits(chemStats.readyChapters)}) ও
          গণিত ({toBnDigits(mathStats.readyChapters)}) অধ্যায় ১০০% অফলাইন প্রস্তুত।
        </p>

        {/* Full detailed summary preserved on sm+ desktop */}
        <p className="mt-2 hidden sm:block max-w-3xl text-[16px] leading-[1.75] text-[var(--text-secondary)]">
          অল্প দেখে দ্রুত সলভ → না বুঝলে <strong>বিস্তারিত জানুন</strong>। পদার্থবিজ্ঞানের{' '}
          <strong>১ম পত্রের সব ১০টি অধ্যায় + ২য় পত্রের ৯টি অধ্যায় ({toBnDigits(phyStats.readyChapters)} অধ্যায়)</strong> ({toBnDigits(phyStats.uniqueQuestions)}টি প্রশ্ন +{' '}
          {toBnDigits(phyStats.smartTypes)}টি স্মার্ট), রসায়নের{' '}
          <strong>গুণগত, পর্যায়বৃত্ত ধর্ম, রাসায়নিক পরিবর্তন ও পরিবেশ রসায়ন ({toBnDigits(chemStats.readyChapters)} অধ্যায়)</strong> ({toBnDigits(chemStats.uniqueQuestions)}টি প্রশ্ন +{' '}
          {toBnDigits(chemStats.smartTypes)}টি স্মার্ট) এবং উচ্চতর গণিতের{' '}
          <strong>ম্যাট্রিক্স, ভেক্টর, সরলরেখা, বৃত্ত, ত্রিকোণমিতি, ফাংশন ও লেখচিত্র, অন্তরীকরণ, যোগজীকরণ, জটিল সংখ্যা, বহুপদী, দ্বিপদী বিস্তৃতি, কণিক ও বিপরীত ত্রিকোণমিতি ({toBnDigits(mathStats.readyChapters)} অধ্যায়)</strong> ({toBnDigits(mathStats.uniqueQuestions)}টি প্রশ্ন +{' '}
          {toBnDigits(mathStats.smartTypes)}টি স্মার্ট) প্রস্তুত আছে।
        </p>
      </section>

      {/* Flexible 1 / 2 / 3-Subject Varsity Mock Test Banner */}
      <section
        className="mt-4 sm:mt-6 rounded-xl border border-[var(--accent-sage-border)] bg-[var(--bg-card)] p-3.5 sm:p-5"
        aria-label="সমন্বিত ভার্সিটি মক টেস্ট"
      >
        <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif-bn text-[18px] sm:text-lg font-bold text-[var(--text-primary)]">
                সমন্বিত &apos;A&apos; ইউনিট মক টেস্ট
              </h2>
              <p className="mt-0.5 text-[14.5px] sm:text-sm leading-relaxed text-[var(--text-secondary)] tabular-nums">
                ১, ২ বা ৩ বিষয় বাছাই করে পরীক্ষা দাও · মোট {toBnDigits(totalUniqueQuestions)}টি প্রশ্ন · +১ / −০.২৫
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center shrink-0">
            <button
              type="button"
              onClick={onOpenHistory}
              data-testid="hub-mock-history-btn"
              className="inline-flex min-h-[46px] sm:min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 sm:px-4 py-2.5 text-[14.5px] sm:text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap tabular-nums cursor-pointer"
            >
              <History className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
              <span>হিস্ট্রি ({toBnDigits(historyCount)})</span>
            </button>

            <button
              type="button"
              onClick={onOpenCombinedMock}
              data-testid="hub-combined-mock-btn"
              className="inline-flex min-h-[46px] sm:min-h-[44px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-3 sm:px-5 py-2.5 text-[14.5px] sm:text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] whitespace-nowrap cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>মক টেস্ট শুরু করো</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3 Primary Subject Cards: Physics, Chemistry, Math */}
      <section className="mt-5 sm:mt-6" aria-label="বিষয় তালিকা">
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold text-[var(--text-secondary)]">
            মূল বিষয়সমূহ (৩টি বিষয়)
          </h2>
          <span className="hidden sm:inline text-xs text-[var(--text-muted)]">
            যেকোনো বিষয়ে ক্লিক করে সরাসরি স্টাডি ওয়ার্কস্পেসে যাও
          </span>
        </div>

        <div data-mobile-stack="true" className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-3">
          {SUBJECT_DIRECTORY.map((subj) => {
            const stats = SUBJECT_SUMMARY_STATS[subj.id];
            const readyCount = stats.readyChapters;
            const hasReady = readyCount > 0;
            const totalCount = subj.chapters.length;

            return (
              <article
                key={subj.id}
                className={`flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-colors duration-150 ${
                  hasReady
                    ? 'border-[var(--accent-sage-border)] bg-[var(--bg-card)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-card)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                        hasReady
                          ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                          : 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      }`}
                    >
                      {SUBJECT_ICON[subj.id]}
                    </div>

                    <div className="text-right text-xs font-semibold tabular-nums">
                      {hasReady ? (
                        <span className="inline-flex items-center gap-1 text-[var(--accent-sage)]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {toBnDigits(readyCount)}/{toBnDigits(totalCount)} অধ্যায় রেডি
                          </span>
                        </span>
                      ) : (
                        <span className="text-[var(--accent-amber)]">
                          ইঞ্জিন রেডি · {toBnDigits(readyCount)}/{toBnDigits(totalCount)} অধ্যায়
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline gap-2">
                      <h3 className="font-serif-bn text-[22px] sm:text-xl font-bold text-[var(--text-primary)]">
                        {subj.nameBn}
                      </h3>
                      <span className="text-[13px] sm:text-xs font-medium text-[var(--text-muted)]">
                        {subj.nameEn}
                      </span>
                    </div>

                    <p className="mt-1 text-[13.5px] sm:text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                      {hasReady
                        ? `${toBnDigits(readyCount)}/${toBnDigits(totalCount)} অধ্যায় রেডি · ${toBnDigits(stats.uniqueQuestions)} প্রশ্ন + ${toBnDigits(stats.smartTypes)} স্মার্ট প্র্যাকটিস`
                        : 'JnU · JU · RU · GST · SUST · CU · ৩-ধাপ স্মার্ট প্র্যাকটিস রেডি'}
                    </p>

                    <p className="mt-2.5 text-[15px] sm:text-[14.5px] leading-[1.7] text-[var(--text-secondary)] line-clamp-3 sm:line-clamp-none">
                      {subj.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 sm:mt-5 border-t border-[var(--border-hairline)] pt-3.5 sm:pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenSubject(subj.id)}
                    className={`inline-flex min-h-[46px] sm:min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-[15.5px] sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      hasReady
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]'
                        : 'border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <span>{subj.nameBn} ওপেন করো</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complete Chapter Directory Preview (Chemistry + Physics + Math) */}
      <section className="mt-8" aria-label="সকল বিষয়ের অধ্যায় তালিকা">
        <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-serif-bn text-lg font-bold text-[var(--text-primary)]">
              পূর্ণাঙ্গ অধ্যায় তালিকা (১ম ও ২য় পত্র)
            </h2>
            <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
              যেকোনো প্রস্তুত অধ্যায়ে ক্লিক করে সরাসরি পড়া শুরু করো — বাকিগুলো ধাপে ধাপে যুক্ত হবে
            </p>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap"
            role="tablist"
            aria-label="অধ্যায় তালিকার বিষয় বাছাই"
          >
            {SUBJECT_DIRECTORY.map((subj) => {
              const active = previewSubject === subj.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPreviewSubject(subj.id)}
                  className={`min-h-[40px] rounded-lg px-3 sm:px-3.5 py-1.5 text-[13px] sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    active
                      ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {subj.nameBn} ({toBnDigits(subj.chapters.length)})
                </button>
              );
            })}
          </div>
        </div>

        <div data-mobile-stack="true" className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Paper 1 */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {activeDir.nameBn} ১ম পত্র
              </h3>
              <span className="text-xs text-[var(--text-muted)] tabular-nums">
                মোট {toBnDigits(paper1.length)}টি অধ্যায়
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {paper1.map((ch) => {
                const isReady = ch.status === 'ready';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!isReady}
                    title={!isReady ? 'এই অধ্যায়টি এখনো যুক্ত হয়নি — শীঘ্রই আসছে' : undefined}
                    onClick={() => handleChapterClick(activeDir.id, ch)}
                    className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                      isReady
                        ? 'cursor-pointer border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] hover:bg-[var(--bg-hover)]'
                        : 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 opacity-65'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                        অধ্যায় {toBnDigits(ch.chapterNumber)}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[var(--text-muted)]">
                        ·
                      </span>
                      <span
                        className={`text-[15px] font-semibold ${
                          isReady ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {ch.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold whitespace-nowrap ${
                        isReady ? 'text-[var(--accent-sage)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {isReady ? 'রেডি ✓' : 'পরে যুক্ত হবে'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Paper 2 */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {activeDir.nameBn} ২য় পত্র
              </h3>
              <span className="text-xs text-[var(--text-muted)] tabular-nums">
                মোট {toBnDigits(paper2.length)}টি অধ্যায়
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {paper2.map((ch) => {
                const isReady = ch.status === 'ready';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!isReady}
                    title={!isReady ? 'এই অধ্যায়টি এখনো যুক্ত হয়নি — শীঘ্রই আসছে' : undefined}
                    onClick={() => handleChapterClick(activeDir.id, ch)}
                    className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                      isReady
                        ? 'cursor-pointer border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] hover:bg-[var(--bg-hover)]'
                        : 'cursor-not-allowed border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 opacity-65'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[var(--text-muted)] tabular-nums">
                        অধ্যায় {toBnDigits(ch.chapterNumber)}
                      </span>
                      <span aria-hidden="true" className="mx-1.5 text-[var(--text-muted)]">
                        ·
                      </span>
                      <span
                        className={`text-[15px] font-semibold ${
                          isReady ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {ch.title}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold whitespace-nowrap ${
                        isReady ? 'text-[var(--accent-sage)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {isReady ? 'রেডি ✓' : 'পরে যুক্ত হবে'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Unified App Backup / Restore Strip */}
      <section
        aria-label="সম্পূর্ণ অ্যাপ ব্যাকআপ ও রিস্টোর"
        className="mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              সম্পূর্ণ অ্যাপ ব্যাকআপ ও রিস্টোর (১ ক্লিকে সব ডেটা)
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              পদার্থবিজ্ঞান, রসায়ন ও উচ্চতর গণিতের সব প্রগ্রেস, ভুলের খাতা, মক টেস্ট হিস্ট্রি ও বুকমার্কড প্রশ্ন এক ফাইলে সংরক্ষণ করো।
            </p>
            {backupNotice && (
              <p
                data-testid="hub-backup-notice"
                className={`mt-1.5 text-xs font-semibold ${
                  backupNotice.kind === 'ok'
                    ? 'text-[var(--accent-sage)]'
                    : 'text-[var(--accent-terracotta)]'
                }`}
              >
                {backupNotice.text}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center shrink-0">
            <button
              type="button"
              data-testid="hub-full-backup-export"
              onClick={handleExportFullBackup}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-sage)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>ব্যাকআপ এক্সপোর্ট</span>
            </button>

            <button
              type="button"
              data-testid="hub-full-backup-import"
              onClick={() => fullBackupInputRef.current?.click()}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>ব্যাকআপ রিস্টোর</span>
            </button>

            <input
              ref={fullBackupInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFullBackup}
              className="hidden"
              aria-label="সম্পূর্ণ অ্যাপ ব্যাকআপ JSON ইমপোর্ট"
            />
          </div>
        </div>
      </section>
    </main>
  );
};
