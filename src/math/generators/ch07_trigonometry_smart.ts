import type { GeneratedQuestion, SmartPatternDef, SmartStage } from '../types';

function pick<T>(arr: readonly T[], rng: () => number = Math.random): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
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
    explanation: {
      formulaUsed,
      whyThisValue,
      steps,
    },
    patternId,
    patternLabel,
  };
}

// ============================================================================
// TYPE 8: বড় কোণ, চতুর্ভাগ (ASTC) ও পূরক কোণ শর্টকাট (6 Patterns)
// ============================================================================
const T8_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t8-p1',
    patternLabel: 'বড় ও ঋণাত্মক কোণের মান',
    generate: (rng, stage) => {
      const cases = [
        { expr: '\\tan(-1590^\\circ)', ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$-\\frac{1}{\\sqrt{3}}$', '$\\sqrt{3}$', '$-\\sqrt{3}$', '$1$'], s1: '$-\\tan(4\\times 360^\\circ + 150^\\circ) = -\\tan 150^\\circ$', s2: '$-(-\\tan 30^\\circ) = \\frac{1}{\\sqrt{3}}$' },
        { expr: '\\cos(-4380^\\circ)', ans: '$\\frac{1}{2}$', w: ['$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$0$', '$\\frac{1}{\\sqrt{2}}$'], s1: '$\\cos(-4380^\\circ) = \\cos(12\\times 360^\\circ + 60^\\circ)$', s2: '$\\cos 60^\\circ = \\frac{1}{2}$' },
        { expr: '\\sin(-1110^\\circ)', ans: '$-\\frac{1}{2}$', w: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$0$'], s1: '$-\\sin(3\\times 360^\\circ + 30^\\circ) = -\\sin 30^\\circ$', s2: '$-\\frac{1}{2}$' },
        { expr: '\\cos(1500^\\circ)', ans: '$\\frac{1}{2}$', w: ['$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$1$'], s1: '$\\cos(4\\times 360^\\circ + 60^\\circ) = \\cos 60^\\circ$', s2: '$\\frac{1}{2}$' },
        { expr: '\\tan(1140^\\circ)', ans: '$\\sqrt{3}$', w: ['$-\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$-\\frac{1}{\\sqrt{3}}$', '$1$'], s1: '$\\tan(3\\times 360^\\circ + 60^\\circ) = \\tan 60^\\circ$', s2: '$\\sqrt{3}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        8,
        'm7-t8-p1',
        'বড় ও ঋণাত্মক কোণ',
        `$${c.expr}$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\theta \\to \\theta \\bmod 360^\\circ,\\; \\cos(-\\theta)=\\cos\\theta$',
        '৩৬০°-এর গুণিতক ফেলে দিয়ে ছোট কোণে নামালেই ৩ সেকেন্ডে উত্তর।',
        [c.s1, c.s2],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t8-p2',
    patternLabel: 'পূরক কোণ সমীকরণ (sin A = cos B)',
    generate: (rng, stage) => {
      const cases = [
        { a: 3, b: 10, c: 2, d: -5, x: 17 },
        { a: 4, b: 5, c: 1, d: 10, x: 15 },
        { a: 2, b: 15, c: 3, d: -5, x: 16 },
        { a: 5, b: -10, c: 1, d: 10, x: 15 },
        { a: 3, b: 6, c: 4, d: 7, x: 11 },
      ];
      const cs = pick(cases, rng);
      const bStr = cs.b >= 0 ? `+ ${cs.b}` : `- ${Math.abs(cs.b)}`;
      const dStr = cs.d >= 0 ? `+ ${cs.d}` : `- ${Math.abs(cs.d)}`;
      const left = `${cs.a}x ${bStr}`;
      const right = cs.c === 1 ? `x ${dStr}` : `${cs.c}x ${dStr}`;
      return makeSmart(
        8,
        'm7-t8-p2',
        'পূরক সমীকরণ শর্টকাট',
        `যদি $\\sin(${left}^\\circ) = \\cos(${right}^\\circ)$ হয়, তবে $x$-এর সূক্ষ্মকোণ মান কত?`,
        `$${cs.x}$`,
        [`$${cs.x + 5}$`, `$${cs.x - 4}$`, `$${cs.x + 10}$`, `$${cs.x - 6}$`],
        '$\\sin A = \\cos B \\iff A + B = 90^\\circ$',
        'দুটো কোণের যোগফল সরাসরি $90$ বসালেই ৫ সেকেন্ডে $x$ মেলে।',
        [
          `$(${left}) + (${right}) = 90$`,
          `$${cs.a + cs.c}x = ${90 - cs.b - cs.d} \\implies x = ${cs.x}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t8-p3',
    patternLabel: 'ASTC চতুর্ভাগ ও মান নির্ণয়',
    generate: (rng, stage) => {
      const cases = [
        { q: '\\sin 150^\\circ', ans: '$\\frac{1}{2}$', w: ['$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$'], quad: '২য় চতুর্ভাগে $\\sin$ ধনাত্মক', s: '$\\sin(180^\\circ - 30^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$' },
        { q: '\\cos 240^\\circ', ans: '$-\\frac{1}{2}$', w: ['$\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$0$'], quad: '৩য় চতুর্ভাগে $\\cos$ ঋণাত্মক', s: '$\\cos(180^\\circ + 60^\\circ) = -\\cos 60^\\circ = -\\frac{1}{2}$' },
        { q: '\\tan 315^\\circ', ans: '$-1$', w: ['$1$', '$\\sqrt{3}$', '$-\\sqrt{3}$', '$0$'], quad: '৪র্থ চতুর্ভাগে $\\tan$ ঋণাত্মক', s: '$\\tan(360^\\circ - 45^\\circ) = -\\tan 45^\\circ = -1$' },
        { q: '\\sin 300^\\circ', ans: '$-\\frac{\\sqrt{3}}{2}$', w: ['$\\frac{\\sqrt{3}}{2}$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$-1$'], quad: '৪র্থ চতুর্ভাগে $\\sin$ ঋণাত্মক', s: '$\\sin(360^\\circ - 60^\\circ) = -\\sin 60^\\circ = -\\frac{\\sqrt{3}}{2}$' },
        { q: '\\cos 135^\\circ', ans: '$-\\frac{1}{\\sqrt{2}}$', w: ['$\\frac{1}{\\sqrt{2}}$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$'], quad: '২য় চতুর্ভাগে $\\cos$ ঋণাত্মক', s: '$\\cos(180^\\circ - 45^\\circ) = -\\cos 45^\\circ = -\\frac{1}{\\sqrt{2}}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        8,
        'm7-t8-p3',
        'ASTC চতুর্ভাগ মান',
        `$${c.q}$ এর মান কোনটি?`,
        c.ans,
        c.w,
        'ASTC: অল–সাইন–ট্যান–কস',
        `${c.quad}, তাই আগে চিহ্ন ঠিক করে সূক্ষ্মকোণ বসাও।`,
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t8-p4',
    patternLabel: 'nπ + (-1)^n α সাধারণ মান',
    generate: (rng, stage) => {
      const cases = [
        { alpha: '\\frac{\\pi}{6}', ans: '$\\frac{1}{2}$', w: ['$\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$1$', '$-\\frac{1}{2}$'] },
        { alpha: '\\frac{\\pi}{4}', ans: '$\\frac{1}{\\sqrt{2}}$', w: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$', '$-\\frac{1}{\\sqrt{2}}$'] },
        { alpha: '\\frac{\\pi}{3}', ans: '$\\frac{\\sqrt{3}}{2}$', w: ['$\\frac{1}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$1$', '$-\\frac{\\sqrt{3}}{2}$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        8,
        'm7-t8-p4',
        '$n\\pi$ সাধারণ কোণ',
        `$n$ পূর্ণসংখ্যা হলে $\\sin\\!\\left(n\\pi + (-1)^n ${c.alpha}\\right)$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\sin(n\\pi + (-1)^n\\alpha) = \\sin\\alpha$',
        'সরাসরি $n=0$ বসালেই ২ সেকেন্ডে ধ্রুবক মানটি পাওয়া যায়।',
        [`$n=0$ বসিয়ে পাই $\\sin(${c.alpha}) = ${c.ans.replace(/\$/g, '')}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t8-p5',
    patternLabel: 'বিজোড় π/2 গুণিতক রূপান্তর',
    generate: (rng, stage) => {
      const cases = [
        { q: '\\tan\\!\\left(\\frac{3\\pi}{2} - \\frac{\\pi}{6}\\right)', ans: '$\\sqrt{3}$', w: ['$-\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$-\\frac{1}{\\sqrt{3}}$', '$1$'], s: '৩য় চতুর্ভাগে $\\tan$ ধনাত্মক ও বিজোড় $\\frac{\\pi}{2}$ তাই $\\cot\\frac{\\pi}{6} = \\sqrt{3}$' },
        { q: '\\sin\\!\\left(\\frac{3\\pi}{2} + \\frac{\\pi}{3}\\right)', ans: '$-\\frac{1}{2}$', w: ['$\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-1$'], s: '৪র্থ চতুর্ভাগে $\\sin$ ঋণাত্মক ও বিজোড় $\\frac{\\pi}{2}$ তাই $-\\cos\\frac{\\pi}{3} = -\\frac{1}{2}$' },
        { q: '\\cos\\!\\left(\\frac{3\\pi}{2} + \\frac{\\pi}{6}\\right)', ans: '$\\frac{1}{2}$', w: ['$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$0$'], s: '৪র্থ চতুর্ভাগে $\\cos$ ধনাত্মক ও বিজোড় $\\frac{\\pi}{2}$ তাই $+\\sin\\frac{\\pi}{6} = \\frac{1}{2}$' },
        { q: '\\cot\\!\\left(\\frac{3\\pi}{2} + \\frac{\\pi}{6}\\right)', ans: '$-\\frac{1}{\\sqrt{3}}$', w: ['$\\frac{1}{\\sqrt{3}}$', '$-\\sqrt{3}$', '$\\sqrt{3}$', '$-1$'], s: '৪র্থ চতুর্ভাগে $\\cot$ ঋণাত্মক তাই $-\\tan\\frac{\\pi}{6} = -\\frac{1}{\\sqrt{3}}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        8,
        'm7-t8-p5',
        '$\\frac{3\\pi}{2}\\pm\\theta$ রূপান্তর',
        `$${c.q}$ এর মান কত?`,
        c.ans,
        c.w,
        'বিজোড় $\\frac{\\pi}{2}$ গুণিতকে অনুপাত বদলায় + মূল চতুর্ভাগ চিহ্ন',
        'আগে মূল অনুপাতের চতুর্ভাগ চিহ্ন, তারপর সহ-অনুপাত বসাও।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t8-p6',
    patternLabel: 'দুই পদের বড় কোণ যোগফল',
    generate: (rng, stage) => {
      const cases = [
        { q: '\\cos 675^\\circ + \\sin(-405^\\circ)', ans: '$0$', w: ['$\\sqrt{2}$', '$-\\sqrt{2}$', '$\\frac{1}{\\sqrt{2}}$', '$1$'], s1: '$\\cos(720^\\circ-45^\\circ) = \\frac{1}{\\sqrt{2}}$', s2: '$\\sin(-360^\\circ-45^\\circ) = -\\frac{1}{\\sqrt{2}} \\implies \\text{যোগফল} = 0$' },
        { q: '\\cos 675^\\circ + \\sin(-11385^\\circ)', ans: '$\\sqrt{2}$', w: ['$-\\sqrt{2}$', '$\\frac{1}{\\sqrt{2}}$', '$0$', '$1$'], s1: '$\\cos 675^\\circ = \\frac{1}{\\sqrt{2}}$', s2: '$-\\sin(31\\times 360^\\circ+225^\\circ) = +\\frac{1}{\\sqrt{2}} \\implies \\sqrt{2}$' },
        { q: '\\sin 780^\\circ\\cos 390^\\circ - \\sin 330^\\circ\\cos(-300^\\circ)', ans: '$1$', w: ['$\\frac{1}{2}$', '$0$', '$\\sqrt{3}$', '$-1$'], s1: '$\\sin 60^\\circ\\cos 30^\\circ - (-\\frac{1}{2})(\\frac{1}{2})$', s2: '$\\frac{3}{4} + \\frac{1}{4} = 1$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        8,
        'm7-t8-p6',
        'বড় কোণের যৌগিক মান',
        `$${c.q}$ এর মান কত?`,
        c.ans,
        c.w,
        '$360^\\circ$ গুণিতক বাদ দিয়ে প্রতিটির সূক্ষ্মকোণ মান বসাও',
        'প্রতিটি বড় কোণকে $360^\\circ$-এর কাছাকাছি ভাঙলেই সরল ভগ্নাংশ আসে।',
        [c.s1, c.s2],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 9: পিথাগোরীয় অনুপাত, sec ± tan ও sin + csc = 2 ম্যাজিক (6 Patterns)
// ============================================================================
const T9_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t9-p1',
    patternLabel: 'tan θ থেকে সমমাত্রিক ভগ্নাংশ',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [[3, 4], [5, 12], [2, 3], [4, 5], [3, 5]];
      const [p, q] = pick(pairs, rng);
      const ans = `$${fmtFrac(p - q, p + q)}$`;
      const wrongs = [
        `$${fmtFrac(q - p, p + q)}$`,
        `$${fmtFrac(p + q, p - q)}$`,
        `$${fmtFrac(p + q, q - p)}$`,
        `$${fmtFrac(p, q)}$`,
      ];
      return makeSmart(
        9,
        'm7-t9-p1',
        'সরাসরি sin→p, cos→q শর্টকাট',
        `$\\tan\\theta = \\frac{${p}}{${q}}$ হলে $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}$ এর মান কত?`,
        ans,
        wrongs,
        '$\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} = \\frac{\\tan\\theta - 1}{\\tan\\theta + 1} = \\frac{p-q}{p+q}$',
        'সমমাত্রিক ভগ্নাংশে অতিভুজ না বের করে সরাসরি $\\sin\\theta \\to p,\\; \\cos\\theta \\to q$ বসাও।',
        [`$\\frac{${p} - ${q}}{${p} + ${q}} = ${fmtFrac(p - q, p + q)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t9-p2',
    patternLabel: 'sec θ ± tan θ ব্যস্তানুপাত',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4, 5, 7], rng);
      const plusGiven = rng() < 0.5;
      const given = plusGiven ? '\\sec\\theta + \\tan\\theta' : '\\sec\\theta - \\tan\\theta';
      const ask = plusGiven ? '\\sec\\theta - \\tan\\theta' : '\\sec\\theta + \\tan\\theta';
      const ans = `$\\frac{1}{${k}}$`;
      return makeSmart(
        9,
        'm7-t9-p2',
        '$\\sec\\theta \\pm \\tan\\theta$ ব্যস্তানুপাত',
        `$${given} = ${k}$ হলে $${ask}$ এর মান কত?`,
        ans,
        [`$${k}$`, `$-\\frac{1}{${k}}$`, `$\\frac{1}{${k + 1}}$`, `$\\frac{2}{${k}}$`],
        '$(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$',
        'যোগফল ও বিয়োগফল পরস্পরের উল্টো—তাই মান সরাসরি $\\frac{1}{k}$।',
        [`$${ask} = \\frac{1}{${k}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t9-p3',
    patternLabel: 'sin+csc=2 / cos+sec=2 ঘাত ট্রিক',
    generate: (rng, stage) => {
      const isSin = rng() < 0.5;
      const m = pick([10, 15, 20, 25, 99], rng);
      const n = pick([9, 12, 21, 50, 100], rng);
      const pair = isSin ? ['\\sin', '\\csc'] : ['\\cos', '\\sec'];
      return makeSmart(
        9,
        'm7-t9-p3',
        '$a + \\frac{1}{a} = 2$ ঘাত ট্রিক',
        `$${pair[0]}\\theta + ${pair[1]}\\theta = 2$ হলে $${pair[0]}^{${m}}\\theta + ${pair[1]}^{${n}}\\theta$ এর মান কত?`,
        '$2$',
        ['$1$', '$-2$', '$0$', '$4$'],
        `$${pair[0]}\\theta + ${pair[1]}\\theta = 2 \\implies ${pair[0]}\\theta = 1,\\; ${pair[1]}\\theta = 1$`,
        'প্রতিটির মান $1$ হওয়ায় যেকোনো ঘাত বসালেও $1 + 1 = 2$ হবেই।',
        [`$${pair[0]}\\theta = 1 \\implies 1^{${m}} + 1^{${n}} = 2$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t9-p4',
    patternLabel: 'পিথাগোরীয় ট্রিপলেট (sin+cos / ±tan)',
    generate: (rng, stage) => {
      const triples: [number, number, number][] = [
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
      ];
      const [a, b, c] = pick(triples, rng);
      const askTan = rng() < 0.5;
      if (askTan) {
        const ans = `$\\pm\\frac{${a}}{${b}}$`;
        return makeSmart(
          9,
          'm7-t9-p4',
          'ট্রিপলেট থেকে $\\pm\\tan\\theta$',
          `$\\cos\\theta = \\frac{${b}}{${c}}$ হলে $\\tan\\theta$ এর মান কত?`,
          ans,
          [`$\\pm\\frac{${b}}{${a}}$`, `$\\pm\\frac{${c}}{${b}}$`, `$\\frac{${a}}{${c}}$`, `$\\pm\\frac{${a}}{${c}}$`],
          `ট্রিপলেট $(${a}, ${b}, ${c})$ থেকে লম্ব $= \\pm ${a}$`,
          'চতুর্ভাগ বলা না থাকলে $\\sin\\theta$ ধনাত্মক বা ঋণাত্মক দুটিই হতে পারে, তাই $\\pm$।',
          [`$\\sin\\theta = \\pm\\frac{${a}}{${c}} \\implies \\tan\\theta = \\pm\\frac{${a}}{${b}}$`],
          rng,
          stage
        );
      }
      const ans = `$\\frac{${a + b}}{${c}}$`;
      return makeSmart(
        9,
        'm7-t9-p4',
        'ট্রিপলেট থেকে $\\sin A + \\cos A$',
        `১ম চতুর্ভাগে $\\cot A = \\frac{${b}}{${a}}$ হলে $\\sin A + \\cos A$ এর মান কত?`,
        ans,
        [`$\\frac{${b - a}}{${c}}$`, `$\\frac{${c}}{${a + b}}$`, `$-\\frac{${a + b}}{${c}}$`, `$\\frac{${a + c}}{${b}}$`],
        `ট্রিপলেট $(${a}, ${b}, ${c}) \\implies \\sin A=\\frac{${a}}{${c}},\\; \\cos A=\\frac{${b}}{${c}}$`,
        'লম্ব ও ভূমি যোগ করে অতিভুজ দিয়ে ভাগ করলেই ২ সেকেন্ডে উত্তর।',
        [`$\\sin A + \\cos A = \\frac{${a} + ${b}}{${c}} = \\frac{${a + b}}{${c}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t9-p5',
    patternLabel: 'sec θ + tan θ = k থেকে sin θ বা csc θ',
    generate: (rng, stage) => {
      const k = pick([2, 3, 4, 5], rng);
      const askSin = rng() < 0.5;
      const num = k * k - 1;
      const den = k * k + 1;
      const ans = askSin ? `$${fmtFrac(num, den)}$` : `$${fmtFrac(den, num)}$`;
      const wrongs = [
        askSin ? `$${fmtFrac(den, num)}$` : `$${fmtFrac(num, den)}$`,
        `$${fmtFrac(2 * k, den)}$`,
        `$${fmtFrac(den, 2 * k)}$`,
        `$${fmtFrac(k - 1, k + 1)}$`,
      ];
      return makeSmart(
        9,
        'm7-t9-p5',
        '$\\sec+\\tan=k$ থেকে $\\sin/\\csc$',
        `$\\sec\\theta + \\tan\\theta = ${k}$ হলে ${askSin ? '$\\sin\\theta$' : '$\\csc\\theta$'} এর মান কত?`,
        ans,
        wrongs,
        askSin ? '$\\sin\\theta = \\frac{k^2 - 1}{k^2 + 1}$' : '$\\csc\\theta = \\frac{k^2 + 1}{k^2 - 1}$',
        'সরাসরি $k^2 \\pm 1$ সূত্রে বসালে ২ সেকেন্ডে উত্তর।',
        [
          askSin
            ? `$\\sin\\theta = \\frac{${k}^2 - 1}{${k}^2 + 1} = ${fmtFrac(num, den)}$`
            : `$\\csc\\theta = \\frac{${k}^2 + 1}{${k}^2 - 1} = ${fmtFrac(den, num)}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t9-p6',
    patternLabel: 'রুট অভেদ ও বিপরীত ত্রিকোণমিতি অনুপাত',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sqrt{\\frac{1 - \\sin A}{1 + \\sin A}}$ এর সরল মান কোনটি?', ans: '$\\sec A - \\tan A$', w: ['$\\sec A + \\tan A$', '$\\tan A - \\sec A$', '$\\csc A - \\cot A$', '$\\cos A$'], f: '$\\sqrt{\\frac{1-\\sin A}{1+\\sin A}} = \\frac{1-\\sin A}{\\cos A}$', s: 'লবে $(-)$ থাকলে $\\sec A - \\tan A$' },
        { q: '$\\sqrt{\\frac{1 + \\sin A}{1 - \\sin A}}$ এর সরল মান কোনটি?', ans: '$\\sec A + \\tan A$', w: ['$\\sec A - \\tan A$', '$\\csc A + \\cot A$', '$\\sec A \\tan A$', '$\\sin A$'], f: '$\\sqrt{\\frac{1+\\sin A}{1-\\sin A}} = \\frac{1+\\sin A}{\\cos A}$', s: 'লবে $(+)$ থাকলে $\\sec A + \\tan A$' },
        { q: '$f(x) = \\cos x$ হলে $f\\!\\left(\\cot^{-1}\\frac{3}{4}\\right)$ এর মান কত?', ans: '$\\frac{3}{5}$', w: ['$\\frac{4}{5}$', '$\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{5}{3}$'], f: '$\\cot\\theta = \\frac{3}{4} \\implies \\cos\\theta = \\frac{3}{5}$', s: 'ভূমি $3$, লম্ব $4$, অতিভুজ $5 \\implies \\cos\\theta = \\frac{3}{5}$' },
        { q: '$\\cos\\!\\left(\\tan^{-1}\\frac{5}{12}\\right)$ এর মান কত?', ans: '$\\frac{12}{13}$', w: ['$\\frac{5}{13}$', '$\\frac{5}{12}$', '$\\frac{13}{12}$', '$\\frac{12}{5}$'], f: '$\\tan\\theta = \\frac{5}{12} \\implies \\cos\\theta = \\frac{12}{13}$', s: 'লম্ব $5$, ভূমি $12$, অতিভুজ $13 \\implies \\cos\\theta = \\frac{12}{13}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        9,
        'm7-t9-p6',
        'রুট ও বিপরীত অনুপাত',
        c.q,
        c.ans,
        c.w,
        c.f,
        'অভেদ বা ট্রিপলেট দিয়ে সরাসরি ১ লাইনে মান মেলে।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 10: যৌগিক কোণ (A±B), 15°/75° ও tan 45° হ্যাক (6 Patterns)
// ============================================================================
const T10_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t10-p1',
    patternLabel: 'A ± B = 45° বক্স ম্যাজিক',
    generate: (rng, stage) => {
      const isPlus = rng() < 0.5;
      const cond = isPlus ? 'A + B = \\frac{\\pi}{4}' : 'A - B = \\frac{\\pi}{4}';
      const expr = isPlus ? '(1 + \\tan A)(1 + \\tan B)' : '(1 + \\tan A)(1 - \\tan B)';
      return makeSmart(
        10,
        'm7-t10-p1',
        '$A\\pm B = 45^\\circ$ ম্যাজিক',
        `$${cond}$ হলে $${expr}$ এর মান কত?`,
        '$2$',
        ['$1$', '$-2$', '$\\sqrt{2}$', '$4$'],
        `$${cond} \\iff ${expr} = 2$`,
        'দ্রুত যাচাইয়ে $A=\\frac{\\pi}{4}, B=0$ বসালেই $(1+1)(1)=2$!',
        [`$A=45^\\circ, B=0^\\circ$ বসাও $\\implies (1+1)(1\\pm 0) = 2$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t10-p2',
    patternLabel: '(1 ± tan θ)/(1 ∓ tan θ) = tan(45° ± θ)',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\frac{1 + \\tan 30^\\circ}{1 - \\tan 30^\\circ}$ এর মান কোনটি?', ans: '$\\tan 75^\\circ$', w: ['$\\tan 15^\\circ$', '$\\cos 75^\\circ$', '$\\cos 15^\\circ$', '$\\cot 75^\\circ$'], s: '$\\tan(45^\\circ + 30^\\circ) = \\tan 75^\\circ$' },
        { q: '$\\frac{\\cos 27^\\circ - \\cos 63^\\circ}{\\cos 27^\\circ + \\cos 63^\\circ}$ এর মান কোনটি?', ans: '$\\tan 18^\\circ$', w: ['$\\cot 18^\\circ$', '$\\sin 18^\\circ$', '$\\cos 18^\\circ$', '$\\tan 27^\\circ$'], s: '$\\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ} = \\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ$' },
        { q: '$\\frac{\\cos 10^\\circ + \\sin 10^\\circ}{\\cos 10^\\circ - \\sin 10^\\circ}$ এর মান কোনটি?', ans: '$\\tan 55^\\circ$', w: ['$\\tan 35^\\circ$', '$\\cot 55^\\circ$', '$\\tan 80^\\circ$', '$\\sin 55^\\circ$'], s: '$\\tan(45^\\circ + 10^\\circ) = \\tan 55^\\circ$' },
        { q: '$\\frac{\\cos 17^\\circ - \\sin 17^\\circ}{\\cos 17^\\circ + \\sin 17^\\circ}$ এর মান কোনটি?', ans: '$\\tan 28^\\circ$', w: ['$\\tan 62^\\circ$', '$\\cot 28^\\circ$', '$\\sin 28^\\circ$', '$\\cos 28^\\circ$'], s: '$\\tan(45^\\circ - 17^\\circ) = \\tan 28^\\circ$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        10,
        'm7-t10-p2',
        '$\\tan(45^\\circ\\pm\\theta)$ রূপান্তর',
        c.q,
        c.ans,
        c.w,
        '$\\frac{\\cos\\theta\\pm\\sin\\theta}{\\cos\\theta\\mp\\sin\\theta} = \\tan(45^\\circ\\pm\\theta)$',
        'উপরের চিহ্নটি $45^\\circ$-এর সাথে বসালেই ২ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t10-p3',
    patternLabel: '15° ও 75° সরাসরি মান',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\cos 15^\\circ$', ans: '$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$', w: ['$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3} + 1}{\\sqrt{2}}$', '$\\frac{\\sqrt{3} - 1}{2}$', '$\\frac{\\sqrt{3}}{2\\sqrt{2}}$'] },
        { q: '$\\sin 15^\\circ$', ans: '$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$', w: ['$\\frac{\\sqrt{3} + 1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3} - 1}{2}$', '$\\frac{\\sqrt{3} + 1}{2}$', '$\\frac{1}{2\\sqrt{2}}$'] },
        { q: '$\\tan 75^\\circ$', ans: '$\\frac{\\sqrt{3} + 1}{\\sqrt{3} - 1}$', w: ['$\\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1}$', '$\\frac{1 - \\sqrt{3}}{1 + \\sqrt{3}}$', '$\\frac{1 + \\sqrt{3}}{1 - \\sqrt{3}}$', '$\\sqrt{3} - 1$'] },
        { q: '$\\sin 15^\\circ + \\cos 15^\\circ$', ans: '$\\sqrt{\\frac{3}{2}}$', w: ['$\\frac{\\sqrt{3}}{2}$', '$\\sqrt{\\frac{2}{3}}$', '$\\frac{1}{\\sqrt{2}}$', '$\\sqrt{3}$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        10,
        'm7-t10-p3',
        '$15^\\circ / 75^\\circ$ ফিক্সড মান',
        `${c.q} এর মান কোনটি?`,
        c.ans,
        c.w,
        '$\\sin 15^\\circ = \\frac{\\sqrt{3}-1}{2\\sqrt{2}},\\; \\cos 15^\\circ = \\frac{\\sqrt{3}+1}{2\\sqrt{2}}$',
        'ছোট মানে $(-)$ এবং বড় মানে $(+)$—একবারে মুখস্থ রাখো।',
        [`$45^\\circ \\pm 30^\\circ$ বসিয়ে $${c.q.replace(/\$/g, '')} = ${c.ans.replace(/\$/g, '')}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t10-p4',
    patternLabel: 'tan A ± tan B ± tan A tan B = 1',
    generate: (rng, stage) => {
      const isPlus = rng() < 0.5;
      if (isPlus) {
        const a = pick([12, 17, 18, 20, 21], rng);
        const b = 45 - a;
        return makeSmart(
          10,
          'm7-t10-p4',
          '$\\tan A + \\tan B + \\tan A\\tan B = 1$',
          `$\\tan ${a}^\\circ + \\tan ${b}^\\circ + \\tan ${a}^\\circ\\tan ${b}^\\circ$ এর মান কত?`,
          '$1$',
          ['$0$', '$-1$', '$\\sqrt{3}$', '$2$'],
          '$A + B = 45^\\circ \\implies \\tan A + \\tan B + \\tan A\\tan B = 1$',
          `$${a}^\\circ + ${b}^\\circ = 45^\\circ$ হওয়ায় সরাসরি উত্তর $1$!`,
          [`$\\tan(${a}^\\circ + ${b}^\\circ) = \\tan 45^\\circ = 1$`],
          rng,
          stage
        );
      }
      const b = pick([15, 20, 25, 30, 35], rng);
      const a = 45 + b;
      return makeSmart(
        10,
        'm7-t10-p4',
        '$\\tan A - \\tan B - \\tan A\\tan B = 1$',
        `$\\tan ${a}^\\circ - \\tan ${b}^\\circ - \\tan ${a}^\\circ\\tan ${b}^\\circ$ এর মান কত?`,
        '$1$',
        ['$-1$', '$0$', '$\\sqrt{3}$', '$2$'],
        '$A - B = 45^\\circ \\implies \\tan A - \\tan B - \\tan A\\tan B = 1$',
        `$${a}^\\circ - ${b}^\\circ = 45^\\circ$ হওয়ায় সরাসরি উত্তর $1$!`,
        [`$\\tan(${a}^\\circ - ${b}^\\circ) = \\tan 45^\\circ = 1$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t10-p5',
    patternLabel: 'cos(A−B) ও sin(A+B) যৌগিক সংকোচন',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin x\\sin(x + 30^\\circ) + \\cos x\\sin(x + 120^\\circ)$', ans: '$\\frac{\\sqrt{3}}{2}$', w: ['$\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{1}{\\sqrt{2}}$', '$1$'], s: '$\\sin(x+120^\\circ)=\\cos(x+30^\\circ) \\implies \\cos((x+30^\\circ)-x)=\\cos 30^\\circ=\\frac{\\sqrt{3}}{2}$' },
        { q: '$\\sin x\\sin(x + 60^\\circ) + \\cos x\\cos(x + 60^\\circ)$', ans: '$\\frac{1}{2}$', w: ['$\\frac{\\sqrt{3}}{2}$', '$-\\frac{1}{2}$', '$1$', '$0$'], s: '$\\cos((x+60^\\circ) - x) = \\cos 60^\\circ = \\frac{1}{2}$' },
        { q: '$\\cos 60^\\circ\\cos 30^\\circ + \\sin 60^\\circ\\sin 30^\\circ$', ans: '$\\frac{\\sqrt{3}}{2}$', w: ['$\\frac{1}{2}$', '$0$', '$1$', '$\\frac{1}{\\sqrt{2}}$'], s: '$\\cos(60^\\circ - 30^\\circ) = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$' },
        { q: '$\\cos A = \\frac{5}{13},\\; \\cos B = \\frac{12}{13}$ (সূক্ষ্মকোণ) হলে $\\sin(A+B)$ কত?', ans: '$1$', w: ['$0$', '$\\frac{17}{13}$', '$\\frac{\\sqrt{3}}{2}$', '$\\frac{120}{169}$'], s: '$\\sin A=\\frac{12}{13}=\\cos B \\implies A+B=90^\\circ \\implies \\sin(A+B)=1$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        10,
        'm7-t10-p5',
        'যৌগিক কোণ সংকোচন',
        `${c.q} এর মান কত?`,
        c.ans,
        c.w,
        '$\\cos A\\cos B + \\sin A\\sin B = \\cos(A - B)$',
        'কোণ দুটির পার্থক্য নিলেই চলক $x$ কেটে ধ্রুবক কোণ মেলে।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t10-p6',
    patternLabel: 'দ্বিঘাত সমীকরণের মূল ও tan(A+B)',
    generate: (rng, stage) => {
      const cases = [
        { p: 1, q: 5, tNum: -1, tDen: 4, sin2: '\\frac{1}{17}' },
        { p: 2, q: 4, tNum: -2, tDen: 3, sin2: '\\frac{4}{13}' },
        { p: 3, q: 5, tNum: -3, tDen: 4, sin2: '\\frac{9}{25}' },
        { p: 1, q: 3, tNum: -1, tDen: 2, sin2: '\\frac{1}{5}' },
      ];
      const cs = pick(cases, rng);
      const tVal = fmtFrac(cs.tNum, cs.tDen);
      return makeSmart(
        10,
        'm7-t10-p6',
        'ভিয়েটা + $\\tan(A+B)$',
        `$x^2 - ${cs.p === 1 ? '' : cs.p}x + ${cs.q} = 0$ এর মূলদ্বয় $\\tan A$ ও $\\tan B$ হলে $\\sin^2(A+B)$ কত?`,
        `$${cs.sin2}$`,
        [`$-${cs.sin2}$`, `$${fmtFrac(cs.tDen * cs.tDen, cs.tNum * cs.tNum + cs.tDen * cs.tDen)}$`, `$\\frac{1}{${cs.q + 1}}$`, `$${fmtFrac(cs.p, cs.q)}$`],
        '$\\tan(A+B)=\\frac{p}{1-q},\\; \\sin^2\\theta=\\frac{\\tan^2\\theta}{1+\\tan^2\\theta}$',
        'মূলদ্বয়ের যোগফল $p$ ও গুণফল $q$ থেকে সরাসরি $\\tan(A+B)$ বের করো।',
        [
          `$\\tan(A+B) = \\frac{${cs.p}}{1 - ${cs.q}} = ${tVal}$`,
          `$\\sin^2(A+B) = \\frac{(${tVal})^2}{1 + (${tVal})^2} = ${cs.sin2}$`,
        ],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 11: যোগফল ↔ গুণফল (C±D) ও sin+cos শর্টকাট (6 Patterns)
// ============================================================================
const T11_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t11-p1',
    patternLabel: 'sin θ + cos θ = √2 cos|45°−θ|',
    generate: (rng, stage) => {
      const theta = pick([15, 20, 25, 65, 70, 75], rng);
      const diff = Math.abs(45 - theta);
      const ans = `$\\sqrt{2}\\cos ${diff}^\\circ$`;
      return makeSmart(
        11,
        'm7-t11-p1',
        '$\\sin\\theta + \\cos\\theta$ শর্টকাট',
        `$\\sin ${theta}^\\circ + \\cos ${theta}^\\circ$ এর মান কোনটি?`,
        ans,
        [
          `$\\sqrt{2}\\sin ${diff}^\\circ$`,
          `$\\frac{1}{\\sqrt{2}}\\cos ${diff}^\\circ$`,
          `$\\frac{1}{\\sqrt{2}}\\sin ${diff}^\\circ$`,
          `$2\\cos ${diff}^\\circ$`,
        ],
        '$\\sin\\theta + \\cos\\theta = \\sqrt{2}\\cos|45^\\circ - \\theta|$',
        `$45^\\circ$ থেকে $${theta}^\\circ$-এর পার্থক্য $${diff}^\\circ$, তাই সরাসরি $\\sqrt{2}\\cos ${diff}^\\circ$।`,
        [`$\\sqrt{2}\\cos|45^\\circ - ${theta}^\\circ| = \\sqrt{2}\\cos ${diff}^\\circ$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t11-p2',
    patternLabel: 'sin A + cos A = sin B + cos B → A+B=π/2',
    generate: (rng, stage) => {
      const variants = [
        '$\\sin A + \\cos A = \\sin B + \\cos B$',
        '$\\sin A - \\cos A = \\cos B - \\sin B$',
        '$\\sin A - \\sin B = \\cos B - \\cos A$',
      ];
      const q = pick(variants, rng);
      return makeSmart(
        11,
        'm7-t11-p2',
        '$A + B = \\frac{\\pi}{2}$ ট্রিগার',
        `${q} (যেখানে $A \\neq B$) হলে $A + B$ এর মান কোনটি?`,
        '$\\frac{\\pi}{2}$',
        ['$\\pi$', '$\\frac{\\pi}{4}$', '$2\\pi$', '$0$'],
        '$\\tan\\frac{A+B}{2} = 1 \\implies A + B = \\frac{\\pi}{2}$',
        'সাইন একপাশে ও কস অন্যপাশে নিলে $\\tan\\frac{A+B}{2}=1$ হয়।',
        ['$\\frac{A+B}{2} = \\frac{\\pi}{4} \\implies A + B = \\frac{\\pi}{2}$'],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t11-p3',
    patternLabel: '(sin C + sin D) / (sin C − sin D) সংকোচন',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\frac{\\sin 75^\\circ + \\sin 15^\\circ}{\\sin 75^\\circ - \\sin 15^\\circ}$', ans: '$\\sqrt{3}$', w: ['$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\frac{1}{2}$', '$2$'], s: '$\\tan 45^\\circ\\cot 30^\\circ = 1\\times\\sqrt{3} = \\sqrt{3}$' },
        { q: '$\\frac{\\sin 75^\\circ - \\sin 15^\\circ}{\\sin 75^\\circ + \\sin 15^\\circ}$', ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$1$', '$\\frac{1}{2}$', '$2$'], s: '$\\cot 45^\\circ\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$' },
        { q: '$\\frac{\\sin 50^\\circ + \\sin 10^\\circ}{\\cos 50^\\circ + \\cos 10^\\circ}$', ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$1$', '$\\frac{1}{2}$', '$2$'], s: '$\\tan\\frac{50^\\circ+10^\\circ}{2} = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$' },
        { q: '$\\frac{\\sin 80^\\circ + \\sin 40^\\circ}{\\cos 80^\\circ + \\cos 40^\\circ}$', ans: '$\\sqrt{3}$', w: ['$\\frac{1}{\\sqrt{3}}$', '$1$', '$\\frac{1}{2}$', '$0$'], s: '$\\tan\\frac{80^\\circ+40^\\circ}{2} = \\tan 60^\\circ = \\sqrt{3}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        11,
        'm7-t11-p3',
        '$C\\pm D$ ভগ্নাংশ শর্টকাট',
        `${c.q} এর মান কত?`,
        c.ans,
        c.w,
        '$\\frac{\\sin C+\\sin D}{\\cos C+\\cos D} = \\tan\\frac{C+D}{2}$',
        'গড় কোণ $\\frac{C+D}{2}$ ও অর্ধ-পার্থক্য $\\frac{C-D}{2}$ নিলেই ৫ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t11-p4',
    patternLabel: 'সম্পূরক ও 120° শূন্য-যোগফল ট্রিক',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\cos 40^\\circ + \\cos 80^\\circ + \\cos 160^\\circ$', s: '$2\\cos 60^\\circ\\cos 20^\\circ - \\cos 20^\\circ = \\cos 20^\\circ - \\cos 20^\\circ = 0$' },
        { q: '$\\sin\\!\\left(\\alpha - \\frac{\\pi}{6}\\right) + \\sin\\!\\left(\\alpha + \\frac{5\\pi}{6}\\right)$', s: 'দুই কোণের পার্থক্য $\\pi$, তাই $\\sin(\\theta+\\pi) = -\\sin\\theta \\implies 0$' },
        { q: '$\\sin(A - 30^\\circ) + \\sin(150^\\circ + A)$', s: '$\\sin(150^\\circ+A) = -\\sin(A-30^\\circ) \\implies 0$' },
        { q: '$\\cos 20^\\circ + \\cos 100^\\circ + \\cos 140^\\circ$', s: '$2\\cos 60^\\circ\\cos 40^\\circ - \\cos 40^\\circ = 0$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        11,
        'm7-t11-p4',
        'সম্পূরক শূন্য-যোগফল',
        `${c.q} এর মান কত?`,
        '$0$',
        ['$1$', '$-1$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$'],
        '$\\cos(60^\\circ-\\theta)+\\cos(60^\\circ+\\theta)-\\cos\\theta = 0$',
        'সম্পূরক কোণ বা $180^\\circ$ ব্যবধানে পদগুলো পরস্পরকে শূন্য করে।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t11-p5',
    patternLabel: 'a sin x + b cos x + c সর্বোচ্চ/সর্বনিম্ন মান',
    generate: (rng, stage) => {
      const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
      const [a, b, r] = pick(triples, rng);
      const c = pick([1, 2, 3, 5], rng);
      const isMax = rng() < 0.5;
      const val = isMax ? c + r : c - r;
      return makeSmart(
        11,
        'm7-t11-p5',
        '$a\\sin x + b\\cos x + c$ সর্বোচ্চ/সর্বনিম্ন',
        `$f(x) = ${a}\\sin x + ${b}\\cos x + ${c}$ এর ${isMax ? 'সর্বোচ্চ' : 'সর্বনিম্ন'} মান কত?`,
        `$${val}$`,
        [`$${isMax ? c - r : c + r}$`, `$${r}$`, `$${a + b + c}$`, `$${val + 2}$`],
        '$\\max/\\min = c \\pm \\sqrt{a^2 + b^2}$',
        `ট্রিপলেট $(${a},${b},${r})$ থেকে $\\sqrt{a^2+b^2}=${r}$।`,
        [`$${c} ${isMax ? '+' : '-'} \\sqrt{${a}^2 + ${b}^2} = ${c} ${isMax ? '+' : '-'} ${r} = ${val}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t11-p6',
    patternLabel: '120° সাইন যোগ ও a, b অনুপাত',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin x + \\sin(120^\\circ + x)$ সমান কোনটি?', ans: '$\\sin(x + 60^\\circ)$', w: ['$\\cos(x + 60^\\circ)$', '$\\sin(x - 60^\\circ)$', '$\\cos(x - 60^\\circ)$', '$2\\sin(x + 60^\\circ)$'], f: '$\\sin C+\\sin D=2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$', s: '$2\\sin(x+60^\\circ)\\cos 60^\\circ = \\sin(x+60^\\circ)$' },
        { q: '$\\cos x + \\cos y = p$ এবং $\\sin x + \\sin y = q$ হলে $\\tan\\frac{x+y}{2}$ কত?', ans: '$\\frac{q}{p}$', w: ['$\\frac{p}{q}$', '$\\frac{q^2}{p^2}$', '$\\frac{p^2}{q^2}$', '$pq$'], f: '$\\frac{\\sin x+\\sin y}{\\cos x+\\cos y} = \\tan\\frac{x+y}{2}$', s: 'দ্বিতীয়টিকে প্রথমটি দিয়ে ভাগ করলেই $\\frac{q}{p}$' },
        { q: '$a = \\sin\\theta - \\sin\\phi$ এবং $b = \\cos\\theta - \\cos\\phi$ হলে $\\cos(\\theta+\\phi)$ কত?', ans: '$\\frac{a^2 - b^2}{a^2 + b^2}$', w: ['$\\frac{b^2 - a^2}{a^2 + b^2}$', '$\\frac{a^2 + b^2}{a^2 - b^2}$', '$\\frac{2ab}{a^2 + b^2}$', '$\\frac{a - b}{a + b}$'], f: '$\\tan\\frac{\\theta+\\phi}{2} = -\\frac{b}{a}$', s: '$\\cos(\\theta+\\phi) = \\frac{1 - b^2/a^2}{1 + b^2/a^2} = \\frac{a^2-b^2}{a^2+b^2}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        11,
        'm7-t11-p6',
        '$C\\pm D$ স্পেশাল আইডেন্টিটি',
        c.q,
        c.ans,
        c.w,
        c.f,
        'গুণফল রূপান্তরের সাথে সাথেই কমন অংশ কেটে যায়।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 12: গুণিতক কোণ (2θ, 3θ) ও tan θ রূপান্তর (6 Patterns)
// ============================================================================
const T12_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t12-p1',
    patternLabel: 'tan θ থেকে sin 2θ',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]];
      const [p, q] = pick(pairs, rng);
      const ans = `$${fmtFrac(2 * p * q, p * p + q * q)}$`;
      const wrongs = [
        `$${fmtFrac(q * q - p * p, p * p + q * q)}$`,
        `$${fmtFrac(2 * p * q, Math.abs(q * q - p * p))}$`,
        `$${fmtFrac(p * q, p * p + q * q)}$`,
        `$${fmtFrac(p, q)}$`,
      ];
      return makeSmart(
        12,
        'm7-t12-p1',
        '$\\tan\\theta \\to \\sin 2\\theta$',
        `$\\tan\\theta = \\frac{${p}}{${q}}$ হলে $\\sin 2\\theta$ এর মান কত?`,
        ans,
        wrongs,
        '$\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta} = \\frac{2pq}{p^2+q^2}$',
        'লবে $2pq$ এবং হরে $p^2+q^2$ বসালেই ৩ সেকেন্ডে উত্তর।',
        [`$\\sin 2\\theta = \\frac{2(${p})(${q})}{${p}^2 + ${q}^2} = ${fmtFrac(2 * p * q, p * p + q * q)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t12-p2',
    patternLabel: 'cos θ বা sin θ থেকে cos 2θ',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin\\theta = \\frac{1}{2}$', ans: '$\\frac{1}{2}$', w: ['$\\frac{\\sqrt{3}}{2}$', '$1$', '$-\\frac{1}{2}$', '$0$'], s: '$1 - 2(\\frac{1}{2})^2 = \\frac{1}{2}$' },
        { q: '$\\cos\\theta = \\frac{4}{5}$', ans: '$\\frac{7}{25}$', w: ['$\\frac{24}{25}$', '$\\frac{9}{25}$', '$\\frac{16}{25}$', '$-\\frac{7}{25}$'], s: '$2(\\frac{4}{5})^2 - 1 = \\frac{32}{25} - 1 = \\frac{7}{25}$' },
        { q: '$\\cos\\theta = \\frac{3}{5}$', ans: '$-\\frac{7}{25}$', w: ['$\\frac{7}{25}$', '$\\frac{24}{25}$', '$\\frac{18}{25}$', '$-\\frac{9}{25}$'], s: '$2(\\frac{3}{5})^2 - 1 = \\frac{18}{25} - 1 = -\\frac{7}{25}$' },
        { q: '$\\sin\\theta = \\frac{3}{5}$', ans: '$\\frac{7}{25}$', w: ['$-\\frac{7}{25}$', '$\\frac{24}{25}$', '$\\frac{12}{25}$', '$\\frac{9}{25}$'], s: '$1 - 2(\\frac{3}{5})^2 = 1 - \\frac{18}{25} = \\frac{7}{25}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        12,
        'm7-t12-p2',
        '$\\cos 2\\theta$ ফাস্ট মান',
        `${c.q} হলে $\\cos 2\\theta$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\cos 2\\theta = 1 - 2\\sin^2\\theta = 2\\cos^2\\theta - 1$',
        'যে অনুপাত দেওয়া আছে সরাসরি তার সূত্র বসালে কোনো রুট লাগে না।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t12-p3',
    patternLabel: 'tan θ থেকে tan 2θ',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [[1, 2], [1, 3], [2, 3], [5, 12], [1, 4]];
      const [p, q] = pick(pairs, rng);
      const ans = `$${fmtFrac(2 * p * q, q * q - p * p)}$`;
      const wrongs = [
        `$${fmtFrac(2 * p * q, q * q + p * p)}$`,
        `$${fmtFrac(q * q - p * p, 2 * p * q)}$`,
        `$${fmtFrac(p * q, q * q - p * p)}$`,
        `$${fmtFrac(q * q - p * p, q * q + p * p)}$`,
      ];
      return makeSmart(
        12,
        'm7-t12-p3',
        '$\\tan\\theta \\to \\tan 2\\theta$',
        `$\\tan\\theta = \\frac{${p}}{${q}}$ হলে $\\tan 2\\theta$ এর মান কত?`,
        ans,
        wrongs,
        '$\\tan 2\\theta = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\frac{2pq}{q^2-p^2}$',
        'হরে $(q^2 - p^2)$ বসালেই ৩ সেকেন্ডে $\\tan 2\\theta$ বের হয়।',
        [`$\\tan 2\\theta = \\frac{2(${p})(${q})}{${q}^2 - ${p}^2} = ${fmtFrac(2 * p * q, q * q - p * p)}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t12-p4',
    patternLabel: 'বীজগাণিতিক sin 2α (2x√(1−x²))',
    generate: (rng, stage) => {
      const angle = pick([10, 15, 20, 25, 35], rng);
      const isCos = rng() < 0.5;
      const given = isCos ? `\\cos ${angle}^\\circ = x` : `\\sin ${angle}^\\circ = x`;
      return makeSmart(
        12,
        'm7-t12-p4',
        '$\\sin 2\\alpha = 2x\\sqrt{1-x^2}$',
        `$${given}$ হলে $\\sin ${2 * angle}^\\circ$ সমান কোনটি?`,
        '$2x\\sqrt{1 - x^2}$',
        ['$2x\\sqrt{x^2 - 1}$', '$2x - 1$', '$1 - 2x^2$', '$2x$'],
        '$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2x\\sqrt{1 - x^2}$',
        'রুটের ভেতর সবসময় $1 - x^2$ থাকবে ($x^2 - 1$ হলো ভার্সিটি ফাঁদ!)।',
        [`$\\sin ${2 * angle}^\\circ = 2\\sin ${angle}^\\circ\\cos ${angle}^\\circ = 2x\\sqrt{1 - x^2}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t12-p5',
    patternLabel: '3A মিরর সূত্র (৩৪ সাইন / ৪৩ কস)',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin 3A$ কে $\\sin A$-এর বহুপদীতে প্রকাশ করলে কোনটি সঠিক?', ans: '$3\\sin A - 4\\sin^3 A$', w: ['$4\\sin^3 A - 3\\sin A$', '$3\\cos A - 4\\cos^3 A$', '$4\\cos^3 A - 3\\cos A$', '$3\\sin A + 4\\sin^3 A$'], s: 'সাইন ৩৪: $3\\sin A - 4\\sin^3 A$' },
        { q: '$\\cos 3A$ কে $\\cos A$-এর বহুপদীতে প্রকাশ করলে কোনটি সঠিক?', ans: '$4\\cos^3 A - 3\\cos A$', w: ['$3\\cos A - 4\\cos^3 A$', '$3\\sin A - 4\\sin^3 A$', '$4\\sin^3 A - 3\\sin A$', '$4\\cos^3 A + 3\\cos A$'], s: 'কস ৪৩: $4\\cos^3 A - 3\\cos A$' },
        { q: '$\\sin A = \\frac{1}{3}$ হলে $\\sin 3A$ এর মান কত?', ans: '$\\frac{23}{27}$', w: ['$\\frac{25}{27}$', '$\\frac{19}{27}$', '$-\\frac{23}{27}$', '$\\frac{1}{3}$'], s: '$3(\\frac{1}{3}) - 4(\\frac{1}{27}) = 1 - \\frac{4}{27} = \\frac{23}{27}$' },
        { q: '$\\cos A = \\frac{1}{2}$ হলে $\\cos 3A$ এর মান কত?', ans: '$-1$', w: ['$1$', '$0$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$'], s: '$4(\\frac{1}{8}) - 3(\\frac{1}{2}) = \\frac{1}{2} - \\frac{3}{2} = -1$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        12,
        'm7-t12-p5',
        '$3A$ মিরর হ্যাক (৩৪/৪৩)',
        c.q,
        c.ans,
        c.w,
        '$\\sin 3A = 3\\sin A - 4\\sin^3 A,\\; \\cos 3A = 4\\cos^3 A - 3\\cos A$',
        'মনে রাখো: সাইন হলো ৩৪ ($3-4$), কস হলো ৪৩ ($4-3$)!',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t12-p6',
    patternLabel: 'ভার্সিটি ফিক্সড 2θ ও 4θ শর্টকাট',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\tan\\theta = \\frac{y}{x}$ হলে $x\\cos 2\\theta + y\\sin 2\\theta$ এর মান কত?', ans: '$x$', w: ['$y$', '$\\frac{y}{x}$', '$\\frac{x}{y}$', '$x^2+y^2$'], f: '$x\\cdot\\frac{x^2-y^2}{x^2+y^2}+y\\cdot\\frac{2xy}{x^2+y^2}=x$', s: 'লবে $x(x^2+y^2)$ কেটে সরাসরি $x$ থাকে।' },
        { q: '$\\cos\\theta = \\frac{1}{2}\\left(x + \\frac{1}{x}\\right)$ হলে $\\cos 2\\theta$ কত?', ans: '$\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$', w: ['$\\frac{1}{2}\\left(x^2 - \\frac{1}{x^2}\\right)$', '$x^2 + \\frac{1}{x^2}$', '$-\\frac{1}{2}\\left(x^2 + \\frac{1}{x^2}\\right)$', '$\\frac{1}{4}\\left(x^2 + \\frac{1}{x^2}\\right)$'], f: '$\\cos 2\\theta = 2\\cos^2\\theta - 1$', s: '$\\frac{1}{2}(x^2+2+\\frac{1}{x^2}) - 1 = \\frac{1}{2}(x^2+\\frac{1}{x^2})$' },
        { q: '$\\tan\\theta = \\frac{1}{3}$ হলে $\\sin 4\\theta$ এর মান কত?', ans: '$\\frac{24}{25}$', w: ['$\\frac{7}{25}$', '$\\frac{3}{5}$', '$\\frac{4}{5}$', '$\\frac{25}{24}$'], f: '$\\sin 4\\theta = 2\\sin 2\\theta\\cos 2\\theta$', s: '$\\sin 2\\theta=\\frac{3}{5},\\; \\cos 2\\theta=\\frac{4}{5} \\implies 2\\cdot\\frac{3}{5}\\cdot\\frac{4}{5}=\\frac{24}{25}$' },
        { q: '$\\cos 4\\theta = \\frac{7}{18}$ হলে $\\cos 2\\theta$ এর একটি মান কোনটি?', ans: '$-\\frac{5}{6}$', w: ['$-\\frac{7}{6}$', '$\\frac{1}{6}$', '$\\frac{7}{18}$', '$-\\frac{2}{3}$'], f: '$2\\cos^2 2\\theta - 1 = \\cos 4\\theta$', s: '$\\cos^2 2\\theta = \\frac{25}{36} \\implies \\cos 2\\theta = \\pm\\frac{5}{6}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        12,
        'm7-t12-p6',
        'ভার্সিটি ফিক্সড $2\\theta/4\\theta$',
        c.q,
        c.ans,
        c.w,
        c.f,
        'ভার্সিটির পুনরাবৃত্ত প্যাটার্ন—দেখলেই ৩ সেকেন্ডে দাগানো যায়।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 13: উপগুণিতক কোণ (θ/2) ও 1 ± cos θ গোল্ডেন হ্যাক (6 Patterns)
// ============================================================================
const T13_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t13-p1',
    patternLabel: 'cos θ থেকে tan(θ/2)',
    generate: (rng, stage) => {
      const cases = [
        { cos: '\\frac{4}{5}', num: 1, den: 3 },
        { cos: '\\frac{3}{5}', num: 1, den: 2 },
        { cos: '\\frac{5}{13}', num: 2, den: 3 },
        { cos: '\\frac{12}{13}', num: 1, den: 5 },
        { cos: '\\frac{7}{25}', num: 3, den: 4 },
      ];
      const c = pick(cases, rng);
      const ans = `$\\pm\\frac{${c.num}}{${c.den}}$`;
      return makeSmart(
        13,
        'm7-t13-p1',
        '$\\cos\\theta \\to \\tan(\\theta/2)$',
        `$\\cos\\theta = ${c.cos}$ হলে $\\tan\\frac{\\theta}{2}$ এর মান কত?`,
        ans,
        [
          `$\\pm\\frac{${c.den}}{${c.num}}$`,
          `$\\pm\\frac{${c.num}}{${c.den + 1}}$`,
          `$\\pm\\frac{${c.num + 1}}{${c.den}}$`,
          `$\\pm\\frac{${c.num}}{${c.den + 2}}$`,
        ],
        '$\\tan\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 - \\cos\\theta}{1 + \\cos\\theta}}$',
        'হর থেকে লব বিয়োগ ও যোগ করে বর্গমূল নিলেই ৩ সেকেন্ডে উত্তর।',
        [`$\\tan\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 - ${c.cos}}{1 + ${c.cos}}} = \\pm\\frac{${c.num}}{${c.den}}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t13-p2',
    patternLabel: 'tan(θ/2) থেকে cos θ বা sin θ',
    generate: (rng, stage) => {
      const pairs: [number, number][] = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5]];
      const [p, q] = pick(pairs, rng);
      const askCos = rng() < 0.5;
      const ans = askCos
        ? `$${fmtFrac(q * q - p * p, q * q + p * p)}$`
        : `$${fmtFrac(2 * p * q, q * q + p * p)}$`;
      const wrongs = [
        askCos ? `$${fmtFrac(2 * p * q, q * q + p * p)}$` : `$${fmtFrac(q * q - p * p, q * q + p * p)}$`,
        `$${fmtFrac(q * q + p * p, q * q - p * p)}$`,
        `$${fmtFrac(p * p, q * q)}$`,
        `$${fmtFrac(p, q)}$`,
      ];
      return makeSmart(
        13,
        'm7-t13-p2',
        '$\\tan(\\theta/2) \\to \\cos\\theta/\\sin\\theta$',
        `$\\tan\\frac{\\theta}{2} = \\frac{${p}}{${q}}$ হলে ${askCos ? '$\\cos\\theta$' : '$\\sin\\theta$'} এর মান কত?`,
        ans,
        wrongs,
        askCos ? '$\\cos\\theta = \\frac{1 - t^2}{1 + t^2}$' : '$\\sin\\theta = \\frac{2t}{1 + t^2}$',
        'অর্ধেক কোণ $t = \\frac{p}{q}$ বসালেই $\\cos\\theta$ বা $\\sin\\theta$ সরাসরি মেলে।',
        [
          askCos
            ? `$\\cos\\theta = \\frac{${q}^2 - ${p}^2}{${q}^2 + ${p}^2} = ${fmtFrac(q * q - p * p, q * q + p * p)}$`
            : `$\\sin\\theta = \\frac{2(${p})(${q})}{${q}^2 + ${p}^2} = ${fmtFrac(2 * p * q, q * q + p * p)}$`,
        ],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t13-p3',
    patternLabel: 'cot(A/2) ± tan(A/2) শর্টকাট',
    generate: (rng, stage) => {
      const isMinus = rng() < 0.5;
      if (isMinus) {
        return makeSmart(
          13,
          'm7-t13-p3',
          '$\\cot(A/2) - \\tan(A/2) = 2\\cot A$',
          '$\\cot\\left(\\frac{A}{2}\\right) - \\tan\\left(\\frac{A}{2}\\right)$ সমান কোনটি?',
          '$2\\cot A$',
          ['$2\\tan A$', '$\\cot A$', '$\\tan A$', '$2\\csc A$'],
          '$\\cot\\frac{A}{2} - \\tan\\frac{A}{2} = \\frac{2\\cos A}{\\sin A} = 2\\cot A$',
          'যাচাই করতে $A=90^\\circ$ বসাও: $\\cot 45^\\circ - \\tan 45^\\circ = 0 = 2\\cot 90^\\circ$!',
          ['$\\frac{\\cos^2(A/2)-\\sin^2(A/2)}{\\sin(A/2)\\cos(A/2)} = \\frac{2\\cos A}{\\sin A} = 2\\cot A$'],
          rng,
          stage
        );
      }
      return makeSmart(
        13,
        'm7-t13-p3',
        '$\\cot(A/2) + \\tan(A/2) = 2\\csc A$',
        '$\\cot\\left(\\frac{A}{2}\\right) + \\tan\\left(\\frac{A}{2}\\right)$ সমান কোনটি?',
        '$2\\csc A$',
        ['$2\\sec A$', '$2\\cot A$', '$\\csc A$', '$2\\tan A$'],
        '$\\cot\\frac{A}{2} + \\tan\\frac{A}{2} = \\frac{1}{\\sin(A/2)\\cos(A/2)} = 2\\csc A$',
        'যাচাই করতে $A=90^\\circ$ বসাও: $1 + 1 = 2 = 2\\csc 90^\\circ$!',
        ['$\\frac{\\cos^2(A/2)+\\sin^2(A/2)}{\\sin(A/2)\\cos(A/2)} = \\frac{2}{\\sin A} = 2\\csc A$'],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t13-p4',
    patternLabel: '1 ± cos A অর্ধেক কোণ সরলীকরণ',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\frac{\\sin A}{1 + \\cos A} + \\frac{1 - \\cos A}{\\sin A}$ সমান কোনটি?', ans: '$2\\tan\\frac{A}{2}$', w: ['$2\\cot\\frac{A}{2}$', '$2\\csc A$', '$2\\sec A$', '$\\tan A$'], s: '$\\tan\\frac{A}{2} + \\tan\\frac{A}{2} = 2\\tan\\frac{A}{2}$' },
        { q: '$\\frac{1 - \\cos A}{\\sin A}$ সমান কোনটি?', ans: '$\\tan\\frac{A}{2}$', w: ['$\\cot\\frac{A}{2}$', '$\\tan A$', '$2\\tan\\frac{A}{2}$', '$\\sin\\frac{A}{2}$'], s: '$\\frac{2\\sin^2(A/2)}{2\\sin(A/2)\\cos(A/2)} = \\tan\\frac{A}{2}$' },
        { q: '$\\frac{1 + \\cos A}{\\sin A}$ সমান কোনটি?', ans: '$\\cot\\frac{A}{2}$', w: ['$\\tan\\frac{A}{2}$', '$\\cot A$', '$2\\cot\\frac{A}{2}$', '$\\cos\\frac{A}{2}$'], s: '$\\frac{2\\cos^2(A/2)}{2\\sin(A/2)\\cos(A/2)} = \\cot\\frac{A}{2}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        13,
        'm7-t13-p4',
        '$1\\pm\\cos A$ গোল্ডেন হ্যাক',
        c.q,
        c.ans,
        c.w,
        '$1-\\cos A = 2\\sin^2\\frac{A}{2},\\; 1+\\cos A = 2\\cos^2\\frac{A}{2}$',
        'মাইনাস=সাইনাস, প্লাস=কস—বসালেই ১ সেকেন্ডে কাটাকাটি।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t13-p5',
    patternLabel: 'নেস্টেড রুট π/2^n শর্টকাট',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin\\!\\left(\\frac{\\pi}{2^4}\\right)$', ans: '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$', w: ['$\\frac{1}{2}\\sqrt{2 + \\sqrt{2 + \\sqrt{2}}}$', '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 - \\sqrt{2}}}$'], s: '$n=4 \\implies 3$টি $2$; $\\sin$ তাই প্রথম চিহ্ন $(-)$, ভেতরেরটি $(+)$।' },
        { q: '$\\cos\\!\\left(\\frac{\\pi}{2^4}\\right)$', ans: '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2 + \\sqrt{2}}}$', w: ['$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$', '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2 - \\sqrt{2}}}$'], s: '$n=4 \\implies 3$টি $2$; $\\cos$ তাই সব চিহ্ন $(+)$।' },
        { q: '$\\sin\\!\\left(\\frac{\\pi}{8}\\right)$', ans: '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$', w: ['$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$', '$\\frac{\\sqrt{2}-1}{2}$', '$\\frac{1}{2}\\sqrt{2}$'], s: '$n=3 \\implies 2$টি $2$; $\\sin$ তাই প্রথম চিহ্ন $(-)$।' },
        { q: '$\\cos\\!\\left(\\frac{\\pi}{8}\\right)$', ans: '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2}}$', w: ['$\\frac{1}{2}\\sqrt{2 - \\sqrt{2}}$', '$\\frac{1}{2}\\sqrt{2 + \\sqrt{2 + \\sqrt{2}}}$', '$\\frac{\\sqrt{2}+1}{2}$', '$\\frac{1}{2}\\sqrt{2}$'], s: '$n=3 \\implies 2$টি $2$; $\\cos$ তাই সব চিহ্ন $(+)$।' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        13,
        'm7-t13-p5',
        'নেস্টেড রুট $\\frac{\\pi}{2^n}$',
        `${c.q} এর মান কোনটি?`,
        c.ans,
        c.w,
        '$\\frac{\\pi}{2^n}$-এ রুটে $(n-1)$টি ২; $\\sin$-এ প্রথম চিহ্ন $(-)$',
        '২-এর সংখ্যা আর বাইরের চিহ্ন দেখেই ২ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t13-p6',
    patternLabel: 'মান বসিয়ে অভেদ যাচাই (Value-Plug)',
    generate: (rng, stage) => {
      const cases = [
        { q: '$8\\sin^4\\frac{\\theta}{2} - 8\\sin^2\\frac{\\theta}{2} + 1$ সমান কোনটি?', ans: '$\\cos 2\\theta$', w: ['$\\sin 2\\theta$', '$2\\cos^2\\theta$', '$2\\sin^2\\theta$', '$-\\cos 2\\theta$'], s: '$\\theta=90^\\circ$ বসাও: $8(\\frac{1}{4})-8(\\frac{1}{2})+1 = -1 = \\cos 180^\\circ$' },
        { q: '$\\cos^2(60^\\circ + A) + \\cos^2(60^\\circ - A)$ সমান কোনটি?', ans: '$1 - \\frac{1}{2}\\cos 2A$', w: ['$1 + \\frac{1}{2}\\cos 2A$', '$1 + \\sin 2A$', '$1 + 3\\cos 2A$', '$1 - \\cos 2A$'], s: '$A=0^\\circ$ বসাও: $\\cos^2 60^\\circ + \\cos^2 60^\\circ = \\frac{1}{2} = 1 - \\frac{1}{2}\\cos 0^\\circ$' },
        { q: '$\\sin^2(60^\\circ + A) + \\sin^2(60^\\circ - A)$ সমান কোনটি?', ans: '$1 + \\frac{1}{2}\\cos 2A$', w: ['$1 - \\frac{1}{2}\\cos 2A$', '$1 - \\sin 2A$', '$\\frac{3}{2}\\cos 2A$', '$1 + \\cos 2A$'], s: '$A=0^\\circ$ বসাও: $\\sin^2 60^\\circ + \\sin^2 60^\\circ = \\frac{3}{2} = 1 + \\frac{1}{2}\\cos 0^\\circ$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        13,
        'm7-t13-p6',
        'ভ্যালু-প্লাগ অভেদ শর্টকাট',
        c.q,
        c.ans,
        c.w,
        'বড় অভেদে $A=0^\\circ$ বা $\\theta=90^\\circ$ বসিয়ে ৩ সেকেন্ডে অপশন টেস্ট',
        'লম্বা সূত্র না ভেঙে সহজ কোণ বসালেই সঠিক অপশন ধরা পড়ে।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 14: 60° ± θ গুণফল ও cos চেইন ট্রিক (6 Patterns)
// ============================================================================
const T14_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t14-p1',
    patternLabel: 'sin θ sin(60°−θ) sin(60°+θ) = (1/4) sin 3θ',
    generate: (rng, stage) => {
      const cases = [
        { t: 10, ans: '$\\frac{1}{8}$', w: ['$\\frac{1}{4}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{16}$', '$\\frac{1}{2}$'], s: '$\\frac{1}{4}\\sin 30^\\circ = \\frac{1}{4}\\times\\frac{1}{2} = \\frac{1}{8}$' },
        { t: 20, ans: '$\\frac{\\sqrt{3}}{8}$', w: ['$\\frac{1}{8}$', '$\\frac{\\sqrt{3}}{4}$', '$\\frac{3}{16}$', '$\\frac{1}{16}$'], s: '$\\frac{1}{4}\\sin 60^\\circ = \\frac{1}{4}\\times\\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{8}$' },
        { t: 15, ans: '$\\frac{1}{4\\sqrt{2}}$', w: ['$\\frac{1}{8}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{2\\sqrt{2}}$', '$\\frac{1}{4}$'], s: '$\\frac{1}{4}\\sin 45^\\circ = \\frac{1}{4\\sqrt{2}}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        14,
        'm7-t14-p1',
        '$\\sin$ ৬০° ট্রিপল',
        `$\\sin ${c.t}^\\circ\\sin ${60 - c.t}^\\circ\\sin ${60 + c.t}^\\circ$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$',
        'সরাসরি $\\frac{1}{4}\\sin(3\\theta)$ বসালেই ৩ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t14-p2',
    patternLabel: 'cos θ cos(60°−θ) cos(60°+θ) = (1/4) cos 3θ',
    generate: (rng, stage) => {
      const cases = [
        { t: 20, ans: '$\\frac{1}{8}$', w: ['$\\frac{1}{16}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'], s: '$\\frac{1}{4}\\cos 60^\\circ = \\frac{1}{4}\\times\\frac{1}{2} = \\frac{1}{8}$' },
        { t: 10, ans: '$\\frac{\\sqrt{3}}{8}$', w: ['$\\frac{1}{8}$', '$\\frac{1}{16}$', '$\\frac{\\sqrt{3}}{4}$', '$\\frac{3}{8}$'], s: '$\\frac{1}{4}\\cos 30^\\circ = \\frac{1}{4}\\times\\frac{\\sqrt{3}}{2} = \\frac{\\sqrt{3}}{8}$' },
        { t: 15, ans: '$\\frac{1}{4\\sqrt{2}}$', w: ['$\\frac{1}{8}$', '$\\frac{1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{4}$'], s: '$\\frac{1}{4}\\cos 45^\\circ = \\frac{1}{4\\sqrt{2}}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        14,
        'm7-t14-p2',
        '$\\cos$ ৬০° ট্রিপল',
        `$\\cos ${c.t}^\\circ\\cos ${60 - c.t}^\\circ\\cos ${60 + c.t}^\\circ$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta) = \\frac{1}{4}\\cos 3\\theta$',
        'সরাসরি $\\frac{1}{4}\\cos(3\\theta)$ বসালেই ৩ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t14-p3',
    patternLabel: 'tan θ tan(60°−θ) tan(60°+θ) = tan 3θ',
    generate: (rng, stage) => {
      const cases = [
        { t: 20, ans: '$\\sqrt{3}$', w: ['$-\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$\\frac{\\sqrt{3}}{4}$', '$1$'], s: '$\\tan(3\\times 20^\\circ) = \\tan 60^\\circ = \\sqrt{3}$' },
        { t: 10, ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$-\\frac{1}{\\sqrt{3}}$', '$\\frac{1}{4\\sqrt{3}}$', '$1$'], s: '$\\tan(3\\times 10^\\circ) = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$' },
        { t: 15, ans: '$1$', w: ['$\\frac{1}{4}$', '$\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$-1$'], s: '$\\tan(3\\times 15^\\circ) = \\tan 45^\\circ = 1$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        14,
        'm7-t14-p3',
        '$\\tan$ ৬০° ট্রিপল ($\\frac{1}{4}$ নেই!)',
        `$\\tan ${c.t}^\\circ\\tan ${60 - c.t}^\\circ\\tan ${60 + c.t}^\\circ$ এর মান কত?`,
        c.ans,
        c.w,
        '$\\tan\\theta\\tan(60^\\circ-\\theta)\\tan(60^\\circ+\\theta) = \\tan 3\\theta$',
        '$\\tan$ ট্রিপলে $\\frac{1}{4}$ থাকে না—সরাসরি $\\tan 3\\theta$!',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t14-p4',
    patternLabel: '৪-পদের ৬০° গুণফল (cos 20·40·60·80)',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\cos 20^\\circ\\cos 40^\\circ\\cos 60^\\circ\\cos 80^\\circ$', ans: '$\\frac{1}{16}$', w: ['$\\frac{1}{8}$', '$\\frac{3}{16}$', '$\\frac{1}{12}$', '$\\frac{1}{4}$'], s: '$\\cos 60^\\circ \\cdot \\frac{1}{4}\\cos 60^\\circ = \\frac{1}{2}\\cdot\\frac{1}{8} = \\frac{1}{16}$' },
        { q: '$\\sin 20^\\circ\\sin 40^\\circ\\sin 60^\\circ\\sin 80^\\circ$', ans: '$\\frac{3}{16}$', w: ['$\\frac{1}{16}$', '$\\frac{\\sqrt{3}}{16}$', '$\\frac{3}{8}$', '$\\frac{1}{8}$'], s: '$\\sin 60^\\circ \\cdot \\frac{1}{4}\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{3}}{8} = \\frac{3}{16}$' },
        { q: '$\\cos 10^\\circ\\cos 50^\\circ\\cos 60^\\circ\\cos 70^\\circ$', ans: '$\\frac{\\sqrt{3}}{16}$', w: ['$\\frac{1}{16}$', '$\\frac{3}{16}$', '$\\frac{\\sqrt{3}}{8}$', '$\\frac{1}{8}$'], s: '$\\frac{1}{2} \\cdot \\frac{1}{4}\\cos 30^\\circ = \\frac{\\sqrt{3}}{16}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        14,
        'm7-t14-p4',
        '৪-পদের $60^\\circ$ গুণফল',
        `${c.q} এর মান কত?`,
        c.ans,
        c.w,
        '$60^\\circ$ আলাদা রেখে বাকি ৩টিতে $\\frac{1}{4}f(3\\theta)$ বসাও',
        'হিট-লিস্ট মান: কস-৪-পদে $\\frac{1}{16}$, সাইন-৪-পদে $\\frac{3}{16}$।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t14-p5',
    patternLabel: 'পূরক tan/cot গুণফল = 1',
    generate: (rng, stage) => {
      const a = pick([15, 25, 35, 40], rng);
      const b = 90 - a;
      const mid = pick([
        { ang: 60, ans: '$\\sqrt{3}$', w: ['$\\frac{1}{\\sqrt{3}}$', '$1$', '$-\\sqrt{3}$', '$0$'] },
        { ang: 30, ans: '$\\frac{1}{\\sqrt{3}}$', w: ['$\\sqrt{3}$', '$1$', '$-\\frac{1}{\\sqrt{3}}$', '$0$'] },
        { ang: 45, ans: '$1$', w: ['$\\sqrt{3}$', '$\\frac{1}{\\sqrt{3}}$', '$-1$', '$0$'] },
      ], rng);
      return makeSmart(
        14,
        'm7-t14-p5',
        'পূরক $\\tan$ গুণফল',
        `$\\tan ${a}^\\circ\\tan ${b}^\\circ\\tan ${mid.ang}^\\circ$ এর মান কত?`,
        mid.ans,
        mid.w,
        '$A + B = 90^\\circ \\implies \\tan A\\tan B = 1$',
        `$${a}^\\circ + ${b}^\\circ = 90^\\circ$ তাই প্রথম দুটি মিলে $1$ হয়ে যায়।`,
        [`$(\\tan ${a}^\\circ\\tan ${b}^\\circ)\\tan ${mid.ang}^\\circ = 1\\times ${mid.ans.replace(/\$/g, '')}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t14-p6',
    patternLabel: 'ডাবল-অ্যাঙ্গেল cos চেইন',
    generate: (rng, stage) => {
      const cases = [
        { q: '$9\\theta = \\pi$ হলে $\\cos\\theta\\cos 2\\theta\\cos 4\\theta$ এর মান কত?', ans: '$\\frac{1}{8}$', w: ['$-\\frac{1}{8}$', '$\\frac{1}{9}$', '$\\frac{1}{4}$', '$\\frac{1}{16}$'], s: '$\\frac{\\sin 8\\theta}{8\\sin\\theta} = \\frac{\\sin(\\pi-\\theta)}{8\\sin\\theta} = \\frac{1}{8}$' },
        { q: '$7\\theta = \\pi$ হলে $\\cos\\theta\\cos 2\\theta\\cos 4\\theta$ এর মান কত?', ans: '$-\\frac{1}{8}$', w: ['$\\frac{1}{8}$', '$\\frac{1}{7}$', '$-\\frac{1}{4}$', '$\\frac{1}{16}$'], s: '$\\frac{\\sin 8\\theta}{8\\sin\\theta} = \\frac{\\sin(\\pi+\\theta)}{8\\sin\\theta} = -\\frac{1}{8}$' },
        { q: '$5\\theta = \\pi$ হলে $\\cos\\theta\\cos 2\\theta$ এর মান কত?', ans: '$\\frac{1}{4}$', w: ['$-\\frac{1}{4}$', '$\\frac{1}{8}$', '$\\frac{1}{5}$', '$\\frac{1}{2}$'], s: '$\\frac{\\sin 4\\theta}{4\\sin\\theta} = \\frac{\\sin(\\pi-\\theta)}{4\\sin\\theta} = \\frac{1}{4}$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        14,
        'm7-t14-p6',
        'ডাবল-অ্যাঙ্গেল $\\cos$ চেইন',
        c.q,
        c.ans,
        c.w,
        '$\\cos\\theta\\cos 2\\theta\\dots\\cos 2^{n-1}\\theta = \\frac{\\sin 2^n\\theta}{2^n\\sin\\theta}$',
        'পদসংখ্যা $n$ গুনে $\\frac{\\sin 2^n\\theta}{2^n\\sin\\theta}$ বসালেই ২ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 15: ত্রিকোণমিতিক ধারা (sin²/cos² জোড়া ও সমষ্টি) (6 Patterns)
// ============================================================================
const T15_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t15-p1',
    patternLabel: 'sin² d + sin² 2d + ... + sin² 90°',
    generate: (rng, stage) => {
      const steps = [
        { d: 10, sum: '5', pairs: 4, w: ['$4$', '$6$', '$\\frac{9}{2}$', '$3$'] },
        { d: 15, sum: '\\frac{7}{2}', pairs: 2.5, w: ['$3$', '$4$', '$\\frac{5}{2}$', '$\\frac{9}{2}$'] },
        { d: 18, sum: '3', pairs: 2, w: ['$2$', '$4$', '$\\frac{5}{2}$', '$\\frac{7}{2}$'] },
        { d: 5, sum: '\\frac{19}{2}', pairs: 8.5, w: ['$9$', '$10$', '$\\frac{17}{2}$', '$\\frac{21}{2}$'] },
      ];
      const s = pick(steps, rng);
      return makeSmart(
        15,
        'm7-t15-p1',
        '$\\sin^2$ পূরক ধারা ($90^\\circ$ পর্যন্ত)',
        `$\\sin^2 ${s.d}^\\circ + \\sin^2 ${2 * s.d}^\\circ + \\dots + \\sin^2 ${90 - s.d}^\\circ + \\sin^2 90^\\circ$ এর মান কত?`,
        `$${s.sum}$`,
        s.w,
        '$S = \\frac{\\text{পূরক পদ}}{2} + \\sin^2 90^\\circ$',
        `$90^\\circ$ বাদে পূরক পদগুলোর যোগফল $${s.pairs}$ এবং $\\sin^2 90^\\circ = 1$।`,
        [`$S = ${s.pairs} + 1 = ${s.sum}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t15-p2',
    patternLabel: 'cos² d + cos² 2d + ... + cos² 90°',
    generate: (rng, stage) => {
      const steps = [
        { d: 10, sum: '4', w: ['$5$', '$\\frac{9}{2}$', '$3$', '$6$'] },
        { d: 15, sum: '\\frac{5}{2}', w: ['$\\frac{7}{2}$', '$3$', '$2$', '$4$'] },
        { d: 18, sum: '2', w: ['$3$', '$\\frac{5}{2}$', '$1$', '$4$'] },
        { d: 5, sum: '\\frac{17}{2}', w: ['$\\frac{19}{2}$', '$9$', '$8$', '$10$'] },
      ];
      const s = pick(steps, rng);
      return makeSmart(
        15,
        'm7-t15-p2',
        '$\\cos^2$ পূরক ধারা ($90^\\circ$ পর্যন্ত)',
        `$\\cos^2 ${s.d}^\\circ + \\cos^2 ${2 * s.d}^\\circ + \\dots + \\cos^2 ${90 - s.d}^\\circ + \\cos^2 90^\\circ$ এর মান কত?`,
        `$${s.sum}$`,
        s.w,
        '$S = \\frac{\\text{পূরক পদ}}{2} + \\cos^2 90^\\circ \\;(0)$',
        `$\\cos^2 90^\\circ = 0$, তাই শুধু পূরক জোড়া গুনলেই উত্তর $${s.sum}$।`,
        [`$90^\\circ$ বাদে জোড়া সংখ্যা $= ${s.sum}$ এবং $\\cos^2 90^\\circ = 0$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t15-p3',
    patternLabel: '45°-কেন্দ্রিক প্রতিসম বর্গ ধারা',
    generate: (rng, stage) => {
      const d = pick([5, 10, 15, 20], rng);
      return makeSmart(
        15,
        'm7-t15-p3',
        '$45^\\circ$-কেন্দ্রিক বর্গ ধারা',
        `$\\cos^2 ${45 - 2 * d}^\\circ + \\cos^2 ${45 - d}^\\circ + \\cos^2 45^\\circ + \\cos^2 ${45 + d}^\\circ + \\cos^2 ${45 + 2 * d}^\\circ$ এর মান কত?`,
        '$\\frac{5}{2}$',
        ['$2$', '$3$', '$\\frac{3}{2}$', '$\\frac{7}{2}$'],
        '$(\\cos^2(45^\\circ-\\theta)+\\cos^2(45^\\circ+\\theta)) = 1,\\; \\cos^2 45^\\circ = \\frac{1}{2}$',
        'দুই জোড়া মিলে $1+1=2$, আর মাঝের $\\cos^2 45^\\circ = \\frac{1}{2}$।',
        ['$1 + 1 + \\frac{1}{2} = \\frac{5}{2}$'],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t15-p4',
    patternLabel: '180° পর্যন্ত 30° অন্তরের ধারা',
    generate: (rng, stage) => {
      const isCos = rng() < 0.5;
      if (isCos) {
        return makeSmart(
          15,
          'm7-t15-p4',
          '$180^\\circ$ পর্যন্ত $\\cos^2$ ধারা',
          '$\\cos^2 30^\\circ + \\cos^2 60^\\circ + \\cos^2 90^\\circ + \\dots + \\cos^2 180^\\circ$ এর মান কত?',
          '$3$',
          ['$2$', '$4$', '$5$', '$\\frac{5}{2}$'],
          '$(\\cos^2 30^\\circ+\\cos^2 60^\\circ)+(\\cos^2 120^\\circ+\\cos^2 150^\\circ)+\\cos^2 180^\\circ$',
          'দুই পূরক জোড়া ($1+1$) + $\\cos^2 90^\\circ(0)$ + $\\cos^2 180^\\circ(1) = 3$।',
          ['$1 + 0 + 1 + 1 = 3$'],
          rng,
          stage
        );
      }
      return makeSmart(
        15,
        'm7-t15-p4',
        '$180^\\circ$ পর্যন্ত $\\sin^2$ ধারা',
        '$\\sin^2 30^\\circ + \\sin^2 60^\\circ + \\sin^2 90^\\circ + \\dots + \\sin^2 180^\\circ$ এর মান কত?',
        '$3$',
        ['$2$', '$4$', '$5$', '$\\frac{7}{2}$'],
        '$(\\sin^2 30^\\circ+\\sin^2 60^\\circ)+\\sin^2 90^\\circ+(\\sin^2 120^\\circ+\\sin^2 150^\\circ)+\\sin^2 180^\\circ$',
        'দুই পূরক জোড়া ($1+1$) + $\\sin^2 90^\\circ(1)$ + $\\sin^2 180^\\circ(0) = 3$।',
        ['$1 + 1 + 1 + 0 = 3$'],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t15-p5',
    patternLabel: 'রেডিয়ান ৪-পদ sin² ধারা = 2',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\sin^2\\frac{\\pi}{7} + \\sin^2\\frac{5\\pi}{14} + \\sin^2\\frac{8\\pi}{7} + \\sin^2\\frac{9\\pi}{14}$', s: '$\\frac{\\pi}{7}+\\frac{5\\pi}{14}=\\frac{\\pi}{2}$ (১ জোড়া) ও বাকি দুটি সমতুল্য (১ জোড়া) $\\implies 2$' },
        { q: '$\\sin^2\\frac{\\pi}{8} + \\sin^2\\frac{3\\pi}{8} + \\sin^2\\frac{5\\pi}{8} + \\sin^2\\frac{7\\pi}{8}$', s: '$(\\frac{\\pi}{8}+\\frac{3\\pi}{8}=\\frac{\\pi}{2})$ এবং সম্পূরক জোড়া মিলে $1 + 1 = 2$' },
        { q: '$\\sin^2\\frac{\\pi}{10} + \\sin^2\\frac{2\\pi}{5} + \\sin^2\\frac{3\\pi}{5} + \\sin^2\\frac{9\\pi}{10}$', s: '$\\frac{\\pi}{10}+\\frac{2\\pi}{5}=\\frac{\\pi}{2}$ এবং বাকি দুটি সমতুল্য $\\implies 1 + 1 = 2$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        15,
        'm7-t15-p5',
        'রেডিয়ান ৪-পদ $\\sin^2$ ধারা',
        `${c.q} এর মান কত?`,
        '$2$',
        ['$1$', '$0$', '$-2$', '$4$'],
        '$\\sin^2\\alpha + \\sin^2(\\frac{\\pi}{2}-\\alpha) = 1$',
        'চারটি পদ দুইটি পূরক জোড়া বানায়—তাই সমষ্টি সরাসরি $2$।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t15-p6',
    patternLabel: 'π-ব্যবধানের পর্যায়বৃত্ত যোগফল',
    generate: (rng, stage) => {
      const isEven = rng() < 0.65;
      if (isEven) {
        const k = pick(['2n', '10', '20', '100'], rng);
        return makeSmart(
          15,
          'm7-t15-p6',
          'জোড় সংখ্যক $\\pi$-ব্যবধান ধারা',
          `$\\cos\\theta + \\cos(\\pi+\\theta) + \\cos(2\\pi+\\theta) + \\dots$ (${k} সংখ্যক পদ) এর সমষ্টি কত?`,
          '$0$',
          ['$\\cos\\theta$', '$-\\cos\\theta$', '$2\\cos\\theta$', '$1$'],
          '$\\cos\\theta - \\cos\\theta + \\cos\\theta - \\cos\\theta + \\dots = 0$',
          'জোড় সংখ্যক পদ থাকায় প্রতি জোড়া বিপরীত চিহ্নে কেটে শূন্য হয়।',
          ['$\\cos(\\pi+\\theta) = -\\cos\\theta \\implies$ প্রতিটি জোড়ার যোগফল $0$'],
          rng,
          stage
        );
      }
      const k = pick(['2n+1', '11', '21'], rng);
      return makeSmart(
        15,
        'm7-t15-p6',
        'বিজোড় সংখ্যক $\\pi$-ব্যবধান ধারা',
        `$\\cos\\theta + \\cos(\\pi+\\theta) + \\cos(2\\pi+\\theta) + \\dots$ (${k} সংখ্যক পদ) এর সমষ্টি কত?`,
        '$\\cos\\theta$',
        ['$0$', '$-\\cos\\theta$', '$2\\cos\\theta$', '$1$'],
        'প্রথম জোড় সংখ্যক পদ শূন্য, শেষ ১টি পদ $+\\cos\\theta$ বাকি থাকে',
        'বিজোড় সংখ্যক পদে শেষ পদটি কাটে না, তাই উত্তর $\\cos\\theta$।',
        ['$(\\;\\cos\\theta - \\cos\\theta\\;) + \\dots + \\cos\\theta = \\cos\\theta$'],
        rng,
        stage
      );
    },
  },
];

// ============================================================================
// TYPE 16: ত্রিভুজের সাইন–কোসাইন সূত্র, পরিব্যাসার্ধ ও ত্রিভুজ চেনা (6 Patterns)
// ============================================================================
const T16_SMART: readonly LocalPattern[] = [
  {
    patternId: 'm7-t16-p1',
    patternLabel: 'সাইন সূত্র ও পরিব্যাসার্ধ (a = 2R sin A)',
    generate: (rng, stage) => {
      const mode = pick([0, 1], rng);
      if (mode === 0) {
        const R = pick([1, 2, 4, 6], rng);
        const ans = R === 1 ? '$\\sqrt{3}$' : `$${R}\\sqrt{3}$`;
        return makeSmart(
          16,
          'm7-t16-p1',
          'সমবাহু ত্রিভুজ ও পরিব্যাসার্ধ',
          `$${R}$ একক ব্যাসার্ধের বৃত্তে অন্তর্লিখিত সমবাহু ত্রিভুজের বাহুর দৈর্ঘ্য কত?`,
          ans,
          [
            `$${R}$`,
            `$${R === 1 ? '\\frac{\\sqrt{3}}{2}' : `${R}\\sqrt{2}`}$`,
            `$${2 * R}$`,
            `$${R === 1 ? '\\frac{3}{2}' : `${2 * R}\\sqrt{3}`}$`,
          ],
          '$a = 2R\\sin 60^\\circ = \\sqrt{3}R$',
          'সমবাহু ত্রিভুজের বাহু সবসময় পরিব্যাসার্ধের $\\sqrt{3}$ গুণ।',
          [`$a = \\sqrt{3} \\times ${R} = ${ans.replace(/\$/g, '')}$`],
          rng,
          stage
        );
      }
      const k = pick([10, 16, 20, 24], rng);
      const R = k / 2;
      return makeSmart(
        16,
        'm7-t16-p1',
        'সাইন সূত্র থেকে পরিব্যাসার্ধ $R$',
        `$\\triangle ABC$-এ $\\frac{\\sin A}{a} = \\frac{1}{${k}}$ হলে পরিবৃত্তের ব্যাসার্ধ কত?`,
        `$${R}$`,
        [`$${k}$`, `$${2 * k}$`, `$${R / 2}$`, `$${R + 4}$`],
        '$\\frac{a}{\\sin A} = 2R$',
        '$2R = k$ হওয়ায় পরিব্যাসার্ধ সরাসরি অর্ধেক $\\frac{k}{2}$।',
        [`$2R = ${k} \\implies R = ${R}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t16-p2',
    patternLabel: 'কোসাইন সূত্রের জাদুকরী ট্রিপলেট (60°/120°)',
    generate: (rng, stage) => {
      const cases = [
        { sides: '3, 5, 7', ask: 'বৃহত্তম কোণ', ang: '120^\\circ', s: '$\\cos C = \\frac{9+25-49}{30} = -\\frac{1}{2} \\implies 120^\\circ$' },
        { sides: '7, 8, 13', ask: 'বৃহত্তম কোণ', ang: '120^\\circ', s: '$\\cos C = \\frac{49+64-169}{112} = -\\frac{1}{2} \\implies 120^\\circ$' },
        { sides: '5, 7, 8', ask: '$7$ বাহুর বিপরীত কোণ', ang: '60^\\circ', s: '$\\cos B = \\frac{25+64-49}{80} = \\frac{1}{2} \\implies 60^\\circ$' },
        { sides: '3, 7, 8', ask: '$7$ বাহুর বিপরীত কোণ', ang: '60^\\circ', s: '$\\cos B = \\frac{9+64-49}{48} = \\frac{1}{2} \\implies 60^\\circ$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        16,
        'm7-t16-p2',
        'কোসাইন সূত্র ট্রিপলেট',
        `কোনো ত্রিভুজের তিন বাহু $${c.sides}$ একক হলে ${c.ask} কত?`,
        `$${c.ang}$`,
        ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$', c.ang === '120^\\circ' ? '$60^\\circ$' : '$120^\\circ$'],
        '$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$',
        'চেনা কোসাইন ট্রিপলেট দিয়ে ৩ সেকেন্ডে কোণ বের হয়।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t16-p3',
    patternLabel: '(a+b+c)(b+c−a) = k·bc কোণ শর্টকাট',
    generate: (rng, stage) => {
      const cases = [
        { k: 3, ang: '60^\\circ', cosVal: '\\frac{1}{2}' },
        { k: 2, ang: '90^\\circ', cosVal: '0' },
        { k: 1, ang: '120^\\circ', cosVal: '-\\frac{1}{2}' },
      ];
      const c = pick(cases, rng);
      const rhs = c.k === 1 ? 'bc' : `${c.k}bc`;
      return makeSmart(
        16,
        'm7-t16-p3',
        '$(a+b+c)(b+c-a) = kbc$',
        `$\\triangle ABC$-এ $(a + b + c)(b + c - a) = ${rhs}$ হলে $A$ কোণের মান কত?`,
        `$${c.ang}$`,
        ['$30^\\circ$', '$45^\\circ$', c.ang === '60^\\circ' ? '$90^\\circ$' : '$60^\\circ$', c.ang === '120^\\circ' ? '$75^\\circ$' : '$120^\\circ$'],
        '$\\cos A = \\frac{k - 2}{2}$',
        `বিস্তার করলে $b^2+c^2-a^2=(${c.k}-2)bc$, তাই $\\cos A = \\frac{${c.k}-2}{2} = ${c.cosVal}$।`,
        [`$\\cos A = ${c.cosVal} \\implies A = ${c.ang}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t16-p4',
    patternLabel: 'বাহু থেকে ত্রিভুজের ধরন (সমকোণী/স্থূলকোণী/সূক্ষ্মকোণী)',
    generate: (rng, stage) => {
      const cases = [
        { sides: '5, 12, 13', kind: 'সমকোণী', s: '$5^2 + 12^2 = 169 = 13^2 \\implies$ সমকোণী' },
        { sides: '8, 15, 17', kind: 'সমকোণী', s: '$8^2 + 15^2 = 289 = 17^2 \\implies$ সমকোণী' },
        { sides: '3, 5, 7', kind: 'স্থূলকোণী', s: '$3^2 + 5^2 = 34 < 49 = 7^2 \\implies$ স্থূলকোণী' },
        { sides: '4, 6, 9', kind: 'স্থূলকোণী', s: '$4^2 + 6^2 = 52 < 81 = 9^2 \\implies$ স্থূলকোণী' },
        { sides: '5, 6, 7', kind: 'সূক্ষ্মকোণী', s: '$5^2 + 6^2 = 61 > 49 = 7^2 \\implies$ সূক্ষ্মকোণী' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        16,
        'm7-t16-p4',
        'ত্রিভুজ শনাক্তকরণ',
        `কোনো ত্রিভুজের বাহুত্রয় $${c.sides}$ একক হলে ত্রিভুজটি কোন ধরনের?`,
        c.kind,
        ['সমকোণী', 'স্থূলকোণী', 'সূক্ষ্মকোণী', 'সমবাহু'],
        '$a^2 + b^2 \\;\\{=, <, >\\}\\; c^2 \\implies$ সমকোণী / স্থূলকোণী / সূক্ষ্মকোণী',
        'ছোট দুই বাহুর বর্গের যোগফলকে বড় বাহুর বর্গের সাথে তুলনা করো।',
        [c.s],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t16-p5',
    patternLabel: 'হেরনের সূত্র (৩ বাহু থেকে ক্ষেত্রফল)',
    generate: (rng, stage) => {
      const cases = [
        { sides: '5, 6, 7', sVal: 9, ans: '$6\\sqrt{6}$', w: ['$12\\sqrt{6}$', '$3\\sqrt{6}$', '$5\\sqrt{6}$', '$18$'] },
        { sides: '13, 14, 15', sVal: 21, ans: '$84$', w: ['$42$', '$90$', '$72$', '$64$'] },
        { sides: '7, 8, 9', sVal: 12, ans: '$12\\sqrt{5}$', w: ['$6\\sqrt{5}$', '$24\\sqrt{5}$', '$12\\sqrt{3}$', '$36$'] },
        { sides: '5, 5, 6', sVal: 8, ans: '$12$', w: ['$15$', '$24$', '$10$', '$16$'] },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        16,
        'm7-t16-p5',
        'হেরনের ক্ষেত্রফল সূত্র',
        `কোনো ত্রিভুজের বাহুগুলোর দৈর্ঘ্য $${c.sides}$ একক হলে ক্ষেত্রফল কত বর্গ একক?`,
        c.ans,
        c.w,
        '$\\Delta = \\sqrt{s(s-a)(s-b)(s-c)},\\; s = \\frac{a+b+c}{2}$',
        `অর্ধপরিসীমা $s=${c.sVal}$ বসিয়ে গুণফল না করে বর্গ সংখ্যাগুলো বাইরে আনো।`,
        [`$s = ${c.sVal} \\implies \\Delta = ${c.ans.replace(/\$/g, '')}$`],
        rng,
        stage
      );
    },
  },
  {
    patternId: 'm7-t16-p6',
    patternLabel: 'সমকোণী ত্রিভুজ অভেদ ও সাইন সূত্র',
    generate: (rng, stage) => {
      const cases = [
        { q: '$\\triangle ABC$-এ $\\cos A + \\cos B = \\sin C$ হলে ত্রিভুজটি কোন ধরনের?', ans: 'সমকোণী', w: ['সূক্ষ্মকোণী', 'স্থূলকোণী', 'সমবাহু', 'কোনোটিই নয়'], f: '$\\cos A + \\cos B = \\sin C \\iff \\text{সমকোণী}$', s: '$A=90^\\circ, B+C=90^\\circ$ বসালে $0+\\sin C = \\sin C$ সিদ্ধ হয়।' },
        { q: '$\\triangle ABC$ একটি সমকোণী ত্রিভুজ হলে $\\cos^2 A + \\cos^2 B + \\cos^2 C$ এর মান কত?', ans: '$1$', w: ['$0$', '$\\frac{1}{2}$', '$2$', '$-1$'], f: 'সমকোণীতে $\\cos^2 A + \\cos^2 B + \\cos^2 C = 1$', s: '$C=90^\\circ, B=90^\\circ-A \\implies \\cos^2 A + \\sin^2 A + 0 = 1$' },
        { q: '$\\triangle ABC$-এ $\\frac{1}{a+c} + \\frac{1}{b+c} = \\frac{3}{a+b+c}$ হলে $C$ কোণ কত?', ans: '$60^\\circ$', w: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$', '$120^\\circ$'], f: '$a^2 + b^2 - c^2 = ab \\implies \\cos C = \\frac{1}{2}$', s: 'বজ্রগুণনে $a^2+b^2-c^2=ab \\implies C = 60^\\circ$' },
      ];
      const c = pick(cases, rng);
      return makeSmart(
        16,
        'm7-t16-p6',
        'ত্রিভুজ অভেদ শর্টকাট',
        c.q,
        c.ans,
        c.w,
        c.f,
        'ত্রিভুজের ক্লাসিক ভার্সিটি অভেদ—শর্ত দেখলেই ২ সেকেন্ডে উত্তর।',
        [c.s],
        rng,
        stage
      );
    },
  },
];

export const CH07_TRIGONOMETRY_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  8: toSmartDefs(T8_SMART),
  9: toSmartDefs(T9_SMART),
  10: toSmartDefs(T10_SMART),
  11: toSmartDefs(T11_SMART),
  12: toSmartDefs(T12_SMART),
  13: toSmartDefs(T13_SMART),
  14: toSmartDefs(T14_SMART),
  15: toSmartDefs(T15_SMART),
  16: toSmartDefs(T16_SMART),
};
