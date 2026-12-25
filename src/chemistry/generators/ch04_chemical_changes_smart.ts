import type { GeneratedQuestion, SmartPatternDef, SmartStage } from '../types';

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function buildOptions(
  correct: string,
  distractors: readonly string[],
  rng: () => number
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const unique: string[] = [correct];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) {
      unique.push(d);
    }
    if (unique.length === 4) break;
  }
  while (unique.length < 4) {
    unique.push(`$${unique.length + 11}$`);
  }
  const items = unique.slice(0, 4).map((text, idx) => ({ text, isCorrect: idx === 0 }));
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const correctIndex = items.findIndex((x) => x.isCorrect) as 0 | 1 | 2 | 3;
  return {
    options: [items[0].text, items[1].text, items[2].text, items[3].text],
    correctIndex,
  };
}

function makeQ(
  typeId: number,
  patternIndex: number,
  patternId: string,
  patternLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: () => number
): GeneratedQuestion {
  const { options, correctIndex } = buildOptions(correct, distractors, rng);
  return {
    signature: `ch04-smart-t${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e6)}`,
    typeId,
    formulaIndex: patternIndex,
    formulaLabel: patternLabel,
    patternId,
    patternLabel,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

function roundStr(n: number, dec = 2): string {
  const factor = Math.pow(10, dec);
  const v = Math.round(n * factor) / factor;
  return Number.isInteger(v) ? String(v) : v.toFixed(dec).replace(/\.?0+$/, '');
}

// =========================================================================
// TYPE 22 SMART PATTERNS (10 patterns)
// =========================================================================
const T22_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t22-p1',
    label: 'তাৎক্ষণিক হার ও স্টয়কিওমেট্রি',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4], rng);
      const b = pick([1, 2, 3], rng);
      const rA = pick([0.04, 0.06, 0.08, 0.12], rng) * a;
      const rB = (b / a) * rA;
      const ans = `$${roundStr(rB, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$`;
      return makeQ(
        22, 0, 'c04-t22-p1', 'তাৎক্ষণিক হার ও স্টয়কিওমেট্রি', stage,
        `$${a}A \\to ${b}B$ বিক্রিয়ায় $A$-এর বিলোপের হার $${roundStr(rA, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$ হলে $B$ উৎপাদনের হার কত?`,
        ans,
        [
          `$${roundStr(rA, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$`,
          `$${roundStr((a / b) * rA + 0.01, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$`,
          `$${roundStr(rB * 2 + 0.02, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$`,
        ],
        '$\\frac{1}{a}\\left(-\\frac{d[A]}{dt}\\right) = \\frac{1}{b}\\left(+\\frac{d[B]}{dt}\\right)$',
        `$B$ উৎপাদনের হার $= \\frac{${b}}{${a}} \\times ${roundStr(rA, 3)} = ${roundStr(rB, 3)}\\text{ mol L}^{-1}\\text{s}^{-1}$।`,
        [`প্রথমে বিক্রিয়ার সাধারণ হার $= ${roundStr(rA / a, 3)}$`, `এরপর সহগ $${b}$ দিয়ে গুণ করে পাই $${roundStr(rB, 3)}$`],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p2',
    label: 'হার ধ্রুবক (k)-এর একক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { n: 0, label: 'শূন্য (০য়)', unit: '$\\text{mol L}^{-1}\\text{s}^{-1}$' },
        { n: 1, label: '১ম', unit: '$\\text{s}^{-1}$' },
        { n: 2, label: '২য়', unit: '$\\text{L mol}^{-1}\\text{s}^{-1}$' },
        { n: 3, label: '৩য়', unit: '$\\text{L}^2\\text{mol}^{-2}\\text{s}^{-1}$' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        22, 1, 'c04-t22-p2', 'হার ধ্রুবক (k)-এর একক', stage,
        `${item.label} ক্রম বিক্রিয়ার হার ধ্রুবক $k$-এর একক নিচের কোনটি?`,
        item.unit,
        cases.filter((c) => c.n !== item.n).map((c) => c.unit),
        '$\\text{Unit of } k = (\\text{mol L}^{-1})^{1-n}\\text{s}^{-1}$',
        `$n = ${item.n}$ বসালে একক হয় ${item.unit}।`,
        [`সূত্রে $1 - n = ${1 - item.n}$ বসিয়ে পাই ${item.unit}`],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p3',
    label: '১ম ক্রম বিক্রিয়ার অর্ধায়ু (t1/2)',
    generate: (stage, rng = Math.random) => {
      const k = pick([0.001, 0.002, 0.005, 0.01, 0.02, 0.0693, 0.693], rng);
      const tHalf = 0.693 / k;
      return makeQ(
        22, 2, 'c04-t22-p3', '১ম ক্রম বিক্রিয়ার অর্ধায়ু (t1/2)', stage,
        `একটি ১ম ক্রম বিক্রিয়ার হার ধ্রুবক $k = ${k}\\text{ s}^{-1}$ হলে বিক্রিয়াটির অর্ধায়ু ($t_{1/2}$) কত সেকেন্ড?`,
        `$${roundStr(tHalf, 2)}\\text{ s}$`,
        [
          `$${roundStr(tHalf * 2, 2)}\\text{ s}$`,
          `$${roundStr(tHalf / 2, 2)}\\text{ s}$`,
          `$${roundStr(1 / k, 2)}\\text{ s}$`,
        ],
        '$t_{1/2} = \\frac{0.693}{k}$',
        `$t_{1/2} = \\frac{0.693}{${k}} = ${roundStr(tHalf, 2)}\\text{ s}$।`,
        ['১ম ক্রমের অর্ধায়ু প্রাথমিক ঘনমাত্রার ওপর নির্ভর করে না'],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p4',
    label: 'অর্ধায়ু থেকে হার ধ্রুবক (k)',
    generate: (stage, rng = Math.random) => {
      const tHalf = pick([10, 20, 30, 69.3, 100, 693], rng);
      const k = 0.693 / tHalf;
      return makeQ(
        22, 3, 'c04-t22-p4', 'অর্ধায়ু থেকে হার ধ্রুবক (k)', stage,
        `একটি ১ম ক্রম বিক্রিয়ার অর্ধায়ু $${tHalf}\\text{ s}$ হলে হার ধ্রুবক $k$-এর মান কত?`,
        `$${roundStr(k, 4)}\\text{ s}^{-1}$`,
        [
          `$${roundStr(k * 2, 4)}\\text{ s}^{-1}$`,
          `$${roundStr(k / 2, 4)}\\text{ s}^{-1}$`,
          `$${roundStr(1 / tHalf, 4)}\\text{ s}^{-1}$`,
        ],
        '$k = \\frac{0.693}{t_{1/2}}$',
        `$k = \\frac{0.693}{${tHalf}} = ${roundStr(k, 4)}\\text{ s}^{-1}$।`,
        ['$t_{1/2}$ সেকেন্ডে থাকলে $k$-এর একক $\\text{s}^{-1}$'],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p5',
    label: '১ম ক্রমে ৭৫%/৮৭.৫% সম্পন্ন সময়',
    generate: (stage, rng = Math.random) => {
      const tHalf = pick([5, 10, 15, 20, 25], rng);
      const target = pick([
        { pct: 75, mult: 2 },
        { pct: 87.5, mult: 3 },
        { pct: 93.75, mult: 4 },
      ], rng);
      const ansVal = tHalf * target.mult;
      return makeQ(
        22, 4, 'c04-t22-p5', '১ম ক্রমে ৭৫%/৮৭.৫% সম্পন্ন সময়', stage,
        `একটি ১ম ক্রম বিক্রিয়ার অর্ধায়ু $${tHalf}\\text{ min}$ হলে $${target.pct}\\%$ সম্পন্ন হতে কত সময় লাগবে?`,
        `$${ansVal}\\text{ min}$`,
        [
          `$${tHalf * (target.mult + 1)}\\text{ min}$`,
          `$${tHalf * (target.mult - 1)}\\text{ min}$`,
          `$${roundStr(tHalf * 1.5, 1)}\\text{ min}$`,
        ],
        '$t_{75\\%} = 2t_{1/2},\\ t_{87.5\\%} = 3t_{1/2},\\ t_{93.75\\%} = 4t_{1/2}$',
        `$${target.pct}\\%$ সম্পন্ন মানে $${target.mult}$টি অর্ধায়ু, তাই সময় $= ${target.mult} \\times ${tHalf} = ${ansVal}\\text{ min}$।`,
        [`অবশিষ্ট অংশ $= \\frac{1}{2^{${target.mult}}}$, তাই মোট $${target.mult}$ গুণ অর্ধায়ু লাগে`],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p6',
    label: 'প্রতি ১০°C বৃদ্ধিতে বিক্রিয়ার হার',
    generate: (stage, rng = Math.random) => {
      const steps = pick([2, 3, 4], rng);
      const t1 = pick([20, 25, 30], rng);
      const t2 = t1 + steps * 10;
      const mult = Math.pow(2, steps);
      return makeQ(
        22, 5, 'c04-t22-p6', 'প্রতি ১০°C বৃদ্ধিতে বিক্রিয়ার হার', stage,
        `প্রতি $10^\\circ\\text{C}$ বৃদ্ধিতে বিক্রিয়ার হার দ্বিগুণ হলে তাপমাত্রা $${t1}^\\circ\\text{C}$ থেকে $${t2}^\\circ\\text{C}$ করলে হার কত গুণ বাড়বে?`,
        `$${mult}$ গুণ`,
        [`$${steps * 2}$ গুণ`, `$${mult * 2}$ গুণ`, `$${mult / 2}$ গুণ`],
        '$\\text{হারের গুণিতক} = 2^{\\Delta T / 10}$',
        `$\\Delta T = ${t2} - ${t1} = ${steps * 10}^\\circ\\text{C}$, তাই হার বাড়বে $2^{${steps}} = ${mult}$ গুণ।`,
        ['তাপমাত্রার পার্থক্যকে $10$ দিয়ে ভাগ করে $2$-এর ঘাত হিসেবে বসাও'],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p7',
    label: 'হার সমীকরণে ঘনমাত্রার ঘাত',
    generate: (stage, rng = Math.random) => {
      const m = pick([1, 2], rng);
      const n = pick([1, 2], rng);
      const factorA = pick([2, 3], rng);
      const scale = Math.pow(factorA, m);
      return makeQ(
        22, 6, 'c04-t22-p7', 'হার সমীকরণে ঘনমাত্রার ঘাত', stage,
        `কোনো বিক্রিয়ার হার সমীকরণ $r = k[A]^{${m}}[B]^{${n}}$। $[B]$ স্থির রেখে $[A]$ ঘনমাত্রা $${factorA}$ গুণ করলে বিক্রিয়ার হার কত গুণ হবে?`,
        `$${scale}$ গুণ`,
        [`$${factorA * (m + n)}$ গুণ`, `$${Math.pow(factorA, m + n)}$ গুণ`, `$${scale + 1}$ গুণ`],
        '$\\frac{r_2}{r_1} = \\left(\\frac{[A]_2}{[A]_1}\\right)^m$',
        `$[A]$ $${factorA}$ গুণ করলে হার হবে $${factorA}^{${m}} = ${scale}$ গুণ।`,
        [`$A$-এর সাপেক্ষে ক্রম $${m}$, তাই $${factorA}^{${m}} = ${scale}$`],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p8',
    label: 'বিক্রিয়ার সামগ্রিক ক্রম নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const m = pick([1, 2, 0.5], rng);
      const n = pick([0, 1, 1.5], rng);
      const total = m + n;
      return makeQ(
        22, 7, 'c04-t22-p8', 'বিক্রিয়ার সামগ্রিক ক্রম নির্ণয়', stage,
        `$r = k[A]^{${m}}[B]^{${n}}$ হার সমীকরণ বিশিষ্ট বিক্রিয়ার সামগ্রিক ক্রম কত?`,
        `$${roundStr(total, 1)}$`,
        [`$${roundStr(total + 1, 1)}$`, `$${roundStr(Math.abs(m - n) + 0.5, 1)}$`, `$${roundStr(total + 2, 1)}$`],
        'সামগ্রিক ক্রম $= m + n$',
        `ঘাতগুলোর যোগফল $= ${m} + ${n} = ${roundStr(total, 1)}$।`,
        ['ক্রম ভগ্নাংশ, শূন্য বা পূর্ণসংখ্যা হতে পারে'],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p9',
    label: 'সক্রিয়ণ শক্তি (Ea) ও হার',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { q: 'দুটি বিক্রিয়ার মধ্যে যেটির সক্রিয়ণ শক্তি ($E_a$) কম, সেই বিক্রিয়ার গতি কীরূপ হয়?', ans: 'অধিক দ্রুতগতির', dist: ['অধিক মন্থরগতির', 'গতি শূন্য', 'সক্রিয়ণ শক্তির ওপর নির্ভরশীল নয়'] },
        { q: 'আর্হেনিয়াস সমীকরণ $k = Ae^{-E_a/RT}$-এ $\\ln k$ বনাম $\\frac{1}{T}$ লেখচিত্রের ঢাল কত?', ans: '$-\\frac{E_a}{R}$', dist: ['$+\\frac{E_a}{R}$', '$-\\frac{E_a}{2.303R}$', '$-\\frac{R}{E_a}$'] },
      ];
      const item = pick(pairs, rng);
      return makeQ(
        22, 8, 'c04-t22-p9', 'সক্রিয়ণ শক্তি (Ea) ও হার', stage,
        item.q,
        item.ans,
        item.dist,
        '$k = Ae^{-E_a/RT} \\Rightarrow \\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T}$',
        'সক্রিয়ণ শক্তি কম হলে বেশি অণু শক্তি-বাধা অতিক্রম করে দ্রুত উৎপাদ তৈরি করে; আর $\\ln k$ বনাম $1/T$-এর ঢাল $-E_a/R$।',
        ['$\\log_{10} k$ বনাম $1/T$ হলে ঢাল হতো $-\\frac{E_a}{2.303R}$'],
        rng
      );
    },
  },
  {
    id: 'c04-t22-p10',
    label: 'n অর্ধায়ু পর অবশিষ্ট ঘনমাত্রা',
    generate: (stage, rng = Math.random) => {
      const c0 = pick([0.8, 1.6, 3.2, 4.0], rng);
      const n = pick([2, 3, 4], rng);
      const rem = c0 / Math.pow(2, n);
      return makeQ(
        22, 9, 'c04-t22-p10', 'n অর্ধায়ু পর অবশিষ্ট ঘনমাত্রা', stage,
        `একটি ১ম ক্রম বিক্রিয়কের প্রাথমিক ঘনমাত্রা $${c0}\\text{ M}$ হলে $${n}$টি অর্ধায়ু পর অবশিষ্ট ঘনমাত্রা কত হবে?`,
        `$${roundStr(rem, 3)}\\text{ M}$`,
        [
          `$${roundStr(c0 / n, 3)}\\text{ M}$`,
          `$${roundStr(rem * 2, 3)}\\text{ M}$`,
          `$${roundStr(rem / 2, 3)}\\text{ M}$`,
        ],
        '$[A]_t = \\frac{[A]_0}{2^n}$',
        `$${n}$টি অর্ধায়ু পর অবশিষ্ট ঘনমাত্রা $= \\frac{${c0}}{2^{${n}}} = ${roundStr(rem, 3)}\\text{ M}$।`,
        ['প্রতি অর্ধায়ুতে ঘনমাত্রা ঠিক অর্ধেক হয়'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 23 SMART PATTERNS (8 patterns)
// =========================================================================
const T23_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t23-p1',
    label: 'প্রভাবকের ক্রিয়াকৌশল (Ea হ্রাস)',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'ধনাত্মক প্রভাবক কীভাবে রাসায়নিক বিক্রিয়ার গতি বৃদ্ধি করে?', a: 'বিকল্প পথে সক্রিয়ণ শক্তি ($E_a$) কমিয়ে', d: ['বিক্রিয়া তাপ ($\\Delta H$) কমিয়ে', 'সাম্যধ্রুবক ($K_c$) বাড়িয়ে', 'বিক্রিয়কের ঘনমাত্রা বাড়িয়ে'] },
        { q: 'উভমুখী বিক্রিয়ায় প্রভাবক যোগ করলে সাম্যধ্রুবক ($K_c$)-এর কী পরিবর্তন হয়?', a: 'অপরিবর্তিত থাকে', d: ['বৃদ্ধি পায়', 'হ্রাস পায়', 'শূন্য হয়ে যায়'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        23, 0, 'c04-t23-p1', 'প্রভাবকের ক্রিয়াকৌশল (Ea হ্রাস)', stage,
        item.q, item.a, item.d,
        'প্রভাবক কেবল $E_a$ কমায়; $\\Delta H$ ও $K_c$ অপরিবর্তিত থাকে',
        'প্রভাবক সম্মুখ ও পশ্চাৎ উভয় বিক্রিয়ার হার সমানভাবে বাড়িয়ে দ্রুত সাম্যাবস্থা আনে, কিন্তু সাম্যের অবস্থান বা $K_c$ বদলায় না।',
        ['কেবল তাপমাত্রা বদলালে $K_c$ পরিবর্তিত হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p2',
    label: 'শিল্পোৎপাদনে ব্যবহৃত প্রভাবক',
    generate: (stage, rng = Math.random) => {
      const rows = [
        { proc: 'হেবার প্রণালিতে $\\text{NH}_3$ উৎপাদন', cat: '$\\text{Fe}$ চূর্ণ (সহায়ক $\\text{Mo/Al}_2\\text{O}_3$)' },
        { proc: 'স্পর্শ প্রণালিতে $\\text{H}_2\\text{SO}_4$ উৎপাদন', cat: '$\\text{V}_2\\text{O}_5$ বা $\\text{Pt}$' },
        { proc: 'অসওয়াল্ড প্রণালিতে $\\text{HNO}_3$ উৎপাদন', cat: '$\\text{Pt}-\\text{Rh}$ তারজালি' },
        { proc: 'উদ্ভিজ্জ তেল থেকে বনস্পতি ঘি তৈরি', cat: '$\\text{Ni}$ চূর্ণ' },
      ];
      const item = pick(rows, rng);
      return makeQ(
        23, 1, 'c04-t23-p2', 'শিল্পোৎপাদনে ব্যবহৃত প্রভাবক', stage,
        `${item.proc}-এ কোন প্রভাবক ব্যবহৃত হয়?`,
        item.cat,
        rows.filter((r) => r.proc !== item.proc).map((r) => r.cat),
        'শিল্প বিক্রিয়া $\\leftrightarrow$ নির্দিষ্ট ধাতব/অক্সাইড প্রভাবক',
        `${item.proc}-এর মানক প্রভাবক হলো ${item.cat}।`,
        ['চারটি শিল্প-প্রভাবক মুখস্থ রাখলে ভার্সিটিতে নিশ্চিত কমন'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p3',
    label: 'ঋণাত্মক প্রভাবক ও প্রভাবক বিষ',
    generate: (stage, rng = Math.random) => {
      const items = [
        { q: '$\\text{H}_2\\text{O}_2$-এর বিয়োজন ধীর করতে কোন ঋণাত্মক প্রভাবক ব্যবহৃত হয়?', a: '$\\text{H}_3\\text{PO}_4$ বা গ্লিসারিন', d: ['$\\text{MnO}_2$', '$\\text{Fe}$ চূর্ণ', '$\\text{V}_2\\text{O}_5$'] },
        { q: 'স্পর্শ প্রণালিতে $\\text{Pt}$ প্রভাবকের জন্য কোনটি প্রভাবক বিষ হিসেবে কাজ করে?', a: '$\\text{As}_2\\text{O}_3$', d: ['$\\text{Mo}$', '$\\text{Al}_2\\text{O}_3$', '$\\text{Fe}_2\\text{O}_3$'] },
        { q: '$\\text{KMnO}_4$ ও অক্সালিক অ্যাসিডের বিক্রিয়ায় অটো-প্রভাবক (স্ব-প্রভাবক) কোনটি?', a: '$\\text{Mn}^{2+}$ আয়ন', d: ['$\\text{Fe}^{3+}$ আয়ন', '$\\text{SO}_4^{2-}$ আয়ন', '$\\text{K}^+$ আয়ন'] },
      ];
      const x = pick(items, rng);
      return makeQ(
        23, 2, 'c04-t23-p3', 'ঋণাত্মক প্রভাবক ও প্রভাবক বিষ', stage,
        x.q, x.a, x.d,
        'ঋণাত্মক প্রভাবক হার কমায়; প্রভাবক বিষ প্রভাবকের সক্রিয়তা নষ্ট করে',
        `সঠিক উত্তর: ${x.a}।`,
        ['$\\text{H}_3\\text{PO}_4$ ঋণাত্মক প্রভাবক, $\\text{As}_2\\text{O}_3$ বিষ, $\\text{Mn}^{2+}$ অটো-প্রভাবক'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p4',
    label: 'অ্যাটম ইকোনমি (%) গণনা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { rxn: '$A + B \\to C$ (সংযোজন বিক্রিয়া)', desired: 100, total: 100, pct: 100 },
        { rxn: 'কাঙ্ক্ষিত উৎপাদের ভর $60\\text{ g}$ ও মোট বিক্রিয়কের ভর $120\\text{ g}$', desired: 60, total: 120, pct: 50 },
        { rxn: 'কাঙ্ক্ষিত উৎপাদের ভর $80\\text{ g}$ ও মোট বিক্রিয়কের ভর $100\\text{ g}$', desired: 80, total: 100, pct: 80 },
        { rxn: 'কাঙ্ক্ষিত উৎপাদের ভর $45\\text{ g}$ ও মোট বিক্রিয়কের ভর $75\\text{ g}$', desired: 45, total: 75, pct: 60 },
      ];
      const c = pick(cases, rng);
      return makeQ(
        23, 3, 'c04-t23-p4', 'অ্যাটম ইকোনমি (%) গণনা', stage,
        `একটি বিক্রিয়ায় ${c.rxn} হলে অ্যাটম ইকোনমি কত শতাংশ?`,
        `$${c.pct}\\%$`,
        [`$${Math.max(10, c.pct - 20)}\\%$`, `$${c.pct === 100 ? 75 : 100}\\%$`, `$${c.pct === 50 ? 25 : 40}\\%$`],
        '$\\text{Atom Economy} = \\frac{\\text{কাঙ্ক্ষিত উৎপাদের ভর}}{\\text{মোট বিক্রিয়কের ভর}} \\times 100\\%$',
        `অ্যাটম ইকোনমি $= \\frac{${c.desired}}{${c.total}} \\times 100\\% = ${c.pct}\\%$।`,
        ['পুনর্বিন্যাস ও সংযোজন বিক্রিয়ার অ্যাটম ইকোনমি সর্বাধিক ($100\\%$)'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p5',
    label: 'গ্রিন কেমিস্ট্রির নীতি ও দ্রাবক',
    generate: (stage, rng = Math.random) => {
      const items = [
        { q: 'গ্রিন কেমিস্ট্রির মোট মূলনীতি কয়টি?', a: '$12$টি', d: ['$8$টি', '$10$টি', '$15$টি'] },
        { q: 'নিচের কোনটি সর্বাধিক নিরাপদ গ্রিন দ্রাবক হিসেবে ব্যবহৃত হয়?', a: 'সুপারক্রিটিক্যাল $\\text{CO}_2$ ও পানি', d: ['বেনজিন', 'ক্লোরোফর্ম ($\\text{CHCl}_3$)', 'কার্বন টেট্রাক্লোরাইড ($\\text{CCl}_4$)'] },
        { q: 'সবুজ রসায়নের জনক হিসেবে পরিচিত কে?', a: 'পল অ্যানাস্টাস (Paul Anastas)', d: ['লা-শাতেলিয়ার', 'ফ্রিৎস হেবার', 'অসওয়াল্ড'] },
      ];
      const item = pick(items, rng);
      return makeQ(
        23, 4, 'c04-t23-p5', 'গ্রিন কেমিস্ট্রির নীতি ও দ্রাবক', stage,
        item.q, item.a, item.d,
        'গ্রিন কেমিস্ট্রি: ১২টি নীতি, উচ্চ অ্যাটম ইকোনমি ও নিরাপদ দ্রাবক',
        `সঠিক তথ্য: ${item.a}।`,
        ['হ্যালোজেনেটেড দ্রাবক ($\\text{CCl}_4, \\text{CHCl}_3$) গ্রিন নয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p6',
    label: 'সাম্যাবস্থার গতিশীলতা বৈশিষ্ট্য',
    generate: (stage, rng = Math.random) => {
      const items = [
        { q: 'রাসায়নিক সাম্যাবস্থায় নিচের কোন শর্তটি সর্বদা সত্য?', a: 'সম্মুখ ও পশ্চাৎ বিক্রিয়ার হার সমান ($r_f = r_b$)', d: ['বিক্রিয়ক ও উৎপাদের ঘনমাত্রা সর্বদা সমান', 'বিক্রিয়া সম্পূর্ণ থেমে যায়', 'খোলা পাত্রে গ্যাসীয় সাম্যাবস্থা অর্জিত হয়'] },
        { q: 'কোন শর্তে গ্যাসীয় উভমুখী বিক্রিয়া সাম্যাবস্থায় পৌঁছাতে পারে?', a: 'আবদ্ধ পাত্রে স্থির তাপমাত্রায়', d: ['খোলা পাত্রে', 'অসীম চাপে কেবল', 'প্রভাবক ছাড়া কখনোই নয়'] },
      ];
      const item = pick(items, rng);
      return makeQ(
        23, 5, 'c04-t23-p6', 'সাম্যাবস্থার গতিশীলতা বৈশিষ্ট্য', stage,
        item.q, item.a, item.d,
        'সাম্যাবস্থা গতিশীল: $r_f = r_b$, ঘনমাত্রা স্থির (সমান হওয়া বাধ্যতামূলক নয়)',
        `সঠিক বৈশিষ্ট্য: ${item.a}।`,
        ['সাম্যাবস্থা উভয় দিক থেকেই অর্জন করা যায়'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p7',
    label: 'সমসত্ত্ব ও অসমসত্ত্ব প্রভাবন',
    generate: (stage, rng = Math.random) => {
      const isHomo = rng() < 0.5;
      if (isHomo) {
        return makeQ(
          23, 6, 'c04-t23-p7', 'সমসত্ত্ব ও অসমসত্ত্ব প্রভাবন', stage,
          'লেড চেম্বার প্রণালিতে $2\\text{SO}_2(g) + \\text{O}_2(g) \\xrightarrow{\\text{NO}(g)} 2\\text{SO}_3(g)$ কোন ধরনের প্রভাবন?',
          'সমসত্ত্ব প্রভাবন',
          ['অসমসত্ত্ব প্রভাবন', 'স্ব-প্রভাবন', 'আবিষ্ট প্রভাবন'],
          'বিক্রিয়ক ও প্রভাবক একই ভৌত দশায় থাকলে সমসত্ত্ব প্রভাবন',
          'এখানে বিক্রিয়ক ($\\text{SO}_2, \\text{O}_2$) ও প্রভাবক ($\\text{NO}$) সবাই গ্যাসীয় দশায়, তাই এটি সমসত্ত্ব প্রভাবন।',
          ['ভিন্ন ভৌত দশা (যেমন গ্যাসীয় বিক্রিয়ক + কঠিন $\\text{Fe}$ বা $\\text{V}_2\\text{O}_5$) হলে অসমসত্ত্ব প্রভাবন'],
          rng
        );
      }
      return makeQ(
        23, 6, 'c04-t23-p7', 'সমসত্ত্ব ও অসমসত্ত্ব প্রভাবন', stage,
        'হেবার প্রণালিতে $\\text{N}_2(g) + 3\\text{H}_2(g) \\xrightarrow{\\text{Fe}(s)} 2\\text{NH}_3(g)$ কোন ধরনের প্রভাবন?',
        'অসমসত্ত্ব প্রভাবন',
        ['সমসত্ত্ব প্রভাবন', 'স্ব-প্রভাবন', 'ঋণাত্মক প্রভাবন'],
        'বিক্রিয়ক ও প্রভাবক ভিন্ন ভৌত দশায় থাকলে অসমসত্ত্ব প্রভাবন',
        'বিক্রিয়ক গ্যাসীয় ($g$) কিন্তু প্রভাবক লোহা কঠিন ($s$), তাই এটি অসমসত্ত্ব প্রভাবন।',
        ['অধিকাংশ শিল্প বিক্রিয়ায় কঠিন ধাতব প্রভাবক ব্যবহৃত হয় (অসমসত্ত্ব)'],
        rng
      );
    },
  },
  {
    id: 'c04-t23-p8',
    label: 'একমুখী বনাম উভমুখী বিক্রিয়া',
    generate: (stage, rng = Math.random) => {
      const items = [
        { q: 'খোলা পাত্রে $\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)\\uparrow$ বিক্রিয়াটি কীরূপ?', a: 'একমুখী বিক্রিয়া', d: ['উভমুখী বিক্রিয়া', 'তাপোৎপাদী বিক্রিয়া', 'প্রশমন বিক্রিয়া'] },
        { q: 'যে বিক্রিয়ায় একটি উৎপাদ অধঃক্ষিপ্ত হয় (যেমন $\\text{AgCl}\\downarrow$), তা সাধারণত কীরূপ?', a: 'একমুখী বিক্রিয়া', d: ['উভমুখী বিক্রিয়া', 'গতিশীল সাম্যাবস্থা', 'অটো-প্রভাবিত বিক্রিয়া'] },
      ];
      const item = pick(items, rng);
      return makeQ(
        23, 7, 'c04-t23-p8', 'একমুখী বনাম উভমুখী বিক্রিয়া', stage,
        item.q, item.a, item.d,
        'গ্যাসীয় উৎপাদ বেরিয়ে গেলে বা অদ্রবণীয় অধঃক্ষেপ পড়লে বিক্রিয়া একমুখী হয়',
        'উৎপাদ বিক্রিয়া মাধ্যম থেকে অপসারিত হয়ে যাওয়ায় পশ্চাৎ বিক্রিয়া ঘটতে পারে না, ফলে তা একমুখী।',
        ['আবদ্ধ পাত্রে $\\text{CaCO}_3$ উত্তপ্ত করলে উভমুখী হতো'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 24 SMART PATTERNS (8 patterns)
// =========================================================================
const T24_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t24-p1',
    label: 'তাপোৎপাদী ও তাপহারীতে তাপমাত্রার প্রভাব',
    generate: (stage, rng = Math.random) => {
      const exo = rng() < 0.5;
      if (exo) {
        return makeQ(
          24, 0, 'c04-t24-p1', 'তাপোৎপাদী ও তাপহারীতে তাপমাত্রার প্রভাব', stage,
          '$A(g) + B(g) \\rightleftharpoons C(g),\\ \\Delta H = -92\\text{ kJ}$ বিক্রিয়ায় তাপমাত্রা বাড়ালে সাম্যাবস্থা কোন দিকে সরবে?',
          'বামদিকে (পশ্চাৎমুখী)',
          ['ডানদিকে (সম্মুখমুখী)', 'অপরিবর্তিত থাকবে', 'বিক্রিয়া থেমে যাবে'],
          'তাপোৎপাদী ($\\Delta H < 0$): তাপ বাড়ালে সাম্য বামে সরে, $K$ কমে',
          'তাপোৎপাদী বিক্রিয়ায় তাপ যেন উৎপাদের মতো কাজ করে; তাই তাপ বাড়ালে সাম্য বামদিকে সরে উৎপাদ কমায়।',
          ['তাপোৎপাদীতে বেশি উৎপাদ পেতে তুলনামূলক কম তাপমাত্রা অনুকূল'],
          rng
        );
      }
      return makeQ(
        24, 0, 'c04-t24-p1', 'তাপোৎপাদী ও তাপহারীতে তাপমাত্রার প্রভাব', stage,
        '$\\text{N}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{NO}(g),\\ \\Delta H = +180\\text{ kJ}$ বিক্রিয়ায় তাপমাত্রা বাড়ালে কী ঘটবে?',
        'সাম্যাবস্থা ডানদিকে সরে $\\text{NO}$ বাড়বে',
        ['সাম্যাবস্থা বামদিকে সরে $\\text{NO}$ কমবে', 'সাম্যের কোনো পরিবর্তন হবে না', '$K_c$-এর মান কমবে'],
        'তাপহারী ($\\Delta H > 0$): তাপ বাড়ালে সাম্য ডানে সরে, $K$ বাড়ে',
        'তাপহারী বিক্রিয়া তাপ শোষণ করে ঘটে, তাই তাপমাত্রা বাড়ালে সম্মুখ বিক্রিয়া ত্বরান্বিত হয়ে $\\text{NO}$ বাড়বে।',
        ['তাপহারী বিক্রিয়ায় তাপ বাড়লে $K_p$ ও $K_c$ উভয়ই বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p2',
    label: 'চাপের প্রভাব ও Δng',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { rxn: '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$', dn: -1, dir: 'ডানদিকে (সম্মুখমুখী)' },
        { rxn: '$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$', dn: 1, dir: 'বামদিকে (পশ্চাৎমুখী)' },
        { rxn: '$\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$', dn: 0, dir: 'কোনো পরিবর্তন হবে না' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        24, 1, 'c04-t24-p2', 'চাপের প্রভাব ও Δng', stage,
        `${item.rxn} বিক্রিয়ায় চাপ বৃদ্ধি করলে সাম্যাবস্থা কোন দিকে সরবে?`,
        item.dir,
        ['ডানদিকে (সম্মুখমুখী)', 'বামদিকে (পশ্চাৎমুখী)', 'কোনো পরিবর্তন হবে না', '$K_p$ মান বেড়ে যাবে'].filter((x) => x !== item.dir),
        'চাপ বাড়ালে সাম্যাবস্থা কম গ্যাসীয় মোলসংখ্যার দিকে সরে',
        `এখানে $\\Delta n_g = ${item.dn}$, তাই চাপ বাড়ালে সাম্যাবস্থা: ${item.dir}।`,
        ['$\\Delta n_g < 0 \\Rightarrow$ ডানে, $\\Delta n_g > 0 \\Rightarrow$ বামে, $\\Delta n_g = 0 \\Rightarrow$ প্রভাব নেই'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p3',
    label: 'চাপের প্রভাবমুক্ত বিক্রিয়া',
    generate: (stage, rng = Math.random) => {
      const zeroRxns = [
        '$\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$',
        '$\\text{N}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{NO}(g)$',
        '$\\text{CO}(g) + \\text{H}_2\\text{O}(g) \\rightleftharpoons \\text{CO}_2(g) + \\text{H}_2(g)$',
      ];
      const ans = pick(zeroRxns, rng);
      return makeQ(
        24, 2, 'c04-t24-p3', 'চাপের প্রভাবমুক্ত বিক্রিয়া', stage,
        'নিচের কোন গ্যাসীয় উভমুখী বিক্রিয়ায় চাপের কোনো প্রভাব নেই?',
        ans,
        [
          '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$',
          '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$',
          '$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$',
        ],
        '$\\Delta n_g = 0 \\Rightarrow$ চাপের কোনো প্রভাব নেই',
        `${ans} বিক্রিয়ায় বিক্রিয়ক ও উৎপাদে গ্যাসীয় মোলসংখ্যা সমান ($\\Delta n_g = 0$), তাই চাপের কোনো প্রভাব নেই।`,
        ['বাকি তিনটি বিক্রিয়ায় $\\Delta n_g \\neq 0$'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p4',
    label: 'হেবার প্রণালির অত্যাবশ্যকীয় শর্ত',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'হেবার প্রণালিতে $\\text{NH}_3$ শিল্পোৎপাদনে অত্যাবশ্যকীয় তাপমাত্রা ও চাপ কত?', a: '$450 - 550^\\circ\\text{C}$ ও $200\\text{ atm}$', d: ['$100^\\circ\\text{C}$ ও $1\\text{ atm}$', '$900^\\circ\\text{C}$ ও $5\\text{ atm}$', '$25^\\circ\\text{C}$ ও $10\\text{ atm}$'] },
        { q: 'হেবার প্রণালিতে $\\text{NH}_3$ উৎপাদন বাড়াতে কোন শর্তটি অনুকূল?', a: 'উচ্চ চাপ ও তুলনামূলক নিম্ন তাপমাত্রা', d: ['নিম্ন চাপ ও উচ্চ তাপমাত্রা', 'নিম্ন চাপ ও নিম্ন তাপমাত্রা', 'উচ্চ চাপ ও অতি উচ্চ তাপমাত্রা'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        24, 3, 'c04-t24-p4', 'হেবার প্রণালির অত্যাবশ্যকীয় শর্ত', stage,
        item.q, item.a, item.d,
        '$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3,\\ \\Delta H = -92\\text{ kJ},\\ \\Delta n_g = -2$',
        `তাপোৎপাদী ও মোলসংখ্যা হ্রাস পাওয়ায়: ${item.a}।`,
        ['প্রভাবক $\\text{Fe}$ চূর্ণ এবং সহায়ক $\\text{Mo/Al}_2\\text{O}_3$'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p5',
    label: 'স্পর্শ প্রণালির (SO3) শর্ত',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        24, 4, 'c04-t24-p5', 'স্পর্শ প্রণালির (SO3) শর্ত', stage,
        'স্পর্শ প্রণালিতে $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$ ($\\Delta H = -197\\text{ kJ}$) বিক্রিয়ার অত্যাবশ্যকীয় তাপমাত্রা ও চাপ কত?',
        '$450^\\circ\\text{C}$, $1 - 2\\text{ atm}$ ও $\\text{V}_2\\text{O}_5$ প্রভাবক',
        [
          '$450^\\circ\\text{C}$, $200\\text{ atm}$ ও $\\text{Fe}$ প্রভাবক',
          '$900^\\circ\\text{C}$, $5\\text{ atm}$ ও $\\text{Pt}-\\text{Rh}$ প্রভাবক',
          '$200^\\circ\\text{C}$, $50\\text{ atm}$ ও $\\text{Ni}$ প্রভাবক',
        ],
        'স্পর্শ প্রণালি: $450^\\circ\\text{C}$, $1-2\\text{ atm}$, $\\text{V}_2\\text{O}_5$',
        '$1-2\\text{ atm}$ চাপেই $98\\%$ রূপান্তর ঘটে বলে অযথা উচ্চ চাপ ব্যবহার করা হয় না।',
        ['অতিরিক্ত $\\text{O}_2$ যোগ করেও $\\text{SO}_3$ উৎপাদন বাড়ানো হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p6',
    label: 'ঘনমাত্রা পরিবর্তনে সাম্যের সরণ',
    generate: (stage, rng = Math.random) => {
      const addReactant = rng() < 0.5;
      return makeQ(
        24, 5, 'c04-t24-p6', 'ঘনমাত্রা পরিবর্তনে সাম্যের সরণ', stage,
        addReactant
          ? '$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$ সাম্যাবস্থায় অতিরিক্ত $\\text{N}_2$ যোগ করলে সাম্যাবস্থা কোন দিকে সরবে?'
          : '$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$ সাম্যাবস্থায় উৎপন্ন $\\text{NH}_3$ ক্রমাগত সরিয়ে নিলে সাম্যাবস্থা কোন দিকে সরবে?',
        'ডানদিকে (সম্মুখমুখী)',
        ['বামদিকে (পশ্চাৎমুখী)', 'অপরিবর্তিত থাকবে', '$K_c$ বেড়ে যাবে'],
        'বিক্রিয়ক বাড়ালে বা উৎপাদ সরালে সাম্যাবস্থা ডানদিকে সরে',
        'লা-শাতেলিয়ার নীতি অনুসারে প্রভাব প্রশমিত করতে বিক্রিয়া সম্মুখদিকে অগ্রসর হয়ে আরও $\\text{NH}_3$ তৈরি করবে।',
        ['ঘনমাত্রা বদলালে সাম্যের অবস্থান সরে, কিন্তু $K_c$ অপরিবর্তিত থাকে'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p7',
    label: 'স্থির আয়তনে নিষ্ক্রিয় গ্যাসের প্রভাব',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        24, 6, 'c04-t24-p7', 'স্থির আয়তনে নিষ্ক্রিয় গ্যাসের প্রভাব', stage,
        'স্থির আয়তনে কোনো গ্যাসীয় সাম্যাবস্থায় নিষ্ক্রিয় গ্যাস (যেমন $\\text{Ar}$) যোগ করলে সাম্যাবস্থার কী পরিবর্তন হয়?',
        'কোনো পরিবর্তন হয় না',
        ['সর্বদা ডানদিকে সরে', 'সর্বদা বামদিকে সরে', 'সাম্যধ্রুবক $K_p$ কমে যায়'],
        'স্থির আয়তনে নিষ্ক্রিয় গ্যাস যোগে আংশিক চাপ অপরিবর্তিত $\\Rightarrow$ সাম্যের পরিবর্তন নেই',
        'স্থির আয়তনে নিষ্ক্রিয় গ্যাস যোগ করলে বিক্রিয়ক ও উৎপাদের মোলার ঘনমাত্রা বদলায় না, তাই সাম্যের কোনো পরিবর্তন হয় না।',
        ['তবে স্থির চাপে নিষ্ক্রিয় গ্যাস যোগ করলে আয়তন বাড়ে ও সাম্য বেশি মোলের দিকে সরে'],
        rng
      );
    },
  },
  {
    id: 'c04-t24-p8',
    label: 'কোন নিয়ামক কেবল K পরিবর্তন করে',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        24, 7, 'c04-t24-p8', 'কোন নিয়ামক কেবল K পরিবর্তন করে', stage,
        'একটি নির্দিষ্ট উভমুখী বিক্রিয়ার সাম্যধ্রুবক ($K_p$ বা $K_c$)-এর মান নিচের কোনটির পরিবর্তনে পরিবর্তিত হয়?',
        'কেবল তাপমাত্রা',
        ['চাপ ও তাপমাত্রা', 'ঘনমাত্রা ও প্রভাবক', 'চাপ, ঘনমাত্রা ও প্রভাবক'],
        'সাম্যধ্রুবক $K$ কেবল তাপমাত্রার অপেক্ষক',
        'চাপ, ঘনমাত্রা বা প্রভাবক পরিবর্তন করলে সাম্যধ্রুবক $K$ বদলায় না — কেবল তাপমাত্রা পরিবর্তন করলে $K$ পরিবর্তিত হয়।',
        ['তাপোৎপাদীতে $T\\uparrow \\Rightarrow K\\downarrow$; তাপহারীতে $T\\uparrow \\Rightarrow K\\uparrow$'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 25 SMART PATTERNS (10 patterns)
// =========================================================================
const T25_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t25-p1',
    label: 'Kp ও Kc-এর সম্পর্ক (Δng দিয়ে)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { rxn: '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$', rel: '$K_p = K_c(RT)^{-2}$', dn: -2 },
        { rxn: '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$', rel: '$K_p = K_c(RT)^{-1}$', dn: -1 },
        { rxn: '$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$', rel: '$K_p = K_c(RT)$', dn: 1 },
        { rxn: '$\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$', rel: '$K_p = K_c$', dn: 0 },
      ];
      const item = pick(cases, rng);
      return makeQ(
        25, 0, 'c04-t25-p1', 'Kp ও Kc-এর সম্পর্ক (Δng দিয়ে)', stage,
        `${item.rxn} বিক্রিয়ার জন্য $K_p$ ও $K_c$-এর সঠিক সম্পর্ক কোনটি?`,
        item.rel,
        cases.filter((c) => c.dn !== item.dn).map((c) => c.rel),
        '$K_p = K_c(RT)^{\\Delta n_g}$',
        `গ্যাসীয় মোলসংখ্যার পরিবর্তন $\\Delta n_g = ${item.dn}$, তাই ${item.rel}।`,
        ['$\\Delta n_g = n_p(\\text{gas}) - n_r(\\text{gas})$'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p2',
    label: 'Kc থেকে Kp গাণিতিক হিসাব',
    generate: (stage, rng = Math.random) => {
      const kc = pick([2, 4, 5, 10], rng);
      const tC = pick([27, 127], rng);
      const T = tC + 273;
      const kp = kc * 0.0821 * T;
      return makeQ(
        25, 1, 'c04-t25-p2', 'Kc থেকে Kp গাণিতিক হিসাব', stage,
        `$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ বিক্রিয়ার $${tC}^\\circ\\text{C}$ তাপমাত্রায় $K_c = ${kc}\\text{ mol L}^{-1}$ হলে $K_p$ কত $\\text{atm}$?`,
        `$${roundStr(kp, 2)}\\text{ atm}$`,
        [
          `$${roundStr(kc / (0.0821 * T), 4)}\\text{ atm}$`,
          `$${roundStr(kp * 2, 2)}\\text{ atm}$`,
          `$${roundStr(kc * T, 1)}\\text{ atm}$`,
        ],
        '$K_p = K_c(RT)^{\\Delta n_g},\\quad R = 0.0821\\text{ L atm mol}^{-1}\\text{K}^{-1}$',
        `$\\Delta n_g = 2 - 1 = +1$ ও $T = ${T}\\text{ K}$; তাই $K_p = ${kc} \\times 0.0821 \\times ${T} = ${roundStr(kp, 2)}\\text{ atm}$।`,
        ['মনে রাখো: $0.0821 \\times 300 \\approx 24.63$ এবং $0.0821 \\times 400 \\approx 32.84$'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p3',
    label: 'Kc-এর একক নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { rxn: '$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$', unit: '$\\text{mol}^{-2}\\text{L}^2$', dn: -2 },
        { rxn: '$2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$', unit: '$\\text{mol}^{-1}\\text{L}$', dn: -1 },
        { rxn: '$\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$', unit: '$\\text{mol L}^{-1}$', dn: 1 },
        { rxn: '$\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$', unit: 'কোনো একক নেই', dn: 0 },
      ];
      const item = pick(cases, rng);
      return makeQ(
        25, 2, 'c04-t25-p3', 'Kc-এর একক নির্ণয়', stage,
        `${item.rxn} গ্যাসীয় বিক্রিয়ায় $K_c$-এর একক কোনটি?`,
        item.unit,
        cases.filter((c) => c.dn !== item.dn).map((c) => c.unit),
        '$\\text{Unit of } K_c = (\\text{mol L}^{-1})^{\\Delta n_g}$',
        `এখানে $\\Delta n_g = ${item.dn}$, তাই $K_c$-এর একক ${item.unit}।`,
        ['একইভাবে $K_p$-এর একক হলো $(\\text{atm})^{\\Delta n_g}$'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p4',
    label: 'Kp-এর একক নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { dn: -2, rxn: '$\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$', unit: '$\\text{atm}^{-2}$' },
        { dn: -1, rxn: '$2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3$', unit: '$\\text{atm}^{-1}$' },
        { dn: 1, rxn: '$\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$', unit: '$\\text{atm}$' },
        { dn: 0, rxn: '$\\text{N}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{NO}$', unit: 'এককবিহীন' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        25, 3, 'c04-t25-p4', 'Kp-এর একক নির্ণয়', stage,
        `${item.rxn} বিক্রিয়ায় $K_p$-এর একক কী হবে?`,
        item.unit,
        cases.filter((c) => c.dn !== item.dn).map((c) => c.unit),
        '$\\text{Unit of } K_p = (\\text{atm})^{\\Delta n_g}$',
        `$\\Delta n_g = ${item.dn}$ হওয়ায় $K_p$-এর একক ${item.unit}।`,
        ['$\\Delta n_g = 0$ হলে $K_p$ ও $K_c$ উভয়ই এককবিহীন'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p5',
    label: 'ঘনমাত্রা থেকে সরাসরি Kc',
    generate: (stage, rng = Math.random) => {
      const h2 = pick([1, 2, 4], rng);
      const i2 = pick([1, 2], rng);
      const hi = pick([4, 6, 8], rng);
      const kc = (hi * hi) / (h2 * i2);
      return makeQ(
        25, 4, 'c04-t25-p5', 'ঘনমাত্রা থেকে সরাসরি Kc', stage,
        `$\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$ সাম্যাবস্থায় $[\\text{H}_2]=${h2}\\text{ M}$, $[\\text{I}_2]=${i2}\\text{ M}$ এবং $[\\text{HI}]=${hi}\\text{ M}$ হলে $K_c$ কত?`,
        `$${roundStr(kc, 2)}$`,
        [`$${roundStr(hi / (h2 * i2), 2)}$`, `$${roundStr((h2 * i2) / (hi * hi), 3)}$`, `$${roundStr(kc * 2, 2)}$`],
        '$K_c = \\frac{[\\text{HI}]^2}{[\\text{H}_2][\\text{I}_2]}$',
        `$K_c = \\frac{${hi}^2}{${h2} \\times ${i2}} = ${roundStr(kc, 2)}$।`,
        ['উৎপাদের সহগ $2$ ঘাত হিসেবে বসবে'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p6',
    label: 'বিক্রিয়া উল্টালে বা গুণ করলে নতুন K',
    generate: (stage, rng = Math.random) => {
      const k = pick([4, 9, 16, 25], rng);
      const mode = pick(['reverse', 'half', 'double'] as const, rng);
      if (mode === 'reverse') {
        return makeQ(
          25, 5, 'c04-t25-p6', 'বিক্রিয়া উল্টালে বা গুণ করলে নতুন K', stage,
          `$A \\rightleftharpoons B$ বিক্রিয়ার সাম্যধ্রুবক $K = ${k}$ হলে বিপরীত বিক্রিয়া $B \\rightleftharpoons A$-এর সাম্যধ্রুবক কত?`,
          `$\\frac{1}{${k}}$`,
          [`$${k}$`, `$${k * k}$`, `$\\sqrt{${k}}$`],
          '$K_{\\text{reverse}} = \\frac{1}{K}$',
          `বিক্রিয়া উল্টালে সাম্যধ্রুবক ব্যস্তানুপাতিক হয়, তাই $K' = \\frac{1}{${k}}$।`,
          ['মনে রাখো: উল্টালে $1/K$, $n$ গুণ করলে $K^n$'],
          rng
        );
      }
      if (mode === 'half') {
        const root = Math.sqrt(k);
        return makeQ(
          25, 5, 'c04-t25-p6', 'বিক্রিয়া উল্টালে বা গুণ করলে নতুন K', stage,
          `$2A \\rightleftharpoons 2B$ বিক্রিয়ার সাম্যধ্রুবক $K = ${k}$ হলে $A \\rightleftharpoons B$ বিক্রিয়ার সাম্যধ্রুবক কত?`,
          `$${root}$`,
          [`$${k / 2}$`, `$${k * k}$`, `$\\frac{1}{${k}}$`],
          'সমীকরণকে $\\frac{1}{2}$ দিয়ে গুণ করলে $K\' = \\sqrt{K}$',
          `সমীকরণ অর্ধেক করায় $K' = K^{1/2} = \\sqrt{${k}} = ${root}$।`,
          ['সহগকে যত দিয়ে গুণ করবে, $K$-এর পাওয়ার তত হবে'],
          rng
        );
      }
      return makeQ(
        25, 5, 'c04-t25-p6', 'বিক্রিয়া উল্টালে বা গুণ করলে নতুন K', stage,
        `$A \\rightleftharpoons B$ বিক্রিয়ার সাম্যধ্রুবক $K = ${Math.sqrt(k)}$ হলে $2A \\rightleftharpoons 2B$ বিক্রিয়ার সাম্যধ্রুবক কত?`,
        `$${k}$`,
        [`$${2 * Math.sqrt(k)}$`, `$\\frac{1}{${k}}$`, `$${Math.sqrt(k)}$`],
        'সমীকরণ দ্বিগুণ করলে $K\' = K^2$',
        `$K' = (${Math.sqrt(k)})^2 = ${k}$।`,
        ['সহগ $n$ গুণ করলে $K$ হয় $K^n$, $nK$ নয়!'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p7',
    label: 'PCl5 বিয়োজন মাত্রা (α) ও Kp',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([0.2, 0.5], rng);
      const P = pick([1, 2, 3], rng);
      const kp = (alpha * alpha * P) / (1 - alpha * alpha);
      return makeQ(
        25, 6, 'c04-t25-p7', 'PCl5 বিয়োজন মাত্রা (α) ও Kp', stage,
        `$${P}\\text{ atm}$ চাপে $\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$ বিক্রিয়ায় বিয়োজন মাত্রা $${alpha * 100}\\%$ হলে $K_p$ কত $\\text{atm}$?`,
        `$${roundStr(kp, 3)}\\text{ atm}$`,
        [
          `$${roundStr(alpha * P, 3)}\\text{ atm}$`,
          `$${roundStr((4 * alpha * alpha * P) / (1 - alpha * alpha), 3)}\\text{ atm}$`,
          `$${roundStr((alpha * alpha) / P, 3)}\\text{ atm}$`,
        ],
        '$K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2}$',
        `$K_p = \\frac{(${alpha})^2 \\times ${P}}{1 - (${alpha})^2} = ${roundStr(kp, 3)}\\text{ atm}$।`,
        ['$\\text{PCl}_5$ বিয়োজনে $K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2}$ শর্টকাট সূত্রটি সরাসরি বসাও'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p8',
    label: 'N2O4 বিয়োজনে Kp রাশিমালা',
    generate: (stage, rng = Math.random) => {
      const alpha = pick([0.2, 0.5], rng);
      const P = pick([1, 3], rng);
      const kp = (4 * alpha * alpha * P) / (1 - alpha * alpha);
      return makeQ(
        25, 7, 'c04-t25-p8', 'N2O4 বিয়োজনে Kp রাশিমালা', stage,
        `$${P}\\text{ atm}$ চাপে $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$ বিক্রিয়ায় $\\alpha = ${alpha}$ হলে $K_p$ কত $\\text{atm}$?`,
        `$${roundStr(kp, 3)}\\text{ atm}$`,
        [
          `$${roundStr((alpha * alpha * P) / (1 - alpha * alpha), 3)}\\text{ atm}$`,
          `$${roundStr(2 * alpha * P, 3)}\\text{ atm}$`,
          `$${roundStr(kp * 2, 3)}\\text{ atm}$`,
        ],
        '$K_p = \\frac{4\\alpha^2 P}{1 - \\alpha^2}$',
        `$K_p = \\frac{4 \\times (${alpha})^2 \\times ${P}}{1 - (${alpha})^2} = ${roundStr(kp, 3)}\\text{ atm}$।`,
        ['$\\text{NO}_2$-এর সহগ $2$ হওয়ায় লবে $(2\\alpha)^2 = 4\\alpha^2$ আসে'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p9',
    label: 'অসমসত্ত্ব সাম্যধ্রুবকে কঠিন পদার্থ বাদ',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        25, 8, 'c04-t25-p9', 'অসমসত্ত্ব সাম্যধ্রুবকে কঠিন পদার্থ বাদ', stage,
        '$\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)$ বিক্রিয়ার জন্য $K_p$-এর সঠিক রাশিমালা কোনটি?',
        '$K_p = P_{\\text{CO}_2}$',
        [
          '$K_p = \\frac{P_{\\text{CaO}} \\cdot P_{\\text{CO}_2}}{P_{\\text{CaCO}_3}}$',
          '$K_p = \\frac{1}{P_{\\text{CO}_2}}$',
          '$K_p = (P_{\\text{CO}_2})^2$',
        ],
        'বিশুদ্ধ কঠিন ($s$) ও তরল ($l$)-এর সক্রিয় ভর $= 1$',
        '$\\text{CaCO}_3(s)$ ও $\\text{CaO}(s)$ কঠিন হওয়ায় এরা রাশিমালায় বসে না; তাই $K_p = P_{\\text{CO}_2}$।',
        ['কেবল গ্যাস ($g$) ও জলীয় ($aq$) উপাদান সাম্যধ্রুবকে বসে'],
        rng
      );
    },
  },
  {
    id: 'c04-t25-p10',
    label: 'HI গঠনে চাপ-নিরপেক্ষ Kp',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        25, 9, 'c04-t25-p10', 'HI গঠনে চাপ-নিরপেক্ষ Kp', stage,
        '$1\\text{ mol H}_2$ ও $1\\text{ mol I}_2$ বিক্রিয়া করে সাম্যাবস্থায় $\\alpha$ পরিমাণ বিয়োজিত হলে $\\text{H}_2 + \\text{I}_2 \\rightleftharpoons 2\\text{HI}$ বিক্রিয়ার $K_p$ কত?',
        '$K_p = \\frac{4\\alpha^2}{(1-\\alpha)^2}$',
        [
          '$K_p = \\frac{\\alpha^2 P}{1-\\alpha^2}$',
          '$K_p = \\frac{4\\alpha^2 P}{(1-\\alpha)^2}$',
          '$K_p = \\frac{2\\alpha}{(1-\\alpha)^2}$',
        ],
        '$\\Delta n_g = 0 \\Rightarrow K_p = K_c$ (চাপ $P$ কেটে যায়)',
        'উভয় পাশে মোট মোল $2$ হওয়ায় $P$ কেটে যায় এবং $K_p = \\frac{(2\\alpha)^2}{(1-\\alpha)(1-\\alpha)} = \\frac{4\\alpha^2}{(1-\\alpha)^2}$।',
        ['চাপ $P$ না থাকা মানেই বিক্রিয়াটি চাপ-নিরপেক্ষ'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 26 SMART PATTERNS (8 patterns)
// =========================================================================
const T26_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t26-p1',
    label: 'পানির আয়নিক গুণফল ও তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'তাপমাত্রা বৃদ্ধি করলে বিশুদ্ধ পানির $K_w$ ও $\\text{pH}$-এর কী পরিবর্তন ঘটে?', a: '$K_w$ বাড়ে, $\\text{pH}$ কমে (তবে পানি নিরপেক্ষই থাকে)', d: ['$K_w$ কমে, $\\text{pH}$ বাড়ে', '$K_w$ ও $\\text{pH}$ উভয়ই স্থির থাকে', '$K_w$ বাড়ে ও পানি অম্লীয় হয়ে যায়'] },
        { q: '$25^\\circ\\text{C}$ তাপমাত্রায় বিশুদ্ধ পানির আয়নিক গুণফল $K_w$-এর মান কত?', a: '$1.0 \\times 10^{-14}$', d: ['$1.0 \\times 10^{-7}$', '$1.0 \\times 10^{-12}$', '$1.0 \\times 10^{-10}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        26, 0, 'c04-t26-p1', 'পানির আয়নিক গুণফল ও তাপমাত্রা', stage,
        item.q, item.a, item.d,
        'পানির বিয়োজন তাপহারী $\\Rightarrow T\\uparrow \\Rightarrow K_w\\uparrow \\Rightarrow \\text{pH}\\downarrow$',
        'উচ্চ তাপমাত্রায় $[\\text{H}^+] = [\\text{OH}^-] > 10^{-7}$ হয় বলে $\\text{pH} < 7$ হয়, তবে $[\\text{H}^+]=[\\text{OH}^-]$ হওয়ায় পানি নিরপেক্ষই থাকে।',
        ['$100^\\circ\\text{C}$-এ বিশুদ্ধ পানির $\\text{pH} \\approx 6.14$'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p2',
    label: 'Kw থেকে [H+] ও [OH-] রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const p = pick([2, 3, 4, 5, 6], rng);
      const qExp = 14 - p;
      return makeQ(
        26, 1, 'c04-t26-p2', 'Kw থেকে [H+] ও [OH-] রূপান্তর', stage,
        `$25^\\circ\\text{C}$ তাপমাত্রায় কোনো জলীয় দ্রবণে $[\\text{H}^+] = 10^{-${p}}\\text{ M}$ হলে $[\\text{OH}^-]$ কত?`,
        `$10^{-${qExp}}\\text{ M}$`,
        [`$10^{-${p}}\\text{ M}$`, `$10^{-${qExp - 2}}\\text{ M}$`, `$10^{-${14 + p}}\\text{ M}$`],
        '$[\\text{H}^+][\\text{OH}^-] = 10^{-14}$',
        `$[\\text{OH}^-] = \\frac{10^{-14}}{10^{-${p}}} = 10^{-${qExp}}\\text{ M}$।`,
        ['দুটি ঘাতের যোগফল সর্বদা $-14$ হবে'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p3',
    label: 'Ka থেকে pKa রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { ka: '1.0 \\times 10^{-5}', pka: '5.0' },
        { ka: '1.8 \\times 10^{-5}', pka: '4.74' },
        { ka: '1.0 \\times 10^{-4}', pka: '4.0' },
        { ka: '1.0 \\times 10^{-10}', pka: '10.0' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        26, 2, 'c04-t26-p3', 'Ka থেকে pKa রূপান্তর', stage,
        `একটি দুর্বল অ্যাসিডের $K_a = ${item.ka}$ হলে এর $\\text{p}K_a$ মান কত?`,
        `$${item.pka}$`,
        cases.filter((c) => c.pka !== item.pka).map((c) => `$${c.pka}$`),
        '$\\text{p}K_a = -\\log_{10} K_a$',
        `$\\text{p}K_a = -\\log(${item.ka}) = ${item.pka}$।`,
        ['$K_a$ যত বড়, $\\text{p}K_a$ তত ছোট এবং অ্যাসিড তত বেশি তীব্র'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p4',
    label: 'অণুবন্ধী যুগলে pKa + pKb = 14',
    generate: (stage, rng = Math.random) => {
      const pka = pick([3.75, 4.74, 5.0, 9.25], rng);
      const pkb = 14 - pka;
      return makeQ(
        26, 3, 'c04-t26-p4', 'অণুবন্ধী যুগলে pKa + pKb = 14', stage,
        `$25^\\circ\\text{C}$-এ একটি দুর্বল অ্যাসিড $\\text{HA}$-এর $\\text{p}K_a = ${pka}$ হলে এর অণুবন্ধী ক্ষারক $\\text{A}^-$-এর $\\text{p}K_b$ কত?`,
        `$${roundStr(pkb, 2)}$`,
        [`$${pka}$`, `$${roundStr(7 - pka, 2)}$`, `$${roundStr(pkb + 1, 2)}$`],
        '$\\text{p}K_a + \\text{p}K_b = \\text{p}K_w = 14$',
        `$\\text{p}K_b = 14 - ${pka} = ${roundStr(pkb, 2)}$।`,
        ['অণুবন্ধী যুগলের জন্য $K_a \\times K_b = K_w = 10^{-14}$'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p5',
    label: 'অসওয়াল্ডের লঘুকরণ সূত্র (α = √(Ka/C))',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { ka: '10^{-5}', c: '0.1', alpha: '10^{-2}', pct: '1\\%' },
        { ka: '10^{-6}', c: '0.01', alpha: '10^{-2}', pct: '1\\%' },
        { ka: '4 \\times 10^{-5}', c: '0.1', alpha: '2 \\times 10^{-2}', pct: '2\\%' },
        { ka: '9 \\times 10^{-6}', c: '0.1', alpha: '9.5 \\times 10^{-3}', pct: '0.95\\%' },
      ];
      const item = pick(cases.slice(0, 3), rng);
      return makeQ(
        26, 4, 'c04-t26-p5', 'অসওয়াল্ডের লঘুকরণ সূত্র (α = √(Ka/C))', stage,
        `$K_a = ${item.ka}$ বিশিষ্ট $${item.c}\\text{ M}$ দুর্বল অ্যাসিডের বিয়োজন মাত্রা $\\alpha$ কত?`,
        `$${item.alpha}$ ($${item.pct}$)`,
        ['$10^{-3}$ ($0.1\\%$)', '$10^{-1}$ ($10\\%$)', '$5 \\times 10^{-2}$ ($5\\%$)'],
        '$\\alpha = \\sqrt{\\frac{K_a}{C}}$',
        `$\\alpha = \\sqrt{\\frac{${item.ka}}{${item.c}}} = ${item.alpha}$ অর্থাৎ $${item.pct}$।`,
        ['শতকরা বিয়োজন পেতে $\\alpha$-কে $100$ দিয়ে গুণ করো'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p6',
    label: 'লঘুকরণে বিয়োজন মাত্রা বৃদ্ধির গুণিতক',
    generate: (stage, rng = Math.random) => {
      const k = pick([4, 9, 16, 100], rng);
      const r = Math.sqrt(k);
      return makeQ(
        26, 5, 'c04-t26-p6', 'লঘুকরণে বিয়োজন মাত্রা বৃদ্ধির গুণিতক', stage,
        `একটি দুর্বল অ্যাসিডের দ্রবণকে পানি যোগ করে $${k}$ গুণ লঘু করলে এর বিয়োজন মাত্রা ($\\alpha$) কত গুণ বাড়বে?`,
        `$${r}$ গুণ`,
        [`$${k}$ গুণ`, `$${k / 2}$ গুণ`, `$${r * 2}$ গুণ`],
        '$\\alpha \\propto \\sqrt{V} = \\frac{1}{\\sqrt{C}}$',
        `আয়তন $${k}$ গুণ করলে $\\alpha$ বাড়বে $\\sqrt{${k}} = ${r}$ গুণ।`,
        ['অসীম লঘুতায় দুর্বল তড়িৎবিশ্লেষ্যের $\\alpha \\to 1$ ($100\\%$)'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p7',
    label: 'α ও C থেকে Ka নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const c = pick([0.1, 0.2], rng);
      const alpha = pick([0.01, 0.02], rng);
      const ka = alpha * alpha * c;
      const exp = Math.floor(Math.log10(ka));
      const mant = roundStr(ka / Math.pow(10, exp), 1);
      return makeQ(
        26, 6, 'c04-t26-p7', 'α ও C থেকে Ka নির্ণয়', stage,
        `$${c}\\text{ M}$ একটি মৃদু এক-ক্ষারকীয় অ্যাসিডের বিয়োজন মাত্রা $${alpha * 100}\\%$ হলে এর $K_a$ কত?`,
        `$${mant} \\times 10^{${exp}}$`,
        [
          `$${mant} \\times 10^{${exp + 1}}$`,
          `$${mant} \\times 10^{${exp - 1}}$`,
          `$${roundStr(alpha * c, 4)}$`,
        ],
        '$K_a = \\alpha^2 C$',
        `$K_a = (${alpha})^2 \\times ${c} = ${mant} \\times 10^{${exp}}$।`,
        ['$\\alpha \\ll 1$ হওয়ায় $1 - \\alpha \\approx 1$ ধরা হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t26-p8',
    label: 'pKa দেখে তীব্রতম অ্যাসিড শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const set = [
        { name: '$A\\ (\\text{p}K_a = 1.26)$', pka: 1.26 },
        { name: '$B\\ (\\text{p}K_a = 2.87)$', pka: 2.87 },
        { name: '$C\\ (\\text{p}K_a = 3.75)$', pka: 3.75 },
        { name: '$D\\ (\\text{p}K_a = 4.74)$', pka: 4.74 },
      ];
      const askStrongest = rng() < 0.5;
      const target = askStrongest ? set[0] : set[3];
      return makeQ(
        26, 7, 'c04-t26-p8', 'pKa দেখে তীব্রতম অ্যাসিড শনাক্তকরণ', stage,
        askStrongest ? 'নিচের কোন অ্যাসিডটি সবচেয়ে তীব্র?' : 'নিচের কোন অ্যাসিডটি সবচেয়ে দুর্বল?',
        target.name,
        set.filter((s) => s.name !== target.name).map((s) => s.name),
        '$\\text{p}K_a$ যত কম $\\Rightarrow$ অ্যাসিড তত তীব্র',
        askStrongest
          ? 'সর্বনিম্ন $\\text{p}K_a = 1.26$ হওয়ায় $A$ সবচেয়ে তীব্র অ্যাসিড।'
          : 'সর্বোচ্চ $\\text{p}K_a = 4.74$ হওয়ায় $D$ সবচেয়ে দুর্বল অ্যাসিড।',
        ['$K_a$ বড় হলে তীব্র, কিন্তু $\\text{p}K_a$ ছোট হলে তীব্র — উল্টো সম্পর্ক!'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 27 SMART PATTERNS (8 patterns)
// =========================================================================
const T27_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t27-p1',
    label: 'অক্সোঅ্যাসিডের জারণ সংখ্যা ও তীব্রতা',
    generate: (stage, rng = Math.random) => {
      const sets = [
        { ans: '$\\text{HClO}_4$', d: ['$\\text{HClO}_3$', '$\\text{HClO}_2$', '$\\text{HClO}$'], note: '$+7 > +5 > +3 > +1$' },
        { ans: '$\\text{H}_2\\text{SO}_4$', d: ['$\\text{H}_2\\text{SO}_3$', '$\\text{HNO}_2$', '$\\text{HClO}$'], note: '$+6 > +4 > +3 > +1$' },
      ];
      const s = pick(sets, rng);
      return makeQ(
        27, 0, 'c04-t27-p1', 'অক্সোঅ্যাসিডের জারণ সংখ্যা ও তীব্রতা', stage,
        'নিচের অক্সোঅ্যাসিডগুলোর মধ্যে কোনটি সবচেয়ে তীব্র?',
        s.ans, s.d,
        'জারণ সংখ্যা $\\uparrow \\Rightarrow$ অক্সোঅ্যাসিডের তীব্রতা $\\uparrow$',
        `কেন্দ্রীয় পরমাণুর জারণ সংখ্যার ক্রম ${s.note}, তাই ${s.ans} তীব্রতম।`,
        ['কেন্দ্রীয় পরমাণুর ধনাত্মক জারণ মান বেশি হলে $\\text{O}-\\text{H}$ বন্ধন বেশি পোলার হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p2',
    label: 'সম-জারণ সংখ্যার অক্সোঅ্যাসিড তুলনা',
    generate: (stage, rng = Math.random) => {
      const sets = [
        { ans: '$\\text{HClO}_4$', d: ['$\\text{HBrO}_4$', '$\\text{HIO}_4$', '$\\text{H}_2\\text{CO}_3$'], why: 'সবগুলোতে $+7$, তবে $\\text{Cl}$ সবচেয়ে ছোট ও বেশি তড়িৎঋণাত্মক' },
        { ans: '$\\text{HOCl}$', d: ['$\\text{HOBr}$', '$\\text{HOI}$', '$\\text{H}_2\\text{O}$'], why: 'সবগুলোতে $+1$, তবে $\\text{Cl}$-এর তড়িৎঋণাত্মকতা সর্বাধিক' },
      ];
      const s = pick(sets, rng);
      return makeQ(
        27, 1, 'c04-t27-p2', 'সম-জারণ সংখ্যার অক্সোঅ্যাসিড তুলনা', stage,
        'একই জারণ সংখ্যার অক্সোঅ্যাসিডগুলোর মধ্যে নিচের কোনটি সবচেয়ে শক্তিশালী?',
        s.ans, s.d,
        'জারণ সংখ্যা সমান $\\Rightarrow$ ছোট আকার / উচ্চ তড়িৎঋণাত্মকতা $\\Rightarrow$ বেশি তীব্র',
        `${s.why}, তাই ${s.ans} সবচেয়ে শক্তিশালী।`,
        ['অক্সোঅ্যাসিডে: $\\text{Cl} > \\text{Br} > \\text{I}$ (হাইড্রোহ্যালিকের ঠিক উল্টো!)'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p3',
    label: 'হাইড্রোহ্যালিক অ্যাসিড ও অণুবন্ধী ক্ষারক',
    generate: (stage, rng = Math.random) => {
      const askBase = rng() < 0.5;
      return makeQ(
        27, 2, 'c04-t27-p3', 'হাইড্রোহ্যালিক অ্যাসিড ও অণুবন্ধী ক্ষারক', stage,
        askBase
          ? 'হ্যালাইড আয়নগুলোর ক্ষারকত্বের সঠিক ক্রম কোনটি?'
          : 'হাইড্রোহ্যালিক অ্যাসিডগুলোর তীব্রতার সঠিক ক্রম কোনটি?',
        askBase ? '$\\text{F}^- > \\text{Cl}^- > \\text{Br}^- > \\text{I}^-$' : '$\\text{HI} > \\text{HBr} > \\text{HCl} > \\text{HF}$',
        askBase
          ? ['$\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$', '$\\text{Cl}^- > \\text{F}^- > \\text{Br}^- > \\text{I}^-$', '$\\text{Br}^- > \\text{I}^- > \\text{Cl}^- > \\text{F}^-$']
          : ['$\\text{HF} > \\text{HCl} > \\text{HBr} > \\text{HI}$', '$\\text{HI} > \\text{HCl} > \\text{HBr} > \\text{HF}$', '$\\text{HCl} > \\text{HI} > \\text{HBr} > \\text{HF}$'],
        'অ্যাসিড: $\\text{HI}>\\text{HBr}>\\text{HCl}>\\text{HF}$; অণুবন্ধী ক্ষারক ঠিক উল্টো',
        askBase
          ? '$\\text{HF}$ সবচেয়ে দুর্বল অ্যাসিড হওয়ায় এর অণুবন্ধী ক্ষারক $\\text{F}^-$ সবচেয়ে সবল।'
          : '$\\text{H}-\\text{I}$ বন্ধন সবচেয়ে দীর্ঘ ও দুর্বল, তাই $\\text{HI}$ সবচেয়ে তীব্র অ্যাসিড।',
        ['সবল অ্যাসিড $\\to$ দুর্বল অণুবন্ধী ক্ষারক'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p4',
    label: 'কার্বক্সিলিক অ্যাসিডে -I বনাম +I প্রভাব',
    generate: (stage, rng = Math.random) => {
      const askWeak = rng() < 0.5;
      const list = ['$\\text{Cl}_3\\text{CCOOH}$', '$\\text{Cl}_2\\text{CHCOOH}$', '$\\text{HCOOH}$', '$\\text{CH}_3\\text{COOH}$'];
      const ans = askWeak ? list[3] : list[0];
      return makeQ(
        27, 3, 'c04-t27-p4', 'কার্বক্সিলিক অ্যাসিডে -I বনাম +I প্রভাব', stage,
        askWeak ? 'নিচের জৈব অ্যাসিডগুলোর মধ্যে কোনটি সবচেয়ে দুর্বল?' : 'নিচের জৈব অ্যাসিডগুলোর মধ্যে কোনটি সর্বাধিক তীব্র?',
        ans,
        list.filter((x) => x !== ans),
        '$-\\text{Cl}$ ($-I$) অম্লত্ব বাড়ায়, $-\\text{CH}_3$ ($+I$) অম্লত্ব কমায়',
        'ক্রম: $\\text{Cl}_3\\text{CCOOH} > \\text{Cl}_2\\text{CHCOOH} > \\text{HCOOH} > \\text{CH}_3\\text{COOH}$।',
        ['ইলেকট্রন-টানা গ্রুপ বেশি থাকলে কার্বক্সিলেট অ্যানায়ন বেশি স্থিতিশীল হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p5',
    label: 'ক্ষার ধাতব হাইড্রোক্সাইড ও অ্যামিন ক্ষারকত্ব',
    generate: (stage, rng = Math.random) => {
      const mode = rng() < 0.5;
      if (mode) {
        return makeQ(
          27, 4, 'c04-t27-p5', 'ক্ষার ধাতব হাইড্রোক্সাইড ও অ্যামিন ক্ষারকত্ব', stage,
          'নিচের ক্ষারগুলোর মধ্যে সবচেয়ে তীব্র ক্ষার কোনটি?',
          '$\\text{CsOH}$',
          ['$\\text{LiOH}$', '$\\text{NaOH}$', '$\\text{KOH}$'],
          'গ্রুপ ১-এ নিচে নামলে ক্ষারীয় তীব্রতা বাড়ে',
          '$\\text{Cs}^+$ আকার সবচেয়ে বড় হওয়ায় $\\text{Cs}-\\text{OH}$ বন্ধন সহজে ভেঙে $\\text{OH}^-$ দেয়।',
          ['$\\text{CsOH} > \\text{RbOH} > \\text{KOH} > \\text{NaOH} > \\text{LiOH}$'],
          rng
        );
      }
      return makeQ(
        27, 4, 'c04-t27-p5', 'ক্ষার ধাতব হাইড্রোক্সাইড ও অ্যামিন ক্ষারকত্ব', stage,
        'জলীয় দ্রবণে মিথাইল অ্যামিনগুলোর ক্ষারকত্বের সঠিক ক্রম কোনটি?',
        '$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$',
        ['$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$', '$1^\\circ > 2^\\circ > 3^\\circ > \\text{NH}_3$', '$\\text{NH}_3 > 1^\\circ > 2^\\circ > 3^\\circ$'],
        'জলীয় দ্রবণে মিথাইল অ্যামিন: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$',
        'ইলেকট্রন দাতা প্রভাব ও হাইড্রেশন স্থায়িত্বের সমন্বয়ে জলীয় দ্রবণে সেকেন্ডারি ($2^\\circ$) অ্যামিন সর্বাধিক ক্ষারীয়।',
        ['গ্যাসীয় মাধ্যমে হলে $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$ হতো'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p6',
    label: 'লবণের জলীয় দ্রবণের প্রকৃতি (pH)',
    generate: (stage, rng = Math.random) => {
      const salts = [
        { s: '$\\text{Na}_2\\text{CO}_3$', nature: 'ক্ষারীয় ($\\text{pH} > 7$)', why: 'দুর্বল অ্যাসিড ($\\text{H}_2\\text{CO}_3$) + তীব্র ক্ষার ($\\text{NaOH}$)' },
        { s: '$\\text{CH}_3\\text{COONa}$', nature: 'ক্ষারীয় ($\\text{pH} > 7$)', why: 'দুর্বল অ্যাসিড ($\\text{CH}_3\\text{COOH}$) + তীব্র ক্ষার ($\\text{NaOH}$)' },
        { s: '$\\text{NH}_4\\text{Cl}$', nature: 'অম্লীয় ($\\text{pH} < 7$)', why: 'তীব্র অ্যাসিড ($\\text{HCl}$) + দুর্বল ক্ষার ($\\text{NH}_4\\text{OH}$)' },
        { s: '$\\text{NaCl}$', nature: 'নিরপেক্ষ ($\\text{pH} = 7$)', why: 'তীব্র অ্যাসিড ($\\text{HCl}$) + তীব্র ক্ষার ($\\text{NaOH}$)' },
      ];
      const item = pick(salts, rng);
      return makeQ(
        27, 5, 'c04-t27-p6', 'লবণের জলীয় দ্রবণের প্রকৃতি (pH)', stage,
        `${item.s} লবণের জলীয় দ্রবণের প্রকৃতি কীরূপ হবে?`,
        item.nature,
        ['অম্লীয় ($\\text{pH} < 7$)', 'ক্ষারীয় ($\\text{pH} > 7$)', 'নিরপেক্ষ ($\\text{pH} = 7$)', 'উভধর্মী'].filter((x) => x !== item.nature),
        'শক্তিশালী পক্ষই লবণের জলীয় দ্রবণের প্রকৃতি ঠিক করে',
        `${item.s} গঠিত হয়েছে ${item.why} থেকে, তাই দ্রবণটি ${item.nature}।`,
        ['দুর্বল আয়নটি পানিতে আর্দ্রবিশ্লেষিত হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p7',
    label: 'অণুবন্ধী অম্ল ও ক্ষারক নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { q: '$\\text{HCO}_3^-$ আয়নটির অণুবন্ধী ক্ষারক কোনটি?', a: '$\\text{CO}_3^{2-}$', d: ['$\\text{H}_2\\text{CO}_3$', '$\\text{OH}^-$', '$\\text{CO}_2$'] },
        { q: '$\\text{HSO}_4^-$ আয়নটির অণুবন্ধী অম্ল কোনটি?', a: '$\\text{H}_2\\text{SO}_4$', d: ['$\\text{SO}_4^{2-}$', '$\\text{H}_3\\text{O}^+$', '$\\text{SO}_3$'] },
        { q: '$\\text{NH}_3$-এর অণুবন্ধী অম্ল কোনটি?', a: '$\\text{NH}_4^+$', d: ['$\\text{NH}_2^-$', '$\\text{NH}_4\\text{OH}$', '$\\text{N}^{3-}$'] },
      ];
      const p = pick(pairs, rng);
      return makeQ(
        27, 6, 'c04-t27-p7', 'অণুবন্ধী অম্ল ও ক্ষারক নির্ণয়', stage,
        p.q, p.a, p.d,
        'অণুবন্ধী অম্ল $= \\text{মূল আয়ন} + \\text{H}^+$; অণুবন্ধী ক্ষারক $= \\text{মূল আয়ন} - \\text{H}^+$',
        `একটি প্রোটন ($\\text{H}^+$) যোগ/বিয়োগ করে পাই ${p.a}।`,
        ['চার্জের পরিবর্তন $+1$ বা $-1$ খেয়াল রাখো'],
        rng
      );
    },
  },
  {
    id: 'c04-t27-p8',
    label: 'ফসফরাস অক্সোঅ্যাসিডের ক্ষারকত্ব',
    generate: (stage, rng = Math.random) => {
      const acids = [
        { f: '$\\text{H}_3\\text{PO}_4$', b: '৩ (ত্রি-ক্ষারকীয়)' },
        { f: '$\\text{H}_3\\text{PO}_3$', b: '২ (দ্বি-ক্ষারকীয়)' },
        { f: '$\\text{H}_3\\text{PO}_2$', b: '১ (এক-ক্ষারকীয়)' },
      ];
      const item = pick(acids, rng);
      return makeQ(
        27, 7, 'c04-t27-p8', 'ফসফরাস অক্সোঅ্যাসিডের ক্ষারকত্ব', stage,
        `${item.f} অ্যাসিডটির ক্ষারকত্ব (প্রতিস্থাপনযোগ্য $\\text{H}^+$ সংখ্যা) কত?`,
        item.b,
        ['১ (এক-ক্ষারকীয়)', '২ (দ্বি-ক্ষারকীয়)', '৩ (ত্রি-ক্ষারকীয়)', '৪ (চতুঃক্ষারকীয়)'].filter((x) => x !== item.b),
        'ফসফরাস অক্সোঅ্যাসিডে কেবল $-\\text{OH}$ গ্রুপের $\\text{H}$ প্রতিস্থাপনযোগ্য',
        `${item.f}-এর ক্ষারকত্ব হলো ${item.b}।`,
        ['$\\text{P}=\\text{O}$ বন্ধনের পর বাকি অক্সিজেনগুলো $-\\text{OH}$ বানায়'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 28 SMART PATTERNS (10 patterns)
// =========================================================================
const T28_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t28-p1',
    label: 'সবল এক-ক্ষারকীয় অ্যাসিডের pH',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: '0.1', ph: '1.0' },
        { c: '0.01', ph: '2.0' },
        { c: '0.001', ph: '3.0' },
        { c: '0.05', ph: '1.30' },
        { c: '0.005', ph: '2.30' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 0, 'c04-t28-p1', 'সবল এক-ক্ষারকীয় অ্যাসিডের pH', stage,
        `$${item.c}\\text{ M HCl}$ দ্রবণের $\\text{pH}$ কত?`,
        `$${item.ph}$`,
        cases.filter((x) => x.ph !== item.ph).slice(0, 3).map((x) => `$${x.ph}$`),
        '$\\text{pH} = -\\log[\\text{H}^+]$',
        `$[\\text{H}^+] = ${item.c}\\text{ M} \\Rightarrow \\text{pH} = -\\log(${item.c}) = ${item.ph}$।`,
        ['$a \\times 10^{-n} \\Rightarrow \\text{pH} = n - \\log a$'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p2',
    label: 'দ্বি-প্রোটিক H2SO4-এর pH',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: '0.05', ph: '1.0' },
        { c: '0.005', ph: '2.0' },
        { c: '5 \\times 10^{-4}', ph: '3.0' },
        { c: '0.002', ph: '2.40' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 1, 'c04-t28-p2', 'দ্বি-প্রোটিক H2SO4-এর pH', stage,
        `$${item.c}\\text{ M H}_2\\text{SO}_4$ দ্রবণের $\\text{pH}$ কত?`,
        `$${item.ph}$`,
        cases.filter((x) => x.ph !== item.ph).map((x) => `$${x.ph}$`),
        '$[\\text{H}^+] = 2C \\Rightarrow \\text{pH} = -\\log(2C)$',
        `$\\text{H}_2\\text{SO}_4$-এর তুল্যসংখ্যা $2$ গুণ করে $[\\text{H}^+] = 2 \\times ${item.c}$ থেকে $\\text{pH} = ${item.ph}$।`,
        ['সবসময় $\\text{H}_2\\text{SO}_4$-এর ঘনমাত্রাকে $2$ দিয়ে গুণ করো'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p3',
    label: 'সবল ক্ষার NaOH/KOH-এর pH',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: '0.1', ph: '13.0' },
        { c: '0.01', ph: '12.0' },
        { c: '0.001', ph: '11.0' },
        { c: '0.0001', ph: '10.0' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 2, 'c04-t28-p3', 'সবল ক্ষার NaOH/KOH-এর pH', stage,
        `$${item.c}\\text{ M NaOH}$ দ্রবণের $\\text{pH}$ কত?`,
        `$${item.ph}$`,
        cases.filter((x) => x.ph !== item.ph).map((x) => `$${x.ph}$`),
        '$\\text{pOH} = -\\log[\\text{OH}^-],\\quad \\text{pH} = 14 - \\text{pOH}$',
        `$\\text{pOH} = -\\log(${item.c})$, তাই $\\text{pH} = 14 - \\text{pOH} = ${item.ph}$।`,
        ['ক্ষার দেখেই সরাসরি $\\text{pOH}$ লিখে ভুল করবে না — $14$ থেকে বিয়োগ করো'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p4',
    label: 'দ্বি-অম্লীয় ক্ষার Ca(OH)2 / Ba(OH)2-এর pH',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: '0.05', ph: '13.0' },
        { c: '0.005', ph: '12.0' },
        { c: '0.0005', ph: '11.0' },
        { c: '0.002', ph: '11.60' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 3, 'c04-t28-p4', 'দ্বি-অম্লীয় ক্ষার Ca(OH)2 / Ba(OH)2-এর pH', stage,
        `$${item.c}\\text{ M Ba(OH)}_2$ দ্রবণের $\\text{pH}$ মান কত?`,
        `$${item.ph}$`,
        cases.filter((x) => x.ph !== item.ph).map((x) => `$${x.ph}$`),
        '$[\\text{OH}^-] = 2C,\\quad \\text{pH} = 14 + \\log(2C)$',
        `$[\\text{OH}^-] = 2 \\times ${item.c}$, তাই $\\text{pH} = ${item.ph}$।`,
        ['$\\text{Ba(OH)}_2$ ও $\\text{Ca(OH)}_2$-এ ২টি $\\text{OH}^-$ থাকে'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p5',
    label: 'pH ও pOH রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const ph = pick([2.5, 3.2, 4.7, 9.4, 11.3], rng);
      const poh = roundStr(14 - ph, 2);
      return makeQ(
        28, 4, 'c04-t28-p5', 'pH ও pOH রূপান্তর', stage,
        `$25^\\circ\\text{C}$ তাপমাত্রায় একটি দ্রবণের $\\text{pH} = ${ph}$ হলে দ্রবণটির $\\text{pOH}$ কত?`,
        `$${poh}$`,
        [`$${ph}$`, `$${roundStr(14 - ph + 1, 2)}$`, `$${roundStr(Math.abs(7 - ph), 2)}$`],
        '$\\text{pH} + \\text{pOH} = 14$',
        `$\\text{pOH} = 14 - ${ph} = ${poh}$।`,
        ['$25^\\circ\\text{C}$-এ যোগফল সর্বদা $14$'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p6',
    label: 'দুর্বল অ্যাসিডের pH (α ও C দিয়ে)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: '0.1', pct: 10, ph: '2.0' },
        { c: '0.01', pct: 10, ph: '3.0' },
        { c: '0.1', pct: 1, ph: '3.0' },
        { c: '0.1', pct: 0.1, ph: '4.0' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 5, 'c04-t28-p6', 'দুর্বল অ্যাসিডের pH (α ও C দিয়ে)', stage,
        `$${item.c}\\text{ M}$ একটি দুর্বল অ্যাসিডের বিয়োজন মাত্রা $${item.pct}\\%$ হলে দ্রবণটির $\\text{pH}$ কত?`,
        `$${item.ph}$`,
        ['$1.0$', '$2.0$', '$3.0$', '$4.0$', '$5.0$'].filter((x) => x !== `$${item.ph}$`).slice(0, 3),
        '$[\\text{H}^+] = \\alpha C$',
        `$\\alpha = \\frac{${item.pct}}{100}$ এবং $C = ${item.c}$, তাই $[\\text{H}^+] = \\alpha C$ থেকে $\\text{pH} = ${item.ph}$।`,
        ['শতকরা বিয়োজনকে $100$ দিয়ে ভাগ করে $C$ দিয়ে গুণ করো'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p7',
    label: 'দুর্বল অ্যাসিডের pH (Ka ও C দিয়ে)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { pka: 4, cExp: 2, ph: '3.0' },
        { pka: 5, cExp: 1, ph: '3.0' },
        { pka: 4.74, cExp: 1, ph: '2.87' },
        { pka: 6, cExp: 2, ph: '4.0' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        28, 6, 'c04-t28-p7', 'দুর্বল অ্যাসিডের pH (Ka ও C দিয়ে)', stage,
        `$\\text{p}K_a = ${item.pka}$ বিশিষ্ট $10^{-${item.cExp}}\\text{ M}$ দুর্বল অ্যাসিডের $\\text{pH}$ কত?`,
        `$${item.ph}$`,
        ['$2.0$', '$2.50$', '$3.50$', '$5.0$'].filter((x) => x !== `$${item.ph}$`).slice(0, 3),
        '$\\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log C)$',
        `$\\text{pH} = \\frac{1}{2}(${item.pka} + ${item.cExp}) = ${item.ph}$।`,
        ['এটি ক্যালকুলেটর ছাড়াই ৫ সেকেন্ডে দুর্বল অ্যাসিডের $\\text{pH}$ দেয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p8',
    label: 'pH পার্থক্যে [H+] অনুপাত',
    generate: (stage, rng = Math.random) => {
      const p1 = pick([2, 3, 4], rng);
      const diff = pick([1, 2, 3], rng);
      const p2 = p1 + diff;
      const mult = Math.pow(10, diff);
      return makeQ(
        28, 7, 'c04-t28-p8', 'pH পার্থক্যে [H+] অনুপাত', stage,
        `$\\text{pH} = ${p1}$ মাত্রার দ্রবণ $\\text{pH} = ${p2}$ মাত্রার দ্রবণ অপেক্ষা কত গুণ বেশি অম্লীয়?`,
        `$${mult}$ গুণ`,
        [`$${diff * 10}$ গুণ`, `$${mult * 10}$ গুণ`, `$${diff}$ গুণ`],
        '$\\frac{[\\text{H}^+]_1}{[\\text{H}^+]_2} = 10^{\\Delta\\text{pH}}$',
        `$\\Delta\\text{pH} = ${p2} - ${p1} = ${diff}$, তাই অম্লত্ব $10^{${diff}} = ${mult}$ গুণ বেশি।`,
        ['লগারিদমিক স্কেলে প্রতি $1$ এককে $10$ গুণ পার্থক্য হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p9',
    label: 'লঘুকরণে pH পরিবর্তন',
    generate: (stage, rng = Math.random) => {
      const ph1 = pick([2, 3, 4], rng);
      const k = pick([1, 2], rng);
      const factor = Math.pow(10, k);
      const ph2 = ph1 + k;
      return makeQ(
        28, 8, 'c04-t28-p9', 'লঘুকরণে pH পরিবর্তন', stage,
        `$\\text{pH} = ${ph1}$ বিশিষ্ট $\\text{HCl}$ দ্রবণকে পানি যোগ করে $${factor}$ গুণ লঘু করলে নতুন $\\text{pH}$ কত হবে?`,
        `$${ph2}$`,
        [`$${ph1 - k}$`, `$${ph1 * k + 1}$`, `$${14 - ph2}$`],
        'সবল অ্যাসিড $10^k$ গুণ লঘু করলে $\\text{pH}$ বাড়ে $+k$',
        `$${factor} = 10^{${k}}$ গুণ লঘু করায় $\\text{pH} = ${ph1} + ${k} = ${ph2}$।`,
        ['ক্ষারকে $10^k$ গুণ লঘু করলে $\\text{pH}$ কমে $-k$'],
        rng
      );
    },
  },
  {
    id: 'c04-t28-p10',
    label: 'সবল অ্যাসিড ও সবল ক্ষার মিশ্রণের pH',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$50\\text{ mL}\\ 0.3\\text{ M HCl}$ এবং $50\\text{ mL}\\ 0.1\\text{ M NaOH}$ মিশ্রণের $\\text{pH}$ কত?', ans: '$1.0$', d: ['$2.0$', '$7.0$', '$13.0$'], why: 'অবশিষ্ট $[\\text{H}^+] = \\frac{50(0.3-0.1)}{100} = 0.1\\text{ M} \\Rightarrow \\text{pH} = 1.0$' },
        { q: '$50\\text{ mL}\\ 1.0\\text{ M NaOH}$ এবং $50\\text{ mL}\\ 0.8\\text{ M HCl}$ মিশ্রণের $\\text{pH}$ কত?', ans: '$13.0$', d: ['$1.0$', '$12.0$', '$7.0$'], why: 'অবশিষ্ট $[\\text{OH}^-] = \\frac{50(1.0-0.8)}{100} = 0.1\\text{ M} \\Rightarrow \\text{pH} = 13.0$' },
        { q: '$50\\text{ mL}\\ 0.1\\text{ M HCl}$ এবং $50\\text{ mL}\\ 0.1\\text{ M NaOH}$ মিশ্রণের $\\text{pH}$ কত?', ans: '$7.0$', d: ['$1.0$', '$13.0$', '$6.0$'], why: 'অ্যাসিড ও ক্ষারের মিলিমোল সমান ($5 = 5$), তাই পূর্ণ প্রশমনে $\\text{pH} = 7.0$' },
      ];
      const c = pick(cases, rng);
      return makeQ(
        28, 9, 'c04-t28-p10', 'সবল অ্যাসিড ও সবল ক্ষার মিশ্রণের pH', stage,
        c.q, c.ans, c.d,
        '$C_{\\text{অবশিষ্ট}} = \\frac{|V_a M_a - V_b M_b|}{V_a + V_b}$',
        c.why,
        ['সবসময় মোট আয়তন ($V_a + V_b$) দিয়ে ভাগ করবে'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 29 SMART PATTERNS (8 patterns)
// =========================================================================
const T29_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t29-p1',
    label: 'অম্লীয় ও ক্ষারীয় বাফার শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const askBasic = rng() < 0.5;
      return makeQ(
        29, 0, 'c04-t29-p1', 'অম্লীয় ও ক্ষারীয় বাফার শনাক্তকরণ', stage,
        askBasic ? 'নিচের কোনটি একটি ক্ষারীয় বাফার দ্রবণ?' : 'নিচের কোনটি একটি অম্লীয় বাফার দ্রবণ?',
        askBasic ? '$\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$' : '$\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$',
        askBasic
          ? ['$\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{COONa}$', '$\\text{NaOH} + \\text{NaCl}$', '$\\text{HCl} + \\text{NaCl}$']
          : ['$\\text{NH}_4\\text{OH} + \\text{NH}_4\\text{Cl}$', '$\\text{HCl} + \\text{NaCl}$', '$\\text{NaOH} + \\text{Na}_2\\text{CO}_3$'],
        'বাফার $=$ দুর্বল অ্যাসিড/ক্ষার $+$ তার অণুবন্ধী লবণ',
        askBasic
          ? 'দুর্বল ক্ষার $\\text{NH}_4\\text{OH}$ ও এর লবণ $\\text{NH}_4\\text{Cl}$ ক্ষারীয় বাফার।'
          : 'দুর্বল অ্যাসিড $\\text{CH}_3\\text{COOH}$ ও এর লবণ $\\text{CH}_3\\text{COONa}$ অম্লীয় বাফার।',
        ['সবল অ্যাসিড ($\\text{HCl}$) বা সবল ক্ষার ($\\text{NaOH}$) + তার লবণ কখনো বাফার হয় না'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p2',
    label: 'মিলিমোল শর্তে বাফার গঠন যাচাই',
    generate: (stage, rng = Math.random) => {
      const vAcid = pick([20, 30, 40], rng);
      const vBaseGood = vAcid / 2;
      return makeQ(
        29, 1, 'c04-t29-p2', 'মিলিমোল শর্তে বাফার গঠন যাচাই', stage,
        'নিচের কোন মিশ্রণটি বাফার দ্রবণ তৈরি করবে?',
        `$${vAcid}\\text{ mL}\\ 0.1\\text{ M CH}_3\\text{COOH} + ${vBaseGood}\\text{ mL}\\ 0.1\\text{ M NaOH}$`,
        [
          `$${vBaseGood}\\text{ mL}\\ 0.1\\text{ M CH}_3\\text{COOH} + ${vAcid}\\text{ mL}\\ 0.1\\text{ M NaOH}$`,
          `$${vAcid}\\text{ mL}\\ 0.1\\text{ M CH}_3\\text{COOH} + ${vAcid}\\text{ mL}\\ 0.1\\text{ M NaOH}$`,
          `$${vAcid}\\text{ mL}\\ 0.1\\text{ M HCl} + ${vBaseGood}\\text{ mL}\\ 0.1\\text{ M NaOH}$`,
        ],
        'দুর্বল অ্যাসিডের মিলিমোল $>$ সবল ক্ষারের মিলিমোল $\\Rightarrow$ বাফার',
        `প্রথমটিতে দুর্বল অ্যাসিড ($${vAcid * 0.1}\\text{ mmol}$) $>$ সবল ক্ষার ($${vBaseGood * 0.1}\\text{ mmol}$), ফলে বিক্রিয়া শেষে অ্যাসিড ও লবণ উভয়ই থাকে।`,
        ['সম-মিলিমোল হলে কেবল লবণ থাকে — বাফার হয় না'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p3',
    label: 'অম্লীয় বাফারের হেন্ডারসন গণনা',
    generate: (stage, rng = Math.random) => {
      const pka = pick([4.74, 5.0, 3.75], rng);
      const ratio = pick([
        { salt: 0.1, acid: 0.1, shift: 0 },
        { salt: 0.1, acid: 0.01, shift: 1 },
        { salt: 0.01, acid: 0.1, shift: -1 },
      ], rng);
      const ph = roundStr(pka + ratio.shift, 2);
      return makeQ(
        29, 2, 'c04-t29-p3', 'অম্লীয় বাফারের হেন্ডারসন গণনা', stage,
        `$\\text{p}K_a = ${pka}$ বিশিষ্ট $${ratio.acid}\\text{ M}$ দুর্বল অ্যাসিড ও $${ratio.salt}\\text{ M}$ এর লবণের সমআয়তন বাফারের $\\text{pH}$ কত?`,
        `$${ph}$`,
        [
          `$${roundStr(pka - ratio.shift + (ratio.shift === 0 ? 1 : 0), 2)}$`,
          `$${roundStr(pka + 2, 2)}$`,
          `$${roundStr(14 - Number(ph), 2)}$`,
        ],
        '$\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$',
        `$\\text{pH} = ${pka} + \\log\\left(\\frac{${ratio.salt}}{${ratio.acid}}\\right) = ${pka} + (${ratio.shift}) = ${ph}$।`,
        ['লবণ $10$ গুণ হলে $+1$, অম্ল $10$ গুণ হলে $-1$, সমান হলে $0$'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p4',
    label: 'ক্ষারীয় বাফারের pH গণনা',
    generate: (stage, rng = Math.random) => {
      const pkb = pick([4.0, 4.74, 5.0], rng);
      const ratio = pick([
        { salt: 0.1, base: 0.1, shift: 0 },
        { salt: 0.1, base: 0.01, shift: 1 },
        { salt: 0.01, base: 0.1, shift: -1 },
      ], rng);
      const poh = pkb + ratio.shift;
      const ph = roundStr(14 - poh, 2);
      return makeQ(
        29, 3, 'c04-t29-p4', 'ক্ষারীয় বাফারের pH গণনা', stage,
        `$\\text{p}K_b = ${pkb}$ বিশিষ্ট $${ratio.base}\\text{ M}$ দুর্বল ক্ষার ও $${ratio.salt}\\text{ M}$ লবণের ক্ষারীয় বাফারের $\\text{pH}$ কত?`,
        `$${ph}$`,
        [
          `$${roundStr(poh, 2)}$`,
          `$${roundStr(14 - pkb + 2, 2)}$`,
          `$${roundStr(14 - poh - 1, 2)}$`,
        ],
        '$\\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]},\\quad \\text{pH} = 14 - \\text{pOH}$',
        `$\\text{pOH} = ${pkb} + (${ratio.shift}) = ${roundStr(poh, 2)}$, তাই $\\text{pH} = 14 - ${roundStr(poh, 2)} = ${ph}$।`,
        ['ক্ষারীয় বাফারে হেন্ডারসন সূত্র থেকে আগে $\\text{pOH}$ আসে, পরে $14$ থেকে বিয়োগ'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p5',
    label: 'অর্ধ-প্রশমনে pH = pKa শর্টকাট',
    generate: (stage, rng = Math.random) => {
      const pka = pick([3.75, 4.20, 4.74, 5.0], rng);
      const v = pick([20, 30, 50], rng);
      return makeQ(
        29, 4, 'c04-t29-p5', 'অর্ধ-প্রশমনে pH = pKa শর্টকাট', stage,
        `$${v}\\text{ mL}\\ 0.2\\text{ M}$ দুর্বল অ্যাসিড ($\\text{p}K_a = ${pka}$) ও $${v}\\text{ mL}\\ 0.1\\text{ M NaOH}$ মিশ্রণের $\\text{pH}$ কত?`,
        `$${pka}$`,
        [`$${roundStr(pka + 1, 2)}$`, `$${roundStr(pka - 1, 2)}$`, `$${roundStr(14 - pka, 2)}$`],
        'অর্ধ-প্রশমন $\\Rightarrow [\\text{Salt}] = [\\text{Acid}] \\Rightarrow \\text{pH} = \\text{p}K_a$',
        `ক্ষারের মোল অ্যাসিডের ঠিক অর্ধেক হওয়ায় লবণ ও অবশিষ্ট অ্যাসিড সমান হবে; তাই $\\text{pH} = \\text{p}K_a = ${pka}$।`,
        ['অর্ধ-প্রশমনে বাফার ক্ষমতা সর্বোচ্চ হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p6',
    label: 'লবণ/অম্ল অনুপাত বদলালে ΔpH',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 5, 10], rng);
      return makeQ(
        29, 5, 'c04-t29-p6', 'লবণ/অম্ল অনুপাত বদলালে ΔpH', stage,
        `একটি অ্যাসিটেট বাফার দ্রবণে লবণ ($\\text{CH}_3\\text{COO}^-$)-এর ঘনমাত্রা $${k}$ গুণ করলে $\\text{pH}$-এর পরিবর্তন কত হবে?`,
        `$+\\log ${k}$`,
        [`$-\\log ${k}$`, `$+${k}$`, 'কোনো পরিবর্তন হবে না'],
        '$\\Delta\\text{pH} = \\log\\left(\\frac{[\\text{Salt}]_2}{[\\text{Salt}]_1}\\right)$',
        `লবণের ঘনমাত্রা $${k}$ গুণ করলে হেন্ডারসন সমীকরণে $\\text{pH}$ বাড়বে $+\\log ${k}$।`,
        ['অম্লের ঘনমাত্রা $${k}$ গুণ করলে হতো $-\\log ${k}$'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p7',
    label: 'কাঙ্ক্ষিত pH-এর জন্য আদর্শ অ্যাসিড নির্বাচন',
    generate: (stage, rng = Math.random) => {
      const target = pick([4, 5, 7], rng);
      const ans = `অ্যাসিড $X$ ($\\text{p}K_a = ${target - 0.15}$)`;
      return makeQ(
        29, 6, 'c04-t29-p7', 'কাঙ্ক্ষিত pH-এর জন্য আদর্শ অ্যাসিড নির্বাচন', stage,
        `$\\text{pH} = ${target}$ মানের একটি কার্যকর বাফার প্রস্তুত করতে নিচের কোন অ্যাসিডটি সবচেয়ে উপযুক্ত?`,
        ans,
        [
          `অ্যাসিড $Y$ ($\\text{p}K_a = ${target + 3.2}$)`,
          `অ্যাসিড $Z$ ($\\text{p}K_a = ${target + 5.1}$)`,
          `অ্যাসিড $W$ ($\\text{p}K_a = 1.1$)`,
        ],
        'সর্বোত্তম বাফার রেঞ্জ: $\\text{pH} = \\text{p}K_a \\pm 1$',
        `অ্যাসিড $X$-এর $\\text{p}K_a = ${target - 0.15}$ কাঙ্ক্ষিত $\\text{pH} = ${target}$-এর সবচেয়ে কাছে।`,
        ['যে অ্যাসিডের $\\text{p}K_a$ লক্ষ্য $\\text{pH}$-এর সবচেয়ে কাছাকাছি সেটিই সেরা'],
        rng
      );
    },
  },
  {
    id: 'c04-t29-p8',
    label: 'রক্তের বাফার সিস্টেম',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'মানুষের রক্তের প্লাজমায় প্রধান বাফার সিস্টেম কোনটি?', a: '$\\text{H}_2\\text{CO}_3 / \\text{NaHCO}_3$ (বাইকার্বনেট বাফার)', d: ['$\\text{NH}_4\\text{OH} / \\text{NH}_4\\text{Cl}$', '$\\text{CH}_3\\text{COOH} / \\text{CH}_3\\text{COONa}$', '$\\text{HCl} / \\text{NaCl}$'] },
        { q: 'মানবদেহের কোষের অভ্যন্তরে প্রধান বাফার সিস্টেম কোনটি?', a: '$\\text{H}_2\\text{PO}_4^- / \\text{HPO}_4^{2-}$ (ফসফেট বাফার)', d: ['অ্যাসিটেট বাফার', 'অ্যামোনিয়া বাফার', 'সালফেট বাফার'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        29, 7, 'c04-t29-p8', 'রক্তের বাফার সিস্টেম', stage,
        item.q, item.a, item.d,
        'প্লাজমায় বাইকার্বনেট বাফার, কোষের ভেতর ফসফেট বাফার',
        `সঠিক উত্তর: ${item.a}।`,
        ['এছাড়া প্রোটিন/হিমোগ্লোবিন বাফারও রক্তে কাজ করে'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 30 SMART PATTERNS (8 patterns)
// =========================================================================
const T30_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t30-p1',
    label: 'রক্তের pH ও অ্যাসিডোসিস/অ্যালকালোসিস',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'মানুষের রক্তের স্বাভাবিক $\\text{pH}$ পরিসর কত?', a: '$7.35 - 7.45$ (গড়ে $7.4$)', d: ['$6.5 - 7.0$', '$7.0 - 7.2$', '$8.0 - 8.5$'] },
        { q: 'রক্তের $\\text{pH}$ $7.45$-এর ওপরে চলে গেলে সেই অবস্থাকে কী বলে?', a: 'অ্যালকালোসিস (Alkalosis)', d: ['অ্যাসিডোসিস (Acidosis)', 'হাইড্রোলাইসিস', 'ইলেক্ট্রোলাইসিস'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        30, 0, 'c04-t30-p1', 'রক্তের pH ও অ্যাসিডোসিস/অ্যালকালোসিস', stage,
        item.q, item.a, item.d,
        'রক্তের $\\text{pH} = 7.35 - 7.45$; কমলে Acidosis, বাড়লে Alkalosis',
        `সঠিক তথ্য: ${item.a}।`,
        ['রক্তের $\\text{pH}$ $\\pm 0.5$ বদলালে জীবন সংকটাপন্ন হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p2',
    label: 'মানবদেহের বিভিন্ন তরলের pH',
    generate: (stage, rng = Math.random) => {
      const fluids = [
        { name: 'পাকস্থলীর পাচক রস', ph: '$1.4 - 2.0$' },
        { name: 'চোখের পানি', ph: '$6.6 - 7.6$' },
        { name: 'মানুষের ত্বক', ph: '$4.8 - 5.5$' },
        { name: 'অগ্ন্যাশয় রস', ph: '$7.8 - 8.1$' },
      ];
      const item = pick(fluids, rng);
      return makeQ(
        30, 1, 'c04-t30-p2', 'মানবদেহের বিভিন্ন তরলের pH', stage,
        `${item.name}-এর স্বাভাবিক $\\text{pH}$ পরিসর কোনটি?`,
        item.ph,
        fluids.filter((f) => f.name !== item.name).map((f) => f.ph),
        'দেহ-তরল $\\leftrightarrow$ নির্দিষ্ট $\\text{pH}$ পরিসর',
        `${item.name}-এর স্বাভাবিক $\\text{pH}$ হলো ${item.ph}।`,
        ['পাকস্থলী তীব্র অম্লীয়, রক্ত ও চোখের পানি প্রায় নিরপেক্ষ/সামান্য ক্ষারীয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p3',
    label: 'ফসলি মাটির pH নিয়ন্ত্রক যৌগ',
    generate: (stage, rng = Math.random) => {
      const raise = rng() < 0.5;
      return makeQ(
        30, 2, 'c04-t30-p3', 'ফসলি মাটির pH নিয়ন্ত্রক যৌগ', stage,
        raise
          ? 'অম্লধর্মী মাটির $\\text{pH}$ বাড়াতে নিচের কোন যৌগটি ব্যবহৃত হয়?'
          : 'অতিরিক্ত ক্ষারীয় মাটির $\\text{pH}$ কমাতে নিচের কোন সার/যৌগ ব্যবহৃত হয়?',
        raise ? 'চুন ($\\text{CaO}$) বা ডলোমাইট ($\\text{CaCO}_3\\cdot\\text{MgCO}_3$)' : 'অ্যামোনিয়াম নাইট্রেট ($\\text{NH}_4\\text{NO}_3$) বা ফসফেট সার',
        raise
          ? ['$\\text{NH}_4\\text{NO}_3$', '$\\text{KNO}_3$', 'সিলিকা ($\\text{SiO}_2$)']
          : ['পোড়াচুন ($\\text{CaO}$)', 'চুনাপাথর ($\\text{CaCO}_3$)', 'ডলোমাইট ($\\text{CaMg(CO}_3)_2$)'],
        'অম্লীয় মাটি $\\to$ ক্ষারীয় চুন/ডলোমাইট; ক্ষারীয় মাটি $\\to$ অম্লীয় অ্যামোনিয়াম/ফসফেট সার',
        raise
          ? 'চুন ও ডলোমাইট ক্ষারীয় হওয়ায় অম্ল প্রশমিত করে মাটির $\\text{pH}$ বাড়ায়।'
          : '$\\text{NH}_4^+$ যুক্ত সার পানিতে অম্লীয় দ্রবণ তৈরি করে মাটির $\\text{pH}$ কমায়।',
        ['ডলোমাইটের সংকেত: $\\text{CaCO}_3\\cdot\\text{MgCO}_3$'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p4',
    label: 'মাটির pH সীমা ও অণুজীব',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'মাটির উপকারী অণুজীব বেঁচে থাকার জন্য $\\text{pH}$ সীমা কত হওয়া দরকার?', a: '$3.0$-এর ওপরে ও $9.5 - 10$-এর নিচে', d: ['$1.0 - 3.0$', '$10.0 - 13.0$', 'কেবল $7.0$'] },
        { q: 'সাধারণ চাষাবাদের জন্য ফসলি মাটির আদর্শ $\\text{pH}$ পরিসর কত?', a: '$6.0 - 8.0$ (উত্তম $7 - 8$)', d: ['$2.0 - 3.0$', '$3.5 - 4.5$', '$10.0 - 11.5$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        30, 3, 'c04-t30-p4', 'মাটির pH সীমা ও অণুজীব', stage,
        item.q, item.a, item.d,
        'মাটির অণুজীব সীমা: $3 < \\text{pH} < 9.5$; ফসলের আদর্শ: $6 - 8$',
        `সঠিক উত্তর: ${item.a}।`,
        ['$\\text{pH} < 3$ হলে অণুজীব মারা যায় এবং উর্বরতা নষ্ট হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p5',
    label: 'টয়লেট্রিজ ও প্রসাধনীর আদর্শ pH',
    generate: (stage, rng = Math.random) => {
      const items = [
        { name: 'টুথপেস্ট', ph: '$8.0$ (ক্ষারীয়)' },
        { name: 'শ্যাম্পু', ph: '$5.0 - 7.0$' },
        { name: 'ফেসওয়াশ/ত্বক বান্ধব প্রসাধনী', ph: '$4.8 - 5.5$' },
        { name: 'মুখের দাঁতের ক্ষয় শুরু হওয়ার সীমা', ph: '$5.5$-এর নিচে' },
      ];
      const item = pick(items, rng);
      return makeQ(
        30, 4, 'c04-t30-p5', 'টয়লেট্রিজ ও প্রসাধনীর আদর্শ pH', stage,
        `${item.name}-এর ক্ষেত্রে সঠিক $\\text{pH}$ মান কোনটি?`,
        item.ph,
        items.filter((x) => x.name !== item.name).map((x) => x.ph),
        'টুথপেস্ট $8.0$, শ্যাম্পু $5-7$, ত্বক $4.8-5.5$',
        `${item.name}-এর জন্য সঠিক মান হলো ${item.ph}।`,
        ['মুখের অ্যাসিড প্রশমিত করতেই টুথপেস্ট ক্ষারীয় ($\\text{pH} \\approx 8$) হয়'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p6',
    label: 'টাইট্রেশনে উপযুক্ত নির্দেশক ও pH পরিসর',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { titr: 'মৃদু অ্যাসিড + তীব্র ক্ষার', ind: 'ফেনলফথ্যালিন ($8.2 - 9.8$)' },
        { titr: 'তীব্র অ্যাসিড + মৃদু ক্ষার', ind: 'মিথাইল অরেঞ্জ ($3.1 - 4.4$) বা মিথাইল রেড' },
        { titr: 'তীব্র অ্যাসিড + তীব্র ক্ষার', ind: 'ফেনলফথ্যালিন বা মিথাইল অরেঞ্জ যেকোনোটি' },
        { titr: 'মৃদু অ্যাসিড + মৃদু ক্ষার', ind: 'কোনো সাধারণ নির্দেশক উপযুক্ত নয়' },
      ];
      const item = pick(cases, rng);
      return makeQ(
        30, 5, 'c04-t30-p6', 'টাইট্রেশনে উপযুক্ত নির্দেশক ও pH পরিসর', stage,
        `${item.titr} টাইট্রেশনে কোন নির্দেশক সবচেয়ে উপযুক্ত?`,
        item.ind,
        cases.filter((c) => c.titr !== item.titr).map((c) => c.ind),
        'তুল্যবিন্দুর $\\text{pH}$ যে পরিসরে পড়ে, সেই পরিসরের নির্দেশক লাগবে',
        `${item.titr}-এর ক্ষেত্রে: ${item.ind}।`,
        ['মৃদু অ্যাসিড + তীব্র ক্ষারের তুল্যবিন্দু ক্ষারীয় ($8-10$), তাই ফেনলফথ্যালিন'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p7',
    label: 'পাতিত পানি ও কার্বন ডাই-অক্সাইড',
    generate: (stage, rng = Math.random) => {
      return makeQ(
        30, 6, 'c04-t30-p7', 'পাতিত পানি ও কার্বন ডাই-অক্সাইড', stage,
        'পাতিত পানিকে খোলা বাতাসে রেখে দিলে বা পানিতে মুখ দিয়ে ফুঁ দিলে $\\text{pH}$ কমে কেন?',
        '$\\text{CO}_2$ দ্রবীভূত হয়ে মৃদু কার্বনিক অ্যাসিড ($\\text{H}_2\\text{CO}_3$) তৈরি করে',
        ['$\\text{O}_2$ দ্রবীভূত হয়ে পানি ক্ষারীয় করে', '$\\text{N}_2$ দ্রবীভূত হয়ে নাইট্রিক অ্যাসিড বানায়', 'পানির বাষ্পীভবনে $\\text{OH}^-$ উড়ে যায়'],
        '$\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3$',
        'দ্রবীভূত $\\text{CO}_2$ মৃদু অ্যাসিড গঠন করায় পানির $\\text{pH}$ $7$ থেকে নেমে প্রায় $5.6$ হয়।',
        ['উল্টোদিকে কোকাকোলার মুখ খোলা রাখলে $\\text{CO}_2$ বের হয়ে $\\text{pH}$ বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'c04-t30-p8',
    label: 'এনজাইম ও জীবতাত্ত্বিক pH',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'অধিকাংশ এনজাইম কোন $\\text{pH}$ পরিসরে সর্বাধিক ক্রিয়াশীল?', a: '$\\text{pH}\\ 6 - 9$', d: ['$\\text{pH}\\ 1 - 2$', '$\\text{pH}\\ 10 - 12$', '$\\text{pH}\\ 12 - 14$'] },
        { q: 'মানবদেহের স্বাভাবিক জৈবিক প্রক্রিয়ার জীবতাত্ত্বিক $\\text{pH}$ রেঞ্জ কোনটি?', a: '$6.9 - 7.4$', d: ['$4.0 - 5.5$', '$8.0 - 9.5$', '$2.0 - 4.0$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        30, 7, 'c04-t30-p8', 'এনজাইম ও জীবতাত্ত্বিক pH', stage,
        item.q, item.a, item.d,
        'এনজাইম: $6 - 9$; জীবতাত্ত্বিক রেঞ্জ: $6.9 - 7.4$',
        `সঠিক উত্তর: ${item.a}।`,
        ['পাকস্থলীর পেপসিন ব্যতিক্রম — এটি $\\text{pH}\\ 1.5 - 2.0$-এ সক্রিয়'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 31 SMART PATTERNS (10 patterns)
// =========================================================================
const T31_SMART: readonly SmartPatternDef[] = [
  {
    id: 'c04-t31-p1',
    label: 'তাপোৎপাদী ও তাপহারী বিক্রিয়া (ΔH চিহ্ন)',
    generate: (stage, rng = Math.random) => {
      const exo = rng() < 0.5;
      return makeQ(
        31, 0, 'c04-t31-p1', 'তাপোৎপাদী ও তাপহারী বিক্রিয়া (ΔH চিহ্ন)', stage,
        exo
          ? 'তাপোৎপাদী বিক্রিয়ার ক্ষেত্রে নিচের কোনটি সঠিক?'
          : 'তাপহারী বিক্রিয়ার ক্ষেত্রে নিচের কোনটি সঠিক?',
        exo ? '$\\Delta H < 0$ এবং $H_R > H_P$' : '$\\Delta H > 0$ এবং $H_P > H_R$',
        exo
          ? ['$\\Delta H > 0$ এবং $H_P > H_R$', '$\\Delta H = 0$', '$\\Delta H < 0$ এবং $H_P > H_R$']
          : ['$\\Delta H < 0$ এবং $H_R > H_P$', '$\\Delta H = 0$', '$\\Delta H > 0$ এবং $H_R > H_P$'],
        '$\\Delta H = H_P - H_R$',
        exo
          ? 'তাপোৎপাদীতে বিক্রিয়কের শক্তি ($H_R$) উৎপাদের ($H_P$) চেয়ে বেশি, তাই $\\Delta H$ ঋণাত্মক।'
          : 'তাপহারীতে উৎপাদের শক্তি ($H_P$) বিক্রিয়কের ($H_R$) চেয়ে বেশি, তাই $\\Delta H$ ধনাত্মক।',
        ['দহন, প্রশমন ও ঘনীভবন তাপোৎপাদী; $\\text{N}_2+\\text{O}_2\\to 2\\text{NO}$ ও বন্ধন বিয়োজন তাপহারী'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p2',
    label: 'ΔH = ΔE + ΔngRT সম্পর্ক',
    generate: (stage, rng = Math.random) => {
      const rxns = [
        { rxn: '$\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$', rel: '$\\Delta H = \\Delta E$' },
        { rxn: '$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$', rel: '$\\Delta H = \\Delta E + RT$' },
        { rxn: '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$', rel: '$\\Delta H = \\Delta E - 2RT$' },
        { rxn: '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$', rel: '$\\Delta H = \\Delta E - RT$' },
      ];
      const item = pick(rxns, rng);
      return makeQ(
        31, 1, 'c04-t31-p2', 'ΔH = ΔE + ΔngRT সম্পর্ক', stage,
        `${item.rxn} বিক্রিয়ার জন্য $\\Delta H$ ও $\\Delta E$-এর সঠিক সম্পর্ক কোনটি?`,
        item.rel,
        rxns.filter((r) => r.rxn !== item.rxn).map((r) => r.rel),
        '$\\Delta H = \\Delta E + \\Delta n_g RT$',
        `গ্যাসীয় মোল পরিবর্তন $\\Delta n_g$ বসিয়ে পাই ${item.rel}।`,
        ['$\\Delta H - \\Delta E = P\\Delta V =$ কৃতকাজ'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p3',
    label: 'প্রশমন তাপ ও পানির মোলসংখ্যা',
    generate: (stage, rng = Math.random) => {
      const n = pick([0.5, 2, 3], rng);
      const total = roundStr(-57.3 * n, 1);
      return makeQ(
        31, 2, 'c04-t31-p3', 'প্রশমন তাপ ও পানির মোলসংখ্যা', stage,
        `সবল অ্যাসিড ও সবল ক্ষারের বিক্রিয়ায় $${n}\\text{ mol}$ পানি উৎপন্ন হলে এনথালপির পরিবর্তন ($\\Delta H$) কত হবে? [$\\Delta H_{\\text{neut}} = -57.3\\text{ kJ mol}^{-1}$]`,
        `$${total}\\text{ kJ}$`,
        [`$-57.3\\text{ kJ}$`, `$${roundStr(57.3 * n, 1)}\\text{ kJ}$`, `$${roundStr(-57.3 / n, 1)}\\text{ kJ}$`],
        '$\\Delta H = n(\\text{H}_2\\text{O}) \\times (-57.3\\text{ kJ})$',
        `$\\Delta H = ${n} \\times (-57.3) = ${total}\\text{ kJ}$।`,
        ['$1\\text{ mol}$ পানির জন্য $-57.34\\text{ kJ}$, তাই যত মোল পানি তত গুণ'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p4',
    label: 'HF প্রশমন তাপ ব্যতিক্রম ও দুর্বল-দুর্বল',
    generate: (stage, rng = Math.random) => {
      const askMax = rng() < 0.5;
      return makeQ(
        31, 3, 'c04-t31-p4', 'HF প্রশমন তাপ ব্যতিক্রম ও দুর্বল-দুর্বল', stage,
        askMax
          ? 'নিচের কোন অ্যাসিড-ক্ষার যুগলের প্রশমন তাপের মান সর্বাধিক ঋণাত্মক?'
          : 'নিচের কোন অ্যাসিড-ক্ষার যুগলের প্রশমন তাপের মান সর্বনিম্ন?',
        askMax ? '$\\text{HF} + \\text{NaOH}$' : '$\\text{CH}_3\\text{COOH} + \\text{NH}_4\\text{OH}$',
        askMax
          ? ['$\\text{HCl} + \\text{NaOH}$', '$\\text{HNO}_3 + \\text{KOH}$', '$\\text{CH}_3\\text{COOH} + \\text{NaOH}$']
          : ['$\\text{HCl} + \\text{NaOH}$', '$\\text{HF} + \\text{NaOH}$', '$\\text{HCl} + \\text{NH}_4\\text{OH}$'],
        '$\\text{HF} + \\text{NaOH} \\approx -68.6\\text{ kJ}$ (সর্বাধিক); দুর্বল+দুর্বল সর্বনিম্ন',
        askMax
          ? 'ক্ষুদ্র $\\text{F}^-$ আয়নের উচ্চ হাইড্রেশন শক্তির কারণে $\\text{HF} + \\text{NaOH}$-এর প্রশমন তাপ সর্বাধিক ($-68.6\\text{ kJ}$)।'
          : 'উভয়ই দুর্বল হওয়ায় দুটিরই বিয়োজনে তাপ শোষিত হয়ে নিট নির্গত তাপ সর্বনিম্ন হয়।',
        ['এটি তাপরসায়নের সবচেয়ে জনপ্রিয় ভর্তি পরীক্ষার ব্যতিক্রম'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p5',
    label: 'দুর্বল অ্যাসিড/ক্ষারের বিভাজন তাপ',
    generate: (stage, rng = Math.random) => {
      const hWeak = pick([-55.2, -51.5, -53.4, -50.3], rng);
      const hIon = roundStr(hWeak - -57.3, 1);
      return makeQ(
        31, 4, 'c04-t31-p5', 'দুর্বল অ্যাসিড/ক্ষারের বিভাজন তাপ', stage,
        `একটি দুর্বল অ্যাসিড ও $\\text{NaOH}$-এর প্রশমন তাপ $${hWeak}\\text{ kJ mol}^{-1}$ হলে দুর্বল অ্যাসিডটির বিভাজন তাপ কত? [সবল প্রশমন তাপ $= -57.3\\text{ kJ mol}^{-1}$]`,
        `$+${hIon}\\text{ kJ mol}^{-1}$`,
        [`$-${hIon}\\text{ kJ mol}^{-1}$`, `$+${roundStr(Number(hIon) * 2, 1)}\\text{ kJ mol}^{-1}$`, `$${hWeak}\\text{ kJ mol}^{-1}$`],
        '$\\Delta H_{\\text{বিভাজন}} = \\Delta H_{\\text{দুর্বল}} - (-57.3)$',
        `$\\Delta H_{\\text{বিভাজন}} = ${hWeak} - (-57.3) = +${hIon}\\text{ kJ mol}^{-1}$।`,
        ['বিভাজন তাপ সর্বদা ধনাত্মক (তাপহারী)'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p6',
    label: 'হেসের সূত্রে ২-ধাপের যোগফল',
    generate: (stage, rng = Math.random) => {
      const h1 = pick([-110, -111, -120], rng);
      const h2 = pick([-283, -280, -275], rng);
      const tot = h1 + h2;
      return makeQ(
        31, 5, 'c04-t31-p6', 'হেসের সূত্রে ২-ধাপের যোগফল', stage,
        `$A \\to B$ এর $\\Delta H_1 = ${h1}\\text{ kJ}$ এবং $B \\to C$ এর $\\Delta H_2 = ${h2}\\text{ kJ}$ হলে $A \\to C$ বিক্রিয়ার $\\Delta H$ কত?`,
        `$${tot}\\text{ kJ}$`,
        [`$${h2 - h1}\\text{ kJ}$`, `$${-tot}\\text{ kJ}$`, `$${h1 - h2}\\text{ kJ}$`],
        '$\\Delta H = \\Delta H_1 + \\Delta H_2$ (হেসের সূত্র)',
        `$\\Delta H = (${h1}) + (${h2}) = ${tot}\\text{ kJ}$।`,
        ['হেসের সূত্র অনুযায়ী মোট $\\Delta H$ মধ্যবর্তী ধাপের ওপর নির্ভর করে না'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p7',
    label: 'গঠন তাপ (ΔHf) থেকে বিক্রিয়া তাপ',
    generate: (stage, rng = Math.random) => {
      const hfR = pick([-940, -800, -600], rng);
      const hfP = pick([-110, -150, -200], rng);
      const ans = 2 * hfP - hfR;
      return makeQ(
        31, 6, 'c04-t31-p7', 'গঠন তাপ (ΔHf) থেকে বিক্রিয়া তাপ', stage,
        `$\\text{MO}_2(s) + 2\\text{C}(s) \\to \\text{M}(s) + 2\\text{CO}(g)$ বিক্রিয়ায় $\\Delta H_f^\\circ(\\text{MO}_2) = ${hfR}\\text{ kJ}$ ও $\\Delta H_f^\\circ(\\text{CO}) = ${hfP}\\text{ kJ}$ হলে বিক্রিয়ার $\\Delta H^\\circ$ কত?`,
        `$+${ans}\\text{ kJ}$`,
        [`$-${ans}\\text{ kJ}$`, `$${hfP - hfR}\\text{ kJ}$`, `$${2 * hfP + hfR}\\text{ kJ}$`],
        '$\\Delta H_{\\text{rxn}} = \\sum \\Delta H_f(\\text{উৎপাদ}) - \\sum \\Delta H_f(\\text{বিক্রিয়ক})$',
        `মৌলের $\\Delta H_f^\\circ = 0$; তাই $\\Delta H^\\circ = 2(${hfP}) - (${hfR}) = +${ans}\\text{ kJ}$।`,
        ['গঠন তাপে সর্বদা উৎপাদ বিয়োগ বিক্রিয়ক (P - R)'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p8',
    label: 'দহন তাপ (ΔHc) থেকে বিক্রিয়া তাপ',
    generate: (stage, rng = Math.random) => {
      const cA = pick([-1410, -1300], rng);
      const cH = -286;
      const cP = pick([-1560, -1450], rng);
      const ans = cA + cH - cP;
      return makeQ(
        31, 7, 'c04-t31-p8', 'দহন তাপ (ΔHc) থেকে বিক্রিয়া তাপ', stage,
        `$\\text{C}_2\\text{H}_4 + \\text{H}_2 \\to \\text{C}_2\\text{H}_6$ বিক্রিয়ায় $\\text{C}_2\\text{H}_4, \\text{H}_2$ ও $\\text{C}_2\\text{H}_6$-এর দহন তাপ যথাক্রমে $${cA}$, $${cH}$ ও $${cP}\\text{ kJ}$ হলে বিক্রিয়ার $\\Delta H$ কত?`,
        `$${ans}\\text{ kJ}$`,
        [`$${-ans}\\text{ kJ}$`, `$${cA - cP}\\text{ kJ}$`, `$${cA + cH + cP}\\text{ kJ}$`],
        '$\\Delta H_{\\text{rxn}} = \\sum \\Delta H_c(\\text{বিক্রিয়ক}) - \\sum \\Delta H_c(\\text{উৎপাদ})$',
        `$\\Delta H = (${cA} + ${cH}) - (${cP}) = ${ans}\\text{ kJ}$।`,
        ['দহন তাপে সর্বদা বিক্রিয়ক বিয়োগ উৎপাদ (R - P)'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p9',
    label: 'বন্ধন শক্তি থেকে বিক্রিয়া তাপ',
    generate: (stage, rng = Math.random) => {
      const eHH = 436;
      const eClCl = 242;
      const eHCl = 431;
      const ans = eHH + eClCl - 2 * eHCl; // -184
      const doubled = rng() < 0.5;
      const val = doubled ? ans * 2 : ans;
      return makeQ(
        31, 8, 'c04-t31-p9', 'বন্ধন শক্তি থেকে বিক্রিয়া তাপ', stage,
        doubled
          ? '$\\text{H}-\\text{H}=436$, $\\text{Cl}-\\text{Cl}=242$ ও $\\text{H}-\\text{Cl}=431\\text{ kJ mol}^{-1}$ হলে $2\\text{H}_2 + 2\\text{Cl}_2 \\to 4\\text{HCl}$ বিক্রিয়ার $\\Delta H$ কত?'
          : '$\\text{H}-\\text{H}=436$, $\\text{Cl}-\\text{Cl}=242$ ও $\\text{H}-\\text{Cl}=431\\text{ kJ mol}^{-1}$ হলে $\\text{H}_2 + \\text{Cl}_2 \\to 2\\text{HCl}$ বিক্রিয়ার $\\Delta H$ কত?',
        `$${val}\\text{ kJ}$`,
        [`$+${Math.abs(val)}\\text{ kJ}$`, `$${doubled ? ans : ans * 2}\\text{ kJ}$`, `$${val - 100}\\text{ kJ}$`],
        '$\\Delta H = \\sum BE(\\text{ভাঙা বন্ধন}) - \\sum BE(\\text{গড়া বন্ধন})$',
        `$1$ ইউনিটের জন্য $(436 + 242) - 2(431) = -184\\text{ kJ}$; তাই এখানে $\\Delta H = ${val}\\text{ kJ}$।`,
        ['বন্ধন শক্তিতে: বিক্রিয়ক (ভাঙা) $-$ উৎপাদ (গড়া)'],
        rng
      );
    },
  },
  {
    id: 'c04-t31-p10',
    label: 'গিবস মুক্ত শক্তি ও এনট্রপি (ΔG = ΔH - TΔS)',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'কোন শর্তে একটি রাসায়নিক প্রক্রিয়া সকল তাপমাত্রায় স্বতঃস্ফূর্ত হবে?', a: '$\\Delta H < 0$ এবং $\\Delta S > 0$', d: ['$\\Delta H > 0$ এবং $\\Delta S < 0$', '$\\Delta H < 0$ এবং $\\Delta S < 0$', '$\\Delta H > 0$ এবং $\\Delta S > 0$'] },
        { q: 'কোন শর্তে একটি প্রক্রিয়া কোনো তাপমাত্রাতেই স্বতঃস্ফূর্ত হবে না?', a: '$\\Delta H > 0$ এবং $\\Delta S < 0$', d: ['$\\Delta H < 0$ এবং $\\Delta S > 0$', '$\\Delta H < 0$ এবং $\\Delta S < 0$', '$\\Delta H > 0$ এবং $\\Delta S > 0$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        31, 9, 'c04-t31-p10', 'গিবস মুক্ত শক্তি ও এনট্রপি (ΔG = ΔH - TΔS)', stage,
        item.q, item.a, item.d,
        '$\\Delta G = \\Delta H - T\\Delta S$ ($\\Delta G < 0 \\Rightarrow$ স্বতঃস্ফূর্ত)',
        `সমীকরণে চিহ্ন বসালেই সহজে পাওয়া যায়: ${item.a}।`,
        ['সাম্যাবস্থায় $\\Delta G = 0$ হয়'],
        rng
      );
    },
  },
];

export const CH04_CHEMICAL_CHANGES_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  22: T22_SMART,
  23: T23_SMART,
  24: T24_SMART,
  25: T25_SMART,
  26: T26_SMART,
  27: T27_SMART,
  28: T28_SMART,
  29: T29_SMART,
  30: T30_SMART,
  31: T31_SMART,
};
