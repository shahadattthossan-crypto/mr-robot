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

function signTerm(c: number, v: string): string {
  if (c === 0) return '';
  if (c === 1) return `+ ${v}`;
  if (c === -1) return `- ${v}`;
  return c > 0 ? `+ ${c}${v}` : `- ${-c}${v}`;
}

function signConst(c: number): string {
  if (c === 0) return '';
  return c > 0 ? `+ ${c}` : `- ${-c}`;
}

function sqRootParts(n: number): { out: number; rem: number } {
  let out = 1;
  let rem = Math.abs(Math.round(n));
  for (let d = 2; d * d <= rem; d++) {
    while (rem % (d * d) === 0) {
      out *= d;
      rem /= d * d;
    }
  }
  return { out, rem };
}

function fmtRadical(n: number): string {
  const { out, rem } = sqRootParts(n);
  if (rem === 1) return `${out}`;
  if (out === 1) return `\\sqrt{${rem}}`;
  return `${out}\\sqrt{${rem}}`;
}

function buildSmartQuestion(
  typeId: number,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random,
  stage: SmartStage = 'core'
): GeneratedQuestion {
  const uniq: string[] = [correct];
  for (const d of distractors) {
    if (d && !uniq.includes(d)) uniq.push(d);
    if (uniq.length === 4) break;
  }
  let pad = 1;
  while (uniq.length < 4) {
    const candidate = `$${pad + 7}$`;
    if (!uniq.includes(candidate)) uniq.push(candidate);
    pad++;
  }
  const shuffled = shuffle(uniq, rng) as [string, string, string, string];
  const correctIndex = shuffled.indexOf(correct) as 0 | 1 | 2 | 3;

  return {
    signature: `m06-smart-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    patternId,
    patternLabel,
    formulaIndex,
    formulaLabel: patternLabel,
    prompt,
    options: shuffled,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 41 SMART PATTERNS: কণিক শনাক্তকরণ (6 patterns)
// =========================================================================
const T41_SMART: SmartPatternDef[] = [
  {
    id: 'conic-h2-ab-ellipse-hyperbola',
    label: 'h² বনাম ab চেক (xy পদযুক্ত)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 5, b: 5, twoH: -12, ans: 'অধিবৃত্ত', rel: 'h^2 = 36 > ab = 25' },
        { a: 7, b: 7, twoH: -2, ans: 'উপবৃত্ত', rel: 'h^2 = 1 < ab = 49' },
        { a: 9, b: 12, twoH: -24, ans: 'অধিবৃত্ত', rel: 'h^2 = 144 > ab = 108' },
        { a: 11, b: 14, twoH: -4, ans: 'উপবৃত্ত', rel: 'h^2 = 4 < ab = 154' },
        { a: 4, b: 9, twoH: -12, ans: 'পরাবৃত্ত', rel: 'h^2 = 36 = ab = 36' },
        { a: 1, b: 4, twoH: 4, ans: 'পরাবৃত্ত', rel: 'h^2 = 4 = ab = 4' },
      ];
      const c = pick(cases, rng);
      const h = c.twoH / 2;
      const eq = `${c.a}x^2 ${signTerm(c.twoH, 'xy')} + ${c.b}y^2 - 10x + 8y + 15 = 0`;
      const all = ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত', 'অধিবৃত্ত'];
      return buildSmartQuestion(
        41, 'conic-h2-ab-ellipse-hyperbola', 'h² বনাম ab চেক', 0,
        `$${eq}$ সমীকরণটি কোন কণিক নির্দেশ করে?`,
        c.ans, all.filter((x) => x !== c.ans),
        '$h^2 < ab$ উপবৃত্ত, $h^2 = ab$ পরাবৃত্ত, $h^2 > ab$ অধিবৃত্ত',
        `$xy$ পদ থাকায় $a=b$ হলেও বৃত্ত হবে না—$${c.rel}$ দেখেই উত্তর!`,
        [`$a=${c.a},\\; b=${c.b},\\; h=\\frac{${c.twoH}}{2}=${h}$`, `$${c.rel} \\Rightarrow$ **${c.ans}**`],
        rng, stage
      );
    },
  },
  {
    id: 'conic-no-xy-signs',
    label: 'h=0 চিহ্ন-চেক হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '9x^2 - 16y^2 - 36x - 32y - 124 = 0', ans: 'অধিবৃত্ত', why: '$x^2, y^2$ বিপরীত চিহ্ন $(+,-)$' },
        { eq: '6x^2 + 4y^2 - 36x - 4y + 43 = 0', ans: 'উপবৃত্ত', why: '$x^2, y^2$ সমচিহ্ন ও অসমান $(6\\neq 4)$' },
        { eq: '4x^2 + 4y^2 - 16x + 8y - 5 = 0', ans: 'বৃত্ত', why: '$a=b=4$ এবং $h=0$' },
        { eq: '3x^2 - 12x + 7y + 9 = 0', ans: 'পরাবৃত্ত', why: 'শুধু একটি স্কয়ার পদ ($x^2$)' },
      ];
      const c = pick(cases, rng);
      const all = ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত', 'অধিবৃত্ত'];
      return buildSmartQuestion(
        41, 'conic-no-xy-signs', 'h=0 চিহ্ন-চেক', 2,
        `$${c.eq}$ সমীকরণটি কী নির্দেশ করে?`,
        c.ans, all.filter((x) => x !== c.ans),
        '$h=0$: ১ স্কয়ার=পরাবৃত্ত, $(+,+)$ সমান=বৃত্ত, অসমান=উপবৃত্ত, $(+,-)$=অধিবৃত্ত',
        `${c.why} হওয়ায় ১ সেকেন্ডেই উত্তর **${c.ans}**!`,
        [`$xy$ পদ নেই ($h=0$)`, `${c.why} $\\Rightarrow$ **${c.ans}**`],
        rng, stage
      );
    },
  },
  {
    id: 'conic-eccentricity-map',
    label: 'উৎকেন্দ্রিকতা e কোড',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { cond: '$e = 0$', ans: 'বৃত্ত', detail: 'বৃত্তের উৎকেন্দ্রিকতা শূন্য' },
        { cond: '$e = 1$', ans: 'পরাবৃত্ত', detail: 'পরাবৃত্তের উৎকেন্দ্রিকতা $1$' },
        { cond: '$0 < e < 1$', ans: 'উপবৃত্ত', detail: 'উপবৃত্তের উৎকেন্দ্রিকতা $0$ ও $1$-এর মাঝে' },
        { cond: '$e = \\sqrt{2}$', ans: 'আয়তাকার অধিবৃত্ত', detail: '$e=\\sqrt{2} > 1$ হলো আয়তাকার অধিবৃত্ত' },
      ];
      const c = pick(cases, rng);
      const pool = ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত', 'আয়তাকার অধিবৃত্ত', 'সরলরেখা'];
      return buildSmartQuestion(
        41, 'conic-eccentricity-map', 'উৎকেন্দ্রিকতা কোড', 1,
        `কোনো কণিকের উৎকেন্দ্রিকতা ${c.cond} হলে সঞ্চারপথটি কী হবে?`,
        c.ans, pool.filter((x) => x !== c.ans).slice(0, 3),
        '$e=0$ বৃত্ত, $0<e<1$ উপবৃত্ত, $e=1$ পরাবৃত্ত, $e>1$ অধিবৃত্ত',
        `${c.detail}।`,
        [`${c.cond} $\\Rightarrow$ **${c.ans}**`],
        rng, stage
      );
    },
  },
  {
    id: 'conic-polar-check',
    label: 'পোলার সমীকরণ e চেক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: 'r(1 + \\cos\\theta) = 4', e: '1', ans: 'পরাবৃত্ত' },
        { eq: 'r(2 + \\cos\\theta) = 6', e: '\\frac{1}{2}', ans: 'উপবৃত্ত' },
        { eq: 'r(1 + 2\\cos\\theta) = 3', e: '2', ans: 'অধিবৃত্ত' },
        { eq: 'r(1 - \\sin\\theta) = 5', e: '1', ans: 'পরাবৃত্ত' },
      ];
      const c = pick(cases, rng);
      const all = ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত', 'অধিবৃত্ত'];
      return buildSmartQuestion(
        41, 'conic-polar-check', 'পোলার e চেক', 2,
        `$${c.eq}$ পোলার সমীকরণটি কোন কণিক নির্দেশ করে?`,
        c.ans, all.filter((x) => x !== c.ans),
        '$r(1 + e\\cos\\theta) = l \\Rightarrow \\cos\\theta$-র সহগই $e$',
        `আদর্শ পোলার রূপে $e = ${c.e}$ হওয়ায় এটি **${c.ans}**।`,
        [`ধ্রুবক $1$ বানালে $e = ${c.e}$`, `তাই কণিকটি **${c.ans}**`],
        rng, stage
      );
    },
  },
  {
    id: 'conic-xy-and-linear',
    label: 'xy=k ও একঘাত ফাঁদ',
    generate: (stage, rng = Math.random) => {
      const mode = pick(['rect', 'line', 'sqrt'] as const, rng);
      if (mode === 'rect') {
        const k = pick([1, 2, 4, 6, 9], rng);
        return buildSmartQuestion(
          41, 'conic-xy-and-linear', 'xy=k ও একঘাত ফাঁদ', 2,
          `$y = \\frac{${k}}{x}$ সমীকরণটি কী নির্দেশ করে?`,
          'অধিবৃত্ত', ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত'],
          '$xy = k \\;(k\\neq 0) \\Rightarrow$ আয়তাকার অধিবৃত্ত',
          `$xy = ${k}$-এ $a=0, b=0, h=\\frac{1}{2} \\Rightarrow h^2 > ab$।`,
          [`$xy = ${k}$ একটি আয়তাকার অধিবৃত্ত ($e=\\sqrt{2}$)`],
          rng, stage
        );
      }
      if (mode === 'line') {
        const p = pick([2, 3, 4], rng);
        return buildSmartQuestion(
          41, 'conic-xy-and-linear', 'xy=k ও একঘাত ফাঁদ', 2,
          `$a^{${p}}x + b^{${p}}y = 1$ (যেখানে $a, b$ অশূন্য ধ্রুবক) কী নির্দেশ করে?`,
          'সরলরেখা', ['বৃত্ত', 'পরাবৃত্ত', 'উপবৃত্ত'],
          '$x, y$ একঘাত $\\Rightarrow$ সরলরেখা',
          'ধ্রুবকের ঘাত যতই হোক, $x$ ও $y$ একঘাত হওয়ায় এটি সরলরেখা!',
          ['$Ax + By = 1$ একটি সরলরেখার সমীকরণ'],
          rng, stage
        );
      }
      const k = pick([1, 2, 3, 5], rng);
      return buildSmartQuestion(
        41, 'conic-xy-and-linear', 'xy=k ও একঘাত ফাঁদ', 2,
        `$y = \\sqrt{x - ${k}}$ বক্ররেখাটির জ্যামিতিক পরিচয় কী?`,
        'পরাবৃত্ত', ['বৃত্ত', 'উপবৃত্ত', 'অধিবৃত্ত'],
        '$y^2 = x - k \\Rightarrow$ পরাবৃত্ত',
        `বর্গ করলে $y^2 = x - ${k}$ (একটি স্কয়ার পদ $\\Rightarrow$ পরাবৃত্ত)।`,
        [`$y^2 = x - ${k} \\Rightarrow$ পরাবৃত্ত`],
        rng, stage
      );
    },
  },
  {
    id: 'conic-parametric-circle',
    label: 'প্যারামিতিক কণিক শনাক্ত',
    generate: (stage, rng = Math.random) => {
      const mode = pick(['circle', 'ellipse', 'parabola'] as const, rng);
      if (mode === 'circle') {
        return buildSmartQuestion(
          41, 'conic-parametric-circle', 'প্যারামিতিক কণিক', 2,
          '$x = a\\cos\\theta + b\\sin\\theta,\\; y = a\\sin\\theta - b\\cos\\theta$ কোন কণিক নির্দেশ করে?',
          'বৃত্ত', ['উপবৃত্ত', 'পরাবৃত্ত', 'অধিবৃত্ত'],
          '$x^2 + y^2 = a^2 + b^2 \\Rightarrow$ বৃত্ত',
          'বর্গ করে যোগ করলে $2ab\\sin\\theta\\cos\\theta$ কেটে $x^2+y^2=a^2+b^2$ হয়!',
          ['$x^2+y^2 = (a^2+b^2)(\\cos^2\\theta+\\sin^2\\theta) = a^2+b^2$', 'এটি একটি **বৃত্ত**'],
          rng, stage
        );
      }
      if (mode === 'ellipse') {
        const a = pick([3, 4, 5], rng);
        const b = a + pick([1, 2], rng);
        return buildSmartQuestion(
          41, 'conic-parametric-circle', 'প্যারামিতিক কণিক', 2,
          `$x = ${a}\\cos\\theta,\\; y = ${b}\\sin\\theta$ কোন কণিক নির্দেশ করে?`,
          'উপবৃত্ত', ['বৃত্ত', 'পরাবৃত্ত', 'অধিবৃত্ত'],
          '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 \\;(a\\neq b) \\Rightarrow$ উপবৃত্ত',
          `$a=${a}\\neq b=${b}$ এবং $\\cos^2\\theta+\\sin^2\\theta=1$।`,
          [`$\\frac{x^2}{${a * a}}+\\frac{y^2}{${b * b}}=1 \\Rightarrow$ **উপবৃত্ত**`],
          rng, stage
        );
      }
      const a = pick([2, 3, 4], rng);
      return buildSmartQuestion(
        41, 'conic-parametric-circle', 'প্যারামিতিক কণিক', 2,
        `$x = ${a}t^2,\\; y = ${2 * a}t$ কোন কণিক নির্দেশ করে?`,
        'পরাবৃত্ত', ['বৃত্ত', 'উপবৃত্ত', 'অধিবৃত্ত'],
        '$y^2 = 4ax \\Rightarrow$ পরাবৃত্ত',
        `$t$ অপসারণ করলে $y^2 = ${4 * a}x$ পাওয়া যায়।`,
        [`$y^2 = ${4 * a}x \\Rightarrow$ **পরাবৃত্ত**`],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 42 SMART PATTERNS: পরাবৃত্ত ১ — শীর্ষ, অক্ষ ও উপকেন্দ্রিক লম্ব (6 patterns)
// =========================================================================
const T42_SMART: SmartPatternDef[] = [
  {
    id: 'para-vertex-y2',
    label: 'y² পরাবৃত্তে অন্তরীকরণ-শীর্ষ',
    generate: (stage, rng = Math.random) => {
      const beta = pick([-4, -3, -2, -1, 1, 2, 3, 4], rng);
      const alpha = pick([-5, -3, -2, 1, 2, 3, 4], rng);
      const p = pick([-8, -4, 4, 8], rng); // (y - beta)^2 = p(x - alpha)
      // y^2 - 2*beta*y - p*x + (beta^2 + p*alpha) = 0
      const cY = -2 * beta;
      const cX = -p;
      const c0 = beta * beta + p * alpha;
      const eq = `y^2 ${signTerm(cX, 'x')} ${signTerm(cY, 'y')} ${signConst(c0)} = 0`;
      const ans = `$(${alpha}, ${beta})$`;
      return buildSmartQuestion(
        42, 'para-vertex-y2', 'y² অন্তরীকরণ-শীর্ষ', 0,
        `$${eq}$ পরাবৃত্তের শীর্ষবিন্দু কোনটি?`,
        ans,
        [`$(${beta}, ${alpha})$`, `$(${-alpha}, ${beta})$`, `$(${alpha}, ${-beta})$`],
        '$\\frac{\\partial f}{\\partial y} = 0 \\Rightarrow \\beta$, সমীকরণে বসিয়ে $\\alpha$',
        'স্কয়ার চলক $y$-কে অন্তরীকরণ $=0$ বসালেই ৩ সেকেন্ডে শীর্ষ মেলে!',
        [
          `$2y ${signConst(cY)} = 0 \\Rightarrow y = ${beta}$`,
          `$y=${beta}$ বসালে $${cX}x ${signConst(c0 + beta * beta + cY * beta)} = 0 \\Rightarrow x = ${alpha}$`,
          `শীর্ষবিন্দু $(${alpha}, ${beta})$`,
        ],
        rng, stage
      );
    },
  },
  {
    id: 'para-vertex-x2',
    label: 'x² পরাবৃত্তে অন্তরীকরণ-শীর্ষ',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([-4, -3, -2, -1, 1, 2, 3, 4], rng);
      const beta = pick([-3, -2, 1, 2, 3, 5], rng);
      const p = pick([-4, -2, 2, 4], rng); // (x - alpha)^2 = p(y - beta)
      const cX = -2 * alpha;
      const cY = -p;
      const c0 = alpha * alpha + p * beta;
      const eq = `x^2 ${signTerm(cX, 'x')} ${signTerm(cY, 'y')} ${signConst(c0)} = 0`;
      const ans = `$(${alpha}, ${beta})$`;
      return buildSmartQuestion(
        42, 'para-vertex-x2', 'x² অন্তরীকরণ-শীর্ষ', 0,
        `$${eq}$ পরাবৃত্তের শীর্ষবিন্দুর স্থানাঙ্ক কত?`,
        ans,
        [`$(${-alpha}, ${beta})$`, `$(${alpha}, ${-beta})$`, `$(${beta}, ${alpha})$`],
        '$\\frac{\\partial f}{\\partial x} = 0 \\Rightarrow \\alpha$, সমীকরণে বসিয়ে $\\beta$',
        'স্কয়ার চলক $x$-কে ডিফারেনশিয়েট $=0$ বসালেই পূর্ণবর্গ ছাড়া শীর্ষ!',
        [
          `$2x ${signConst(cX)} = 0 \\Rightarrow x = ${alpha}$`,
          `$x=${alpha}$ বসিয়ে $y = ${beta} \\therefore$ শীর্ষ $(${alpha}, ${beta})$`,
        ],
        rng, stage
      );
    },
  },
  {
    id: 'para-ll-general',
    label: '১-সেকেন্ড উপকেন্দ্রিক লম্ব |LL|',
    generate: (stage, rng = Math.random) => {
      const A = pick([1, 2, 3, 4, 5], rng);
      const B = pick([4, 6, 8, 9, 10, 12, 15], rng);
      const sgn = pick([-1, 1], rng);
      const c = pick([-7, -5, 3, 11], rng);
      const eq = `${A === 1 ? '' : A}x^2 ${signTerm(sgn * B, 'y')} + ${2 * A}x ${signConst(c)} = 0`;
      const ans = `$${fmtFrac(B, A)}$`;
      return buildSmartQuestion(
        42, 'para-ll-general', '১-সেকেন্ড |LL| হ্যাক', 1,
        `$${eq}$ পরাবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?`,
        ans,
        [`$${fmtFrac(B, 4 * A)}$`, `$${fmtFrac(A, B)}$`, `$${fmtFrac(2 * B, A)}$`],
        '$|LL| = \\left|\\frac{\\text{একঘাত সহগ}}{\\text{দ্বিঘাত সহগ}}\\right|$',
        'পূর্ণবর্গ ছাড়াই একঘাত সহগ $\\div$ দ্বিঘাত সহগ $=$ উপকেন্দ্রিক লম্ব!',
        [`$|LL| = \\left|\\frac{${sgn * B}}{${A}}\\right| = ${fmtFrac(B, A)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-axis-eq',
    label: 'অক্ষরেখার সমীকরণ (১ সেকেন্ড)',
    generate: (stage, rng = Math.random) => {
      const isY = rng() < 0.5;
      const h = pick([-5, -4, -3, -2, 2, 3, 4, 5], rng);
      const k = pick([4, 6, 8], rng);
      if (isY) {
        const eq = `y^2 - ${k}x ${signTerm(-2 * h, 'y')} + 11 = 0`;
        const ans = `$y ${signConst(-h)} = 0$`;
        return buildSmartQuestion(
          42, 'para-axis-eq', 'অক্ষরেখা ১-সেকেন্ড', 2,
          `$${eq}$ পরাবৃত্তের অক্ষরেখার সমীকরণ কোনটি?`,
          ans,
          [`$y ${signConst(h)} = 0$`, `$x ${signConst(-h)} = 0$`, `$y = 0$`],
          'অক্ষরেখা: $\\frac{\\partial f}{\\partial y} = 0$',
          'স্কয়ার চলকের আংশিক অন্তরীকরণ $=0$ বসালেই সরাসরি অক্ষরেখা!',
          [`$2y ${signConst(-2 * h)} = 0 \\Rightarrow y ${signConst(-h)} = 0$`],
          rng, stage
        );
      }
      const eq = `x^2 ${signTerm(-2 * h, 'x')} - ${k}y + 7 = 0`;
      const ans = `$x ${signConst(-h)} = 0$`;
      return buildSmartQuestion(
        42, 'para-axis-eq', 'অক্ষরেখা ১-সেকেন্ড', 2,
        `$${eq}$ পরাবৃত্তের অক্ষরেখার সমীকরণ কোনটি?`,
        ans,
        [`$x ${signConst(h)} = 0$`, `$y ${signConst(-h)} = 0$`, `$x = 0$`],
        'অক্ষরেখা: $\\frac{\\partial f}{\\partial x} = 0$',
        'স্কয়ার চলক $x$-এর অন্তরীকরণ $=0$ বসালেই অক্ষরেখা!',
        [`$2x ${signConst(-2 * h)} = 0 \\Rightarrow x ${signConst(-h)} = 0$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-parametric-vertex',
    label: 'প্যারামিতিক শীর্ষ (t=0 হ্যাক)',
    generate: (stage, rng = Math.random) => {
      const h = pick([-4, -2, 1, 3, 5], rng);
      const k = pick([-3, -1, 0, 2, 4], rng);
      const ans = `$(${h}, ${k})$`;
      const xExpr = h === 0 ? 'at^2' : `${h} + at^2`;
      const yExpr = k === 0 ? '2at' : `${k} + 2at`;
      return buildSmartQuestion(
        42, 'para-parametric-vertex', 'প্যারামিতিক শীর্ষ (t=0)', 2,
        `$x = ${xExpr},\\; y = ${yExpr}$ পরাবৃত্তটির শীর্ষবিন্দু কোনটি?`,
        ans,
        [`$(${k}, ${h})$`, `$(0, 0)$`, `$(${-h}, ${-k})$`],
        '$t = 0$ বসালেই শীর্ষ $(h, k)$',
        'প্যারামিতিক পরাবৃত্তে $t=0$ বিন্দুটিই সর্বদা শীর্ষবিন্দু!',
        [`$t=0 \\Rightarrow x=${h},\\; y=${k} \\therefore (${h}, ${k})$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-point-pass-ll',
    label: 'বিন্দুগামী y²=4px-এ LL',
    generate: (stage, rng = Math.random) => {
      const x0 = pick([2, 3, 4, 5], rng);
      const y0 = pick([2, 4, 6], rng);
      // y0^2 = 4p * x0 => 4p = y0^2 / x0
      const ans = `$${fmtFrac(y0 * y0, x0)}$`;
      return buildSmartQuestion(
        42, 'para-point-pass-ll', 'বিন্দুগামী LL হ্যাক', 1,
        `$y^2 = 4px$ পরাবৃত্তটি $(${x0}, ${y0})$ বিন্দু দিয়ে গেলে উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?`,
        ans,
        [`$${fmtFrac(y0 * y0, 4 * x0)}$`, `$${fmtFrac(x0, y0 * y0)}$`, `$${fmtFrac(y0, x0)}$`],
        '$4p = \\frac{y_1^2}{x_1}$',
        'বিন্দুটি সরাসরি $y^2 = 4px$-এ বসালেই $4p$ (উপকেন্দ্রিক লম্ব) মেলে!',
        [`$(${y0})^2 = 4p(${x0}) \\Rightarrow 4p = ${fmtFrac(y0 * y0, x0)}$`],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 43 SMART PATTERNS: পরাবৃত্ত ২ — উপকেন্দ্র, দিকাক্ষ ও দূরত্ব (6 patterns)
// =========================================================================
const T43_SMART: SmartPatternDef[] = [
  {
    id: 'para-focus-shifted-y2',
    label: 'শিফটেড y²-এ উপকেন্দ্র (α+a, β)',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([-4, -2, 1, 3, 4], rng);
      const beta = pick([-3, -1, 1, 2, 3], rng);
      const a = pick([-3, -2, -1, 1, 2, 3], rng);
      const cY = -2 * beta;
      const cX = -4 * a;
      const c0 = beta * beta + 4 * a * alpha;
      const eq = `y^2 ${signTerm(cX, 'x')} ${signTerm(cY, 'y')} ${signConst(c0)} = 0`;
      const fx = alpha + a;
      const ans = `$(${fx}, ${beta})$`;
      return buildSmartQuestion(
        43, 'para-focus-shifted-y2', 'শিফটেড উপকেন্দ্র হ্যাক', 0,
        `$${eq}$ পরাবৃত্তের উপকেন্দ্রের স্থানাঙ্ক কত?`,
        ans,
        [`$(${alpha - a}, ${beta})$`, `$(${alpha}, ${beta + a})$`, `$(${alpha}, ${beta})$`],
        'শীর্ষ $(\\alpha,\\beta)$, $a=\\frac{\\text{ডানের } x\\text{-সহগ}}{4}$, উপকেন্দ্র $(\\alpha+a,\\beta)$',
        'একঘাত চলক $x$-এ $+a$ যোগ করলেই উপকেন্দ্র, $y$ অপরিবর্তিত!',
        [
          `শীর্ষ: $2y${signConst(cY)}=0 \\Rightarrow \\beta=${beta},\\; \\alpha=${alpha}$`,
          `ডানে $${4 * a}x \\Rightarrow a=${a} \\Rightarrow$ উপকেন্দ্র $(${alpha}+(${a}), ${beta}) = (${fx}, ${beta})$`,
        ],
        rng, stage
      );
    },
  },
  {
    id: 'para-directrix-shifted-y2',
    label: 'শিফটেড y²-এ দিকাক্ষ (x=α-a)',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([-3, -1, 2, 3, 5], rng);
      const beta = pick([-2, 1, 2, 4], rng);
      const a = pick([-2, -1, 1, 2, 3], rng);
      const cY = -2 * beta;
      const cX = -4 * a;
      const c0 = beta * beta + 4 * a * alpha;
      const eq = `y^2 ${signTerm(cX, 'x')} ${signTerm(cY, 'y')} ${signConst(c0)} = 0`;
      const dx = alpha - a;
      const ans = `$x = ${dx}$`;
      return buildSmartQuestion(
        43, 'para-directrix-shifted-y2', 'y² দিকাক্ষ হ্যাক', 0,
        `$${eq}$ পরাবৃত্তের নিয়ামক (দিকাক্ষ) রেখার সমীকরণ কোনটি?`,
        ans,
        [`$x = ${alpha + a}$`, `$y = ${beta - a}$`, `$x = ${alpha}$`],
        'দিকাক্ষ: $x = \\alpha - a$',
        'একঘাত চলক $x$-এ শীর্ষ থেকে $a$ বিয়োগ করলেই দিকাক্ষ!',
        [
          `শীর্ষ $(${alpha}, ${beta})$ এবং ডানের সহগ $${4 * a} \\Rightarrow a = ${a}$`,
          `দিকাক্ষ: $x = ${alpha} - (${a}) = ${dx}$`,
        ],
        rng, stage
      );
    },
  },
  {
    id: 'para-directrix-shifted-x2',
    label: 'উলম্ব x²-এ দিকাক্ষ (y=β-a)',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([-3, 0, 2, 4], rng);
      const beta = pick([-2, 2, 4, 5], rng);
      const a = pick([-3, -2, -1, 1, 2], rng);
      const eq = alpha === 0
        ? `x^2 = ${4 * a}(y ${signConst(-beta)})`
        : `(x ${signConst(-alpha)})^2 = ${4 * a}(y ${signConst(-beta)})`;
      const dy = beta - a;
      const ans = `$y = ${dy}$`;
      return buildSmartQuestion(
        43, 'para-directrix-shifted-x2', 'উলম্ব দিকাক্ষ হ্যাক', 1,
        `$${eq}$ পরাবৃত্তের নিয়ামকের সমীকরণ কোনটি?`,
        ans,
        [`$y = ${beta + a}$`, `$x = ${alpha - a}$`, `$y = ${beta}$`],
        '$(x-\\alpha)^2=4a(y-\\beta) \\Rightarrow$ দিকাক্ষ $y = \\beta - a$',
        '$y$ একঘাত হওয়ায় দিকাক্ষ হবে $y = \\beta - a$!',
        [`$\\beta = ${beta},\\; 4a = ${4 * a} \\Rightarrow a = ${a}$`, `$y = ${beta} - (${a}) = ${dy}$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-focal-distance',
    label: 'উপকেন্দ্রিক দূরত্ব SP = x + a',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      // ensure 4ax is a nice square or clean radical
      const xClean = a === 1 ? 4 : a === 2 ? 6 : a === 3 ? 3 : 4;
      const dist = xClean + a;
      const ySq = 4 * a * xClean;
      const yRad = fmtRadical(ySq);
      const ans = `$(${xClean}, \\pm ${yRad})$`;
      return buildSmartQuestion(
        43, 'para-focal-distance', 'উপকেন্দ্রিক দূরত্ব SP=x+a', 2,
        `$y^2 = ${4 * a}x$ পরাবৃত্তের কোনো বিন্দুর উপকেন্দ্রিক দূরত্ব $${dist}$ হলে বিন্দুটির স্থানাঙ্ক কত?`,
        ans,
        [`$(${xClean + a}, \\pm ${yRad})$`, `$(${xClean}, \\pm ${2 * a})$`, `$(${dist}, \\pm ${yRad})$`],
        '$SP = x + a \\Rightarrow x = SP - a$',
        `$x = ${dist} - ${a} = ${xClean}$ বের করে $y = \\pm\\sqrt{${4 * a}x}$!`,
        [`$a = ${a},\\; x + ${a} = ${dist} \\Rightarrow x = ${xClean}$`, `$y^2 = ${ySq} \\Rightarrow y = \\pm ${yRad} \\therefore ${ans}$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-foot-of-directrix',
    label: 'দিকাক্ষের পাদবিন্দু Z',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([2, 3, 4, -2], rng);
      const beta = pick([3, 5, -1, 2], rng);
      const a = pick([-2, -1, 1, 2], rng);
      const cX = -2 * alpha;
      const cY = -4 * a;
      const c0 = alpha * alpha + 4 * a * beta;
      const eq = `x^2 ${signTerm(cX, 'x')} ${signTerm(cY, 'y')} ${signConst(c0)} = 0`;
      const zy = beta - a;
      const ans = `$(${alpha}, ${zy})$`;
      return buildSmartQuestion(
        43, 'para-foot-of-directrix', 'দিকাক্ষের পাদবিন্দু Z', 2,
        `$${eq}$ পরাবৃত্তের দিকাক্ষের পাদবিন্দুর স্থানাঙ্ক কত?`,
        ans,
        [`$(${alpha}, ${beta + a})$`, `$(${alpha}, ${beta})$`, `$(${zy}, ${alpha})$`],
        'পাদবিন্দু $Z = (\\alpha, \\beta - a)$',
        'শীর্ষ $(\\alpha,\\beta)$ থেকে বিপরীত দিকে $a$ সরে গেলেই পাদবিন্দু $Z$!',
        [`শীর্ষ $(${alpha}, ${beta}),\\; a=${a}$`, `পাদবিন্দু $Z = (${alpha}, ${beta}-(${a})) = (${alpha}, ${zy})$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-two-foci-distance',
    label: 'দুটি পরাবৃত্তের উপকেন্দ্রের দূরত্ব',
    generate: (stage, rng = Math.random) => {
      const a1 = pick([2, 3, 4, 6], rng);
      const a2 = pick([3, 4, 6, 8], rng);
      const sgn1 = pick([-1, 1], rng);
      const dSq = a1 * a1 + a2 * a2;
      const ans = `$${fmtRadical(dSq)}$`;
      return buildSmartQuestion(
        43, 'para-two-foci-distance', 'দুই উপকেন্দ্রের দূরত্ব', 2,
        `$y^2 = ${sgn1 * 4 * a1}x$ ও $x^2 = ${4 * a2}y$ পরাবৃত্তদ্বয়ের উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?`,
        ans,
        [`$${a1 + a2}$`, `$${Math.abs(a1 - a2) || 1}$`, `$${fmtRadical(dSq * 4)}$`],
        '$d = \\sqrt{a_1^2 + a_2^2}$',
        'একটির উপকেন্দ্র $x$-অক্ষে, অপরটির $y$-অক্ষে—সরাসরি পিথাগোরাস!',
        [
          `উপকেন্দ্রদ্বয় $(${sgn1 * a1}, 0)$ এবং $(0, ${a2})$`,
          `দূরত্ব $= \\sqrt{${a1 * a1} + ${a2 * a2}} = ${fmtRadical(dSq)}$`,
        ],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 44 SMART PATTERNS: পরাবৃত্ত ৩ — স্পর্শক, ঢাল ও সমীকরণ (6 patterns)
// =========================================================================
const T44_SMART: SmartPatternDef[] = [
  {
    id: 'para-tangent-amc',
    label: 'স্পর্শক শর্ত a = mc হ্যাক',
    generate: (stage, rng = Math.random) => {
      const m = pick([1, 2, 3, 4], rng);
      const c = pick([1, 2, 3, 4], rng);
      const a = m * c;
      const askLL = rng() < 0.5;
      if (askLL) {
        const ans = `$${4 * a}$`;
        return buildSmartQuestion(
          44, 'para-tangent-amc', 'a = mc স্পর্শক হ্যাক', 0,
          `$y = ${m === 1 ? '' : m}x + ${c}$ রেখাটি $y^2 = 4ax$ পরাবৃত্তকে স্পর্শ করলে উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?`,
          ans,
          [`$${a}$`, `$${2 * a}$`, `$${8 * a}$`],
          '$a = mc \\Rightarrow LL = 4a = 4mc$',
          '$a = mc$ বসিয়ে ৪ গুণ করলেই উপকেন্দ্রিক লম্ব!',
          [`$a = ${m} \\times ${c} = ${a}$`, `উপকেন্দ্রিক লম্ব $= 4a = ${4 * a}$`],
          rng, stage
        );
      }
      const ans = `$(${a}, 0)$`;
      return buildSmartQuestion(
        44, 'para-tangent-amc', 'a = mc স্পর্শক হ্যাক', 0,
        `$y = ${m === 1 ? '' : m}x + ${c}$ রেখাটি $y^2 = 4ax$ পরাবৃত্তের স্পর্শক হলে উপকেন্দ্র কত?`,
        ans,
        [`$(${4 * a}, 0)$`, `$(0, ${a})$`, `$(${-a}, 0)$`],
        '$c = \\frac{a}{m} \\Rightarrow a = mc$',
        '$a = mc$ বসালেই ৩ সেকেন্ডে উপকেন্দ্র $(a, 0)$!',
        [`$m=${m},\\; c=${c} \\Rightarrow a = ${m}\\cdot ${c} = ${a}$`, `উপকেন্দ্র $(${a}, 0)$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-tangent-y-x2',
    label: 'y=x²+k স্পর্শক (m²=4(k-c))',
    generate: (stage, rng = Math.random) => {
      const d = pick([1, 2, 3, 4], rng); // k - c = d^2 -> m = +/- 2d
      const k = pick([2, 3, 4, 5], rng);
      const c = k - d * d;
      const mVal = 2 * d;
      const ans = `$\\pm ${mVal}$`;
      return buildSmartQuestion(
        44, 'para-tangent-y-x2', 'y=x²+k স্পর্শক হ্যাক', 1,
        `$y = ax ${signConst(c)}$ রেখাটি $y = x^2 + ${k}$ পরাবৃত্তের স্পর্শক হলে $a$-এর মান কত?`,
        ans,
        [`$\\pm ${d}$`, `$\\pm ${mVal * 2}$`, `$${mVal}$`],
        '$m^2 = 4(k - c)$',
        '$x^2 - ax + (k-c) = 0$-এর নিশ্চায়ক $0 \\Rightarrow a^2 = 4(k-c)$!',
        [`$k - c = ${k} - (${c}) = ${d * d}$`, `$a^2 = 4(${d * d}) = ${4 * d * d} \\Rightarrow a = \\pm ${mVal}$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-tangent-at-point',
    label: 'বিন্দুতে স্পর্শক T = 0',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3], rng);
      const t = pick([1, 2, 3], rng);
      const x1 = a * t * t;
      const y1 = 2 * a * t;
      // T=0: y*y1 = 2a(x + x1) => t*y = x + a*t^2 => x - t*y + a*t^2 = 0
      const c0 = a * t * t;
      const ans = `$x - ${t === 1 ? '' : t}y + ${c0} = 0$`;
      return buildSmartQuestion(
        44, 'para-tangent-at-point', 'বিন্দুতে স্পর্শক T=0', 1,
        `$y^2 = ${4 * a}x$ পরাবৃত্তের $(${x1}, ${y1})$ বিন্দুতে স্পর্শকের সমীকরণ কোনটি?`,
        ans,
        [
          `$x + ${t === 1 ? '' : t}y + ${c0} = 0$`,
          `$x - ${t === 1 ? '' : t}y - ${c0} = 0$`,
          `$${t === 1 ? '2' : t}x - y + ${c0} = 0$`,
        ],
        '$yy_1 = 2a(x + x_1)$',
        '$y^2 \\to yy_1$ ও $2x \\to x+x_1$ বসিয়ে সরল করলেই স্পর্শক!',
        [`$${y1}y = ${2 * a}(x + ${x1}) \\Rightarrow x - ${t === 1 ? '' : t}y + ${c0} = 0$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-perp-tangent',
    label: 'লম্ব রেখা + স্পর্শক হ্যাক',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3], rng); // given line: x + m*y - 1 = 0 => perp slope = m
      const a = pick([2, 3, 4, 6], rng);
      // y = m*x + a/m => m^2*x - m*y + a = 0 (simplified by gcd)
      const g = gcd(gcd(m * m, m), a);
      const A = (m * m) / g;
      const B = m / g;
      const C = a / g;
      const ans = `$${A}x - ${B === 1 ? '' : B}y + ${C} = 0$`;
      return buildSmartQuestion(
        44, 'para-perp-tangent', 'লম্ব স্পর্শক হ্যাক', 0,
        `$x + ${m}y - 1 = 0$ রেখার উপর লম্ব এবং $y^2 = ${4 * a}x$ পরাবৃত্তকে স্পর্শ করে এরূপ রেখা কোনটি?`,
        ans,
        [
          `$${A}x + ${B === 1 ? '' : B}y + ${C} = 0$`,
          `$${A}x - ${B === 1 ? '' : B}y - ${C} = 0$`,
          `$${B === 1 ? '' : B}x - ${A}y + ${C} = 0$`,
        ],
        'লম্ব ঢাল $m$, তারপর $y = mx + \\frac{a}{m}$',
        `লম্ব ঢাল $m=${m}$ এবং $c=\\frac{a}{m}=\\frac{${a}}{${m}}$ বসিয়েই উত্তর!`,
        [`লম্ব রেখা: $y = ${m}x + c$, এখানে $a = ${a}$`, `$c = \\frac{${a}}{${m}} \\Rightarrow ${A}x - ${B === 1 ? '' : B}y + ${C} = 0$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-common-tangent',
    label: 'সাধারণ স্পর্শক x+y+a=0',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3, 4], rng);
      const ans = `$x + y + ${a} = 0$`;
      return buildSmartQuestion(
        44, 'para-common-tangent', 'সাধারণ স্পর্শক হ্যাক', 0,
        `$y^2 = ${4 * a}x$ এবং $x^2 = ${4 * a}y$ পরাবৃত্তদ্বয়ের সাধারণ স্পর্শক কোনটি?`,
        ans,
        [`$x - y + ${a} = 0$`, `$x + y - ${a} = 0$`, `$x - y - ${a} = 0$`],
        '$y^2=4ax,\\; x^2=4ay \\Rightarrow$ সাধারণ স্পর্শক $x + y + a = 0$',
        '$a$ চিহ্নিত করেই ১ সেকেন্ডে $x + y + a = 0$ দাগাও!',
        [`$4a = ${4 * a} \\Rightarrow a = ${a}$`, `সাধারণ স্পর্শক: $x + y + ${a} = 0$`],
        rng, stage
      );
    },
  },
  {
    id: 'para-eq-from-focus-dir',
    label: 'উপকেন্দ্র ও দিকাক্ষ থেকে সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const fx = pick([3, 4, 5, 6], rng);
      const dx = pick([-3, -2, -1, 0], rng);
      // ensure (fx + dx) is even so vertex alpha is integer
      const dxAdj = (fx + dx) % 2 === 0 ? dx : dx - 1;
      const alpha = (fx + dxAdj) / 2;
      const a = fx - alpha;
      const ans = alpha === 0 ? `$y^2 = ${4 * a}x$` : `$y^2 = ${4 * a}(x ${signConst(-alpha)})$`;
      return buildSmartQuestion(
        44, 'para-eq-from-focus-dir', 'সমীকরণ গঠন হ্যাক', 2,
        `যে পরাবৃত্তের উপকেন্দ্র $(${fx}, 0)$ এবং দিকাক্ষ $x ${signConst(-dxAdj)} = 0$, তার সমীকরণ কোনটি?`,
        ans,
        [
          `$y^2 = ${2 * a}(x ${signConst(-alpha)})$`,
          `$y^2 = ${4 * a}(x ${signConst(alpha || 1)})$`,
          `$x^2 = ${4 * a}(y ${signConst(-alpha)})$`,
        ],
        'শীর্ষ = মধ্যবিন্দু, $a = x_S - \\alpha \\Rightarrow y^2 = 4a(x-\\alpha)$',
        'উপকেন্দ্র ও দিকাক্ষের মধ্যবিন্দুই শীর্ষবিন্দু!',
        [
          `শীর্ষ $\\alpha = \\frac{${fx} + (${dxAdj})}{2} = ${alpha}$, $a = ${fx} - (${alpha}) = ${a}$`,
          `সমীকরণ: ${ans}`,
        ],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 45 SMART PATTERNS: উপবৃত্ত ১ — বড়-ছোট (L,S) হ্যাক (6 patterns)
// =========================================================================
const T45_SMART: SmartPatternDef[] = [
  {
    id: 'ellipse-e-coeff-ratio',
    label: 'px²+qy²=k-এ ১-সেকেন্ড e',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { p: 25, q: 16, num: 9, den: 25, ans: '$\\frac{3}{5}$', d1: '$\\frac{4}{5}$', d2: '$\\frac{5}{3}$', d3: '$\\frac{5}{4}$' },
        { p: 9, q: 25, num: 16, den: 25, ans: '$\\frac{4}{5}$', d1: '$\\frac{3}{5}$', d2: '$\\frac{5}{4}$', d3: '$\\frac{9}{25}$' },
        { p: 3, q: 4, num: 1, den: 4, ans: '$\\frac{1}{2}$', d1: '$\\frac{\\sqrt{3}}{2}$', d2: '$\\frac{3}{4}$', d3: '$\\frac{1}{4}$' },
        { p: 4, q: 5, num: 1, den: 5, ans: '$\\frac{1}{\\sqrt{5}}$', d1: '$\\frac{2}{\\sqrt{5}}$', d2: '$\\sqrt{5}$', d3: '$\\frac{1}{5}$' },
        { p: 3, q: 5, num: 2, den: 5, ans: '$\\sqrt{\\frac{2}{5}}$', d1: '$\\sqrt{\\frac{3}{5}}$', d2: '$\\sqrt{\\frac{5}{2}}$', d3: '$\\frac{2}{5}$' },
        { p: 9, q: 16, num: 7, den: 16, ans: '$\\frac{\\sqrt{7}}{4}$', d1: '$\\frac{3}{4}$', d2: '$\\frac{\\sqrt{7}}{3}$', d3: '$\\frac{7}{16}$' },
      ];
      const c = pick(pairs, rng);
      const k = c.p * c.q;
      return buildSmartQuestion(
        45, 'ellipse-e-coeff-ratio', 'সহগ-অনুপাতে ১-সেকেন্ড e', 0,
        `$${c.p}x^2 + ${c.q}y^2 = ${k}$ উপবৃত্তের উৎকেন্দ্রিকতা কত?`,
        c.ans, [c.d1, c.d2, c.d3],
        '$e = \\sqrt{1 - \\frac{\\text{ছোট সহগ}}{\\text{বড় সহগ}}}$',
        'ভাগ ছাড়াই ছোট সহগ উপরে ও বড় সহগ নিচে বসিয়েই ৩ সেকেন্ডে $e$!',
        [`$e = \\sqrt{1 - \\frac{${Math.min(c.p, c.q)}}{${Math.max(c.p, c.q)}}} = \\sqrt{\\frac{${c.num}}{${c.den}}} = ${c.ans.replace(/\$/g, '')}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-ll-ls-hack',
    label: 'উপকেন্দ্রিক লম্ব 2S²/L হ্যাক',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { a2: 16, b2: 36, L: 6, S2: 16 },
        { a2: 36, b2: 16, L: 6, S2: 16 },
        { a2: 4, b2: 9, L: 3, S2: 4 },
        { a2: 16, b2: 25, L: 5, S2: 16 },
        { a2: 36, b2: 81, L: 9, S2: 36 },
        { a2: 25, b2: 9, L: 5, S2: 9 },
      ];
      const c = pick(pairs, rng);
      const ans = `$${fmtFrac(2 * c.S2, c.L)}$`;
      const S = Math.round(Math.sqrt(c.S2));
      return buildSmartQuestion(
        45, 'ellipse-ll-ls-hack', 'উপকেন্দ্রিক লম্ব 2S²/L', 1,
        `$\\frac{x^2}{${c.a2}} + \\frac{y^2}{${c.b2}} = 1$ উপবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?`,
        ans,
        [
          `$${fmtFrac(2 * c.L * c.L, S)}$`,
          `$${fmtFrac(c.S2, c.L)}$`,
          `$${fmtFrac(c.L, 2 * c.S2)}$`,
        ],
        '$LL = \\frac{2 \\times \\text{ছোট হর}}{\\sqrt{\\text{বড় হর}}} = \\frac{2S^2}{L}$',
        'বড়-ছোট চিনে উপরে $2\\times$ছোট হর, নিচে $\\sqrt{\\text{বড় হর}}$!',
        [`বড় হর $L^2=${c.L * c.L}\\Rightarrow L=${c.L}$, ছোট হর $S^2=${c.S2}$`, `$LL = \\frac{2\\times ${c.S2}}{${c.L}} = ${fmtFrac(2 * c.S2, c.L)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-center-diff',
    label: 'অন্তরীকরণে ২-সেকেন্ড কেন্দ্র',
    generate: (stage, rng = Math.random) => {
      const A = pick([2, 3, 4], rng);
      const B = pick([1, 2, 5], rng);
      const h = pick([-3, -2, 1, 2, 3], rng);
      const k = pick([-2, -1, 1, 2, 3], rng);
      const eq = `${A}x^2 + ${B === 1 ? '' : B}y^2 ${signTerm(-2 * A * h, 'x')} ${signTerm(-2 * B * k, 'y')} + 1 = 0`;
      const ans = `$(${h}, ${k})$`;
      return buildSmartQuestion(
        45, 'ellipse-center-diff', 'অন্তরীকরণে কেন্দ্র হ্যাক', 2,
        `$${eq}$ উপবৃত্তটির কেন্দ্রের স্থানাঙ্ক কোনটি?`,
        ans,
        [`$(${-h}, ${k})$`, `$(${h}, ${-k})$`, `$(${k}, ${h})$`],
        'কেন্দ্র: $\\frac{\\partial f}{\\partial x}=0,\\; \\frac{\\partial f}{\\partial y}=0$',
        '$x$ ও $y$-এর আংশিক অন্তরীকরণ $=0$ বসালেই ২ সেকেন্ডে কেন্দ্র!',
        [
          `$${2 * A}x ${signConst(-2 * A * h)} = 0 \\Rightarrow x = ${h}$`,
          `$${2 * B}y ${signConst(-2 * B * k)} = 0 \\Rightarrow y = ${k} \\therefore (${h}, ${k})$`,
        ],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-point-find-e',
    label: 'বিন্দুগামী উপবৃত্তে অজানা হর ও e',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\frac{x^2}{p} + \\frac{y^2}{25} = 1', pt: '(6, 4)', pVal: 100, ans: '$\\frac{\\sqrt{3}}{2}$', d1: '$\\frac{1}{2}$', d2: '$\\frac{3}{4}$', d3: '$\\sqrt{3}$' },
        { eq: '\\frac{x^2}{25} + \\frac{y^2}{m} = 1', pt: '(4, 6)', pVal: 100, ans: '$\\frac{\\sqrt{3}}{2}$', d1: '$\\frac{2}{\\sqrt{3}}$', d2: '$\\frac{3}{5}$', d3: '$\\sqrt{2}$' },
        { eq: '4x^2 + py^2 = 80', pt: '(0, 4)', pVal: 5, ans: '$\\frac{1}{\\sqrt{5}}$', d1: '$\\sqrt{5}$', d2: '$\\frac{2}{3}$', d3: '$\\frac{1}{\\sqrt{3}}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        45, 'ellipse-point-find-e', 'বিন্দু বসিয়ে e নির্ণয়', 0,
        `$${c.eq}$ উপবৃত্তটি $${c.pt}$ বিন্দুগামী হলে এর উৎকেন্দ্রিকতা কত?`,
        c.ans, [c.d1, c.d2, c.d3],
        'বিন্দু বসিয়ে হর বের করে $e = \\sqrt{1 - \\frac{S^2}{L^2}}$',
        `বিন্দুটি বসালেই অজানা ধ্রুবক $= ${c.pVal}$, তারপর বড়-ছোট হ্যাকে $e$!`,
        [`$${c.pt}$ বসিয়ে অজানা মান $= ${c.pVal}$`, `$e = \\sqrt{1 - \\frac{S^2}{L^2}} = ${c.ans.replace(/\$/g, '')}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-half-condition-e',
    label: 'শর্ত-ভিত্তিক e = 1/√2 ট্রিক',
    generate: (stage, rng = Math.random) => {
      const variants = [
        { q: 'একটি উপবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য বৃহদাক্ষের অর্ধেক হলে উৎকেন্দ্রিকতা কত?', eq: '\\frac{2b^2}{a} = a \\Rightarrow \\frac{b^2}{a^2} = \\frac{1}{2}' },
        { q: 'কোনো উপবৃত্তের ক্ষুদ্র অক্ষের দৈর্ঘ্য ফোকাসদ্বয়ের মধ্যবর্তী দূরত্বের সমান হলে উৎকেন্দ্রিকতা কত?', eq: '2b = 2ae \\Rightarrow 1-e^2 = e^2 \\Rightarrow 2e^2 = 1' },
        { q: 'একটি উপবৃত্তের ক্ষুদ্র অক্ষের অর্ধেক কেন্দ্র ও উপকেন্দ্রের দূরত্বের সমান হলে উৎকেন্দ্রিকতা কত?', eq: 'b = ae \\Rightarrow 1-e^2 = e^2 \\Rightarrow 2e^2 = 1' },
      ];
      const v = pick(variants, rng);
      return buildSmartQuestion(
        45, 'ellipse-half-condition-e', 'অর্ধেক/সমান শর্তে e=1/√2', 2,
        v.q,
        '$\\frac{1}{\\sqrt{2}}$', ['$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{3}}$', '$\\frac{\\sqrt{3}}{2}$'],
        '$\\frac{b^2}{a^2} = \\frac{1}{2} \\Rightarrow e = \\frac{1}{\\sqrt{2}}$',
        'উপবৃত্তের এই তিন সুপার-কমন শর্তের প্রতিটিরই উত্তর $\\frac{1}{\\sqrt{2}}$!',
        [`$${v.eq}$`, `$e = \\frac{1}{\\sqrt{2}}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-axes-lengths',
    label: 'বৃহৎ ও ক্ষুদ্র অক্ষের দৈর্ঘ্য (2L, 2S)',
    generate: (stage, rng = Math.random) => {
      const L = pick([3, 4, 5, 6], rng);
      const S = pick([1, 2, 3], rng);
      const Lval = Math.max(L, S + 1);
      const Sval = Math.min(S, Lval - 1);
      const ans = `$${2 * Lval}$ এবং $${2 * Sval}$`;
      const swap = rng() < 0.5;
      const eq = swap
        ? `\\frac{x^2}{${Sval * Sval}} + \\frac{y^2}{${Lval * Lval}} = 1`
        : `\\frac{x^2}{${Lval * Lval}} + \\frac{y^2}{${Sval * Sval}} = 1`;
      return buildSmartQuestion(
        45, 'ellipse-axes-lengths', 'বৃহৎ ও ক্ষুদ্র অক্ষ (2L,2S)', 1,
        `$${eq}$ উপবৃত্তটির বৃহৎ ও ক্ষুদ্র অক্ষের দৈর্ঘ্য যথাক্রমে কত?`,
        ans,
        [`$${Lval}$ এবং $${Sval}$`, `$${2 * Sval}$ এবং $${2 * Lval}$`, `$${Lval * Lval}$ এবং $${Sval * Sval}$`],
        'বৃহৎ অক্ষ $= 2L$, ক্ষুদ্র অক্ষ $= 2S$',
        'হরের বর্গমূল নিয়ে ২ গুণ করলেই বৃহৎ ও ক্ষুদ্র অক্ষের দৈর্ঘ্য!',
        [`$L = ${Lval},\\; S = ${Sval}$`, `বৃহৎ অক্ষ $= 2L = ${2 * Lval}$, ক্ষুদ্র অক্ষ $= 2S = ${2 * Sval}$`],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 46 SMART PATTERNS: উপবৃত্ত ২ — ফোকাস, নিয়ামক ও স্পর্শক (6 patterns)
// =========================================================================
const T46_SMART: SmartPatternDef[] = [
  {
    id: 'ellipse-foci-coords',
    label: 'উপকেন্দ্র ±√(L²-S²) (বড় অক্ষে)',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { L2: 169, S2: 144, c: 5 },
        { L2: 25, S2: 16, c: 3 },
        { L2: 25, S2: 9, c: 4 },
        { L2: 100, S2: 64, c: 6 },
        { L2: 169, S2: 25, c: 12 },
      ];
      const t = pick(triples, rng);
      const yMajor = rng() < 0.5;
      const eq = yMajor
        ? `\\frac{x^2}{${t.S2}} + \\frac{y^2}{${t.L2}} = 1`
        : `\\frac{x^2}{${t.L2}} + \\frac{y^2}{${t.S2}} = 1`;
      const ans = yMajor ? `$(0, \\pm ${t.c})$` : `$(\\pm ${t.c}, 0)$`;
      const wrongAxis = yMajor ? `$(\\pm ${t.c}, 0)$` : `$(0, \\pm ${t.c})$`;
      const L = Math.round(Math.sqrt(t.L2));
      return buildSmartQuestion(
        46, 'ellipse-foci-coords', 'বড় অক্ষে উপকেন্দ্র হ্যাক', 0,
        `$${eq}$ উপবৃত্তের উপকেন্দ্রদ্বয়ের স্থানাঙ্ক কোনটি?`,
        ans,
        [wrongAxis, yMajor ? `$(0, \\pm ${L})$` : `$(\\pm ${L}, 0)$`, `$(0, \\pm ${t.c * 2})$`],
        '$c = \\sqrt{L^2 - S^2}$ (বড় হরের অক্ষে)',
        `${yMajor ? '$y^2$-এর হর বড়' : '$x^2$-এর হর বড়'} হওয়ায় উপকেন্দ্র ${yMajor ? '$y$-অক্ষে' : '$x$-অক্ষে'}!`,
        [`$c = \\sqrt{${t.L2} - ${t.S2}} = ${t.c}$`, `বড় হরের অক্ষে বসালে ${ans}`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-foci-distance',
    label: 'ফোকাসদ্বয়ের দূরত্ব 2√(L²-S²)',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { a2: 9, b2: 4, diff: 5 },
        { a2: 9, b2: 5, diff: 4 },
        { a2: 4, b2: 3, diff: 1 },
        { a2: 16, b2: 7, diff: 9 },
        { a2: 25, b2: 9, diff: 16 },
      ];
      const c = pick(pairs, rng);
      const ans = `$${fmtRadical(4 * c.diff)}$`;
      return buildSmartQuestion(
        46, 'ellipse-foci-distance', 'ফোকাস দূরত্ব 2√(L²-S²)', 0,
        `$\\frac{x^2}{${c.a2}} + \\frac{y^2}{${c.b2}} = 1$ উপবৃত্তের উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?`,
        ans,
        [`$${fmtRadical(c.diff)}$`, `$${fmtRadical(4 * (c.a2 + c.b2))}$`, `$${2 * c.diff}$`],
        'ফোকাস দূরত্ব $= 2\\sqrt{L^2 - S^2}$',
        '$e$ না বের করেই সরাসরি $2\\sqrt{\\text{বড় হর} - \\text{ছোট হর}}$!',
        [`$2\\sqrt{${c.a2} - ${c.b2}} = 2\\sqrt{${c.diff}} = ${fmtRadical(4 * c.diff)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-directrix-dist',
    label: 'নিয়ামকদ্বয়ের দূরত্ব 2L²/√(L²-S²)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { L2: 25, S2: 9, c: 4 },
        { L2: 30, S2: 14, c: 4 },
        { L2: 25, S2: 16, c: 3 },
        { L2: 100, S2: 64, c: 6 },
        { L2: 36, S2: 27, c: 3 },
      ];
      const p = pick(cases, rng);
      const ans = `$${fmtFrac(2 * p.L2, p.c)}$`;
      return buildSmartQuestion(
        46, 'ellipse-directrix-dist', 'নিয়ামক দূরত্ব হ্যাক', 1,
        `$\\frac{x^2}{${p.L2}} + \\frac{y^2}{${p.S2}} = 1$ উপবৃত্তের নিয়ামকদ্বয়ের মধ্যবর্তী দূরত্ব কত?`,
        ans,
        [`$${fmtFrac(p.L2, p.c)}$`, `$${2 * p.c}$`, `$${fmtFrac(2 * p.S2, p.c)}$`],
        '$d_{\\text{নিয়ামক}} = \\frac{2L^2}{\\sqrt{L^2 - S^2}}$',
        '$e$ ছাড়াই উপরে $2\\times$বড় হর, নিচে $\\sqrt{\\text{বড়}-\\text{ছোট}}$!',
        [`$\\sqrt{${p.L2}-${p.S2}} = ${p.c}$`, `দূরত্ব $= \\frac{2\\times ${p.L2}}{${p.c}} = ${fmtFrac(2 * p.L2, p.c)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-tangent-c',
    label: 'স্পর্শক c = ±√(a²m²+b²)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a2: 36, b2: 25, m: 2, cSq: 169 },
        { a2: 16, b2: 9, m: 1, cSq: 25 },
        { a2: 4, b2: 3, m: 2, cSq: 19 },
        { a2: 9, b2: 7, m: 1, cSq: 16 },
        { a2: 9, b2: 13, m: 2, cSq: 49 },
      ];
      const p = pick(cases, rng);
      const rad = fmtRadical(p.cSq);
      const ans = `$\\pm ${rad}$`;
      return buildSmartQuestion(
        46, 'ellipse-tangent-c', 'উপবৃত্ত স্পর্শক c²=a²m²+b²', 2,
        `$y = ${p.m === 1 ? '' : p.m}x + c$ রেখাটি $\\frac{x^2}{${p.a2}} + \\frac{y^2}{${p.b2}} = 1$ উপবৃত্তের স্পর্শক হলে $c$-এর মান কত?`,
        ans,
        [`$\\pm ${p.cSq}$`, `$${rad}$`, `$\\pm ${fmtRadical(Math.abs(p.a2 * p.m * p.m - p.b2) || 1)}$`],
        '$c = \\pm\\sqrt{a^2 m^2 + b^2}$',
        'স্পর্শকে $a^2$ হলো $x^2$-এর হর আর $b^2$ হলো $y^2$-এর হর!',
        [`$c^2 = ${p.a2}(${p.m})^2 + ${p.b2} = ${p.cSq} \\Rightarrow c = \\pm ${rad}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-tangent-k',
    label: 'স্পর্শক থেকে অজানা k নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k: 4, b2: 9, c: 5 },
        { k: 3, b2: 16, c: 5 },
        { k: 5, b2: 144, c: 13 },
        { k: 6, b2: 64, c: 10 },
      ];
      const p = pick(cases, rng);
      const ans = `$${p.k}$`;
      return buildSmartQuestion(
        46, 'ellipse-tangent-k', 'স্পর্শকে অজানা k হ্যাক', 2,
        `$k > 0$-এর কোন মানের জন্য $x - y = ${p.c}$ রেখাটি $\\frac{x^2}{k^2} + \\frac{y^2}{${p.b2}} = 1$ উপবৃত্তকে স্পর্শ করবে?`,
        ans,
        [`$${p.k * p.k}$`, `$${p.c}$`, `$${Math.round(Math.sqrt(p.b2))}$`],
        '$c^2 = a^2 m^2 + b^2$',
        '$m=1$ হওয়ায় $k^2 = c^2 - b^2$ বসিয়েই ৩ সেকেন্ডে $k$!',
        [`$y = x - ${p.c} \\Rightarrow m=1,\\; c=-${p.c}$`, `$k^2 = ${p.c * p.c} - ${p.b2} = ${p.k * p.k} \\Rightarrow k = ${p.k}$`],
        rng, stage
      );
    },
  },
  {
    id: 'ellipse-eq-from-focus-e',
    label: 'উপকেন্দ্র ও e থেকে উপবৃত্ত সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { yMajor: true, c: 4, eNum: 4, eDen: 5, L2: 25, S2: 9 },
        { yMajor: false, c: 3, eNum: 3, eDen: 5, L2: 25, S2: 16 },
        { yMajor: true, c: 5, eNum: 5, eDen: 13, L2: 169, S2: 144 },
        { yMajor: false, c: 6, eNum: 3, eDen: 5, L2: 100, S2: 64 },
      ];
      const p = pick(cases, rng);
      const focusStr = p.yMajor ? `(0, \\pm ${p.c})` : `(\\pm ${p.c}, 0)`;
      const ans = p.yMajor
        ? `$\\frac{x^2}{${p.S2}} + \\frac{y^2}{${p.L2}} = 1$`
        : `$\\frac{x^2}{${p.L2}} + \\frac{y^2}{${p.S2}} = 1$`;
      const swapped = p.yMajor
        ? `$\\frac{x^2}{${p.L2}} + \\frac{y^2}{${p.S2}} = 1$`
        : `$\\frac{x^2}{${p.S2}} + \\frac{y^2}{${p.L2}} = 1$`;
      return buildSmartQuestion(
        46, 'ellipse-eq-from-focus-e', 'ফোকাস ও e থেকে সমীকরণ', 0,
        `উপকেন্দ্র $${focusStr}$ এবং উৎকেন্দ্রিকতা $\\frac{${p.eNum}}{${p.eDen}}$ বিশিষ্ট উপবৃত্তের সমীকরণ কোনটি?`,
        ans,
        [
          swapped,
          `$\\frac{x^2}{${p.L2}} - \\frac{y^2}{${p.S2}} = 1$`,
          `$\\frac{x^2}{${p.S2}} + \\frac{y^2}{${p.c * p.c}} = 1$`,
        ],
        '$Le = c,\\; S^2 = L^2 - c^2$',
        `উপকেন্দ্র যে অক্ষে, বড় হর $L^2 = ${p.L2}$ ঠিক সেই অক্ষে বসবে!`,
        [`$L = \\frac{${p.c}}{${p.eNum}/${p.eDen}} = ${Math.round(Math.sqrt(p.L2))}$`, `$S^2 = ${p.L2} - ${p.c * p.c} = ${p.S2} \\therefore$ ${ans}`],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 47 SMART PATTERNS: অধিবৃত্ত — (P,M) ও 1→0 অসীমতট (6 patterns)
// =========================================================================
const T47_SMART: SmartPatternDef[] = [
  {
    id: 'hyper-e-pm-hack',
    label: 'প্লাস-মাইনাস (P,M) হ্যাকে e',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\frac{x^2}{9} - \\frac{y^2}{7} = 1', P2: 9, M2: 7, ans: '$\\frac{4}{3}$', d1: '$\\frac{3}{4}$', d2: '$\\frac{9}{7}$', d3: '$\\frac{7}{9}$' },
        { eq: '9y^2 - 16x^2 = 144', P2: 16, M2: 9, ans: '$\\frac{5}{4}$', d1: '$\\frac{5}{3}$', d2: '$\\frac{4}{5}$', d3: '$\\frac{3}{5}$' },
        { eq: '9x^2 - 4y^2 + 36 = 0', P2: 9, M2: 4, ans: '$\\frac{\\sqrt{13}}{3}$', d1: '$\\frac{\\sqrt{13}}{2}$', d2: '$\\frac{3}{\\sqrt{13}}$', d3: '$\\frac{2}{3}$' },
        { eq: '4x^2 - y^2 = 20', P2: 5, M2: 20, ans: '$\\sqrt{5}$', d1: '$\\frac{\\sqrt{5}}{2}$', d2: '$\\sqrt{6}$', d3: '$2$' },
        { eq: 'x^2 - 4y^2 = 4', P2: 4, M2: 1, ans: '$\\frac{\\sqrt{5}}{2}$', d1: '$\\frac{3}{2}$', d2: '$\\sqrt{\\frac{5}{2}}$', d3: '$\\frac{\\sqrt{3}}{2}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        47, 'hyper-e-pm-hack', 'প্লাস-মাইনাস (P,M) e হ্যাক', 0,
        `$${c.eq}$ অধিবৃত্তের উৎকেন্দ্রিকতা কত?`,
        c.ans, [c.d1, c.d2, c.d3],
        '$e = \\sqrt{1 + \\frac{M^2}{P^2}} > 1$',
        'ডানে $+1$ রেখে প্লাস পদের হর $P^2$ নিচে ও মাইনাস হর $M^2$ উপরে!',
        [`প্লাস হর $P^2=${c.P2}$, মাইনাস হর $M^2=${c.M2}$`, `$e = \\sqrt{1 + \\frac{${c.M2}}{${c.P2}}} = ${c.ans.replace(/\$/g, '')}$`],
        rng, stage
      );
    },
  },
  {
    id: 'hyper-ll-pm-hack',
    label: 'অধিবৃত্তের LL = 2M²/P হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\frac{x^2}{9} - \\frac{y^2}{36} = 1', P: 3, M2: 36 },
        { eq: '\\frac{x^2}{144} - \\frac{y^2}{25} = 1', P: 12, M2: 25 },
        { eq: 'y^2 - \\frac{x^2}{2} = 1', P: 1, M2: 2 },
        { eq: '\\frac{y^2}{16} - \\frac{x^2}{9} = 1', P: 4, M2: 9 },
        { eq: '\\frac{x^2}{25} - \\frac{y^2}{16} = 1', P: 5, M2: 16 },
      ];
      const c = pick(cases, rng);
      const ans = `$${fmtFrac(2 * c.M2, c.P)}$`;
      return buildSmartQuestion(
        47, 'hyper-ll-pm-hack', 'অধিবৃত্ত LL = 2M²/P', 0,
        `$${c.eq}$ অধিবৃত্তের উপকেন্দ্রিক লম্বের দৈর্ঘ্য কত?`,
        ans,
        [
          `$${fmtFrac(c.M2, c.P)}$`,
          `$${fmtFrac(2 * c.P * c.P, Math.max(1, Math.round(Math.sqrt(c.M2))))}$`,
          `$${fmtFrac(c.P, 2 * c.M2)}$`,
        ],
        '$LL = \\frac{2 \\times \\text{মাইনাস হর}}{\\sqrt{\\text{প্লাস হর}}} = \\frac{2M^2}{P}$',
        'বড়-ছোট নয়—মাইনাস পদের হরের দ্বিগুণকে প্লাস হরের রুট দিয়ে ভাগ!',
        [`$P = ${c.P},\\; M^2 = ${c.M2} \\Rightarrow LL = \\frac{2\\times ${c.M2}}{${c.P}} = ${fmtFrac(2 * c.M2, c.P)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'hyper-directrix-pm',
    label: 'প্লাস অক্ষে নিয়ামক P²/√(P²+M²)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\frac{x^2}{16} - \\frac{y^2}{9} = 1', axis: 'x', P2: 16, c: 5, ans: '$5x = \\pm 16$', d1: '$5x = \\pm 9$', d2: '$5y = \\pm 16$', d3: '$x = \\pm 16$' },
        { eq: '4y^2 - 5x^2 = 20', axis: 'y', P2: 5, c: 3, ans: '$3y = \\pm 5$', d1: '$3x = \\pm 5$', d2: '$3y = \\pm 4$', d3: '$5y = \\pm 3$' },
        { eq: '\\frac{x^2}{144} - \\frac{y^2}{25} = 1', axis: 'x', P2: 144, c: 13, ans: '$13x = \\pm 144$', d1: '$13y = \\pm 144$', d2: '$13x = \\pm 25$', d3: '$12x = \\pm 13$' },
        { eq: '\\frac{y^2}{9} - \\frac{x^2}{16} = 1', axis: 'y', P2: 9, c: 5, ans: '$5y = \\pm 9$', d1: '$5x = \\pm 9$', d2: '$5y = \\pm 16$', d3: '$3y = \\pm 5$' },
      ];
      const p = pick(cases, rng);
      return buildSmartQuestion(
        47, 'hyper-directrix-pm', 'অধিবৃত্ত নিয়ামক হ্যাক', 1,
        `$${p.eq}$ অধিবৃত্তের নিয়ামক রেখার সমীকরণ কোনটি?`,
        p.ans, [p.d1, p.d2, p.d3],
        'প্লাস চলক $= \\pm \\frac{P^2}{\\sqrt{P^2 + M^2}}$',
        `প্লাস চিহ্ন $${p.axis}^2$-এর সামনে, তাই নিয়ামক $${p.axis} = \\pm\\frac{${p.P2}}{${p.c}}$!`,
        [`$P^2 = ${p.P2},\\; \\sqrt{P^2+M^2} = ${p.c}$`, `$${p.axis} = \\pm\\frac{${p.P2}}{${p.c}} \\Rightarrow$ ${p.ans}`],
        rng, stage
      );
    },
  },
  {
    id: 'hyper-asymptote-1-to-0',
    label: '১-সেকেন্ড (1→0) অসীমতট হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\frac{y^2}{36} - \\frac{x^2}{4} = 1', ans: '$y = \\pm 3x$', d1: '$y = \\pm \\frac{1}{3}x$', d2: '$y = \\pm 6x$', d3: '$y = \\pm 9x$' },
        { eq: '\\frac{x^2}{16} - \\frac{y^2}{9} = 1', ans: '$y = \\pm \\frac{3}{4}x$', d1: '$y = \\pm \\frac{4}{3}x$', d2: '$y = \\pm \\frac{9}{16}x$', d3: '$y = \\pm 3x$' },
        { eq: '\\frac{x^2}{4} - \\frac{y^2}{16} = 1', ans: '$y = \\pm 2x$', d1: '$y = \\pm \\frac{1}{2}x$', d2: '$y = \\pm 4x$', d3: '$y = \\pm 8x$' },
        { eq: '\\frac{y^2}{25} - \\frac{x^2}{9} = 1', ans: '$y = \\pm \\frac{5}{3}x$', d1: '$y = \\pm \\frac{3}{5}x$', d2: '$y = \\pm 5x$', d3: '$y = \\pm \\frac{25}{9}x$' },
      ];
      const p = pick(cases, rng);
      return buildSmartQuestion(
        47, 'hyper-asymptote-1-to-0', '1→0 অসীমতট হ্যাক', 2,
        `$${p.eq}$ অধিবৃত্তের অসীমতটদ্বয়ের সমীকরণ কোনটি?`,
        p.ans, [p.d1, p.d2, p.d3],
        'ডানপাশে $1 \\to 0$ বসিয়ে রুট নাও',
        'কোনো সূত্র ছাড়াই সমীকরণের $1$-কে $0$ বসালেই ১ সেকেন্ডে অসীমতট!',
        [`$${p.eq.replace('= 1', '= 0')} \\Rightarrow$ ${p.ans}`],
        rng, stage
      );
    },
  },
  {
    id: 'hyper-vertices-shifted',
    label: 'শীর্ষ (প্লাস অক্ষে ±P) ও অসীমতট ছেদ',
    generate: (stage, rng = Math.random) => {
      const h = pick([-2, 1, 2, 3], rng);
      const k = pick([-1, 0, 1, 2], rng);
      const P = pick([3, 4, 5], rng);
      const M = pick([2, 3, 4], rng);
      const eq = `\\frac{(x ${signConst(-h)})^2}{${P * P}} - \\frac{(y ${signConst(-k)})^2}{${M * M}} = 1`;
      const ans = `$(${h + P}, ${k})$ এবং $(${h - P}, ${k})$`;
      return buildSmartQuestion(
        47, 'hyper-vertices-shifted', 'শিফটেড অধিবৃত্তের শীর্ষ', 1,
        `$${eq}$ অধিবৃত্তের শীর্ষবিন্দুদ্বয়ের স্থানাঙ্ক কত?`,
        ans,
        [
          `$(${h}, ${k + P})$ এবং $(${h}, ${k - P})$`,
          `$(${h + M}, ${k})$ এবং $(${h - M}, ${k})$`,
          `$(${h + P}, ${k + M})$ এবং $(${h - P}, ${k - M})$`,
        ],
        'শীর্ষ $= (h \\pm P, k)$ (প্লাস অক্ষে $\\pm P$)',
        'কেন্দ্র $(h,k)$ থেকে প্লাস চলক $x$-এ $\\pm P$ সরে গেলেই শীর্ষবিন্দুদ্বয়!',
        [`কেন্দ্র $(${h}, ${k}),\\; P=${P}$`, `শীর্ষ: $(${h}\\pm ${P}, ${k}) = (${h + P}, ${k}), (${h - P}, ${k})$`],
        rng, stage
      );
    },
  },
  {
    id: 'hyper-rect-foci-and-xy',
    label: 'আয়তাকার অধিবৃত্ত ও xy=c স্পর্শক',
    generate: (stage, rng = Math.random) => {
      if (rng() < 0.5) {
        const a2 = pick([8, 18, 32, 50], rng);
        const dist = Math.round(2 * Math.sqrt(2 * a2));
        return buildSmartQuestion(
          47, 'hyper-rect-foci-and-xy', 'আয়তাকার ফোকাস দূরত্ব', 0,
          `$x^2 - y^2 = ${a2}$ অধিবৃত্তের উপকেন্দ্রদ্বয়ের মধ্যবর্তী দূরত্ব কত?`,
          `$${dist}$`, [`$${dist / 2}$`, `$${dist}\\sqrt{2}$`, `$${a2}$`],
          'ফোকাস দূরত্ব $= 2\\sqrt{P^2 + M^2} = 2\\sqrt{2a^2}$',
          '$P^2 = M^2$ হওয়ায় $2\\sqrt{2\\times a^2}$ বসালেই ৩ সেকেন্ডে উত্তর!',
          [`$2\\sqrt{${a2} + ${a2}} = 2\\sqrt{${2 * a2}} = ${dist}$`],
          rng, stage
        );
      }
      const m = pick([2, 3, 4], rng);
      const c = pick([1, 2], rng);
      // y = k - m*x touches xy = c => m*x^2 - k*x + c = 0 => k^2 = 4*m*c
      const kSq = 4 * m * c;
      const ans = `$\\pm ${fmtRadical(kSq)}$`;
      return buildSmartQuestion(
        47, 'hyper-rect-foci-and-xy', 'xy=c স্পর্শক হ্যাক', 2,
        `$y = k - ${m}x$ সরলরেখাটি $xy = ${c}$ অধিবৃত্তকে স্পর্শ করলে $k$-এর মান কত?`,
        ans,
        [`$\\pm ${fmtRadical(m * c)}$`, `$\\pm ${kSq}$`, `$${fmtRadical(kSq)}$`],
        '$k^2 = 4mc$',
        '$mx^2 - kx + c = 0$-এর নিশ্চায়ক $0 \\Rightarrow k = \\pm\\sqrt{4mc}$!',
        [`$x(k - ${m}x) = ${c} \\Rightarrow ${m}x^2 - kx + ${c} = 0$`, `$k^2 = 4(${m})(${c}) = ${kSq} \\Rightarrow k = \\pm ${fmtRadical(kSq)}$`],
        rng, stage
      );
    },
  },
];

// =========================================================================
// TYPE 48 SMART PATTERNS: কণিকের ক্ষেত্রফল হ্যাক (6 patterns)
// =========================================================================
const T48_SMART: SmartPatternDef[] = [
  {
    id: 'area-ellipse-standard',
    label: 'উপবৃত্তের ক্ষেত্রফল πab',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const b = pick([1, 2, 3, 4, 5], rng);
      const bAdj = b === a ? a + 1 : b;
      const prod = a * bAdj;
      const ans = `$${prod}\\pi$`;
      return buildSmartQuestion(
        48, 'area-ellipse-standard', 'উপবৃত্ত ক্ষেত্রফল πab', 0,
        `$\\frac{x^2}{${a * a}} + \\frac{y^2}{${bAdj * bAdj}} = 1$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?`,
        ans,
        [`$${2 * prod}\\pi$`, `$${prod}$`, `$${a * a + bAdj * bAdj}\\pi$`],
        '$A = \\pi ab$',
        'হর দুটোর বর্গমূল গুণ করে পাশে $\\pi$ বসালেই ২ সেকেন্ডে ক্ষেত্রফল!',
        [`$a = ${a},\\; b = ${bAdj} \\Rightarrow A = \\pi(${a})(${bAdj}) = ${prod}\\pi$`],
        rng, stage
      );
    },
  },
  {
    id: 'area-ellipse-px2-qy2',
    label: 'px²+qy²=k ক্ষেত্রফল πk/√(pq)',
    generate: (stage, rng = Math.random) => {
      const pRoot = pick([2, 3, 4, 5], rng);
      const qRoot = pick([3, 4, 5, 6], rng);
      const qAdj = qRoot === pRoot ? pRoot + 1 : qRoot;
      const p = pRoot * pRoot;
      const q = qAdj * qAdj;
      const k = p * q;
      const prod = pRoot * qAdj;
      const ans = `$${prod}\\pi$`;
      return buildSmartQuestion(
        48, 'area-ellipse-px2-qy2', 'px²+qy²=k ক্ষেত্রফল হ্যাক', 0,
        `$${p}x^2 + ${q}y^2 = ${k}$ উপবৃত্তের ক্ষেত্রফল কত বর্গ একক?`,
        ans,
        [`$${2 * prod}\\pi$`, `$${prod}$`, `$${p + q}\\pi$`],
        '$px^2 + qy^2 = pq \\Rightarrow A = \\pi\\sqrt{pq}$',
        'ডানপাশ $pq$ থাকলে সরাসরি $\\sqrt{p}\\times\\sqrt{q}\\times\\pi$!',
        [`$a=${qAdj},\\; b=${pRoot} \\Rightarrow A = \\pi\\cdot ${qAdj}\\cdot ${pRoot} = ${prod}\\pi$`],
        rng, stage
      );
    },
  },
  {
    id: 'area-ellipse-rhombus',
    label: 'অক্ষ-ছেদ রম্বস ABCD = 2ab',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([3, 4, 5, 6], rng);
      const bAdj = b === a ? a + 1 : b;
      const ans = `$${2 * a * bAdj}$`;
      return buildSmartQuestion(
        48, 'area-ellipse-rhombus', 'রম্বস ABCD = 2ab হ্যাক', 0,
        `$\\frac{x^2}{${a * a}} + \\frac{y^2}{${bAdj * bAdj}} = 1$ উপবৃত্তটি অক্ষদ্বয়কে $A, B, C, D$ বিন্দুতে ছেদ করলে $ABCD$ চতুর্ভুজের ক্ষেত্রফল কত?`,
        ans,
        [`$${a * bAdj}$`, `$${4 * a * bAdj}$`, `$${a * bAdj}\\pi$`],
        'রম্বসের ক্ষেত্রফল $= \\frac{1}{2}(2a)(2b) = 2ab$',
        'রম্বসে $\\pi$ থাকে না—সরাসরি $2ab$ বসালেই ৩ সেকেন্ডে উত্তর!',
        [`$a=${a},\\; b=${bAdj} \\Rightarrow$ ক্ষেত্রফল $= 2(${a})(${bAdj}) = ${2 * a * bAdj}$`],
        rng, stage
      );
    },
  },
  {
    id: 'area-parabola-line',
    label: 'পরাবৃত্ত ও সরলরেখা 8a²/(3m³)',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2, 3], rng);
      const m = pick([1, 2], rng);
      const ans = `$${fmtFrac(8 * a * a, 3 * m * m * m)}$`;
      return buildSmartQuestion(
        48, 'area-parabola-line', 'পরাবৃত্ত-রেখা 8a²/3m³', 1,
        `$y^2 = ${4 * a}x$ পরাবৃত্ত এবং $y = ${m === 1 ? '' : m}x$ সরলরেখা দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?`,
        ans,
        [
          `$${fmtFrac(4 * a * a, 3 * m * m * m)}$`,
          `$${fmtFrac(8 * a * a, m * m * m)}$`,
          `$${fmtFrac(16 * a * a, 3 * m * m * m)}$`,
        ],
        '$A = \\frac{8a^2}{3m^3}$',
        'যোগজীকরণ ছাড়াই $a$ ও $m$ বসিয়ে $\\frac{8a^2}{3m^3}$!',
        [`$a=${a},\\; m=${m} \\Rightarrow A = \\frac{8(${a * a})}{3(${m * m * m})} = ${fmtFrac(8 * a * a, 3 * m * m * m)}$`],
        rng, stage
      );
    },
  },
  {
    id: 'area-parabola-triangle-apq',
    label: 'শীর্ষ-লম্ব ত্রিভুজ ΔAPQ = 2a²',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const ans = `$${2 * a * a}$`;
      return buildSmartQuestion(
        48, 'area-parabola-triangle-apq', 'ত্রিভুজ ΔAPQ = 2a² হ্যাক', 2,
        `$y^2 = ${4 * a}x$ পরাবৃত্তের শীর্ষ $A$ এবং উপকেন্দ্রিক লম্বের প্রান্তবিন্দু $P, Q$ হলে $\\triangle APQ$-এর ক্ষেত্রফল কত?`,
        ans,
        [`$${a * a}$`, `$${4 * a * a}$`, `$${8 * a}$`],
        '$\\triangle APQ = \\frac{1}{2}(4a)(a) = 2a^2$',
        'ভূমি = উপকেন্দ্রিক লম্ব $4a$, উচ্চতা = $a \\Rightarrow$ ক্ষেত্রফল $2a^2$!',
        [`$4a = ${4 * a} \\Rightarrow a = ${a}$`, `$\\triangle APQ = 2(${a})^2 = ${2 * a * a}$`],
        rng, stage
      );
    },
  },
  {
    id: 'area-parametric-ellipse',
    label: 'প্যারামিতিক উপবৃত্ত ক্ষেত্রফল',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { xEq: 'x = 2\\cos\\phi + 1', yEq: '2y = \\sin\\phi + 2', a: 2, bNum: 1, bDen: 2, ans: '$\\pi$', d1: '$2\\pi$', d2: '$\\frac{\\pi}{2}$', d3: '$4\\pi$' },
        { xEq: 'x = 3\\cos\\phi - 2', yEq: 'y = 4\\sin\\phi + 5', a: 3, bNum: 4, bDen: 1, ans: '$12\\pi$', d1: '$6\\pi$', d2: '$24\\pi$', d3: '$7\\pi$' },
        { xEq: '2x = 6\\cos\\phi + 4', yEq: 'y = 5\\sin\\phi - 1', a: 3, bNum: 5, bDen: 1, ans: '$15\\pi$', d1: '$30\\pi$', d2: '$10\\pi$', d3: '$8\\pi$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        48, 'area-parametric-ellipse', 'প্যারামিতিক ক্ষেত্রফল πab', 2,
        `$${c.xEq},\\; ${c.yEq}$ উপবৃত্তটির ক্ষেত্রফল কত বর্গ একক?`,
        c.ans, [c.d1, c.d2, c.d3],
        '$x=a\\cos\\phi+h,\\; y=b\\sin\\phi+k \\Rightarrow A = \\pi ab$',
        'কেন্দ্রের শিফট $(h,k)$ বাদ দিয়ে শুধু $\\cos\\phi, \\sin\\phi$-র সহগ গুণ করো!',
        [`$a = ${c.a},\\; b = ${fmtFrac(c.bNum, c.bDen)}$`, `$A = \\pi ab = ${c.ans.replace(/\$/g, '')}$`],
        rng, stage
      );
    },
  },
];

export const CH06_CONICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  41: T41_SMART,
  42: T42_SMART,
  43: T43_SMART,
  44: T44_SMART,
  45: T45_SMART,
  46: T46_SMART,
  47: T47_SMART,
  48: T48_SMART,
};
