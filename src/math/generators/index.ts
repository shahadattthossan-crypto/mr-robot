import type { GeneratedQuestion, SmartPatternDef, TypeGenerator } from '../types';
import {
  CH01_MATRIX_GENERATORS,
  CH01_MATRIX_SMART_GENERATORS,
} from './ch01_matrix';
import {
  CH02_VECTOR_GENERATORS,
  CH02_VECTOR_SMART_GENERATORS,
} from './ch02_vector';
import {
  CH03_STRAIGHT_LINE_GENERATORS,
  CH03_STRAIGHT_LINE_SMART_GENERATORS,
} from './ch03_straight_line';
import {
  CH04_CIRCLE_GENERATORS,
  CH04_CIRCLE_SMART_GENERATORS,
} from './ch04_circle';
import {
  CH07_TRIGONOMETRY_GENERATORS,
  CH07_TRIGONOMETRY_SMART_GENERATORS,
} from './ch07_trigonometry';
import {
  CH08_FUNCTIONS_GENERATORS,
  CH08_FUNCTIONS_SMART_GENERATORS,
} from './ch08_functions';
import {
  CH09_DIFFERENTIATION_GENERATORS,
  CH09_DIFFERENTIATION_SMART_GENERATORS,
} from './ch09_differentiation';
import {
  CH10_INTEGRATION_GENERATORS,
  CH10_INTEGRATION_SMART_GENERATORS,
} from './ch10_integration';
import {
  CH06_CONICS_GENERATORS,
  CH06_CONICS_SMART_GENERATORS,
} from './ch06_conics';
import {
  CH07_INVERSE_TRIG_GENERATORS,
  CH07_INVERSE_TRIG_SMART_GENERATORS,
} from './ch07_inverse_trig';
import {
  CH03_COMPLEX_GENERATORS,
  CH03_COMPLEX_SMART_GENERATORS,
} from './ch03_complex';
import {
  P2_CH04_POLYNOMIAL_GENERATORS,
  P2_CH04_POLYNOMIAL_SMART_GENERATORS,
} from './p2_ch04_polynomial';
import {
  P2_CH05_BINOMIAL_GENERATORS,
  P2_CH05_BINOMIAL_SMART_GENERATORS,
} from './p2_ch05_binomial';
import { MATH_EXPANDED_LOW_DECK_ADDITIONS } from './expanded_low_deck_additions';

/**
 * Plug-and-play Higher Math Real Varsity Question Deck Registry (Type ID -> generator).
 */
const BASE_MATH_GENERATORS: Record<number, TypeGenerator> = {
  ...CH01_MATRIX_GENERATORS,
  ...CH02_VECTOR_GENERATORS,
  ...CH03_STRAIGHT_LINE_GENERATORS,
  ...CH04_CIRCLE_GENERATORS,
  ...CH07_TRIGONOMETRY_GENERATORS,
  ...CH08_FUNCTIONS_GENERATORS,
  ...CH09_DIFFERENTIATION_GENERATORS,
  ...CH10_INTEGRATION_GENERATORS,
  ...CH03_COMPLEX_GENERATORS,
  ...P2_CH04_POLYNOMIAL_GENERATORS,
  ...P2_CH05_BINOMIAL_GENERATORS,
  ...CH06_CONICS_GENERATORS,
  ...CH07_INVERSE_TRIG_GENERATORS,
};

function mergeExpandedAdditions(
  base: Record<number, TypeGenerator>
): Record<number, TypeGenerator> {
  const merged: Record<number, TypeGenerator> = {};
  for (const [idStr, gen] of Object.entries(base)) {
    const id = Number(idStr);
    const extras = MATH_EXPANDED_LOW_DECK_ADDITIONS[id];
    if (extras && extras.length > 0) {
      merged[id] = () => [
        ...gen(),
        ...extras.map((item) => ({ ...item, options: [...item.options] })),
      ];
    } else {
      merged[id] = gen;
    }
  }
  return merged;
}

export const MATH_GENERATORS: Record<number, TypeGenerator> =
  mergeExpandedAdditions(BASE_MATH_GENERATORS);

/**
 * Plug-and-play Higher Math 3-Stage Smart Practice Registry (Type ID -> SmartPatternDef[]).
 * Stage 1: Core Coverage (all N patterns) -> Stage 2: Mistake Retry -> Topic Covered ✓ -> Stage 3: Infinite.
 */
export const MATH_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  ...CH01_MATRIX_SMART_GENERATORS,
  ...CH02_VECTOR_SMART_GENERATORS,
  ...CH03_STRAIGHT_LINE_SMART_GENERATORS,
  ...CH04_CIRCLE_SMART_GENERATORS,
  ...CH07_TRIGONOMETRY_SMART_GENERATORS,
  ...CH08_FUNCTIONS_SMART_GENERATORS,
  ...CH09_DIFFERENTIATION_SMART_GENERATORS,
  ...CH10_INTEGRATION_SMART_GENERATORS,
  ...CH03_COMPLEX_SMART_GENERATORS,
  ...P2_CH04_POLYNOMIAL_SMART_GENERATORS,
  ...P2_CH05_BINOMIAL_SMART_GENERATORS,
  ...CH06_CONICS_SMART_GENERATORS,
  ...CH07_INVERSE_TRIG_SMART_GENERATORS,
};

export function getMathDeckForType(typeId: number): GeneratedQuestion[] {
  const gen = MATH_GENERATORS[typeId];
  if (!gen) return [];
  return gen();
}

export function getMathUniqueCountForType(typeId: number): number {
  return getMathDeckForType(typeId).length;
}

export function getMathSmartPatternsForType(typeId: number): readonly SmartPatternDef[] {
  return MATH_SMART_GENERATORS[typeId] ?? [];
}
