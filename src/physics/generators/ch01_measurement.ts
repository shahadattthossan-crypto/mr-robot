import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import { T121_SPECS, T122_SPECS, T123_SPECS, T124_SPECS } from './ch01_measurement_decks';

export { CH01_MEASUREMENT_SMART_GENERATORS } from './ch01_measurement_smart';

export const CH01_MEASUREMENT_GENERATORS: Record<number, TypeGenerator> = {
  121: () => buildStaticDeck(121, 'p1-m121', T121_SPECS),
  122: () => buildStaticDeck(122, 'p1-m122', T122_SPECS),
  123: () => buildStaticDeck(123, 'p1-m123', T123_SPECS),
  124: () => buildStaticDeck(124, 'p1-m124', T124_SPECS),
};
