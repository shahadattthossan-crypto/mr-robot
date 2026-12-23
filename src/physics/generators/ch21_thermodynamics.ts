import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import { T80_SPECS, T81_SPECS, T82_SPECS, T83_SPECS } from './ch21_thermodynamics_decks_a';
import { T84_SPECS, T85_SPECS, T86_SPECS, T87_SPECS } from './ch21_thermodynamics_decks_b';

export { CH21_THERMODYNAMICS_SMART_GENERATORS } from './ch21_thermodynamics_smart';

export const CH21_THERMODYNAMICS_GENERATORS: Record<number, TypeGenerator> = {
  80: () => buildStaticDeck(80, 'td21', T80_SPECS),
  81: () => buildStaticDeck(81, 'td21', T81_SPECS),
  82: () => buildStaticDeck(82, 'td21', T82_SPECS),
  83: () => buildStaticDeck(83, 'td21', T83_SPECS),
  84: () => buildStaticDeck(84, 'td21', T84_SPECS),
  85: () => buildStaticDeck(85, 'td21', T85_SPECS),
  86: () => buildStaticDeck(86, 'td21', T86_SPECS),
  87: () => buildStaticDeck(87, 'td21', T87_SPECS),
};
