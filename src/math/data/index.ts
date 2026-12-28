import type { MathChapterMeta, MathTypeItem } from '../types';
import {
  CH01_MATRIX_META,
  CH01_MATRIX_TYPES,
} from './ch01_matrix';
import {
  CH02_VECTOR_META,
  CH02_VECTOR_TYPES,
} from './ch02_vector';
import {
  CH03_STRAIGHT_LINE_META,
  CH03_STRAIGHT_LINE_TYPES,
} from './ch03_straight_line';
import {
  CH04_CIRCLE_META,
  CH04_CIRCLE_TYPES,
} from './ch04_circle';
import {
  CH07_TRIGONOMETRY_META,
  CH07_TRIGONOMETRY_TYPES,
} from './ch07_trigonometry';
import {
  CH08_FUNCTIONS_META,
  CH08_FUNCTIONS_TYPES,
} from './ch08_functions';
import {
  CH09_DIFFERENTIATION_META,
  CH09_DIFFERENTIATION_TYPES,
} from './ch09_differentiation';
import {
  CH10_INTEGRATION_META,
  CH10_INTEGRATION_TYPES,
} from './ch10_integration';
import {
  CH06_CONICS_META,
  CH06_CONICS_TYPES,
} from './ch06_conics';
import {
  CH07_INVERSE_TRIG_META,
  CH07_INVERSE_TRIG_TYPES,
} from './ch07_inverse_trig';
import {
  CH03_COMPLEX_META,
  CH03_COMPLEX_TYPES,
} from './ch03_complex';
import {
  P2_CH04_POLYNOMIAL_META,
  P2_CH04_POLYNOMIAL_TYPES,
} from './p2_ch04_polynomial';
import {
  P2_CH05_BINOMIAL_META,
  P2_CH05_BINOMIAL_TYPES,
} from './p2_ch05_binomial';
import { MATH_DRAWER_ENRICHMENTS_A } from './drawer_summaries_a';
import { MATH_DRAWER_ENRICHMENTS_B } from './drawer_summaries_b';
import { MATH_EXTRA_REFERENCE_TABLES } from './reference_tables_complete';

/**
 * Plug-and-play Higher Math Chapter Registry.
 * Add new chapters by importing their chapter meta & types from `./chXX_slug.ts`
 * and spreading them here. Follow `src/math/MATH_INSTRUCTION.md`
 * and `src/engine/DETAILS_DRAWER_INSTRUCTION.md`.
 */
export const MATH_CHAPTERS: readonly MathChapterMeta[] = [
  CH01_MATRIX_META,
  CH02_VECTOR_META,
  CH03_STRAIGHT_LINE_META,
  CH04_CIRCLE_META,
  CH07_TRIGONOMETRY_META,
  CH08_FUNCTIONS_META,
  CH09_DIFFERENTIATION_META,
  CH10_INTEGRATION_META,
  CH03_COMPLEX_META,
  P2_CH04_POLYNOMIAL_META,
  P2_CH05_BINOMIAL_META,
  CH06_CONICS_META,
  CH07_INVERSE_TRIG_META,
];

const RAW_MATH_TYPES: readonly MathTypeItem[] = [
  ...CH01_MATRIX_TYPES,
  ...CH02_VECTOR_TYPES,
  ...CH03_STRAIGHT_LINE_TYPES,
  ...CH04_CIRCLE_TYPES,
  ...CH07_TRIGONOMETRY_TYPES,
  ...CH08_FUNCTIONS_TYPES,
  ...CH09_DIFFERENTIATION_TYPES,
  ...CH10_INTEGRATION_TYPES,
  ...CH03_COMPLEX_TYPES,
  ...P2_CH04_POLYNOMIAL_TYPES,
  ...P2_CH05_BINOMIAL_TYPES,
  ...CH06_CONICS_TYPES,
  ...CH07_INVERSE_TRIG_TYPES,
];

const MATH_DRAWER_ENRICHMENTS = {
  ...MATH_DRAWER_ENRICHMENTS_A,
  ...MATH_DRAWER_ENRICHMENTS_B,
};

export const MATH_TYPES: readonly MathTypeItem[] = RAW_MATH_TYPES.map((item) => {
  const extra = MATH_DRAWER_ENRICHMENTS[item.id];
  const fallbackTable = MATH_EXTRA_REFERENCE_TABLES[item.id];
  if (!extra && !fallbackTable) return item;
  return {
    ...item,
    mustKnowSummary: item.mustKnowSummary ?? extra?.mustKnowSummary,
    referenceTable: item.referenceTable ?? extra?.referenceTable ?? fallbackTable,
  };
});
