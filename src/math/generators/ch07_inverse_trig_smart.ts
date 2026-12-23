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
  const uniq: string[] = [correct];
  for (const d of distractors) {
    if (d && !uniq.includes(d)) uniq.push(d);
    if (uniq.length === 4) break;
  }
  let pad = 1;
  while (uniq.length < 4) {
    const cand = `$${pad + 13}$`;
    if (!uniq.includes(cand)) uniq.push(cand);
    pad++;
  }
  const shuffled = shuffle(uniq, rng) as [string, string, string, string];
  const correctIndex = shuffled.indexOf(correct) as 0 | 1 | 2 | 3;

  return {
    signature: `m07-smart-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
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
// TYPE 49 SMART PATTERNS: ডোমেন, রেঞ্জ, পর্যায় ও সর্বনিম্ন মান (6 patterns)
// =========================================================================
const T49_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t49-p1',
    label: 'ডোমেন ও মুখ্য রেঞ্জ চেক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: '$\\sin^{-1}x$-এর মুখ্য মানের সীমা (রেঞ্জ) কোনটি?',
          ans: '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$',
          d: ['$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$', '$[0, \\pi]$', '$[-1, 1]$'],
          f: '$-\\frac{\\pi}{2} \\le \\sin^{-1}x \\le \\frac{\\pi}{2}$',
          why: '$\\sin^{-1}x$-এর রেঞ্জ বন্ধ ব্যবধি $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$!',
        },
        {
          q: '$\\cos^{-1}x$-এর মুখ্য রেঞ্জ কোনটি?',
          ans: '$[0, \\pi]$',
          d: ['$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$', '$(0, \\pi)$', '$[-1, 1]$'],
          f: '$0 \\le \\cos^{-1}x \\le \\pi$',
          why: '$\\cos^{-1}x$-এর মুখ্য রেঞ্জ সর্বদা বন্ধ ব্যবধি $[0, \\pi]$!',
        },
        {
          q: '$\\tan^{-1}x$-এর মুখ্য রেঞ্জ কোনটি?',
          ans: '$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$',
          d: ['$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$', '$[0, \\pi]$', '$(-1, 1)$'],
          f: '$-\\frac{\\pi}{2} < \\tan^{-1}x < \\frac{\\pi}{2}$',
          why: '$\\tan\\left(\\pm\\frac{\\pi}{2}\\right)$ অসংজ্ঞায়িত হওয়ায় খোলা ব্যবধি $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$!',
        },
        {
          q: '$\\cos^{-1}x$-এর ডোমেন কোনটি?',
          ans: '$[-1, 1]$',
          d: ['$(-1, 1)$', '$[0, \\pi]$', '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$'],
          f: '$-1 \\le x \\le 1$',
          why: 'ডোমেন মানে $x$-এর সীমা, যা $[-1, 1]$!',
        },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        49, 'm07-t49-p1', 'ডোমেন ও মুখ্য রেঞ্জ', 0, stage,
        c.q, c.ans, c.d, c.f, c.why, [c.f], rng
      );
    },
  },
  {
    id: 'm07-t49-p2',
    label: 'A tan(kθ) ও A cot(kθ) পর্যায়',
    generate: (stage, rng = Math.random) => {
      const A = pick([2, 3, 4, 5], rng);
      const k = pick([2, 3, 4, 5, 6], rng);
      const fn = pick(['\\tan', '\\cot'] as const, rng);
      const ans = `$${fmtPiFrac(1, k)}$`;
      return buildSmartQuestion(
        49, 'm07-t49-p2', 'tan/cot(kθ) পর্যায়', 1, stage,
        `$${A}${fn} ${k}\\theta$ ফাংশনটির মৌলিক পর্যায় কত?`,
        ans,
        [`$${fmtPiFrac(2, k)}$`, `$${fmtPiFrac(1, 2 * k)}$`, `$${fmtPiFrac(k, 1)}$`],
        '$T(A\\tan k\\theta) = \\frac{\\pi}{|k|}$',
        `সামনের সহগ $${A}$ পর্যায় বদলায় না—শুধু $\\frac{\\pi}{${k}}$!`,
        [`$T = \\frac{\\pi}{${k}}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t49-p3',
    label: 'sin/cos/sec(kx) মৌলিক পর্যায়',
    generate: (stage, rng = Math.random) => {
      const k = pick([1, 2, 3, 4, 6], rng);
      const fn = pick(['\\sin', '\\cos', '\\sec', '\\csc'] as const, rng);
      const ans = `$${fmtPiFrac(2, k)}$`;
      return buildSmartQuestion(
        49, 'm07-t49-p3', 'sin/cos/sec পর্যায়', 1, stage,
        `$${fn}(${k === 1 ? '' : k}x)$ ফাংশনটির মৌলিক পর্যায় কত?`,
        ans,
        [`$${fmtPiFrac(1, k)}$`, `$${fmtPiFrac(4, k)}$`, `$${fmtPiFrac(3, k)}$`],
        '$T = \\frac{2\\pi}{|k|}$',
        `$${fn}(kx)$-এর মৌলিক পর্যায় সরাসরি $\\frac{2\\pi}{${k}}$!`,
        [`$T = \\frac{2\\pi}{${k}} = ${fmtPiFrac(2, k)}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t49-p4',
    label: 'a sin(kθ) + b cos(kθ) সর্বনিম্ন/সর্বোচ্চ',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { a: 1, b: -1, r: '\\sqrt{2}' },
        { a: 3, b: 4, r: '5' },
        { a: 1, b: 3, r: '\\sqrt{10}' },
        { a: 5, b: -12, r: '13' },
        { a: 6, b: 8, r: '10' },
      ];
      const p = pick(pairs, rng);
      const k = pick([1, 2, 3], rng);
      const askMin = rng() < 0.5;
      const bStr = p.b < 0 ? `- ${Math.abs(p.b) === 1 ? '' : Math.abs(p.b)}` : `+ ${p.b === 1 ? '' : p.b}`;
      const aStr = p.a === 1 ? '' : `${p.a}`;
      const kStr = k === 1 ? '' : `${k}`;
      const ans = askMin ? `$-${p.r}$` : `$${p.r}$`;
      return buildSmartQuestion(
        49, 'm07-t49-p4', 'সর্বনিম্ন/সর্বোচ্চ মান হ্যাক', 2, stage,
        `$${aStr}\\sin ${kStr}\\theta ${bStr}\\cos ${kStr}\\theta$-এর ${askMin ? 'সর্বনিম্ন' : 'সর্বোচ্চ'} মান কত?`,
        ans,
        [askMin ? `$${p.r}$` : `$-${p.r}$`, `$${p.a + p.b}$`, `$${Math.abs(p.a) + Math.abs(p.b)}$`],
        '$a\\sin k\\theta + b\\cos k\\theta \\in [-\\sqrt{a^2+b^2},\\; \\sqrt{a^2+b^2}]$',
        'কোণের গুণিতক যাই হোক, মান সরাসরি $\\pm\\sqrt{a^2+b^2}$!',
        [`$\\sqrt{(${p.a})^2+(${p.b})^2} = ${p.r} \\Rightarrow$ উত্তর ${ans}`],
        rng
      );
    },
  },
  {
    id: 'm07-t49-p5',
    label: 'জোড় ঘাত (sin²kx / sin⁴+cos⁴) পর্যায়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '\\sin^4 x + \\cos^4 x', ans: '$\\frac{\\pi}{2}$', d: ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{4}$'], note: '$1 - \\frac{1}{2}\\sin^2 2x \\Rightarrow T = \\frac{\\pi}{2}$' },
        { expr: '\\sin^2 3x', ans: '$\\frac{\\pi}{3}$', d: ['$\\frac{2\\pi}{3}$', '$\\pi$', '$\\frac{\\pi}{6}$'], note: '$\\sin^2(kx)$-এর পর্যায় $\\frac{\\pi}{|k|} = \\frac{\\pi}{3}$' },
        { expr: '\\cos^2 2x', ans: '$\\frac{\\pi}{2}$', d: ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{4}$'], note: '$\\cos^2(2x)$-এর পর্যায় $\\frac{\\pi}{2}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        49, 'm07-t49-p5', 'জোড় ঘাতের পর্যায় হ্যাক', 1, stage,
        `$${c.expr}$ ফাংশনটির মৌলিক পর্যায় কত?`,
        c.ans, c.d,
        '$\\sin^2(kx),\\;\\cos^2(kx)$-এর পর্যায় $= \\frac{\\pi}{|k|}$',
        'জোড় ঘাতে $2\\pi$ অর্ধেক হয়ে $\\pi$ হয়ে যায়!',
        [c.note],
        rng
      );
    },
  },
  {
    id: 'm07-t49-p6',
    label: 'চতুর্ভাগ শর্তে মুখ্য কোণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\sec\\theta = -2', range: '\\frac{\\pi}{2} < \\theta < \\pi', ans: '$\\frac{2\\pi}{3}$', d: ['$-\\frac{2\\pi}{3}$', '$\\frac{4\\pi}{3}$', '$\\frac{\\pi}{3}$'], st: '$\\cos\\theta = -\\frac{1}{2} \\Rightarrow \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$' },
        { eq: '\\cos\\theta = -\\frac{\\sqrt{3}}{2}', range: '\\frac{\\pi}{2} < \\theta < \\pi', ans: '$\\frac{5\\pi}{6}$', d: ['$\\frac{\\pi}{6}$', '$\\frac{7\\pi}{6}$', '$-\\frac{5\\pi}{6}$'], st: '২য় চতুর্ভাগে $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$' },
        { eq: '\\tan\\theta = -1', range: '\\frac{\\pi}{2} < \\theta < \\pi', ans: '$\\frac{3\\pi}{4}$', d: ['$-\\frac{\\pi}{4}$', '$\\frac{7\\pi}{4}$', '$\\frac{\\pi}{4}$'], st: '২য় চতুর্ভাগে $\\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        49, 'm07-t49-p6', 'চতুর্ভাগ শর্তে কোণ', 2, stage,
        `$${c.eq}$ এবং $${c.range}$ হলে $\\theta$-এর মান কত?`,
        c.ans, c.d,
        '২য় চতুর্ভাগে কোণ $= \\pi - \\alpha$',
        'ব্যবধি চেক করে ঋণাত্মক ও অন্য চতুর্ভাগের অপশন ১ সেকেন্ডে কাটো!',
        [c.st],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 50 SMART PATTERNS: সমকোণী ত্রিভুজ ও sec²/csc² হ্যাক (6 patterns)
// =========================================================================
const T50_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t50-p1',
    label: 'sec²(tan⁻¹a) + csc²(cot⁻¹b) ১-সেকেন্ড',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([2, 3, 4, 5, 6], rng);
      const val = 2 + a * a + b * b;
      return buildSmartQuestion(
        50, 'm07-t50-p1', 'sec²+csc² ১-সেকেন্ড হ্যাক', 0, stage,
        `$\\sec^2(\\tan^{-1}${a}) + \\csc^2(\\cot^{-1}${b})$-এর মান কত?`,
        `$${val}$`,
        [`$${a * a + b * b}$`, `$${val + 2}$`, `$${a + b + 2}$`],
        '$\\sec^2(\\tan^{-1}a) + \\csc^2(\\cot^{-1}b) = (1+a^2) + (1+b^2)$',
        'ত্রিভুজ না এঁকেই সরাসরি $1+a^2+1+b^2$ যোগ করো!',
        [`$(1+${a}^2) + (1+${b}^2) = ${1 + a * a} + ${1 + b * b} = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t50-p2',
    label: 'sec²(tan⁻¹a) + tan²(sec⁻¹c) = a²+c²',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5, 6], rng);
      const c = pick([2, 3, 4, 5], rng);
      const val = a * a + c * c;
      return buildSmartQuestion(
        50, 'm07-t50-p2', 'sec²+tan² = a²+c² হ্যাক', 0, stage,
        `$\\sec^2(\\tan^{-1}${a}) + \\tan^2(\\sec^{-1}${c})$-এর মান কত?`,
        `$${val}$`,
        [`$${val + 2}$`, `$${val - 2}$`, `$${Math.abs(a * a - c * c) || a + c}$`],
        '$(1+a^2) + (c^2-1) = a^2 + c^2$',
        '$+1$ আর $-1$ কেটে সরাসরি $a^2 + c^2$!',
        [`$(1+${a * a}) + (${c * c}-1) = ${val}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t50-p3',
    label: '(1-tan²θ)/(1+tan²θ) = cos 2θ হ্যাক',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { given: '\\theta = \\sin^{-1}\\left(\\frac{3}{5}\\right)', ans: '$\\frac{7}{25}$', d: ['$\\frac{7}{16}$', '$\\frac{16}{25}$', '$\\frac{9}{25}$'], st: '$1 - 2\\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{18}{25} = \\frac{7}{25}$' },
        { given: '\\theta = \\cos^{-1}\\left(\\frac{4}{5}\\right)', ans: '$\\frac{7}{25}$', d: ['$\\frac{16}{25}$', '$\\frac{9}{25}$', '$\\frac{8}{25}$'], st: '$2\\left(\\frac{4}{5}\\right)^2 - 1 = \\frac{32}{25} - 1 = \\frac{7}{25}$' },
        { given: '\\theta = \\sin^{-1}\\left(\\frac{5}{13}\\right)', ans: '$\\frac{119}{169}$', d: ['$\\frac{144}{169}$', '$\\frac{25}{169}$', '$\\frac{119}{144}$'], st: '$1 - 2\\left(\\frac{5}{13}\\right)^2 = 1 - \\frac{50}{169} = \\frac{119}{169}$' },
        { given: '\\theta = \\cos^{-1}\\left(\\frac{3}{5}\\right)', ans: '$-\\frac{7}{25}$', d: ['$\\frac{7}{25}$', '$\\frac{9}{25}$', '$-\\frac{9}{25}$'], st: '$2\\left(\\frac{3}{5}\\right)^2 - 1 = \\frac{18}{25} - 1 = -\\frac{7}{25}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        50, 'm07-t50-p3', 'cos 2θ = (1-tan²)/(1+tan²)', 1, stage,
        `$${c.given}$ হলে $\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$-এর মান কত?`,
        c.ans, c.d,
        '$\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta} = \\cos 2\\theta = 1-2\\sin^2\\theta = 2\\cos^2\\theta-1$',
        '$\\tan\\theta$ বের করার দরকার নেই—সরাসরি $\\cos 2\\theta$ বসাও!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t50-p4',
    label: 'cos²(sin⁻¹p/q) = 1 - p²/q²',
    generate: (stage, rng = Math.random) => {
      const triples = [
        { p: 3, q: 5, rem: 16 },
        { p: 4, q: 5, rem: 9 },
        { p: 5, q: 13, rem: 144 },
        { p: 12, q: 13, rem: 25 },
      ];
      const t = pick(triples, rng);
      const ans = `$\\frac{${t.rem}}{${t.q * t.q}}$`;
      return buildSmartQuestion(
        50, 'm07-t50-p4', 'cos²(sin⁻¹) = 1 - x²', 2, stage,
        `$\\cos^2\\left(\\sin^{-1}\\frac{${t.p}}{${t.q}}\\right)$-এর মান কত?`,
        ans,
        [
          `$\\frac{${t.p * t.p}}{${t.q * t.q}}$`,
          `$\\frac{${Math.round(Math.sqrt(t.rem))}}{${t.q}}$`,
          `$\\frac{${t.p}}{${t.q}}$`,
        ],
        '$\\cos^2(\\sin^{-1}x) = 1 - x^2$',
        'সরাসরি $1 - \\left(\\frac{p}{q}\\right)^2$ বসালেই ২ সেকেন্ডে উত্তর!',
        [`$1 - \\frac{${t.p * t.p}}{${t.q * t.q}} = \\frac{${t.rem}}{${t.q * t.q}}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t50-p5',
    label: 'উল্টে-যোগ: cot(tan⁻¹a/b) + tan(cot⁻¹a/b)',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 5, 7], rng);
      const b = pick([3, 4, 5, 8], rng);
      const bAdj = b === a ? a + 1 : b;
      const ans = `$${fmtFrac(2 * bAdj, a)}$`;
      return buildSmartQuestion(
        50, 'm07-t50-p5', 'উল্টে-যোগ 2b/a হ্যাক', 2, stage,
        `$\\cot\\left(\\tan^{-1}\\frac{${a}}{${bAdj}}\\right) + \\tan\\left(\\cot^{-1}\\frac{${a}}{${bAdj}}\\right)$-এর মান কত?`,
        ans,
        [`$${fmtFrac(bAdj, a)}$`, `$${fmtFrac(2 * a, bAdj)}$`, `$${fmtFrac(a, bAdj)}$`],
        '$\\cot(\\tan^{-1}\\frac{a}{b}) + \\tan(\\cot^{-1}\\frac{a}{b}) = \\frac{2b}{a}$',
        'দুটোই উল্টে $\\frac{b}{a}$ হয়, তাই যোগফল সরাসরি $\\frac{2b}{a}$!',
        [`$\\frac{${bAdj}}{${a}} + \\frac{${bAdj}}{${a}} = ${fmtFrac(2 * bAdj, a)}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t50-p6',
    label: 'sec⁻¹c = tan⁻¹x ও উল্টানো csc²(tan⁻¹)',
    generate: (stage, rng = Math.random) => {
      const c = pick([2, 3, 4, 5], rng);
      const rad = c * c - 1;
      const ansMap: Record<number, string> = { 3: '$\\sqrt{3}$', 8: '$2\\sqrt{2}$', 15: '$\\sqrt{15}$', 24: '$2\\sqrt{6}$' };
      const ans = ansMap[rad] ?? `$\\sqrt{${rad}}$`;
      return buildSmartQuestion(
        50, 'm07-t50-p6', 'sec⁻¹c = tan⁻¹x হ্যাক', 0, stage,
        `$\\sec^{-1}${c} = \\tan^{-1}x$ হলে $x$-এর ধনাত্মক মান কত?`,
        ans,
        [`$${c}$`, `$\\sqrt{${c * c + 1}}$`, `$${c - 1}$`],
        '$x = \\sqrt{c^2 - 1}$',
        'অতিভুজ $c$ ও ভূমি $1$ হলে লম্ব $= \\sqrt{c^2 - 1}$!',
        [`$x = \\sqrt{${c}^2 - 1} = \\sqrt{${rad}} = ${ans.replace(/\$/g, '')}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 51 SMART PATTERNS: π/2-জোড়া, মিরর-চেইন ও x²+y²=1 (6 patterns)
// =========================================================================
const T51_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t51-p1',
    label: 'cos(sin⁻¹k + cos⁻¹k) ও sin(tan⁻¹k + cot⁻¹k)',
    generate: (stage, rng = Math.random) => {
      const k = pick(['\\frac{1}{4}', '\\frac{2}{5}', '\\frac{3}{7}', 'x'], rng);
      const isCos = rng() < 0.5;
      if (isCos) {
        return buildSmartQuestion(
          51, 'm07-t51-p1', 'π/2-জোড়া ১-সেকেন্ড', 0, stage,
          `$\\cos\\left(\\sin^{-1}${k} + \\cos^{-1}${k}\\right)$-এর মান কত?`,
          '$0$', ['$1$', '$\\frac{\\pi}{2}$', '$\\frac{1}{2}$'],
          '$\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$',
          'ভেতরের যোগফল $\\frac{\\pi}{2}$, তাই $\\cos\\frac{\\pi}{2} = 0$!',
          ['$\\cos\\left(\\frac{\\pi}{2}\\right) = 0$'],
          rng
        );
      }
      return buildSmartQuestion(
        51, 'm07-t51-p1', 'π/2-জোড়া ১-সেকেন্ড', 0, stage,
        `$\\sin\\left(\\tan^{-1}${k} + \\cot^{-1}${k}\\right)$-এর মান কত?`,
        '$1$', ['$0$', '$\\frac{\\pi}{2}$', '$-1$'],
        '$\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$',
        'ভেতরের যোগফল $\\frac{\\pi}{2}$, তাই $\\sin\\frac{\\pi}{2} = 1$!',
        ['$\\sin\\left(\\frac{\\pi}{2}\\right) = 1$'],
        rng
      );
    },
  },
  {
    id: 'm07-t51-p2',
    label: 'কো-রেশিও sin(π/2 - cos⁻¹x) ও cos(π/2 + cos⁻¹x)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\sin\\left(\\frac{\\pi}{2} - \\cos^{-1}x\\right)$-এর মান কত?', ans: '$x$', d: ['$-x$', '$\\sqrt{1-x^2}$', '$-\\sqrt{1-x^2}$'], st: '$\\cos(\\cos^{-1}x) = x$' },
        { q: '$\\cos\\left(\\frac{\\pi}{2} + \\cos^{-1}x\\right)$-এর মান কত?', ans: '$-\\sqrt{1-x^2}$', d: ['$\\sqrt{1-x^2}$', '$-x$', '$x$'], st: '$-\\sin(\\cos^{-1}x) = -\\sqrt{1-x^2}$' },
        { q: '$\\sin(\\sin^{-1}x + 2\\cos^{-1}x)$-এর মান কত?', ans: '$x$', d: ['$2x$', '$-x$', '$\\sqrt{1-x^2}$'], st: '$\\sin\\left(\\frac{\\pi}{2}+\\cos^{-1}x\\right) = \\cos(\\cos^{-1}x) = x$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        51, 'm07-t51-p2', 'কো-রেশিও ও চিহ্ন হ্যাক', 0, stage,
        c.q, c.ans, c.d,
        '$\\sin(\\frac{\\pi}{2}\\pm\\theta)=\\cos\\theta,\\; \\cos(\\frac{\\pi}{2}+\\theta)=-\\sin\\theta$',
        'চতুর্ভাগ চিহ্ন দেখেই ২ সেকেন্ডে উত্তর!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t51-p3',
    label: 'মিরর-চেইন কাটাকাটি (= x)',
    generate: (stage, rng = Math.random) => {
      const v = pick(['x', 'p', 'a'], rng);
      const exprs = [
        `\\cos(\\tan^{-1}(\\cot(\\sin^{-1}${v})))`,
        `\\sin(\\cot^{-1}(\\tan(\\cos^{-1}${v})))`,
        `\\sin^{-1}(\\cos(\\tan^{-1}(\\cot ${v})))`,
      ];
      const expr = pick(exprs, rng);
      return buildSmartQuestion(
        51, 'm07-t51-p3', 'মিরর-চেইন কাটাকাটি', 2, stage,
        `$0 < ${v} < 1$ হলে $${expr}$-এর মান কত?`,
        `$${v}$`, [`$2${v}$`, `$\\frac{${v}}{2}$`, `$\\sqrt{1-${v}^2}$`],
        'মিরর-চেইন জোড়ায় সব কেটে সরাসরি চলকটি থাকে',
        'বাইরের-ভেতরের জোড়া মিরর ($\\sin\\leftrightarrow\\cos,\\;\\tan\\leftrightarrow\\cot$) হলেই উত্তর সরাসরি চলকটি!',
        [`$${expr} = ${v}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t51-p4',
    label: 'sin⁻¹x + sin⁻¹y = π/2 ⇒ x²+y²=1',
    generate: (stage, rng = Math.random) => {
      const mode = pick(['sumSq', 'radSum', 'cosSum'] as const, rng);
      if (mode === 'sumSq') {
        return buildSmartQuestion(
          51, 'm07-t51-p4', 'x²+y²=1 তাৎক্ষণিক শর্ত', 1, stage,
          '$\\sin^{-1}x + \\sin^{-1}y = \\frac{\\pi}{2}$ হলে $x^2 + y^2$-এর মান কত?',
          '$1$', ['$0$', '$2$', '$-1$'],
          '$\\sin^{-1}x + \\sin^{-1}y = \\frac{\\pi}{2} \\iff x^2 + y^2 = 1$',
          '$x = \\sqrt{1-y^2}$ বর্গ করলেই $x^2 + y^2 = 1$!',
          ['$x^2 + y^2 = 1$'],
          rng
        );
      }
      if (mode === 'radSum') {
        return buildSmartQuestion(
          51, 'm07-t51-p4', 'x²+y²=1 তাৎক্ষণিক শর্ত', 1, stage,
          '$\\sin^{-1}p + \\sin^{-1}q = \\frac{\\pi}{2}$ হলে $p\\sqrt{1-q^2} + q\\sqrt{1-p^2}$-এর মান কত?',
          '$1$', ['$0$', '$-1$', '$2$'],
          '$\\sin(\\sin^{-1}p + \\sin^{-1}q) = \\sin\\frac{\\pi}{2} = 1$',
          'এটি সরাসরি $\\sin(A+B) = \\sin\\frac{\\pi}{2} = 1$!',
          ['$p\\sqrt{1-q^2} + q\\sqrt{1-p^2} = \\sin\\frac{\\pi}{2} = 1$'],
          rng
        );
      }
      return buildSmartQuestion(
        51, 'm07-t51-p4', 'x²+y²=1 তাৎক্ষণিক শর্ত', 1, stage,
        '$\\cos^{-1}x + \\cos^{-1}y = \\frac{\\pi}{2}$ হলে $x^2 + y^2$-এর মান কত?',
        '$1$', ['$0$', '$2$', '$\\frac{1}{2}$'],
        '$\\cos^{-1}x + \\cos^{-1}y = \\frac{\\pi}{2} \\iff x^2 + y^2 = 1$',
        '$\\cos^{-1}y = \\sin^{-1}x \\Rightarrow x^2 + y^2 = 1$!',
        ['$x^2 + y^2 = 1$'],
        rng
      );
    },
  },
  {
    id: 'm07-t51-p5',
    label: 'sin⁻¹(-cos ax) + sin⁻¹(cos bx) = (a-b)x',
    generate: (stage, rng = Math.random) => {
      const a = pick([1, 2], rng);
      const b = a + pick([2, 3, 4], rng);
      const diff = a - b;
      const aStr = a === 1 ? '' : `${a}`;
      return buildSmartQuestion(
        51, 'm07-t51-p5', 'π/2-কাটা সরলীকরণ', 0, stage,
        `ক্ষুদ্র ধনাত্মক $x$-এর জন্য $\\sin^{-1}(-\\cos ${aStr}x) + \\sin^{-1}(\\cos ${b}x)$ কোনটির সমান?`,
        `$${diff}x$`, [`$${-diff}x$`, `$\\pi ${diff}x$`, `$${diff * 2}x$`],
        '$-(\\frac{\\pi}{2}-ax) + (\\frac{\\pi}{2}-bx) = (a-b)x$',
        '$\\frac{\\pi}{2}$ কেটে সরাসরি $(a-b)x = ' + diff + 'x$!',
        [`$-\\left(\\frac{\\pi}{2}-${aStr}x\\right) + \\left(\\frac{\\pi}{2}-${b}x\\right) = ${diff}x$`],
        rng
      );
    },
  },
  {
    id: 'm07-t51-p6',
    label: 'ঋণাত্মক কোণ ও যুগপৎ π/2 সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\sin\\left[\\frac{\\pi}{3} - \\sin^{-1}\\left(-\\frac{1}{2}\\right)\\right]$-এর মান কত?', ans: '$1$', d: ['$\\frac{1}{2}$', '$0$', '$-1$'], st: '$\\sin\\left(\\frac{\\pi}{3}+\\frac{\\pi}{6}\\right) = \\sin\\frac{\\pi}{2} = 1$' },
        { q: '$3\\sin^{-1}x = 2\\sin^{-1}y$ সমীকরণে $x=\\frac{\\sqrt{3}}{2}$ হলে $y=?$', ans: '$1$', d: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$0$'], st: '$3\\cdot\\frac{\\pi}{3} = 2\\sin^{-1}y \\Rightarrow \\sin^{-1}y = \\frac{\\pi}{2} \\Rightarrow y=1$' },
        { q: '$\\sin^{-1}x + \\sin^{-1}y = \\frac{2\\pi}{3}$ এবং $\\cos^{-1}x - \\cos^{-1}y = \\frac{\\pi}{3}$ হলে $x^2+y^2=?$', ans: '$\\frac{5}{4}$', d: ['$1$', '$2$', '$\\frac{3}{4}$'], st: '$y=1,\\; x=\\frac{1}{2} \\Rightarrow x^2+y^2 = \\frac{5}{4}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        51, 'm07-t51-p6', 'কোণ ও যুগপৎ হ্যাক', 0, stage,
        c.q, c.ans, c.d,
        '$\\sin^{-1}(-x)=-\\sin^{-1}x$ ও $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$',
        'কোণের মান ডিগ্রি/রেডিয়ানে বসিয়েই ৫ সেকেন্ডে উত্তর!',
        [c.st],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 52 SMART PATTERNS: tan⁻¹ যোগ-বিয়োগ ও xy>1 ফাঁদ (6 patterns)
// =========================================================================
const T52_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t52-p1',
    label: 'গোল্ডেন π/4 ও π যোগফল',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\tan^{-1}\\frac{1}{2} + \\tan^{-1}\\frac{1}{3}$-এর মান কত?', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\pi$'], st: '$\\tan^{-1}\\frac{5/6}{5/6} = \\frac{\\pi}{4}$' },
        { q: '$2\\tan^{-1}\\frac{1}{3} + \\tan^{-1}\\frac{1}{7}$-এর মান কত?', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{2}$', '$1$', '$\\frac{3\\pi}{4}$'], st: '$\\tan^{-1}\\frac{3}{4}+\\tan^{-1}\\frac{1}{7}=\\frac{\\pi}{4}$' },
        { q: '$\\tan^{-1}1 + \\tan^{-1}2 + \\tan^{-1}3$-এর মান কত?', ans: '$\\pi$', d: ['$\\frac{\\pi}{2}$', '$0$', '$2\\pi$'], st: '$\\frac{\\pi}{4}+\\frac{3\\pi}{4}=\\pi$' },
        { q: '$\\cot^{-1}3 + \\csc^{-1}\\sqrt{5}$-এর মান কত?', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{2}$', '$\\pi$', '$\\frac{\\pi}{3}$'], st: '$\\tan^{-1}\\frac{1}{3}+\\tan^{-1}\\frac{1}{2}=\\frac{\\pi}{4}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        52, 'm07-t52-p1', 'গোল্ডেন π/4 ও π মান', 1, stage,
        c.q, c.ans, c.d,
        'গোল্ডেন জোড়া: $\\frac{1}{2}+\\frac{1}{3}\\to\\frac{\\pi}{4},\\; 1+2+3\\to\\pi$',
        'ভার্সিটির সবচেয়ে কমন গোল্ডেন মান—দেখেই ১ সেকেন্ডে দাগাও!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t52-p2',
    label: 'xy > 1 (π-যোগ) ফাঁদ ব্রেকার',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\tan^{-1}2 + \\tan^{-1}3$-এর মান কত?', ans: '$\\frac{3\\pi}{4}$', d: ['$-\\frac{\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\pi$'], st: '$xy=6>1 \\Rightarrow \\pi + \\tan^{-1}(-1) = \\frac{3\\pi}{4}$' },
        { q: '$\\tan^{-1}6 + \\tan^{-1}\\frac{7}{5}$-এর মান কত?', ans: '$\\frac{3\\pi}{4}$', d: ['$-\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\frac{3\\pi}{2}$'], st: '$xy=\\frac{42}{5}>1 \\Rightarrow \\pi + \\tan^{-1}(-1) = \\frac{3\\pi}{4}$' },
        { q: '$\\tan^{-1}2 + \\cot^{-1}\\frac{1}{3}$-এর মান কত?', ans: '$\\frac{3\\pi}{4}$', d: ['$\\frac{\\pi}{4}$', '$\\frac{2\\pi}{3}$', '$-\\frac{\\pi}{4}$'], st: '$\\tan^{-1}2+\\tan^{-1}3 = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$' },
        { q: '$\\triangle ABC$-এ $A=\\tan^{-1}2,\\; B=\\tan^{-1}3$ হলে $C=?$', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\pi$'], st: '$A+B=\\frac{3\\pi}{4} \\Rightarrow C = \\pi - \\frac{3\\pi}{4} = \\frac{\\pi}{4}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        52, 'm07-t52-p2', 'xy>1 (π-যোগ) ফাঁদ', 0, stage,
        c.q, c.ans, c.d,
        '$x,y>0,\\; xy>1 \\Rightarrow \\pi + \\tan^{-1}\\frac{x+y}{1-xy}$',
        '$xy>1$ দেখলেই মনে রাখো: সামনে অবশ্যই $\\pi$ যোগ হবে!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t52-p3',
    label: 'ভিন্ন অনুপাতকে tan⁻¹-এ যোগ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\sin^{-1}\\frac{4}{5} + \\cos^{-1}\\frac{2}{\\sqrt{5}}$-এর মান কোনটি?', ans: '$\\tan^{-1}\\frac{11}{2}$', d: ['$\\tan^{-1}\\frac{2}{11}$', '$\\tan^{-1}\\frac{4}{3}$', '$\\tan^{-1}\\frac{1}{2}$'], st: '$\\tan^{-1}\\frac{4}{3}+\\tan^{-1}\\frac{1}{2}=\\tan^{-1}\\frac{11}{2}$' },
        { q: '$\\sin^{-1}\\frac{4}{5} + \\sin^{-1}\\frac{5}{13}$-এর মান কোনটি?', ans: '$\\tan^{-1}\\frac{63}{16}$', d: ['$\\tan^{-1}\\frac{16}{63}$', '$\\cot^{-1}\\frac{63}{16}$', '$\\tan^{-1}\\frac{33}{56}$'], st: '$\\tan^{-1}\\frac{4}{3}+\\tan^{-1}\\frac{5}{12}=\\tan^{-1}\\frac{63}{16}$' },
        { q: '$\\tan^{-1}\\frac{1}{7} + \\tan^{-1}\\frac{1}{8} + \\tan^{-1}\\frac{1}{18}$-এর মান কত?', ans: '$\\tan^{-1}\\frac{1}{3}$', d: ['$\\cot^{-1}\\frac{1}{3}$', '$\\tan^{-1}\\frac{1}{2}$', '$\\frac{\\pi}{4}$'], st: '$\\tan^{-1}\\frac{3}{11}+\\tan^{-1}\\frac{1}{18}=\\tan^{-1}\\frac{1}{3}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        52, 'm07-t52-p3', 'tan⁻¹ রূপান্তরে যোগ', 0, stage,
        c.q, c.ans, c.d,
        'সব অনুপাতকে $\\tan^{-1}$ বানিয়ে $\\tan^{-1}\\frac{x+y}{1-xy}$',
        'ত্রিভুজ থেকে $\\tan^{-1}$ বানালেই সবচেয়ে কম ক্যালকুলেশনে উত্তর মেলে!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t52-p4',
    label: 'পূরক হ্যাক xy = 1 ⇔ π/2',
    generate: (stage, rng = Math.random) => {
      const a = pick([2, 3, 4, 5], rng);
      const b = pick([3, 5, 7], rng);
      const bAdj = b === a ? a + 1 : b;
      const hyp = a * a + bAdj * bAdj;
      const askVal = rng() < 0.5;
      if (askVal) {
        return buildSmartQuestion(
          52, 'm07-t52-p4', 'xy=1 পূরক π/2 হ্যাক', 0, stage,
          `$\\tan^{-1}\\left(\\frac{${a}}{${bAdj}}\\right) + \\cos^{-1}\\left(\\frac{${a}}{\\sqrt{${hyp}}}\\right)$-এর মান কত?`,
          '$\\frac{\\pi}{2}$', ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\pi$'],
          '$\\tan^{-1}\\frac{a}{b} + \\tan^{-1}\\frac{b}{a} = \\frac{\\pi}{2}$',
          '$\\cos^{-1}\\frac{a}{\\sqrt{a^2+b^2}} = \\tan^{-1}\\frac{b}{a}$ — গুণফল $1$ মানেই $\\frac{\\pi}{2}$!',
          [`$\\tan^{-1}\\frac{${a}}{${bAdj}} + \\tan^{-1}\\frac{${bAdj}}{${a}} = \\frac{\\pi}{2}$`],
          rng
        );
      }
      return buildSmartQuestion(
        52, 'm07-t52-p4', 'xy=1 পূরক π/2 হ্যাক', 0, stage,
        `$\\tan^{-1}${a} + \\tan^{-1}x = \\frac{\\pi}{2}$ হলে $x$-এর মান কত?`,
        `$\\frac{1}{${a}}$`, [`$${a}$`, `$-\\frac{1}{${a}}$`, `$\\frac{1}{${a * a}}$`],
        '$\\tan^{-1}a + \\tan^{-1}x = \\frac{\\pi}{2} \\iff ax = 1$',
        'যোগফল $\\frac{\\pi}{2}$ মানেই $x = \\frac{1}{a}$!',
        [`$${a}x = 1 \\Rightarrow x = \\frac{1}{${a}}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t52-p5',
    label: '2tan⁻¹x ত্রয়ী রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\tan^{-1}\\frac{2x}{1-x^2} = \\sin^{-1}\\frac{2a}{1+a^2} + \\cos^{-1}\\frac{1-b^2}{1+b^2}$ হলে $x=?$', ans: '$\\frac{a+b}{1-ab}$', d: ['$\\frac{a-b}{1+ab}$', '$\\frac{2ab}{1+ab}$', '$\\frac{2ab}{1-ab}$'], st: '$2\\tan^{-1}x = 2\\tan^{-1}a + 2\\tan^{-1}b \\Rightarrow x = \\frac{a+b}{1-ab}$' },
        { q: '$\\sin\\left(2\\tan^{-1}\\frac{1}{3}\\right)$-এর মান কত?', ans: '$\\frac{3}{5}$', d: ['$\\frac{4}{5}$', '$\\frac{3}{4}$', '$\\frac{2}{3}$'], st: '$\\frac{2(1/3)}{1+1/9} = \\frac{2/3}{10/9} = \\frac{3}{5}$' },
        { q: '$\\cos\\left(2\\tan^{-1}\\frac{1}{2}\\right)$-এর মান কত?', ans: '$\\frac{3}{5}$', d: ['$\\frac{4}{5}$', '$\\frac{1}{5}$', '$\\frac{2}{5}$'], st: '$\\frac{1 - 1/4}{1 + 1/4} = \\frac{3}{5}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        52, 'm07-t52-p5', '2tan⁻¹x ত্রয়ী হ্যাক', 2, stage,
        c.q, c.ans, c.d,
        '$2\\tan^{-1}x = \\sin^{-1}\\frac{2x}{1+x^2} = \\cos^{-1}\\frac{1-x^2}{1+x^2} = \\tan^{-1}\\frac{2x}{1-x^2}$',
        'সরাসরি $2\\tan^{-1}x$-এর ত্রয়ী রূপ বসালেই ৩ সেকেন্ডে উত্তর!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t52-p6',
    label: 'সাধারণ tan⁻¹(a/b) + tan⁻¹(c/d) = π/4 জোড়া',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { p: '6/7', q: '1/13' },
        { p: '3/4', q: '1/7' },
        { p: '2/3', q: '1/5' },
        { p: '3/5', q: '1/4' },
        { p: '4/5', q: '1/9' },
      ];
      const pr = pick(pairs, rng);
      const [a, b] = pr.p.split('/');
      const [c, d] = pr.q.split('/');
      return buildSmartQuestion(
        52, 'm07-t52-p6', 'লব=হর ⇒ π/4 হ্যাক', 0, stage,
        `$\\tan^{-1}\\left(\\frac{${a}}{${b}}\\right) + \\tan^{-1}\\left(\\frac{${c}}{${d}}\\right)$-এর মান কত?`,
        '$\\frac{\\pi}{4}$', ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$'],
        '$ad + bc = bd - ac \\Rightarrow \\tan^{-1}(1) = \\frac{\\pi}{4}$',
        'কোণাকুণি যোগ আর গুণ-বিয়োগ সমান হলেই উত্তর সরাসরি $\\frac{\\pi}{4}$!',
        [`$\\tan^{-1}\\frac{${a}/${b} + ${c}/${d}}{1 - (${a}\\cdot${c})/(${b}\\cdot${d})} = \\tan^{-1}(1) = \\frac{\\pi}{4}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 53 SMART PATTERNS: ত্রিকোণমিতিক সমীকরণ ১ — সাধারণ সমাধান (6 patterns)
// =========================================================================
const T53_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t53-p1',
    label: 'শূন্য ও ±1 সাধারণ মান কোড',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\sin\\theta = 1', ans: '$(4n+1)\\frac{\\pi}{2}$', d: ['$(2n+1)\\frac{\\pi}{2}$', '$n\\pi$', '$2n\\pi$'] },
        { eq: '\\cos\\theta = 0', ans: '$(2n+1)\\frac{\\pi}{2}$', d: ['$n\\pi$', '$2n\\pi$', '$(2n+1)\\pi$'] },
        { eq: '\\cos\\theta = -1', ans: '$(2n+1)\\pi$', d: ['$2n\\pi$', '$n\\pi$', '$(2n+1)\\frac{\\pi}{2}$'] },
        { eq: '\\cos\\theta = 1', ans: '$2n\\pi$', d: ['$(2n+1)\\pi$', '$n\\pi$', '$(2n+1)\\frac{\\pi}{2}$'] },
        { eq: '\\sin\\theta = 0', ans: '$n\\pi$', d: ['$2n\\pi$', '$(2n+1)\\pi$', '$(2n+1)\\frac{\\pi}{2}$'] },
        { eq: '\\tan\\theta = 0', ans: '$n\\pi$', d: ['$(2n+1)\\frac{\\pi}{2}$', '$2n\\pi$', '$(2n+1)\\pi$'] },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        53, 'm07-t53-p1', 'শূন্য/±1 কোড-লাইন', 0, stage,
        `$${c.eq}$ হলে $\\theta$-এর সাধারণ মান কত? ($n \\in \\mathbb{Z}$)`,
        c.ans, c.d,
        'শূন্য ও $\\pm 1$ সাধারণ মান টেবিল',
        '$n=0, 1$ বসিয়ে অপশন চেক করলেই ১ সেকেন্ডে নিশ্চিত!',
        [`$${c.eq} \\Rightarrow \\theta = ${c.ans.replace(/\$/g, '')}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t53-p2',
    label: 'মৌলিক cos/tan/sin সাধারণ সমাধান',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '2\\cos\\theta - 1 = 0', ans: '$2n\\pi \\pm \\frac{\\pi}{3}$', d: ['$2n\\pi \\pm \\frac{\\pi}{6}$', '$n\\pi \\pm \\frac{\\pi}{3}$', '$n\\pi + \\frac{\\pi}{3}$'], st: '$\\cos\\theta = \\frac{1}{2} = \\cos\\frac{\\pi}{3} \\Rightarrow 2n\\pi \\pm \\frac{\\pi}{3}$' },
        { eq: '2\\cos\\theta - \\sqrt{3} = 0', ans: '$2n\\pi \\pm \\frac{\\pi}{6}$', d: ['$2n\\pi \\pm \\frac{\\pi}{3}$', '$n\\pi \\pm \\frac{\\pi}{6}$', '$2n\\pi + \\frac{\\pi}{6}$'], st: '$\\cos\\theta = \\frac{\\sqrt{3}}{2} = \\cos\\frac{\\pi}{6} \\Rightarrow 2n\\pi \\pm \\frac{\\pi}{6}$' },
        { eq: '\\tan\\theta + 1 = 0', ans: '$\\frac{(4n-1)\\pi}{4}$', d: ['$\\frac{(4n+1)\\pi}{4}$', '$\\frac{(8n-1)\\pi}{4}$', '$2n\\pi - \\frac{\\pi}{4}$'], st: '$\\tan\\theta = -1 \\Rightarrow \\theta = n\\pi - \\frac{\\pi}{4} = \\frac{(4n-1)\\pi}{4}$' },
        { eq: '\\tan\\theta - \\sqrt{3} = 0', ans: '$n\\pi + \\frac{\\pi}{3}$', d: ['$2n\\pi \\pm \\frac{\\pi}{3}$', '$n\\pi + \\frac{\\pi}{6}$', '$n\\pi - \\frac{\\pi}{3}$'], st: '$\\tan\\theta = \\sqrt{3} = \\tan\\frac{\\pi}{3} \\Rightarrow n\\pi + \\frac{\\pi}{3}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        53, 'm07-t53-p2', 'সাধারণ সমাধান সূত্র', 1, stage,
        `$${c.eq}$ সমীকরণের সাধারণ সমাধান কোনটি? ($n \\in \\mathbb{Z}$)`,
        c.ans, c.d,
        '$\\cos: 2n\\pi\\pm\\alpha,\\; \\tan: n\\pi+\\alpha,\\; \\sin: n\\pi+(-1)^n\\alpha$',
        'সঠিক সাধারণ রূপ চিনে $n=0$ বসিয়ে মিলিয়ে নাও!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t53-p3',
    label: 'cot A cot B = 1 ⇒ cos(A+B) = 0',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4, 5], rng);
      const sum = m + 1;
      const ans = `$(2n+1)\\frac{\\pi}{${2 * sum}}$`;
      return buildSmartQuestion(
        53, 'm07-t53-p3', 'cot A cot B = 1 হ্যাক', 2, stage,
        `$\\cot\\theta\\cot ${m}\\theta = 1$ সমীকরণের সাধারণ সমাধান কোনটি?`,
        ans,
        [
          `$(2n+1)\\frac{\\pi}{${sum}}$`,
          `$\\frac{n\\pi}{${sum}}$`,
          `$(2n+1)\\frac{\\pi}{${2 * m}}$`,
        ],
        '$\\cot A\\cot B = 1 \\Rightarrow \\cos(A+B) = 0$',
        `কোণ দুটো যোগ করলে $${sum}\\theta = (2n+1)\\frac{\\pi}{2}$ — সরাসরি হরে $${2 * sum}$!`,
        [`$\\cos(${sum}\\theta) = 0 \\Rightarrow \\theta = (2n+1)\\frac{\\pi}{${2 * sum}}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t53-p4',
    label: 'tan x + tan mx = 0 ⇒ sin((m+1)x) = 0',
    generate: (stage, rng = Math.random) => {
      const m = pick([2, 3, 4, 5], rng);
      const sum = m + 1;
      return buildSmartQuestion(
        53, 'm07-t53-p4', 'tan A + tan B = 0 হ্যাক', 2, stage,
        `$\\tan x + \\tan ${m}x = 0$ সমীকরণের সাধারণ সমাধান কোনটি?`,
        `$\\frac{n\\pi}{${sum}}$`,
        [`$\\frac{n\\pi}{${m}}$`, `$n\\pi + \\frac{\\pi}{${sum}}$`, `$(2n+1)\\frac{\\pi}{${2 * sum}}$`],
        '$\\tan A + \\tan B = 0 \\Rightarrow \\sin(A+B) = 0$',
        `কোণ যোগ করে $\\sin(${sum}x) = 0 \\Rightarrow x = \\frac{n\\pi}{${sum}}$!`,
        [`$\\sin(${sum}x) = 0 \\Rightarrow ${sum}x = n\\pi \\Rightarrow x = \\frac{n\\pi}{${sum}}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t53-p5',
    label: 'অসম্ভব ফ্যাক্টর বাদ: sin 2θ + k sin θ = 0',
    generate: (stage, rng = Math.random) => {
      const k = pick([3, 4, 5], rng);
      return buildSmartQuestion(
        53, 'm07-t53-p5', 'অসম্ভব ফ্যাক্টর ছাঁটাই', 0, stage,
        `$\\sin 2\\theta + ${k}\\sin\\theta = 0$ সমীকরণের সাধারণ সমাধান কোনটি?`,
        '$n\\pi$',
        ['$(2n+1)\\pi$', '$(2n+1)\\frac{\\pi}{2}$', '$(4n+1)\\frac{\\pi}{2}$'],
        '$\\sin\\theta(2\\cos\\theta + k) = 0$',
        `$\\cos\\theta = -\\frac{${k}}{2}$ অসম্ভব ($|\\cos\\theta|\\le 1$), তাই শুধু $\\sin\\theta = 0 \\Rightarrow n\\pi$!`,
        [`$\\sin\\theta(2\\cos\\theta + ${k}) = 0 \\Rightarrow \\sin\\theta = 0 \\Rightarrow \\theta = n\\pi$`],
        rng
      );
    },
  },
  {
    id: 'm07-t53-p6',
    label: 'cot x - tan x = 2 ও √2 sec x + tan x = 1',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\cot x - \\tan x = 2$ সমীকরণের সাধারণ সমাধান কোনটি?', ans: '$(4n+1)\\frac{\\pi}{8}$', d: ['$(4n+1)\\frac{\\pi}{4}$', '$\\frac{n\\pi}{8}$', '$(4n-1)\\frac{\\pi}{8}$'], st: '$2\\cot 2x = 2 \\Rightarrow \\tan 2x = 1 \\Rightarrow x = (4n+1)\\frac{\\pi}{8}$' },
        { q: '$\\sqrt{2}\\sec x + \\tan x = 1$ সমীকরণের সাধারণ সমাধান কোনটি?', ans: '$2n\\pi - \\frac{\\pi}{4}$', d: ['$2n\\pi + \\frac{\\pi}{4}$', '$2n\\pi - \\frac{\\pi}{2}$', '$2n\\pi + \\frac{\\pi}{3}$'], st: '$\\cos(x+\\frac{\\pi}{4}) = 1 \\Rightarrow x = 2n\\pi - \\frac{\\pi}{4}$' },
        { q: '$\\tan\\theta + \\tan 2\\theta + \\sqrt{3}\\tan\\theta\\tan 2\\theta = \\sqrt{3}$ হলে $\\theta=?$', ans: '$\\frac{n\\pi}{3} + \\frac{\\pi}{9}$', d: ['$\\frac{n\\pi}{3} + \\frac{\\pi}{6}$', '$\\frac{n\\pi}{3} - \\frac{\\pi}{9}$', '$n\\pi + \\frac{\\pi}{9}$'], st: '$\\tan 3\\theta = \\sqrt{3} \\Rightarrow 3\\theta = n\\pi + \\frac{\\pi}{3} \\Rightarrow \\theta = \\frac{n\\pi}{3} + \\frac{\\pi}{9}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        53, 'm07-t53-p6', 'ক্লাসিক রূপান্তর সমীকরণ', 2, stage,
        c.q, c.ans, c.d,
        'অভেদে রূপান্তর করে এক-পদ সমীকরণ বানাও',
        'এক লাইনে অভেদ বসিয়ে $n=0$ চেক করে দাগাও!',
        [c.st],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 54 SMART PATTERNS: নির্দিষ্ট ব্যবধি ও অপশন-প্লাগ হ্যাক (6 patterns)
// =========================================================================
const T54_SMART: readonly SmartPatternDef[] = [
  {
    id: 'm07-t54-p1',
    label: 'csc θ + cot θ = k ⇒ cot(θ/2) = k',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k: '\\sqrt{3}', ans: '$\\frac{\\pi}{3}$', d: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$'], half: '\\frac{\\pi}{6}' },
        { k: '1', ans: '$\\frac{\\pi}{2}$', d: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{3\\pi}{4}$'], half: '\\frac{\\pi}{4}' },
        { k: '\\frac{1}{\\sqrt{3}}', ans: '$\\frac{2\\pi}{3}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{5\\pi}{6}$'], half: '\\frac{\\pi}{3}' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        54, 'm07-t54-p1', 'csc+cot = cot(θ/2) হ্যাক', 1, stage,
        `$0 < \\theta < \\pi$ ব্যবধিতে $\\csc\\theta + \\cot\\theta = ${c.k}$ হলে $\\theta$-এর মান কত?`,
        c.ans, c.d,
        '$\\csc\\theta + \\cot\\theta = \\cot\\frac{\\theta}{2}$',
        `$\\cot\\frac{\\theta}{2} = ${c.k} \\Rightarrow \\frac{\\theta}{2} = ${c.half}$ — দ্বিগুণ করলেই উত্তর!`,
        [`$\\cot\\frac{\\theta}{2} = ${c.k} \\Rightarrow \\frac{\\theta}{2} = ${c.half} \\Rightarrow \\theta = ${c.ans.replace(/\$/g, '')}$`],
        rng
      );
    },
  },
  {
    id: 'm07-t54-p2',
    label: 'tan A° tan θ = 1 ⇒ θ = 90° - A°',
    generate: (stage, rng = Math.random) => {
      const A = pick([15, 20, 25, 35, 40, 55, 65], rng);
      const B = 90 - A;
      return buildSmartQuestion(
        54, 'm07-t54-p2', 'tan A tan B = 1 হ্যাক', 1, stage,
        `$0^\\circ \\le \\theta \\le 90^\\circ$ ব্যবধিতে $\\tan ${A}^\\circ \\tan\\theta = 1$ হলে $\\theta$-এর মান কত?`,
        `$${B}^\\circ$`, [`$${A}^\\circ$`, `$${90 + A}^\\circ$`, `$45^\\circ$`],
        '$\\tan A \\tan B = 1 \\iff A + B = 90^\\circ$',
        `$90^\\circ - ${A}^\\circ = ${B}^\\circ$ — ১ সেকেন্ডে উত্তর!`,
        [`$\\theta = 90^\\circ - ${A}^\\circ = ${B}^\\circ$`],
        rng
      );
    },
  },
  {
    id: 'm07-t54-p3',
    label: 'a cos x + b sin x = c (0 ≤ x ≤ π/2)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { eq: '\\sqrt{3}\\cos x + \\sin x = 1', ans: '$\\frac{\\pi}{2}$', d: ['$0$', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$'], st: '$x=\\frac{\\pi}{2}$ বসালে $0 + 1 = 1$' },
        { eq: '\\sin x + \\cos x = \\sqrt{2}', ans: '$\\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$'], st: '$\\cos(x-\\frac{\\pi}{4}) = 1 \\Rightarrow x = \\frac{\\pi}{4}$' },
        { eq: '\\cos x + \\sqrt{3}\\sin x = 1', ans: '$0$', d: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$'], st: '$x=0$ বসালে $1 + 0 = 1$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        54, 'm07-t54-p3', 'a cos x + b sin x = c হ্যাক', 0, stage,
        `$0 \\le x \\le \\frac{\\pi}{2}$ ব্যবধিতে $${c.eq}$ সমীকরণের সমাধান কোনটি?`,
        c.ans, c.d,
        '$R=\\sqrt{a^2+b^2}$ ভাগ অথবা দ্রুত অপশন-প্লাগ',
        'ব্যবধির সহজ কোণ অপশন থেকে বসালেই ৩ সেকেন্ডে মিলে যায়!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t54-p4',
    label: 'দ্বিঘাত সমীকরণ সমাধান সেট',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$0 < x < 2\\pi$ ব্যবধিতে $2\\cos^2 x + 3\\cos x = 2$-এর সমাধান সেট কোনটি?', ans: '$\\left\\{\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\right\\}$', d: ['$\\left\\{\\frac{\\pi}{3}, \\frac{2\\pi}{3}\\right\\}$', '$\\left\\{\\frac{\\pi}{6}, \\frac{11\\pi}{6}\\right\\}$', '$\\left\\{\\frac{\\pi}{3}, \\pi\\right\\}$'], st: '$\\cos x = \\frac{1}{2} \\Rightarrow \\frac{\\pi}{3}, \\frac{5\\pi}{3}$' },
        { q: '$0 < \\theta < \\pi$ ব্যবধিতে $\\sec^2\\theta + \\tan^2\\theta = \\frac{5}{3}$-এর সমাধান কোনটি?', ans: '$\\frac{\\pi}{6},\\; \\frac{5\\pi}{6}$', d: ['$-\\frac{\\pi}{6},\\; \\frac{5\\pi}{6}$', '$\\frac{\\pi}{3},\\; \\frac{2\\pi}{3}$', '$\\frac{\\pi}{6},\\; -\\frac{5\\pi}{6}$'], st: '$\\tan^2\\theta = \\frac{1}{3} \\Rightarrow \\theta = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$' },
        { q: '$0 < x < \\pi$ ব্যবধিতে $2\\sin^2 x + 3\\cos x - 3 = 0$ হলে $x=?$', ans: '$\\frac{\\pi}{3}$', d: ['$\\frac{2\\pi}{3}$', '$\\frac{5\\pi}{6}$', '$\\frac{\\pi}{2}$'], st: '$(2\\cos x-1)(\\cos x-1)=0$; $(0,\\pi)$-এ $x=\\frac{\\pi}{3}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        54, 'm07-t54-p4', 'দ্বিঘাত ব্যবধি সমাধান', 1, stage,
        c.q, c.ans, c.d,
        'একই অনুপাতে নিয়ে উৎপাদকে বিশ্লেষণ',
        '$|\\cos x|\\le 1$ ও প্রদত্ত ব্যবধি মিলিয়ে অবৈধ মান বাদ দাও!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t54-p5',
    label: 'sin kθ cos kθ = 1/4 ও cos 2θ রূপ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$\\sin\\theta\\cos\\theta = \\frac{1}{4}$ হলে $\\theta$-এর ক্ষুদ্রতম ধনাত্মক মান কত?', ans: '$\\frac{\\pi}{12}$', d: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{8}$'], st: '$\\sin 2\\theta = \\frac{1}{2} \\Rightarrow 2\\theta = \\frac{\\pi}{6} \\Rightarrow \\theta = \\frac{\\pi}{12}$' },
        { q: '$\\sin\\theta\\cos\\theta = \\frac{\\sqrt{3}}{4}$ হলে $\\theta$-এর ক্ষুদ্রতম ধনাত্মক মান কত?', ans: '$\\frac{\\pi}{6}$', d: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{12}$', '$\\frac{\\pi}{4}$'], st: '$\\sin 2\\theta = \\frac{\\sqrt{3}}{2} \\Rightarrow 2\\theta = \\frac{\\pi}{3} \\Rightarrow \\theta = \\frac{\\pi}{6}$' },
        { q: '$2(\\cos^2\\theta - \\sin^2\\theta) = 1$ সমীকরণের একটি সমাধান নিচের কোনটি?', ans: '$\\frac{5\\pi}{6}$', d: ['$\\frac{\\pi}{2}$', '$\\frac{4\\pi}{3}$', '$\\frac{\\pi}{3}$'], st: '$\\cos 2\\theta = \\frac{1}{2} \\Rightarrow \\theta = n\\pi \\pm \\frac{\\pi}{6} \\Rightarrow \\frac{5\\pi}{6}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        54, 'm07-t54-p5', 'দ্বিগুণ কোণ সমীকরণ হ্যাক', 1, stage,
        c.q, c.ans, c.d,
        '$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta,\\; \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$',
        'দ্বিগুণ কোণে নিয়েই ৫ সেকেন্ডে কোণ বের করো!',
        [c.st],
        rng
      );
    },
  },
  {
    id: 'm07-t54-p6',
    label: 'সহ-ফাংশন sin 3x = cos x ও বন্ধ ব্যবধি [-π, π]',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { q: '$0^\\circ \\le x \\le 90^\\circ$ হলে $\\sin 3x = \\cos x$-এর সমাধান কোনটি?', ans: '$22.5^\\circ,\\; 45^\\circ$', d: ['$0^\\circ,\\; 45^\\circ$', '$0^\\circ,\\; 22.5^\\circ$', '$30^\\circ,\\; 45^\\circ$'], st: '$3x = 90^\\circ-x$ ও $3x = 90^\\circ+x \\Rightarrow 22.5^\\circ, 45^\\circ$' },
        { q: '$[-\\pi, \\pi]$ ব্যবধিতে $\\cos\\theta + 1 = 0$-এর সমাধান সেট কোনটি?', ans: '$\\{-\\pi, \\pi\\}$', d: ['$\\{\\pi, 2\\pi\\}$', '$\\{0, \\pi\\}$', '$\\left\\{-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right\\}$'], st: '$\\cos\\theta = -1 \\Rightarrow \\{-\\pi, \\pi\\}$' },
        { q: '$0 < \\theta < \\frac{\\pi}{2}$ ব্যবধিতে $\\cot^2\\theta - (\\sqrt{3}+1)\\cot\\theta + \\sqrt{3} = 0$ হলে $\\theta=?$', ans: '$\\frac{\\pi}{6},\\; \\frac{\\pi}{4}$', d: ['$\\frac{\\pi}{6},\\; \\frac{\\pi}{3}$', '$\\frac{\\pi}{4},\\; \\frac{\\pi}{3}$', '$\\frac{\\pi}{3},\\; \\frac{\\pi}{2}$'], st: '$\\cot\\theta = \\sqrt{3}, 1 \\Rightarrow \\frac{\\pi}{6}, \\frac{\\pi}{4}$' },
      ];
      const c = pick(cases, rng);
      return buildSmartQuestion(
        54, 'm07-t54-p6', 'সহ-ফাংশন ও ব্যবধি হ্যাক', 2, stage,
        c.q, c.ans, c.d,
        'সহ-ফাংশন ও প্রান্তবিন্দু চেক',
        'প্রদত্ত ব্যবধির মধ্যে সব বৈধ মূল একসাথে মেলাও!',
        [c.st],
        rng
      );
    },
  },
];

export const CH07_INVERSE_TRIG_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  49: T49_SMART,
  50: T50_SMART,
  51: T51_SMART,
  52: T52_SMART,
  53: T53_SMART,
  54: T54_SMART,
};
