import React, { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2, ListTree, X } from 'lucide-react';
import {
  PRIORITY_LABELS,
  type ChapterMeta,
  type MasteryMap,
  type PriorityTier,
  type StudyTypeItem,
} from '../types';
import { toBnDigits } from '../utils/bn';
import type { PriorityTierCounts } from '../utils/questionMeta';
import { getTypeMasteryProgress } from '../utils/quizEngine';
import { MathText } from './MathText';

interface MobileTocDrawerProps {
  chapter: ChapterMeta;
  chapterTypes: readonly StudyTypeItem[];
  typeNumberById?: ReadonlyMap<number, number>;
  visibleTypeIds: ReadonlySet<number>;
  activeTypeId: number | null;
  priorityFilter: 'all' | PriorityTier;
  tierCounts: PriorityTierCounts;
  masteryMap: MasteryMap;
  bookmarkedIds: ReadonlySet<number>;
  bookmarksOnly: boolean;
  getUniqueCountForType: (typeId: number) => number;
  onSelectPriority: (tier: 'all' | PriorityTier) => void;
  onToggleBookmarksOnly: () => void;
  onJumpToType: (typeId: number) => void;
  hidden?: boolean;
}

const TIER_DOT_CLASS: Record<PriorityTier, string> = {
  high: 'bg-[var(--accent-terracotta)]',
  medium: 'bg-[var(--accent-amber)]',
  low: 'bg-[var(--text-muted)]',
};

export const MobileTocDrawer: React.FC<MobileTocDrawerProps> = ({
  chapter,
  chapterTypes,
  typeNumberById,
  visibleTypeIds,
  activeTypeId,
  priorityFilter,
  tierCounts,
  masteryMap,
  bookmarkedIds,
  bookmarksOnly,
  getUniqueCountForType,
  onSelectPriority,
  onToggleBookmarksOnly,
  onJumpToType,
  hidden = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Close drawer if chapter changes or parent modal opens
  useEffect(() => {
    if (hidden) setIsOpen(false);
  }, [hidden, chapter.id]);

  if (hidden || chapterTypes.length === 0) return null;

  const chapterBookmarkCount = chapterTypes.filter((t) => bookmarkedIds.has(t.id)).length;

  return (
    <div className="lg:hidden">
      {/* Compact Thumb-Zone Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`অধ্যায়ের সূচিপত্র খোলো (${toBnDigits(chapterTypes.length)} টাইপ)`}
        aria-expanded={isOpen}
        data-testid="mobile-toc-trigger"
        className="fixed bottom-4 right-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--accent-sage-border)] bg-[var(--bg-card)]/95 px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-transform active:scale-[0.98] cursor-pointer"
      >
        <ListTree className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
        <span className="whitespace-nowrap">সূচিপত্র</span>
        <span className="font-mono text-[11px] font-semibold text-[var(--accent-sage)] tabular-nums">
          ({toBnDigits(chapterTypes.length)})
        </span>
      </button>

      {/* Mobile Bottom Sheet Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-toc-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
        >
          <div className="flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border-t border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-2xl">
            {/* Drag Handle Affordance */}
            <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
              <div className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            {/* Sheet Header */}
            <div className="border-b border-[var(--border-hairline)] px-4 pb-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent-sage)]">
                    <ListTree className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>সূচিপত্র · {toBnDigits(chapterTypes.length)} টাইপ</span>
                  </div>
                  <h2
                    id="mobile-toc-title"
                    className="mt-0.5 truncate font-serif-bn text-base font-bold text-[var(--text-primary)]"
                  >
                    {chapter.nameBn}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="সূচিপত্র বন্ধ করো"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Priority & Bookmark Quick Filter Row */}
              <div
                className="mt-2.5 flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="মোবাইল সূচিপত্র ফিল্টার"
              >
                <button
                  type="button"
                  onClick={() => onSelectPriority('all')}
                  aria-pressed={priorityFilter === 'all'}
                  className={`min-h-[34px] shrink-0 rounded-md border px-2.5 py-1 text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                    priorityFilter === 'all'
                      ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  সব ({toBnDigits(tierCounts.all)})
                </button>
                {(['high', 'medium', 'low'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => onSelectPriority(tier)}
                    aria-pressed={priorityFilter === tier}
                    className={`min-h-[34px] shrink-0 rounded-md border px-2.5 py-1 text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                      priorityFilter === tier
                        ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {PRIORITY_LABELS[tier]} ({toBnDigits(tierCounts[tier])})
                  </button>
                ))}
                {chapterBookmarkCount > 0 && (
                  <button
                    type="button"
                    onClick={onToggleBookmarksOnly}
                    aria-pressed={bookmarksOnly}
                    className={`inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                      bookmarksOnly
                        ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Bookmark
                      className={`h-3 w-3 shrink-0 ${bookmarksOnly ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>বুকমার্ক ({toBnDigits(chapterBookmarkCount)})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Scrollable Type List */}
            <nav
              aria-label="মোবাইল টাইপ তালিকা"
              className="flex-1 overflow-y-auto p-3 space-y-1.5"
            >
              {chapterTypes.map((item) => {
                const uniqueTotal = getUniqueCountForType(item.id);
                const prog = getTypeMasteryProgress(item.id, uniqueTotal, masteryMap);
                const isMastered = uniqueTotal > 0 && prog.masteredCount >= uniqueTotal;
                const isActive = activeTypeId === item.id;
                const isBookmarked = bookmarkedIds.has(item.id);
                const isFilteredOut = !visibleTypeIds.has(item.id);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onJumpToType(item.id);
                    }}
                    className={`flex min-h-[52px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                    } ${isFilteredOut ? 'opacity-55' : ''}`}
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TIER_DOT_CLASS[item.tier]}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[var(--accent-sage)] tabular-nums">
                          টাইপ {toBnDigits(typeNumberById?.get(item.id) ?? item.id)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          {isBookmarked && (
                            <Bookmark
                              className="h-3.5 w-3.5 shrink-0 fill-current text-[var(--accent-amber)]"
                              aria-label="বুকমার্ক করা"
                            />
                          )}
                          {isMastered ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]"
                              aria-label="কমপ্লিট"
                            />
                          ) : (
                            <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                              {toBnDigits(prog.masteredCount)}/{toBnDigits(uniqueTotal)}
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="mt-0.5 line-clamp-2 text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                        <MathText text={item.title} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};
