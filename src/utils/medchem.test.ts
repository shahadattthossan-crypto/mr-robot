import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGRI_CHAPTERS,
  ALL_MASTER_TYPES,
  ALL_STATIC_QUESTIONS,
  getStaticQuestionsForType,
  getTrackStats,
  VARSITY_CHAPTERS,
} from '../data';
import {
  CHEMISTRY_SYLLABUS,
  MATH_SYLLABUS,
  PHYSICS_SYLLABUS,
  SUBJECT_DIRECTORY,
} from '../data/subjects';
import {
  generateCoreCoverageSet,
  generateInfiniteBatch,
  generateMistakeRetrySet,
  getCorePatternCount,
  getCorePatternDefs,
  hasDynamicGeneratorForKey,
} from './chemMathGenerator';
import {
  ANTI_REPEAT_BUFFER_SIZE,
  buildAntiRepeatDeck,
  calculateAdmissionScore,
  formatTimerState,
  pushToAntiRepeatBuffer,
} from './quizEngine';
import { getSmartTopicStatus, toBanglaDigits } from './smartPractice';
import {
  createEmptyProgress,
  recordAnswerInProgress,
  recordInfiniteRoundInProgress,
  toggleTypeMasteredInProgress,
} from './storage';

test('Varsity (JU/CU/RU/GST/JnU) and dedicated Agri sections both have all 10 HSC Chemistry chapters (2 ready + 8 empty placeholders)', () => {
  for (const [label, list] of [
    ['varsity', VARSITY_CHAPTERS],
    ['agri', AGRI_CHAPTERS],
  ] as const) {
    assert.equal(list.length, 10, `${label} should have all 10 HSC Chemistry chapter slots`);
    const ready = list.filter((c) => c.status === 'ready');
    const empty = list.filter((c) => c.status === 'empty');

    assert.equal(ready.length, 2, `${label} should have 2 populated chapters`);
    assert.deepEqual(
      ready.map((c) => c.id),
      ['qualitative', 'periodic'],
      `${label} populated chapters must be qualitative and periodic`
    );
    assert.equal(empty.length, 8, `${label} should have 8 empty placeholder chapters`);
    for (const ch of empty) {
      assert.equal(ch.types.length, 0, `${label} empty chapter ${ch.id} must have 0 types`);
    }
  }
});

test('Subject Hub directory has Physics (21 chapters), Chemistry (10 chapters), and Math (20 chapters)', () => {
  assert.deepEqual(
    SUBJECT_DIRECTORY.map((s) => s.id),
    ['physics', 'chemistry', 'math']
  );
  assert.equal(PHYSICS_SYLLABUS.length, 21);
  assert.equal(CHEMISTRY_SYLLABUS.length, 10);
  assert.equal(MATH_SYLLABUS.length, 20);
  assert.equal(
    CHEMISTRY_SYLLABUS.filter((c) => c.status === 'ready').length,
    2
  );
  assert.equal(
    PHYSICS_SYLLABUS.filter((c) => c.status === 'ready').length,
    15
  );
  assert.equal(
    MATH_SYLLABUS.filter((c) => c.status === 'ready').length,
    10
  );
});

test('Importance leveling strictly uses most/medium/low and covers all 3 levels in both active chapters', () => {
  const allowed = new Set(['most', 'medium', 'low']);
  for (const t of ALL_MASTER_TYPES) {
    assert.ok(allowed.has(t.importance), `Type ${t.id} has invalid importance: ${t.importance}`);
  }

  for (const track of [VARSITY_CHAPTERS, AGRI_CHAPTERS]) {
    for (const ch of track.filter((c) => c.status === 'ready')) {
      const levels = new Set(ch.types.map((t) => t.importance));
      assert.ok(levels.has('most'), `${ch.trackId}/${ch.id} must have Most Imp types`);
      assert.ok(levels.has('medium'), `${ch.trackId}/${ch.id} must have Medium types`);
      assert.ok(levels.has('low'), `${ch.trackId}/${ch.id} must have Low types`);
    }
  }
});

test('Every active MasterType has >= 5 valid static MCQs with 4 unique options', () => {
  assert.ok(ALL_STATIC_QUESTIONS.length >= 215, 'Expected rich JU + CU + RU + GST + JnU + Agri MCQ bank');

  const varsStats = getTrackStats('varsity');
  const agriStats = getTrackStats('agri');
  assert.ok(varsStats.staticMcqCount >= 165, 'Varsity & GST MCQ bank should have >= 165 questions');
  assert.ok(agriStats.staticMcqCount >= 45, 'Agri MCQ bank should have >= 45 questions');

  const juCount = ALL_STATIC_QUESTIONS.filter((q) => /\bJU\b/.test(q.sourceTag)).length;
  const gstCount = ALL_STATIC_QUESTIONS.filter((q) => /\bGST\b/.test(q.sourceTag)).length;
  const ruCount = ALL_STATIC_QUESTIONS.filter((q) => /\bRU\b/.test(q.sourceTag)).length;
  const cuCount = ALL_STATIC_QUESTIONS.filter((q) => /\bCU\b/.test(q.sourceTag)).length;
  assert.ok(juCount >= 20, `Expected >= 20 JU questions, got ${juCount}`);
  assert.ok(gstCount >= 14, `Expected >= 14 GST questions, got ${gstCount}`);
  assert.ok(ruCount >= 50, `Expected >= 50 RU questions, got ${ruCount}`);
  assert.ok(cuCount >= 40, `Expected >= 40 CU questions inside Varsity, got ${cuCount}`);

  for (const t of ALL_MASTER_TYPES) {
    const qs = getStaticQuestionsForType(t.id);
    assert.ok(qs.length >= 5, `Type ${t.id} has only ${qs.length} questions (expected >= 5)`);

    for (const q of qs) {
      assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
      const unique = new Set(q.options.map((o) => o.trim()));
      assert.equal(unique.size, 4, `Question ${q.id} has duplicate options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex <= 3,
        `Question ${q.id} invalid correctIndex`
      );
      assert.ok(q.sourceTag.trim().length > 2, `Question ${q.id} missing sourceTag`);
      assert.ok(
        !/মডেল|স্ট্যান্ডার্ড|মক/.test(q.sourceTag),
        `Question ${q.id} still has synthetic sourceTag: ${q.sourceTag}`
      );
      assert.ok(q.explanation.trim().length > 5, `Question ${q.id} missing explanation`);
      assert.ok(q.shortcutTrick.trim().length > 5, `Question ${q.id} missing shortcutTrick`);
    }
  }
});

test('Stage 1 Core Coverage produces 8-10 distinct sub-patterns with zero repeats, zero NaN/undefined across all Varsity & Agri dynamic types', () => {
  const dynamicTypes = ALL_MASTER_TYPES.filter((t) => t.hasDynamicGenerator);
  assert.ok(dynamicTypes.length >= 15, 'Expected >= 15 dynamic Chemistry generators across JU/CU/RU/GST/JnU Varsity and Agri');

  for (const t of dynamicTypes) {
    assert.ok(
      hasDynamicGeneratorForKey(t.generatorKey),
      `Missing generator for ${t.id} (key=${t.generatorKey})`
    );
    const patternCount = getCorePatternCount(t.generatorKey);
    assert.ok(
      patternCount >= 8 && patternCount <= 10,
      `Generator ${t.generatorKey} has ${patternCount} patterns (expected 8..10)`
    );

    const coreBatch = generateCoreCoverageSet({
      typeId: t.id,
      trackId: t.trackId,
      chapterId: t.chapterId,
      generatorKey: t.generatorKey,
    });
    assert.equal(coreBatch.length, patternCount, `Core set length mismatch for ${t.id}`);

    const seenPatterns = new Set<string>();
    for (const q of coreBatch) {
      assert.ok(q.patternId, `Missing patternId for ${t.id}`);
      assert.ok(q.patternLabel, `Missing patternLabel for ${t.id}`);
      assert.ok(!seenPatterns.has(q.patternId!), `Duplicate patternId ${q.patternId} in core set`);
      seenPatterns.add(q.patternId!);

      assert.equal(q.options.length, 4);
      const unique = new Set(q.options.map((o) => o.trim()));
      assert.equal(unique.size, 4, `Core ${t.id} duplicate options: ${q.options.join('|')}`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      const blob = `${q.question} ${q.options.join(' ')} ${q.explanation} ${q.shortcutTrick}`;
      assert.ok(!blob.includes('NaN'), `Core ${t.id} contains NaN`);
      assert.ok(!blob.includes('undefined'), `Core ${t.id} contains undefined`);
    }

    // Stage 3 Infinite batch check
    const infBatch = generateInfiniteBatch(
      {
        typeId: t.id,
        trackId: t.trackId,
        chapterId: t.chapterId,
        generatorKey: t.generatorKey,
      },
      10
    );
    assert.equal(infBatch.length, 10, `Infinite batch for ${t.id} must have 10 questions`);
  }
});

test('3-Stage Smart Mastery state machine: Core -> Mistake Retry -> Reload Resume -> Covered -> Infinite Unlock', () => {
  const typeId = 'v-qual-t1';
  const generatorKey = 'qual-quantum';
  const patterns = getCorePatternDefs(generatorKey);
  assert.equal(patterns.length, 9);

  let prog = createEmptyProgress();

  // Initial status: Stage 1 Core remaining
  let status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.nextStage, 'core');
  assert.equal(status.statusLabel, 'কোর বাকি');
  assert.equal(status.topicCovered, false);

  // Answer first 4 core patterns: 3 correct, 1 wrong (patterns[1])
  for (let i = 0; i < 4; i++) {
    const isCorrect = i !== 1;
    prog = recordAnswerInProgress(prog, typeId, `q-core-${i}`, isCorrect, false, {
      stage: 'core',
      patternId: patterns[i].id,
      generatorKey,
    });
  }

  // Mid-round status reflects partial progress (4/9)
  status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.nextStage, 'core');
  assert.equal(status.attemptedCoreCount, 4);
  assert.equal(status.mistakeCount, 1);
  assert.equal(status.statusLabel, `কোর বাকি (${toBanglaDigits(4)}/${toBanglaDigits(9)})`);

  // Reloading resumes ONLY the remaining 5 uncovered core patterns
  const resumedCore = generateCoreCoverageSet(
    { typeId, trackId: 'varsity', chapterId: 'qualitative', generatorKey },
    status.normalized.attemptedCorePatternIds
  );
  assert.equal(resumedCore.length, 5);
  assert.deepEqual(
    resumedCore.map((q) => q.patternId),
    patterns.slice(4).map((p) => p.id)
  );

  // Finish remaining 5 core patterns, missing one more (patterns[6])
  for (let i = 4; i < 9; i++) {
    const isCorrect = i !== 6;
    prog = recordAnswerInProgress(prog, typeId, `q-core-${i}`, isCorrect, false, {
      stage: 'core',
      patternId: patterns[i].id,
      generatorKey,
    });
  }

  // After Stage 1 finishes with 2 mistakes -> MUST transition to Stage 2 (NOT infinite!)
  status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.nextStage, 'mistakes');
  assert.equal(status.topicCovered, false);
  assert.equal(status.mistakeCount, 2);
  assert.equal(status.statusLabel, `ভুল সংশোধন বাকি (${toBanglaDigits(2)}টি)`);

  // Stage 2 generates ONLY the 2 missed sub-patterns
  const mistakeBatch = generateMistakeRetrySet(
    { typeId, trackId: 'varsity', chapterId: 'qualitative', generatorKey },
    status.normalized.mistakePatternQueue
  );
  assert.equal(mistakeBatch.length, 2);
  assert.deepEqual(
    mistakeBatch.map((q) => q.patternId),
    [patterns[1].id, patterns[6].id]
  );

  // In Stage 2: user gets patterns[1] right, but misses patterns[6] again
  prog = recordAnswerInProgress(prog, typeId, 'q-fix-1', true, false, {
    stage: 'mistakes',
    patternId: patterns[1].id,
    generatorKey,
  });
  prog = recordAnswerInProgress(prog, typeId, 'q-fix-2', false, false, {
    stage: 'mistakes',
    patternId: patterns[6].id,
    generatorKey,
  });

  // Still 1 mistake left -> remains in Stage 2!
  status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.nextStage, 'mistakes');
  assert.equal(status.mistakeCount, 1);
  assert.deepEqual(status.normalized.mistakePatternQueue, [patterns[6].id]);

  // Now user fixes the last mistake
  prog = recordAnswerInProgress(prog, typeId, 'q-fix-3', true, false, {
    stage: 'mistakes',
    patternId: patterns[6].id,
    generatorKey,
  });

  // Topic is now COVERED and Stage 3 (Infinite) is unlocked!
  status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.nextStage, 'infinite');
  assert.equal(status.topicCovered, true);
  assert.equal(status.mistakeCount, 0);
  assert.equal(status.statusLabel, 'টপিক কভার্ড ✓');
  assert.equal(prog.byType[typeId].mastered, true);

  // Scoring check: 9 correct (+9.00), 3 wrong (-0.75) => net 8.25
  assert.equal(prog.totalPracticed, 12);
  assert.equal(prog.netScore, 8.25);

  // Stage 3 infinite round completion counter increments cleanly
  prog = recordInfiniteRoundInProgress(prog, typeId, generatorKey);
  assert.equal(prog.byType[typeId].smart?.infiniteRoundsCompleted, 1);
});

test('100% Core Coverage accuracy skips Stage 2 and immediately unlocks Stage 3 Infinite Mode', () => {
  const typeId = 'a-qual-t2';
  const generatorKey = 'qual-ksp';
  const patterns = getCorePatternDefs(generatorKey);
  assert.equal(patterns.length, 8);

  let prog = createEmptyProgress();
  for (let i = 0; i < patterns.length; i++) {
    prog = recordAnswerInProgress(prog, typeId, `q-agri-core-${i}`, true, false, {
      stage: 'core',
      patternId: patterns[i].id,
      generatorKey,
    });
  }

  const status = getSmartTopicStatus(generatorKey, prog.byType[typeId]);
  assert.equal(status.topicCovered, true);
  assert.equal(status.nextStage, 'infinite');
  assert.equal(status.mistakeCount, 0);
  assert.equal(status.statusLabel, 'টপিক কভার্ড ✓');
  assert.equal(prog.netScore, 8.0);
});

test('Admission scoring (+1.00 / -0.25), anti-repeat buffer, timer, and manual mastery toggle work accurately', () => {
  const s = calculateAdmissionScore(7, 2, 1);
  assert.equal(s.netScore, 6.5);
  assert.equal(s.accuracyPercent, 78);

  const qs = getStaticQuestionsForType('v-per-t1');
  const recent = qs.slice(0, 3).map((q) => q.id);
  const deck = buildAntiRepeatDeck(qs, recent);
  assert.equal(deck.length, qs.length);
  const firstFreshCount = qs.length - recent.length;
  for (let i = 0; i < firstFreshCount; i++) {
    assert.ok(!recent.includes(deck[i].id), 'Recent question appeared before fresh ones');
  }

  let buf: string[] = [];
  for (let i = 1; i <= 10; i++) {
    buf = pushToAntiRepeatBuffer(buf, `q${i}`);
  }
  assert.equal(buf.length, ANTI_REPEAT_BUFFER_SIZE);
  assert.deepEqual(buf, ['q5', 'q6', 'q7', 'q8', 'q9', 'q10']);

  assert.equal(formatTimerState(0).label, '30 সে.');
  assert.equal(formatTimerState(30).isOvertime, false);
  assert.equal(formatTimerState(34).isOvertime, true);
  assert.equal(formatTimerState(34).label, '+4 সে. ওভারটাইম');

  let prog = createEmptyProgress();
  prog = recordAnswerInProgress(prog, 'a-qual-t1', 'aq-t1-1', true, true);
  prog = recordAnswerInProgress(prog, 'a-qual-t1', 'aq-t1-2', false, true);
  assert.equal(prog.totalPracticed, 2);
  assert.equal(prog.netScore, 0.75);

  prog = toggleTypeMasteredInProgress(prog, 'a-qual-t1');
  assert.equal(prog.byType['a-qual-t1'].mastered, true);
});
