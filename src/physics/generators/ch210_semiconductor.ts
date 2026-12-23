import type { GeneratedQuestion, TypeGenerator } from '../types';
import {
  CH210_T95_SPECS,
  CH210_T96_SPECS,
  CH210_T97_SPECS,
  type RawSemiconductorSpec,
} from './ch210_semiconductor_decks_a';
import {
  CH210_T98_SPECS,
  CH210_T99_SPECS,
  CH210_T100_SPECS,
} from './ch210_semiconductor_decks_b';
import { CH210_SEMICONDUCTOR_SMART_GENERATORS } from './ch210_semiconductor_smart';
import { buildStaticDeck, type StaticMcqSpec } from './helpers';

function toStaticDeck(
  typeId: number,
  rawSpecs: readonly RawSemiconductorSpec[]
): GeneratedQuestion[] {
  const normalized: StaticMcqSpec[] = rawSpecs.map((item) => {
    const match = item.prompt.match(/^\[([^\]]+)\]\s*(.+)$/);
    const sourceTag = match ? match[1].trim() : 'Varsity Standard';
    const cleanPrompt = match ? match[2].trim() : item.prompt.trim();
    return {
      id: item.signature,
      formulaIndex: item.formulaIndex,
      formulaLabel: item.formulaLabel,
      sourceTag,
      prompt: cleanPrompt,
      options: item.options,
      correctIndex: item.correctIndex,
      explanation: item.explanation,
    };
  });
  return buildStaticDeck(typeId, 'sc210', normalized);
}

/**
 * Physics 2nd Paper — Chapter 10: সেমিকন্ডাক্টর ও ইলেকট্রনিক্স (Semiconductor & Electronics)
 * Total verified non-Agri Varsity MCQs: 115 unique questions across Types 95–100
 * (T95: 29, T96: 18, T97: 23, T98: 20, T99: 15, T100: 10)
 * + 36 Parametric 3-Stage Smart Practice Patterns (6 Types × 6 patterns).
 */
export const CH210_SEMICONDUCTOR_GENERATORS: Record<number, TypeGenerator> = {
  95: () => toStaticDeck(95, CH210_T95_SPECS),
  96: () => toStaticDeck(96, CH210_T96_SPECS),
  97: () => toStaticDeck(97, CH210_T97_SPECS),
  98: () => toStaticDeck(98, CH210_T98_SPECS),
  99: () => toStaticDeck(99, CH210_T99_SPECS),
  100: () => toStaticDeck(100, CH210_T100_SPECS),
};

export { CH210_SEMICONDUCTOR_SMART_GENERATORS };
