import type { FullBankChapterMeta } from './types';

export const PHYSICS_FULL_BANK_REGISTRY: readonly FullBankChapterMeta[] = [
  // ===================== পদার্থবিজ্ঞান ১ম পত্র (১০ অধ্যায় — ১০০% সম্পূর্ণ MD) =====================
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 1,
    chapterId: 'p1-ch01-measurement',
    chapterNameBn: 'ভৌত জগৎ ও পরিমাপ',
    sourceKind: 'full-md',
    mcqCount: 72,
    typeCount: 4,
    loadChapter: async () => (await import('./p1_ch01_measurement')).FULL_BANK_P1_CH01_MEASUREMENT,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 2,
    chapterId: 'ch02-vector',
    chapterNameBn: 'ভেক্টর',
    sourceKind: 'full-md',
    mcqCount: 228,
    typeCount: 10,
    loadChapter: async () => (await import('./p1_ch02_vector')).FULL_BANK_P1_CH02_VECTOR,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 3,
    chapterId: 'ch03-kinematics',
    chapterNameBn: 'গতিবিদ্যা',
    sourceKind: 'full-md',
    mcqCount: 137,
    typeCount: 6,
    loadChapter: async () => (await import('./p1_ch03_kinematics')).FULL_BANK_P1_CH03_KINEMATICS,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 4,
    chapterId: 'ch04-newtonian',
    chapterNameBn: 'নিউটনিয়ান বলবিদ্যা',
    sourceKind: 'full-md',
    mcqCount: 244,
    typeCount: 17,
    loadChapter: async () => (await import('./p1_ch04_newtonian')).FULL_BANK_P1_CH04_NEWTONIAN,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 5,
    chapterId: 'ch05-work-power-energy',
    chapterNameBn: 'কাজ, শক্তি ও ক্ষমতা',
    sourceKind: 'full-md',
    mcqCount: 182,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./p1_ch05_work_power_energy')).FULL_BANK_P1_CH05_WORK_POWER_ENERGY,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 6,
    chapterId: 'ch06-gravitation',
    chapterNameBn: 'মহাকর্ষ ও অভিকর্ষ',
    sourceKind: 'full-md',
    mcqCount: 146,
    typeCount: 8,
    loadChapter: async () => (await import('./p1_ch06_gravitation')).FULL_BANK_P1_CH06_GRAVITATION,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 7,
    chapterId: 'ch07-structural-properties',
    chapterNameBn: 'পদার্থের গাঠনিক ধর্ম',
    sourceKind: 'full-md',
    mcqCount: 150,
    typeCount: 11,
    loadChapter: async () =>
      (await import('./p1_ch07_structural_properties')).FULL_BANK_P1_CH07_STRUCTURAL_PROPERTIES,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 8,
    chapterId: 'ch08-periodic-motion',
    chapterNameBn: 'পর্যায়বৃত্ত গতি',
    sourceKind: 'full-md',
    mcqCount: 107,
    typeCount: 6,
    loadChapter: async () =>
      (await import('./p1_ch08_periodic_motion')).FULL_BANK_P1_CH08_PERIODIC_MOTION,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 9,
    chapterId: 'ch09-waves',
    chapterNameBn: 'তরঙ্গ',
    sourceKind: 'full-md',
    mcqCount: 147,
    typeCount: 7,
    loadChapter: async () => (await import('./p1_ch09_waves')).FULL_BANK_P1_CH09_WAVES,
  },
  {
    subject: 'physics',
    paper: 1,
    chapterNumber: 10,
    chapterId: 'ch10-ideal-gas',
    chapterNameBn: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব',
    sourceKind: 'full-md',
    mcqCount: 170,
    typeCount: 11,
    loadChapter: async () => (await import('./p1_ch10_ideal_gas')).FULL_BANK_P1_CH10_IDEAL_GAS,
  },

  // ===================== পদার্থবিজ্ঞান ২য় পত্র (১১ অধ্যায় — ১০০% সম্পূর্ণ MD) =====================
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 1,
    chapterId: 'p2-ch01-thermodynamics',
    chapterNameBn: 'তাপগতিবিদ্যা',
    sourceKind: 'full-md',
    mcqCount: 215,
    typeCount: 13,
    loadChapter: async () =>
      (await import('./p2_ch01_thermodynamics')).FULL_BANK_P2_CH01_THERMODYNAMICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 2,
    chapterId: 'p2-ch02-electrostatics',
    chapterNameBn: 'স্থির তড়িৎ',
    sourceKind: 'full-md',
    mcqCount: 148,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./p2_ch02_electrostatics')).FULL_BANK_P2_CH02_ELECTROSTATICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 3,
    chapterId: 'p2-ch03-current-electricity',
    chapterNameBn: 'চল তড়িৎ',
    sourceKind: 'full-md',
    mcqCount: 234,
    typeCount: 9,
    loadChapter: async () =>
      (await import('./p2_ch03_current_electricity')).FULL_BANK_P2_CH03_CURRENT_ELECTRICITY,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 4,
    chapterId: 'p2-ch04-magnetism',
    chapterNameBn: 'তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চৌম্বকত্ব',
    sourceKind: 'full-md',
    mcqCount: 80,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./p2_ch04_magnetism')).FULL_BANK_P2_CH04_MAGNETISM,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 5,
    chapterId: 'p2-ch05-em-induction',
    chapterNameBn: 'তড়িৎচৌম্বকীয় আবেশ',
    sourceKind: 'full-md',
    mcqCount: 76,
    typeCount: 6,
    loadChapter: async () =>
      (await import('./p2_ch05_em_induction')).FULL_BANK_P2_CH05_EM_INDUCTION,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 6,
    chapterId: 'p2-ch06-geometrical-optics',
    chapterNameBn: 'জ্যামিতিক আলোকবিজ্ঞান',
    sourceKind: 'full-md',
    mcqCount: 173,
    typeCount: 10,
    loadChapter: async () =>
      (await import('./p2_ch06_geometrical_optics')).FULL_BANK_P2_CH06_GEOMETRICAL_OPTICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 7,
    chapterId: 'p2-ch07-physical-optics',
    chapterNameBn: 'ভৌত আলোকবিজ্ঞান',
    sourceKind: 'full-md',
    mcqCount: 114,
    typeCount: 6,
    loadChapter: async () =>
      (await import('./p2_ch07_physical_optics')).FULL_BANK_P2_CH07_PHYSICAL_OPTICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 8,
    chapterId: 'p2-ch08-modern-physics',
    chapterNameBn: 'আধুনিক পদার্থবিজ্ঞান',
    sourceKind: 'full-md',
    mcqCount: 149,
    typeCount: 8,
    loadChapter: async () =>
      (await import('./p2_ch08_modern_physics')).FULL_BANK_P2_CH08_MODERN_PHYSICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 9,
    chapterId: 'p2-ch09-nuclear-physics',
    chapterNameBn: 'পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান',
    sourceKind: 'full-md',
    mcqCount: 160,
    typeCount: 7,
    loadChapter: async () =>
      (await import('./p2_ch09_nuclear_physics')).FULL_BANK_P2_CH09_NUCLEAR_PHYSICS,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 10,
    chapterId: 'p2-ch10-semiconductor',
    chapterNameBn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স',
    sourceKind: 'full-md',
    mcqCount: 134,
    typeCount: 5,
    loadChapter: async () =>
      (await import('./p2_ch10_semiconductor')).FULL_BANK_P2_CH10_SEMICONDUCTOR,
  },
  {
    subject: 'physics',
    paper: 2,
    chapterNumber: 11,
    chapterId: 'p2-ch11-astronomy',
    chapterNameBn: 'জ্যোতির্বিজ্ঞান',
    sourceKind: 'full-md',
    mcqCount: 37,
    typeCount: 5,
    loadChapter: async () => (await import('./p2_ch11_astronomy')).FULL_BANK_P2_CH11_ASTRONOMY,
  },
];

export function getPhysicsFullBankMetaByChapterId(
  chapterId: string | null | undefined
): FullBankChapterMeta | null {
  if (!chapterId) return null;
  return PHYSICS_FULL_BANK_REGISTRY.find((c) => c.chapterId === chapterId) ?? null;
}

export function getPhysicsFullBankChaptersByPaper(paper: 1 | 2): FullBankChapterMeta[] {
  return PHYSICS_FULL_BANK_REGISTRY.filter((c) => c.paper === paper);
}
