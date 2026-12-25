import type { ChapterId, ChapterStatus, SubjectId } from '../types/chemistry';

export interface SyllabusChapter {
  id: string;
  chemChapterId?: ChapterId;
  paper: 1 | 2;
  chapterNumber: number;
  paperLabel: string;
  title: string;
  status: ChapterStatus;
}

export interface SubjectDirectoryMeta {
  id: SubjectId;
  nameBn: string;
  nameEn: string;
  tagline: string;
  description: string;
  chapters: SyllabusChapter[];
}

export const PHYSICS_SYLLABUS: SyllabusChapter[] = [
  // ১ম পত্র (১০টি অধ্যায়)
  { id: 'phy-1-1', paper: 1, chapterNumber: 1, paperLabel: '১ম পত্র · অধ্যায় ১', title: 'ভৌত জগৎ ও পরিমাপ', status: 'ready' },
  { id: 'phy-1-2', paper: 1, chapterNumber: 2, paperLabel: '১ম পত্র · অধ্যায় ২', title: 'ভেক্টর', status: 'ready' },
  { id: 'phy-1-3', paper: 1, chapterNumber: 3, paperLabel: '১ম পত্র · অধ্যায় ৩', title: 'গতিবিদ্যা', status: 'ready' },
  { id: 'phy-1-4', paper: 1, chapterNumber: 4, paperLabel: '১ম পত্র · অধ্যায় ৪', title: 'নিউটনিয়ান বলবিদ্যা', status: 'ready' },
  { id: 'phy-1-5', paper: 1, chapterNumber: 5, paperLabel: '১ম পত্র · অধ্যায় ৫', title: 'কাজ, শক্তি ও ক্ষমতা', status: 'ready' },
  { id: 'phy-1-6', paper: 1, chapterNumber: 6, paperLabel: '১ম পত্র · অধ্যায় ৬', title: 'মহাকর্ষ ও অভিকর্ষ', status: 'ready' },
  { id: 'phy-1-7', paper: 1, chapterNumber: 7, paperLabel: '১ম পত্র · অধ্যায় ৭', title: 'পদার্থের গাঠনিক ধর্ম', status: 'ready' },
  { id: 'phy-1-8', paper: 1, chapterNumber: 8, paperLabel: '১ম পত্র · অধ্যায় ৮', title: 'পর্যায়বৃত্ত গতি', status: 'ready' },
  { id: 'phy-1-9', paper: 1, chapterNumber: 9, paperLabel: '১ম পত্র · অধ্যায় ৯', title: 'তরঙ্গ', status: 'ready' },
  { id: 'phy-1-10', paper: 1, chapterNumber: 10, paperLabel: '১ম পত্র · অধ্যায় ১০', title: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব', status: 'ready' },

  // ২য় পত্র (১১টি অধ্যায়)
  { id: 'phy-2-1', paper: 2, chapterNumber: 1, paperLabel: '২য় পত্র · অধ্যায় ১', title: 'তাপগতিবিদ্যা', status: 'ready' },
  { id: 'phy-2-2', paper: 2, chapterNumber: 2, paperLabel: '২য় পত্র · অধ্যায় ২', title: 'স্থির তড়িৎ', status: 'ready' },
  { id: 'phy-2-3', paper: 2, chapterNumber: 3, paperLabel: '২য় পত্র · অধ্যায় ৩', title: 'চল তড়িৎ', status: 'ready' },
  { id: 'phy-2-4', paper: 2, chapterNumber: 4, paperLabel: '২য় পত্র · অধ্যায় ৪', title: 'তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব', status: 'empty' },
  { id: 'phy-2-5', paper: 2, chapterNumber: 5, paperLabel: '২য় পত্র · অধ্যায় ৫', title: 'তড়িৎচৌম্বক আবেশ ও পরিবর্তী প্রবাহ', status: 'empty' },
  { id: 'phy-2-6', paper: 2, chapterNumber: 6, paperLabel: '২য় পত্র · অধ্যায় ৬', title: 'জ্যামিতিক আলোকবিজ্ঞান', status: 'ready' },
  { id: 'phy-2-7', paper: 2, chapterNumber: 7, paperLabel: '২য় পত্র · অধ্যায় ৭', title: 'ভৌত আলোকবিজ্ঞান', status: 'ready' },
  { id: 'phy-2-8', paper: 2, chapterNumber: 8, paperLabel: '২য় পত্র · অধ্যায় ৮', title: 'আধুনিক পদার্থবিজ্ঞানের সূচনা', status: 'ready' },
  { id: 'phy-2-9', paper: 2, chapterNumber: 9, paperLabel: '২য় পত্র · অধ্যায় ৯', title: 'পরমাণুর মডেল এবং নিউক্লিয়ার পদার্থবিজ্ঞান', status: 'ready' },
  { id: 'phy-2-10', paper: 2, chapterNumber: 10, paperLabel: '২য় পত্র · অধ্যায় ১০', title: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স', status: 'ready' },
  { id: 'phy-2-11', paper: 2, chapterNumber: 11, paperLabel: '২য় পত্র · অধ্যায় ১১', title: 'জ্যোতির্বিজ্ঞান', status: 'ready' },
];

export const CHEMISTRY_SYLLABUS: SyllabusChapter[] = [
  // ১ম পত্র (৫টি অধ্যায়)
  { id: 'chem-1-1', chemChapterId: 'lab', paper: 1, chapterNumber: 1, paperLabel: '১ম পত্র · অধ্যায় ১', title: 'ল্যাবরেটরির নিরাপদ ব্যবহার', status: 'empty' },
  { id: 'chem-1-2', chemChapterId: 'qualitative', paper: 1, chapterNumber: 2, paperLabel: '১ম পত্র · অধ্যায় ২', title: 'গুণগত রসায়ন', status: 'ready' },
  { id: 'chem-1-3', chemChapterId: 'periodic', paper: 1, chapterNumber: 3, paperLabel: '১ম পত্র · অধ্যায় ৩', title: 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন', status: 'ready' },
  { id: 'chem-1-4', chemChapterId: 'chem_change', paper: 1, chapterNumber: 4, paperLabel: '১ম পত্র · অধ্যায় ৪', title: 'রাসায়নিক পরিবর্তন', status: 'ready' },
  { id: 'chem-1-5', chemChapterId: 'vocational', paper: 1, chapterNumber: 5, paperLabel: '১ম পত্র · অধ্যায় ৫', title: 'কর্মমুখী রসায়ন', status: 'empty' },

  // ২য় পত্র (৫টি অধ্যায়)
  { id: 'chem-2-1', chemChapterId: 'environmental', paper: 2, chapterNumber: 1, paperLabel: '২য় পত্র · অধ্যায় ১', title: 'পরিবেশ রসায়ন', status: 'ready' },
  { id: 'chem-2-2', chemChapterId: 'organic', paper: 2, chapterNumber: 2, paperLabel: '২য় পত্র · অধ্যায় ২', title: 'জৈব রসায়ন', status: 'empty' },
  { id: 'chem-2-3', chemChapterId: 'quantitative', paper: 2, chapterNumber: 3, paperLabel: '২য় পত্র · অধ্যায় ৩', title: 'পরিমাণগত রসায়ন', status: 'empty' },
  { id: 'chem-2-4', chemChapterId: 'electrochemistry', paper: 2, chapterNumber: 4, paperLabel: '২য় পত্র · অধ্যায় ৪', title: 'তড়িৎ রসায়ন', status: 'empty' },
  { id: 'chem-2-5', chemChapterId: 'economic', paper: 2, chapterNumber: 5, paperLabel: '২য় পত্র · অধ্যায় ৫', title: 'অর্থনৈতিক রসায়ন', status: 'empty' },
];

export const MATH_SYLLABUS: SyllabusChapter[] = [
  // ১ম পত্র (১০টি অধ্যায়)
  { id: 'math-1-1', paper: 1, chapterNumber: 1, paperLabel: '১ম পত্র · অধ্যায় ১', title: 'ম্যাট্রিক্স ও নির্ণায়ক', status: 'ready' },
  { id: 'math-1-2', paper: 1, chapterNumber: 2, paperLabel: '১ম পত্র · অধ্যায় ২', title: 'ভেক্টর', status: 'ready' },
  { id: 'math-1-3', paper: 1, chapterNumber: 3, paperLabel: '১ম পত্র · অধ্যায় ৩', title: 'সরলরেখা', status: 'ready' },
  { id: 'math-1-4', paper: 1, chapterNumber: 4, paperLabel: '১ম পত্র · অধ্যায় ৪', title: 'বৃত্ত', status: 'ready' },
  { id: 'math-1-5', paper: 1, chapterNumber: 5, paperLabel: '১ম পত্র · অধ্যায় ৫', title: 'বিন্যাস ও সমাবেশ', status: 'empty' },
  { id: 'math-1-6', paper: 1, chapterNumber: 6, paperLabel: '১ম পত্র · অধ্যায় ৬', title: 'ত্রিকোণমিতিক অনুপাত', status: 'empty' },
  { id: 'math-1-7', paper: 1, chapterNumber: 7, paperLabel: '১ম পত্র · অধ্যায় ৭', title: 'সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত', status: 'ready' },
  { id: 'math-1-8', paper: 1, chapterNumber: 8, paperLabel: '১ম পত্র · অধ্যায় ৮', title: 'ফাংশন ও ফাংশনের লেখচিত্র', status: 'ready' },
  { id: 'math-1-9', paper: 1, chapterNumber: 9, paperLabel: '১ম পত্র · অধ্যায় ৯', title: 'অন্তরীকরণ', status: 'ready' },
  { id: 'math-1-10', paper: 1, chapterNumber: 10, paperLabel: '১ম পত্র · অধ্যায় ১০', title: 'যোগজীকরণ', status: 'ready' },

  // ২য় পত্র (১০টি অধ্যায়)
  { id: 'math-2-1', paper: 2, chapterNumber: 1, paperLabel: '২য় পত্র · অধ্যায় ১', title: 'বাস্তব সংখ্যা ও অসমতা', status: 'empty' },
  { id: 'math-2-2', paper: 2, chapterNumber: 2, paperLabel: '২য় পত্র · অধ্যায় ২', title: 'যোগাশ্রয়ী প্রোগ্রাম', status: 'empty' },
  { id: 'math-2-3', paper: 2, chapterNumber: 3, paperLabel: '২য় পত্র · অধ্যায় ৩', title: 'জটিল সংখ্যা', status: 'ready' },
  { id: 'math-2-4', paper: 2, chapterNumber: 4, paperLabel: '২য় পত্র · অধ্যায় ৪', title: 'বহুপদী ও বহুপদী সমীকরণ', status: 'ready' },
  { id: 'math-2-5', paper: 2, chapterNumber: 5, paperLabel: '২য় পত্র · অধ্যায় ৫', title: 'দ্বিপদী বিস্তৃতি', status: 'ready' },
  { id: 'math-2-6', paper: 2, chapterNumber: 6, paperLabel: '২য় পত্র · অধ্যায় ৬', title: 'কণিক', status: 'ready' },
  { id: 'math-2-7', paper: 2, chapterNumber: 7, paperLabel: '২য় পত্র · অধ্যায় ৭', title: 'বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিকোণমিতিক সমীকরণ', status: 'ready' },
  { id: 'math-2-8', paper: 2, chapterNumber: 8, paperLabel: '২য় পত্র · অধ্যায় ৮', title: 'স্থিতিবিদ্যা', status: 'empty' },
  { id: 'math-2-9', paper: 2, chapterNumber: 9, paperLabel: '২য় পত্র · অধ্যায় ৯', title: 'সমতলে বস্তুকণার গতি', status: 'empty' },
  { id: 'math-2-10', paper: 2, chapterNumber: 10, paperLabel: '২য় পত্র · অধ্যায় ১০', title: 'বিস্তার পরিমাপ ও সম্ভাবনা', status: 'empty' },
];

export const SUBJECT_DIRECTORY: SubjectDirectoryMeta[] = [
  {
    id: 'physics',
    nameBn: 'পদার্থবিজ্ঞান',
    nameEn: 'Physics',
    tagline: '১৯/২১ অধ্যায় রেডি ✓ · ১ম পত্র সম্পূর্ণ (১০টি) + তাপগতিবিদ্যা, স্থির তড়িৎ, চল তড়িৎ, জ্যামিতিক আলোকবিজ্ঞান, ভৌত আলোকবিজ্ঞান, আধুনিক পদার্থবিজ্ঞান, পরমাণু-নিউক্লিয়ার, সেমিকন্ডাক্টর ও জ্যোতির্বিজ্ঞান (২য় পত্র ৯টি) · ১,৯৬৫ ভার্সিটি MCQ + ১৩৩ স্মার্ট প্র্যাকটিস',
    description:
      'ভৌত জগৎ ও পরিমাপ থেকে আদর্শ গ্যাস (১ম পত্রের সব ১০টি অধ্যায় সম্পূর্ণ) এবং তাপগতিবিদ্যা, স্থির তড়িৎ, চল তড়িৎ, জ্যামিতিক আলোকবিজ্ঞান, ভৌত আলোকবিজ্ঞান, আধুনিক পদার্থবিজ্ঞান, পরমাণু ও নিউক্লিয়ার পদার্থবিজ্ঞান, সেমিকন্ডাক্টর ও জ্যোতির্বিজ্ঞান (২য় পত্র ৯ অধ্যায়) ১০০% প্রস্তুত (KaTeX সূত্র কার্ড, ১,৯৬৫টি যাচাইকৃত ভার্সিটি প্রশ্ন, ৩-ধাপের স্মার্ট প্র্যাকটিস ও মক টেস্ট) — বাকি ২টি অধ্যায় ধাপে ধাপে যুক্ত হবে।',
    chapters: PHYSICS_SYLLABUS,
  },
  {
    id: 'chemistry',
    nameBn: 'রসায়ন',
    nameEn: 'Chemistry',
    tagline: '৪/১০ অধ্যায় রেডি ✓ · গুণগত রসায়ন, মৌলের পর্যায়বৃত্ত ধর্ম, রাসায়নিক পরিবর্তন ও পরিবেশ রসায়ন · ৬১৯ ভার্সিটি MCQ + ৩৫ স্মার্ট প্র্যাকটিস',
    description:
      'গুণগত রসায়ন, মৌলের পর্যায়বৃত্ত ধর্ম, রাসায়নিক পরিবর্তন (১ম পত্র) ও পরিবেশ রসায়ন (২য় পত্র) ১০০% প্রস্তুত (দ্রুত সলভ কার্ড, এক ঝলকে রিভিশন ড্রয়ার, ৬১৯টি যাচাইকৃত ভার্সিটি প্রশ্ন, ৩-ধাপের স্মার্ট প্র্যাকটিস ও মক টেস্ট) — বাকি ৬টি অধ্যায় ধাপে ধাপে যুক্ত হবে।',
    chapters: CHEMISTRY_SYLLABUS,
  },
  {
    id: 'math',
    nameBn: 'উচ্চতর গণিত',
    nameEn: 'Higher Math',
    tagline: '১৩/২০ অধ্যায় রেডি ✓ · ম্যাট্রিক্স, ভেক্টর, সরলরেখা, বৃত্ত, ত্রিকোণমিতি, ফাংশন ও লেখচিত্র, অন্তরীকরণ, যোগজীকরণ, জটিল সংখ্যা, বহুপদী, দ্বিপদী বিস্তৃতি, কণিক ও বিপরীত ত্রিকোণমিতি · ১,৪৫৩ ভার্সিটি MCQ + ৯৩ স্মার্ট প্র্যাকটিস',
    description:
      'ম্যাট্রিক্স ও নির্ণায়ক, ভেক্টর, সরলরেখা, বৃত্ত, ত্রিকোণমিতি, ফাংশন ও ফাংশনের লেখচিত্র, অন্তরীকরণ, যোগজীকরণ (১ম পত্র) এবং জটিল সংখ্যা, বহুপদী ও বহুপদী সমীকরণ, দ্বিপদী বিস্তৃতি, কণিক ও বিপরীত ত্রিকোণমিতি (২য় পত্র) ১০০% প্রস্তুত (৯৯% সূত্র, ক্যালকুলেটর-ছাড়া শর্টকাট, ১,৪৫৩টি যাচাইকৃত ভার্সিটি প্রশ্ন, ৩-ধাপের স্মার্ট প্র্যাকটিস ও মক টেস্ট) — বাকি ৭টি অধ্যায় ধাপে ধাপে যুক্ত হবে।',
    chapters: MATH_SYLLABUS,
  },
];

export function getSubjectMeta(id: SubjectId): SubjectDirectoryMeta {
  return SUBJECT_DIRECTORY.find((s) => s.id === id) ?? SUBJECT_DIRECTORY[1];
}
