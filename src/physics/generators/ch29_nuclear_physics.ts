import type { GeneratedQuestion, TypeGenerator } from '../types';
import {
  CH29_T101_SPECS,
  CH29_T102_SPECS,
  CH29_T103_SPECS,
  type RawNuclearSpec,
} from './ch29_nuclear_physics_decks_a';
import {
  CH29_T104_SPECS,
  CH29_T105_SPECS,
  CH29_T106_SPECS,
} from './ch29_nuclear_physics_decks_b';
import { CH29_NUCLEAR_PHYSICS_SMART_GENERATORS } from './ch29_nuclear_physics_smart';
import { buildStaticDeck, type StaticMcqSpec } from './helpers';

function toStaticDeck(
  typeId: number,
  rawSpecs: readonly RawNuclearSpec[]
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
  return buildStaticDeck(typeId, 'np29', normalized);
}

/**
 * Physics 2nd Paper — Chapter 9: পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান (Atomic Model & Nuclear Physics)
 * Total verified non-Agri Varsity MCQs: 129 unique questions across Types 101–106
 * (T101: 22, T102: 15, T103: 20, T104: 39, T105: 15, T106: 18)
 * + 36 Parametric 3-Stage Smart Practice Patterns (6 Types × 6 patterns).
 */
export const CH29_NUCLEAR_PHYSICS_GENERATORS: Record<number, TypeGenerator> = {
  101: () => toStaticDeck(101, CH29_T101_SPECS),
  102: () => toStaticDeck(102, CH29_T102_SPECS),
  103: () => toStaticDeck(103, CH29_T103_SPECS),
  104: () => toStaticDeck(104, CH29_T104_SPECS),
  105: () => toStaticDeck(105, CH29_T105_SPECS),
  106: () => toStaticDeck(106, CH29_T106_SPECS),
};

export { CH29_NUCLEAR_PHYSICS_SMART_GENERATORS };
