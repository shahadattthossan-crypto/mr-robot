import React from 'react';
import { Bookmark, CheckCircle2, ListTree } from 'lucide-react';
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

interface TypeSidebarTocProps {
  chapter: ChapterMeta;
  chapterTypes: readonly StudyTypeItem[];
  typeNumberById?: ReadonlyMap<number, number>;
  visibleTypeIds: ReadonlySet<number>;
  activeTypeId: number | null;
  priorityFilter: 'all' | PriorityTier;
  tierCounts: PriorityTierCounts;
  masteryMap: MasteryMap;
  bookmarkedIds?: ReadonlySet<number>;
  getUniqueCountForType: (typeId: number) => number;
  onSelectPriority: (tier: 'all' | PriorityTier) => void;
  onJumpToType: (typeId: number) => void;
}

const TIER_DOT_CLASS: Record<PriorityTier, string> = {
  high: 'bg-[var(--accent-terracotta)]',
  medium: 'bg-[var(--accent-amber)]',
  low: 'bg-[var(--text-muted)]',
};

export const TypeSidebarToc: React.FC<TypeSidebarTocProps> = ({
  chapter,
  chapterTypes,
  typeNumberById,
  visibleTypeIds,
  activeTypeId,
  priorityFilter,
  tierCounts,
  masteryMap,
  bookmarkedIds,
  getUniqueCountForType,
  onSelectPriority,
  onJumpToType,
}) => {
  return (
    <aside
      aria-label="অধ্যায়ের সূচিপত্র"
      data-testid="chapter-sidebar-toc"
      data-desktop-only-sidebar="true"
      className="hidden lg:flex lg:flex-col sticky top-[4.5rem] self-start max-h-[calc(100vh-5.5rem)] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)]"
    >
      {/* Sidebar Header */}
      <div className="border-b border-[var(--border-hairline)] px-3.5 py-3">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--accent-sage)]">
          <span className="inline-flex items-center gap-1.5">
            <ListTree className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>সূচিপত্র</span>
          </span>
          <span className="font-mono tabular-nums text-[var(--text-muted)]">
            {toBnDigits(chapterTypes.length)} টাইপ
          </span>
        </div>
        <div className="mt-0.5 truncate font-serif-bn text-sm font-bold text-[var(--text-primary)]">
          {chapter.nameBn}
        </div>

        {/* Compact Priority Tier Quick-Filter with Live Counts */}
        <div
          className="mt-2.5 grid grid-cols-2 gap-1 text-[11px]"
          role="group"
          aria-label="সূচিপত্র গুরুত্ব ফিল্টার"
        >
          <button
            type="button"
            onClick={() => onSelectPriority('all')}
            aria-pressed={priorityFilter === 'all'}
            className={`flex items-center justify-between rounded-md border px-2 py-1 font-semibold transition-colors tabular-nums cursor-pointer ${
              priorityFilter === 'all'
                ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <span>সব</span>
            <span className="font-mono">{toBnDigits(tierCounts.all)}</span>
          </button>

          {(['high', 'medium', 'low'] as const).map((tier) => {
            const active = priorityFilter === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => onSelectPriority(tier)}
                aria-pressed={active}
                className={`flex items-center justify-between gap-1 rounded-md border px-2 py-1 font-semibold transition-colors tabular-nums cursor-pointer ${
                  active
                    ? tier === 'high'
                      ? 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)]'
                      : tier === 'medium'
                      ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      : 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                    : tier === 'high'
                    ? 'border-[var(--accent-terracotta-border)]/60 bg-[var(--accent-terracotta-soft)]/45 text-[var(--accent-terracotta)] hover:bg-[var(--accent-terracotta-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${TIER_DOT_CLASS[tier]}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{PRIORITY_LABELS[tier]}</span>
                </span>
                <span className="font-mono shrink-0">{toBnDigits(tierCounts[tier])}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Type List */}
      <nav
        aria-label="টাইপ তালিকা সূচিপত্র"
        className="flex-1 overflow-y-auto p-2 space-y-1"
      >
        {chapterTypes.map((item) => {
          const uniqueTotal = getUniqueCountForType(item.id);
          const prog = getTypeMasteryProgress(item.id, uniqueTotal, masteryMap);
          const isMastered = uniqueTotal > 0 && prog.masteredCount >= uniqueTotal;
          const isActive = activeTypeId === item.id;
          const isFilteredOut = !visibleTypeIds.has(item.id);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpToType(item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`group flex w-full items-start gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--text-primary)]'
                  : 'border-transparent hover:border-[var(--border-hairline)] hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]'
              } ${isFilteredOut ? 'opacity-55' : ''}`}
            >
              <span
                className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TIER_DOT_CLASS[item.tier]}`}
                title={`গুরুত্ব: ${PRIORITY_LABELS[item.tier]}`}
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10.5px] font-bold leading-none tabular-nums ${
                      isActive
                        ? 'border-[var(--accent-sage-border)] bg-[var(--bg-card)] text-[var(--accent-sage)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] group-hover:border-[var(--accent-sage-border)] group-hover:text-[var(--accent-sage)]'
                    }`}
                  >
                    টাইপ {toBnDigits(typeNumberById?.get(item.id) ?? item.id)}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    {bookmarkedIds?.has(item.id) && (
                      <Bookmark
                        className="h-3 w-3 shrink-0 fill-current text-[var(--accent-amber)]"
                        aria-label="বুকমার্ক করা"
                      />
                    )}
                    {isMastered ? (
                      <span
                        className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[var(--accent-sage)]"
                        aria-label="কমপ্লিট"
                      >
                        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </span>
                    ) : (
                      <span className="font-mono text-[10.5px] tabular-nums text-[var(--text-muted)]">
                        {toBnDigits(prog.masteredCount)}/{toBnDigits(uniqueTotal)}
                      </span>
                    )}
                  </span>
                </div>

                <div
                  className={`mt-0.5 line-clamp-2 text-[12.5px] leading-snug ${
                    isActive
                      ? 'font-semibold text-[var(--text-primary)]'
                      : 'font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                  }`}
                >
                  <MathText text={item.title} />
                </div>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};
