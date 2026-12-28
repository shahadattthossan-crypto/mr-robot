import type { GeneratedQuestion, StudySubjectId } from '../../engine/types';

export type FullBankSourceKind = 'full-md' | 'curated';

export interface FullBankTypeSection {
  /** 1-based type number as organized in the chapter's source file (0 = untyped extra section) */
  typeNumber: number;
  /** Stable identifier within the chapter */
  typeKey: string;
  /** Optional mapped study-workspace typeId (for cross-linking / Mistake Notebook) */
  mappedTypeId?: number;
  /** Bengali type heading */
  title: string;
  /** All MCQs in this type in original order */
  questions: GeneratedQuestion[];
}

export interface FullBankChapterData {
  subject: StudySubjectId;
  paper: 1 | 2;
  chapterNumber: number;
  chapterId: string;
  chapterNameBn: string;
  sourceKind: FullBankSourceKind;
  totalMcqCount: number;
  types: FullBankTypeSection[];
}

export interface FullBankChapterMeta {
  subject: StudySubjectId;
  paper: 1 | 2;
  chapterNumber: number;
  chapterId: string;
  chapterNameBn: string;
  sourceKind: FullBankSourceKind;
  /** Total MCQ count shown on the chapter card before lazy-loading */
  mcqCount: number;
  /** Number of types shown on the chapter card before lazy-loading */
  typeCount: number;
  loadChapter: () => Promise<FullBankChapterData>;
}
