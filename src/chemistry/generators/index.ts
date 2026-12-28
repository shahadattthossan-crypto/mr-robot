import { VARSITY_QUALITATIVE_QUESTIONS } from '../../data/questions_qualitative';
import { VARSITY_PERIODIC_QUESTIONS } from '../../data/questions_periodic';
import type { ChapterId, QuizQuestion } from '../../types/chemistry';
import { getRawPatternSpecs } from '../../utils/chemMathGenerator';
import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartStage,
  TypeGenerator,
} from '../types';
import { CH04_GENERATORS_PART_A } from './ch04_chemical_changes_a';
import { CH04_GENERATORS_PART_B } from './ch04_chemical_changes_b';
import { CH04_CHEMICAL_CHANGES_SMART_GENERATORS } from './ch04_chemical_changes_smart';
import { P2_CH01_GENERATORS_PART_A } from './p2_ch01_environmental_a';
import { P2_CH01_GENERATORS_PART_B } from './p2_ch01_environmental_b';
import { P2_CH01_ENVIRONMENTAL_SMART_GENERATORS } from './p2_ch01_environmental_smart';
import { CH02_CH03_MISSING_SMART_GENERATORS } from './ch02_ch03_missing_smart';

interface LegacyTypeBinding {
  numericTypeId: number;
  legacyTypeId: string;
  chapterId: ChapterId;
  formulaLabel: string;
  generatorKey?: string;
}

const LEGACY_TYPE_BINDINGS: readonly LegacyTypeBinding[] = [
  // Chapter 2: Qualitative Chemistry (IDs 1–10)
  { numericTypeId: 1, legacyTypeId: 'v-qual-t1', chapterId: 'qualitative', formulaLabel: 'কোয়ান্টাম সংখ্যা, অরবিটাল ও (n+l)', generatorKey: 'qual-quantum' },
  { numericTypeId: 2, legacyTypeId: 'v-qual-t2', chapterId: 'qualitative', formulaLabel: 'ইলেকট্রন বিন্যাস ও অযুগ্ম e⁻', generatorKey: 'qual-config' },
  { numericTypeId: 3, legacyTypeId: 'v-qual-t3', chapterId: 'qualitative', formulaLabel: 'দ্রাব্যতা (S) ও Kₛₚ', generatorKey: 'qual-ksp' },
  { numericTypeId: 4, legacyTypeId: 'v-qual-t4', chapterId: 'qualitative', formulaLabel: 'শিখা পরীক্ষা ও আয়ন শনাক্তকরণ', generatorKey: 'qual-flame' },
  { numericTypeId: 5, legacyTypeId: 'v-qual-t5', chapterId: 'qualitative', formulaLabel: 'বোর মডেল ও আইসো-পরমাণু', generatorKey: 'qual-bohr-iso' },
  { numericTypeId: 6, legacyTypeId: 'v-qual-t6', chapterId: 'qualitative', formulaLabel: 'তড়িৎ-চুম্বকীয় ও H-বর্ণালি', generatorKey: 'qual-spectrum' },
  { numericTypeId: 7, legacyTypeId: 'v-qual-t7', chapterId: 'qualitative', formulaLabel: 'UV, IR ও MRI প্রয়োগ' },
  { numericTypeId: 8, legacyTypeId: 'v-qual-t8', chapterId: 'qualitative', formulaLabel: 'বিশোধন প্রণালি ও ক্রোমাটোগ্রাফি' },
  { numericTypeId: 9, legacyTypeId: 'v-qual-t9', chapterId: 'qualitative', formulaLabel: 'ক্যাটায়ন গ্রুপ, অ্যানায়ন ও g/100g', generatorKey: 'qual-group-anion' },
  { numericTypeId: 10, legacyTypeId: 'v-qual-t10', chapterId: 'qualitative', formulaLabel: 'বোর অনুপাত, হাইজেনবার্গ ও অ্যাজিওট্রপ', generatorKey: 'qual-bohr-ratio' },
  // Chapter 3: Periodic Properties & Chemical Bonding (IDs 11–21)
  { numericTypeId: 11, legacyTypeId: 'v-per-t1', chapterId: 'periodic', formulaLabel: 'অরবিটাল সংকরণ ও VSEPR', generatorKey: 'per-hybrid' },
  { numericTypeId: 12, legacyTypeId: 'v-per-t2', chapterId: 'periodic', formulaLabel: 'পর্যায়বৃত্ত ধর্ম ও ব্যতিক্রম', generatorKey: 'per-trends' },
  { numericTypeId: 13, legacyTypeId: 'v-per-t3', chapterId: 'periodic', formulaLabel: 'ফাজানের নীতি ও পোলারিটি', generatorKey: 'per-fajan' },
  { numericTypeId: 14, legacyTypeId: 'v-per-t4', chapterId: 'periodic', formulaLabel: 'অবস্থান্তর মৌল ও জটিল যৌগ', generatorKey: 'per-transition' },
  { numericTypeId: 15, legacyTypeId: 'v-per-t5', chapterId: 'periodic', formulaLabel: 'রাসায়নিক বন্ধন ও σ/π গণনা' },
  { numericTypeId: 16, legacyTypeId: 'v-per-t6', chapterId: 'periodic', formulaLabel: 'হাইড্রোজেন বন্ধন ও ভ্যান্ডারওয়ালস বল' },
  { numericTypeId: 17, legacyTypeId: 'v-per-t7', chapterId: 'periodic', formulaLabel: 'অক্সাইডের প্রকৃতি ও p-ব্লক ধর্ম' },
  { numericTypeId: 18, legacyTypeId: 'v-per-t8', chapterId: 'periodic', formulaLabel: 'পর্যায়-গ্রুপ অবস্থান ও ব্লক', generatorKey: 'per-position' },
  { numericTypeId: 19, legacyTypeId: 'v-per-t9', chapterId: 'periodic', formulaLabel: 'সংকেত, ভিট্রিওল ও বন্ধনক্রম' },
  { numericTypeId: 20, legacyTypeId: 'v-per-t10', chapterId: 'periodic', formulaLabel: 'ব্যতিক্রমী VSEPR ও অক্সোএসিড', generatorKey: 'per-vsepr-acid' },
  { numericTypeId: 21, legacyTypeId: 'v-per-t11', chapterId: 'periodic', formulaLabel: 'চৌম্বক ভ্রামক ও নিষ্ক্রিয় জোড়', generatorKey: 'per-magnetic-inert' },
];

const ALL_VERIFIED_VARSITY_QUESTIONS: readonly QuizQuestion[] = [
  ...VARSITY_QUALITATIVE_QUESTIONS,
  ...VARSITY_PERIODIC_QUESTIONS,
];

function sanitizeVarsitySourceTag(raw?: string): string {
  if (!raw) return '';
  return raw
    .split(';')
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && !/\b(agri|bau|sau|cvasu|bsmrau)\b|কৃষি/i.test(part))
    .join('; ');
}

function adaptStaticQuestion(
  q: QuizQuestion,
  binding: LegacyTypeBinding,
  idx: number
): GeneratedQuestion {
  const cleanTag = sanitizeVarsitySourceTag(q.sourceTag);
  const prompt = cleanTag ? `${q.question} [${cleanTag}]` : q.question;
  return {
    signature: `chem-${binding.numericTypeId}-${q.id}`,
    typeId: binding.numericTypeId,
    formulaIndex: idx,
    formulaLabel: binding.formulaLabel,
    sourceTag: cleanTag || undefined,
    prompt,
    options: [...q.options],
    correctIndex: q.correctIndex,
    explanation: {
      formulaUsed: q.shortcutTrick || binding.formulaLabel,
      whyThisValue: q.explanation,
      steps: q.shortcutTrick ? [q.shortcutTrick] : [],
    },
  };
}

function buildStaticGenerators(): Record<number, TypeGenerator> {
  const byLegacy = new Map<string, QuizQuestion[]>();
  for (const q of ALL_VERIFIED_VARSITY_QUESTIONS) {
    const arr = byLegacy.get(q.typeId) ?? [];
    arr.push(q);
    byLegacy.set(q.typeId, arr);
  }

  const registry: Record<number, TypeGenerator> = {};
  for (const binding of LEGACY_TYPE_BINDINGS) {
    const rawList = byLegacy.get(binding.legacyTypeId) ?? [];
    const adapted = rawList.map((q, idx) => adaptStaticQuestion(q, binding, idx));
    registry[binding.numericTypeId] = () => adapted.map((item) => ({ ...item, options: [...item.options] }));
  }
  return registry;
}

function buildSmartGenerators(): Record<number, readonly SmartPatternDef[]> {
  const registry: Record<number, readonly SmartPatternDef[]> = {};

  for (const binding of LEGACY_TYPE_BINDINGS) {
    if (!binding.generatorKey) continue;
    const rawSpecs = getRawPatternSpecs(binding.generatorKey);
    if (rawSpecs.length === 0) continue;

    registry[binding.numericTypeId] = rawSpecs.map((spec, specIdx): SmartPatternDef => ({
      id: spec.id,
      label: spec.label,
      generate: (stage: SmartStage, rng: () => number = Math.random): GeneratedQuestion => {
        const raw = spec.generate(
          {
            typeId: binding.legacyTypeId,
            trackId: 'varsity',
            chapterId: binding.chapterId,
            stage,
          },
          rng
        );
        return {
          signature: `chem-smart-${binding.numericTypeId}-${spec.id}-${raw.id}`,
          typeId: binding.numericTypeId,
          formulaIndex: specIdx,
          formulaLabel: spec.label,
          prompt: raw.question,
          options: [...raw.options],
          correctIndex: raw.correctIndex,
          patternId: spec.id,
          patternLabel: spec.label,
          explanation: {
            formulaUsed: raw.shortcutTrick || spec.label,
            whyThisValue: raw.explanation,
            steps: raw.shortcutTrick ? [raw.shortcutTrick] : [],
          },
        };
      },
    }));
  }

  return registry;
}

/**
 * All 619 verified Varsity Chemistry MCQs across Types 1–41 (1st Paper Ch 2, 3, 4 & 2nd Paper Ch 1).
 */
export const CHEMISTRY_GENERATORS: Record<number, TypeGenerator> = {
  ...buildStaticGenerators(),
  ...CH04_GENERATORS_PART_A,
  ...CH04_GENERATORS_PART_B,
  ...P2_CH01_GENERATORS_PART_A,
  ...P2_CH01_GENERATORS_PART_B,
};

/**
 * All 41 Chemistry 3-Stage Smart Practice parametric generators (100% coverage across Types 1–41).
 */
export const CHEMISTRY_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  ...buildSmartGenerators(),
  ...CH02_CH03_MISSING_SMART_GENERATORS,
  ...CH04_CHEMICAL_CHANGES_SMART_GENERATORS,
  ...P2_CH01_ENVIRONMENTAL_SMART_GENERATORS,
};

export function getChemistryDeckForType(typeId: number): GeneratedQuestion[] {
  const gen = CHEMISTRY_GENERATORS[typeId];
  if (!gen) return [];
  return gen();
}

export function getChemistryUniqueCountForType(typeId: number): number {
  return getChemistryDeckForType(typeId).length;
}

export function getChemistrySmartPatternsForType(typeId: number): readonly SmartPatternDef[] {
  return CHEMISTRY_SMART_GENERATORS[typeId] ?? [];
}
