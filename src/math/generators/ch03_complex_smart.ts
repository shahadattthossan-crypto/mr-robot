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

function fmtPiFrac(num: number, den: number): string {
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (n === 0) return '0';
  const sign = n < 0 ? '-' : '';
  const absN = Math.abs(n);
  if (d === 1) return absN === 1 ? `${sign}\\pi` : `${sign}${absN}\\pi`;
  const top = absN === 1 ? '\\pi' : `${absN}\\pi`;
  return `${sign}\\frac{${top}}{${d}}`;
}

function buildSmartQuestion(
  typeId: number,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random
): GeneratedQuestion {
  const uniqueDistractors: string[] = [];
  for (const d of distractors) {
    const trimmed = d.trim();
    if (trimmed !== correct.trim() && !uniqueDistractors.includes(trimmed)) {
      uniqueDistractors.push(trimmed);
    }
    if (uniqueDistractors.length === 3) break;
  }
  const fallbacks = ['$0$', '$1$', '$-1$', '$i$', '$-i$', '$2$', '$-2$'];
  for (const fb of fallbacks) {
    if (uniqueDistractors.length === 3) break;
    if (fb !== correct.trim() && !uniqueDistractors.includes(fb)) {
      uniqueDistractors.push(fb);
    }
  }
  const options = shuffle([correct, ...uniqueDistractors.slice(0, 3)], rng);
  const correctIndex = options.indexOf(correct);
  return {
    signature: `smart-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    formulaIndex,
    formulaLabel: patternLabel,
    patternId,
    patternLabel,
    prompt,
    options,
    correctIndex,
    explanation: {
      formulaUsed,
      whyThisValue,
      steps,
    },
  };
}

// =========================================================================
// TYPE 55 SMART PATTERNS (6 patterns): A+iB, অনুবন্ধী ও সমতা হ্যাক
// =========================================================================
const T55_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t55-p1',
    label: '(a+bi)/(c+di) এর বাস্তব/কাল্পনিক অংশ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 2, b: -1, c: 2, d: 1 },
        { a: 3, b: 1, c: 1, d: -2 },
        { a: 1, b: 3, c: 2, d: -1 },
        { a: 4, b: -1, c: 1, d: 2 },
      ];
      const cs = pick(cases, rng);
      const den = cs.c * cs.c + cs.d * cs.d;
      const reNum = cs.a * cs.c + cs.b * cs.d;
      const imNum = cs.b * cs.c - cs.a * cs.d;
      const askA = rng() < 0.5;
      const num = askA ? reNum : imNum;
      const ans = `$${fmtFrac(num, den)}$`;
      const numStr = `${cs.a}${cs.b >= 0 ? '+' : ''}${cs.b === 1 ? '' : cs.b === -1 ? '-' : cs.b}i`;
      const denStr = `${cs.c}${cs.d >= 0 ? '+' : ''}${cs.d === 1 ? '' : cs.d === -1 ? '-' : cs.d}i`;
      return buildSmartQuestion(
        55,
        'm03c-t55-p1',
        '১-লাইন A+iB ভাগ হ্যাক',
        0,
        stage,
        `$\\frac{${numStr}}{${denStr}} = A + iB$ হলে $${askA ? 'A' : 'B'}$-এর মান কত?`,
        ans,
        [
          `$${fmtFrac(-num, den)}$`,
          `$${fmtFrac(askA ? imNum : reNum, den)}$`,
          `$${fmtFrac(num + 1, den)}$`,
        ],
        askA ? '$A = \\frac{ac+bd}{c^2+d^2}$' : '$B = \\frac{bc-ad}{c^2+d^2}$',
        `নিচে $c^2+d^2 = ${den}$ বসিয়ে ১-লাইন গুণফল নিলেই $${askA ? 'A' : 'B'}$ পাওয়া যায়!`,
        [
          `হর $= ${cs.c}^2 + (${cs.d})^2 = ${den}$`,
          `${askA ? 'বাস্তব লব' : 'কাল্পনিক লব'} $= ${num} \\Rightarrow ${askA ? 'A' : 'B'} = ${fmtFrac(num, den)}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm03c-t55-p2',
    label: '(a+bi)/(b-ai) = i শর্টকাট',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        [3, 4],
        [2, 5],
        [5, 12],
        [1, 3],
        [4, 7],
      ];
      const [a, b] = pick(pairs, rng);
      const flip = rng() < 0.5;
      const prompt = flip
        ? `$\\frac{${b}-${a}i}{${a}+${b}i}$-এর সরল মান কত?`
        : `$\\frac{${a}+${b}i}{${b}-${a}i}$-এর সরল মান কত?`;
      const ans = flip ? '$-i$' : '$i$';
      return buildSmartQuestion(
        55,
        'm03c-t55-p2',
        'সহগ অদল-বদল = ±i হ্যাক',
        0,
        stage,
        prompt,
        ans,
        [flip ? '$i$' : '$-i$', '$1$', '$-1$'],
        '$\\frac{a+bi}{b-ai} = i$ এবং $\\frac{b-ai}{a+bi} = -i$',
        'সহগ উল্টে চিহ্ন বদলালেই সরাসরি $\\pm i$ পাওয়া যায়!',
        [`$${a}+${b}i = i(${b}-${a}i)$`, `সরল মান $= ${flip ? '-i' : 'i'}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t55-p3',
    label: 'x=a+bi, y=a-bi ⇒ x²+xy+y²',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([1, 2, 3], rng);
      const val = 3 * a * a - b * b;
      return buildSmartQuestion(
        55,
        'm03c-t55-p3',
        'অনুবন্ধী যুগলে 3a²-b²',
        2,
        stage,
        `$x = ${a}+${b === 1 ? '' : b}i$ এবং $y = ${a}-${b === 1 ? '' : b}i$ হলে $x^2+xy+y^2 = ?$`,
        `$${val}$`,
        [`$${3 * a * a + b * b}$`, `$${a * a + b * b}$`, `$${4 * a * a - b * b}$`],
        '$x^2 + xy + y^2 = 3a^2 - b^2$',
        `এখানে $a=${a}, b=${b}$; সরাসরি $3(${a}^2) - ${b}^2 = ${val}$!`,
        [`$x+y = ${2 * a},\\; xy = ${a * a + b * b}$`, `$(x+y)^2 - xy = ${4 * a * a} - ${a * a + b * b} = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t55-p4',
    label: 'z + z̄ এবং z·z̄ নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const a = pick([3, 4, 5, 6, 8], rng);
      const b = pick([2, 3, 4, 5], rng);
      const askSum = rng() < 0.5;
      const val = askSum ? 2 * a : a * a + b * b;
      return buildSmartQuestion(
        55,
        'm03c-t55-p4',
        'z+z̄ ও zz̄ তাৎক্ষণিক মান',
        1,
        stage,
        `$z = ${a}+${b}i$ হলে $${askSum ? 'z + \\bar{z}' : 'z\\bar{z}'}$-এর মান কত?`,
        `$${val}$`,
        [
          `$${askSum ? 2 * b : a * a - b * b}$`,
          `$${askSum ? a : a + b}$`,
          `$${val + 2}$`,
        ],
        askSum ? '$z + \\bar{z} = 2a$' : '$z\\bar{z} = a^2 + b^2$',
        askSum
          ? 'অনুবন্ধী যোগে কাল্পনিক অংশ কেটে বাস্তবের দ্বিগুণ হয়!'
          : 'অনুবন্ধী গুণফলে সর্বদা $a^2+b^2$ পাওয়া যায়!',
        [
          askSum
            ? `$z+\\bar{z} = 2(${a}) = ${val}$`
            : `$z\\bar{z} = ${a}^2 + ${b}^2 = ${val}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm03c-t55-p5',
    label: 'বাস্তব-কাল্পনিক সমতা',
    generate: (stage, rng = Math.random) => {
      const x = pick([-3, -2, 2, 3, 4], rng);
      const y = pick([2, 3, 4, 5], rng);
      const c1 = 2 * x + y;
      return buildSmartQuestion(
        55,
        'm03c-t55-p5',
        'জটিল সমতা থেকে x',
        2,
        stage,
        `$x, y \\in \\mathbb{R}$ এবং $(2x+y) + i(y-${y}) = ${c1}$ হলে $x$-এর মান কত?`,
        `$${x}$`,
        [`$${-x}$`, `$${y}$`, `$${x + 1}$`],
        '$A+iB = C+0i \\Rightarrow A=C,\\; B=0$',
        `কাল্পনিক অংশ শূন্য ধরে $y=${y}$, তারপর $2x+${y}=${c1} \\Rightarrow x=${x}$!`,
        [`$y-${y}=0 \\Rightarrow y=${y}$`, `$2x+${y}=${c1} \\Rightarrow x=${x}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t55-p6',
    label: '(-a-bi) এর চতুর্ভাগ ও i-ভাগ',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 7], rng);
      const b = pick([2, 3, 4, 6], rng);
      return buildSmartQuestion(
        55,
        'm03c-t55-p6',
        '(a+bi)/i কাল্পনিক অংশ',
        0,
        stage,
        `$z = \\frac{-${a}+${b}i}{i}$-এর কাল্পনিক অংশ কত?`,
        `$${a}$`,
        [`$-${a}$`, `$${b}$`, `$-${b}$`],
        '$\\frac{-a+bi}{i} = b + ai$',
        'নিচে $i$ থাকলে লবে $-i$ গুণ করো: $(-a+bi)(-i) = b + ai$!',
        [`$z = (-${a}+${b}i)(-i) = ${b} + ${a}i$`, `কাল্পনিক অংশ $= ${a}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 56 SMART PATTERNS (6 patterns): পরমমান ও ন্যূনতম দূরত্ব
// =========================================================================
const T56_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t56-p1',
    label: 'বৃত্ত থেকে ন্যূনতম দূরত্ব d-r',
    generate: (stage, rng = Math.random) => {
      const triples = [
        [3, 4, 5, 2],
        [4, 3, 5, 1],
        [5, 12, 13, 4],
        [6, 8, 10, 3],
        [8, 6, 10, 2],
      ];
      const [h, k, d, r] = pick(triples, rng);
      const minD = d - r;
      return buildSmartQuestion(
        56,
        'm03c-t56-p1',
        'বৃত্তে ন্যূনতম মান |d-r|',
        2,
        stage,
        `যদি $|z - ${h}| = ${r}$ হয়, তবে $|z - ${k}i|$-এর ন্যূনতম মান কত?`,
        `$${minD}$`,
        [`$${d + r}$`, `$${d}$`, `$${minD + 1}$`],
        '$d_{\\min} = \\big|\\,|z_0-z_1| - r\\,\\big|$',
        `কেন্দ্র $(${h},0)$ থেকে $(0,${k})$-এর দূরত্ব $${d}$, ব্যাসার্ধ $${r}$ বিয়োগ করলেই $${minD}$!`,
        [`$d = \\sqrt{${h}^2+${k}^2} = ${d}$`, `$d_{\\min} = ${d} - ${r} = ${minD}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t56-p2',
    label: 'বৃত্ত থেকে সর্বোচ্চ দূরত্ব d+r',
    generate: (stage, rng = Math.random) => {
      const triples = [
        [3, 4, 5, 2],
        [6, 8, 10, 3],
        [5, 12, 13, 2],
      ];
      const [h, k, d, r] = pick(triples, rng);
      const maxD = d + r;
      return buildSmartQuestion(
        56,
        'm03c-t56-p2',
        'বৃত্তে সর্বোচ্চ মান d+r',
        2,
        stage,
        `যদি $|z - ${h}| = ${r}$ হয়, তবে $|z - ${k}i|$-এর সর্বোচ্চ মান কত?`,
        `$${maxD}$`,
        [`$${d - r}$`, `$${d}$`, `$${maxD + 2}$`],
        '$d_{\\max} = |z_0-z_1| + r$',
        `কেন্দ্র $(${h},0)$ থেকে $(0,${k})$-এর দূরত্ব $${d}$, সাথে ব্যাসার্ধ $${r}$ যোগ করলেই $${maxD}$!`,
        [`$d = \\sqrt{${h}^2+${k}^2} = ${d}$`, `$d_{\\max} = ${d} + ${r} = ${maxD}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t56-p3',
    label: '|z₁ⁿ / z₂| আলাদা মডুলাস',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '\\left|\\frac{(3+4i)^2}{5+12i}\\right|', ans: '$\\frac{25}{13}$', ds: ['$\\frac{5}{13}$', '$\\frac{13}{25}$', '$\\frac{25}{17}$'], s1: '$|3+4i|^2 = 5^2 = 25$', s2: '$|5+12i| = 13 \\Rightarrow \\frac{25}{13}$' },
        { expr: '\\left|\\frac{(1+i)^4}{3-4i}\\right|', ans: '$\\frac{4}{5}$', ds: ['$\\frac{2}{5}$', '$\\frac{8}{5}$', '$\\frac{4}{7}$'], s1: '$|1+i|^4 = (\\sqrt{2})^4 = 4$', s2: '$|3-4i| = 5 \\Rightarrow \\frac{4}{5}$' },
        { expr: '\\left|\\frac{(1+i\\sqrt{3})^3}{4-3i}\\right|', ans: '$\\frac{8}{5}$', ds: ['$\\frac{4}{5}$', '$\\frac{6}{5}$', '$\\frac{8}{7}$'], s1: '$|1+i\\sqrt{3}|^3 = 2^3 = 8$', s2: '$|4-3i| = 5 \\Rightarrow \\frac{8}{5}$' },
        { expr: '\\left|\\frac{(2-i)^2}{1+2i}\\right|', ans: '$\\sqrt{5}$', ds: ['$5$', '$\\frac{1}{\\sqrt{5}}$', '$2\\sqrt{5}$'], s1: '$|2-i|^2 = 5,\\; |1+2i| = \\sqrt{5}$', s2: '$\\frac{5}{\\sqrt{5}} = \\sqrt{5}$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        56,
        'm03c-t56-p3',
        'ঘাত-ভাগের আলাদা মডুলাস',
        0,
        stage,
        `$${cs.expr}$-এর মান কত?`,
        cs.ans,
        cs.ds,
        '$\\left|\\frac{z_1^n}{z_2}\\right| = \\frac{|z_1|^n}{|z_2|}$',
        'ভেতরে বর্গ/ঘন না করে আলাদা মডুলাস নিলেই ৩ সেকেন্ডে উত্তর!',
        [cs.s1, cs.s2],
        rng
      );
    },
  },
  {
    id: 'm03c-t56-p4',
    label: 'একক মডুলাস ((a+bi)/(a-bi))ⁿ',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      const b = pick([2, 3, 5], rng);
      const n = pick([3, 5, 7, 10], rng);
      return buildSmartQuestion(
        56,
        'm03c-t56-p4',
        'অনুবন্ধী ভাগফলের মডুলাস = 1',
        1,
        stage,
        `$\\left(\\frac{${a}+${b}i}{${a}-${b}i}\\right)^{${n}}$-এর মডুলাস কত?`,
        '$1$',
        [`$${n}$`, `$\\sqrt{${a * a + b * b}}$`, `$0$`],
        '$\\left|\\frac{z}{\\bar{z}}\\right|^n = 1^n = 1$',
        'লব ও হর পরস্পরের অনুবন্ধী, তাই যেকোনো ঘাতেই মডুলাস সরাসরি $1$!',
        [`$|${a}+${b}i| = |${a}-${b}i| \\Rightarrow$ ভাগফলের মডুলাস $= 1$`, `$1^{${n}} = 1$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t56-p5',
    label: '|z₁ z̄₂| গুণফলের মডুলাস',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { z1: '1+i', z2: '2+i', m1: '\\sqrt{2}', m2: '\\sqrt{5}', ans: '$\\sqrt{10}$', ds: ['$10$', '$\\sqrt{7}$', '$2\\sqrt{5}$'] },
        { z1: '3+4i', z2: '1-i', m1: '5', m2: '\\sqrt{2}', ans: '$5\\sqrt{2}$', ds: ['$5$', '$\\sqrt{10}$', '$10\\sqrt{2}$'] },
        { z1: '1+i\\sqrt{3}', z2: '3-4i', m1: '2', m2: '5', ans: '$10$', ds: ['$7$', '$\\sqrt{10}$', '$20$'] },
        { z1: '2+i', z2: '3+i', m1: '\\sqrt{5}', m2: '\\sqrt{10}', ans: '$5\\sqrt{2}$', ds: ['$50$', '$\\sqrt{15}$', '$10\\sqrt{2}$'] },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        56,
        'm03c-t56-p5',
        '|z₁z̄₂| = |z₁|·|z₂|',
        0,
        stage,
        `$z_1 = ${cs.z1}$ এবং $z_2 = ${cs.z2}$ হলে $z_1\\bar{z}_2$-এর মডুলাস কত?`,
        cs.ans,
        cs.ds,
        '$|z_1\\bar{z}_2| = |z_1|\\cdot|z_2|$',
        'অনুবন্ধী চিহ্ন মডুলাস বদলায় না—আলাদা মডুলাস নিয়ে গুণ করো!',
        [`$|z_1| = ${cs.m1},\\; |\\bar{z}_2| = ${cs.m2}$`, `গুণফল $= ${cs.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t56-p6',
    label: '|z₁z₂| যখন অনুবন্ধী (√k ± i)',
    generate: (stage, rng = Math.random) => {
      const k = pick([3, 5, 7, 11], rng);
      const b = pick([1, 2], rng);
      const ans = k + b * b;
      const bStr = b === 1 ? '' : `${b}`;
      return buildSmartQuestion(
        56,
        'm03c-t56-p6',
        'অনুবন্ধী গুণফলের মডুলাস',
        0,
        stage,
        `$z_1 = \\sqrt{${k}}+${bStr}i$ এবং $z_2 = \\sqrt{${k}}-${bStr}i$ হলে $z_1 z_2$-এর মডুলাস কত?`,
        `$${ans}$`,
        [`$\\sqrt{${ans}}$`, `$${k - b * b}$`, `$${2 * ans}$`],
        '$|z\\bar{z}| = |z|^2 = a^2+b^2$',
        `সরাসরি $(\\sqrt{${k}})^2 + ${b}^2 = ${k} + ${b * b} = ${ans}$!`,
        [`$|z_1 z_2| = ${k} + ${b * b} = ${ans}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 57 SMART PATTERNS (6 patterns): আর্গুমেন্ট ও রোটেশন
// =========================================================================
const T57_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t57-p1',
    label: '৪-চতুর্ভাগ মুখ্য আর্গুমেন্ট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { z: '1+i', q: '১ম', ans: '$\\frac{\\pi}{4}$', ds: ['$-\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{2}$'] },
        { z: '-1+i', q: '২য়', ans: '$\\frac{3\\pi}{4}$', ds: ['$-\\frac{\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\frac{5\\pi}{4}$'] },
        { z: '1-i', q: '৪র্থ', ans: '$-\\frac{\\pi}{4}$', ds: ['$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$-\\frac{3\\pi}{4}$'] },
        { z: '-1-i', q: '৩য়', ans: '$-\\frac{3\\pi}{4}$', ds: ['$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$-\\frac{\\pi}{4}$'] },
        { z: '-\\sqrt{3}+i', q: '২য়', ans: '$\\frac{5\\pi}{6}$', ds: ['$\\frac{\\pi}{6}$', '$-\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$'] },
        { z: '1-i\\sqrt{3}', q: '৪র্থ', ans: '$-\\frac{\\pi}{3}$', ds: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$-\\frac{\\pi}{6}$'] },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        57,
        'm03c-t57-p1',
        '৪-চতুর্ভাগ মুখ্য আর্গুমেন্ট',
        0,
        stage,
        `$${cs.z}$ জটিল সংখ্যাটির মুখ্য আর্গুমেন্ট কত?`,
        cs.ans,
        cs.ds,
        'Q1: $\\alpha$, Q2: $\\pi-\\alpha$, Q3: $-\\pi+\\alpha$, Q4: $-\\alpha$',
        `চিহ্ন দেখে এটি ${cs.q} চতুর্ভাগে—তাই সরাসরি মুখ্য মান ${cs.ans}!`,
        [`${cs.q} চতুর্ভাগ কোড প্রয়োগ করে মুখ্য আর্গুমেন্ট $= ${cs.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t57-p2',
    label: 'arg(iz) ও arg(i²z) রোটেশন',
    generate: (stage, rng = Math.random) => {
      const den = pick([3, 4, 6], rng);
      const isSq = rng() < 0.5;
      // arg(z) = pi/den
      const num = isSq ? den + 1 : den + 2;
      const outDen = isSq ? den : 2 * den;
      const ans = `$${fmtPiFrac(num, outDen)}$`;
      return buildSmartQuestion(
        57,
        'm03c-t57-p2',
        'i ও i² রোটেশন হ্যাক',
        2,
        stage,
        `$\\operatorname{Arg}(z) = \\frac{\\pi}{${den}}$ হলে $\\operatorname{Arg}(${isSq ? 'i^2 z' : 'iz'})$-এর ধনাত্মক মান কত?`,
        ans,
        [
          `$\\frac{\\pi}{${den}}$`,
          `$${fmtPiFrac(num - 2, outDen)}$`,
          `$${fmtPiFrac(1, 2 * den)}$`,
        ],
        isSq ? '$\\arg(i^2 z) = \\pi + \\arg(z)$' : '$\\arg(iz) = \\frac{\\pi}{2} + \\arg(z)$',
        isSq ? '$i^2=-1$ গুণ মানে $+\\pi$ যোগ!' : '$i$ গুণ মানে $+\\frac{\\pi}{2}$ যোগ!',
        [`$${isSq ? '\\pi' : '\\frac{\\pi}{2}'} + \\frac{\\pi}{${den}} = ${fmtPiFrac(num, outDen)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t57-p3',
    label: 'arg(z/z̄) = 2 arg(z)',
    generate: (stage, rng = Math.random) => {
      const den = pick([4, 6, 8, 12], rng);
      const ans = `$${fmtPiFrac(2, den)}$`;
      return buildSmartQuestion(
        57,
        'm03c-t57-p3',
        'arg(z/z̄) = 2 arg(z)',
        2,
        stage,
        `যদি $\\arg(z) = \\frac{\\pi}{${den}}$ হয়, তবে $\\arg\\left(\\frac{z}{\\bar{z}}\\right) = ?$`,
        ans,
        [
          '$0$',
          `$-${fmtPiFrac(2, den)}$`,
          `$\\frac{\\pi}{${den}}$`,
        ],
        '$\\arg\\left(\\frac{z}{\\bar{z}}\\right) = 2\\arg(z)$',
        '$\\arg(\\bar{z}) = -\\arg(z)$ হওয়ায় বিয়োগে সরাসরি দ্বিগুণ হয়!',
        [`$2 \\times \\frac{\\pi}{${den}} = ${fmtPiFrac(2, den)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t57-p4',
    label: 'arg(√z) = ½ arg(z)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { z: '2+2\\sqrt{3}i', argZ: '\\frac{\\pi}{3}', ans: '$\\frac{\\pi}{6}$', ds: ['$\\frac{\\pi}{3}$', '$-\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$'] },
        { z: '\\sqrt{3}+i', argZ: '\\frac{\\pi}{6}', ans: '$\\frac{\\pi}{12}$', ds: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$', '$-\\frac{\\pi}{12}$'] },
        { z: '4+4i', argZ: '\\frac{\\pi}{4}', ans: '$\\frac{\\pi}{8}$', ds: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$-\\frac{\\pi}{8}$'] },
        { z: '-4+4i', argZ: '\\frac{3\\pi}{4}', ans: '$\\frac{3\\pi}{8}$', ds: ['$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{8}$', '$-\\frac{3\\pi}{8}$'] },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        57,
        'm03c-t57-p4',
        'arg(√z) = ½ arg(z)',
        2,
        stage,
        `$z = ${cs.z}$ হলে $\\arg(\\sqrt{z})$-এর মুখ্য মান কোনটি?`,
        cs.ans,
        cs.ds,
        '$\\arg(\\sqrt{z}) = \\frac{1}{2}\\arg(z)$',
        `আগে $\\arg(z) = ${cs.argZ}$ বের করে অর্ধেক করলেই ${cs.ans}!`,
        [`$\\arg(z) = ${cs.argZ}$`, `$\\arg(\\sqrt{z}) = \\frac{1}{2}\\cdot ${cs.argZ} = ${cs.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t57-p5',
    label: 'অক্ষের উপর ৪টি আর্গুমেন্ট',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 5, 7], rng);
      const cases = [
        { z: `${k}`, ans: '$0$', ds: ['$\\pi$', '$\\frac{\\pi}{2}$', '$-\\frac{\\pi}{2}$'], desc: 'ধনাত্মক বাস্তব অক্ষ' },
        { z: `-${k}`, ans: '$\\pi$', ds: ['$0$', '$\\frac{\\pi}{2}$', '$-\\frac{\\pi}{2}$'], desc: 'ঋণাত্মক বাস্তব অক্ষ' },
        { z: `${k}i`, ans: '$\\frac{\\pi}{2}$', ds: ['$-\\frac{\\pi}{2}$', '$0$', '$\\pi$'], desc: 'ধনাত্মক কাল্পনিক অক্ষ' },
        { z: `-${k}i`, ans: '$-\\frac{\\pi}{2}$', ds: ['$\\frac{\\pi}{2}$', '$0$', '$\\pi$'], desc: 'ঋণাত্মক কাল্পনিক অক্ষ' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        57,
        'm03c-t57-p5',
        'অক্ষের ০-সেকেন্ড আর্গুমেন্ট',
        1,
        stage,
        `$${cs.z}$-এর মুখ্য আর্গুমেন্ট কত?`,
        cs.ans,
        cs.ds,
        '$+k\\to 0,\\; -k\\to\\pi,\\; +ki\\to\\frac{\\pi}{2},\\; -ki\\to -\\frac{\\pi}{2}$',
        `বিন্দুটি ${cs.desc}-এর উপর অবস্থিত, তাই মুখ্য আর্গুমেন্ট ${cs.ans}!`,
        [`$${cs.z}$ → ${cs.desc} → ${cs.ans}`],
        rng
      );
    },
  },
  {
    id: 'm03c-t57-p6',
    label: 'arg(1/(a±bi)) = -arg(a±bi)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { z: '1+i', ans: '$-\\frac{\\pi}{4}$', ds: ['$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$\\pi$'] },
        { z: '1-i', ans: '$\\frac{\\pi}{4}$', ds: ['$-\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$-\\frac{3\\pi}{4}$'] },
        { z: '1+i\\sqrt{3}', ans: '$-\\frac{\\pi}{3}$', ds: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$-\\frac{\\pi}{6}$'] },
        { z: '\\sqrt{3}-i', ans: '$\\frac{\\pi}{6}$', ds: ['$-\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$', '$\\frac{5\\pi}{6}$'] },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        57,
        'm03c-t57-p6',
        'ভগ্নাংশের বিপরীত আর্গুমেন্ট',
        2,
        stage,
        `$\\frac{1}{${cs.z}}$ জটিল সংখ্যাটির মুখ্য আর্গুমেন্ট কত?`,
        cs.ans,
        cs.ds,
        '$\\arg\\left(\\frac{1}{z}\\right) = -\\arg(z)$',
        'র‍্যাশনাল না করেই হরের আর্গুমেন্টের সামনে মাইনাস বসিয়ে দাও!',
        [`$\\arg\\left(\\frac{1}{${cs.z}}\\right) = -\\arg(${cs.z}) = ${cs.ans.slice(1, -1)}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 58 SMART PATTERNS (6 patterns): i-ঘাত, ধারা ও (1±i)^n
// =========================================================================
const T58_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t58-p1',
    label: 'iⁿ শেষ ২ অঙ্ক ÷ 4 হ্যাক',
    generate: (stage, rng = Math.random) => {
      const n = pick([51, 74, 99, 123, 161, 202, 347, 504], rng);
      const r = n % 4;
      const map = ['$1$', '$i$', '$-1$', '$-i$'];
      const ans = map[r];
      return buildSmartQuestion(
        58,
        'm03c-t58-p1',
        'iⁿ ভাগশেষ ৪-চক্র',
        0,
        stage,
        `$i = \\sqrt{-1}$ হলে $i^{${n}}$-এর মান কত?`,
        ans,
        map.filter((x) => x !== ans),
        '$i^{4k+r} = i^r$',
        `শেষ ২ অঙ্ক $${n % 100}$-কে $4$ দিয়ে ভাগ করলে ভাগশেষ $${r}$, তাই $i^{${r}} = ${ans.slice(1, -1)}$!`,
        [`$${n} \\equiv ${r} \\pmod 4$`, `$i^{${n}} = i^{${r}} = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t58-p2',
    label: 'ক্রমিক i-ধারার যোগফল',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { prompt: '$1 + i + i^2 + \\dots + i^{39}$-এর মান কত?', ans: '$0$', note: 'মোট $40$ পদ ($4$-এর গুণিতক) $\\Rightarrow 0$' },
        { prompt: '$1 + i + i^2 + \\dots + i^{40}$-এর মান কত?', ans: '$1$', note: 'প্রথম $40$ পদ $=0$, বাকি শুধু $i^{40} = 1$' },
        { prompt: '$i + i^2 + i^3 + \\dots + i^{23}$-এর মান কত?', ans: '$-1$', note: 'প্রথম $20$ পদ $=0$, বাকি $i^{21}+i^{22}+i^{23} = i-1-i = -1$' },
        { prompt: '$i^9 + i^{10} + i^{11} + i^{12} + i^{13}$-এর মান কত?', ans: '$i$', note: 'প্রথম $4$ পদ $=0$, বাকি $i^{13} = i$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        58,
        'm03c-t58-p2',
        '৪-জোড়া শূন্য কাটা হ্যাক',
        0,
        stage,
        cs.prompt,
        cs.ans,
        ['$0$', '$1$', '$-1$', '$i$', '$-i$'].filter((x) => x !== cs.ans),
        'যেকোনো ৪টি ক্রমিক $i$-ঘাতের যোগফল $= 0$',
        cs.note,
        [cs.note],
        rng
      );
    },
  },
  {
    id: 'm03c-t58-p3',
    label: 'a = (1±i)/√2 ⇒ a^(2k)',
    generate: (stage, rng = Math.random) => {
      const plus = rng() < 0.5;
      const k = pick([3, 4, 6, 10], rng); // power 2k = 6, 8, 12, 20
      const p = 2 * k;
      // a^2 = plus ? i : -i
      // (a^2)^k = (±1)^k * i^k
      const r = k % 4;
      const signFlip = !plus && k % 2 === 1;
      const baseMap = ['$1$', '$i$', '$-1$', '$-i$'];
      const flipMap = ['$1$', '$-i$', '$-1$', '$i$'];
      const ans = signFlip ? flipMap[r] : baseMap[r];
      return buildSmartQuestion(
        58,
        'm03c-t58-p3',
        '((1±i)/√2)² = ±i হ্যাক',
        1,
        stage,
        `$a = \\frac{1${plus ? '+' : '-'}i}{\\sqrt{2}}$ হলে $a^{${p}}$-এর মান কত?`,
        ans,
        ['$1$', '$-1$', '$i$', '$-i$'].filter((x) => x !== ans),
        `$a^2 = ${plus ? 'i' : '-i'} \\Rightarrow a^{${p}} = (${plus ? 'i' : '-i'})^{${k}}$`,
        `আগে $a^2 = ${plus ? 'i' : '-i'}$ বসাও, তারপর ঘাত $${k}$ নিলেই ${ans}!`,
        [`$a^2 = ${plus ? 'i' : '-i'}$`, `$a^{${p}} = (${plus ? 'i' : '-i'})^{${k}} = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t58-p4',
    label: '(1±i)^(2k) দ্রুত মান',
    generate: (stage, rng = Math.random) => {
      const plus = rng() < 0.5;
      const k = pick([3, 4, 5], rng);
      const p = 2 * k;
      const mag = Math.pow(2, k);
      // (1+i)^(2k) = (2i)^k; (1-i)^(2k) = (-2i)^k
      let ans = '';
      if (k === 3) ans = plus ? `$-${mag}i$` : `$${mag}i$`;
      else if (k === 4) ans = `$${mag}$`;
      else ans = plus ? `$${mag}i$` : `$-${mag}i$`;
      return buildSmartQuestion(
        58,
        'm03c-t58-p4',
        '(1±i)² = ±2i ঘাত হ্যাক',
        1,
        stage,
        `$(1${plus ? '+' : '-'}i)^{${p}}$-এর মান কত?`,
        ans,
        [`$${mag}$`, `$-${mag}$`, `$${mag}i$`, `$-${mag}i$`].filter((x) => x !== ans),
        `$(1${plus ? '+' : '-'}i)^2 = ${plus ? '2i' : '-2i'}$`,
        `বর্গ করে $${plus ? '2i' : '-2i'}$ নিয়ে ঘাত $${k}$ করলেই ২ সেকেন্ডে উত্তর!`,
        [`$(1${plus ? '+' : '-'}i)^{${p}} = (${plus ? '2i' : '-2i'})^{${k}} = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t58-p5',
    label: 'i⁻¹ = -i ভগ্নাংশ শর্টকাট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '\\frac{i - i^{-1}}{i + 2i^{-1}}', ans: '$-2$', ds: ['$2$', '$-2i$', '$2i$'], step: '$\\frac{i+i}{i-2i} = \\frac{2i}{-i} = -2$' },
        { expr: '\\frac{i^{-1} - i}{2i^{-1} + i}', ans: '$2$', ds: ['$-2$', '$2i$', '$-2i$'], step: '$\\frac{-i-i}{-2i+i} = \\frac{-2i}{-i} = 2$' },
        { expr: '\\frac{3i + i^{-1}}{i - i^{-1}}', ans: '$1$', ds: ['$-1$', '$2$', '$i$'], step: '$\\frac{3i-i}{i+i} = \\frac{2i}{2i} = 1$' },
        { expr: '\\frac{2i - i^{-1}}{i + 2i^{-1}}', ans: '$-3$', ds: ['$3$', '$-3i$', '$1$'], step: '$\\frac{2i+i}{i-2i} = \\frac{3i}{-i} = -3$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        58,
        'm03c-t58-p5',
        'i⁻¹ = -i বসানো হ্যাক',
        0,
        stage,
        `$i^2 = -1$ হলে $${cs.expr}$-এর মান কত?`,
        cs.ans,
        cs.ds,
        '$i^{-1} = -i$',
        'সব $i^{-1}$-এর জায়গায় সরাসরি $-i$ বসিয়ে $i$ কেটে দাও!',
        [cs.step],
        rng
      );
    },
  },
  {
    id: 'm03c-t58-p6',
    label: 'x=-1+i√k বহুপদীর মান',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3], rng);
      const c = pick([4, 5, 7, 9], rng);
      // (x+1)^4 + (c-1) = (-k)^2 + c - 1 = k^2 + c - 1
      const ans = k * k + c - 1;
      const rootStr = k === 1 ? 'i' : `i\\sqrt{${k}}`;
      return buildSmartQuestion(
        58,
        'm03c-t58-p6',
        '(x+1)⁴ দিয়ে বহুপদীর মান',
        2,
        stage,
        `$x = -1 + ${rootStr}$ হলে $x^4 + 4x^3 + 6x^2 + 4x + ${c}$-এর মান কত?`,
        `$${ans}$`,
        [`$${ans - 2}$`, `$${ans + 2}$`, `$${c}$`],
        '$x^4+4x^3+6x^2+4x+c = (x+1)^4 + (c-1)$',
        `$(x+1)^2 = -${k} \\Rightarrow (x+1)^4 = ${k * k}$, তাই উত্তর $${k * k} + ${c - 1} = ${ans}$!`,
        [`$(x+1)^4 + ${c - 1} = (-${k})^2 + ${c - 1} = ${ans}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 59 SMART PATTERNS (6 patterns): এককের ঘনমূল (ω)
// =========================================================================
const T59_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t59-p1',
    label: '(-1±√-3)ⁿ = -2ⁿ / +2·2ⁿ হ্যাক',
    generate: (stage, rng = Math.random) => {
      const n = pick([3, 4, 5, 6, 7], rng);
      const pow2 = Math.pow(2, n);
      const div3 = n % 3 === 0;
      const val = div3 ? 2 * pow2 : -pow2;
      return buildSmartQuestion(
        59,
        'm03c-t59-p1',
        '(-1±√-3)ⁿ মেগা শর্টকাট',
        2,
        stage,
        `$(-1+\\sqrt{-3})^{${n}} + (-1-\\sqrt{-3})^{${n}}$-এর মান কত?`,
        `$${val}$`,
        [`$${-val}$`, `$${pow2}$`, `$${div3 ? -pow2 : 2 * pow2}$`],
        '$2^n(\\omega^n + \\omega^{2n}) = \\begin{cases} 2\\cdot 2^n & 3\\mid n \\\\ -2^n & 3\\nmid n \\end{cases}$',
        div3
          ? `$n=${n}$ হলো $3$-এর গুণিতক, তাই $2\\cdot 2^{${n}} = ${val}$!`
          : `$n=${n}$ ($3$-এর গুণিতক নয়), তাই সরাসরি $-2^{${n}} = ${val}$!`,
        [`$(2\\omega)^{${n}} + (2\\omega^2)^{${n}} = ${pow2}(\\omega^{${n}}+\\omega^{${2 * n}}) = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t59-p2',
    label: 'অঙ্ক-যোগফল ÷ 3 বড় ঘাত',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p1: 19999, p2: 15557, ans: '$0$', ds: ['$1$', '$-1$', '$2+\\omega$'], step: '$19999\\equiv 1,\\; 15557\\equiv 2 \\pmod 3 \\Rightarrow 1+\\omega+\\omega^2=0$' },
        { p1: 19999, p2: 15558, ans: '$2+\\omega$', ds: ['$0$', '$-1$', '$1+2\\omega$'], step: '$19999\\equiv 1,\\; 15558\\equiv 0 \\pmod 3 \\Rightarrow 1+\\omega+1=2+\\omega$' },
        { p1: 2024, p2: 2023, ans: '$0$', ds: ['$1$', '$-1$', '$2$'], step: '$2024\\equiv 2,\\; 2023\\equiv 1 \\pmod 3 \\Rightarrow 1+\\omega^2+\\omega=0$' },
        { p1: 3003, p2: 6006, ans: '$3$', ds: ['$0$', '$1$', '$-1$'], step: 'উভয় ঘাত $3$-এর গুণিতক $\\Rightarrow 1+1+1 = 3$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        59,
        'm03c-t59-p2',
        'বড় ঘাতে অঙ্ক-যোগ ÷ 3',
        0,
        stage,
        `এককের কাল্পনিক ঘনমূল $\\omega$ হলে $1 + \\omega^{${cs.p1}} + \\omega^{${cs.p2}} = ?$`,
        cs.ans,
        cs.ds,
        '$\\omega^{3k+r} = \\omega^r$ এবং $1+\\omega+\\omega^2 = 0$',
        'ঘাতের অঙ্কগুলোর যোগফলকে $3$ দিয়ে ভাগ করলেই অবশিষ্ট ঘাত পাওয়া যায়!',
        [cs.step],
        rng
      );
    },
  },
  {
    id: 'm03c-t59-p3',
    label: '২ বা ৩ উৎপাদক = 4 / -8',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { prompt: '$(1+\\omega-\\omega^2)(1-\\omega+\\omega^2)$-এর মান কত?', ans: '$4$', ds: ['$-4$', '$8$', '$-8$'], step: '$(-2\\omega^2)(-2\\omega) = 4\\omega^3 = 4$' },
        { prompt: '$(1+\\omega-\\omega^2)(\\omega+\\omega^2-1)(\\omega^2+1-\\omega) = ?$', ans: '$-8$', ds: ['$8$', '$4$', '$0$'], step: '$(-2\\omega^2)(-2)(-2\\omega) = -8\\omega^3 = -8$' },
        { prompt: '$(1+\\omega)^3 + (1+\\omega^2)^3$-এর মান কত?', ans: '$-2$', ds: ['$2$', '$0$', '$-1$'], step: '$(-\\omega^2)^3 + (-\\omega)^3 = -1 - 1 = -2$' },
        { prompt: '$(1-\\omega+\\omega^2)^3$-এর মান কত?', ans: '$-8$', ds: ['$8$', '$4$', '$-4$'], step: '$(-2\\omega)^3 = -8\\omega^3 = -8$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        59,
        'm03c-t59-p3',
        'মাইনাস পদের দ্বিগুণ গুণফল',
        1,
        stage,
        `$\\omega$ এককের কাল্পনিক ঘনমূল হলে ${cs.prompt}`,
        cs.ans,
        cs.ds,
        '$1+\\omega+\\omega^2 = 0,\\; \\omega^3 = 1$',
        'প্রতিটি বন্ধনীকে ১টি পদে রূপান্তর করলেই ২ সেকেন্ডে উত্তর!',
        [cs.step],
        rng
      );
    },
  },
  {
    id: 'm03c-t59-p4',
    label: 'ω³ᵏ + ω⁻³ᵏ = 2 এবং ωᵖ + ω²ᵖ',
    generate: (stage, rng = Math.random) => {
      const p = pick([3, 6, 9, 16, 20, 25], rng);
      const div3 = p % 3 === 0;
      const ans = div3 ? '$2$' : '$-1$';
      return buildSmartQuestion(
        59,
        'm03c-t59-p4',
        'ωᵖ + ω⁻ᵖ তাৎক্ষণিক মান',
        0,
        stage,
        `$x = \\frac{-1+i\\sqrt{3}}{2}$ হলে $x^{${p}} + x^{-${p}}$-এর মান কত?`,
        ans,
        [div3 ? '$-1$' : '$2$', '$0$', '$1$'],
        '$\\omega^p + \\omega^{-p} = 2\\;(3\\mid p)$ অথবা $-1\\;(3\\nmid p)$',
        div3
          ? `ঘাত $${p}$ হলো $3$-এর গুণিতক, তাই $1+1=2$!`
          : `ঘাত $${p}$ ($3$-এর গুণিতক নয়), তাই $\\omega+\\omega^2 = -1$!`,
        [div3 ? `$\\omega^{${p}} = 1 \\Rightarrow 1+1 = 2$` : `$\\omega^{${p}} + \\omega^{-${p}} = \\omega + \\omega^2 = -1$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t59-p5',
    label: 'x=ω, y=ω² সমীকরণ মান',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '1 + x + y + xy', ans: '$1$', ds: ['$0$', '$2$', '$3$'], step: '$1 + (-1) + 1 = 1$' },
        { expr: '1 - x - y + xy', ans: '$3$', ds: ['$1$', '$0$', '$-1$'], step: '$1 - (-1) + 1 = 3$' },
        { expr: 'x^2 + xy + y^2', ans: '$0$', ds: ['$1$', '$-1$', '$2$'], step: '$\\omega^2 + 1 + \\omega = 0$' },
        { expr: 'x^2 - xy + y^2', ans: '$-2$', ds: ['$0$', '$2$', '$-1$'], step: '$(\\omega^2+\\omega) - 1 = -1-1 = -2$' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        59,
        'm03c-t59-p5',
        'x=ω, y=ω² মান নির্ণয়',
        0,
        stage,
        `$x = \\frac{-1+\\sqrt{-3}}{2}$ এবং $y = \\frac{-1-\\sqrt{-3}}{2}$ হলে $${cs.expr}$-এর মান কত?`,
        cs.ans,
        cs.ds,
        '$x+y = -1,\\; xy = 1$',
        'সরাসরি $x+y=-1$ ও $xy=1$ বসিয়ে দাও!',
        [cs.step],
        rng
      );
    },
  },
  {
    id: 'm03c-t59-p6',
    label: '1/ω + 1/ω² ± 1/ω³ ভগ্নাংশ',
    generate: (stage, rng = Math.random) => {
      const isMinus = rng() < 0.5;
      const ans = isMinus ? '$-2$' : '$0$';
      return buildSmartQuestion(
        59,
        'm03c-t59-p6',
        'বিপরীত ω ভগ্নাংশ হ্যাক',
        0,
        stage,
        `এককের ঘনমূল $1, \\omega, \\omega^2$ হলে $\\frac{1}{\\omega} + \\frac{1}{\\omega^2} ${isMinus ? '-' : '+'} \\frac{1}{\\omega^3}$-এর মান কত?`,
        ans,
        [isMinus ? '$0$' : '$-2$', '$-1$', '$1$'],
        '$\\frac{1}{\\omega}=\\omega^2,\\; \\frac{1}{\\omega^2}=\\omega,\\; \\frac{1}{\\omega^3}=1$',
        `বসালে $\\omega^2 + \\omega ${isMinus ? '- 1 = -2' : '+ 1 = 0'}$!`,
        [`$\\omega^2 + \\omega ${isMinus ? '- 1 = -1 - 1 = -2' : '+ 1 = 0'}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 60 SMART PATTERNS (6 patterns): বর্গমূল, ঘনমূল ও চতুর্মূল
// =========================================================================
const T60_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t60-p1',
    label: '√(a±bi) বর্গমূল (পূর্ণসংখ্যা)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x: 3, y: 2, s: 1 },
        { x: 3, y: 2, s: -1 },
        { x: 4, y: 3, s: 1 },
        { x: 2, y: 1, s: -1 },
        { x: 5, y: 2, s: 1 },
      ];
      const { x, y, s } = pick(cases, rng);
      const a = x * x - y * y;
      const b = 2 * x * y * s;
      const sign = s > 0 ? '+' : '-';
      const opp = s > 0 ? '-' : '+';
      const yStr = y === 1 ? '' : `${y}`;
      const ans = `$\\pm(${x}${sign}${yStr}i)$`;
      return buildSmartQuestion(
        60,
        'm03c-t60-p1',
        'অপশন-স্কয়ার বর্গমূল হ্যাক',
        0,
        stage,
        `$${a}${b >= 0 ? '+' : ''}${b}i$-এর বর্গমূল কোনটি?`,
        ans,
        [
          `$\\pm(${x}${opp}${yStr}i)$`,
          `$\\pm(${y}${sign}${x}i)$`,
          `$\\pm(${x + 1}${sign}${yStr}i)$`,
        ],
        '$\\sqrt{a\\pm bi} = \\pm\\left(\\sqrt{\\frac{r+a}{2}}\\pm i\\sqrt{\\frac{r-a}{2}}\\right)$',
        `অপশন ${ans} বর্গ করলেই $(${x}^2-${y}^2) ${sign} 2(${x})(${y})i = ${a}${b >= 0 ? '+' : ''}${b}i$ মেলে!`,
        [`$r = ${x * x + y * y} \\Rightarrow$ বর্গমূল $= \\pm(${x}${sign}${yStr}i)$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t60-p2',
    label: '√(±2k²i) বিশুদ্ধ কাল্পনিক বর্গমূল',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4], rng);
      const plus = rng() < 0.5;
      const coef = 2 * k * k;
      const sign = plus ? '+' : '-';
      const opp = plus ? '-' : '+';
      const kStr = k === 1 ? '' : `${k}`;
      const ans = `$\\pm${kStr}(1${sign}i)$`;
      return buildSmartQuestion(
        60,
        'm03c-t60-p2',
        '√(±2k²i) = ±k(1±i)',
        0,
        stage,
        `$${plus ? '' : '-'}${coef}i$-এর বর্গমূল কত?`,
        ans,
        [
          `$\\pm${kStr}(1${opp}i)$`,
          `$\\pm${k * 2}(1${sign}i)$`,
          `$\\pm${kStr}(2${sign}i)$`,
        ],
        '$\\sqrt{\\pm 2k^2 i} = \\pm k(1\\pm i)$',
        `$(1${sign}i)^2 = ${sign}2i$ হওয়ায় সরাসরি ${ans}!`,
        [`$${plus ? '' : '-'}${coef}i = (${kStr}(1${sign}i))^2$`, `বর্গমূল $= ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t60-p3',
    label: '∜(-k⁴) চতুর্মূল ফিক্সড কোড',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4, 5], rng);
      const k4 = Math.pow(k, 4);
      const coef = k === 2 ? '\\sqrt{2}' : k === 4 ? '2\\sqrt{2}' : `\\frac{${k}}{\\sqrt{2}}`;
      const ans = `$\\pm ${coef}(1\\pm i)$`;
      return buildSmartQuestion(
        60,
        'm03c-t60-p3',
        '∜(-k⁴) = ±(k/√2)(1±i)',
        1,
        stage,
        `$\\sqrt[4]{-${k4}}$-এর মান কত?`,
        ans,
        [
          `$\\pm ${coef}(1\\pm 2i)$`,
          `$\\pm ${k}(1\\pm i)$`,
          `$\\pm ${coef}(2\\pm i)$`,
        ],
        '$\\sqrt[4]{-k^4} = \\pm\\frac{k}{\\sqrt{2}}(1\\pm i)$',
        `এখানে $${k4} = ${k}^4 \\Rightarrow k=${k}$, তাই সরাসরি ${ans}!`,
        [`$k = ${k} \\Rightarrow \\pm\\frac{${k}}{\\sqrt{2}}(1\\pm i) = ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t60-p4',
    label: '∛(±k³) এর তিনটি ঘনমূল',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const neg = rng() < 0.5;
      const val = neg ? -k * k * k : k * k * k;
      const s = neg ? '-' : '';
      const ans = `$${s}${k},\\; ${s}${k}\\omega,\\; ${s}${k}\\omega^2$`;
      return buildSmartQuestion(
        60,
        'm03c-t60-p4',
        '∛(±k³) ঘনমূল ত্রয়ী',
        1,
        stage,
        `$\\sqrt[3]{${val}}$-এর তিনটি মান কোনগুলো?`,
        ans,
        [
          `$${neg ? '' : '-'}${k},\\; ${neg ? '' : '-'}${k}\\omega,\\; ${neg ? '' : '-'}${k}\\omega^2$`,
          `$${s}${k},\\; ${k}i,\\; -${k}i$`,
          `$${s}${k}$`,
        ],
        '$\\sqrt[3]{\\pm k^3} = \\pm k,\\; \\pm k\\omega,\\; \\pm k\\omega^2$',
        `এককের ঘনমূল $1,\\omega,\\omega^2$-এর সাথে $${s}${k}$ গুণ করলেই উত্তর!`,
        [`$x^3 = (${s}${k})^3 \\Rightarrow x = ${s}${k},\\; ${s}${k}\\omega,\\; ${s}${k}\\omega^2$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t60-p5',
    label: '∛(a+ib)=x+iy যোগ ও বিয়োগ অভেদ',
    generate: (stage, rng = Math.random) => {
      const isSum = rng() < 0.5;
      const ans = isSum ? '$4(x^2-y^2)$' : '$2(x^2+y^2)$';
      return buildSmartQuestion(
        60,
        'm03c-t60-p5',
        '∛(a+ib)=x+iy সুপার কোড',
        2,
        stage,
        `$\\sqrt[3]{a+ib} = x+iy$ হলে $${isSum ? '\\frac{a}{x}+\\frac{b}{y}' : '\\frac{b}{y}-\\frac{a}{x}'}$-এর মান কত?`,
        ans,
        ['$4(x^2-y^2)$', '$4(x^2+y^2)$', '$2(x^2+y^2)$', '$2(x^2-y^2)$'].filter((x) => x !== ans),
        isSum ? '$\\frac{a}{x}+\\frac{b}{y} = 4(x^2-y^2)$' : '$\\frac{b}{y}-\\frac{a}{x} = 2(x^2+y^2)$',
        isSum ? 'যোগে $4(x^2-y^2)$!' : 'বিয়োগে $\\frac{b}{y}-\\frac{a}{x} = 2(x^2+y^2)$!',
        [`$\\frac{a}{x}=x^2-3y^2,\\; \\frac{b}{y}=3x^2-y^2 \\Rightarrow ${ans.slice(1, -1)}$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t60-p6',
    label: '√(a+2√(mn)i) রুট স্প্লিট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p: 10, q: 2, a: 8, bLatex: '4\\sqrt{5}' },
        { p: 6, q: 2, a: 4, bLatex: '4\\sqrt{3}' },
        { p: 5, q: 2, a: 3, bLatex: '2\\sqrt{10}' },
        { p: 7, q: 3, a: 4, bLatex: '2\\sqrt{21}' },
      ];
      const cs = pick(cases, rng);
      const ans = `$\\pm(\\sqrt{${cs.p}}+\\sqrt{${cs.q}}i)$`;
      return buildSmartQuestion(
        60,
        'm03c-t60-p6',
        'রুট-স্প্লিট বর্গমূল হ্যাক',
        0,
        stage,
        `$${cs.a} + ${cs.bLatex}i$-এর বর্গমূল কোনটি?`,
        ans,
        [
          `$\\pm(\\sqrt{${cs.p}}-\\sqrt{${cs.q}}i)$`,
          `$\\pm(\\sqrt{${cs.q}}+\\sqrt{${cs.p}}i)$`,
          `$\\pm(${cs.p}+${cs.q}i)$`,
        ],
        '$(\\sqrt{p}+\\sqrt{q}i)^2 = (p-q) + 2\\sqrt{pq}\\,i$',
        `এখানে $${cs.p}-${cs.q}=${cs.a}$ এবং $2\\sqrt{${cs.p}\\cdot${cs.q}} = ${cs.bLatex}$!`,
        [`$p=${cs.p},\\; q=${cs.q} \\Rightarrow \\pm(\\sqrt{${cs.p}}+\\sqrt{${cs.q}}i)$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 61 SMART PATTERNS (6 patterns): সঞ্চারপথ ও দ্বিঘাত সমীকরণ
// =========================================================================
const T61_SMART: SmartPatternDef[] = [
  {
    id: 'm03c-t61-p1',
    label: '|z-z₀|=r বৃত্তের কেন্দ্র ও ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const h = pick([-4, -2, 2, 3, 5], rng);
      const k = pick([-3, 0, 2, 4], rng);
      const r = pick([2, 3, 4, 5], rng);
      const z0 =
        k === 0
          ? `${h > 0 ? `- ${h}` : `+ ${-h}`}`
          : `${h > 0 ? `- ${h}` : `+ ${-h}`} ${k > 0 ? `- ${k}i` : `+ ${-k}i`}`;
      const ans = `$(${h}, ${k})$`;
      return buildSmartQuestion(
        61,
        'm03c-t61-p1',
        'বৃত্ত |z-z₀|=r এর কেন্দ্র',
        0,
        stage,
        `$z=x+iy$ হলে $|z ${z0}| = ${r}$ বৃত্তের কেন্দ্র কোনটি?`,
        ans,
        [`$(${-h}, ${-k})$`, `$(${k}, ${h})$`, `$(${r}, ${h})$`],
        '$|z - (h+ik)| = r \\Rightarrow$ কেন্দ্র $(h, k)$',
        'মডুলাসের ভেতর $z - z_0$ আকারে সাজালেই কেন্দ্র $(h,k)$!',
        [`$z_0 = ${h}${k >= 0 ? '+' : ''}${k}i \\Rightarrow$ কেন্দ্র $(${h}, ${k})$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t61-p2',
    label: '১-সেকেন্ড সঞ্চারপথ শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '|z - 3| = |z + 2i|', ans: 'সরলরেখা', why: 'দুপাশে $z$-এর সহগ সমান ($1=1$), তাই সরলরেখা!' },
        { eq: '|3z - 1| = 2|z - 2|', ans: 'বৃত্ত', why: 'দুপাশে $z$-এর সহগ অসমান ($3\\neq 2$), তাই বৃত্ত!' },
        { eq: '|z - 5| + |z + 5| = 14', ans: 'উপবৃত্ত', why: '$|z-c|+|z+c|=2a$ এবং $14 > 10$, তাই উপবৃত্ত!' },
        { eq: 'z\\bar{z} = 9', ans: 'বৃত্ত', why: '$x^2+y^2=9$ একটি বৃত্ত!' },
        { eq: '|z + 4| = |\\bar{z} - i|', ans: 'সরলরেখা', why: 'দুপাশে $x^2+y^2$-এর সহগ সমান, কেটে সরলরেখা!' },
      ];
      const cs = pick(cases, rng);
      return buildSmartQuestion(
        61,
        'm03c-t61-p2',
        '১-সেকেন্ড সঞ্চারপথ চিট-কোড',
        0,
        stage,
        `$z = x+iy$ হলে $${cs.eq}$ দ্বারা নির্দেশিত সঞ্চারপথ কোনটি?`,
        cs.ans,
        ['বৃত্ত', 'সরলরেখা', 'উপবৃত্ত', 'পরাবৃত্ত'].filter((x) => x !== cs.ans),
        'সহগ সমান $\\to$ সরলরেখা; অসমান $\\to$ বৃত্ত; যোগ $\\to$ উপবৃত্ত',
        cs.why,
        [cs.why],
        rng
      );
    },
  },
  {
    id: 'm03c-t61-p3',
    label: '|z-c|+|z+c|=2a উপবৃত্তের ক্ষেত্রফল',
    generate: (stage, rng = Math.random) => {
      const triples = [
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [8, 6, 10],
        [5, 12, 13],
      ];
      const [c, b, a] = pick(triples, rng);
      const area = a * b;
      return buildSmartQuestion(
        61,
        'm03c-t61-p3',
        'উপবৃত্তের ক্ষেত্রফল πab',
        1,
        stage,
        `$z = x+iy$ হলে $|z+${c}| + |z-${c}| = ${2 * a}$ উপবৃত্তটির ক্ষেত্রফল কত বর্গ একক?`,
        `$${area}\\pi$`,
        [`$${a * c}\\pi$`, `$${2 * area}\\pi$`, `$${b * c}\\pi$`],
        '$b = \\sqrt{a^2-c^2},\\; \\text{Area} = \\pi ab$',
        `$a=${a}, c=${c}$ থেকে $b=${b}$, তাই ক্ষেত্রফল $= \\pi(${a})(${b}) = ${area}\\pi$!`,
        [`$2a=${2 * a}\\Rightarrow a=${a},\\; b=\\sqrt{${a}^2-${c}^2}=${b}$`, `ক্ষেত্রফল $= \\pi ab = ${area}\\pi$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t61-p4',
    label: 'মূল p+qi থেকে দ্বিঘাত সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const p = pick([1, 2, 3, 4, 5], rng);
      const qVal = pick([1, 2, 3, 4], rng);
      const b = 2 * p;
      const c = p * p + qVal * qVal;
      const qStr = qVal === 1 ? '' : `${qVal}`;
      const ans = `$x^2 - ${b}x + ${c} = 0$`;
      return buildSmartQuestion(
        61,
        'm03c-t61-p4',
        'অনুবন্ধী মূল থেকে দ্বিঘাত',
        2,
        stage,
        `$(${p}+${qStr}i)$ মূলবিশিষ্ট বাস্তব-সহগ দ্বিঘাত সমীকরণ কোনটি?`,
        ans,
        [
          `$x^2 + ${b}x + ${c} = 0$`,
          `$x^2 - ${b}x - ${c} = 0$`,
          `$x^2 - ${p}x + ${c} = 0$`,
        ],
        '$x^2 - 2px + (p^2+q^2) = 0$',
        `এখানে $2p=${b}$ এবং $p^2+q^2 = ${p * p}+${qVal * qVal} = ${c}$!`,
        [`$x^2 - 2(${p})x + (${p}^2+${qVal}^2) = 0 \\Rightarrow x^2 - ${b}x + ${c} = 0$`],
        rng
      );
    },
  },
  {
    id: 'm03c-t61-p5',
    label: '|z+k|=|z-k| অক্ষ শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4], rng);
      const isImag = rng() < 0.5;
      const eq = isImag ? `|z + ${k}i| = |z - ${k}i|` : `|z + ${k}| = |z - ${k}|`;
      const ans = isImag ? '$x$-অক্ষরেখা' : '$y$-অক্ষরেখা';
      return buildSmartQuestion(
        61,
        'm03c-t61-p5',
        'লম্ব সমদ্বিখণ্ডক অক্ষ হ্যাক',
        0,
        stage,
        `$z = x+iy$ হলে $${eq}$ সমীকরণটি কোনটি নির্দেশ করে?`,
        ans,
        [isImag ? '$y$-অক্ষরেখা' : '$x$-অক্ষরেখা', 'বৃত্ত', 'উপবৃত্ত'],
        isImag ? '$y=0 \\Rightarrow x$-অক্ষ' : '$x=0 \\Rightarrow y$-অক্ষ',
        isImag
          ? `$(0,-${k})$ ও $(0,${k})$-এর লম্ব সমদ্বিখণ্ডক $y=0$ অর্থাৎ $x$-অক্ষ!`
          : `$(-${k},0)$ ও $(${k},0)$-এর লম্ব সমদ্বিখণ্ডক $x=0$ অর্থাৎ $y$-অক্ষ!`,
        [isImag ? `$4${k}y = 0 \\Rightarrow y = 0$ ($x$-অক্ষ)` : `$4${k}x = 0 \\Rightarrow x = 0$ ($y$-অক্ষ)`],
        rng
      );
    },
  },
  {
    id: 'm03c-t61-p6',
    label: '|kz - z₁| = r বৃত্তের ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const r = pick([1, 2, 3, 6], rng);
      const ans = `$${fmtFrac(r, k)}$`;
      return buildSmartQuestion(
        61,
        'm03c-t61-p6',
        '|kz-z₁|=r এর ব্যাসার্ধ r/k',
        0,
        stage,
        `$|${k}z - (1+i\\sqrt{3})| = ${r}$ বৃত্তটির ব্যাসার্ধ কত?`,
        ans,
        [`$${r}$`, `$${r * k}$`, `$${fmtFrac(r, k * k)}$`],
        '$|kz - z_1| = r \\Rightarrow$ ব্যাসার্ধ $= \\frac{r}{|k|}$',
        `বৃত্তের ব্যাসার্ধ বের করতে $z$-এর সহগ $${k}$ দিয়ে ভাগ করলেই $${fmtFrac(r, k)}$!`,
        [`$\\left|z - \\frac{1+i\\sqrt{3}}{${k}}\\right| = ${fmtFrac(r, k)}$`, `ব্যাসার্ধ $= ${fmtFrac(r, k)}$`],
        rng
      );
    },
  },
];

export const CH03_COMPLEX_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  55: T55_SMART,
  56: T56_SMART,
  57: T57_SMART,
  58: T58_SMART,
  59: T59_SMART,
  60: T60_SMART,
  61: T61_SMART,
};
