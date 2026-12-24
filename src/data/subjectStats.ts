import type { ChapterMeta, GeneratedQuestion, StudySubjectId, StudyTypeItem } from '../engine/types';

export interface SubjectSummaryStat {
  readyChapters: number;
  totalTypes: number;
  uniqueQuestions: number;
  smartTypes: number;
}

/**
 * Lightweight static summary stats for SubjectHub so the initial bundle does NOT
 * eagerly import 7+ MB of Physics/Chemistry/Math question decks.
 * Verified strictly against live registries in `src/physics/physics.test.ts`.
 */
export const SUBJECT_SUMMARY_STATS: Record<StudySubjectId, SubjectSummaryStat> = {
  physics: {
    readyChapters: 18,
    totalTypes: 127,
    uniqueQuestions: 1863,
    smartTypes: 127,
  },
  chemistry: {
    readyChapters: 2,
    totalTypes: 21,
    uniqueQuestions: 170,
    smartTypes: 15,
  },
  math: {
    readyChapters: 13,
    totalTypes: 93,
    uniqueQuestions: 1453,
    smartTypes: 93,
  },
};

export const SUBJECT_LABELS_BN: Record<StudySubjectId, string> = {
  physics: 'পদার্থবিজ্ঞান',
  chemistry: 'রসায়ন',
  math: 'উচ্চতর গণিত',
};

export const SUBJECT_STORAGE_PREFIX: Record<StudySubjectId, string> = {
  physics: 'varsity_phy_v1',
  chemistry: 'varsity_chem_v1',
  math: 'varsity_math_v1',
};

export interface LoadedSubjectBundle {
  subject: StudySubjectId;
  subjectNameBn: string;
  chapters: readonly ChapterMeta[];
  types: readonly StudyTypeItem[];
  getDeckForType: (typeId: number) => GeneratedQuestion[];
}

const bundleCache: Partial<Record<StudySubjectId, Promise<LoadedSubjectBundle>>> = {};

/**
 * Dynamically imports a subject's data and question deck on demand
 * so multi-subject mock tests load only the selected subjects' chunks.
 */
export function loadSubjectBundle(subject: StudySubjectId): Promise<LoadedSubjectBundle> {
  if (!bundleCache[subject]) {
    if (subject === 'physics') {
      bundleCache[subject] = Promise.all([
        import('../physics/data'),
        import('../physics/generators'),
      ]).then(([data, gens]) => ({
        subject: 'physics',
        subjectNameBn: SUBJECT_LABELS_BN.physics,
        chapters: data.PHYSICS_CHAPTERS,
        types: data.PHYSICS_TYPES,
        getDeckForType: gens.getPhysicsDeckForType,
      }));
    } else if (subject === 'chemistry') {
      bundleCache[subject] = Promise.all([
        import('../chemistry/data'),
        import('../chemistry/generators'),
      ]).then(([data, gens]) => ({
        subject: 'chemistry',
        subjectNameBn: SUBJECT_LABELS_BN.chemistry,
        chapters: data.CHEMISTRY_CHAPTERS,
        types: data.CHEMISTRY_TYPES,
        getDeckForType: gens.getChemistryDeckForType,
      }));
    } else {
      bundleCache[subject] = Promise.all([
        import('../math/data'),
        import('../math/generators'),
      ]).then(([data, gens]) => ({
        subject: 'math',
        subjectNameBn: SUBJECT_LABELS_BN.math,
        chapters: data.MATH_CHAPTERS,
        types: data.MATH_TYPES,
        getDeckForType: gens.getMathDeckForType,
      }));
    }
  }
  return bundleCache[subject]!;
}
