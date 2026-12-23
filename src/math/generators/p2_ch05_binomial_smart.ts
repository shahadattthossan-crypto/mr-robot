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

function buildSmartQuestion(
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
  const uniqueWrong: string[] = [];
  const seen = new Set<string>([correct.trim()]);
  for (const d of distractors) {
    const t = d.trim();
    if (t && !seen.has(t)) {
      seen.add(t);
      uniqueWrong.push(d);
      if (uniqueWrong.length === 3) break;
    }
  }
  let pad = 11;
  while (uniqueWrong.length < 3) {
    const cand = `$${pad}$`;
    if (!seen.has(cand)) {
      seen.add(cand);
      uniqueWrong.push(cand);
    }
    pad++;
  }
  const options = shuffle([correct, ...uniqueWrong], rng);
  return {
    signature: `${patternId}-${stage}-${Math.floor(rng() * 1e6)}`,
    typeId,
    patternId,
    patternLabel,
    formulaIndex,
    formulaLabel,
    prompt,
    options,
    correctIndex: options.indexOf(correct),
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

/**
 * Higher Math 2nd Paper — Chapter 5: দ্বিপদী বিস্তৃতি (Binomial Expansion)
 * 36 Parametric 3-Stage Smart Practice Patterns (Types 76–81 × 6 patterns each).
 */
export const P2_CH05_BINOMIAL_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  // =========================================================================
  // TYPE 76: সাধারণ পদ (T_{r+1}), মধ্যপদ ও সমান পদ শর্টকাট
  // =========================================================================
  76: [
    {
      id: 'm205-t76-p1-middle-pos',
      label: 'মধ্যপদের অবস্থান (n/2 + 1)',
      generate: (stage, rng = Math.random) => {
        const n = pick([6, 8, 10, 12, 14, 16, 18, 20], rng);
        const pos = n / 2 + 1;
        return buildSmartQuestion(
          76,
          'm205-t76-p1-middle-pos',
          'মধ্যপদের অবস্থান',
          0,
          '$\\frac{n}{2}+1$',
          stage,
          `$\\left(2x^2 - \\frac{1}{3x}\\right)^{${n}}$-এর বিস্তৃতিতে কততম পদটি মধ্যপদ?`,
          `$${pos}$ তম`,
          [`$${n / 2}$ তম`, `$${pos + 1}$ তম`, `$${pos - 2}$ তম`],
          '$n$ জোড় $\\Rightarrow$ মধ্যপদ $= \\left(\\frac{n}{2} + 1\\right)$-তম',
          '$n$ জোড় হলে পদসংখ্যা $(n+1)$ বিজোড়, তাই মধ্যপদ একটিই এবং তা $\\frac{n}{2}+1$-তম।',
          [`$n = ${n}$ (জোড়)`, `অবস্থান $= \\frac{${n}}{2} + 1 = ${pos}$-তম পদ।`],
          rng
        );
      },
    },
    {
      id: 'm205-t76-p2-middle-val',
      label: 'মধ্যপদের মান ও চিহ্ন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(x - \\frac{1}{x}\\right)^6', ans: '-20', wrong: ['20', '-15', '15'], step: '${}^6C_3(-1)^3 = -20$' },
          { expr: '\\left(x - \\frac{1}{x}\\right)^8', ans: '70', wrong: ['-70', '56', '-56'], step: '${}^8C_4(-1)^4 = +70$' },
          { expr: '\\left(x - \\frac{1}{x}\\right)^{10}', ans: '-252', wrong: ['252', '-210', '126'], step: '${}^{10}C_5(-1)^5 = -252$' },
          { expr: '\\left(x + \\frac{2}{x}\\right)^6', ans: '160', wrong: ['80', '240', '-160'], step: '${}^6C_3 \\cdot 2^3 = 20 \\times 8 = 160$' },
          { expr: '\\left(x + \\frac{2}{x}\\right)^8', ans: '1120', wrong: ['560', '2240', '1150'], step: '${}^8C_4 \\cdot 2^4 = 70 \\times 16 = 1120$' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          76,
          'm205-t76-p2-middle-val',
          'মধ্যপদের মান ও চিহ্ন',
          0,
          '$T_{n/2+1}$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে মধ্যপদটির মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$T_{m+1} = {}^{2m}C_m a^m b^m$',
          '$r = m$ বিজোড় হলে মাইনাসের ঘাত ঋণাত্মক আর জোড় হলে ধনাত্মক হয়!',
          [`মধ্যপদ $= ${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t76-p3-equal-consecutive',
      label: 'দুই ক্রমিক পদ সমান (T_{r+1}=T_r)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 10, k: 3, r: 5, ans: '\\frac{5}{18}', wrong: ['\\frac{6}{15}', '\\frac{5}{6}', '\\frac{1}{3}'] },
          { n: 44, k: 1, r: 21, ans: '\\frac{7}{8}', wrong: ['\\frac{8}{7}', '\\frac{6}{7}', '\\frac{7}{6}'] },
          { n: 14, k: 2, r: 5, ans: '\\frac{1}{4}', wrong: ['\\frac{1}{2}', '\\frac{2}{5}', '\\frac{5}{18}'] },
          { n: 11, k: 2, r: 4, ans: '\\frac{1}{4}', wrong: ['\\frac{1}{2}', '\\frac{3}{4}', '\\frac{2}{3}'] },
          { n: 17, k: 1, r: 6, ans: '\\frac{1}{2}', wrong: ['2', '\\frac{2}{3}', '\\frac{3}{4}'] },
        ];
        const c = pick(cases, rng);
        const kx = c.k === 1 ? 'x' : `${c.k}x`;
        return buildSmartQuestion(
          76,
          'm205-t76-p3-equal-consecutive',
          'দুই ক্রমিক পদ সমান',
          1,
          '$x = \\frac{r}{k(n-r+1)}$',
          stage,
          `$(1+${kx})^{${c.n}}$-এর বিস্তৃতিতে $${c.r}$ তম ও $${c.r + 1}$ তম পদ সমান হলে $x$-এর মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$x = \\frac{r}{k(n-r+1)}$',
          'ক্রমিক পদ সমান হলে $T_{r+1}/T_r = 1$ বসিয়ে সরাসরি $x$ মেলে।',
          [`$x = \\frac{${c.r}}{${c.k}(${c.n}-${c.r}+1)} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t76-p4-equal-coeff-ncr',
      label: 'ভিন্ন দুই পদের সহগ সমান (p+q=n)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 19, pStr: '(r+1)', qStr: '(2r-1)', rAns: 7, eq: 'r + (2r-2) = 19', wrong: [5, 6, 8] },
          { n: 17, pStr: '(r+2)', qStr: '(2r-1)', rAns: 6, eq: '(r+1) + (2r-2) = 17', wrong: [4, 5, 7] },
          { n: 21, pStr: '(r+1)', qStr: '(2r+1)', rAns: 7, eq: 'r + 2r = 21', wrong: [6, 8, 9] },
          { n: 15, pStr: '(r+1)', qStr: '(2r-2)', rAns: 6, eq: 'r + (2r-3) = 15', wrong: [5, 7, 4] },
          { n: 23, pStr: '(r+2)', qStr: '(2r-1)', rAns: 8, eq: '(r+1) + (2r-2) = 23', wrong: [6, 7, 9] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          76,
          'm205-t76-p4-equal-coeff-ncr',
          'ভিন্ন দুই পদের সহগ সমান',
          1,
          '${}^nC_p = {}^nC_q \\Rightarrow p+q=n$',
          stage,
          `$(1+x)^{${c.n}}$-এর বিস্তৃতিতে $${c.pStr}$ তম এবং $${c.qStr}$ তম ভিন্ন পদদ্বয়ের সহগ সমান হলে $r$-এর মান কত?`,
          `$${c.rAns}$`,
          c.wrong.map((w) => `$${w}$`),
          '${}^nC_p = {}^nC_q \\Rightarrow p + q = n$',
          'প্রতিটি পদসংখ্যা থেকে $1$ বিয়োগ করে নিচের সূচক নাও এবং যোগফল $n$-এর সমান করো।',
          [`$${c.eq} \\Rightarrow r = ${c.rAns}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t76-p5-ratio-coeff',
      label: 'সহগের অনুপাত থেকে r নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 20, m: 2, r: 7, wrong: [6, 8, 10] },
          { n: 14, m: 2, r: 5, wrong: [4, 6, 7] },
          { n: 19, m: 3, r: 5, wrong: [4, 6, 7] },
          { n: 23, m: 2, r: 8, wrong: [7, 9, 11] },
          { n: 11, m: 2, r: 4, wrong: [3, 5, 6] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          76,
          'm205-t76-p5-ratio-coeff',
          'সহগের অনুপাত থেকে r',
          1,
          '$\\frac{n-r+1}{r} = m$',
          stage,
          `$(1+x)^{${c.n}}$-এর বিস্তৃতিতে $x^r$-এর সহগ $x^{r-1}$-এর সহগের $${c.m}$ গুণ হলে $r$-এর মান কত?`,
          `$${c.r}$`,
          c.wrong.map((w) => `$${w}$`),
          '$\\frac{{}^nC_r}{{}^nC_{r-1}} = \\frac{n-r+1}{r} = m$',
          'সরাসরি $(m+1)r = n+1 \\Rightarrow r = \\frac{n+1}{m+1}$!',
          [`$r = \\frac{${c.n} + 1}{${c.m} + 1} = ${c.r}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t76-p6-trinomial-terms',
      label: 'ত্রিপদ বিস্তৃতির মোট পদসংখ্যা',
      generate: (stage, rng = Math.random) => {
        const n = pick([4, 5, 6, 7, 8, 9, 10], rng);
        const ans = ((n + 1) * (n + 2)) / 2;
        return buildSmartQuestion(
          76,
          'm205-t76-p6-trinomial-terms',
          'ত্রিপদ বিস্তৃতির পদসংখ্যা',
          0,
          '$\\frac{(n+1)(n+2)}{2}$',
          stage,
          `$(a + b + c)^{${n}}$-এর বিস্তৃতিতে মোট পদসংখ্যা কয়টি?`,
          `$${ans}$`,
          [`$${n + 1}$`, `$${ans - n}$`, `$${ans + n + 1}$`],
          'ত্রিপদের পদসংখ্যা $= {}^{n+2}C_2 = \\frac{(n+1)(n+2)}{2}$',
          'দুটি পদের জন্য $n+1$, কিন্তু তিনটি পদের জন্য $\\frac{(n+1)(n+2)}{2}$!',
          [`পদসংখ্যা $= \\frac{(${n}+1)(${n}+2)}{2} = ${ans}$।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 77: x^k-এর সহগ, অজানা ধ্রুবক ও গুণফল দ্বিপদী
  // =========================================================================
  77: [
    {
      id: 'm205-t77-p1-term-pos-xk',
      label: 'x^k-এর অবস্থান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(3x^2 - \\frac{1}{x}\\right)^{14}', k: 10, r: 6, wrong: [6, 5, 8] },
          { expr: '\\left(2x^2 + \\frac{1}{x}\\right)^{12}', k: 9, r: 5, wrong: [5, 4, 7] },
          { expr: '\\left(x^3 - \\frac{2}{x}\\right)^{10}', k: 14, r: 4, wrong: [4, 3, 6] },
          { expr: '\\left(x^2 - \\frac{1}{x^2}\\right)^{10}', k: 8, r: 3, wrong: [3, 5, 6] },
          { expr: '\\left(2x^3 + \\frac{1}{x}\\right)^{8}', k: 12, r: 3, wrong: [3, 5, 2] },
        ];
        const c = pick(cases, rng);
        const pos = c.r + 1;
        return buildSmartQuestion(
          77,
          'm205-t77-p1-term-pos-xk',
          '$x^k$-এর অবস্থান',
          0,
          '$r = \\frac{np-k}{p+q}$, পদ $= r+1$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে কততম পদে $x^{${c.k}}$ পাওয়া যাবে?`,
          `$${pos}$ তম`,
          c.wrong.map((w) => `$${w}$ তম`),
          '$r = \\frac{np-k}{p+q}$, পদসংখ্যা $= r + 1$',
          '$r$ বের করে অবশ্যই $1$ যোগ করে পদসংখ্যা লিখবে!',
          [`$r = ${c.r} \\Rightarrow$ পদসংখ্যা $= ${c.r} + 1 = ${pos}$-তম।`],
          rng
        );
      },
    },
    {
      id: 'm205-t77-p2-coeff-xk',
      label: 'x^k-এর সহগ নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(x^4 - \\frac{1}{x^3}\\right)^8', k: 11, ans: '-56', wrong: ['56', '-28', '70'], step: 'r=3 \\Rightarrow {}^8C_3(-1)^3 = -56' },
          { expr: '(1-x)^8', k: 5, ans: '-56', wrong: ['56', '-70', '28'], step: '{}^8C_5(-1)^5 = -56' },
          { expr: '\\left(3x^2 - \\frac{1}{3x}\\right)^5', k: 1, ans: '-\\frac{10}{3}', wrong: ['\\frac{10}{3}', '-\\frac{5}{3}', '-10'], step: 'r=3 \\Rightarrow {}^5C_3 \\cdot 3^2(-1/3)^3 = -10/3' },
          { expr: '\\left(x^2 + \\frac{2}{x}\\right)^6', k: 3, ans: '160', wrong: ['80', '240', '-160'], step: 'r=3 \\Rightarrow {}^6C_3 \\cdot 2^3 = 160' },
          { expr: '\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^6', k: 6, ans: '-{}^{12}C_3', wrong: ['{}^{12}C_3', '-{}^6C_3', '{}^6C_3'], step: '(x-x^{-1})^{12}\\text{-এ } r=3 \\Rightarrow -{}^{12}C_3' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          77,
          'm205-t77-p2-coeff-xk',
          '$x^k$-এর সহগ নির্ণয়',
          0,
          '$[x^k] = {}^nC_r a^{n-r}b^r$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x^{${c.k}}$-এর সহগ কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$r = \\frac{np-k}{p+q},\\quad [x^k] = {}^nC_r a^{n-r}b^r$',
          'মাইনাস থাকলে $(-1)^r$-এর চিহ্ন সবার আগে চেক করে অপশন অর্ধেক বাদ দাও।',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t77-p3-zero-coeff',
      label: 'r ভগ্নাংশ হলে সহগ = 0',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(2x - \\frac{1}{4x^2}\\right)^{11}', k: 3, frac: '\\frac{8}{3}', wrong: ['495', '-495', '165'] },
          { expr: '\\left(x^2 + \\frac{1}{x}\\right)^{10}', k: 3, frac: '\\frac{17}{3}', wrong: ['120', '210', '45'] },
          { expr: '\\left(3x^2 - \\frac{1}{x^2}\\right)^8', k: 5, frac: '\\frac{11}{4}', wrong: ['56', '-56', '70'] },
          { expr: '\\left(x^3 - \\frac{2}{x}\\right)^7', k: 4, frac: '\\frac{17}{4}', wrong: ['35', '-35', '21'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          77,
          'm205-t77-p3-zero-coeff',
          'ভগ্নাংশ r ⇒ সহগ = 0',
          0,
          '$r \\notin \\mathbb{Z} \\Rightarrow [x^k]=0$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x^{${c.k}}$-এর সহগ কত?`,
          '$0$',
          c.wrong.map((w) => `$${w}$`),
          '$r = \\frac{np-k}{p+q} \\notin \\mathbb{Z} \\Rightarrow \\text{সহগ} = 0$',
          '$r$ পূর্ণসংখ্যা না হলে বিস্তৃতিতে $x^k$ পদটি থাকেই না, তাই সহগ $0$!',
          [`$r = ${c.frac} \\notin \\mathbb{Z} \\Rightarrow$ সহগ $= 0$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t77-p4-equal-adj-a',
      label: 'ক্রমিক সহগ সমান (a = r/(n-r+1))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 8, r: 2, ans: '\\frac{2}{7}', wrong: ['\\frac{7}{2}', '\\frac{1}{7}', '\\frac{1}{4}'] },
          { n: 8, r: 4, ans: '\\frac{4}{5}', wrong: ['\\frac{5}{4}', '\\frac{1}{2}', '\\frac{3}{5}'] },
          { n: 9, r: 4, ans: '\\frac{2}{3}', wrong: ['\\frac{3}{2}', '\\frac{4}{5}', '\\frac{1}{3}'] },
          { n: 7, r: 3, ans: '\\frac{3}{5}', wrong: ['\\frac{5}{3}', '\\frac{3}{4}', '\\frac{2}{5}'] },
          { n: 10, r: 6, ans: '\\frac{6}{5}', wrong: ['\\frac{5}{6}', '\\frac{3}{5}', '\\frac{2}{3}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          77,
          'm205-t77-p4-equal-adj-a',
          'ক্রমিক সহগ সমান থেকে a',
          1,
          '$a = \\frac{r}{n-r+1}$',
          stage,
          `$(1+ax)^{${c.n}}$-এর বিস্তৃতিতে $x^{${c.r - 1}}$ এবং $x^{${c.r}}$-এর সহগ পরস্পর সমান হলে $a$-এর মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$a = \\frac{r}{n-r+1}$',
          'বড় ঘাত $r$ উপরে এবং $(n-r+1)$ নিচে বসালেই ৫ সেকেন্ডে $a$!',
          [`$a = \\frac{${c.r}}{${c.n}-${c.r}+1} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t77-p5-linear-p',
      label: 'x-এর সহগ থেকে ঘাত p নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { num: 3, den: 2, coeff: -24, p: 16, wrong: [12, 15, 18] },
          { num: 2, den: 3, coeff: -12, p: 18, wrong: [8, 12, 24] },
          { num: 4, den: 3, coeff: -20, p: 15, wrong: [12, 16, 20] },
          { num: 3, den: 4, coeff: -9, p: 12, wrong: [9, 15, 16] },
          { num: 5, den: 2, coeff: -35, p: 14, wrong: [10, 12, 16] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          77,
          'm205-t77-p5-linear-p',
          'x-এর সহগ থেকে p নির্ণয়',
          0,
          '$[x] = p\\cdot (-\\frac{b}{c})$',
          stage,
          `$\\left(1 - \\frac{${c.num}}{${c.den}}x\\right)^p$-এর বিস্তৃতিতে $x$-এর সহগ $${c.coeff}$ হলে $p$-এর মান কত?`,
          `$${c.p}$`,
          c.wrong.map((w) => `$${w}$`),
          '$(1 + kx)^p$-এ $x$-এর সহগ $= pk$',
          `সরাসরি $p \\cdot (-\\frac{${c.num}}{${c.den}}) = ${c.coeff}$ সমাধান করো।`,
          [`$p\\left(-\\frac{${c.num}}{${c.den}}\\right) = ${c.coeff} \\Rightarrow p = ${c.p}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t77-p6-prod-coeff',
      label: '(1+x)^m(1-x)^(m+1) গুণফল সহগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 7, k: 7, ans: '35', wrong: ['-35', '21', '70'], step: '(-1)\\cdot {}^7C_3(-1)^3 = 35' },
          { m: 3, k: 3, ans: '3', wrong: ['-3', '6', '1'], step: '(-1)\\cdot {}^3C_1(-1)^1 = 3' },
          { m: 5, k: 3, ans: '5', wrong: ['-5', '10', '15'], step: '(-1)\\cdot {}^5C_1(-1)^1 = 5' },
          { m: 6, k: 5, ans: '-15', wrong: ['15', '-20', '6'], step: '(-1)\\cdot {}^6C_2(-1)^2 = -15' },
          { m: 4, k: 3, ans: '4', wrong: ['-4', '6', '8'], step: '(-1)\\cdot {}^4C_1(-1)^1 = 4' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          77,
          'm205-t77-p6-prod-coeff',
          '$(1+x)^m(1-x)^{m+1}$ সহগ',
          2,
          '$(1-x^2)^m(1-x)$',
          stage,
          `$(1+x)^{${c.m}}(1-x)^{${c.m + 1}}$-এর বিস্তৃতিতে $x^{${c.k}}$-এর সহগ কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$(1+x)^m(1-x)^{m+1} = (1-x^2)^m(1-x)$',
          '$(1-x^2)^m$-এ শুধু জোড় ঘাত থাকায় বিজোড় ঘাত $x^k$ কেবল $(-x)\\cdot x^{k-1}$ থেকে আসে!',
          [`$[x^{${c.k}}] = ${c.step}$।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 78: x-বর্জিত (ধ্রুবক) পদ নির্ণয় (r = np/(p+q))
  // =========================================================================
  78: [
    {
      id: 'm205-t78-p1-const-pos',
      label: 'x-বর্জিত পদসংখ্যা (r+1)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(x - \\frac{1}{x}\\right)^8', r: 4, wrong: [4, 3, 6] },
          { expr: '\\left(2x^3 + \\frac{1}{6x}\\right)^{12}', r: 9, wrong: [9, 8, 7] },
          { expr: '\\left(2x + \\frac{1}{6x}\\right)^{10}', r: 5, wrong: [5, 7, 4] },
          { expr: '\\left(\\frac{1}{x^2} - x\\right)^9', r: 6, wrong: [6, 5, 8] },
          { expr: '\\left(3x^2 - \\frac{1}{2x}\\right)^9', r: 6, wrong: [6, 5, 4] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p1-const-pos',
          '$x$-বর্জিত পদসংখ্যা',
          0,
          '$r = \\frac{np}{p+q}$, পদ $= r+1$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x$-বর্জিত পদটি কততম পদ?`,
          `$${c.r + 1}$ তম`,
          c.wrong.map((w) => `$${w}$ তম`),
          '$r = \\frac{np}{p+q}$, পদসংখ্যা $= r + 1$',
          '$r$-এর মানের সাথে $1$ যোগ করতে ভুলবে না!',
          [`$r = ${c.r} \\Rightarrow$ পদসংখ্যা $= ${c.r} + 1 = ${c.r + 1}$-তম।`],
          rng
        );
      },
    },
    {
      id: 'm205-t78-p2-const-val',
      label: 'x-বর্জিত পদের মান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(x^2 + \\frac{2}{x}\\right)^6', ans: '240', wrong: ['120', '480', '160'], step: 'r=4 \\Rightarrow {}^6C_4 \\cdot 2^4 = 240' },
          { expr: '\\left(2x^2 - \\frac{1}{x^2}\\right)^4', ans: '24', wrong: ['-24', '32', '-32'], step: 'r=2 \\Rightarrow {}^4C_2 \\cdot 2^2(-1)^2 = 24' },
          { expr: '\\left(2x^2 - \\frac{1}{x^2}\\right)^6', ans: '-160', wrong: ['160', '-180', '240'], step: 'r=3 \\Rightarrow {}^6C_3 \\cdot 2^3(-1)^3 = -160' },
          { expr: '\\left(\\frac{1}{x^2} - x\\right)^9', ans: '84', wrong: ['-84', '126', '36'], step: 'r=6 \\Rightarrow {}^9C_6(-1)^6 = 84' },
          { expr: '\\left(2x^2 - \\frac{1}{2x^3}\\right)^{10}', ans: '840', wrong: ['420', '640', '-840'], step: 'r=4 \\Rightarrow {}^{10}C_4 \\cdot 2^6 \\cdot 2^{-4} = 840' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p2-const-val',
          '$x$-বর্জিত পদের মান',
          0,
          '${}^nC_r a^{n-r}b^r$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x$-বর্জিত পদটির মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$r = \\frac{np}{p+q},\\quad x^0\\text{-পদ} = {}^nC_r a^{n-r}b^r$',
          '$r$ জোড় না বিজোড় তা দেখে চিহ্ন নিশ্চিত করো।',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t78-p3-no-const',
      label: 'কোনো x-বর্জিত পদ নেই ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(6x^3 + \\frac{1}{6x}\\right)^{10}', reason: 'r = \\frac{30}{4} = 7.5 \\notin \\mathbb{Z}' },
          { expr: '\\left(2x^2 - \\frac{1}{x}\\right)^{10}', reason: 'r = \\frac{20}{3} \\notin \\mathbb{Z}' },
          { expr: '\\left(x^3 - \\frac{1}{x^2}\\right)^8', reason: 'r = \\frac{24}{5} \\notin \\mathbb{Z}' },
          { expr: '\\left(\\frac{2x^2}{3} - \\frac{x}{3}\\right)^9', reason: 'দুই পদেই $x$ লবে থাকায় সর্বনিম্ন ঘাত $x^9$' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p3-no-const',
          'অস্তিত্বহীন $x$-বর্জিত পদ',
          1,
          '$r \\notin \\{0,\\dots,n\\} \\Rightarrow$ নেই',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x$-বর্জিত পদ কোনটি?`,
          'কোনো $x$-বর্জিত পদ নেই',
          ['$7$ তম পদ', '$8$ তম পদ', '$9$ তম পদ'],
          '$r = \\frac{np}{p+q} \\in \\{0, 1, \\dots, n\\}$ হতে হবে',
          '$r$ পূর্ণসংখ্যা না হলে অথবা দুই পদেই $x$ উপরে থাকলে কোনো ধ্রুবপদ থাকে না।',
          [`$${c.reason}$ — তাই কোনো $x$-বর্জিত পদ নেই।`],
          rng
        );
      },
    },
    {
      id: 'm205-t78-p4-trinomial-const',
      label: 'ত্রিপদ/চতুর্পদ রূপান্তরে x-বর্জিত পদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^6', simp: '(x - x^{-1})^{12}', ans: '924', wrong: ['-924', '942', '495'] },
          { expr: '\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^5', simp: '(x - x^{-1})^{10}', ans: '-252', wrong: ['252', '-210', '126'] },
          { expr: '\\left(x^2 - 2 + \\frac{1}{x^2}\\right)^4', simp: '(x - x^{-1})^{8}', ans: '70', wrong: ['-70', '56', '28'] },
          { expr: '\\left(x^2 + 2 + \\frac{1}{x^2}\\right)^3', simp: '(x + x^{-1})^{6}', ans: '20', wrong: ['-20', '15', '6'] },
          { expr: '\\left(x^3 - 3x + \\frac{3}{x} - \\frac{1}{x^3}\\right)^2', simp: '(x - x^{-1})^{6}', ans: '-20', wrong: ['20', '-6', '6'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p4-trinomial-const',
          'ত্রিপদ/চতুর্পদ রূপান্তর',
          2,
          '$(x \\pm x^{-1})^{2m} \\Rightarrow (\\pm 1)^m {}^{2m}C_m$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x$-বর্জিত পদটি কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$(x^2 - 2 + x^{-2})^m = (x - x^{-1})^{2m}$',
          'পূর্ণবর্গ বা পূর্ণঘন আকারে সাজালেই এক সেকেন্ডে মধ্যপদ হিসেবে উত্তর মেলে!',
          [`রাশিটি $= ${c.simp}$, তাই $x$-বর্জিত পদ $= ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t78-p5-symbolic-3n',
      label: 'প্রতীকী ঘাত (3n, 4n) এ x-বর্জিত পদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\left(2x + \\frac{1}{x^2}\\right)^{3n}', r: 'n', ans: '$(n+1)$ তম পদ', wrong: ['$n$ তম পদ', '$(2n+1)$ তম পদ', '$(n-1)$ তম পদ'] },
          { expr: '\\left(x^2 + \\frac{1}{x}\\right)^{3n}', r: '2n', ans: '$(2n+1)$ তম পদ', wrong: ['$2n$ তম পদ', '$(n+1)$ তম পদ', '$(3n-1)$ তম পদ'] },
          { expr: '\\left(x^3 + \\frac{1}{x}\\right)^{4n}', r: '3n', ans: '$(3n+1)$ তম পদ', wrong: ['$3n$ তম পদ', '$(n+1)$ তম পদ', '$(2n+1)$ তম পদ'] },
          { expr: '\\left(x + \\frac{1}{x}\\right)^{2n}', r: 'n', ans: '$(n+1)$ তম পদ', wrong: ['$n$ তম পদ', '$(2n-1)$ তম পদ', '$(n+2)$ তম পদ'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p5-symbolic-3n',
          'প্রতীকী ঘাতে $x$-বর্জিত পদ',
          0,
          '$r = \\frac{np}{p+q}$, পদ $= r+1$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x$-বর্জিত পদ কোনটি?`,
          c.ans,
          c.wrong,
          '$r = \\frac{\\text{ঘাত} \\times p}{p + q}$, পদসংখ্যা $= r + 1$',
          '$r$ বের করার পর অবশ্যই $+1$ যোগ করবে!',
          [`$r = ${c.r} \\Rightarrow$ পদসংখ্যা $= ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t78-p6-param-p-const',
      label: 'p-বর্জিত (x^p + 1/x^{2p})^n মান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 12, r: 4, ans: 495, wrong: [220, 395, 792] },
          { n: 9, r: 3, ans: 84, wrong: [36, 126, 72] },
          { n: 6, r: 2, ans: 15, wrong: [20, 6, 30] },
          { n: 3, r: 1, ans: 3, wrong: [1, 6, 9] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          78,
          'm205-t78-p6-param-p-const',
          '$p$-বর্জিত ধ্রুবক পদ',
          0,
          '$r = \\frac{n}{3} \\Rightarrow {}^nC_{n/3}$',
          stage,
          `$\\left(x^p + \\frac{1}{x^{2p}}\\right)^{${c.n}}$-এর বিস্তৃতিতে $p$-বর্জিত পদটির মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$p(n-r) - 2pr = 0 \\Rightarrow r = \\frac{n}{3}$',
          '$p$ কাটাকাটি হয়ে শুধু $r = n/3$ থাকে, তাই মান ${}^nC_{n/3}$।',
          [`$r = \\frac{${c.n}}{3} = ${c.r} \\Rightarrow {}^{${c.n}}C_{${c.r}} = ${c.ans}$।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 79: ঋণাত্মক ও ভগ্নাংশ ঘাত: অভিসৃতি, সহগ ও আংশিক ভগ্নাংশ
  // =========================================================================
  79: [
    {
      id: 'm205-t79-p1-conv-interval',
      label: '(a - bx)^n অভিসৃতি ব্যবধি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 2, b: 5, root: '\\sqrt[3]{2-5x}', ans: '-\\frac{2}{5} < x < \\frac{2}{5}', wrong: ['-\\frac{5}{2} < x < \\frac{5}{2}', '-2 < x < 5', '2 < x < 5'] },
          { a: 3, b: 4, root: '\\sqrt{3-4x}', ans: '-\\frac{3}{4} < x < \\frac{3}{4}', wrong: ['-\\frac{4}{3} < x < \\frac{4}{3}', '-3 < x < 4', '3 < x < 4'] },
          { a: 2, b: 3, root: '(2+3x)^{-2}', ans: '-\\frac{2}{3} < x < \\frac{2}{3}', wrong: ['-\\frac{3}{2} < x < \\frac{3}{2}', '-2 < x < 3', '0 < x < \\frac{2}{3}'] },
          { a: 5, b: 2, root: '(5-2x)^{-1/2}', ans: '-\\frac{5}{2} < x < \\frac{5}{2}', wrong: ['-\\frac{2}{5} < x < \\frac{2}{5}', '-5 < x < 2', '|x| > \\frac{5}{2}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p1-conv-interval',
          'অভিসৃতি ব্যবধি নির্ণয়',
          0,
          '$|x| < \\left|\\frac{a}{b}\\right|$',
          stage,
          `$${c.root}$ দ্বিপদী রাশিটির বিস্তৃতি $x$-এর কোন ব্যবধিতে বৈধ?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$(a \\pm bx)^n$ বৈধ $\\iff \\left|\\frac{bx}{a}\\right| < 1$',
          'ধ্রুবক $a$ উপরে আর $x$-এর সহগ $b$ নিচে বসবে: $-\\frac{a}{b} < x < \\frac{a}{b}$!',
          [`$\\left|\\frac{${c.b}x}{${c.a}}\\right| < 1 \\Rightarrow ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t79-p2-conv-reciprocal',
      label: 'হরে x থাকলে অভিসৃতি (|x| > k)',
      generate: (stage, rng = Math.random) => {
        const k = pick([3, 4, 5, 6, 8, 9], rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p2-conv-reciprocal',
          'হরে $x$ অভিসৃতি শর্ত',
          0,
          '$|x| > k$',
          stage,
          `$\\sqrt{1 - \\frac{${k}}{x}}$-এর বিস্তৃতি অভিসৃত হওয়ার শর্ত কোনটি?`,
          `$|x| > ${k}$`,
          [`$|x| < ${k}$`, `$x < ${k}$`, `$|x| \\le ${k}$`],
          '$\\left|\\frac{k}{x}\\right| < 1 \\iff |x| > k$',
          '$x$ হরে থাকায় অসমতার মুখ উল্টে গিয়ে $|x| > k$ হয়!',
          [`$\\left|\\frac{${k}}{x}\\right| < 1 \\Rightarrow |x| > ${k}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t79-p3-neg-cube',
      label: '(1 ± x)^(-3) এর সহগ শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { sign: '-', r: 3, ans: 10, wrong: [-10, 6, 15] },
          { sign: '-', r: 4, ans: 15, wrong: [-15, 10, 21] },
          { sign: '-', r: 5, ans: 21, wrong: [-21, 15, 28] },
          { sign: '-', r: 6, ans: 28, wrong: [-28, 21, 36] },
          { sign: '+', r: 3, ans: -10, wrong: [10, -6, 15] },
          { sign: '+', r: 4, ans: 15, wrong: [-15, 10, -10] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p3-neg-cube',
          '$(1 \\pm x)^{-3}$-এর সহগ',
          1,
          '$\\frac{(r+1)(r+2)}{2}$',
          stage,
          `$(1 ${c.sign} x)^{-3}$-এর বিস্তৃতিতে $x^{${c.r}}$-এর সহগ কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$(1-x)^{-3} \\Rightarrow \\frac{(r+1)(r+2)}{2}$; $(1+x)^{-3}$ হলে $(-1)^r$ গুণ',
          'ভেতরে মাইনাস থাকলে সব পদ প্লাস, আর প্লাস থাকলে $(-1)^r$ চিহ্ন বসে!',
          [`$r=${c.r} \\Rightarrow ${c.sign === '+' ? `(-1)^{${c.r}}\\cdot` : ''}\\frac{${c.r + 1}\\times ${c.r + 2}}{2} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t79-p4-p1-shortcut',
      label: 'JU স্পেশাল: P(x)/(1-x) এ [x^n] = P(1)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '(1+x)^3(1-x)^{-1}', cond: 'n \\ge 3', ans: 8, wrong: [3, 6, 4], step: 'P(1) = (1+1)^3 = 8' },
          { expr: '(1+x)^2(1-x)^{-1}', cond: 'n \\ge 2', ans: 4, wrong: [2, 3, 8], step: 'P(1) = (1+1)^2 = 4' },
          { expr: '(1+x)^4(1-x)^{-1}', cond: 'n \\ge 4', ans: 16, wrong: [4, 8, 12], step: 'P(1) = (1+1)^4 = 16' },
          { expr: '\\frac{1+2x}{1-x}', cond: 'n \\ge 1', ans: 3, wrong: [1, 2, 5], step: 'P(1) = 1+2 = 3' },
          { expr: '\\frac{1+4x}{1-x}', cond: 'n \\ge 1', ans: 5, wrong: [4, 1, 3], step: 'P(1) = 1+4 = 5' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p4-p1-shortcut',
          '$\\frac{P(x)}{1-x}$-এ $P(1)$ শর্টকাট',
          2,
          '$[x^n] = P(1)$',
          stage,
          `$${c.expr}$-এর বিস্তৃতিতে $x^n$-এর সহগ (যখন $${c.cond}$) কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$\\frac{P(x)}{1-x}$-এ $n \\ge \\deg P \\Rightarrow [x^n] = P(1)$',
          'লবের বহুপদী $P(x)$-এ সরাসরি $x = 1$ বসালেই উত্তর!',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t79-p5-partial-frac',
      label: 'আংশিক ভগ্নাংশ x/((1-ax)(1-bx)) সহগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 4, b: 5, r: 4, ans: 369, wrong: [396, 256, 625] },
          { a: 2, b: 3, r: 3, ans: 19, wrong: [35, 27, 17] },
          { a: 3, b: 4, r: 3, ans: 37, wrong: [91, 64, 27] },
          { a: 2, b: 3, r: 4, ans: 65, wrong: [97, 81, 16] },
          { a: 4, b: 5, r: 3, ans: 61, wrong: [189, 125, 64] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p5-partial-frac',
          'আংশিক ভগ্নাংশ সহগ',
          2,
          '$[x^r] = \\frac{b^r - a^r}{b-a}$',
          stage,
          `$\\frac{x}{(1-${c.a}x)(1-${c.b}x)}$-এর বিস্তৃতিতে $x^{${c.r}}$-এর সহগ কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$[x^r] = \\frac{b^r - a^r}{b-a}$',
          'এখানে $b - a = 1$, তাই সরাসরি $b^r - a^r$ করলেই উত্তর!',
          [`$[x^{${c.r}}] = ${c.b}^{${c.r}} - ${c.a}^{${c.r}} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t79-p6-neg-quad-sum',
      label: '(1+x)^2(1-x)^(-2) ও (1-y)^(-2) সমষ্টি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$(1+x)^2(1-x)^{-2}$-এর বিস্তৃতিতে $x^n$-এর সহগ ($n \\ge 1$) কত?',
            ans: '$4n$',
            wrong: ['$n$', '$2n$', '$3n$'],
            step: '$(n+1) + 2n + (n-1) = 4n$',
          },
          {
            prompt: '$x > 0$-এর জন্য $1 + 2\\frac{x}{1+x} + 3\\left(\\frac{x}{1+x}\\right)^2 + \\cdots = ?$',
            ans: '$(1+x)^2$',
            wrong: ['$\\frac{1}{(1+x)^2}$', '$\\frac{1}{1+x}$', '$1+x$'],
            step: '$(1 - \\frac{x}{1+x})^{-2} = (1+x)^2$',
          },
          {
            prompt: '$1 + 2\\cdot\\frac{1}{2} + 3\\cdot\\left(\\frac{1}{2}\\right)^2 + 4\\cdot\\left(\\frac{1}{2}\\right)^3 + \\cdots = ?$',
            ans: '$4$',
            wrong: ['$2$', '$8$', '$\\frac{1}{4}$'],
            step: '$(1 - \\frac{1}{2})^{-2} = 2^2 = 4$',
          },
          {
            prompt: '$1 + 2\\cdot\\frac{1}{3} + 3\\cdot\\left(\\frac{1}{3}\\right)^2 + 4\\cdot\\left(\\frac{1}{3}\\right)^3 + \\cdots = ?$',
            ans: '$\\frac{9}{4}$',
            wrong: ['$\\frac{3}{2}$', '$\\frac{4}{9}$', '$3$'],
            step: '$(1 - \\frac{1}{3})^{-2} = (\\frac{2}{3})^{-2} = \\frac{9}{4}$',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          79,
          'm205-t79-p6-neg-quad-sum',
          '$(1-y)^{-2}$ সমষ্টি ও গুণফল',
          1,
          '$1+2y+3y^2+\\cdots = (1-y)^{-2}$',
          stage,
          c.prompt,
          c.ans,
          c.wrong,
          '$1 + 2y + 3y^2 + \\cdots = (1-y)^{-2}$',
          'সহগ $1, 2, 3, 4, \\dots$ দেখলেই চিনে নাও এটি $(1-y)^{-2}$!',
          [c.step],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 80: অসীম গুণোত্তর, দ্বি-ধারা ও সূচকীয়/লগারিদমিক ধারা
  // =========================================================================
  80: [
    {
      id: 'm205-t80-p1-inf-gp',
      label: 'অসীম গুণোত্তর ধারা (S∞ = a/(1-r))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { series: '1 + \\frac{1}{5} + \\frac{1}{5^2} + \\cdots', ans: '\\frac{5}{4}', wrong: ['\\frac{4}{5}', '\\frac{5}{3}', '\\frac{5}{2}'] },
          { series: '1 + \\frac{1}{3} + \\frac{1}{3^2} + \\cdots', ans: '\\frac{3}{2}', wrong: ['\\frac{2}{3}', '\\frac{3}{4}', '2'] },
          { series: '\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots', ans: '1', wrong: ['\\frac{1}{2}', '2', '\\frac{3}{2}'] },
          { series: '\\frac{1}{2} - \\frac{1}{4} + \\frac{1}{8} - \\cdots', ans: '\\frac{1}{3}', wrong: ['1', '\\frac{1}{2}', '\\frac{2}{3}'] },
          { series: '1 - \\frac{1}{3} + \\frac{1}{9} - \\cdots', ans: '\\frac{3}{4}', wrong: ['\\frac{3}{2}', '\\frac{4}{3}', '\\frac{2}{3}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p1-inf-gp',
          'অসীম গুণোত্তর ধারা',
          0,
          '$S_\\infty = \\frac{a}{1-r}$',
          stage,
          `$${c.series}$ অসীম ধারাটির সমষ্টি কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$S_\\infty = \\frac{a}{1-r}$ ($|r| < 1$)',
          'একান্তর চিহ্ন থাকলে $r$ ঋণাত্মক, তাই নিচে $1 + |r|$ হয়!',
          [`$S_\\infty = \\frac{a}{1-r} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t80-p2-decimal-gp',
      label: 'দশমিক অসীম ধারা শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { prompt: '$0.6 + 0.06 + 0.006 + \\cdots$ ধারাটির সমষ্টি কত?', ans: '$\\frac{2}{3}$', wrong: ['$\\frac{1}{3}$', '$\\frac{3}{5}$', '$6$'], step: '$\\frac{6}{9} = \\frac{2}{3}$' },
          { prompt: '$0.3 + 0.003 + 0.00003 + \\cdots$ ধারাটির সমষ্টি কত?', ans: '$\\frac{10}{33}$', wrong: ['$\\frac{1}{3}$', '$\\frac{1}{33}$', '$\\frac{3}{10}$'], step: '$\\frac{0.3}{1-0.01} = \\frac{10}{33}$' },
          { prompt: '$0.9 + 0.81 + 0.729 + \\cdots$ ধারাটির সমষ্টি কত?', ans: '$9$', wrong: ['$1$', '$0.99$', '$10$'], step: '$r = 0.9 \\Rightarrow \\frac{0.9}{0.1} = 9$' },
          { prompt: '$0.4 + 0.04 + 0.004 + \\cdots$ ধারাটির সমষ্টি কত?', ans: '$\\frac{4}{9}$', wrong: ['$\\frac{4}{10}$', '$\\frac{2}{5}$', '$4$'], step: '$\\frac{4}{9}$' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p2-decimal-gp',
          'দশমিক অসীম ধারা',
          1,
          '$S_\\infty = \\frac{a}{1-r}$',
          stage,
          c.prompt,
          c.ans,
          c.wrong,
          '$0.d+0.0d+\\cdots = \\frac{d}{9}$, $r = \\frac{\\text{২য় পদ}}{\\text{১ম পদ}}$',
          'প্রতিবার $r$ কত তা ২য় পদ $\\div$ ১ম পদ করে নিশ্চিত হয়ে নাও।',
          [c.step],
          rng
        );
      },
    },
    {
      id: 'm205-t80-p3-split-dual-gp',
      label: 'মিশ্র দ্বি-ধারা (জোড় ও বিজোড় আলাদা)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            expr: '\\frac{1}{2} + \\frac{1}{3^2} + \\frac{1}{2^3} + \\frac{1}{3^4} + \\cdots',
            ans: '\\frac{19}{24}',
            wrong: ['\\frac{5}{24}', '\\frac{24}{19}', '\\frac{3}{4}'],
            step: '\\frac{2}{3} + \\frac{1}{8} = \\frac{19}{24}',
          },
          {
            expr: '\\frac{1}{2} - \\frac{1}{3} + \\frac{1}{4} - \\frac{1}{9} + \\frac{1}{8} - \\frac{1}{27} + \\cdots',
            ans: '\\frac{1}{2}',
            wrong: ['1', '\\frac{3}{2}', '\\frac{1}{3}'],
            step: '1 - \\frac{1}{2} = \\frac{1}{2}',
          },
          {
            expr: '\\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{9} + \\frac{1}{8} + \\frac{1}{27} + \\cdots',
            ans: '\\frac{3}{2}',
            wrong: ['\\frac{1}{2}', '1', '\\frac{5}{6}'],
            step: '1 + \\frac{1}{2} = \\frac{3}{2}',
          },
          {
            expr: '\\frac{1}{2} - \\frac{1}{4} + \\frac{1}{2^2} - \\frac{1}{4^2} + \\cdots',
            ans: '\\frac{2}{3}',
            wrong: ['\\frac{4}{3}', '\\frac{1}{3}', '1'],
            step: '1 - \\frac{1}{3} = \\frac{2}{3}',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p3-split-dual-gp',
          'মিশ্র দ্বি-ধারা সমষ্টি',
          1,
          '$S = S_1 \\pm S_2$',
          stage,
          `$${c.expr}$ ধারাটির অসীম সমষ্টি কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$S = S_{\\text{বিজোড়}} \\pm S_{\\text{জোড়}}$',
          'ভিন্ন দুটি ভিত্তি আলাদা করে দুটি অসীম GP বানাও!',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t80-p4-finite-gp-last',
      label: 'শেষ পদ থেকে সসীম GP সমষ্টি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a1: 64, an: -2, rTex: '-\\frac{1}{2}', ans: 42, wrong: [66, 54, 45] },
          { a1: 32, an: 2, rTex: '\\frac{1}{2}', ans: 62, wrong: [64, 60, 48] },
          { a1: 81, an: 1, rTex: '\\frac{1}{3}', ans: 121, wrong: [120, 122, 108] },
          { a1: 16, an: -1, rTex: '-\\frac{1}{2}', ans: 10, wrong: [11, 12, 15] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p4-finite-gp-last',
          'শেষ পদ থেকে সসীম GP',
          0,
          '$S_n = \\frac{a_1 - r a_n}{1-r}$',
          stage,
          `একটি গুণোত্তর ধারার $a_1 = ${c.a1}$, শেষ পদ $a_n = ${c.an}$ এবং সাধারণ অনুপাত $r = ${c.rTex}$ হলে সমষ্টি কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$S_n = \\frac{a_1 - r\\cdot a_n}{1-r}$',
          'পদসংখ্যা $n$ বের না করেই সরাসরি এই শর্টকাটে উত্তর মেলে!',
          [`$S_n = \\frac{${c.a1} - (${c.rTex})(${c.an})}{1 - (${c.rTex})} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t80-p5-gp-ratio',
      label: 'দুটি পদ থেকে সাধারণ অনুপাত r',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 4, ap: 9, q: 9, aq: 2187, r: 3, wrong: [9, 27, 2] },
          { p: 3, ap: 8, q: 7, aq: 128, r: 2, wrong: [4, 8, 3] },
          { p: 2, ap: 5, q: 5, aq: 625, r: 5, wrong: [25, 4, 3] },
          { p: 2, ap: 4, q: 5, aq: 256, r: 4, wrong: [2, 8, 16] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p5-gp-ratio',
          'দুই পদ থেকে অনুপাত r',
          0,
          '$r^{q-p} = \\frac{a_q}{a_p}$',
          stage,
          `একটি গুণোত্তর প্রগমনের $${c.p}$ তম পদ $${c.ap}$ এবং $${c.q}$ তম পদ $${c.aq}$ হলে ধনাত্মক সাধারণ অনুপাত $r$ কত?`,
          `$${c.r}$`,
          c.wrong.map((w) => `$${w}$`),
          '$r^{q-p} = \\frac{a_q}{a_p}$',
          'বড় পদকে ছোট পদ দিয়ে ভাগ করে $(q-p)$-তম মূল নাও।',
          [`$r^{${c.q}-${c.p}} = \\frac{${c.aq}}{${c.ap}} = ${c.r}^{${c.q - c.p}} \\Rightarrow r = ${c.r}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t80-p6-exp-log-series',
      label: 'সূচকীয় (e^x) ও লগারিদমিক ধারা শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$\\frac{1}{2}(e^x - e^{-x})$ ধারাটির বিস্তৃতি কোনটি?',
            ans: '$x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\cdots$',
            wrong: [
              '$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$',
              '$1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\cdots$',
              '$1 + x + \\frac{x^2}{2!} + \\cdots$',
            ],
            why: '$\\sinh x$-এ কেবল বিজোড় ঘাত থাকে এবং সব চিহ্ন $+$।',
          },
          {
            prompt: '$-\\frac{1}{2} - \\frac{1}{2\\cdot 2^2} - \\frac{1}{3\\cdot 2^3} - \\cdots$ ধারাটির সমষ্টি কত?',
            ans: '$-\\ln 2$',
            wrong: ['$-2\\ln 2$', '$\\ln 2$', '$-e$'],
            why: '$\\ln(1-x)$ ধারায় $x=\\frac{1}{2}$ বসালে $\\ln(\\frac{1}{2}) = -\\ln 2$।',
          },
          {
            prompt: '$1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\cdots$ ধারাটির সমষ্টি কত?',
            ans: '$\\ln 2$',
            wrong: ['$-\\ln 2$', '$\\frac{1}{2}$', '$e^{-1}$'],
            why: '$\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$-এ $x=1$ বসালে $\\ln 2$।',
          },
          {
            prompt: '$\\frac{1}{2}(e^x + e^{-x})$ ধারাটির বিস্তৃতি কোনটি?',
            ans: '$1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\cdots$',
            wrong: [
              '$x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\cdots$',
              '$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$',
              '$1 + x + \\frac{x^2}{2!} + \\cdots$',
            ],
            why: '$\\cosh x$-এ কেবল জোড় ঘাত এবং সব চিহ্ন $+$।',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          80,
          'm205-t80-p6-exp-log-series',
          '$e^x$ ও $\\ln$ ধারা শনাক্তকরণ',
          2,
          '$e^x, \\sinh x, \\ln(1\\pm x)$',
          stage,
          c.prompt,
          c.ans,
          c.wrong,
          '$\\sinh x, \\cosh x, \\ln(1\\pm x)$ বিস্তৃতি',
          c.why,
          [c.why],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 81: সসীম ধারা: টেলিস্কোপিং, Σk/Σk³, n-তম পদ ও 3+33+...
  // =========================================================================
  81: [
    {
      id: 'm205-t81-p1-telescoping-num',
      label: 'টেলিস্কোপিং সংখ্যার সমষ্টি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 2, b: 30, ans: '\\frac{29}{62}', wrong: ['\\frac{1}{31}', '\\frac{1}{2}', '\\frac{29}{60}'] },
          { a: 1, b: 19, ans: '\\frac{19}{20}', wrong: ['\\frac{1}{20}', '\\frac{18}{19}', '1'] },
          { a: 2, b: 9, ans: '\\frac{2}{5}', wrong: ['\\frac{1}{10}', '\\frac{1}{2}', '\\frac{3}{5}'] },
          { a: 3, b: 14, ans: '\\frac{4}{15}', wrong: ['\\frac{1}{15}', '\\frac{1}{3}', '\\frac{11}{45}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          81,
          'm205-t81-p1-telescoping-num',
          'টেলিস্কোপিং সমষ্টি',
          0,
          '$\\frac{1}{a} - \\frac{1}{b+1}$',
          stage,
          `$\\sum_{k=${c.a}}^{${c.b}}\\left(\\frac{1}{k} - \\frac{1}{k+1}\\right)$-এর মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$\\sum_{k=a}^{b}\\left(\\frac{1}{k}-\\frac{1}{k+1}\\right) = \\frac{1}{a} - \\frac{1}{b+1}$',
          'মাঝের সব পদ কাটা যায় — শুধু প্রথম $-$ শেষ থাকে!',
          [`$\\frac{1}{${c.a}} - \\frac{1}{${c.b + 1}} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t81-p2-telescoping-n',
      label: 'টেলিস্কোপিং n-পদ সমষ্টি',
      generate: (stage, rng = Math.random) => {
        const a = pick([1, 2, 3, 4, 5], rng);
        const ans = a === 1 ? '\\frac{n}{n+1}' : `\\frac{n}{${a}(n+${a})}`;
        return buildSmartQuestion(
          81,
          'm205-t81-p2-telescoping-n',
          'টেলিস্কোপিং $n$-পদ',
          0,
          '$\\frac{1}{a}-\\frac{1}{n+a}$',
          stage,
          `$\\frac{1}{${a}\\cdot ${a + 1}} + \\frac{1}{${a + 1}\\cdot ${a + 2}} + \\frac{1}{${a + 2}\\cdot ${a + 3}} + \\cdots$ ধারাটির $n$ তম পদ পর্যন্ত সমষ্টি কত?`,
          `$${ans}$`,
          [
            `$\\frac{n+1}{${a}(n+${a + 1})}$`,
            `$\\frac{n}{${a + 1}(n+${a})}$`,
            `$\\frac{n+${a}}{${a}(n+${a + 1})}$`,
          ],
          '$S_n = \\frac{1}{a} - \\frac{1}{n+a} = \\frac{n}{a(n+a)}$',
          '$n=1$ বসিয়ে ১ম পদ $\\frac{1}{a(a+1)}$ মেলালেই ২ সেকেন্ডে সঠিক অপশন ধরা যায়!',
          [`$S_n = \\frac{1}{${a}} - \\frac{1}{n+${a}} = ${ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t81-p3-sum-cubes',
      label: 'স্বাভাবিক সংখ্যার ঘনের সমষ্টি (Σk³)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { prompt: '$1$ থেকে $9$ পর্যন্ত স্বাভাবিক সংখ্যাগুলোর ঘনের সমষ্টি কত?', ans: 2025, wrong: [1600, 2500, 1225], step: '(\\frac{9\\times 10}{2})^2 = 45^2 = 2025' },
          { prompt: '$2^3 + 3^3 + 4^3 + \\cdots + 10^3 = ?$', ans: 3024, wrong: [3025, 3020, 2025], step: '55^2 - 1^3 = 3025 - 1 = 3024' },
          { prompt: '$1^3 + 2^3 + 3^3 + \\cdots + 10^3 = ?$', ans: 3025, wrong: [3024, 2025, 3000], step: '(\\frac{10\\times 11}{2})^2 = 55^2 = 3025' },
          { prompt: '$2^3 + 3^3 + 4^3 + \\cdots + 8^3 = ?$', ans: 1295, wrong: [1296, 1225, 1000], step: '36^2 - 1^3 = 1296 - 1 = 1295' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          81,
          'm205-t81-p3-sum-cubes',
          'ঘনের সমষ্টি ($\\sum k^3$)',
          1,
          '$\\left[\\frac{n(n+1)}{2}\\right]^2$',
          stage,
          c.prompt,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          '$\\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$',
          'ধারা $2^3$ থেকে শুরু হলে অবশ্যই $1^3 = 1$ বিয়োগ করতে হবে!',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t81-p4-sum-n-reverse',
      label: '1+2+...+n = S থেকে n নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const n = pick([8, 9, 10, 11, 12, 13, 14], rng);
        const s = (n * (n + 1)) / 2;
        return buildSmartQuestion(
          81,
          'm205-t81-p4-sum-n-reverse',
          '$\\sum k = S$ থেকে $n$',
          1,
          '$n(n+1) = 2S$',
          stage,
          `$1 + 2 + 3 + \\cdots + n = ${s}$ হলে $n$-এর মান কত?`,
          `$${n}$`,
          [`$${n - 1}$`, `$${n + 1}$`, `$${n + 2}$`],
          '$\\frac{n(n+1)}{2} = S \\Rightarrow n(n+1) = 2S$',
          '$2S$-কে দুটি ক্রমিক সংখ্যার গুণফল হিসেবে ভাঙলেই ছোটটি $n$!',
          [`$n(n+1) = ${2 * s} = ${n} \\times ${n + 1} \\Rightarrow n = ${n}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t81-p5-prod-nth-term',
      label: 'গুণফল ধারার n-তম পদ নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { series: '2\\cdot 3 + 3\\cdot 5 + 4\\cdot 7 + \\cdots', n: 19, ans: 780, wrong: [821, 740, 760], step: '(19+1)(38+1) = 20 \\times 39 = 780' },
          { series: '2\\cdot 3 + 3\\cdot 5 + 4\\cdot 7 + \\cdots', n: 14, ans: 435, wrong: [420, 450, 405], step: '(14+1)(28+1) = 15 \\times 29 = 435' },
          { series: '1\\cdot 4 + 3\\cdot 7 + 5\\cdot 10 + \\cdots', n: 10, ans: 589, wrong: [570, 600, 540], step: '(20-1)(30+1) = 19 \\times 31 = 589' },
          { series: '1\\cdot 3 + 2\\cdot 5 + 3\\cdot 7 + \\cdots', n: 15, ans: 465, wrong: [450, 480, 435], step: '15 \\times 31 = 465' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          81,
          'm205-t81-p5-prod-nth-term',
          'গুণফল ধারার $n$-তম পদ',
          2,
          '$T_n = (a_1 n + b_1)(a_2 n + b_2)$',
          stage,
          `$${c.series}$ ধারাটির $${c.n}$ তম পদের মান কত?`,
          `$${c.ans}$`,
          c.wrong.map((w) => `$${w}$`),
          'প্রথম ও দ্বিতীয় উৎপাদকের আলাদা AP বের করে গুণ করো',
          'দুটি উৎপাদকের $n$-তম মান আলাদা বের করে গুণ করলেই উত্তর।',
          [`$T_{${c.n}} = ${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm205-t81-p6-sum-k-kplus1',
      label: 'Σk(k+1) ও একান্তর 1-1+1-... ধারা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$1\\cdot 2 + 2\\cdot 3 + 3\\cdot 4 + \\cdots$ ধারাটির $n$ তম পদ পর্যন্ত যোগফল কোনটি?',
            ans: '$\\frac{1}{3}n(n+1)(n+2)$',
            wrong: ['$\\frac{1}{2}n(n+1)(2n+1)$', '$\\frac{1}{6}n(n+1)(n+2)$', '$\\frac{1}{3}n(n+1)(2n+1)$'],
            step: '$n=1$ বসালে $\\frac{1}{3}(1)(2)(3) = 2$ মিলে যায়।',
          },
          {
            prompt: '$1\\cdot 2 + 2\\cdot 3 + 3\\cdot 4 + \\cdots + 9\\cdot 10$-এর সমষ্টি কত?',
            ans: '$330$',
            wrong: ['$300$', '$360$', '$285$'],
            step: '$\\frac{1}{3}(9)(10)(11) = 330$',
          },
          {
            prompt: '$1 - 1 + 1 - 1 + \\cdots$ ধারাটির $n$ সংখ্যক পদ পর্যন্ত যোগফল কত?',
            ans: '$\\frac{1}{2}[1 - (-1)^n]$',
            wrong: ['$1 - (-1)^n$', '$\\frac{1}{2}[1 + (-1)^n]$', '$0$'],
            step: '$n=1 \\Rightarrow 1$, $n=2 \\Rightarrow 0$ চেক করলেই মিলে যায়।',
          },
          {
            prompt: '$1\\cdot 2 + 2\\cdot 3 + 3\\cdot 4 + \\cdots + 10\\cdot 11$-এর সমষ্টি কত?',
            ans: '$440$',
            wrong: ['$385$', '$420$', '$480$'],
            step: '$\\frac{1}{3}(10)(11)(12) = 440$',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          81,
          'm205-t81-p6-sum-k-kplus1',
          '$\\sum k(k+1)$ ও একান্তর ধারা',
          1,
          '$\\frac{1}{3}n(n+1)(n+2)$',
          stage,
          c.prompt,
          c.ans,
          c.wrong,
          '$\\sum k(k+1) = \\frac{1}{3}n(n+1)(n+2),\\; S_n = \\frac{1-(-1)^n}{2}$',
          '$n=1, 2$ টেস্টে ৫ সেকেন্ডে যেকোনো সসীম ধারার ফর্মুলা যাচাই করা যায়!',
          [c.step],
          rng
        );
      },
    },
  ],
};
