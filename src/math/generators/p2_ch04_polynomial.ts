import type { TypeGenerator } from '../types';
import { T69_DECK, T70_DECK, T71_DECK } from './p2_ch04_polynomial_decks_a';
import { T72_DECK, T73_DECK, T74_DECK, T75_DECK } from './p2_ch04_polynomial_decks_b';

export { P2_CH04_POLYNOMIAL_SMART_GENERATORS } from './p2_ch04_polynomial_smart';

export const P2_CH04_POLYNOMIAL_GENERATORS: Record<number, TypeGenerator> = {
  69: () => T69_DECK,
  70: () => T70_DECK,
  71: () => T71_DECK,
  72: () => T72_DECK,
  73: () => T73_DECK,
  74: () => T74_DECK,
  75: () => T75_DECK,
};
