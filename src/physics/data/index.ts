import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';
import {
  CH01_MEASUREMENT_META,
  CH01_MEASUREMENT_TYPES,
} from './ch01_measurement';
import { CH02_VECTOR_META, CH02_VECTOR_TYPES } from './ch02_vector';
import { CH03_KINEMATICS_META, CH03_KINEMATICS_TYPES } from './ch03_kinematics';
import { CH04_NEWTONIAN_META, CH04_NEWTONIAN_TYPES } from './ch04_newtonian';
import {
  CH05_WORK_POWER_ENERGY_META,
  CH05_WORK_POWER_ENERGY_TYPES,
} from './ch05_work_power_energy';
import {
  CH06_GRAVITATION_META,
  CH06_GRAVITATION_TYPES,
} from './ch06_gravitation';
import {
  CH07_STRUCTURAL_PROPERTIES_META,
  CH07_STRUCTURAL_PROPERTIES_TYPES,
} from './ch07_structural_properties';
import {
  CH08_PERIODIC_MOTION_META,
  CH08_PERIODIC_MOTION_TYPES,
} from './ch08_periodic_motion';
import { CH09_WAVES_META, CH09_WAVES_TYPES } from './ch09_waves';
import { CH10_IDEAL_GAS_META, CH10_IDEAL_GAS_TYPES } from './ch10_ideal_gas';
import {
  CH21_THERMODYNAMICS_META,
  CH21_THERMODYNAMICS_TYPES,
} from './ch21_thermodynamics';
import {
  CH22_ELECTROSTATICS_META,
  CH22_ELECTROSTATICS_TYPES,
} from './ch22_electrostatics';
import {
  CH23_CURRENT_ELECTRICITY_META,
  CH23_CURRENT_ELECTRICITY_TYPES,
} from './ch23_current_electricity';
import {
  CH26_GEOMETRICAL_OPTICS_META,
  CH26_GEOMETRICAL_OPTICS_TYPES,
} from './ch26_geometrical_optics';
import {
  CH27_PHYSICAL_OPTICS_META,
  CH27_PHYSICAL_OPTICS_TYPES,
} from './ch27_physical_optics';
import {
  CH28_MODERN_PHYSICS_META,
  CH28_MODERN_PHYSICS_TYPES,
} from './ch28_modern_physics';
import {
  CH29_NUCLEAR_PHYSICS_META,
  CH29_NUCLEAR_PHYSICS_TYPES,
} from './ch29_nuclear_physics';
import {
  CH210_SEMICONDUCTOR_META,
  CH210_SEMICONDUCTOR_TYPES,
} from './ch210_semiconductor';
import {
  CH211_ASTRONOMY_META,
  CH211_ASTRONOMY_TYPES,
} from './ch211_astronomy';
import { PHYSICS_DRAWER_ENRICHMENTS_A } from './drawer_summaries_a';
import { PHYSICS_DRAWER_ENRICHMENTS_B } from './drawer_summaries_b';
import { PHYSICS_EXTRA_REFERENCE_TABLES } from './reference_tables_complete';

/**
 * Plug-and-play Physics Chapter Registry.
 * Add new chapters by importing their chapter meta & types from `./chXX_slug.ts`
 * and spreading them here. Follow `src/physics/PHYSICS_INSTRUCTION.md`
 * and `src/engine/DETAILS_DRAWER_INSTRUCTION.md`.
 */
export const PHYSICS_CHAPTERS: readonly PhysicsChapterMeta[] = [
  CH01_MEASUREMENT_META,
  CH02_VECTOR_META,
  CH03_KINEMATICS_META,
  CH04_NEWTONIAN_META,
  CH05_WORK_POWER_ENERGY_META,
  CH06_GRAVITATION_META,
  CH07_STRUCTURAL_PROPERTIES_META,
  CH08_PERIODIC_MOTION_META,
  CH09_WAVES_META,
  CH10_IDEAL_GAS_META,
  CH21_THERMODYNAMICS_META,
  CH22_ELECTROSTATICS_META,
  CH23_CURRENT_ELECTRICITY_META,
  CH26_GEOMETRICAL_OPTICS_META,
  CH27_PHYSICAL_OPTICS_META,
  CH28_MODERN_PHYSICS_META,
  CH29_NUCLEAR_PHYSICS_META,
  CH210_SEMICONDUCTOR_META,
  CH211_ASTRONOMY_META,
];

const RAW_PHYSICS_TYPES: readonly PhysicsTypeItem[] = [
  ...CH01_MEASUREMENT_TYPES,
  ...CH02_VECTOR_TYPES,
  ...CH03_KINEMATICS_TYPES,
  ...CH04_NEWTONIAN_TYPES,
  ...CH05_WORK_POWER_ENERGY_TYPES,
  ...CH06_GRAVITATION_TYPES,
  ...CH07_STRUCTURAL_PROPERTIES_TYPES,
  ...CH08_PERIODIC_MOTION_TYPES,
  ...CH09_WAVES_TYPES,
  ...CH10_IDEAL_GAS_TYPES,
  ...CH21_THERMODYNAMICS_TYPES,
  ...CH22_ELECTROSTATICS_TYPES,
  ...CH23_CURRENT_ELECTRICITY_TYPES,
  ...CH26_GEOMETRICAL_OPTICS_TYPES,
  ...CH28_MODERN_PHYSICS_TYPES,
  ...CH210_SEMICONDUCTOR_TYPES,
  ...CH29_NUCLEAR_PHYSICS_TYPES,
  ...CH211_ASTRONOMY_TYPES,
  ...CH27_PHYSICAL_OPTICS_TYPES,
];

const PHYSICS_DRAWER_ENRICHMENTS = {
  ...PHYSICS_DRAWER_ENRICHMENTS_A,
  ...PHYSICS_DRAWER_ENRICHMENTS_B,
};

export const PHYSICS_TYPES: readonly PhysicsTypeItem[] = RAW_PHYSICS_TYPES.map((item) => {
  const extra = PHYSICS_DRAWER_ENRICHMENTS[item.id];
  const fallbackTable = PHYSICS_EXTRA_REFERENCE_TABLES[item.id];
  if (!extra && !fallbackTable) return item;
  return {
    ...item,
    mustKnowSummary: item.mustKnowSummary ?? extra?.mustKnowSummary,
    referenceTable: item.referenceTable ?? extra?.referenceTable ?? fallbackTable,
  };
});
