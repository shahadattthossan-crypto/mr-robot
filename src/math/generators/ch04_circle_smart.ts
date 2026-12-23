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

function signedTerm(coeff: number, variable: string): string {
  if (coeff === 0) return '';
  if (coeff === 1) return ` + ${variable}`;
  if (coeff === -1) return ` - ${variable}`;
  return coeff > 0 ? ` + ${coeff}${variable}` : ` - ${-coeff}${variable}`;
}

function signedConst(c: number): string {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` - ${-c}`;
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
  const fallbacks = ['$0$', '$1$', '$-1$', '$2$', '$4$', '$5$', '$6$'];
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
// TYPE 62 SMART PATTERNS (6 patterns): সাধারণ সমীকরণ, কেন্দ্র-ব্যাসার্ধ ও শর্ত
// =========================================================================
const T62_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t62-p1',
    label: 'সহগ a ভাগ করে কেন্দ্র নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4], rng);
      const h = pick([1, 2, -2, 3, -1], rng);
      const k = pick([-1, 2, -3, 1, 3], rng);
      const dx = -2 * a * h;
      const dy = -2 * a * k;
      const c = pick([5, 7, 11, -9], rng);
      const eq = `${a}x^2 + ${a}y^2${signedTerm(dx, 'x')}${signedTerm(dy, 'y')}${signedConst(c)} = 0`;
      const correct = `$(${h}, ${k})$`;
      return buildSmartQuestion(
        62,
        'm04-t62-p1',
        'সহগ a ভাগ করে কেন্দ্র নির্ণয়',
        0,
        stage,
        `$${eq}$ বৃত্তটির কেন্দ্রের স্থানাঙ্ক কত?`,
        correct,
        [
          `$(${a * h}, ${a * k})$`,
          `$(${-h}, ${-k})$`,
          `$(${k}, ${h})$`,
          `$(${2 * h}, ${2 * k})$`,
        ],
        '$a$ দিয়ে ভাগ করে $(-g,-f) = \\left(-\\frac{d}{2a}, -\\frac{e}{2a}\\right)$',
        `আগে $${a}$ দিয়ে ভাগ না করলে $${a}$-গুণ ভুল হবে; ভাগ করে $-2$ দিয়ে ভাগ করলে $(${h},${k})$!`,
        [
          `$${a}$ দিয়ে ভাগ: $x^2+y^2${signedTerm(-2 * h, 'x')}${signedTerm(-2 * k, 'y')}+\\frac{${c}}{${a}}=0$`,
          `কেন্দ্র $= (${h}, ${k})$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t62-p2',
    label: 'সাধারণ সমীকরণ থেকে ক্ষেত্রফল πr²',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, 3, 4, -3, -4], rng);
      const k = pick([1, -2, 3, -1, 2], rng);
      const r = pick([2, 3, 4, 5], rng);
      const c = h * h + k * k - r * r;
      const eq = `x^2 + y^2${signedTerm(-2 * h, 'x')}${signedTerm(-2 * k, 'y')}${signedConst(c)} = 0`;
      const r2 = r * r;
      return buildSmartQuestion(
        62,
        'm04-t62-p2',
        'সাধারণ সমীকরণ থেকে ক্ষেত্রফল πr²',
        0,
        stage,
        `$${eq}$ বৃত্তের ক্ষেত্রফল কত বর্গএকক?`,
        `$${r2}\\pi$`,
        [`$${r}\\pi$`, `$${2 * r}\\pi$`, `$${r2 + 4}\\pi$`, `$${Math.max(1, r2 - 2)}\\pi$`],
        '$A = \\pi(g^2 + f^2 - c)$',
        `বর্গমূল না করেই $r^2 = ${h * h}+${k * k}-(${c}) = ${r2}$, তাই ক্ষেত্রফল $${r2}\\pi$!`,
        [
          `$g=${-h},\\; f=${-k},\\; c=${c}$`,
          `$r^2 = ${h * h}+${k * k}-(${c}) = ${r2} \\Rightarrow A = ${r2}\\pi$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t62-p3',
    label: 'বৃত্ত হওয়ার শর্ত (xy-সহগ = 0)',
    generate: (stage, rng = Math.random) => {
      const p = pick([1, 2, 3], rng);
      const q = pick([1, 2, 3], rng);
      const targetK = 2 * p * q;
      const eq = `(${p === 1 ? '' : p}x - ${q === 1 ? '' : q}y + 3)^2 + kxy + 6x - 8y = 0`;
      return buildSmartQuestion(
        62,
        'm04-t62-p3',
        'বৃত্ত হওয়ার শর্ত (xy-সহগ = 0)',
        1,
        stage,
        p === q
          ? `$k$-এর মান কত হলে $${eq}$ একটি বৃত্ত নির্দেশ করবে?`
          : `$k$-এর মান কত হলে $(x - y + 4)^2 + (kx + 3)(y - 2) = 0$ একটি বৃত্ত নির্দেশ করবে?`,
        p === q ? `$${targetK}$` : '$2$',
        p === q
          ? [`$${-targetK}$`, `$${targetK / 2}$`, `$${targetK + 2}$`, `$0$`]
          : ['$-2$', '$1$', '$-1$', '$4$'],
        '$xy$-এর মোট সহগ $= 0$',
        p === q
          ? `বিস্তারে $xy$-এর সহগ $-${targetK} + k = 0 \\Rightarrow k = ${targetK}$!`
          : 'বিস্তারে $xy$-এর সহগ $-2 + k = 0 \\Rightarrow k = 2$!',
        [
          p === q
            ? `$-${targetK}xy + kxy = 0 \\Rightarrow k = ${targetK}$`
            : `$-2xy + kxy = 0 \\Rightarrow k = 2$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t62-p4',
    label: 'ax²+2bxy+dy² বৃত্তের (a,b) মান',
    generate: (stage, rng = Math.random) => {
      const d = pick([-2, 3, -4, 5, -3], rng);
      const correct = `$(${d}, 0)$`;
      return buildSmartQuestion(
        62,
        'm04-t62-p4',
        'ax²+2bxy+dy² বৃত্তের (a,b) মান',
        1,
        stage,
        `$a$ ও $b$-এর মান কত হলে $ax^2 + 2bxy${signedTerm(d, 'y^2')} + 6x - 10y + 4 = 0$ একটি বৃত্ত হবে?`,
        correct,
        [`$(${-d}, 0)$`, `$(0, ${d})$`, `$(${d}, 1)$`, `$(1, 0)$`],
        '$x^2$-সহগ $= y^2$-সহগ এবং $xy$-সহগ $= 0$',
        `$y^2$-এর সহগ $${d}$ হওয়ায় $a=${d}$, আর $xy$-পদ শূন্য হতে $b=0$!`,
        [`$a = ${d}$`, `$2b = 0 \\Rightarrow b = 0 \\Rightarrow (${d}, 0)$`],
        rng
      );
    },
  },
  {
    id: 'm04-t62-p5',
    label: 'ডানদিকে c থাকলে ব্যাসার্ধ সতর্কতা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { h: 2, k: 3, rhs: 12, r: 5 },
        { h: 3, k: 4, rhs: 11, r: 6 },
        { h: -2, k: 4, rhs: 16, r: 6 },
        { h: 4, k: -3, rhs: 24, r: 7 },
        { h: -3, k: -4, rhs: 39, r: 8 },
      ];
      const item = pick(cases, rng);
      const eq = `x^2 + y^2${signedTerm(-2 * item.h, 'x')}${signedTerm(-2 * item.k, 'y')} = ${item.rhs}`;
      return buildSmartQuestion(
        62,
        'm04-t62-p5',
        'ডানদিকে c থাকলে ব্যাসার্ধ সতর্কতা',
        0,
        stage,
        `$${eq}$ বৃত্তটির ব্যাসার্ধ কত?`,
        `$${item.r}$`,
        [`$${item.r * item.r}$`, `$\\pm ${item.r}$`, `$${item.r - 2}$`, `$${item.r + 2}$`],
        '$c = -\\text{RHS} \\Rightarrow r = \\sqrt{h^2 + k^2 + \\text{RHS}}$',
        `ডানদিকের $${item.rhs}$ বামে নিলে $c=-${item.rhs}$, তাই $r=\\sqrt{${item.h * item.h}+${item.k * item.k}+${item.rhs}}=${item.r}$!`,
        [
          `$h=${item.h},\\; k=${item.k},\\; c=-${item.rhs}$`,
          `$r = \\sqrt{${item.h * item.h + item.k * item.k} + ${item.rhs}} = ${item.r}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t62-p6',
    label: 'বিন্দু বৃত্তের শর্ত (r = 0)',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, 3, 4, -3, 5], rng);
      const k = pick([1, -4, 3, -2, 2], rng);
      const c = h * h + k * k;
      const eq = `x^2 + y^2${signedTerm(-2 * h, 'x')}${signedTerm(-2 * k, 'y')} + k = 0`;
      return buildSmartQuestion(
        62,
        'm04-t62-p6',
        'বিন্দু বৃত্তের শর্ত (r = 0)',
        2,
        stage,
        `$k$-এর কোন মানের জন্য $${eq}$ একটি বিন্দু বৃত্ত (Point Circle) নির্দেশ করবে?`,
        `$${c}$`,
        [`$${-c}$`, `$${c - 4}$`, `$${c + 4}$`, `$0$`],
        '$g^2 + f^2 - c = 0 \\Rightarrow c = g^2 + f^2$',
        `বিন্দু বৃত্তে ব্যাসার্ধ $0$, তাই $k = (${-h})^2 + (${-k})^2 = ${c}$!`,
        [`$g=${-h},\\; f=${-k}$`, `$k = ${h * h} + ${k * k} = ${c}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 63 SMART PATTERNS (6 patterns): পোলার ও পরামিতিক সমীকরণ
// =========================================================================
const T63_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t63-p1',
    label: 'r = p cosθ বা q sinθ কেন্দ্র ও ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const useCos = rng() < 0.5;
      const coeff = pick([1, 3, 4, 6, 8], rng);
      const half = fmtFrac(coeff, 2);
      const fn = useCos ? '\\cos\\theta' : '\\sin\\theta';
      const center = useCos ? `\\left(${half}, 0\\right)` : `\\left(0, ${half}\\right)`;
      const wrongCenter = useCos ? `\\left(0, ${half}\\right)` : `\\left(${half}, 0\\right)`;
      const doubleCenter = useCos ? `(${coeff}, 0)` : `(0, ${coeff})`;
      return buildSmartQuestion(
        63,
        'm04-t63-p1',
        'r = p cosθ বা q sinθ কেন্দ্র ও ব্যাসার্ধ',
        1,
        stage,
        `$r = ${coeff === 1 ? '' : coeff}${fn}$ বৃত্তের কেন্দ্র ও ব্যাসার্ধ যথাক্রমে কোনটি?`,
        `$${center},\\; ${half}$`,
        [
          `$${wrongCenter},\\; ${half}$`,
          `$${doubleCenter},\\; ${coeff}$`,
          `$${center},\\; ${coeff}$`,
        ],
        useCos ? '$r = 2a\\cos\\theta \\Rightarrow C(a,0),\\; r_0=|a|$' : '$r = 2b\\sin\\theta \\Rightarrow C(0,b),\\; r_0=|b|$',
        `সহগ $${coeff}$-কে অর্ধেক করে $${half}$ নিলেই কেন্দ্র ও ব্যাসার্ধ দুটোই পাওয়া যায়!`,
        [
          `$r^2 = ${coeff}r${fn}$`,
          `কেন্দ্র $${center}$ এবং ব্যাসার্ধ $${half}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t63-p2',
    label: 'r = a cosθ + b sinθ অক্ষের খণ্ডিতাংশ',
    generate: (stage, rng = Math.random) => {
      const a = pick([4, 6, 8, 10, 12], rng);
      const b = pick([3, 5, 6, 8, 9].filter((v) => v !== a), rng);
      const askX = rng() < 0.5;
      const ans = askX ? a : b;
      const other = askX ? b : a;
      return buildSmartQuestion(
        63,
        'm04-t63-p2',
        'r = a cosθ + b sinθ অক্ষের খণ্ডিতাংশ',
        1,
        stage,
        `$r = ${a}\\cos\\theta + ${b}\\sin\\theta$ বৃত্ত দ্বারা $${askX ? 'x' : 'y'}$-অক্ষের খণ্ডিত অংশের দৈর্ঘ্য কত?`,
        `$${ans}$`,
        [`$${other}$`, `$${fmtFrac(ans, 2)}$`, `$${a + b}$`, `$${2 * ans}$`],
        '$r = a\\cos\\theta + b\\sin\\theta \\Rightarrow x\\text{-ছেদ}=|a|,\\; y\\text{-ছেদ}=|b|$',
        askX
          ? `$\\cos\\theta$-এর সহগই সরাসরি $x$-অক্ষের খণ্ডিতাংশ $= ${a}$!`
          : `$\\sin\\theta$-এর সহগই সরাসরি $y$-অক্ষের খণ্ডিতাংশ $= ${b}$!`,
        [
          `$x^2 + y^2 - ${a}x - ${b}y = 0$`,
          `$${askX ? 'x' : 'y'}$-অক্ষের খণ্ডিতাংশ $= ${ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t63-p3',
    label: 'r² + pr cosθ + qr sinθ + c = 0 ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p: -4, q: -6, c: 9, r: 2 },
        { p: -6, q: 8, c: 16, r: 3 },
        { p: 2, q: -4, c: -4, r: 3 },
        { p: -8, q: -6, c: 9, r: 4 },
        { p: 0, q: -6, c: -7, r: 4 },
      ];
      const item = pick(cases, rng);
      const eq = `r^2${signedTerm(item.p, 'r\\cos\\theta')}${signedTerm(item.q, 'r\\sin\\theta')}${signedConst(item.c)} = 0`;
      return buildSmartQuestion(
        63,
        'm04-t63-p3',
        'r² + pr cosθ + qr sinθ + c = 0 ব্যাসার্ধ',
        0,
        stage,
        `$${eq}$ পোলার বৃত্তটির ব্যাসার্ধ কত একক?`,
        `$${item.r}$`,
        [`$${item.r * item.r}$`, `$${item.r + 1}$`, `$${Math.max(1, item.r - 1)}$`, `$${item.r + 2}$`],
        '$x^2+y^2+px+qy+c=0 \\Rightarrow r = \\sqrt{(p/2)^2+(q/2)^2-c}$',
        `সরাসরি $g=${item.p / 2},\\; f=${item.q / 2},\\; c=${item.c}$ বসালেই ব্যাসার্ধ $${item.r}$!`,
        [
          `$x^2+y^2${signedTerm(item.p, 'x')}${signedTerm(item.q, 'y')}${signedConst(item.c)}=0$`,
          `$r = \\sqrt{${(item.p / 2) ** 2}+${(item.q / 2) ** 2}-(${item.c})} = ${item.r}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t63-p4',
    label: 'পরামিতিক → কার্তেসীয় সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, 3, 4, 5], rng);
      const k = pick([1, 2, 3, 4].filter((v) => v !== h), rng);
      const r = pick([1, 2, 3], rng);
      const c = h * h + k * k - r * r;
      const correct = `$x^2 + y^2 - ${2 * h}x - ${2 * k}y${signedConst(c)} = 0$`;
      return buildSmartQuestion(
        63,
        'm04-t63-p4',
        'পরামিতিক → কার্তেসীয় সমীকরণ',
        2,
        stage,
        `$x = ${h} + ${r === 1 ? '' : r}\\sin\\theta$ এবং $y = ${k} + ${r === 1 ? '' : r}\\cos\\theta$ বৃত্তটির কার্তেসীয় সমীকরণ কোনটি?`,
        correct,
        [
          `$x^2 + y^2 + ${2 * h}x + ${2 * k}y${signedConst(c)} = 0$`,
          `$x^2 + y^2 - ${2 * h}x - ${2 * k}y${signedConst(-c)} = 0$`,
          `$x^2 + y^2 - ${2 * k}x - ${2 * h}y${signedConst(c)} = 0$`,
        ],
        '$(x-h)^2 + (y-k)^2 = r^2(\\sin^2\\theta+\\cos^2\\theta) = r^2$',
        `$\\sin,\\cos$ অদল-বদল হলেও কেন্দ্র $(${h},${k})$ ও ব্যাসার্ধ $${r}$, তাই $c=${h * h}+${k * k}-${r * r}=${c}$!`,
        [
          `$(x-${h})^2 + (y-${k})^2 = ${r * r}$`,
          `$x^2 + y^2 - ${2 * h}x - ${2 * k}y${signedConst(c)} = 0$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t63-p5',
    label: 'কার্তেসীয় → পোলার রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const useX = rng() < 0.5;
      const correct = useX ? `$r = ${a}\\cos\\theta$` : `$r = ${a}\\sin\\theta$`;
      return buildSmartQuestion(
        63,
        'm04-t63-p5',
        'কার্তেসীয় → পোলার রূপান্তর',
        0,
        stage,
        `$x^2 + y^2 - ${a}${useX ? 'x' : 'y'} = 0$ বৃত্তটির পোলার সমীকরণ কোনটি?`,
        correct,
        [
          useX ? `$r = ${a}\\sin\\theta$` : `$r = ${a}\\cos\\theta$`,
          `$2r = ${a}${useX ? '\\cos\\theta' : '\\sin\\theta'}$`,
          `$r = ${a}$`,
        ],
        '$x^2+y^2=r^2,\\; x=r\\cos\\theta,\\; y=r\\sin\\theta$',
        `উভয়পক্ষ থেকে $r$ কাটলেই সরাসরি ${correct}!`,
        [
          `$r^2 - ${a}r${useX ? '\\cos\\theta' : '\\sin\\theta'} = 0$`,
          correct,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t63-p6',
    label: 'r = a cosθ + b sinθ ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { a: 6, b: 8, r: 5 },
        { a: 8, b: 6, r: 5 },
        { a: 10, b: 24, r: 13 },
        { a: 12, b: 16, r: 10 },
        { a: 16, b: 12, r: 10 },
      ];
      const item = pick(triples, rng);
      return buildSmartQuestion(
        63,
        'm04-t63-p6',
        'r = a cosθ + b sinθ ব্যাসার্ধ',
        1,
        stage,
        `$r = ${item.a}\\cos\\theta + ${item.b}\\sin\\theta$ বৃত্তটির ব্যাসার্ধ কত একক?`,
        `$${item.r}$`,
        [`$${2 * item.r}$`, `$${item.a / 2}$`, `$${item.b / 2}$`, `$${item.a + item.b}$`],
        '$r_0 = \\frac{1}{2}\\sqrt{a^2 + b^2}$',
        `কেন্দ্র $\\left(${item.a / 2}, ${item.b / 2}\\right)$ ও $c=0$; তাই ব্যাসার্ধ $\\sqrt{${(item.a / 2) ** 2}+${(item.b / 2) ** 2}} = ${item.r}$!`,
        [
          `$r_0 = \\frac{1}{2}\\sqrt{${item.a}^2+${item.b}^2} = \\frac{${2 * item.r}}{2} = ${item.r}$`,
        ],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 64 SMART PATTERNS (6 patterns): অক্ষ স্পর্শ ও খণ্ডিতাংশ
// =========================================================================
const T64_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t64-p1',
    label: 'x-অক্ষ বনাম y-অক্ষ স্পর্শে c নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const g = pick([-2, -3, -4, 5, -5], rng);
      const f = pick([3, -4, 6, -2, 7].filter((v) => Math.abs(v) !== Math.abs(g)), rng);
      const touchX = rng() < 0.5;
      const ans = touchX ? g * g : f * f;
      const trap = touchX ? f * f : g * g;
      const eq = `x^2 + y^2${signedTerm(2 * g, 'x')}${signedTerm(2 * f, 'y')} + c = 0`;
      return buildSmartQuestion(
        64,
        'm04-t64-p1',
        'x-অক্ষ বনাম y-অক্ষ স্পর্শে c নির্ণয়',
        0,
        stage,
        `$${eq}$ বৃত্তটি $${touchX ? 'x' : 'y'}$-অক্ষকে স্পর্শ করলে $c$-এর মান কত?`,
        `$${ans}$`,
        [`$${trap}$`, `$${g * g + f * f}$`, `$${Math.abs(touchX ? g : f)}$`, `$${-ans}$`],
        touchX ? '$x$-অক্ষ স্পর্শ $\\Rightarrow c = g^2$' : '$y$-অক্ষ স্পর্শ $\\Rightarrow c = f^2$',
        touchX
          ? `$x$-অক্ষ স্পর্শে $c = g^2 = (${g})^2 = ${ans}$ (ভুলে $f^2=${trap}$ নয়)!`
          : `$y$-অক্ষ স্পর্শে $c = f^2 = (${f})^2 = ${ans}$ (ভুলে $g^2=${trap}$ নয়)!`,
        [
          `$g=${g},\\; f=${f}$`,
          touchX ? `$c = g^2 = ${ans}$` : `$c = f^2 = ${ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t64-p2',
    label: 'সহগ a ভাগ করে অক্ষ স্পর্শে c নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4], rng);
      const d = pick([4, 6, -8, 10, -12], rng);
      const e = pick([-6, 8, -10, 4], rng);
      // a(x^2+y^2)+dx+ey+c=0 => g = d/(2a), c/a = d^2/(4a^2) => c = d^2/(4a)
      const num = d * d;
      const den = 4 * a;
      const ans = fmtFrac(num, den);
      const wrongNoDivide = fmtFrac(d * d, 4);
      const eq = `${a}x^2 + ${a}y^2${signedTerm(d, 'x')}${signedTerm(e, 'y')} + c = 0`;
      return buildSmartQuestion(
        64,
        'm04-t64-p2',
        'সহগ a ভাগ করে অক্ষ স্পর্শে c নির্ণয়',
        0,
        stage,
        `$${eq}$ বৃত্তটি $x$-অক্ষকে স্পর্শ করলে $c$-এর মান কত?`,
        `$${ans}$`,
        [
          `$${wrongNoDivide}$`,
          `$${fmtFrac(num, 2 * a)}$`,
          `$${fmtFrac(e * e, 4 * a)}$`,
          `$${fmtFrac(num, den * 2)}$`,
        ],
        '$a$ দিয়ে ভাগ করে $\\frac{c}{a} = g^2 = \\left(\\frac{d}{2a}\\right)^2 \\Rightarrow c = \\frac{d^2}{4a}$',
        `আগে $${a}$ দিয়ে ভাগ করতে হবে! শর্টকাট: $c = \\frac{d^2}{4a} = \\frac{${num}}{${den}} = ${ans}$!`,
        [
          `$g = \\frac{${d}}{${2 * a}},\\; c_0 = \\frac{c}{${a}}$`,
          `$\\frac{c}{${a}} = g^2 \\Rightarrow c = ${ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t64-p3',
    label: 'অক্ষ স্পর্শে ব্যাসার্ধ (|ভুজ| বনাম |কোটি|)',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, -3, 4, -5, 1], rng);
      const k = pick([-4, 5, -2, 3, -6].filter((v) => Math.abs(v) !== Math.abs(h)), rng);
      const touchX = rng() < 0.5;
      const ans = touchX ? Math.abs(k) : Math.abs(h);
      const trap = touchX ? Math.abs(h) : Math.abs(k);
      return buildSmartQuestion(
        64,
        'm04-t64-p3',
        'অক্ষ স্পর্শে ব্যাসার্ধ (|ভুজ| বনাম |কোটি|)',
        0,
        stage,
        `$(${h}, ${k})$ কেন্দ্রবিশিষ্ট একটি বৃত্ত $${touchX ? 'x' : 'y'}$-অক্ষকে স্পর্শ করলে এর ব্যাসার্ধ কত একক?`,
        `$${ans}$`,
        [`$${trap}$`, `$${ans * ans}$`, `$${Math.abs(h) + Math.abs(k)}$`, `$${2 * ans}$`],
        touchX ? '$x$-অক্ষ স্পর্শ $\\Rightarrow r = |k|$ (কোটি)' : '$y$-অক্ষ স্পর্শ $\\Rightarrow r = |h|$ (ভুজ)',
        touchX
          ? `$x$-অক্ষ থেকে $(${h},${k})$-এর লম্ব দূরত্ব হলো কোটি $|${k}| = ${ans}$!`
          : `$y$-অক্ষ থেকে $(${h},${k})$-এর লম্ব দূরত্ব হলো ভুজ $|${h}| = ${ans}$!`,
        [touchX ? `$r = |k| = |${k}| = ${ans}$` : `$r = |h| = |${h}| = ${ans}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t64-p4',
    label: 'এক অক্ষ স্পর্শ → অন্য অক্ষের খণ্ডিতাংশ',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { r: 5, d: 3, half: 4 },
        { r: 5, d: 4, half: 3 },
        { r: 10, d: 6, half: 8 },
        { r: 13, d: 5, half: 12 },
        { r: 13, d: 12, half: 5 },
      ];
      const item = pick(triples, rng);
      const touchY = rng() < 0.5;
      const h = touchY ? item.r : item.d;
      const k = touchY ? item.d : item.r;
      const ans = 2 * item.half;
      return buildSmartQuestion(
        64,
        'm04-t64-p4',
        'এক অক্ষ স্পর্শ → অন্য অক্ষের খণ্ডিতাংশ',
        2,
        stage,
        `$(${h}, ${k})$ কেন্দ্রবিশিষ্ট একটি বৃত্ত $${touchY ? 'y' : 'x'}$-অক্ষকে স্পর্শ করলে $${touchY ? 'x' : 'y'}$-অক্ষের খণ্ডিতাংশ কত?`,
        `$${ans}$`,
        [`$${item.half}$`, `$${item.r}$`, `$${2 * item.d}$`, `$${2 * item.r}$`],
        '$\\text{খণ্ডিতাংশ} = 2\\sqrt{r^2 - d^2}$',
        `$r=${item.r}$ এবং অপর অক্ষ থেকে দূরত্ব $d=${item.d} \\Rightarrow 2\\sqrt{${item.r}^2-${item.d}^2} = ${ans}$!`,
        [
          `$r = ${item.r},\\; d = ${item.d}$`,
          `খণ্ডিতাংশ $= 2\\sqrt{${item.r * item.r}-${item.d * item.d}} = 2\\times ${item.half} = ${ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t64-p5',
    label: 'x বা y অক্ষের খণ্ডিতাংশ 2√(g²-c)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: 3, f: 4, c: 5, askX: true, ans: '4' },
        { g: -4, f: 3, c: 7, askX: true, ans: '6' },
        { g: 2, f: -5, c: 9, askX: false, ans: '8' },
        { g: 5, f: 4, c: -9, askX: false, ans: '10' },
        { g: -3, f: 2, c: -7, askX: true, ans: '8' },
      ];
      const item = pick(cases, rng);
      const eq = `x^2 + y^2${signedTerm(2 * item.g, 'x')}${signedTerm(2 * item.f, 'y')}${signedConst(item.c)} = 0`;
      const val = Number(item.ans);
      return buildSmartQuestion(
        64,
        'm04-t64-p5',
        'x বা y অক্ষের খণ্ডিতাংশ 2√(g²-c)',
        1,
        stage,
        `$${eq}$ বৃত্ত দ্বারা $${item.askX ? 'x' : 'y'}$-অক্ষের খণ্ডিত অংশের দৈর্ঘ্য কত?`,
        `$${item.ans}$`,
        [`$${val / 2}$`, `$${val + 2}$`, `$${Math.max(2, val - 2)}$`, `$${val * 2}$`],
        item.askX ? '$2\\sqrt{g^2-c}$' : '$2\\sqrt{f^2-c}$',
        item.askX
          ? `$g=${item.g}, c=${item.c} \\Rightarrow 2\\sqrt{${item.g * item.g}-(${item.c})} = ${item.ans}$!`
          : `$f=${item.f}, c=${item.c} \\Rightarrow 2\\sqrt{${item.f * item.f}-(${item.c})} = ${item.ans}$!`,
        [
          item.askX
            ? `$2\\sqrt{${item.g * item.g}-(${item.c})} = ${item.ans}$`
            : `$2\\sqrt{${item.f * item.f}-(${item.c})} = ${item.ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t64-p6',
    label: 'উভয় অক্ষ স্পর্শে k ও c নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const g = pick([3, 4, 5, 6], rng);
      const c = g * g;
      return buildSmartQuestion(
        64,
        'm04-t64-p6',
        'উভয় অক্ষ স্পর্শে k ও c নির্ণয়',
        0,
        stage,
        `$x^2 + y^2 + ${2 * g}x + 2ky + c = 0$ বৃত্তটি উভয় অক্ষকে স্পর্শ করলে $k$ ও $c$-এর মান কত?`,
        `$k = \\pm ${g},\\; c = ${c}$`,
        [
          `$k = ${2 * g},\\; c = ${c}$`,
          `$k = \\pm ${g},\\; c = ${g}$`,
          `$k = ${g},\\; c = ${2 * g}$`,
        ],
        'উভয় অক্ষ স্পর্শ $\\Rightarrow g^2 = f^2 = c$',
        `$g=${g}$ হওয়ায় $c=${c}$ এবং $k^2=${c} \\Rightarrow k=\\pm ${g}$!`,
        [`$c = g^2 = ${c}$`, `$k^2 = ${c} \\Rightarrow k = \\pm ${g}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 65 SMART PATTERNS (6 patterns): ব্যাসের প্রান্ত, বিন্দুগামী ও S+kL=0
// =========================================================================
const T65_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t65-p1',
    label: 'ব্যাসের অপর প্রান্ত = 2C - P',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, 3, 4, 5, -2], rng);
      const k = pick([1, 3, -2, 4, -3], rng);
      const x1 = pick([1, -1, 3, 5, 0], rng);
      const y1 = pick([-2, 2, -4, 1, 5], rng);
      const x2 = 2 * h - x1;
      const y2 = 2 * k - y1;
      return buildSmartQuestion(
        65,
        'm04-t65-p1',
        'ব্যাসের অপর প্রান্ত = 2C - P',
        0,
        stage,
        `$(${h}, ${k})$ কেন্দ্রবিশিষ্ট বৃত্তের একটি ব্যাসের এক প্রান্ত $(${x1}, ${y1})$ হলে অপর প্রান্ত কোনটি?`,
        `$(${x2}, ${y2})$`,
        [
          `$(${h - x1}, ${k - y1})$`,
          `$(${x2 + 2}, ${y2})$`,
          `$(${y2}, ${x2})$`,
          `$(${x2}, ${y2 - 2})$`,
        ],
        '$(x_2, y_2) = (2h - x_1,\\; 2k - y_1)$',
        `কেন্দ্রের দ্বিগুণ $(${2 * h},${2 * k})$ থেকে $(${x1},${y1})$ বিয়োগ করলেই $(${x2},${y2})$!`,
        [`$x_2 = 2(${h})-(${x1}) = ${x2}$`, `$y_2 = 2(${k})-(${y1}) = ${y2}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t65-p2',
    label: 'ব্যাসের প্রান্তবিন্দু থেকে বৃত্তের সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x1: -2, y1: 4, x2: 6, y2: 2 },
        { x1: 1, y1: -3, x2: 5, y2: 7 },
        { x1: -4, y1: 2, x2: 2, y2: 4 },
        { x1: 0, y1: 4, x2: 6, y2: 0 },
      ];
      const { x1, y1, x2, y2 } = pick(cases, rng);
      const bx = -(x1 + x2);
      const by = -(y1 + y2);
      const c = x1 * x2 + y1 * y2;
      const correct = `$x^2 + y^2${signedTerm(bx, 'x')}${signedTerm(by, 'y')}${signedConst(c)} = 0$`;
      return buildSmartQuestion(
        65,
        'm04-t65-p2',
        'ব্যাসের প্রান্তবিন্দু থেকে বৃত্তের সমীকরণ',
        0,
        stage,
        `$(${x1}, ${y1})$ এবং $(${x2}, ${y2})$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে ব্যাস ধরে অঙ্কিত বৃত্তের সমীকরণ কোনটি?`,
        correct,
        [
          `$x^2 + y^2${signedTerm(-bx, 'x')}${signedTerm(by, 'y')}${signedConst(c)} = 0$`,
          `$x^2 + y^2${signedTerm(bx, 'x')}${signedTerm(-by, 'y')}${signedConst(c)} = 0$`,
          `$x^2 + y^2${signedTerm(bx, 'x')}${signedTerm(by, 'y')}${signedConst(c === 0 ? 8 : -c)} = 0$`,
        ],
        '$(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$',
        `$x$-সহগ $=-(x_1+x_2)=${bx}$, $y$-সহগ $=-(y_1+y_2)=${by}$, ধ্রুবপদ $=x_1x_2+y_1y_2=${c}$!`,
        [
          `$x$-সহগ $= ${bx},\\; y$-সহগ $= ${by},\\; c = ${c}$`,
          correct,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t65-p3',
    label: 'S + kL = 0 মূলবিন্দুগামী বৃত্ত',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5], rng);
      const d = 1;
      const c = -k;
      const bx = -2;
      const by = -4;
      const lx = pick([1, 2, 3], rng);
      const ly = pick([2, 3], rng);
      const nx = bx + k * lx;
      const ny = by + k * ly;
      const correct = `$x^2 + y^2${signedTerm(nx, 'x')}${signedTerm(ny, 'y')} = 0$`;
      return buildSmartQuestion(
        65,
        'm04-t65-p3',
        'S + kL = 0 মূলবিন্দুগামী বৃত্ত',
        1,
        stage,
        `মূলবিন্দু এবং $x^2+y^2-2x-4y${signedConst(c)}=0$ ও $${lx === 1 ? '' : lx}x+${ly}y+${d}=0$ রেখার ছেদবিন্দুগামী বৃত্ত কোনটি?`,
        correct,
        [
          `$x^2 + y^2${signedTerm(nx - 2, 'x')}${signedTerm(ny, 'y')} = 0$`,
          `$x^2 + y^2${signedTerm(-nx, 'x')}${signedTerm(-ny, 'y')} = 0$`,
          `$x^2 + y^2${signedTerm(nx, 'x')}${signedTerm(ny - 2, 'y')} = 0$`,
        ],
        '$S + kL = 0$-এ $(0,0) \\Rightarrow k = -\\frac{c}{d}$',
        `ধ্রুবপদ কাটতে $k = ${k}$; রেখাকে $${k}$ গুণ করে বৃত্তের সাথে যোগ করলেই উত্তর!`,
        [
          `$${c} + k(${d}) = 0 \\Rightarrow k = ${k}$`,
          correct,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t65-p4',
    label: 'y = mx জ্যা-কে ব্যাস ধরে বৃত্ত',
    generate: (stage, rng = Math.random) => {
      const m = pick([1, 2, 3], rng);
      const kCoeff = 2 * (1 + m * m); // x^2+y^2 = kCoeff * x => x = 0, 2; y = 0, 2m
      const x2 = 2;
      const y2 = 2 * m;
      const correct = `$x^2 + y^2 - ${x2}x - ${y2}y = 0$`;
      return buildSmartQuestion(
        65,
        'm04-t65-p4',
        'y = mx জ্যা-কে ব্যাস ধরে বৃত্ত',
        2,
        stage,
        `$y = ${m === 1 ? '' : m}x$ রেখাটি $x^2 + y^2 = ${kCoeff}x$ বৃত্তের জ্যা হলে, জ্যা-কে ব্যাস ধরে অঙ্কিত বৃত্ত কোনটি?`,
        correct,
        [
          `$x^2 + y^2 + ${x2}x + ${y2}y = 0$`,
          `$x^2 + y^2 - ${y2}x - ${x2}y = 0$`,
          `$x^2 + y^2 - ${2 * x2}x - ${y2}y = 0$`,
        ],
        'ছেদবিন্দু $(0,0), (x_2, y_2) \\Rightarrow x^2+y^2-x_2x-y_2y=0$',
        `$y=${m}x$ বসিয়ে $x=0, ${x2}$ এবং $y=0, ${y2}$, তাই ব্যাস বৃত্ত সরাসরি $x^2+y^2-${x2}x-${y2}y=0$!`,
        [
          `$(1+${m * m})x^2 = ${kCoeff}x \\Rightarrow x=0,\\; ${x2}$`,
          `ছেদবিন্দু $(0,0),\\; (${x2},${y2}) \\Rightarrow$ ${correct}`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t65-p5',
    label: 'মূলবিন্দুগামী ও অক্ষদ্বয়ের ছেদক a, b',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 4, 6, 8], rng);
      const b = pick([3, 5, 6, 4].filter((v) => v !== a), rng);
      const correct = `$x^2 + y^2 - ${a}x - ${b}y = 0$`;
      return buildSmartQuestion(
        65,
        'm04-t65-p5',
        'মূলবিন্দুগামী ও অক্ষদ্বয়ের ছেদক a, b',
        0,
        stage,
        `মূলবিন্দুগামী একটি বৃত্ত ধনাত্মক $x$-অক্ষ থেকে $${a}$ একক এবং ধনাত্মক $y$-অক্ষ থেকে $${b}$ একক ছেদ করলে সমীকরণ কোনটি?`,
        correct,
        [
          `$x^2 + y^2 + ${a}x + ${b}y = 0$`,
          `$x^2 + y^2 - ${b}x - ${a}y = 0$`,
          `$x^2 + y^2 - ${2 * a}x - ${2 * b}y = 0$`,
        ],
        '$x^2 + y^2 - ax - by = 0$',
        `$(${a},0)$ ও $(0,${b})$ ব্যাসের প্রান্তবিন্দু, তাই ১ সেকেন্ডে $x^2+y^2-${a}x-${b}y=0$!`,
        [`$(x-${a})x + y(y-${b}) = 0$`, correct],
        rng
      );
    },
  },
  {
    id: 'm04-t65-p6',
    label: 'অন্য বৃত্তের কেন্দ্রগামী বৃত্তের ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { dx: 3, dy: 4, r: 5 },
        { dx: 6, dy: 8, r: 10 },
        { dx: 5, dy: 12, r: 13 },
      ];
      const { dx, dy, r } = pick(triples, rng);
      const h1 = -1;
      const k1 = -2;
      const h2 = h1 + dx;
      const k2 = k1 + dy;
      return buildSmartQuestion(
        65,
        'm04-t65-p6',
        'অন্য বৃত্তের কেন্দ্রগামী বৃত্তের ব্যাসার্ধ',
        2,
        stage,
        `$x^2+y^2+2x+4y-7=0$ বৃত্তের কেন্দ্র দিয়ে গমনকারী বৃত্তের কেন্দ্র $(${h2}, ${k2})$ হলে এর ব্যাসার্ধ কত?`,
        `$${r}$`,
        [`$${r * r}$`, `$${r + 2}$`, `$${Math.max(1, r - 2)}$`, `$${dx + dy}$`],
        '$r = C_1C_2 = \\sqrt{(h_2-h_1)^2+(k_2-k_1)^2}$',
        `প্রথম কেন্দ্র $(-1,-2)$ থেকে $(${h2},${k2})$-এর দূরত্ব $(${dx},${dy},${r})$ ত্রয়ী থেকেই $${r}$!`,
        [`$C_1(-1,-2),\\; C_2(${h2},${k2})$`, `$r = \\sqrt{${dx}^2+${dy}^2} = ${r}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 66 SMART PATTERNS (6 patterns): বিন্দুর অবস্থান, দূরত্ব ও জ্যা
// =========================================================================
const T66_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t66-p1',
    label: 'S₁ চিহ্ন দিয়ে বিন্দুর অবস্থান',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x: 1, y: 2, r2: 9, pos: 'ভিতরে (অন্তঃস্থ)', s1: -4 },
        { x: 3, y: 4, r2: 25, pos: 'পরিধির উপরে', s1: 0 },
        { x: 4, y: 5, r2: 25, pos: 'বাইরে (বহিঃস্থ)', s1: 16 },
        { x: -2, y: 1, r2: 16, pos: 'ভিতরে (অন্তঃস্থ)', s1: -11 },
        { x: 5, y: 1, r2: 16, pos: 'বাইরে (বহিঃস্থ)', s1: 10 },
      ];
      const item = pick(cases, rng);
      return buildSmartQuestion(
        66,
        'm04-t66-p1',
        'S₁ চিহ্ন দিয়ে বিন্দুর অবস্থান',
        0,
        stage,
        `$(${item.x}, ${item.y})$ বিন্দুটি $x^2 + y^2 = ${item.r2}$ বৃত্তের কোথায় অবস্থিত?`,
        item.pos,
        ['ভিতরে (অন্তঃস্থ)', 'পরিধির উপরে', 'বাইরে (বহিঃস্থ)', 'কেন্দ্রে'],
        '$S_1 = x_1^2+y_1^2-r^2$',
        `$S_1 = (${item.x})^2+(${item.y})^2-${item.r2} = ${item.s1}$, তাই বিন্দুটি ${item.pos}!`,
        [`$S_1 = ${item.x * item.x}+${item.y * item.y}-${item.r2} = ${item.s1}$`, item.pos],
        rng
      );
    },
  },
  {
    id: 'm04-t66-p2',
    label: 'বৃত্ত থেকে সর্বনিম্ন ও সর্বোচ্চ দূরত্ব',
    generate: (stage, rng = Math.random) => {
      const h = pick([2, 3, 4], rng);
      const k = pick([1, 2, 3], rng);
      const r = pick([2, 3, 4], rng);
      const d = r + pick([2, 3, 4, 5], rng);
      const px = h;
      const py = k - d;
      const askMin = rng() < 0.5;
      const ans = askMin ? d - r : d + r;
      const c = h * h + k * k - r * r;
      const eq = `x^2 + y^2 - ${2 * h}x - ${2 * k}y${signedConst(c)} = 0`;
      return buildSmartQuestion(
        66,
        'm04-t66-p2',
        'বৃত্ত থেকে সর্বনিম্ন ও সর্বোচ্চ দূরত্ব',
        1,
        stage,
        `$(${px}, ${py})$ বিন্দু থেকে $${eq}$ বৃত্তের উপরিস্থিত বিন্দুর ${askMin ? 'সর্বনিম্ন' : 'সর্বোচ্চ'} দূরত্ব কত?`,
        `$${ans}$`,
        [`$${askMin ? d + r : d - r}$`, `$${d}$`, `$${r}$`, `$${ans + 2}$`],
        askMin ? '$d_{\\min} = |d - r|$' : '$d_{\\max} = d + r$',
        `কেন্দ্র $(${h},${k})$, $r=${r}$ এবং $d=${d}$; তাই ${askMin ? `$d-r = ${d}-${r} = ${ans}$` : `$d+r = ${d}+${r} = ${ans}$`}!`,
        [
          `$C(${h},${k}),\\; r=${r},\\; d=${d}$`,
          `${askMin ? 'সর্বনিম্ন' : 'সর্বোচ্চ'} দূরত্ব $= ${ans}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t66-p3',
    label: 'রেখা দ্বারা বৃত্তে জ্যা-এর দৈর্ঘ্য',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { r: 5, a: 3, b: 4, c: 15, p: 3, len: 8 },
        { r: 5, a: 3, b: 4, c: 20, p: 4, len: 6 },
        { r: 10, a: 3, b: 4, c: 30, p: 6, len: 16 },
        { r: 13, a: 5, b: 12, c: 65, p: 5, len: 24 },
      ];
      const item = pick(cases, rng);
      return buildSmartQuestion(
        66,
        'm04-t66-p3',
        'রেখা দ্বারা বৃত্তে জ্যা-এর দৈর্ঘ্য',
        2,
        stage,
        `$x^2 + y^2 = ${item.r * item.r}$ বৃত্ত দ্বারা $${item.a}x + ${item.b}y - ${item.c} = 0$ রেখার ছেদাংশের (জ্যা) দৈর্ঘ্য কত?`,
        `$${item.len}$`,
        [`$${item.len / 2}$`, `$${item.p}$`, `$${2 * item.r}$`, `$${item.len + 2}$`],
        '$L = 2\\sqrt{r^2 - p^2}$',
        `কেন্দ্র $(0,0)$ থেকে লম্ব দূরত্ব $p=${item.p}$; তাই $L=2\\sqrt{${item.r}^2-${item.p}^2}=${item.len}$!`,
        [
          `$p = \\frac{${item.c}}{\\sqrt{${item.a}^2+${item.b}^2}} = ${item.p}$`,
          `$L = 2\\sqrt{${item.r * item.r}-${item.p * item.p}} = ${item.len}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t66-p4',
    label: 'কেন্দ্রস্থ কোণ θ থেকে জ্যা-এর দৈর্ঘ্য',
    generate: (stage, rng = Math.random) => {
      const r = pick([4, 5, 6, 8, 10], rng);
      const angleCase = pick(
        [
          { deg: '\\frac{\\pi}{2}', ans: `${r}\\sqrt{2}`, w1: `${r}\\sqrt{3}`, w2: `${r}` },
          { deg: '\\frac{2\\pi}{3}', ans: `${r}\\sqrt{3}`, w1: `${r}\\sqrt{2}`, w2: `${r}` },
          { deg: '\\frac{\\pi}{3}', ans: `${r}`, w1: `${r}\\sqrt{2}`, w2: `${r}\\sqrt{3}` },
        ],
        rng
      );
      return buildSmartQuestion(
        66,
        'm04-t66-p4',
        'কেন্দ্রস্থ কোণ θ থেকে জ্যা-এর দৈর্ঘ্য',
        2,
        stage,
        `$(x-2)^2 + (y-1)^2 = ${r * r}$ বৃত্তের একটি জ্যা কেন্দ্রে $${angleCase.deg}$ কোণ তৈরি করলে জ্যাটির দৈর্ঘ্য কত?`,
        `$${angleCase.ans}$`,
        [`$${angleCase.w1}$`, `$${angleCase.w2}$`, `$${2 * r}$`],
        '$L = 2r\\sin\\frac{\\theta}{2}$',
        `$r=${r}$ এবং $\\theta=${angleCase.deg}$ বসালেই জ্যা $= ${angleCase.ans}$!`,
        [`$r = ${r},\\; \\theta = ${angleCase.deg}$`, `$L = 2(${r})\\sin\\frac{\\theta}{2} = ${angleCase.ans}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t66-p5',
    label: 'বিন্দু ভিতরে থাকার c শর্ত',
    generate: (stage, rng = Math.random) => {
      const x1 = pick([-1, 1, 2, -2], rng);
      const y1 = pick([2, -1, 3, -2], rng);
      const sVal = x1 * x1 + y1 * y1 - 2 * x1 + 2 * y1;
      const bound = -sVal;
      return buildSmartQuestion(
        66,
        'm04-t66-p5',
        'বিন্দু ভিতরে থাকার c শর্ত',
        0,
        stage,
        `কোন শর্তে $(${x1}, ${y1})$ বিন্দুটি $x^2 + y^2 - 2x + 2y + c = 0$ বৃত্তের ভিতরে অবস্থিত?`,
        `$c < ${bound}$`,
        [`$c > ${bound}$`, `$c = ${bound}$`, `$c < ${-bound}$`, `$c = 0$`],
        '$S_1 < 0 \\Rightarrow x_1^2+y_1^2-2x_1+2y_1+c < 0$',
        `বিন্দু বসিয়ে $${sVal} + c < 0 \\Rightarrow c < ${bound}$!`,
        [`$${sVal} + c < 0$`, `$c < ${bound}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t66-p6',
    label: 'n সরলরেখায় বৃত্তের সর্বোচ্চ ভাগ',
    generate: (stage, rng = Math.random) => {
      const n = pick([3, 4, 5, 6, 7], rng);
      const ans = (n * (n + 1)) / 2 + 1;
      return buildSmartQuestion(
        66,
        'm04-t66-p6',
        'n সরলরেখায় বৃত্তের সর্বোচ্চ ভাগ',
        2,
        stage,
        `একটি বৃত্তকে $${n}$টি সরলরেখা দ্বারা সর্বোচ্চ কতটি ভাগে ভাগ করা যাবে?`,
        `$${ans}$`,
        [`$${ans - 1}$`, `$${ans + 2}$`, `$${2 * n}$`, `$${n * n}$`],
        '$N = \\frac{n(n+1)}{2} + 1$',
        `$n=${n}$ বসালেই $\\frac{${n}\\times ${n + 1}}{2} + 1 = ${ans}$!`,
        [`$N = \\frac{${n}(${n + 1})}{2} + 1 = ${ans}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 67 SMART PATTERNS (6 patterns): স্পর্শক, T=0, T=S₁, দৈর্ঘ্য ও নিয়ামক বৃত্ত
// =========================================================================
const T67_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t67-p1',
    label: 'd = r শর্তে স্পর্শকের k নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { h: 5, k: 0, r: 5, a: 3, b: 4 },
        { h: 4, k: 3, r: 2, a: 3, b: 4 },
        { h: 2, k: 1, r: 3, a: 4, b: 3 },
        { h: 0, k: 5, r: 5, a: 4, b: 3 },
      ];
      const item = pick(cases, rng);
      const base = item.a * item.h + item.b * item.k;
      const k1 = base + 5 * item.r;
      const k2 = base - 5 * item.r;
      const c = item.h * item.h + item.k * item.k - item.r * item.r;
      const eq = `x^2 + y^2${signedTerm(-2 * item.h, 'x')}${signedTerm(-2 * item.k, 'y')}${signedConst(c)} = 0`;
      return buildSmartQuestion(
        67,
        'm04-t67-p1',
        'd = r শর্তে স্পর্শকের k নির্ণয়',
        0,
        stage,
        `$${item.a}x + ${item.b}y = k$ রেখাটি $${eq}$ বৃত্তকে স্পর্শ করলে $k$-এর মান কত?`,
        `$${k1},\\; ${k2}$`,
        [
          `$${k1},\\; ${-k2}$`,
          `$${-k1},\\; ${k2}$`,
          `$${base + item.r},\\; ${base - item.r}$`,
        ],
        '$\\frac{|ah+bk-k_0|}{\\sqrt{a^2+b^2}} = r$',
        `$|${base} - k| = 5\\times ${item.r} = ${5 * item.r} \\Rightarrow k = ${k1}$ অথবা $${k2}$!`,
        [
          `$C(${item.h},${item.k}),\\; r=${item.r}$`,
          `$|${base}-k| = ${5 * item.r} \\Rightarrow k = ${k1},\\; ${k2}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t67-p2',
    label: 'স্পর্শকের দৈর্ঘ্য √S₁',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x1: 1, y1: 1, bx: 2, by: 2, c: 0, s1: 6, label: '\\sqrt{6}' },
        { x1: 1, y1: -1, bx: -3, by: -4, c: 7, s1: 10, label: '\\sqrt{10}' },
        { x1: 5, y1: 1, bx: 0, by: 0, c: -10, s1: 16, label: '4' },
        { x1: 2, y1: 3, bx: -2, by: 2, c: -3, s1: 12, label: '2\\sqrt{3}' },
        { x1: 4, y1: 3, bx: 0, by: 0, c: -16, s1: 9, label: '3' },
      ];
      const item = pick(cases, rng);
      const eq = `x^2 + y^2${signedTerm(item.bx, 'x')}${signedTerm(item.by, 'y')}${signedConst(item.c)} = 0`;
      return buildSmartQuestion(
        67,
        'm04-t67-p2',
        'স্পর্শকের দৈর্ঘ্য √S₁',
        2,
        stage,
        `$(${item.x1}, ${item.y1})$ বিন্দু থেকে $${eq}$ বৃত্তে অঙ্কিত স্পর্শকের দৈর্ঘ্য কত?`,
        `$${item.label}$`,
        [`$${item.s1}$`, `$\\sqrt{${item.s1 + 2}}$`, `$\\sqrt{${Math.max(2, item.s1 - 2)}}$`, `$${item.s1 / 2}$`],
        '$L = \\sqrt{S_1}$',
        `বিন্দুটি সরাসরি সমীকরণে বসালে $S_1 = ${item.s1}$, তাই স্পর্শকের দৈর্ঘ্য $\\sqrt{${item.s1}} = ${item.label}$!`,
        [`$S_1 = ${item.s1}$`, `$L = \\sqrt{${item.s1}} = ${item.label}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t67-p3',
    label: 'ঢাল রূপে স্পর্শক (y = mx ± r√(1+m²))',
    generate: (stage, rng = Math.random) => {
      const r = pick([2, 3, 4, 5, 6], rng);
      const use45 = rng() < 0.5;
      const correct = use45
        ? `$x - y \\pm ${r}\\sqrt{2} = 0$`
        : `$\\sqrt{3}y = x \\pm ${2 * r}$`;
      return buildSmartQuestion(
        67,
        'm04-t67-p3',
        'ঢাল রূপে স্পর্শক (y = mx ± r√(1+m²))',
        0,
        stage,
        `$x^2 + y^2 = ${r * r}$ বৃত্তের যে স্পর্শক $x$-অক্ষের ধনাত্মক দিকের সাথে $${use45 ? '45^\\circ' : '30^\\circ'}$ কোণ উৎপন্ন করে তার সমীকরণ কোনটি?`,
        correct,
        use45
          ? [
              `$x + y \\pm ${r}\\sqrt{2} = 0$`,
              `$x - y \\pm ${r}\\sqrt{3} = 0$`,
              `$x - y \\pm ${r} = 0$`,
            ]
          : [
              `$\\sqrt{3}x = y \\pm ${2 * r}$`,
              `$\\sqrt{3}y = x \\pm ${r}$`,
              `$y = \\sqrt{3}x \\pm ${2 * r}$`,
            ],
        '$y = mx \\pm r\\sqrt{1+m^2}$',
        use45
          ? `$m=1,\\; r=${r} \\Rightarrow y = x \\pm ${r}\\sqrt{2}$!`
          : `$m=\\frac{1}{\\sqrt{3}},\\; r=${r} \\Rightarrow \\sqrt{3}y = x \\pm ${2 * r}$!`,
        [
          use45 ? `$m=1,\\; r=${r}$` : `$m=\\frac{1}{\\sqrt{3}},\\; r=${r}$`,
          correct,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t67-p4',
    label: 'মধ্যবিন্দুযুক্ত জ্যা (T = S₁)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { x1: 2, y1: -3, rhs: 13 },
        { x1: 3, y1: 4, rhs: 25 },
        { x1: 4, y1: -2, rhs: 20 },
        { x1: 1, y1: 5, rhs: 26 },
        { x1: -3, y1: 2, rhs: 13 },
      ];
      const { x1, y1, rhs } = pick(cases, rng);
      const g = gcd(Math.abs(x1), Math.abs(y1));
      const a = x1 / g;
      const b = y1 / g;
      const c = rhs / g;
      const lineStr = (aa: number, bb: number, cc: number) => {
        const first = aa === 1 ? 'x' : aa === -1 ? '-x' : `${aa}x`;
        return `$${first}${signedTerm(bb, 'y')} = ${cc}$`;
      };
      const correct = lineStr(a, b, c);
      return buildSmartQuestion(
        67,
        'm04-t67-p4',
        'মধ্যবিন্দুযুক্ত জ্যা (T = S₁)',
        1,
        stage,
        `$x^2 + y^2 = 100$ বৃত্তের যে জ্যা-এর মধ্যবিন্দু $(${x1}, ${y1})$, তার সমীকরণ কোনটি?`,
        correct,
        [
          lineStr(a, -b, c),
          lineStr(b, a, c),
          lineStr(a, b, c + 4),
        ],
        '$T = S_1 \\Rightarrow xx_1 + yy_1 = x_1^2 + y_1^2$',
        `ধ্রুবক $100$ কেটে গিয়ে সরাসরি $${x1}x${signedTerm(y1, 'y')} = ${rhs}$!`,
        [
          `$xx_1 + yy_1 = x_1^2 + y_1^2 = ${rhs}$`,
          correct,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t67-p5',
    label: 'দুই সমান্তরাল স্পর্শক থেকে ব্যাসার্ধ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 3, b: 4, c1: -7, c2: 13, mult: 2, r: 2 },
        { a: 3, b: -4, c1: 5, c2: -25, mult: 2, r: 3 },
        { a: 5, b: 12, c1: -10, c2: 16, mult: 2, r: 1 },
        { a: 4, b: 3, c1: -12, c2: 28, mult: 3, r: 4 },
      ];
      const item = pick(cases, rng);
      const l1 = `${item.a}x${signedTerm(item.b, 'y')}${signedConst(item.c1)} = 0`;
      const l2 = `${item.mult * item.a}x${signedTerm(item.mult * item.b, 'y')}${signedConst(item.mult * item.c2)} = 0`;
      return buildSmartQuestion(
        67,
        'm04-t67-p5',
        'দুই সমান্তরাল স্পর্শক থেকে ব্যাসার্ধ',
        0,
        stage,
        `কোনো বৃত্তের দুইটি সমান্তরাল স্পর্শক $${l1}$ এবং $${l2}$ হলে বৃত্তটির ব্যাসার্ধ কত?`,
        `$${item.r}$`,
        [`$${2 * item.r}$`, `$${item.r + 1}$`, `$${item.r + 2}$`, `$${fmtFrac(item.r, 2)}$`],
        '$2r = \\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}} \\Rightarrow r = \\frac{1}{2}\\cdot\\text{ব্যাস}$',
        `দ্বিতীয় রেখাকে $${item.mult}$ দিয়ে ভাগ করে দূরত্ব তথা ব্যাস $= ${2 * item.r}$, তাই ব্যাসার্ধ অর্ধেক $= ${item.r}$!`,
        [
          `ব্যাস $2r = \\frac{|${item.c1}-(${item.c2})|}{\\sqrt{${item.a}^2+${item.b}^2}} = ${2 * item.r}$`,
          `ব্যাসার্ধ $r = ${item.r}$`,
        ],
        rng
      );
    },
  },
  {
    id: 'm04-t67-p6',
    label: 'মূলবিন্দুতে স্পর্শক ও নিয়ামক বৃত্ত',
    generate: (stage, rng = Math.random) => {
      const modeDirector = rng() < 0.5;
      if (modeDirector) {
        const a = pick([2, 3, 4, 5, 6], rng);
        const a2 = a * a;
        return buildSmartQuestion(
          67,
          'm04-t67-p6',
          'মূলবিন্দুতে স্পর্শক ও নিয়ামক বৃত্ত',
          2,
          stage,
          `$x^2 + y^2 = ${a2}$ বৃত্তের পরস্পর লম্ব দুটি স্পর্শকের ছেদবিন্দুর সঞ্চারপথ (নিয়ামক বৃত্ত) কোনটি?`,
          `$x^2 + y^2 = ${2 * a2}$`,
          [
            `$x^2 + y^2 = ${4 * a2}$`,
            `$x^2 + y^2 = ${a2}$`,
            `$x^2 + y^2 = ${a}$`,
          ],
          '$x^2 + y^2 = 2a^2$ (নিয়ামক বৃত্ত)',
          `লম্ব স্পর্শকদ্বয়ের ছেদবিন্দুর সঞ্চারপথ সর্বদা $x^2+y^2 = 2a^2 = ${2 * a2}$!`,
          [`$r_{\\text{নিয়ামক}} = \\sqrt{2}a \\Rightarrow x^2+y^2 = 2(${a2}) = ${2 * a2}$`],
          rng
        );
      }
      const p = pick([2, 3, 4, 5], rng);
      const qVal = pick([1, 3, 5, 7].filter((v) => v !== p), rng);
      const g = gcd(p, qVal);
      const ap = p / g;
      const aq = qVal / g;
      return buildSmartQuestion(
        67,
        'm04-t67-p6',
        'মূলবিন্দুতে স্পর্শক ও নিয়ামক বৃত্ত',
        2,
        stage,
        `$x^2 + y^2 + ${p}x + ${qVal}y = 0$ বৃত্তের মূলবিন্দুতে স্পর্শকের সমীকরণ কোনটি?`,
        `$${ap === 1 ? '' : ap}x + ${aq === 1 ? '' : aq}y = 0$`,
        [
          `$${ap === 1 ? '' : ap}x - ${aq === 1 ? '' : aq}y = 0$`,
          `$${aq === 1 ? '' : aq}x + ${ap === 1 ? '' : ap}y = 0$`,
          `$${ap === 1 ? '' : ap}x + ${aq === 1 ? '' : aq}y = 1$`,
        ],
        'মূলবিন্দুতে স্পর্শক: একঘাত পদ $= 0$',
        `$c=0$ হওয়ায় $x^2+y^2$ বাদ দিয়ে একঘাত পদ $=0$ লিখলেই উত্তর!`,
        [`$${p}x + ${qVal}y = 0 \\Rightarrow ${ap === 1 ? '' : ap}x + ${aq === 1 ? '' : aq}y = 0$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 68 SMART PATTERNS (6 patterns): দুটি বৃত্ত, স্পর্শ ও সাধারণ জ্যা
// =========================================================================
const T68_SMART: SmartPatternDef[] = [
  {
    id: 'm04-t68-p1',
    label: 'দুই বৃত্তের অবস্থান থেকে সাধারণ স্পর্শক সংখ্যা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { d: 10, r1: 3, r2: 4, ans: '4', desc: 'সম্পূর্ণ পৃথক ($d > r_1+r_2$)' },
        { d: 7, r1: 3, r2: 4, ans: '3', desc: 'বহিঃস্থ স্পর্শ ($d = r_1+r_2$)' },
        { d: 5, r1: 3, r2: 4, ans: '2', desc: 'পরস্পর ছেদ ($|r_1-r_2| < d < r_1+r_2$)' },
        { d: 2, r1: 5, r2: 3, ans: '1', desc: 'অন্তঃস্থ স্পর্শ ($d = |r_1-r_2|$)' },
        { d: 1, r1: 6, r2: 2, ans: '0', desc: 'ভিতরে অবস্থান ($d < |r_1-r_2|$)' },
      ];
      const item = pick(cases, rng);
      return buildSmartQuestion(
        68,
        'm04-t68-p1',
        'দুই বৃত্তের অবস্থান থেকে সাধারণ স্পর্শক সংখ্যা',
        0,
        stage,
        `দুটি বৃত্তের ব্যাসার্ধ যথাক্রমে $${item.r1}$ ও $${item.r2}$ একক এবং কেন্দ্রদ্বয়ের দূরত্ব $${item.d}$ একক হলে তাদের সাধারণ স্পর্শকের সংখ্যা কত?`,
        `$${item.ans}$`,
        ['$0$', '$1$', '$2$', '$3$', '$4$'],
        'পৃথক $4 \\to$ বহিঃস্পর্শ $3 \\to$ ছেদ $2 \\to$ অন্তঃস্পর্শ $1 \\to$ ভিতরে $0$',
        `এখানে $r_1+r_2=${item.r1 + item.r2},\\; |r_1-r_2|=${Math.abs(item.r1 - item.r2)}$ এবং $d=${item.d}$ অর্থাৎ ${item.desc}!`,
        [`$d=${item.d},\\; r_1+r_2=${item.r1 + item.r2},\\; |r_1-r_2|=${Math.abs(item.r1 - item.r2)}$`, `সাধারণ স্পর্শক $= ${item.ans}$টি`],
        rng
      );
    },
  },
  {
    id: 'm04-t68-p2',
    label: 'সাধারণ জ্যা S₁ - S₂ = 0 (সহগ সমান করে)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { s1: 'x^2+y^2-4x+6y-12=0', s2: 'x^2+y^2-6x+2y-16=0', ans: 'x + 2y + 2 = 0', w1: 'x - 2y + 2 = 0', w2: 'x + 2y - 2 = 0', w3: '2x + y + 2 = 0' },
        { s1: 'x^2+y^2-2x+4y-10=0', s2: 'x^2+y^2-5x+10y-16=0', ans: 'x - 2y + 2 = 0', w1: 'x + 2y + 2 = 0', w2: 'x - 2y - 2 = 0', w3: '3x + 6y + 6 = 0' },
        { s1: 'x^2+y^2+4x-2y-8=0', s2: '2x^2+2y^2+2x-8y-12=0', ans: '3x + 2y - 2 = 0', w1: '3x - 2y - 2 = 0', w2: '2x + 6y + 4 = 0', w3: '3x + 2y + 2 = 0' },
      ];
      const item = pick(cases, rng);
      return buildSmartQuestion(
        68,
        'm04-t68-p2',
        'সাধারণ জ্যা S₁ - S₂ = 0 (সহগ সমান করে)',
        1,
        stage,
        `$${item.s1}$ এবং $${item.s2}$ বৃত্তদ্বয়ের সাধারণ জ্যা-এর সমীকরণ কোনটি?`,
        `$${item.ans}$`,
        [`$${item.w1}$`, `$${item.w2}$`, `$${item.w3}$`],
        '$S_1 - S_2 = 0$ ($x^2,y^2$-এর সহগ $1$ করে)',
        `উভয় সমীকরণে $x^2,y^2$-এর সহগ $1$ করে বিয়োগ করলেই $${item.ans}$!`,
        ['আগে $x^2+y^2$ সহগ $1$ করো', `$S_1 - S_2 = 0 \\Rightarrow ${item.ans}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t68-p3',
    label: 'অন্তঃস্থ স্পর্শে p নির্ণয় (d = |r₁ - r₂|)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k2: 4, r2: 5, p: 1, c2: -9 },
        { k2: 3, r2: 5, p: 2, c2: -16 },
        { k2: 6, r2: 10, p: 4, c2: -64 },
        { k2: 5, r2: 13, p: 8, c2: -144 },
      ];
      const item = pick(cases, rng);
      return buildSmartQuestion(
        68,
        'm04-t68-p3',
        'অন্তঃস্থ স্পর্শে p নির্ণয় (d = |r₁ - r₂|)',
        0,
        stage,
        `$x^2 + y^2 = p^2$ ($p>0$) এবং $x^2 + y^2 - ${2 * item.k2}y${signedConst(item.c2)} = 0$ বৃত্তদ্বয় অন্তঃস্থভাবে স্পর্শ করলে $p$-এর ন্যূনতম মান কত?`,
        `$${item.p}$`,
        [`$${item.r2 + item.k2}$`, `$${item.k2}$`, `$${item.r2}$`, `$${item.p + 2}$`],
        '$d = |r_1 - r_2| \\Rightarrow |p - r_2| = d$',
        `$C_2(0,${item.k2}), r_2=${item.r2}$ ও $d=${item.k2}$; ন্যূনতম $p = ${item.r2} - ${item.k2} = ${item.p}$!`,
        [`$d=${item.k2},\\; r_2=${item.r2}$`, `$p = r_2 - d = ${item.p}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t68-p4',
    label: 'বহিঃস্থ স্পর্শবিন্দুর স্থানাঙ্ক',
    generate: (stage, rng = Math.random) => {
      const x0 = pick([1, 2, 3, -2], rng);
      const y1 = pick([1, 2, 3], rng);
      const r1 = pick([2, 3, 4], rng);
      const r2 = pick([2, 3, 5], rng);
      const y2 = y1 + r1 + r2;
      const py = y1 + r1;
      return buildSmartQuestion(
        68,
        'm04-t68-p4',
        'বহিঃস্থ স্পর্শবিন্দুর স্থানাঙ্ক',
        2,
        stage,
        `$(x${signedConst(-x0)})^2+(y-${y1})^2=${r1 * r1}$ এবং $(x${signedConst(-x0)})^2+(y-${y2})^2=${r2 * r2}$ বৃত্তদ্বয়ের স্পর্শবিন্দু কোনটি?`,
        `$(${x0}, ${py})$`,
        [
          `$(${x0}, ${y1 + r2})$`,
          `$(${x0}, ${y2 - r1})$`,
          `$(${x0}, ${Math.floor((y1 + y2) / 2)})$`,
          `$(${py}, ${x0})$`,
        ],
        'বহিঃস্থ স্পর্শবিন্দু $C_1C_2$-কে $r_1:r_2$ অনুপাতে অন্তর্বিভক্ত করে',
        `উভয় কেন্দ্রের ভুজ $${x0}$ একই; তাই প্রথম কেন্দ্র থেকে $r_1=${r1}$ ওপরে উঠলেই $(${x0}, ${py})$!`,
        [`$C_1(${x0},${y1}),\\; r_1=${r1}$ এবং $C_2(${x0},${y2}),\\; r_2=${r2}$`, `স্পর্শবিন্দু $= (${x0},\\; ${y1}+${r1}) = (${x0}, ${py})$`],
        rng
      );
    },
  },
  {
    id: 'm04-t68-p5',
    label: 'দুই বৃত্তের কেন্দ্রদ্বয়ের দূরত্ব',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { a: 6, b: 8, d: 5 },
        { a: 12, b: 16, d: 10 },
        { a: 10, b: 24, d: 13 },
      ];
      const item = pick(triples, rng);
      return buildSmartQuestion(
        68,
        'm04-t68-p5',
        'দুই বৃত্তের কেন্দ্রদ্বয়ের দূরত্ব',
        0,
        stage,
        `$x^2 + y^2 - ${item.a}x = 0$ এবং $x^2 + y^2 - ${item.b}y = 0$ বৃত্তদ্বয়ের কেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?`,
        `$${item.d}$`,
        [`$${2 * item.d}$`, `$${item.a / 2}$`, `$${item.b / 2}$`, `$${(item.a + item.b) / 2}$`],
        '$d = \\sqrt{(h_1-h_2)^2+(k_1-k_2)^2}$',
        `কেন্দ্রদ্বয় $(${item.a / 2},0)$ ও $(0,${item.b / 2})$, তাই পাইথাগোরীয় ত্রয়ীতে দূরত্ব সরাসরি $${item.d}$!`,
        [`$C_1(${item.a / 2},0),\\; C_2(0,${item.b / 2})$`, `$d = \\sqrt{${(item.a / 2) ** 2}+${(item.b / 2) ** 2}} = ${item.d}$`],
        rng
      );
    },
  },
  {
    id: 'm04-t68-p6',
    label: 'লম্বছেদী বৃত্তের শর্ত (2g₁g₂+2f₁f₂=c₁+c₂)',
    generate: (stage, rng = Math.random) => {
      const g1 = pick([1, 2, 3], rng);
      const f1 = pick([-2, 3, -1], rng);
      const g2 = pick([2, -1, 3], rng);
      const f2 = pick([1, 2, -2], rng);
      const c1 = pick([2, -3, 4], rng);
      const c2 = 2 * g1 * g2 + 2 * f1 * f2 - c1;
      return buildSmartQuestion(
        68,
        'm04-t68-p6',
        'লম্বছেদী বৃত্তের শর্ত (2g₁g₂+2f₁f₂=c₁+c₂)',
        0,
        stage,
        `$x^2+y^2${signedTerm(2 * g1, 'x')}${signedTerm(2 * f1, 'y')}${signedConst(c1)}=0$ এবং $x^2+y^2${signedTerm(2 * g2, 'x')}${signedTerm(2 * f2, 'y')}+k=0$ লম্বভাবে ছেদ করলে $k$-এর মান কত?`,
        `$${c2}$`,
        [`$${-c2}$`, `$${c2 + 2}$`, `$${c2 - 2}$`, `$${2 * g1 * g2 + 2 * f1 * f2}$`],
        '$2g_1g_2 + 2f_1f_2 = c_1 + c_2$',
        `$2(${g1})(${g2}) + 2(${f1})(${f2}) = ${c1} + k \\Rightarrow k = ${c2}$!`,
        [
          `$2g_1g_2 + 2f_1f_2 = ${2 * g1 * g2 + 2 * f1 * f2}$`,
          `$${c1} + k = ${2 * g1 * g2 + 2 * f1 * f2} \\Rightarrow k = ${c2}$`,
        ],
        rng
      );
    },
  },
];

export const CH04_CIRCLE_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  62: T62_SMART,
  63: T63_SMART,
  64: T64_SMART,
  65: T65_SMART,
  66: T66_SMART,
  67: T67_SMART,
  68: T68_SMART,
};
