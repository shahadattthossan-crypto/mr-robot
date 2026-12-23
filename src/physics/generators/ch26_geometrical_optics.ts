import type { GeneratedQuestion, TypeGenerator } from '../types';
import {
  CH26_T107_SPECS,
  CH26_T108_SPECS,
  CH26_T109_SPECS,
  CH26_T110_SPECS,
  type RawOpticsSpec,
} from './ch26_geometrical_optics_decks_a';
import {
  CH26_T111_SPECS,
  CH26_T112_SPECS,
  CH26_T113_SPECS,
} from './ch26_geometrical_optics_decks_b';
import { CH26_GEOMETRICAL_OPTICS_SMART_GENERATORS } from './ch26_geometrical_optics_smart';
import { buildStaticDeck, type StaticMcqSpec } from './helpers';

function toStaticDeck(
  typeId: number,
  rawSpecs: readonly RawOpticsSpec[]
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
      options: [item.options[0], item.options[1], item.options[2], item.options[3]],
      correctIndex: item.correctIndex,
      explanation: item.explanation,
    };
  });
  return buildStaticDeck(typeId, 'go26', normalized);
}

/**
 * Physics 2nd Paper — Chapter 6: জ্যামিতিক আলোকবিজ্ঞান (Geometrical Optics)
 * Total verified non-Agri Varsity MCQs: 147 unique questions across Types 107–113
 * (T107: 28, T108: 24, T109: 22, T110: 18, T111: 16, T112: 22, T113: 17)
 * + 42 Parametric 3-Stage Smart Practice Patterns (7 Types × 6 patterns).
 */
export const CH26_GEOMETRICAL_OPTICS_GENERATORS: Record<number, TypeGenerator> = {
  107: () => toStaticDeck(107, CH26_T107_SPECS),
  108: () => toStaticDeck(108, CH26_T108_SPECS),
  109: () => toStaticDeck(109, CH26_T109_SPECS),
  110: () => toStaticDeck(110, CH26_T110_SPECS),
  111: () => toStaticDeck(111, CH26_T111_SPECS),
  112: () => toStaticDeck(112, CH26_T112_SPECS),
  113: () => toStaticDeck(113, CH26_T113_SPECS),
};

export { CH26_GEOMETRICAL_OPTICS_SMART_GENERATORS };
