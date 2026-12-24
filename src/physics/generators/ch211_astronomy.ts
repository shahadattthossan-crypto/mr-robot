import type { TypeGenerator } from '../types';
import { buildStaticDeck } from './helpers';
import { T125_SPECS, T126_SPECS, T127_SPECS } from './ch211_astronomy_decks';

export { CH211_ASTRONOMY_SMART_GENERATORS } from './ch211_astronomy_smart';

export const CH211_ASTRONOMY_GENERATORS: Record<number, TypeGenerator> = {
  125: () => buildStaticDeck(125, 'p2-as125', T125_SPECS),
  126: () => buildStaticDeck(126, 'p2-as126', T126_SPECS),
  127: () => buildStaticDeck(127, 'p2-as127', T127_SPECS),
};
