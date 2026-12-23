import React from 'react';
import {
  AlertTriangle,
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
  high: 'border-l-[3px] border-l-[var(--accent-terracotta)]',
  medium: 'border-l-[3px] border-l-[var(--accent-amber)]',
  low: '',
};

export const TypeCard: React.FC<TypeCardProps> = ({
  subject,
  item,
  displayNumber,
  uniqueTotal,
  masteredCount,
  smartStatus,
  isExpanded,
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
  const gridColsClass =
    item.solvingCards.length <= 1
      ? 'grid-cols-1'
      : item.solvingCards.length === 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <article
      id={`study-type-${subject}-${item.id}`}
      className={`scroll-mt-24 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-card)] transition-colors duration-150 ${CARD_ACCENT_BORDER[item.tier]}`}
    >
      {/* Slim 4px mastery progress bar */}
      <div className="h-1 w-full bg-[var(--bg-subtle)]" aria-hidden="true">
        <div
          className={`h-full transition-all duration-200 ${
            isComplete ? 'bg-[var(--accent-sage)]' : 'bg-[var(--accent-amber)]'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="p-4 sm:p-5">
        {/* 1. Top metadata row: boxed টাইপ badge (no #), eye-catching সর্বোচ্চ badge, university highlight */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
            <span
              data-testid={`type-badge-${item.id}`}
              className="inline-flex items-center rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2.5 py-0.5 font-mono text-xs font-bold tracking-tight text-[var(--accent-sage)] tabular-nums"
            >
              টাইপ {toBnDigits(displayNumber ?? item.id)}
            </span>

            <span
              data-testid={`tier-badge-${item.id}`}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs ${TIER_BADGE_STYLES[item.tier]}`}
            >
              {item.tier === 'high' && (
                <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
              <span className="inline-flex items-center rounded-md border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-indigo)]">
                {item.varsityTags.join(' · ')}
              </span>
            )}

            {item.examTags.length > 0 && (
              <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                {item.examTags.slice(0, 3).join(', ')}
              </span>
            )}
          </div>

          <div className="shrink-0 flex items-center gap-2 font-mono text-xs font-semibold tabular-nums">
            {isComplete ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-2 py-0.5 text-[var(--accent-sage)]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>১০০% কমপ্লিট</span>
              </span>
            ) : (
              <span className="text-[var(--text-secondary)]">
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
          </div>
        </div>

        {/* 2. Concise Type Title (KaTeX-enabled) */}
        <h2 className="mt-2.5 font-serif-bn text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-[19px]">
          <MathText text={item.title} />
        </h2>

        {/* 3. Responsive Solving Mini-Cards Grid (Formula / rule with clear visual accent) */}
        {item.solvingCards.length > 0 && (
          <div className={`mt-4 grid gap-3 ${gridColsClass}`}>
            {item.solvingCards.map((card, idx) => (
              <div
                key={card.id}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-[var(--border-hairline)] border-t-2 border-t-[var(--accent-indigo)] bg-[var(--bg-subtle)] p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[var(--accent-indigo)] font-mono text-[11px] font-bold text-[#FAF7F0] dark:text-[#181715] tabular-nums">
                    {toBnDigits(idx + 1)}
                  </span>
                  <span className="truncate text-xs font-bold text-[var(--accent-indigo)]">
                    <MathText text={card.label} />
                  </span>
                </div>

                <div className="my-2 min-w-0 rounded-md bg-[var(--bg-card)]/70 px-2 py-1 text-[var(--text-primary)]">
                  {card.latex ? (
                    <MathDisplayBlock
                      latex={card.latex}
                      className="text-[14px] [&_.katex]:text-[1em]"
                    />
                  ) : card.rule ? (
                    <div className="py-1 text-center font-mono text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                      <MathText text={card.rule} />
                    </div>
                  ) : null}
                </div>

                {card.note && (
                  <p className="flex items-start gap-1.5 border-t border-[var(--border-hairline)] pt-1.5 text-xs leading-snug text-[var(--text-secondary)]">
                    <span
                      className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]"
                      aria-hidden="true"
                    />
                    <span>
                      <MathText text={card.note} />
                    </span>
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 4. Highlighted Amber 10-Second Solve Shortcut Strip */}
        <div className="mt-3.5 flex items-start gap-2.5 rounded-lg border border-[var(--accent-amber-border)] border-l-[3px] border-l-[var(--accent-amber)] bg-[var(--accent-amber-soft)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
          <div className="min-w-0">
            <span className="mr-2 inline-flex items-center rounded border border-[var(--accent-amber-border)] bg-[var(--bg-card)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--accent-amber)]">
              {isChem ? '১০-সেকেন্ড শর্টকাট' : '১০-সেকেন্ড ক্যালকুলেটর-ছাড়া শর্টকাট'}
            </span>
            <MathText text={item.speedShortcut} className="font-semibold text-[var(--text-primary)]" />
          </div>
        </div>

        {/* 5. Primary & Secondary Actions */}
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={uniqueTotal === 0}
            onClick={() => onStartPractice(item)}
            title={uniqueTotal === 0 ? 'প্রশ্ন জেনারেটর যুক্ত হলে চালু হবে' : undefined}
            className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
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
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
              <span>
                {isSmartCovered
                  ? 'আনলিমিটেড স্মার্ট প্র্যাকটিস'
                  : `স্মার্ট প্র্যাকটিস (${toBnDigits(smartStatus.attemptedCount)}/${toBnDigits(
                      smartStatus.totalPatterns
                    )})`}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
        <div className="space-y-3.5 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5">
          {/* 0. কনফিউশন-মুক্ত কুইক সামারি (Point-by-point must-know summary at top of drawer) */}
          {item.mustKnowSummary && item.mustKnowSummary.length > 0 && (
            <section
              data-testid={`must-know-summary-${item.id}`}
              className="rounded-lg border border-[var(--accent-indigo-border)] border-l-[3px] border-l-[var(--accent-indigo)] bg-[var(--bg-card)] p-3.5"
            >
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-indigo)]">
                <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>কনফিউশন-মুক্ত কুইক সামারি (যা না পড়লেই নয়)</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {item.mustKnowSummary.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-indigo)]"
                      aria-hidden="true"
                    />
                    <MathText text={point} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 1. শর্টকাট ও টেকনিকের বিস্তারিত (Amber highlight card) */}
          {item.shortcutBreakdown.length > 0 && (
            <section className="rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)]/60 p-3.5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-amber)]">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>শর্টকাট ও টেকনিকের বিস্তারিত</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {item.shortcutBreakdown.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--accent-amber-border)] bg-[var(--bg-card)] font-mono text-[11px] font-bold text-[var(--accent-amber)] tabular-nums">
                      {toBnDigits(idx + 1)}
                    </span>
                    <MathText text={step} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 2. কখন/শর্ত ও একক (Sage highlight card) */}
          {item.whenAndUnits.length > 0 && (
            <section className="rounded-lg border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)]/55 p-3.5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-sage)]">
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isChem ? 'কখন/শর্ত, বিকারক ও ব্যতিক্রম' : 'কখন/শর্ত ও একক'}</span>
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                {item.whenAndUnits.map((line, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[var(--accent-sage)]" aria-hidden="true">
                      •
                    </span>
                    <MathText text={line} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. ব্যাকগ্রাউন্ড কনসেপ্ট (Indigo highlight card) */}
          {item.backgroundConcept && (
            <section className="rounded-lg border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)]/55 p-3.5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-indigo)]">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ব্যাকগ্রাউন্ড কনসেপ্ট</span>
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.backgroundConcept} />
              </p>
            </section>
          )}

          {/* Optional Compact Quick-Reference Table */}
          {item.referenceTable && item.referenceTable.rows.length > 0 && (
            <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3.5">
              <h3 className="text-sm font-bold text-[var(--accent-indigo)]">
                <MathText text={item.referenceTable.title} />
              </h3>
              <div className="mt-2 overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--accent-indigo-soft)] text-[var(--text-primary)]">
                      {item.referenceTable.headers.map((h, i) => (
                        <th key={i} className="px-3 py-2 font-bold">
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]">
                    {item.referenceTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="text-[var(--text-secondary)]">
                        {row.cells.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-2">
                            <span className="inline-flex items-center gap-2">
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
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-indigo)]">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>আসল ভার্সিটি সমাধান</span>
              </h3>
              <div className="mt-2 space-y-3">
                {item.solvedExamples.map((ex, exIdx) => (
                  <div
                    key={exIdx}
                    className="rounded-lg border border-[var(--border-hairline)] border-l-[3px] border-l-[var(--accent-indigo)] bg-[var(--bg-card)] p-3.5"
                  >
                    <div className="inline-flex items-center rounded border border-[var(--accent-indigo-border)] bg-[var(--accent-indigo-soft)] px-2 py-0.5 font-mono text-[11.5px] font-bold text-[var(--accent-indigo)]">
                      {ex.source}
                    </div>
                    <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                      <MathText text={ex.problem} />
                    </p>
                    <ol className="mt-2.5 space-y-1.5 border-t border-[var(--border-hairline)] pt-2.5 text-sm text-[var(--text-secondary)]">
                      {ex.steps.map((s, sIdx) => (
                        <li key={sIdx} className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-bold text-[var(--accent-sage)]">
                            <MathText text={s.label} />:
                          </span>
                          <MathText text={s.content} className="text-[var(--text-primary)]" />
                        </li>
                      ))}
                    </ol>
                    <div className="mt-2.5 rounded-md border border-[var(--accent-sage-border)] bg-[var(--accent-sage-soft)] px-3 py-1.5 text-sm font-bold text-[var(--accent-sage)]">
                      উত্তর: <MathText text={ex.answer} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 5. ভার্সিটি ফাঁদ (Terracotta highlight callout) */}
          {item.varsityTrap && (
            <section className="rounded-lg border border-[var(--accent-terracotta-border)] border-l-[3px] border-l-[var(--accent-terracotta)] bg-[var(--accent-terracotta-soft)] p-3.5 text-sm text-[var(--text-primary)]">
              <h3 className="flex items-center gap-1.5 font-bold text-[var(--accent-terracotta)]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ভার্সিটি ফাঁদ — সতর্ক থাকো</span>
              </h3>
              <p className="mt-1 whitespace-pre-line font-medium leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.varsityTrap} />
              </p>
            </section>
          )}

          {/* 6. Optional লিখিত টিপস */}
          {item.writtenTip && (
            <section className="rounded-lg border border-[var(--accent-sage-border)] border-l-[3px] border-l-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-3.5 text-sm text-[var(--text-primary)]">
              <h3 className="flex items-center gap-1.5 font-bold text-[var(--accent-sage)]">
                <FileEdit className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>লিখিত টিপস (JnU · CU · SUST)</span>
              </h3>
              <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                <MathText text={item.writtenTip} />
              </p>
            </section>
          )}
        </div>
      )}
    </article>
  );
};
