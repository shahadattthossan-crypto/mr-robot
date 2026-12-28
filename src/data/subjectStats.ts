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
    readyChapters: 19,
    totalTypes: 133,
    uniqueQuestions: 1965,
    smartTypes: 133,
  },
  chemistry: {
    readyChapters: 4,
    totalTypes: 41,
    uniqueQuestions: 664,
    smartTypes: 41,
  },
  math: {
    readyChapters: 13,
    totalTypes: 93,
    uniqueQuestions: 1515,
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

export interface ReadyChapterOption {
  id: string;
  nameBn: string;
  paperInfo: string;
}

export const READY_CHAPTERS_INDEX: Record<StudySubjectId, readonly ReadyChapterOption[]> = {
  physics: [
    { id: 'p1-ch01-measurement', nameBn: 'ভৌত জগৎ ও পরিমাপ', paperInfo: '১ম পত্র · অধ্যায় ১' },
    { id: 'ch02-vector', nameBn: 'ভেক্টর', paperInfo: '১ম পত্র · অধ্যায় ২' },
    { id: 'ch03-kinematics', nameBn: 'গতিবিদ্যা', paperInfo: '১ম পত্র · অধ্যায় ৩' },
    { id: 'ch04-newtonian', nameBn: 'নিউটনিয়ান বলবিদ্যা', paperInfo: '১ম পত্র · অধ্যায় ৪' },
    { id: 'ch05-work-power-energy', nameBn: 'কাজ, শক্তি ও ক্ষমতা', paperInfo: '১ম পত্র · অধ্যায় ৫' },
    { id: 'ch06-gravitation', nameBn: 'মহাকর্ষ ও অভিকর্ষ', paperInfo: '১ম পত্র · অধ্যায় ৬' },
    { id: 'ch07-structural-properties', nameBn: 'পদার্থের গাঠনিক ধর্ম', paperInfo: '১ম পত্র · অধ্যায় ৭' },
    { id: 'ch08-periodic-motion', nameBn: 'পর্যায়বৃত্ত গতি', paperInfo: '১ম পত্র · অধ্যায় ৮' },
    { id: 'ch09-waves', nameBn: 'তরঙ্গ', paperInfo: '১ম পত্র · অধ্যায় ৯' },
    { id: 'ch10-ideal-gas', nameBn: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব', paperInfo: '১ম পত্র · অধ্যায় ১০' },
    { id: 'p2-ch01-thermodynamics', nameBn: 'তাপগতিবিদ্যা', paperInfo: '২য় পত্র · অধ্যায় ১' },
    { id: 'p2-ch02-electrostatics', nameBn: 'স্থির তড়িৎ', paperInfo: '২য় পত্র · অধ্যায় ২' },
    { id: 'p2-ch03-current-electricity', nameBn: 'চল তড়িৎ', paperInfo: '২য় পত্র · অধ্যায় ৩' },
    { id: 'p2-ch06-geometrical-optics', nameBn: 'জ্যামিতিক আলোকবিজ্ঞান', paperInfo: '২য় পত্র · অধ্যায় ৬' },
    { id: 'p2-ch07-physical-optics', nameBn: 'ভৌত আলোকবিজ্ঞান', paperInfo: '২য় পত্র · অধ্যায় ৭' },
    { id: 'p2-ch08-modern-physics', nameBn: 'আধুনিক পদার্থবিজ্ঞান', paperInfo: '২য় পত্র · অধ্যায় ৮' },
    { id: 'p2-ch09-nuclear-physics', nameBn: 'পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান', paperInfo: '২য় পত্র · অধ্যায় ৯' },
    { id: 'p2-ch10-semiconductor', nameBn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স', paperInfo: '২য় পত্র · অধ্যায় ১০' },
    { id: 'p2-ch11-astronomy', nameBn: 'জ্যোতির্বিজ্ঞান', paperInfo: '২য় পত্র · অধ্যায় ১১' },
  ],
  chemistry: [
    { id: 'ch02-qualitative', nameBn: 'গুণগত রসায়ন', paperInfo: '১ম পত্র · অধ্যায় ২' },
    { id: 'ch03-periodic', nameBn: 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন', paperInfo: '১ম পত্র · অধ্যায় ৩' },
    { id: 'ch04-chemical-changes', nameBn: 'রাসায়নিক পরিবর্তন', paperInfo: '১ম পত্র · অধ্যায় ৪' },
    { id: 'p2-ch01-environmental', nameBn: 'পরিবেশ রসায়ন', paperInfo: '২য় পত্র · অধ্যায় ১' },
  ],
  math: [
    { id: 'ch01-matrix', nameBn: 'ম্যাট্রিক্স ও নির্ণায়ক', paperInfo: '১ম পত্র · অধ্যায় ১' },
    { id: 'ch02-vector', nameBn: 'ভেক্টর', paperInfo: '১ম পত্র · অধ্যায় ২' },
    { id: 'ch03-straight-line', nameBn: 'সরলরেখা', paperInfo: '১ম পত্র · অধ্যায় ৩' },
    { id: 'ch04-circle', nameBn: 'বৃত্ত', paperInfo: '১ম পত্র · অধ্যায় ৪' },
    { id: 'ch07-trigonometry', nameBn: 'সংযুক্ত ও যৌগিক কোণের ত্রিকোণমিতি', paperInfo: '১ম পত্র · অধ্যায় ৭' },
    { id: 'ch08-functions', nameBn: 'ফাংশন ও ফাংশনের লেখচিত্র', paperInfo: '১ম পত্র · অধ্যায় ৮' },
    { id: 'ch09-differentiation', nameBn: 'অন্তরীকরণ', paperInfo: '১ম পত্র · অধ্যায় ৯' },
    { id: 'ch10-integration', nameBn: 'যোগজীকরণ', paperInfo: '১ম পত্র · অধ্যায় ১০' },
    { id: 'ch03-complex', nameBn: 'জটিল সংখ্যা', paperInfo: '২য় পত্র · অধ্যায় ৩' },
    { id: 'p2-ch04-polynomial', nameBn: 'বহুপদী ও বহুপদী সমীকরণ', paperInfo: '২য় পত্র · অধ্যায় ৪' },
    { id: 'p2-ch05-binomial', nameBn: 'দ্বিপদী বিস্তৃতি', paperInfo: '২য় পত্র · অধ্যায় ৫' },
    { id: 'ch06-conics', nameBn: 'কণিক', paperInfo: '২য় পত্র · অধ্যায় ৬' },
    { id: 'ch07-inverse-trig', nameBn: 'বিপরীত ত্রিকোণমিতি ও সমীকরণ', paperInfo: '২য় পত্র · অধ্যায় ৭' },
  ],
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
