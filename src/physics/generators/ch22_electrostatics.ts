import type { TypeGenerator } from '../types';
import {
  CH22_T114_SPECS,
  CH22_T115_SPECS,
  CH22_T116_SPECS,
  CH22_T117_SPECS,
} from './ch22_electrostatics_decks_a';
import {
  CH22_T118_SPECS,
  CH22_T119_SPECS,
  CH22_T120_SPECS,
} from './ch22_electrostatics_decks_b';
import { CH22_ELECTROSTATICS_SMART_GENERATORS } from './ch22_electrostatics_smart';
import { buildStaticDeck } from './helpers';

/**
 * Physics 2nd Paper — Chapter 2: স্থির তড়িৎ (Electrostatics)
 * Total verified non-Agri Varsity MCQs: 141 unique questions across Types 114–120
 * (T114: 10, T115: 19, T116: 30, T117: 20, T118: 30, T119: 20, T120: 12)
 * + 42 Parametric 3-Stage Smart Practice Patterns (7 Types × 6 patterns).
 */
export const CH22_ELECTROSTATICS_GENERATORS: Record<number, TypeGenerator> = {
  114: () => buildStaticDeck(114, 'es22', CH22_T114_SPECS),
  115: () => buildStaticDeck(115, 'es22', CH22_T115_SPECS),
  116: () => buildStaticDeck(116, 'es22', CH22_T116_SPECS),
  117: () => buildStaticDeck(117, 'es22', CH22_T117_SPECS),
  118: () => buildStaticDeck(118, 'es22', CH22_T118_SPECS),
  119: () => buildStaticDeck(119, 'es22', CH22_T119_SPECS),
  120: () => buildStaticDeck(120, 'es22', CH22_T120_SPECS),
};

export { CH22_ELECTROSTATICS_SMART_GENERATORS };
