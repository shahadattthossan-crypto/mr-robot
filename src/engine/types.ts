export type VarsityTag = 'JnU' | 'JU' | 'RU' | 'GST' | 'SUST' | 'CU';

export type PriorityTier = 'high' | 'medium' | 'low';

export type StudySubjectId = 'physics' | 'chemistry' | 'math';

export type SmartStage = 'core' | 'mistakes' | 'infinite';

export const VARSITY_TAGS: readonly VarsityTag[] = [
  'JnU',
  'JU',
  'RU',
  'GST',
  'SUST',
  'CU',
] as const;

export const PRIORITY_LABELS: Record<PriorityTier, string> = {
  high: 'সর্বোচ্চ',
  medium: 'মাঝারি',
  low: 'কম',
};

export interface ChapterMeta {
  id: string;
  nameBn: string;
  nameEn: string;
  paperInfo: string;
  examHighlight: string;
  typeCount: number;
  shortDesc: string;
}

/**
 * Upfront mini-card inside a TypeCard.
 * - Physics / Math: `latex` (KaTeX display block) + short 1-line `note` (<= 12 words).
 * - Chemistry: `latex` OR `rule` (core reaction / trend / order) + short 1-line `note` (<= 12 words).
 */
export interface SolvingCard {
  id: string;
  label: string;
  latex?: string;
  rule?: string;
  note?: string;
}

export interface SolvedStep {
  label: string;
  content: string;
}

export interface SolvedExample {
  source: string;
  problem: string;
  steps: SolvedStep[];
  answer: string;
}

export interface ReferenceTableRow {
  cells: string[];
  swatchColor?: string;
}

export interface ReferenceTable {
  title: string;
  headers: string[];
  rows: ReferenceTableRow[];
}

export interface StudyTypeItem {
  id: number;
  chapterId: string;
  title: string;
  tier: PriorityTier;
  varsityTags: VarsityTag[];
  examTags: string[];
  /** Upfront concise mini-cards (1–3 cards): formula, reaction, trend, or solving rule */
  solvingCards: SolvingCard[];
  /** Single crisp 1-line 10-second shortcut shown upfront (<= 18 words) */
  speedShortcut: string;
  /** Optional label for the 3-stage generated Smart Practice drill */
  smartLabel?: string;
  /** Collapsed drawer #0 (top): 3–6 crisp bold-cued point-by-point summary & X vs Y confusion busters */
  mustKnowSummary?: string[];
  /** Collapsed drawer #1: step-by-step explanation of how this type's shortcut/technique works */
  shortcutBreakdown: string[];
  /** Collapsed drawer #2: Physics/Math = when to apply + units; Chemistry = conditions, reagents, exceptions */
  whenAndUnits: string[];
  /** Collapsed drawer #3: concise core derivation / background theory ("why it works") */
  backgroundConcept: string;
  /** Optional quick reference chart tucked strictly inside collapsed drawer */
  referenceTable?: ReferenceTable;
  /** Collapsed drawer #4: solved real JnU/JU/RU/GST/SUST/CU examples */
  solvedExamples: SolvedExample[];
  /** Collapsed drawer #5: common Varsity 'A' Unit exam trap */
  varsityTrap: string;
  /** Collapsed drawer #6: optional written exam tip for JnU/CU/SUST */
  writtenTip?: string;
}

export interface QuizExplanation {
  formulaUsed: string;
  whyThisValue: string;
  steps: string[];
}

export interface GeneratedQuestion {
  signature: string;
  typeId: number;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: QuizExplanation;
  /** Optional past-year university source tag (e.g. "JU 25-26", "RU C 23-24") */
  sourceTag?: string;
  /** Present on 3-stage Smart Practice questions */
  patternId?: string;
  patternLabel?: string;
}

export interface SmartPatternDef {
  id: string;
  label: string;
  generate: (stage: SmartStage, rng?: () => number) => GeneratedQuestion;
}

export interface SmartTypeProgress {
  attemptedPatternIds: string[];
  mistakePatternQueue: string[];
  topicCovered: boolean;
  infiniteRoundsCompleted: number;
}

export type SmartProgressMap = Record<number, SmartTypeProgress>;

export interface TypeMastery {
  correct: number;
  total: number;
  masteredSignatures: string[];
}

export interface MistakeRecord {
  signature: string;
  typeId: number;
  question: GeneratedQuestion;
  selectedIndex: number;
  recordedAt: number;
}

export type StudyTheme = 'light' | 'dark';

export type MasteryMap = Record<number, TypeMastery>;

export type TypeGenerator = () => GeneratedQuestion[];

export interface SubjectBackupPayload {
  version: 1;
  subject: StudySubjectId;
  exportedAt: string;
  mastery: MasteryMap;
  smartProgress?: SmartProgressMap;
  mistakes: MistakeRecord[];
  bookmarkedTypeIds?: number[];
  soundEnabled: boolean;
  theme: StudyTheme;
}

export interface SubjectBackupSlice {
  mastery: MasteryMap;
  smartProgress: SmartProgressMap;
  mistakes: MistakeRecord[];
  bookmarkedTypeIds: number[];
  soundEnabled: boolean;
}

export interface FullAppBackupPayload {
  version: 2;
  kind: 'full-app';
  exportedAt: string;
  theme: StudyTheme;
  subjects: Record<StudySubjectId, SubjectBackupSlice>;
  mockHistory: unknown[];
  bookmarkedQuestions: unknown[];
  mockSeenMap: Record<StudySubjectId, string[]>;
}

