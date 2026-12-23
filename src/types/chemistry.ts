export type ImportanceLevel = 'most' | 'medium' | 'low';

export type SubjectId = 'physics' | 'chemistry' | 'math';

export type TrackId = 'varsity' | 'agri';

export type ChapterId =
  | 'qualitative'
  | 'periodic'
  | 'lab'
  | 'chem_change'
  | 'vocational'
  | 'environmental'
  | 'organic'
  | 'quantitative'
  | 'electrochemistry'
  | 'economic';

export type ChapterStatus = 'ready' | 'empty';

export type ThemeMode = 'dark' | 'light';

export interface TableRow {
  cells: string[];
  swatchColor?: string;
  swatchLabel?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: TableRow[];
}

export interface ExamExample {
  exam: string;
  question: string;
  answer: string;
  shortcutNote: string;
}

export interface MasterType {
  id: string;
  trackId: TrackId;
  chapterId: ChapterId;
  typeNumber: number;
  title: string;
  subtitle: string;
  importance: ImportanceLevel;
  hasDynamicGenerator: boolean;
  generatorKey?: string;
  dynamicLabel?: string;
  shortcutTitle: string;
  shortcutSteps: string[];
  mnemonic?: string;
  goldenFacts: string[];
  comparisonTable?: ComparisonTable;
  examTraps: string[];
  pastExamples: ExamExample[];
}

export interface ChapterMeta {
  id: ChapterId;
  trackId: TrackId;
  order: number;
  title: string;
  shortTitle: string;
  paperLabel: string;
  status: ChapterStatus;
  weightTag: string;
  coreStrength: string;
  types: MasterType[];
}

export interface QuizQuestion {
  id: string;
  typeId: string;
  trackId: TrackId;
  chapterId: ChapterId;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  shortcutTrick: string;
  sourceTag: string;
  isDynamic?: boolean;
  patternId?: string;
  patternLabel?: string;
}

export type QuizMode = 'static' | 'smart';

export type SmartStage = 'core' | 'mistakes' | 'infinite';

export interface SmartTypeProgress {
  totalCorePatterns: number;
  attemptedCorePatternIds: string[];
  masteredPatternIds: string[];
  mistakePatternQueue: string[];
  topicCovered: boolean;
  infiniteRoundsCompleted: number;
}

export interface TypeProgress {
  practiced: number;
  correct: number;
  wrong: number;
  netScore: number;
  mastered: boolean;
  smart?: SmartTypeProgress;
}

export interface UserProgress {
  totalPracticed: number;
  totalCorrect: number;
  totalWrong: number;
  netScore: number;
  byType: Record<string, TypeProgress>;
  recentQuestionIds: Record<string, string[]>;
}
