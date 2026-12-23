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

function fmtLine(a: number, b: number, c: number): string {
  const parts: string[] = [];
  if (a !== 0) {
    if (a === 1) parts.push('x');
    else if (a === -1) parts.push('-x');
    else parts.push(`${a}x`);
  }
  if (b !== 0) {
    if (parts.length === 0) {
      if (b === 1) parts.push('y');
      else if (b === -1) parts.push('-y');
      else parts.push(`${b}y`);
    } else {
      const sign = b > 0 ? '+' : '-';
      const absB = Math.abs(b);
      parts.push(`${sign} ${absB === 1 ? '' : absB}y`);
    }
  }
  if (c !== 0) {
    const sign = c > 0 ? '+' : '-';
    parts.push(`${sign} ${Math.abs(c)}`);
  }
  return `${parts.join(' ')} = 0`;
}

function makeSmartQ(
  typeId: number,
  stage: SmartStage,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  formulaLabel: string,
  prompt: string,
  correct: string,
  wrongs: string[],
  explanation: GeneratedQuestion['explanation'],
  rng: () => number = Math.random
): GeneratedQuestion {
  const { options, correctIndex } = shuffleWithCorrect(correct, wrongs, rng);
  return {
    signature: `sm-${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e9)}`,
    typeId,
    formulaIndex,
    formulaLabel,
    prompt,
    options,
    correctIndex,
    explanation,
    patternId,
    patternLabel,
  };
}

export const CH03_STRAIGHT_LINE_SMART_GENERATORS: Record<number, SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 1: কার্তেসীয়–পোলার স্থানাঙ্ক, দূরত্ব ও ৪র্থ শীর্ষ (6 patterns)
  // =========================================================================
  1: [
    {
      id: 'm3-t1-p1',
      label: 'কার্তেসীয় → পোলার (চতুর্ভাগ ট্রিক)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            pt: '(-1, -\\sqrt{3})',
            r: '2',
            ans: '\\left(2, \\frac{4\\pi}{3}\\right)',
            wrongs: ['\\left(2, \\frac{\\pi}{3}\\right)', '\\left(2, \\frac{2\\pi}{3}\\right)', '\\left(4, \\frac{4\\pi}{3}\\right)'],
            quad: '৩য় চতুর্ভাগে $\\theta = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$',
          },
          {
            pt: '(1, -\\sqrt{3})',
            r: '2',
            ans: '\\left(2, \\frac{5\\pi}{3}\\right)',
            wrongs: ['\\left(2, \\frac{\\pi}{3}\\right)', '\\left(2, \\frac{2\\pi}{3}\\right)', '\\left(2, \\frac{4\\pi}{3}\\right)'],
            quad: '৪র্থ চতুর্ভাগে $\\theta = 2\\pi - \\frac{\\pi}{3} = \\frac{5\\pi}{3}$',
          },
          {
            pt: '(-\\sqrt{3}, 1)',
            r: '2',
            ans: '\\left(2, \\frac{5\\pi}{6}\\right)',
            wrongs: ['\\left(2, \\frac{\\pi}{6}\\right)', '\\left(2, \\frac{7\\pi}{6}\\right)', '\\left(2, \\frac{2\\pi}{3}\\right)'],
            quad: '২য় চতুর্ভাগে $\\theta = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$',
          },
          {
            pt: '(-\\sqrt{2}, \\sqrt{2})',
            r: '2',
            ans: '\\left(2, \\frac{3\\pi}{4}\\right)',
            wrongs: ['\\left(2, \\frac{\\pi}{4}\\right)', '\\left(2, \\frac{5\\pi}{4}\\right)', '\\left(2, \\frac{7\\pi}{4}\\right)'],
            quad: '২য় চতুর্ভাগে $\\theta = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$',
          },
          {
            pt: '(-2, -2)',
            r: '2\\sqrt{2}',
            ans: '(2\\sqrt{2}, 225^\\circ)',
            wrongs: ['(2\\sqrt{2}, 45^\\circ)', '(2\\sqrt{2}, 135^\\circ)', '(2\\sqrt{2}, 315^\\circ)'],
            quad: '৩য় চতুর্ভাগে $\\theta = 180^\\circ + 45^\\circ = 225^\\circ$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          1, stage, 'm3-t1-p1', 'কার্তেসীয় → পোলার', 0, 'পোলার রূপান্তর',
          `$${c.pt}$ বিন্দুটির পোলার স্থানাঙ্ক কোনটি?`,
          `$${c.ans}$`,
          c.wrongs.map((w) => `$${w}$`),
          {
            formulaUsed: '$r = \\sqrt{x^2+y^2},\\; \\theta \\text{ (চতুর্ভাগ অনুসারে)}$',
            whyThisValue: c.quad,
            steps: [`$r = ${c.r}$`, c.quad, `অতএব পোলার স্থানাঙ্ক $${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t1-p2',
      label: 'পোলার → কার্তেসীয় রূপান্তর',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: '(4, 150^\\circ)',
            ans: '(-2\\sqrt{3}, 2)',
            wrongs: ['(2\\sqrt{3}, 2)', '(-2\\sqrt{3}, -2)', '(2, -2\\sqrt{3})'],
            step: '$x = 4\\cos 150^\\circ = -2\\sqrt{3},\\; y = 4\\sin 150^\\circ = 2$',
          },
          {
            p: '(2, 120^\\circ)',
            ans: '(-1, \\sqrt{3})',
            wrongs: ['(1, \\sqrt{3})', '(-1, -\\sqrt{3})', '(\\sqrt{3}, -1)'],
            step: '$x = 2\\cos 120^\\circ = -1,\\; y = 2\\sin 120^\\circ = \\sqrt{3}$',
          },
          {
            p: '(6, 210^\\circ)',
            ans: '(-3\\sqrt{3}, -3)',
            wrongs: ['(3\\sqrt{3}, -3)', '(-3\\sqrt{3}, 3)', '(-3, -3\\sqrt{3})'],
            step: '$x = 6\\cos 210^\\circ = -3\\sqrt{3},\\; y = 6\\sin 210^\\circ = -3$',
          },
          {
            p: '(4, 300^\\circ)',
            ans: '(2, -2\\sqrt{3})',
            wrongs: ['(-2, -2\\sqrt{3})', '(2, 2\\sqrt{3})', '(2\\sqrt{3}, -2)'],
            step: '$x = 4\\cos 300^\\circ = 2,\\; y = 4\\sin 300^\\circ = -2\\sqrt{3}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          1, stage, 'm3-t1-p2', 'পোলার → কার্তেসীয়', 0, 'পোলার → কার্তেসীয়',
          `কোনো বিন্দুর পোলার স্থানাঙ্ক $${c.p}$ হলে এর কার্তেসীয় স্থানাঙ্ক কোনটি?`,
          `$${c.ans}$`,
          c.wrongs.map((w) => `$${w}$`),
          {
            formulaUsed: '$x = r\\cos\\theta,\\; y = r\\sin\\theta$',
            whyThisValue: 'কোণের চতুর্ভাগ অনুযায়ী $\\cos\\theta$ ও $\\sin\\theta$-এর চিহ্ন বসালেই ১ লাইনে উত্তর।',
            steps: [c.step, `কার্তেসীয় স্থানাঙ্ক $${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t1-p3',
      label: 'সামান্তরিক/রম্বসের ৪র্থ শীর্ষ (C = B+D-A)',
      generate: (stage, rng = Math.random) => {
        const ax = pick([1, 2, 3, -1], rng);
        const ay = pick([2, 4, 5, -2], rng);
        const bx = pick([4, 5, 6, 7], rng);
        const by = pick([6, 7, 8, 9], rng);
        const dx = pick([3, 5, 6, 8], rng);
        const dy = pick([1, 3, 7, 4], rng);
        const cx = bx + dx - ax;
        const cy = by + dy - ay;
        return makeSmartQ(
          1, stage, 'm3-t1-p3', '৪র্থ শীর্ষ শর্টকাট', 1, 'C = B + D - A',
          `$ABCD$ সামান্তরিকের $A(${ax}, ${ay}), B(${bx}, ${by})$ এবং $D(${dx}, ${dy})$ হলে $C$-এর স্থানাঙ্ক কোনটি?`,
          `$(${cx}, ${cy})$`,
          [
            `$(${cx + 2}, ${cy - 1})$`,
            `$(${cy}, ${cx})$`,
            `$(${cx - 2}, ${cy + 1})$`,
            `$(${cx + 1}, ${cy + 2})$`,
            `$(${cx - 1}, ${cy - 2})$`,
          ],
          {
            formulaUsed: '$C = B + D - A$',
            whyThisValue: 'কর্ণদ্বয়ের মধ্যবিন্দু অভিন্ন, তাই $A+C = B+D$।',
            steps: [
              `$x_C = ${bx} + ${dx} - (${ax}) = ${cx}$`,
              `$y_C = ${by} + ${dy} - (${ay}) = ${cy}$`,
              `সুতরাং $C(${cx}, ${cy})$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t1-p4',
      label: 'x-অক্ষ ও বিন্দু হতে সমদূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: 3, y1: 2, x0: 4, ans: '\\frac{5}{4}', num: 5, den: 4 },
          { x1: 1, y1: 3, x0: 4, ans: '3', num: 18, den: 6 },
          { x1: -2, y1: 2, x0: 2, ans: '5', num: 20, den: 4 },
          { x1: 2, y1: 4, x0: 6, ans: '4', num: 32, den: 8 },
          { x1: -1, y1: -2, x0: 2, ans: '-\\frac{13}{4}', num: -13, den: 4 },
        ];
        const c = pick(cases, rng);
        const dx2 = (c.x0 - c.x1) ** 2;
        const ans = fmtFrac(dx2 + c.y1 ** 2, 2 * c.y1);
        const w1 = fmtFrac(-(dx2 + c.y1 ** 2), 2 * c.y1);
        const w2 = fmtFrac(2 * c.y1, dx2 + c.y1 ** 2);
        const w3 = fmtFrac(dx2 + c.y1 ** 2, c.y1);
        return makeSmartQ(
          1, stage, 'm3-t1-p4', 'অক্ষ ও বিন্দু সমদূরত্ব', 2, '|k| = d',
          `$x$-অক্ষ এবং $(${c.x1}, ${c.y1})$ বিন্দু হতে $(${c.x0}, k)$ বিন্দুটির দূরত্ব সমান হলে $k$-এর মান কত?`,
          `$${ans}$`,
          [`$${w1}$`, `$${w2}$`, `$${w3}$`],
          {
            formulaUsed: '$k^2 = (x_0-x_1)^2 + (k-y_1)^2 \\implies 2y_1 k = (x_0-x_1)^2 + y_1^2$',
            whyThisValue: 'উভয় পাশে $k^2$ কেটে গিয়ে ১ লাইনের সরল সমীকরণ তৈরি হয়।',
            steps: [
              `$k^2 = (${c.x0} - (${c.x1}))^2 + (k - (${c.y1}))^2$`,
              `$${2 * c.y1}k = ${dx2} + ${c.y1 ** 2} = ${dx2 + c.y1 ** 2}$`,
              `$k = ${ans}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t1-p5',
      label: 'একই কোটিতে নির্দিষ্ট দূরত্বের ভুজ',
      generate: (stage, rng = Math.random) => {
        const x1 = pick([3, 5, 6, 7], rng);
        const y1 = pick([2, 4, 6], rng);
        const d = pick([2, 3, 4], rng);
        const a1 = x1 + d;
        const a2 = x1 - d;
        return makeSmartQ(
          1, stage, 'm3-t1-p5', 'সমান কোটিতে দূরত্ব', 2, '|x - x_1| = d',
          `$(${x1}, ${y1})$ বিন্দু হতে $${d}$ একক দূরত্বে অবস্থিত কোনো বিন্দুর কোটি $${y1}$ হলে ভুজ কত?`,
          `$${a1}$ অথবা $${a2}$`,
          [`$${a1 + 1}$ অথবা $${a2}$`, `$${a1}$ অথবা $${a2 - 1}$`, `$${x1 + 2 * d}$ অথবা $${x1}$`],
          {
            formulaUsed: '$|x - x_1| = d \\implies x = x_1 \\pm d$',
            whyThisValue: 'কোটি সমান হলে $(y-y_1)^2 = 0$, তাই সরাসরি $x_1 \\pm d$।',
            steps: [`$x = ${x1} \\pm ${d} = ${a1}$ অথবা $${a2}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t1-p6',
      label: 'পোলার সমীকরণ → কার্তেসীয় সমীকরণ',
      generate: (stage, rng = Math.random) => {
        const k = pick([1, 2, 3, 4], rng);
        const c2 = 2 * k;
        const k2 = k * k;
        return makeSmartQ(
          1, stage, 'm3-t1-p6', 'পোলার → কার্তেসীয় সমীকরণ', 0, '2r sin²(θ/2) = k',
          `$2r\\sin^2\\left(\\frac{\\theta}{2}\\right) = ${k}$ সমীকরণটির কার্তেসীয় রূপ কোনটি?`,
          `$y^2 = ${c2}x + ${k2}$`,
          [`$y^2 = ${c2}x - ${k2}$`, `$x^2 = ${c2}y + ${k2}$`, `$y^2 = ${k}x + ${k2}$`],
          {
            formulaUsed: '$2\\sin^2(\\theta/2) = 1 - \\cos\\theta \\implies r - x = k$',
            whyThisValue: '$r = x + k$ বর্গ করলেই $x^2$ কেটে সরল পরাবৃত্ত মেলে।',
            steps: [
              `$r(1 - \\cos\\theta) = ${k} \\implies r = x + ${k}$`,
              `$x^2 + y^2 = x^2 + ${c2}x + ${k2} \\implies y^2 = ${c2}x + ${k2}$`,
            ],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 2: রেখা বিভাজন, অক্ষ দ্বারা অনুপাত, ভরকেন্দ্র ও প্রতিবিম্ব (6 patterns)
  // =========================================================================
  2: [
    {
      id: 'm3-t2-p1',
      label: 'অন্তর্বিভক্তি বিন্দু নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: 1, y1: 4, x2: 9, y2: -12, m: 3, n: 5, rx: 4, ry: -2 },
          { x1: 1, y1: -1, x2: 8, y2: 6, m: 3, n: 4, rx: 4, ry: 2 },
          { x1: 2, y1: 3, x2: 7, y2: 13, m: 2, n: 3, rx: 4, ry: 7 },
          { x1: -2, y1: 5, x2: 8, y2: -5, m: 3, n: 2, rx: 4, ry: -1 },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          2, stage, 'm3-t2-p1', 'অন্তর্বিভক্তি বিন্দু', 0, 'অন্তর্বিভক্তি সূত্র',
          `$(${c.x1}, ${c.y1})$ ও $(${c.x2}, ${c.y2})$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে $${c.m}:${c.n}$ অনুপাতে অন্তর্বিভক্তকারী বিন্দুর স্থানাঙ্ক কোনটি?`,
          `$(${c.rx}, ${c.ry})$`,
          [`$(${c.ry}, ${c.rx})$`, `$(${-c.rx}, ${c.ry})$`, `$(${c.rx}, ${-c.ry})$`],
          {
            formulaUsed: '$\\left(\\frac{mx_2+nx_1}{m+n},\\; \\frac{my_2+ny_1}{m+n}\\right)$',
            whyThisValue: '$m$ কে ২য় বিন্দু আর $n$ কে ১ম বিন্দু দিয়ে ক্রস গুণ করে যোগফল $m+n$ দিয়ে ভাগ।',
            steps: [
              `$x = \\frac{${c.m}(${c.x2}) + ${c.n}(${c.x1})}{${c.m + c.n}} = ${c.rx}$`,
              `$y = \\frac{${c.m}(${c.y2}) + ${c.n}(${c.y1})}{${c.m + c.n}} = ${c.ry}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t2-p2',
      label: 'x-অক্ষ / y-অক্ষ দ্বারা বিভক্তির অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: 1, y1: 5, x2: 3, y2: 2, axis: 'x', ans: '$5:2$ অনুপাতে বহির্বিভক্ত', wrongs: ['$5:2$ অনুপাতে অন্তর্বিভক্ত', '$2:5$ অনুপাতে বহির্বিভক্ত', '$2:5$ অনুপাতে অন্তর্বিভক্ত'], note: 'কোটিদ্বয় একই চিহ্ন (+5, +2) ⇒ বহির্বিভক্ত' },
          { x1: 2, y1: -3, x2: 5, y2: 6, axis: 'x', ans: '$1:2$ অনুপাতে অন্তর্বিভক্ত', wrongs: ['$1:2$ অনুপাতে বহির্বিভক্ত', '$2:1$ অনুপাতে অন্তর্বিভক্ত', '$2:1$ অনুপাতে বহির্বিভক্ত'], note: 'কোটিদ্বয় বিপরীত চিহ্ন (-3, +6) ⇒ অন্তর্বিভক্ত; $|3:6|=1:2$' },
          { x1: -4, y1: 1, x2: 6, y2: 5, axis: 'y', ans: '$2:3$ অনুপাতে অন্তর্বিভক্ত', wrongs: ['$2:3$ অনুপাতে বহির্বিভক্ত', '$3:2$ অনুপাতে অন্তর্বিভক্ত', '$3:2$ অনুপাতে বহির্বিভক্ত'], note: 'ভুজদ্বয় বিপরীত চিহ্ন (-4, +6) ⇒ অন্তর্বিভক্ত; $|4:6|=2:3$' },
          { x1: 3, y1: 4, x2: 7, y2: -1, axis: 'y', ans: '$3:7$ অনুপাতে বহির্বিভক্ত', wrongs: ['$3:7$ অনুপাতে অন্তর্বিভক্ত', '$7:3$ অনুপাতে বহির্বিভক্ত', '$4:1$ অনুপাতে অন্তর্বিভক্ত'], note: 'ভুজদ্বয় একই চিহ্ন (+3, +7) ⇒ বহির্বিভক্ত' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          2, stage, 'm3-t2-p2', 'অক্ষ দ্বারা বিভক্তি', 1, 'অক্ষ অনুপাত শর্টকাট',
          `$(${c.x1}, ${c.y1})$ ও $(${c.x2}, ${c.y2})$ বিন্দুদ্বয়ের সংযোগ রেখাংশকে $${c.axis}$-অক্ষ কোন অনুপাতে বিভক্ত করে?`,
          c.ans,
          c.wrongs,
          {
            formulaUsed: c.axis === 'x' ? '$x\\text{-অক্ষ}: |y_1 : y_2|$' : '$y\\text{-অক্ষ}: |x_1 : x_2|$',
            whyThisValue: c.note,
            steps: [c.note, `অতএব উত্তর: ${c.ans}`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t2-p3',
      label: 'ত্রিভুজের ভরকেন্দ্র নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const gx = pick([2, 3, 4, 5], rng);
        const gy = pick([1, 2, 3, 4], rng);
        const x1 = pick([0, 1, 2], rng);
        const x2 = pick([3, 4, 5], rng);
        const x3 = 3 * gx - x1 - x2;
        const y1 = pick([-1, 0, 2], rng);
        const y2 = pick([1, 3, 4], rng);
        const y3 = 3 * gy - y1 - y2;
        return makeSmartQ(
          2, stage, 'm3-t2-p3', 'ত্রিভুজের ভরকেন্দ্র', 2, 'G = (A+B+C)/3',
          `$A(${x1}, ${y1}), B(${x2}, ${y2}), C(${x3}, ${y3})$ শীর্ষবিশিষ্ট ত্রিভুজের ভরকেন্দ্র কোনটি?`,
          `$(${gx}, ${gy})$`,
          [
            `$(${gy}, ${gx})$`,
            `$(${gx + 1}, ${gy})$`,
            `$(${gx}, ${gy + 2})$`,
            `$(${gx - 1}, ${gy + 1})$`,
            `$(${gx + 2}, ${gy - 1})$`,
          ],
          {
            formulaUsed: '$G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3}\\right)$',
            whyThisValue: 'তিন শীর্ষের ভুজ ও কোটির গড়ই ভরকেন্দ্র।',
            steps: [
              `$x_G = \\frac{${x1}+${x2}+(${x3})}{3} = ${gx}$`,
              `$y_G = \\frac{${y1}+${y2}+(${y3})}{3} = ${gy}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t2-p4',
      label: 'ভরকেন্দ্র থেকে ৩য় শীর্ষবিন্দু',
      generate: (stage, rng = Math.random) => {
        const gx = pick([1, 2, 3, 0], rng);
        const gy = pick([0, 2, 3, -1], rng);
        const x1 = pick([1, 2, 4], rng);
        const y1 = pick([2, -3, 5], rng);
        const x2 = pick([3, -2, 5], rng);
        const y2 = pick([-1, 4, 1], rng);
        const x3 = 3 * gx - x1 - x2;
        const y3 = 3 * gy - y1 - y2;
        return makeSmartQ(
          2, stage, 'm3-t2-p4', '৩য় শীর্ষ C = 3G - A - B', 2, 'C = 3G - A - B',
          `একটি ত্রিভুজের ভরকেন্দ্র $(${gx}, ${gy})$ এবং দুটি শীর্ষ $(${x1}, ${y1})$ ও $(${x2}, ${y2})$ হলে ৩য় শীর্ষ কোনটি?`,
          `$(${x3}, ${y3})$`,
          [
            `$(${x3 + 2}, ${y3})$`,
            `$(${x3}, ${y3 - 2})$`,
            `$(${x3 - 1}, ${y3 + 1})$`,
            `$(${x3 + 1}, ${y3 - 1})$`,
            `$(${x3 - 2}, ${y3 + 2})$`,
          ],
          {
            formulaUsed: '$C = 3G - A - B$',
            whyThisValue: 'ভরকেন্দ্রকে ৩ গুণ করে অন্য দুই শীর্ষ সরাসরি বিয়োগ করো।',
            steps: [
              `$x_3 = 3(${gx}) - ${x1} - (${x2}) = ${x3}$`,
              `$y_3 = 3(${gy}) - (${y1}) - (${y2}) = ${y3}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t2-p5',
      label: 'বিন্দু সাপেক্ষে প্রতিবিম্ব (2h-x, 2k-y)',
      generate: (stage, rng = Math.random) => {
        const h = pick([1, 2, -1, 3], rng);
        const k = pick([1, -2, 2, 0], rng);
        const x1 = pick([3, 4, 5, -2], rng);
        const y1 = pick([4, 5, -1, 3], rng);
        const rx = 2 * h - x1;
        const ry = 2 * k - y1;
        return makeSmartQ(
          2, stage, 'm3-t2-p5', 'বিন্দুর প্রতিবিম্ব', 2, "P' = (2h-x₁, 2k-y₁)",
          `$(${h}, ${k})$ বিন্দু সাপেক্ষে $(${x1}, ${y1})$ বিন্দুর প্রতিবিম্ব কোনটি?`,
          `$(${rx}, ${ry})$`,
          [
            `$(${rx + 1}, ${ry - 1})$`,
            `$(${rx - 1}, ${ry + 1})$`,
            `$(${rx + 2}, ${ry})$`,
            `$(${rx}, ${ry + 2})$`,
            `$(${rx - 2}, ${ry - 1})$`,
          ],
          {
            formulaUsed: "$P' = (2h - x_1,\\; 2k - y_1)$",
            whyThisValue: 'দর্পণ বিন্দু $(h,k)$-কে ২ গুণ করে প্রদত্ত বিন্দু বিয়োগ করলেই ২ সেকেন্ডে প্রতিবিম্ব।',
            steps: [
              `$x' = 2(${h}) - (${x1}) = ${rx}$`,
              `$y' = 2(${k}) - (${y1}) = ${ry}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t2-p6',
      label: 'বিভক্তিবিন্দু থেকে অনুপাত নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: 1, y1: 2, x2: 6, y2: -3, px: 4, py: -1, ans: '3:2', wrongs: ['2:3', '2:1', '3:1'] },
          { x1: 2, y1: 1, x2: 7, y2: 11, px: 4, py: 5, ans: '2:3', wrongs: ['3:2', '1:2', '2:5'] },
          { x1: -1, y1: 4, x2: 5, y2: -2, px: 3, py: 0, ans: '2:1', wrongs: ['1:2', '3:1', '2:3'] },
          { x1: 0, y1: 3, x2: 8, y2: 11, px: 3, py: 6, ans: '3:5', wrongs: ['5:3', '3:8', '2:5'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          2, stage, 'm3-t2-p6', 'বিন্দু থেকে অনুপাত', 0, 'm:n = (x-x₁):(x₂-x)',
          `$(${c.x1}, ${c.y1})$ ও $(${c.x2}, ${c.y2})$ বিন্দুদ্বয়ের সংযোগ রেখাংশ $(${c.px}, ${c.py})$ বিন্দুতে কোন অনুপাতে অন্তর্বিভক্ত হয়?`,
          `$${c.ans}$`,
          c.wrongs.map((w) => `$${w}$`),
          {
            formulaUsed: '$m : n = (x - x_1) : (x_2 - x)$',
            whyThisValue: 'শুধু ভুজ বিয়োগ করলেই ৫ সেকেন্ডে অনুপাত বের হয়।',
            steps: [
              `$m : n = (${c.px} - (${c.x1})) : (${c.x2} - ${c.px}) = ${c.px - c.x1} : ${c.x2 - c.px} = ${c.ans}$`,
            ],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 3: ত্রিভুজ–চতুর্ভুজের ক্ষেত্রফল ও সমরেখ–সমবিন্দু শর্ত (6 patterns)
  // =========================================================================
  3: [
    {
      id: 'm3-t3-p1',
      label: 'অক্ষদ্বয়ের সাথে ত্রিভুজের ক্ষেত্রফল (c²/2|ab|)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 3, b: 4, c: 12 },
          { a: 5, b: 4, c: 20 },
          { a: 2, b: 3, c: 12 },
          { a: 3, b: 2, c: 6 },
          { a: 2, b: 3, c: 1 },
        ];
        const cs = pick(cases, rng);
        const ans = fmtFrac(cs.c * cs.c, 2 * Math.abs(cs.a * cs.b));
        const w1 = fmtFrac(cs.c * cs.c, Math.abs(cs.a * cs.b));
        const w2 = fmtFrac(cs.c, Math.abs(cs.a * cs.b));
        const w3 = fmtFrac(cs.c * cs.c, 4 * Math.abs(cs.a * cs.b));
        const w4 = fmtFrac(cs.c * cs.c, 3 * Math.abs(cs.a * cs.b));
        const w5 = fmtFrac(cs.c * cs.c + 2, 2 * Math.abs(cs.a * cs.b));
        return makeSmartQ(
          3, stage, 'm3-t3-p1', 'অক্ষদ্বয়ের সাথে ত্রিভুজ', 0, 'Δ = c² / 2|ab|',
          `$${cs.a}x + ${cs.b}y = ${cs.c}$ সরলরেখাটি অক্ষদ্বয়ের সাথে যে ত্রিভুজ উৎপন্ন করে তার ক্ষেত্রফল কত বর্গ একক?`,
          `$${ans}$`,
          [`$${w1}$`, `$${w2}$`, `$${w3}$`, `$${w4}$`, `$${w5}$`],
          {
            formulaUsed: '$\\Delta = \\frac{c^2}{2|ab|}$',
            whyThisValue: 'ছেদাংশ বের না করেই সরাসরি $c^2$ কে $2|ab|$ দিয়ে ভাগ করো।',
            steps: [`$\\Delta = \\frac{${cs.c}^2}{2 \\times ${cs.a} \\times ${cs.b}} = \\frac{${cs.c * cs.c}}{${2 * cs.a * cs.b}} = ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t3-p2',
      label: 'মূলবিন্দুসহ ত্রিভুজের ক্ষেত্রফল',
      generate: (stage, rng = Math.random) => {
        const x1 = pick([2, 3, 4, 6], rng);
        const y1 = pick([3, 5, 8], rng);
        const x2 = pick([4, -2, -3], rng);
        const y2 = pick([0, 4, -5], rng);
        const det = Math.abs(x1 * y2 - x2 * y1);
        const safeDet = det === 0 ? 12 : det;
        const y2Fixed = det === 0 ? 4 : y2;
        const ans = fmtFrac(safeDet, 2);
        return makeSmartQ(
          3, stage, 'm3-t3-p2', 'মূলবিন্দুসহ ক্ষেত্রফল', 1, '½|x₁y₂ - x₂y₁|',
          `$(0,0), (${x1}, ${y1})$ এবং $(${x2}, ${y2Fixed})$ শীর্ষবিশিষ্ট ত্রিভুজের ক্ষেত্রফল কত বর্গ একক?`,
          `$${ans}$`,
          [
            `$${safeDet}$`,
            `$${fmtFrac(safeDet + 4, 2)}$`,
            `$${fmtFrac(safeDet + 6, 2)}$`,
            `$${fmtFrac(safeDet + 2, 2)}$`,
            `$${fmtFrac(safeDet + 8, 2)}$`,
          ],
          {
            formulaUsed: '$\\Delta = \\frac{1}{2}|x_1 y_2 - x_2 y_1|$',
            whyThisValue: 'একটি শীর্ষ $(0,0)$ থাকায় সরাসরি ২×২ ক্রস গুণ।',
            steps: [`$\\Delta = \\frac{1}{2}|(${x1})(${y2Fixed}) - (${x2})(${y1})| = \\frac{${safeDet}}{2} = ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t3-p3',
      label: '৩ শীর্ষে শিফট-টু-অরিজিন ক্ষেত্রফল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: [3, 5], b: [-3, 3], c: [-1, 1], area: 8 },
          { a: [-1, -2], b: [2, 5], c: [3, 10], area: 4 },
          { a: [1, 2], b: [5, 2], c: [3, 8], area: 12 },
          { a: [2, 1], b: [6, 5], c: [2, 9], area: 16 },
        ];
        const cs = pick(cases, rng);
        const dx1 = cs.a[0] - cs.c[0];
        const dy1 = cs.a[1] - cs.c[1];
        const dx2 = cs.b[0] - cs.c[0];
        const dy2 = cs.b[1] - cs.c[1];
        return makeSmartQ(
          3, stage, 'm3-t3-p3', 'শিফট-টু-অরিজিন ক্ষেত্রফল', 1, 'শিফট-টু-অরিজিন',
          `$(${cs.a[0]}, ${cs.a[1]}), (${cs.b[0]}, ${cs.b[1]})$ এবং $(${cs.c[0]}, ${cs.c[1]})$ শীর্ষবিশিষ্ট ত্রিভুজের ক্ষেত্রফল কত বর্গ একক?`,
          `$${cs.area}$`,
          [`$${cs.area * 2}$`, `$${cs.area + 2}$`, `$${cs.area + 6}$`, `$${cs.area - 2}$`],
          {
            formulaUsed: '$\\Delta = \\frac{1}{2}|(x_1-x_3)(y_2-y_3) - (x_2-x_3)(y_1-y_3)|$',
            whyThisValue: '৩য় শীর্ষটি বিয়োগ করে $(0,0)$ বানালে ৩×৩ নির্ণায়ক ছাড়াই ২ লাইনে উত্তর।',
            steps: [
              `শিফটকৃত বিন্দু: $(${dx1}, ${dy1})$ ও $(${dx2}, ${dy2})$`,
              `$\\Delta = \\frac{1}{2}|(${dx1})(${dy2}) - (${dx2})(${dy1})| = ${cs.area}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t3-p4',
      label: 'অক্ষ-সমান্তরাল ৪ রেখায় আবদ্ধ ক্ষেত্রফল',
      generate: (stage, rng = Math.random) => {
        const x1 = pick([0, 1, -2], rng);
        const w = pick([3, 4, 5, 6], rng);
        const y1 = pick([1, 2, -1], rng);
        const h = pick([4, 5, 6, 7], rng);
        const x2 = x1 + w;
        const y2 = y1 + h;
        const area = w * h;
        return makeSmartQ(
          3, stage, 'm3-t3-p4', 'আয়তক্ষেত্রের ক্ষেত্রফল', 1, '|x₂-x₁|·|y₂-y₁|',
          `$x = ${x1},\\; x = ${x2},\\; y = ${y1}$ এবং $y = ${y2}$ রেখাগুলো দ্বারা আবদ্ধ ক্ষেত্রের ক্ষেত্রফল কত?`,
          `$${area}$`,
          [`$${area + w}$`, `$${area + h}$`, `$${area * 2}$`, `$${area - w}$`, `$${area + 2 * h}$`],
          {
            formulaUsed: '$A = |x_2 - x_1| \\times |y_2 - y_1|$',
            whyThisValue: 'আয়তক্ষেত্রের দৈর্ঘ্য ও প্রস্থের গুণফল।',
            steps: [`$A = (${x2} - (${x1})) \\times (${y2} - (${y1})) = ${w} \\times ${h} = ${area}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t3-p5',
      label: '৩ বিন্দু সমরেখ শর্তে k নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p1: '(-k, 2)', p2: '(0, -5)', p3: '(2-k, 3)', ans: -14, step: '$\\frac{-5-2}{k} = \\frac{8}{2-k} \\implies -14+7k = 8k \\implies k = -14$' },
          { p1: '(k, 1)', p2: '(2, 3)', p3: '(4, 7)', ans: 1, step: '$\\frac{3-1}{2-k} = \\frac{7-3}{4-2} = 2 \\implies 2-k = 1 \\implies k = 1$' },
          { p1: '(1, 2)', p2: '(3, 6)', p3: '(k, 10)', ans: 5, step: 'ঢাল $= \\frac{6-2}{3-1} = 2 \\implies \\frac{10-6}{k-3} = 2 \\implies k = 5$' },
          { p1: '(0, 1)', p2: '(2, 5)', p3: '(k, -3)', ans: -2, step: 'ঢাল $= 2 \\implies \\frac{-3-1}{k-0} = 2 \\implies k = -2$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          3, stage, 'm3-t3-p5', 'সমরেখ শর্তে k নির্ণয়', 2, 'ঢাল সমান করো',
          `$${c.p1}, ${c.p2}$ এবং $${c.p3}$ বিন্দুত্রয় সমরেখ হলে $k$-এর মান কত?`,
          `$${c.ans}$`,
          [`$${-c.ans}$`, `$${c.ans + 2}$`, `$${c.ans - 3}$`],
          {
            formulaUsed: '$\\frac{y_2-y_1}{x_2-x_1} = \\frac{y_3-y_2}{x_3-x_2}$',
            whyThisValue: 'নির্ণায়ক না কষে দুই জোড়া বিন্দুর ঢাল সমান করলেই ৫ সেকেন্ডে উত্তর।',
            steps: [c.step],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t3-p6',
      label: '৩ রেখা সমবিন্দু শর্তে p নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const x0 = pick([2, 3, 4], rng);
        const y0 = pick([1, 2, 4], rng);
        const s = x0 + y0;
        const d = x0 - y0;
        const p = pick([2, 3, -2, -3], rng);
        const c3 = y0 - p * x0;
        const eq3 = fmtLine(p, -1, c3);
        return makeSmartQ(
          3, stage, 'm3-t3-p6', 'সমবিন্দু রেখায় p নির্ণয়', 2, 'ছেদবিন্দু ৩য় রেখায় বসাও',
          `$x + y = ${s},\\; x - y = ${d}$ এবং $${eq3.replace(`${p}x`, 'px')}$ রেখাত্রয় সমবিন্দু হলে $p$-এর মান কত?`,
          `$${p}$`,
          [`$${-p}$`, `$${p + 2}$`, `$${p - 1}$`],
          {
            formulaUsed: 'প্রথম ২ রেখার ছেদবিন্দু $(x_0, y_0)$ ৩য় রেখায় বসাও',
            whyThisValue: '$3\\times 3$ নির্ণায়ক না কষে যোগ-বিয়োগে ছেদবিন্দু বের করে বসালে ১০ সেকেন্ডে সলভ।',
            steps: [
              `যোগ করে $2x = ${s + d} \\implies x = ${x0},\\; y = ${y0}$`,
              `৩য় রেখায় $(${x0}, ${y0})$ বসিয়ে $p(${x0}) - ${y0} + (${c3}) = 0 \\implies p = ${p}$`,
            ],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 4: সরলরেখা ও কণিকের সঞ্চারপথ (6 patterns)
  // =========================================================================
  4: [
    {
      id: 'm3-t4-p1',
      label: 'দুই বিন্দু হতে সমদূরবর্তী সঞ্চারপথ',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4, 5], rng);
        const isX = rng() < 0.5;
        const prompt = isX
          ? `$(${a}, 0)$ এবং $(-${a}, 0)$ বিন্দুদ্বয় হতে সর্বদা সমদূরবর্তী বিন্দুর সঞ্চারপথ কোনটি?`
          : `$(0, ${a})$ এবং $(0, -${a})$ বিন্দুদ্বয় হতে সর্বদা সমদূরবর্তী বিন্দুর সঞ্চারপথ কোনটি?`;
        const ans = isX ? '$x = 0$' : '$y = 0$';
        const wrongs = isX ? ['$y = 0$', `$x = ${a}$`, `$x + y = ${a}$`] : ['$x = 0$', `$y = ${a}$`, `$x - y = ${a}$`];
        return makeSmartQ(
          4, stage, 'm3-t4-p1', 'সমদূরবর্তী সঞ্চারপথ', 0, 'লম্বদ্বিখণ্ডক',
          prompt,
          ans,
          wrongs,
          {
            formulaUsed: 'দুটি প্রতিসম বিন্দুর লম্বদ্বিখণ্ডক সরাসরি অক্ষরেখা',
            whyThisValue: isX ? '$(a,0)$ ও $(-a,0)$ এর লম্বদ্বিখণ্ডক হলো $y$-অক্ষ ($x=0$)।' : '$(0,a)$ ও $(0,-a)$ এর লম্বদ্বিখণ্ডক হলো $x$-অক্ষ ($y=0$)।',
            steps: [isX ? '$(x-a)^2+y^2 = (x+a)^2+y^2 \\implies x = 0$' : '$x^2+(y-a)^2 = x^2+(y+a)^2 \\implies y = 0$'],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t4-p2',
      label: 'প্যারামেট্রিক স্থানাঙ্ক থেকে কণিক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { pt: '(a\\sin\\theta, b\\cos\\theta)', cond: ' ($a \\neq b$)', ans: 'উপবৃত্ত', wrongs: ['অধিবৃত্ত', 'বৃত্ত', 'সরলরেখা'], eq: '$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$' },
          { pt: '(r\\cos\\theta, r\\sin\\theta)', cond: '', ans: 'বৃত্ত', wrongs: ['উপবৃত্ত', 'পরাবৃত্ত', 'সরলরেখা'], eq: '$x^2+y^2=r^2$' },
          { pt: '(at^2, 2at)', cond: '', ans: 'পরাবৃত্ত', wrongs: ['উপবৃত্ত', 'অধিবৃত্ত', 'বৃত্ত'], eq: '$y^2=4ax$' },
          { pt: '(a\\sec\\theta, b\\tan\\theta)', cond: '', ans: 'অধিবৃত্ত', wrongs: ['উপবৃত্ত', 'পরাবৃত্ত', 'বৃত্ত'], eq: '$\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          4, stage, 'm3-t4-p2', 'প্যারামেট্রিক → কণিক', 1, 'প্যারামিটার বর্জন',
          `$P$ বিন্দুর স্থানাঙ্ক $${c.pt}$${c.cond} হলে $P$-এর সঞ্চারপথ কোনটি?`,
          c.ans,
          c.wrongs,
          {
            formulaUsed: c.eq,
            whyThisValue: `প্যারামিটার বাদ দিলে ${c.eq} পাওয়া যায়, যা একটি ${c.ans}।`,
            steps: [`${c.eq} $\\implies$ ${c.ans}`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t4-p3',
      label: 'উপকেন্দ্র ও নিয়ামক হতে পরাবৃত্ত',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4, 5], rng);
        const k4 = 4 * a;
        return makeSmartQ(
          4, stage, 'm3-t4-p3', 'বিন্দু ও রেখা সমদূরত্ব', 2, 'y² = 4ax',
          `$(${a}, 0)$ বিন্দু ও $x + ${a} = 0$ রেখা হতে সমদূরবর্তী বিন্দুর সঞ্চারপথের সমীকরণ কোনটি?`,
          `$y^2 = ${k4}x$`,
          [`$y^2 = -${k4}x$`, `$x^2 = ${k4}y$`, `$y^2 = ${2 * a}x$`],
          {
            formulaUsed: '$(a,0)$ ও $x+a=0 \\implies y^2 = 4ax$',
            whyThisValue: 'উপকেন্দ্র $(a,0)$ ও নিয়ামক $x+a=0$ এর পরাবৃত্ত সরাসরি $y^2=4ax$।',
            steps: [`$a = ${a} \\implies y^2 = 4(${a})x = ${k4}x$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t4-p4',
      label: 'অক্ষ ও মূলবিন্দু দূরত্বের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { desc: '$x$-অক্ষ হতে দূরত্ব মূলবিন্দু হতে দূরত্বের অর্ধেক', ans: '$x^2 - 3y^2 = 0$', wrongs: ['$3x^2 - y^2 = 0$', '$x^2 + 3y^2 = 0$', '$x^2 - 4y^2 = 0$'], step: '$|y| = \\frac{1}{2}\\sqrt{x^2+y^2} \\implies 4y^2 = x^2+y^2 \\implies x^2-3y^2=0$' },
          { desc: '$y$-অক্ষ হতে দূরত্ব মূলবিন্দু হতে দূরত্বের অর্ধেক', ans: '$3x^2 - y^2 = 0$', wrongs: ['$x^2 - 3y^2 = 0$', '$3x^2 + y^2 = 0$', '$4x^2 - y^2 = 0$'], step: '$|x| = \\frac{1}{2}\\sqrt{x^2+y^2} \\implies 4x^2 = x^2+y^2 \\implies 3x^2-y^2=0$' },
          { desc: 'ভুজ কোটির দ্বিগুণ', ans: '$x - 2y = 0$', wrongs: ['$2x - y = 0$', '$x + 2y = 0$', '$x - y = 2$'], step: '$x = 2y \\implies x - 2y = 0$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          4, stage, 'm3-t4-p4', 'দূরত্ব অনুপাতের সঞ্চারপথ', 0, 'শর্ত বসিয়ে বর্গ',
          `একটি চলমান বিন্দুর ${c.desc} হলে সঞ্চারপথের সমীকরণ কোনটি?`,
          c.ans,
          c.wrongs,
          {
            formulaUsed: '$x$-অক্ষ থেকে দূরত্ব $= |y|$, মূলবিন্দু থেকে $= \\sqrt{x^2+y^2}$',
            whyThisValue: 'শর্তটি বসিয়ে বর্গ করলেই ১ লাইনে সঞ্চারপথ মেলে।',
            steps: [c.step],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t4-p5',
      label: 'বক্ররেখার ওপর অজানা ধ্রুবক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const x0 = pick([1, 2], rng);
        const y0 = pick([1, 2], rng);
        const k = pick([2, 3, 4], rng);
        const p = x0 * x0 + k * y0 * y0;
        return makeSmartQ(
          4, stage, 'm3-t4-p5', 'বিন্দুগামী সঞ্চারপথের ধ্রুবক', 0, 'বিন্দু প্রতিস্থাপন',
          `$x^2 + ${k}y^2 = p$ সঞ্চারপথটি $(${x0}, ${y0})$ বিন্দুগামী হলে $p$-এর মান কত?`,
          `$${p}$`,
          [`$${p + 2}$`, `$${p - 1}$`, `$${p + 4}$`, `$${p + 1}$`, `$${p - 2}$`],
          {
            formulaUsed: 'সঞ্চারপথ $(x_0,y_0)$-গামী হলে সমীকরণটি সিদ্ধ হয়',
            whyThisValue: 'সরাসরি $x=${x0}, y=${y0}$ বসিয়ে দাও।',
            steps: [`$p = (${x0})^2 + ${k}(${y0})^2 = ${x0 * x0} + ${k * y0 * y0} = ${p}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t4-p6',
      label: 'বক্ররেখার x-অক্ষের ছেদবিন্দুর সংখ্যা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { fn: 'f(x) = x^3 + 8', ans: '$1$', wrongs: ['$0$', '$2$', '$3$'], step: '$x^3 = -8$-এর বাস্তব মূল মাত্র ১টি ($x=-2$)' },
          { fn: 'f(x) = x^2 - 9', ans: '$2$', wrongs: ['$0$', '$1$', '$3$'], step: '$x^2 = 9 \\implies x = \\pm 3$, বাস্তব মূল ২টি' },
          { fn: 'f(x) = x^2 + 4', ans: '$0$', wrongs: ['$1$', '$2$', '$4$'], step: '$x^2 = -4$-এর কোনো বাস্তব মূল নেই' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          4, stage, 'm3-t4-p6', 'x-অক্ষের ছেদবিন্দু সংখ্যা', 0, 'y = 0 বাস্তব মূল',
          `$${c.fn}$ বক্ররেখাটি $x$-অক্ষকে কয়টি বিন্দুতে ছেদ করে?`,
          c.ans,
          c.wrongs,
          {
            formulaUsed: '$x$-অক্ষে $y = 0$ বসিয়ে বাস্তব মূলের সংখ্যা',
            whyThisValue: c.step,
            steps: [c.step],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 5: সরলরেখার সমীকরণ, ঢাল, অক্ষের ছেদাংশ ও লম্ব আকার (6 patterns)
  // =========================================================================
  5: [
    {
      id: 'm3-t5-p1',
      label: 'ax+by+c=0 থেকে সরাসরি ঢাল',
      generate: (stage, rng = Math.random) => {
        const [a, b] = pick(
          [
            [2, -3],
            [3, -2],
            [4, 5],
            [5, -2],
            [3, 7],
            [2, 5],
          ] as const,
          rng
        );
        const c = pick([6, -4, 9], rng);
        const ans = fmtFrac(-a, b);
        const w1 = fmtFrac(a, b);
        const w2 = fmtFrac(-b, a);
        const w3 = fmtFrac(b, a);
        return makeSmartQ(
          5, stage, 'm3-t5-p1', 'সরাসরি ঢাল m = -a/b', 1, 'm = -a/b',
          `$${fmtLine(a, b, c)}$ সরলরেখাটির ঢাল কত?`,
          `$${ans}$`,
          [`$${w1}$`, `$${w2}$`, `$${w3}$`],
          {
            formulaUsed: '$m = -\\frac{a}{b}$',
            whyThisValue: '$x$-এর সহগের ঋণাত্মক মানকে $y$-এর সহগ দিয়ে ভাগ।',
            steps: [`$m = -\\frac{${a}}{${b}} = ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t5-p2',
      label: 'অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিতাংশের দৈর্ঘ্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 4, b: 3, c: 12, xInt: 3, yInt: 4, len: 5 },
          { a: 3, b: 4, c: 24, xInt: 8, yInt: 6, len: 10 },
          { a: 12, b: 5, c: 60, xInt: 5, yInt: 12, len: 13 },
          { a: 4, b: 3, c: 36, xInt: 9, yInt: 12, len: 15 },
        ];
        const cs = pick(cases, rng);
        return makeSmartQ(
          5, stage, 'm3-t5-p2', 'খণ্ডিতাংশের দৈর্ঘ্য', 0, 'L = √(a²+b²)',
          `$${cs.a}x + ${cs.b}y = ${cs.c}$ সরলরেখাটির অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিতাংশের দৈর্ঘ্য কত একক?`,
          `$${cs.len}$`,
          [`$${cs.xInt + cs.yInt}$`, `$${cs.xInt}$`, `$${cs.yInt}$`],
          {
            formulaUsed: '$\\frac{x}{a}+\\frac{y}{b}=1 \\implies L = \\sqrt{a^2+b^2}$',
            whyThisValue: 'পিথাগোরীয় ট্রিপলেট দেখে ২ সেকেন্ডে দৈর্ঘ্য বের করো।',
            steps: [
              `$\\frac{x}{${cs.xInt}} + \\frac{y}{${cs.yInt}} = 1$`,
              `$L = \\sqrt{${cs.xInt}^2 + ${cs.yInt}^2} = ${cs.len}$`,
            ],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t5-p3',
      label: 'খণ্ডিতাংশের মধ্যবিন্দু থেকে ৩-সেকেন্ডে রেখা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { h: 2, k: 3, ans: '3x + 2y = 12', w1: '2x + 3y = 12', w2: '3x + 2y = 6', w3: '3x - 2y = 12' },
          { h: 3, k: 4, ans: '4x + 3y = 24', w1: '3x + 4y = 24', w2: '4x + 3y = 12', w3: '4x - 3y = 24' },
          { h: 1, k: 5, ans: '5x + y = 10', w1: 'x + 5y = 10', w2: '5x + y = 5', w3: '5x - y = 10' },
          { h: 2, k: 5, ans: '5x + 2y = 20', w1: '2x + 5y = 20', w2: '5x + 2y = 10', w3: '5x - 2y = 20' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          5, stage, 'm3-t5-p3', 'খণ্ডিতাংশের মধ্যবিন্দু ট্রিক', 0, 'kx + hy = 2hk',
          `একটি সরলরেখার অক্ষদ্বয়ের মধ্যবর্তী খণ্ডিত অংশ $(${c.h}, ${c.k})$ বিন্দুতে সমদ্বিখণ্ডিত হলে রেখাটির সমীকরণ কোনটি?`,
          `$${c.ans}$`,
          [`$${c.w1}$`, `$${c.w2}$`, `$${c.w3}$`],
          {
            formulaUsed: '$\\frac{x}{2h} + \\frac{y}{2k} = 1 \\iff kx + hy = 2hk$',
            whyThisValue: 'মধ্যবিন্দু $(h,k)$ হলে $x$-এর সাথে $k$, $y$-এর সাথে $h$ আর ডানে $2hk$।',
            steps: [`$${c.k}x + ${c.h}y = 2(${c.h})(${c.k}) \\implies ${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t5-p4',
      label: 'সমান / বিপরীত চিহ্নের ছেদাংশ বিশিষ্ট রেখা',
      generate: (stage, rng = Math.random) => {
        const x1 = pick([3, 4, 5, 6], rng);
        const y1 = pick([1, 2], rng);
        const sameSign = rng() < 0.5;
        const c = sameSign ? x1 + y1 : x1 - y1;
        const ans = sameSign ? `$x + y = ${c}$` : `$x - y = ${c}$`;
        const wrongs = sameSign
          ? [`$x - y = ${c}$`, `$x + y = ${x1 - y1}$`, `$y - x = ${c}$`]
          : [`$y - x = ${c}$`, `$x + y = ${c}$`, `$x - y = ${x1 + y1}$`];
        return makeSmartQ(
          5, stage, 'm3-t5-p4', 'সমান ছেদাংশ শর্টকাট', 2, 'x ± y = x₁ ± y₁',
          `$(${x1}, ${y1})$ বিন্দুগামী একটি সরলরেখা অক্ষদ্বয় থেকে সমমানের ${sameSign ? 'একই' : 'বিপরীত'} চিহ্নবিশিষ্ট অংশ ছেদ করলে রেখাটির সমীকরণ কোনটি?`,
          ans,
          wrongs,
          {
            formulaUsed: sameSign ? '$x + y = x_1 + y_1$' : '$x - y = x_1 - y_1$',
            whyThisValue: sameSign ? 'একই চিহ্নে $a=b \\implies x+y=a$।' : 'বিপরীত চিহ্নে $b=-a \\implies x-y=a$।',
            steps: [sameSign ? `$x + y = ${x1} + ${y1} = ${c}$` : `$x - y = ${x1} - ${y1} = ${c}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t5-p5',
      label: 'লম্ব আকার x cosα + y sinα = p',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 4, ang: '45^\\circ', ans: 'x + y = 4\\sqrt{2}', w: ['x + y = 4', 'x - y = 4\\sqrt{2}', '\\sqrt{2}x + \\sqrt{2}y = 4'], s: '$\\frac{x}{\\sqrt{2}}+\\frac{y}{\\sqrt{2}}=4 \\implies x+y=4\\sqrt{2}$' },
          { p: 5, ang: '120^\\circ', ans: 'x - \\sqrt{3}y + 10 = 0', w: ['x + \\sqrt{3}y + 10 = 0', '\\sqrt{3}x + y - 10 = 0', 'x - \\sqrt{3}y - 10 = 0'], s: '$-\\frac{1}{2}x + \\frac{\\sqrt{3}}{2}y = 5 \\implies x - \\sqrt{3}y + 10 = 0$' },
          { p: 3, ang: '60^\\circ', ans: 'x + \\sqrt{3}y = 6', w: ['\\sqrt{3}x + y = 6', 'x + \\sqrt{3}y = 3', 'x - \\sqrt{3}y = 6'], s: '$\\frac{1}{2}x + \\frac{\\sqrt{3}}{2}y = 3 \\implies x + \\sqrt{3}y = 6$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          5, stage, 'm3-t5-p5', 'লম্ব আকারের সমীকরণ', 1, 'x cosα + y sinα = p',
          `মূলবিন্দু হতে কোনো সরলরেখার উপর অঙ্কিত লম্বের দৈর্ঘ্য $${c.p}$ একক এবং লম্বটি $x$-অক্ষের ধনাত্মক দিকের সাথে $${c.ang}$ কোণ উৎপন্ন করলে রেখাটির সমীকরণ কোনটি?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$x\\cos\\alpha + y\\sin\\alpha = p$',
            whyThisValue: '$\\cos\\alpha, \\sin\\alpha$-এর মান বসিয়ে হর সরালেই ২ লাইনে সমীকরণ।',
            steps: [c.s],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t5-p6',
      label: 'অভিন্ন রেখা শর্তে অজানা মান',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, -2], rng);
        const a1 = pick([2, 3], rng);
        const b1 = pick([5, 7], rng);
        const c1 = pick([-4, -6], rng);
        const a2 = k * a1;
        const c2 = k * c1;
        const b2 = k * b1;
        return makeSmartQ(
          5, stage, 'm3-t5-p6', 'অভিন্ন রেখা শর্ত', 2, 'a₁/a₂ = b₁/b₂ = c₁/c₂',
          `$${fmtLine(a1, b1, c1)}$ এবং $${a2}x + py ${c2 > 0 ? '+' : '-'} ${Math.abs(c2)} = 0$ সমীকরণদ্বয় একই সরলরেখা প্রকাশ করলে $p$-এর মান কত?`,
          `$${b2}$`,
          [`$${-b2}$`, `$${b1}$`, `$${b2 + k}$`],
          {
            formulaUsed: '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$',
            whyThisValue: 'প্রথম সমীকরণটিকে $k$ দিয়ে গুণ করলেই দ্বিতীয় সমীকরণ পাওয়া যায়।',
            steps: [`$\\frac{${a2}}{${a1}} = ${k} \\implies p = ${k} \\times ${b1} = ${b2}$`],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 6: লম্ব ও সমান্তরাল রেখা, লম্ব দূরত্ব ও পাদবিন্দু (6 patterns)
  // =========================================================================
  6: [
    {
      id: 'm3-t6-p1',
      label: 'বিন্দুগামী সমান্তরাল রেখা (2-sec trick)',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4], rng);
        const b = pick([-5, -4, 5, 7], rng);
        const x1 = pick([1, 2, 3], rng);
        const y1 = pick([-2, 1, 2], rng);
        const k = -(a * x1 + b * y1);
        const ans = fmtLine(a, b, k);
        return makeSmartQ(
          6, stage, 'm3-t6-p1', '২-সেকেন্ড সমান্তরাল রেখা', 0, 'ax + by = ax₁ + by₁',
          `$(${x1}, ${y1})$ বিন্দুগামী এবং $${fmtLine(a, b, 9)}$ রেখার সমান্তরাল সরলরেখার সমীকরণ কোনটি?`,
          `$${ans}$`,
          [`$${fmtLine(a, b, -k || 5)}$`, `$${fmtLine(b, -a, k)}$`, `$${fmtLine(a, -b, k)}$`],
          {
            formulaUsed: '$ax + by = ax_1 + by_1$',
            whyThisValue: '$x, y$-এর সহগ হুবহু রেখে ডানপাশে বিন্দু বসাও।',
            steps: [`$${a}(${x1}) + (${b})(${y1}) = ${-k} \\implies ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t6-p2',
      label: 'বিন্দুগামী লম্ব রেখা (সহগ অদলবদল ট্রিক)',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4, 5], rng);
        const b = pick([3, 5, 7], rng);
        const safeB = b === a ? b + 2 : b;
        const x1 = pick([1, 2], rng);
        const y1 = pick([2, -1, 1], rng);
        const k = -(safeB * x1 - a * y1);
        const ans = fmtLine(safeB, -a, k);
        return makeSmartQ(
          6, stage, 'm3-t6-p2', '২-সেকেন্ড লম্ব রেখা', 0, 'bx - ay = bx₁ - ay₁',
          `$(${x1}, ${y1})$ বিন্দুগামী এবং $${fmtLine(a, safeB, -2)}$ রেখার উপর লম্ব সরলরেখার সমীকরণ কোনটি?`,
          `$${ans}$`,
          [`$${fmtLine(safeB, a, k)}$`, `$${fmtLine(a, -safeB, k)}$`, `$${fmtLine(safeB, -a, -k || 7)}$`],
          {
            formulaUsed: '$bx - ay = bx_1 - ay_1$',
            whyThisValue: '$x,y$-এর সহগ অদলবদল করে মাঝের চিহ্ন উল্টাও, তারপর বিন্দু বসাও।',
            steps: [`$${safeB}(${x1}) - ${a}(${y1}) = ${-k} \\implies ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t6-p3',
      label: 'লম্ব বা সমান্তরাল শর্তে k নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const isPerp = rng() < 0.5;
        if (isPerp) {
          const a1 = pick([2, 3, 4], rng);
          const b1 = pick([-1, -2], rng);
          const a2 = pick([3, 4, 5], rng);
          const k = -(a1 * a2) / b1;
          return makeSmartQ(
            6, stage, 'm3-t6-p3', 'লম্ব শর্তে k নির্ণয়', 2, 'a₁a₂ + b₁b₂ = 0',
            `$${fmtLine(a1, b1, 7)}$ এবং $${a2}x + ky - 5 = 0$ রেখাদ্বয় পরস্পর লম্ব হলে $k$-এর মান কত?`,
            `$${k}$`,
            [`$${-k}$`, `$${k + 2}$`, `$${Math.max(1, k - 3)}$`],
            {
              formulaUsed: '$a_1 a_2 + b_1 b_2 = 0$',
              whyThisValue: 'লম্ব হলে $x$-সহগের গুণফল + $y$-সহগের গুণফল $= 0$।',
              steps: [`$${a1}(${a2}) + (${b1})k = 0 \\implies k = ${k}$`],
            },
            rng
          );
        }
        const m = pick([2, 3], rng);
        const a1 = pick([3, 4, 5], rng);
        const b1 = pick([2, 3, 4], rng);
        const a2 = m * a1;
        const k = m * b1;
        return makeSmartQ(
          6, stage, 'm3-t6-p3', 'সমান্তরাল শর্তে k নির্ণয়', 2, 'a₁/a₂ = b₁/b₂',
          `$${fmtLine(a1, -b1, 2)}$ এবং $${a2}x - ky - 9 = 0$ রেখাদ্বয় পরস্পর সমান্তরাল হলে $k$-এর মান কত?`,
          `$${k}$`,
          [`$${-k}$`, `$${b1}$`, `$${k + 2}$`],
          {
            formulaUsed: '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2}$',
            whyThisValue: 'সমান্তরাল হলে $x$ ও $y$-এর সহগের অনুপাত সমান।',
            steps: [`$\\frac{${a1}}{${a2}} = \\frac{-${b1}}{-k} \\implies k = ${k}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t6-p4',
      label: 'বিন্দু থেকে রেখার লম্ব দূরত্ব (ট্রিপলেট)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: -1, y1: 2, a: 4, b: -3, c: -5, r: 5 },
          { x1: 4, y1: -2, a: 5, b: 12, c: -3, r: 13 },
          { x1: 2, y1: 1, a: 3, b: 4, c: 5, r: 5 },
          { x1: 0, y1: 0, a: 3, b: 4, c: -10, r: 5 },
        ];
        const cs = pick(cases, rng);
        const num = Math.abs(cs.a * cs.x1 + cs.b * cs.y1 + cs.c);
        const ans = fmtFrac(num, cs.r);
        return makeSmartQ(
          6, stage, 'm3-t6-p4', 'বিন্দু থেকে লম্ব দূরত্ব', 1, 'd = |ax₁+by₁+c|/√(a²+b²)',
          `$(${cs.x1}, ${cs.y1})$ বিন্দু হতে $${fmtLine(cs.a, cs.b, cs.c)}$ রেখার লম্ব দূরত্ব কত একক?`,
          `$${ans}$`,
          [`$${fmtFrac(num + cs.r, cs.r)}$`, `$${fmtFrac(cs.r, num)}$`, `$${fmtFrac(Math.max(1, num - 2), cs.r)}$`],
          {
            formulaUsed: '$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2+b^2}}$',
            whyThisValue: `হর $\\sqrt{a^2+b^2} = ${cs.r}$ সরাসরি ট্রিপলেট থেকে।`,
            steps: [`$d = \\frac{|${cs.a}(${cs.x1}) + (${cs.b})(${cs.y1}) + (${cs.c})|}{${cs.r}} = \\frac{${num}}{${cs.r}} = ${ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t6-p5',
      label: 'দুই সমান্তরাল রেখার মধ্যবর্তী দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l1: '3x + 4y - 7 = 0', l2: '6x + 8y - 24 = 0', ans: '1', w: ['2', '\\frac{17}{10}', '\\frac{17}{5}'], step: '১ম রেখা $\\times 2 \\implies 6x+8y-14=0$; $d = \\frac{|-14-(-24)|}{10} = 1$' },
          { l1: '4x - 3y + 12 = 0', l2: '4x - 3y + 2 = 0', ans: '2', w: ['\\frac{14}{5}', '1', '\\frac{10}{3}'], step: '$d = \\frac{|12-2|}{5} = 2$' },
          { l1: '3x - 4y - 18 = 0', l2: '-3x + 4y - 7 = 0', ans: '5', w: ['\\frac{11}{5}', '3', '25'], step: '২য় রেখা $\\times(-1) \\implies 3x-4y+7=0$; $d = \\frac{|-18-7|}{5} = 5$' },
          { l1: 'x - y + 4 = 0', l2: '2x - 2y - 4 = 0', ans: '3\\sqrt{2}', w: ['2\\sqrt{2}', '4\\sqrt{2}', '\\sqrt{2}'], step: '২য় রেখা $\\div 2 \\implies x-y-2=0$; $d = \\frac{|4-(-2)|}{\\sqrt{2}} = 3\\sqrt{2}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          6, stage, 'm3-t6-p5', 'সমান্তরাল রেখাদ্বয়ের দূরত্ব', 1, 'd = |c₁-c₂|/√(a²+b²)',
          `$${c.l1}$ এবং $${c.l2}$ সমান্তরাল রেখাদ্বয়ের মধ্যবর্তী লম্ব দূরত্ব কত একক?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$d_\\parallel = \\frac{|c_1 - c_2|}{\\sqrt{a^2+b^2}}$ (আগে $a,b$ সমান করো)',
            whyThisValue: 'সহগ ও চিহ্ন হুবহু এক না করলে $c_1-c_2$ ভুল হবে।',
            steps: [c.step],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t6-p6',
      label: 'লম্বের পাদবিন্দু (১-লাইন শর্টকাট)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x1: 5, y1: -3, a: 3, b: -4, c: -2, fx: 2, fy: 1 },
          { x1: 2, y1: 3, a: 1, b: 1, c: -1, fx: 0, fy: 1 },
          { x1: 4, y1: 1, a: 1, b: -1, c: 1, fx: 2, fy: 3 },
        ];
        const cs = pick(cases, rng);
        const num = cs.a * cs.x1 + cs.b * cs.y1 + cs.c;
        const den = cs.a * cs.a + cs.b * cs.b;
        const ratio = -num / den;
        return makeSmartQ(
          6, stage, 'm3-t6-p6', 'লম্বের পাদবিন্দু শর্টকাট', 2, 'পাদবিন্দু সূত্র',
          `$(${cs.x1}, ${cs.y1})$ বিন্দু হতে $${fmtLine(cs.a, cs.b, cs.c)}$ রেখার উপর অঙ্কিত লম্বের পাদবিন্দু কোনটি?`,
          `$(${cs.fx}, ${cs.fy})$`,
          [
            `$(${cs.fy}, ${cs.fx})$`,
            `$(${cs.fx + 1}, ${cs.fy - 1})$`,
            `$(${cs.fx - 1}, ${cs.fy + 1})$`,
            `$(${cs.fx + 2}, ${cs.fy})$`,
            `$(${cs.fx}, ${cs.fy + 2})$`,
          ],
          {
            formulaUsed: '$\\frac{x-x_1}{a} = \\frac{y-y_1}{b} = -\\frac{ax_1+by_1+c}{a^2+b^2}$',
            whyThisValue: 'লম্ব রেখা বের না করেই ১ লাইনে পাদবিন্দু পাওয়া যায়।',
            steps: [
              `$-\\frac{${num}}{${den}} = ${ratio}$`,
              `$x = ${cs.x1} + ${cs.a}(${ratio}) = ${cs.fx},\\; y = ${cs.y1} + (${cs.b})(${ratio}) = ${cs.fy}$`,
            ],
          },
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 7: দুটি রেখার অন্তর্ভুক্ত কোণ ও কোণের সমদ্বিখণ্ডক (6 patterns)
  // =========================================================================
  7: [
    {
      id: 'm3-t7-p1',
      label: 'y = b রেখার সাথে অন্তর্ভুক্ত সূক্ষ্মকোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { line: '\\sqrt{3}x - y + 1 = 0', m: '\\sqrt{3}', ans: '60^\\circ', w: ['30^\\circ', '45^\\circ', '90^\\circ'] },
          { line: 'x - \\sqrt{3}y + 5 = 0', m: '\\frac{1}{\\sqrt{3}}', ans: '30^\\circ', w: ['60^\\circ', '45^\\circ', '90^\\circ'] },
          { line: '2x - 2y + 7 = 0', m: '1', ans: '45^\\circ', w: ['30^\\circ', '60^\\circ', '90^\\circ'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p1', 'y=b এর সাথে সূক্ষ্মকোণ', 0, 'θ = tan⁻¹|m|',
          `$y = b$ এবং $${c.line}$ রেখাদ্বয়ের অন্তর্ভুক্ত সূক্ষ্মকোণের মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$y=b$ অনুভূমিক ($m_1=0$), তাই $\\theta = \\tan^{-1}|m_2|$',
            whyThisValue: 'অপর রেখার ঢালের পরমমানের $\\tan^{-1}$ সরাসরি উত্তর।',
            steps: [`$m_2 = ${c.m} \\implies \\theta = \\tan^{-1}(${c.m}) = ${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t7-p2',
      label: 'x = a রেখার সাথে অন্তর্ভুক্ত সূক্ষ্মকোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { line: '\\sqrt{3}x - y + 1 = 0', xAng: '60^\\circ', ans: '30^\\circ', w: ['60^\\circ', '45^\\circ', '75^\\circ'] },
          { line: '\\sqrt{3}y - x + 5 = 0', xAng: '30^\\circ', ans: '60^\\circ', w: ['30^\\circ', '45^\\circ', '90^\\circ'] },
          { line: 'x - y + 3 = 0', xAng: '45^\\circ', ans: '45^\\circ', w: ['30^\\circ', '60^\\circ', '90^\\circ'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p2', 'x=a এর সাথে সূক্ষ্মকোণ', 0, '90° - tan⁻¹|m|',
          `$x = a$ এবং $${c.line}$ রেখাদ্বয়ের মধ্যবর্তী সূক্ষ্মকোণের মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$x=a$ উল্লম্ব ($90^\\circ$), তাই $\\theta = 90^\\circ - \\tan^{-1}|m|$',
            whyThisValue: '$x$-অক্ষের সাথে কোণ বের করে $90^\\circ$ থেকে বিয়োগ করলেই উত্তর।',
            steps: [`$x$-অক্ষের সাথে কোণ $${c.xAng}$, অতএব $x=a$ এর সাথে $= 90^\\circ - ${c.xAng} = ${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t7-p3',
      label: 'দুই রেখার অন্তর্ভুক্ত সূক্ষ্মকোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l1: 'y = 3x + 7', l2: '3y - x = 8', m1: '3', m2: '\\frac{1}{3}', ans: '\\tan^{-1}\\left(\\frac{4}{3}\\right)', w: ['\\tan^{-1}\\left(\\frac{3}{4}\\right)', '\\tan^{-1}\\left(\\frac{1}{2}\\right)', '\\tan^{-1}(1)'] },
          { l1: '2x + 3y = 1', l2: 'x - 2y + 2 = 0', m1: '-\\frac{2}{3}', m2: '\\frac{1}{2}', ans: '\\tan^{-1}\\left(\\frac{7}{4}\\right)', w: ['\\tan^{-1}\\left(\\frac{4}{7}\\right)', '\\tan^{-1}\\left(-\\frac{7}{4}\\right)', '\\tan^{-1}\\left(\\frac{3}{4}\\right)'] },
          { l1: 'y = 2x + 1', l2: 'y = \\frac{1}{2}x - 3', m1: '2', m2: '\\frac{1}{2}', ans: '\\tan^{-1}\\left(\\frac{3}{4}\\right)', w: ['\\tan^{-1}\\left(\\frac{4}{3}\\right)', '\\tan^{-1}\\left(\\frac{1}{2}\\right)', '\\tan^{-1}(2)'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p3', 'দুই রেখার সূক্ষ্মকোণ', 0, 'tanθ = |(m₁-m₂)/(1+m₁m₂)|',
          `$${c.l1}$ এবং $${c.l2}$ সরলরেখাদ্বয়ের অন্তর্ভুক্ত সূক্ষ্মকোণ কোনটি?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$',
            whyThisValue: 'সূক্ষ্মকোণের জন্য সবসময় পরমমান (ধনাত্মক মান) নিতে হয়।',
            steps: [`$m_1 = ${c.m1},\\; m_2 = ${c.m2}$ বসিয়ে পাই $\\theta = ${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t7-p4',
      label: '৪৫° কোণ ও ১টি ঢাল হতে অপর ঢাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: '\\frac{1}{2}', ans: '-\\frac{1}{3}', w: ['\\frac{1}{3}', '-\\frac{1}{2}', '\\frac{2}{3}'], s: '$m_2 = \\frac{\\frac{1}{2}-1}{1+\\frac{1}{2}} = -\\frac{1}{3}$ (অপরটি $3$)' },
          { m1: '2', ans: '\\frac{1}{3}', w: ['-\\frac{1}{3}', '\\frac{1}{2}', '-2'], s: '$m_2 = \\frac{2-1}{1+2} = \\frac{1}{3}$ (অপরটি $-3$)' },
          { m1: '3', ans: '\\frac{1}{2}', w: ['-\\frac{1}{2}', '\\frac{1}{3}', '-3'], s: '$m_2 = \\frac{3-1}{1+3} = \\frac{1}{2}$ (অপরটি $-2$)' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p4', '৪৫° ঢাল শর্টকাট', 1, 'm₂ = (m₁-1)/(1+m₁)',
          `দুটি সরলরেখার অন্তর্ভুক্ত সূক্ষ্মকোণ $45^\\circ$ এবং একটির ঢাল $${c.m1}$ হলে অপরটির ঢাল কোনটি হতে পারে?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$m_2 = \\frac{m_1 - 1}{1 + m_1}$ অথবা $\\frac{m_1 + 1}{1 - m_1}$',
            whyThisValue: '$\\tan 45^\\circ = 1$ হওয়ায় ১ লাইনে অপর ঢাল বের হয়।',
            steps: [c.s],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t7-p5',
      label: 'সূক্ষ্মকোণের সমদ্বিখণ্ডক (হর-কাটা ট্রিক)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l1: '3x - 4y - 2 = 0', l2: '4x - 3y + 1 = 0', dot: '12+12=24>0', sign: '(-)', ans: '7x - 7y = 1', w: ['x + y = -3', '7x + 7y = 1', '3x + 5y = 3'] },
          { l1: '3x + 4y - 5 = 0', l2: '4x + 3y - 2 = 0', dot: '12+12=24>0', sign: '(-)', ans: 'x + y = 1', w: ['x - y = 3', '7x - 7y = 3', 'x + y = 7'] },
          { l1: '3x - 4y + 1 = 0', l2: '-4x + 3y + 5 = 0', dot: '-12-12=-24<0', sign: '(+)', ans: 'x + y = 6', w: ['7x - 7y = 4', 'x - y = 6', '7x + 7y = 4'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p5', 'সূক্ষ্মকোণের সমদ্বিখণ্ডক', 2, 'a₁a₂+b₁b₂ চিহ্ন নিয়ম',
          `$${c.l1}$ এবং $${c.l2}$ রেখাদ্বয়ের অন্তর্ভুক্ত সূক্ষ্মকোণের সমদ্বিখণ্ডকের সমীকরণ কোনটি?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$a_1a_2+b_1b_2 > 0 \\implies (-)$ সূক্ষ্মকোণ; $< 0 \\implies (+)$ সূক্ষ্মকোণ',
            whyThisValue: `উভয় হর $5$ কেটে যায়; $a_1a_2+b_1b_2 = ${c.dot}$ তাই $${c.sign}$ চিহ্ন নাও।`,
            steps: [`$${c.sign}$ চিহ্ন নিয়ে সরল করলে সরাসরি পাই $${c.ans}$`],
          },
          rng
        );
      },
    },
    {
      id: 'm3-t7-p6',
      label: 'প্রদত্ত রেখার লম্বের ঢালকোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { line: '\\sqrt{3}x - y - 8 = 0', m: '\\sqrt{3}', mPerp: '-\\frac{1}{\\sqrt{3}}', ans: '150^\\circ', w: ['30^\\circ', '60^\\circ', '120^\\circ'] },
          { line: 'x - \\sqrt{3}y + 4 = 0', m: '\\frac{1}{\\sqrt{3}}', mPerp: '-\\sqrt{3}', ans: '120^\\circ', w: ['30^\\circ', '60^\\circ', '150^\\circ'] },
          { line: 'x - y + 5 = 0', m: '1', mPerp: '-1', ans: '135^\\circ', w: ['45^\\circ', '60^\\circ', '120^\\circ'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          7, stage, 'm3-t7-p6', 'লম্ব রেখার ঢালকোণ', 0, 'θ_⊥ = θ + 90°',
          `$${c.line}$ রেখার উপর অঙ্কিত লম্ব $x$-অক্ষের ধনাত্মক দিকের সাথে কত কোণ উৎপন্ন করে?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          {
            formulaUsed: '$m_\\perp = -\\frac{1}{m} \\implies \\theta_\\perp = \\theta + 90^\\circ$',
            whyThisValue: 'মূল রেখার ঢালকোণের সাথে $90^\\circ$ যোগ করলেই ২ সেকেন্ডে উত্তর।',
            steps: [`$m = ${c.m} \\implies m_\\perp = ${c.mPerp} \\implies \\theta = ${c.ans}$`],
          },
          rng
        );
      },
    },
  ],
};
