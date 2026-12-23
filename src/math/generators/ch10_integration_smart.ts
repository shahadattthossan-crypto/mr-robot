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

function buildShuffledOptions(
  correct: string,
  distractors: readonly string[],
  rng: Rng = Math.random
): { options: [string, string, string, string]; correctIndex: number } {
  const unique: string[] = [correct];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  let pad = 1;
  while (unique.length < 4) {
    const cand = `$${pad * 7}$`;
    if (!unique.includes(cand)) unique.push(cand);
    pad++;
  }
  const shuffled = shuffle(unique, rng);
  return {
    options: shuffled as [string, string, string, string],
    correctIndex: shuffled.indexOf(correct),
  };
}

function makeSmart(
  typeId: number,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  formulaLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random
): GeneratedQuestion {
  const { options, correctIndex } = buildShuffledOptions(correct, distractors, rng);
  return {
    signature: `m10-smart-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    patternId,
    patternLabel,
    formulaIndex,
    formulaLabel,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 26 SMART: মৌলিক সূত্র, রিভার্স অন্তরজ ও e^x[f(x)+f'(x)] হ্যাক
// =========================================================================
const T26_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t26-p1',
    label: 'e^x[f(x)+f\'(x)] ২-সেকেন্ড হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '\\tan x + \\sec^2 x', ans: '$e^x\\tan x + C$', fx: '\\tan x', d: ['$e^x\\sec^2 x + C$', '$-e^x\\tan x + C$', '$e^x\\sec x + C$'] },
        { expr: '\\sin x + \\cos x', ans: '$e^x\\sin x + C$', fx: '\\sin x', d: ['$e^x\\cos x + C$', '$-e^x\\sin x + C$', '$-e^x\\cos x + C$'] },
        { expr: '\\ln x + \\frac{1}{x}', ans: '$e^x\\ln x + C$', fx: '\\ln x', d: ['$\\frac{e^x}{x} + C$', '$-e^x\\ln x + C$', '$\\frac{e^x}{x^2} + C$'] },
        { expr: '\\frac{1}{x} - \\frac{1}{x^2}', ans: '$\\frac{e^x}{x} + C$', fx: '\\frac{1}{x}', d: ['$-\\frac{e^x}{x^2} + C$', '$\\frac{e^x}{x^2} + C$', '$-\\frac{e^x}{x} + C$'] },
        { expr: '\\frac{1}{1-x} + \\frac{1}{(1-x)^2}', ans: '$\\frac{e^x}{1-x} + C$', fx: '\\frac{1}{1-x}', d: ['$\\frac{e^x}{(1-x)^2} + C$', '$e^x(1-x) + C$', '$-\\frac{e^x}{1-x} + C$'] },
        { expr: '\\sec x + \\sec x\\tan x', ans: '$e^x\\sec x + C$', fx: '\\sec x', d: ['$e^x\\tan x + C$', '$e^x\\sec^2 x + C$', '$-e^x\\sec x + C$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        26, 'm10-t26-p1', 'e^x[f+f\'] হ্যাক', 0, 'e^x[f+f\'] শর্টকাট', stage,
        `$\\int e^x\\left(${c.expr}\\right)\\,dx$ এর মান কোনটি?`,
        c.ans, c.d,
        '$\\int e^x[f(x)+f\'(x)]\\,dx = e^x f(x)+C$',
        `এখানে $f(x) = ${c.fx}$ এবং দ্বিতীয় পদটি তার অন্তরজ $f'(x)$।`,
        [`সরাসরি উত্তর $= e^x f(x) + C = ${c.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t26-p2',
    label: 'a^(bx) ও e^(kx) সূচকীয় যোগজ',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 5, 7], rng);
      const b = pick([2, 3, 4, 5], rng);
      const ans = `$\\frac{${a}^{${b}x}}{${b}\\ln ${a}} + C$`;
      return makeSmart(
        26, 'm10-t26-p2', 'a^(bx) সূচকীয় যোগজ', 1, 'a^(bx) ফর্মুলা', stage,
        `$\\int ${a}^{${b}x}\\,dx = ?$`,
        ans,
        [
          `$\\frac{${a}^{${b}x}}{\\ln ${a}} + C$`,
          `$${b}\\cdot ${a}^{${b}x}\\ln ${a} + C$`,
          `$\\frac{${a}^{${b}x}}{${a}\\ln ${b}} + C$`,
        ],
        '$\\int a^{bx}\\,dx = \\frac{a^{bx}}{b\\ln a} + C$',
        `$x$-এর সহগ $${b}$ এবং ভিত্তির $\\ln ${a}$ উভয়ই হরে বসে।`,
        [`$\\int ${a}^{${b}x}\\,dx = \\frac{${a}^{${b}x}}{${b}\\ln ${a}} + C$`],
        rng
      );
    },
  },
  {
    id: 'm10-t26-p3',
    label: '1/(a²+x²) ও 1/√(a²-b²x²) ইনভার্স',
    generate: (stage, rng = Math.random) => {
      const isTan = rng() < 0.5;
      if (isTan) {
        const a = pick([2, 3, 4, 5, 6], rng);
        const ans = `$\\frac{1}{${a}}\\tan^{-1}\\left(\\frac{x}{${a}}\\right) + C$`;
        return makeSmart(
          26, 'm10-t26-p3', 'ইনভার্স স্ট্যান্ডার্ড ফর্মুলা', 1, '1/(a²+x²) সূত্র', stage,
          `$\\int \\frac{dx}{${a * a} + x^2} = ?$`,
          ans,
          [
            `$\\tan^{-1}\\left(\\frac{x}{${a}}\\right) + C$`,
            `$\\frac{1}{${a * a}}\\tan^{-1}\\left(\\frac{x}{${a}}\\right) + C$`,
            `$\\frac{1}{${a}}\\sin^{-1}\\left(\\frac{x}{${a}}\\right) + C$`,
          ],
          '$\\int \\frac{dx}{a^2+x^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C$',
          `এখানে $a^2 = ${a * a} \\implies a = ${a}$।`,
          [`$\\int \\frac{dx}{${a}^2 + x^2} = \\frac{1}{${a}}\\tan^{-1}\\left(\\frac{x}{${a}}\\right) + C$`],
          rng
        );
      }
      const pairs = [
        { a: 2, b: 3 },
        { a: 3, b: 2 },
        { a: 2, b: 5 },
        { a: 3, b: 4 },
        { a: 5, b: 2 },
      ];
      const p = pick(pairs, rng);
      const ans = `$\\frac{1}{${p.b}}\\sin^{-1}\\left(\\frac{${p.b}x}{${p.a}}\\right) + C$`;
      return makeSmart(
        26, 'm10-t26-p3', 'ইনভার্স স্ট্যান্ডার্ড ফর্মুলা', 1, '1/√(a²-b²x²) সূত্র', stage,
        `$\\int \\frac{dx}{\\sqrt{${p.a * p.a} - ${p.b * p.b}x^2}} = ?$`,
        ans,
        [
          `$\\sin^{-1}\\left(\\frac{${p.b}x}{${p.a}}\\right) + C$`,
          `$\\frac{1}{${p.a}}\\sin^{-1}\\left(\\frac{${p.b}x}{${p.a}}\\right) + C$`,
          `$\\frac{1}{${p.b}}\\tan^{-1}\\left(\\frac{${p.b}x}{${p.a}}\\right) + C$`,
        ],
        '$\\int \\frac{dx}{\\sqrt{a^2-(bx)^2}} = \\frac{1}{b}\\sin^{-1}\\left(\\frac{bx}{a}\\right) + C$',
        `$a=${p.a}, b=${p.b}$ — সামনে $x$-এর সহগ $${p.b}$ দিয়ে ভাগ দাও।`,
        [`$\\frac{1}{${p.b}}\\sin^{-1}\\left(\\frac{${p.b}x}{${p.a}}\\right) + C$`],
        rng
      );
    },
  },
  {
    id: 'm10-t26-p4',
    label: '1/(k√x) ও √(e^(kx)) দ্রুত ফর্মুলা',
    generate: (stage, rng = Math.random) => {
      const isRootX = rng() < 0.5;
      if (isRootX) {
        const k = pick([3, 5, 7, 9], rng);
        const ans = `$\\frac{2}{${k}}\\sqrt{x} + C$`;
        return makeSmart(
          26, 'm10-t26-p4', 'রুট যোগজ শর্টকাট', 2, '1/(k√x) সূত্র', stage,
          `$\\int \\frac{1}{${k}\\sqrt{x}}\\,dx = ?$`,
          ans,
          [
            `$-\\frac{2}{${k}}\\sqrt{x} + C$`,
            `$\\frac{${k}}{2}\\sqrt{x} + C$`,
            `$\\frac{1}{2${k}\\sqrt{x}} + C$`,
          ],
          '$\\int \\frac{dx}{\\sqrt{x}} = 2\\sqrt{x} + C$',
          `$\\frac{1}{${k}}$ ধ্রুবক বাইরে রেখে $2\\sqrt{x}$ গুণ করো।`,
          [`$\\frac{1}{${k}}\\cdot 2\\sqrt{x} + C = \\frac{2}{${k}}\\sqrt{x} + C$`],
          rng
        );
      }
      const n = pick([1, 3, 5], rng);
      const ans = `$\\frac{2}{${n}}e^{\\frac{${n === 1 ? '' : n}x}{2}} + C$`;
      const disp = n === 1 ? `$2e^{\\frac{x}{2}} + C$` : ans;
      return makeSmart(
        26, 'm10-t26-p4', 'রুট যোগজ শর্টকাট', 1, '√(e^(nx)) সূত্র', stage,
        `$\\int \\sqrt{e^{${n === 1 ? '' : n}x}}\\,dx = ?$`,
        disp,
        [
          `$\\frac{${n}}{2}e^{\\frac{${n === 1 ? '' : n}x}{2}} + C$`,
          `$e^{\\frac{${n === 1 ? '' : n}x}{2}} + C$`,
          `$\\frac{2}{3}(e^{${n === 1 ? '' : n}x})^{3/2} + C$`,
        ],
        '$\\int e^{kx}\\,dx = \\frac{e^{kx}}{k} + C$',
        `$\\sqrt{e^{${n === 1 ? '' : n}x}} = e^{\\frac{${n === 1 ? '' : n}}{2}x}$, তাই $\\frac{${n}}{2}$ দিয়ে ভাগ দাও।`,
        [`$\\int e^{\\frac{${n === 1 ? '' : n}x}{2}}\\,dx = ${disp.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t26-p5',
    label: 'রিভার্স অন্তরজ (∫f(x)dx = g(x) ⇒ f(x))',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: '\\ln(\\ln x)', ans: '$\\frac{1}{x\\ln x}$', d: ['$\\frac{x}{\\ln x}$', '$\\frac{1}{\\ln x}$', '$x\\ln x$'] },
        { g: 'x - \\ln x^2', ans: '$\\frac{x-2}{x}$', d: ['$\\frac{1-2x}{x^2}$', '$\\frac{x+2}{x}$', '$1 - \\frac{1}{x^2}$'] },
        { g: 'x - \\ln x^3', ans: '$\\frac{x-3}{x}$', d: ['$\\frac{1-3x}{x^2}$', '$\\frac{x+3}{x}$', '$\\frac{3}{x}$'] },
        { g: '\\ln\\left(\\frac{x-3}{x-2}\\right)', ans: '$\\frac{1}{(x-3)(x-2)}$', d: ['$\\frac{-1}{(x-3)(x-2)}$', '$\\frac{x-2}{x-3}$', '$\\frac{2x-5}{(x-3)(x-2)}$'] },
        { g: '\\ln\\left(\\frac{x-4}{x-3}\\right)', ans: '$\\frac{1}{(x-4)(x-3)}$', d: ['$\\frac{-1}{(x-4)(x-3)}$', '$\\frac{x-3}{x-4}$', '$\\frac{1}{x-4}$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        26, 'm10-t26-p5', 'রিভার্স অন্তরজ হ্যাক', 2, 'f(x) = g\'(x)', stage,
        `যদি $\\int f(x)\\,dx = ${c.g} + C$ হয়, তবে $f(x) = ?$`,
        c.ans, c.d,
        '$\\int f(x)\\,dx = g(x)+C \\implies f(x) = g\'(x)$',
        'সমাকলনের বিপরীত হলো অন্তরীকরণ—ডানপক্ষ অন্তরীকরণ করলেই $f(x)$!',
        [`$f(x) = \\frac{d}{dx}\\left(${c.g}\\right) = ${c.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t26-p6',
    label: 'xe^x/(x+a)² ও e^x cos x(1+tan x)',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      const ans = `$\\frac{e^x}{x+${a}} + C$`;
      const numExpr = a === 1 ? 'x' : `(x+${a - 1})`;
      return makeSmart(
        26, 'm10-t26-p6', 'ভগ্নাংশ e^x[f+f\'] হ্যাক', 0, 'e^x/(x+a) প্যাটার্ন', stage,
        `$\\int \\frac{${numExpr}e^x}{(x+${a})^2}\\,dx$ এর মান কোনটি?`,
        ans,
        [
          `$\\frac{xe^x}{x+${a}} + C$`,
          `$\\frac{e^x}{(x+${a})^2} + C$`,
          `$-\\frac{e^x}{x+${a}} + C$`,
        ],
        '$\\int e^x\\left(\\frac{1}{x+a} - \\frac{1}{(x+a)^2}\\right)dx = \\frac{e^x}{x+a}+C$',
        `লবকে $(x+${a}) - 1$ আকারে ভাঙলেই $e^x[f(x)+f'(x)]$ মিলে যায়!`,
        [`$\\frac{(x+${a})-1}{(x+${a})^2} = \\frac{1}{x+${a}} - \\frac{1}{(x+${a})^2}$`, `উত্তর $= \\frac{e^x}{x+${a}} + C$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 27 SMART: প্রতিস্থাপন হ্যাক (f'/f, f'/√f, e^x+e^-x ও পূর্ণবর্গ)
// =========================================================================
const T27_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t27-p1',
    label: '1/(e^(ax)+e^(-ax)) হ্যাক',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4, 5], rng);
      const ax = a === 1 ? 'x' : `${a}x`;
      const ans = a === 1 ? `$\\tan^{-1}(e^x) + C$` : `$\\frac{1}{${a}}\\tan^{-1}(e^{${ax}}) + C$`;
      return makeSmart(
        27, 'm10-t27-p1', 'e^(ax)+e^(-ax) হ্যাক', 1, '1/(e^(ax)+e^(-ax))', stage,
        `$\\int \\frac{dx}{e^{${ax}} + e^{-${ax}}} = ?$`,
        ans,
        [
          `$\\tan^{-1}(e^{${a === 1 ? '2x' : ax}}) + C$`,
          `$\\frac{1}{${a === 1 ? 2 : a}}\\tan^{-1}(e^{-${ax}}) + C$`,
          `$\\sin^{-1}(e^{${ax}}) + C$`,
        ],
        '$\\int \\frac{dx}{e^{ax}+e^{-ax}} = \\frac{1}{a}\\tan^{-1}(e^{ax}) + C$',
        `লব-হরকে $e^{${ax}}$ দিয়ে গুণ করে $z = e^{${ax}}$ ধরো।`,
        [`$\\int \\frac{e^{${ax}}\\,dx}{(e^{${ax}})^2+1} = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t27-p2',
    label: 'f\'(x)/f(x) লগ প্রতিস্থাপন',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4], rng);
      const kx = k === 1 ? 'x' : `${k}x`;
      const ans = k === 1 ? `$\\ln|e^x + e^{-x}| + C$` : `$\\frac{1}{${k}}\\ln|e^{${kx}} + e^{-${kx}}| + C$`;
      return makeSmart(
        27, 'm10-t27-p2', 'f\'(x)/f(x) লগ হ্যাক', 0, '∫f\'/f = ln|f|', stage,
        `$\\int \\frac{e^{${kx}} - e^{-${kx}}}{e^{${kx}} + e^{-${kx}}}\\,dx = ?$`,
        ans,
        [
          `$\\ln|e^{${kx}} - e^{-${kx}}| + C$`,
          `$${k}\\ln|e^{${kx}} + e^{-${kx}}| + C$`,
          `$\\tan^{-1}(e^{${kx}}) + C$`,
        ],
        '$\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$',
        `হরের অন্তরজ $${k}(e^{${kx}} - e^{-${kx}})$, তাই $\\frac{1}{${k}}$ সামনে আসবে।`,
        [`$u = e^{${kx}} + e^{-${kx}} \\implies du = ${k}(e^{${kx}}-e^{-${kx}})dx$`, `উত্তর $= ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t27-p3',
    label: 'e^(kx+e^(kx)) ও e^(a√x)/√x',
    generate: (stage, rng = Math.random) => {
      const isExp = rng() < 0.5;
      if (isExp) {
        const k = pick([1, 2, 3], rng);
        const kx = k === 1 ? 'x' : `${k}x`;
        const ans = k === 1 ? `$e^{e^x} + C$` : `$\\frac{1}{${k}}e^{e^{${kx}}} + C$`;
        return makeSmart(
          27, 'm10-t27-p3', 'সূচক চেইন প্রতিস্থাপন', 1, 'e^(kx+e^(kx))', stage,
          `$\\int e^{${kx} + e^{${kx}}}\\,dx = ?$`,
          ans,
          [
            `$e^{${kx} + e^{${kx}}} + C$`,
            `$${k === 1 ? 2 : k}e^{e^{${kx}}} + C$`,
            `$e^{${kx}} + C$`,
          ],
          '$\\int e^{kx}\\cdot e^{e^{kx}}\\,dx = \\frac{1}{k}e^{e^{kx}} + C$',
          `$z = e^{${kx}} \\implies dz = ${k === 1 ? '' : k}e^{${kx}}\\,dx$।`,
          [`$\\int e^{e^{${kx}}} \\cdot e^{${kx}}\\,dx = ${ans.slice(1, -1)}$`],
          rng
        );
      }
      const a = pick([1, 2, 3, 5], rng);
      const ax = a === 1 ? '\\sqrt{x}' : `${a}\\sqrt{x}`;
      const ans = `$${fmtFrac(2, a)}e^{${ax}} + C$`;
      return makeSmart(
        27, 'm10-t27-p3', 'সূচক চেইন প্রতিস্থাপন', 1, 'e^(a√x)/√x', stage,
        `$\\int \\frac{e^{${ax}}}{\\sqrt{x}}\\,dx = ?$`,
        ans,
        [
          `$${a === 1 ? '\\frac{1}{2}' : a}e^{${ax}} + C$`,
          `$e^{${ax}} + C$`,
          `$-${fmtFrac(2, a)}e^{${ax}} + C$`,
        ],
        '$\\int \\frac{e^{a\\sqrt{x}}}{\\sqrt{x}}\\,dx = \\frac{2}{a}e^{a\\sqrt{x}} + C$',
        `$z = ${ax} \\implies \\frac{dx}{\\sqrt{x}} = ${fmtFrac(2, a)}dz$।`,
        [`$${fmtFrac(2, a)}\\int e^z\\,dz = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t27-p4',
    label: 'দ্বিঘাত হরে পূর্ণবর্গ (1/(x²+2px+r))',
    generate: (stage, rng = Math.random) => {
      const p = pick([1, 2, 3, 4], rng);
      const q = pick([2, 3, 4, 5], rng);
      const r = p * p + q * q;
      const ans = `$\\frac{1}{${q}}\\tan^{-1}\\left(\\frac{x+${p}}{${q}}\\right) + C$`;
      return makeSmart(
        27, 'm10-t27-p4', 'পূর্ণবর্গ tan^-1 হ্যাক', 2, '1/((x+p)²+q²)', stage,
        `$\\int \\frac{dx}{x^2 + ${2 * p}x + ${r}} = ?$`,
        ans,
        [
          `$\\tan^{-1}\\left(\\frac{x+${p}}{${q}}\\right) + C$`,
          `$\\frac{1}{${q}}\\tan^{-1}\\left(\\frac{${q}}{x+${p}}\\right) + C$`,
          `$\\frac{1}{${p}}\\tan^{-1}\\left(\\frac{x+${p}}{${q}}\\right) + C$`,
        ],
        '$\\int \\frac{dx}{(x+p)^2+q^2} = \\frac{1}{q}\\tan^{-1}\\left(\\frac{x+p}{q}\\right)+C$',
        `$x^2+${2 * p}x+${r} = (x+${p})^2 + ${q}^2 \\implies q=${q}$।`,
        [`$\\frac{1}{${q}}\\tan^{-1}\\left(\\frac{x+${p}}{${q}}\\right) + C$`],
        rng
      );
    },
  },
  {
    id: 'm10-t27-p5',
    label: 'e^(a sin^-1 x)/√(1-x²) ও cos^-1',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      const isCos = rng() < 0.5;
      const fn = isCos ? '\\cos^{-1}x' : '\\sin^{-1}x';
      const ax = a === 1 ? fn : `${a}${fn}`;
      const coeff = isCos ? (a === 1 ? '-' : `-\\frac{1}{${a}}`) : (a === 1 ? '' : `\\frac{1}{${a}}`);
      const wrongCoeff = isCos ? (a === 1 ? '' : `\\frac{1}{${a}}`) : (a === 1 ? '-' : `-\\frac{1}{${a}}`);
      const ans = `$${coeff}e^{${ax}} + C$`;
      return makeSmart(
        27, 'm10-t27-p5', 'ইনভার্স সূচক প্রতিস্থাপন', 2, 'e^(a inv)/√(1-x²)', stage,
        `$\\int \\frac{e^{${ax}}}{\\sqrt{1-x^2}}\\,dx = ?$`,
        ans,
        [
          `$${wrongCoeff}e^{${ax}} + C$`,
          `$${a === 1 ? 2 : a}e^{${ax}} + C$`,
          `$${coeff}${fn} + C$`,
        ],
        '$\\int e^{u}\\,du = e^{u}+C$',
        isCos ? '$\\cos^{-1}x$-এর অন্তরজে মাইনাস ($-$) আসে।' : '$\\sin^{-1}x$-এর অন্তরজ $+\\frac{1}{\\sqrt{1-x^2}}$।',
        [`$u = ${ax}$ ধরলে উত্তর $= ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t27-p6',
    label: '1/(x(k+ln x)²) ও x/√(a+x²)',
    generate: (stage, rng = Math.random) => {
      const isLog = rng() < 0.5;
      if (isLog) {
        const k = pick([1, 2, 3, 5], rng);
        const ans = `$-\\frac{1}{${k} + \\ln x} + C$`;
        return makeSmart(
          27, 'm10-t27-p6', 'লগ-পাওয়ার ও রুট প্রতিস্থাপন', 2, '1/(x(k+ln x)²)', stage,
          `$\\int \\frac{dx}{x(${k} + \\ln x)^2} = ?$`,
          ans,
          [
            `$\\frac{1}{${k} + \\ln x} + C$`,
            `$\\ln(${k} + \\ln x) + C$`,
            `$-\\frac{1}{(${k} + \\ln x)^3} + C$`,
          ],
          '$\\int \\frac{du}{u^2} = -\\frac{1}{u} + C$',
          `$u = ${k}+\\ln x \\implies du = \\frac{dx}{x}$।`,
          [`$\\int u^{-2}\\,du = -\\frac{1}{${k}+\\ln x} + C$`],
          rng
        );
      }
      const a = pick([1, 4, 5, 9], rng);
      const ans = `$\\sqrt{${a}+x^2} + C$`;
      return makeSmart(
        27, 'm10-t27-p6', 'লগ-পাওয়ার ও রুট প্রতিস্থাপন', 0, 'f\'/√f = 2√f', stage,
        `$\\int \\frac{x}{\\sqrt{${a}+x^2}}\\,dx = ?$`,
        ans,
        [
          `$2\\sqrt{${a}+x^2} + C$`,
          `$\\frac{1}{2}\\sqrt{${a}+x^2} + C$`,
          `$\\ln\\sqrt{${a}+x^2} + C$`,
        ],
        '$\\int \\frac{f\'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)} + C$',
        `$\\frac{1}{2}\\int \\frac{2x}{\\sqrt{${a}+x^2}}\\,dx = \\frac{1}{2}\\cdot 2\\sqrt{${a}+x^2}$।`,
        [`$\\sqrt{${a}+x^2} + C$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 28 SMART: ত্রিকোণমিতিক যোগজ ও UV আংশিক সমাকলন
// =========================================================================
const T28_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t28-p1',
    label: '1/(1 + b cos²x) শর্টকাট',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const b = k * k - 1;
      const ans = `$\\frac{1}{${k}}\\tan^{-1}\\left(\\frac{\\tan x}{${k}}\\right) + C$`;
      return makeSmart(
        28, 'm10-t28-p1', '1/(1+b cos²x) হ্যাক', 0, 'sec²x ভাগ শর্টকাট', stage,
        `$\\int \\frac{dx}{1 + ${b}\\cos^2 x} = ?$`,
        ans,
        [
          `$\\tan^{-1}\\left(\\frac{\\tan x}{${k}}\\right) + C$`,
          `$\\frac{1}{${b}}\\tan^{-1}\\left(\\frac{\\tan x}{${k}}\\right) + C$`,
          `$${k}\\tan^{-1}\\left(\\frac{\\tan x}{${k}}\\right) + C$`,
        ],
        '$\\int \\frac{dx}{1+b\\cos^2 x} = \\frac{1}{\\sqrt{1+b}}\\tan^{-1}\\left(\\frac{\\tan x}{\\sqrt{1+b}}\\right)+C$',
        `$\\sqrt{1+${b}} = ${k}$ সরাসরি বসাও!`,
        [`$\\cos^2 x$ দিয়ে ভাগ: $\\int \\frac{\\sec^2 x\\,dx}{${k}^2+\\tan^2 x} = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t28-p2',
    label: 'sin²(ax) ফাস্ট ফর্মুলা',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const d = 4 * a;
      const ans = `$\\frac{1}{${d}}(${2 * a}x - \\sin ${2 * a}x) + C$`;
      return makeSmart(
        28, 'm10-t28-p2', 'sin²(ax) ফর্মুলা', 0, 'sin²(ax) সূত্র', stage,
        `$\\int \\sin^2 ${a}x\\,dx = ?$`,
        ans,
        [
          `$\\frac{1}{${d}}(${2 * a}x + \\sin ${2 * a}x) + C$`,
          `$\\frac{1}{${2 * a}}(${2 * a}x - \\sin ${2 * a}x) + C$`,
          `$${2 * a}x - \\sin ${2 * a}x + C$`,
        ],
        '$\\int \\sin^2 ax\\,dx = \\frac{x}{2} - \\frac{\\sin 2ax}{4a} + C$',
        `$\\frac{1}{2}\\int(1-\\cos ${2 * a}x)\\,dx = \\frac{1}{${d}}(${2 * a}x - \\sin ${2 * a}x)$।`,
        [`$\\frac{1}{2}\\left(x - \\frac{\\sin ${2 * a}x}{${2 * a}}\\right) = \\frac{1}{${d}}(${2 * a}x - \\sin ${2 * a}x) + C$`],
        rng
      );
    },
  },
  {
    id: 'm10-t28-p3',
    label: '1/(cos²x √(k+tan x)) হ্যাক',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4, 5], rng);
      const ans = `$2\\sqrt{${k} + \\tan x} + C$`;
      return makeSmart(
        28, 'm10-t28-p3', 'sec²x/√(k+tan x) হ্যাক', 0, 'f\'/√f ত্রিকোণমিতি', stage,
        `$\\int \\frac{dx}{\\cos^2 x\\sqrt{${k} + \\tan x}} = ?$`,
        ans,
        [
          `$\\sqrt{${k} + \\tan x} + C$`,
          `$\\frac{1}{2}\\sqrt{${k} + \\tan x} + C$`,
          `$2\\sqrt{${k} + \\tan^2 x} + C$`,
        ],
        '$\\int \\frac{\\sec^2 x\\,dx}{\\sqrt{k+\\tan x}} = 2\\sqrt{k+\\tan x} + C$',
        `$\\frac{1}{\\cos^2 x} = \\sec^2 x = (k+\\tan x)'$, তাই সরাসরি $2\\sqrt{k+\\tan x}$!`,
        [`$\\int \\frac{d(${k}+\\tan x)}{\\sqrt{${k}+\\tan x}} = 2\\sqrt{${k}+\\tan x} + C$`],
        rng
      );
    },
  },
  {
    id: 'm10-t28-p4',
    label: 'ln x ও নির্দিষ্ট ∫₁^k ln x dx',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const ans = `$${k}\\ln ${k} - ${k - 1}$`;
      return makeSmart(
        28, 'm10-t28-p4', 'নির্দিষ্ট ∫ ln x dx', 1, '∫ ln x = x ln x - x', stage,
        `$\\int_1^{${k}} \\ln x\\,dx = ?$`,
        ans,
        [
          `$${k}\\ln ${k} - ${k}$`,
          `$${k}\\ln ${k} + ${k - 1}$`,
          `$\\ln ${k} - 1$`,
        ],
        '$\\int_1^k \\ln x\\,dx = [x\\ln x - x]_1^k = k\\ln k - (k - 1)$',
        `$x=1$-এ মান $-1$, বিয়োগ হয়ে $+1$ যোগ হয়।`,
        [`$(${k}\\ln ${k} - ${k}) - (0 - 1) = ${k}\\ln ${k} - ${k - 1}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t28-p5',
    label: 'xe^(ax) DI-টেবিল UV হ্যাক',
    generate: (stage, rng = Math.random) => {
      const a = pick([-1, 2, -2, 3], rng);
      const ax = a === -1 ? '-x' : `${a}x`;
      let ans = '';
      let d: string[] = [];
      if (a === -1) {
        ans = `$-xe^{-x} - e^{-x} + C$`;
        d = [`$-xe^{-x} + e^{-x} + C$`, `$xe^{-x} - e^{-x} + C$`, `$-xe^{-x} - e^x + C$`];
      } else if (a === 2) {
        ans = `$\\frac{x}{2}e^{2x} - \\frac{1}{4}e^{2x} + C$`;
        d = [`$\\frac{x}{2}e^{2x} + \\frac{1}{4}e^{2x} + C$`, `$2xe^{2x} - 4e^{2x} + C$`, `$\\frac{x}{2}e^{2x} - \\frac{1}{2}e^{2x} + C$`];
      } else if (a === -2) {
        ans = `$-\\frac{x}{2}e^{-2x} - \\frac{1}{4}e^{-2x} + C$`;
        d = [`$-\\frac{x}{2}e^{-2x} + \\frac{1}{4}e^{-2x} + C$`, `$\\frac{x}{2}e^{-2x} - \\frac{1}{4}e^{-2x} + C$`, `$-2xe^{-2x} - 4e^{-2x} + C$`];
      } else {
        ans = `$\\frac{x}{3}e^{3x} - \\frac{1}{9}e^{3x} + C$`;
        d = [`$\\frac{x}{3}e^{3x} + \\frac{1}{9}e^{3x} + C$`, `$3xe^{3x} - 9e^{3x} + C$`, `$\\frac{x}{3}e^{3x} - \\frac{1}{3}e^{3x} + C$`];
      }
      return makeSmart(
        28, 'm10-t28-p5', 'xe^(ax) UV হ্যাক', 1, 'DI Tabular UV', stage,
        `$\\int xe^{${ax}}\\,dx = ?$`,
        ans, d,
        '$\\int xe^{ax}\\,dx = \\frac{x}{a}e^{ax} - \\frac{1}{a^2}e^{ax} + C$',
        'DI নিয়মে প্রথম পদে $\\frac{1}{a}$, দ্বিতীয় পদে $-\\frac{1}{a^2}$ বসে।',
        [`$\\frac{x}{${a}}e^{${ax}} - \\frac{1}{${a * a}}e^{${ax}} + C = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t28-p6',
    label: 'ইনভার্স ও (ln x)² UV ফিক্সড রেজাল্ট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: '$\\int 2x\\tan^{-1}x\\,dx = ?$',
          ans: '$(1+x^2)\\tan^{-1}x - x + C$',
          d: ['$(1+x^2)\\tan^{-1}x + x + C$', '$x^2\\tan^{-1}x - x + C$', '$(1-x^2)\\tan^{-1}x - x + C$'],
          step: '$x^2\\tan^{-1}x - \\int\\frac{x^2}{1+x^2}dx = (1+x^2)\\tan^{-1}x - x + C$',
        },
        {
          q: '$\\int x\\sec^{-1}x\\,dx = ?$',
          ans: '$\\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{x^2-1} + C$',
          d: ['$\\frac{x^2}{2}\\sec^{-1}x + \\frac{1}{2}\\sqrt{x^2-1} + C$', '$x^2\\sec^{-1}x - \\sqrt{x^2-1} + C$', '$\\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{1-x^2} + C$'],
          step: '$\\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\int\\frac{x}{\\sqrt{x^2-1}}dx = \\frac{x^2}{2}\\sec^{-1}x - \\frac{1}{2}\\sqrt{x^2-1} + C$',
        },
        {
          q: '$\\int (\\ln x)^2\\,dx = ?$',
          ans: '$x(\\ln x)^2 - 2x\\ln x + 2x + C$',
          d: ['$x(\\ln x)^2 - 2x\\ln x - 2x + C$', '$x(\\ln x)^2 + 2x\\ln x + 2x + C$', '$x(\\ln x)^2 + 2x\\ln x - 2x + C$'],
          step: '$x(\\ln x)^2 - 2(x\\ln x - x) = x(\\ln x)^2 - 2x\\ln x + 2x + C$',
        },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        28, 'm10-t28-p6', 'হাই-ইয়েল্ড UV রেজাল্ট', 2, 'LIATE ফিক্সড UV', stage,
        c.q, c.ans, c.d,
        '$\\int u\\,dv = uv - \\int v\\,du$',
        'ভার্সিটিতে সরাসরি আসা স্ট্যান্ডার্ড UV রেজাল্ট—চিহ্ন মেলালেই ২ সেকেন্ডে উত্তর!',
        [c.step],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 29 SMART: নির্দিষ্ট যোগজ ১ — সীমা-শিফট, অযুগ্ম ও প্রপার্টি হ্যাক
// =========================================================================
const T29_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t29-p1',
    label: 'সীমা শিফট ∫ f(x+k) dx',
    generate: (stage, rng = Math.random) => {
      const b = pick([3, 4, 5, 6], rng);
      const k = pick([1, 2, 3], rng);
      const val = pick([5, 6, 8, 9, 12], rng);
      const ans = `$${val}$`;
      return makeSmart(
        29, 'm10-t29-p1', 'সীমা শিফট ইনভ্যারিয়েন্স', 0, '∫ f(x+k) = ∫ f(u)', stage,
        `$\\int_0^{${b}} f(x)\\,dx = ${val}$ হলে $\\int_{${-k}}^{${b - k}} f(x+${k})\\,dx$ এর মান কত?`,
        ans,
        [`$${val + k}$`, `$${val - k}$`, `$0$`],
        '$\\int_a^b f(x+k)\\,dx = \\int_{a+k}^{b+k} f(u)\\,du$',
        `সীমা $${-k}+${k}=0$ ও $${b - k}+${k}=${b}$ হয়ে হুবহু মূল যোগজে ফিরে আসে!`,
        [`$u=x+${k} \\implies \\int_0^{${b}} f(u)\\,du = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t29-p2',
    label: 'সীমা স্কেলিং ∫ f(px+q) ও ∫ xf(x²)',
    generate: (stage, rng = Math.random) => {
      const isSq = rng() < 0.5;
      if (isSq) {
        const val = pick([6, 8, 10, 12, 14, 18], rng);
        const ans = `$${val / 2}$`;
        return makeSmart(
          29, 'm10-t29-p2', 'স্কেলিং ও x f(x²) হ্যাক', 0, '∫ xf(x²) = ½∫ f(u)', stage,
          `$\\int_0^1 f(x)\\,dx = ${val}$ হলে $\\int_0^1 x f(x^2)\\,dx$ এর মান কত?`,
          ans,
          [`$${val}$`, `$${val * 2}$`, `$-${val / 2}$`],
          '$u=x^2 \\implies x\\,dx = \\frac{1}{2}du$',
          `সীমা $0\\to 1$ একই থাকে, শুধু সামনে $\\frac{1}{2}$ গুণ হয়।`,
          [`$\\frac{1}{2}\\times ${val} = ${val / 2}$`],
          rng
        );
      }
      const p = pick([2, 3, 4], rng);
      const q = pick([1, 2], rng);
      const val = pick([5, 7, 9, 11], rng);
      const ans = `$${fmtFrac(val, p)}$`;
      return makeSmart(
        29, 'm10-t29-p2', 'স্কেলিং ও x f(x²) হ্যাক', 0, '∫ f(px+q) = (1/p)∫ f', stage,
        `$\\int_{${q}}^{${p + q}} f(x)\\,dx = ${val}$ হলে $\\int_0^1 f(${p}x+${q})\\,dx = ?$`,
        ans,
        [`$${val}$`, `$${fmtFrac(val * p, 1)}$`, `$${fmtFrac(val + 1, p)}$`],
        '$\\int_0^1 f(px+q)\\,dx = \\frac{1}{p}\\int_q^{p+q} f(u)\\,du$',
        `$x$-এর সহগ $${p}$ দিয়ে মূল মানকে ভাগ দাও!`,
        [`$\\frac{${val}}{${p}} = ${fmtFrac(val, p)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t29-p3',
    label: 'সীমা বিভাজন ∫_a^c − ∫_a^b',
    generate: (stage, rng = Math.random) => {
      const v1 = pick([2, 3, 4, 5], rng);
      const v2 = pick([1, 2, 6, 7], rng);
      const diff = v2 - v1;
      const ans = `$${diff}$`;
      return makeSmart(
        29, 'm10-t29-p3', 'সীমা বিভাজন প্রপার্টি', 0, '∫_b^c = ∫_a^c - ∫_a^b', stage,
        `$\\int_0^2 f(x)\\,dx = ${v1}$ এবং $\\int_0^6 f(x)\\,dx = ${v2}$ হলে $\\int_2^6 f(x)\\,dx = ?$`,
        ans,
        [`$${v1 + v2}$`, `$${v1 - v2}$`, `$${diff + 2}$`],
        '$\\int_b^c f(x)\\,dx = \\int_a^c f(x)\\,dx - \\int_a^b f(x)\\,dx$',
        `বড় সীমার মান (${v2}) থেকে ছোট সীমার মান (${v1}) বিয়োগ করো।`,
        [`$${v2} - ${v1} = ${diff}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t29-p4',
    label: 'অযুগ্ম ফাংশন (=0) ও King প্রপার্টি (=π/4)',
    generate: (stage, rng = Math.random) => {
      const isKing = rng() < 0.5;
      if (isKing) {
        const n = pick([1, 2, 3, 4, 5], rng);
        const tn = n === 1 ? '\\tan x' : `\\tan^{${n}} x`;
        return makeSmart(
          29, 'm10-t29-p4', 'অযুগ্ম ও King প্রপার্টি', 1, 'King Property = π/4', stage,
          `$\\int_0^{\\pi/2} \\frac{dx}{1 + ${tn}} = ?$`,
          '$\\frac{\\pi}{4}$',
          ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$0$'],
          '$\\int_0^{\\pi/2} \\frac{dx}{1+\\tan^n x} = \\frac{\\pi}{4}$',
          'যেকোনো ঘাত $n$-এর জন্যই King প্রপার্টি থেকে মান সর্বদা $\\frac{\\pi}{4}$!',
          ['$2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$'],
          rng
        );
      }
      const a = pick([2, 3, 5, 7], rng);
      const expr = pick(['x^3\\cos x', 'x\\sin^2 x', 'x^5 + 3x', '\\sin^3 x'], rng);
      return makeSmart(
        29, 'm10-t29-p4', 'অযুগ্ম ও King প্রপার্টি', 1, 'অযুগ্ম ফাংশন = 0', stage,
        `$\\int_{-${a}}^{${a}} (${expr})\\,dx = ?$`,
        '$0$',
        [`$${a}$`, `$${2 * a}$`, `$1$`],
        '$f(-x) = -f(x) \\implies \\int_{-a}^a f(x)\\,dx = 0$',
        `$f(x) = ${expr}$ একটি অযুগ্ম ফাংশন, তাই প্রতিসম সীমায় মান শূন্য!`,
        ['অযুগ্ম ফাংশন হওয়ায় সরাসরি উত্তর $= 0$'],
        rng
      );
    },
  },
  {
    id: 'm10-t29-p5',
    label: 'লাইবনিৎস নিয়ম ও চরম মান',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5, 6], rng);
      const c = k + 5;
      const ans = `$${k}$`;
      return makeSmart(
        29, 'm10-t29-p5', 'লাইবনিৎস চরম মান হ্যাক', 2, 'F\'(x) = f(x) = 0', stage,
        `$x$-এর কোন মানের জন্য $F(x) = \\int_0^x \\frac{t-${k}}{${c * c}-t^2}\\,dt$ এর চরম মান পাওয়া যাবে?`,
        ans,
        [`$-${k}$`, `$${c}$`, `$0$`],
        '$F\'(x) = f(x) = 0$',
        'সমাকলন না করেই লাইবনিৎস নিয়মে লব $= 0$ বসাও!',
        [`$F'(x) = \\frac{x-${k}}{${c * c}-x^2} = 0 \\implies x = ${k}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t29-p6',
    label: 'বিটা ফাংশন ∫₀¹ x^m (1-x)^n dx',
    generate: (stage, rng = Math.random) => {
      const combos = [
        { m: 2, n: 3, den: 60 },
        { m: 3, n: 2, den: 60 },
        { m: 2, n: 4, den: 105 },
        { m: 3, n: 3, den: 140 },
        { m: 4, n: 5, den: 1260 },
        { m: 3, n: 4, den: 280 },
      ];
      const c = pick(combos, rng);
      const ans = `$\\frac{1}{${c.den}}$`;
      return makeSmart(
        29, 'm10-t29-p6', 'বিটা শর্টকাট m!n!/(m+n+1)!', 2, 'বিটা ফাংশন হ্যাক', stage,
        `$\\int_0^1 x^{${c.m}}(1-x)^{${c.n}}\\,dx = ?$`,
        ans,
        [
          `$\\frac{1}{${c.den * 2}}$`,
          `$\\frac{1}{${Math.max(10, Math.round(c.den / 2))}}$`,
          `$\\frac{1}{${c.den + 20}}$`,
        ],
        '$\\int_0^1 x^m(1-x)^n\\,dx = \\frac{m!\\,n!}{(m+n+1)!}$',
        `বিস্তৃতি ছাড়াই সরাসরি $\\frac{${c.m}!\\,${c.n}!}{${c.m + c.n + 1}!}$ হিসাব করো!`,
        [`$\\frac{${c.m}!\\,${c.n}!}{${c.m + c.n + 1}!} = \\frac{1}{${c.den}}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 30 SMART: নির্দিষ্ট যোগজ ২ — প্রতিস্থাপন, লগ-সূচক ও ত্রিকোণমিতিক লিমিট
// =========================================================================
const T30_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t30-p1',
    label: '1/(1±sin x) ও 1/(1+cos x) নির্দিষ্ট লিমিট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\int_0^{\\pi/4} \\frac{dx}{1+\\sin x} = ?$', ans: '$2-\\sqrt{2}$', d: ['$2+\\sqrt{2}$', '$\\sqrt{2}$', '$\\sqrt{2}-1$'], st: '$[\\tan x-\\sec x]_0^{\\pi/4} = (1-\\sqrt{2})-(0-1) = 2-\\sqrt{2}$' },
        { q: '$\\int_0^{\\pi/4} \\frac{dx}{1-\\sin x} = ?$', ans: '$\\sqrt{2}$', d: ['$2-\\sqrt{2}$', '$2+\\sqrt{2}$', '$1+\\sqrt{2}$'], st: '$[\\tan x+\\sec x]_0^{\\pi/4} = (1+\\sqrt{2})-1 = \\sqrt{2}$' },
        { q: '$\\int_0^{\\pi/3} \\frac{dx}{1-\\sin x} = ?$', ans: '$1+\\sqrt{3}$', d: ['$1-\\sqrt{3}$', '$2+\\sqrt{3}$', '$2\\sqrt{3}$'], st: '$[\\tan x+\\sec x]_0^{\\pi/3} = (\\sqrt{3}+2)-1 = 1+\\sqrt{3}$' },
        { q: '$\\int_0^{\\pi/2} \\frac{dx}{1+\\cos x} = ?$', ans: '$1$', d: ['$\\frac{\\pi}{4}$', '$2$', '$\\sqrt{2}$'], st: '$[\\tan(x/2)]_0^{\\pi/2} = \\tan(\\pi/4) = 1$' },
        { q: '$\\int_0^{\\pi/2} \\sqrt{1+\\sin x}\\,dx = ?$', ans: '$2$', d: ['$\\sqrt{2}$', '$\\frac{\\pi}{2}$', '$1$'], st: '$\\int_0^{\\pi/2}(\\sin\\frac{x}{2}+\\cos\\frac{x}{2})dx = 2$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        30, 'm10-t30-p1', '1/(1±sin x) ফিক্সড লিমিট', 0, 'tan x ∓ sec x হ্যাক', stage,
        c.q, c.ans, c.d,
        '$\\int \\frac{dx}{1\\pm\\sin x} = \\tan x \\mp \\sec x$',
        'ত্রিকোণমিতিক স্ট্যান্ডার্ড নির্দিষ্ট মান—২ সেকেন্ডে দাগানো যায়!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm10-t30-p2',
    label: '∫₀^(π/2) cos^n x sin x dx = 1/(n+1)',
    generate: (stage, rng = Math.random) => {
      const n = pick([3, 4, 5, 6, 7, 8], rng);
      const ans = `$\\frac{1}{${n + 1}}$`;
      return makeSmart(
        30, 'm10-t30-p2', 'cos^n x sin x হ্যাক', 2, '1/(n+1) শর্টকাট', stage,
        `$\\int_0^{\\pi/2} \\cos^{${n}} x\\sin x\\,dx = ?$`,
        ans,
        [`$\\frac{1}{${n}}$`, `$-\\frac{1}{${n + 1}}$`, `$\\frac{1}{${n + 2}}$`],
        '$\\int_0^{\\pi/2} \\cos^n x\\sin x\\,dx = \\frac{1}{n+1}$',
        `ঘাত $${n}$ হলে সরাসরি $\\frac{1}{${n}+1} = \\frac{1}{${n + 1}}$!`,
        [`$\\left[-\\frac{\\cos^{${n + 1}} x}{${n + 1}}\\right]_0^{\\pi/2} = \\frac{1}{${n + 1}}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t30-p3',
    label: '∫₁^(e^k) dx/(x(1+ln x)²)',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4], rng);
      const upper = k === 1 ? 'e' : `e^{${k}}`;
      const ans = `$${fmtFrac(k, k + 1)}$`;
      return makeSmart(
        30, 'm10-t30-p3', 'লগ সীমা 1/(x(1+ln x)²)', 1, 'k/(k+1) শর্টকাট', stage,
        `$\\int_1^{${upper}} \\frac{dx}{x(1+\\ln x)^2} = ?$`,
        ans,
        [
          `$${fmtFrac(1, k + 1)}$`,
          `$${fmtFrac(k + 1, k)}$`,
          `$\\ln ${k + 1}$`,
        ],
        '$\\int_1^{e^k} \\frac{dx}{x(1+\\ln x)^2} = 1 - \\frac{1}{k+1} = \\frac{k}{k+1}$',
        `$u=1+\\ln x$ ধরলে লিমিট $1\\to ${k + 1}$।`,
        [`$\\left[-\\frac{1}{u}\\right]_1^{${k + 1}} = 1 - \\frac{1}{${k + 1}} = ${fmtFrac(k, k + 1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t30-p4',
    label: '∫₀^(ln k) e^x/(1+e^x) dx',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5, 7], rng);
      const ans = `$\\ln\\left(${fmtFrac(k + 1, 2)}\\right)$`;
      return makeSmart(
        30, 'm10-t30-p4', 'e^x/(1+e^x) লিমিট', 1, 'ln((k+1)/2) হ্যাক', stage,
        `$\\int_0^{\\ln ${k}} \\frac{e^x}{1+e^x}\\,dx = ?$`,
        ans,
        [
          `$\\ln\\left(${fmtFrac(2, k + 1)}\\right)$`,
          `$${fmtFrac(k + 1, 2)}$`,
          `$\\ln ${k + 1}$`,
        ],
        '$[\\ln(1+e^x)]_0^{\\ln k} = \\ln\\left(\\frac{1+k}{2}\\right)$',
        `$x=\\ln ${k}$-এ $1+e^x=${k + 1}$, আর $x=0$-এ $2$।`,
        [`$\\ln(${k + 1}) - \\ln 2 = \\ln\\left(${fmtFrac(k + 1, 2)}\\right)$`],
        rng
      );
    },
  },
  {
    id: 'm10-t30-p5',
    label: '∫ dx/(px+q) = ln P এবং √(px+q)',
    generate: (stage, rng = Math.random) => {
      const isLog = rng() < 0.5;
      if (isLog) {
        const cases = [
          { a: 1, b: 5, p: 2, q: -1, P: 3 },
          { a: 1, b: 13, p: 2, q: -1, P: 5 },
          { a: 0, b: 4, p: 2, q: 1, P: 3 },
          { a: 0, b: 8, p: 3, q: 1, P: 3 },
        ];
        const c = pick(cases, rng);
        const qStr = c.q > 0 ? `+ ${c.q}` : `- ${-c.q}`;
        const ans = `$${c.P}$`;
        return makeSmart(
          30, 'm10-t30-p5', 'রৈখিক লগ/রুট লিমিট', 1, '(1/p) ln ratio', stage,
          `যদি $\\int_{${c.a}}^{${c.b}} \\frac{dx}{${c.p}x ${qStr}} = \\ln P$ হয়, তবে $P = ?$`,
          ans,
          [`$${c.P * c.P}$`, `$${c.P + 2}$`, `$${c.P * 3}$`],
          '$\\int_a^b \\frac{dx}{px+q} = \\frac{1}{p}\\ln\\left|\\frac{pb+q}{pa+q}\\right|$',
          `ভগ্নাংশটির $\\frac{1}{${c.p}}$-তম মূল নিলেই $P$ পাওয়া যায়!`,
          [`$\\frac{1}{${c.p}}\\ln\\frac{${c.p * c.b + c.q}}{${c.p * c.a + c.q}} = \\ln ${c.P} \\implies P = ${c.P}$`],
          rng
        );
      }
      const cases = [
        { b: 4, p: 2, q: 1, num: 26, den: 3 },
        { b: 1, p: 3, q: 1, num: 14, den: 9 },
        { b: 2, p: 4, q: 1, num: 13, den: 3 },
      ];
      const c = pick(cases, rng);
      const ans = `$${fmtFrac(c.num, c.den)}$`;
      return makeSmart(
        30, 'm10-t30-p5', 'রৈখিক লগ/রুট লিমিট', 1, '√(px+q) ফর্মুলা', stage,
        `$\\int_0^{${c.b}} \\sqrt{${c.p}x + ${c.q}}\\,dx = ?$`,
        ans,
        [
          `$${fmtFrac(c.num, c.den + 2)}$`,
          `$${fmtFrac(c.den, c.num)}$`,
          `$${fmtFrac(c.num + 2, c.den)}$`,
        ],
        '$\\int_0^b \\sqrt{px+q}\\,dx = \\frac{2}{3p}[(pb+q)^{3/2} - q^{3/2}]$',
        `$x$-এর সহগ $${c.p}$ দিয়ে ভাগ দিতে ভুলো না!`,
        [`$\\frac{2}{${3 * c.p}}[(${c.p * c.b + c.q})^{3/2} - ${c.q}] = ${fmtFrac(c.num, c.den)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t30-p6',
    label: '∫₀¹ x e^(kx²) dx ও (1-x)/(1+x)',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4], rng);
      const kx2 = k === 1 ? 'x^2' : `${k}x^2`;
      const ek = k === 1 ? 'e' : `e^{${k}}`;
      const ans = `$\\frac{${ek} - 1}{${2 * k}}$`;
      return makeSmart(
        30, 'm10-t30-p6', 'xe^(kx²) লিমিট হ্যাক', 2, 'xe^(kx²) সূত্র', stage,
        `$\\int_0^1 x e^{${kx2}}\\,dx = ?$`,
        ans,
        [
          `$\\frac{1 - ${ek}}{${2 * k}}$`,
          `$\\frac{${ek} - 1}{${k}}$`,
          `$\\frac{${ek} + 1}{${2 * k}}$`,
        ],
        '$\\int_0^1 xe^{kx^2}\\,dx = \\frac{e^k - 1}{2k}$',
        `$z = ${kx2} \\implies x\\,dx = \\frac{dz}{${2 * k}}$, সীমা $0\\to ${k}$।`,
        [`$\\frac{1}{${2 * k}}[e^z]_0^{${k}} = \\frac{${ek} - 1}{${2 * k}}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 31 SMART: নির্দিষ্ট যোগজ ৩ — ইনভার্স, রুট ও পরমমান হ্যাক
// =========================================================================
const T31_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t31-p1',
    label: 'পরমমান V-ত্রিভুজ ∫_a^b |x-c| dx',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 0, b: 10, c: 5, num: 25, den: 1 },
        { a: 0, b: 2, c: 1, num: 1, den: 1 },
        { a: -1, b: 1, c: 0, num: 1, den: 1 },
        { a: 0, b: 6, c: 3, num: 9, den: 1 },
        { a: 0, b: 8, c: 4, num: 16, den: 1 },
        { a: 1, b: 7, c: 3, num: 10, den: 1 },
        { a: 0, b: 5, c: 2, num: 13, den: 2 },
      ];
      const cs = pick(cases, rng);
      const ans = `$${fmtFrac(cs.num, cs.den)}$`;
      const modStr = cs.c === 0 ? '|x|' : `|x-${cs.c}|`;
      return makeSmart(
        31, 'm10-t31-p1', 'পরমমান V-ত্রিভুজ হ্যাক', 0, '((c-a)²+(b-c)²)/2', stage,
        `$\\int_{${cs.a}}^{${cs.b}} ${modStr}\\,dx = ?$`,
        ans,
        [
          `$${fmtFrac(cs.num * 2, cs.den)}$`,
          `$${fmtFrac(cs.num, cs.den * 2)}$`,
          `$0$`,
        ],
        '$\\int_a^b |x-c|\\,dx = \\frac{(c-a)^2 + (b-c)^2}{2}$',
        `বাম ত্রিভুজের ভূমি $${cs.c - cs.a}$ এবং ডান ত্রিভুজের ভূমি $${cs.b - cs.c}$।`,
        [`$\\frac{(${cs.c - cs.a})^2 + (${cs.b - cs.c})^2}{2} = ${fmtFrac(cs.num, cs.den)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t31-p2',
    label: 'ঋণাত্মক সীমায় ∫ (x+|x|) dx = 0',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      const b = a + pick([1, 2, 3], rng);
      return makeSmart(
        31, 'm10-t31-p2', 'ঋণাত্মক সীমায় x+|x|', 0, 'x<0 ⇒ x+|x| = 0', stage,
        `$\\int_{${-b}}^{${-a}} (x + |x|)\\,dx = ?$`,
        '$0$',
        [`$${b - a}$`, `$${b * b - a * a}$`, `$-${b - a}$`],
        '$x \\le 0 \\implies |x| = -x \\implies x+|x| = 0$',
        'পুরো ব্যবধিই ঋণাত্মক, তাই সমাকল্য শূন্য হয়ে যায়!',
        [`$\\int_{${-b}}^{${-a}} (x - x)\\,dx = 0$`],
        rng
      );
    },
  },
  {
    id: 'm10-t31-p3',
    label: '∫₀^(2a) বা ∫₀^a dx/√(2ax-x²)',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4, 5], rng);
      const isFull = rng() < 0.5;
      const upper = isFull ? 2 * a : a;
      const ans = isFull ? '$\\pi$' : '$\\frac{\\pi}{2}$';
      return makeSmart(
        31, 'm10-t31-p3', '√(2ax-x²) ফিক্সড লিমিট', 1, '∫ dx/√(2ax-x²)', stage,
        `$\\int_0^{${upper}} \\frac{dx}{\\sqrt{${2 * a}x - x^2}} = ?$`,
        ans,
        isFull ? ['$\\frac{\\pi}{2}$', '$2\\pi$', `$${a}\\pi$`] : ['$\\pi$', '$\\frac{\\pi}{4}$', `$${a}\\pi$`],
        '$\\int_0^{2a} \\frac{dx}{\\sqrt{2ax-x^2}} = \\pi,\\; \\int_0^a = \\frac{\\pi}{2}$',
        `$a=${a}$-এর মানের ওপর উত্তর নির্ভর করে না—পূর্ণ সীমায় $\\pi$, অর্ধসীমায় $\\frac{\\pi}{2}$!`,
        [isFull ? '$[\\sin^{-1}(\\frac{x-a}{a})]_0^{2a} = \\frac{\\pi}{2}-(-\\frac{\\pi}{2}) = \\pi$' : '$[\\sin^{-1}(\\frac{x-a}{a})]_0^a = 0-(-\\frac{\\pi}{2}) = \\frac{\\pi}{2}$'],
        rng
      );
    },
  },
  {
    id: 'm10-t31-p4',
    label: 'চতুর্থাংশ বৃত্ত ∫₀^a √(a²-x²) dx = πa²/4',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const ans = `$${fmtFrac(a * a, 4)}\\pi$`.replace(/\\frac\{(\d+)\}\{(\d+)\}\\pi/, '\\frac{$1\\pi}{$2}');
      const cleanAns = a % 2 === 0 ? `$${(a * a) / 4}\\pi$` : `$\\frac{${a * a}\\pi}{4}$`;
      const d1 = a % 2 === 0 ? `$${(a * a) / 2}\\pi$` : `$\\frac{${a * a}\\pi}{2}$`;
      return makeSmart(
        31, 'm10-t31-p4', 'চতুর্থাংশ বৃত্ত হ্যাক', 1, 'πa²/4 সূত্র', stage,
        `$\\int_0^{${a}} \\sqrt{${a * a} - x^2}\\,dx = ?$`,
        cleanAns,
        [d1, `$${a * a}\\pi$`, `$\\frac{${a}\\pi}{4}$`],
        '$\\int_0^a \\sqrt{a^2-x^2}\\,dx = \\frac{\\pi a^2}{4}$',
        `এটি $r=${a}$ ব্যাসার্ধের বৃত্তের ১ম চতুর্ভাগের ক্ষেত্রফল!`,
        [`$\\frac{1}{4}\\pi(${a})^2 = ${cleanAns.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t31-p5',
    label: 'ইনভার্স ফিক্সড লিমিট (π/8, π²/32, π²/8)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\int_0^1 \\frac{x}{1+x^4}\\,dx = ?$', ans: '$\\frac{\\pi}{8}$', d: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{6}$'], st: '$\\frac{1}{2}[\\tan^{-1}(x^2)]_0^1 = \\frac{\\pi}{8}$' },
        { q: '$\\int_0^1 \\frac{2x}{1+x^4}\\,dx = ?$', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{8}$', '$\\frac{\\pi}{2}$', '$\\pi$'], st: '$[\\tan^{-1}(x^2)]_0^1 = \\frac{\\pi}{4}$' },
        { q: '$\\int_0^1 \\frac{\\tan^{-1}x}{1+x^2}\\,dx = ?$', ans: '$\\frac{\\pi^2}{32}$', d: ['$\\frac{\\pi^2}{16}$', '$\\frac{\\pi}{32}$', '$\\frac{\\pi^2}{8}$'], st: '$\\left[\\frac{(\\tan^{-1}x)^2}{2}\\right]_0^1 = \\frac{\\pi^2}{32}$' },
        { q: '$\\int_0^1 \\frac{\\sin^{-1}x}{\\sqrt{1-x^2}}\\,dx = ?$', ans: '$\\frac{\\pi^2}{8}$', d: ['$\\frac{\\pi^2}{4}$', '$\\frac{\\pi^2}{16}$', '$\\frac{\\pi}{2}$'], st: '$\\left[\\frac{(\\sin^{-1}x)^2}{2}\\right]_0^1 = \\frac{\\pi^2}{8}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        31, 'm10-t31-p5', 'ইনভার্স ফিক্সড লিমিট', 2, 'স্ট্যান্ডার্ড ইনভার্স লিমিট', stage,
        c.q, c.ans, c.d,
        '$\\int [f(x)]f\'(x)\\,dx = \\frac{[f(x)]^2}{2}$',
        'ভার্সিটিতে হুবহু রিপিট হওয়া ইনভার্স নির্দিষ্ট যোগজ!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm10-t31-p6',
    label: '∫₀¹ dx/√(a²-b²x²) নির্দিষ্ট লিমিট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a2: 4, b2: 3, ans: '$\\frac{\\pi}{3\\sqrt{3}}$', d: ['$\\frac{\\pi}{\\sqrt{3}}$', '$\\frac{\\pi}{2\\sqrt{3}}$', '$\\frac{\\pi}{3}$'], st: '$\\frac{1}{\\sqrt{3}}\\sin^{-1}\\frac{\\sqrt{3}}{2} = \\frac{\\pi}{3\\sqrt{3}}$' },
        { a2: 4, b2: 1, ans: '$\\frac{\\pi}{6}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$'], st: '$\\sin^{-1}\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}$' },
        { a2: 2, b2: 1, ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$'], st: '$\\sin^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{\\pi}{4}$' },
        { a2: 4, b2: 2, ans: '$\\frac{\\pi}{4\\sqrt{2}}$', d: ['$\\frac{\\pi}{2\\sqrt{2}}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3\\sqrt{2}}$'], st: '$\\frac{1}{\\sqrt{2}}\\sin^{-1}\\left(\\frac{\\sqrt{2}}{2}\\right) = \\frac{\\pi}{4\\sqrt{2}}$' },
      ];
      const c = pick(cases, rng);
      const bStr = c.b2 === 1 ? 'x^2' : `${c.b2}x^2`;
      return makeSmart(
        31, 'm10-t31-p6', '1/√(a²-b²x²) লিমিট', 1, '(1/b) sin^-1(bx/a)', stage,
        `$\\int_0^1 \\frac{dx}{\\sqrt{${c.a2} - ${bStr}}} = ?$`,
        c.ans, c.d,
        '$\\int_0^1 \\frac{dx}{\\sqrt{a^2-b^2x^2}} = \\frac{1}{b}\\sin^{-1}\\left(\\frac{b}{a}\\right)$',
        'সামনে $b$ দিয়ে ভাগ করে $\\sin^{-1}(b/a)$ কোণ বসাও।',
        [c.st],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 32 SMART: ক্ষেত্রফল ১ — পরাবৃত্ত-রেখা, উপবৃত্ত ও বৃত্ত হ্যাক
// =========================================================================
const T32_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t32-p1',
    label: 'y²=4ax ও y=mx ক্ষেত্রফল (8a²/3m³)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 1, m: 1, num: 8, den: 3 },
        { a: 1, m: 2, num: 1, den: 3 },
        { a: 2, m: 2, num: 4, den: 3 },
        { a: 3, m: 2, num: 3, den: 1 },
        { a: 2, m: 1, num: 32, den: 3 },
        { a: 3, m: 3, num: 8, den: 9 },
      ];
      const c = pick(cases, rng);
      const mStr = c.m === 1 ? 'x' : `${c.m}x`;
      const ans = `$${fmtFrac(c.num, c.den)}$`;
      return makeSmart(
        32, 'm10-t32-p1', 'y²=4ax ও y=mx হ্যাক', 0, '8a² / 3m³', stage,
        `$y^2 = ${4 * c.a}x$ পরাবৃত্ত এবং $y = ${mStr}$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [
          `$${fmtFrac(c.num * 2, c.den)}$`,
          `$${fmtFrac(c.num, c.den * 2)}$`,
          `$${fmtFrac(c.den, c.num)}$`,
        ],
        '$A = \\frac{8a^2}{3m^3}$',
        `এখানে $a=${c.a}, m=${c.m}$ — সরাসরি $\\frac{8a^2}{3m^3}$ বসাও!`,
        [`$A = \\frac{8\\times ${c.a}^2}{3\\times ${c.m}^3} = ${fmtFrac(c.num, c.den)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t32-p2',
    label: 'x²=4ay ও y=mx ক্ষেত্রফল (8a²m³/3)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 1, m: 2, num: 64, den: 3 },
        { a: 1, m: 1, num: 8, den: 3 },
        { a: 2, m: 1, num: 32, den: 3 },
        { a: 3, m: 1, num: 24, den: 1 },
        { a: 2, m: 2, num: 256, den: 3 },
      ];
      const c = pick(cases, rng);
      const mStr = c.m === 1 ? 'x' : `${c.m}x`;
      const ans = `$${fmtFrac(c.num, c.den)}$`;
      return makeSmart(
        32, 'm10-t32-p2', 'x²=4ay ও y=mx হ্যাক', 0, '8a²m³ / 3', stage,
        `$x^2 = ${4 * c.a}y$ পরাবৃত্ত এবং $y = ${mStr}$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [
          `$${fmtFrac(c.num, c.den * 2)}$`,
          `$${fmtFrac(c.num * 2, c.den)}$`,
          `$${fmtFrac(8 * c.a * c.a, 3 * c.m * c.m * c.m)}$`,
        ],
        '$A = \\frac{8a^2 m^3}{3}$',
        `$x^2=4ay$-এ $m^3$ উপরে গুণ হয় ($a=${c.a}, m=${c.m}$)।`,
        [`$A = \\frac{8\\times ${c.a}^2\\times ${c.m}^3}{3} = ${fmtFrac(c.num, c.den)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t32-p3',
    label: 'পরাবৃত্ত ও y=c² বা উপকেন্দ্রিক লম্ব',
    generate: (stage, rng = Math.random) => {
      const isHoriz = rng() < 0.5;
      if (isHoriz) {
        const c = pick([1, 2, 3, 4], rng);
        const ans = `$${fmtFrac(4 * c * c * c, 3)}$`;
        return makeSmart(
          32, 'm10-t32-p3', 'পরাবৃত্ত-আনুভূমিক রেখা', 1, '4c³/3 শর্টকাট', stage,
          `$y = x^2$ এবং $y = ${c * c}$ দ্বারা সীমাবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?`,
          ans,
          [
            `$${fmtFrac(2 * c * c * c, 3)}$`,
            `$${fmtFrac(8 * c * c * c, 3)}$`,
            `$${fmtFrac(c * c * c, 3)}$`,
          ],
          '$A = \\frac{4}{3}c^3$ (আয়তক্ষেত্রের $\\frac{2}{3}$ অংশ)',
          `ছেদবিন্দু $x=\\pm ${c}$, আয়তক্ষেত্র $= 2(${c})\\times ${c * c}$, তার $\\frac{2}{3}$ গুণ!`,
          [`$A = \\frac{2}{3}\\times ${2 * c}\\times ${c * c} = ${fmtFrac(4 * c * c * c, 3)}$`],
          rng
        );
      }
      const a = pick([1, 2, 3, 4], rng);
      const ans = `$${fmtFrac(8 * a * a, 3)}$`;
      return makeSmart(
        32, 'm10-t32-p3', 'পরাবৃত্ত ও উপকেন্দ্রিক লম্ব', 1, '8a²/3 শর্টকাট', stage,
        `$y^2 = ${4 * a}x$ পরাবৃত্ত এবং এর উপকেন্দ্রিক লম্ব দ্বারা আবদ্ধ ক্ষেত্রফল কত?`,
        ans,
        [
          `$${fmtFrac(4 * a * a, 3)}$`,
          `$${fmtFrac(16 * a * a, 3)}$`,
          `$${fmtFrac(2 * a * a, 3)}$`,
        ],
        '$A = \\frac{8a^2}{3}$',
        `$4a = ${4 * a} \\implies a = ${a}$ সরাসরি বসাও।`,
        [`$A = \\frac{8\\times ${a}^2}{3} = ${fmtFrac(8 * a * a, 3)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t32-p4',
    label: 'দ্বিঘাত y = kx - x² ও x-অক্ষ (k³/6)',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5, 6], rng);
      const ans = `$${fmtFrac(k * k * k, 6)}$`;
      return makeSmart(
        32, 'm10-t32-p4', 'দ্বিঘাত মূল (β-α)³/6 হ্যাক', 1, '|a|(β-α)³/6', stage,
        `$y = ${k}x - x^2$ এবং $x$-অক্ষ দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [
          `$${fmtFrac(k * k * k, 3)}$`,
          `$${fmtFrac(k * k * k, 2)}$`,
          `$${fmtFrac(k * k, 2)}$`,
        ],
        '$A = \\frac{|a|}{6}(\\beta - \\alpha)^3$',
        `মূল $\\alpha=0, \\beta=${k}$, তাই সরাসরি $\\frac{${k}^3}{6}$!`,
        [`$A = \\frac{${k}^3}{6} = ${fmtFrac(k * k * k, 6)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t32-p5',
    label: 'উপবৃত্ত ক্ষেত্রফল (πab হ্যাক)',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { a: 2, b: 3 },
        { a: 5, b: 2 },
        { a: 3, b: 4 },
        { a: 5, b: 3 },
        { a: 4, b: 2 },
      ];
      const p = pick(pairs, rng);
      const P = p.b * p.b;
      const Q = p.a * p.a;
      const R = P * Q;
      const area = p.a * p.b;
      const ans = `$${area}\\pi$`;
      return makeSmart(
        32, 'm10-t32-p5', 'উপবৃত্ত πab হ্যাক', 2, 'A = πab', stage,
        `$${P}x^2 + ${Q}y^2 = ${R}$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${area * 2}\\pi$`, `$${p.a + p.b}\\pi$`, `$${R}\\pi$`],
        '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 \\implies A = \\pi ab$',
        `$a=${p.a}, b=${p.b} \\implies A = \\pi\\cdot ${p.a}\\cdot ${p.b} = ${area}\\pi$।`,
        [`$\\frac{x^2}{${Q}} + \\frac{y^2}{${P}} = 1 \\implies A = ${area}\\pi$`],
        rng
      );
    },
  },
  {
    id: 'm10-t32-p6',
    label: 'বৃত্ত ও ১ম চতুর্ভাগে y=x বিভাজন (πr²/8)',
    generate: (stage, rng = Math.random) => {
      const r = pick([2, 4, 6, 8], rng);
      const ans = `$${fmtFrac(r * r, 8)}\\pi$`.replace(/\\frac\{(\d+)\}\{(\d+)\}\\pi/, '\\frac{$1\\pi}{$2}');
      const cleanAns = (r * r) % 8 === 0 ? `$${(r * r) / 8}\\pi$` : `$\\frac{${(r * r) / gcd(r * r, 8)}\\pi}{${8 / gcd(r * r, 8)}}$`;
      const d1 = `$${(r * r) / 4}\\pi$`;
      const d2 = `$${(r * r) / 2}\\pi$`;
      const d3 = `$${r * r}\\pi$`;
      return makeSmart(
        32, 'm10-t32-p6', 'বৃত্ত-সেক্টর πr²/8 হ্যাক', 2, '১ম চতুর্ভাগে πr²/8', stage,
        `$y = x$, $y = 0$ এবং $x^2 + y^2 = ${r * r}$ বৃত্ত দ্বারা প্রথম চতুর্ভাগে আবদ্ধ ক্ষেত্রফল কত?`,
        cleanAns,
        [d1, d2, d3],
        '$A = \\frac{1}{2}\\cdot\\frac{\\pi r^2}{4} = \\frac{\\pi r^2}{8}$',
        `প্রথম চতুর্ভাগ $\\frac{\\pi r^2}{4}$-কে $y=x$ রেখা সমদ্বিখণ্ডিত করে!`,
        [`$r=${r} \\implies A = \\frac{\\pi(${r * r})}{8} = ${cleanAns.slice(1, -1)}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 33 SMART: ক্ষেত্রফল ২ — বহুপদী, হাইপারবোলা ও জ্যামিতিক হ্যাক
// =========================================================================
const T33_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm10-t33-p1',
    label: 'সরলরেখা y=mx ত্রিভুজ হ্যাক (½ma²)',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4, 5, 6], rng);
      const a = pick([2, 4, 6], rng);
      const area = (m * a * a) / 2;
      const ans = `$${area}$`;
      return makeSmart(
        33, 'm10-t33-p1', 'সরলরেখা ত্রিভুজ হ্যাক', 1, 'A = ½ma²', stage,
        `$y = ${m}x$, $x$-অক্ষ এবং $x = ${a}$ রেখা দ্বারা আবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${area * 2}$`, `$${m * a}$`, `$${area + m}$`],
        '$A = \\frac{1}{2}ma^2$',
        `ভূমি $${a}$ এবং উচ্চতা $${m}\\times ${a} = ${m * a}$, তাই ত্রিভুজের ক্ষেত্রফল $\\frac{1}{2}\\times ${a}\\times ${m * a}$!`,
        [`$A = \\frac{1}{2}\\times ${m}\\times ${a}^2 = ${area}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t33-p2',
    label: 'হাইপারবোলা xy=k ও [1, e^p] হ্যাক',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5, 6], rng);
      const p = pick([1, 2, 3], rng);
      const upper = p === 1 ? 'e' : `e^{${p}}`;
      const ans = `$${k * p}$`;
      return makeSmart(
        33, 'm10-t33-p2', 'হাইপারবোলা xy=k হ্যাক', 0, 'A = k ln(e^p) = kp', stage,
        `$xy = ${k}$ অধিবৃত্ত, $x$-অক্ষ, $x = 1$ এবং $x = ${upper}$ দ্বারা সীমাবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${k * p + 1}$`, `$${k + p}$`, `$${k * p * 2}$`],
        '$\\int_1^{e^p} \\frac{k}{x}\\,dx = kp$',
        `$\\ln(${upper}) - \\ln 1 = ${p}$, তাই উত্তর সরাসরি $${k}\\times ${p} = ${k * p}$!`,
        [`$A = ${k}[\\ln x]_1^{${upper}} = ${k * p}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t33-p3',
    label: 'পরমমান ত্রিভুজ y=±|x| ও y=±c (c²)',
    generate: (stage, rng = Math.random) => {
      const c = pick([2, 3, 4, 5, 6], rng);
      const isNeg = rng() < 0.5;
      const eq1 = isNeg ? 'y = -|x|' : 'y = |x|';
      const eq2 = isNeg ? `y = -${c}` : `y = ${c}`;
      const ans = `$${c * c}$`;
      return makeSmart(
        33, 'm10-t33-p3', 'পরমমান ত্রিভুজ c² হ্যাক', 1, 'A = c²', stage,
        `$${eq1}$ এবং $${eq2}$ রেখাগুলো দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${2 * c * c}$`, `$${c * 2}$`, `$${fmtFrac(c * c, 2)}$`],
        '$A = \\frac{1}{2}(2c)(c) = c^2$',
        `ভূমি $= 2c = ${2 * c}$ এবং উচ্চতা $= ${c}$, তাই ক্ষেত্রফল $= ${c}^2 = ${c * c}$!`,
        [`$A = \\frac{1}{2}\\times ${2 * c}\\times ${c} = ${c * c}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t33-p4',
    label: 'বহুপদী y=kx² ক্ষেত্রফল (k(b³-a³)/3)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k: 1, a: 0, b: 3, num: 9, den: 1 },
        { k: 1, a: 1, b: 3, num: 26, den: 3 },
        { k: 4, a: 1, b: 2, num: 28, den: 3 },
        { k: 3, a: 1, b: 2, num: 7, den: 1 },
        { k: 3, a: 0, b: 2, num: 8, den: 1 },
        { k: 2, a: 1, b: 2, num: 14, den: 3 },
      ];
      const c = pick(cases, rng);
      const kStr = c.k === 1 ? 'x^2' : `${c.k}x^2`;
      const ans = `$${fmtFrac(c.num, c.den)}$`;
      return makeSmart(
        33, 'm10-t33-p4', 'বহুপদী y=kx² ক্ষেত্রফল', 0, 'k(b³-a³)/3', stage,
        `$y = ${kStr}$, $x$-অক্ষ, $x = ${c.a}$ এবং $x = ${c.b}$ দ্বারা আবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [
          `$${fmtFrac(c.num + 2, c.den)}$`,
          `$${fmtFrac(c.num * 2, c.den)}$`,
          `$${fmtFrac(c.k * (c.b * c.b - c.a * c.a), 2)}$`,
        ],
        '$A = \\frac{k}{3}(b^3 - a^3)$',
        `ঘনের বিয়োগফল $b^3-a^3 = ${c.b ** 3 - c.a ** 3}$ বসিয়ে $\\frac{${c.k}}{3}$ গুণ করো।`,
        [`$A = \\frac{${c.k}}{3}(${c.b ** 3} - ${c.a ** 3}) = ${fmtFrac(c.num, c.den)}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t33-p5',
    label: 'ঘনবক্র y=kx³ ক্ষেত্রফল (k(b⁴-a⁴)/4)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k: 1, a: 1, b: 3, ans: 20 },
        { k: 1, a: 0, b: 2, ans: 4 },
        { k: 2, a: 1, b: 2, ans: 7.5 },
        { k: 4, a: 1, b: 2, ans: 15 },
        { k: 4, a: 0, b: 3, ans: 81 },
      ];
      const c = pick(cases.filter((x) => Number.isInteger(x.ans)), rng);
      const kStr = c.k === 1 ? 'x^3' : `${c.k}x^3`;
      const ans = `$${c.ans}$`;
      return makeSmart(
        33, 'm10-t33-p5', 'ঘনবক্র y=kx³ ক্ষেত্রফল', 0, 'k(b⁴-a⁴)/4', stage,
        `$y = ${kStr}$, $x$-অক্ষ, $x = ${c.a}$ এবং $x = ${c.b}$ দ্বারা আবদ্ধ ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${c.ans + 4}$`, `$${c.ans + 6}$`, `$${Math.max(1, c.ans - 4)}$`],
        '$A = \\frac{k}{4}(b^4 - a^4)$',
        `সরাসরি $\\frac{${c.k}}{4}(${c.b}^4 - ${c.a}^4)$ হিসাব করো!`,
        [`$A = \\frac{${c.k}}{4}(${c.b ** 4} - ${c.a ** 4}) = ${c.ans}$`],
        rng
      );
    },
  },
  {
    id: 'm10-t33-p6',
    label: 'আয়তক্ষেত্র ক্ষেত্রফল (x₂-x₁)(y₂-y₁)',
    generate: (stage, rng = Math.random) => {
      const x1 = pick([0, 1, 2], rng);
      const w = pick([3, 4, 5, 6], rng);
      const y1 = pick([0, 1, 2], rng);
      const h = pick([3, 4, 5], rng);
      const x2 = x1 + w;
      const y2 = y1 + h;
      const area = w * h;
      return makeSmart(
        33, 'm10-t33-p6', 'আয়তক্ষেত্র ক্ষেত্রফল হ্যাক', 2, '(x₂-x₁)(y₂-y₁)', stage,
        `$x = ${x1}, x = ${x2}, y = ${y1}$ এবং $y = ${y2}$ রেখাগুলো দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?`,
        `$${area}$`,
        [`$${area + w}$`, `$$${area - h}$`.replace('$$', '$'), `$${2 * (w + h)}$`],
        '$A = (x_2 - x_1)(y_2 - y_1)$',
        `দৈর্ঘ্য $= ${x2}-${x1} = ${w}$ এবং প্রস্থ $= ${y2}-${y1} = ${h}$।`,
        [`$A = ${w} \\times ${h} = ${area}$`],
        rng
      );
    },
  },
];

export const CH10_INTEGRATION_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  26: T26_SMART,
  27: T27_SMART,
  28: T28_SMART,
  29: T29_SMART,
  30: T30_SMART,
  31: T31_SMART,
  32: T32_SMART,
  33: T33_SMART,
};
