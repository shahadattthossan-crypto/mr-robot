import type { GeneratedQuestion, PriorityTier, StudyTypeItem } from '../types';

export interface ParsedQuestionMeta {
  sourceTag: string | null;
  cleanPrompt: string;
}

export interface PriorityTierCounts {
  all: number;
  high: number;
  medium: number;
  low: number;
}

const VARSITY_TAG_HINT_REGEX =
  /\b(DU|JU|JnU|RU|CU|GST|SUST|KhU|FET|BUET|RUET|KUET|CUET|CKRUET|IUT|BUP|MAT|DAT|JKKNIU|CoU|BRUR|IU|JUST|MBSTU|NSTU|PUST|HSTU|BSMRSTU|RMSTU|BSFMSTU|SB|DB|RB|CB|JB|BB|DinB|MB|CTG)\b|\d{2}-\d{2}/i;

/**
 * Extracts past-year university source tags from a GeneratedQuestion cleanly so
 * PracticeModal, MockTestModal, and MistakeNotebookModal can render a dedicated
 * university badge above the question without duplicating `[...]` in the prompt.
 */
export function extractQuestionSourceTag(
  question: Pick<GeneratedQuestion, 'prompt' | 'sourceTag'>
): ParsedQuestionMeta {
  const rawPrompt = question.prompt.trim();
  const explicit = question.sourceTag?.trim();

  if (explicit) {
    const escaped = explicit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const trailingExplicit = new RegExp(`\\s*\\[${escaped}\\]\\s*$`);
    const cleanPrompt = rawPrompt.replace(trailingExplicit, '').trim();
    return { sourceTag: explicit, cleanPrompt };
  }

  const match = rawPrompt.match(/^(.*?)\s*\[([^\[\]]+)\]\s*$/);
  if (match) {
    const candidatePrompt = match[1].trim();
    const candidateTag = match[2].trim();
    if (candidatePrompt.length > 0 && VARSITY_TAG_HINT_REGEX.test(candidateTag)) {
      return { sourceTag: candidateTag, cleanPrompt: candidatePrompt };
    }
  }

  return { sourceTag: null, cleanPrompt: rawPrompt };
}

/**
 * Splits a combined university source string (e.g. "DU A 12-13, RU C 20-21" or
 * "JU 22-23; CU 21-22") into clean individual past-year badges.
 */
export function splitSourceTagItems(sourceTag: string | null): string[] {
  if (!sourceTag) return [];
  return sourceTag
    .split(/[;,]/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

/**
 * Counts types per priority tier (all / high / medium / low) for the active scope.
 */
export function computePriorityTierCounts(
  items: readonly Pick<StudyTypeItem, 'tier'>[]
): PriorityTierCounts {
  const counts: Record<PriorityTier, number> = {
    high: 0,
    medium: 0,
    low: 0,
  };
  for (const item of items) {
    counts[item.tier]++;
  }
  return {
    all: items.length,
    high: counts.high,
    medium: counts.medium,
    low: counts.low,
  };
}

/**
 * Maps each StudyTypeItem's global internal `id` to its 1-based chapter-local
 * display number (`1..N`), so every chapter always starts at Type 1 regardless
 * of chapter ordering or global IDs.
 */
export function buildChapterTypeNumberMap(
  types: readonly Pick<StudyTypeItem, 'id' | 'chapterId'>[]
): Map<number, number> {
  const counters = new Map<string, number>();
  const numberById = new Map<number, number>();
  for (const t of types) {
    const next = (counters.get(t.chapterId) ?? 0) + 1;
    counters.set(t.chapterId, next);
    numberById.set(t.id, next);
  }
  return numberById;
}
