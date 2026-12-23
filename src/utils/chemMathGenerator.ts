import type { ChapterId, QuizQuestion, SmartStage, TrackId } from '../types/chemistry';

type Rng = () => number;

interface GenContext {
  typeId: string;
  trackId: TrackId;
  chapterId: ChapterId;
  stage: SmartStage;
}

export interface SubPatternSpec {
  id: string;
  label: string;
  generate: (ctx: GenContext, rng: Rng) => Omit<QuizQuestion, 'patternId' | 'patternLabel'>;
}

function pickRandom<T>(arr: readonly T[], rng: Rng): T {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle<T>(arr: readonly T[], rng: Rng): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildUniqueOptions(
  correct: string,
  candidates: string[],
  fallbackPool: string[],
  rng: Rng
): { options: [string, string, string, string]; correctIndex: number } {
  const seen = new Set<string>([correct.trim()]);
  const distractors: string[] = [];

  for (const item of [...candidates, ...fallbackPool]) {
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    distractors.push(trimmed);
    if (distractors.length === 3) break;
  }

  let padIdx = 1;
  while (distractors.length < 3) {
    const pad = `${correct} (বিকল্প ${padIdx++})`;
    if (!seen.has(pad)) {
      seen.add(pad);
      distractors.push(pad);
    }
  }

  const mixed = shuffle([correct.trim(), ...distractors], rng);
  const correctIndex = mixed.indexOf(correct.trim());
  return {
    options: [mixed[0], mixed[1], mixed[2], mixed[3]],
    correctIndex,
  };
}

function toSup(n: number): string {
  const map: Record<string, string> = {
    '-': '⁻',
    '0': '⁰',
    '1': '¹',
    '2': '²',
    '3': '³',
    '4': '⁴',
    '5': '⁵',
    '6': '⁶',
    '7': '⁷',
    '8': '⁸',
    '9': '⁹',
  };
  return String(n)
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('');
}

let dynamicCounter = 0;

function nextId(typeId: string, patternId: string): string {
  dynamicCounter += 1;
  return `smart-${typeId}-${patternId}-${Date.now().toString(36)}-${dynamicCounter}`;
}

function tagFor(ctx: GenContext): string {
  const prefix = ctx.trackId === 'agri' ? 'Agri' : 'JU·CU·RU·GST';
  if (ctx.stage === 'core') return `${prefix} কোর কভারেজ`;
  if (ctx.stage === 'mistakes') return `${prefix} ভুল সংশোধন`;
  return `${prefix} ইনফিনিট প্র্যাকটিস`;
}

function makeQ(
  ctx: GenContext,
  patternId: string,
  question: string,
  options: [string, string, string, string],
  correctIndex: number,
  explanation: string,
  shortcutTrick: string
): Omit<QuizQuestion, 'patternId' | 'patternLabel'> {
  return {
    id: nextId(ctx.typeId, patternId),
    typeId: ctx.typeId,
    trackId: ctx.trackId,
    chapterId: ctx.chapterId,
    question,
    options,
    correctIndex,
    explanation,
    shortcutTrick,
    sourceTag: tagFor(ctx),
    isDynamic: true,
  };
}

// =========================================================================
// 1. qual-quantum (9 Unique Sub-Patterns)
// =========================================================================
const VALID_Q_SETS = [
  'n = 2, l = 1, m = -1, s = +½',
  'n = 3, l = 2, m = -2, s = -½',
  'n = 3, l = 1, m = 0, s = +½',
  'n = 4, l = 3, m = +2, s = -½',
  'n = 4, l = 0, m = 0, s = +½',
  'n = 2, l = 0, m = 0, s = -½',
];

const QUAL_QUANTUM_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qq-invalid-l',
    label: 'অবৈধ কোয়ান্টাম সেট (l ≥ n ফাঁদ)',
    generate: (ctx, rng) => {
      const invalids = [
        { text: 'n = 2, l = 2, m = 0, s = +½', reason: 'l কখনোই n-এর সমান (l = 2, n = 2) হতে পারে না।' },
        { text: 'n = 3, l = 3, m = -1, s = -½', reason: 'n = 3 হলে l সর্বোচ্চ 2 হতে পারে (3f অরবিটাল অসম্ভব)।' },
        { text: 'n = 1, l = 1, m = 0, s = +½', reason: 'n = 1 হলে শুধু l = 0 (1s) সম্ভব, 1p অসম্ভব।' },
      ];
      const bad = pickRandom(invalids, rng);
      const goods = shuffle(VALID_Q_SETS, rng).slice(0, 3);
      const { options, correctIndex } = buildUniqueOptions(bad.text, goods, VALID_Q_SETS, rng);
      return makeQ(
        ctx,
        'qq-invalid-l',
        'কোয়ান্টাম সংখ্যার নিয়ম (l < n) অনুযায়ী নিচের কোন সেটটি অসম্ভব?',
        options,
        correctIndex,
        `${bad.text} অবৈধ, কারণ ${bad.reason}`,
        'সহকারী কোয়ান্টাম সংখ্যা l সর্বদা 0 থেকে (n−1) এর মধ্যে থাকে।'
      );
    },
  },
  {
    id: 'qq-invalid-m',
    label: 'অবৈধ কোয়ান্টাম সেট (|m| > l ফাঁদ)',
    generate: (ctx, rng) => {
      const invalids = [
        { text: 'n = 3, l = 1, m = +2, s = +½', reason: 'l = 1 হলে m কেবল -1, 0, +1 হতে পারে; +2 অসম্ভব।' },
        { text: 'n = 2, l = 0, m = -1, s = +½', reason: 'l = 0 (s-অরবিটাল) হলে m কেবল 0 হতে পারে।' },
        { text: 'n = 4, l = 2, m = -3, s = -½', reason: 'l = 2 হলে |m| ≤ 2 হতে হবে, তাই m = -3 অসম্ভব।' },
      ];
      const bad = pickRandom(invalids, rng);
      const goods = shuffle(VALID_Q_SETS, rng).slice(0, 3);
      const { options, correctIndex } = buildUniqueOptions(bad.text, goods, VALID_Q_SETS, rng);
      return makeQ(
        ctx,
        'qq-invalid-m',
        'চুম্বকীয় কোয়ান্টাম সংখ্যা (m)-এর শর্ত ভঙ্গ করে নিচের কোন সেটটি?',
        options,
        correctIndex,
        `${bad.text} অসম্ভব, কারণ ${bad.reason}`,
        'শর্টকাট চেক: |m| কখনোই l-এর চেয়ে বড় হতে পারে না।'
      );
    },
  },
  {
    id: 'qq-invalid-s',
    label: 'অবৈধ স্পিন কোয়ান্টাম সংখ্যা (s ≠ ±½)',
    generate: (ctx, rng) => {
      const invalids = [
        { text: 'n = 3, l = 2, m = 0, s = +1', reason: 'ইলেকট্রনের স্পিন s কেবল +½ বা -½ হতে পারে।' },
        { text: 'n = 2, l = 1, m = 0, s = 0', reason: 'স্পিন কোয়ান্টাম সংখ্যা s কখনো 0 হতে পারে না।' },
        { text: 'n = 4, l = 1, m = -1, s = -1', reason: 's-এর অনুমোদিত মান শুধু +½ এবং -½।' },
      ];
      const bad = pickRandom(invalids, rng);
      const goods = shuffle(VALID_Q_SETS, rng).slice(0, 3);
      const { options, correctIndex } = buildUniqueOptions(bad.text, goods, VALID_Q_SETS, rng);
      return makeQ(
        ctx,
        'qq-invalid-s',
        'ইলেকট্রনের জন্য নিচের কোন কোয়ান্টাম সংখ্যার সেটটি স্পিন নিয়মের কারণে অবৈধ?',
        options,
        correctIndex,
        `${bad.text} অবৈধ, কারণ ${bad.reason}`,
        '৩-চেক নিয়ম: l < n, |m| ≤ l, এবং s = ±½।'
      );
    },
  },
  {
    id: 'qq-orbital-count',
    label: 'প্রধান শক্তিস্তরে মোট অরবিটাল (n²)',
    generate: (ctx, rng) => {
      const nVal = pickRandom([2, 3, 4, 5], rng);
      const ans = nVal * nVal;
      const correct = `${ans}টি`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`${2 * ans}টি`, `${2 * nVal}টি`, `${ans + nVal}টি`, `${Math.max(1, ans - 2)}টি`],
        ['4টি', '9টি', '16টি', '25টি', '32টি'],
        rng
      );
      return makeQ(
        ctx,
        'qq-orbital-count',
        `প্রধান শক্তিস্তর n = ${nVal}-এ মোট অরবিটাল সংখ্যা কতটি?`,
        options,
        correctIndex,
        `n-তম প্রধান শক্তিস্তরে মোট অরবিটাল = n² = ${nVal}² = ${ans}টি।`,
        `কক্ষপথে অরবিটাল চাইলে n² (${ans}), ইলেকট্রন চাইলে 2n² (${2 * ans})।`
      );
    },
  },
  {
    id: 'qq-electron-count',
    label: 'প্রধান শক্তিস্তরে সর্বোচ্চ ইলেকট্রন (2n²)',
    generate: (ctx, rng) => {
      const nVal = pickRandom([2, 3, 4, 5], rng);
      const ans = 2 * nVal * nVal;
      const correct = `${ans}টি`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`${nVal * nVal}টি`, `${4 * nVal}টি`, `${ans - 2}টি`, `${ans + 4}টি`],
        ['8টি', '18টি', '32টি', '50টি'],
        rng
      );
      return makeQ(
        ctx,
        'qq-electron-count',
        `প্রধান শক্তিস্তর n = ${nVal}-এ সর্বোচ্চ কতটি ইলেকট্রন থাকতে পারে?`,
        options,
        correctIndex,
        `সর্বোচ্চ ইলেকট্রন ধারণক্ষমতা = 2n² = 2 × ${nVal}² = ${ans}টি।`,
        `ইলেকট্রন = 2n²; n=${nVal} হলে 2 × ${nVal * nVal} = ${ans}টি।`
      );
    },
  },
  {
    id: 'qq-subshell-capacity',
    label: 'উপস্তরে অরবিটাল (2l+1) ও ইলেকট্রন ধারণক্ষমতা',
    generate: (ctx, rng) => {
      const cases = [
        { name: 'p-উপস্তরে (l = 1)', l: 1, orb: 3, elec: 6 },
        { name: 'd-উপস্তরে (l = 2)', l: 2, orb: 5, elec: 10 },
        { name: 'f-উপস্তরে (l = 3)', l: 3, orb: 7, elec: 14 },
        { name: 'g-উপস্তরে (l = 4)', l: 4, orb: 9, elec: 18 },
      ];
      const c = pickRandom(cases, rng);
      const askElec = rng() > 0.45;
      const ans = askElec ? `${c.elec}টি` : `${c.orb}টি`;
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        [`${askElec ? c.orb : c.elec}টি`, `${c.orb + 2}টি`, `${c.elec - 2}টি`, `${c.l * 2}টি`],
        ['3টি', '5টি', '6টি', '7টি', '10টি', '14টি'],
        rng
      );
      return makeQ(
        ctx,
        'qq-subshell-capacity',
        askElec
          ? `${c.name} সর্বোচ্চ কতটি ইলেকট্রন থাকতে পারে?`
          : `${c.name} মোট অরবিটাল সংখ্যা কতটি?`,
        options,
        correctIndex,
        askElec
          ? `উপস্তরে সর্বোচ্চ ইলেকট্রন = 2(2l+1) = 2(2×${c.l}+1) = ${c.elec}টি।`
          : `উপস্তরে অরবিটাল = (2l+1) = 2×${c.l}+1 = ${c.orb}টি।`,
        'উপস্তরে অরবিটাল = (2ℓ+1); সর্বোচ্চ ইলেকট্রন = 2(2ℓ+1)।'
      );
    },
  },
  {
    id: 'qq-radial-node',
    label: 'রেডিয়াল / গোলকীয় নোড (n − l − 1)',
    generate: (ctx, rng) => {
      const cases = [
        { orb: '2s', n: 2, l: 0 },
        { orb: '3s', n: 3, l: 0 },
        { orb: '3p', n: 3, l: 1 },
        { orb: '3d', n: 3, l: 2 },
        { orb: '4p', n: 4, l: 1 },
        { orb: '4d', n: 4, l: 2 },
        { orb: '4f', n: 4, l: 3 },
      ];
      const c = pickRandom(cases, rng);
      const radial = c.n - c.l - 1;
      const { options, correctIndex } = buildUniqueOptions(
        `${radial}টি`,
        [`${c.n - 1}টি`, `${c.l}টি`, `${radial + 1}টি`, `${Math.max(0, radial - 1)}টি`],
        ['0টি', '1টি', '2টি', '3টি', '4টি'],
        rng
      );
      return makeQ(
        ctx,
        'qq-radial-node',
        `${c.orb} অরবিটালে রেডিয়াল (গোলকীয়) নোডের সংখ্যা কতটি?`,
        options,
        correctIndex,
        `${c.orb}-এর জন্য n = ${c.n}, l = ${c.l}। রেডিয়াল নোড = n − l − 1 = ${c.n} − ${c.l} − 1 = ${radial}টি।`,
        'রেডিয়াল নোড = n − l − 1 (d বা f-এর প্রথম অরবিটালে রেডিয়াল নোড ০টি)।'
      );
    },
  },
  {
    id: 'qq-total-angular-node',
    label: 'মোট নোড (n − 1) ও কৌণিক নোড (l)',
    generate: (ctx, rng) => {
      const cases = [
        { orb: '3p', n: 3, l: 1 },
        { orb: '3d', n: 3, l: 2 },
        { orb: '4s', n: 4, l: 0 },
        { orb: '4d', n: 4, l: 2 },
        { orb: '4f', n: 4, l: 3 },
      ];
      const c = pickRandom(cases, rng);
      const askAngular = rng() > 0.5;
      const ans = askAngular ? c.l : c.n - 1;
      const { options, correctIndex } = buildUniqueOptions(
        `${ans}টি`,
        [`${askAngular ? c.n - 1 : c.l}টি`, `${c.n}টি`, `${Math.max(0, c.n - c.l - 1)}টি`, `${ans + 1}টি`],
        ['0টি', '1টি', '2টি', '3টি', '4টি'],
        rng
      );
      return makeQ(
        ctx,
        'qq-total-angular-node',
        askAngular
          ? `${c.orb} অরবিটালে কৌণিক নোড (নডাল তল) কতটি?`
          : `${c.orb} অরবিটালে মোট নোডের সংখ্যা কতটি?`,
        options,
        correctIndex,
        askAngular
          ? `${c.orb}-এর জন্য l = ${c.l}, তাই কৌণিক নোড = l = ${c.l}টি।`
          : `${c.orb}-এর জন্য n = ${c.n}, তাই মোট নোড = n − 1 = ${c.n - 1}টি।`,
        'কৌণিক নোড = l; মোট নোড = n − 1।'
      );
    },
  },
  {
    id: 'qq-aufbau-order',
    label: 'আউফবাউ (n + l) শক্তিক্রম ও সমান (n + l) ফাঁদ',
    generate: (ctx, rng) => {
      const tieSets = [
        { pair: ['4s', '3p', '3d', '4p'], lowest: '3p', highest: '4p', detail: '3p(4), 4s(4), 3d(5), 4p(5)' },
        { pair: ['5s', '4p', '3d', '4d'], lowest: '3d', highest: '4d', detail: '3d(5), 4p(5), 5s(5), 4d(6)' },
        { pair: ['4f', '5d', '6p', '6s'], lowest: '6s', highest: '6p', detail: '6s(6), 4f(7), 5d(7), 6p(7)' },
      ];
      const set = pickRandom(tieSets, rng);
      const askHighest = rng() > 0.5;
      const ans = askHighest ? set.highest : set.lowest;
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        set.pair.filter((x) => x !== ans),
        ['3s', '4s', '3d', '4d'],
        rng
      );
      return makeQ(
        ctx,
        'qq-aufbau-order',
        askHighest
          ? 'আউফবাউ (n+l) নীতি অনুযায়ী নিচের কোন অরবিটালের শক্তি সবচেয়ে বেশি (সর্বশেষে ইলেকট্রন প্রবেশ করবে)?'
          : 'আউফবাউ (n+l) নীতি অনুযায়ী নিচের কোন অরবিটালের শক্তি সবচেয়ে কম (সবার আগে ইলেকট্রন প্রবেশ করবে)?',
        options,
        correctIndex,
        `(n+l) মান: ${set.detail}। (n+l) সমান হলে যার n কম তার শক্তি কম। তাই উত্তর ${ans}।`,
        '(n+l) কম → আগে প্রবেশ; (n+l) সমান হলে n কম → আগে প্রবেশ।'
      );
    },
  },
];

// =========================================================================
// 2. qual-config (8 Unique Sub-Patterns)
// =========================================================================
const QUAL_CONFIG_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qc-unpaired-d1-d5',
    label: 'd¹–d⁵ আয়নে অযুগ্ম ইলেকট্রন সংখ্যা',
    generate: (ctx, rng) => {
      const ions = [
        { sym: 'Mn²⁺ (Z=25)', cfg: '3d⁵4s⁰', unpaired: 5 },
        { sym: 'Fe³⁺ (Z=26)', cfg: '3d⁵4s⁰', unpaired: 5 },
        { sym: 'Cr³⁺ (Z=24)', cfg: '3d³4s⁰', unpaired: 3 },
        { sym: 'Ti³⁺ (Z=22)', cfg: '3d¹4s⁰', unpaired: 1 },
        { sym: 'V³⁺ (Z=23)', cfg: '3d²4s⁰', unpaired: 2 },
      ];
      const item = pickRandom(ions, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `${item.unpaired}টি`,
        ['1টি', '2টি', '3টি', '4টি', '5টি'],
        ['0টি'],
        rng
      );
      return makeQ(
        ctx,
        'qc-unpaired-d1-d5',
        `ভিত্তি অবস্থায় ${item.sym} আয়নে অযুগ্ম (বিজোড়) ইলেকট্রন কতটি?`,
        options,
        correctIndex,
        `${item.sym}-এর বিন্যাস [Ar]${item.cfg}। হুন্ডের নীতি অনুযায়ী এর অযুগ্ম ইলেকট্রন = ${item.unpaired}টি।`,
        'd¹–d⁵ অরবিটালে অযুগ্ম ইলেকট্রন সরাসরি d-এর ইলেকট্রন সংখ্যার সমান।'
      );
    },
  },
  {
    id: 'qc-unpaired-d6-d9',
    label: 'd⁶–d⁹ আয়নে অযুগ্ম ইলেকট্রন (10 − d শর্টকাট)',
    generate: (ctx, rng) => {
      const ions = [
        { sym: 'Fe²⁺ (Z=26)', cfg: '3d⁶4s⁰', unpaired: 4 },
        { sym: 'Co²⁺ (Z=27)', cfg: '3d⁷4s⁰', unpaired: 3 },
        { sym: 'Ni²⁺ (Z=28)', cfg: '3d⁸4s⁰', unpaired: 2 },
        { sym: 'Cu²⁺ (Z=29)', cfg: '3d⁹4s⁰', unpaired: 1 },
      ];
      const item = pickRandom(ions, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `${item.unpaired}টি`,
        ['1টি', '2টি', '3টি', '4টি', '5টি'],
        ['0টি'],
        rng
      );
      return makeQ(
        ctx,
        'qc-unpaired-d6-d9',
        `${item.sym} আয়নটিতে অযুগ্ম ইলেকট্রন সংখ্যা কতটি?`,
        options,
        correctIndex,
        `${item.sym}-এর বিন্যাস [Ar]${item.cfg}। d⁶–d⁹ হলে অযুগ্ম = (10 − d) = ${item.unpaired}টি।`,
        'd⁶–d¹⁰-এর ক্ষেত্রে অযুগ্ম ইলেকট্রন = (10 − d)!'
      );
    },
  },
  {
    id: 'qc-diamagnetic-d10',
    label: 'শূন্য অযুগ্ম ইলেকট্রন (d⁰ / d¹⁰ ডায়াম্যাগনেটিক ফাঁদ)',
    generate: (ctx, rng) => {
      const cases = [
        { ion: 'Zn²⁺', traps: ['Fe²⁺', 'Cu²⁺', 'Ni²⁺'], exp: 'Zn²⁺ ([Ar]3d¹⁰)-এ কোনো অযুগ্ম ইলেকট্রন নেই (0টি)।' },
        { ion: 'Cu⁺', traps: ['Cu²⁺', 'Mn²⁺', 'Cr³⁺'], exp: 'Cu⁺ ([Ar]3d¹⁰)-এ সব ইলেকট্রন যুগ্ম (অযুগ্ম = 0টি)।' },
        { ion: 'Sc³⁺', traps: ['Ti³⁺', 'Fe³⁺', 'Co²⁺'], exp: 'Sc³⁺ ([Ar]3d⁰4s⁰)-এ অযুগ্ম ইলেকট্রন 0টি।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ion, c.traps, ['V³⁺'], rng);
      return makeQ(
        ctx,
        'qc-diamagnetic-d10',
        'নিচের কোন আয়নটিতে কোনো অযুগ্ম ইলেকট্রন নেই (ডায়াম্যাগনেটিক)?',
        options,
        correctIndex,
        c.exp,
        'd⁰ (Sc³⁺) এবং d¹⁰ (Cu⁺, Zn²⁺) আয়নে অযুগ্ম ইলেকট্রন = 0।'
      );
    },
  },
  {
    id: 'qc-cr-cu-exception',
    label: 'Cr(24) ও Cu(29) আউফবাউ ব্যতিক্রম',
    generate: (ctx, rng) => {
      const cases = [
        { el: 'Cr (24)', ans: '[Ar]3d⁵4s¹', wrong: ['[Ar]3d⁴4s²', '[Ar]3d⁶4s⁰', '[Ar]3d³4s²'], note: 'অর্ধপূর্ণ 3d⁵ বেশি সুস্থিত' },
        { el: 'Cu (29)', ans: '[Ar]3d¹⁰4s¹', wrong: ['[Ar]3d⁹4s²', '[Ar]3d¹⁰4s⁰', '[Ar]3d⁸4s²'], note: 'পরিপূর্ণ 3d¹⁰ বেশি সুস্থিত' },
      ];
      const ex = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(ex.ans, ex.wrong, ['[Ar]3d⁵4s²'], rng);
      return makeQ(
        ctx,
        'qc-cr-cu-exception',
        `${ex.el} পরমাণুর সঠিক ইলেকট্রন বিন্যাস কোনটি?`,
        options,
        correctIndex,
        `${ex.el}-এ ${ex.note}, তাই 4s থেকে ১টি ইলেকট্রন 3d-তে গিয়ে ${ex.ans} হয়।`,
        `৩য় পর্যায়ের ২ মহা-ব্যতিক্রম: Cr = 3d⁵4s¹, Cu = 3d¹⁰4s¹।`
      );
    },
  },
  {
    id: 'qc-4d-exception',
    label: 'Mo(42), Ag(47), Pd(46) 4d-ব্যতিক্রম',
    generate: (ctx, rng) => {
      const cases = [
        { el: 'Mo (42)', ans: '[Kr]4d⁵5s¹', wrong: ['[Kr]4d⁴5s²', '[Kr]4d⁶5s⁰', '[Kr]4d⁵5s²'], note: 'অর্ধপূর্ণ 4d⁵ সুস্থিতি' },
        { el: 'Ag (47)', ans: '[Kr]4d¹⁰5s¹', wrong: ['[Kr]4d⁹5s²', '[Kr]4d¹⁰5s⁰', '[Kr]4d⁸5s²'], note: 'পরিপূর্ণ 4d¹⁰ সুস্থিতি' },
        { el: 'Pd (46)', ans: '[Kr]4d¹⁰5s⁰', wrong: ['[Kr]4d⁸5s²', '[Kr]4d⁹5s¹', '[Kr]4d¹⁰5s¹'], note: '5s থেকে ২টিই 4d-তে এসে পূর্ণ 4d¹⁰ গড়ে' },
      ];
      const ex = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(ex.ans, ex.wrong, ['[Kr]4d⁷5s²'], rng);
      return makeQ(
        ctx,
        'qc-4d-exception',
        `আউফবাউ ব্যতিক্রম মেনে ${ex.el} পরমাণুর সঠিক ইলেকট্রন বিন্যাস কোনটি?`,
        options,
        correctIndex,
        `${ex.el}-এ ${ex.note}, তাই সঠিক বিন্যাস ${ex.ans}।`,
        '4d ব্যতিক্রম: Mo = 4d⁵5s¹, Pd = 4d¹⁰5s⁰, Ag = 4d¹⁰5s¹।'
      );
    },
  },
  {
    id: 'qc-4s-removal',
    label: 'ক্যাটায়ন গঠনে আগে 4s থেকে ইলেকট্রন অপসারণ',
    generate: (ctx, rng) => {
      const cases = [
        { ion: 'Fe²⁺ (26)', ans: '[Ar]3d⁶4s⁰', wrong: ['[Ar]3d⁴4s²', '[Ar]3d⁵4s¹', '[Ar]3d⁷4s⁰'] },
        { ion: 'Mn²⁺ (25)', ans: '[Ar]3d⁵4s⁰', wrong: ['[Ar]3d³4s²', '[Ar]3d⁴4s¹', '[Ar]3d⁶4s⁰'] },
        { ion: 'Cr³⁺ (24)', ans: '[Ar]3d³4s⁰', wrong: ['[Ar]3d²4s¹', '[Ar]3d¹4s²', '[Ar]3d⁴4s⁰'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['[Ar]3d⁵4s²'], rng);
      return makeQ(
        ctx,
        'qc-4s-removal',
        `${c.ion} আয়নের সঠিক ইলেকট্রন বিন্যাস নিচের কোনটি?`,
        options,
        correctIndex,
        `আয়ন গঠনে সর্ববহিঃস্থ কক্ষপথ 4s থেকে আগে ইলেকট্রন সরে, পরে প্রয়োজনে 3d থেকে। তাই ${c.ion} = ${c.ans}।`,
        'প্রবেশ আগে 4s-এ হলেও অপসারণও সবার আগে 4s থেকেই হয়!'
      );
    },
  },
  {
    id: 'qc-hund-pauli',
    label: 'হুন্ডের নীতি বনাম পাউলির বর্জন নীতি',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'সমশক্তিসম্পন্ন অরবিটালে ইলেকট্রনগুলো সর্বাধিক অযুগ্ম অবস্থায় একমুখী স্পিনে প্রবেশ করে — এটি কোন নীতি?',
          ans: 'হুন্ডের নীতি',
          wrong: ['পাউলির বর্জন নীতি', 'আউফবাউ নীতি', 'হাইজেনবার্গ নীতি'],
          exp: 'সমশক্তির (ডিজেনারেট) অরবিটালে সর্বাধিক অযুগ্ম ও সমমুখী স্পিনে ইলেকট্রন বিন্যাস হলো হুন্ডের নীতি।',
          trick: 'সর্বাধিক অযুগ্ম ও সমমুখী স্পিন = হুন্ডের নীতি।',
        },
        {
          q: 'একটি পরমাণুর দুটি ইলেকট্রনের চারটি কোয়ান্টাম সংখ্যার মান কখনো সমান হতে পারে না — এটি কোন নীতি?',
          ans: 'পাউলির বর্জন নীতি',
          wrong: ['হুন্ডের নীতি', 'আউফবাউ নীতি', 'প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব'],
          exp: 'অন্তত স্পিন কোয়ান্টাম সংখ্যা (s) ভিন্ন হতে হবে — এটিই পাউলির বর্জন নীতি।',
          trick: 'চারটি কোয়ান্টাম সংখ্যা এক নয় = পাউলির বর্জন নীতি।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['বোরের তত্ত্ব'], rng);
      return makeQ(ctx, 'qc-hund-pauli', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qc-last-electron-nl',
    label: 'সর্বশেষ ইলেকট্রনের (n, l) মান শনাক্তকরণ',
    generate: (ctx, rng) => {
      const cases = [
        { el: 'Na (11)', orb: '3s¹', ans: 'n = 3, l = 0', wrong: ['n = 3, l = 1', 'n = 2, l = 1', 'n = 4, l = 0'] },
        { el: 'Cl (17)', orb: '3p⁵', ans: 'n = 3, l = 1', wrong: ['n = 3, l = 0', 'n = 3, l = 2', 'n = 2, l = 1'] },
        { el: 'Fe (26)', orb: '3d⁶', ans: 'n = 3, l = 2', wrong: ['n = 4, l = 0', 'n = 4, l = 2', 'n = 3, l = 1'] },
        { el: 'Ca (20)', orb: '4s²', ans: 'n = 4, l = 0', wrong: ['n = 3, l = 2', 'n = 4, l = 1', 'n = 3, l = 0'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['n = 2, l = 0'], rng);
      return makeQ(
        ctx,
        'qc-last-electron-nl',
        `${c.el} পরমাণুর সর্বশেষ প্রবেশকৃত ইলেকট্রনটির (${c.orb}) প্রধান ও সহকারী কোয়ান্টাম সংখ্যা কত?`,
        options,
        correctIndex,
        `${c.el}-এর সর্বশেষ ইলেকট্রন ${c.orb} অরবিটালে প্রবেশ করে, যার জন্য ${c.ans}।`,
        's→0, p→1, d→2, f→3; সামনের সংখ্যাটিই n।'
      );
    },
  },
];

// =========================================================================
// 3. qual-ksp (8 Unique Sub-Patterns)
// =========================================================================
const QUAL_KSP_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qk-ab-forward',
    label: 'AB লবণ (Kₛₚ = S²) হিসাব',
    generate: (ctx, rng) => {
      const salt = pickRandom(['AgCl', 'BaSO₄', 'CaSO₄'], rng);
      const exp = pickRandom([3, 4, 5, 6], rng);
      const kExp = exp * 2;
      const correct = `1 × 10${toSup(-kExp)}`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`4 × 10${toSup(-kExp)}`, `1 × 10${toSup(-(kExp - 2))}`, `2 × 10${toSup(-kExp)}`, `1 × 10${toSup(-exp)}`],
        [`1 × 10${toSup(-(kExp + 2))}`],
        rng
      );
      return makeQ(
        ctx,
        'qk-ab-forward',
        `${salt}-এর মোলার দ্রাব্যতা S = 10${toSup(-exp)} mol·L⁻¹ হলে Kₛₚ কত?`,
        options,
        correctIndex,
        `${salt} (AB ধরন) ⇒ Kₛₚ = S² = (10${toSup(-exp)})² = ${correct}।`,
        'AB লবণ ⇒ Kₛₚ = S² (ঘাত দ্বিগুণ করো)।'
      );
    },
  },
  {
    id: 'qk-ab2-forward',
    label: 'AB₂ / A₂B লবণ (Kₛₚ = 4S³) হিসাব',
    generate: (ctx, rng) => {
      const salt = pickRandom(['PbCl₂', 'Mg(OH)₂', 'Ag₂CrO₄', 'CaF₂'], rng);
      const exp = pickRandom([3, 4, 5], rng);
      const kExp = exp * 3;
      const correct = `4 × 10${toSup(-kExp)}`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`1 × 10${toSup(-kExp)}`, `2 × 10${toSup(-kExp)}`, `4 × 10${toSup(-(kExp - exp))}`, `27 × 10${toSup(-kExp)}`],
        [`8 × 10${toSup(-kExp)}`],
        rng
      );
      return makeQ(
        ctx,
        'qk-ab2-forward',
        `${salt}-এর মোলার দ্রাব্যতা S = 10${toSup(-exp)} M হলে এর Kₛₚ কত?`,
        options,
        correctIndex,
        `${salt} (AB₂/A₂B ধরন) ⇒ Kₛₚ = 4S³ = 4 × (10${toSup(-exp)})³ = ${correct}।`,
        'AB₂ বা A₂B ⇒ 4S³ (সহগ 4, ঘাত ৩ গুণ)।'
      );
    },
  },
  {
    id: 'qk-ab3-a3b2-forward',
    label: 'AB₃ (27S⁴) ও A₃B₂ (108S⁵) উচ্চ-সহগ শর্টকাট',
    generate: (ctx, rng) => {
      const salts = [
        { formula: 'Al(OH)₃', type: 'AB₃', coef: 27, power: 4 },
        { formula: 'Fe(OH)₃', type: 'AB₃', coef: 27, power: 4 },
        { formula: 'Ca₃(PO₄)₂', type: 'A₃B₂', coef: 108, power: 5 },
      ];
      const salt = pickRandom(salts, rng);
      const exp = pickRandom([3, 4], rng);
      const kExp = exp * salt.power;
      const correct = `${salt.coef} × 10${toSup(-kExp)}`;
      const wrongCoef = salt.coef === 27 ? 9 : 36;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`${wrongCoef} × 10${toSup(-kExp)}`, `4 × 10${toSup(-kExp)}`, `${salt.coef} × 10${toSup(-(kExp - exp))}`],
        [`1 × 10${toSup(-kExp)}`],
        rng
      );
      return makeQ(
        ctx,
        'qk-ab3-a3b2-forward',
        `${salt.formula} (${salt.type}) লবণের দ্রাব্যতা S = 10${toSup(-exp)} M হলে Kₛₚ কত?`,
        options,
        correctIndex,
        `${salt.type} ⇒ Kₛₚ = ${salt.coef}S${toSup(salt.power)} = ${correct}।`,
        'মুখস্থ কোড: AB=S², AB₂=4S³, AB₃=27S⁴, A₃B₂=108S⁵।'
      );
    },
  },
  {
    id: 'qk-reverse-s',
    label: 'Kₛₚ থেকে মোলার দ্রাব্যতা S নির্ণয়',
    generate: (ctx, rng) => {
      const cases = [
        { salt: 'AgCl', ksp: '4 × 10⁻¹⁰', ans: '2 × 10⁻⁵ M', exp: 'S = √(4×10⁻¹⁰) = 2×10⁻⁵ M' },
        { salt: 'BaSO₄', ksp: '1.6 × 10⁻⁹', ans: '4 × 10⁻⁵ M', exp: 'S = √(16×10⁻¹⁰) = 4×10⁻⁵ M' },
        { salt: 'PbCl₂', ksp: '3.2 × 10⁻¹¹', ans: '2 × 10⁻⁴ M', exp: '4S³ = 32×10⁻¹² ⇒ S³ = 8×10⁻¹² ⇒ S = 2×10⁻⁴ M' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.ans,
        ['2 × 10⁻⁵ M', '4 × 10⁻⁵ M', '2 × 10⁻⁴ M', '1 × 10⁻⁵ M'],
        ['4 × 10⁻⁴ M'],
        rng
      );
      return makeQ(
        ctx,
        'qk-reverse-s',
        `${c.salt}-এর Kₛₚ = ${c.ksp} হলে এর মোলার দ্রাব্যতা (S) কত?`,
        options,
        correctIndex,
        `${c.exp}।`,
        'দশমিক ডানে সরিয়ে ঘাতকে জোড় (√) বা ৩-এর গুণিতক (∛) বানাও!'
      );
    },
  },
  {
    id: 'qk-reverse-ion',
    label: 'Kₛₚ থেকে [OH⁻] বা 2S আয়ন ঘনমাত্রা ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        { salt: 'Mg(OH)₂', ksp: '4 × 10⁻¹²', ans: '2 × 10⁻⁴ M', exp: '4S³ = 4×10⁻¹² ⇒ S = 10⁻⁴ M ⇒ [OH⁻] = 2S = 2×10⁻⁴ M' },
        { salt: 'Ca(OH)₂', ksp: '3.2 × 10⁻⁸', ans: '4 × 10⁻³ M', exp: '4S³ = 32×10⁻⁹ ⇒ S = 2×10⁻³ M ⇒ [OH⁻] = 2S = 4×10⁻³ M' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.ans,
        ['1 × 10⁻⁴ M', '2 × 10⁻³ M', '4 × 10⁻⁴ M', '8 × 10⁻⁴ M'],
        ['2 × 10⁻⁴ M', '4 × 10⁻³ M'],
        rng
      );
      return makeQ(
        ctx,
        'qk-reverse-ion',
        `${c.salt}-এর Kₛₚ = ${c.ksp} হলে সম্পৃক্ত দ্রবণে [OH⁻] ঘনমাত্রা কত?`,
        options,
        correctIndex,
        `${c.exp}।`,
        'ফাঁদ সতর্কতা: M(OH)₂-এ [OH⁻] = 2S; শুধু S দাগিয়ো না!'
      );
    },
  },
  {
    id: 'qk-ph-max-cation',
    label: 'নির্দিষ্ট pH দ্রবণে সর্বোচ্চ [Mg²⁺] নির্ণয়',
    generate: (ctx, rng) => {
      const cases = [
        { ph: 10, poh: 4, coef: 2, exp: 11, ans: '2 × 10⁻³ mol/L' },
        { ph: 11, poh: 3, coef: 4, exp: 11, ans: '4 × 10⁻⁵ mol/L' },
        { ph: 10, poh: 4, coef: 5, exp: 12, ans: '5 × 10⁻⁴ mol/L' },
      ];
      const pc = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        pc.ans,
        [
          `${pc.coef} × 10${toSup(-(pc.exp - pc.poh))} mol/L`,
          `${pc.coef} × 10${toSup(-(pc.exp - 2 * pc.poh + 2))} mol/L`,
          `${pc.coef} × 10${toSup(-(pc.exp - 2 * pc.poh - 2))} mol/L`,
        ],
        ['1 × 10⁻⁴ mol/L'],
        rng
      );
      return makeQ(
        ctx,
        'qk-ph-max-cation',
        `pH = ${pc.ph} দ্রবণে সর্বোচ্চ কত mol/L Mg²⁺ থাকতে পারে? [Mg(OH)₂-এর Kₛₚ = ${pc.coef} × 10${toSup(-pc.exp)}]`,
        options,
        correctIndex,
        `pOH = 14 − ${pc.ph} = ${pc.poh} ⇒ [OH⁻] = 10${toSup(-pc.poh)} M ⇒ [Mg²⁺] = Kₛₚ/[OH⁻]² = ${pc.ans}।`,
        `আগে pOH = 14 − pH; তারপর Kₛₚ-কে 10${toSup(-2 * pc.poh)} দিয়ে ভাগ করো।`
      );
    },
  },
  {
    id: 'qk-kip-precipitate',
    label: 'অধঃক্ষেপণের শর্ত (Kᵢₚ > Kₛₚ) ও সম-আয়ন প্রভাব',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'কোনো লবণের দ্রবণ থেকে অধঃক্ষেপ পড়ার (অতিপৃক্ত অবস্থার) আবশ্যিক শর্ত কোনটি?',
          ans: 'Kᵢₚ > Kₛₚ',
          wrong: ['Kᵢₚ < Kₛₚ', 'Kᵢₚ = Kₛₚ', 'Kᵢₚ = 0'],
          exp: 'আয়নিক গুণফল Kᵢₚ যখন দ্রাব্যতা গুণফল Kₛₚ-এর চেয়ে বড় হয়, তখনই অধঃক্ষেপ পড়ে।',
          trick: 'Kᵢₚ > Kₛₚ = অধঃক্ষেপ; Kᵢₚ = Kₛₚ = সম্পৃক্ত; Kᵢₚ < Kₛₚ = অসম্পৃক্ত।',
        },
        {
          q: 'AgCl-এর সম্পৃক্ত দ্রবণে সামান্য NaCl যোগ করলে সম-আয়ন প্রভাবে AgCl-এর দ্রাব্যতা কী হয়?',
          ans: 'হ্রাস পায় (কমে যায়)',
          wrong: ['বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'শূন্য হয়ে Kₛₚ বদলে যায়'],
          exp: 'সম-আয়ন (Cl⁻) যোগ করলে লা-শাতেলিয়ার নীতিতে বিক্রিয়া পশ্চাৎমুখী হয়ে AgCl-এর দ্রাব্যতা কমে; তবে Kₛₚ ধ্রুব থাকে।',
          trick: 'সম-আয়ন যোগে দ্রাব্যতা কমে, কিন্তু Kₛₚ শুধু তাপমাত্রার উপর নির্ভরশীল।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['অসীম হয়'], rng);
      return makeQ(ctx, 'qk-kip-precipitate', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qk-unit-formula',
    label: 'Kₛₚ-এর একক (mol·L⁻¹)ˣ⁺ʸ নির্ণয়',
    generate: (ctx, rng) => {
      const cases = [
        { salt: 'AgCl (AB)', unit: 'mol²·L⁻²', wrong: ['mol·L⁻¹', 'mol³·L⁻³', 'mol⁴·L⁻⁴'] },
        { salt: 'Ca(OH)₂ (AB₂)', unit: 'mol³·L⁻³', wrong: ['mol²·L⁻²', 'mol·L⁻¹', 'mol⁴·L⁻⁴'] },
        { salt: 'Al(OH)₃ (AB₃)', unit: 'mol⁴·L⁻⁴', wrong: ['mol³·L⁻³', 'mol²·L⁻²', 'mol⁵·L⁻⁵'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.unit, c.wrong, ['এককবিহীন'], rng);
      return makeQ(
        ctx,
        'qk-unit-formula',
        `${c.salt} লবণের দ্রাব্যতা গুণফল (Kₛₚ)-এর একক কোনটি?`,
        options,
        correctIndex,
        `মোট আয়ন সংখ্যা n = (x+y) হলে Kₛₚ-এর একক (mol·L⁻¹)ⁿ; তাই ${c.salt}-এর একক ${c.unit}।`,
        'একক শর্টকাট: মোট আয়ন সংখ্যা যত, mol·L⁻¹-এর ঘাত তত!'
      );
    },
  },
];

// =========================================================================
// 4. qual-flame (8 Unique Sub-Patterns)
// =========================================================================
const QUAL_FLAME_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qf-group1-flame',
    label: 'গ্রুপ-১ শিখা বর্ণ (Na⁺, K⁺, Li⁺)',
    generate: (ctx, rng) => {
      const items = [
        { ion: 'Na⁺', color: 'সোনালি হলুদ' },
        { ion: 'K⁺ (খালি চোখে)', color: 'বেগুনি' },
        { ion: 'Li⁺', color: 'উজ্জ্বল লাল (ক্রিমসন)' },
      ];
      const it = pickRandom(items, rng);
      const { options, correctIndex } = buildUniqueOptions(
        it.color,
        ['সোনালি হলুদ', 'বেগুনি', 'উজ্জ্বল লাল (ক্রিমসন)', 'আপেল সবুজ', 'নীলাভ-সবুজ'],
        ['বর্ণহীন'],
        rng
      );
      return makeQ(
        ctx,
        'qf-group1-flame',
        `শিখা পরীক্ষায় ${it.ion} আয়ন খালি চোখে কোন বর্ণ দেখায়?`,
        options,
        correctIndex,
        `${it.ion} শিখা পরীক্ষায় "${it.color}" বর্ণ সৃষ্টি করে।`,
        'গ্রুপ-১: Li=লাল, Na=সোনালি হলুদ, K=বেগুনি।'
      );
    },
  },
  {
    id: 'qf-group2-flame',
    label: 'গ্রুপ-২ শিখা বর্ণ (Ca²⁺, Ba²⁺, Sr²⁺)',
    generate: (ctx, rng) => {
      const items = [
        { ion: 'Ca²⁺', color: 'ইটের মতো লাল' },
        { ion: 'Ba²⁺', color: 'আপেল সবুজ (হলুদাভ সবুজ)' },
        { ion: 'Sr²⁺', color: 'টকটকে লাল (ক্রিমসন)' },
      ];
      const it = pickRandom(items, rng);
      const { options, correctIndex } = buildUniqueOptions(
        it.color,
        ['ইটের মতো লাল', 'আপেল সবুজ (হলুদাভ সবুজ)', 'টকটকে লাল (ক্রিমসন)', 'সোনালি হলুদ', 'বেগুনি'],
        ['নীল'],
        rng
      );
      return makeQ(
        ctx,
        'qf-group2-flame',
        `শিখা পরীক্ষায় ${it.ion} আয়নের বৈশিষ্ট্যপূর্ণ বর্ণ কোনটি?`,
        options,
        correctIndex,
        `${it.ion} শিখা পরীক্ষায় "${it.color}" বর্ণ প্রদর্শন করে।`,
        'গ্রুপ-২: Ca=ইটের লাল, Sr=টকটকে লাল, Ba=আপেল সবুজ।'
      );
    },
  },
  {
    id: 'qf-cobalt-glass',
    label: 'কোবাল্ট ব্লু গ্লাস পর্যবেক্ষণ (K⁺ গোলাপি-লাল)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'কোবাল্ট ব্লু গ্লাসের ভেতর দিয়ে দেখলে K⁺ আয়নের শিখা কী বর্ণের দেখায়?',
          ans: 'গোলাপি-লাল',
          wrong: ['সোনালি হলুদ', 'আপেল সবুজ', 'নীলাভ-সবুজ'],
          exp: 'কোবাল্ট ব্লু গ্লাস Na⁺-এর হলুদ আলো শোষণ করে এবং K⁺-এর শিখাকে গোলাপি-লাল দেখায়।',
        },
        {
          q: 'কোবাল্ট ব্লু গ্লাসের ভেতর দিয়ে Ca²⁺-এর শিখা দেখলে কী বর্ণের দেখায়?',
          ans: 'হালকা সবুজ',
          wrong: ['গোলাপি-লাল', 'সোনালি হলুদ', 'গাঢ় নীল'],
          exp: 'খালি চোখে Ca²⁺ ইটের লাল হলেও কোবাল্ট ব্লু গ্লাসে হালকা সবুজ দেখায়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['বেগুনি'], rng);
      return makeQ(
        ctx,
        'qf-cobalt-glass',
        c.q,
        options,
        correctIndex,
        c.exp,
        'কোবাল্ট গ্লাসে: K⁺ = গোলাপি-লাল, Ca²⁺ = হালকা সবুজ, Na⁺ = বর্ণহীন।'
      );
    },
  },
  {
    id: 'qf-no-flame-trap',
    label: 'বর্ণহীন ব্যতিক্রম (Be²⁺, Mg²⁺) ও গাঢ় HCl ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'নিচের কোন ক্ষারীয় মৃত্তিকা ধাতু দুটি শিখা পরীক্ষায় কোনো বর্ণ দেয় না?',
          ans: 'Be এবং Mg',
          wrong: ['Ca এবং Ba', 'Sr এবং Ba', 'Na এবং K'],
          exp: 'Be ও Mg-এর আকার ছোট ও আয়নীকরণ শক্তি অত্যন্ত বেশি হওয়ায় বুনসেন শিখার তাপে ইলেকট্রন উত্তেজিত হয় না।',
          trick: 'শিখা পরীক্ষায় বর্ণহীন = Be ও Mg!',
        },
        {
          q: 'শিখা পরীক্ষায় প্লাটিনাম তারকে কোন অ্যাসিডে ভিজিয়ে লবণ নেওয়া হয়?',
          ans: 'গাঢ় HCl',
          wrong: ['গাঢ় H₂SO₄', 'গাঢ় HNO₃', 'লঘু CH₃COOH'],
          exp: 'গাঢ় HCl লবণকে উদ্বায়ী ধাতব ক্লোরাইডে পরিণত করে যা সহজেই শিখায় বাষ্পীভূত হয়।',
          trick: 'উদ্বায়ী ক্লোরাইড তৈরি করতে সবসময় গাঢ় HCl ব্যবহৃত হয়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Li এবং Cs'], rng);
      return makeQ(ctx, 'qf-no-flame-trap', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qf-cu-flame-reagent',
    label: 'Cu²⁺ শনাক্তকরণ (নীলাভ-সবুজ ও K₄[Fe(CN)₆])',
    generate: (ctx, rng) => {
      const askReagent = rng() > 0.45;
      if (askReagent) {
        const { options, correctIndex } = buildUniqueOptions(
          'লালচে-বাদামি (চকলেট) অধঃক্ষেপ',
          ['গাঢ় নীল অধঃক্ষেপ', 'সাদা অধঃক্ষেপ', 'হলুদ অধঃক্ষেপ'],
          ['সবুজ অধঃক্ষেপ'],
          rng
        );
        return makeQ(
          ctx,
          'qf-cu-flame-reagent',
          'Cu²⁺ দ্রবণে পটাশিয়াম ফেরোসায়ানাইড K₄[Fe(CN)₆] যোগ করলে কী বর্ণের অধঃক্ষেপ পড়ে?',
          options,
          correctIndex,
          '2Cu²⁺ + [Fe(CN)₆]⁴⁻ → Cu₂[Fe(CN)₆] এর লালচে-বাদামি (চকলেট) অধঃক্ষেপ পড়ে।',
          'Cu²⁺ + K₄[Fe(CN)₆] = লালচে-বাদামি (চকলেট); অতিরিক্ত NH₄OH = গাঢ় নীল দ্রবণ।'
        );
      }
      const { options, correctIndex } = buildUniqueOptions(
        'নীলাভ-সবুজ',
        ['ইটের মতো লাল', 'সোনালি হলুদ', 'বেগুনি'],
        ['বর্ণহীন'],
        rng
      );
      return makeQ(
        ctx,
        'qf-cu-flame-reagent',
        'শিখা পরীক্ষায় Cu²⁺ আয়ন কী বর্ণ সৃষ্টি করে?',
        options,
        correctIndex,
        'Cu²⁺ লবণ শিখা পরীক্ষায় বৈশিষ্ট্যপূর্ণ নীলাভ-সবুজ বর্ণ দেখায়।',
        'Cu²⁺ = নীলাভ-সবুজ, Ba²⁺ = আপেল সবুজ।'
      );
    },
  },
  {
    id: 'qf-nh4-nessler',
    label: 'NH₄⁺ ও নেসলার বিকারক (বাদামি অধঃক্ষেপ)',
    generate: (ctx, rng) => {
      const askFormula = rng() > 0.5;
      if (askFormula) {
        const { options, correctIndex } = buildUniqueOptions(
          'ক্ষারীয় K₂[HgI₄]',
          ['K₄[Fe(CN)₆]', 'NH₄SCN', 'অম্লীয় K₂Cr₂O₇'],
          ['AgNO₃'],
          rng
        );
        return makeQ(
          ctx,
          'qf-nh4-nessler',
          'NH₄⁺ আয়ন শনাক্তকরণে ব্যবহৃত নেসলার বিকারকের রাসায়নিক সংকেত কোনটি?',
          options,
          correctIndex,
          'পটাশিয়াম টেট্রাআয়োডোমারকিউরেট (II)-এর ক্ষারীয় দ্রবণ (K₂[HgI₄] + NaOH/KOH) হলো নেসলার বিকারক।',
          'নেসলার বিকারক = ক্ষারীয় K₂[HgI₄] → NH₄⁺-এর সাথে বাদামি অধঃক্ষেপ।'
        );
      }
      const { options, correctIndex } = buildUniqueOptions(
        'বাদামি অধঃক্ষেপ',
        ['সাদা অধঃক্ষেপ', 'গাঢ় নীল অধঃক্ষেপ', 'রক্ত-লাল দ্রবণ'],
        ['কালো অধঃক্ষেপ'],
        rng
      );
      return makeQ(
        ctx,
        'qf-nh4-nessler',
        'NH₄⁺ দ্রবণে নেসলার বিকারক যোগ করলে কী বর্ণের অধঃক্ষেপ পাওয়া যায়?',
        options,
        correctIndex,
        'NH₄⁺ আয়ন নেসলার বিকারকের সাথে বিক্রিয়া করে বাদামি অধঃক্ষেপ সৃষ্টি করে।',
        'NH₄⁺ + নেসলার = বাদামি অধঃক্ষেপ।'
      );
    },
  },
  {
    id: 'qf-fe-ca-reagent',
    label: 'Fe³⁺ (NH₄SCN রক্ত-লাল) ও Ca²⁺ অক্সালেট পরীক্ষা',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'Fe³⁺ দ্রবণে NH₄SCN (অ্যামোনিয়াম থায়োসায়ানেট) যোগ করলে কী বর্ণ দেখা যায়?',
          ans: 'রক্ত-লাল বর্ণ',
          wrong: ['হালকা সবুজ বর্ণ', 'সাদা অধঃক্ষেপ', 'বাদামি অধঃক্ষেপ'],
          exp: 'Fe³⁺ + SCN⁻ → [Fe(SCN)]²⁺ এর গাঢ় রক্ত-লাল দ্রবণ তৈরি হয়।',
          trick: 'Fe³⁺ + NH₄SCN = রক্ত-লাল; Fe³⁺ + K₄[Fe(CN)₆] = প্রুশিয়ান ব্লু।',
        },
        {
          q: 'Ca²⁺ আয়ন শনাক্তকরণে অ্যামোনিয়াম অক্সালেট যোগ করলে কী বর্ণের অধঃক্ষেপ পড়ে?',
          ans: 'সাদা অধঃক্ষেপ (CaC₂O₄)',
          wrong: ['বাদামি অধঃক্ষেপ', 'নীল অধঃক্ষেপ', 'হলুদ অধঃক্ষেপ'],
          exp: 'Ca²⁺ + C₂O₄²⁻ → CaC₂O₄ এর সাদা অধঃক্ষেপ পড়ে যা অ্যাসিটিক অ্যাসিডে অদ্রবণীয়।',
          trick: 'Ca²⁺ + অক্সালেট = সাদা অধঃক্ষেপ।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['কালো অধঃক্ষেপ'], rng);
      return makeQ(ctx, 'qf-fe-ca-reagent', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qf-anion-test',
    label: 'অ্যানায়ন শনাক্তকরণ (SO₄²⁻ vs CO₃²⁻ ও Cl⁻)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'Ba(NO₃)₂ যোগে সাদা অধঃক্ষেপ পড়ে এবং তা লঘু HCl-এ অদ্রবণীয় হলে অ্যানায়নটি কোনটি?',
          ans: 'SO₄²⁻',
          wrong: ['CO₃²⁻', 'Cl⁻', 'NO₃⁻'],
          exp: 'BaSO₄ সাদা অধঃক্ষেপ লঘু HCl-এ অদ্রবণীয়, কিন্তু BaCO₃ লঘু HCl-এ বুদবুদসহ দ্রবীভূত হয়।',
          trick: 'BaSO₄ = HCl-এ অদ্রবণীয়; BaCO₃ = HCl-এ দ্রবণীয়।',
        },
        {
          q: 'AgNO₃ যোগে সাদা অধঃক্ষেপ (AgCl) পড়ে যা NH₄OH-এ দ্রবণীয় হলে অ্যানায়নটি কোনটি?',
          ans: 'Cl⁻',
          wrong: ['SO₄²⁻', 'I⁻', 'NO₃⁻'],
          exp: 'Cl⁻ + Ag⁺ → AgCl (সাদা অধঃক্ষেপ), যা অতিরিক্ত NH₄OH-এ [Ag(NH₃)₂]Cl রূপে দ্রবীভূত হয়।',
          trick: 'AgCl সাদা (NH₄OH-এ দ্রবণীয়), AgI হলুদ (অদ্রবণীয়)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Br⁻'], rng);
      return makeQ(ctx, 'qf-anion-test', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
];

// =========================================================================
// 5. qual-bohr-iso (8 Unique Sub-Patterns)
// =========================================================================
const QUAL_BOHR_ISO_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qb-angular-momentum',
    label: 'বোর কৌণিক ভরবেগ (mvr = nh/2π)',
    generate: (ctx, rng) => {
      const nVal = pickRandom([2, 3, 4, 5, 6], rng);
      const half = nVal / 2;
      const correct = half === 1 ? 'h/π' : `${half}h/π`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`${nVal}h/π`, `${half + 1}h/π`, `${Math.max(0.5, half - 0.5)}h/π`, 'h/2π'],
        ['1.5h/π', '2h/π', '2.5h/π'],
        rng
      );
      return makeQ(
        ctx,
        'qb-angular-momentum',
        `বোর পরমাণু মডেল অনুযায়ী ${nVal}-তম কক্ষপথে ইলেকট্রনের কৌণিক ভরবেগ কত?`,
        options,
        correctIndex,
        `mvr = nh/2π = (${nVal}h)/2π = ${correct}।`,
        `শর্টকাট: n-কে ২ দিয়ে ভাগ করে h/π বসাও (${nVal}÷2 = ${half})।`
      );
    },
  },
  {
    id: 'qb-radius-ratio',
    label: 'বোর কক্ষপথ ব্যাসার্ধ অনুপাত (rₙ ∝ n²/Z)',
    generate: (ctx, rng) => {
      const nVal = pickRandom([2, 3, 4], rng);
      const ratio = nVal * nVal;
      const correct = `${ratio} গুণ`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        [`${nVal} গুণ`, `${2 * nVal} গুণ`, `1/${ratio} গুণ`, `${ratio + 2} গুণ`],
        ['4 গুণ', '9 গুণ', '16 গুণ'],
        rng
      );
      return makeQ(
        ctx,
        'qb-radius-ratio',
        `হাইড্রোজেন পরমাণুর ${nVal}-তম বোর কক্ষপথের ব্যাসার্ধ ১ম কক্ষপথের ব্যাসার্ধের কত গুণ?`,
        options,
        correctIndex,
        `rₙ = r₁ × n²/Z। H-এর জন্য Z=1 ⇒ r_${nVal}/r₁ = ${nVal}² = ${ratio} গুণ।`,
        'ব্যাসার্ধ rₙ ∝ n²/Z (কক্ষপথ সংখ্যা বর্গ করো!)।'
      );
    },
  },
  {
    id: 'qb-energy-velocity',
    label: 'বোর শক্তি (Eₙ = −13.6/n² eV) ও বেগ (vₙ ∝ Z/n)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'হাইড্রোজেন পরমাণুর ২য় কক্ষপথে ইলেকট্রনের শক্তি কত?', ans: '−3.4 eV', wrong: ['−13.6 eV', '−1.51 eV', '−6.8 eV'], exp: 'E₂ = −13.6 / 2² = −13.6 / 4 = −3.4 eV।' },
        { q: 'হাইড্রোজেন পরমাণুর ৩য় কক্ষপথে ইলেকট্রনের শক্তি প্রায় কত?', ans: '−1.51 eV', wrong: ['−3.4 eV', '−13.6 eV', '−4.53 eV'], exp: 'E₃ = −13.6 / 3² = −13.6 / 9 ≈ −1.51 eV।' },
        { q: 'H-পরমাণুর ২য় কক্ষপথে ইলেকট্রনের বেগ ১ম কক্ষপথের বেগের কত গুণ?', ans: 'অর্ধেক (½ গুণ)', wrong: ['দ্বিগুণ (2 গুণ)', 'এক-চতুর্থাংশ (¼ গুণ)', '৪ গুণ'], exp: 'vₙ ∝ Z/n ⇒ v₂/v₁ = 1/2।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['−0.85 eV'], rng);
      return makeQ(
        ctx,
        'qb-energy-velocity',
        c.q,
        options,
        correctIndex,
        c.exp,
        'E₁ = −13.6 eV, E₂ = −3.4 eV, E₃ = −1.51 eV; বেগ vₙ ∝ Z/n।'
      );
    },
  },
  {
    id: 'qb-polyatomic-e',
    label: 'বহু-পরমাণুক আয়নে মোট ইলেকট্রন গণনা',
    generate: (ctx, rng) => {
      const species = [
        { sym: 'CO₃²⁻', e: 32, detail: 'C(6) + 3×O(24) + চার্জ(2) = 32' },
        { sym: 'SO₄²⁻', e: 50, detail: 'S(16) + 4×O(32) + চার্জ(2) = 50' },
        { sym: 'NH₄⁺', e: 10, detail: 'N(7) + 4×H(4) − চার্জ(1) = 10' },
        { sym: 'PO₄³⁻', e: 50, detail: 'P(15) + 4×O(32) + চার্জ(3) = 50' },
        { sym: 'NO₃⁻', e: 32, detail: 'N(7) + 3×O(24) + চার্জ(1) = 32' },
      ];
      const sp = pickRandom(species, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `${sp.e}টি`,
        [`${sp.e - 2}টি`, `${sp.e + 2}টি`, `${sp.e - 4}টি`, `${sp.e + 4}টি`],
        ['18টি', '28টি', '48টি'],
        rng
      );
      return makeQ(
        ctx,
        'qb-polyatomic-e',
        `${sp.sym} আয়নটিতে মোট ইলেকট্রন সংখ্যা কতটি?`,
        options,
        correctIndex,
        `${sp.detail}টি ইলেকট্রন।`,
        'মোট e⁻ = পরমাণুগুলোর Z যোগ + ঋণাত্মক চার্জ − ধনাত্মক চার্জ।'
      );
    },
  },
  {
    id: 'qb-isotope-isobar',
    label: 'আইসোটোপ (সমান প্রোটন) ও আইসোবার (সমান ভরসংখ্যা)',
    generate: (ctx, rng) => {
      const pairs = [
        { pair: '⁶⁴₂₉Cu ও ⁶⁴₃₀Zn', kind: 'আইসোবার', detail: 'উভয়ের ভরসংখ্যা A = 64 সমান, কিন্তু প্রোটন ভিন্ন।' },
        { pair: '⁴⁰₁₈Ar ও ⁴⁰₂₀Ca', kind: 'আইসোবার', detail: 'উভয়ের ভরসংখ্যা A = 40 সমান।' },
        { pair: '³⁵₁₇Cl ও ³⁷₁₇Cl', kind: 'আইসোটোপ', detail: 'উভয়ের পারমাণবিক সংখ্যা (প্রোটন) Z = 17 সমান।' },
      ];
      const p = pickRandom(pairs, rng);
      const { options, correctIndex } = buildUniqueOptions(
        p.kind,
        ['আইসোটোপ', 'আইসোবার', 'আইসোটোন', 'আইসোইলেকট্রনিক'],
        ['আইসোমার'],
        rng
      );
      return makeQ(
        ctx,
        'qb-isotope-isobar',
        `${p.pair} জোড়াটি পরস্পরের কী?`,
        options,
        correctIndex,
        `${p.detail} তাই এরা ${p.kind}।`,
        'Isotope → p (প্রোটন Z) সমান; Isobar → বার/ভর (A) সমান।'
      );
    },
  },
  {
    id: 'qb-isotone-isoelectronic',
    label: 'আইসোটোন (সমান নিউট্রন) ও আইসোইলেকট্রনিক',
    generate: (ctx, rng) => {
      const pairs = [
        { pair: '¹⁴₆C ও ¹⁶₈O', kind: 'আইসোটোন', detail: 'উভয়ের নিউট্রন (A−Z) = 8 সমান।' },
        { pair: '³⁰₁₄Si ও ³¹₁₅P', kind: 'আইসোটোন', detail: 'উভয়ের নিউট্রন = 16 সমান।' },
        { pair: 'Na⁺ ও F⁻', kind: 'আইসোইলেকট্রনিক', detail: 'উভয়ের মোট ইলেকট্রন 10টি সমান।' },
        { pair: 'Cl⁻ ও S²⁻', kind: 'আইসোইলেকট্রনিক', detail: 'উভয়ের মোট ইলেকট্রন 18টি সমান।' },
      ];
      const p = pickRandom(pairs, rng);
      const { options, correctIndex } = buildUniqueOptions(
        p.kind,
        ['আইসোটোপ', 'আইসোবার', 'আইসোটোন', 'আইসোইলেকট্রনিক'],
        ['আইসোমার'],
        rng
      );
      return makeQ(
        ctx,
        'qb-isotone-isoelectronic',
        `${p.pair} পরস্পরের কী?`,
        options,
        correctIndex,
        `${p.detail} তাই এরা ${p.kind}।`,
        'Isotone → n (নিউট্রন A−Z) সমান; Isoelectronic → মোট e⁻ সমান।'
      );
    },
  },
  {
    id: 'qb-alpha-beta-decay',
    label: 'α-ক্ষয় (−4 ভর, −2 Z) ও β-ক্ষয় (0 ভর, +1 Z)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: '²³⁸₉₂U নিউক্লিয়াস থেকে ১টি α-কণা নির্গত হলে নতুন নিউক্লিয়াসের ভরসংখ্যা (A) ও পারমাণবিক সংখ্যা (Z) কত হবে?',
          ans: 'A = 234, Z = 90',
          wrong: ['A = 238, Z = 93', 'A = 236, Z = 90', 'A = 234, Z = 91'],
          exp: '১টি α-কণা (⁴₂He) বের হলে A কমে 4 (238−4=234) এবং Z কমে 2 (92−2=90)।',
          trick: 'α-ক্ষয় ⇒ (A−4, Z−2); β⁻-ক্ষয় ⇒ (A অপরিবর্তিত, Z+1)।',
        },
        {
          q: '¹⁴₆C থেকে ১টি β⁻-কণা নির্গত হলে উৎপন্ন নতুন পরমাণুর (A, Z) কত হবে?',
          ans: 'A = 14, Z = 7 (¹⁴₇N)',
          wrong: ['A = 10, Z = 4', 'A = 14, Z = 5', 'A = 13, Z = 7'],
          exp: 'β⁻-কণা (⁰₋₁e) বের হলে ভরসংখ্যা একই থাকে (14) এবং প্রোটন ১ বাড়ে (6+1=7)।',
          trick: 'β⁻ বের হলে পরমাণুটি আইসোবার তৈরি করে (Z + 1, A সমান)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['A = 12, Z = 6'], rng);
      return makeQ(ctx, 'qb-alpha-beta-decay', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qb-debroglie-heisenberg',
    label: 'ডি-ব্রগলি (λ = h/mv) ও হাইজেনবার্গ অনিশ্চয়তা',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'ডি-ব্রগলির সমীকরণ অনুযায়ী গতিশীল কণার ভরবেগ (p) দ্বিগুণ হলে এর তরঙ্গদৈর্ঘ্য (λ) কী হবে?',
          ans: 'অর্ধেক হবে',
          wrong: ['দ্বিগুণ হবে', 'চারগুণ হবে', 'অপরিবর্তিত থাকবে'],
          exp: 'λ = h/p ⇒ তরঙ্গদৈর্ঘ্য ভরবেগের ব্যস্তানুপাতিক, তাই p দ্বিগুণ হলে λ অর্ধেক হয়।',
          trick: 'λ = h/(mv) ⇒ ভরবেগ বাড়লে λ কমে।',
        },
        {
          q: 'হাইজেনবার্গের অনিশ্চয়তা নীতির গাণিতিক রূপ নিচের কোনটি?',
          ans: 'Δx · Δp ≥ h / 4π',
          wrong: ['Δx · Δp = h / 2π', 'λ = h / mv', 'mvr = nh / 2π'],
          exp: 'অবস্থান ও ভরবেগের অনিশ্চয়তার গুণফল সর্বদা ≥ h/4π।',
          trick: 'হাইজেনবার্গ ⇒ Δx·Δp ≥ h/4π (বোরের 2π-এর সাথে গুলিয়ো না!)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['E = hν'], rng);
      return makeQ(ctx, 'qb-debroglie-heisenberg', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
];

// =========================================================================
// 6. qual-spectrum (8 Unique Sub-Patterns)
// =========================================================================
const QUAL_SPECTRUM_PATTERNS: SubPatternSpec[] = [
  {
    id: 'qs-em-wavelength-order',
    label: 'তড়িৎ-চুম্বকীয় রশ্মির তরঙ্গদৈর্ঘ্য ও কম্পাঙ্ক ক্রম',
    generate: (ctx, rng) => {
      const askFreq = rng() > 0.5;
      if (askFreq) {
        const { options, correctIndex } = buildUniqueOptions(
          'X-রশ্মি',
          ['UV রশ্মি', 'অবলোহিত (IR)', 'মাইক্রোওয়েভ'],
          ['রেডিওওয়েভ'],
          rng
        );
        return makeQ(
          ctx,
          'qs-em-wavelength-order',
          'নিচের কোন তড়িৎ-চুম্বকীয় রশ্মির কম্পাঙ্ক ও শক্তি সবচেয়ে বেশি?',
          options,
          correctIndex,
          'কম্পাঙ্ক ও শক্তির ক্রম: γ > X-ray > UV > দৃশ্যমান > IR > মাইক্রোওয়েভ > রেডিওওয়েভ।',
          'Rich Men In Vegas Use X-ray Gadgets: ডানে (X-ray, γ) কম্পাঙ্ক ও শক্তি বাড়ে!'
        );
      }
      const { options, correctIndex } = buildUniqueOptions(
        'রেডিওওয়েভ',
        ['UV রশ্মি', 'X-রশ্মি', 'অবলোহিত (IR)'],
        ['গামা রশ্মি'],
        rng
      );
      return makeQ(
        ctx,
        'qs-em-wavelength-order',
        'নিচের কোন তড়িৎ-চুম্বকীয় রশ্মির তরঙ্গদৈর্ঘ্য (λ) সবচেয়ে বেশি?',
        options,
        correctIndex,
        'তরঙ্গদৈর্ঘ্য বৃদ্ধির ক্রম: γ < X-ray < UV < Visible < IR < Microwave < Radio।',
        'Rich Men In Vegas Use X-ray Gadgets: বামে (Radio, Micro) তরঙ্গদৈর্ঘ্য λ সবচেয়ে বেশি!'
      );
    },
  },
  {
    id: 'qs-visible-range',
    label: 'দৃশ্যমান আলোর সীমা (380–780 nm) ও বর্ণ তুলনা',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'দৃশ্যমান আলোর (Visible light) তরঙ্গদৈর্ঘ্য সীমা কত?',
          ans: '380 – 780 nm',
          wrong: ['10 – 380 nm', '780 – 10⁶ nm', '100 – 400 nm'],
          exp: 'মানুষের চোখে দৃশ্যমান বর্ণালির সীমা 380 nm (বেগুনি) থেকে 780 nm (লাল)।',
          trick: 'দৃশ্যমান = 380–780 nm (বেগুনি সবচেয়ে ছোট λ, লাল সবচেয়ে বড় λ)।',
        },
        {
          q: 'দৃশ্যমান বর্ণালির সাতটি রঙের মধ্যে কোনটির শক্তি ও কম্পাঙ্ক সর্বাধিক?',
          ans: 'বেগুনি (Violet)',
          wrong: ['লাল (Red)', 'সবুজ (Green)', 'হলুদ (Yellow)'],
          exp: 'বেগুনির তরঙ্গদৈর্ঘ্য সবচেয়ে কম (~380 nm), তাই এর কম্পাঙ্ক ও ফোটন শক্তি সর্বাধিক।',
          trick: 'বেনীআসহকলা: বাম থেকে ডানে λ বাড়ে, কিন্তু শক্তি ও কম্পাঙ্ক কমে।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['কমলা (Orange)'], rng);
      return makeQ(ctx, 'qs-visible-range', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qs-series-n1',
    label: 'হাইড্রোজেন বর্ণালি সিরিজ ও নিম্ন স্তর n₁',
    generate: (ctx, rng) => {
      const list = [
        { name: 'লাইম্যান (Lyman)', n1: 1 },
        { name: 'বামার (Balmer)', n1: 2 },
        { name: 'প্যাশ্চেন (Paschen)', n1: 3 },
        { name: 'ব্র্যাকেট (Brackett)', n1: 4 },
        { name: 'ফুন্ড (Pfund)', n1: 5 },
      ];
      const s = pickRandom(list, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `n₁ = ${s.n1}`,
        ['n₁ = 1', 'n₁ = 2', 'n₁ = 3', 'n₁ = 4', 'n₁ = 5'],
        ['n₁ = 6'],
        rng
      );
      return makeQ(
        ctx,
        'qs-series-n1',
        `হাইড্রোজেন বর্ণালির ${s.name} সিরিজের জন্য নিম্ন শক্তিস্তর (n₁) কত?`,
        options,
        correctIndex,
        `${s.name} সিরিজে ইলেকট্রন উচ্চ স্তর থেকে n₁ = ${s.n1} স্তরে নেমে আসে।`,
        'ক্রম: Lyman(1), Balmer(2), Paschen(3), Brackett(4), Pfund(5), Humphreys(6)।'
      );
    },
  },
  {
    id: 'qs-series-region',
    label: 'সিরিজ অনুযায়ী বর্ণালি অঞ্চল (UV / Visible / IR)',
    generate: (ctx, rng) => {
      const list = [
        { name: 'লাইম্যান (Lyman)', region: 'অতিবেগুনি (UV)' },
        { name: 'বামার (Balmer)', region: 'দৃশ্যমান (Visible)' },
        { name: 'প্যাশ্চেন (Paschen)', region: 'অবলোহিত (IR)' },
        { name: 'ব্র্যাকেট (Brackett)', region: 'অবলোহিত (IR)' },
      ];
      const s = pickRandom(list, rng);
      const { options, correctIndex } = buildUniqueOptions(
        s.region,
        ['অতিবেগুনি (UV)', 'দৃশ্যমান (Visible)', 'অবলোহিত (IR)', 'মাইক্রোওয়েভ'],
        ['এক্স-রে'],
        rng
      );
      return makeQ(
        ctx,
        'qs-series-region',
        `হাইড্রোজেনের ${s.name} সিরিজ তড়িৎ-চুম্বকীয় বর্ণালির কোন অঞ্চলে পড়ে?`,
        options,
        correctIndex,
        `${s.name} সিরিজ ${s.region} অঞ্চলে সৃষ্টি হয়।`,
        'Lyman(1) = UV, Balmer(2) = দৃশ্যমান, বাকি ৪টি (Paschen–Humphreys, n₁ ≥ 3) = IR!'
      );
    },
  },
  {
    id: 'qs-rydberg-lyman',
    label: 'রিডবার্গ সমীকরণ — লাইম্যান সিরিজ ν̄ হিসাব',
    generate: (ctx, rng) => {
      const cases = [
        { n2: 2, ans: '3/4 R_H (0.75 R_H)', calc: '1/1² − 1/2² = 1 − 1/4 = 3/4' },
        { n2: 3, ans: '8/9 R_H', calc: '1/1² − 1/3² = 1 − 1/9 = 8/9' },
        { n2: 4, ans: '15/16 R_H', calc: '1/1² − 1/4² = 1 − 1/16 = 15/16' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.ans,
        ['3/4 R_H (0.75 R_H)', '8/9 R_H', '15/16 R_H', '5/36 R_H'],
        ['1/4 R_H'],
        rng
      );
      return makeQ(
        ctx,
        'qs-rydberg-lyman',
        `H-পরমাণুর ইলেকট্রন n = ${c.n2} থেকে n = 1 স্তরে নেমে এলে বিকিরণের তরঙ্গ সংখ্যা (ν̄) কত?`,
        options,
        correctIndex,
        `ν̄ = R_H(${c.calc}) = ${c.ans}।`,
        `লাইম্যানের জন্য শর্টকাট: (n₂² − 1)/n₂² · R_H = ${c.ans}।`
      );
    },
  },
  {
    id: 'qs-rydberg-balmer',
    label: 'রিডবার্গ সমীকরণ — বামার সিরিজ ν̄ হিসাব',
    generate: (ctx, rng) => {
      const cases = [
        { n2: 3, ans: '5/36 R_H', calc: '1/2² − 1/3² = 1/4 − 1/9 = 5/36' },
        { n2: 4, ans: '3/16 R_H', calc: '1/2² − 1/4² = 1/4 − 1/16 = 3/16' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.ans,
        ['5/36 R_H', '3/16 R_H', '3/4 R_H', '7/16 R_H'],
        ['8/9 R_H'],
        rng
      );
      return makeQ(
        ctx,
        'qs-rydberg-balmer',
        `বামার সিরিজে ইলেকট্রন n = ${c.n2} থেকে n = 2 স্তরে নামলে তরঙ্গ সংখ্যা (ν̄) কত?`,
        options,
        correctIndex,
        `ν̄ = R_H(${c.calc}) = ${c.ans}।`,
        'বামার ১ম লাইন (3→2) = 5/36 R_H; ২য় লাইন (4→2) = 3/16 R_H।'
      );
    },
  },
  {
    id: 'qs-max-min-lambda',
    label: 'দীর্ঘতম (λ_max) বনাম ক্ষুদ্রতম (λ_min) তরঙ্গদৈর্ঘ্য ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'বামার সিরিজে (n₁ = 2) দীর্ঘতম তরঙ্গদৈর্ঘ্যের (λ_max) রেখা কোন ধাপে পাওয়া যায়?',
          ans: 'n = 3 → n = 2',
          wrong: ['n = ∞ → n = 2', 'n = 4 → n = 2', 'n = 2 → n = 1'],
          exp: 'শক্তি পার্থক্য সর্বনিম্ন (n₂ = n₁ + 1 = 3 → 2) হলে তরঙ্গদৈর্ঘ্য দীর্ঘতম (λ_max) হয়।',
          trick: 'λ_max ⇒ ঠিক ওপরের ধাপ (n₁+1 → n₁); λ_min ⇒ অসীম থেকে (∞ → n₁)।',
        },
        {
          q: 'লাইম্যান সিরিজে (n₁ = 1) ক্ষুদ্রতম তরঙ্গদৈর্ঘ্যের (λ_min / সর্বাধিক শক্তি) রেখা কোন ধাপে পাওয়া যায়?',
          ans: 'n = ∞ → n = 1',
          wrong: ['n = 2 → n = 1', 'n = 3 → n = 1', 'n = ∞ → n = 2'],
          exp: 'অসীম থেকে ১ম স্তরে (∞ → 1) নামলে বিকিরিত শক্তি সর্বোচ্চ ও তরঙ্গদৈর্ঘ্য ক্ষুদ্রতম হয়।',
          trick: 'ক্ষুদ্রতম λ = সর্বোচ্চ শক্তি = n₂ = ∞ থেকে নামা!',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['n = 5 → n = 2'], rng);
      return makeQ(ctx, 'qs-max-min-lambda', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'qs-spectrum-lines',
    label: 'সর্বোচ্চ বর্ণালি রেখার সংখ্যা Δn(Δn+1)/2',
    generate: (ctx, rng) => {
      const cases = [
        { n2: 4, n1: 1, ans: '6টি', calc: 'Δn = 4−1 = 3 ⇒ 3×4/2 = 6টি' },
        { n2: 5, n1: 1, ans: '10টি', calc: 'Δn = 5−1 = 4 ⇒ 4×5/2 = 10টি' },
        { n2: 5, n1: 2, ans: '6টি', calc: 'Δn = 5−2 = 3 ⇒ 3×4/2 = 6টি' },
        { n2: 6, n1: 2, ans: '10টি', calc: 'Δn = 6−2 = 4 ⇒ 4×5/2 = 10টি' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.ans,
        ['3টি', '6টি', '10টি', '15টি', '4টি'],
        ['8টি'],
        rng
      );
      return makeQ(
        ctx,
        'qs-spectrum-lines',
        `ইলেকট্রন n = ${c.n2} থেকে n = ${c.n1} স্তরে ফিরে এলে সর্বোচ্চ কতটি বর্ণালি রেখা পাওয়া যেতে পারে?`,
        options,
        correctIndex,
        `${c.calc}।`,
        'সূত্র: মোট রেখা = (n₂ − n₁)(n₂ − n₁ + 1) / 2।'
      );
    },
  },
];

// =========================================================================
// 7. per-hybrid (9 Unique Sub-Patterns)
// =========================================================================
const PER_HYBRID_PATTERNS: SubPatternSpec[] = [
  {
    id: 'ph-sp-sp2',
    label: 'sp ও sp² সংকরণ (সরলরৈখিক ও ত্রিকোণাকার সমতলীয়)',
    generate: (ctx, rng) => {
      const mols = [
        { name: 'BeCl₂', hyb: 'sp', shape: 'সরলরৈখিক (180°)', calc: 'X = ½(2+2) = 2' },
        { name: 'CO₂', hyb: 'sp', shape: 'সরলরৈখিক (180°)', calc: 'X = ½(4+0) = 2 (O বাদ)' },
        { name: 'BF₃', hyb: 'sp²', shape: 'ত্রিকোণাকার সমতলীয় (120°)', calc: 'X = ½(3+3) = 3' },
        { name: 'SO₃', hyb: 'sp²', shape: 'ত্রিকোণাকার সমতলীয় (120°)', calc: 'X = ½(6+0) = 3 (O বাদ)' },
      ];
      const m = pickRandom(mols, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `${m.hyb}, ${m.shape}`,
        ['sp, সরলরৈখিক (180°)', 'sp², ত্রিকোণাকার সমতলীয় (120°)', 'sp³, চতুস্তলকীয় (109.5°)', 'sp³d, ঢেঁকি'],
        ['sp³, কৌণিক (104.5°)'],
        rng
      );
      return makeQ(
        ctx,
        'ph-sp-sp2',
        `${m.name} অণুর কেন্দ্রীয় পরমাণুর সংকরণ ও জ্যামিতিক আকৃতি কোনটি?`,
        options,
        correctIndex,
        `${m.calc} ⇒ সংকরণ ${m.hyb} এবং আকৃতি ${m.shape}।`,
        'X = ½(V + M − C + A); দ্বিযোজী O বাদ দিয়ে হিসাব করো।'
      );
    },
  },
  {
    id: 'ph-sp3-zero-lp',
    label: 'sp³ (0 LP) চতুস্তলকীয় অণু ও আয়ন',
    generate: (ctx, rng) => {
      const mols = [
        { name: 'NH₄⁺', calc: 'X = ½(5+4−1) = 4, LP = 0' },
        { name: 'POCl₃', calc: 'X = ½(5+3) = 4, LP = 0' },
        { name: 'SO₄²⁻', calc: 'X = ½(6+0+2) = 4, LP = 0' },
        { name: 'CH₄', calc: 'X = ½(4+4) = 4, LP = 0' },
      ];
      const m = pickRandom(mols, rng);
      const { options, correctIndex } = buildUniqueOptions(
        'sp³ ও চতুস্তলকীয় (109.5°)',
        ['sp² ও ত্রিকোণাকার সমতলীয়', 'sp³ ও ত্রিকোণাকার পিরামিডীয়', 'sp³d ও অষ্টতলকীয়'],
        ['sp ও সরলরৈখিক'],
        rng
      );
      return makeQ(
        ctx,
        'ph-sp3-zero-lp',
        `${m.name} অণু/আয়নের সংকরণ ও আকৃতি কোনটি?`,
        options,
        correctIndex,
        `${m.calc} ⇒ সংকরণ sp³ এবং কোনো মুক্তজোড় না থাকায় সুষম চতুস্তলকীয় (109.5°)।`,
        'X = 4 এবং 0 LP ⇒ সবসময় চতুস্তলকীয় (109.5°)।'
      );
    },
  },
  {
    id: 'ph-sp3-lp-angle',
    label: 'sp³-এ মুক্তজোড় প্রভাব (CH₄ > NH₃ > H₂O বন্ধন কোণ)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'CH₄, NH₃ এবং H₂O-এর কেন্দ্রীয় পরমাণুর সংকরণ একই (sp³) হলেও বন্ধন কোণের সঠিক ক্রম কোনটি?',
          ans: 'CH₄ (109.5°) > NH₃ (107°) > H₂O (104.5°)',
          wrong: ['H₂O > NH₃ > CH₄', 'NH₃ > CH₄ > H₂O', 'CH₄ = NH₃ = H₂O'],
          exp: 'মুক্তজোড় বাড়লে (0→1→2) LP–LP > LP–BP > BP–BP বিকর্ষণে বন্ধন কোণ প্রায় 2.5° করে কমে।',
          trick: 'প্রতি ১টি মুক্তজোড় sp³ কোণ ~2.5° কমায় (109.5° → 107° → 104.5°)।',
        },
        {
          q: 'H₂O অণুতে অক্সিজেনের সংকরণ, মুক্তজোড় সংখ্যা ও আকৃতি যথাক্রমে কী?',
          ans: 'sp³, ২টি, কৌণিক (V-আকৃতি)',
          wrong: ['sp³, ১টি, পিরামিডীয়', 'sp, ২টি, সরলরৈখিক', 'sp², ১টি, কৌণিক'],
          exp: 'H₂O-তে X = ½(6+2) = 4 (sp³), LP = 4−2 = 2টি ⇒ V-আকৃতি (104.5°)।',
          trick: 'H₂O = sp³ + 2 LP = কৌণিক (104.5°)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp³, ০টি, চতুস্তলকীয়'], rng);
      return makeQ(ctx, 'ph-sp3-lp-angle', c.q, options, correctIndex, c.exp, c.trick);
    },
  },
  {
    id: 'ph-sp3d-shapes',
    label: 'sp³d সংকরণ ও বিকৃত আকৃতি (PCl₅, SF₄, XeF₂)',
    generate: (ctx, rng) => {
      const mols = [
        { name: 'PCl₅', lp: 0, shape: 'ত্রিকোণাকার দ্বিপিরামিডীয়' },
        { name: 'SF₄', lp: 1, shape: 'ঢেঁকি (See-saw)' },
        { name: 'ClF₃', lp: 2, shape: 'T-আকৃতি' },
        { name: 'XeF₂', lp: 3, shape: 'সরলরৈখিক (180°)' },
      ];
      const m = pickRandom(mols, rng);
      const { options, correctIndex } = buildUniqueOptions(
        m.shape,
        ['ত্রিকোণাকার দ্বিপিরামিডীয়', 'ঢেঁকি (See-saw)', 'T-আকৃতি', 'সরলরৈখিক (180°)', 'চতুস্তলকীয়'],
        ['অষ্টতলকীয়'],
        rng
      );
      return makeQ(
        ctx,
        'ph-sp3d-shapes',
        `sp³d সংকরিত ${m.name} অণুতে ${m.lp}টি মুক্তজোড় থাকায় এর জ্যামিতিক আকৃতি কীরূপ?`,
        options,
        correctIndex,
        `${m.name}-এ X = 5 (sp³d) এবং মুক্তজোড় = ${m.lp}টি ⇒ আকৃতি ${m.shape}।`,
        'sp³d আকৃতি: 0 LP=TBP, 1 LP=See-saw, 2 LP=T-আকৃতি, 3 LP=সরলরৈখিক।'
      );
    },
  },
  {
    id: 'ph-sp3d2-octa',
    label: 'sp³d² / d²sp³ অষ্টতলকীয় ও জটিল আয়ন সংকরণ',
    generate: (ctx, rng) => {
      const mols = [
        { name: 'SF₆', hyb: 'sp³d²', note: 'X = ½(6+6) = 6 ⇒ sp³d² (অষ্টতলকীয়)' },
        { name: 'XeF₄', hyb: 'sp³d² (সমতলীয় বর্গাকার)', note: 'X = ½(8+4) = 6, LP = 2 ⇒ সমতলীয় বর্গাকার' },
        { name: '[Fe(CN)₆]⁴⁻', hyb: 'd²sp³', note: 'শক্তিশালী লিগ্যান্ড CN⁻ ইলেকট্রন যুগ্ম করে ⇒ ভেতরের d²sp³' },
        { name: '[Cu(NH₃)₄]²⁺', hyb: 'dsp²', note: 'Cu²⁺ জটিল আয়নটি সমতলীয় বর্গাকার (dsp²)' },
      ];
      const m = pickRandom(mols, rng);
      const { options, correctIndex } = buildUniqueOptions(
        m.hyb,
        ['sp³d²', 'd²sp³', 'dsp²', 'sp³', 'sp³d'],
        ['sp³d² (সমতলীয় বর্গাকার)'],
        rng
      );
      return makeQ(
        ctx,
        'ph-sp3d2-octa',
        `${m.name} অণু/জটিল আয়নের কেন্দ্রীয় পরমাণুর সংকরণ কোনটি?`,
        options,
        correctIndex,
        `${m.note}।`,
        'শক্তিশালী লিগ্যান্ড (CN⁻, CO) ভেতরের d ব্যবহার করে (d²sp³); SF₆ = sp³d²।'
      );
    },
  },
  {
    id: 'ph-lone-pair-count',
    label: 'কেন্দ্রীয় পরমাণুতে মুক্তজোড় (LP = X − M) গণনা',
    generate: (ctx, rng) => {
      const mols = [
        { name: 'NH₃', lp: 1, calc: 'X = 4, পার্শ্ব = 3 ⇒ LP = 1' },
        { name: 'H₂O', lp: 2, calc: 'X = 4, পার্শ্ব = 2 ⇒ LP = 2' },
        { name: 'XeF₂', lp: 3, calc: 'X = 5, পার্শ্ব = 2 ⇒ LP = 3' },
        { name: 'XeF₄', lp: 2, calc: 'X = 6, পার্শ্ব = 4 ⇒ LP = 2' },
        { name: 'NH₄⁺', lp: 0, calc: 'X = 4, পার্শ্ব = 4 ⇒ LP = 0' },
      ];
      const m = pickRandom(mols, rng);
      const { options, correctIndex } = buildUniqueOptions(
        `${m.lp}টি`,
        ['0টি', '1টি', '2টি', '3টি'],
        ['4টি'],
        rng
      );
      return makeQ(
        ctx,
        'ph-lone-pair-count',
        `${m.name} অণু/আয়নের কেন্দ্রীয় পরমাণুতে মুক্তজোড় ইলেকট্রন সংখ্যা কতটি?`,
        options,
        correctIndex,
        `${m.calc}টি মুক্তজোড়।`,
        'LP = X − মোট যুক্ত পরমাণু সংখ্যা।'
      );
    },
  },
  {
    id: 'ph-organic-sigma-pi',
    label: 'জৈব যৌগে C-এর সংকরণ ও σ / π বন্ধন সংখ্যা',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'ইথাইন (HC≡CH) অণুতে কার্বনের সংকরণ এবং মোট σ ও π বন্ধন সংখ্যা কত?', ans: 'sp; ৩টি σ ও ২টি π', wrong: ['sp²; ৩টি σ ও ২টি π', 'sp; ২টি σ ও ৩টি π', 'sp³; ৫টি σ ও ০টি π'], exp: 'ত্রিবন্ধনযুক্ত C = sp; ২টি C–H (σ) + ১টি C–C (σ) = ৩টি σ এবং ২টি π।' },
        { q: 'ইথিন (H₂C=CH₂) অণুতে কার্বনের সংকরণ এবং মোট σ ও π বন্ধন সংখ্যা কত?', ans: 'sp²; ৫টি σ ও ১টি π', wrong: ['sp; ৪টি σ ও ২টি π', 'sp²; ৪টি σ ও ২টি π', 'sp³; ৬টি σ ও ০টি π'], exp: 'দ্বিবন্ধনযুক্ত C = sp²; ৪টি C–H (σ) + ১টি C–C (σ) = ৫টি σ এবং ১টি π।' },
        { q: 'বেনজিন (C₆H₆) অণুতে মোট σ ও π বন্ধনের সংখ্যা যথাক্রমে কত?', ans: '১২টি σ ও ৩টি π', wrong: ['৬টি σ ও ৩টি π', '৯টি σ ও ৩টি π', '১২টি σ ও ৬টি π'], exp: 'বেনজিনে ৬টি C–C (σ) + ৬টি C–H (σ) = ১২টি σ এবং ৩টি C=C π বন্ধন আছে।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp³; ৪টি σ ও ০টি π'], rng);
      return makeQ(
        ctx,
        'ph-organic-sigma-pi',
        c.q,
        options,
        correctIndex,
        c.exp,
        'একক বন্ধন = ১σ (sp³), দ্বিবন্ধন = ১σ+১π (sp²), ত্রিবন্ধন = ১σ+২π (sp)।'
      );
    },
  },
  {
    id: 'ph-bond-angle-compare',
    label: 'তড়িৎ ঋণাত্মকতার প্রভাবে বন্ধন কোণ তুলনা',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'NH₃ (107°) ও PH₃ (93.5°)-এর মধ্যে NH₃-এর বন্ধন কোণ বড় হওয়ার প্রধান কারণ কী?', ans: 'কেন্দ্রীয় পরমাণু N-এর তড়িৎ ঋণাত্মকতা P-এর চেয়ে বেশি', wrong: ['PH₃-এ মুক্তজোড় নেই', 'N-এর পারমাণবিক আকার P-এর চেয়ে বড়', 'NH₃-এ sp² সংকরণ ঘটে'], exp: 'কেন্দ্রীয় পরমাণুর তড়িৎ ঋণাত্মকতা বেশি হলে বন্ধন ইলেকট্রন জোড় কাছাকাছি এসে বেশি বিকর্ষণ করে, ফলে কোণ বাড়ে।' },
        { q: 'H₂O (104.5°) ও H₂S (92°)-এর মধ্যে কোনটির বন্ধন কোণ বেশি?', ans: 'H₂O-এর বন্ধন কোণ বেশি (O-এর তড়িৎ ঋণাত্মকতা বেশি)', wrong: ['H₂S-এর বন্ধন কোণ বেশি', 'উভয়ের সমান (104.5°)', 'H₂S-এ মুক্তজোড় শূন্য'], exp: 'অক্সিজেনের তড়িৎ ঋণাত্মকতা সালফারের চেয়ে বেশি হওয়ায় H₂O-তে BP–BP বিকর্ষণ বেশি।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['উভয়ই সরলরৈখিক'], rng);
      return makeQ(
        ctx,
        'ph-bond-angle-compare',
        c.q,
        options,
        correctIndex,
        c.exp,
        'একই LP থাকলে: কেন্দ্রীয় পরমাণুর তড়িৎ ঋণাত্মকতা বেশি ⇒ বন্ধন কোণ বেশি!'
      );
    },
  },
  {
    id: 'ph-isostructural',
    label: 'সম-আকৃতি (Isostructural) অণু/আয়ন শনাক্তকরণ',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'নিচের কোন জোড়াটির জ্যামিতিক আকৃতি একই (সম-আকৃতি / চতুস্তলকীয়)?', ans: 'CH₄ এবং NH₄⁺', wrong: ['CH₄ এবং SF₄', 'NH₃ এবং BF₃', 'CO₂ এবং H₂O'], exp: 'CH₄ এবং NH₄⁺ উভয়ই sp³ সংকরিত ও 0 LP বিশিষ্ট চতুস্তলকীয়।' },
        { q: 'নিচের কোন জোড়াটি একইভাবে সরলরৈখিক (Linear)?', ans: 'CO₂ এবং BeCl₂', wrong: ['CO₂ এবং SO₂', 'BeCl₂ এবং H₂O', 'BF₃ এবং NH₃'], exp: 'CO₂ ও BeCl₂ উভয়েই কেন্দ্রীয় পরমাণু sp সংকরিত এবং 0 LP থাকায় সরলরৈখিক।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['NH₃ এবং H₂O'], rng);
      return makeQ(
        ctx,
        'ph-isostructural',
        c.q,
        options,
        correctIndex,
        c.exp,
        'সংকরণ ও মুক্তজোড় (LP) সংখ্যা একই হলে আকৃতিও একই হয়।'
      );
    },
  },
];

// =========================================================================
// 8. per-trends (8 Unique Sub-Patterns)
// =========================================================================
const PER_TRENDS_PATTERNS: SubPatternSpec[] = [
  {
    id: 'pt-iso-smallest',
    label: 'আইসোইলেকট্রনিক আয়নে ক্ষুদ্রতম আকার (বেশি প্রোটন)',
    generate: (ctx, rng) => {
      const cases = [
        { ans: 'Al³⁺', traps: ['N³⁻', 'O²⁻', 'F⁻', 'Na⁺'], exp: 'সবার ১০টি e⁻ থাকলেও Al³⁺-এ প্রোটন সর্বোচ্চ (Z = 13), তাই আকার সবচেয়ে ছোট।' },
        { ans: 'Ca²⁺', traps: ['S²⁻', 'Cl⁻', 'K⁺'], exp: 'সবার ১৮টি e⁻ থাকলেও Ca²⁺-এ প্রোটন সর্বোচ্চ (Z = 20), তাই ব্যাসার্ধ ক্ষুদ্রতম।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.traps, ['Mg²⁺'], rng);
      return makeQ(
        ctx,
        'pt-iso-smallest',
        'নিচের কোন আইসোইলেকট্রনিক আয়নটির আকার সবচেয়ে ছোট?',
        options,
        correctIndex,
        c.exp,
        'সম-ইলেকট্রনীয়ে যত বেশি ধনাত্মক চার্জ (বেশি Z), আকার তত ছোট!'
      );
    },
  },
  {
    id: 'pt-iso-largest',
    label: 'আইসোইলেকট্রনিক আয়নে বৃহত্তম ব্যাসার্ধ (বেশি ঋণাত্মক চার্জ)',
    generate: (ctx, rng) => {
      const cases = [
        { ans: 'N³⁻', traps: ['O²⁻', 'F⁻', 'Na⁺', 'Mg²⁺'], exp: '১০টি e⁻-এর মধ্যে N³⁻-এ প্রোটন সবচেয়ে কম (Z = 7), তাই আকার সবচেয়ে বড়।' },
        { ans: 'P³⁻', traps: ['S²⁻', 'Cl⁻', 'K⁺', 'Ca²⁺'], exp: '১৮টি e⁻-এর মধ্যে P³⁻-এ প্রোটন সবচেয়ে কম (Z = 15), তাই ব্যাসার্ধ বৃহত্তম।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.traps, ['Al³⁺'], rng);
      return makeQ(
        ctx,
        'pt-iso-largest',
        'নিচের কোন আইসোইলেকট্রনিক আয়নটির ব্যাসার্ধ সবচেয়ে বড়?',
        options,
        correctIndex,
        c.exp,
        'সম-ইলেকট্রনীয়ে যত বেশি ঋণাত্মক চার্জ (কম Z), আকার তত বড়!'
      );
    },
  },
  {
    id: 'pt-ie-period2',
    label: '২য় পর্যায়ে আয়নীকরণ শক্তি ব্যতিক্রম (Be > B, N > O)',
    generate: (ctx, rng) => {
      const { options, correctIndex } = buildUniqueOptions(
        'B < Be < O < N',
        ['Be < B < N < O', 'B < Be < N < O', 'O < N < Be < B'],
        ['N < O < Be < B'],
        rng
      );
      return makeQ(
        ctx,
        'pt-ie-period2',
        '২য় পর্যায়ের Be, B, N ও O-এর প্রথম আয়নীকরণ শক্তির (IE₁) সঠিক ক্রম কোনটি?',
        options,
        correctIndex,
        'পূর্ণ 2s²-এর জন্য Be > B এবং অর্ধপূর্ণ 2p³-এর জন্য N > O হয়।',
        '২য় পর্যায়ে দুই জায়গায় উল্টায়: Be > B এবং N > O।'
      );
    },
  },
  {
    id: 'pt-ie-period3',
    label: '৩য় পর্যায়ে আয়নীকরণ শক্তি ব্যতিক্রম (Mg > Al, P > S)',
    generate: (ctx, rng) => {
      const { options, correctIndex } = buildUniqueOptions(
        'Al < Mg < S < P',
        ['Mg < Al < P < S', 'Al < Mg < P < S', 'S < P < Mg < Al'],
        ['P < S < Al < Mg'],
        rng
      );
      return makeQ(
        ctx,
        'pt-ie-period3',
        '৩য় পর্যায়ের Mg, Al, P ও S-এর প্রথম আয়নীকরণ শক্তির সঠিক ক্রম কোনটি?',
        options,
        correctIndex,
        'পূর্ণ 3s²-এর জন্য Mg > Al এবং অর্ধপূর্ণ 3p³-এর জন্য P > S হয়।',
        '৩য় পর্যায়ের ব্যতিক্রম: Mg > Al এবং P > S।'
      );
    },
  },
  {
    id: 'pt-ie2-jump',
    label: '২য় আয়নীকরণ শক্তি (IE₂) সর্বোচ্চ হওয়ার ফাঁদ (Na, K)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'Mg, Al, K ও Ca-এর মধ্যে কোন মৌলটির ২য় আয়নীকরণ শক্তি (IE₂) সবচেয়ে বেশি?', ans: 'K (পটাশিয়াম)', traps: ['Mg', 'Al', 'Ca'], exp: 'K থেকে ১ম e⁻ সরালে K⁺ নিষ্ক্রিয় গ্যাস [Ar] বিন্যাস পায়; তাই ২য় e⁻ সরাতে সর্বোচ্চ শক্তি লাগে।' },
        { q: 'Na, Mg, Al ও Si-এর মধ্যে কোন মৌলটির ২য় আয়নীকরণ শক্তি (IE₂) সর্বাধিক?', ans: 'Na (সোডিয়াম)', traps: ['Mg', 'Al', 'Si'], exp: 'Na⁺ [Ne]-এর সুস্থিত অষ্টক বিন্যাস লাভ করায় ২য় ইলেকট্রন অপসারণে বিশাল শক্তি লাগে।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.traps, ['Li'], rng);
      return makeQ(
        ctx,
        'pt-ie2-jump',
        c.q,
        options,
        correctIndex,
        c.exp,
        'গ্রুপ-১ ধাতু (Na, K) ১ম e⁻ ছাড়লেই নিষ্ক্রিয় গ্যাস হয় ⇒ এদের IE₂ সর্বোচ্চ!'
      );
    },
  },
  {
    id: 'pt-ea-halogen',
    label: 'হ্যালোজেনের ইলেকট্রন আসক্তি ব্যতিক্রম (Cl > F > Br > I)',
    generate: (ctx, rng) => {
      const askOrder = rng() > 0.45;
      if (askOrder) {
        const { options, correctIndex } = buildUniqueOptions(
          'Cl > F > Br > I',
          ['F > Cl > Br > I', 'I > Br > Cl > F', 'F > Br > Cl > I'],
          ['Cl > Br > F > I'],
          rng
        );
        return makeQ(
          ctx,
          'pt-ea-halogen',
          'হ্যালোজেনগুলোর ইলেকট্রন আসক্তির সঠিক ক্রম কোনটি?',
          options,
          correctIndex,
          'F-এর ক্ষুদ্র 2p অরবিটালে ইলেকট্রন-ইলেকট্রন বিকর্ষণ বেশি হওয়ায় Cl-এর ইলেকট্রন আসক্তি সর্বোচ্চ।',
          'সর্বোচ্চ তড়িৎ ঋণাত্মকতা = F, কিন্তু সর্বোচ্চ ইলেকট্রন আসক্তি = Cl (Cl > F > Br > I এবং S > O)!'
        );
      }
      const { options, correctIndex } = buildUniqueOptions(
        'Cl (ক্লোরিন)',
        ['F (ফ্লোরিন)', 'O (অক্সিজেন)', 'Br (ব্রোমিন)'],
        ['N (নাইট্রোজেন)'],
        rng
      );
      return makeQ(
        ctx,
        'pt-ea-halogen',
        'পর্যায় সারণির সব মৌলের মধ্যে কোনটির ইলেকট্রন আসক্তি সবচেয়ে বেশি?',
        options,
        correctIndex,
        'পর্যায় সারণিতে ক্লোরিনের (Cl) ইলেকট্রন আসক্তি সর্বাধিক (−349 kJ/mol)।',
        'EA সর্বোচ্চ Cl (F নয়!) — ভর্তি পরীক্ষার সবচেয়ে জনপ্রিয় ফাঁদ।'
      );
    },
  },
  {
    id: 'pt-en-hybrid',
    label: 'তড়িৎ ঋণাত্মকতা (F > O > N ≈ Cl) ও সংকরণ (sp > sp² > sp³)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'সংকরিত কার্বনের তড়িৎ ঋণাত্মকতার সঠিক ক্রম কোনটি?', ans: 'sp > sp² > sp³', wrong: ['sp³ > sp² > sp', 'sp² > sp > sp³', 'sp = sp² = sp³'], exp: 's-চরিত্র যত বেশি (50% > 33.3% > 25%), তড়িৎ ঋণাত্মকতা তত বেশি।' },
        { q: 'তড়িৎ ঋণাত্মকতার সঠিক অধঃক্রম কোনটি?', ans: 'F > O > N > C', wrong: ['O > F > N > C', 'Cl > F > O > N', 'F > N > O > C'], exp: 'পলিং স্কেলে F(4.0) > O(3.5) > N(3.0) ≈ Cl(3.0) > C(2.5)।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['C > N > O > F'], rng);
      return makeQ(
        ctx,
        'pt-en-hybrid',
        c.q,
        options,
        correctIndex,
        c.exp,
        'পলিং মান: F=4.0, O=3.5, N=Cl=3.0; সংকরণে sp > sp² > sp³।'
      );
    },
  },
  {
    id: 'pt-oxide-nature',
    label: 'অক্সাইডের অম্ল-ক্ষার ও উভধর্মী ধর্ম (Al₂O₃, ZnO, BeO)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'নিচের কোন অক্সাইডটি উভধর্মী (Amphoteric)?', ans: 'Al₂O₃', wrong: ['Na₂O', 'SO₃', 'CO₂'], exp: 'Al₂O₃, ZnO, BeO, SnO, PbO উভয় অ্যাসিড ও ক্ষারের সাথে বিক্রিয়া করে।' },
        { q: 'নিচের কোনটি প্রশম (Neutral) অক্সাইড?', ans: 'N₂O', wrong: ['NO₂', 'SO₂', 'P₄O₁₀'], exp: 'CO, NO, N₂O ও H₂O হলো প্রশম অক্সাইড।' },
        { q: '৩য় পর্যায়ের অক্সাইডগুলোর মধ্যে কোনটির অম্লধর্মিতা সবচেয়ে বেশি?', ans: 'Cl₂O₇', wrong: ['SiO₂', 'P₄O₁₀', 'SO₃'], exp: 'বাম থেকে ডানে অধাতব ধর্ম ও জারণ মান (+7) বৃদ্ধির সাথে অম্লধর্মিতা বাড়ে: Cl₂O₇ সর্বাধিক অম্লীয়।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['MgO'], rng);
      return makeQ(
        ctx,
        'pt-oxide-nature',
        c.q,
        options,
        correctIndex,
        c.exp,
        'উভধর্মী: Al₂O₃, ZnO, BeO, PbO; প্রশম: CO, NO, N₂O; সর্বোচ্চ অম্লীয়: Cl₂O₇।'
      );
    },
  },
];

// =========================================================================
// 9. per-fajan (8 Unique Sub-Patterns)
// =========================================================================
const PER_FAJAN_PATTERNS: SubPatternSpec[] = [
  {
    id: 'pf-covalent-char',
    label: 'ফাজানের নীতি — সর্বাধিক সমযোজী বৈশিষ্ট্য',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'ফাজানের নীতি অনুসারে নিচের কোন যৌগটিতে সমযোজী বৈশিষ্ট্য সর্বাধিক?', ans: 'AlI₃', wrong: ['AlF₃', 'AlCl₃', 'NaCl'], exp: 'Al³⁺ ছোট ও উচ্চ চার্জ (+3) এবং I⁻ বৃহৎ অ্যানায়ন হওয়ায় AlI₃-এ পোলারায়ন সর্বাধিক।' },
        { q: 'NaCl, MgCl₂, AlCl₃ এবং SiCl₄-এর মধ্যে কোনটিতে সমযোজী বৈশিষ্ট্য সর্বাধিক?', ans: 'SiCl₄', wrong: ['NaCl', 'MgCl₂', 'AlCl₃'], exp: 'ক্যাটায়নের চার্জ (+1 → +4) বাড়লে ও আকার কমলে পোলারায়ন সর্বাধিক হয়।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['KCl'], rng);
      return makeQ(
        ctx,
        'pf-covalent-char',
        c.q,
        options,
        correctIndex,
        c.exp,
        'বেশি চার্জ (FeCl₃ > FeCl₂) + ছোট বা d¹⁰ ক্যাটায়ন (Cu⁺, Ag⁺) + বড় অ্যানায়ন = সর্বাধিক সমযোজী।'
      );
    },
  },
  {
    id: 'pf-melting-group2',
    label: 'গ্রুপ-২ ক্লোরাইডের গলনাঙ্ক ক্রম (BaCl₂ সর্বোচ্চ)',
    generate: (ctx, rng) => {
      const askLow = rng() > 0.5;
      if (askLow) {
        const { options, correctIndex } = buildUniqueOptions(
          'BeCl₂',
          ['MgCl₂', 'CaCl₂', 'BaCl₂'],
          ['SrCl₂'],
          rng
        );
        return makeQ(
          ctx,
          'pf-melting-group2',
          'BeCl₂, MgCl₂, CaCl₂ ও BaCl₂-এর মধ্যে কোনটির গলনাঙ্ক সবচেয়ে কম?',
          options,
          correctIndex,
          'Be²⁺ সবচেয়ে ছোট হওয়ায় সর্বোচ্চ পোলারায়ন ঘটায় (সমযোজী), ফলে গলনাঙ্ক সর্বনিম্ন।',
          'ছোট ক্যাটায়ন (Be²⁺) ⇒ বেশি সমযোজী ⇒ কম গলনাঙ্ক।'
        );
      }
      const { options, correctIndex } = buildUniqueOptions(
        'BaCl₂',
        ['BeCl₂', 'MgCl₂', 'CaCl₂'],
        ['AlCl₃'],
        rng
      );
      return makeQ(
        ctx,
        'pf-melting-group2',
        'BeCl₂, MgCl₂, CaCl₂ ও BaCl₂-এর মধ্যে কোন যৌগের গলনাঙ্ক সবচেয়ে বেশি?',
        options,
        correctIndex,
        'Ba²⁺ সবচেয়ে বড় হওয়ায় পোলারায়ন সর্বনিম্ন ⇒ সর্বাধিক আয়নিক ⇒ গলনাঙ্ক সর্বোচ্চ।',
        'বড় ক্যাটায়ন (Ba²⁺) ⇒ কম পোলারায়ন ⇒ উচ্চ গলনাঙ্ক।'
      );
    },
  },
  {
    id: 'pf-melting-group1',
    label: 'গ্রুপ-১ ক্লোরাইডে LiCl < NaCl পোলারায়ন ব্যতিক্রম',
    generate: (ctx, rng) => {
      const { options, correctIndex } = buildUniqueOptions(
        'Li⁺-এর ক্ষুদ্র আকারের কারণে অধিক পোলারায়ন',
        ['LiCl-এ হাইড্রোজেন বন্ধন আছে', 'Li-এর পারমাণবিক ভর বেশি', 'Na⁺-এর চার্জ +2'],
        ['Cl⁻-এর আকার Li⁺-এর চেয়ে ছোট'],
        rng
      );
      return makeQ(
        ctx,
        'pf-melting-group1',
        'LiCl-এর গলনাঙ্ক NaCl-এর চেয়ে কম হওয়ার মূল কারণ কী?',
        options,
        correctIndex,
        'Li⁺ অত্যন্ত ক্ষুদ্র হওয়ায় Cl⁻-কে বেশি পোলারায়িত করে সমযোজী বৈশিষ্ট্য বাড়ায়, ফলে গলনাঙ্ক কমে যায়।',
        'Li⁺ ছোট ⇒ পোলারায়ন বেশি ⇒ গলনাঙ্ক কম (NaCl > LiCl)।'
      );
    },
  },
  {
    id: 'pf-silver-halide',
    label: 'সিলভার হ্যালাইডের দ্রাব্যতা ও বর্ণ ক্রম (AgF > AgCl > AgBr > AgI)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'সিলভার হ্যালাইডগুলোর মধ্যে কোনটি পানিতে সবচেয়ে বেশি দ্রবণীয় ও সর্বাধিক আয়নিক?', ans: 'AgF', wrong: ['AgCl', 'AgBr', 'AgI'], exp: 'F⁻ সবচেয়ে ছোট অ্যানায়ন হওয়ায় AgF-এ পোলারায়ন সর্বনিম্ন ও এটি পানিতে সর্বাধিক দ্রবণীয়।' },
        { q: 'AgF (সাদা), AgCl (সাদা), AgBr (হালকা হলুদ) ও AgI (গাঢ় হলুদ)-এর মধ্যে কোনটি সর্বাধিক সমযোজী?', ans: 'AgI', wrong: ['AgF', 'AgCl', 'AgBr'], exp: 'I⁻ সবচেয়ে বড় অ্যানায়ন হওয়ায় AgI-তে পোলারায়ন সর্বাধিক ⇒ গাঢ় হলুদ ও পানিতে অদ্রবণীয়।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['NaI'], rng);
      return makeQ(
        ctx,
        'pf-silver-halide',
        c.q,
        options,
        correctIndex,
        c.exp,
        'পানিতে দ্রাব্যতা: AgF > AgCl > AgBr > AgI; বর্ণের গাঢ়তা উল্টো।'
      );
    },
  },
  {
    id: 'pf-carbonate-decomp',
    label: 'গ্রুপ-২ কার্বনেটের তাপীয় বিয়োজন ক্রম',
    generate: (ctx, rng) => {
      const { options, correctIndex } = buildUniqueOptions(
        'MgCO₃',
        ['CaCO₃', 'SrCO₃', 'BaCO₃'],
        ['Na₂CO₃'],
        rng
      );
      return makeQ(
        ctx,
        'pf-carbonate-decomp',
        'MgCO₃, CaCO₃, SrCO₃ ও BaCO₃-এর মধ্যে কোনটি সবচেয়ে কম তাপমাত্রায় বিয়োজিত হয়?',
        options,
        correctIndex,
        'Mg²⁺ ছোট হওয়ায় CO₃²⁻-কে সবচেয়ে বেশি পোলারায়িত করে এবং অল্প তাপে ভেঙে MgO + CO₂ দেয়।',
        'ছোট ক্যাটায়ন ⇒ বেশি পোলারায়ন ⇒ কম তাপে বিয়োজন (MgCO₃ < CaCO₃ < BaCO₃)।'
      );
    },
  },
  {
    id: 'pf-zero-dipole',
    label: 'শূন্য ডাইপোল মোমেন্ট (μ = 0) অপোলার অণু',
    generate: (ctx, rng) => {
      const nonPolars = ['CO₂', 'BeCl₂', 'BF₃', 'CCl₄', 'SiF₄', 'SF₆'];
      const ans = pickRandom(nonPolars, rng);
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        ['NH₃', 'H₂O', 'HF', 'CHCl₃', 'SO₂'],
        ['HCl'],
        rng
      );
      return makeQ(
        ctx,
        'pf-zero-dipole',
        'নিচের কোন অণুটির মোট ডাইপোল মোমেন্ট শূন্য (অপোলার)?',
        options,
        correctIndex,
        `${ans} সুষম প্রতিসম জ্যামিতির (0 LP) হওয়ায় বন্ধন ডাইপোলগুলো পরস্পরকে নাকচ করে μ = 0 হয়।`,
        'প্রতিসম + 0 LP (CO₂, BeCl₂, BF₃, CCl₄, SiF₄, SF₆) ⇒ μ = 0।'
      );
    },
  },
  {
    id: 'pf-polar-compare',
    label: 'পোলার বনাম অপোলার ও NH₃ > NF₃ ডাইপোল ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'NH₃ এবং NF₃-এর মধ্যে কার ডাইপোল মোমেন্ট বেশি?', ans: 'NH₃-এর ডাইপোল মোমেন্ট বেশি', wrong: ['NF₃-এর ডাইপোল মোমেন্ট বেশি', 'উভয়ের শূন্য', 'উভয়ের সমান'], exp: 'NH₃-এ N–H বন্ধন ও মুক্তজোড়ের ডাইপোল একই দিকে যোগ হয়; কিন্তু NF₃-এ N–F ও মুক্তজোড় বিপরীতমুখী হয়ে মান কমিয়ে দেয়।' },
        { q: 'CO₂ অপোলার হলেও SO₂ পোলার কেন?', ans: 'SO₂-তে ১টি মুক্তজোড় থাকায় এটি কৌণিক (অপ্রতিসম)', wrong: ['CO₂-তে সমযোজী বন্ধন নেই', 'S-এর তড়িৎ ঋণাত্মকতা অক্সিজেনের চেয়ে বেশি', 'SO₂ সরলরৈখিক'], exp: 'CO₂ সরলরৈখিক (μ = 0), কিন্তু SO₂-তে ১টি LP থাকায় কৌণিক আকৃতির জন্য μ ≠ 0।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['কোনোটিই নয়'], rng);
      return makeQ(
        ctx,
        'pf-polar-compare',
        c.q,
        options,
        correctIndex,
        c.exp,
        'বিখ্যাত ফাঁদ: NH₃ > NF₃ (একই দিকে ভেক্টর যোগ!); SO₂ পোলার কিন্তু CO₂ অপোলার।'
      );
    },
  },
  {
    id: 'pf-hbond-boiling',
    label: 'হাইড্রোজেন বন্ধন ও স্ফুটনাঙ্ক ব্যতিক্রম',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'H₂O সাধারণ তাপমাত্রায় তরল কিন্তু H₂S গ্যাস হওয়ার প্রধান কারণ কী?', ans: 'H₂O অণুসমূহের মাঝে আন্তঃআণবিক হাইড্রোজেন বন্ধন', wrong: ['H₂O-এর আণবিক ভর বেশি', 'H₂S-এ আয়নিক বন্ধন আছে', 'O-এর পারমাণবিক ব্যাসার্ধ বড়'], exp: 'উচ্চ তড়িৎ ঋণাত্মক O-এর কারণে H₂O-তে শক্তিশালী আন্তঃআণবিক H-বন্ধন থাকে।' },
        { q: 'অর্থো-নাইট্রোফেনল এবং প্যারা-নাইট্রোফেনলের মধ্যে কোনটির স্ফুটনাঙ্ক বেশি?', ans: 'প্যারা-নাইট্রোফেনল (আন্তঃআণবিক H-বন্ধন)', wrong: ['অর্থো-নাইট্রোফেনল (অন্তঃআণবিক H-বন্ধন)', 'উভয়ের সমান', 'কোনোটিতে H-বন্ধন নেই'], exp: 'অর্থো-তে অন্তঃআণবিক H-বন্ধন থাকায় এটি উদ্বায়ী (কম স্ফুটনাঙ্ক), আর প্যারা-তে আন্তঃআণবিক H-বন্ধনে স্ফুটনাঙ্ক বেশি।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['ভ্যান্ডার ওয়ালস বল'], rng);
      return makeQ(
        ctx,
        'pf-hbond-boiling',
        c.q,
        options,
        correctIndex,
        c.exp,
        'H-বন্ধন শর্ত: H যুক্ত থাকবে F, O বা N-এর সাথে; আন্তঃআণবিক H-বন্ধন স্ফুটনাঙ্ক বাড়ায়।'
      );
    },
  },
];

// =========================================================================
// 10. per-transition (8 Unique Sub-Patterns)
// =========================================================================
const PER_TRANSITION_PATTERNS: SubPatternSpec[] = [
  {
    id: 'ptr-mag-moment',
    label: 'স্পিন-অনলি চুম্বকীয় ভ্রামক μ = √[n(n+2)] BM',
    generate: (ctx, rng) => {
      const cases = [
        { ion: 'Cu²⁺ (d⁹)', n: 1, mu: '1.73 BM' },
        { ion: 'Ni²⁺ (d⁸)', n: 2, mu: '2.83 BM' },
        { ion: 'Cr³⁺ (d³)', n: 3, mu: '3.87 BM' },
        { ion: 'Fe²⁺ (d⁶)', n: 4, mu: '4.90 BM' },
        { ion: 'Mn²⁺ (d⁵)', n: 5, mu: '5.92 BM' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.mu,
        ['1.73 BM', '2.83 BM', '3.87 BM', '4.90 BM', '5.92 BM'],
        ['0.00 BM'],
        rng
      );
      return makeQ(
        ctx,
        'ptr-mag-moment',
        `${c.ion} আয়নের স্পিন-অনলি চুম্বকীয় ভ্রামক μ কত?`,
        options,
        correctIndex,
        `অযুগ্ম ইলেকট্রন n = ${c.n} ⇒ μ = √[${c.n}(${c.n}+2)] ≈ ${c.mu}।`,
        `শর্টকাট: অযুগ্ম n = ${c.n} হলে উত্তর ${c.n}.7 থেকে ${c.n}.9 BM (${c.mu})!`
      );
    },
  },
  {
    id: 'ptr-complex-ox-cn',
    label: 'জটিল যৌগে জারণ সংখ্যা ও সন্নিবেশ সংখ্যা',
    generate: (ctx, rng) => {
      const complexes = [
        { name: '[Fe(CN)₆]⁴⁻', metal: 'Fe', ox: '+2', cn: '6' },
        { name: '[Fe(CN)₆]³⁻', metal: 'Fe', ox: '+3', cn: '6' },
        { name: '[Cu(NH₃)₄]²⁺', metal: 'Cu', ox: '+2', cn: '4' },
        { name: '[Ag(NH₃)₂]⁺', metal: 'Ag', ox: '+1', cn: '2' },
        { name: 'Ni(CO)₄', metal: 'Ni', ox: '0', cn: '4' },
      ];
      const cp = pickRandom(complexes, rng);
      const correct = `${cp.ox} এবং ${cp.cn}`;
      const { options, correctIndex } = buildUniqueOptions(
        correct,
        ['+2 এবং 6', '+3 এবং 6', '+2 এবং 4', '+1 এবং 2', '0 এবং 4'],
        ['+4 এবং 6'],
        rng
      );
      return makeQ(
        ctx,
        'ptr-complex-ox-cn',
        `${cp.name} জটিল যৌগ/আয়নে ${cp.metal}-এর জারণ সংখ্যা ও সন্নিবেশ সংখ্যা যথাক্রমে কত?`,
        options,
        correctIndex,
        `লিগ্যান্ডের চার্জ হিসাব করে ${cp.metal}-এর জারণ সংখ্যা = ${cp.ox} এবং সন্নিবেশ সংখ্যা = ${cp.cn}।`,
        'CN⁻/Cl⁻ = −1, NH₃/CO/H₂O = 0 চার্জ।'
      );
    },
  },
  {
    id: 'ptr-non-transition-d',
    label: 'd-ব্লক হয়েও অবস্থান্তর নয় ব্যতিক্রম (Sc, Zn)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'নিচের কোন মৌলটি d-ব্লক মৌল হলেও অবস্থান্তর মৌল নয়?', ans: 'Zn (অথবা Sc)', wrong: ['Fe', 'Cu', 'Cr'], exp: 'Zn²⁺ (3d¹⁰) ও Sc³⁺ (3d⁰)-এর সুস্থিত আয়নে আংশিক পূর্ণ (d¹–d⁹) অরবিটাল নেই।' },
        { q: 'অবস্থান্তর মৌল হওয়ার মূল শর্ত কী?', ans: 'সুস্থিত আয়নের d-অরবিটাল আংশিক পূর্ণ (d¹–d⁹) হতে হবে', wrong: ['সর্বশেষ ইলেকট্রন s-অরবিটালে থাকবে', 'd-অরবিটাল সম্পূর্ণ পূর্ণ (d¹⁰) হতে হবে', 'কোনো রঙিন যৌগ গঠন করবে না'], exp: 'সুস্থিত আয়নে d¹ থেকে d⁹ বিন্যাস থাকলেই কেবল সেটি অবস্থান্তর মৌল।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Mn'], rng);
      return makeQ(
        ctx,
        'ptr-non-transition-d',
        c.q,
        options,
        correctIndex,
        c.exp,
        'সব অবস্থান্তর মৌলই d-ব্লক, কিন্তু Sc ও Zn অবস্থান্তর নয়!'
      );
    },
  },
  {
    id: 'ptr-color-dd',
    label: 'রঙিন যৌগ ও d–d স্থানান্তর শর্ত',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'নিচের কোন আয়নটি জলীয় দ্রবণে বর্ণহীন (রঙিন নয়)?', ans: 'Zn²⁺ (3d¹⁰)', wrong: ['Cu²⁺ (3d⁹)', 'Fe³⁺ (3d⁵)', 'Ni²⁺ (3d⁸)'], exp: 'Zn²⁺-এ d-অরবিটাল সম্পূর্ণ পূর্ণ থাকায় d–d ইলেকট্রন স্থানান্তর সম্ভব নয়, তাই এটি বর্ণহীন।' },
        { q: 'অবস্থান্তর ধাতুর জটিল আয়ন রঙিন হওয়ার প্রধান কারণ কী?', ans: 'অযুগ্ম d-ইলেকট্রনের d–d স্থানান্তর', wrong: ['পারমাণবিক ভর বেশি হওয়া', 'হাইড্রোজেন বন্ধন', 's–s স্থানান্তর'], exp: 'লিগ্যান্ডের প্রভাবে d-অরবিটাল দ্বিখণ্ডিত হয় এবং দৃশ্যমান আলো শোষণ করে d–d স্থানান্তর ঘটে।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Cr³⁺ (3d³)'], rng);
      return makeQ(
        ctx,
        'ptr-color-dd',
        c.q,
        options,
        correctIndex,
        c.exp,
        'অযুগ্ম d-ইলেকট্রন (d¹–d⁹) = রঙিন; d⁰ (Sc³⁺, Ti⁴⁺) ও d¹⁰ (Cu⁺, Zn²⁺) = বর্ণহীন।'
      );
    },
  },
  {
    id: 'ptr-ligand-type',
    label: 'একদন্তী, দ্বিদন্তী (en, C₂O₄²⁻) ও ষড়দন্তী (EDTA⁴⁻) লিগ্যান্ড',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'নিচের কোনটি দ্বিদন্তী (Bidentate) লিগ্যান্ড?', ans: 'ইথিলিন ডাইঅ্যামিন (en) / অক্সালেট (C₂O₄²⁻)', wrong: ['CN⁻', 'NH₃', 'H₂O'], exp: 'en এবং C₂O₄²⁻-এ ২টি করে দাতা পরমাণু থাকে, তাই এরা দ্বিদন্তী চিলেটিং লিগ্যান্ড।' },
        { q: 'EDTA⁴⁻ আয়নটি কী ধরনের লিগ্যান্ড?', ans: 'ষড়দন্তী (Hexadentate)', wrong: ['একদন্তী', 'দ্বিদন্তী', 'ত্রিদন্তী'], exp: 'EDTA⁴⁻-এ ২টি N এবং ৪টি O সহ মোট ৬টি দাতা পরমাণু থাকে।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Cl⁻'], rng);
      return makeQ(
        ctx,
        'ptr-ligand-type',
        c.q,
        options,
        correctIndex,
        c.exp,
        'দ্বিদন্তী = en, C₂O₄²⁻; ষড়দন্তী = EDTA⁴⁻ (৬টি সন্নিবেশ বন্ধন)।'
      );
    },
  },
  {
    id: 'ptr-complex-hybrid',
    label: 'জটিল আয়নে শক্তিশালী বনাম দুর্বল লিগ্যান্ড সংকরণ',
    generate: (ctx, rng) => {
      const cases = [
        { q: '[Ni(CN)₄]²⁻ আয়নটির সংকরণ ও আকৃতি কোনটি?', ans: 'dsp² ও সমতলীয় বর্গাকার (ডায়াম্যাগনেটিক)', wrong: ['sp³ ও চতুস্তলকীয়', 'sp³d² ও অষ্টতলকীয়', 'sp² ও ত্রিকোণাকার'], exp: 'CN⁻ শক্তিশালী লিগ্যান্ড হওয়ায় Ni²⁺ (3d⁸)-এর অযুগ্ম ইলেকট্রন যুগ্ম হয়ে dsp² সমতলীয় বর্গাকার গঠন করে।' },
        { q: '[NiCl₄]²⁻ আয়নটির সংকরণ ও আকৃতি কোনটি?', ans: 'sp³ ও চতুস্তলকীয় (প্যারাম্যাগনেটিক)', wrong: ['dsp² ও সমতলীয় বর্গাকার', 'd²sp³ ও অষ্টতলকীয়', 'sp ও সরলরৈখিক'], exp: 'Cl⁻ দুর্বল লিগ্যান্ড হওয়ায় ইলেকট্রন যুগ্ম হয় না ⇒ sp³ চতুস্তলকীয় (২টি অযুগ্ম e⁻)।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp³d ও TBP'], rng);
      return makeQ(
        ctx,
        'ptr-complex-hybrid',
        c.q,
        options,
        correctIndex,
        c.exp,
        'CN⁻ শক্তিশালী → dsp² (বর্গাকার); Cl⁻ দুর্বল → sp³ (চতুস্তলকীয়)!'
      );
    },
  },
  {
    id: 'ptr-variable-ox',
    label: 'পরিবর্তনশীল জারণ অবস্থা (Mn সর্বোচ্চ +7)',
    generate: (ctx, rng) => {
      const { options, correctIndex } = buildUniqueOptions(
        'Mn (সর্বোচ্চ +7, যেমন KMnO₄)',
        ['Sc (শুধু +3)', 'Zn (শুধু +2)', 'Cu (+1, +2)'],
        ['Ti (+4)'],
        rng
      );
      return makeQ(
        ctx,
        'ptr-variable-ox',
        '3d-সিরিজের মৌলগুলোর মধ্যে কোনটি সর্বাধিক (+2 থেকে +7) জারণ অবস্থা প্রদর্শন করে?',
        options,
        correctIndex,
        'Mn (3d⁵4s²)-এর ২টি 4s ও ৫টি 3d ইলেকট্রন মিলে সর্বোচ্চ +7 জারণ অবস্থা (KMnO₄) দেখায়।',
        '3d-সিরিজে সর্বোচ্চ জারণ মান = Mn (+7); Fe দেখায় +2 ও +3।'
      );
    },
  },
  {
    id: 'ptr-catalyst-paramag',
    label: 'প্রভাবক ধর্ম ও প্যারাম্যাগনেটিক শনাক্তকরণ',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'হেবার পদ্ধতিতে NH₃ উৎপাদনে এবং স্পর্শ পদ্ধতিতে H₂SO₄ উৎপাদনে ব্যবহৃত অবস্থান্তর প্রভাবক যথাক্রমে কী?', ans: 'Fe চূর্ণ এবং V₂O₅', wrong: ['Ni এবং ZnO', 'Cu এবং NaCl', 'Pt এবং CaO'], exp: 'হেবার পদ্ধতিতে Fe প্রভাবক এবং স্পর্শ পদ্ধতিতে V₂O₅ (ভ্যানাডিয়াম পেন্টক্সাইড) ব্যবহৃত হয়।' },
        { q: 'নিচের কোন আয়নটি সবচেয়ে শক্তিশালী প্যারাম্যাগনেটিক?', ans: 'Mn²⁺ (৫টি অযুগ্ম e⁻)', wrong: ['Zn²⁺ (০টি অযুগ্ম e⁻)', 'Cu²⁺ (১টি অযুগ্ম e⁻)', 'Ni²⁺ (২টি অযুগ্ম e⁻)'], exp: 'অযুগ্ম ইলেকট্রন যত বেশি, প্যারাম্যাগনেটিক ধর্ম ও μ তত বেশি — Mn²⁺/Fe³⁺-এ সর্বোচ্চ ৫টি।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Sc³⁺'], rng);
      return makeQ(
        ctx,
        'ptr-catalyst-paramag',
        c.q,
        options,
        correctIndex,
        c.exp,
        'হেবার = Fe, স্পর্শ = V₂O₅, হাইড্রোজেনেশন = Ni; সর্বোচ্চ প্যারাম্যাগনেটিক = Mn²⁺/Fe³⁺ (n=5)।'
      );
    },
  },
];

// =========================================================================
// 11. per-position (8 Unique Sub-Patterns)
// =========================================================================
const PER_POSITION_PATTERNS: SubPatternSpec[] = [
  {
    id: 'pp-s-block',
    label: 's-ব্লক মৌলের পর্যায় ও গ্রুপ নির্ণয়',
    generate: (ctx, rng) => {
      const els = [
        { z: 12, sym: 'Mg', cfg: '[Ne]3s²', p: 3, g: 2 },
        { z: 19, sym: 'K', cfg: '[Ar]4s¹', p: 4, g: 1 },
        { z: 20, sym: 'Ca', cfg: '[Ar]4s²', p: 4, g: 2 },
        { z: 38, sym: 'Sr', cfg: '[Kr]5s²', p: 5, g: 2 },
      ];
      const el = pickRandom(els, rng);
      const ans = `পর্যায় ${el.p}, গ্রুপ ${el.g}`;
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        [`পর্যায় ${el.p}, গ্রুপ ${el.g + 10}`, `পর্যায় ${el.p - 1}, গ্রুপ ${el.g}`, `পর্যায় ${el.p + 1}, গ্রুপ ${el.g}`],
        ['পর্যায় 3, গ্রুপ 1'],
        rng
      );
      return makeQ(
        ctx,
        'pp-s-block',
        `পারমাণবিক সংখ্যা Z = ${el.z} (${el.sym}) মৌলটির পর্যায় সারণিতে অবস্থান কোনটি?`,
        options,
        correctIndex,
        `বিন্যাস ${el.cfg} (s-ব্লক) ⇒ পর্যায় = সর্বোচ্চ n (${el.p}), গ্রুপ = ns ইলেকট্রন (${el.g})।`,
        's-ব্লক: গ্রুপ = সর্ববহিঃস্থ ns ইলেকট্রন (১ বা ২)।'
      );
    },
  },
  {
    id: 'pp-p-block',
    label: 'p-ব্লক মৌলের গ্রুপ সূত্র (10 + ns + np)',
    generate: (ctx, rng) => {
      const els = [
        { z: 15, sym: 'P', cfg: '[Ne]3s²3p³', p: 3, g: 15 },
        { z: 16, sym: 'S', cfg: '[Ne]3s²3p⁴', p: 3, g: 16 },
        { z: 17, sym: 'Cl', cfg: '[Ne]3s²3p⁵', p: 3, g: 17 },
        { z: 35, sym: 'Br', cfg: '[Ar]3d¹⁰4s²4p⁵', p: 4, g: 17 },
      ];
      const el = pickRandom(els, rng);
      const ans = `পর্যায় ${el.p}, গ্রুপ ${el.g}`;
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        [`পর্যায় ${el.p}, গ্রুপ ${el.g - 10}`, `পর্যায় ${el.p - 1}, গ্রুপ ${el.g}`, `পর্যায় ${el.p}, গ্রুপ ${el.g - 2}`],
        ['পর্যায় 3, গ্রুপ 14'],
        rng
      );
      return makeQ(
        ctx,
        'pp-p-block',
        `Z = ${el.z} (${el.sym}) বিশিষ্ট p-ব্লক মৌলটির পর্যায় ও গ্রুপ কত?`,
        options,
        correctIndex,
        `বিন্যাস ${el.cfg} ⇒ পর্যায় ${el.p}, গ্রুপ = 10 + ns + np = ${el.g}।`,
        'p-ব্লকে ১০ যোগ করতে ভুলো না: গ্রুপ = 10 + ns + np!'
      );
    },
  },
  {
    id: 'pp-d-block',
    label: 'd-ব্লক মৌলের গ্রুপ সূত্র ((n−1)d + ns)',
    generate: (ctx, rng) => {
      const els = [
        { z: 24, sym: 'Cr', cfg: '[Ar]3d⁵4s¹', p: 4, g: 6 },
        { z: 25, sym: 'Mn', cfg: '[Ar]3d⁵4s²', p: 4, g: 7 },
        { z: 26, sym: 'Fe', cfg: '[Ar]3d⁶4s²', p: 4, g: 8 },
        { z: 29, sym: 'Cu', cfg: '[Ar]3d¹⁰4s¹', p: 4, g: 11 },
        { z: 30, sym: 'Zn', cfg: '[Ar]3d¹⁰4s²', p: 4, g: 12 },
      ];
      const el = pickRandom(els, rng);
      const ans = `পর্যায় ${el.p}, গ্রুপ ${el.g}`;
      const { options, correctIndex } = buildUniqueOptions(
        ans,
        [`পর্যায় 3, গ্রুপ ${el.g}`, `পর্যায় ${el.p}, গ্রুপ ${el.g === 11 ? 1 : el.g + 2}`, `পর্যায় ${el.p}, গ্রুপ ${Math.max(3, el.g - 2)}`],
        ['পর্যায় 4, গ্রুপ 10'],
        rng
      );
      return makeQ(
        ctx,
        'pp-d-block',
        `Z = ${el.z} (${el.sym}) d-ব্লক মৌলটির পর্যায় ও গ্রুপ কোনটি?`,
        options,
        correctIndex,
        `বিন্যাস ${el.cfg} ⇒ পর্যায় = সর্বোচ্চ n (4), গ্রুপ = 3d + 4s = ${el.g}।`,
        'd-ব্লক শর্টকাট: গ্রুপ = (n−1)d + ns; পর্যায় = সর্বোচ্চ n (4, 3 নয়!)।'
      );
    },
  },
  {
    id: 'pp-f-block',
    label: 'f-ব্লক (ল্যান্থানাইড ও অ্যাক্টিনাইড) — গ্রুপ ৩ ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'সকল ল্যান্থানাইড (Z = 58–71) মৌল পর্যায় সারণির কোন পর্যায় ও গ্রুপের অন্তর্ভুক্ত?', ans: 'পর্যায় ৬, গ্রুপ ৩', wrong: ['পর্যায় ৬, গ্রুপ ১৪', 'পর্যায় ৭, গ্রুপ ৩', 'পর্যায় ৫, গ্রুপ ৩'], exp: 'সব f-ব্লক মৌলই গ্রুপ ৩-এর অন্তর্ভুক্ত; ল্যান্থানাইড পর্যায় ৬ এবং অ্যাক্টিনাইড পর্যায় ৭।' },
        { q: 'অ্যাক্টিনাইড সিরিজের (Z = 90–103) মৌলগুলো কোন পর্যায় ও গ্রুপে অবস্থিত?', ans: 'পর্যায় ৭, গ্রুপ ৩', wrong: ['পর্যায় ৬, গ্রুপ ৩', 'পর্যায় ৭, গ্রুপ ১৪', 'পর্যায় ৭, গ্রুপ ২'], exp: 'অ্যাক্টিনাইড মৌলসমূহ পর্যায় ৭ ও গ্রুপ ৩-এ অবস্থিত।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['পর্যায় ৬, গ্রুপ ২'], rng);
      return makeQ(
        ctx,
        'pp-f-block',
        c.q,
        options,
        correctIndex,
        c.exp,
        'সব f-ব্লক মৌলের গ্রুপ সর্বদা ৩ (ল্যান্থানাইড = পর্যায় ৬, অ্যাক্টিনাইড = পর্যায় ৭)।'
      );
    },
  },
  {
    id: 'pp-block-identify',
    label: 'Z থেকে ব্লক (s / p / d / f) শনাক্তকরণ',
    generate: (ctx, rng) => {
      const cases = [
        { z: 33, sym: 'As', block: 'p-ব্লক', exp: '[Ar]3d¹⁰4s²4p³ — সর্বশেষ ইলেকট্রন p-অরবিটালে।' },
        { z: 27, sym: 'Co', block: 'd-ব্লক', exp: '[Ar]3d⁷4s² — সর্বশেষ ইলেকট্রন 3d-তে।' },
        { z: 37, sym: 'Rb', block: 's-ব্লক', exp: '[Kr]5s¹ — সর্বশেষ ইলেকট্রন 5s-এ।' },
        { z: 64, sym: 'Gd', block: 'f-ব্লক', exp: 'Z = 58–71 ল্যান্থানাইড সিরিজ, তাই f-ব্লক।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(
        c.block,
        ['s-ব্লক', 'p-ব্লক', 'd-ব্লক', 'f-ব্লক'],
        ['নিষ্ক্রিয় ব্লক'],
        rng
      );
      return makeQ(
        ctx,
        'pp-block-identify',
        `পারমাণবিক সংখ্যা Z = ${c.z} (${c.sym}) বিশিষ্ট মৌলটি কোন ব্লকের অন্তর্ভুক্ত?`,
        options,
        correctIndex,
        c.exp,
        'সর্বশেষ ইলেকট্রন যে উপস্তরে প্রবেশ করে, সেটিই মৌলটির ব্লক (ব্যতিক্রম: He = s-ব্লক)।'
      );
    },
  },
  {
    id: 'pp-group-family',
    label: 'বিশেষ গ্রুপ পরিচিতি (চ্যালকোজেন, নিক্টোজেন, মুদ্রা ধাতু)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'পর্যায় সারণির গ্রুপ ১৬-এর মৌলগুলোকে (O, S, Se, Te) কী বলা হয়?', ans: 'চ্যালকোজেন (আকরিক উৎপাদনকারী)', wrong: ['নিক্টোজেন', 'হ্যালোজেন', 'মুদ্রা ধাতু'], exp: 'গ্রুপ ১৬ = চ্যালকোজেন; গ্রুপ ১৫ = নিক্টোজেন; গ্রুপ ১৭ = হ্যালোজেন।' },
        { q: 'গ্রুপ ১১-এর Cu, Ag এবং Au মৌলগুলো কী নামে পরিচিত?', ans: 'মুদ্রা ধাতু (Coinage metals)', wrong: ['ক্ষার ধাতু', 'মৃৎক্ষার ধাতু', 'অপধাতু'], exp: 'Cu, Ag ও Au মুদ্রা তৈরিতে ব্যবহৃত হয় বলে এদের মুদ্রা ধাতু বলে।' },
        { q: 'গ্রুপ ১৫-এর মৌলগুলোকে (N, P, As, Sb) কী বলা হয়?', ans: 'নিক্টোজেন (Pnictogens)', wrong: ['চ্যালকোজেন', 'হ্যালোজেন', 'নিষ্ক্রিয় গ্যাস'], exp: 'গ্রুপ ১৫-এর মৌলগুলোকে নিক্টোজেন বলে।' },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['ল্যান্থানাইড'], rng);
      return makeQ(
        ctx,
        'pp-group-family',
        c.q,
        options,
        correctIndex,
        c.exp,
        'গ্রুপ ১১=মুদ্রা ধাতু, ১৫=নিক্টোজেন, ১৬=চ্যালকোজেন, ১৭=হ্যালোজেন।'
      );
    },
  },
  {
    id: 'pp-diagonal-relation',
    label: 'কর্ণ সম্পর্ক (Li–Mg, Be–Al, B–Si)',
    generate: (ctx, rng) => {
      const pairs = [
        { el: 'Li (লিথিয়াম)', match: 'Mg (ম্যাগনেসিয়াম)', wrong: ['Na', 'Ca', 'Al'] },
        { el: 'Be (বেরিলিয়াম)', match: 'Al (অ্যালুমিনিয়াম)', wrong: ['Mg', 'Si', 'Na'] },
        { el: 'B (বোরন)', match: 'Si (সিলিকন)', wrong: ['Al', 'P', 'C'] },
      ];
      const p = pickRandom(pairs, rng);
      const { options, correctIndex } = buildUniqueOptions(p.match, p.wrong, ['K'], rng);
      return makeQ(
        ctx,
        'pp-diagonal-relation',
        `২য় পর্যায়ের ${p.el} মৌলটির সাথে ৩য় পর্যায়ের কোন মৌলের কর্ণ সম্পর্ক (Diagonal Relationship) রয়েছে?`,
        options,
        correctIndex,
        `একই চার্জ/ব্যাসার্ধ অনুপাতের কারণে ${p.el} এবং ${p.match} কর্ণ সম্পর্ক দেখায়।`,
        '৩টি কর্ণ জোড়া মুখস্থ রাখো: Li–Mg, Be–Al, B–Si।'
      );
    },
  },
  {
    id: 'pp-valence-electrons',
    label: 'যোজ্যতা ইলেকট্রন ও সর্বোচ্চ ধনাত্মক জারণ মান',
    generate: (ctx, rng) => {
      const cases = [
        { el: 'S (Z=16)', val: '6টি', maxOx: '+6', wrong: ['2টি', '4টি', '8টি'] },
        { el: 'P (Z=15)', val: '5টি', maxOx: '+5', wrong: ['3টি', '4টি', '6টি'] },
        { el: 'Cl (Z=17)', val: '7টি', maxOx: '+7', wrong: ['1টি', '5টি', '6টি'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.val, c.wrong, ['1টি'], rng);
      return makeQ(
        ctx,
        'pp-valence-electrons',
        `${c.el} পরমাণুর সর্ববহিঃস্থ (যোজ্যতা) স্তরে মোট কতটি ইলেকট্রন রয়েছে?`,
        options,
        correctIndex,
        `${c.el}-এর সর্ববহিঃস্থ স্তরে (ns + np) মোট ${c.val} যোজ্যতা ইলেকট্রন আছে (সর্বোচ্চ জারণ মান ${c.maxOx})।`,
        'p-ব্লকে যোজ্যতা ইলেকট্রন = গ্রুপ সংখ্যা − 10।'
      );
    },
  },
];

// ============================================================================
// 12) QUALITATIVE: GROUP REAGENTS, ANION TESTS & SOLUBILITY (g/100g) (8 patterns)
// ============================================================================
const QUAL_GROUP_ANION_PATTERNS: SubPatternSpec[] = [
  {
    id: 'ga-solubility-g100g',
    label: 'দ্রাব্যতার ফাঁদ: S = (100 × m) / (M − m)',
    generate: (ctx, rng) => {
      const cases = [
        { M: 100, m: 20, S: '25', trap: '20', wrong: ['20', '16.7', '80'] },
        { M: 125, m: 25, S: '25', trap: '20', wrong: ['20', '31.25', '100'] },
        { M: 130, m: 30, S: '30', trap: '23.1', wrong: ['23.1', '33.3', '42.9'] },
        { M: 50, m: 10, S: '25', trap: '20', wrong: ['20', '40', '12.5'] },
        { M: 60, m: 10, S: '20', trap: '16.7', wrong: ['16.7', '25', '15'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.S, c.wrong, ['50', '10'], rng);
      return makeQ(
        ctx,
        'ga-solubility-g100g',
        `কোনো তাপমাত্রায় ${c.M}g সম্পৃক্ত দ্রবণে ${c.m}g দ্রব দ্রবীভূত থাকলে ঐ তাপমাত্রায় দ্রবটির দ্রাব্যতা (g/100g দ্রাবক) কত?`,
        options,
        correctIndex,
        `দ্রাবকের ভর = M − m = ${c.M} − ${c.m} = ${c.M - c.m}g। সুতরাং S = (100 × ${c.m}) / ${c.M - c.m} = ${c.S}।`,
        `ভুলেও সরাসরি ${c.M} দিয়ে ভাগ করবে না! সবসময় দ্রাবক (M−m) দিয়ে ভাগ করো: S = 100m/(M−m)।`
      );
    },
  },
  {
    id: 'ga-group-reagent',
    label: 'ক্যাটায়ন গ্রুপ বিশ্লেষণের বিকারক (Group I–IIIB)',
    generate: (ctx, rng) => {
      const cases = [
        {
          grp: 'গ্রুপ-I (Ag⁺, Pb²⁺, Hg₂²⁺)',
          ans: 'লঘু HCl',
          wrong: ['লঘু HCl + H₂S গ্যাস', 'NH₄Cl + NH₄OH', 'NH₄OH + (NH₄)₂CO₃'],
          note: 'গ্রুপ-I-এ AgCl, PbCl₂ সাদা অধঃক্ষেপ দেয় লঘু HCl যোগে।',
        },
        {
          grp: 'গ্রুপ-II (Cu²⁺, Pb²⁺, Bi³⁺, Cd²⁺)',
          ans: 'লঘু HCl + H₂S গ্যাস',
          wrong: ['শুধু লঘু HCl', 'NH₄Cl + NH₄OH', 'ক্ষারীয় মাধ্যমে H₂S'],
          note: 'অম্লীয় মাধ্যমে কম [S²⁻]-এ শুধু গ্রুপ-II সালফাইড অধঃক্ষিপ্ত হয়।',
        },
        {
          grp: 'গ্রুপ-IIIA (Fe³⁺, Al³⁺, Cr³⁺)',
          ans: 'NH₄Cl + NH₄OH',
          wrong: ['লঘু HCl + H₂S', 'লঘু HCl', 'NaOH + H₂S'],
          note: 'NH₄Cl সমআয়ন প্রভাবে [OH⁻] কমিয়ে শুধু Fe(OH)₃, Al(OH)₃ অধঃক্ষেপ দেয়।',
        },
        {
          grp: 'গ্রুপ-IIIB (Zn²⁺, Mn²⁺, Co²⁺, Ni²⁺)',
          ans: 'NH₄Cl + NH₄OH + H₂S গ্যাস',
          wrong: ['লঘু HCl + H₂S', 'শুধু লঘু HCl', 'NH₄OH + (NH₄)₂C₂O₄'],
          note: 'ক্ষারীয় মাধ্যমে উচ্চ [S²⁻]-এ ZnS, MnS অধঃক্ষিপ্ত হয়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['গাঢ় H₂SO₄'], rng);
      return makeQ(
        ctx,
        'ga-group-reagent',
        `আঙ্গিক বিশ্লেষণে ${c.grp} শনাক্তকরণের গ্রুপ বিকারক কোনটি?`,
        options,
        correctIndex,
        `${c.grp}-এর গ্রুপ বিকারক হলো ${c.ans}। ${c.note}`,
        'গ্রুপ ক্রম: G-I → লঘু HCl | G-II → অম্লীয় H₂S | G-IIIA → NH₄Cl+NH₄OH | G-IIIB → ক্ষারীয় H₂S।'
      );
    },
  },
  {
    id: 'ga-ferrocyanide',
    label: 'K₄[Fe(CN)₆] বিকারকে Cu²⁺, Fe³⁺ ও Zn²⁺ এর বর্ণ',
    generate: (ctx, rng) => {
      const cases = [
        {
          ion: 'Cu²⁺',
          color: 'লালচে-বাদামী (Cu₂[Fe(CN)₆])',
          wrong: ['গাঢ় নীল (প্রুশিয়ান ব্লু)', 'সাদা অধঃক্ষেপ', 'হলুদ অধঃক্ষেপ'],
        },
        {
          ion: 'Fe³⁺',
          color: 'গাঢ় নীল বা প্রুশিয়ান ব্লু (Fe₄[Fe(CN)₆]₃)',
          wrong: ['লালচে-বাদামী অধঃক্ষেপ', 'সাদা অধঃক্ষেপ', 'কালো অধঃক্ষেপ'],
        },
        {
          ion: 'Zn²⁺',
          color: 'সাদা অধঃক্ষেপ (Zn₂[Fe(CN)₆])',
          wrong: ['গাঢ় নীল (প্রুশিয়ান ব্লু)', 'লালচে-বাদামী অধঃক্ষেপ', 'সবুজ অধঃক্ষেপ'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.color, c.wrong, ['বেগুনি অধঃক্ষেপ'], rng);
      return makeQ(
        ctx,
        'ga-ferrocyanide',
        `জলীয় দ্রবণে ${c.ion} আয়নের সাথে পটাশিয়াম ফেরোসায়ানাইড K₄[Fe(CN)₆] যোগ করলে কী বর্ণের অধঃক্ষেপ পড়ে?`,
        options,
        correctIndex,
        `K₄[Fe(CN)₆] বিকারকের সাথে ${c.ion} বিক্রিয়া করে ${c.color} তৈরি করে।`,
        'ফেরোসায়ানাইড কোড: Cu²⁺ → লালচে-বাদামী | Fe³⁺ → গাঢ় নীল | Zn²⁺ → সাদা।'
      );
    },
  },
  {
    id: 'ga-agx-nh4oh',
    label: 'AgNO₃ পরীক্ষায় Cl⁻, Br⁻, I⁻ বর্ণ ও NH₄OH দ্রাব্যতা',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'AgNO₃ যোগে সাদা অধঃক্ষেপ দেয় যা NH₄OH দ্রবণে সম্পূর্ণ দ্রবণীয় — অ্যানায়নটি কী?',
          ans: 'Cl⁻ (AgCl)',
          wrong: ['Br⁻ (AgBr)', 'I⁻ (AgI)', 'SO₄²⁻ (BaSO₄)'],
          exp: 'AgCl সাদা অধঃক্ষেপ এবং NH₄OH-এ [Ag(NH₃)₂]⁺ গঠন করে সম্পূর্ণ দ্রবীভূত হয়।',
        },
        {
          q: 'AgNO₃ যোগে হালকা হলুদ অধঃক্ষেপ দেয় যা NH₄OH-এ আংশিক/ধীরে দ্রবণীয় — কোনটি?',
          ans: 'Br⁻ (AgBr)',
          wrong: ['Cl⁻ (AgCl)', 'I⁻ (AgI)', 'CO₃²⁻ (Ag₂CO₃)'],
          exp: 'AgBr হালকা হলুদ অধঃক্ষেপ যা গাঢ় NH₄OH-এ ধীরে বা আংশিক দ্রবীভূত হয়।',
        },
        {
          q: 'নিচের কোন সিলভার হ্যালাইডের হলুদ অধঃক্ষেপ NH₄OH দ্রবণে সম্পূর্ণ অদ্রবণীয়?',
          ans: 'AgI (I⁻)',
          wrong: ['AgCl (Cl⁻)', 'AgBr (Br⁻)', 'AgF (F⁻)'],
          exp: 'AgI-এর Kₛₚ সর্বনিম্ন ও সমযোজী চরিত্র বেশি হওয়ায় এটি গাঢ় NH₄OH-এও অদ্রবণীয়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['NO₃⁻'], rng);
      return makeQ(
        ctx,
        'ga-agx-nh4oh',
        c.q,
        options,
        correctIndex,
        c.exp,
        'AgCl (সাদা, সম্পূর্ণ দ্রবণীয়) → AgBr (হালকা হলুদ, আংশিক) → AgI (গাঢ় হলুদ, অদ্রবণীয়)।'
      );
    },
  },
  {
    id: 'ga-brown-ring',
    label: 'বাদামী বলয় পরীক্ষা (NO₃⁻ ও [Fe(H₂O)₅NO]SO₄)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'নাইট্রেট (NO₃⁻) শনাক্তকরণের বাদামী বলয় পরীক্ষায় উৎপন্ন বাদামী জটিল যৌগটির সংকেত কী?',
          ans: '[Fe(H₂O)₅NO]SO₄',
          wrong: ['[Fe(CN)₆]⁴⁻', 'Fe₂(SO₄)₃', '[Fe(NH₃)₆]SO₄'],
          exp: 'সদ্য প্রস্তুত FeSO₄ + গাঢ় H₂SO₄ যোগে দুই স্তরের সংযোগস্থলে [Fe(H₂O)₅NO]SO₄-এর বাদামী বলয় গঠিত হয়।',
        },
        {
          q: 'বাদামী বলয় (Brown Ring) পরীক্ষার মাধ্যমে কোন অ্যানায়নটি নিশ্চিতভাবে শনাক্ত করা হয়?',
          ans: 'NO₃⁻ (নাইট্রেট)',
          wrong: ['SO₄²⁻ (সালফেট)', 'Cl⁻ (ক্লোরাইড)', 'CO₃²⁻ (কার্বনেট)'],
          exp: 'বাদামী বলয় পরীক্ষা NO₃⁻ (নাইট্রেট) অ্যানায়ন শনাক্তকরণের নির্দিষ্ট পরীক্ষা।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['PO₄³⁻'], rng);
      return makeQ(
        ctx,
        'ga-brown-ring',
        c.q,
        options,
        correctIndex,
        c.exp,
        'বাদামী বলয় = NO₃⁻ + সদ্য FeSO₄ + গাঢ় H₂SO₄ → [Fe(H₂O)₅NO]SO₄।'
      );
    },
  },
  {
    id: 'ga-sulfate-bacl2',
    label: 'SO₄²⁻ vs CO₃²⁻ শনাক্তকরণ (BaCl₂ + গাঢ় HCl)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'BaCl₂ দ্রবণ যোগে সাদা অধঃক্ষেপ পড়ে যা গাঢ় HCl-এ অদ্রবণীয় — এটি কোন অ্যানায়নের প্রমাণ?',
          ans: 'SO₄²⁻ (BaSO₄)',
          wrong: ['CO₃²⁻ (BaCO₃)', 'SO₃²⁻ (BaSO₃)', 'Cl⁻ (AgCl)'],
          exp: 'BaCO₃ ও BaSO₃ লঘু/গাঢ় HCl-এ দ্রবীভূত হয়ে যায়, কিন্তু BaSO₄ গাঢ় HCl-এও অদ্রবণীয়।',
        },
        {
          q: 'BaCl₂ যোগে সাদা অধঃক্ষেপ পড়ে যা লঘু HCl যোগে বুদবুদ (CO₂) সহ দ্রবীভূত হয় — অ্যানায়নটি কী?',
          ans: 'CO₃²⁻ (কার্বনেট)',
          wrong: ['SO₄²⁻ (সালফেট)', 'Cl⁻ (ক্লোরাইড)', 'NO₃⁻ (নাইট্রেট)'],
          exp: 'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑ (বুদবুদসহ দ্রবীভূত হয়)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Br⁻'], rng);
      return makeQ(
        ctx,
        'ga-sulfate-bacl2',
        c.q,
        options,
        correctIndex,
        c.exp,
        'BaSO₄ গাঢ় HCl-এ অদ্রবণীয়; BaCO₃ লঘু HCl-এ CO₂ বুদবুদ দিয়ে গলে যায়।'
      );
    },
  },
  {
    id: 'ga-common-ion-h2s',
    label: 'গ্রুপ-II ও IIIA-তে সমআয়ন প্রভাব (লঘু HCl / NH₄Cl)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'গ্রুপ-II ক্যাটায়ন শনাক্তকরণে H₂S চালনার আগে লঘু HCl যোগ করা হয় কেন?',
          ans: 'সমআয়ন (H⁺) প্রভাবে H₂S-এর বিয়োজন কমিয়ে [S²⁻] হ্রাস করতে',
          wrong: [
            'H₂S-এর বিয়োজন বাড়িয়ে [S²⁻] বৃদ্ধি করতে',
            'গ্রুপ-IIIB সালফাইড দ্রুত অধঃক্ষিপ্ত করতে',
            'দ্রবণকে ক্ষারীয় করতে',
          ],
          exp: 'লঘু HCl-এর H⁺ সমআয়ন প্রভাবে H₂S ⇌ 2H⁺ + S²⁻ সাম্যাবস্থা বামে সরে, ফলে কম [S²⁻]-এ শুধু গ্রুপ-II অধঃক্ষিপ্ত হয়।',
        },
        {
          q: 'গ্রুপ-IIIA বিশ্লেষণে NH₄OH-এর আগে NH₄Cl যোগ করার মূল কারণ কী?',
          ans: 'সমআয়ন (NH₄⁺) প্রভাবে [OH⁻] কমিয়ে Zn²⁺/Mg²⁺-এর অধঃক্ষেপ রোধ করা',
          wrong: [
            'দ্রবণে [OH⁻] ঘনমাত্রা বহুগুণ বাড়ানো',
            'Fe³⁺-কে Fe²⁺-এ বিজারিত করা',
            'AgCl অধঃক্ষেপ তৈরি করা',
          ],
          exp: 'NH₄⁺ সমআয়ন NH₄OH-এর বিয়োজন কমিয়ে দেয়; ফলে কম Kₛₚ যুক্ত Fe(OH)₃, Al(OH)₃ শুধু অধঃক্ষিপ্ত হয়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['তাপমাত্রা কমাতে'], rng);
      return makeQ(
        ctx,
        'ga-common-ion-h2s',
        c.q,
        options,
        correctIndex,
        c.exp,
        'লঘু HCl → H⁺ সমআয়ন ([S²⁻] কমায়); NH₄Cl → NH₄⁺ সমআয়ন ([OH⁻] কমায়)।'
      );
    },
  },
  {
    id: 'ga-na-ca-reagent',
    label: 'Na⁺, Ca²⁺ ও NH₄⁺ শনাক্তকরণ বিকারক (নেসলার / পাইরোঅ্যান্টিমোনেট)',
    generate: (ctx, rng) => {
      const cases = [
        {
          ion: 'Na⁺ (সোডিয়াম আয়ন)',
          reagent: 'পটাশিয়াম পাইরোঅ্যান্টিমোনেট K₂H₂Sb₂O₇ (সাদা অধঃক্ষেপ)',
          wrong: ['নেসলার বিকারক (K₂HgI₄)', 'অ্যামোনিয়াম অক্সালেট (NH₄)₂C₂O₄', 'পটাশিয়াম ফেরোসায়ানাইড'],
        },
        {
          ion: 'Ca²⁺ (ক্যালসিয়াম আয়ন)',
          reagent: 'অ্যামোনিয়াম অক্সালেট (NH₄)₂C₂O₄ (সাদা CaC₂O₄ অধঃক্ষেপ)',
          wrong: ['নেসলার বিকারক (K₂HgI₄)', 'K₂H₂Sb₂O₇', 'K₄[Fe(CN)₆]'],
        },
        {
          ion: 'NH₄⁺ (অ্যামোনিয়াম আয়ন)',
          reagent: 'ক্ষারীয় নেসলার বিকারক K₂HgI₄ + KOH (বাদামী অধঃক্ষেপ)',
          wrong: ['অ্যামোনিয়াম অক্সালেট', 'K₂H₂Sb₂O₇', 'লঘু HCl'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.reagent, c.wrong, ['BaCl₂ দ্রবণ'], rng);
      return makeQ(
        ctx,
        'ga-na-ca-reagent',
        `সিক্ত পরীক্ষায় ${c.ion} শনাক্তকরণের নির্দিষ্ট বিকারক ও পর্যবেক্ষণ কোনটি?`,
        options,
        correctIndex,
        `${c.ion} শনাক্তকরণে ${c.reagent} ব্যবহৃত হয়।`,
        'সিক্ত কোড: Na⁺ → K₂H₂Sb₂O₇ | Ca²⁺ → (NH₄)₂C₂O₄ | NH₄⁺ → নেসলার (বাদামী)।'
      );
    },
  },
];

// ============================================================================
// 13) QUALITATIVE: BOHR RATIOS, HEISENBERG, ZEEMAN/STARK & AZEOTROPE (8 patterns)
// ============================================================================
const QUAL_BOHR_RATIO_PATTERNS: SubPatternSpec[] = [
  {
    id: 'br-radius-ratio',
    label: 'বোর কক্ষপথ ব্যাসার্ধের অনুপাত (rₙ ∝ n²)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'হাইড্রোজেন পরমাণুর ১ম, ২য় ও ৩য় বোর কক্ষপথের ব্যাসার্ধের অনুপাত কত?', ans: '1 : 4 : 9', wrong: ['1 : 2 : 3', '1 : 8 : 27', '9 : 4 : 1'] },
        { q: 'হাইড্রোজেনের ২য় ও ৩য় কক্ষপথের ব্যাসার্ধের অনুপাত r₂ : r₃ কত?', ans: '4 : 9', wrong: ['2 : 3', '9 : 4', '8 : 27'] },
        { q: 'হাইড্রোজেনের ৩য় কক্ষপথের ব্যাসার্ধ ১ম কক্ষপথের ব্যাসার্ধের কত গুণ?', ans: '9 গুণ', wrong: ['3 গুণ', '6 গুণ', '27 গুণ'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['1 : 3 : 6'], rng);
      return makeQ(
        ctx,
        'br-radius-ratio',
        c.q,
        options,
        correctIndex,
        `বোর তত্ত্বমতে rₙ = 0.529 × (n²/Z) Å, অর্থাৎ একই পরমাণুর জন্য rₙ ∝ n²। তাই সঠিক অনুপাত ${c.ans}।`,
        'ব্যাসার্ধ দেখলেই বর্গ করো: r ∝ n² (1 : 4 : 9 : 16)।'
      );
    },
  },
  {
    id: 'br-he-radius',
    label: 'He⁺ ও Li²⁺ আয়নের ব্যাসার্ধ (rₙ = a₀ × n²/Z)',
    generate: (ctx, rng) => {
      const cases = [
        { sp: 'He⁺ (Z=2)', n: 1, ans: 'a₀ / 2 (0.265 Å)', wrong: ['2a₀', 'a₀', 'a₀ / 4'] },
        { sp: 'He⁺ (Z=2)', n: 2, ans: '2a₀ (1.058 Å)', wrong: ['a₀ / 2', '4a₀', 'a₀'] },
        { sp: 'Li²⁺ (Z=3)', n: 1, ans: 'a₀ / 3 (0.176 Å)', wrong: ['3a₀', 'a₀ / 9', 'a₀'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['3a₀ / 2'], rng);
      return makeQ(
        ctx,
        'br-he-radius',
        `H-এর ১ম বোর ব্যাসার্ধ a₀ হলে ${c.sp} আয়নের n = ${c.n} কক্ষপথের ব্যাসার্ধ কত হবে?`,
        options,
        correctIndex,
        `rₙ = a₀ × (n²/Z) সূত্র অনুযায়ী ${c.sp}-এর n = ${c.n} কক্ষপথের ব্যাসার্ধ = ${c.ans}।`,
        'rₙ = a₀ × n²/Z বসাও — ১ সেকেন্ডে উত্তর মিলবে!'
      );
    },
  },
  {
    id: 'br-energy-level',
    label: 'বোর কক্ষপথ শক্তি (Eₙ = −13.6 × Z²/n² eV)',
    generate: (ctx, rng) => {
      const cases = [
        { n: 1, Z: 1, sp: 'H', ans: '−13.6 eV', wrong: ['−3.4 eV', '−1.51 eV', '+13.6 eV'] },
        { n: 2, Z: 1, sp: 'H', ans: '−3.4 eV', wrong: ['−13.6 eV', '−1.51 eV', '−6.8 eV'] },
        { n: 3, Z: 1, sp: 'H', ans: '−1.51 eV', wrong: ['−3.4 eV', '−4.53 eV', '−0.85 eV'] },
        { n: 2, Z: 2, sp: 'He⁺', ans: '−13.6 eV', wrong: ['−3.4 eV', '−54.4 eV', '−6.8 eV'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['−0.85 eV'], rng);
      return makeQ(
        ctx,
        'br-energy-level',
        `${c.sp} পরমাণু/আয়নের n = ${c.n} কক্ষপথের ইলেকট্রনের মোট শক্তি (eV এককে) কত?`,
        options,
        correctIndex,
        `Eₙ = −13.6 × (Z²/n²) = −13.6 × (${c.Z * c.Z}/${c.n * c.n}) = ${c.ans}।`,
        'H-এর শক্তি মুখস্থ রাখো: n=1 → −13.6, n=2 → −3.4, n=3 → −1.51 eV।'
      );
    },
  },
  {
    id: 'br-velocity-ratio',
    label: 'ইলেকট্রনের বেগের অনুপাত (vₙ ∝ Z/n)',
    generate: (ctx, rng) => {
      const cases = [
        { q: 'H পরমাণুর ১ম, ২য় ও ৩য় কক্ষপথে ইলেকট্রনের বেগের অনুপাত v₁ : v₂ : v₃ কত?', ans: '6 : 3 : 2 (বা 1 : 1/2 : 1/3)', wrong: ['1 : 2 : 3', '1 : 4 : 9', '9 : 4 : 1'] },
        { q: 'H পরমাণুর ২য় কক্ষপথে ইলেকট্রনের বেগ ১ম কক্ষপথের বেগের কত গুণ?', ans: '1/2 গুণ (অর্ধেক)', wrong: ['2 গুণ', '1/4 গুণ', '4 গুণ'] },
        { q: 'He⁺ (Z=2) আয়নের ১ম কক্ষপথে ইলেকট্রনের বেগ H পরমাণুর ১ম কক্ষপথের বেগের কত গুণ?', ans: '2 গুণ', wrong: ['1/2 গুণ', '4 গুণ', '1/4 গুণ'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['3 গুণ'], rng);
      return makeQ(
        ctx,
        'br-velocity-ratio',
        c.q,
        options,
        correctIndex,
        `বোর তত্ত্ব অনুযায়ী vₙ = 2.18 × 10⁶ × (Z/n) m/s, অর্থাৎ vₙ ∝ Z/n। সুতরাং সঠিক উত্তর ${c.ans}।`,
        'বেগ কক্ষপথ বাড়লে কমে (v ∝ 1/n), কিন্তু Z বাড়লে বাড়ে (v ∝ Z)।'
      );
    },
  },
  {
    id: 'br-heisenberg',
    label: 'হাইজেনবার্গ অনিশ্চয়তা নীতি (Δx·Δp ≥ h/4π)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'হাইজেনবার্গের অনিশ্চয়তা নীতির সঠিক গাণিতিক রূপ কোনটি?',
          ans: 'Δx · Δp ≥ h / 4π',
          wrong: ['Δx · Δp ≥ h / 2π', 'Δx · Δv ≥ h / 4π', 'Δx · Δp = h / 2π'],
          exp: 'অবস্থান (Δx) ও ভরবেগের (Δp) অনিশ্চয়তার গুণফল সর্বদা h/4π-এর সমান বা বেশি।',
        },
        {
          q: 'অবস্থান (Δx) ও বেগের (Δv) মাধ্যমে হাইজেনবার্গ অনিশ্চয়তা নীতি কোনটি?',
          ans: 'Δx · Δv ≥ h / (4πm)',
          wrong: ['Δx · Δv ≥ h / (2πm)', 'Δx · Δv ≥ h / 4π', 'Δx · m ≥ h / (4πΔv²)'],
          exp: 'Δp = m·Δv বসালে Δx · mΔv ≥ h/4π ⇒ Δx · Δv ≥ h/(4πm)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['Δx / Δp ≥ h / 4π'], rng);
      return makeQ(
        ctx,
        'br-heisenberg',
        c.q,
        options,
        correctIndex,
        c.exp,
        'ভর্তি পরীক্ষার ফাঁদ: বোর কৌণিক ভরবেগে h/2π, কিন্তু হাইজেনবার্গে সবসময় h/4π!'
      );
    },
  },
  {
    id: 'br-zeeman-stark',
    label: 'জিম্যান (চুম্বক) বনাম স্টার্ক (তড়িৎ) প্রভাব',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'চৌম্বক ক্ষেত্রের (Magnetic field) প্রভাবে বর্ণালি রেখার সূক্ষ্ম বিভাজনকে কী বলে?',
          ans: 'জিম্যান প্রভাব (Zeeman Effect)',
          wrong: ['স্টার্ক প্রভাব (Stark Effect)', 'টিন্ডাল প্রভাব', 'ফটোতড়িৎ ক্রিয়া'],
        },
        {
          q: 'তড়িৎ ক্ষেত্রের (Electric field) প্রভাবে পারমাণবিক বর্ণালি রেখার বিভাজনকে কী বলে?',
          ans: 'স্টার্ক প্রভাব (Stark Effect)',
          wrong: ['জিম্যান প্রভাব (Zeeman Effect)', 'ডপলার প্রভাব', 'কম্পটন প্রভাব'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['রমন প্রভাব'], rng);
      return makeQ(
        ctx,
        'br-zeeman-stark',
        c.q,
        options,
        correctIndex,
        `চুম্বক ক্ষেত্রে বিভাজন = জিম্যান প্রভাব, আর তড়িৎ ক্ষেত্রে বিভাজন = স্টার্ক প্রভাব — দুটিই বোর মডেল ব্যাখ্যা করতে পারেনি।`,
        'শর্টকাট: Zee-Man → Magnet (চুম্বক), Stark → Shock/Electric (তড়িৎ)!'
      );
    },
  },
  {
    id: 'br-azeotrope',
    label: 'অ্যাজিওট্রপিক মিশ্রণ (রেক্টিফায়েড স্পিরিট 95.6%) ও ক্রোমাটোগ্রাফি',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'রেক্টিফায়েড স্পিরিট (সমস্ফুটন মিশ্রণ)-এ ইথানল ও পানির সংযুক্তি কত?',
          ans: '95.6% ইথানল + 4.4% পানি (স্ফুটনাঙ্ক 78.15°C)',
          wrong: ['90% ইথানল + 10% পানি', '99.5% ইথানল + 0.5% পানি', '78.15% ইথানল + 21.85% পানি'],
          exp: '95.6% ইথানল + 4.4% পানি একটি নিম্ন-স্ফুটনাঙ্ক অ্যাজিওট্রপিক মিশ্রণ (78.15°C), যা সাধারণ পাতনে পৃথক করা যায় না।',
        },
        {
          q: 'পেপার ক্রোমাটোগ্রাফি মূলত কোন নীতির উপর ভিত্তি করে কাজ করে?',
          ans: 'বণ্টন বা বিভাজন (Partition) নীতি',
          wrong: ['শুধু অধিশোষণ (Adsorption)', 'আংশিক পাতন', 'ঊর্ধ্বপাতন'],
          exp: 'পেপার ক্রোমাটোগ্রাফিতে স্থির দশা হলো কাগজে আটকে থাকা পানি (তরল) — তাই এটি বণ্টন (Partition) ক্রোমাটোগ্রাফি।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['কেলাসন'], rng);
      return makeQ(
        ctx,
        'br-azeotrope',
        c.q,
        options,
        correctIndex,
        c.exp,
        '95.6% ইথানল = অ্যাজিওট্রপ (78.15°C); পেপার ক্রোমাটোগ্রাফি = বণ্টন; কলাম/TLC = অধিশোষণ।'
      );
    },
  },
  {
    id: 'br-alpha-beta-decay',
    label: 'তেজস্ক্রিয় α ও β ক্ষয় (1α + 2β ⇒ আইসোটোপ)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'কোনো তেজস্ক্রিয় পরমাণু থেকে ১টি α-কণা ও ২টি β-কণা নির্গত হলে নতুন মৌলটি মূল মৌলের কী হয়?',
          ans: 'আইসোটোপ (Z একই, ভর A কমে 4)',
          wrong: ['আইসোবার (A একই)', 'আইসোটোন (N একই)', 'কোনো পরিবর্তন হয় না'],
          exp: '১টি α-কণায় Z কমে 2 (A কমে 4), এরপর ২টি β⁻-কণায় Z বাড়ে 2। ফলে চূড়ান্ত Z অপরিবর্তিত থাকে → আইসোটোপ।',
        },
        {
          q: 'কোনো তেজস্ক্রিয় নিউক্লিয়াস থেকে ১টি β⁻-কণা নির্গত হলে উৎপন্ন নতুন পরমাণুটি মূল পরমাণুর কী হয়?',
          ans: 'আইসোবার (ভর সংখ্যা A একই, Z বাড়ে 1)',
          wrong: ['আইসোটোপ (Z একই)', 'আইসোটোন (N একই)', 'আইসোইলেকট্রনিক'],
          exp: 'β⁻ ক্ষয়ে ভর সংখ্যা A অপরিবর্তিত থাকে কিন্তু পারমাণবিক সংখ্যা Z 1 একক বাড়ে — তাই এটি আইসোবার।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['আইসোমার'], rng);
      return makeQ(
        ctx,
        'br-alpha-beta-decay',
        c.q,
        options,
        correctIndex,
        c.exp,
        '১টি β⁻ ক্ষয় → আইসোবার; ১টি α + ২টি β⁻ ক্ষয় → আইসোটোপ!'
      );
    },
  },
];

// ============================================================================
// 14) PERIODIC: EXOTIC VSEPR, OXOACIDS & HYDROLYSIS (8 patterns)
// ============================================================================
const PER_VSEPR_ACID_PATTERNS: SubPatternSpec[] = [
  {
    id: 'pva-xef2-i3',
    label: 'XeF₂ ও I₃⁻ এর সংকরণ (sp³d) ও সরলরৈখিক আকৃতি',
    generate: (ctx, rng) => {
      const cases = [
        {
          sp: 'XeF₂',
          ans: 'sp³d সংকরণ, সরলরৈখিক (3টি লোন পেয়ার)',
          wrong: ['sp সংকরণ, সরলরৈখিক', 'sp³ সংকরণ, কৌণিক', 'sp³d² সংকরণ, সমতলীয় বর্গাকার'],
        },
        {
          sp: 'I₃⁻ (ট্রাইআয়োডাইড আয়ন)',
          ans: 'sp³d সংকরণ, সরলরৈখিক (3টি লোন পেয়ার)',
          wrong: ['sp সংকরণ, সরলরৈখিক', 'sp² সংকরণ, ত্রিভুজাকার', 'sp³d সংকরণ, T-আকৃতি'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp³ সংকরণ, চতুস্তলকীয়'], rng);
      return makeQ(
        ctx,
        'pva-xef2-i3',
        `${c.sp} অণু/আয়নের কেন্দ্রীয় পরমাণুর সংকরণ ও জ্যামিতিক আকৃতি কোনটি?`,
        options,
        correctIndex,
        `${c.sp}-এর স্টেরিক সংখ্যা H = 5 (2 BP + 3 LP)। ৩টি লোন পেয়ার নিরক্ষীয় অবস্থানে থাকায় এটি sp³d হয়েও সরলরৈখিক (180°)!`,
        'বড় ফাঁদ: XeF₂ ও I₃⁻ সরলরৈখিক বলেই sp ভাববে না — এরা 3 LP যুক্ত sp³d!'
      );
    },
  },
  {
    id: 'pva-xef4-sqplanar',
    label: 'XeF₄ ও XeOF₄ এর সংকরণ (sp³d²) ও আকৃতি',
    generate: (ctx, rng) => {
      const cases = [
        {
          sp: 'XeF₄',
          ans: 'সমতলীয় বর্গাকার (Square Planar), sp³d², 2টি LP',
          wrong: ['চতুস্তলকীয় (sp³)', 'অষ্টতলকীয় (sp³d²), 0টি LP', 'ঢেঁকি আকৃতি (sp³d)'],
        },
        {
          sp: 'XeOF₄',
          ans: 'বর্গাকার পিরামিডাল (Square Pyramidal), sp³d², 1টি LP',
          wrong: ['সমতলীয় বর্গাকার, 2টি LP', 'চতুস্তলকীয় (sp³)', 'ত্রিভুজাকার দ্বিপিরামিডাল'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['সরলরৈখিক (sp)'], rng);
      return makeQ(
        ctx,
        'pva-xef4-sqplanar',
        `${c.sp} অণুটির সংকরণ ও সঠিক আকৃতি কোনটি?`,
        options,
        correctIndex,
        `H = ½(8 + 4) = 6 ⇒ sp³d² সংকরণ। ${c.sp}-এর সঠিক আকৃতি হলো ${c.ans}।`,
        'XeF₄ (4BP+2LP) = সমতলীয় বর্গাকার (μ=0); XeOF₄ (5BP+1LP) = বর্গাকার পিরামিডাল।'
      );
    },
  },
  {
    id: 'pva-sf4-clf3',
    label: 'SF₄ (ঢেঁকি/See-saw) ও ClF₃ (T-আকৃতি)',
    generate: (ctx, rng) => {
      const cases = [
        {
          sp: 'SF₄',
          ans: 'ঢেঁকি আকৃতি (See-saw), 4 BP + 1 LP',
          wrong: ['চতুস্তলকীয় (Tetrahedral)', 'সমতলীয় বর্গাকার', 'T-আকৃতি (T-shaped)'],
        },
        {
          sp: 'ClF₃',
          ans: 'T-আকৃতি (T-shaped), 3 BP + 2 LP',
          wrong: ['ত্রিভুজাকার সমতলীয় (sp²)', 'ত্রিভুজাকার পিরামিডাল (sp³)', 'ঢেঁকি আকৃতি (See-saw)'],
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['সরলরৈখিক'], rng);
      return makeQ(
        ctx,
        'pva-sf4-clf3',
        `sp³d সংকরিত ${c.sp} অণুর প্রকৃত আকৃতি কোনটি?`,
        options,
        correctIndex,
        `${c.sp}-এ H = 5 (sp³d)। ${c.ans}।`,
        'sp³d সিরিজ: 5+0 ত্রি-দ্বিপিরামিড | 4+1 See-saw (SF₄) | 3+2 T-shaped (ClF₃) | 2+3 Linear (XeF₂)।'
      );
    },
  },
  {
    id: 'pva-solid-pcl5',
    label: 'কঠিন PCl₅ ([PCl₄]⁺[PCl₆]⁻) সংকরণ ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'কঠিন অবস্থায় PCl₅ আয়নিত হয়ে [PCl₄]⁺[PCl₆]⁻ রূপে থাকে — এদের সংকরণ যথাক্রমে কী?',
          ans: 'sp³ ও sp³d²',
          wrong: ['দুটিই sp³d', 'sp² ও sp³d', 'sp³ ও sp³d'],
          exp: 'কঠিন PCl₅-এ [PCl₄]⁺ (4 বন্ধন, sp³ চতুস্তলকীয়) ও [PCl₆]⁻ (6 বন্ধন, sp³d² অষ্টতলকীয়) আয়ন থাকে।',
        },
        {
          q: 'গ্যাসীয় PCl₅-এর সংকরণ sp³d হলেও কঠিন PCl₅-এ কোন দুটি আয়ন বিদ্যমান থাকে?',
          ans: '[PCl₄]⁺ ও [PCl₆]⁻',
          wrong: ['[PCl₃]²⁺ ও [PCl₇]²⁻', 'P⁵⁺ ও 5Cl⁻', '[PCl₅]⁺ ও [PCl₅]⁻'],
          exp: '2PCl₅(s) → [PCl₄]⁺[PCl₆]⁻ (চতুস্তলকীয় ক্যাটায়ন + অষ্টতলকীয় অ্যানায়ন)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp ও sp³'], rng);
      return makeQ(
        ctx,
        'pva-solid-pcl5',
        c.q,
        options,
        correctIndex,
        c.exp,
        'গ্যাসীয় PCl₅ = sp³d; কঠিন PCl₅ = [PCl₄]⁺(sp³) + [PCl₆]⁻(sp³d²)!'
      );
    },
  },
  {
    id: 'pva-oxoacid-ox',
    label: 'অক্সোএসিডের অম্লত্ব (কেন্দ্রীয় জারণ মান বেশি ⇒ তীব্রতর)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'ক্লোরিনের অক্সোএসিডগুলোর মধ্যে কোনটির অম্লীয় তীব্রতা সর্বাধিক?',
          ans: 'HClO₄ (Cl = +7)',
          wrong: ['HClO₃ (Cl = +5)', 'HClO₂ (Cl = +3)', 'HClO (Cl = +1)'],
          exp: 'জারণ মান যত বেশি (HClO₄-এ +7), O–H বন্ধন তত দুর্বল এবং অনুবন্ধী ক্ষার ClO₄⁻ তত বেশি স্থিতিশীল।',
        },
        {
          q: 'নিচের কোন ক্রমটি অক্সোএসিডের অম্লত্বের সঠিক ক্রম নির্দেশ করে?',
          ans: 'HClO₄ > H₂SO₄ > HNO₃ > H₃PO₄',
          wrong: ['H₃PO₄ > HNO₃ > H₂SO₄ > HClO₄', 'H₂SO₄ > HClO₄ > H₃PO₄ > HNO₃', 'HNO₃ > HClO₄ > H₂SO₄ > H₃PO₄'],
          exp: 'কেন্দ্রীয় জারণ মান: Cl(+7) > S(+6) > N(+5) > P(+5, EN কম) ⇒ HClO₄ > H₂SO₄ > HNO₃ > H₃PO₄।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['H₂CO₃ > H₂SO₄'], rng);
      return makeQ(
        ctx,
        'pva-oxoacid-ox',
        c.q,
        options,
        correctIndex,
        c.exp,
        'অক্সোএসিড সূত্র: কেন্দ্রীয় পরমাণুর জারণ মান (+) যত বেশি, এসিড তত বেশি তীব্র!'
      );
    },
  },
  {
    id: 'pva-oxoacid-en',
    label: 'একই জারণ মানে তড়িৎঋণাত্মকতা (HClO > HBrO > HIO) ও ক্ষারত্ব ফাঁদ',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'একই জারণ মান (+1) বিশিষ্ট হ্যালোজেন অক্সোএসিডগুলোর অম্লত্বের সঠিক ক্রম কোনটি?',
          ans: 'HClO > HBrO > HIO',
          wrong: ['HIO > HBrO > HClO', 'HBrO > HClO > HIO', 'সবগুলোর অম্লত্ব সমান'],
          exp: 'জারণ মান সমান (+1) হলে কেন্দ্রীয় পরমাণুর তড়িৎঋণাত্মকতা (Cl > Br > I) বেশি হলে অম্লত্ব বেশি হয়।',
        },
        {
          q: 'H₃PO₄, H₃PO₃ এবং H₃PO₂ এসিড তিনটির ক্ষারত্ব (প্রতিস্থাপনযোগ্য H সংখ্যা) যথাক্রমে কত?',
          ans: '3, 2, 1',
          wrong: ['3, 3, 3', '1, 2, 3', '4, 3, 2'],
          exp: 'শুধু O-এর সাথে যুক্ত H (–OH গ্রুপ) প্রতিস্থাপনযোগ্য: H₃PO₄-এ 3টি, H₃PO₃-এ 2টি এবং H₃PO₂-এ 1টি।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['2, 2, 1'], rng);
      return makeQ(
        ctx,
        'pva-oxoacid-en',
        c.q,
        options,
        correctIndex,
        c.exp,
        'H₃POₙ-এর ক্ষারত্ব শর্টকাট = (O সংখ্যা − 1): H₃PO₄→3, H₃PO₃→2, H₃PO₂→1!'
      );
    },
  },
  {
    id: 'pva-hydrolysis',
    label: 'CCl₄ বনাম SiCl₄ আর্দ্রবিশ্লেষণ (ফাঁকা 3d অরবিটাল)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'SiCl₄ সহজেই পানিতে আর্দ্রবিশ্লেষিত হয়, কিন্তু CCl₄ হয় না কেন?',
          ans: 'Si-এর ফাঁকা 3d অরবিটাল আছে, কিন্তু C-এর কোনো d অরবিটাল নেই',
          wrong: [
            'CCl₄ একটি আয়নিক যৌগ',
            'Si–Cl বন্ধন C–Cl বন্ধনের চেয়ে বেশি শক্তিশালী',
            'CCl₄ পানিতে H-বন্ধন তৈরি করে',
          ],
          exp: 'Si-এর ফাঁকা 3d অরবিটালে H₂O-এর লোন পেয়ার যুক্ত হয়ে আর্দ্রবিশ্লেষণ ঘটায়; ২য় পর্যায়ের C-এ d অরবিটাল নেই।',
        },
        {
          q: 'নিচের কোন ক্লোরাইড যৌগটি সাধারণ তাপমাত্রায় পানিতে আর্দ্রবিশ্লেষিত হয় না?',
          ans: 'CCl₄ (কার্বন টেট্রাক্লোরাইড)',
          wrong: ['SiCl₄', 'PCl₃', 'PCl₅'],
          exp: 'Si, P-এর ফাঁকা 3d অরবিটাল থাকায় SiCl₄, PCl₃, PCl₅ দ্রুত আর্দ্রবিশ্লেষিত হয়, কিন্তু CCl₄ হয় না।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['BCl₃'], rng);
      return makeQ(
        ctx,
        'pva-hydrolysis',
        c.q,
        options,
        correctIndex,
        c.exp,
        'CCl₄ ও SF₆ আর্দ্রবিশ্লেষিত হয় না (C-এ d নেই, SF₆-এ স্টেরিক বাধা); SiCl₄ সহজেই আর্দ্রবিশ্লেষিত হয়।'
      );
    },
  },
  {
    id: 'pva-dimer-network',
    label: 'Al₂Cl₆ ডাইমার, B₂H₆ ব্যানানা বন্ড ও SiO₂ দানবাকৃতি নেটওয়ার্ক',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'অ্যালুমিনিয়াম ক্লোরাইড ডাইমার (Al₂Cl₆) অণুতে মোট কয়টি সমযোজী ও কয়টি সন্নিবেশ বন্ধন থাকে?',
          ans: '6টি সমযোজী ও 2টি সন্নিবেশ বন্ধন',
          wrong: ['4টি সমযোজী ও 4টি সন্নিবেশ বন্ধন', '8টি সমযোজী ও 0টি সন্নিবেশ বন্ধন', '6টি আয়নিক ও 2টি সমযোজী বন্ধন'],
          exp: 'প্রতিটি AlCl₃-এ 3টি করে মোট 6টি সমযোজী বন্ধন এবং ২টি ব্রিজিং Cl থেকে 2টি সন্নিবেশ বন্ধন থাকে।',
        },
        {
          q: 'ডাইবোরেন (B₂H₆) অণুর দুটি ব্রিজিং হাইড্রোজেন (B–H–B) বন্ধনকে কী ধরনের বন্ধন বলে?',
          ans: '3-কেন্দ্র 2-ইলেকট্রন (3c–2e) বা ব্যানানা বন্ড',
          wrong: ['2-কেন্দ্র 2-ইলেকট্রন সাধারণ বন্ধন', 'সন্নিবেশ আয়নিক বন্ধন', 'হাইড্রোজেন বন্ধন'],
          exp: 'B₂H₆ একটি ইলেকট্রন-ঘাটতি যৌগ; এতে ২টি 3c–2e ব্যানানা বন্ড ও ৪টি প্রান্তীয় 2c–2e বন্ধন থাকে।',
        },
        {
          q: 'কক্ষ তাপমাত্রায় CO₂ গ্যাস কিন্তু SiO₂ উচ্চ গলনাঙ্কের কঠিন পদার্থ কেন?',
          ans: 'SiO₂-এ sp³ সংকরিত ত্রিমাত্রিক দানবাকৃতি সমযোজী নেটওয়ার্ক থাকে',
          wrong: ['SiO₂ একটি আয়নিক কঠিন', 'SiO₂ অণুতে শক্তিশালী হাইড্রোজেন বন্ধন আছে', 'CO₂ ধাতব বন্ধনে যুক্ত'],
          exp: 'CO₂ বিচ্ছিন্ন সরলরৈখিক (sp) অণু, আর SiO₂-এ প্রতিটি Si চারটি O-এর সাথে sp³ চতুস্তলকীয় নেটওয়ার্ক গঠন করে।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['ভ্যান্ডার ওয়ালস বন্ধন'], rng);
      return makeQ(
        ctx,
        'pva-dimer-network',
        c.q,
        options,
        correctIndex,
        c.exp,
        'Al₂Cl₆ = 6 সমযোজী + 2 সন্নিবেশ | B₂H₆ = 3c-2e ব্যানানা বন্ড | SiO₂ = sp³ নেটওয়ার্ক কঠিন।'
      );
    },
  },
];

// ============================================================================
// 15) PERIODIC: MAGNETIC MOMENT, MOT O₂/N₂ & INERT PAIR EFFECT (8 patterns)
// ============================================================================
const PER_MAGNETIC_INERT_PATTERNS: SubPatternSpec[] = [
  {
    id: 'pmi-mu-calc',
    label: 'চৌম্বক ভ্রামক নির্ণয়: μ = √(n(n+2)) BM',
    generate: (ctx, rng) => {
      const cases = [
        { ion: 'Mn²⁺ (3d⁵)', n: 5, mu: '5.92 BM', wrong: ['4.90 BM', '3.87 BM', '1.73 BM'] },
        { ion: 'Fe²⁺ (3d⁶)', n: 4, mu: '4.90 BM', wrong: ['5.92 BM', '3.87 BM', '2.83 BM'] },
        { ion: 'Cr³⁺ (3d³)', n: 3, mu: '3.87 BM', wrong: ['4.90 BM', '2.83 BM', '1.73 BM'] },
        { ion: 'Ni²⁺ (3d⁸)', n: 2, mu: '2.83 BM', wrong: ['3.87 BM', '1.73 BM', '0 BM'] },
        { ion: 'Cu²⁺ (3d⁹)', n: 1, mu: '1.73 BM', wrong: ['2.83 BM', '0 BM', '3.87 BM'] },
        { ion: 'Zn²⁺ (3d¹⁰)', n: 0, mu: '0 BM (ডায়াম্যাগনেটিক)', wrong: ['1.73 BM', '2.83 BM', '3.87 BM'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.mu, c.wrong, ['6.93 BM'], rng);
      return makeQ(
        ctx,
        'pmi-mu-calc',
        `${c.ion} আয়নের স্পিন-অনলি চৌম্বক ভ্রামক (μ) কত বোর ম্যাগনেটন (BM)?`,
        options,
        correctIndex,
        `${c.ion}-এ বিজোড় ইলেকট্রন n = ${c.n}। μ = √(${c.n}×${c.n + 2}) = ${c.mu}।`,
        'ক্যালকুলেটর-ফ্রি ট্রিক: μ ≈ n.85 BM (n=1→1.73, 2→2.83, 3→3.87, 4→4.90, 5→5.92)!'
      );
    },
  },
  {
    id: 'pmi-mu-reverse',
    label: 'চৌম্বক ভ্রামক (μ) থেকে বিজোড় ইলেকট্রন (n) শনাক্ত',
    generate: (ctx, rng) => {
      const cases = [
        { mu: '5.92 BM', ans: '5টি (যেমন Mn²⁺ / Fe³⁺)', wrong: ['4টি', '3টি', '6টি'] },
        { mu: '4.90 BM', ans: '4টি (যেমন Fe²⁺ / Cr²⁺)', wrong: ['5টি', '3টি', '2টি'] },
        { mu: '3.87 BM', ans: '3টি (যেমন Cr³⁺ / Co²⁺)', wrong: ['4টি', '2টি', '1টি'] },
        { mu: '2.83 BM', ans: '2টি (যেমন Ni²⁺ / Ti²⁺)', wrong: ['3টি', '1টি', '4টি'] },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['0টি'], rng);
      return makeQ(
        ctx,
        'pmi-mu-reverse',
        `একটি অবস্থান্তর ধাতব আয়নের চৌম্বক ভ্রামক μ = ${c.mu} হলে আয়নটিতে কয়টি বিজোড় ইলেকট্রন রয়েছে?`,
        options,
        correctIndex,
        `μ = √(n(n+2)) ≈ n.85–n.92 BM; তাই পূর্ণাংশ দেখেই বোঝা যায় n = ${c.ans}।`,
        'দশমিকের আগের সংখ্যাটিই হলো বিজোড় ইলেকট্রন n (যেমন 3.87 → 3, 4.90 → 4, 5.92 → 5)!'
      );
    },
  },
  {
    id: 'pmi-o2-n2-mot',
    label: 'MOT অনুযায়ী O₂ প্যারাম্যাগনেটিক ও N₂/CO ডায়াম্যাগনেটিক',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'আণবিক অরবিটাল তত্ত্ব (MOT) অনুসারে নিচের কোন অণুটি প্যারাম্যাগনেটিক?',
          ans: 'O₂ (π* অরবিটালে 2টি বিজোড় ইলেকট্রন)',
          wrong: ['N₂ (সব জোড় ইলেকট্রন)', 'CO (সব জোড় ইলেকট্রন)', 'F₂ (সব জোড় ইলেকট্রন)'],
          exp: 'O₂-এর মোট ইলেকট্রন 16 হলেও π*2pₓ¹ ও π*2pᵧ¹ অরবিটালে ২টি বিজোড় ইলেকট্রন থাকায় এটি প্যারাম্যাগনেটিক।',
        },
        {
          q: 'O₂, O₂⁺ এবং O₂⁻ এর বন্ধন ক্রম (Bond Order) যথাক্রমে কত?',
          ans: '2.0, 2.5, 1.5',
          wrong: ['2.0, 1.5, 2.5', '3.0, 2.0, 1.0', '2.0, 2.0, 2.0'],
          exp: 'O₂-এ BO = 2; π* থেকে ইলেকট্রন সরালে (O₂⁺) BO বাড়ে (2.5); π*-এ যোগ হলে (O₂⁻) BO কমে (1.5)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['1.0, 2.0, 3.0'], rng);
      return makeQ(
        ctx,
        'pmi-o2-n2-mot',
        c.q,
        options,
        correctIndex,
        c.exp,
        'জোড় ইলেকট্রন (16) হয়েও O₂ প্যারাম্যাগনেটিক (BO=2); N₂ ও CO ডায়াম্যাগনেটিক (BO=3)।'
      );
    },
  },
  {
    id: 'pmi-complex-mag',
    label: 'জটিল আয়নের চুম্বকত্ব ও সংকরণ ([Fe(CN)₆]⁴⁻, [FeF₆]³⁻, Ni(CO)₄)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'সবল লিগ্যান্ড CN⁻ যুক্ত [Fe(CN)₆]⁴⁻ আয়নটির সংকরণ ও চৌম্বক ধর্ম কোনটি?',
          ans: 'd²sp³ (অন্তঃকক্ষক) এবং ডায়াম্যাগনেটিক (n = 0)',
          wrong: ['sp³d² এবং প্যারাম্যাগনেটিক (n = 4)', 'sp³ এবং প্যারাম্যাগনেটিক', 'dsp² এবং ডায়াম্যাগনেটিক'],
          exp: 'CN⁻ সবল ক্ষেত্র লিগ্যান্ড হওয়ায় Fe²⁺ (3d⁶)-এর সব ইলেকট্রন জোড়া বাঁধে → d²sp³, n = 0 (ডায়াম্যাগনেটিক)।',
        },
        {
          q: 'নিকেল টেট্রাকার্বনিল Ni(CO)₄ যৌগে Ni-এর জারণ মান ও সংকরণ কত?',
          ans: 'জারণ মান 0 এবং sp³ (চতুস্তলকীয়, ডায়াম্যাগনেটিক)',
          wrong: ['জারণ মান +2 এবং dsp²', 'জারণ মান +4 এবং sp³', 'জারণ মান 0 এবং dsp²'],
          exp: 'CO নিরপেক্ষ লিগ্যান্ড হওয়ায় Ni-এর জারণ মান 0; সবল CO লিগ্যান্ড 4s²-কে 3d-তে ঢুকিয়ে 3d¹⁰ করে ⇒ sp³।',
        },
        {
          q: 'দুর্বল লিগ্যান্ড F⁻ যুক্ত [FeF₆]³⁻ জটিল আয়নটির সংকরণ ও বিজোড় ইলেকট্রন কয়টি?',
          ans: 'sp³d² (বহিঃকক্ষক) এবং 5টি বিজোড় ইলেকট্রন',
          wrong: ['d²sp³ এবং 1টি বিজোড় ইলেকট্রন', 'd²sp³ এবং 0টি বিজোড় ইলেকট্রন', 'sp³ এবং 4টি বিজোড় ইলেকট্রন'],
          exp: 'F⁻ দুর্বল লিগ্যান্ড হওয়ায় Fe³⁺ (3d⁵)-এ জোড় গঠন ঘটে না; তাই sp³d² ও n = 5 (তীব্র প্যারাম্যাগনেটিক)।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['sp² এবং প্যারাম্যাগনেটিক'], rng);
      return makeQ(
        ctx,
        'pmi-complex-mag',
        c.q,
        options,
        correctIndex,
        c.exp,
        'সবল লিগ্যান্ড (CN⁻, CO) → জোড় বাঁধে (অন্তঃকক্ষক); দুর্বল লিগ্যান্ড (F⁻, Cl⁻) → জোড় বাঁধে না (বহিঃকক্ষক)।'
      );
    },
  },
  {
    id: 'pmi-inert-pair',
    label: 'নিষ্ক্রিয় জোড় প্রভাব (Inert Pair Effect: Pb²⁺, Tl⁺, Bi³⁺)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'নিষ্ক্রিয় জোড় প্রভাবের (Inert Pair Effect) কারণে কোন জারণ অবস্থাটি অধিক স্থিতিশীল?',
          ans: 'Pb²⁺ (Pb⁴⁺-এর চেয়ে) এবং Tl⁺ (Tl³⁺-এর চেয়ে)',
          wrong: ['Pb⁴⁺ (Pb²⁺-এর চেয়ে)', 'Tl³⁺ (Tl⁺-এর চেয়ে)', 'Bi⁵⁺ (Bi³⁺-এর চেয়ে)'],
          exp: 'ভারী p-ব্লক মৌলে (Tl, Pb, Bi) 6s² ইলেকট্রন বন্ধনে অংশ নিতে চায় না; ফলে (গ্রুপ − 2) জারণ অবস্থা বেশি স্থিতিশীল।',
        },
        {
          q: 'PbCl₄ এবং PbCl₂-এর মধ্যে কোনটি বেশি স্থিতিশীল এবং কেন?',
          ans: 'PbCl₂ — নিষ্ক্রিয় জোড় প্রভাবের কারণে Pb²⁺ বেশি স্থিতিশীল',
          wrong: ['PbCl₄ — উচ্চ চার্জ ঘনত্বের কারণে', 'উভয়ের স্থায়িত্ব সমান', 'PbCl₄ — হাইড্রোজেন বন্ধনের কারণে'],
          exp: 'Pb-এর 6s² নিষ্ক্রিয় জোড় প্রভাবের কারণে Pb²⁺ (PbCl₂) বেশি স্থিতিশীল, আর PbCl₄ উত্তাপে PbCl₂ + Cl₂-এ ভেঙে যায়।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['C²⁺ > C⁴⁺'], rng);
      return makeQ(
        ctx,
        'pmi-inert-pair',
        c.q,
        options,
        correctIndex,
        c.exp,
        'নিষ্ক্রিয় জোড় কোড (৬ষ্ঠ পর্যায়): Tl⁺ > Tl³⁺ | Pb²⁺ > Pb⁴⁺ | Bi³⁺ > Bi⁵⁺।'
      );
    },
  },
  {
    id: 'pmi-g15-hydride',
    label: 'গ্রুপ-15 হাইড্রাইড (NH₃ > PH₃ ক্ষারত্ব ও বিজারণ ক্ষমতা)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'গ্রুপ-15 হাইড্রাইডগুলোর ক্ষারীয় ধর্মের (Basicity) সঠিক ক্রম কোনটি?',
          ans: 'NH₃ > PH₃ > AsH₃ > SbH₃',
          wrong: ['SbH₃ > AsH₃ > PH₃ > NH₃', 'PH₃ > NH₃ > AsH₃ > SbH₃', 'সবগুলোর ক্ষারত্ব সমান'],
          exp: 'N-এর আকার ছোট হওয়ায় লোন পেয়ার ইলেকট্রন ঘনত্ব সর্বাধিক, তাই NH₃ সবচেয়ে তীব্র ক্ষার।',
        },
        {
          q: 'গ্রুপ-15 হাইড্রাইডগুলোর বিজারণ ক্ষমতার (Reducing power) সঠিক ক্রম কোনটি?',
          ans: 'NH₃ < PH₃ < AsH₃ < SbH₃ < BiH₃',
          wrong: ['NH₃ > PH₃ > AsH₃ > SbH₃', 'PH₃ < NH₃ < SbH₃ < AsH₃', 'সবগুলোই জারক পদার্থ'],
          exp: 'নিচে নামলে M–H বন্ধন দুর্বল হয় ও সহজে H দিতে পারে; তাই BiH₃ সবচেয়ে তীব্র বিজারক।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['AsH₃ > NH₃'], rng);
      return makeQ(
        ctx,
        'pmi-g15-hydride',
        c.q,
        options,
        correctIndex,
        c.exp,
        'গ্রুপ-15 হাইড্রাইড: ক্ষারত্ব ও তাপীয় স্থায়িত্ব ↓ কমে (NH₃ সর্বোচ্চ); বিজারণ ক্ষমতা ↓ বাড়ে (BiH₃ সর্বোচ্চ)!'
      );
    },
  },
  {
    id: 'pmi-g16-boiling',
    label: 'গ্রুপ-16 হাইড্রাইড স্ফুটনাঙ্ক (H₂O > H₂Te > H₂Se > H₂S)',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'গ্রুপ-16 হাইড্রাইডগুলোর স্ফুটনাঙ্কের সঠিক ক্রম কোনটি?',
          ans: 'H₂O > H₂Te > H₂Se > H₂S',
          wrong: ['H₂O > H₂S > H₂Se > H₂Te', 'H₂Te > H₂Se > H₂S > H₂O', 'H₂S > H₂Se > H₂Te > H₂O'],
          exp: 'H₂O-তে আন্তঃআণবিক H-বন্ধন থাকায় স্ফুটনাঙ্ক সর্বাধিক (100°C); বাকিগুলোতে আণবিক ভর বাড়ায় H₂Te > H₂Se > H₂S।',
        },
        {
          q: 'গ্রুপ-17 হাইড্রাইডগুলোর (হ্যালোজেন এসিড) স্ফুটনাঙ্কের সঠিক ক্রম কোনটি?',
          ans: 'HF > HI > HBr > HCl',
          wrong: ['HF > HCl > HBr > HI', 'HI > HBr > HCl > HF', 'HCl > HBr > HI > HF'],
          exp: 'HF-এ H-বন্ধন থাকায় সবার উপরে, বাকিগুলোতে ভ্যান্ডার ওয়ালস বল বৃদ্ধির ফলে HI > HBr > HCl।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['H₂Se > H₂O > H₂S'], rng);
      return makeQ(
        ctx,
        'pmi-g16-boiling',
        c.q,
        options,
        correctIndex,
        c.exp,
        'H-বন্ধন সবার উপরে, এরপর ভারী থেকে হালকা: H₂O > H₂Te > H₂Se > H₂S এবং HF > HI > HBr > HCl!'
      );
    },
  },
  {
    id: 'pmi-intramol-hbond',
    label: 'অর্থো-নাইট্রোফেনল (অন্তঃআণবিক H-বন্ধন) ও বেনজিনে σ/π সংখ্যা',
    generate: (ctx, rng) => {
      const cases = [
        {
          q: 'অর্থো-নাইট্রোফেনল (o-nitrophenol) প্যারা-নাইট্রোফেনলের চেয়ে বেশি উদ্বায়ী (কম স্ফুটনাঙ্ক) কেন?',
          ans: 'অর্থো-নাইট্রোফেনলে অন্তঃআণবিক (Intramolecular) হাইড্রোজেন বন্ধন থাকে',
          wrong: [
            'অর্থো-নাইট্রোফেনলে আন্তঃআণবিক হাইড্রোজেন বন্ধন বেশি',
            'প্যারা-নাইট্রোফেনলে কোনো হাইড্রোজেন বন্ধন নেই',
            'অর্থো-নাইট্রোফেনলের আণবিক ভর কম',
          ],
          exp: 'অর্থো-নাইট্রোফেনলে নিজ অণুর ভেতরেই H-বন্ধন (চিলেশন) হয়; আর প্যারা-নাইট্রোফেনলে আন্তঃআণবিক H-বন্ধনে অণুগুলো যুক্ত থাকে।',
        },
        {
          q: 'বেনজিন (C₆H₆) অণুতে মোট কয়টি সিগমা (σ) এবং কয়টি পাই (π) বন্ধন থাকে?',
          ans: '12টি σ ও 3টি π বন্ধন',
          wrong: ['6টি σ ও 3টি π বন্ধন', '9টি σ ও 3টি π বন্ধন', '12টি σ ও 6টি π বন্ধন'],
          exp: 'বেনজিন বলয়ে 6টি C–C σ + 6টি C–H σ = মোট 12টি σ বন্ধন এবং 3টি দ্বিবন্ধনে 3টি π বন্ধন থাকে।',
        },
      ];
      const c = pickRandom(cases, rng);
      const { options, correctIndex } = buildUniqueOptions(c.ans, c.wrong, ['6টি σ ও 6টি π বন্ধন'], rng);
      return makeQ(
        ctx,
        'pmi-intramol-hbond',
        c.q,
        options,
        correctIndex,
        c.exp,
        'অর্থো = অন্তঃআণবিক (কম স্ফুটনাঙ্ক, স্টিম উদ্বায়ী); প্যারা = আন্তঃআণবিক (উচ্চ স্ফুটনাঙ্ক)!'
      );
    },
  },
];

const PATTERN_REGISTRY: Record<string, SubPatternSpec[]> = {
  'qual-quantum': QUAL_QUANTUM_PATTERNS,
  'qual-config': QUAL_CONFIG_PATTERNS,
  'qual-ksp': QUAL_KSP_PATTERNS,
  'qual-flame': QUAL_FLAME_PATTERNS,
  'qual-bohr-iso': QUAL_BOHR_ISO_PATTERNS,
  'qual-spectrum': QUAL_SPECTRUM_PATTERNS,
  'qual-group-anion': QUAL_GROUP_ANION_PATTERNS,
  'qual-bohr-ratio': QUAL_BOHR_RATIO_PATTERNS,
  'per-hybrid': PER_HYBRID_PATTERNS,
  'per-trends': PER_TRENDS_PATTERNS,
  'per-fajan': PER_FAJAN_PATTERNS,
  'per-transition': PER_TRANSITION_PATTERNS,
  'per-position': PER_POSITION_PATTERNS,
  'per-vsepr-acid': PER_VSEPR_ACID_PATTERNS,
  'per-magnetic-inert': PER_MAGNETIC_INERT_PATTERNS,
};

export function hasDynamicGeneratorForKey(key?: string): boolean {
  return Boolean(key && PATTERN_REGISTRY[key]);
}

export function getCorePatternDefs(generatorKey?: string): { id: string; label: string }[] {
  if (!generatorKey || !PATTERN_REGISTRY[generatorKey]) return [];
  return PATTERN_REGISTRY[generatorKey].map((p) => ({ id: p.id, label: p.label }));
}

export function getCorePatternCount(generatorKey?: string): number {
  return generatorKey && PATTERN_REGISTRY[generatorKey]
    ? PATTERN_REGISTRY[generatorKey].length
    : 0;
}

export function getRawPatternSpecs(generatorKey?: string): readonly SubPatternSpec[] {
  return generatorKey && PATTERN_REGISTRY[generatorKey]
    ? PATTERN_REGISTRY[generatorKey]
    : [];
}

function instantiatePattern(
  spec: SubPatternSpec,
  ctx: GenContext,
  rng: Rng
): QuizQuestion {
  const base = spec.generate(ctx, rng);
  return {
    ...base,
    patternId: spec.id,
    patternLabel: spec.label,
  };
}

export interface GeneratorParams {
  typeId: string;
  trackId: TrackId;
  chapterId: ChapterId;
  generatorKey?: string;
}

/**
 * Stage 1: Core Coverage Set — generates exactly ONE question per distinct uncovered sub-pattern
 * so a time-limited student covers 100% of the topic's formulas, exceptions, and traps without repeats.
 */
export function generateCoreCoverageSet(
  params: GeneratorParams,
  alreadyAttemptedPatternIds: readonly string[] = [],
  rng: Rng = Math.random
): QuizQuestion[] {
  const specs = params.generatorKey ? PATTERN_REGISTRY[params.generatorKey] : undefined;
  if (!specs || specs.length === 0) return [];

  const attemptedSet = new Set(alreadyAttemptedPatternIds);
  const remaining = specs.filter((s) => !attemptedSet.has(s.id));
  const ctx: GenContext = {
    typeId: params.typeId,
    trackId: params.trackId,
    chapterId: params.chapterId,
    stage: 'core',
  };

  return remaining.map((spec) => instantiatePattern(spec, ctx, rng));
}

/**
 * Stage 2: Mistake Retry Round — generates fresh variations ONLY for the missed sub-patterns.
 */
export function generateMistakeRetrySet(
  params: GeneratorParams,
  mistakePatternIds: readonly string[],
  rng: Rng = Math.random
): QuizQuestion[] {
  const specs = params.generatorKey ? PATTERN_REGISTRY[params.generatorKey] : undefined;
  if (!specs || specs.length === 0 || mistakePatternIds.length === 0) return [];

  const byId = new Map(specs.map((s) => [s.id, s]));
  const ctx: GenContext = {
    typeId: params.typeId,
    trackId: params.trackId,
    chapterId: params.chapterId,
    stage: 'mistakes',
  };

  const questions: QuizQuestion[] = [];
  const seen = new Set<string>();
  for (const pid of mistakePatternIds) {
    if (seen.has(pid)) continue;
    seen.add(pid);
    const spec = byId.get(pid);
    if (spec) {
      questions.push(instantiatePattern(spec, ctx, rng));
    }
  }
  return questions;
}

/**
 * Stage 3: Infinite Mode — generates `count` (default 10) fresh questions cycling evenly across all sub-patterns.
 */
export function generateInfiniteBatch(
  params: GeneratorParams,
  count = 10,
  rng: Rng = Math.random
): QuizQuestion[] {
  const specs = params.generatorKey ? PATTERN_REGISTRY[params.generatorKey] : undefined;
  if (!specs || specs.length === 0) return [];

  const ctx: GenContext = {
    typeId: params.typeId,
    trackId: params.trackId,
    chapterId: params.chapterId,
    stage: 'infinite',
  };

  const results: QuizQuestion[] = [];
  let pool = shuffle(specs, rng);
  let idx = 0;

  while (results.length < count) {
    if (idx >= pool.length) {
      pool = shuffle(specs, rng);
      idx = 0;
    }
    results.push(instantiatePattern(pool[idx], ctx, rng));
    idx += 1;
  }

  return results;
}

/** Backward-compatible alias for Stage 3 batch generation */
export const generateDynamicQuizForType = generateInfiniteBatch;
