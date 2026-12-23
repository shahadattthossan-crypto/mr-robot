import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import { T72_SPECS, T73_SPECS, T74_SPECS, T75_SPECS } from './ch23_current_electricity_decks_a';
import { T76_SPECS, T77_SPECS, T78_SPECS, T79_SPECS } from './ch23_current_electricity_decks_b';

export { CH23_CURRENT_ELECTRICITY_SMART_GENERATORS } from './ch23_current_electricity_smart';

export const CH23_CURRENT_ELECTRICITY_GENERATORS: Record<number, TypeGenerator> = {
  72: () => buildStaticDeck(72, 'ce23', T72_SPECS),
  73: () => buildStaticDeck(73, 'ce23', T73_SPECS),
  74: () => buildStaticDeck(74, 'ce23', T74_SPECS),
  75: () => buildStaticDeck(75, 'ce23', T75_SPECS),
  76: () => buildStaticDeck(76, 'ce23', T76_SPECS),
  77: () => buildStaticDeck(77, 'ce23', T77_SPECS),
  78: () => buildStaticDeck(78, 'ce23', T78_SPECS),
  79: () => buildStaticDeck(79, 'ce23', T79_SPECS),
};
