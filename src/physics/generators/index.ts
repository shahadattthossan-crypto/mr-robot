import type { GeneratedQuestion, SmartPatternDef, TypeGenerator } from '../types';
import {
  CH02_VECTOR_GENERATORS,
  CH02_VECTOR_SMART_GENERATORS,
} from './ch02_vector';
import {
  CH03_KINEMATICS_GENERATORS,
  CH03_KINEMATICS_SMART_GENERATORS,
} from './ch03_kinematics';
import {
  CH04_NEWTONIAN_GENERATORS,
  CH04_NEWTONIAN_SMART_GENERATORS,
} from './ch04_newtonian';
import {
  CH05_WORK_POWER_ENERGY_GENERATORS,
  CH05_WORK_POWER_ENERGY_SMART_GENERATORS,
} from './ch05_work_power_energy';
import {
  CH06_GRAVITATION_GENERATORS,
  CH06_GRAVITATION_SMART_GENERATORS,
} from './ch06_gravitation';
import {
  CH07_STRUCTURAL_PROPERTIES_GENERATORS,
  CH07_STRUCTURAL_PROPERTIES_SMART_GENERATORS,
} from './ch07_structural_properties';
import {
  CH08_PERIODIC_MOTION_GENERATORS,
  CH08_PERIODIC_MOTION_SMART_GENERATORS,
} from './ch08_periodic_motion';
import {
  CH09_WAVES_GENERATORS,
  CH09_WAVES_SMART_GENERATORS,
} from './ch09_waves';
import {
  CH10_IDEAL_GAS_GENERATORS,
  CH10_IDEAL_GAS_SMART_GENERATORS,
} from './ch10_ideal_gas';
import {
  CH21_THERMODYNAMICS_GENERATORS,
  CH21_THERMODYNAMICS_SMART_GENERATORS,
} from './ch21_thermodynamics';
import {
  CH23_CURRENT_ELECTRICITY_GENERATORS,
  CH23_CURRENT_ELECTRICITY_SMART_GENERATORS,
} from './ch23_current_electricity';
import {
  CH28_MODERN_PHYSICS_GENERATORS,
  CH28_MODERN_PHYSICS_SMART_GENERATORS,
} from './ch28_modern_physics';
import {
  CH29_NUCLEAR_PHYSICS_GENERATORS,
  CH29_NUCLEAR_PHYSICS_SMART_GENERATORS,
} from './ch29_nuclear_physics';
import {
  CH210_SEMICONDUCTOR_GENERATORS,
  CH210_SEMICONDUCTOR_SMART_GENERATORS,
} from './ch210_semiconductor';

/**
 * Plug-and-play Physics Real Varsity Question Deck Registry (Type ID -> generator).
 */
export const PHYSICS_GENERATORS: Record<number, TypeGenerator> = {
  ...CH02_VECTOR_GENERATORS,
  ...CH03_KINEMATICS_GENERATORS,
  ...CH04_NEWTONIAN_GENERATORS,
  ...CH05_WORK_POWER_ENERGY_GENERATORS,
  ...CH06_GRAVITATION_GENERATORS,
  ...CH07_STRUCTURAL_PROPERTIES_GENERATORS,
  ...CH08_PERIODIC_MOTION_GENERATORS,
  ...CH09_WAVES_GENERATORS,
  ...CH10_IDEAL_GAS_GENERATORS,
  ...CH21_THERMODYNAMICS_GENERATORS,
  ...CH23_CURRENT_ELECTRICITY_GENERATORS,
  ...CH28_MODERN_PHYSICS_GENERATORS,
  ...CH210_SEMICONDUCTOR_GENERATORS,
  ...CH29_NUCLEAR_PHYSICS_GENERATORS,
};

/**
 * Plug-and-play Physics 3-Stage Smart Practice Registry (Type ID -> SmartPatternDef[]).
 * Stage 1: Core Coverage (all N patterns) -> Stage 2: Mistake Retry -> Topic Covered ✓ -> Stage 3: Infinite.
 */
export const PHYSICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  ...CH02_VECTOR_SMART_GENERATORS,
  ...CH03_KINEMATICS_SMART_GENERATORS,
  ...CH04_NEWTONIAN_SMART_GENERATORS,
  ...CH05_WORK_POWER_ENERGY_SMART_GENERATORS,
  ...CH06_GRAVITATION_SMART_GENERATORS,
  ...CH07_STRUCTURAL_PROPERTIES_SMART_GENERATORS,
  ...CH08_PERIODIC_MOTION_SMART_GENERATORS,
  ...CH09_WAVES_SMART_GENERATORS,
  ...CH10_IDEAL_GAS_SMART_GENERATORS,
  ...CH21_THERMODYNAMICS_SMART_GENERATORS,
  ...CH23_CURRENT_ELECTRICITY_SMART_GENERATORS,
  ...CH28_MODERN_PHYSICS_SMART_GENERATORS,
  ...CH210_SEMICONDUCTOR_SMART_GENERATORS,
  ...CH29_NUCLEAR_PHYSICS_SMART_GENERATORS,
};

export function getPhysicsDeckForType(typeId: number): GeneratedQuestion[] {
  const gen = PHYSICS_GENERATORS[typeId];
  if (!gen) return [];
  return gen();
}

export function getPhysicsUniqueCountForType(typeId: number): number {
  return getPhysicsDeckForType(typeId).length;
}

export function getPhysicsSmartPatternsForType(typeId: number): readonly SmartPatternDef[] {
  return PHYSICS_SMART_GENERATORS[typeId] ?? [];
}
