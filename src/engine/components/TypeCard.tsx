import React, { useMemo } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileEdit,
  Flame,
  GraduationCap,
  Infinity as InfinityIcon,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  PRIORITY_LABELS,
  type PriorityTier,
  type SolvingCard,
  type StudySubjectId,
  type StudyTypeItem,
} from '../types';
import { toBnDigits } from '../utils/bn';
import type { SmartTopicStatus } from '../utils/smartPractice';
import { MathDisplayBlock, MathText } from './MathText';

interface TypeCardProps {
  subject: StudySubjectId;
  item: StudyTypeItem;
  displayNumber?: number;
  uniqueTotal: number;
  masteredCount: number;
  smartStatus: SmartTopicStatus | null;
  isExpanded: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: (typeId: number) => void;
  onToggleExpand: () => void;
  onStartPractice: (item: StudyTypeItem) => void;
  onStartSmartPractice: (item: StudyTypeItem) => void;
}

const TIER_BADGE_STYLES: Record<PriorityTier, string> = {
  high: 'border-[var(--accent-terracotta-border)] bg-[var(--accent-terracotta-soft)] text-[var(--accent-terracotta)] font-bold',
  medium:
    'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] font-semibold',
  low: 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)] font-medium',
};

const CARD_ACCENT_BORDER: Record<PriorityTier, string> = {
  high: 'border-l-[3.5px] border-l-[var(--accent-terracotta)]',
  medium: 'border-l-[3.5px] border-l-[var(--accent-amber)]',
  low: '',
};

/**
 * Estimates the widest visual single-line width of a SolvingCard's formula or rule
 * so multi-term equations and reaction chains automatically receive wider column spans
 * instead of getting squeezed into narrow 1/3 columns.
 */
function estimateSolvingCardLineWidth(card: SolvingCard): number {
  if (card.latex) {
    const cleanEnv = card.latex
      .replace(/\\begin\{[^}]+\}/g, '')
      .replace(/\\end\{[^}]+\}/g, '');

    const lines = cleanEnv.split(/\\\\/);
    let maxLen = 0;

    for (const rawLine of lines) {
      let s = rawLine;
      // Approximate stacked \frac{A}{B} horizontal width by max(len(A), len(B))
      for (let pass = 0; pass < 3; pass++) {
        const next = s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_m, a: string, b: string) =>
          a.length >= b.length ? a : b
        );
        if (next === s) break;
        s = next;
      }

      s = s
        .replace(/\\qquad/g, '    ')
        .replace(/\\quad/g, '  ')
        .replace(/\\[;,!:]/g, ' ')
        .replace(/\\(?:left|right|big|Big|bigl|bigr)\b/g, '')
        .replace(/\\(?:text|mathrm|mathbf|mathit|boldsymbol|sqrt|overline|bar|vec|hat)\b/g, '')
        .replace(/\\[a-zA-Z]+/g, '••')
        .replace(/[{}_^&]/g, '')
        .trim();

      if (s.length > maxLen) maxLen = s.length;
    }
    return maxLen;
  }

  if (card.rule) {
    const stripped = card.rule.replace(/\$/g, '').replace(/\\[a-zA-Z]+/g, '••').trim();
    // Rules can wrap cleanly at clause boundaries, so weight slightly lower than nowrap KaTeX
    return Math.round(stripped.length * 0.78);
  }

  return 0;
}

function computeSolvingGridLayout(cards: readonly SolvingCard[]): {
  gridClass: string;
  itemSpanClasses: string[];
} {
  const count = cards.length;
  if (count <= 1) {
    return { gridClass: 'grid-cols-1', itemSpanClasses: [''] };
  }

  const widths = cards.map(estimateSolvingCardLineWidth);

  if (count === 2) {
    const hasVeryWide = widths.some((w) => w > 48);
    return {
      gridClass: hasVeryWide ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1 md:grid-cols-2',
      itemSpanClasses: ['', ''],
    };
  }

  if (count === 3) {
    const [w0, w1, w2] = widths;
    const COMPACT_MAX = 33;
    const FULL_SPAN_MIN = 44;

    // All 3 cards are compact: 2+1 on md/lg (zero orphan hole), 3-across on xl+
    if (w0 <= COMPACT_MAX && w1 <= COMPACT_MAX && w2 <= COMPACT_MAX) {
      return {
        gridClass: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
        itemSpanClasses: ['', '', 'md:col-span-2 xl:col-span-1'],
      };
    }

    // If the middle card is ultra-wide or both outer cards are ultra-wide, give all 3 full width
    // so there are zero half-row gaps and every dense formula banner breathes cleanly.
    if (w1 > FULL_SPAN_MIN || (w0 > FULL_SPAN_MIN && w2 > FULL_SPAN_MIN)) {
      return {
        gridClass: 'grid-cols-1',
        itemSpanClasses: ['', '', ''],
      };
    }

    // Otherwise pair the two more compact cards side-by-side and give the widest card a 2-column hero span
    if (w0 >= w2) {
      return {
        gridClass: 'grid-cols-1 md:grid-cols-2',
        itemSpanClasses: ['md:col-span-2', '', ''],
      };
    }

    return {
      gridClass: 'grid-cols-1 md:grid-cols-2',
      itemSpanClasses: ['', '', 'md:col-span-2'],
    };
  }

  return {
    gridClass: 'grid-cols-1 md:grid-cols-2',
    itemSpanClasses: cards.map((_, i) =>
      count % 2 === 1 && i === count - 1 ? 'md:col-span-2' : ''
    ),
  };
}

interface RuleClauseSegment {
  text: string;
  sepAfter?: '·' | '|';
}

/**
 * Splits ` · ` or ` | ` separated rules outside `$...$` math blocks so multi-part
 * chemical trends/reagents wrap cleanly at semantic dividers instead of mid-formula.
 */
function splitRuleClauses(rule: string): RuleClauseSegment[] {
  const segments: RuleClauseSegment[] = [];
  let inMath = false;
  let start = 0;

  for (let i = 0; i < rule.length; i++) {
    const ch = rule[i];
    if (ch === '$' && (i === 0 || rule[i - 1] !== '\\')) {
      inMath = !inMath;
      continue;
    }
    if (!inMath && (ch === '·' || ch === '|')) {
      const prevSpace = i > 0 && /\s/.test(rule[i - 1]);
      const nextSpace = i + 1 < rule.length && /\s/.test(rule[i + 1]);
      if (prevSpace && nextSpace) {
        const piece = rule.slice(start, i).trim();
        if (piece) {
          segments.push({ text: piece, sepAfter: ch });
        }
        start = i + 1;
      }
    }
  }

  const tail = rule.slice(start).trim();
  if (tail) {
    segments.push({ text: tail });
  }
  return segments.length > 0 ? segments : [{ text: rule }];
}

export const TypeCard: React.FC<TypeCardProps> = ({
  subject,
  item,
  displayNumber,
  uniqueTotal,
  masteredCount,
  smartStatus,
  isExpanded,
  isBookmarked = false,
  onToggleBookmark,
  onToggleExpand,
  onStartPractice,
  onStartSmartPractice,
}) => {
  const safeMastered = uniqueTotal > 0 ? Math.min(masteredCount, uniqueTotal) : 0;
  const percent = uniqueTotal > 0 ? Math.round((safeMastered / uniqueTotal) * 100) : 0;
  const isComplete = uniqueTotal > 0 && safeMastered >= uniqueTotal;
  const hasSmart = Boolean(smartStatus && smartStatus.totalPatterns > 0);
  const isSmartCovered = Boolean(smartStatus?.topicCovered);

  const isChem = subject === 'chemistry';
  const { gridClass, itemSpanClasses } = useMemo(
    () => computeSolvingGridLayout(item.solvingCards),
    [item.solvingCards]
  );

  return (
    <article
      id={`study-type-${subject}-${item.id}`}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] shadow-2xs transition-colors duration-150 ${CARD_ACCENT_BORDER[item.tier]}`}
    >
      {/* Slim 3.5px mastery progress bar */}
      <div className="h-[3.5px] w-full bg-[var(--bg-subtle)]" aria-hidden="true">
        <div
          className={`h-full transition-all duration-200 ${
            isComplete ? 'bg-[var(--accent-sage)]' : 'bg-[var(--accent-amber)]'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="p-4 sm:p-6">
        {/* 1. Quiet Metadata Eyebrow Row (low visual weight so formulas stay the hero) */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[0.78125rem] sm:text-[0.71875rem]">
          <div className="flex flex-wrap items-center gap-1.5 text-[var(--text-muted)]">
            <span
              data-testid={`type-badge-${item.id}`}
              className="inline-flex items-center rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2 py-0.5 font-mono text-[0.75rem] sm:text-[0.6875rem] font-bold tracking-tight text-[var(--accent-sage)] tabular-nums"
            >
              টাইপ {toBnDigits(displayNumber ?? item.id)}
            </span>

            <span
              data-testid={`tier-badge-${item.id}`}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[0.75rem] sm:text-[0.6875rem] ${TIER_BADGE_STYLES[item.tier]}`}
            >
              {item.tier === 'high' && (
                <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
              )}
              {item.tier === 'medium' && (
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-amber)]"
                  aria-hidden="true"
                />
              )}
              <span>{PRIORITY_LABELS[item.tier]}</span>
            </span>

            {item.varsityTags.length > 0 && (
              <span className="ml-0.5 font-mono text-[0.6875rem] font-medium text-[var(--text-secondary)]">
                {item.varsityTags.join(' · ')}
              </span>
            )}

            {item.examTags.length > 0 && (
              <>
                <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
                <span className="font-mono text-[0.6875rem] text-[var(--text-muted)]">
                  {item.examTags.slice(0, 3).join(', ')}
                </span>
              </>
            )}
          </div>

          <div className="shrink-0 flex items-center gap-2 font-mono text-[0.71875rem] font-semibold tabular-nums">
            {isComplete ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2 py-0.5 text-[var(--accent-sage)]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>১০০% কমপ্লিট</span>
              </span>
            ) : (
              <span className="text-[var(--text-muted)]">
                {toBnDigits(safeMastered)}/{toBnDigits(uniqueTotal)} ইউনিক
              </span>
            )}
            {hasSmart && smartStatus && (
              <>
                <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
                <span
                  className={
                    isSmartCovered
                      ? 'text-[var(--accent-sage)]'
                      : 'text-[var(--accent-amber)]'
                  }
                >
                  {smartStatus.statusLabel}
                </span>
              </>
            )}
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(item.id)}
                aria-pressed={isBookmarked}
                aria-label={
                  isBookmarked
                    ? `টাইপ ${toBnDigits(displayNumber ?? item.id)} বুকমার্ক সরাও`
                    : `টাইপ ${toBnDigits(displayNumber ?? item.id)} বুকমার্ক করো`
                }
                title={isBookmarked ? 'বুকমার্ক করা আছে (সরাতে ক্লিক করো)' : 'রিভিশনের জন্য বুকমার্ক করো'}
                className={`ml-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                    : 'border-transparent text-[var(--text-muted)] hover:border-[var(--border-hairline)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 shrink-0 ${isBookmarked ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>

        {/* 2. Topic Title */}
        <h2 className="mt-2.5 sm:mt-2 font-serif-bn text-[1.21875rem] font-bold leading-snug text-[var(--text-primary)]">
          <MathText text={item.title} />
        </h2>

        {/* 3. Open-Canvas Hero Formula & Rule Showcase Grid (Adaptive span, zero clipping) */}
        {item.solvingCards.length > 0 && (
          <div data-mobile-stack="true" className={`mt-4 sm:mt-5 grid gap-3 sm:gap-4 ${gridClass}`}>
            {item.solvingCards.map((card, idx) => {
              const spanClass = itemSpanClasses[idx] ?? '';
              const ruleClauses = card.rule ? splitRuleClauses(card.rule) : [];

              return (
                <div
                  key={card.id}
                  className={`flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 dark:bg-[var(--bg-subtle)]/85 px-3.5 py-3.5 sm:px-5 sm:py-4 transition-colors hover:border-[var(--accent-indigo-border)] ${spanClass}`}
                >
                  {/* Subtle Eyebrow Label (untruncated, whisper-weight) */}
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)] px-1.5 font-mono text-[0.6875rem] sm:text-[0.65625rem] font-bold text-[var(--accent-indigo)] tabular-nums">
                      {toBnDigits(idx + 1)}
                    </span>
                    <span className="min-w-0 text-[0.84375rem] sm:text-xs font-semibold leading-snug text-[var(--text-secondary)]">
                      <MathText text={card.label} />
                    </span>
                  </div>

                  {/* HERO FORMULA / RULE STAGE */}
                  <div className="my-3 sm:my-3.5 flex min-w-0 flex-1 items-center justify-center text-[var(--text-primary)]">
                    {card.latex ? (
                      <MathDisplayBlock
                        latex={card.latex}
                        className="text-[1.0625rem] sm:text-[1.09375rem] text-[var(--text-primary)]"
                      />
                    ) : card.rule ? (
                      ruleClauses.length > 1 ? (
                        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 py-0.5 text-center text-[1rem] font-bold leading-relaxed tracking-tight text-[var(--text-primary)]">
                          {ruleClauses.map((seg, sIdx) => (
                            <React.Fragment key={sIdx}>
                              <span className="max-w-full">
                                <MathText text={seg.text} />
                              </span>
                              {seg.sepAfter && (
                                <span
                                  aria-hidden="true"
                                  className="select-none font-mono font-bold text-[var(--accent-indigo)]"
                                >
                                  {seg.sepAfter === '|' ? '|' : '•'}
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      ) : (
                        <div className="py-0.5 text-center text-[1rem] sm:text-[1.03125rem] font-bold leading-relaxed tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
                          <MathText text={card.rule} />
                        </div>
                      )
                    ) : null}
                  </div>

                  {/* Quiet Footer Caption */}
                  {card.note && (
                    <p className="border-t border-[var(--border-hairline)]/80 pt-2 text-[0.8125rem] sm:text-xs leading-relaxed text-[var(--text-muted)]">
                      <MathText text={card.note} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 4. Hero 10-Second Solve Shortcut Banner */}
        <div className="mt-4 rounded-xl border border-[var(--accent-amber-border)] border-l-4 border-l-[var(--accent-amber)] bg-[var(--accent-amber-soft)] px-3.5 py-3.5 sm:px-5 sm:py-3.5 text-[var(--text-primary)]">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-2.5">
            <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-md border border-[var(--accent-amber-border)] bg-[var(--bg-card)] px-2 py-0.5 text-[0.75rem] sm:text-[0.6875rem] font-bold text-[var(--accent-amber)]">
              <Zap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{isChem ? '১০-সেকেন্ড শর্টকাট' : '১০-সেকেন্ড ক্যালকুলেটর-ছাড়া শর্টকাট'}</span>
            </span>
            <div className="min-w-0 text-[0.96875rem] sm:text-[1rem] font-semibold leading-relaxed text-[var(--text-primary)]">
              <MathText text={item.speedShortcut} />
            </div>
          </div>
        </div>

        {/* 5. Primary & Secondary Actions (Thumb-friendly 2-col grid on mobile, inline row on sm+) */}
        <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
          <button
            type="button"
            disabled={uniqueTotal === 0}
            onClick={() => onStartPractice(item)}
            title={uniqueTotal === 0 ? 'প্রশ্ন জেনারেটর যুক্ত হলে চালু হবে' : undefined}
            className={`inline-flex min-h-[46px] sm:min-h-[40px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2 text-[14.5px] sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
              !hasSmart ? 'col-span-1' : ''
            } ${
              uniqueTotal === 0
                ? 'cursor-not-allowed bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                : 'cursor-pointer bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)]'
            }`}
          >
            {isComplete ? (
              <>
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>আবার প্র্যাকটিস</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>প্র্যাকটিস (৩৭.৫s)</span>
              </>
            )}
          </button>

          {hasSmart && smartStatus && (
            <button
              type="button"
              onClick={() => onStartSmartPractice(item)}
              className={`inline-flex min-h-[46px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-3 sm:px-3.5 py-2 text-[14px] sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isSmartCovered
                  ? 'border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)] hover:bg-[var(--bg-hover)]'
                  : 'border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              {isSmartCovered ? (
                <InfinityIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                {isSmartCovered
                  ? 'আনলিমিটেড স্মার্ট'
                  : `স্মার্ট (${toBnDigits(smartStatus.attemptedCount)}/${toBnDigits(
                      smartStatus.totalPatterns
                    )})`}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className={`inline-flex min-h-[46px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-[14.5px] sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:ml-auto ${
              hasSmart ? 'col-span-2 sm:col-span-1' : 'col-span-1'
            } ${
              isExpanded
                ? 'border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)] text-[var(--accent-indigo)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>বিস্তারিত জানুন</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                isExpanded ? 'rotate-180' : 'rotate-0'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Collapsible বিস্তারিত জানুন Drawer (Color-coded sections for effortless scanning) */}
      {isExpanded && (
        <div className="space-y-4 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-6">
          {/* 0. কনফিউশন-মুক্ত কুইক সামারি (Point-by-point must-know summary at top of drawer) */}
          {item.mustKnowSummary && item.mustKnowSummary.length > 0 && (
            <section
              data-testid={`must-know-summary-${item.id}`}
              className="rounded-xl border border-[var(--accent-indigo-border)] border-l-[3.5px] border-l-[var(--accent-indigo)] bg-[var(--bg-card)] p-4"
            >
              <h3 className="flex items-center gap-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-indigo)]">
                <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>কনফিউশন-মুক্ত কুইক সামারি (যা না পড়লেই নয়)</span>
              </h3>
              <ul className="mt-2.5 space-y-2.5 sm:space-y-2 text-[15.5px] sm:text-sm leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                {item.mustKnowSummary.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-indigo)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <MathText text={point} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 1. শর্টকাট ও টেকনিকের বিস্তারিত (Amber highlight card) */}
          {item.shortcutBreakdown.length > 0 && (
            <section className="rounded-xl border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]/60 p-4">
              <h3 className="flex items-center gap-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-amber)]">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>শর্টকাট ও টেকনিকের বিস্তারিত</span>
              </h3>
              <ul className="mt-2.5 space-y-2.5 sm:space-y-2 text-[15.5px] sm:text-sm leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                {item.shortcutBreakdown.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--accent-amber-border)] bg-[var(--bg-card)] font-mono text-[11px] font-bold text-[var(--accent-amber)] tabular-nums">
                      {toBnDigits(idx + 1)}
                    </span>
                    <div className="min-w-0">
                      <MathText text={step} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 2. কখন/শর্ত ও একক (Sage highlight card) */}
          {item.whenAndUnits.length > 0 && (
            <section className="rounded-xl border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)]/55 p-4">
              <h3 className="flex items-center gap-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-sage)]">
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isChem ? 'কখন/শর্ত, বিকারক ও ব্যতিক্রম' : 'কখন/শর্ত ও একক'}</span>
              </h3>
              <ul className="mt-2.5 space-y-2.5 sm:space-y-2 text-[15.5px] sm:text-sm leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                {item.whenAndUnits.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-bold text-[var(--accent-sage)]" aria-hidden="true">
                      •
                    </span>
                    <div className="min-w-0">
                      <MathText text={line} />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. ব্যাকগ্রাউন্ড কনসেপ্ট (Indigo highlight card) */}
          {item.backgroundConcept && (
            <section className="rounded-xl border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)]/55 p-4">
              <h3 className="flex items-center gap-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-indigo)]">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ব্যাকগ্রাউন্ড কনসেপ্ট</span>
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-[15.5px] sm:text-sm leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.backgroundConcept} />
              </p>
            </section>
          )}

          {/* Optional Compact Quick-Reference Table */}
          {item.referenceTable && item.referenceTable.rows.length > 0 && (
            <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] sm:text-sm font-bold text-[var(--accent-indigo)]">
                  <MathText text={item.referenceTable.title} />
                </h3>
                {item.referenceTable.headers.length >= 4 && (
                  <span className="sm:hidden shrink-0 text-[11.5px] font-medium text-[var(--text-muted)]">
                    ডানে স্ক্রল →
                  </span>
                )}
              </div>
              <div className="mt-2.5 overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
                <table
                  className={`w-full border-collapse text-left text-[14px] sm:text-sm ${
                    item.referenceTable.headers.length >= 4 ? 'min-w-[420px]' : 'min-w-0'
                  }`}
                >
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--accent-indigo-soft)] text-[var(--text-primary)]">
                      {item.referenceTable.headers.map((h, i) => (
                        <th key={i} className="px-2.5 py-2 sm:px-3.5 sm:py-2.5 font-bold">
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {item.referenceTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="text-[var(--text-secondary)]">
                        {row.cells.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-2 sm:px-3.5 sm:py-2.5 align-top">
                            <span className="inline-flex items-center gap-1.5 sm:gap-2">
                              {cIdx === 1 && row.swatchColor && (
                                <span
                                  className="inline-block h-3 w-3 shrink-0 rounded-sm border border-black/20"
                                  style={{ backgroundColor: row.swatchColor }}
                                  aria-hidden="true"
                                />
                              )}
                              <MathText text={cell} />
                            </span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 4. আসল ভার্সিটি সমাধান */}
          {item.solvedExamples.length > 0 && (
            <section className="pt-1">
              <h3 className="flex items-center gap-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-indigo)]">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>আসল ভার্সিটি সমাধান</span>
              </h3>
              <div className="mt-2.5 space-y-3">
                {item.solvedExamples.map((ex, exIdx) => (
                  <div
                    key={exIdx}
                    className="rounded-xl border border-[var(--border-hairline)] border-l-[3.5px] border-l-[var(--accent-indigo)] bg-[var(--bg-card)] p-4"
                  >
                    <div className="inline-flex items-center rounded border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)] px-2 py-0.5 font-mono text-[12px] sm:text-[11.5px] font-bold text-[var(--accent-indigo)]">
                      {ex.source}
                    </div>
                    <p className="mt-2 sm:mt-1.5 text-[15.5px] sm:text-sm font-semibold leading-[1.7] sm:leading-relaxed text-[var(--text-primary)]">
                      <MathText text={ex.problem} />
                    </p>
                    <ol className="mt-2.5 space-y-2 sm:space-y-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-[15px] sm:text-sm text-[var(--text-secondary)]">
                      {ex.steps.map((s, sIdx) => (
                        <li key={sIdx} className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-bold text-[var(--accent-sage)]">
                            <MathText text={s.label} />:
                          </span>
                          <MathText text={s.content} className="text-[var(--text-primary)]" />
                        </li>
                      ))}
                    </ol>
                    <div className="mt-2.5 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 py-2 sm:py-1.5 text-[15px] sm:text-sm font-bold text-[var(--accent-sage)]">
                      উত্তর: <MathText text={ex.answer} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. ভার্সিটি ফাঁদ (Terracotta highlight callout) */}
          {item.varsityTrap && (
            <section className="rounded-xl border border-[var(--accent-terracotta-border)] border-l-[3.5px] border-l-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] p-4 text-[15.5px] sm:text-sm text-[var(--text-primary)]">
              <h3 className="flex items-center gap-1.5 font-bold text-[var(--accent-terracotta)]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ভার্সিটি ফাঁদ — সতর্ক থাকো</span>
              </h3>
              <p className="mt-1.5 whitespace-pre-line font-medium leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.varsityTrap} />
              </p>
            </section>
          )}

          {/* 6. Optional লিখিত টিপস */}
          {item.writtenTip && (
            <section className="rounded-xl border border-[var(--accent-sage-border)] border-l-[3.5px] border-l-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-[15.5px] sm:text-sm text-[var(--text-primary)]">
              <h3 className="flex items-center gap-1.5 font-bold text-[var(--accent-sage)]">
                <FileEdit className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>লিখিত টিপস (JnU · CU · SUST)</span>
              </h3>
              <p className="mt-1.5 leading-[1.72] sm:leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.writtenTip} />
              </p>
            </section>
          )}
        </div>
      )}
    </article>
  );
};
