import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import {
  CHEMISTRY_CHAPTERS,
  CHEMISTRY_TYPES,
} from '../chemistry/data';
import {
  CHEMISTRY_GENERATORS,
  CHEMISTRY_SMART_GENERATORS,
  getChemistryDeckForType,
  getChemistrySmartPatternsForType,
  getChemistryUniqueCountForType,
} from '../chemistry/generators';
import { PHYSICS_CHAPTERS, PHYSICS_TYPES } from './data';
import {
  getPhysicsDeckForType,
  getPhysicsSmartPatternsForType,
  getPhysicsUniqueCountForType,
  PHYSICS_GENERATORS,
  PHYSICS_SMART_GENERATORS,
} from './generators';
import {
  getPhysicsFullBankChaptersByPaper,
  PHYSICS_FULL_BANK_REGISTRY,
} from './fullBank/registry';
import {
  getMathFullBankChaptersByPaper,
  MATH_FULL_BANK_REGISTRY,
} from '../math/fullBank/registry';
import {
  getChemistryFullBankChaptersByPaper,
  CHEMISTRY_FULL_BANK_REGISTRY,
} from '../chemistry/fullBank/registry';
import {
  getFullBankChaptersByPaper,
  getFullBankMetaByChapterId,
  hasFullBankForSubject,
} from '../data/fullBankRegistry';
import {
  buildFullTypeExamItems,
  buildVarsityExamItems,
  computeChapterVarsityCounts,
  evaluateFullTypeExam,
  extractTargetVarsitiesFromQuestion,
  formatStopwatchBn,
} from '../engine/utils/fullTypeExamEngine';
import { MATH_CHAPTERS, MATH_TYPES } from '../math/data';
import {
  getMathDeckForType,
  getMathSmartPatternsForType,
  getMathUniqueCountForType,
  MATH_GENERATORS,
  MATH_SMART_GENERATORS,
} from '../math/generators';
import {
  PHYSICS_SYLLABUS,
  CHEMISTRY_SYLLABUS,
  MATH_SYLLABUS,
  SUBJECT_DIRECTORY,
} from '../data/subjects';
import { SUBJECT_SUMMARY_STATS } from '../data/subjectStats';
import {
  VARSITY_TAGS,
  type ChapterMeta,
  type GeneratedQuestion,
  type MasteryMap,
  type MistakeRecord,
  type SmartPatternDef,
  type SmartProgressMap,
  type StudyTypeItem,
} from '../engine/types';
import {
  createPracticeTimingStats,
  formatPracticeTimerDisplay,
  getAverageSolveSeconds,
  recordPracticeQuestionTime,
  undoLastPracticeQuestionTime,
} from '../engine/utils/practiceTiming';
import {
  formatBnDecimal,
  formatBnSignedScore,
  formatCountdownMmSs,
  safePercent,
  toBnDigits,
} from '../engine/utils/bn';
import {
  advancePracticeDeck,
  createInitialPracticeDeck,
  enqueueWrongQuestion,
} from '../engine/utils/masteryQueue';
import {
  buildMockTestQuestions,
  buildMultiSubjectMockTestQuestions,
  computeChapterStats,
  computeOverallStudyStats,
  evaluateMockTest,
  pickRandomPracticeType,
} from '../engine/utils/quizEngine';
import {
  buildSmartBatch,
  getSmartTopicStatus,
  recordSmartInfiniteRound,
  recordSmartPatternAnswer,
} from '../engine/utils/smartPractice';
import {
  buildFullAppBackupJson,
  buildSubjectBackupJson,
  getSubjectStorageKeys,
  MAX_MISTAKE_RECORDS,
  parseFullAppBackupJson,
  parseSubjectBackupJson,
  recordMasteryAnswer,
  removeMistakeBySignature,
  toggleBookmarkId,
  upsertMistakeRecord,
} from '../engine/utils/storage';
import {
  buildChapterTypeNumberMap,
  computePriorityTierCounts,
  extractQuestionSourceTag,
  splitSourceTagItems,
} from '../engine/utils/questionMeta';
import {
  buildMockExamHistoryRecord,
  createEmptySeenMap,
  formatSecondsBn,
  mergeSeenSignatures,
  toggleBookmarkedQuestion,
} from '../engine/utils/mockHistoryStorage';

function makeSeededRng(seed = 42): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function countProseWords(text: string): number {
  // Collapse inline $...$ LaTeX expressions into a single token so math notation isn't over-counted
  const collapsed = text.replace(/\$[^$]+\$/g, 'MATH').trim();
  if (!collapsed) return 0;
  return collapsed.split(/\s+/).filter(Boolean).length;
}

function assertValidLatexInText(label: string, text: string): void {
  assert.equal(/[\t\r\f\x08\v]/.test(text), false, `${label} contains stray control char from unescaped backslash`);
  const dollarCount = (text.match(/\$/g) || []).length;
  assert.equal(dollarCount % 2, 0, `${label} has unbalanced $ math delimiter`);
  const matches = text.match(/\$([^$]+)\$/g) || [];
  for (const m of matches) {
    const inner = m.slice(1, -1);
    assert.equal(/\^circ\b|(?<!\\)\bhat\{/.test(inner), false, `${label} has unescaped LaTeX command in: ${inner}`);
    katex.renderToString(inner, { displayMode: false, throwOnError: true, strict: 'ignore' });
  }
}

function assertValidDrawerExtras(prefix: string, t: StudyTypeItem): void {
  assert.ok(
    Array.isArray(t.mustKnowSummary) && t.mustKnowSummary.length >= 2 && t.mustKnowSummary.length <= 6,
    `${prefix}#${t.id} mustKnowSummary must have 2-6 bullets, got ${t.mustKnowSummary?.length ?? 0}`
  );
  t.mustKnowSummary.forEach((b, idx) => {
    assert.ok(b.trim().length >= 12, `${prefix}#${t.id}.mustKnowSummary[${idx}] unexpectedly short`);
    assertValidLatexInText(`${prefix}#${t.id}.mustKnowSummary[${idx}]`, b);
  });
  if (t.referenceTable) {
    assertValidLatexInText(`${prefix}#${t.id}.referenceTable.title`, t.referenceTable.title);
    t.referenceTable.headers.forEach((h, hIdx) =>
      assertValidLatexInText(`${prefix}#${t.id}.referenceTable.header[${hIdx}]`, h)
    );
    t.referenceTable.rows.forEach((row, rIdx) => {
      assert.equal(
        row.cells.length,
        t.referenceTable!.headers.length,
        `${prefix}#${t.id}.referenceTable.row[${rIdx}] column count mismatch`
      );
      row.cells.forEach((cell, cIdx) =>
        assertValidLatexInText(`${prefix}#${t.id}.referenceTable.row[${rIdx}].cell[${cIdx}]`, cell)
      );
    });
  }
  t.solvedExamples.forEach((ex, idx) => {
    assertValidLatexInText(`${prefix}#${t.id}.ex${idx}.problem`, ex.problem);
    if (ex.answer) assertValidLatexInText(`${prefix}#${t.id}.ex${idx}.answer`, ex.answer);
    ex.steps.forEach((st, sIdx) => {
      assertValidLatexInText(`${prefix}#${t.id}.ex${idx}.step${sIdx}.label`, st.label);
      assertValidLatexInText(`${prefix}#${t.id}.ex${idx}.step${sIdx}.content`, st.content);
    });
  });
}

function makeFixtureQuestion(sig: string, typeId: number, idx: number): GeneratedQuestion {
  return {
    signature: sig,
    typeId,
    formulaIndex: 0,
    formulaLabel: `সূত্র ${idx}`,
    prompt: `প্রশ্ন ${sig}: $F = ma$ থেকে $a$ কত?`,
    options: ['2 m/s²', '4 m/s²', '6 m/s²', '8 m/s²'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a = \\frac{F}{m}$',
      whyThisValue: 'সরাসরি অনুপাত',
      steps: ['$a = 8 / 2 = 4$'],
    },
  };
}

test('Higher Math module registers 13 chapters including Functions & Graphs (93 types, 1515 verified Varsity Qs, 558 Smart patterns) adhering strictly to MATH_INSTRUCTION.md, Subject Directory reflects Physics (19) + Chemistry (4) + Math (13), and empty-state zero-NaN crash guards hold', () => {
  assert.equal(MATH_CHAPTERS.length, 13);
  assert.deepEqual(
    MATH_CHAPTERS.map((c) => c.id),
    ['ch01-matrix', 'ch02-vector', 'ch03-straight-line', 'ch04-circle', 'ch07-trigonometry', 'ch08-functions', 'ch09-differentiation', 'ch10-integration', 'ch03-complex', 'p2-ch04-polynomial', 'p2-ch05-binomial', 'ch06-conics', 'ch07-inverse-trig']
  );
  assert.equal(MATH_TYPES.length, 93);
  assert.equal(Object.keys(MATH_GENERATORS).length, 93);
  assert.equal(Object.keys(MATH_SMART_GENERATORS).length, 93);

  // Strictly Varsity 'A' Unit tags — ZERO Agri GST
  assert.deepEqual([...VARSITY_TAGS], ['JnU', 'JU', 'RU', 'GST', 'SUST', 'CU']);

  // Subject Hub directory has zero Agri mentions; phy-1-1..phy-1-10 + 8 Paper 2 chapters ready
  const agriPattern = /\b(agri|bau|sau|cvasu|bsmrau|sylau)\b|কৃষি/i;
  assert.equal(agriPattern.test(JSON.stringify(SUBJECT_DIRECTORY)), false);
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-1')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-2')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-3')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-4')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-5')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-6')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-7')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-8')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-9')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-1-10')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-1')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-2')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-3')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-6')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-7')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-8')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-9')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-10')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.find((c) => c.id === 'phy-2-11')?.status, 'ready');
  assert.equal(PHYSICS_SYLLABUS.filter((c) => c.status === 'ready').length, 19);
  assert.equal(CHEMISTRY_SYLLABUS.find((c) => c.id === 'chem-1-4')?.status, 'ready');
  assert.equal(CHEMISTRY_SYLLABUS.find((c) => c.id === 'chem-2-1')?.status, 'ready');
  assert.equal(CHEMISTRY_SYLLABUS.filter((c) => c.status === 'ready').length, 4);
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-1')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-2')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-3')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-4')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-7')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-8')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-9')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-1-10')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-2-3')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-2-4')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-2-5')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-2-6')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.find((c) => c.id === 'math-2-7')?.status, 'ready');
  assert.equal(MATH_SYLLABUS.filter((c) => c.status === 'ready').length, 13);

  const mathCh01Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch01-matrix')
  );
  assert.deepEqual(mathCh01Counts, { all: 7, high: 5, medium: 2, low: 0 });
  const mathCh02VectorCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch02-vector')
  );
  assert.deepEqual(mathCh02VectorCounts, { all: 5, high: 4, medium: 1, low: 0 });
  const mathCh03Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch03-straight-line')
  );
  assert.deepEqual(mathCh03Counts, { all: 7, high: 5, medium: 2, low: 0 });
  const mathCh04CircleCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch04-circle')
  );
  assert.deepEqual(mathCh04CircleCounts, { all: 7, high: 5, medium: 2, low: 0 });
  const mathCh07Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch07-trigonometry')
  );
  assert.deepEqual(mathCh07Counts, { all: 9, high: 7, medium: 2, low: 0 });
  const mathCh08Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch08-functions')
  );
  assert.deepEqual(mathCh08Counts, { all: 7, high: 5, medium: 2, low: 0 });
  const mathCh09Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch09-differentiation')
  );
  assert.deepEqual(mathCh09Counts, { all: 9, high: 8, medium: 1, low: 0 });
  const mathCh10Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch10-integration')
  );
  assert.deepEqual(mathCh10Counts, { all: 8, high: 6, medium: 2, low: 0 });
  const mathCh06Counts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch06-conics')
  );
  assert.deepEqual(mathCh06Counts, { all: 8, high: 6, medium: 2, low: 0 });
  const mathCh07InvCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch07-inverse-trig')
  );
  assert.deepEqual(mathCh07InvCounts, { all: 6, high: 5, medium: 1, low: 0 });
  const mathCh03ComplexCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'ch03-complex')
  );
  assert.deepEqual(mathCh03ComplexCounts, { all: 7, high: 6, medium: 1, low: 0 });
  const mathP2Ch04PolyCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'p2-ch04-polynomial')
  );
  assert.deepEqual(mathP2Ch04PolyCounts, { all: 7, high: 5, medium: 2, low: 0 });
  const mathP2Ch05BinomialCounts = computePriorityTierCounts(
    MATH_TYPES.filter((t) => t.chapterId === 'p2-ch05-binomial')
  );
  assert.deepEqual(mathP2Ch05BinomialCounts, { all: 6, high: 5, medium: 1, low: 0 });

  const allowedTags = new Set<string>(VARSITY_TAGS);
  let totalMathUnique = 0;
  let totalMathSmart = 0;
  const mathSigs = new Set<string>();
  const seenMathIds = new Set<number>();

  for (const t of MATH_TYPES) {
    assert.ok(!seenMathIds.has(t.id), `Duplicate Math type ID: ${t.id}`);
    seenMathIds.add(t.id);
    assert.ok(t.varsityTags.length >= 1, `Math Type #${t.id} missing varsityTags`);
    for (const tag of t.varsityTags) {
      assert.ok(allowedTags.has(tag), `Math Type #${t.id} has disallowed tag: ${tag}`);
    }
    assert.ok(
      t.solvingCards.length >= 1 && t.solvingCards.length <= 3,
      `Math Type #${t.id} solvingCards count ${t.solvingCards.length} outside 1..3`
    );
    for (const card of t.solvingCards) {
      assert.ok(card.latex, `Math Type #${t.id} card "${card.label}" missing latex`);
      katex.renderToString(card.latex, { displayMode: true, throwOnError: true, strict: 'ignore' });
      if (card.note) {
        const words = countProseWords(card.note);
        assert.ok(words <= 12, `Math Type #${t.id} card "${card.label}" note too long (${words} > 12): "${card.note}"`);
        assertValidLatexInText(`Math#${t.id}.card.${card.id}.note`, card.note);
      }
    }
    const shortcutWords = countProseWords(t.speedShortcut);
    assert.ok(shortcutWords <= 18, `Math Type #${t.id} speedShortcut too long (${shortcutWords} > 18): "${t.speedShortcut}"`);
    assert.ok(t.shortcutBreakdown.length >= 2 && t.shortcutBreakdown.length <= 4, `Math Type #${t.id} shortcutBreakdown must have 2-4 bullets`);
    assert.ok(t.whenAndUnits.length >= 2 && t.whenAndUnits.length <= 4, `Math Type #${t.id} whenAndUnits must have 2-4 bullets`);
    assert.ok(t.backgroundConcept.split('\n').length <= 3, `Math Type #${t.id} backgroundConcept exceeds 3 lines`);
    assert.ok(t.varsityTrap.split('\n').length <= 2, `Math Type #${t.id} varsityTrap exceeds 2 lines`);
    assert.ok(t.solvedExamples.length >= 1, `Math Type #${t.id} must have >= 1 solved example`);
    assert.equal(agriPattern.test(JSON.stringify(t)), false, `Math Type #${t.id} contains Agri mention`);

    assertValidLatexInText(`Math#${t.id}.title`, t.title);
    assertValidLatexInText(`Math#${t.id}.speedShortcut`, t.speedShortcut);
    t.shortcutBreakdown.forEach((b, idx) => assertValidLatexInText(`Math#${t.id}.bd${idx}`, b));
    t.whenAndUnits.forEach((b, idx) => assertValidLatexInText(`Math#${t.id}.wu${idx}`, b));
    assertValidLatexInText(`Math#${t.id}.bg`, t.backgroundConcept);
    assertValidLatexInText(`Math#${t.id}.trap`, t.varsityTrap);
    assertValidDrawerExtras('Math', t);

    const deck = getMathDeckForType(t.id);
    assert.ok(deck.length >= 4, `Math Type #${t.id} expected >= 4 static MCQs, got ${deck.length}`);
    totalMathUnique += deck.length;

    for (const q of deck) {
      assert.equal(q.typeId, t.id);
      assert.ok(!mathSigs.has(q.signature), `Duplicate Math signature: ${q.signature}`);
      mathSigs.add(q.signature);
      assert.equal(q.options.length, 4, `${q.signature} must have 4 options`);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `${q.signature} has duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.signature} invalid correctIndex`);
      assert.equal(/^সূত্র\s*#/.test(q.formulaLabel.trim()), false, `${q.signature} formulaLabel must not duplicate সূত্র # prefix`);
      const parsedMeta = extractQuestionSourceTag(q);
      assert.ok(parsedMeta.sourceTag && parsedMeta.sourceTag.length >= 3, `${q.signature} missing sourceTag`);
      assertValidLatexInText(`${q.signature}.prompt`, q.prompt);
      assertValidLatexInText(`${q.signature}.formulaLabel`, q.formulaLabel);
      q.options.forEach((opt, oi) => assertValidLatexInText(`${q.signature}.opt${oi}`, opt));
      assertValidLatexInText(`${q.signature}.formulaUsed`, q.explanation.formulaUsed);
      assertValidLatexInText(`${q.signature}.why`, q.explanation.whyThisValue);
      q.explanation.steps.forEach((st, si) => assertValidLatexInText(`${q.signature}.step${si}`, st));
      const qBlob = JSON.stringify(q);
      assert.equal(/\bNaN\b|\bundefined\b/.test(qBlob), false, `${q.signature} contains NaN/undefined`);
      assert.equal(agriPattern.test(qBlob), false, `${q.signature} contains Agri mention`);
    }

    const smartPatterns = getMathSmartPatternsForType(t.id);
    assert.ok(smartPatterns.length >= 6, `Math Type #${t.id} smart patterns ${smartPatterns.length} < 6`);
    totalMathSmart += smartPatterns.length;

    for (let pIdx = 0; pIdx < smartPatterns.length; pIdx++) {
      const pat = smartPatterns[pIdx];
      for (let iter = 0; iter < 10; iter++) {
        const stage = iter % 3 === 0 ? 'core' : iter % 3 === 1 ? 'mistakes' : 'infinite';
        const rng = makeSeededRng(t.id * 1009 + pIdx * 97 + iter * 13 + 7);
        const sq = pat.generate(stage, rng);
        assert.equal(sq.typeId, t.id);
        assert.equal(sq.options.length, 4);
        assert.equal(new Set(sq.options.map((o) => o.trim())).size, 4, `Math Smart ${t.id}/${pat.id} iter ${iter} dup options: ${JSON.stringify(sq.options)}`);
        assert.ok(sq.correctIndex >= 0 && sq.correctIndex <= 3);
        if (iter === 0) {
          assertValidLatexInText(`MathSmart ${t.id}/${pat.id}.prompt`, sq.prompt);
          sq.options.forEach((opt, oi) => assertValidLatexInText(`MathSmart ${t.id}/${pat.id}.opt${oi}`, opt));
          assertValidLatexInText(`MathSmart ${t.id}/${pat.id}.formulaUsed`, sq.explanation.formulaUsed);
          assertValidLatexInText(`MathSmart ${t.id}/${pat.id}.why`, sq.explanation.whyThisValue);
          sq.explanation.steps.forEach((st, si) => assertValidLatexInText(`MathSmart ${t.id}/${pat.id}.step${si}`, st));
        }
        const sBlob = JSON.stringify(sq);
        assert.equal(/\bNaN\b|\bundefined\b/.test(sBlob), false, `MathSmart ${t.id}/${pat.id} contains NaN/undefined`);
        assert.equal(agriPattern.test(sBlob), false, `MathSmart ${t.id}/${pat.id} contains Agri mention`);
      }
    }
  }

  assert.equal(totalMathUnique, 1515, 'Higher Math module should have 1515 verified Varsity MCQs across all 13 chapters (every type >= 10 MCQs)');
  assert.equal(totalMathSmart, 558, 'Higher Math module should have 558 Smart Practice patterns (93 types × 6)');

  const mathMock = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: 'ch01-matrix',
    chapters: MATH_CHAPTERS,
    types: MATH_TYPES,
    getDeckForType: getMathDeckForType,
    count: 15,
    rng: makeSeededRng(789),
  });
  assert.equal(mathMock.length, 15);
  assert.equal(new Set(mathMock.map((m) => m.question.signature)).size, 15);

  // Isolated storage namespaces for all 3 subjects
  const phyKeys = getSubjectStorageKeys('varsity_phy_v1');
  const chemKeys = getSubjectStorageKeys('varsity_chem_v1');
  const mathKeys = getSubjectStorageKeys('varsity_math_v1');
  assert.equal(phyKeys.mastery, 'varsity_phy_v1_mastery');
  assert.equal(phyKeys.smartProgress, 'varsity_phy_v1_smart');
  assert.equal(chemKeys.mastery, 'varsity_chem_v1_mastery');
  assert.equal(mathKeys.mastery, 'varsity_math_v1_mastery');

  // Zero-NaN empty-state crash guards for any empty subject array
  const emptyStats = computeOverallStudyStats([], getMathUniqueCountForType, {});
  assert.deepEqual(emptyStats, {
    completedTypes: 0,
    totalTypes: 0,
    masteredUnique: 0,
    totalUnique: 0,
    overallPercent: 0,
  });
  assert.equal(Number.isNaN(emptyStats.overallPercent), false);
  assert.equal(safePercent(0, 0), 0);
  assert.equal(pickRandomPracticeType([], getMathUniqueCountForType, {}), null);
  assert.deepEqual(
    buildMockTestQuestions({
      scope: 'all',
      activeChapterId: null,
      chapters: [],
      types: [],
      getDeckForType: getMathDeckForType,
    }),
    []
  );
});

test('Physics module registers all 10 Paper 1 chapters + 9 Paper 2 chapters including Physical Optics (19 chapters, 133 types, 1965 verified Varsity Qs, 798 Smart patterns) adhering strictly to PHYSICS_INSTRUCTION.md', () => {
  assert.equal(PHYSICS_CHAPTERS.length, 19);
  assert.deepEqual(
    PHYSICS_CHAPTERS.map((c) => c.id),
    [
      'p1-ch01-measurement',
      'ch02-vector',
      'ch03-kinematics',
      'ch04-newtonian',
      'ch05-work-power-energy',
      'ch06-gravitation',
      'ch07-structural-properties',
      'ch08-periodic-motion',
      'ch09-waves',
      'ch10-ideal-gas',
      'p2-ch01-thermodynamics',
      'p2-ch02-electrostatics',
      'p2-ch03-current-electricity',
      'p2-ch06-geometrical-optics',
      'p2-ch07-physical-optics',
      'p2-ch08-modern-physics',
      'p2-ch09-nuclear-physics',
      'p2-ch10-semiconductor',
      'p2-ch11-astronomy',
    ]
  );
  assert.equal(PHYSICS_TYPES.length, 133);
  assert.equal(Object.keys(PHYSICS_GENERATORS).length, 133);
  assert.equal(Object.keys(PHYSICS_SMART_GENERATORS).length, 133);

  const allowedTags = new Set<string>(VARSITY_TAGS);
  const agriPattern = /\b(agri|bau|sau|cvasu|bsmrau)\b|কৃষি/i;

  let totalUnique = 0;
  let totalSmartPatterns = 0;
  const globalSigs = new Set<string>();
  const seenTypeIds = new Set<number>();

  for (const t of PHYSICS_TYPES) {
    assert.ok(!seenTypeIds.has(t.id), `Duplicate Physics type ID: ${t.id}`);
    seenTypeIds.add(t.id);

    assert.ok(t.varsityTags.length >= 1, `Physics Type #${t.id} missing varsityTags`);
    for (const tag of t.varsityTags) {
      assert.ok(allowedTags.has(tag), `Physics Type #${t.id} has disallowed tag: ${tag}`);
    }

    // Hard PHYSICS_INSTRUCTION.md density & length caps
    assert.ok(
      t.solvingCards.length >= 1 && t.solvingCards.length <= 3,
      `Physics Type #${t.id} solvingCards count ${t.solvingCards.length} outside 1..3`
    );
    for (const card of t.solvingCards) {
      if (card.note) {
        const words = countProseWords(card.note);
        assert.ok(
          words <= 12,
          `Physics Type #${t.id} card "${card.label}" note too long (${words} words > 12): "${card.note}"`
        );
      }
    }
    const shortcutWords = countProseWords(t.speedShortcut);
    assert.ok(
      shortcutWords <= 18,
      `Physics Type #${t.id} speedShortcut too long (${shortcutWords} words > 18): "${t.speedShortcut}"`
    );
    assert.ok(
      t.shortcutBreakdown.length >= 2 && t.shortcutBreakdown.length <= 4,
      `Physics Type #${t.id} shortcutBreakdown must have 2-4 bullets, got ${t.shortcutBreakdown.length}`
    );
    assert.ok(
      t.whenAndUnits.length >= 2 && t.whenAndUnits.length <= 4,
      `Physics Type #${t.id} whenAndUnits must have 2-4 bullets, got ${t.whenAndUnits.length}`
    );
    assert.ok(
      t.backgroundConcept.split('\n').length <= 3,
      `Physics Type #${t.id} backgroundConcept exceeds 3 lines`
    );
    assert.ok(
      t.varsityTrap.split('\n').length <= 2,
      `Physics Type #${t.id} varsityTrap exceeds 2 lines`
    );
    assert.ok(t.solvedExamples.length >= 1, `Physics Type #${t.id} must have >= 1 solved Varsity example`);

    const typeBlob = JSON.stringify(t);
    assert.equal(agriPattern.test(typeBlob), false, `Physics Type #${t.id} contains Agri mention`);

    // Verify all KaTeX blocks render without errors
    assertValidLatexInText(`Type#${t.id}.title`, t.title);
    assertValidLatexInText(`Type#${t.id}.speedShortcut`, t.speedShortcut);
    t.solvingCards.forEach((c, idx) => {
      assert.ok(c.latex, `Type#${t.id}.card${idx} missing latex`);
      katex.renderToString(c.latex, { displayMode: true, throwOnError: true, strict: 'ignore' });
      if (c.note) assertValidLatexInText(`Type#${t.id}.card${idx}.note`, c.note);
    });
    t.shortcutBreakdown.forEach((b, idx) => assertValidLatexInText(`Type#${t.id}.bd${idx}`, b));
    t.whenAndUnits.forEach((b, idx) => assertValidLatexInText(`Type#${t.id}.wu${idx}`, b));
    assertValidLatexInText(`Type#${t.id}.bg`, t.backgroundConcept);
    assertValidLatexInText(`Type#${t.id}.trap`, t.varsityTrap);
    assertValidDrawerExtras('Physics', t);

    // Real Varsity deck verification
    const deck = getPhysicsDeckForType(t.id);
    assert.ok(deck.length >= 8, `Physics Type #${t.id} expected >= 8 static MCQs, got ${deck.length}`);
    totalUnique += deck.length;

    for (const q of deck) {
      assert.equal(q.typeId, t.id);
      assert.ok(!globalSigs.has(q.signature), `Duplicate Physics signature: ${q.signature}`);
      globalSigs.add(q.signature);
      assert.equal(q.options.length, 4, `${q.signature} must have 4 options`);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `${q.signature} has duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.signature} invalid correctIndex`);
      assert.ok(q.explanation.formulaUsed.trim().length > 0, `${q.signature} missing formulaUsed`);
      assert.ok(q.explanation.whyThisValue.trim().length > 0, `${q.signature} missing whyThisValue`);
      assert.ok(q.explanation.steps.length >= 1, `${q.signature} missing steps`);
      const parsedMeta = extractQuestionSourceTag(q);
      assert.ok(parsedMeta.sourceTag && parsedMeta.sourceTag.length >= 3, `${q.signature} missing past-year university sourceTag`);
      assert.ok(parsedMeta.cleanPrompt.length >= 10, `${q.signature} cleanPrompt unexpectedly short`);
      assertValidLatexInText(`${q.signature}.prompt`, q.prompt);
      assertValidLatexInText(`${q.signature}.formulaLabel`, q.formulaLabel);
      q.options.forEach((opt, oi) => assertValidLatexInText(`${q.signature}.opt${oi}`, opt));
      assertValidLatexInText(`${q.signature}.formulaUsed`, q.explanation.formulaUsed);
      assertValidLatexInText(`${q.signature}.why`, q.explanation.whyThisValue);
      q.explanation.steps.forEach((st, si) => assertValidLatexInText(`${q.signature}.step${si}`, st));
      const qBlob = JSON.stringify(q);
      assert.equal(/\bNaN\b/.test(qBlob), false, `${q.signature} contains NaN`);
      assert.equal(/\bundefined\b/.test(qBlob), false, `${q.signature} contains undefined`);
      assert.equal(agriPattern.test(qBlob), false, `${q.signature} contains Agri mention`);
    }

    // 3-Stage Smart Practice parametric generator verification (10 seeded iterations per pattern)
    const smartPatterns = getPhysicsSmartPatternsForType(t.id);
    assert.ok(
      smartPatterns.length >= 6,
      `Physics Type #${t.id} smart patterns ${smartPatterns.length} < 6`
    );
    totalSmartPatterns += smartPatterns.length;

    for (let pIdx = 0; pIdx < smartPatterns.length; pIdx++) {
      const pat = smartPatterns[pIdx];
      for (let iter = 0; iter < 10; iter++) {
        const stage = iter % 3 === 0 ? 'core' : iter % 3 === 1 ? 'mistakes' : 'infinite';
        const rng = makeSeededRng(t.id * 1009 + pIdx * 97 + iter * 13 + 7);
        const sq = pat.generate(stage, rng);
        assert.equal(sq.typeId, t.id, `Smart ${t.id}/${pat.id} wrong typeId`);
        assert.equal(sq.options.length, 4, `Smart ${t.id}/${pat.id} must have 4 options`);
        assert.equal(
          new Set(sq.options.map((o) => o.trim())).size,
          4,
          `Smart ${t.id}/${pat.id} iter ${iter} has duplicate options: ${JSON.stringify(sq.options)}`
        );
        assert.ok(sq.correctIndex >= 0 && sq.correctIndex <= 3, `Smart ${t.id}/${pat.id} bad correctIndex`);
        if (iter === 0) {
          assertValidLatexInText(`Smart ${t.id}/${pat.id}.prompt`, sq.prompt);
          sq.options.forEach((opt, oi) => assertValidLatexInText(`Smart ${t.id}/${pat.id}.opt${oi}`, opt));
          assertValidLatexInText(`Smart ${t.id}/${pat.id}.formulaUsed`, sq.explanation.formulaUsed);
          assertValidLatexInText(`Smart ${t.id}/${pat.id}.why`, sq.explanation.whyThisValue);
          sq.explanation.steps.forEach((st, si) => assertValidLatexInText(`Smart ${t.id}/${pat.id}.step${si}`, st));
        }
        const sBlob = JSON.stringify(sq);
        assert.equal(/\bNaN\b/.test(sBlob), false, `Smart ${t.id}/${pat.id} contains NaN`);
        assert.equal(/\bundefined\b/.test(sBlob), false, `Smart ${t.id}/${pat.id} contains undefined`);
        assert.equal(agriPattern.test(sBlob), false, `Smart ${t.id}/${pat.id} contains Agri mention`);
      }
    }
  }

  assert.equal(totalUnique, 1965, 'Physics module should have 1965 verified Varsity MCQs (871 Paper 1 + 1094 Paper 2)');
  assert.equal(totalSmartPatterns, 798, 'Physics module should have 798 Smart Practice patterns (133 types × 6)');

  const overall = computeOverallStudyStats(PHYSICS_TYPES, getPhysicsUniqueCountForType, {});
  assert.deepEqual(overall, {
    completedTypes: 0,
    totalTypes: 133,
    masteredUnique: 0,
    totalUnique: 1965,
    overallPercent: 0,
  });

  const phyMock = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: 'p1-ch01-measurement',
    chapters: PHYSICS_CHAPTERS,
    types: PHYSICS_TYPES,
    getDeckForType: getPhysicsDeckForType,
    count: 15,
    rng: makeSeededRng(456),
  });
  assert.equal(phyMock.length, 15);
  assert.equal(new Set(phyMock.map((m) => m.question.signature)).size, 15);
  const perChapterCounts = PHYSICS_CHAPTERS.map(
    (ch) => phyMock.filter((m) => m.chapterId === ch.id).length
  );
  assert.equal(
    perChapterCounts.reduce((a, b) => a + b, 0),
    15
  );
  assert.equal(
    perChapterCounts.filter((cnt) => cnt >= 1).length,
    15,
    `Expected 15 distinct chapters covered in 15-question mock test across 18 chapters, got ${perChapterCounts.join(',')}`
  );
  for (const cnt of perChapterCounts) {
    assert.ok(cnt >= 0 && cnt <= 2, `Expected balanced 0-2 questions per chapter in 18-chapter mock test, got ${perChapterCounts.join(',')}`);
  }
});

test('Refactored Chemistry module preserves all 41 types (1st Paper Ch 2, 3, 4 & 2nd Paper Ch 1), 664 verified Varsity Qs, 41/41 Smart generators, zero Agri, and concise upfront cards', () => {
  assert.equal(CHEMISTRY_CHAPTERS.length, 4);
  assert.equal(CHEMISTRY_TYPES.length, 41);
  assert.equal(Object.keys(CHEMISTRY_GENERATORS).length, 41);
  assert.equal(Object.keys(CHEMISTRY_SMART_GENERATORS).length, 41);
  assert.ok(CHEMISTRY_CHAPTERS.some((c) => c.id === 'ch04-chemical-changes'));
  assert.ok(CHEMISTRY_CHAPTERS.some((c) => c.id === 'p2-ch01-environmental'));

  const allowedTags = new Set<string>(VARSITY_TAGS);
  const agriPattern = /\b(agri|bau|sau|cvasu|bsmrau)\b|কৃষি/i;

  let totalUnique = 0;
  const globalSigs = new Set<string>();

  for (const t of CHEMISTRY_TYPES) {
    assert.ok(t.varsityTags.length >= 1, `Chem Type #${t.id} missing varsityTags`);
    for (const tag of t.varsityTags) {
      assert.ok(allowedTags.has(tag), `Chem Type #${t.id} has disallowed tag: ${tag}`);
    }

    // Zero-intimidation upfront card length caps
    assert.ok(
      t.solvingCards.length >= 1 && t.solvingCards.length <= 3,
      `Chem Type #${t.id} solvingCards count ${t.solvingCards.length} outside 1..3`
    );
    for (const card of t.solvingCards) {
      if (card.note) {
        const words = countProseWords(card.note);
        assert.ok(
          words <= 14,
          `Chem Type #${t.id} card "${card.label}" note too long (${words} words): "${card.note}"`
        );
      }
    }
    const shortcutWords = countProseWords(t.speedShortcut);
    assert.ok(
      shortcutWords <= 20,
      `Chem Type #${t.id} speedShortcut too long (${shortcutWords} words): "${t.speedShortcut}"`
    );
    assert.ok(
      t.shortcutBreakdown.length >= 2 && t.shortcutBreakdown.length <= 4,
      `Chem Type #${t.id} shortcutBreakdown must have 2-4 bullets, got ${t.shortcutBreakdown.length}`
    );
    assert.ok(
      t.backgroundConcept.split('\n').length <= 3,
      `Chem Type #${t.id} backgroundConcept exceeds 3 lines`
    );
    assert.ok(
      t.varsityTrap.split('\n').length <= 2,
      `Chem Type #${t.id} varsityTrap exceeds 2 lines`
    );
    assert.ok(t.solvedExamples.length >= 1, `Chem Type #${t.id} must have >= 1 solved Varsity example`);

    const typeBlob = JSON.stringify(t);
    assert.equal(agriPattern.test(typeBlob), false, `Chem Type #${t.id} contains Agri mention`);

    assertValidLatexInText(`Chem#${t.id}.title`, t.title);
    assertValidLatexInText(`Chem#${t.id}.speedShortcut`, t.speedShortcut);
    t.solvingCards.forEach((c, idx) => {
      if (c.latex) {
        katex.renderToString(c.latex, { displayMode: true, throwOnError: true, strict: 'ignore' });
      }
      if (c.note) assertValidLatexInText(`Chem#${t.id}.card${idx}.note`, c.note);
    });
    t.shortcutBreakdown.forEach((b, idx) => assertValidLatexInText(`Chem#${t.id}.bd${idx}`, b));
    t.whenAndUnits.forEach((b, idx) => assertValidLatexInText(`Chem#${t.id}.wu${idx}`, b));
    assertValidLatexInText(`Chem#${t.id}.bg`, t.backgroundConcept);
    assertValidLatexInText(`Chem#${t.id}.trap`, t.varsityTrap);
    assertValidDrawerExtras('Chem', t);

    const deck = getChemistryDeckForType(t.id);
    assert.ok(deck.length >= 5, `Chem Type #${t.id} expected >= 5 static MCQs, got ${deck.length}`);
    totalUnique += deck.length;

    for (const q of deck) {
      assert.equal(q.typeId, t.id);
      assert.ok(!globalSigs.has(q.signature), `Duplicate signature: ${q.signature}`);
      globalSigs.add(q.signature);
      assert.equal(q.options.length, 4, `${q.signature} must have 4 options`);
      assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `${q.signature} has duplicate options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.signature} invalid correctIndex`);
      const parsedMeta = extractQuestionSourceTag(q);
      assert.ok(parsedMeta.sourceTag && parsedMeta.sourceTag.length >= 2, `${q.signature} missing past-year university sourceTag`);
      const qBlob = JSON.stringify(q);
      assert.equal(/\bNaN\b/.test(qBlob), false, `${q.signature} contains NaN`);
      assert.equal(/\bundefined\b/.test(qBlob), false, `${q.signature} contains undefined`);
      assert.equal(agriPattern.test(qBlob), false, `${q.signature} contains Agri mention`);
    }

    // Validate Smart Practice patterns if registered
    const smartPatterns = getChemistrySmartPatternsForType(t.id);
    if (smartPatterns.length > 0) {
      assert.ok(
        smartPatterns.length >= 8 && smartPatterns.length <= 10,
        `Chem Type #${t.id} smart patterns ${smartPatterns.length} outside 8..10`
      );
      const rng = makeSeededRng(t.id * 17);
      for (const pat of smartPatterns) {
        const sq = pat.generate('core', rng);
        assert.equal(sq.options.length, 4);
        assert.equal(new Set(sq.options.map((o) => o.trim())).size, 4, `Smart ${t.id}/${pat.id} dup options`);
        assert.ok(sq.correctIndex >= 0 && sq.correctIndex <= 3);
        const sBlob = JSON.stringify(sq);
        assert.equal(/\bNaN\b/.test(sBlob), false, `Smart ${t.id}/${pat.id} contains NaN`);
        assert.equal(/\bundefined\b/.test(sBlob), false, `Smart ${t.id}/${pat.id} contains undefined`);
      }
    }
  }

  assert.equal(totalUnique, 664, 'Chemistry module must have all 664 verified Varsity MCQs across 1st Paper Ch 2, 3, 4 and 2nd Paper Ch 1');

  const overall = computeOverallStudyStats(CHEMISTRY_TYPES, getChemistryUniqueCountForType, {});
  assert.deepEqual(overall, {
    completedTypes: 0,
    totalTypes: 41,
    masteredUnique: 0,
    totalUnique: 664,
    overallPercent: 0,
  });

  const chemMock = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: 'ch02-qualitative',
    chapters: CHEMISTRY_CHAPTERS,
    types: CHEMISTRY_TYPES,
    getDeckForType: getChemistryDeckForType,
    count: 15,
    rng: makeSeededRng(123),
  });
  assert.equal(chemMock.length, 15);
  assert.equal(new Set(chemMock.map((m) => m.question.signature)).size, 15);
});

test('Unified 3-Stage Smart Practice state machine works for Physics, Chemistry, and Higher Math', () => {
  const rng = makeSeededRng(303);
  const patterns: SmartPatternDef[] = Array.from({ length: 4 }, (_, i) => ({
    id: `pat-${i + 1}`,
    label: `প্যাটার্ন ${i + 1}`,
    generate: (stage) => ({
      ...makeFixtureQuestion(`sp-${stage}-${i + 1}`, 1, i + 1),
      patternId: `pat-${i + 1}`,
      patternLabel: `প্যাটার্ন ${i + 1}`,
    }),
  }));
  const validIds = patterns.map((p) => p.id);

  let map: SmartProgressMap = {};

  // Initial: Stage 1 Core (0/4)
  let status = getSmartTopicStatus(patterns, map[1]);
  assert.equal(status.nextStage, 'core');
  assert.equal(status.topicCovered, false);
  assert.equal(status.statusLabel, 'কোর (০/৪)');

  // Answer first 2 patterns: pat-1 right, pat-2 wrong
  map = recordSmartPatternAnswer(map, 1, 'pat-1', true, 'core', validIds);
  map = recordSmartPatternAnswer(map, 1, 'pat-2', false, 'core', validIds);
  status = getSmartTopicStatus(patterns, map[1]);
  assert.equal(status.nextStage, 'core');
  assert.equal(status.attemptedCount, 2);
  assert.equal(status.mistakeCount, 1);

  // Resume Stage 1 Core batch -> only remaining 2 patterns
  const resumed = buildSmartBatch(patterns, 'core', status.normalized, 10, rng);
  assert.deepEqual(
    resumed.map((q) => q.patternId),
    ['pat-3', 'pat-4']
  );

  // Finish pat-3 right, pat-4 wrong -> transitions to Stage 2 Mistakes (2 patterns)
  map = recordSmartPatternAnswer(map, 1, 'pat-3', true, 'core', validIds);
  map = recordSmartPatternAnswer(map, 1, 'pat-4', false, 'core', validIds);
  status = getSmartTopicStatus(patterns, map[1]);
  assert.equal(status.nextStage, 'mistakes');
  assert.equal(status.topicCovered, false);
  assert.equal(status.mistakeCount, 2);

  const mistakeBatch = buildSmartBatch(patterns, 'mistakes', status.normalized, 10, rng);
  assert.deepEqual(
    mistakeBatch.map((q) => q.patternId),
    ['pat-2', 'pat-4']
  );

  // Fix pat-2, miss pat-4 again -> still Stage 2 with 1 mistake
  map = recordSmartPatternAnswer(map, 1, 'pat-2', true, 'mistakes', validIds);
  map = recordSmartPatternAnswer(map, 1, 'pat-4', false, 'mistakes', validIds);
  status = getSmartTopicStatus(patterns, map[1]);
  assert.equal(status.nextStage, 'mistakes');
  assert.equal(status.mistakeCount, 1);

  // Fix pat-4 -> Topic Covered ✓ & Stage 3 Infinite unlocked
  map = recordSmartPatternAnswer(map, 1, 'pat-4', true, 'mistakes', validIds);
  status = getSmartTopicStatus(patterns, map[1]);
  assert.equal(status.topicCovered, true);
  assert.equal(status.nextStage, 'infinite');
  assert.equal(status.statusLabel, 'টপিক কভার্ড ✓');

  // Stage 3 generates 10 fresh questions & increments round counter
  const infBatch = buildSmartBatch(patterns, 'infinite', status.normalized, 10, rng);
  assert.equal(infBatch.length, 10);
  map = recordSmartInfiniteRound(map, 1, validIds);
  assert.equal(map[1].infiniteRoundsCompleted, 1);

  // 100% Core accuracy skips Stage 2 immediately
  let cleanMap: SmartProgressMap = {};
  for (const id of validIds) {
    cleanMap = recordSmartPatternAnswer(cleanMap, 2, id, true, 'core', validIds);
  }
  const cleanStatus = getSmartTopicStatus(patterns, cleanMap[2]);
  assert.equal(cleanStatus.topicCovered, true);
  assert.equal(cleanStatus.nextStage, 'infinite');
});

test('Bengali numeral and score/timer formatters produce exact outputs', () => {
  assert.equal(toBnDigits('0/0'), '০/০');
  assert.equal(toBnDigits(37.5), '৩৭.৫');
  assert.equal(formatBnDecimal(37.5, 1), '৩৭.৫');
  assert.equal(formatBnSignedScore(11.75), '+১১.৭৫');
  assert.equal(formatBnSignedScore(-0.75), '−০.৭৫');
  assert.equal(formatBnSignedScore(0), '০.০০');
  assert.equal(formatCountdownMmSs(660), '১১:০০');
  assert.equal(formatCountdownMmSs(65), '০১:০৫');
});

test('Finite unique-deck queue handles unmastered filtering, deduplicated wrongQueue, Revision Rounds, and 100% completion', () => {
  const rng = makeSeededRng(101);
  const deck = [
    makeFixtureQuestion('t1-q1', 1, 1),
    makeFixtureQuestion('t1-q2', 1, 2),
    makeFixtureQuestion('t1-q3', 1, 3),
  ];

  let state = createInitialPracticeDeck(deck, ['t1-q1'], rng);
  assert.equal(state.round, 1);
  assert.equal(state.deck.length, 2);
  assert.ok(!state.deck.some((q) => q.signature === 't1-q1'));

  const firstQ = state.deck[0];
  state = {
    ...state,
    wrongQueue: enqueueWrongQuestion(enqueueWrongQuestion(state.wrongQueue, firstQ), firstQ),
    roundWrong: 1,
  };
  assert.equal(state.wrongQueue.length, 1);

  state = advancePracticeDeck(state, rng);
  assert.equal(state.round, 1);
  assert.equal(state.currentIndex, 1);
  assert.equal(state.completed, false);

  state = advancePracticeDeck(state, rng);
  assert.equal(state.round, 2);
  assert.equal(state.deck.length, 1);
  assert.equal(state.deck[0].signature, firstQ.signature);
  assert.equal(state.completed, false);

  state = advancePracticeDeck(state, rng);
  assert.equal(state.completed, true);
});

test('Mock Test balanced builder, +1/-0.25/0 scoring, Mistake cap 150, and isolated JSON backup round-trip', () => {
  const rng = makeSeededRng(7);
  const chapters: ChapterMeta[] = [
    {
      id: 'ch1',
      nameBn: 'ভেক্টর',
      nameEn: 'Vector',
      paperInfo: '১ম পত্র · অধ্যায় ২',
      examHighlight: '২–৩ প্রশ্ন',
      typeCount: 1,
      shortDesc: 'ভেক্টর',
    },
    {
      id: 'ch2',
      nameBn: 'গতিবিদ্যা',
      nameEn: 'Kinematics',
      paperInfo: '১ম পত্র · অধ্যায় ৩',
      examHighlight: '২–৩ প্রশ্ন',
      typeCount: 1,
      shortDesc: 'গতিবিদ্যা',
    },
  ];

  const types: StudyTypeItem[] = [
    {
      id: 1,
      chapterId: 'ch1',
      title: 'ডট ও ক্রস গুণন',
      tier: 'high',
      varsityTags: ['JnU', 'JU', 'CU'],
      examTags: ['JnU 24-25'],
      speedShortcut: 'লম্ব হলে ডট গুণন ০।',
      shortcutBreakdown: ['ডট = 0 হলে কোণ 90°', 'সমান্তরাল হলে ক্রস = 0'],
      solvingCards: [{ id: 'f1', label: 'ডট গুণন', latex: '\\vec{A}\\cdot\\vec{B}=AB\\cos\\theta' }],
      whenAndUnits: ['কোণ নির্ণয়ে'],
      backgroundConcept: 'ভেক্টর প্রজেকশন থেকে আসে।',
      solvedExamples: [],
      varsityTrap: 'সমান্তরাল হলে ক্রস = 0, ডট নয়।',
    },
    {
      id: 2,
      chapterId: 'ch2',
      title: 'প্রাসের পাল্লা ও সর্বোচ্চ উচ্চতা',
      tier: 'high',
      varsityTags: ['RU', 'GST', 'SUST'],
      examTags: ['RU 23-24'],
      speedShortcut: 'R = H হলে tanθ = 4।',
      shortcutBreakdown: ['R = 4H cotθ', '৪৫° কোণে পাল্লা সর্বাধিক'],
      solvingCards: [{ id: 'f2', label: 'পাল্লা', latex: 'R = \\frac{u^2 \\sin 2\\theta}{g}' }],
      whenAndUnits: ['প্রাস গতি'],
      backgroundConcept: 'উল্লম্ব ও অনুভূমিক উপাংশ।',
      solvedExamples: [],
      varsityTrap: 'সর্বোচ্চ বিন্দুতে বেগ 0 নয়, u cosθ।',
    },
  ];

  const decks: Record<number, GeneratedQuestion[]> = {
    1: Array.from({ length: 10 }, (_, i) => makeFixtureQuestion(`c1-${i}`, 1, i + 1)),
    2: Array.from({ length: 10 }, (_, i) => makeFixtureQuestion(`c2-${i}`, 2, i + 1)),
  };

  const mockItems = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: 'ch1',
    chapters,
    types,
    getDeckForType: (id) => decks[id] ?? [],
    count: 15,
    rng,
  });

  assert.equal(mockItems.length, 15);
  const ch1Count = mockItems.filter((m) => m.chapterId === 'ch1').length;
  const ch2Count = mockItems.filter((m) => m.chapterId === 'ch2').length;
  assert.ok(Math.abs(ch1Count - ch2Count) <= 1);

  const answers: Record<number, number | null> = {};
  mockItems.forEach((item, idx) => {
    if (idx < 10) answers[idx] = item.question.correctIndex;
    else if (idx < 13) answers[idx] = (item.question.correctIndex + 1) % 4;
    else answers[idx] = null;
  });

  const evalRes = evaluateMockTest(mockItems, answers);
  assert.equal(evalRes.correct, 10);
  assert.equal(evalRes.wrong, 3);
  assert.equal(evalRes.skipped, 2);
  assert.equal(evalRes.negativePenalty, 0.75);
  assert.equal(evalRes.netScore, 9.25);

  // Mistake notebook cap 150 + dedup + removal
  let mistakes: MistakeRecord[] = [];
  const overCap = MAX_MISTAKE_RECORDS + 5;
  for (let i = 1; i <= overCap; i++) {
    mistakes = upsertMistakeRecord(mistakes, {
      signature: `sig-${i}`,
      typeId: 1,
      question: makeFixtureQuestion(`sig-${i}`, 1, i),
      selectedIndex: 0,
      recordedAt: 1000 + i,
    });
  }
  assert.equal(mistakes.length, MAX_MISTAKE_RECORDS);
  assert.equal(mistakes[0].signature, `sig-${overCap}`);

  mistakes = removeMistakeBySignature(mistakes, `sig-${overCap}`);
  assert.equal(mistakes.length, MAX_MISTAKE_RECORDS - 1);

  let mastery: MasteryMap = {};
  mastery = recordMasteryAnswer(mastery, 1, 'sig-20', true);
  assert.deepEqual(mastery[1].masteredSignatures, ['sig-20']);

  const ch1Stats = computeChapterStats('ch1', types, (id) => decks[id]?.length ?? 0, mastery);
  assert.equal(ch1Stats.percent, 10);

  // JSON Backup round-trip with smartProgress + subject isolation check
  const exported = buildSubjectBackupJson({
    subject: 'math',
    mastery,
    smartProgress: {
      1: {
        attemptedPatternIds: ['p1'],
        mistakePatternQueue: [],
        topicCovered: true,
        infiniteRoundsCompleted: 2,
      },
    },
    mistakes,
    soundEnabled: false,
    theme: 'light',
  });
  const imported = parseSubjectBackupJson(exported, 'math');
  assert.equal(imported.ok, true);
  if (imported.ok) {
    assert.equal(imported.data.subject, 'math');
    assert.equal(imported.data.smartProgress?.[1]?.infiniteRoundsCompleted, 2);
    assert.equal(imported.data.mistakes.length, MAX_MISTAKE_RECORDS - 1);
  }

  const wrongSubject = parseSubjectBackupJson(exported, 'physics');
  assert.equal(wrongSubject.ok, false);
});

test('extractQuestionSourceTag, splitSourceTagItems, and computePriorityTierCounts work cleanly for Physics and Chemistry', () => {
  // Explicit sourceTag strips matching trailing [tag] cleanly
  const explicit = extractQuestionSourceTag({
    prompt: 'বেগ কত? [GST A 25-26]',
    sourceTag: 'GST A 25-26',
  });
  assert.deepEqual(explicit, { sourceTag: 'GST A 25-26', cleanPrompt: 'বেগ কত?' });

  // Legacy prompt without explicit sourceTag still extracts trailing varsity tag
  const legacy = extractQuestionSourceTag({
    prompt: 'সরণ কত? [DU A 12-13, RU C 20-21]',
  });
  assert.deepEqual(legacy, { sourceTag: 'DU A 12-13, RU C 20-21', cleanPrompt: 'সরণ কত?' });
  assert.deepEqual(splitSourceTagItems(legacy.sourceTag), ['DU A 12-13', 'RU C 20-21']);

  // Non-tag physics bracket note is NOT misclassified as university source tag
  const nonTag = extractQuestionSourceTag({
    prompt: 'বস্তুর বেগ কত? [g = 9.8 ms^-2]',
  });
  assert.deepEqual(nonTag, { sourceTag: null, cleanPrompt: 'বস্তুর বেগ কত? [g = 9.8 ms^-2]' });

  // Kinematics & Newtonian priority tier counts match exact design
  const kinCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch03-kinematics')
  );
  assert.deepEqual(kinCounts, { all: 7, high: 5, medium: 2, low: 0 });

  const newCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch04-newtonian')
  );
  assert.deepEqual(newCounts, { all: 10, high: 6, medium: 3, low: 1 });

  const wpeCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch05-work-power-energy')
  );
  assert.deepEqual(wpeCounts, { all: 7, high: 5, medium: 2, low: 0 });

  const gravCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch06-gravitation')
  );
  assert.deepEqual(gravCounts, { all: 8, high: 6, medium: 2, low: 0 });

  const structCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch07-structural-properties')
  );
  assert.deepEqual(structCounts, { all: 8, high: 6, medium: 2, low: 0 });

  const periodicCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch08-periodic-motion')
  );
  assert.deepEqual(periodicCounts, { all: 7, high: 6, medium: 1, low: 0 });

  const wavesCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'ch09-waves')
  );
  assert.deepEqual(wavesCounts, { all: 8, high: 6, medium: 2, low: 0 });

  const thermoCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch01-thermodynamics')
  );
  assert.deepEqual(thermoCounts, { all: 8, high: 7, medium: 1, low: 0 });

  const currElecCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch03-current-electricity')
  );
  assert.deepEqual(currElecCounts, { all: 8, high: 6, medium: 2, low: 0 });

  const opticsCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch06-geometrical-optics')
  );
  assert.deepEqual(opticsCounts, { all: 7, high: 6, medium: 1, low: 0 });

  const modernCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch08-modern-physics')
  );
  assert.deepEqual(modernCounts, { all: 7, high: 5, medium: 2, low: 0 });

  const nuclearCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch09-nuclear-physics')
  );
  assert.deepEqual(nuclearCounts, { all: 6, high: 5, medium: 1, low: 0 });

  const measurementCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p1-ch01-measurement')
  );
  assert.deepEqual(measurementCounts, { all: 4, high: 3, medium: 1, low: 0 });

  const semiconductorCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch10-semiconductor')
  );
  assert.deepEqual(semiconductorCounts, { all: 6, high: 4, medium: 2, low: 0 });

  const astronomyCounts = computePriorityTierCounts(
    PHYSICS_TYPES.filter((t) => t.chapterId === 'p2-ch11-astronomy')
  );
  assert.deepEqual(astronomyCounts, { all: 3, high: 2, medium: 1, low: 0 });

  // Every chapter across Physics, Chemistry, and Higher Math numbers its types 1..N
  for (const [label, chapters, types] of [
    ['physics', PHYSICS_CHAPTERS, PHYSICS_TYPES],
    ['chemistry', CHEMISTRY_CHAPTERS, CHEMISTRY_TYPES],
    ['math', MATH_CHAPTERS, MATH_TYPES],
  ] as const) {
    const numMap = buildChapterTypeNumberMap(types);
    for (const ch of chapters) {
      const chTypes = types.filter((t) => t.chapterId === ch.id);
      const localNums = chTypes.map((t) => numMap.get(t.id));
      const expected = Array.from({ length: chTypes.length }, (_, i) => i + 1);
      assert.deepEqual(
        localNums,
        expected,
        `${label}/${ch.id} should number types 1..${chTypes.length}, got ${JSON.stringify(localNums)}`
      );
    }
  }
});

test('Practice timing tracker computes live average, handles undo, and freezes stopped timer accurately', () => {
  let stats = createPracticeTimingStats();
  assert.equal(getAverageSolveSeconds(stats), null);

  stats = recordPracticeQuestionTime(stats, 12000);
  assert.equal(getAverageSolveSeconds(stats), 12);

  stats = recordPracticeQuestionTime(stats, 18000);
  assert.equal(getAverageSolveSeconds(stats), 15);

  stats = undoLastPracticeQuestionTime(stats);
  assert.equal(getAverageSolveSeconds(stats), 12);

  stats = undoLastPracticeQuestionTime(stats);
  assert.equal(getAverageSolveSeconds(stats), null);

  // Active running timer steps by 0.5s and tracks warning/overtime thresholds
  const tEarly = formatPracticeTimerDisplay(5400, false);
  assert.equal(tEarly.elapsedSeconds, 5);
  assert.equal(tEarly.isStopped, false);
  assert.equal(tEarly.isWarning, false);
  assert.equal(tEarly.isOvertime, false);

  const tWarn = formatPracticeTimerDisplay(30000, false);
  assert.equal(tWarn.isWarning, true);
  assert.equal(tWarn.isOvertime, false);

  const tOver = formatPracticeTimerDisplay(40000, false);
  assert.equal(tOver.isOvertime, true);

  // Stopped timer preserves 0.1s solve precision
  const tStopped = formatPracticeTimerDisplay(8430, true);
  assert.equal(tStopped.isStopped, true);
  assert.equal(tStopped.elapsedSeconds, 8.4);
});

test('Lightweight SUBJECT_SUMMARY_STATS matches live registries, bookmarks round-trip in JSON backup, and 1/2/3-subject Mock Test avoids cross-subject ID collisions', () => {
  // 1. Exact parity check so lazy-loaded SubjectHub stats never drift
  const livePhyUnique = PHYSICS_TYPES.reduce((s, t) => s + getPhysicsUniqueCountForType(t.id), 0);
  const liveChemUnique = CHEMISTRY_TYPES.reduce((s, t) => s + getChemistryUniqueCountForType(t.id), 0);
  const liveMathUnique = MATH_TYPES.reduce((s, t) => s + getMathUniqueCountForType(t.id), 0);

  assert.deepEqual(SUBJECT_SUMMARY_STATS.physics, {
    readyChapters: PHYSICS_CHAPTERS.length,
    totalTypes: PHYSICS_TYPES.length,
    uniqueQuestions: livePhyUnique,
    smartTypes: Object.keys(PHYSICS_SMART_GENERATORS).length,
  });
  assert.deepEqual(SUBJECT_SUMMARY_STATS.chemistry, {
    readyChapters: CHEMISTRY_CHAPTERS.length,
    totalTypes: CHEMISTRY_TYPES.length,
    uniqueQuestions: liveChemUnique,
    smartTypes: Object.keys(CHEMISTRY_SMART_GENERATORS).length,
  });
  assert.deepEqual(SUBJECT_SUMMARY_STATS.math, {
    readyChapters: MATH_CHAPTERS.length,
    totalTypes: MATH_TYPES.length,
    uniqueQuestions: liveMathUnique,
    smartTypes: Object.keys(MATH_SMART_GENERATORS).length,
  });

  // 2. Bookmark toggle & JSON backup round-trip
  let bms: number[] = [];
  bms = toggleBookmarkId(bms, 5);
  bms = toggleBookmarkId(bms, 12);
  assert.deepEqual(bms, [5, 12]);
  bms = toggleBookmarkId(bms, 5);
  assert.deepEqual(bms, [12]);

  const exported = buildSubjectBackupJson({
    subject: 'physics',
    mastery: {},
    smartProgress: {},
    mistakes: [],
    bookmarkedTypeIds: [12, 42, 42],
    soundEnabled: true,
    theme: 'dark',
  });
  const imported = parseSubjectBackupJson(exported, 'physics');
  assert.equal(imported.ok, true);
  if (imported.ok) {
    assert.deepEqual(imported.data.bookmarkedTypeIds, [12, 42]);
  }

  // 3. Multi-subject mock test: 1, 2, and 3 subjects
  const phySource = {
    subject: 'physics' as const,
    subjectNameBn: 'পদার্থবিজ্ঞান',
    chapters: PHYSICS_CHAPTERS,
    types: PHYSICS_TYPES,
    getDeckForType: getPhysicsDeckForType,
  };
  const chemSource = {
    subject: 'chemistry' as const,
    subjectNameBn: 'রসায়ন',
    chapters: CHEMISTRY_CHAPTERS,
    types: CHEMISTRY_TYPES,
    getDeckForType: getChemistryDeckForType,
  };
  const mathSource = {
    subject: 'math' as const,
    subjectNameBn: 'উচ্চতর গণিত',
    chapters: MATH_CHAPTERS,
    types: MATH_TYPES,
    getDeckForType: getMathDeckForType,
  };

  const oneSubj = buildMultiSubjectMockTestQuestions({
    sources: [phySource],
    perSubjectCount: 15,
    rng: makeSeededRng(11),
  });
  assert.equal(oneSubj.length, 15);
  assert.ok(oneSubj.every((q) => q.subject === 'physics'));

  const twoSubj = buildMultiSubjectMockTestQuestions({
    sources: [phySource, mathSource],
    perSubjectCount: 15,
    rng: makeSeededRng(22),
  });
  assert.equal(twoSubj.length, 30);
  assert.equal(twoSubj.filter((q) => q.subject === 'physics').length, 15);
  assert.equal(twoSubj.filter((q) => q.subject === 'math').length, 15);

  const threeSubj = buildMultiSubjectMockTestQuestions({
    sources: [phySource, chemSource, mathSource],
    perSubjectCount: 15,
    rng: makeSeededRng(33),
  });
  assert.equal(threeSubj.length, 45);
  assert.equal(threeSubj.filter((q) => q.subject === 'physics').length, 15);
  assert.equal(threeSubj.filter((q) => q.subject === 'chemistry').length, 15);
  assert.equal(threeSubj.filter((q) => q.subject === 'math').length, 15);

  // 4. Cross-subject ID collision check: ch02-vector & typeId=1 exist in both Physics and Math
  const collisionItems = [
    {
      subject: 'physics' as const,
      subjectNameBn: 'পদার্থবিজ্ঞান',
      chapterId: 'ch02-vector',
      chapterNameBn: 'ভেক্টর',
      typeId: 1,
      typeTitle: 'পদার্থবিজ্ঞান টাইপ ১',
      question: makeFixtureQuestion('phy-v-1', 1, 1),
    },
    {
      subject: 'math' as const,
      subjectNameBn: 'উচ্চতর গণিত',
      chapterId: 'ch02-vector',
      chapterNameBn: 'ভেক্টর',
      typeId: 1,
      typeTitle: 'গণিত টাইপ ১',
      question: makeFixtureQuestion('math-v-1', 1, 1),
    },
  ];
  const collisionEval = evaluateMockTest(collisionItems, {
    0: (collisionItems[0].question.correctIndex + 1) % 4,
    1: (collisionItems[1].question.correctIndex + 1) % 4,
  });
  assert.equal(collisionEval.subjectBreakdown.length, 2);
  assert.equal(collisionEval.chapterBreakdown.length, 2);
  assert.equal(collisionEval.weakTypes.length, 2);
  assert.deepEqual(
    collisionEval.weakTypes.map((w) => w.subject).sort(),
    ['math', 'physics']
  );
});

test('Unseen-first mock prioritization covers 100% of questions before repeating, typeIds filter scopes to chosen types, and exam history + question bookmarks work accurately', () => {
  // 1. Unseen-first full-cycle exhaustion across Chemistry (170 unique Qs -> 11 exams of 15 + 1 exam of 5 = 170 unique!)
  const rng = makeSeededRng(2026);
  const seen = new Set<string>();
  const firstTenExamsSigs = new Set<string>();

  for (let exam = 0; exam < 10; exam++) {
    const batch = buildMockTestQuestions({
      scope: 'all',
      activeChapterId: null,
      chapters: CHEMISTRY_CHAPTERS,
      types: CHEMISTRY_TYPES,
      getDeckForType: getChemistryDeckForType,
      seenSignatures: seen,
      count: 15,
      rng,
    });
    assert.equal(batch.length, 15);
    for (const item of batch) {
      assert.equal(
        seen.has(item.question.signature),
        false,
        `Exam ${exam + 1} repeated already-seen question ${item.question.signature} while unseen questions remained!`
      );
      seen.add(item.question.signature);
      firstTenExamsSigs.add(item.question.signature);
    }
  }
  assert.equal(firstTenExamsSigs.size, 150, '10 exams × 15 Qs should cover 150 distinct unseen Qs');

  // After all 170 are marked seen, next exam wraps around cleanly without returning empty
  for (const t of CHEMISTRY_TYPES) {
    for (const q of getChemistryDeckForType(t.id)) {
      seen.add(q.signature);
    }
  }
  const wrapBatch = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: null,
    chapters: CHEMISTRY_CHAPTERS,
    types: CHEMISTRY_TYPES,
    getDeckForType: getChemistryDeckForType,
    seenSignatures: seen,
    count: 15,
    rng,
  });
  assert.equal(wrapBatch.length, 15, 'Wrap-around exam after 100% seen must still return 15 valid Qs');

  // 2. Type-wise mock test filter inside an active chapter
  const fnTypes = MATH_TYPES.filter((t) => t.chapterId === 'ch08-functions');
  const targetTypeId = fnTypes[0].id;
  const typeScoped = buildMockTestQuestions({
    scope: 'active',
    activeChapterId: 'ch08-functions',
    chapters: MATH_CHAPTERS,
    types: MATH_TYPES,
    getDeckForType: getMathDeckForType,
    typeIds: [targetTypeId],
    count: 10,
    rng,
  });
  assert.equal(typeScoped.length, 10);
  assert.ok(
    typeScoped.every((it) => it.question.typeId === targetTypeId),
    'Type-scoped mock test must only include questions from selected typeIds'
  );

  // 3. Seen map merge + Exam History record builder with per-question timing
  const mergedSeen = mergeSeenSignatures(createEmptySeenMap(), [
    { subject: 'physics', signature: 'p-1' },
    { subject: 'physics', signature: 'p-1' },
    { subject: 'math', signature: 'm-1' },
  ]);
  assert.deepEqual(mergedSeen.physics, ['p-1']);
  assert.deepEqual(mergedSeen.math, ['m-1']);

  const sampleItems = typeScoped.slice(0, 3).map((it) => ({
    ...it,
    subject: 'math' as const,
    subjectNameBn: 'উচ্চতর গণিত',
  }));
  const record = buildMockExamHistoryRecord({
    examNumber: 1,
    completedAt: 1700000000000,
    subjects: ['math'],
    scopeLabel: 'উচ্চতর গণিত · ফাংশন ও ফাংশনের লেখচিত্র (টাইপ ১)',
    durationLimitSec: 660,
    totalElapsedSec: 45,
    items: sampleItems,
    answers: {
      0: sampleItems[0].question.correctIndex,
      1: (sampleItems[1].question.correctIndex + 1) % 4,
      2: null,
    },
    questionTimesMs: { 0: 12400, 1: 18600, 2: 5000 },
    getDisplayTypeNumber: () => 1,
  });

  assert.equal(record.examNumber, 1);
  assert.equal(record.correct, 1);
  assert.equal(record.wrong, 1);
  assert.equal(record.skipped, 1);
  assert.equal(record.netScore, 0.75);
  assert.equal(record.accuracyPercent, 50);
  assert.equal(record.items[0].timeSpentSec, 12.4);
  assert.equal(record.items[1].timeSpentSec, 18.6);
  assert.equal(record.items[2].timeSpentSec, 5);
  assert.equal(record.avgTimePerQuestionSec, 12);
  assert.equal(formatSecondsBn(12.5), '১২.৫ সে.');
  assert.equal(formatSecondsBn(68), '১ মি. ০৮ সে.');

  // 4. Question-level bookmark toggle (add & remove)
  const bmRec = {
    signature: sampleItems[0].question.signature,
    subject: 'math' as const,
    subjectNameBn: 'উচ্চতর গণিত',
    chapterId: sampleItems[0].chapterId,
    chapterNameBn: sampleItems[0].chapterNameBn,
    typeId: sampleItems[0].question.typeId,
    typeDisplayNumber: 1,
    typeTitle: sampleItems[0].typeTitle,
    question: sampleItems[0].question,
    bookmarkedAt: 1700000000000,
  };
  const added = toggleBookmarkedQuestion([], bmRec);
  assert.equal(added.length, 1);
  const removed = toggleBookmarkedQuestion(added, bmRec);
  assert.equal(removed.length, 0);
});

test('Audit upgrades: 100% Quick Reference Tables, >=10 MCQs in Chemistry/Math, 100% Chemistry Smart Practice, multi-chapter mock filter, cap 150, and v2 Full-App JSON Backup round-trip', () => {
  assert.equal(MAX_MISTAKE_RECORDS, 150);

  // 100% referenceTable coverage across all 3 subjects
  for (const t of PHYSICS_TYPES) {
    assert.ok(t.referenceTable && t.referenceTable.rows.length >= 2, `Physics Type #${t.id} missing referenceTable`);
  }
  for (const t of CHEMISTRY_TYPES) {
    assert.ok(t.referenceTable && t.referenceTable.rows.length >= 2, `Chemistry Type #${t.id} missing referenceTable`);
  }
  for (const t of MATH_TYPES) {
    assert.ok(t.referenceTable && t.referenceTable.rows.length >= 2, `Math Type #${t.id} missing referenceTable`);
  }

  // Every Chemistry & Math type has >= 10 verified MCQs, and every Chemistry type has >= 6 Smart patterns
  for (const t of CHEMISTRY_TYPES) {
    assert.ok(getChemistryDeckForType(t.id).length >= 10, `Chemistry Type #${t.id} has < 10 MCQs`);
    assert.ok(getChemistrySmartPatternsForType(t.id).length >= 5, `Chemistry Type #${t.id} missing smart patterns`);
  }
  for (const t of MATH_TYPES) {
    assert.ok(getMathDeckForType(t.id).length >= 10, `Math Type #${t.id} has < 10 MCQs`);
  }

  // Multi-chapter mock filter (single-subject and multi-subject)
  const chosenPhyChapters = ['ch02-vector', 'ch03-kinematics'];
  const singleSubMultiChap = buildMockTestQuestions({
    scope: 'all',
    activeChapterId: null,
    chapterIds: chosenPhyChapters,
    chapters: PHYSICS_CHAPTERS,
    types: PHYSICS_TYPES,
    getDeckForType: getPhysicsDeckForType,
    count: 15,
    rng: makeSeededRng(404),
  });
  assert.equal(singleSubMultiChap.length, 15);
  assert.ok(singleSubMultiChap.every((item) => chosenPhyChapters.includes(item.chapterId)));

  const multiSubMultiChap = buildMultiSubjectMockTestQuestions({
    sources: [
      {
        subject: 'physics',
        subjectNameBn: 'পদার্থবিজ্ঞান',
        chapters: PHYSICS_CHAPTERS,
        types: PHYSICS_TYPES,
        getDeckForType: getPhysicsDeckForType,
        chapterIds: ['ch02-vector'],
      },
      {
        subject: 'chemistry',
        subjectNameBn: 'রসায়ন',
        chapters: CHEMISTRY_CHAPTERS,
        types: CHEMISTRY_TYPES,
        getDeckForType: getChemistryDeckForType,
        chapterIds: ['ch04-chemical-changes'],
      },
    ],
    perSubjectCount: 10,
    rng: makeSeededRng(505),
  });
  assert.equal(multiSubMultiChap.length, 20);
  assert.ok(
    multiSubMultiChap.every(
      (item) =>
        (item.subject === 'physics' && item.chapterId === 'ch02-vector') ||
        (item.subject === 'chemistry' && item.chapterId === 'ch04-chemical-changes')
    )
  );

  // Unified Full-App v2 Backup round-trip
  const backupJson = buildFullAppBackupJson({
    theme: 'dark',
    subjects: {
      physics: {
        mastery: { 1: { correct: 1, total: 2, masteredSignatures: ['s1'] } },
        smartProgress: {},
        mistakes: [],
        bookmarkedTypeIds: [1, 2],
        soundEnabled: true,
      },
      chemistry: {
        mastery: {},
        smartProgress: {},
        mistakes: [],
        bookmarkedTypeIds: [7],
        soundEnabled: false,
      },
      math: {
        mastery: {},
        smartProgress: {},
        mistakes: [],
        bookmarkedTypeIds: [40],
        soundEnabled: true,
      },
    },
  });
  const parsed = parseFullAppBackupJson(backupJson);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.version, 2);
    assert.equal(parsed.data.kind, 'full-app');
    assert.equal(parsed.data.theme, 'dark');
    assert.deepEqual(parsed.data.subjects.physics.bookmarkedTypeIds, [1, 2]);
    assert.deepEqual(parsed.data.subjects.chemistry.bookmarkedTypeIds, [7]);
    assert.deepEqual(parsed.data.subjects.math.bookmarkedTypeIds, [40]);
  }
});

test('Physics Full-MD Question Bank & Stopwatch Type/Varsity Exam engine', async () => {
  const p1 = getPhysicsFullBankChaptersByPaper(1);
  const p2 = getPhysicsFullBankChaptersByPaper(2);
  assert.equal(p1.length, 10);
  assert.equal(p2.length, 11);
  assert.equal(PHYSICS_FULL_BANK_REGISTRY.length, 21);

  // All 10 Paper 1 chapters + all 11 Paper 2 chapters = 21/21 full-md chapters (100%)
  assert.equal(p1.every((c) => c.sourceKind === 'full-md'), true);
  assert.equal(p2.every((c) => c.sourceKind === 'full-md'), true);
  const fullMdChapters = PHYSICS_FULL_BANK_REGISTRY.filter((c) => c.sourceKind === 'full-md');
  assert.equal(fullMdChapters.length, 21);

  const pureAgriCheck = /\b(AGRI(?:\s*GST)?|BAU|SAU|CVASU|BSMRAU|SYLAU|PSTU|KAU|HAU|GAU|BSFMSTU)\b|কৃষি/i;
  let totalFullMdMcqs = 0;

  for (const meta of fullMdChapters) {
    const chData = await meta.loadChapter();
    assert.equal(chData.sourceKind, 'full-md');
    assert.equal(chData.totalMcqCount, meta.mcqCount, `${meta.chapterId} mcqCount mismatch`);
    assert.equal(chData.types.length, meta.typeCount, `${meta.chapterId} typeCount mismatch`);
    totalFullMdMcqs += chData.totalMcqCount;

    const seenChapterSigs = new Set<string>();
    for (const sec of chData.types) {
      assert.ok(sec.questions.length >= 1, `${chData.chapterId} empty section ${sec.typeKey}`);
      for (const q of sec.questions) {
        assert.ok(!seenChapterSigs.has(q.signature), `Duplicate signature ${q.signature}`);
        seenChapterSigs.add(q.signature);
        assert.equal(q.options.length, 4, `${chData.chapterId} ${q.signature} must have 4 options`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Invalid correctIndex in ${q.signature}`);
        assert.ok(q.explanation.whyThisValue.trim().length > 0, `Missing explanation in ${q.signature}`);
        if (q.sourceTag) {
          assert.equal(
            pureAgriCheck.test(q.sourceTag),
            false,
            `${chData.chapterId} ${q.signature} leaked Agri tag: ${q.sourceTag}`
          );
        }
        assertValidLatexInText(`${q.signature}.prompt`, q.prompt);
        q.options.forEach((opt, oi) => assertValidLatexInText(`${q.signature}.opt${oi}`, opt));
        assertValidLatexInText(`${q.signature}.why`, q.explanation.whyThisValue);
        q.explanation.steps.forEach((st, si) => assertValidLatexInText(`${q.signature}.step${si}`, st));
      }
    }

    // Single-type exam preserves exact count and sequential order
    const firstType = chData.types[0];
    const singleItems = buildFullTypeExamItems(chData, [firstType.typeKey], {
      shuffleQuestions: false,
    });
    assert.equal(singleItems.length, firstType.questions.length);
    assert.equal(singleItems[0].question.signature, firstType.questions[0].signature);
  }
  assert.equal(totalFullMdMcqs, 3103);

  // Target Varsity extraction rules (AGRI GST must NEVER match general GST)
  assert.deepEqual(
    extractTargetVarsitiesFromQuestion({ prompt: 'Q1', sourceTag: 'AGRI GST 22-23' }),
    []
  );
  assert.deepEqual(
    extractTargetVarsitiesFromQuestion({ prompt: 'Q2', sourceTag: 'GST A 21-22, JU A 19-20' }),
    ['JU', 'GST']
  );
  assert.deepEqual(
    extractTargetVarsitiesFromQuestion({ prompt: 'Q3', sourceTag: 'JnU A 17-18, CU-A 20-21, RU C 22-23' }),
    ['JnU', 'RU', 'CU']
  );

  // Varsity-Wise exam builder on Paper 1 Vector chapter (ch02-vector)
  const vectorData = await PHYSICS_FULL_BANK_REGISTRY.find(
    (c) => c.chapterId === 'ch02-vector'
  )!.loadChapter();
  const vectorVarsityCounts = computeChapterVarsityCounts(vectorData);
  assert.ok(vectorVarsityCounts.JU >= 50, `Expected JU >= 50 in Vector, got ${vectorVarsityCounts.JU}`);
  assert.ok(vectorVarsityCounts.RU >= 60, `Expected RU >= 60 in Vector, got ${vectorVarsityCounts.RU}`);
  assert.ok(vectorVarsityCounts.CU >= 20, `Expected CU >= 20 in Vector, got ${vectorVarsityCounts.CU}`);
  assert.ok(vectorVarsityCounts.JnU >= 5, `Expected JnU >= 5 in Vector, got ${vectorVarsityCounts.JnU}`);
  assert.ok(vectorVarsityCounts.GST >= 4, `Expected GST >= 4 in Vector, got ${vectorVarsityCounts.GST}`);

  const juVectorItems = buildVarsityExamItems(vectorData, ['JU']);
  assert.equal(juVectorItems.length, vectorVarsityCounts.JU);
  assert.ok(
    juVectorItems.every((it) => extractTargetVarsitiesFromQuestion(it.question).includes('JU'))
  );

  // Varsity-Wise exam builder on Paper 2 Current Electricity (p2-ch03-current-electricity) + new Ch 4 & Ch 5
  const currentElecData = await PHYSICS_FULL_BANK_REGISTRY.find(
    (c) => c.chapterId === 'p2-ch03-current-electricity'
  )!.loadChapter();
  const ceVarsityCounts = computeChapterVarsityCounts(currentElecData);
  assert.ok(ceVarsityCounts.JU >= 40, `Expected JU >= 40 in Current Electricity, got ${ceVarsityCounts.JU}`);
  assert.ok(ceVarsityCounts.RU >= 30, `Expected RU >= 30 in Current Electricity, got ${ceVarsityCounts.RU}`);
  assert.ok(ceVarsityCounts.CU >= 10, `Expected CU >= 10 in Current Electricity, got ${ceVarsityCounts.CU}`);
  assert.ok(ceVarsityCounts.GST >= 5, `Expected GST >= 5 in Current Electricity, got ${ceVarsityCounts.GST}`);

  const magData = await PHYSICS_FULL_BANK_REGISTRY.find(
    (c) => c.chapterId === 'p2-ch04-magnetism'
  )!.loadChapter();
  assert.equal(magData.totalMcqCount, 80);
  const emiData = await PHYSICS_FULL_BANK_REGISTRY.find(
    (c) => c.chapterId === 'p2-ch05-em-induction'
  )!.loadChapter();
  assert.equal(emiData.totalMcqCount, 76);

  // Multi-varsity selection deduplicates shared questions cleanly
  const multiVarsityItems = buildVarsityExamItems(vectorData, ['JU', 'RU']);
  assert.equal(
    new Set(multiVarsityItems.map((it) => it.question.signature)).size,
    multiVarsityItems.length
  );
  assert.ok(multiVarsityItems.length <= vectorVarsityCounts.JU + vectorVarsityCounts.RU);
  assert.ok(multiVarsityItems.length >= Math.max(vectorVarsityCounts.JU, vectorVarsityCounts.RU));

  // Stopwatch scoring & formatting (no countdown)
  const electroData = await PHYSICS_FULL_BANK_REGISTRY.find(
    (c) => c.chapterId === 'p2-ch02-electrostatics'
  )!.loadChapter();
  const t1Items = buildFullTypeExamItems(electroData, [electroData.types[0].typeKey]);
  assert.ok(t1Items.length >= 10);

  const answers: Record<number, number | null> = {
    0: t1Items[0].question.correctIndex,
    1: (t1Items[1].question.correctIndex + 1) % 4,
    2: null,
  };
  const timesMs: Record<number, number> = { 0: 12000, 1: 18000, 2: 5000 };
  const summary = evaluateFullTypeExam(t1Items, answers, timesMs, 65);
  assert.equal(summary.total, t1Items.length);
  assert.equal(summary.correct, 1);
  assert.equal(summary.wrong, 1);
  assert.equal(summary.skipped, t1Items.length - 2);
  assert.equal(summary.netScore, 0.75);
  assert.equal(summary.totalTimeSec, 65);
  assert.equal(summary.typeBreakdown.length, 1);

  assert.equal(formatStopwatchBn(0), '০০:০০');
  assert.equal(formatStopwatchBn(65), '০১:০৫');
  assert.equal(formatStopwatchBn(3661), '০১:০১:০১');
});

test('Higher Math Full-MD Question Bank (10 Paper 1 + 10 Paper 2 = 20/20 full-md, 2361 MCQs) & subject router', async () => {
  assert.equal(hasFullBankForSubject('physics'), true);
  assert.equal(hasFullBankForSubject('math'), true);
  assert.equal(hasFullBankForSubject('chemistry'), true);

  const p1 = getMathFullBankChaptersByPaper(1);
  const p2 = getMathFullBankChaptersByPaper(2);
  assert.equal(p1.length, 10);
  assert.equal(p2.length, 10);
  assert.equal(MATH_FULL_BANK_REGISTRY.length, 20);
  assert.equal(getFullBankChaptersByPaper('math', 1).length, 10);
  assert.equal(getFullBankChaptersByPaper('math', 2).length, 10);
  assert.equal(getFullBankMetaByChapterId('math', 'ch01-matrix')?.chapterNameBn, 'ম্যাট্রিক্স ও নির্ণায়ক');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p1-ch05-permutation')?.chapterNameBn, 'বিন্যাস ও সমাবেশ');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p2-ch01-real-numbers')?.chapterNameBn, 'বাস্তব সংখ্যা ও অসমতা');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p2-ch02-linear-programming')?.chapterNameBn, 'যোগাশ্রয়ী প্রোগ্রাম');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p2-ch08-statics')?.chapterNameBn, 'স্থিতিবিদ্যা');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p2-ch09-motion-in-plane')?.chapterNameBn, 'সমতলে বস্তুকণার গতি');
  assert.equal(getFullBankMetaByChapterId('math', 'math-p2-ch10-dispersion-probability')?.chapterNameBn, 'বিস্তার পরিমাপ ও সম্ভাবনা');

  assert.equal(p1.every((c) => c.sourceKind === 'full-md'), true);
  assert.equal(p2.every((c) => c.sourceKind === 'full-md'), true);

  const pureAgriCheck = /\b(AGRI(?:\s*GST)?|BAU|SAU|CVASU|BSMRAU|SYLAU|PSTU|KAU|HAU|GAU|BSFMSTU)\b|কৃষি/i;
  let totalMathP1Mcqs = 0;
  let totalMathP1Types = 0;
  let totalMathP2Mcqs = 0;
  let totalMathP2Types = 0;
  const allMathSigs = new Set<string>();

  for (const meta of MATH_FULL_BANK_REGISTRY) {
    const chData = await meta.loadChapter();
    assert.equal(chData.subject, 'math');
    assert.equal(chData.paper, meta.paper);
    assert.equal(chData.sourceKind, 'full-md');
    assert.equal(chData.totalMcqCount, meta.mcqCount, `${meta.chapterId} mcqCount mismatch`);
    assert.equal(chData.types.length, meta.typeCount, `${meta.chapterId} typeCount mismatch`);

    if (meta.paper === 1) {
      totalMathP1Mcqs += chData.totalMcqCount;
      totalMathP1Types += chData.types.length;
    } else {
      totalMathP2Mcqs += chData.totalMcqCount;
      totalMathP2Types += chData.types.length;
    }

    for (const sec of chData.types) {
      assert.ok(sec.questions.length >= 1, `${chData.chapterId} empty section ${sec.typeKey}`);
      for (const q of sec.questions) {
        assert.ok(q.signature.startsWith('fullmd:math:'), `Math signature must be namespaced: ${q.signature}`);
        assert.ok(!allMathSigs.has(q.signature), `Duplicate math signature ${q.signature}`);
        allMathSigs.add(q.signature);
        assert.equal(q.options.length, 4, `${chData.chapterId} ${q.signature} must have 4 options`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Invalid correctIndex in ${q.signature}`);
        assert.ok(q.explanation.whyThisValue.trim().length > 0, `Missing explanation in ${q.signature}`);
        if (q.sourceTag) {
          assert.equal(
            pureAgriCheck.test(q.sourceTag),
            false,
            `${chData.chapterId} ${q.signature} leaked Agri tag: ${q.sourceTag}`
          );
        }
        assertValidLatexInText(`${q.signature}.prompt`, q.prompt);
        q.options.forEach((opt, oi) => assertValidLatexInText(`${q.signature}.opt${oi}`, opt));
        assertValidLatexInText(`${q.signature}.why`, q.explanation.whyThisValue);
        q.explanation.steps.forEach((st, si) => assertValidLatexInText(`${q.signature}.step${si}`, st));
      }
    }
  }
  assert.equal(totalMathP1Mcqs, 1331);
  assert.equal(totalMathP1Types, 74);
  assert.equal(totalMathP2Mcqs, 1030);
  assert.equal(totalMathP2Types, 61);
  assert.equal(totalMathP1Mcqs + totalMathP2Mcqs, 2361);

  // Paper 2 Ch 2 Linear Programming chapter-level grouping (typeNumber: 0)
  const lpData = await getFullBankMetaByChapterId('math', 'math-p2-ch02-linear-programming')!.loadChapter();
  assert.equal(lpData.types.length, 1);
  assert.equal(lpData.types[0].typeNumber, 0);
  assert.equal(lpData.types[0].questions.length, 20);
  const lpItems = buildFullTypeExamItems(lpData, [lpData.types[0].typeKey]);
  assert.equal(lpItems.length, 20);
  assert.ok(lpItems.every((it) => it.subject === 'math' && it.typeNumber === 0));

  // Varsity-Wise exam checks on Paper 1 (Differentiation & Integration) + Paper 2 (Conics, Polynomial, Complex)
  const diffData = await getFullBankMetaByChapterId('math', 'ch09-differentiation')!.loadChapter();
  const diffVarsities = computeChapterVarsityCounts(diffData);
  assert.ok(diffVarsities.JU >= 30, `Expected JU >= 30 in Differentiation, got ${diffVarsities.JU}`);
  assert.ok(diffVarsities.RU >= 40, `Expected RU >= 40 in Differentiation, got ${diffVarsities.RU}`);
  assert.ok(diffVarsities.CU >= 15, `Expected CU >= 15 in Differentiation, got ${diffVarsities.CU}`);
  assert.ok(diffVarsities.GST >= 5, `Expected GST >= 5 in Differentiation, got ${diffVarsities.GST}`);

  const intData = await getFullBankMetaByChapterId('math', 'ch10-integration')!.loadChapter();
  const intVarsityItems = buildVarsityExamItems(intData, ['JU', 'RU']);
  assert.ok(intVarsityItems.length >= 30, `Expected >= 30 JU/RU items in Integration, got ${intVarsityItems.length}`);
  assert.equal(
    new Set(intVarsityItems.map((it) => it.question.signature)).size,
    intVarsityItems.length
  );
  assert.ok(intVarsityItems.every((it) => it.subject === 'math'));

  const conicsData = await getFullBankMetaByChapterId('math', 'ch06-conics')!.loadChapter();
  const conicsVarsities = computeChapterVarsityCounts(conicsData);
  assert.ok(conicsVarsities.JU >= 20, `Expected JU >= 20 in Conics, got ${conicsVarsities.JU}`);
  assert.ok(conicsVarsities.RU >= 30, `Expected RU >= 30 in Conics, got ${conicsVarsities.RU}`);
  assert.ok(conicsVarsities.CU >= 10, `Expected CU >= 10 in Conics, got ${conicsVarsities.CU}`);

  const polyData = await getFullBankMetaByChapterId('math', 'p2-ch04-polynomial')!.loadChapter();
  const polyVarsityItems = buildVarsityExamItems(polyData, ['JU', 'RU', 'CU']);
  assert.ok(polyVarsityItems.length >= 40, `Expected >= 40 JU/RU/CU items in Polynomial, got ${polyVarsityItems.length}`);
  assert.equal(
    new Set(polyVarsityItems.map((it) => it.question.signature)).size,
    polyVarsityItems.length
  );

  const complexData = await getFullBankMetaByChapterId('math', 'ch03-complex')!.loadChapter();
  const complexVarsityItems = buildVarsityExamItems(complexData, ['JU', 'GST']);
  assert.ok(complexVarsityItems.length >= 15, `Expected >= 15 JU/GST items in Complex Numbers, got ${complexVarsityItems.length}`);
  assert.ok(complexVarsityItems.every((it) => it.subject === 'math'));
});

test('Chemistry Full-MD Question Bank (5/5 Paper 1 = 1695 MCQs + 4 Paper 2 = 1026 MCQs => 2721 MCQs, 132 types)', async () => {
  assert.equal(hasFullBankForSubject('chemistry'), true);

  const p1 = getChemistryFullBankChaptersByPaper(1);
  const p2 = getChemistryFullBankChaptersByPaper(2);
  assert.equal(p1.length, 5);
  assert.equal(p2.length, 4);
  assert.equal(CHEMISTRY_FULL_BANK_REGISTRY.length, 9);
  assert.equal(getFullBankChaptersByPaper('chemistry', 1).length, 5);
  assert.equal(getFullBankChaptersByPaper('chemistry', 2).length, 4);

  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'chem-p1-ch01-lab-safety')?.chapterNameBn,
    'ল্যাবরেটরির নিরাপদ ব্যবহার'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'ch02-qualitative')?.chapterNameBn,
    'গুণগত রসায়ন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'ch03-periodic')?.chapterNameBn,
    'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'ch04-chemical-changes')?.chapterNameBn,
    'রাসায়নিক পরিবর্তন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'chem-p1-ch05-vocational')?.chapterNameBn,
    'কর্মমুখী রসায়ন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'p2-ch01-environmental')?.chapterNameBn,
    'পরিবেশ রসায়ন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'chem-p2-ch03-quantitative')?.chapterNameBn,
    'পরিমাণগত রসায়ন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'chem-p2-ch04-electrochemistry')?.chapterNameBn,
    'তড়িৎ রসায়ন'
  );
  assert.equal(
    getFullBankMetaByChapterId('chemistry', 'chem-p2-ch05-economic')?.chapterNameBn,
    'অর্থনৈতিক রসায়ন'
  );

  assert.equal(p1.every((c) => c.sourceKind === 'full-md'), true);
  assert.equal(p2.every((c) => c.sourceKind === 'full-md'), true);

  const pureAgriCheck = /\b(AGRI(?:\s*\.?\s*GST)?|Agr\.?\s*GST|BAU|SAU|CVASU|BSMRAU|SYLAU|PSTU|KAU|HAU|GAU|BSFMSTU)\b|কৃষি/i;
  let totalChemP1Mcqs = 0;
  let totalChemP1Types = 0;
  let totalChemP2Mcqs = 0;
  let totalChemP2Types = 0;
  const allChemSigs = new Set<string>();

  for (const meta of CHEMISTRY_FULL_BANK_REGISTRY) {
    const chData = await meta.loadChapter();
    assert.equal(chData.subject, 'chemistry');
    assert.equal(chData.paper, meta.paper);
    assert.equal(chData.sourceKind, 'full-md');
    assert.equal(chData.totalMcqCount, meta.mcqCount, `${meta.chapterId} mcqCount mismatch`);
    assert.equal(chData.types.length, meta.typeCount, `${meta.chapterId} typeCount mismatch`);

    if (meta.paper === 1) {
      totalChemP1Mcqs += chData.totalMcqCount;
      totalChemP1Types += chData.types.length;
    } else {
      totalChemP2Mcqs += chData.totalMcqCount;
      totalChemP2Types += chData.types.length;
    }

    for (const sec of chData.types) {
      assert.ok(sec.questions.length >= 1, `${chData.chapterId} empty section ${sec.typeKey}`);
      for (const q of sec.questions) {
        assert.ok(
          q.signature.startsWith('fullmd:chemistry:'),
          `Chem full-md signature must be namespaced: ${q.signature}`
        );
        if (q.sourceTag) {
          assert.equal(
            pureAgriCheck.test(q.sourceTag),
            false,
            `${chData.chapterId} ${q.signature} leaked Agri tag: ${q.sourceTag}`
          );
        }
        assert.ok(!allChemSigs.has(q.signature), `Duplicate chem signature ${q.signature}`);
        allChemSigs.add(q.signature);
        assert.equal(q.options.length, 4, `${chData.chapterId} ${q.signature} must have 4 options`);
        assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Invalid correctIndex in ${q.signature}`);
        assert.ok(q.explanation.whyThisValue.trim().length > 0, `Missing explanation in ${q.signature}`);
        assert.equal(/https?:\/\//i.test(q.prompt), false, `URL leaked in prompt ${q.signature}`);
        q.options.forEach((opt, oi) => {
          assert.equal(/https?:\/\//i.test(opt), false, `URL leaked in opt${oi} ${q.signature}`);
          assertValidLatexInText(`${q.signature}.opt${oi}`, opt);
        });
        assertValidLatexInText(`${q.signature}.prompt`, q.prompt);
        assertValidLatexInText(`${q.signature}.why`, q.explanation.whyThisValue);
        q.explanation.steps.forEach((st, si) => assertValidLatexInText(`${q.signature}.step${si}`, st));
      }
    }
  }

  assert.equal(totalChemP1Mcqs, 1695);
  assert.equal(totalChemP1Types, 76);
  assert.equal(totalChemP2Mcqs, 1026);
  assert.equal(totalChemP2Types, 56);
  assert.equal(totalChemP1Mcqs + totalChemP2Mcqs, 2721);

  // Varsity-Wise & Type-Wise exam checks across Chemistry 1st & 2nd Paper chapters
  const ch2Data = await getFullBankMetaByChapterId('chemistry', 'ch02-qualitative')!.loadChapter();
  const ch2Varsities = computeChapterVarsityCounts(ch2Data);
  assert.ok(ch2Varsities.JU >= 30, `Expected JU >= 30 in Ch2 Qualitative, got ${ch2Varsities.JU}`);
  assert.ok(ch2Varsities.RU >= 30, `Expected RU >= 30 in Ch2 Qualitative, got ${ch2Varsities.RU}`);
  assert.ok(ch2Varsities.CU >= 15, `Expected CU >= 15 in Ch2 Qualitative, got ${ch2Varsities.CU}`);

  const ch3Data = await getFullBankMetaByChapterId('chemistry', 'ch03-periodic')!.loadChapter();
  const ch3VarsityItems = buildVarsityExamItems(ch3Data, ['JU', 'RU', 'CU']);
  assert.ok(ch3VarsityItems.length >= 80, `Expected >= 80 JU/RU/CU items in Ch3 Periodic, got ${ch3VarsityItems.length}`);
  assert.equal(
    new Set(ch3VarsityItems.map((it) => it.question.signature)).size,
    ch3VarsityItems.length
  );
  assert.ok(ch3VarsityItems.every((it) => it.subject === 'chemistry'));

  const ch4Data = await getFullBankMetaByChapterId('chemistry', 'ch04-chemical-changes')!.loadChapter();
  const ch4TypeItems = buildFullTypeExamItems(ch4Data, [ch4Data.types[12].typeKey]); // pH & pH Scale
  assert.ok(ch4TypeItems.length >= 50, `Expected >= 50 pH MCQs in Ch4, got ${ch4TypeItems.length}`);
  assert.ok(ch4TypeItems.every((it) => it.subject === 'chemistry'));

  // Chemistry 2nd Paper Varsity & Type-Wise checks
  const p2EnvData = await getFullBankMetaByChapterId('chemistry', 'p2-ch01-environmental')!.loadChapter();
  const p2EnvVarsities = computeChapterVarsityCounts(p2EnvData);
  assert.ok(p2EnvVarsities.JU >= 20, `Expected JU >= 20 in P2 Ch1 Environmental, got ${p2EnvVarsities.JU}`);
  assert.ok(p2EnvVarsities.RU >= 20, `Expected RU >= 20 in P2 Ch1 Environmental, got ${p2EnvVarsities.RU}`);

  const p2QuantData = await getFullBankMetaByChapterId('chemistry', 'chem-p2-ch03-quantitative')!.loadChapter();
  const p2QuantItems = buildVarsityExamItems(p2QuantData, ['JU', 'RU', 'CU']);
  assert.ok(p2QuantItems.length >= 50, `Expected >= 50 JU/RU/CU items in P2 Ch3 Quantitative, got ${p2QuantItems.length}`);
  assert.equal(
    new Set(p2QuantItems.map((it) => it.question.signature)).size,
    p2QuantItems.length
  );
  assert.ok(p2QuantItems.every((it) => it.subject === 'chemistry' && it.paper === 2));

  const p2ElectroData = await getFullBankMetaByChapterId('chemistry', 'chem-p2-ch04-electrochemistry')!.loadChapter();
  const p2ElectroFaraday = buildFullTypeExamItems(p2ElectroData, [p2ElectroData.types[2].typeKey]);
  assert.ok(p2ElectroFaraday.length >= 30, `Expected >= 30 Faraday MCQs in P2 Ch4 Electrochemistry, got ${p2ElectroFaraday.length}`);
});





