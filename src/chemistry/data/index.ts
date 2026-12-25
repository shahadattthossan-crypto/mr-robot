import type { ChemistryChapterMeta, ChemistryTypeItem } from '../types';
import { CH02_QUALITATIVE_META, CH02_QUALITATIVE_TYPES } from './ch02_qualitative';
import { CH03_PERIODIC_META, CH03_PERIODIC_TYPES } from './ch03_periodic';
import { CH04_CHEMICAL_CHANGES_META, CH04_CHEMICAL_CHANGES_TYPES } from './ch04_chemical_changes';
import { P2_CH01_ENVIRONMENTAL_META, P2_CH01_ENVIRONMENTAL_TYPES } from './p2_ch01_environmental';
import { CHEMISTRY_DRAWER_ENRICHMENTS } from './drawer_summaries';

/**
 * Plug-and-play Chemistry Chapter Registry.
 * Add future chapters following `src/chemistry/CHEMISTRY_INSTRUCTION.md`
 * and `src/engine/DETAILS_DRAWER_INSTRUCTION.md`.
 */
export const CHEMISTRY_CHAPTERS: readonly ChemistryChapterMeta[] = [
  CH02_QUALITATIVE_META,
  CH03_PERIODIC_META,
  CH04_CHEMICAL_CHANGES_META,
  P2_CH01_ENVIRONMENTAL_META,
];

const RAW_CHEMISTRY_TYPES: readonly ChemistryTypeItem[] = [
  ...CH02_QUALITATIVE_TYPES,
  ...CH03_PERIODIC_TYPES,
  ...CH04_CHEMICAL_CHANGES_TYPES,
  ...P2_CH01_ENVIRONMENTAL_TYPES,
];

export const CHEMISTRY_TYPES: readonly ChemistryTypeItem[] = RAW_CHEMISTRY_TYPES.map((item) => {
  const extra = CHEMISTRY_DRAWER_ENRICHMENTS[item.id];
  if (!extra) return item;
  return {
    ...item,
    mustKnowSummary: item.mustKnowSummary ?? extra.mustKnowSummary,
    referenceTable: item.referenceTable ?? extra.referenceTable,
  };
});
