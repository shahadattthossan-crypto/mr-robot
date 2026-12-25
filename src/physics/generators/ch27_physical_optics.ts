import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import {
  T128_SPECS,
  T129_SPECS,
  T130_SPECS,
  T131_SPECS,
  T132_SPECS,
  T133_SPECS,
} from './ch27_physical_optics_decks';

export { CH27_PHYSICAL_OPTICS_SMART_GENERATORS } from './ch27_physical_optics_smart';

export const CH27_PHYSICAL_OPTICS_GENERATORS: Record<number, TypeGenerator> = {
  128: () => buildStaticDeck(128, 'p2-po128', T128_SPECS),
  129: () => buildStaticDeck(129, 'p2-po129', T129_SPECS),
  130: () => buildStaticDeck(130, 'p2-po130', T130_SPECS),
  131: () => buildStaticDeck(131, 'p2-po131', T131_SPECS),
  132: () => buildStaticDeck(132, 'p2-po132', T132_SPECS),
  133: () => buildStaticDeck(133, 'p2-po133', T133_SPECS),
};
