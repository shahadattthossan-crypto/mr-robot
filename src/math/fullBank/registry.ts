import type { FullBankChapterMeta } from '../../physics/fullBank/types';

export const MATH_FULL_BANK_REGISTRY: readonly FullBankChapterMeta[] = [
  // ===================== উচ্চতর গণিত ১ম পত্র (১০ অধ্যায় — ১০০% সম্পূর্ণ MD) =====================
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 1,
    chapterId: 'ch01-matrix',
    chapterNameBn: 'ম্যাট্রিক্স ও নির্ণায়ক',
    sourceKind: 'full-md',
    mcqCount: 147,
    typeCount: 9,
    loadChapter: async () => (await import('./m1_ch01_matrix')).FULL_BANK_M1_CH01_MATRIX,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 2,
    chapterId: 'ch02-vector',
    chapterNameBn: 'ভেক্টর',
    sourceKind: 'full-md',
    mcqCount: 25,
    typeCount: 6,
    loadChapter: async () => (await import('./m1_ch02_vector')).FULL_BANK_M1_CH02_VECTOR,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 3,
    chapterId: 'ch03-straight-line',
    chapterNameBn: 'সরলরেখা',
    sourceKind: 'full-md',
    mcqCount: 209,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./m1_ch03_straight_line')).FULL_BANK_M1_CH03_STRAIGHT_LINE,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 4,
    chapterId: 'ch04-circle',
    chapterNameBn: 'বৃত্ত',
    sourceKind: 'full-md',
    mcqCount: 128,
    typeCount: 4,
    loadChapter: async () => (await import('./m1_ch04_circle')).FULL_BANK_M1_CH04_CIRCLE,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 5,
    chapterId: 'math-p1-ch05-permutation',
    chapterNameBn: 'বিন্যাস ও সমাবেশ',
    sourceKind: 'full-md',
    mcqCount: 89,
    typeCount: 8,
    loadChapter: async () =>
      (await import('./m1_ch05_permutation')).FULL_BANK_M1_CH05_PERMUTATION,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 6,
    chapterId: 'math-p1-ch06-trig-ratio',
    chapterNameBn: 'ত্রিকোণমিতিক অনুপাত',
    sourceKind: 'full-md',
    mcqCount: 35,
    typeCount: 4,
    loadChapter: async () =>
      (await import('./m1_ch06_trig_ratio')).FULL_BANK_M1_CH06_TRIG_RATIO,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 7,
    chapterId: 'ch07-trigonometry',
    chapterNameBn: 'সংযুক্ত ও যৌগিক কোণের ত্রিকোণমিতিক অনুপাত',
    sourceKind: 'full-md',
    mcqCount: 126,
    typeCount: 8,
    loadChapter: async () =>
      (await import('./m1_ch07_trigonometry')).FULL_BANK_M1_CH07_TRIGONOMETRY,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 8,
    chapterId: 'ch08-functions',
    chapterNameBn: 'ফাংশন ও ফাংশনের লেখচিত্র',
    sourceKind: 'full-md',
    mcqCount: 97,
    typeCount: 6,
    loadChapter: async () => (await import('./m1_ch08_functions')).FULL_BANK_M1_CH08_FUNCTIONS,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 9,
    chapterId: 'ch09-differentiation',
    chapterNameBn: 'অন্তরীকরণ',
    sourceKind: 'full-md',
    mcqCount: 299,
    typeCount: 13,
    loadChapter: async () =>
      (await import('./m1_ch09_differentiation')).FULL_BANK_M1_CH09_DIFFERENTIATION,
  },
  {
    subject: 'math',
    paper: 1,
    chapterNumber: 10,
    chapterId: 'ch10-integration',
    chapterNameBn: 'যোগজীকরণ',
    sourceKind: 'full-md',
    mcqCount: 176,
    typeCount: 9,
    loadChapter: async () =>
      (await import('./m1_ch10_integration')).FULL_BANK_M1_CH10_INTEGRATION,
  },

  // ===================== উচ্চতর গণিত ২য় পত্র (১০ অধ্যায় — ১০০% সম্পূর্ণ MD) =====================
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 1,
    chapterId: 'math-p2-ch01-real-numbers',
    chapterNameBn: 'বাস্তব সংখ্যা ও অসমতা',
    sourceKind: 'full-md',
    mcqCount: 55,
    typeCount: 4,
    loadChapter: async () =>
      (await import('./m2_ch01_real_numbers')).FULL_BANK_M2_CH01_REAL_NUMBERS,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 2,
    chapterId: 'math-p2-ch02-linear-programming',
    chapterNameBn: 'যোগাশ্রয়ী প্রোগ্রাম',
    sourceKind: 'full-md',
    mcqCount: 20,
    typeCount: 1,
    loadChapter: async () =>
      (await import('./m2_ch02_linear_programming')).FULL_BANK_M2_CH02_LINEAR_PROGRAMMING,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 3,
    chapterId: 'ch03-complex',
    chapterNameBn: 'জটিল সংখ্যা',
    sourceKind: 'full-md',
    mcqCount: 122,
    typeCount: 10,
    loadChapter: async () => (await import('./m2_ch03_complex')).FULL_BANK_M2_CH03_COMPLEX,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 4,
    chapterId: 'p2-ch04-polynomial',
    chapterNameBn: 'বহুপদী ও বহুপদী সমীকরণ',
    sourceKind: 'full-md',
    mcqCount: 164,
    typeCount: 9,
    loadChapter: async () => (await import('./m2_ch04_polynomial')).FULL_BANK_M2_CH04_POLYNOMIAL,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 5,
    chapterId: 'p2-ch05-binomial',
    chapterNameBn: 'দ্বিপদী বিস্তৃতি',
    sourceKind: 'full-md',
    mcqCount: 103,
    typeCount: 8,
    loadChapter: async () => (await import('./m2_ch05_binomial')).FULL_BANK_M2_CH05_BINOMIAL,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 6,
    chapterId: 'ch06-conics',
    chapterNameBn: 'কণিক',
    sourceKind: 'full-md',
    mcqCount: 195,
    typeCount: 5,
    loadChapter: async () => (await import('./m2_ch06_conics')).FULL_BANK_M2_CH06_CONICS,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 7,
    chapterId: 'ch07-inverse-trig',
    chapterNameBn: 'বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিকোণমিতিক সমীকরণ',
    sourceKind: 'full-md',
    mcqCount: 113,
    typeCount: 5,
    loadChapter: async () =>
      (await import('./m2_ch07_inverse_trig')).FULL_BANK_M2_CH07_INVERSE_TRIG,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 8,
    chapterId: 'math-p2-ch08-statics',
    chapterNameBn: 'স্থিতিবিদ্যা',
    sourceKind: 'full-md',
    mcqCount: 87,
    typeCount: 5,
    loadChapter: async () => (await import('./m2_ch08_statics')).FULL_BANK_M2_CH08_STATICS,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 9,
    chapterId: 'math-p2-ch09-motion-in-plane',
    chapterNameBn: 'সমতলে বস্তুকণার গতি',
    sourceKind: 'full-md',
    mcqCount: 84,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./m2_ch09_motion_in_plane')).FULL_BANK_M2_CH09_MOTION_IN_PLANE,
  },
  {
    subject: 'math',
    paper: 2,
    chapterNumber: 10,
    chapterId: 'math-p2-ch10-dispersion-probability',
    chapterNameBn: 'বিস্তার পরিমাপ ও সম্ভাবনা',
    sourceKind: 'full-md',
    mcqCount: 87,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./m2_ch10_dispersion_probability')).FULL_BANK_M2_CH10_DISPERSION_PROBABILITY,
  },
];

export function getMathFullBankMetaByChapterId(
  chapterId: string | null | undefined
): FullBankChapterMeta | null {
  if (!chapterId) return null;
  return MATH_FULL_BANK_REGISTRY.find((c) => c.chapterId === chapterId) ?? null;
}

export function getMathFullBankChaptersByPaper(paper: 1 | 2): FullBankChapterMeta[] {
  return MATH_FULL_BANK_REGISTRY.filter((c) => c.paper === paper);
}
