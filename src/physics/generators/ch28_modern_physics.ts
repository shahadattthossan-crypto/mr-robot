import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import { T88_SPECS, T89_SPECS, T90_SPECS } from './ch28_modern_physics_decks_a';
import {
  T91_SPECS,
  T92_SPECS,
  T93_SPECS,
  T94_SPECS,
} from './ch28_modern_physics_decks_b';

export { CH28_MODERN_PHYSICS_SMART_GENERATORS } from './ch28_modern_physics_smart';

export const CH28_MODERN_PHYSICS_GENERATORS: Record<number, TypeGenerator> = {
  88: () => buildStaticDeck(88, 'mp28', T88_SPECS),
  89: () => buildStaticDeck(89, 'mp28', T89_SPECS),
  90: () => buildStaticDeck(90, 'mp28', T90_SPECS),
  91: () => buildStaticDeck(91, 'mp28', T91_SPECS),
  92: () => buildStaticDeck(92, 'mp28', T92_SPECS),
  93: () => buildStaticDeck(93, 'mp28', T93_SPECS),
  94: () => buildStaticDeck(94, 'mp28', T94_SPECS),
};
