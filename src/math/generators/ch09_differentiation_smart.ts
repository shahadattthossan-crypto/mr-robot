import type { GeneratedQuestion, SmartPatternDef, SmartStage } from '../types';

function pick<T>(arr: readonly T[], rng: () => number = Math.random): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function fmtFrac(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (num === 0) return '0';
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  return n < 0 ? `-\\frac{${Math.abs(n)}}{${d}}` : `\\frac{${n}}{${d}}`;
}

function shuffleWithCorrect(
  correct: string,
  wrongs: string[],
  rng: () => number = Math.random
): { options: string[]; correctIndex: number } {
  const uniqueWrongs: string[] = [];
  const seen = new Set<string>([correct.trim()]);
  for (const w of wrongs) {
    const trimmed = w.trim();
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }
  let fallback = 1;
  while (uniqueWrongs.length < 3) {
    const candidate = `$${fallback * 7 + 3}$`;
    if (!seen.has(candidate)) {
      seen.add(candidate);
      uniqueWrongs.push(candidate);
    }
    fallback++;
  }
  const items = [
    { text: correct, isCorrect: true },
    ...uniqueWrongs.map((text) => ({ text, isCorrect: false })),
  ];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return {
    options: items.map((it) => it.text),
    correctIndex: items.findIndex((it) => it.isCorrect),
  };
}

interface LocalPattern {
  patternId: string;
  patternLabel: string;
  generate: (rng: () => number, stage: SmartStage) => GeneratedQuestion;
}

function toSmartDefs(list: readonly LocalPattern[]): readonly SmartPatternDef[] {
  return list.map((p) => ({
    id: p.patternId,
    label: p.patternLabel,
    generate: (stage: SmartStage, rng: () => number = Math.random) => p.generate(rng, stage),
  }));
}

function makeSmart(
  typeId: number,
  patternId: string,
  patternLabel: string,
  prompt: string,
  correct: string,
  wrongs: string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: () => number,
  stage: SmartStage = 'core'
): GeneratedQuestion {
  const { options, correctIndex } = shuffleWithCorrect(correct, wrongs, rng);
  return {
    signature: `sm-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    formulaIndex: 1,
    formulaLabel: patternLabel,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 17: লিমিট ১ (6 Smart Patterns)
// =========================================================================
const T17_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t17-p1',
    patternLabel: 'cos(ax) - cos(bx) / x^2 হ্যাক',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [
        [2, 3],
        [1, 3],
        [2, 4],
        [3, 5],
        [1, 5],
        [2, 5],
        [3, 4],
      ];
      const [a, b] = pick(pairs, rng);
      const num = b * b - a * a;
      const ans = `$${fmtFrac(num, 2)}$`;
      const wrongs = [
        `$${fmtFrac(a * a - b * b, 2)}$`,
        `$${fmtFrac(b - a, 2)}$`,
        `$${num}$`,
        `$${fmtFrac(b + a, 2)}$`,
      ];
      return makeSmart(
        17,
        'm9-t17-p1',
        'cos(ax)-cos(bx) হ্যাক',
        `$\\lim_{x \\to 0} \\frac{\\cos ${a === 1 ? '' : a}x - \\cos ${b}x}{x^2}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{\\cos ax - \\cos bx}{x^2} = \\frac{b^2 - a^2}{2}$',
        'বর্গের বিয়োগফলকে ২ দিয়ে ভাগ করলেই ৩ সেকেন্ডে উত্তর।',
        [
          `$a = ${a},\\; b = ${b}$`,
          `$\\frac{${b}^2 - ${a}^2}{2} = \\frac{${b * b} - ${a * a}}{2} = ${fmtFrac(num, 2)}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t17-p2',
    patternLabel: 'sin/tan^-1 সহগ অনুপাত',
    generate: (rng, stage) => {
      const cases = [
        { a: 2, b: 3, expr: '\\frac{\\sin 2x}{\\tan^{-1}(3x)}' },
        { a: 1, b: 4, expr: '\\frac{\\sin x}{\\tan^{-1}(4x)}' },
        { a: 5, b: 2, expr: '\\frac{\\tan^{-1}(5x)}{\\sin 2x}' },
        { a: 3, b: 1, expr: '\\frac{\\tan^{-1}(3x)}{x}' },
        { a: 4, b: 5, expr: '\\frac{\\tan 4x}{\\sin 5x}' },
        { a: 6, b: 1, expr: '\\frac{\\tan^{-1}(6x)}{x}' },
      ];
      const c = pick(cases, rng);
      const ans = `$${fmtFrac(c.a, c.b)}$`;
      const wrongs = [
        `$${fmtFrac(c.b, c.a)}$`,
        `$${c.a + c.b}$`,
        '$0$',
        `$-${fmtFrac(c.a, c.b)}$`,
      ];
      return makeSmart(
        17,
        'm9-t17-p2',
        'সহগ-অনুপাত শর্টকাট',
        `$\\lim_{x \\to 0} ${c.expr}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{\\sin ax}{x} = \\lim_{x\\to 0}\\frac{\\tan^{-1} ax}{x} = a$',
        'অতিক্ষুদ্র $x$-এ $\\sin ax, \\tan ax, \\tan^{-1}ax$ সবাই $ax$-এ রূপান্তর হয়।',
        [`সরাসরি সহগ অনুপাত $= \\frac{${c.a}}{${c.b}} = ${fmtFrac(c.a, c.b)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t17-p3',
    patternLabel: 'রুট বিয়োগ লিমিট হ্যাক',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [
        [2, 3],
        [1, 3],
        [4, 2],
        [5, 3],
        [3, 1],
        [1, 5],
      ];
      const [a, b] = pick(pairs, rng);
      const ans = `$${fmtFrac(a + b, 2)}$`;
      const wrongs = [
        `$${a + b}$`,
        `$${fmtFrac(Math.abs(a - b) || 1, 2)}$`,
        `$${fmtFrac(-(a + b), 2)}$`,
        `$${a * b}$`,
      ];
      return makeSmart(
        17,
        'm9-t17-p3',
        'রুট বিয়োগ শর্টকাট',
        `$\\lim_{x \\to 0} \\frac{\\sqrt{1 + ${a === 1 ? '' : a}x} - \\sqrt{1 - ${b === 1 ? '' : b}x}}{x}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{\\sqrt{1+ax}-\\sqrt{1-bx}}{x} = \\frac{a+b}{2}$',
        'রুটের ভেতরের দুই সহগ যোগ করে ২ দিয়ে ভাগ দাও।',
        [`$\\frac{${a} + ${b}}{2} = ${fmtFrac(a + b, 2)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t17-p4',
    patternLabel: '(cos ax - cos bx)/(cos cx - cos dx)',
    generate: (rng, stage) => {
      const sets = [
        { a: 7, b: 9, c: 3, d: 5 }, // 32/16 = 2
        { a: 5, b: 7, c: 1, d: 3 }, // 24/8 = 3
        { a: 3, b: 5, c: 1, d: 3 }, // 16/8 = 2
        { a: 1, b: 5, c: 1, d: 3 }, // 24/8 = 3
        { a: 2, b: 4, c: 1, d: 2 }, // 12/3 = 4
      ];
      const s = pick(sets, rng);
      const num = s.b * s.b - s.a * s.a;
      const den = s.d * s.d - s.c * s.c;
      const ans = `$${fmtFrac(num, den)}$`;
      const wrongs = [
        `$${fmtFrac(den, num)}$`,
        `$${fmtFrac(s.b - s.a, s.d - s.c)}$`,
        `$${num / den + 1}$`,
        '$0$',
      ];
      return makeSmart(
        17,
        'm9-t17-p4',
        'কস-বিয়োগ অনুপাত',
        `$\\lim_{x \\to 0} \\frac{\\cos ${s.a === 1 ? '' : s.a}x - \\cos ${s.b}x}{\\cos ${s.c === 1 ? '' : s.c}x - \\cos ${s.d}x}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{\\cos ax - \\cos bx}{\\cos cx - \\cos dx} = \\frac{b^2-a^2}{d^2-c^2}$',
        'উভয়পক্ষে $\\frac{1}{2}$ কেটে গিয়ে সরাসরি বর্গের পার্থক্যের অনুপাত থাকে।',
        [`$\\frac{${s.b}^2 - ${s.a}^2}{${s.d}^2 - ${s.c}^2} = \\frac{${num}}{${den}} = ${fmtFrac(num, den)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t17-p5',
    patternLabel: 'বীজগাণিতিক 0/0 L\'Hôpital',
    generate: (rng, stage) => {
      const sets = [
        { a: 3, r2: 2 }, // (x^2-9)/(x^2-5x+6) -> 6/(6-5)=6
        { a: 4, r2: 2 }, // (x^2-16)/(x^2-6x+8) -> 8/2 = 4
        { a: 5, r2: 3 }, // (x^2-25)/(x^2-8x+15) -> 10/2 = 5
        { a: 2, r2: 5 }, // (x^2-4)/(x^2-7x+10) -> 4/(-3) = -4/3
        { a: 3, r2: 5 }, // (x^2-9)/(x^2-8x+15) -> 6/(-2) = -3
      ];
      const s = pick(sets, rng);
      const b = s.a + s.r2;
      const c = s.a * s.r2;
      const num = 2 * s.a;
      const den = s.a - s.r2;
      const ans = `$${fmtFrac(num, den)}$`;
      const wrongs = [
        `$${fmtFrac(-num, den)}$`,
        `$${fmtFrac(s.a, den)}$`,
        '$0$',
        `$${s.a + s.r2}$`,
      ];
      return makeSmart(
        17,
        'm9-t17-p5',
        'বীজগাণিতিক L\'Hôpital',
        `$\\lim_{x \\to ${s.a}} \\frac{x^2 - ${s.a * s.a}}{x^2 - ${b}x + ${c}}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$\\frac{0}{0}$ আকারে L\'Hôpital: লব ও হর অন্তরীকরণ করে $x$-এর মান বসাও',
        'উৎপাদক করার চেয়ে ১ সেকেন্ডে অন্তরীকরণ করে $x$ বসানো দ্রুত।',
        [
          `$\\lim_{x\\to ${s.a}} \\frac{2x}{2x - ${b}} = \\frac{${2 * s.a}}{${2 * s.a} - ${b}} = ${fmtFrac(num, den)}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t17-p6',
    patternLabel: '2^x sin(a/2^x) লিমিট',
    generate: (rng, stage) => {
      const k = pick([2, 3, 5, 7], rng);
      const a = pick(['a', 'y', '3', '5', 'k'], rng);
      const ans = `$${a}$`;
      const wrongs = [`$${k}$`, '$0$', '$1$', '$\\infty$'].filter((w) => w !== ans);
      if (wrongs.length < 3) wrongs.push(`$${k}^2$`);
      return makeSmart(
        17,
        'm9-t17-p6',
        'অসীম সাইন লিমিট',
        `$\\lim_{x \\to \\infty} ${k}^x \\sin\\!\\left(\\frac{${a}}{${k}^x}\\right)$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{\\theta\\to 0}\\frac{\\sin\\theta}{\\theta} = 1$',
        '$\\theta = \\frac{' + a + '}{' + k + '^x} \\to 0$ ধরলেই ' + `$${k}^x$` + ' কেটে সরাসরি ' + `$${a}$` + ' থাকে।',
        [
          `$\\lim_{x\\to\\infty} ${a} \\cdot \\frac{\\sin(${a}/${k}^x)}{${a}/${k}^x} = ${a} \\cdot 1 = ${a}$`,
        ],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 18: লিমিট ২ (6 Smart Patterns)
// =========================================================================
const T18_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t18-p1',
    patternLabel: '(1 + ax)^((bx+c)/x) = e^(ac)',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([1, 2, 3], rng);
      const c = pick([2, 3, 4], rng);
      const prod = a * c;
      const ans = `$e^{${prod}}$`;
      const wrongs = [`$e^{${a * b}}$`, `$e^{${a + c}}$`, `$e^{${b * c}}$`, `$e^{${prod + a}}$`];
      return makeSmart(
        18,
        'm9-t18-p1',
        '1^infinity পাওয়ার-গুণ',
        `$\\lim_{x \\to 0} (1 + ${a}x)^{\\frac{${b === 1 ? '' : b}x + ${c}}{x}}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}(1+ax)^{\\frac{bx+c}{x}} = e^{ac}$',
        '$\\frac{bx}{x}=b$ অংশের মান $1^b=1$; শুধু $a \\times c$ বসবে $e$-এর ঘাতে!',
        [`$a = ${a},\\; c = ${c} \\implies e^{${a}\\times ${c}} = e^{${prod}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t18-p2',
    patternLabel: '(a^x - b^x)/x = ln(a/b)',
    generate: (rng, stage) => {
      const pairs: [number, number, number][] = [
        [8, 2, 4],
        [9, 3, 3],
        [12, 3, 4],
        [15, 5, 3],
        [10, 2, 5],
        [18, 3, 6],
      ];
      const [a, b, q] = pick(pairs, rng);
      const ans = `$\\ln ${q}$`;
      const wrongs = [`$\\ln ${a - b}$`, `$\\ln ${a * b}$`, `$\\ln ${b}$`, '$1$'];
      return makeSmart(
        18,
        'm9-t18-p2',
        '(a^x - b^x)/x হ্যাক',
        `$\\lim_{x \\to 0} \\frac{${a}^x - ${b}^x}{x}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{a^x - b^x}{x} = \\ln\\!\\left(\\frac{a}{b}\\right)$',
        'লবের ভিত্তি দুটোর অনুপাতের $\\ln$ নিলেই ২ সেকেন্ডে উত্তর।',
        [`$\\ln ${a} - \\ln ${b} = \\ln\\!\\left(\\frac{${a}}{${b}}\\right) = \\ln ${q}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t18-p3',
    patternLabel: '(e^(ax) + e^(-ax) - 2)/x^2 = a^2',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const ans = `$${a * a}$`;
      const wrongs = [`$${2 * a * a}$`, `$${a}$`, `$${2 * a}$`, '$0$'];
      return makeSmart(
        18,
        'm9-t18-p3',
        'দ্বৈত সূচক বর্গ হ্যাক',
        `$\\lim_{x \\to 0} \\frac{e^{${a}x} + e^{-${a}x} - 2}{x^2}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to 0}\\frac{e^{ax}+e^{-ax}-2}{x^2} = a^2$',
        'দুইবার L\'Hôpital করলে $\\frac{a^2(1+1)}{2} = a^2$ সরাসরি আসে।',
        [`$a = ${a} \\implies \\text{উত্তর} = ${a}^2 = ${a * a}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t18-p4',
    patternLabel: 'x -> infinity বহুপদী সর্বোচ্চ ঘাত',
    generate: (rng, stage) => {
      const p = pick([2, 3, -1, 4, -2, 5], rng);
      const q = pick([3, 5, 7, 2], rng);
      const k1 = pick([1, 4, 7], rng);
      const k2 = pick([2, 5, 6], rng);
      const ans = `$${fmtFrac(p, q)}$`;
      const wrongs = [
        `$${fmtFrac(k1, k2)}$`,
        `$${fmtFrac(-p, q)}$`,
        `$${fmtFrac(q, p)}$`,
        '$0$',
      ];
      return makeSmart(
        18,
        'm9-t18-p4',
        'অসীম সর্বোচ্চ ঘাত হ্যাক',
        `$\\lim_{x \\to \\infty} \\frac{${k1} + 3x ${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x^2}{${k2} + 2x + ${q}x^2}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to\\infty}\\frac{px^n+\\dots}{qx^n+\\dots} = \\frac{p}{q}$',
        'লব ও হরের সর্বোচ্চ ঘাত $x^2$-এর সহগ দুটো ভাগ করো।',
        [`$x^2$-এর সহগ অনুপাত $= \\frac{${p}}{${q}} = ${fmtFrac(p, q)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t18-p5',
    patternLabel: 'ln(ax+b) - ln(cx+d) অসীম লিমিট',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [
        [2, 1],
        [3, 1],
        [4, 2],
        [6, 2],
        [5, 1],
        [8, 2],
      ];
      const [a, c] = pick(pairs, rng);
      const ratio = a / c;
      const ans = `$\\ln ${ratio}$`;
      const wrongs = [`$-\\ln ${ratio}$`, `$${ratio}$`, '$0$', `$\\ln ${a + c}$`];
      return makeSmart(
        18,
        'm9-t18-p5',
        'লগ বিয়োগ অসীম লিমিট',
        `$\\lim_{x \\to \\infty} \\{\\ln(${a}x - 1) - \\ln(${c === 1 ? '' : c}x + 5)\\}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\lim_{x\\to\\infty}\\{\\ln(ax+b)-\\ln(cx+d)\\} = \\ln\\!\\left(\\frac{a}{c}\\right)$',
        'লগের বিয়োগকে ভাগ বানিয়ে $x$-এর সহগ অনুপাত নাও।',
        [`$\\lim_{x\\to\\infty}\\ln\\!\\left(\\frac{${a}x-1}{${c === 1 ? '' : c}x+5}\\right) = \\ln\\!\\left(\\frac{${a}}{${c}}\\right) = \\ln ${ratio}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t18-p6',
    patternLabel: '(1 - e^(-ax))/ln(1+bx) শর্টকাট',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([1, 2, 3], rng);
      const ans = `$${fmtFrac(a, b)}$`;
      const wrongs = [
        `$${fmtFrac(-a, b)}$`,
        `$${fmtFrac(b, a)}$`,
        '$0$',
        `$${a + b}$`,
      ];
      return makeSmart(
        18,
        'm9-t18-p6',
        'সূচক-লগ মিশ্র লিমিট',
        `$\\lim_{x \\to 0} \\frac{1 - e^{-${a}x}}{\\ln(1 + ${b === 1 ? '' : b}x)}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$1 - e^{-ax} \\approx ax,\\; \\ln(1+bx) \\approx bx \\implies \\frac{a}{b}$',
        'লব $\\to ax$ এবং হর $\\to bx$; সরাসরি সহগ ভাগ করো।',
        [`L'Hôpital বা আসন্ন মান: $\\frac{${a}x}{${b === 1 ? '' : b}x} = ${fmtFrac(a, b)}$`],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 19: চেইন রুল, লগ-সূচক ও ত্রিকোণমিতিক অন্তরজ (6 Smart Patterns)
// =========================================================================
const T19_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t19-p1',
    patternLabel: 'sin^2(k ln x) ও cos^2(k ln x) চেইন',
    generate: (rng, stage) => {
      const k = pick([1, 2, 3, 4], rng);
      const isCos = pick([true, false], rng);
      const fn = isCos ? '\\cos^2' : '\\sin^2';
      const sign = isCos ? '-' : '';
      const coeff = k === 1 ? '' : `${k}`;
      const ans = `$${sign}\\frac{${coeff}\\sin(${2 * k}\\ln x)}{x}$`;
      const wrongs = [
        `$${isCos ? '' : '-'}\\frac{${coeff}\\sin(${2 * k}\\ln x)}{x}$`,
        `$${sign}\\frac{${2 * k}\\cos(${k === 1 ? '' : k}\\ln x)}{x}$`,
        `$${sign}\\frac{\\sin(${2 * k}\\ln x)}{${2 * k}}$`,
        `$${sign}${2 * k}\\sin(${2 * k}\\ln x)$`,
      ];
      return makeSmart(
        19,
        'm9-t19-p1',
        'sin^2 / cos^2 চেইন হ্যাক',
        `$\\frac{d}{dx}\\left(${fn}(${k === 1 ? '' : k}\\ln x)\\right)$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$(\\sin^2 u)\' = u\'\\sin 2u,\\; (\\cos^2 u)\' = -u\'\\sin 2u$',
        `$u = ${k === 1 ? '' : k}\\ln x \\implies u' = \\frac{${k}}{x}$ এবং $2u = ${2 * k}\\ln x$।`,
        [
          `বাইরের অন্তরজ $= ${sign}\\sin(${2 * k}\\ln x)$`,
          `ভেতরের $u' = \\frac{${k}}{x}$ গুণ করে পাই ${ans}`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t19-p2',
    patternLabel: 'রৈখিক ভগ্নাংশ (ax+b)/(cx+d) নির্ণায়ক হ্যাক',
    generate: (rng, stage) => {
      const cases = [
        { a: 1, b: 1, c: -1, d: 1, expr: '\\frac{1+x}{1-x}', den: '(1-x)^2', num: 2 },
        { a: 1, b: -1, c: 1, d: 1, expr: '\\frac{x-1}{x+1}', den: '(x+1)^2', num: 2 },
        { a: 2, b: 1, c: 1, d: 3, expr: '\\frac{2x+1}{x+3}', den: '(x+3)^2', num: 5 },
        { a: 3, b: -1, c: 1, d: 2, expr: '\\frac{3x-1}{x+2}', den: '(x+2)^2', num: 7 },
        { a: 1, b: 2, c: 2, d: 1, expr: '\\frac{x+2}{2x+1}', den: '(2x+1)^2', num: -3 },
      ];
      const cs = pick(cases, rng);
      const ans = cs.num < 0 ? `$-\\frac{${Math.abs(cs.num)}}{${cs.den}}$` : `$\\frac{${cs.num}}{${cs.den}}$`;
      const wrongs = [
        cs.num < 0 ? `$\\frac{${Math.abs(cs.num)}}{${cs.den}}$` : `$-\\frac{${cs.num}}{${cs.den}}$`,
        `$\\frac{${Math.abs(cs.num) + 2}}{${cs.den}}$`,
        `$\\frac{${Math.abs(cs.num)}x}{${cs.den}}$`,
      ];
      return makeSmart(
        19,
        'm9-t19-p2',
        'রৈখিক ভগ্নাংশ নির্ণায়ক হ্যাক',
        `$y = ${cs.expr}$ হলে $\\frac{dy}{dx}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$\\frac{d}{dx}\\left(\\frac{ax+b}{cx+d}\\right) = \\frac{ad-bc}{(cx+d)^2}$',
        'উপরে শুধু নির্ণায়ক $ad-bc$ আর নিচে হরের বর্গ বসাও।',
        [`$ad - bc = (${cs.a})(${cs.d}) - (${cs.b})(${cs.c}) = ${cs.num}$`, `অতএব $\\frac{dy}{dx} = ${ans.slice(1, -1)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t19-p3',
    patternLabel: 'ln(ax^n) ও log_x(a^k) অন্তরজ',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4, 5, 7], rng);
      const isLogX = pick([true, false], rng);
      if (!isLogX) {
        const ans = `$\\frac{${k}}{x}$`;
        const wrongs = [`$\\frac{1}{ax^{${k}}}$`, `$\\frac{${k}a}{x}$`, `$\\frac{a}{x^{${k}}}$`];
        return makeSmart(
          19,
          'm9-t19-p3',
          'ln(ax^k) অন্তরজ',
          `$\\frac{d}{dx}\\left(\\ln(ax^{${k}})\\right)$ এর মান কোনটি?`,
          ans,
          wrongs,
          '$\\ln(ax^k) = \\ln a + k\\ln x \\implies \\frac{d}{dx} = \\frac{k}{x}$',
          'গুণ থাকা ধ্রুবক $a$ লগ ভাঙলেই শূন্য হয়ে যায়!',
          [`$\\frac{d}{dx}(\\ln a + ${k}\\ln x) = 0 + \\frac{${k}}{x} = \\frac{${k}}{x}$`],
          rng,
          stage
        );
      }
      const ans = `$\\frac{-${k}\\ln a}{x(\\ln x)^2}$`;
      const wrongs = [
        `$\\frac{${k}\\ln a}{x(\\ln x)^2}$`,
        `$\\frac{-${k}\\ln a}{x\\ln x}$`,
        `$${k}x\\ln a$`,
      ];
      return makeSmart(
        19,
        'm9-t19-p3',
        'log_x(a^k) অন্তরজ',
        `$y = \\log_x a^{${k}}$ হলে $\\frac{dy}{dx}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\log_x a^k = \\frac{k\\ln a}{\\ln x} \\implies \\frac{dy}{dx} = \\frac{-k\\ln a}{x(\\ln x)^2}$',
        'ভিত্তি পরিবর্তন করে $\\frac{1}{\\ln x}$-কে অন্তরীকরণ করো।',
        [`$y = \\frac{${k}\\ln a}{\\ln x}$`, `$\\frac{dy}{dx} = ${k}\\ln a \\cdot \\frac{-1}{(\\ln x)^2}\\cdot\\frac{1}{x} = \\frac{-${k}\\ln a}{x(\\ln x)^2}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t19-p4',
    patternLabel: 'ডাবল রুট ও e^(x^n) চেইন',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4, 5], rng);
      const ans = `$${k}x^{${k - 1}}e^{x^{${k}}}$`;
      const wrongs = [
        `$${k}xe^{${k}x}$`,
        `$x^{${k}}e^{x^{${k}}}$`,
        `$${k}x^{${k}}e^{x^{${k - 1}}}$`,
      ];
      return makeSmart(
        19,
        'm9-t19-p4',
        'e^(x^k) চেইন রুল',
        `$x$-এর সাপেক্ষে $e^{x^{${k}}}$-এর অন্তরজ কোনটি?`,
        ans,
        wrongs,
        '$\\frac{d}{dx}(e^u) = u\'e^u$',
        'ঘাতের অন্তরজ সামনে গুণ হয়ে $e^u$ অপরিবর্তিত থাকে।',
        [`$u = x^{${k}} \\implies u' = ${k}x^{${k - 1}}$`, `উত্তর $= ${k}x^{${k - 1}}e^{x^{${k}}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t19-p5',
    patternLabel: 'ডিগ্রি কোণ ও ln(trig) অন্তরজ',
    generate: (rng, stage) => {
      const cases = [
        { expr: '\\ln(\\cos x^\\circ)', ans: '$-\\frac{\\pi}{180}\\tan x^\\circ$', w: ['$\\frac{\\pi}{180}\\tan x^\\circ$', '$-\\tan x^\\circ$', '$\\cot x^\\circ$'] },
        { expr: '\\ln(\\sin x^\\circ)', ans: '$\\frac{\\pi}{180}\\cot x^\\circ$', w: ['$-\\frac{\\pi}{180}\\cot x^\\circ$', '$\\cot x^\\circ$', '$\\frac{\\pi}{180}\\tan x^\\circ$'] },
        { expr: '\\ln(\\sec x^\\circ)', ans: '$\\frac{\\pi}{180}\\tan x^\\circ$', w: ['$-\\frac{\\pi}{180}\\tan x^\\circ$', '$\\tan x^\\circ$', '$\\frac{\\pi}{180}\\sec x^\\circ$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        19,
        'm9-t19-p5',
        'ডিগ্রি কোণের অন্তরজ',
        `$y = ${c.expr}$ হলে $\\frac{dy}{dx}$ এর মান কত?`,
        c.ans,
        c.w,
        '$x^\\circ = \\frac{\\pi x}{180} \\implies$ অন্তরজে সামনে $\\frac{\\pi}{180}$ গুণ হয়',
        'ডিগ্রি থেকে রেডিয়ানে নিলেই চেইন রুলে $\\frac{\\pi}{180}$ বের হয়ে আসে।',
        [`$x^\\circ = \\frac{\\pi x}{180}$ বসিয়ে $\\frac{u'}{u}$ প্রয়োগ করে পাই ${c.ans}`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t19-p6',
    patternLabel: 'চলক-ম্যাচ ফাঁদ (dy/dt = 0) ও int f(x)dx',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4, 5], rng);
      const ans = `$1 + ${k}e^{${k}x}$`;
      const wrongs = [
        `$1 + e^{${k}x}$`,
        `$1 + \\frac{1}{${k}}e^{${k}x}$`,
        `$x + ${k}e^{${k}x}$`,
      ];
      return makeSmart(
        19,
        'm9-t19-p6',
        'যোগজের বিপরীত অন্তরজ',
        `$\\int f(x)\\,dx = x + e^{${k}x} + c$ হলে $f(x)$ কোনটি?`,
        ans,
        wrongs,
        '$\\int f(x)\\,dx = g(x) \\implies f(x) = g\'(x)$',
        'যোগজ থেকে মূল ফাংশন পেতে ডানপক্ষকে একবার অন্তরীকরণ করো।',
        [`$f(x) = \\frac{d}{dx}(x + e^{${k}x} + c) = 1 + ${k}e^{${k}x}$`],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 20: বিপরীত ত্রিকোণমিতিক ও সাপেক্ষে/পরামিতিক অন্তরজ (6 Smart Patterns)
// =========================================================================
const T20_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t20-p1',
    patternLabel: 'tan^-1((2ax)/(1-a^2x^2)) = 2 tan^-1(ax)',
    generate: (rng, stage) => {
      const a = pick([1, 2, 3, 4], rng);
      const twoA = 2 * a;
      const a2 = a * a;
      const num = 2 * a;
      const a2Str = a2 === 1 ? '' : `${a2}`;
      const ans = `$\\frac{${num}}{1 + ${a2Str}x^2}$`;
      const wrongs = [
        `$\\frac{-${num}}{1 + ${a2Str}x^2}$`,
        `$\\frac{${a}}{1 + ${a2Str}x^2}$`,
        `$\\frac{${num}}{1 - ${a2Str}x^2}$`,
      ];
      return makeSmart(
        20,
        'm9-t20-p1',
        '2 tan^-1(ax) হ্যাক',
        `$\\frac{d}{dx}\\left(\\tan^{-1}\\frac{${twoA}x}{1 - ${a2Str}x^2}\\right)$ এর মান কত?`,
        ans,
        wrongs,
        '$\\tan^{-1}\\frac{2u}{1-u^2} = 2\\tan^{-1}u \\implies y\' = \\frac{2u\'}{1+u^2}$',
        `$u = ${a === 1 ? '' : a}x$ ধরলে এটি সোজা $2\\tan^{-1}(${a === 1 ? '' : a}x)$।`,
        [
          `$y = 2\\tan^{-1}(${a === 1 ? '' : a}x)$`,
          `$\\frac{dy}{dx} = 2\\cdot\\frac{${a}}{1 + ${a2Str}x^2} = \\frac{${num}}{1 + ${a2Str}x^2}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t20-p2',
    patternLabel: 'tan^-1((p+qx)/(q-px)) = 1/(1+x^2)',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [
        [1, 1],
        [2, 3],
        [3, 4],
        [5, 2],
        [4, 1],
      ];
      const [p, q] = pick(pairs, rng);
      const qx = q === 1 ? 'x' : `${q}x`;
      const px = p === 1 ? 'x' : `${p}x`;
      const ans = '$\\frac{1}{1 + x^2}$';
      const wrongs = [
        `$-\\frac{1}{1 + x^2}$`,
        `$\\frac{${p}}{1 + x^2}$`,
        `$\\frac{1}{1 - x^2}$`,
      ];
      return makeSmart(
        20,
        'm9-t20-p2',
        'tan^-1 সরল হ্যাক',
        `$y = \\tan^{-1}\\left(\\frac{${p} + ${qx}}{${q} - ${px}}\\right)$ হলে $\\frac{dy}{dx} = ?$`,
        ans,
        wrongs,
        '$\\tan^{-1}\\frac{p+qx}{q-px} = \\tan^{-1}\\frac{p}{q} + \\tan^{-1} x$',
        'ধ্রুবক $\\tan^{-1}(p/q)$-এর অন্তরজ $0$, তাই উত্তর সবসময় $\\frac{1}{1+x^2}$!',
        [`$y = \\tan^{-1}\\frac{${p}}{${q}} + \\tan^{-1}x \\implies \\frac{dy}{dx} = \\frac{1}{1+x^2}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t20-p3',
    patternLabel: 'sin^-1(x^n) ও tan^-1(x^n) চেইন',
    generate: (rng, stage) => {
      const n = pick([2, 3], rng);
      const isTan = pick([true, false], rng);
      const fn = isTan ? '\\tan^{-1}' : '\\sin^{-1}';
      const den = isTan ? `1 + x^{${2 * n}}` : `\\sqrt{1 - x^{${2 * n}}}`;
      const wrongDen = isTan ? `1 + x^{${n}}` : `\\sqrt{1 - x^{${n}}}`;
      const xPow = n - 1 === 1 ? 'x' : `x^{${n - 1}}`;
      const ans = `$\\frac{${n}${xPow}}{${den}}$`;
      const wrongs = [
        `$\\frac{${n}${xPow}}{${wrongDen}}$`,
        `$\\frac{1}{${den}}$`,
        `$\\frac{${n}x^{${n}}}{${den}}$`,
      ];
      return makeSmart(
        20,
        'm9-t20-p3',
        'ইনভার্স চেইন রুল',
        `$\\frac{d}{dx}\\left(${fn}(x^{${n}})\\right)$ এর মান কোনটি?`,
        ans,
        wrongs,
        isTan ? '$(\\tan^{-1}u)\' = \\frac{u\'}{1+u^2}$' : '$(\\sin^{-1}u)\' = \\frac{u\'}{\\sqrt{1-u^2}}$',
        `$u = x^{${n}}$ হওয়ায় $u^2 = x^{${2 * n}}$ এবং লবে $u' = ${n}${xPow}$ বসবে।`,
        [`$\\frac{${n}${xPow}}{${den}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t20-p4',
    patternLabel: 'e^x সাপেক্ষে e^(nx) সাপেক্ষে অন্তরজ',
    generate: (rng, stage) => {
      const n = pick([3, 4, 5, 6, 7], rng);
      const ans = `$${n}e^{${n - 1}x}$`;
      const wrongs = [`$${n}e^{${n}x}$`, `$e^{${n - 1}x}$`, `$${n - 1}e^{${n}x}$`];
      return makeSmart(
        20,
        'm9-t20-p4',
        'ফাংশনের সাপেক্ষে অন্তরজ',
        `$e^x$-এর সাপেক্ষে $e^{${n}x}$-এর অন্তরজ কোনটি?`,
        ans,
        wrongs,
        '$v = e^x,\\; u = v^n \\implies \\frac{du}{dv} = nv^{n-1} = ne^{(n-1)x}$',
        'সরাসরি পাওয়ার রুল: $n$ সামনে আসবে এবং ঘাত ১ কমবে!',
        [`$\\frac{d(e^{${n}x})}{d(e^x)} = \\frac{${n}e^{${n}x}}{e^x} = ${n}e^{${n - 1}x}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t20-p5',
    patternLabel: 'পরামিতিক dy/dx সংখ্যাগত মান',
    generate: (rng, stage) => {
      const sets = [
        { xExpr: 't^3 - t', yExpr: '\\sqrt{3t+1}', t: 1, num: 3, den: 8, dx: '3t^2-1 = 2', dy: '\\frac{3}{2\\sqrt{4}} = \\frac{3}{4}' },
        { xExpr: 't^2 + t', yExpr: 't^3 + 1', t: 1, num: 1, den: 1, dx: '2t+1 = 3', dy: '3t^2 = 3' },
        { xExpr: '2t^2', yExpr: 't^3 - 3t', t: 2, num: 9, den: 8, dx: '4t = 8', dy: '3t^2-3 = 9' },
        { xExpr: 't^2 + 1', yExpr: '2t^3', t: 1, num: 3, den: 1, dx: '2t = 2', dy: '6t^2 = 6' },
      ];
      const s = pick(sets, rng);
      const ans = `$${fmtFrac(s.num, s.den)}$`;
      const wrongs = [
        `$${fmtFrac(s.den, s.num)}$`,
        `$${fmtFrac(s.num * 2, s.den)}$`,
        `$${fmtFrac(-s.num, s.den)}$`,
        `$${s.num + s.den}$`,
      ];
      return makeSmart(
        20,
        'm9-t20-p5',
        'পরামিতিক dy/dx মান',
        `$x = ${s.xExpr}$ এবং $y = ${s.yExpr}$ হলে $t = ${s.t}$-এ $\\frac{dy}{dx}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$',
        'আলাদাভাবে $dy/dt$ ও $dx/dt$-এ $t$-এর মান বসিয়ে ভাগ করো।',
        [`$dy/dt = ${s.dy},\\; dx/dt = ${s.dx}$`, `$\\frac{dy}{dx} = ${fmtFrac(s.num, s.den)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t20-p6',
    patternLabel: 'পূরক ইনভার্স ধ্রুবক ও রৈখিক রূপ',
    generate: (rng, stage) => {
      const cases = [
        { q: '$y = \\sin^{-1} x + \\sin^{-1}\\sqrt{1-x^2}$ হলে $\\frac{dy}{dx} = ?$', ans: '$0$', w: ['$1$', '$-1$', '$\\pi$'], exp: '$\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2} \\implies y\' = 0$' },
        { q: '$\\frac{d}{dx}\\left[\\tan^{-1}(\\cot x) + \\cot^{-1}(\\tan x)\\right] = ?$', ans: '$-2$', w: ['$0$', '$2$', '$1$'], exp: '$(\\frac{\\pi}{2}-x)+(\\frac{\\pi}{2}-x) = \\pi - 2x \\implies y\' = -2$' },
        { q: '$\\frac{d}{dx}\\left(\\tan^{-1}\\sqrt{\\frac{1-\\cos x}{1+\\cos x}}\\right) = ?$', ans: '$\\frac{1}{2}$', w: ['$1$', '$\\frac{1}{4}$', '$-\\frac{1}{2}$'], exp: '$\\tan^{-1}(\\tan\\frac{x}{2}) = \\frac{x}{2} \\implies y\' = \\frac{1}{2}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        20,
        'm9-t20-p6',
        'ইনভার্স পূরক শর্টকাট',
        c.q,
        c.ans,
        c.w,
        'অভেদ দিয়ে আগে সরল করো, তারপর অন্তরীকরণ',
        'সরল করলেই ধ্রুবক বা রৈখিক রূপ এসে ২ সেকেন্ডে উত্তর মেলে।',
        [c.exp],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 21: u^v, অসীম ধারা ও অব্যক্ত ফাংশন (6 Smart Patterns)
// =========================================================================
const T21_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t21-p1',
    patternLabel: 'অব্যক্ত -Fx/Fy শর্টকাট',
    generate: (rng, stage) => {
      const a = pick([3, 4, 5, 6], rng);
      const b = pick([1, 2, 3], rng);
      const ans = `$\\frac{${2 * b}x}{${2 * a}y + \\cos y}$`;
      const wrongs = [
        `$\\frac{${2 * b}x}{${a}y + \\cos y}$`,
        `$\\frac{-${2 * b}x}{${2 * a}y + \\cos y}$`,
        `$\\frac{${2 * b}y}{${2 * a}y - \\cos y}$`,
      ];
      return makeSmart(
        21,
        'm9-t21-p1',
        'অব্যক্ত -Fx/Fy ট্রিক',
        `$${a}y^2 + \\sin y = ${b === 1 ? '' : b}x^2$ হলে $\\frac{dy}{dx} = ?$`,
        ans,
        wrongs,
        '$\\frac{dy}{dx} = -\\frac{F_x}{F_y}$',
        '$F_x$ লবে এবং $F_y$ হরে বসিয়ে সামনে মাইনাস দাও।',
        [
          `$F = ${a}y^2 + \\sin y - ${b === 1 ? '' : b}x^2 = 0$`,
          `$F_x = -${2 * b}x,\\; F_y = ${2 * a}y + \\cos y \\implies \\frac{dy}{dx} = \\frac{${2 * b}x}{${2 * a}y + \\cos y}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t21-p2',
    patternLabel: 'x^(kx) লগ-অন্তরজ হ্যাক',
    generate: (rng, stage) => {
      const k = pick([1, 2, 3, 4], rng);
      const kStr = k === 1 ? '' : `${k}`;
      const ans = `$${kStr}x^{${kStr}x}(1 + \\ln x)$`;
      const wrongs = [
        `$${kStr}x^{${kStr}x}(1 + \\ln ${k === 1 ? '2' : k}x)$`,
        `$${kStr}x^{${kStr}x - 1}$`,
        `$x^{${kStr}x}(1 - \\ln x)$`,
      ];
      return makeSmart(
        21,
        'm9-t21-p2',
        'x^(kx) ডাইরেক্ট সূত্র',
        `$x$-এর সাপেক্ষে $x^{${kStr}x}$-এর অন্তরজ কোনটি?`,
        ans,
        wrongs,
        '$\\frac{d}{dx}(x^{kx}) = kx^{kx}(1 + \\ln x)$',
        '$\\ln y = kx\\ln x$ থেকে সরাসরি $kx^{kx}(1+\\ln x)$।',
        [`$\\frac{1}{y}\\frac{dy}{dx} = ${k}(1 + \\ln x) \\implies \\frac{dy}{dx} = ${kStr}x^{${kStr}x}(1 + \\ln x)$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t21-p3',
    patternLabel: 'অসীম রুট y = sqrt(f(x) + sqrt(...))',
    generate: (rng, stage) => {
      const cases = [
        { f: 'e^x', df: 'e^x' },
        { f: '\\sin x', df: '\\cos x' },
        { f: '\\tan x', df: '\\sec^2 x' },
        { f: '\\ln x', df: '\\frac{1}{x}' },
        { f: 'x', df: '1' },
      ];
      const c = pick(cases, rng);
      const ans = `$\\frac{${c.df}}{2y - 1}$`;
      const wrongs = [
        `$\\frac{${c.df}}{2y + 1}$`,
        `$\\frac{${c.df}}{1 - 2y}$`,
        `$\\frac{${c.f}}{2y - 1}$`,
        `$\\frac{2y - 1}{${c.df}}$`,
      ];
      return makeSmart(
        21,
        'm9-t21-p3',
        'অসীম রুট শর্টকাট',
        `$y = \\sqrt{${c.f} + \\sqrt{${c.f} + \\sqrt{${c.f} + \\dots + \\infty}}}$ হলে $\\frac{dy}{dx} = ?$`,
        ans,
        wrongs,
        '$y = \\sqrt{f(x)+y} \\implies \\frac{dy}{dx} = \\frac{f\'(x)}{2y - 1}$',
        'লবে $f\'(x)$ আর হরে সবসময় $(2y - 1)$!',
        [`$f(x) = ${c.f} \\implies f'(x) = ${c.df}$`, `অতএব $\\frac{dy}{dx} = \\frac{${c.df}}{2y - 1}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t21-p4',
    patternLabel: 'সমমাত্রিক x^p y^q = (x+y)^(p+q)',
    generate: (rng, stage) => {
      const p = pick([2, 3, 4, 5], rng);
      const q = pick([3, 4, 5, 7], rng);
      const ans = '$\\frac{y}{x}$';
      const wrongs = ['$-\\frac{y}{x}$', '$\\frac{x}{y}$', `$\\frac{${p}y}{${q}x}$`];
      return makeSmart(
        21,
        'm9-t21-p4',
        'সমমাত্রিক ধ্রুবক অনুপাত',
        `$x^{${p}} y^{${q}} = (x + y)^{${p + q}}$ হলে $\\frac{dy}{dx}$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$x^p y^q = (x+y)^{p+q} \\implies \\frac{dy}{dx} = \\frac{y}{x}$',
        'দুই পাশের ঘাতের যোগফল সমান ($p+q$) হলেই উত্তর চোখ বুজে $\\frac{y}{x}$!',
        [`যেহেতু ${p} + ${q} = ${p + q}, তাই সরাসরি $\\frac{dy}{dx} = \\frac{y}{x}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t21-p5',
    patternLabel: 'e^(axy + b) = c => dy/dx = -y/x',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([1, 3, 5, 7], rng);
      const c = pick([5, 10, 12], rng);
      const ans = '$-\\frac{y}{x}$';
      const wrongs = ['$\\frac{y}{x}$', '$-\\frac{x}{y}$', `$\\frac{\\ln ${c}}{xy}$`];
      return makeSmart(
        21,
        'm9-t21-p5',
        'e^(axy+b)=c শর্টকাট',
        `$e^{${a}xy + ${b}} = ${c}$ হলে $\\frac{dy}{dx}$ এর মান কত?`,
        ans,
        wrongs,
        '$e^{axy+b}=c \\implies xy = \\text{ধ্রুবক} \\implies \\frac{dy}{dx} = -\\frac{y}{x}$',
        'লগ নিলে $xy = \\text{ধ্রুবক}$ হয়—তাই ধ্রুবক যাই থাকুক উত্তর $-\\frac{y}{x}$!',
        [`$${a}xy + ${b} = \\ln ${c} \\implies y + x\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{y}{x}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t21-p6',
    patternLabel: '(0,0) বিন্দুতে অব্যক্ত অন্তরজ',
    generate: (rng, stage) => {
      const k = pick([1, 2, 3, 4], rng);
      const kStr = k === 1 ? '' : `${k}`;
      const ans = `$${k}$`;
      const wrongs = ['$0$', `$-${k}$`, `$e^{${k}}$`];
      return makeSmart(
        21,
        'm9-t21-p6',
        '(0,0) বিন্দুতে অব্যক্ত মান',
        `$${kStr}xe^{xy} = y + \\sin^2 x$ হলে $(0, 0)$ বিন্দুতে $\\frac{dy}{dx}$ কত?`,
        ans,
        wrongs,
        '$\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ বসিয়ে $(0,0)$ বসাও',
        '$(0,0)$-এ $x=0$ গুণ থাকা সব পদ উড়ে যায়, শুধু $e^0 = 1$ বাঁচে।',
        [
          `$${kStr}e^{xy} + ${kStr}xe^{xy}(y+xy') = y' + \\sin 2x$`,
          `$(0,0)$ বসিয়ে: $${k}(1) + 0 = y' + 0 \\implies y' = ${k}$`,
        ],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 22: পর্যায়ক্রমিক ও n-তম অন্তরজ (6 Smart Patterns)
// =========================================================================
const T22_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t22-p1',
    patternLabel: '1/x এর n-তম অন্তরজ',
    generate: (rng, stage) => {
      const n = pick([12, 15, 18, 20, 25, 98], rng);
      const sign = n % 2 === 0 ? '' : '-';
      const wrongSign = n % 2 === 0 ? '-' : '';
      const ans = `$${sign}\\frac{${n}!}{x^{${n + 1}}}$`;
      const wrongs = [
        `$${wrongSign}\\frac{${n}!}{x^{${n + 1}}}$`,
        `$${sign}\\frac{${n}!}{x^{${n}}}$`,
        `$${sign}\\frac{${n + 1}!}{x^{${n + 1}}}$`,
      ];
      return makeSmart(
        22,
        'm9-t22-p1',
        '1/x এর y_n সূত্র',
        `$y = \\frac{1}{x}$ হলে $y$-এর $${n}$-তম অন্তরক সহগ কোনটি?`,
        ans,
        wrongs,
        '$\\left(\\frac{1}{x}\\right)_n = \\frac{(-1)^n n!}{x^{n+1}}$',
        `এখানে $n = ${n}$ (${n % 2 === 0 ? 'জোড় → ধনাত্মক' : 'বিজোড় → ঋণাত্মক'}) এবং হরে ঘাত $n+1 = ${n + 1}$।`,
        [`$y_{${n}} = \\frac{(-1)^{${n}} ${n}!}{x^{${n + 1}}} = ${sign}\\frac{${n}!}{x^{${n + 1}}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t22-p2',
    patternLabel: '(ax + b)^n এর n-তম অন্তরজ',
    generate: (rng, stage) => {
      const a = pick([2, 3], rng);
      const b = pick([1, 3, 5], rng);
      const n = pick([3, 4, 8, 10], rng);
      const isSmall = n <= 4;
      const fact = n === 3 ? 6 : 24;
      const val = Math.pow(a, n) * fact;
      const ans = isSmall ? `$${val}$` : `$${a}^{${n}}\\cdot ${n}!$`;
      const wrongs = isSmall
        ? [`$${val / a}$`, `$${a * fact}$`, `$${val * 2}$`]
        : [`$${a}^{${n - 1}}\\cdot ${n}!$`, `$${n}!$`, `$${a * n}\\cdot ${n - 1}!$`];
      return makeSmart(
        22,
        'm9-t22-p2',
        '(ax+b)^n এর y_n',
        `$y = (${a}x + ${b})^{${n}}$ হলে $y_{${n}}$ এর মান কত?`,
        ans,
        wrongs,
        '$((ax+b)^n)_n = a^n \\cdot n!$',
        'ধ্রুবক $b$ কোনো প্রভাব ফেলে না; শুধু $a^n \\cdot n!$ বসাও।',
        [`$y_{${n}} = ${a}^{${n}} \\cdot ${n}!${isSmall ? ` = ${val}` : ''}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t22-p3',
    patternLabel: 'n > m হলে (x^m)_n = 0',
    generate: (rng, stage) => {
      const m = pick([5, 7, 12, 99], rng);
      const n = m + pick([1, 2], rng);
      const ans = '$0$';
      const wrongs = [`$${m}!$`, `$${n}!$`, '$1$'];
      return makeSmart(
        22,
        'm9-t22-p3',
        'উচ্চতর ঘাত শূন্য হ্যাক',
        `$\\frac{d^{${n}}}{dx^{${n}}}(x^{${m}})$ এর মান কোনটি?`,
        ans,
        wrongs,
        '$n > m$ হলে $\\frac{d^n}{dx^n}(x^m) = 0$',
        `$m = ${m}$ বার অন্তরীকরণেই ধ্রুবক $${m}!$ আসে, তাই পরের ধাপে মান $0$!`,
        [`যেহেতু $${n} > ${m}$, তাই সরাসরি উত্তর $= 0$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t22-p4',
    patternLabel: 'x^k ln x এর (k+1)-তম অন্তরজ',
    generate: (rng, stage) => {
      const cases = [
        { k: 2, ord: 3, coeff: 1, ans: '$\\frac{2}{x}$', w: ['$\\frac{6}{x}$', '$-\\frac{2}{x^2}$', '$\\frac{1}{x}$'] },
        { k: 3, ord: 4, coeff: 1, ans: '$\\frac{6}{x}$', w: ['$\\frac{2}{x}$', '$\\frac{24}{x}$', '$\\frac{1}{x}$'] },
        { k: 3, ord: 4, coeff: 6, ans: '$\\frac{1}{x}$', w: ['$\\frac{6}{x}$', '$\\frac{1}{6x}$', '$\\ln x$'] },
        { k: 4, ord: 5, coeff: 1, ans: '$\\frac{24}{x}$', w: ['$\\frac{6}{x}$', '$\\frac{12}{x}$', '$\\frac{4}{x}$'] },
      ];
      const c = pick(cases, rng);
      const prefix = c.coeff === 1 ? '' : `\\frac{1}{${c.coeff}}`;
      return makeSmart(
        22,
        'm9-t22-p4',
        'x^k ln x দ্রুত শর্টকাট',
        `$y = ${prefix}x^{${c.k}}\\ln x$ হলে $\\frac{d^{${c.ord}}y}{dx^{${c.ord}}}$ এর মান কত?`,
        c.ans,
        c.w,
        '$(x^k\\ln x)_{k+1} = \\frac{k!}{x}$',
        `$k = ${c.k}$ হলে $(k+1)$-তম অন্তরজ সরাসরি $\\frac{${c.k}!}{x}$!`,
        [`$\\frac{d^{${c.ord}}}{dx^{${c.ord}}}(${prefix}x^{${c.k}}\\ln x) = ${prefix}\\frac{${c.k}!}{x} = ${c.ans.slice(1, -1)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t22-p5',
    patternLabel: 'ln(a - x) এর দ্বিতীয় অন্তরজ',
    generate: (rng, stage) => {
      const a = pick([3, 4, 5, 7], rng);
      const ans = `$-\\frac{1}{(${a} - x)^2}$`;
      const wrongs = [
        `$\\frac{1}{(${a} - x)^2}$`,
        `$-\\frac{1}{${a} - x}$`,
        `$\\frac{1}{${a} - x}$`,
      ];
      return makeSmart(
        22,
        'm9-t22-p5',
        'ln(a-x) এর y_2',
        `$y = \\ln(${a} - x)$ হলে $\\frac{d^2y}{dx^2}$ এর মান কত?`,
        ans,
        wrongs,
        '$(\\ln(a-x))_1 = -(a-x)^{-1} \\implies y_2 = -(a-x)^{-2}$',
        'প্রথম মাইনাস ও দ্বিতীয়বার চেইন রুলের $(-1)$ আর $(-1)$ মিলে তিনটি মাইনাস = মাইনাস!',
        [`$y_1 = -(${a}-x)^{-1}$`, `$y_2 = (+1)(${a}-x)^{-2}(-1) = -\\frac{1}{(${a}-x)^2}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t22-p6',
    patternLabel: 'cos(ax) এর n-তম অন্তরজ',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4, 5], rng);
      const isSin = pick([true, false], rng);
      const fn = isSin ? '\\sin' : '\\cos';
      const other = isSin ? '\\cos' : '\\sin';
      const ans = `$${a}^n ${fn}\\!\\left(\\frac{n\\pi}{2} + ${a}x\\right)$`;
      const wrongs = [
        `$${a}^n ${other}\\!\\left(\\frac{n\\pi}{2} + ${a}x\\right)$`,
        `$${a}^n ${fn} ${a}x$`,
        `$n\\cdot ${a}${fn}\\!\\left(\\frac{n\\pi}{2} + ${a}x\\right)$`,
      ];
      return makeSmart(
        22,
        'm9-t22-p6',
        'sin/cos এর n-তম অন্তরজ',
        `$${fn} ${a}x$-এর $n$-তম অন্তরক সহগ কোনটি?`,
        ans,
        wrongs,
        `$(${fn} ax)_n = a^n ${fn}\\!\\left(\\frac{n\\pi}{2} + ax\\right)$`,
        'প্রতিবার অন্তরীকরণে $a$ গুণ হয় এবং কোণে $+\\frac{\\pi}{2}$ যোগ হয়।',
        [`$a = ${a}$ বসিয়ে সরাসরি পাই ${ans}`],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 23: স্পর্শক ও অভিলম্ব (6 Smart Patterns)
// =========================================================================
const T23_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t23-p1',
    patternLabel: 'মূলবিন্দুতে স্পর্শক কোণ (k নির্ণয়)',
    generate: (rng, stage) => {
      const cases = [
        { b: 1, deg: 30, ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'] },
        { b: 1, deg: 60, ans: '$\\sqrt{3}$', w: ['$\\frac{1}{\\sqrt{3}}$', '$3$', '$1$'] },
        { b: 2, deg: 60, ans: '$\\frac{\\sqrt{3}}{2}$', w: ['$\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$2\\sqrt{3}$'] },
        { b: 3, deg: 60, ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$\\frac{3}{\\sqrt{3}}$', '$\\frac{1}{3}$'] },
      ];
      const c = pick(cases, rng);
      const ans = c.ans;
      return makeSmart(
        23,
        'm9-t23-p1',
        'মূলবিন্দু কোণ শর্টকাট',
        `$k$-এর কোন মানের জন্য $y = kx(${c.b} - x)$ বক্ররেখার মূলবিন্দুতে স্পর্শক $x$-অক্ষের সাথে $${c.deg}^\\circ$ কোণ উৎপন্ন করে?`,
        ans,
        c.w,
        '$y = kx(b \\pm x) \\implies$ মূলবিন্দুতে ঢাল $= kb = \\tan\\theta$',
        'মূলবিন্দুতে $x^2$ পদ শূন্য; শুধু $x$-এর সহগ $= \\tan\\theta$ বসাও!',
        [`$${c.b === 1 ? '' : c.b}k = \\tan ${c.deg}^\\circ \\implies k = ${ans.slice(1, -1)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t23-p2',
    patternLabel: 'পরাবৃত্তে স্পর্শবিন্দু (a/m^2, 2a/m)',
    generate: (rng, stage) => {
      const sets = [
        { fourA: 4, a: 1, m: 2, x: '\\frac{1}{4}', y: '1' },
        { fourA: 8, a: 2, m: 2, x: '\\frac{1}{2}', y: '2' },
        { fourA: 12, a: 3, m: 3, x: '\\frac{1}{3}', y: '2' },
        { fourA: 16, a: 4, m: 2, x: '1', y: '4' },
      ];
      const s = pick(sets, rng);
      const ans = `$\\left(${s.x}, ${s.y}\\right)$`;
      const wrongs = [
        `$\\left(${s.x}, -${s.y}\\right)$`,
        `$\\left(${s.y}, ${s.x}\\right)$`,
        `$\\left(${s.a}, ${s.m}\\right)$`,
      ];
      return makeSmart(
        23,
        'm9-t23-p2',
        'পরাবৃত্ত স্পর্শবিন্দু হ্যাক',
        `$y = ${s.m}x + c$ রেখাটি $y^2 = ${s.fourA}x$ পরাবৃত্তের স্পর্শক হলে স্পর্শবিন্দু কোনটি?`,
        ans,
        wrongs,
        '$y^2 = 4ax$-এ $m$ ঢালের স্পর্শবিন্দু $= \\left(\\frac{a}{m^2}, \\frac{2a}{m}\\right)$',
        `$a = ${s.a},\\; m = ${s.m}$ সরাসরি বসালেই ৫ সেকেন্ডে স্পর্শবিন্দু।`,
        [`$\\left(\\frac{${s.a}}{${s.m}^2}, \\frac{2\\cdot ${s.a}}{${s.m}}\\right) = \\left(${s.x}, ${s.y}\\right)$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t23-p3',
    patternLabel: 'বক্ররেখার বিন্দুতে স্পর্শক ও অভিলম্বের ঢাল',
    generate: (rng, stage) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([1, 3, 5], rng);
      const x0 = pick([1, 2], rng);
      const isNormal = pick([true, false], rng);
      const mt = 2 * a * x0 + b;
      const ans = isNormal ? `$-\\frac{1}{${mt}}$` : `$${mt}$`;
      const wrongs = isNormal
        ? [`$\\frac{1}{${mt}}$`, `$${mt}$`, `$-${mt}$`]
        : [`$-\\frac{1}{${mt}}$`, `$${mt - b}$`, `$${mt + 2}$`];
      return makeSmart(
        23,
        'm9-t23-p3',
        isNormal ? 'অভিলম্বের ঢাল' : 'স্পর্শকের ঢাল',
        `$y = ${a}x^2 + ${b === 1 ? '' : b}x - 2$ বক্ররেখার $x = ${x0}$ বিন্দুতে ${isNormal ? 'অভিলম্বের' : 'স্পর্শকের'} ঢাল কত?`,
        ans,
        wrongs,
        isNormal ? '$m_n = -\\frac{1}{m_t}$' : '$m_t = \\frac{dy}{dx}$',
        'অন্তরীকরণ করে $x$-এর মান বসাও' + (isNormal ? ', তারপর উল্টে মাইনাস দাও।' : '।'),
        [
          `$\\frac{dy}{dx} = ${2 * a}x + ${b} \\implies m_t = ${2 * a}(${x0}) + ${b} = ${mt}$`,
          ...(isNormal ? [`অভিলম্বের ঢাল $m_n = -\\frac{1}{${mt}}$`] : []),
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t23-p4',
    patternLabel: 'স্পর্শকের ঢাল শূন্য / নির্দিষ্ট মানের বিন্দু',
    generate: (rng, stage) => {
      const a = pick([1, 2, 3], rng);
      const mTarget = pick([0, 2], rng);
      const x0 = a + mTarget / 2;
      const y0 = (x0 - a) * (x0 - a);
      const ans = `$(${x0}, ${y0})$`;
      const wrongs = [`$(${y0}, ${x0})$`, `$(-${x0}, ${y0})$`, `$(${x0}, -${y0 === 0 ? 2 : y0})$`];
      return makeSmart(
        23,
        'm9-t23-p4',
        'নির্দিষ্ট ঢালের বিন্দু',
        `$y = x^2 - ${2 * a}x + ${a * a}$ বক্ররেখার কোন বিন্দুতে $\\frac{dy}{dx} = ${mTarget}$ হবে?`,
        ans,
        wrongs,
        '$\\frac{dy}{dx} = m \\implies x$ বের করে $y$-এ বসাও',
        'ঢালের সমীকরণ থেকে $x$ বের করে বক্ররেখায় বসিয়ে $y$ পাও।',
        [
          `$2x - ${2 * a} = ${mTarget} \\implies x = ${x0}$`,
          `$y = (${x0} - ${a})^2 = ${y0} \\implies (${x0}, ${y0})$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t23-p5',
    patternLabel: 'স্পর্শক / অভিলম্বের সমীকরণ',
    generate: (rng, stage) => {
      const cases = [
        {
          curve: 'y = x^3 + 2x + 6',
          pt: '(0, 6)',
          kind: 'অভিলম্বের',
          ans: '$x + 2y - 12 = 0$',
          w: ['$2x - y + 6 = 0$', '$x - 2y + 12 = 0$', '$2x + y + 6 = 0$'],
          step: 'ঢাল $m = 3(0)^2+2 = 2$; অভিলম্ব $(x-0)+2(y-6)=0 \\implies x+2y-12=0$',
        },
        {
          curve: 'y = e^x',
          pt: '(0, 1)',
          kind: 'স্পর্শকের',
          ans: '$y = x + 1$',
          w: ['$y = -x + 1$', '$y = 2x + 1$', '$x + y = 0$'],
          step: 'ঢাল $m = e^0 = 1$; স্পর্শক $y - 1 = 1(x - 0) \\implies y = x + 1$',
        },
        {
          curve: 'x^3 + y^3 - 2xy = 0',
          pt: '(1, 1)',
          kind: 'স্পর্শকের',
          ans: '$x + y = 2$',
          w: ['$y = x$', '$2x - y = 1$', '$x - y = 2$'],
          step: '$-F_x/F_y = -\\frac{3-2}{3-2} = -1$; স্পর্শক $y-1 = -1(x-1) \\implies x+y=2$',
        },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        23,
        'm9-t23-p5',
        'স্পর্শক-অভিলম্ব সমীকরণ',
        `$${c.curve}$ বক্ররেখার $${c.pt}$ বিন্দুতে ${c.kind} সমীকরণ কোনটি?`,
        c.ans,
        c.w,
        'স্পর্শক: $y-y_1=m(x-x_1)$, অভিলম্ব: $(x-x_1)+m(y-y_1)=0$',
        'ঢাল ও বিন্দু অপশনে সিদ্ধ করিয়েও ৩ সেকেন্ডে যাচাই করা যায়।',
        [c.step],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t23-p6',
    patternLabel: 'y = kx সরলরেখা y = x^2 + c এর স্পর্শক',
    generate: (rng, stage) => {
      const r = pick([2, 3, 4, 5], rng);
      const c = r * r;
      const kVal = 2 * r;
      const ans = `$${kVal}$`;
      const wrongs = [`$${r}$`, `$${c}$`, `$${kVal + 2}$`];
      return makeSmart(
        23,
        'm9-t23-p6',
        'স্পর্শক শর্ত (D = 0)',
        `$y = kx$ সরলরেখাটি $y = x^2 + ${c}$ বক্ররেখার স্পর্শক হলে $k$-এর ধনাত্মক মান কত?`,
        ans,
        wrongs,
        '$y = x^2 + c$-এর মূলবিন্দুগামী স্পর্শকের ঢাল $k = \\pm 2\\sqrt{c}$',
        'নিশ্চায়ক $k^2 - 4c = 0 \\implies k = 2\\sqrt{c}$ — ৩ সেকেন্ডে উত্তর!',
        [`$x^2 - kx + ${c} = 0$ এর নিশ্চায়ক $= 0 \\implies k = 2\\sqrt{${c}} = ${kVal}$`],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 24: লঘুমান-গুরুমান ও ক্রমবর্ধমান ব্যবধি (6 Smart Patterns)
// =========================================================================
const T24_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t24-p1',
    patternLabel: 'ae^x + be^(-x) লঘুমান = 2 sqrt(ab)',
    generate: (rng, stage) => {
      const pairs: [number, number, number][] = [
        [4, 9, 12],
        [1, 9, 6],
        [4, 16, 16],
        [9, 16, 24],
        [2, 8, 8],
        [3, 12, 12],
      ];
      const [a, b, ansNum] = pick(pairs, rng);
      const ans = `$${ansNum}$`;
      const wrongs = [`$${a + b}$`, `$${ansNum / 2}$`, `$${ansNum + 4}$`];
      return makeSmart(
        24,
        'm9-t24-p1',
        'ae^x + be^(-x) লঘুমান',
        `$${a === 1 ? '' : a}e^x + ${b}e^{-x}$ এর সর্বনিম্ন মান কত?`,
        ans,
        wrongs,
        '$ae^x + be^{-x} \\ge 2\\sqrt{ab}$',
        'অন্তরীকরণ ছাড়াই $2\\sqrt{ab}$ বসিয়ে ২ সেকেন্ডে উত্তর দাও!',
        [`$2\\sqrt{${a} \\times ${b}} = 2\\sqrt{${a * b}} = ${ansNum}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t24-p2',
    patternLabel: 'a sin^2 x + b cos^2 x সর্বোচ্চ/সর্বনিম্ন মান',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [
        [3, 4],
        [2, 7],
        [5, 9],
        [4, 11],
        [6, 3],
      ];
      const [a, b] = pick(pairs, rng);
      const askMax = pick([true, false], rng);
      const val = askMax ? Math.max(a, b) : Math.min(a, b);
      const other = askMax ? Math.min(a, b) : Math.max(a, b);
      const ans = `$${val}$`;
      const wrongs = [`$${other}$`, `$${a + b}$`, `$${Math.abs(a - b)}$`];
      return makeSmart(
        24,
        'm9-t24-p2',
        'a sin^2 + b cos^2 চরমমান',
        `$f(x) = ${a}\\sin^2 x + ${b}\\cos^2 x$ ফাংশনটির ${askMax ? 'সর্বোচ্চ' : 'সর্বনিম্ন'} মান কোনটি?`,
        ans,
        wrongs,
        '$a\\sin^2 x + b\\cos^2 x$-এর মান $\\min(a,b)$ থেকে $\\max(a,b)$',
        'সর্বোচ্চ মান বড় সহগ, আর সর্বনিম্ন মান ছোট সহগ—১ সেকেন্ডে উত্তর!',
        [`$\\{a, b\\} = \\{${a}, ${b}\\} \\implies \\text{${askMax ? 'সর্বোচ্চ' : 'সর্বনিম্ন'}} = ${val}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t24-p3',
    patternLabel: 'দ্বিঘাত ax^2 + bx + c এর চরম মান',
    generate: (rng, stage) => {
      const cases = [
        { expr: 'x^2 - 6x + 5', kind: 'সর্বনিম্ন', num: -4, den: 1, x0: '3' },
        { expr: '5 - 3x - x^2', kind: 'সর্বোচ্চ', num: 29, den: 4, x0: '-\\frac{3}{2}' },
        { expr: '3x - x^2 + 4', kind: 'সর্বোচ্চ', num: 25, den: 4, x0: '\\frac{3}{2}' },
        { expr: 'x^2 - 4x + 9', kind: 'সর্বনিম্ন', num: 5, den: 1, x0: '2' },
        { expr: '2x^2 - 8x + 11', kind: 'সর্বনিম্ন', num: 3, den: 1, x0: '2' },
      ];
      const c = pick(cases, rng);
      const ans = `$${fmtFrac(c.num, c.den)}$`;
      const wrongs = [
        `$${fmtFrac(c.num + 4, c.den)}$`,
        `$${fmtFrac(-c.num, c.den)}$`,
        `$${fmtFrac(c.num - 2, c.den)}$`,
      ];
      return makeSmart(
        24,
        'm9-t24-p3',
        'দ্বিঘাত চরমমান শর্টকাট',
        `$f(x) = ${c.expr}$ রাশিটির ${c.kind} মান কত?`,
        ans,
        wrongs,
        '$ax^2+bx+c$-এর চরম মান $= c - \\frac{b^2}{4a}$ ($x = -\\frac{b}{2a}$ বিন্দুতে)',
        `$f'(x) = 0 \\implies x = ${c.x0}$ বসিয়েই ৫ সেকেন্ডে মান পাওয়া যায়।`,
        [`$x = ${c.x0}$ বসিয়ে পাই ${c.kind} মান $= ${fmtFrac(c.num, c.den)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t24-p4',
    patternLabel: 'x + a^2/x লঘুমান ও গুরুমান ট্র্যাপ',
    generate: (rng, stage) => {
      const a = pick([1, 2, 3, 4], rng);
      const askMax = pick([true, false], rng);
      const val = askMax ? -2 * a : 2 * a;
      const ans = `$${val}$`;
      const wrongs = [`$${-val}$`, `$${a}$`, `$${-a}$`];
      return makeSmart(
        24,
        'm9-t24-p4',
        'x + a^2/x গুরুমান-লঘুমান',
        `$f(x) = x + \\frac{${a * a}}{x}$ ফাংশনটির ${askMax ? 'গুরুমান (Maximum)' : 'লঘুমান (Minimum)'} কত?`,
        ans,
        wrongs,
        '$x + \\frac{a^2}{x}$: $x=-a$-এ গুরুমান $-2a$, $x=+a$-এ লঘুমান $+2a$',
        askMax
          ? `$x=-${a}$-এ $f''<0$, তাই গুরুমান ঋণাত্মক ($-${2 * a}$)!`
          : `$x=+${a}$-এ $f''>0$, তাই লঘুমান ধনাত্মক ($+${2 * a}$)।`,
        [
          `$f'(x) = 1 - \\frac{${a * a}}{x^2} = 0 \\implies x = \\pm ${a}$`,
          `${askMax ? `গুরুমান $f(-${a}) = -${2 * a}$` : `লঘুমান $f(${a}) = ${2 * a}$`}`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t24-p5',
    patternLabel: 'a sin x + b cos x গুরুমান',
    generate: (rng, stage) => {
      const cases = [
        { expr: '\\sin x + \\cos x', ans: '$\\sqrt{2}$', w: ['$1$', '$2$', '$\\frac{1}{\\sqrt{2}}$'] },
        { expr: '\\sqrt{3}\\sin x + \\cos x', ans: '$2$', w: ['$\\sqrt{3}+1$', '$\\sqrt{3}$', '$4$'] },
        { expr: '3\\sin x + 4\\cos x', ans: '$5$', w: ['$7$', '$\\sqrt{7}$', '$25$'] },
        { expr: '5\\sin x + 12\\cos x', ans: '$13$', w: ['$17$', '$12$', '$\\sqrt{17}$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        24,
        'm9-t24-p5',
        'a sin x + b cos x গুরুমান',
        `$${c.expr}$ ফাংশনটির সর্বোচ্চ (গুরু) মান কত?`,
        c.ans,
        c.w,
        '$a\\sin x + b\\cos x$-এর সর্বোচ্চ মান $= \\sqrt{a^2 + b^2}$',
        'সহগ দুটোর পিথাগোরাস করলেই ২ সেকেন্ডে গুরুমান!',
        [`$\\sqrt{a^2 + b^2} = ${c.ans.slice(1, -1)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t24-p6',
    patternLabel: 'চরম মান আছে কি নেই / ক্রম শর্ত',
    generate: (rng, stage) => {
      const cases = [
        {
          q: '$y = x^3 - 3x^2 + 6x + 3$ ফাংশনটির কেমন চরম মান থাকবে?',
          ans: 'কোনোটিই নয় (চরম মান নেই)',
          w: ['শুধু লঘুমান', 'শুধু গুরুমান', 'লঘুমান ও গুরুমান উভয়ই'],
          exp: '$y_1 = 3(x-1)^2 + 3 > 0$, কখনো $0$ হয় না, তাই চরম মান নেই।',
        },
        {
          q: '$x = a$ বিন্দুতে $f(x)$-এর গরিষ্ঠ মান থাকলে কোন শর্তটি সঠিক?',
          ans: '$f\'\'(a) < 0$',
          w: ['$f\'\'(a) > 0$', '$f\'(a) > 0$', '$f\'\'(a) = 0$'],
          exp: 'গরিষ্ঠ মানের জন্য $f\'(a)=0$ এবং $f\'\'(a)<0$।',
        },
        {
          q: 'কোন ব্যবধিতে $f(x) = \\frac{x}{x^2+1}$ ক্রমবর্ধমান?',
          ans: '$(-1, 1)$',
          w: ['$(-\\infty, 0)$', '$(1, \\infty)$', '$(-1, \\infty)$'],
          exp: '$f\'(x) = \\frac{1-x^2}{(x^2+1)^2} > 0 \\implies -1 < x < 1$।',
        },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        24,
        'm9-t24-p6',
        'চরম মান ও ক্রম শর্ত',
        c.q,
        c.ans,
        c.w,
        '$f\'(x)>0 \\to$ ক্রমবর্ধমান; $f\'=0, f\'\'<0 \\to$ গুরুমান',
        'প্রথম ও দ্বিতীয় অন্তরজের চিহ্ন দেখেই ৫ সেকেন্ডে সিদ্ধান্ত নাও।',
        [c.exp],
        rng,
        stage
      );
    },
  },
];

// =========================================================================
// TYPE 25: ব্যবহারিক প্রয়োগ (6 Smart Patterns)
// =========================================================================
const T25_PATTERNS: LocalPattern[] = [
  {
    patternId: 'm9-t25-p1',
    patternLabel: 'প্রাথমিক বেগ (t-এর সহগ)',
    generate: (rng, stage) => {
      const a = pick([3, 4, 5, 6], rng);
      const b = pick([2, 4, 7, 9], rng);
      const c = pick([1, 3, 5], rng);
      const ans = `$${b}\\text{ ms}^{-1}$`;
      const wrongs = [
        `$${a}\\text{ ms}^{-1}$`,
        `$${2 * a}\\text{ ms}^{-1}$`,
        `$${a + b}\\text{ ms}^{-1}$`,
      ];
      return makeSmart(
        25,
        'm9-t25-p1',
        'প্রাথমিক বেগ শর্টকাট',
        `একটি বস্তুর সরণ $x = ${a}t^2 + ${b}t + ${c}$ হলে বস্তুটির প্রাথমিক বেগ কত?`,
        ans,
        wrongs,
        '$v = \\frac{dx}{dt} \\implies v(0) = t$-এর সহগ',
        '$t=0$ বসালে শুধু $t$-এর সহগটাই প্রাথমিক বেগ হিসেবে থাকে!',
        [`$v = ${2 * a}t + ${b} \\implies v(0) = ${b}\\text{ ms}^{-1}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t25-p2',
    patternLabel: 'নির্দিষ্ট সময়ে বেগ ও ত্বরণ',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4], rng);
      const t0 = pick([2, 3, 5], rng);
      const acc = 2 * k * t0;
      const ans = `$${acc}\\text{ ms}^{-2}$`;
      const wrongs = [
        `$${k * t0}\\text{ ms}^{-2}$`,
        `$${k * t0 * t0}\\text{ ms}^{-2}$`,
        `$${acc + 4}\\text{ ms}^{-2}$`,
      ];
      return makeSmart(
        25,
        'm9-t25-p2',
        'তাৎক্ষণিক ত্বরণ নির্ণয়',
        `$s = \\frac{${k}}{3}t^3 + 4t$ সূত্রানুসারে চলমান বস্তুর $${t0}\\text{ s}$ পর ত্বরণ কত?`,
        ans,
        wrongs,
        '$a = \\frac{d^2s}{dt^2}$',
        'দুইবার অন্তরীকরণ করে $t$-এর মান বসাও।',
        [
          `$v = ${k}t^2 + 4 \\implies a = ${2 * k}t$`,
          `$a(${t0}) = ${2 * k}(${t0}) = ${acc}\\text{ ms}^{-2}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t25-p3',
    patternLabel: 'আয়তের পরিসীমা P => সর্বোচ্চ ক্ষেত্রফল (P/4)^2',
    generate: (rng, stage) => {
      const p = pick([80, 120, 160, 200, 240], rng);
      const side = p / 4;
      const area = side * side;
      const ans = `$${area}\\text{ m}^2$`;
      const wrongs = [
        `$${area - 400}\\text{ m}^2$`,
        `$${area / 2}\\text{ m}^2$`,
        `$${p * 10}\\text{ m}^2$`,
      ];
      return makeSmart(
        25,
        'm9-t25-p3',
        'আয়ত সর্বোচ্চ ক্ষেত্রফল',
        `একটি আয়তের পরিসীমা $${p}\\text{ m}$ হলে এর সর্বোচ্চ ক্ষেত্রফল কত?`,
        ans,
        wrongs,
        '$A_{\\max} = \\left(\\frac{P}{4}\\right)^2$',
        'নির্দিষ্ট পরিসীমায় বর্গক্ষেত্রই সর্বোচ্চ ক্ষেত্রফল দেয়!',
        [`বাহু $= \\frac{${p}}{4} = ${side}\\text{ m} \\implies A_{\\max} = ${side}^2 = ${area}\\text{ m}^2$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t25-p4',
    patternLabel: '৩-দিক বেড়া L => সর্বোচ্চ ক্ষেত্রফল L^2/8',
    generate: (rng, stage) => {
      const L = pick([40, 80, 100, 120, 200], rng);
      const area = (L * L) / 8;
      const ans = `$${area}\\text{ m}^2$`;
      const wrongs = [
        `$${(L * L) / 16}\\text{ m}^2$`,
        `$${(L * L) / 4}\\text{ m}^2$`,
        `$${area + 250}\\text{ m}^2$`,
      ];
      return makeSmart(
        25,
        'm9-t25-p4',
        '৩-দিক বেড়া L^2/8 হ্যাক',
        `একটি আয়তাকার মাঠের তিন দিক $${L}\\text{ m}$ বেড়া ও চতুর্থ দিক দেয়াল দিয়ে ঘেরালে সর্বোচ্চ ক্ষেত্রফল কত?`,
        ans,
        wrongs,
        '$A_{\\max} = \\frac{L^2}{8}$',
        'একদিক দেয়াল থাকলে সর্বোচ্চ ক্ষেত্রফল সরাসরি $\\frac{L^2}{8}$!',
        [`$A_{\\max} = \\frac{${L}^2}{8} = ${area}\\text{ m}^2$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t25-p5',
    patternLabel: 'বৃত্তের তলের বৃদ্ধির হার (2 pi r dr/dt)',
    generate: (rng, stage) => {
      const cases = [
        { r: '3.5', dr: '0.5', ans: '$11\\text{ cm}^2/\\text{s}$', w: ['$22\\text{ cm}^2/\\text{s}$', '$44\\text{ cm}^2/\\text{s}$', '$5.5\\text{ cm}^2/\\text{s}$'] },
        { r: '7', dr: '0.5', ans: '$22\\text{ cm}^2/\\text{s}$', w: ['$11\\text{ cm}^2/\\text{s}$', '$44\\text{ cm}^2/\\text{s}$', '$14\\text{ cm}^2/\\text{s}$'] },
        { r: '7', dr: '1', ans: '$44\\text{ cm}^2/\\text{s}$', w: ['$22\\text{ cm}^2/\\text{s}$', '$88\\text{ cm}^2/\\text{s}$', '$154\\text{ cm}^2/\\text{s}$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        25,
        'm9-t25-p5',
        'বৃত্ত ক্ষেত্রফল পরিবর্তনের হার',
        `একটি বৃত্তাকার থালার ব্যাসার্ধ $${c.dr}\\text{ cm/s}$ হারে বাড়ছে। ব্যাসার্ধ $${c.r}\\text{ cm}$ হলে ক্ষেত্রফল বৃদ্ধির হার কত?`,
        c.ans,
        c.w,
        '$\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$ ($\\pi \\approx \\frac{22}{7}$)',
        '$\\pi = \\frac{22}{7}$ বসিয়ে $7$ বা $3.5$ কেটে ৫ সেকেন্ডে গুণ করো।',
        [`$\\frac{dA}{dt} = 2\\cdot\\frac{22}{7}\\cdot ${c.r}\\cdot ${c.dr} = ${c.ans.slice(1, -1)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm9-t25-p6',
    patternLabel: 'পরিধি-হার ও গোলকের আয়তন-হার',
    generate: (rng, stage) => {
      const cases = [
        {
          q: 'একটি গোলাকার বুদবুদের আয়তন বৃদ্ধির হার তার ব্যাসার্ধ বৃদ্ধির হারের কত গুণ?',
          ans: '$4\\pi r^2$',
          w: ['$2\\pi r$', '$4\\pi r$', '$\\frac{4}{3}\\pi r^3$'],
          exp: '$V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2\\frac{dr}{dt}$',
        },
        {
          q: 'বৃত্তের পরিধি $a$ ফুট/সে. হারে বাড়লে ব্যাসার্ধ বৃদ্ধির হার কত?',
          ans: '$\\frac{a}{2\\pi}$',
          w: ['$\\frac{2\\pi}{a}$', '$a$', '$2\\pi a$'],
          exp: '$C = 2\\pi r \\implies 2\\pi\\frac{dr}{dt} = a \\implies \\frac{dr}{dt} = \\frac{a}{2\\pi}$',
        },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        25,
        'm9-t25-p6',
        'গোলক ও পরিধি হার',
        c.q,
        c.ans,
        c.w,
        '$\\frac{dC}{dt}=2\\pi\\frac{dr}{dt},\\; \\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}$',
        'জ্যামিতিক সূত্রকে $t$-এর সাপেক্ষে একবার অন্তরীকরণ করো।',
        [c.exp],
        rng,
        stage
      );
    },
  },
];

export const CH09_DIFFERENTIATION_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  17: toSmartDefs(T17_PATTERNS),
  18: toSmartDefs(T18_PATTERNS),
  19: toSmartDefs(T19_PATTERNS),
  20: toSmartDefs(T20_PATTERNS),
  21: toSmartDefs(T21_PATTERNS),
  22: toSmartDefs(T22_PATTERNS),
  23: toSmartDefs(T23_PATTERNS),
  24: toSmartDefs(T24_PATTERNS),
  25: toSmartDefs(T25_PATTERNS),
};
