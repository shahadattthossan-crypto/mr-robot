import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { getSubjectMeta, type SyllabusChapter } from '../data/subjects';
import type { SubjectId } from '../types/chemistry';

type ChapterGroupTab = 'paper1' | 'paper2';

interface SubjectChapterViewProps {
  subjectId: Exclude<SubjectId, 'chemistry' | 'physics'>;
  initialChapterId?: string | null;
  onBackHome: () => void;
  onGoToChemistry: () => void;
}

export const SubjectChapterView: React.FC<SubjectChapterViewProps> = ({
  subjectId,
  initialChapterId,
  onBackHome,
  onGoToChemistry,
}) => {
  const subject = getSubjectMeta(subjectId);
  const firstDefaultChapterId = subject.chapters[0]?.id ?? '';

  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    initialChapterId || firstDefaultChapterId
  );
  const [chapterGroupTab, setChapterGroupTab] = useState<ChapterGroupTab>(() => {
    if (initialChapterId) {
      const target = subject.chapters.find((c) => c.id === initialChapterId);
      if (target) return target.paper === 1 ? 'paper1' : 'paper2';
    }
    return 'paper1';
  });

  useEffect(() => {
    if (initialChapterId && subject.chapters.some((c) => c.id === initialChapterId)) {
      setSelectedChapterId(initialChapterId);
      const target = subject.chapters.find((c) => c.id === initialChapterId);
      if (target) {
        setChapterGroupTab(target.paper === 1 ? 'paper1' : 'paper2');
      }
    } else if (!subject.chapters.some((c) => c.id === selectedChapterId)) {
      setSelectedChapterId(firstDefaultChapterId);
      setChapterGroupTab('paper1');
    }
  }, [subjectId, initialChapterId, subject.chapters, firstDefaultChapterId, selectedChapterId]);

  const paper1 = useMemo(
    () => subject.chapters.filter((c) => c.paper === 1),
    [subject.chapters]
  );
  const paper2 = useMemo(
    () => subject.chapters.filter((c) => c.paper === 2),
    [subject.chapters]
  );
  const selectedChapter: SyllabusChapter =
    subject.chapters.find((c) => c.id === selectedChapterId) ?? subject.chapters[0];

  const renderChapterButton = (ch: SyllabusChapter) => {
    const isSelected = ch.id === selectedChapter.id;
    return (
      <button
        key={ch.id}
        type="button"
        onClick={() => setSelectedChapterId(ch.id)}
        className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
          isSelected
            ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
            : 'border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-hover)]'
        }`}
      >
        <div className="flex w-full items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-[var(--text-secondary)]">{ch.paperLabel}</span>
          <span className="text-[var(--text-muted)]">খালি · পরে যুক্ত হবে</span>
        </div>
        <div className="mt-1.5 text-[16px] font-bold leading-snug text-[var(--text-secondary)]">
          {ch.title}
        </div>
        <div className="mt-1 text-xs text-[var(--text-secondary)]">কোনো টাইপ যুক্ত করা হয়নি</div>
      </button>
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-hover)] whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>সব বিষয় (ব্যাক পেজ)</span>
        </button>
        <span className="text-xs font-medium text-[var(--text-muted)]">
          {subject.nameBn} ({subject.nameEn}) · {subject.chapters.length}টি অধ্যায় তালিকাভুক্ত
        </span>
      </div>

      <section className="border-b border-[var(--border-hairline)] pb-6">
        <h1 className="text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl [text-wrap:balance]">
          {subject.nameBn} — পূর্ণাঙ্গ অধ্যায় তালিকা (১ম ও ২য় পত্র)
        </h1>
        <p className="mt-2 max-w-3xl text-[16.5px] leading-[1.78] text-[var(--text-secondary)]">
          {subject.description}
        </p>
      </section>

      <section className="mt-6" aria-label={`${subject.nameBn} অধ্যায় নির্বাচন`}>
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-sm font-semibold text-[var(--text-secondary)]">অধ্যায়সমূহ</h2>
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="অধ্যায় গ্রুপ বাছাই"
          >
            <button
              type="button"
              role="tab"
              aria-selected={chapterGroupTab === 'paper1'}
              onClick={() => setChapterGroupTab('paper1')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                chapterGroupTab === 'paper1'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              ১ম পত্র ({paper1.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={chapterGroupTab === 'paper2'}
              onClick={() => setChapterGroupTab('paper2')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                chapterGroupTab === 'paper2'
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              ২য় পত্র ({paper2.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(chapterGroupTab === 'paper1' ? paper1 : paper2).map(renderChapterButton)}
        </div>
      </section>

      <section
        className="mt-7 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center sm:p-10"
        aria-label="নির্বাচিত খালি অধ্যায়"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
          <FolderOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
          {selectedChapter.title} ({selectedChapter.paperLabel})
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-[16px] leading-[1.75] text-[var(--text-secondary)]">
          {subject.nameBn}-এর এই অধ্যায়টি আপাতত খালি রাখা হয়েছে। পরে নতুন Physics মডেলের আদলে
          উচ্চতর গণিতের অধ্যায়গুলো যুক্ত করা হবে।
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoToChemistry}
            className="min-h-[42px] rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2 text-sm font-semibold text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] cursor-pointer"
          >
            প্রস্তুত রসায়ন অধ্যায় পড়ো
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[42px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            সব বিষয়ে ফিরে যাও
          </button>
        </div>
      </section>
    </main>
  );
};
