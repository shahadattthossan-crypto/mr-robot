import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartStage,
} from '../types';

type Rng = () => number;

function pick<T>(arr: readonly T[], rng: Rng = Math.random): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function shuffle<T>(arr: readonly T[], rng: Rng = Math.random): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function fmtFrac(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  if (n < 0) return `-\\frac{${-n}}{${d}}`;
  return `\\frac{${n}}{${d}}`;
}

function quadStr(a: number, b: number, c: number, v = 'x'): string {
  let s = a === 1 ? `${v}^2` : a === -1 ? `-${v}^2` : `${a}${v}^2`;
  if (b !== 0) {
    if (b === 1) s += ` + ${v}`;
    else if (b === -1) s += ` - ${v}`;
    else s += b > 0 ? ` + ${b}${v}` : ` - ${-b}${v}`;
  }
  if (c !== 0) {
    s += c > 0 ? ` + ${c}` : ` - ${-c}`;
  }
  return s;
}

function buildSmartQuestion(
  typeId: number,
  patternId: string,
  formulaIndex: number,
  formulaLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random
): GeneratedQuestion {
  const seen = new Set<string>([correct.trim()]);
  const uniqueDistractors: string[] = [];
  for (const d of distractors) {
    const trimmed = d.trim();
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }
  let fallback = 11;
  while (uniqueDistractors.length < 3) {
    const cand = `$${fallback}$`;
    fallback++;
    if (!seen.has(cand)) {
      seen.add(cand);
      uniqueDistractors.push(cand);
    }
  }
  const all = shuffle([correct, ...uniqueDistractors], rng) as [
    string,
    string,
    string,
    string,
  ];
  const correctIndex = all.indexOf(correct) as 0 | 1 | 2 | 3;
  return {
    signature: `smart-m204-t${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    formulaIndex,
    formulaLabel,
    sourceTag: 'স্মার্ট প্র্যাকটিস',
    prompt,
    options: all,
    correctIndex,
    explanation: {
      formulaUsed,
      whyThisValue,
      steps,
    },
    patternId,
  };
}

// =========================================================================
// TYPE 69 SMART PATTERNS (6): নিশ্চায়ক, মূলের প্রকৃতি ও পূর্ণবর্গ শর্ত
// =========================================================================
const T69_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t69-p1',
    label: 'জটিল মূলের সীমা (-2r < k < 2r)',
    generate: (stage, rng) => {
      const r = pick([1, 2, 3, 4, 5], rng);
      const c = r * r;
      const lim = 2 * r;
      const sign = pick(['+', '-'], rng);
      const correct = `$-${lim} < k < ${lim}$`;
      return buildSmartQuestion(
        69,
        'm204-t69-p1',
        2,
        'জটিল মূলের সীমা D < 0',
        stage,
        `$x^2 ${sign} kx + ${c} = 0$ সমীকরণের মূলদ্বয় জটিল হলে $k$-এর মান কোনটি?`,
        correct,
        [
          `$-${lim} \\le k \\le ${lim}$`,
          `$k < -${lim}$ বা $k > ${lim}$`,
          `$-${r} < k < ${r}$`,
        ],
        '$D = k^2 - 4c < 0 \\implies |k| < 2\\sqrt{c}$',
        `$k^2 < ${4 * c} \\implies -${lim} < k < ${lim}$ (সমান চিহ্ন থাকবে না)!`,
        [`$D = k^2 - 4(1)(${c}) < 0 \\implies k^2 < ${lim * lim}$`, `$-${lim} < k < ${lim}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t69-p2',
    label: 'সমান মূলের শর্তে c নির্ণয়',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([2, 4, 6, 8], rng);
      const ans = `$${fmtFrac(b * b, 4 * a)}$`;
      return buildSmartQuestion(
        69,
        'm204-t69-p2',
        1,
        'সমান মূল: b² = 4ac',
        stage,
        `$c$-এর মান কত হলে $${a}x^2 - ${b}x + c = 0$ সমীকরণের মূলদ্বয় বাস্তব ও সমান হবে?`,
        ans,
        [
          `$${fmtFrac(4 * a, b * b)}$`,
          `$${fmtFrac(-b * b, 4 * a)}$`,
          `$${fmtFrac(b, 2 * a)}$`,
          `$${fmtFrac(b * b, 2 * a)}$`,
        ],
        '$D = b^2 - 4ac = 0 \\implies c = \\frac{b^2}{4a}$',
        `$(-${b})^2 = 4(${a})c \\implies c = \\frac{${b * b}}{${4 * a}} = ${fmtFrac(b * b, 4 * a)}$!`,
        [`$${b * b} - ${4 * a}c = 0$`, `$c = ${fmtFrac(b * b, 4 * a)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t69-p3',
    label: 'px² - bx + c = 0 জটিল মূল অসমতা',
    generate: (stage, rng) => {
      const b = pick([4, 6, 8, 10], rng);
      const c = pick([3, 5, 7], rng);
      const lim = fmtFrac(b * b, 4 * c);
      return buildSmartQuestion(
        69,
        'm204-t69-p3',
        0,
        'জটিল মূলের অসমতা D < 0',
        stage,
        `$px^2 - ${b}x + ${c} = 0$ সমীকরণে $p$-এর মান কত হলে মূল দুটি জটিল হবে?`,
        `$p > ${lim}$`,
        [`$p < ${lim}$`, `$p \\ge ${lim}$`, `$p \\le ${lim}$`],
        '$b^2 - 4pc < 0 \\implies p > \\frac{b^2}{4c}$',
        `$${b * b} - ${4 * c}p < 0 \\implies p > ${lim}$!`,
        [`$${b}^2 - 4p(${c}) < 0 \\implies ${4 * c}p > ${b * b}$`, `$p > ${lim}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t69-p4',
    label: 'বাস্তব ও অসমান মূলের অসমতা D > 0',
    generate: (stage, rng) => {
      const b = pick([3, 5, 6, 7], rng);
      const c = pick([2, 4, 5], rng);
      const lim = fmtFrac(b * b, 4 * c);
      return buildSmartQuestion(
        69,
        'm204-t69-p4',
        0,
        'বাস্তব ও অসমান মূল: D > 0',
        stage,
        `$p$-এর কোন মানের জন্য $px^2 + ${b}x + ${c} = 0$ ($p \\neq 0$) সমীকরণের মূলদ্বয় বাস্তব ও অসমান হবে?`,
        `$p < ${lim}$`,
        [`$p > ${lim}$`, `$p = ${lim}$`, `$p < ${fmtFrac(4 * c, b * b)}$`, `$p \\ge ${lim}$`],
        '$b^2 - 4pc > 0 \\implies p < \\frac{b^2}{4c}$',
        `$${b * b} - ${4 * c}p > 0 \\implies p < ${lim}$!`,
        [`$${b}^2 - 4p(${c}) > 0 \\implies ${4 * c}p < ${b * b}$`, `$p < ${lim}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t69-p5',
    label: 'মূলের প্রকৃতি নির্ণয় (D দেখে)',
    generate: (stage, rng) => {
      const cases = [
        { eq: '2x^2 - 5x + 2 = 0', d: 9, ans: 'বাস্তব, মূলদ ও অসমান' },
        { eq: 'x^2 + 4x + 7 = 0', d: -12, ans: 'জটিল ও অসমান' },
        { eq: '4x^2 - 12x + 9 = 0', d: 0, ans: 'বাস্তব, মূলদ ও সমান' },
        { eq: 'x^2 - 4x + 1 = 0', d: 12, ans: 'বাস্তব, অমূলদ ও অসমান' },
      ] as const;
      const item = pick(cases, rng);
      return buildSmartQuestion(
        69,
        'm204-t69-p5',
        0,
        'নিশ্চায়ক দেখে প্রকৃতি',
        stage,
        `$${item.eq}$ সমীকরণের মূলদ্বয়ের প্রকৃতি কীরূপ?`,
        item.ans,
        cases.filter((x) => x.ans !== item.ans).map((x) => x.ans),
        '$D = b^2 - 4ac$',
        `এখানে $D = ${item.d}$, তাই মূলদ্বয় ${item.ans}!`,
        [`নিশ্চায়ক $D = b^2 - 4ac = ${item.d}$`, `অতএব মূলদ্বয় ${item.ans}`],
        rng
      );
    },
  },
  {
    id: 'm204-t69-p6',
    label: 'উল্টো সাজানো রাশিতে বাস্তব মূল (D ≥ 0)',
    generate: (stage, rng) => {
      const m = pick([2, 4, 6, 8], rng);
      const lim = -(m * m) / 4;
      return buildSmartQuestion(
        69,
        'm204-t69-p6',
        0,
        'বাস্তব মূলের শর্ত D ≥ 0',
        stage,
        `$${m}x - x^2 + k = 0$ সমীকরণের মূলদ্বয় বাস্তব হলে $k$-এর শর্ত কোনটি?`,
        `$k \\ge ${lim}$`,
        [`$k \\le ${lim}$`, `$k > ${-lim}$`, `$k \\ge ${-lim}$`],
        '$x^2 - bx - k = 0 \\implies D = b^2 + 4k \\ge 0$',
        `সাজালে $x^2 - ${m}x - k = 0 \\implies ${m * m} + 4k \\ge 0 \\implies k \\ge ${lim}$!`,
        [`$-x^2 + ${m}x + k = 0 \\implies x^2 - ${m}x - k = 0$`, `$${m * m} + 4k \\ge 0 \\implies k \\ge ${lim}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 70 SMART PATTERNS (6): দ্বিঘাত মূলের যোগফল-গুণফল, প্রতিসম রাশি ও ভাগশেষ
// =========================================================================
const T70_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t70-p1',
    label: '1/α + 1/β = -b/c ডাইরেক্ট',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([-7, -5, 3, 5, 7], rng);
      const c = pick([2, 3, -2, -4], rng);
      const ans = `$${fmtFrac(-b, c)}$`;
      return buildSmartQuestion(
        70,
        'm204-t70-p1',
        0,
        '1/α + 1/β = -b/c',
        stage,
        `$${quadStr(a, b, c)} = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\frac{1}{\\alpha} + \\frac{1}{\\beta}$ এর মান কত?`,
        ans,
        [
          `$${fmtFrac(b, c)}$`,
          `$${fmtFrac(-b, a)}$`,
          `$${fmtFrac(c, a)}$`,
          `$${fmtFrac(-c, b)}$`,
        ],
        '$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = -\\frac{b}{c}$',
        `সরাসরি $-\\frac{b}{c} = -\\frac{${b}}{${c}} = ${fmtFrac(-b, c)}$!`,
        [`$b = ${b},\\; c = ${c}$`, `$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = -\\frac{b}{c} = ${fmtFrac(-b, c)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t70-p2',
    label: 'যোগফল ও গুণফলের সমষ্টি (c - b)/a',
    generate: (stage, rng) => {
      const a = pick([1, 2, 3], rng);
      const s = pick([2, 3, 4, -2, -3], rng);
      const p = pick([1, 2, -1, -2], rng);
      const b = -a * s;
      const c = a * p;
      const ansVal = s + p;
      return buildSmartQuestion(
        70,
        'm204-t70-p2',
        0,
        'যোগফল + গুণফল = (c-b)/a',
        stage,
        `$${quadStr(a, b, c)} = 0$ সমীকরণের মূলদ্বয়ের যোগফল ও গুণফলের সমষ্টি কত?`,
        `$${ansVal}$`,
        [`$${s - p}$`, `$${-ansVal}$`, `$${ansVal + 2}$`, `$${ansVal - 2}$`],
        '$\\alpha + \\beta + \\alpha\\beta = \\frac{c - b}{a}$',
        `যোগফল $${s}$ ও গুণফল $${p}$, তাই সমষ্টি $${s} + (${p}) = ${ansVal}$!`,
        [`$\\alpha+\\beta = ${s},\\; \\alpha\\beta = ${p}$`, `$\\alpha+\\beta+\\alpha\\beta = ${ansVal}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t70-p3',
    label: 'মূলদ্বয়ের পার্থক্য |α - β| = √D / a',
    generate: (stage, rng) => {
      const r1 = pick([1, 2, 3, -1], rng);
      const diff = pick([2, 4, 5, 6], rng);
      const r2 = r1 + diff;
      const b = -(r1 + r2);
      const c = r1 * r2;
      return buildSmartQuestion(
        70,
        'm204-t70-p3',
        0,
        'পার্থক্য α - β = ±√D/a',
        stage,
        `$${quadStr(1, b, c)} = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\alpha - \\beta = ?$`,
        `$\\pm ${diff}$`,
        [`$\\pm ${diff * 2}$`, `$\\pm ${diff + 1}$`, `$\\pm ${diff * diff}$`],
        '$\\alpha - \\beta = \\pm\\frac{\\sqrt{b^2 - 4ac}}{a}$',
        `$D = (${b})^2 - 4(${c}) = ${diff * diff} \\implies \\alpha - \\beta = \\pm ${diff}$!`,
        [`$D = ${b * b} - (${4 * c}) = ${diff * diff}$`, `$\\alpha - \\beta = \\pm\\sqrt{${diff * diff}} = \\pm ${diff}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t70-p4',
    label: 'বর্গের সমষ্টি α² + β²',
    generate: (stage, rng) => {
      const s = pick([3, 4, 5, -3, -4], rng);
      const p = pick([1, 2, -2, -3], rng);
      const ans = s * s - 2 * p;
      return buildSmartQuestion(
        70,
        'm204-t70-p4',
        1,
        'বর্গের সমষ্টি S² - 2P',
        stage,
        `$${quadStr(1, -s, p)} = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\alpha^2 + \\beta^2$ এর মান কত?`,
        `$${ans}$`,
        [`$${s * s + 2 * p}$`, `$${s * s - p}$`, `$${s * s - 4 * p}$`, `$${ans + 3}$`],
        '$\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta$',
        `$S = ${s},\\; P = ${p} \\implies (${s})^2 - 2(${p}) = ${ans}$!`,
        [`$\\alpha+\\beta = ${s},\\; \\alpha\\beta = ${p}$`, `$\\alpha^2+\\beta^2 = ${s * s} - (${2 * p}) = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t70-p5',
    label: 'ঘন সমষ্টি α³ + β³',
    generate: (stage, rng) => {
      const s = pick([1, 2, 3, -2], rng);
      const p = pick([1, 2, -1], rng);
      const ans = s * s * s - 3 * p * s;
      return buildSmartQuestion(
        70,
        'm204-t70-p5',
        1,
        'ঘন সমষ্টি S³ - 3PS',
        stage,
        `$${quadStr(1, -s, p)} = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\alpha^3 + \\beta^3$ এর মান কত?`,
        `$${ans}$`,
        [`$${s * s * s + 3 * p * s}$`, `$${-ans}$`, `$${ans + 4}$`, `$${s * s * s - p * s}$`],
        '$\\alpha^3 + \\beta^3 = S^3 - 3PS$',
        `$S = ${s},\\; P = ${p} \\implies (${s})^3 - 3(${p})(${s}) = ${ans}$!`,
        [`$\\alpha+\\beta = ${s},\\; \\alpha\\beta = ${p}$`, `$\\alpha^3+\\beta^3 = ${s * s * s} - (${3 * p * s}) = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t70-p6',
    label: 'একটি মূল দেওয়া থাকলে অপর মূল বা উৎপাদক k',
    generate: (stage, rng) => {
      const b = pick([6, 8, 9, -7, -5], rng);
      const r1 = pick([2, 3, -2, 4], rng);
      const r2 = -b - r1;
      return buildSmartQuestion(
        70,
        'm204-t70-p6',
        0,
        'একটি মূল থেকে অপর মূল',
        stage,
        `$x^2 ${b > 0 ? `+ ${b}x` : `- ${-b}x`} + k = 0$ সমীকরণের একটি মূল $${r1}$ হলে অপর মূলটি কত?`,
        `$${r2}$`,
        [`$${-r2}$`, `$${r1 - b}$`, `$${b - r1}$`, `$${r2 + 2}$`],
        '$\\alpha + \\beta = -\\frac{b}{a}$',
        `$k$ ছাড়াই $${r1} + \\beta = ${-b} \\implies \\beta = ${r2}$!`,
        [`$\\alpha + \\beta = ${-b}$`, `$\\beta = ${-b} - (${r1}) = ${r2}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 71 SMART PATTERNS (6): বিশেষ সম্পর্কযুক্ত মূল
// =========================================================================
const T71_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t71-p1',
    label: 'পরস্পর উল্টো মূল: c = a',
    generate: (stage, rng) => {
      const a = pick([3, 4, 5, 7], rng);
      const b = pick([2, 5, 6, 9], rng);
      return buildSmartQuestion(
        71,
        'm204-t71-p1',
        0,
        'উল্টো মূল: c = a',
        stage,
        `$${a}x^2 + ${b}x + (k - 2) = 0$ সমীকরণের মূলদ্বয় পরস্পর উল্টো হলে $k$-এর মান কত?`,
        `$${a + 2}$`,
        [`$${a - 2}$`, `$${-a + 2}$`, `$${b + 2}$`],
        'উল্টো মূল $\\iff c = a$',
        `গুণফল $1$ হওয়ায় $k - 2 = ${a} \\implies k = ${a + 2}$!`,
        [`$c = a \\implies k - 2 = ${a}$`, `$k = ${a + 2}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t71-p2',
    label: 'সমান ও বিপরীত চিহ্নযুক্ত মূল: B = 0',
    generate: (stage, rng) => {
      const m = pick([2, 3, 4], rng);
      const kAns = pick([2, 3, 4, 5], rng);
      const c0 = m * kAns;
      return buildSmartQuestion(
        71,
        'm204-t71-p2',
        0,
        'সমান ও বিপরীত চিহ্ন: B = 0',
        stage,
        `$(k+2)x^2 + (${c0} - ${m}k)x + (k - 1) = 0$ সমীকরণের মূলদ্বয় সমান কিন্তু বিপরীত চিহ্নযুক্ত হলে $k = ?$`,
        `$${kAns}$`,
        [`$${-kAns}$`, `$${kAns + 1}$`, `$${kAns - 1}$`],
        'সমান ও বিপরীত চিহ্ন $\\iff B = 0$',
        `যোগফল শূন্য হওয়ায় $${c0} - ${m}k = 0 \\implies k = ${kAns}$!`,
        [`$x$-এর সহগ $${c0} - ${m}k = 0$`, `$k = ${kAns}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t71-p3',
    label: 'উল্টো ও বিপরীত চিহ্নযুক্ত মূল: A + C = 0',
    generate: (stage, rng) => {
      const a = pick([2, 3, 5, 6], rng);
      const b = pick([4, 7, 9], rng);
      return buildSmartQuestion(
        71,
        'm204-t71-p3',
        0,
        'উল্টো ও বিপরীত চিহ্ন: A + C = 0',
        stage,
        `$${a}x^2 + ${b}x + (k + 1) = 0$ সমীকরণের মূলদ্বয় পরস্পর উল্টো ও বিপরীত চিহ্নযুক্ত হলে $k$-এর মান কত?`,
        `$${-a - 1}$`,
        [`$${a - 1}$`, `$${a + 1}$`, `$${-a + 1}$`],
        '$A + C = 0$',
        `গুণফল $-1$ হওয়ায় $${a} + (k + 1) = 0 \\implies k = ${-a - 1}$!`,
        [`$\\frac{k+1}{${a}} = -1 \\implies k + 1 = ${-a}$`, `$k = ${-a - 1}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t71-p4',
    label: 'একটি মূল অপরটির n-গুণ: nb² = (n+1)²ac',
    generate: (stage, rng) => {
      const cases = [
        { a: 2, c: 9, n: 2, k: 9 }, // 2k^2 = 9*2*9 => k^2=81 => ±9
        { a: 3, c: 4, n: 3, k: 8 }, // 3k^2 = 16*3*4 => k^2=64 => ±8
        { a: 4, c: 25, n: 4, k: 25 }, // 4k^2 = 25*4*25 => k^2=625 => ±25
        { a: 3, c: 9, n: 3, k: 12 }, // 3k^2 = 16*3*9 => k^2=144 => ±12
      ] as const;
      const item = pick(cases, rng);
      return buildSmartQuestion(
        71,
        'm204-t71-p4',
        1,
        'n-গুণ শর্টকাট nb² = (n+1)²ac',
        stage,
        `$${item.a}x^2 - kx + ${item.c} = 0$ সমীকরণের একটি মূল অপরটির $${item.n}$ গুণ হলে $k$-এর মান কত?`,
        `$\\pm ${item.k}$`,
        [`$\\pm ${item.k + 2}$`, `$\\pm ${item.k - 2}$`, `$\\pm ${item.a * item.c}$`],
        '$nb^2 = (n+1)^2 ac$',
        `$${item.n}k^2 = ${(item.n + 1) * (item.n + 1)} \\times ${item.a} \\times ${item.c} \\implies k = \\pm ${item.k}$!`,
        [`$${item.n}(-k)^2 = (${item.n}+1)^2(${item.a})(${item.c})$`, `$k^2 = ${item.k * item.k} \\implies k = \\pm ${item.k}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t71-p5',
    label: 'ক্রমিক পূর্ণসংখ্যা মূল ও c নির্ণয়',
    generate: (stage, rng) => {
      const n = pick([2, 3, 4, 5, 6], rng);
      const sum = 2 * n + 1;
      const c = n * (n + 1);
      return buildSmartQuestion(
        71,
        'm204-t71-p5',
        2,
        'ক্রমিক পূর্ণসংখ্যা মূল',
        stage,
        `$x^2 - ${sum}x + c = 0$ সমীকরণের মূলদ্বয় ক্রমিক পূর্ণসংখ্যা হলে $c$-এর মান কত?`,
        `$${c}$`,
        [`$${c + 1}$`, `$${c - 2}$`, `$${n * n}$`],
        '$n + (n+1) = -b;\\; c = n(n+1)$',
        `ক্রমিক মূল দুটি $${n}$ ও $${n + 1}$, তাই $c = ${n} \\times ${n + 1} = ${c}$!`,
        [`$2n + 1 = ${sum} \\implies n = ${n}$`, `$c = ${n}(${n + 1}) = ${c}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t71-p6',
    label: 'বর্গ সম্পর্কযুক্ত মূল (α, α²)',
    generate: (stage, rng) => {
      const r = pick([2, 3, -2], rng);
      const c = r * r * r;
      const k = r + r * r;
      return buildSmartQuestion(
        71,
        'm204-t71-p6',
        2,
        'বর্গ-মূল: α³ = c/a',
        stage,
        `$x^2 - kx ${c > 0 ? `+ ${c}` : `- ${-c}`} = 0$ সমীকরণের একটি বাস্তব মূল অপরটির বর্গ হলে $k$-এর মান কত?`,
        `$${k}$`,
        [`$${-k}$`, `$${r * r - r}$`, `$${k + 2}$`, `$${c}$`],
        '$\\alpha^3 = c \\implies \\alpha;\\; k = \\alpha + \\alpha^2$',
        `গুণফল $\\alpha^3 = ${c} \\implies \\alpha = ${r}$, ফলে $k = ${r} + ${r * r} = ${k}$!`,
        [`$\\alpha \\cdot \\alpha^2 = \\alpha^3 = ${c} \\implies \\alpha = ${r}$`, `$k = \\alpha + \\alpha^2 = ${r} + ${r * r} = ${k}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 72 SMART PATTERNS (6): অনুবন্ধী মূল ও রূপান্তরিত দ্বিঘাত সমীকরণ গঠন
// =========================================================================
const T72_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t72-p1',
    label: 'জটিল মূল a + bi থেকে দ্বিঘাত সমীকরণ',
    generate: (stage, rng) => {
      const a = pick([1, 2, 3, -2, -3], rng);
      const b = pick([1, 2, 3, 4], rng);
      const c = a * a + b * b;
      const correct = `$${quadStr(1, -2 * a, c)} = 0$`;
      return buildSmartQuestion(
        72,
        'm204-t72-p1',
        0,
        'x² - 2ax + (a²+b²) = 0',
        stage,
        `$${a} + ${b === 1 ? '' : b}i$ মূলবিশিষ্ট বাস্তব সহগযুক্ত দ্বিঘাত সমীকরণ কোনটি?`,
        correct,
        [
          `$${quadStr(1, 2 * a, c)} = 0$`,
          `$${quadStr(1, -2 * a, a * a - b * b)} = 0$`,
          `$${quadStr(1, -a, c)} = 0$`,
        ],
        '$x^2 - 2ax + (a^2 + b^2) = 0$',
        `$a = ${a},\\; b = ${b} \\implies a^2 + b^2 = ${c}$, তাই $${quadStr(1, -2 * a, c)} = 0$!`,
        [`যোগফল $= 2(${a}) = ${2 * a}$, গুণফল $= ${a * a} + ${b * b} = ${c}$`, `$${quadStr(1, -2 * a, c)} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm204-t72-p2',
    label: '1/(a+bi) সুপার শর্টকাট সমীকরণ',
    generate: (stage, rng) => {
      const a = pick([1, 2, 3], rng);
      const b = pick([1, 2], rng);
      const lead = a * a + b * b;
      const correct = `$${quadStr(lead, -2 * a, 1)} = 0$`;
      return buildSmartQuestion(
        72,
        'm204-t72-p2',
        0,
        '(a²+b²)x² - 2ax + 1 = 0',
        stage,
        `কোনো দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{${a} + ${b === 1 ? '' : b}i}$ হলে সমীকরণটি হবে—`,
        correct,
        [
          `$${quadStr(lead, 2 * a, 1)} = 0$`,
          `$${quadStr(lead, -2 * a, -1)} = 0$`,
          `$${quadStr(1, -2 * a, lead)} = 0$`,
        ],
        '$(a^2 + b^2)x^2 - 2ax + 1 = 0$',
        `$a = ${a},\\; b = ${b} \\implies a^2+b^2 = ${lead}$, সরাসরি $${quadStr(lead, -2 * a, 1)} = 0$!`,
        [`$a = ${a},\\; b = ${b} \\implies a^2 + b^2 = ${lead}$`, `$${quadStr(lead, -2 * a, 1)} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm204-t72-p3',
    label: 'অমূলদ মূল a + √b থেকে সমীকরণ',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4], rng);
      const d = pick([2, 3, 5], rng);
      const c = a * a - d;
      return buildSmartQuestion(
        72,
        'm204-t72-p3',
        0,
        'x² - 2ax + (a² - b) = 0',
        stage,
        `মূলদ সহগবিশিষ্ট কোন দ্বিঘাত সমীকরণের একটি মূল $${a} + \\sqrt{${d}}$?`,
        `$${quadStr(1, -2 * a, c)} = 0$`,
        [
          `$${quadStr(1, -2 * a, a * a + d)} = 0$`,
          `$${quadStr(1, 2 * a, c)} = 0$`,
          `$${quadStr(1, -a, c)} = 0$`,
        ],
        '$x^2 - 2ax + (a^2 - b) = 0$',
        `অমূলদ অনুবন্ধী $${a} - \\sqrt{${d}}$; গুণফল $= ${a * a} - ${d} = ${c}$!`,
        [`যোগফল $= ${2 * a}$, গুণফল $= ${a}^2 - ${d} = ${c}$`, `$${quadStr(1, -2 * a, c)} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm204-t72-p4',
    label: 'উল্টো মূল 1/α, 1/β এর সমীকরণ',
    generate: (stage, rng) => {
      const a = pick([2, 3, 5, 6], rng);
      const b = pick([-5, -7, 4, 7], rng);
      const c = pick([1, 2, 3], rng);
      const lead = c === a ? a + 1 : c;
      const correct = `$${quadStr(lead, b, a)} = 0$`;
      return buildSmartQuestion(
        72,
        'm204-t72-p4',
        1,
        'উল্টো মূল: cx² + bx + a = 0',
        stage,
        `$${quadStr(a, b, lead)} = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে $\\frac{1}{\\alpha}, \\frac{1}{\\beta}$ মূলবিশিষ্ট সমীকরণ কোনটি?`,
        correct,
        [
          `$${quadStr(lead, -b, a)} = 0$`,
          `$${quadStr(a, -b, lead)} = 0$`,
          `$${quadStr(lead, b, -a)} = 0$`,
        ],
        '$ax^2+bx+c=0 \\to cx^2+bx+a=0$',
        `শুধু প্রথম ও শেষ সহগ অদলবদল করলেই $${quadStr(lead, b, a)} = 0$!`,
        [`$a=${a},\\; b=${b},\\; c=${lead}$-এ $a \\leftrightarrow c$ করো`, `$${quadStr(lead, b, a)} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm204-t72-p5',
    label: 'মূল k কম হলে f(x + k) = 0',
    generate: (stage, rng) => {
      const b = pick([-5, -7, -6, 4], rng);
      const c = pick([1, 2, -1, 3], rng);
      const k = pick([1, 2], rng);
      // (x+k)^2 + b(x+k) + c = x^2 + (2k+b)x + (k^2+bk+c)
      const nb = 2 * k + b;
      const nc = k * k + b * k + c;
      const correct = `$${quadStr(1, nb, nc)} = 0$`;
      return buildSmartQuestion(
        72,
        'm204-t72-p5',
        1,
        'মূল k কম ⇒ f(x + k) = 0',
        stage,
        `$${quadStr(1, b, c)} = 0$ সমীকরণের মূলদ্বয় হতে $${k}$ কম মূলবিশিষ্ট সমীকরণ কোনটি?`,
        correct,
        [
          `$${quadStr(1, b - 2 * k, k * k - b * k + c)} = 0$`,
          `$${quadStr(1, nb, -nc === nc ? nc + 2 : -nc)} = 0$`,
          `$${quadStr(1, nb + 2, nc)} = 0$`,
        ],
        '$f(x + k) = 0$',
        `$x$-এর বদলে $(x + ${k})$ বসালেই $${quadStr(1, nb, nc)} = 0$!`,
        [`$(x+${k})^2 ${b > 0 ? `+ ${b}` : `- ${-b}`}(x+${k}) ${c > 0 ? `+ ${c}` : `- ${-c}`} = 0$`, `$${quadStr(1, nb, nc)} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm204-t72-p6',
    label: 'x = -1 + i দিয়ে বহুপদীর মান',
    generate: (stage, rng) => {
      const rem = pick([3, 5, 7, 9], rng);
      const constTerm = 2 + rem;
      return buildSmartQuestion(
        72,
        'm204-t72-p6',
        2,
        'দ্বিঘাত শূন্য-উৎপাদক হ্যাক',
        stage,
        `$x = -1 + i$ হলে $x^3 + 3x^2 + 4x + ${constTerm}$ এর মান কত?`,
        `$${rem}$`,
        [`$${rem + 2}$`, `$${rem - 2}$`, `$${constTerm}$`],
        '$x = -1+i \\implies x^2 + 2x + 2 = 0$',
        `$(x+1)(x^2+2x+2) + ${rem} = 0 + ${rem} = ${rem}$!`,
        ['$(x+1)^2 = i^2 = -1 \\implies x^2 + 2x + 2 = 0$', `$x^3+3x^2+4x+${constTerm} = (x+1)(x^2+2x+2) + ${rem} = ${rem}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 73 SMART PATTERNS (6): ত্রিঘাত ও উচ্চঘাত সমীকরণ
// =========================================================================
const T73_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t73-p1',
    label: 'ত্রিঘাতের অনুবন্ধী মূল থেকে বাস্তব মূল',
    generate: (stage, rng) => {
      const p = pick([1, 2, 3], rng);
      const q = pick([1, 2, 3], rng);
      const r = pick([-4, -2, 3, 4, 5], rng);
      const sum = 2 * p + r;
      const b = -sum;
      const c = p * p + q * q + 2 * p * r;
      const d = -(p * p + q * q) * r;
      const eq = `x^3 ${b >= 0 ? `+ ${b}` : `- ${-b}`}x^2 ${c >= 0 ? `+ ${c}` : `- ${-c}`}x ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0`;
      return buildSmartQuestion(
        73,
        'm204-t73-p1',
        1,
        'বাস্তব মূল = -b/a - 2p',
        stage,
        `$${eq}$ সমীকরণের একটি মূল $${p} + ${q === 1 ? '' : q}i$ হলে বাস্তব মূলটি কত?`,
        `$${r}$`,
        [`$${-r}$`, `$${r + 2}$`, `$${sum - p}$`, `$${r - 2}$`],
        '$\\gamma = -\\frac{b}{a} - 2p$',
        `মোট যোগফল $${sum}$, আর জটিল মূলদ্বয়ের যোগফল $${2 * p}$; তাই বাস্তব মূল $= ${sum} - ${2 * p} = ${r}$!`,
        [`$(${p}+${q}i)+(${p}-${q}i)+\\gamma = ${sum}$`, `$\\gamma = ${sum} - ${2 * p} = ${r}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t73-p2',
    label: 'দুটি মূলের যোগফল ০ হলে তৃতীয় মূল',
    generate: (stage, rng) => {
      const r = pick([2, 3, 4, 5, -3], rng);
      const k = pick([2, 3, 4], rng);
      const b = -r;
      const c = -(k * k);
      const d = r * k * k;
      return buildSmartQuestion(
        73,
        'm204-t73-p2',
        1,
        'দুই মূলের যোগফল ০ ⇒ γ = -b/a',
        stage,
        `$x^3 ${b >= 0 ? `+ ${b}` : `- ${-b}`}x^2 - ${k * k}x ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0$ সমীকরণের দুটি মূলের যোগফল শূন্য হলে তৃতীয় মূলটি কত?`,
        `$${r}$`,
        [`$${-r}$`, `$${k}$`, `$${-k}$`, `$${r + 1}$`],
        '$0 + \\gamma = -\\frac{b}{a}$',
        `দুটি মূলের যোগফল শূন্য হওয়ায় তৃতীয় মূলটি সরাসরি $-\\frac{${b}}{1} = ${r}$!`,
        [`$\\alpha + \\beta = 0 \\implies 0 + \\gamma = ${r}$`, `$\\gamma = ${r}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t73-p3',
    label: 'Σ 1/(αβ) = b/d ডাইরেক্ট শর্টকাট',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([-4, -6, 4, 6], rng);
      const d = pick([1, 2, -2, 3], rng);
      const ans = `$${fmtFrac(b, d)}$`;
      return buildSmartQuestion(
        73,
        'm204-t73-p3',
        2,
        'Σ 1/(αβ) = b/d',
        stage,
        `$${a}x^3 ${b > 0 ? `+ ${b}` : `- ${-b}`}x^2 ${d > 0 ? `+ ${d}` : `- ${-d}`} = 0$ সমীকরণের মূলগুলো $\\alpha, \\beta, \\gamma$ হলে $\\frac{1}{\\alpha\\beta} + \\frac{1}{\\beta\\gamma} + \\frac{1}{\\gamma\\alpha}$ এর মান কত?`,
        ans,
        [
          `$${fmtFrac(-b, d)}$`,
          `$${fmtFrac(-b, a)}$`,
          `$${fmtFrac(d, b)}$`,
          '$0$',
        ],
        '$\\sum\\frac{1}{\\alpha\\beta} = \\frac{\\sum\\alpha}{\\alpha\\beta\\gamma} = \\frac{b}{d}$',
        `সরাসরি $\\frac{b}{d} = \\frac{${b}}{${d}} = ${fmtFrac(b, d)}$!`,
        [`$\\sum\\alpha = -\\frac{${b}}{${a}},\\; \\alpha\\beta\\gamma = -\\frac{${d}}{${a}}$`, `অনুপাত $= \\frac{${b}}{${d}} = ${fmtFrac(b, d)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t73-p4',
    label: 'Σα²β = (Σα)(Σαβ) - 3αβγ',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([-2, 3, -5], rng);
      const d = pick([1, -1, 2, -2], rng);
      // c = 0 => Σαβ = 0 => Σα²β = -3(-d/a) = 3d/a
      const ans = `$${fmtFrac(3 * d, a)}$`;
      return buildSmartQuestion(
        73,
        'm204-t73-p4',
        0,
        'Σα²β = -3αβγ (যখন c = 0)',
        stage,
        `$${a}x^3 ${b > 0 ? `+ ${b}` : `- ${-b}`}x^2 ${d > 0 ? `+ ${d}` : `- ${-d}`} = 0$ সমীকরণের মূলত্রয় $\\alpha, \\beta, \\gamma$ হলে $\\sum\\alpha^2\\beta$ এর মান কত?`,
        ans,
        [
          `$${fmtFrac(-3 * d, a)}$`,
          `$${fmtFrac(d, a)}$`,
          '$0$',
          `$${fmtFrac(b, a)}$`,
        ],
        '$\\sum\\alpha^2\\beta = (\\sum\\alpha)(\\sum\\alpha\\beta) - 3\\alpha\\beta\\gamma$',
        `$x$ পদ নেই তাই $\\sum\\alpha\\beta = 0$, আর $\\alpha\\beta\\gamma = -\\frac{${d}}{${a}}$, ফলে উত্তর $-3(-\\frac{${d}}{${a}}) = ${fmtFrac(3 * d, a)}$!`,
        [`$\\sum\\alpha\\beta = 0,\\; \\alpha\\beta\\gamma = ${fmtFrac(-d, a)}$`, `$\\sum\\alpha^2\\beta = 0 - 3(${fmtFrac(-d, a)}) = ${fmtFrac(3 * d, a)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t73-p5',
    label: 'AP মধ্যমূল -b/(3a) ও GP মধ্যমূলের ঘন -d/a',
    generate: (stage, rng) => {
      const isAp = pick([true, false], rng);
      const a = pick([1, 2], rng);
      if (isAp) {
        const mid = pick([2, 3, -2, -3], rng);
        const b = -3 * a * mid;
        return buildSmartQuestion(
          73,
          'm204-t73-p5',
          2,
          'AP মধ্যমূল = -b/(3a)',
          stage,
          `$${a === 1 ? '' : a}x^3 ${b > 0 ? `+ ${b}` : `- ${-b}`}x^2 + cx + d = 0$ সমীকরণের মূলগুলো সমান্তর প্রগমনে (AP) থাকলে এর মধ্যমূল কত?`,
          `$${mid}$`,
          [`$${-mid}$`, `$${3 * mid}$`, `$${mid + 1}$`],
          'AP মধ্যমূল $= -\\frac{b}{3a}$',
          `তিনটি মূলের যোগফল $3\\alpha = -\\frac{${b}}{${a}} \\implies \\alpha = ${mid}$!`,
          [`$3\\alpha = -\\frac{b}{a} = ${3 * mid}$`, `$\\alpha = ${mid}$`],
          rng
        );
      }
      const mid = pick([2, 3, -2], rng);
      const d = -a * mid * mid * mid;
      return buildSmartQuestion(
        73,
        'm204-t73-p5',
        2,
        'GP মধ্যমূল: α³ = -d/a',
        stage,
        `$${a === 1 ? '' : a}x^3 + bx^2 + cx ${d > 0 ? `+ ${d}` : `- ${-d}`} = 0$ সমীকরণের মূলগুলো গুণোত্তর প্রগমনে (GP) থাকলে বাস্তব মধ্যমূলটি কত?`,
        `$${mid}$`,
        [`$${-mid}$`, `$${mid * mid * mid}$`, `$${mid + 1}$`],
        'GP-তে $\\alpha^3 = -\\frac{d}{a}$',
        `$\\alpha^3 = -\\frac{${d}}{${a}} = ${mid * mid * mid} \\implies \\alpha = ${mid}$!`,
        [`$\\frac{\\alpha}{r} \\cdot \\alpha \\cdot \\alpha r = \\alpha^3 = ${mid * mid * mid}$`, `$\\alpha = ${mid}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t73-p6',
    label: 'ত্রিঘাতে Σα² = (Σα)² - 2Σαβ',
    generate: (stage, rng) => {
      const s1 = pick([4, 5, 6, 7], rng);
      const s2 = pick([3, 5, 8, -4], rng);
      const ans = s1 * s1 - 2 * s2;
      return buildSmartQuestion(
        73,
        'm204-t73-p6',
        0,
        'Σα² = (Σα)² - 2Σαβ',
        stage,
        `$x^3 - ${s1}x^2 ${s2 > 0 ? `+ ${s2}` : `- ${-s2}`}x + 5 = 0$ সমীকরণের মূলত্রয় $\\alpha, \\beta, \\gamma$ হলে $\\alpha^2 + \\beta^2 + \\gamma^2$ এর মান কত?`,
        `$${ans}$`,
        [`$${s1 * s1 + 2 * s2}$`, `$${s1 * s1 - s2}$`, `$${ans - 4}$`],
        '$\\sum\\alpha^2 = (\\sum\\alpha)^2 - 2\\sum\\alpha\\beta$',
        `$\\sum\\alpha = ${s1},\\; \\sum\\alpha\\beta = ${s2} \\implies ${s1 * s1} - 2(${s2}) = ${ans}$!`,
        [`$\\sum\\alpha = ${s1},\\; \\sum\\alpha\\beta = ${s2}$`, `$\\sum\\alpha^2 = ${s1 * s1} - (${2 * s2}) = ${ans}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 74 SMART PATTERNS (6): দুটি দ্বিঘাত সমীকরণের সাধারণ মূল
// =========================================================================
const T74_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t74-p1',
    label: 'উভয় মূল সাধারণ ⇒ সহগ সমানুপাতিক',
    generate: (stage, rng) => {
      const k = pick([2, 3, 4], rng);
      const a1 = pick([2, 3, 5], rng);
      const b1 = pick([3, 4, 5], rng);
      const c1 = pick([-2, -3, 4], rng);
      const b2 = k * b1;
      const c2 = k * c1;
      const ans = k * a1;
      return buildSmartQuestion(
        74,
        'm204-t74-p1',
        0,
        'উভয় মূল সাধারণ: a₁/a₂ = b₁/b₂ = c₁/c₂',
        stage,
        `$${quadStr(a1, b1, c1)} = 0$ এবং $px^2 + ${b2}x ${c2 > 0 ? `+ ${c2}` : `- ${-c2}`} = 0$ সমীকরণদ্বয়ের উভয় মূলই সাধারণ হলে $p$-এর মান কত?`,
        `$${ans}$`,
        [`$${a1 + k}$`, `$${ans + 2}$`, `$${-ans}$`],
        '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$',
        `২য় সমীকরণ ১মটির $${k}$ গুণ, তাই $p = ${k} \\times ${a1} = ${ans}$!`,
        [`$\\frac{p}{${a1}} = \\frac{${b2}}{${b1}} = ${k}$`, `$p = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t74-p2',
    label: 'বিয়োগ হ্যাক: x² - px + a = 0 ও x² - qx + 2a = 0',
    generate: (stage, rng) => {
      const p = pick([7, 9, 11, 13], rng);
      const d = pick([2, 3, 4], rng);
      const q = p + d;
      // Subtract: (q-p)x - a = 0 => a = d*x; sub into 1st: x^2 - px + dx = 0 => x(x - (p-d)) = 0 => x = 0, p-d => a = 0, d(p-d)
      const aNz = d * (p - d);
      return buildSmartQuestion(
        74,
        'm204-t74-p2',
        1,
        'বিয়োগ হ্যাক (a₁ = a₂ = 1)',
        stage,
        `$x^2 - ${p}x + a = 0$ এবং $x^2 - ${q}x + 2a = 0$ সমীকরণদ্বয়ের একটি সাধারণ মূল থাকলে $a$-এর মান কত?`,
        `$0, ${aNz}$`,
        [`$0, ${-aNz}$`, `$${d}, ${p - d}$`, `$1, ${aNz}$`],
        'বিয়োগ করে $a = dx$, ১ম সমীকরণে বসিয়ে $x(x - (p-d)) = 0$',
        `বিয়োগে $${d}x - a = 0 \\implies a = ${d}x$; ১ম সমীকরণে বসালে $x = 0, ${p - d} \\implies a = 0, ${aNz}$!`,
        [`বিয়োগ: $${d}x - a = 0 \\implies a = ${d}x$`, `$x^2 - ${p - d}x = 0 \\implies x = 0, ${p - d} \\implies a = 0, ${aNz}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t74-p3',
    label: 'সিমেট্রিক জোড়ার সাধারণ মূল ও শর্ত',
    generate: (stage, rng) => {
      const isPlus = pick([true, false], rng);
      const sign = isPlus ? '+' : '-';
      const root = isPlus ? 1 : -1;
      return buildSmartQuestion(
        74,
        'm204-t74-p3',
        2,
        'সিমেট্রিক জোড়া: সাধারণ মূল ±1',
        stage,
        `$x^2 ${sign} ax + b = 0$ এবং $x^2 ${sign} bx + a = 0$ ($a \\neq b$) সমীকরণদ্বয়ের সাধারণ মূলটি কত?`,
        `$${root}$`,
        [`$${-root}$`, '$0$', '$a + b$'],
        'বিয়োগ করলে $(a-b)(x \\mp 1) = 0$',
        `বিয়োগ করলেই সাধারণ মূল $x = ${root}$ পাওয়া যায় (আর শর্ত উভয় ক্ষেত্রেই $a + b + 1 = 0$)!`,
        [`বিয়োগ করে $(a-b)(x ${isPlus ? '-' : '+'} 1) = 0$`, `$a \\neq b \\implies x = ${root}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t74-p4',
    label: 'সিমেট্রিক জোড়ায় a + b-এর মান',
    generate: (stage, rng) => {
      const a = pick([2, 3, -4, 5], rng);
      const sign = pick(['+', '-'], rng);
      const b = -1 - a;
      return buildSmartQuestion(
        74,
        'm204-t74-p4',
        2,
        'সিমেট্রিক জোড়া শর্ত: a + b + 1 = 0',
        stage,
        `$x^2 ${sign} ${a > 0 ? a : `(${a})`}x + b = 0$ এবং $x^2 ${sign} bx ${a > 0 ? `+ ${a}` : `- ${-a}`} = 0$ ($b \\neq ${a}$) এর একটি সাধারণ মূল থাকলে $b$-এর মান কত?`,
        `$${b}$`,
        [`$${1 - a}$`, `$${-b}$`, `$${a - 1}$`],
        '$a + b + 1 = 0 \\implies b = -1 - a$',
        `উভয় চিহ্নেই শর্ত $a + b + 1 = 0$; তাই $b = -1 - (${a}) = ${b}$!`,
        ['সিমেট্রিক জোড়ার শর্ত $a + b + 1 = 0$', `$b = -1 - (${a}) = ${b}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t74-p5',
    label: 'একটি মূল সাধারণ দিয়ে ধ্রুবক k নির্ণয়',
    generate: (stage, rng) => {
      const r = pick([2, 3, -2], rng);
      const other1 = pick([1, 4, -1], rng);
      const rOther1 = other1 === r ? other1 + 2 : other1;
      const b1 = -(r + rOther1);
      const c1 = r * rOther1;
      const b2 = pick([1, 2, -3], rng);
      const k = -(r * r + b2 * r);
      return buildSmartQuestion(
        74,
        'm204-t74-p5',
        1,
        'সাধারণ মূল প্রতিস্থাপন',
        stage,
        `$${quadStr(1, b1, c1)} = 0$ এবং $x^2 ${b2 > 0 ? `+ ${b2}` : `- ${-b2}`}x + k = 0$ সমীকরণদ্বয়ের সাধারণ মূল $${r}$ হলে $k$-এর মান কত?`,
        `$${k}$`,
        [`$${-k === k ? k + 3 : -k}$`, `$${k + 2}$`, `$${k - 2}$`],
        'সাধারণ মূল $x = r$ ২য় সমীকরণে বসাও',
        `$x = ${r}$ ২য় সমীকরণে বসালে $${r * r} + (${b2 * r}) + k = 0 \\implies k = ${k}$!`,
        [`$(${r})^2 + (${b2})(${r}) + k = 0$`, `$k = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t74-p6',
    label: 'অপর মূলদ্বয়ের যোগফল (সাধারণ মূল বাদ দিয়ে)',
    generate: (stage, rng) => {
      const common = pick([1, 2, 3], rng);
      const alpha = pick([4, 5, 6], rng);
      const gamma = pick([-2, -1, 7], rng);
      const eq1 = quadStr(1, -(common + alpha), common * alpha);
      const eq2 = quadStr(1, -(common + gamma), common * gamma);
      const sum = alpha + gamma;
      return buildSmartQuestion(
        74,
        'm204-t74-p6',
        1,
        'সাধারণ মূল বাদ দিয়ে অপর মূলদ্বয়',
        stage,
        `$${eq1} = 0$ এর মূলদ্বয় $\\alpha, \\beta$ এবং $${eq2} = 0$ এর মূলদ্বয় $\\beta, \\gamma$ হলে $\\alpha + \\gamma$ এর মান কত?`,
        `$${sum}$`,
        [`$${sum + common}$`, `$${alpha - gamma}$`, `$${sum + 2}$`, `$${-sum}$`],
        'উৎপাদক করে সাধারণ মূল $\\beta$ বাদ দাও',
        `সাধারণ মূল $\\beta = ${common}$, ফলে $\\alpha = ${alpha}$ ও $\\gamma = ${gamma}$; যোগফল $${sum}$!`,
        [`মূলগুলো ($${common}, ${alpha}$) ও ($${common}, ${gamma}$)`, `$\\alpha + \\gamma = ${alpha} + (${gamma}) = ${sum}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 75 SMART PATTERNS (6): দ্বিঘাত রাশির সর্বোচ্চ ও সর্বনিম্ন মান
// =========================================================================
const T75_SMART: SmartPatternDef[] = [
  {
    id: 'm204-t75-p1',
    label: 'x² + bx + c এর সর্বনিম্ন মান',
    generate: (stage, rng) => {
      const b = pick([-4, -6, 4, 6, -3, 5], rng);
      const c = pick([3, 5, 7, 10, 12], rng);
      const ans = `$${fmtFrac(4 * c - b * b, 4)}$`;
      return buildSmartQuestion(
        75,
        'm204-t75-p1',
        0,
        'সর্বনিম্ন মান c - b²/(4a)',
        stage,
        `$x$ বাস্তব হলে $${quadStr(1, b, c)}$ রাশিটির ক্ষুদ্রতম মান কোনটি?`,
        ans,
        [
          `$${fmtFrac(4 * c + b * b, 4)}$`,
          `$${c}$`,
          `$${fmtFrac(-b, 2)}$`,
          `$${fmtFrac(4 * c - b * b, 2)}$`,
        ],
        '$f_{\\min} = c - \\frac{b^2}{4a}$',
        `$${c} - \\frac{${b * b}}{4} = ${fmtFrac(4 * c - b * b, 4)}$!`,
        [`$a = 1,\\; b = ${b},\\; c = ${c}$`, `$f_{\\min} = ${c} - \\frac{${b * b}}{4} = ${fmtFrac(4 * c - b * b, 4)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t75-p2',
    label: 'c + bx - x² এর সর্বোচ্চ মান (a = -1)',
    generate: (stage, rng) => {
      const b = pick([2, 3, 4, -4, 5], rng);
      const c = pick([3, 5, 7, 8], rng);
      const ans = `$${fmtFrac(4 * c + b * b, 4)}$`;
      const expr = `${c} ${b > 0 ? `+ ${b}x` : `- ${-b}x`} - x^2`;
      return buildSmartQuestion(
        75,
        'm204-t75-p2',
        2,
        'সর্বোচ্চ মান c + b²/(4|a|)',
        stage,
        `$x$ বাস্তব হলে $${expr}$ রাশিটির সর্বোচ্চ মান কোনটি?`,
        ans,
        [
          `$${fmtFrac(4 * c - b * b, 4)}$`,
          `$${c}$`,
          `$${fmtFrac(b, 2)}$`,
          `$${fmtFrac(4 * c + b * b, 2)}$`,
        ],
        '$f_{\\max} = c - \\frac{b^2}{4(-1)} = c + \\frac{b^2}{4}$',
        `$a = -1$ বলে মাইনাসে মাইনাসে প্লাস: $${c} + \\frac{${b * b}}{4} = ${fmtFrac(4 * c + b * b, 4)}$!`,
        [`$a = -1,\\; b = ${b},\\; c = ${c}$`, `$f_{\\max} = ${c} + \\frac{${b * b}}{4} = ${fmtFrac(4 * c + b * b, 4)}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t75-p3',
    label: 'ax² + bx + c (a > 1) সর্বনিম্ন মান',
    generate: (stage, rng) => {
      const a = pick([2, 3, 4], rng);
      const h = pick([1, 2, -1, -2], rng);
      const b = -2 * a * h;
      const k = pick([5, 7, 11, 15], rng);
      const c = a * h * h + k;
      return buildSmartQuestion(
        75,
        'm204-t75-p3',
        0,
        'সর্বনিম্ন মান c - b²/(4a)',
        stage,
        `$y = ${quadStr(a, b, c)}$ হলে $y$-এর সর্বনিম্ন মান কত?`,
        `$${k}$`,
        [`$${c}$`, `$${h}$`, `$${k + a * h * h * 2}$`, `$${k - 2}$`],
        '$y_{\\min} = c - \\frac{b^2}{4a}$',
        `$${c} - \\frac{(${b})^2}{${4 * a}} = ${c} - ${a * h * h} = ${k}$!`,
        [`$a=${a},\\; b=${b},\\; c=${c}$`, `$y_{\\min} = ${c} - ${a * h * h} = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t75-p4',
    label: 'চরম মানের বিন্দু x = -b/(2a)',
    generate: (stage, rng) => {
      const a = pick([1, 2, -1, -2, 3], rng);
      const x0 = pick([2, 3, -2, -3, 4], rng);
      const b = -2 * a * x0;
      const c = pick([5, 7, -3], rng);
      const kind = a > 0 ? 'সর্বনিম্ন' : 'সর্বোচ্চ';
      return buildSmartQuestion(
        75,
        'm204-t75-p4',
        1,
        'চরম মানের বিন্দু x = -b/(2a)',
        stage,
        `$x$-এর কোন মানের জন্য $${quadStr(a, b, c)}$ এর ${kind} মান পাওয়া যাবে?`,
        `$${x0}$`,
        [`$${-x0}$`, `$${2 * x0}$`, `$${c}$`, `$${x0 + 1}$`],
        '$x = -\\frac{b}{2a}$',
        `চরম মান নয়, $x$-এর মান চেয়েছে: $x = -\\frac{${b}}{${2 * a}} = ${x0}$!`,
        [`$f\'(x) = ${2 * a}x ${b > 0 ? `+ ${b}` : `- ${-b}`} = 0$`, `$x = ${x0}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t75-p5',
    label: 'পূর্ণবর্গ রূপ a(x-h)² + k এর চরম বিন্দু বা মান',
    generate: (stage, rng) => {
      const h = pick([2, 3, 4, -2, -3], rng);
      const k = pick([5, 6, 7, 9], rng);
      const askX = pick([true, false], rng);
      const inner = h > 0 ? `(x - ${h})^2` : `(x + ${-h})^2`;
      if (askX) {
        return buildSmartQuestion(
          75,
          'm204-t75-p5',
          1,
          'পূর্ণবর্গ রূপে x-এর মান',
          stage,
          `$f(x) = ${inner} + ${k}$ ফাংশনটির ক্ষুদ্রতম মানের জন্য $x$-এর মান কত?`,
          `$${h}$`,
          [`$${k}$`, `$${-h}$`, `$${h + k}$`],
          '$(x - h)^2 = 0 \\implies x = h$',
          `ক্ষুদ্রতম মান $${k}$ নয় — $x$-এর মান চেয়েছে, যা $${h}$!`,
          [`$${inner} \\ge 0$ ন্যূনতম হয় $0$ হলে`, `$x = ${h}$`],
          rng
        );
      }
      return buildSmartQuestion(
        75,
        'm204-t75-p5',
        1,
        'পূর্ণবর্গ রূপে ক্ষুদ্রতম মান',
        stage,
        `$f(x) = 2${inner} + ${k}$ ফাংশনটির ক্ষুদ্রতম মান কত?`,
        `$${k}$`,
        [`$${h}$`, `$${k + 2}$`, `$${2 * k}$`],
        '$a(x-h)^2 + k \\ge k$',
        `বর্গপদ শূন্য হলেই ক্ষুদ্রতম মান সরাসরি $${k}$!`,
        [`$2${inner} \\ge 0$`, `ক্ষুদ্রতম মান $= 0 + ${k} = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm204-t75-p6',
    label: 'প্রতীকী রাশি -4x² + 4ax + b² ধরন',
    generate: (stage, rng) => {
      const m = pick([1, 2, 3, 4], rng);
      const lead = m * m;
      const mid = 2 * m * m;
      return buildSmartQuestion(
        75,
        'm204-t75-p6',
        0,
        'প্রতীকী সর্বোচ্চ মান C - B²/(4A)',
        stage,
        `$x$ বাস্তব হলে $-${lead}x^2 + ${mid}ax + b^2$ এর সর্বোচ্চ মান কোনটি?`,
        `$${lead === 1 ? '' : lead}a^2 + b^2$`,
        [
          `$${lead === 1 ? '' : lead}a^2 - b^2$`,
          `$a^2 + ${lead + 1}b^2$`,
          `$2a^2 + b^2$`,
        ],
        '$C - \\frac{B^2}{4A}$',
        `$b^2 - \\frac{(${mid}a)^2}{4(-${lead})} = b^2 + ${lead === 1 ? '' : lead}a^2$!`,
        [`$A = -${lead},\\; B = ${mid}a,\\; C = b^2$`, `$b^2 + \\frac{${mid * mid}a^2}{${4 * lead}} = ${lead === 1 ? '' : lead}a^2 + b^2$`],
        rng
      );
    },
  },
];

export const P2_CH04_POLYNOMIAL_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  69: T69_SMART,
  70: T70_SMART,
  71: T71_SMART,
  72: T72_SMART,
  73: T73_SMART,
  74: T74_SMART,
  75: T75_SMART,
};
