import type { FullBankChapterData, FullBankChapterMeta, FullBankTypeSection } from '../../physics/fullBank/types';
import { CHEMISTRY_TYPES } from '../data';
import { getChemistryDeckForType } from '../generators';

async function loadCuratedChemistryChapter(
  chapterId: string,
  paper: 1 | 2,
  chapterNumber: number,
  chapterNameBn: string
): Promise<FullBankChapterData> {
  const chapterTypes = CHEMISTRY_TYPES.filter((t) => t.chapterId === chapterId);
  const sections: FullBankTypeSection[] = [];
  let totalMcqCount = 0;

  chapterTypes.forEach((t, idx) => {
    const deck = getChemistryDeckForType(t.id);
    if (deck.length === 0) return;
    const typeNumber = idx + 1;
    const questions = deck.map((q, qIdx) => ({
      ...q,
      signature: q.signature.startsWith('fullmd:')
        ? q.signature
        : `curated:chemistry:${chapterId}:t${typeNumber}:q${qIdx + 1}:${q.signature}`,
    }));
    totalMcqCount += questions.length;
    sections.push({
      typeNumber,
      typeKey: `t${typeNumber}`,
      mappedTypeId: t.id,
      title: t.title,
      questions,
    });
  });

  return {
    subject: 'chemistry',
    paper,
    chapterNumber,
    chapterId,
    chapterNameBn,
    sourceKind: 'curated',
    totalMcqCount,
    types: sections,
  };
}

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

  // ===================== রসায়ন ২য় পত্র (অধ্যায় ১ — বাছাইকৃত প্র্যাকটিস ব্যাংক) =====================
  {
    subject: 'chemistry',
    paper: 2,
    chapterNumber: 1,
    chapterId: 'p2-ch01-environmental',
    chapterNameBn: 'পরিবেশ রসায়ন',
    sourceKind: 'curated',
    mcqCount: 214,
    typeCount: 10,
    loadChapter: () =>
      loadCuratedChemistryChapter('p2-ch01-environmental', 2, 1, 'পরিবেশ রসায়ন'),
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
