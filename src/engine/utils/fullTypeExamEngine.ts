import type { FullBankChapterData, FullBankTypeSection } from '../../physics/fullBank/types';
import {
  VARSITY_TAGS,
  type GeneratedQuestion,
  type StudySubjectId,
  type VarsityTag,
} from '../types';
import { toBnDigits } from './bn';
import { extractQuestionSourceTag } from './questionMeta';

export const VARSITY_LABELS_BN: Record<VarsityTag, string> = {
  JnU: 'জগন্নাথ (JnU)',
  JU: 'জাহাঙ্গীরনগর (JU)',
  RU: 'রাজশাহী (RU)',
  GST: 'গুচ্ছ (GST)',
  SUST: 'সাস্ট (SUST)',
  CU: 'চট্টগ্রাম (CU)',
};

const TARGET_VARSITY_PATTERNS: Record<VarsityTag, RegExp> = {
  JnU: /\bJnU\b/i,
  JU: /\bJU\b/i,
  RU: /\bRU\b/i,
  GST: /(?<!AGRI\s)\bGST\b/i,
  SUST: /\bSUST\b/i,
  CU: /\bCU\b/i,
};

/**
 * Extracts canonical target Varsity tags (`JnU`, `JU`, `RU`, `GST`, `SUST`, `CU`)
 * from a question's `sourceTag` or trailing bracket tag.
 * Strictly ignores `AGRI GST` so agricultural GST never leaks into general `GST`.
 */
export function extractTargetVarsitiesFromQuestion(
  question: Pick<GeneratedQuestion, 'prompt' | 'sourceTag'>
): VarsityTag[] {
  const parsed = extractQuestionSourceTag(question);
  const tagText = parsed.sourceTag ?? '';
  if (!tagText) return [];

  // Split by comma/semicolon so each sub-tag is tested independently
  const parts = tagText
    .split(/[;,]/)
    .map((p) => p.trim())
    .filter(Boolean);

  const matched = new Set<VarsityTag>();
  for (const part of parts) {
    if (/\bAGRI\b|কৃষি/i.test(part)) continue;
    for (const v of VARSITY_TAGS) {
      if (TARGET_VARSITY_PATTERNS[v].test(part)) {
        matched.add(v);
      }
    }
  }
  return VARSITY_TAGS.filter((v) => matched.has(v));
}

export function computeChapterVarsityCounts(
  chapter: FullBankChapterData
): Record<VarsityTag, number> {
  const counts: Record<VarsityTag, number> = {
    JnU: 0,
    JU: 0,
    RU: 0,
    GST: 0,
    SUST: 0,
    CU: 0,
  };
  const seenPerVarsity: Record<VarsityTag, Set<string>> = {
    JnU: new Set(),
    JU: new Set(),
    RU: new Set(),
    GST: new Set(),
    SUST: new Set(),
    CU: new Set(),
  };

  for (const sec of chapter.types) {
    for (const q of sec.questions) {
      const varsities = extractTargetVarsitiesFromQuestion(q);
      for (const v of varsities) {
        if (!seenPerVarsity[v].has(q.signature)) {
          seenPerVarsity[v].add(q.signature);
          counts[v] += 1;
        }
      }
    }
  }
  return counts;
}

export interface FullTypeExamItem {
  subject: StudySubjectId;
  paper: 1 | 2;
  chapterId: string;
  chapterNameBn: string;
  typeNumber: number;
  typeKey: string;
  typeTitle: string;
  mappedTypeId?: number;
  question: GeneratedQuestion;
}

export interface FullTypeExamTypeSummary {
  typeKey: string;
  typeNumber: number;
  typeTitle: string;
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  totalTimeSec: number;
}

export interface FullTypeExamSummary {
  total: number;
  answered: number;
  correct: number;
  wrong: number;
  skipped: number;
  netScore: number;
  accuracyPercent: number;
  totalTimeSec: number;
  avgTimePerQuestionSec: number;
  typeBreakdown: FullTypeExamTypeSummary[];
}

export function buildFullTypeExamItems(
  chapter: FullBankChapterData,
  selectedTypeKeys: readonly string[],
  options?: { shuffleQuestions?: boolean }
): FullTypeExamItem[] {
  const chosenSet = new Set(selectedTypeKeys);
  const chosenSections: FullBankTypeSection[] =
    chosenSet.size === 0
      ? chapter.types
      : chapter.types.filter((t) => chosenSet.has(t.typeKey));

  const built: FullTypeExamItem[] = [];
  for (const sec of chosenSections) {
    for (const q of sec.questions) {
      built.push({
        subject: chapter.subject,
        paper: chapter.paper,
        chapterId: chapter.chapterId,
        chapterNameBn: chapter.chapterNameBn,
        typeNumber: sec.typeNumber,
        typeKey: sec.typeKey,
        typeTitle: sec.title,
        mappedTypeId: sec.mappedTypeId,
        question: q,
      });
    }
  }

  if (options?.shuffleQuestions && built.length > 1) {
    for (let i = built.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [built[i], built[j]] = [built[j], built[i]];
    }
  }

  return built;
}

/**
 * Builds a deduplicated chapter-level Varsity-Wise Stopwatch exam across
 * 1, multiple, or all selected target varsities (`JnU`, `JU`, `RU`, `GST`, `SUST`, `CU`).
 */
export function buildVarsityExamItems(
  chapter: FullBankChapterData,
  selectedVarsities: readonly VarsityTag[],
  options?: { shuffleQuestions?: boolean }
): FullTypeExamItem[] {
  const chosen = new Set<VarsityTag>(
    selectedVarsities.length === 0 ? VARSITY_TAGS : selectedVarsities
  );
  const seenSignatures = new Set<string>();
  const built: FullTypeExamItem[] = [];

  for (const sec of chapter.types) {
    for (const q of sec.questions) {
      if (seenSignatures.has(q.signature)) continue;
      const qVarsities = extractTargetVarsitiesFromQuestion(q);
      if (qVarsities.some((v) => chosen.has(v))) {
        seenSignatures.add(q.signature);
        built.push({
          subject: chapter.subject,
          paper: chapter.paper,
          chapterId: chapter.chapterId,
          chapterNameBn: chapter.chapterNameBn,
          typeNumber: sec.typeNumber,
          typeKey: sec.typeKey,
          typeTitle: sec.title,
          mappedTypeId: sec.mappedTypeId,
          question: q,
        });
      }
    }
  }

  if (options?.shuffleQuestions && built.length > 1) {
    for (let i = built.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [built[i], built[j]] = [built[j], built[i]];
    }
  }

  return built;
}

export function evaluateFullTypeExam(
  items: readonly FullTypeExamItem[],
  answers: Readonly<Record<number, number | null>>,
  questionTimesMs: Readonly<Record<number, number>>,
  totalElapsedSecOverride?: number
): FullTypeExamSummary {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  let sumQuestionSec = 0;
  const byType = new Map<string, FullTypeExamTypeSummary>();

  items.forEach((item, idx) => {
    const picked = answers[idx];
    const sec = Math.max(0, Math.round((questionTimesMs[idx] ?? 0) / 1000));
    sumQuestionSec += sec;

    let bucket = byType.get(item.typeKey);
    if (!bucket) {
      bucket = {
        typeKey: item.typeKey,
        typeNumber: item.typeNumber,
        typeTitle: item.typeTitle,
        total: 0,
        correct: 0,
        wrong: 0,
        skipped: 0,
        totalTimeSec: 0,
      };
      byType.set(item.typeKey, bucket);
    }
    bucket.total += 1;
    bucket.totalTimeSec += sec;

    if (picked === null || picked === undefined) {
      skipped += 1;
      bucket.skipped += 1;
    } else if (picked === item.question.correctIndex) {
      correct += 1;
      bucket.correct += 1;
    } else {
      wrong += 1;
      bucket.wrong += 1;
    }
  });

  const total = items.length;
  const answered = correct + wrong;
  const netScore = Math.round((correct - wrong * 0.25) * 100) / 100;
  const accuracyPercent = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  const totalTimeSec =
    typeof totalElapsedSecOverride === 'number' && totalElapsedSecOverride >= 0
      ? Math.round(totalElapsedSecOverride)
      : sumQuestionSec;
  const avgTimePerQuestionSec =
    total > 0 ? Math.round((totalTimeSec / total) * 10) / 10 : 0;

  return {
    total,
    answered,
    correct,
    wrong,
    skipped,
    netScore,
    accuracyPercent,
    totalTimeSec,
    avgTimePerQuestionSec,
    typeBreakdown: Array.from(byType.values()),
  };
}

/** Formats elapsed stopwatch seconds into Bengali MM:SS or HH:MM:SS (never counts down). */
export function formatStopwatchBn(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (hrs > 0) {
    const hh = String(hrs).padStart(2, '0');
    return toBnDigits(`${hh}:${mm}:${ss}`);
  }
  return toBnDigits(`${mm}:${ss}`);
}
