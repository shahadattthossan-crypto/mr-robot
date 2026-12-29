import type { FullBankChapterMeta } from '../../physics/fullBank/types';

export const CHEMISTRY_FULL_BANK_REGISTRY: readonly FullBankChapterMeta[] = [
  // ===================== রসায়ন ১ম পত্র (৫ অধ্যায় — ১০০% সম্পূর্ণ MD) =====================
  {
    subject: 'chemistry',
    paper: 1,
    chapterNumber: 1,
    chapterId: 'chem-p1-ch01-lab-safety',
    chapterNameBn: 'ল্যাবরেটরির নিরাপদ ব্যবহার',
    sourceKind: 'full-md',
    mcqCount: 37,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./c1_ch01_lab_safety')).FULL_BANK_C1_CH01_LAB_SAFETY,
  },
  {
    subject: 'chemistry',
    paper: 1,
    chapterNumber: 2,
    chapterId: 'ch02-qualitative',
    chapterNameBn: 'গুণগত রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 468,
    typeCount: 17,
    loadChapter: async () =>
      (await import('./c1_ch02_qualitative')).FULL_BANK_C1_CH02_QUALITATIVE,
  },
  {
    subject: 'chemistry',
    paper: 1,
    chapterNumber: 3,
    chapterId: 'ch03-periodic',
    chapterNameBn: 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন',
    sourceKind: 'full-md',
    mcqCount: 626,
    typeCount: 20,
    loadChapter: async () =>
      (await import('./c1_ch03_periodic_bonding')).FULL_BANK_C1_CH03_PERIODIC_BONDING,
  },
  {
    subject: 'chemistry',
    paper: 1,
    chapterNumber: 4,
    chapterId: 'ch04-chemical-changes',
    chapterNameBn: 'রাসায়নিক পরিবর্তন',
    sourceKind: 'full-md',
    mcqCount: 428,
    typeCount: 20,
    loadChapter: async () =>
      (await import('./c1_ch04_chemical_changes')).FULL_BANK_C1_CH04_CHEMICAL_CHANGES,
  },
  {
    subject: 'chemistry',
    paper: 1,
    chapterNumber: 5,
    chapterId: 'chem-p1-ch05-vocational',
    chapterNameBn: 'কর্মমুখী রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 136,
    typeCount: 12,
    loadChapter: async () =>
      (await import('./c1_ch05_vocational')).FULL_BANK_C1_CH05_VOCATIONAL,
  },

  // ===================== রসায়ন ২য় পত্র (৪ অধ্যায় — ১০০% সম্পূর্ণ MD: ১, ৩, ৪, ৫) =====================
  {
    subject: 'chemistry',
    paper: 2,
    chapterNumber: 1,
    chapterId: 'p2-ch01-environmental',
    chapterNameBn: 'পরিবেশ রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 324,
    typeCount: 19,
    loadChapter: async () =>
      (await import('./c2_ch01_environmental')).FULL_BANK_C2_CH01_ENVIRONMENTAL,
  },
  {
    subject: 'chemistry',
    paper: 2,
    chapterNumber: 3,
    chapterId: 'chem-p2-ch03-quantitative',
    chapterNameBn: 'পরিমাণগত রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 434,
    typeCount: 13,
    loadChapter: async () =>
      (await import('./c2_ch03_quantitative')).FULL_BANK_C2_CH03_QUANTITATIVE,
  },
  {
    subject: 'chemistry',
    paper: 2,
    chapterNumber: 4,
    chapterId: 'chem-p2-ch04-electrochemistry',
    chapterNameBn: 'তড়িৎ রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 189,
    typeCount: 13,
    loadChapter: async () =>
      (await import('./c2_ch04_electrochemistry')).FULL_BANK_C2_CH04_ELECTROCHEMISTRY,
  },
  {
    subject: 'chemistry',
    paper: 2,
    chapterNumber: 5,
    chapterId: 'chem-p2-ch05-economic',
    chapterNameBn: 'অর্থনৈতিক রসায়ন',
    sourceKind: 'full-md',
    mcqCount: 79,
    typeCount: 11,
    loadChapter: async () =>
      (await import('./c2_ch05_economic')).FULL_BANK_C2_CH05_ECONOMIC,
  },
];

export function getChemistryFullBankMetaByChapterId(
  chapterId: string | null | undefined
): FullBankChapterMeta | null {
  if (!chapterId) return null;
  return CHEMISTRY_FULL_BANK_REGISTRY.find((c) => c.chapterId === chapterId) ?? null;
}

export function getChemistryFullBankChaptersByPaper(paper: 1 | 2): FullBankChapterMeta[] {
  return CHEMISTRY_FULL_BANK_REGISTRY.filter((c) => c.paper === paper);
}
