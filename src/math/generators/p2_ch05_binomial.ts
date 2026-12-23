import type { TypeGenerator } from '../types';
import { T76_DECK, T77_DECK, T78_DECK } from './p2_ch05_binomial_decks_a';
import { T79_DECK, T80_DECK, T81_DECK } from './p2_ch05_binomial_decks_b';

export { P2_CH05_BINOMIAL_SMART_GENERATORS } from './p2_ch05_binomial_smart';

/**
 * Higher Math 2nd Paper — Chapter 5: দ্বিপদী বিস্তৃতি (Binomial Expansion)
 * Total verified non-Agri Varsity MCQs: 83 unique questions across Types 76–81
 * (T76: 13, T77: 16, T78: 18, T79: 12, T80: 14, T81: 10)
 * + 36 Parametric 3-Stage Smart Practice Patterns (6 Types × 6 patterns).
 */
export const P2_CH05_BINOMIAL_GENERATORS: Record<number, TypeGenerator> = {
  76: () => T76_DECK,
  77: () => T77_DECK,
  78: () => T78_DECK,
  79: () => T79_DECK,
  80: () => T80_DECK,
  81: () => T81_DECK,
};
