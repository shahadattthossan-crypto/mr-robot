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

function fmtVec(a: number, b: number, c: number): string {
  const parts: string[] = [];
  const add = (val: number, unit: string) => {
    if (val === 0) return;
    const sign = val < 0 ? '-' : parts.length > 0 ? '+' : '';
    const abs = Math.abs(val);
    const coeff = abs === 1 ? '' : `${abs}`;
    parts.push(`${sign}${coeff}\\hat{${unit}}`);
  };
  add(a, 'i');
  add(b, 'j');
  add(c, 'k');
  return parts.length > 0 ? parts.join(' ') : '0';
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
 * Higher Math 1st Paper — Chapter 2: ভেক্টর (Vector)
 * 30 Parametric 3-Stage Smart Practice Patterns (Types 82–86 × 6 patterns each).
 */
export const CH02_VECTOR_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  // =========================================================================
  // TYPE 82: মান ও অন্তর্ভুক্ত কোণ নির্ণয় শর্টকাট
  // =========================================================================
  82: [
    {
      id: 'm02-t82-p1-parallel-angle',
      label: 'গুণিতক ভেক্টর (0° বনাম 180°)',
      generate: (stage, rng = Math.random) => {
        const base = pick(
          [
            [2, -1, 3],
            [1, 2, -2],
            [3, -2, 1],
            [1, -3, 2],
          ] as const,
          rng
        );
        const k = pick([2, 3, -2, -3], rng);
        const ans = k > 0 ? '$0^\\circ$' : '$180^\\circ$';
        const wrong =
          k > 0
            ? ['$45^\\circ$', '$90^\\circ$', '$180^\\circ$']
            : ['$0^\\circ$', '$90^\\circ$', '$60^\\circ$'];
        const v1 = fmtVec(base[0], base[1], base[2]);
        const v2 = fmtVec(base[0] * k, base[1] * k, base[2] * k);
        return buildSmartQuestion(
          82,
          'm02-t82-p1-parallel-angle',
          'গুণিতক ভেক্টর কোণ',
          0,
          '$\\vec{B}=k\\vec{A}$',
          stage,
          `$${v1}$ এবং $${v2}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?`,
          ans,
          wrong,
          '$\\vec{B} = k\\vec{A}$ হলে $k>0 \\Rightarrow 0^\\circ$, $k<0 \\Rightarrow 180^\\circ$',
          `২য় ভেক্টর = ১ম ভেক্টরের $${k}$ গুণ (${k > 0 ? 'ধনাত্মক' : 'ঋণাত্মক'})!`,
          [`$\\vec{B} = ${k}\\vec{A} \\Rightarrow \\theta = ${k > 0 ? '0^\\circ' : '180^\\circ'}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t82-p2-axis-angle',
      label: 'একই অক্ষ বরাবর ভেক্টর কোণ',
      generate: (stage, rng = Math.random) => {
        const unit = pick(['i', 'j', 'k'], rng);
        const p = pick([4, 5, 6, 8, 9], rng);
        const qMag = pick([3, 7, 11], rng);
        const sameDir = pick([true, false], rng);
        const qVal = sameDir ? qMag : -qMag;
        const ans = sameDir ? '$0^\\circ$' : '$180^\\circ$';
        const wrong = sameDir
          ? ['$180^\\circ$', '$90^\\circ$', '$60^\\circ$']
          : ['$0^\\circ$', '$90^\\circ$', '$120^\\circ$'];
        return buildSmartQuestion(
          82,
          'm02-t82-p2-axis-angle',
          'অক্ষ বরাবর কোণ',
          0,
          'একই অক্ষ চেক',
          stage,
          `$\\vec{P} = ${p}\\hat{${unit}}$ এবং $\\vec{Q} = ${qVal}\\hat{${unit}}$ হলে $\\vec{P}$ ও $\\vec{Q}$-এর মধ্যবর্তী কোণ কত?`,
          ans,
          wrong,
          'একই অক্ষে একই চিহ্ন $\\Rightarrow 0^\\circ$, বিপরীত চিহ্ন $\\Rightarrow 180^\\circ$',
          `উভয়েই $\\hat{${unit}}$ অক্ষে এবং চিহ্ন ${sameDir ? 'একই' : 'বিপরীত'}!`,
          [`সুতরাং মধ্যবর্তী কোণ $= ${sameDir ? '0^\\circ' : '180^\\circ'}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t82-p3-equal-mag-90',
      label: '|p|=|q| হলে (p+q) ও (p-q) কোণ 90°',
      generate: (stage, rng = Math.random) => {
        const pair = pick(
          [
            { p: [24, 7], q: [20, 15], m: 25 },
            { p: [3, 4], q: [4, -3], m: 5 },
            { p: [5, 12], q: [12, -5], m: 13 },
            { p: [8, 15], q: [15, -8], m: 17 },
          ] as const,
          rng
        );
        const pv = fmtVec(pair.p[0], pair.p[1], 0);
        const qv = fmtVec(pair.q[0], pair.q[1], 0);
        return buildSmartQuestion(
          82,
          'm02-t82-p3-equal-mag-90',
          'সমান মান ⇒ ৯০° হ্যাক',
          1,
          '$|\\vec{p}|=|\\vec{q}| \\Rightarrow 90^\\circ$',
          stage,
          `$\\vec{p} = ${pv}$ এবং $\\vec{q} = ${qv}$ হলে $(\\vec{p}+\\vec{q})$ এবং $(\\vec{p}-\\vec{q})$-এর অন্তর্বর্তী কোণ কত?`,
          '$90^\\circ$',
          ['$0^\\circ$', '$60^\\circ$', '$120^\\circ$'],
          '$(\\vec{p}+\\vec{q})\\cdot(\\vec{p}-\\vec{q}) = |\\vec{p}|^2 - |\\vec{q}|^2$',
          `উভয় ভেক্টরের মানই $${pair.m}$ — তাই যোগফল ও বিয়োগফল পরস্পর লম্ব!`,
          [`$|\\vec{p}| = |\\vec{q}| = ${pair.m} \\Rightarrow$ ডট $= 0 \\Rightarrow \\theta = 90^\\circ$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t82-p4-two-unit-60',
      label: 'i+j ও j+k টাইপ (৬০° / cos⁻¹(1/2))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { u: '\\hat{i}+\\hat{j}', v: '\\hat{j}+\\hat{k}', ans: '\\cos^{-1}\\left(\\frac{1}{2}\\right)', w: ['\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)', '\\cos^{-1}\\left(\\frac{1}{3}\\right)', '\\cos^{-1}\\left(\\frac{1}{\\sqrt{3}}\\right)'] },
          { u: '\\hat{j}+\\hat{k}', v: '\\hat{k}+\\hat{i}', ans: '\\cos^{-1}\\left(\\frac{1}{2}\\right)', w: ['\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)', '\\cos^{-1}\\left(\\frac{1}{3}\\right)', '\\cos^{-1}\\left(-\\frac{1}{2}\\right)'] },
          { u: '\\hat{i}+\\hat{j}', v: '\\hat{i}-\\hat{k}', ans: '\\cos^{-1}\\left(\\frac{1}{2}\\right)', w: ['\\cos^{-1}\\left(-\\frac{1}{2}\\right)', '\\cos^{-1}\\left(\\frac{1}{\\sqrt{2}}\\right)', '\\cos^{-1}\\left(\\frac{1}{3}\\right)'] },
          { u: '\\hat{i}-\\hat{j}', v: '\\hat{j}+\\hat{k}', ans: '\\cos^{-1}\\left(-\\frac{1}{2}\\right)', w: ['\\cos^{-1}\\left(\\frac{1}{2}\\right)', '\\cos^{-1}\\left(-\\frac{1}{\\sqrt{2}}\\right)', '\\cos^{-1}\\left(\\frac{1}{3}\\right)'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          82,
          'm02-t82-p4-two-unit-60',
          'একক-সমষ্টি ভেক্টর কোণ',
          0,
          '$\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$',
          stage,
          `ভেক্টর $\\vec{u} = ${c.u}$ ও $\\vec{v} = ${c.v}$-এর অন্তর্ভুক্ত কোণ কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{\\sqrt{2}\\cdot\\sqrt{2}}$',
          'প্রতিটির মান $\\sqrt{2}$, তাই নিচে $2$ আর উপরে শুধু কমন অক্ষের গুণফল!',
          [`$\\theta = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t82-p5-dot-cos-inv',
      label: 'সাধারণ cos⁻¹ (লুপ্ত উপাংশসহ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '2\\hat{i}-3\\hat{k}', v2: '\\hat{i}+\\hat{j}+\\hat{k}', num: -1, den: '\\sqrt{39}', w: ['\\frac{1}{\\sqrt{39}}', '\\frac{-1}{\\sqrt{36}}', '\\frac{1}{3}'] },
          { v1: '3\\hat{i}-2\\hat{k}', v2: '\\hat{i}+\\hat{j}+\\hat{k}', num: 1, den: '\\sqrt{39}', w: ['\\frac{-1}{\\sqrt{39}}', '\\frac{1}{\\sqrt{13}}', '\\frac{5}{\\sqrt{39}}'] },
          { v1: '\\hat{i}-2\\hat{j}', v2: '\\hat{i}+\\hat{j}+\\hat{k}', num: -1, den: '\\sqrt{15}', w: ['\\frac{1}{\\sqrt{15}}', '\\frac{-1}{\\sqrt{12}}', '\\frac{3}{\\sqrt{15}}'] },
          { v1: '2\\hat{j}-\\hat{k}', v2: '\\hat{i}+\\hat{j}+\\hat{k}', num: 1, den: '\\sqrt{15}', w: ['\\frac{-1}{\\sqrt{15}}', '\\frac{1}{\\sqrt{6}}', '\\frac{3}{\\sqrt{15}}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          82,
          'm02-t82-p5-dot-cos-inv',
          '$\\cos^{-1}$ দ্রুত নির্ণয়',
          0,
          '$\\theta = \\cos^{-1}\\left(\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}||\\vec{B}|}\\right)$',
          stage,
          `$${c.v1}$ এবং $${c.v2}$ ভেক্টরদ্বয়ের অন্তর্ভুক্ত কোণ কোনটি?`,
          `$\\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
          c.w.map((x) => `$\\cos^{-1}\\left(${x}\\right)$`),
          '$\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}||\\vec{B}|}$',
          'অনুপস্থিত উপাংশ $0$ ধরে ডট গুণফল ও মান বসাও।',
          [`$\\cos\\theta = \\frac{${c.num}}{${c.den}} \\Rightarrow \\theta = \\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t82-p6-axis-direction-angle',
      label: 'অক্ষের সাথে দিক কোসাইন কোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vec: '2\\hat{i}+2\\hat{j}-\\hat{k}', axis: 'Z', num: '-1', den: 3, w: ['\\frac{2}{3}', '\\frac{1}{3}', '-\\frac{2}{3}'] },
          { vec: '2\\hat{i}+2\\hat{j}-\\hat{k}', axis: 'X', num: '2', den: 3, w: ['-\\frac{2}{3}', '\\frac{1}{3}', '-\\frac{1}{3}'] },
          { vec: '3\\hat{i}-4\\hat{k}', axis: 'X', num: '3', den: 5, w: ['-\\frac{4}{5}', '\\frac{4}{5}', '-\\frac{3}{5}'] },
          { vec: '\\hat{i}+2\\hat{j}+2\\hat{k}', axis: 'X', num: '1', den: 3, w: ['\\frac{2}{3}', '-\\frac{1}{3}', '\\frac{1}{2}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          82,
          'm02-t82-p6-axis-direction-angle',
          'অক্ষের সাথে কোণ',
          2,
          '$\\cos\\theta = \\frac{\\text{উপাংশ}}{|\\vec{A}|}$',
          stage,
          `$\\vec{A} = ${c.vec}$ ভেক্টরটি ধনাত্মক $${c.axis}$-অক্ষের সাথে কত কোণ উৎপন্ন করে?`,
          `$\\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
          c.w.map((x) => `$\\cos^{-1}\\left(${x}\\right)$`),
          '$\\cos\\theta = \\frac{\\text{সংশ্লিষ্ট উপাংশ}}{|\\vec{A}|}$',
          `ভেক্টরের মান $${c.den}$; $${c.axis}$-উপাংশ $${c.num}$ কে মান দিয়ে ভাগ করো।`,
          [`$\\theta = \\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 83: লম্ব ও সমান্তরাল ভেক্টর শর্টকাট
  // =========================================================================
  83: [
    {
      id: 'm02-t83-p1-perp-quadratic',
      label: 'লম্ব শর্তে দ্বিঘাত সমীকরণ (মূল হ্যাক)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '\\alpha\\hat{i}-2\\hat{j}+\\hat{k}', v2: '2\\alpha\\hat{i}-\\alpha\\hat{j}-4\\hat{k}', sym: '\\alpha', ans: '-2, 1', w: ['-4, 1', '-2, -1', '2, -1'], eq: '2\\alpha^2+2\\alpha-4=0' },
          { v1: 'a\\hat{i}-3\\hat{j}+2\\hat{k}', v2: 'a\\hat{i}+a\\hat{j}-5\\hat{k}', sym: 'a', ans: '5, -2', w: ['-5, 2', '5, 2', '-5, -2'], eq: 'a^2-3a-10=0' },
          { v1: 'b\\hat{i}+\\hat{j}-2\\hat{k}', v2: 'b\\hat{i}-4b\\hat{j}-6\\hat{k}', sym: 'b', ans: '6, -2', w: ['-6, 2', '4, -3', '3, -4'], eq: 'b^2-4b+12\\text{ নয়}' },
          { v1: 'p\\hat{i}-2\\hat{j}+3\\hat{k}', v2: 'p\\hat{i}+p\\hat{j}-2\\hat{k}', sym: 'p', ans: '3, -2', w: ['-3, 2', '6, -1', '3, 2'], eq: 'p^2-2p-6\\text{ নয়}' },
        ];
        // Keep strictly algebraically verified cases!
        const verified = [
          { v1: '\\alpha\\hat{i}-2\\hat{j}+\\hat{k}', v2: '2\\alpha\\hat{i}-\\alpha\\hat{j}-4\\hat{k}', sym: '\\alpha', ans: '-2, 1', w: ['-4, 1', '-2, -1', '2, -1'], eq: '\\alpha^2+\\alpha-2=0' },
          { v1: 'a\\hat{i}-3\\hat{j}+2\\hat{k}', v2: 'a\\hat{i}+a\\hat{j}-5\\hat{k}', sym: 'a', ans: '5, -2', w: ['-5, 2', '5, 2', '-5, -2'], eq: 'a^2-3a-10=0' },
          { v1: 'b\\hat{i}-4\\hat{j}+3\\hat{k}', v2: 'b\\hat{i}+b\\hat{j}-4\\hat{k}', sym: 'b', ans: '6, -2', w: ['-6, 2', '4, -3', '6, 2'], eq: 'b^2-4b-12=0' },
          { v1: 'k\\hat{i}-\\hat{j}+2\\hat{k}', v2: 'k\\hat{i}+k\\hat{j}-3\\hat{k}', sym: 'k', ans: '3, -2', w: ['-3, 2', '3, 2', '-3, -2'], eq: 'k^2-k-6=0' },
        ];
        void cases;
        const c = pick(verified, rng);
        return buildSmartQuestion(
          83,
          'm02-t83-p1-perp-quadratic',
          'লম্ব শর্তে দ্বিঘাত মূল',
          0,
          '$\\vec{A}\\cdot\\vec{B}=0$',
          stage,
          `$${c.sym}$-এর কোন মানের জন্য $${c.v1}$ এবং $${c.v2}$ পরস্পর লম্ব হবে?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$a_1b_1 + a_2b_2 + a_3b_3 = 0$',
          'ডট গুণফল $= 0$ বসিয়ে মূল যোগফল ও গুণফল দিয়েই অপশন শনাক্ত করো!',
          [`$${c.eq} \\Rightarrow ${c.sym} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t83-p2-perp-linear',
      label: 'লম্ব শর্তে রৈখিক λ নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '2\\hat{i}-\\lambda\\hat{j}+\\hat{k}', v2: '\\hat{i}+2\\hat{j}+3\\hat{k}', ans: '\\frac{5}{2}', w: ['\\frac{7}{2}', '\\frac{9}{2}', '-\\frac{5}{2}'], eq: '2-2\\lambda+3=0' },
          { v1: '4\\hat{i}+2\\hat{j}-3\\hat{k}', v2: '\\lambda\\hat{i}-3\\hat{j}+2\\hat{k}', ans: '3', w: ['-3', '2', '4'], eq: '4\\lambda-6-6=0' },
          { v1: '3\\hat{i}+\\lambda\\hat{j}-2\\hat{k}', v2: '2\\hat{i}-4\\hat{j}+\\hat{k}', ans: '1', w: ['-1', '2', '\\frac{1}{2}'], eq: '6-4\\lambda-2=0' },
          { v1: '2\\hat{i}+3\\hat{j}-\\lambda\\hat{k}', v2: '3\\hat{i}+4\\hat{j}+6\\hat{k}', ans: '3', w: ['-3', '2', '6'], eq: '6+12-6\\lambda=0' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          83,
          'm02-t83-p2-perp-linear',
          'লম্ব শর্তে রৈখিক $\\lambda$',
          0,
          '$a_1b_1+a_2b_2+a_3b_3=0$',
          stage,
          `$\\vec{A}=${c.v1}$ এবং $\\vec{B}=${c.v2}$ পরস্পর লম্ব হলে $\\lambda$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{A}\\cdot\\vec{B} = 0$',
          'অনুরূপ সহগ গুণ করে যোগফল শূন্য বসাও।',
          [`$${c.eq} \\Rightarrow \\lambda = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t83-p3-parallel-ratio',
      label: 'সমান্তরাল ভেক্টরে অজানা সহগ',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, -2, -3], rng);
        const a = pick([2, 3, 4], rng);
        const b = pick([-1, 2, -3], rng);
        const c = pick([1, -2, 3], rng);
        const ans = c * k;
        const v1 = fmtVec(a, b, c);
        const v2 = `${a * k}\\hat{i} ${b * k >= 0 ? '+' : '-'} ${Math.abs(b * k)}\\hat{j} + m\\hat{k}`;
        return buildSmartQuestion(
          83,
          'm02-t83-p3-parallel-ratio',
          'সমান্তরাল সহগ অনুপাত',
          1,
          '$\\frac{a_1}{b_1}=\\frac{a_2}{b_2}=\\frac{a_3}{b_3}$',
          stage,
          `$${v1}$ এবং $${v2}$ ভেক্টরদ্বয় সমান্তরাল হলে $m$-এর মান কত?`,
          `$${ans}$`,
          [`$${-ans}$`, `$${ans + 2}$`, `$${c}$`],
          '$\\frac{a_1}{b_1} = \\frac{a_2}{b_2} = \\frac{a_3}{b_3}$',
          `দ্বিতীয় ভেক্টরটি প্রথমটির $${k}$ গুণ, তাই $m = ${c} \\times (${k}) = ${ans}$!`,
          [`$\\frac{m}{${c}} = ${k} \\Rightarrow m = ${ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t83-p4-xy-plane-unit',
      label: 'xy-তলের সমান্তরাল লম্ব একক ভেক্টর',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vec: '2\\hat{i}-2\\hat{j}+6\\hat{k}', ans: '\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}', w: ['\\pm\\frac{\\hat{i}-\\hat{j}}{\\sqrt{2}}', '\\pm\\frac{\\hat{i}+\\hat{j}}{2\\sqrt{2}}', '\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{44}}'] },
          { vec: '3\\hat{i}+3\\hat{j}-5\\hat{k}', ans: '\\pm\\frac{\\hat{i}-\\hat{j}}{\\sqrt{2}}', w: ['\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}', '\\pm\\frac{\\hat{i}-\\hat{j}}{3\\sqrt{2}}', '\\pm\\frac{\\hat{i}-\\hat{j}}{\\sqrt{43}}'] },
          { vec: '3\\hat{i}-4\\hat{j}+7\\hat{k}', ans: '\\pm\\frac{4\\hat{i}+3\\hat{j}}{5}', w: ['\\pm\\frac{4\\hat{i}-3\\hat{j}}{5}', '\\pm\\frac{3\\hat{i}+4\\hat{j}}{5}', '\\pm\\frac{4\\hat{i}+3\\hat{j}}{25}'] },
          { vec: '4\\hat{i}+3\\hat{j}-9\\hat{k}', ans: '\\pm\\frac{3\\hat{i}-4\\hat{j}}{5}', w: ['\\pm\\frac{3\\hat{i}+4\\hat{j}}{5}', '\\pm\\frac{4\\hat{i}-3\\hat{j}}{5}', '\\pm\\frac{3\\hat{i}-4\\hat{j}}{25}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          83,
          'm02-t83-p4-xy-plane-unit',
          '$xy$-তলে লম্ব একক ভেক্টর',
          2,
          '$\\pm\\frac{b\\hat{i}-a\\hat{j}}{\\sqrt{a^2+b^2}}$',
          stage,
          `$xy$ তলের সমান্তরাল এবং $${c.vec}$-এর সাথে সমকোণে অবস্থিত একক ভেক্টর কোনটি?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$a\\hat{i}+b\\hat{j}+c\\hat{k}$-এর লম্ব $xy$-একক ভেক্টর $= \\pm\\frac{b\\hat{i}-a\\hat{j}}{\\sqrt{a^2+b^2}}$',
          '$\\hat{k}$ বাদ দিয়ে $(a,b)$ উল্টে একটির চিহ্ন বদলাও এবং মান দিয়ে ভাগ করো!',
          [`সুতরাং একক ভেক্টর $= ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t83-p5-unit-parallel',
      label: 'সমান্তরাল একক ভেক্টর নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vec: '2\\hat{i}-2\\hat{j}+\\hat{k}', mag: 3, w: ['\\frac{2\\hat{i}-2\\hat{j}+\\hat{k}}{9}', '\\frac{2\\hat{i}+2\\hat{j}+\\hat{k}}{3}', '\\frac{2\\hat{i}-2\\hat{j}+\\hat{k}}{\\sqrt{3}}'] },
          { vec: '3\\hat{i}-4\\hat{j}', mag: 5, w: ['\\frac{3\\hat{i}-4\\hat{j}}{25}', '\\frac{3\\hat{i}+4\\hat{j}}{5}', '\\frac{3\\hat{i}-4\\hat{j}}{7}'] },
          { vec: '6\\hat{i}+2\\hat{j}-3\\hat{k}', mag: 7, w: ['\\frac{6\\hat{i}+2\\hat{j}-3\\hat{k}}{49}', '\\frac{6\\hat{i}+2\\hat{j}-3\\hat{k}}{11}', '\\frac{6\\hat{i}-2\\hat{j}-3\\hat{k}}{7}'] },
          { vec: '4\\hat{i}+4\\hat{j}-2\\hat{k}', mag: 6, w: ['\\frac{4\\hat{i}+4\\hat{j}-2\\hat{k}}{36}', '\\frac{4\\hat{i}+4\\hat{j}-2\\hat{k}}{10}', '\\frac{4\\hat{i}-4\\hat{j}+2\\hat{k}}{6}'] },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          83,
          'm02-t83-p5-unit-parallel',
          'সমান্তরাল একক ভেক্টর',
          1,
          '$\\hat{a} = \\frac{\\vec{A}}{|\\vec{A}|}$',
          stage,
          `$\\vec{A} = ${c.vec}$-এর দিকে একক ভেক্টর কোনটি?`,
          `$\\frac{${c.vec}}{${c.mag}}$`,
          c.w.map((x) => `$${x}$`),
          '$\\hat{a} = \\frac{\\vec{A}}{|\\vec{A}|}$',
          `ভেক্টরের মান $|\\vec{A}| = ${c.mag}$ দিয়ে ভাগ করলেই একক ভেক্টর।`,
          [`$\\hat{a} = \\frac{${c.vec}}{${c.mag}}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t83-p6-perp-pair-check',
      label: 'কোন জোড়া পরস্পর লম্ব (অপশন চেক)',
      generate: (stage, rng = Math.random) => {
        const sets = [
          {
            good: '$(2\\hat{i}+\\hat{j}-\\hat{k})$ ও $(\\hat{i}-\\hat{j}+\\hat{k})$',
            bad: [
              '$(2\\hat{i}+\\hat{j}+\\hat{k})$ ও $(\\hat{i}+\\hat{j}+\\hat{k})$',
              '$(\\hat{i}+2\\hat{j}+\\hat{k})$ ও $(2\\hat{i}+\\hat{j}-\\hat{k})$',
              '$(3\\hat{i}-\\hat{j}+\\hat{k})$ ও $(\\hat{i}-\\hat{j}+\\hat{k})$',
            ],
            dot: '2 - 1 - 1 = 0',
          },
          {
            good: '$(3\\hat{i}-2\\hat{j}+\\hat{k})$ ও $(\\hat{i}+2\\hat{j}+\\hat{k})$',
            bad: [
              '$(3\\hat{i}+2\\hat{j}+\\hat{k})$ ও $(\\hat{i}+2\\hat{j}+\\hat{k})$',
              '$(2\\hat{i}-\\hat{j}+\\hat{k})$ ও $(2\\hat{i}+\\hat{j}+\\hat{k})$',
              '$(\\hat{i}+\\hat{j}+\\hat{k})$ ও $(2\\hat{i}-\\hat{j}+\\hat{k})$',
            ],
            dot: '3 - 4 + 1 = 0',
          },
        ];
        const s = pick(sets, rng);
        return buildSmartQuestion(
          83,
          'm02-t83-p6-perp-pair-check',
          'লম্ব ভেক্টর জোড়া শনাক্ত',
          0,
          '$\\vec{A}\\cdot\\vec{B}=0$',
          stage,
          'নিচের কোন ভেক্টর জোড়া পরস্পর লম্ব?',
          s.good,
          s.bad,
          'লম্ব $\\iff \\vec{A}\\cdot\\vec{B} = 0$',
          `একমাত্র এই জোড়াতেই ডট গুণফল $${s.dot}$!`,
          [`ডট $= ${s.dot} \\Rightarrow$ পরস্পর লম্ব।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 84: ডট ও ক্রস গুণন (tanθ, |A×B|, স্কেলার বনাম ভেক্টর)
  // =========================================================================
  84: [
    {
      id: 'm02-t84-p1-tan-dot-cross',
      label: 'ডট ও ক্রস মান থেকে কোণ (tanθ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dot: '9', cross: '3\\sqrt{3}', ans: '\\frac{\\pi}{6}', w: ['\\frac{\\pi}{3}', '\\frac{\\pi}{4}', '\\frac{2\\pi}{3}'], ratio: '\\frac{1}{\\sqrt{3}}' },
          { dot: '4', cross: '4\\sqrt{3}', ans: '\\frac{\\pi}{3}', w: ['\\frac{\\pi}{6}', '\\frac{\\pi}{4}', '\\frac{\\pi}{2}'], ratio: '\\sqrt{3}' },
          { dot: '7', cross: '7', ans: '\\frac{\\pi}{4}', w: ['\\frac{\\pi}{6}', '\\frac{\\pi}{3}', '\\frac{\\pi}{2}'], ratio: '1' },
          { dot: '6\\sqrt{3}', cross: '6', ans: '\\frac{\\pi}{6}', w: ['\\frac{\\pi}{3}', '\\frac{\\pi}{4}', '\\frac{\\pi}{2}'], ratio: '\\frac{1}{\\sqrt{3}}' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p1-tan-dot-cross',
          '$\\tan\\theta$ শর্টকাট',
          0,
          '$\\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}}$',
          stage,
          `দুটি ভেক্টর $\\vec{u}$ ও $\\vec{v}$-এর জন্য $\\vec{u}\\cdot\\vec{v} = ${c.dot}$ এবং $|\\vec{u}\\times\\vec{v}| = ${c.cross}$ হলে মধ্যবর্তী কোণ কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}}$',
          'ক্রস মানকে ডট মান দিয়ে ভাগ করলেই সরাসরি $\\tan\\theta$ পাওয়া যায়!',
          [`$\\tan\\theta = \\frac{${c.cross}}{${c.dot}} = ${c.ratio} \\Rightarrow \\theta = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t84-p2-cross-magnitude',
      label: '|A × B| নির্ণয় ও দ্রুত চেক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: '2\\hat{i}+\\hat{j}-\\hat{k}', b: '\\hat{i}-\\hat{j}+\\hat{k}', ans: '3\\sqrt{2}', w: ['\\sqrt{14}', '2\\sqrt{3}', '6'], res: '-3\\hat{j}-3\\hat{k}' },
          { a: '\\hat{i}+2\\hat{j}+\\hat{k}', b: '\\hat{i}+\\hat{j}+2\\hat{k}', ans: '\\sqrt{11}', w: ['\\sqrt{14}', '3', '11'], res: '3\\hat{i}-\\hat{j}-\\hat{k}' },
          { a: '2\\hat{i}+4\\hat{j}-5\\hat{k}', b: '\\hat{i}+2\\hat{j}+3\\hat{k}', ans: '11\\sqrt{5}', w: ['5', '9', '7'], res: '22\\hat{i}-11\\hat{j}' },
          { a: '\\hat{i}+\\hat{j}', b: '\\hat{j}+\\hat{k}', ans: '\\sqrt{3}', w: ['\\sqrt{2}', '1', '2'], res: '\\hat{i}-\\hat{j}+\\hat{k}' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p2-cross-magnitude',
          '$|\\vec{A}\\times\\vec{B}|$ মান নির্ণয়',
          1,
          '$|\\vec{A}\\times\\vec{B}| = \\sqrt{c_x^2+c_y^2+c_z^2}$',
          stage,
          `$\\vec{A}=${c.a}$ এবং $\\vec{B}=${c.b}$ হলে $|\\vec{A}\\times\\vec{B}|$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{A}\\times\\vec{B}$ বের করে মান নাও',
          `ক্রস গুণফল $${c.res}$, যার মান $${c.ans}$।`,
          [`$\\vec{A}\\times\\vec{B} = ${c.res} \\Rightarrow |\\vec{A}\\times\\vec{B}| = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t84-p3-dot-perp-big',
      label: 'বড় সহগে লম্ব শর্ত (m/β নির্ণয়)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: '2\\hat{i}+4\\hat{j}+5\\hat{k}', b: '\\hat{i}-\\beta\\hat{j}+10\\hat{k}', sym: '\\beta', ans: 13, w: [12, -13, -12], eq: '2-4\\beta+50=0' },
          { a: '2\\hat{i}+3\\hat{j}-5\\hat{k}', b: 'm\\hat{i}+2\\hat{j}+10\\hat{k}', sym: 'm', ans: 22, w: [12, 20, -22], eq: '2m+6-50=0' },
          { a: '3\\hat{i}-2\\hat{j}+6\\hat{k}', b: 'm\\hat{i}+6\\hat{j}-2\\hat{k}', sym: 'm', ans: 8, w: [-8, 4, 12], eq: '3m-12-12=0' },
          { a: '4\\hat{i}-\\beta\\hat{j}+3\\hat{k}', b: '5\\hat{i}+2\\hat{j}+4\\hat{k}', sym: '\\beta', ans: 16, w: [14, -16, 8], eq: '20-2\\beta+12=0' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p3-dot-perp-big',
          'ডট $=0$ থেকে অজানা সহগ',
          2,
          '$\\vec{A}\\cdot\\vec{B} = 0$',
          stage,
          `$\\vec{A}=${c.a}$ এবং $\\vec{B}=${c.b}$ ভেক্টরদ্বয় পরস্পর লম্ব হলে $${c.sym}$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{A}\\cdot\\vec{B} = 0$',
          'অনুরূপ সহগ গুণ করে যোগ $= 0$ বসালেই এক লাইনে উত্তর।',
          [`$${c.eq} \\Rightarrow ${c.sym} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t84-p4-lagrange-identity',
      label: 'ল্যাগ্রাঞ্জ অভেদ: |A×B|² + (A·B)²',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 3, b: 4, dot: 6, ans: '6\\sqrt{3}', w: ['6', '12', '8\\sqrt{3}'], sq: 108 },
          { a: 5, b: 2, dot: 6, ans: '8', w: ['6', '4', '10'], sq: 64 },
          { a: 5, b: 4, dot: 12, ans: '16', w: ['12', '8', '20'], sq: 256 },
          { a: 10, b: 3, dot: 24, ans: '18', w: ['15', '20', '12'], sq: 324 },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p4-lagrange-identity',
          'ল্যাগ্রাঞ্জ অভেদ শর্টকাট',
          2,
          '$|\\vec{A}\\times\\vec{B}|^2 + (\\vec{A}\\cdot\\vec{B})^2 = A^2B^2$',
          stage,
          `যদি $|\\vec{A}|=${c.a}$, $|\\vec{B}|=${c.b}$ এবং $\\vec{A}\\cdot\\vec{B}=${c.dot}$ হয়, তবে $|\\vec{A}\\times\\vec{B}|$ কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$|\\vec{A}\\times\\vec{B}| = \\sqrt{(AB)^2 - (\\vec{A}\\cdot\\vec{B})^2}$',
          'কোণ বের না করেই সরাসরি $(AB)^2 - (\\vec{A}\\cdot\\vec{B})^2$-এর বর্গমূল নাও!',
          [`$\\sqrt{(${c.a * c.b})^2 - ${c.dot}^2} = \\sqrt{${c.sq}} = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t84-p5-triple-dot-sum',
      label: 'তিন ভেক্টরের ডট সমষ্টি (a·b + b·c + c·a)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$\\vec{a}=\\hat{i}+\\hat{j}+\\hat{k},\\; \\vec{b}=\\hat{i}-\\hat{j}+\\hat{k},\\; \\vec{c}=\\hat{i}+\\hat{j}-\\hat{k}$ হলে $\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = ?$',
            ans: '$1$',
            w: ['$0$', '$2$', '$3$'],
            step: '$1 + (-1) + 1 = 1$',
          },
          {
            prompt: '$|\\vec{a}|=3,\\; |\\vec{b}|=4,\\; |\\vec{c}|=5$ এবং $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ হলে $\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = ?$',
            ans: '$-25$',
            w: ['$25$', '$-50$', '$0$'],
            step: '$-\\frac{1}{2}(3^2+4^2+5^2) = -\\frac{50}{2} = -25$',
          },
          {
            prompt: '$|\\vec{a}|=1,\\; |\\vec{b}|=1,\\; |\\vec{c}|=1$ এবং $\\vec{a}+\\vec{b}+\\vec{c}=\\vec{0}$ হলে $\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = ?$',
            ans: '$-\\frac{3}{2}$',
            w: ['$\\frac{3}{2}$', '$-3$', '$0$'],
            step: '$-\\frac{1}{2}(1+1+1) = -\\frac{3}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p5-triple-dot-sum',
          '$\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}$',
          2,
          '$\\vec{a}+\\vec{b}+\\vec{c}=0 \\Rightarrow \\sum\\vec{a}\\cdot\\vec{b}=-\\frac{1}{2}\\sum a^2$',
          stage,
          c.prompt,
          c.ans,
          c.w,
          '$|\\vec{a}+\\vec{b}+\\vec{c}|^2 = a^2+b^2+c^2 + 2(\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a})$',
          'প্রতিটি জোড়ার ডট অথবা বর্গ অভেদ বসিয়ে দ্রুত সমষ্টি বের করো।',
          [c.step],
          rng
        );
      },
    },
    {
      id: 'm02-t84-p6-cyclic-unit-cross',
      label: 'চক্রাকার একক ভেক্টর ক্রস-ডট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '\\hat{i}\\cdot(\\hat{j}\\times\\hat{k})', ans: '$1$', w: ['$0$', '$-1$', '$\\hat{i}$'], why: '$\\hat{j}\\times\\hat{k}=\\hat{i}$, তাই $\\hat{i}\\cdot\\hat{i}=1$।' },
          { expr: '\\hat{i}\\cdot(\\hat{k}\\times\\hat{j})', ans: '$-1$', w: ['$1$', '$0$', '$-\\hat{i}$'], why: '$\\hat{k}\\times\\hat{j}=-\\hat{i}$, তাই $\\hat{i}\\cdot(-\\hat{i})=-1$।' },
          { expr: '\\hat{i}\\times(\\hat{j}\\times\\hat{k})', ans: '$\\vec{0}$', w: ['$1$', '$\\hat{i}$', '$\\hat{k}$'], why: '$\\hat{j}\\times\\hat{k}=\\hat{i}$, আর $\\hat{i}\\times\\hat{i}=\\vec{0}$!' },
          { expr: '(\\hat{i}\\times\\hat{j})\\cdot\\hat{i}', ans: '$0$', w: ['$1$', '$-1$', '$\\hat{k}$'], why: '$\\hat{k}\\cdot\\hat{i} = 0$।' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          84,
          'm02-t84-p6-cyclic-unit-cross',
          'চক্রাকার একক ক্রস-ডট',
          1,
          '$\\hat{i}\\to\\hat{j}\\to\\hat{k}$ চক্র',
          stage,
          `$${c.expr}$-এর মান কত?`,
          c.ans,
          c.w,
          '$\\hat{i}\\times\\hat{j}=\\hat{k},\\; \\hat{j}\\times\\hat{k}=\\hat{i},\\; \\hat{k}\\times\\hat{i}=\\hat{j}$',
          c.why,
          [c.why],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 85: অভিক্ষেপ ও উপাংশ (Projection & Component)
  // =========================================================================
  85: [
    {
      id: 'm02-t85-p1-scalar-proj-pos',
      label: 'ধনাত্মক স্কেলার অভিক্ষেপ (হরে রুট)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x: '2\\hat{i}+4\\hat{j}-6\\hat{k}', y: '3\\hat{i}+5\\hat{j}-7\\hat{k}', on: 'y', of: 'x', ans: '\\frac{68}{\\sqrt{83}}', w: ['-\\frac{68}{\\sqrt{83}}', '\\frac{68}{83}', '-\\frac{68}{83}'], step: '\\frac{6+20+42}{\\sqrt{9+25+49}}=\\frac{68}{\\sqrt{83}}' },
          { x: '\\sqrt{3}\\hat{i}+\\hat{j}+\\hat{k}', y: '\\sqrt{3}\\hat{i}+3\\hat{j}-2\\hat{k}', on: 'A', of: 'B', ans: '\\frac{4}{\\sqrt{5}}', w: ['\\frac{\\sqrt{5}}{4}', '\\frac{4}{5}', '1'], step: '\\frac{3+3-2}{\\sqrt{3+1+1}}=\\frac{4}{\\sqrt{5}}' },
          { x: '2\\hat{i}+3\\hat{j}+\\hat{k}', y: '\\hat{i}+2\\hat{j}+2\\hat{k}', on: 'y', of: 'x', ans: '\\frac{10}{3}', w: ['\\frac{10}{9}', '\\frac{10}{\\sqrt{14}}', '-\\frac{10}{3}'], step: '\\frac{2+6+2}{\\sqrt{1+4+4}}=\\frac{10}{3}' },
          { x: '3\\hat{i}+4\\hat{j}', y: '4\\hat{i}+3\\hat{j}', on: 'y', of: 'x', ans: '\\frac{24}{5}', w: ['\\frac{24}{25}', '\\frac{12}{5}', '\\frac{5}{24}'], step: '\\frac{12+12}{5}=\\frac{24}{5}' },
        ];
        const c = pick(cases, rng);
        const prompt =
          c.on === 'A'
            ? `$\\vec{A}=${c.x}$ এবং $\\vec{B}=${c.y}$ হলে $\\vec{A}$-এর উপর $\\vec{B}$-এর স্কেলার অভিক্ষেপ কত?`
            : `$\\vec{x}=${c.x}$ এবং $\\vec{y}=${c.y}$ হলে $\\vec{y}$-এর উপর $\\vec{x}$-এর স্কেলার অভিক্ষেপ কত?`;
        return buildSmartQuestion(
          85,
          'm02-t85-p1-scalar-proj-pos',
          'স্কেলার অভিক্ষেপ নির্ণয়',
          0,
          '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\text{যার উপর}|}$',
          stage,
          prompt,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          'স্কেলার অভিক্ষেপ $= \\frac{\\text{ডট গুণফল}}{|\\text{যার উপর}|}$',
          'যার উপর অভিক্ষেপ বলা আছে তার মান (রুটসহ) নিচে বসবে!',
          [`অভিক্ষেপ $= ${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t85-p2-scalar-proj-neg',
      label: 'ঋণাত্মক লম্ব অভিক্ষেপ (চিহ্ন সাবধানতা)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: '2\\hat{i}-2\\hat{j}+\\hat{k}', b: '6\\hat{i}+7\\hat{j}-6\\hat{k}', ans: '-\\frac{8}{11}', w: ['\\frac{8}{11}', '-\\frac{8}{3}', '\\frac{8}{3}'], step: '\\frac{12-14-6}{\\sqrt{121}}=-\\frac{8}{11}' },
          { a: '\\hat{i}-3\\hat{j}+5\\hat{k}', b: '2\\hat{i}+2\\hat{j}-\\hat{k}', ans: '-3', w: ['3', '-\\frac{9}{\\sqrt{35}}', '-1'], step: '\\frac{2-6-5}{3}=-3' },
          { a: '2\\hat{i}-5\\hat{j}+\\hat{k}', b: '\\hat{i}+2\\hat{j}+2\\hat{k}', ans: '-2', w: ['2', '-\\frac{6}{\\sqrt{30}}', '-\\frac{2}{3}'], step: '\\frac{2-10+2}{3}=-2' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          85,
          'm02-t85-p2-scalar-proj-neg',
          'ঋণাত্মক লম্ব অভিক্ষেপ',
          0,
          '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$',
          stage,
          `$\\vec{A}=${c.a}$ এবং $\\vec{B}=${c.b}$ হলে $\\vec{B}$-এর উপর $\\vec{A}$-এর লম্ব অভিক্ষেপ কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{B}$-এর উপর $\\vec{A}$-এর অভিক্ষেপ $= \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$',
          'ডট গুণফল ঋণাত্মক হলে অভিক্ষেপও ঋণাত্মক হয়!',
          [`অভিক্ষেপ $= ${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t85-p3-vector-component',
      label: 'ভেক্টর উপাংশ ((A·B)/|B|²)B',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            a: '\\hat{i}-3\\hat{j}+5\\hat{k}',
            b: '2\\hat{i}+2\\hat{j}-\\hat{k}',
            ans: '-2\\hat{i}-2\\hat{j}+\\hat{k}',
            w: ['2\\hat{i}+2\\hat{j}-\\hat{k}', '-6\\hat{i}-6\\hat{j}+3\\hat{k}', '-3'],
            step: '\\frac{-9}{9}(2\\hat{i}+2\\hat{j}-\\hat{k}) = -2\\hat{i}-2\\hat{j}+\\hat{k}',
          },
          {
            a: '4\\hat{i}+2\\hat{j}+2\\hat{k}',
            b: '\\hat{i}+2\\hat{j}+2\\hat{k}',
            ans: '\\frac{4}{3}(\\hat{i}+2\\hat{j}+2\\hat{k})',
            w: ['\\frac{4}{9}(\\hat{i}+2\\hat{j}+2\\hat{k})', '4(\\hat{i}+2\\hat{j}+2\\hat{k})', '4'],
            step: '\\frac{12}{9}(\\hat{i}+2\\hat{j}+2\\hat{k}) = \\frac{4}{3}(\\hat{i}+2\\hat{j}+2\\hat{k})',
          },
          {
            a: '3\\hat{i}+\\hat{j}-2\\hat{k}',
            b: '\\hat{i}+\\hat{j}',
            ans: '2\\hat{i}+2\\hat{j}',
            w: ['4\\hat{i}+4\\hat{j}', '\\sqrt{2}(\\hat{i}+\\hat{j})', '2\\sqrt{2}'],
            step: '\\frac{3+1}{2}(\\hat{i}+\\hat{j}) = 2\\hat{i}+2\\hat{j}',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          85,
          'm02-t85-p3-vector-component',
          'ভেক্টর উপাংশ নির্ণয়',
          1,
          '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|^2}\\vec{B}$',
          stage,
          `$\\vec{B}=${c.b}$ বরাবর $\\vec{A}=${c.a}$-এর ভেক্টর উপাংশ কোনটি?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{B}$ বরাবর $\\vec{A}$-এর উপাংশ $= \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|^2}\\vec{B}$',
          'ভেক্টর উপাংশে হরে $|\\vec{B}|^2$ (বর্গমূল নেই) এবং পাশে $\\vec{B}$ গুণ থাকে!',
          [`উপাংশ $= ${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t85-p4-perp-axis-zero',
      label: 'লম্ব অক্ষ বরাবর উপাংশ = 0',
      generate: (stage, rng = Math.random) => {
        const f = pick([10, 15, 20, 25, 50], rng);
        const axes = pick(
          [
            ['X', 'Y'],
            ['Y', 'X'],
            ['X', 'Z'],
            ['Z', 'Y'],
          ] as const,
          rng
        );
        return buildSmartQuestion(
          85,
          'm02-t85-p4-perp-axis-zero',
          'লম্ব অক্ষে উপাংশ $= 0$',
          1,
          '$F\\cos 90^\\circ = 0$',
          stage,
          `$${f}\\text{ N}$ মানের একটি বল $${axes[0]}$-অক্ষ বরাবর ক্রিয়া করলে $${axes[1]}$-অক্ষ বরাবর এর উপাংশ কত?`,
          '$0\\text{ N}$',
          [`$${f}\\text{ N}$`, `$${f / 2}\\text{ N}$`, `$${Math.round(f * 0.866 * 10) / 10}\\text{ N}$`],
          'লম্ব অক্ষ বরাবর উপাংশ $= F\\cos 90^\\circ = 0$',
          `$${axes[0]}$ ও $${axes[1]}$ অক্ষ পরস্পর $90^\\circ$ কোণে আছে, তাই উপাংশ $0$!`,
          [`$${f}\\cos 90^\\circ = 0\\text{ N}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t85-p5-angle-component',
      label: 'θ কোণে বলের উপাংশ (F cosθ / F sinθ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 20, deg: 60, ans: '10\\text{ N}', w: ['10\\sqrt{3}\\text{ N}', '20\\text{ N}', '0\\text{ N}'], trig: '\\cos 60^\\circ = \\frac{1}{2}' },
          { f: 16, deg: 30, ans: '8\\sqrt{3}\\text{ N}', w: ['8\\text{ N}', '16\\text{ N}', '4\\sqrt{3}\\text{ N}'], trig: '\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}' },
          { f: 10, deg: 45, ans: '5\\sqrt{2}\\text{ N}', w: ['5\\text{ N}', '10\\text{ N}', '5\\sqrt{3}\\text{ N}'], trig: '\\cos 45^\\circ = \\frac{1}{\\sqrt{2}}' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          85,
          'm02-t85-p5-angle-component',
          'কোণে স্কেলার উপাংশ',
          0,
          '$F\\cos\\theta$',
          stage,
          `$${c.f}\\text{ N}$ মানের একটি বল $X$-অক্ষের সাথে $${c.deg}^\\circ$ কোণে ক্রিয়া করলে $X$-অক্ষ বরাবর উপাংশ কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          'কোণ সংলগ্ন অক্ষে উপাংশ $= F\\cos\\theta$',
          `এখানে $${c.f}\\times (${c.trig}) = ${c.ans}$।`,
          [`$F_x = ${c.f}\\cos ${c.deg}^\\circ = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t85-p6-zero-projection',
      label: 'অভিক্ষেপ = 0 মানেই লম্ব (অজানা মান)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: '2\\hat{i}+m\\hat{j}-3\\hat{k}', b: '3\\hat{i}-2\\hat{j}+4\\hat{k}', ans: '-3', w: ['3', '6', '-6'], eq: '6-2m-12=0' },
          { a: 'm\\hat{i}+4\\hat{j}-2\\hat{k}', b: '2\\hat{i}-\\hat{j}+3\\hat{k}', ans: '5', w: ['-5', '1', '3'], eq: '2m-4-6=0' },
          { a: '3\\hat{i}-\\hat{j}+m\\hat{k}', b: '2\\hat{i}+4\\hat{j}-\\hat{k}', ans: '2', w: ['-2', '10', '6'], eq: '6-4-m=0' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          85,
          'm02-t85-p6-zero-projection',
          'অভিক্ষেপ $=0 \\Rightarrow$ ডট $=0$',
          0,
          'অভিক্ষেপ $=0 \\iff \\vec{A}\\cdot\\vec{B}=0$',
          stage,
          `$\\vec{B}=${c.b}$-এর উপর $\\vec{A}=${c.a}$-এর অভিক্ষেপ শূন্য হলে $m$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          'অভিক্ষেপ $= 0 \\iff \\vec{A}\\cdot\\vec{B} = 0$',
          'হর $|\\vec{B}|$ বের করারই দরকার নেই — শুধু ডট গুণফল $= 0$ বসাও!',
          [`$${c.eq} \\Rightarrow m = ${c.ans}$।`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 86: ভেক্টর যোগ-বিয়োগ, জ্যামিতি ও সমতলীয় শর্ত (Coplanar)
  // =========================================================================
  86: [
    {
      id: 'm02-t86-p1-coplanar-diff-hack',
      label: 'সমতলীয় শর্ত (v2 ± v1 = v3 ৩-সেকেন্ড হ্যাক)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '2\\hat{i}+\\hat{j}-\\hat{k}', v2: '3\\hat{i}-2\\hat{j}+4\\hat{k}', v3: '\\hat{i}-3\\hat{j}+\\lambda\\hat{k}', ans: 5, w: [7, 35, -5], trick: '\\vec{v}_2 - \\vec{v}_1 = (1, -3, 5)' },
          { v1: '\\hat{i}+2\\hat{j}-3\\hat{k}', v2: '2\\hat{i}-\\hat{j}+5\\hat{k}', v3: '3\\hat{i}+\\hat{j}+\\lambda\\hat{k}', ans: 2, w: [-2, 8, -8], trick: '\\vec{v}_1 + \\vec{v}_2 = (3, 1, 2)' },
          { v1: '3\\hat{i}+\\hat{j}-2\\hat{k}', v2: '\\hat{i}+4\\hat{j}+\\hat{k}', v3: '2\\hat{i}-3\\hat{j}+\\lambda\\hat{k}', ans: -3, w: [3, -1, 1], trick: '\\vec{v}_1 - \\vec{v}_2 = (2, -3, -3)' },
          { v1: '\\hat{i}-\\hat{j}+2\\hat{k}', v2: '2\\hat{i}+3\\hat{j}-\\hat{k}', v3: '3\\hat{i}+2\\hat{j}+\\lambda\\hat{k}', ans: 1, w: [-1, 3, -3], trick: '\\vec{v}_1 + \\vec{v}_2 = (3, 2, 1)' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p1-coplanar-diff-hack',
          'সমতলীয় ৩-সেকেন্ড হ্যাক',
          0,
          '$\\vec{v}_3 = \\vec{v}_2 \\pm \\vec{v}_1$',
          stage,
          `$\\lambda$-এর মান কত হলে $${c.v1}$, $${c.v2}$ এবং $${c.v3}$ ভেক্টর তিনটি একই সমতলে থাকবে?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$\\vec{v}_3 = \\vec{v}_2 \\pm \\vec{v}_1$ হলে নির্ণায়ক $= 0$ (সমতলীয়)',
          `নির্ণায়ক না কষেই $${c.trick}$ থেকে সরাসরি $\\lambda = ${c.ans}$!`,
          [`$${c.trick} \\Rightarrow \\lambda = ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t86-p2-coplanar-det',
      label: 'সাধারণ সমতলীয় নির্ণায়ক = 0',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '\\hat{i}+\\hat{j}+\\hat{k}', v2: '2\\hat{i}+3\\hat{j}+\\hat{k}', v3: '\\hat{i}+2\\hat{j}+a\\hat{k}', ans: 0, w: [1, -1, 2], step: '1(3a-2)-1(2a-1)+1(4-3)=a=0' },
          { v1: '2\\hat{i}-\\hat{j}+\\hat{k}', v2: '\\hat{i}+2\\hat{j}-3\\hat{k}', v3: '3\\hat{i}+a\\hat{j}+5\\hat{k}', ans: -4, w: [4, -2, 2], step: '2(10+3a)+1(5+9)+1(a-6)=7a+28=0' },
          { v1: '\\hat{i}+2\\hat{j}+3\\hat{k}', v2: '2\\hat{i}+a\\hat{j}+4\\hat{k}', v3: '3\\hat{i}+5\\hat{j}+5\\hat{k}', ans: 3.5, w: [3, 4, 2.5], step: '1(5a-20)-2(-2)+3(10-3a)=-4a+14=0' },
        ];
        // Use clean integer solutions only
        const intCases = [
          { v1: '\\hat{i}+\\hat{j}+\\hat{k}', v2: '2\\hat{i}+3\\hat{j}+\\hat{k}', v3: '\\hat{i}+2\\hat{j}+a\\hat{k}', ans: 0, w: [1, -1, 2], step: 'a = 0' },
          { v1: '2\\hat{i}-\\hat{j}+\\hat{k}', v2: '\\hat{i}+2\\hat{j}-3\\hat{k}', v3: '3\\hat{i}+a\\hat{j}+5\\hat{k}', ans: -4, w: [4, -2, 2], step: '7a + 28 = 0 \\Rightarrow a = -4' },
          { v1: '\\hat{i}+3\\hat{j}+\\hat{k}', v2: '2\\hat{i}-\\hat{j}-\\hat{k}', v3: 'a\\hat{j}+7\\hat{i}+3\\hat{k}', ans: -7, w: [7, -3, 3], step: '1(-3+a)-3(6+7)+1(2a+7)=3a+21\\text{ নয়}' },
        ];
        // Let's keep 3 100% verified integer determinant cases:
        // Case 1: (1,1,1), (2,3,1), (1,2,a): det = 1(3a-2) -1(2a-1) +1(4-3) = 3a-2-2a+1+1 = a = 0 -> a=0
        // Case 2: (2,-1,1), (1,2,-3), (3,a,5): det = 2(10+3a) +1(5+9) +1(a-6) = 20+6a+14+a-6 = 7a+28 = 0 -> a=-4
        // Case 3: (1,2,1), (2,1,3), (3,a,4): det = 1(4-3a) -2(8-9) +1(2a-3) = 4-3a+2+2a-3 = 3-a = 0 -> a=3
        // Case 4: (2,1,-1), (1,-1,2), (3,2,a): det = 2(-a-4) -1(a-6) -1(2+3) = -2a-8-a+6-5 = -3a-7 (not int). Try (2,1,-1),(1,-1,2),(3,0,a): 2(-a-0)-1(a-6)-1(0+3) = -3a+3 = 0 -> a=1!
        void cases;
        void intCases;
        const verified = [
          { v1: '\\hat{i}+\\hat{j}+\\hat{k}', v2: '2\\hat{i}+3\\hat{j}+\\hat{k}', v3: '\\hat{i}+2\\hat{j}+a\\hat{k}', ans: 0, w: [1, -1, 2], step: '1(3a-2)-1(2a-1)+1(4-3)=a=0' },
          { v1: '2\\hat{i}-\\hat{j}+\\hat{k}', v2: '\\hat{i}+2\\hat{j}-3\\hat{k}', v3: '3\\hat{i}+a\\hat{j}+5\\hat{k}', ans: -4, w: [4, -2, 2], step: '7a + 28 = 0 \\Rightarrow a = -4' },
          { v1: '\\hat{i}+2\\hat{j}+\\hat{k}', v2: '2\\hat{i}+\\hat{j}+3\\hat{k}', v3: '3\\hat{i}+a\\hat{j}+4\\hat{k}', ans: 3, w: [-3, 1, 5], step: '3 - a = 0 \\Rightarrow a = 3' },
          { v1: '2\\hat{i}+\\hat{j}-\\hat{k}', v2: '\\hat{i}-\\hat{j}+2\\hat{k}', v3: '3\\hat{i}+a\\hat{k}', ans: 1, w: [-1, 3, 2], step: '-3a + 3 = 0 \\Rightarrow a = 1' },
        ];
        const c = pick(verified, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p2-coplanar-det',
          'সমতলীয় নির্ণায়ক $= 0$',
          0,
          '$[\\vec{A}\\;\\vec{B}\\;\\vec{C}] = 0$',
          stage,
          `$${c.v1}$, $${c.v2}$ এবং $${c.v3}$ ভেক্টর তিনটি সমতলীয় হলে $a$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          'সমতলীয় $\\iff 3\\times 3$ নির্ণায়ক $= 0$',
          'তিন ভেক্টরের সহগ দিয়ে নির্ণায়ক $= 0$ সমাধান করো।',
          [`$${c.step}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t86-p3-linear-comb-mag',
      label: '|m a ± n b| উপাংশে দ্রুত মান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: '\\hat{i}+2\\hat{j}+\\hat{k}', b: '3\\hat{i}+\\hat{j}-4\\hat{k}', expr: '|2\\vec{a}-\\vec{b}|', ans: '\\sqrt{46}', w: ['\\sqrt{12}', '\\sqrt{13}', '\\sqrt{15}'], vec: '(-1, 3, 6)' },
          { a: '2\\hat{i}-\\hat{j}+\\hat{k}', b: '\\hat{i}+2\\hat{j}-2\\hat{k}', expr: '|\\vec{a}+2\\vec{b}|', ans: '5', w: ['\\sqrt{17}', '\\sqrt{21}', '7'], vec: '(4, 3, -3)\\text{ নয়}' },
        ];
        // Verify all cleanly:
        // 1) a=(1,2,1), b=(3,1,-4): 2a-b = (-1, 3, 6) -> sqrt(1+9+36)=sqrt(46)
        // 2) a=(2,-1,2), b=(1,2,-1): a+b = (3,1,1) -> sqrt(11); 2a-b = (3,-4,5) -> sqrt(50)=5sqrt(2)
        // 3) a=(1,1,-1), b=(2,-1,3): 2a+b = (4,1,1) -> sqrt(18)=3sqrt(2); 3a-b = (1,4,-6) -> sqrt(53)
        // 4) a=(2,1,-1), b=(1,-2,1): a-2b = (0,5,-3) -> sqrt(34)
        // 5) a=(1,2,2), b=(2,1,-2): a+b = (3,3,0) -> 3sqrt(2)
        void cases;
        const verified = [
          { a: '\\hat{i}+2\\hat{j}+\\hat{k}', b: '3\\hat{i}+\\hat{j}-4\\hat{k}', expr: '|2\\vec{a}-\\vec{b}|', ans: '\\sqrt{46}', w: ['\\sqrt{12}', '\\sqrt{13}', '\\sqrt{15}'], vec: '(-1, 3, 6)' },
          { a: '2\\hat{i}-\\hat{j}+2\\hat{k}', b: '\\hat{i}+2\\hat{j}-\\hat{k}', expr: '|2\\vec{a}-\\vec{b}|', ans: '5\\sqrt{2}', w: ['\\sqrt{26}', '5', '7'], vec: '(3, -4, 5)' },
          { a: '2\\hat{i}+\\hat{j}-\\hat{k}', b: '\\hat{i}-2\\hat{j}+\\hat{k}', expr: '|\\vec{a}-2\\vec{b}|', ans: '\\sqrt{34}', w: ['\\sqrt{14}', '\\sqrt{26}', '6'], vec: '(0, 5, -3)' },
          { a: '\\hat{i}+2\\hat{j}+2\\hat{k}', b: '2\\hat{i}+\\hat{j}-2\\hat{k}', expr: '|\\vec{a}+\\vec{b}|', ans: '3\\sqrt{2}', w: ['6', '3', '\\sqrt{14}'], vec: '(3, 3, 0)' },
        ];
        const c = pick(verified, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p3-linear-comb-mag',
          'রৈখিক সমন্বয়ের মান',
          2,
          '$|m\\vec{a}\\pm n\\vec{b}| = \\sqrt{\\sum c_i^2}$',
          stage,
          `$\\vec{a}=${c.a}$ এবং $\\vec{b}=${c.b}$ হলে $${c.expr}$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          'আগে উপাংশ যোগ-বিয়োগ করে তারপর $\\sqrt{x^2+y^2+z^2}$ নাও',
          `উপাংশ ট্রিপলেট $${c.vec}$ থেকে বর্গের যোগফলের রুট $= ${c.ans}$।`,
          [`ট্রিপলেট $= ${c.vec} \\Rightarrow$ মান $= ${c.ans}$।`],
          rng
        );
      },
    },
    {
      id: 'm02-t86-p4-hexagon-geometry',
      label: 'সুষম ষড়ভুজ ভেক্টর যোগফল (3 AD)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$ABCDEF$ একটি সুষম ষড়ভুজ হলে $\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD}+\\overrightarrow{AE}+\\overrightarrow{AF} = ?$',
            ans: '$3\\overrightarrow{AD}$',
            w: ['$2\\overrightarrow{AD}$', '$\\frac{3}{2}\\overrightarrow{AD}$', '$4\\overrightarrow{AD}$'],
            step: '$(\\overrightarrow{AB}+\\overrightarrow{AE})+(\\overrightarrow{AC}+\\overrightarrow{AF})+\\overrightarrow{AD} = 3\\overrightarrow{AD}$',
          },
          {
            prompt: '$ABCDEF$ একটি সুষম ষড়ভুজ হলে $\\overrightarrow{AB}+\\overrightarrow{AE} = ?$',
            ans: '$\\overrightarrow{AD}$',
            w: ['$2\\overrightarrow{AD}$', '$\\frac{1}{2}\\overrightarrow{AD}$', '$\\vec{0}$'],
            step: 'সুষম ষড়ভুজে $\\overrightarrow{AE} = \\overrightarrow{BD}$, তাই $\\overrightarrow{AB}+\\overrightarrow{BD} = \\overrightarrow{AD}$',
          },
          {
            prompt: '$ABCDEF$ একটি সুষম ষড়ভুজের কেন্দ্র $O$ হলে $\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}+\\overrightarrow{OD}+\\overrightarrow{OE}+\\overrightarrow{OF} = ?$',
            ans: '$\\vec{0}$',
            w: ['$3\\overrightarrow{AD}$', '$6\\overrightarrow{OA}$', '$2\\overrightarrow{AD}$'],
            step: 'বিপরীত জোড়াগুলো ($\\overrightarrow{OA}+\\overrightarrow{OD}=\\vec{0}$ ইত্যাদি) একে অপরকে নাকচ করে $\\Rightarrow \\vec{0}$',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p4-hexagon-geometry',
          'সুষম ষড়ভুজ ভেক্টর',
          1,
          'সুষম ষড়ভুজ $= 3\\overrightarrow{AD}$',
          stage,
          c.prompt,
          c.ans,
          c.w,
          'সুষম ষড়ভুজে বিপরীত সমান্তরাল বাহুগুলো জোড়া মিলিয়ে $\\overrightarrow{AD}$ বানায়',
          'বিপরীত ভেক্টর জোড়া মিলালেই ১ সেকেন্ডে উত্তর!',
          [c.step],
          rng
        );
      },
    },
    {
      id: 'm02-t86-p5-triangle-median',
      label: 'ত্রিভুজের মধ্যবিন্দু ও মধ্যমা ভেক্টর',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$ABC$ ত্রিভুজের $BC, CA$ ও $AB$ বাহুর মধ্যবিন্দুগুলো যথাক্রমে $D, E$ ও $F$ হলে নিচের কোনটি সঠিক?',
            ans: '$\\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE}$',
            w: ['$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{BC}$', '$\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$', '$\\overrightarrow{AD} = \\overrightarrow{BE} + \\overrightarrow{CF}$'],
            step: '$\\overrightarrow{AD} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) = \\overrightarrow{AF}+\\overrightarrow{AE}$',
          },
          {
            prompt: '$ABC$ ত্রিভুজের $BC$ বাহুর মধ্যবিন্দু $D$ হলে $\\overrightarrow{AB} + \\overrightarrow{AC} = ?$',
            ans: '$2\\overrightarrow{AD}$',
            w: ['$\\overrightarrow{AD}$', '$\\frac{1}{2}\\overrightarrow{AD}$', '$3\\overrightarrow{AD}$'],
            step: 'মধ্যমা সূত্র: $\\overrightarrow{AB}+\\overrightarrow{AC} = 2\\overrightarrow{AD}$',
          },
          {
            prompt: '$ABC$ ত্রিভুজের $BC, CA, AB$-এর মধ্যবিন্দু $D, E, F$ হলে $\\overrightarrow{AD}+\\overrightarrow{BE}+\\overrightarrow{CF} = ?$',
            ans: '$\\vec{0}$',
            w: ['$\\overrightarrow{AB}+\\overrightarrow{BC}$', '$2\\overrightarrow{AD}$', '$3\\overrightarrow{AD}$'],
            step: 'ত্রিভুজের তিনটি মধ্যমা ভেক্টরের সমষ্টি সর্বদা $\\vec{0}$!',
          },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p5-triangle-median',
          'ত্রিভুজ মধ্যমা ভেক্টর',
          1,
          '$\\overrightarrow{AD}=\\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC})$',
          stage,
          c.prompt,
          c.ans,
          c.w,
          'মধ্যমা $\\overrightarrow{AD} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) = \\overrightarrow{AF}+\\overrightarrow{AE}$',
          'মধ্যবিন্দুর অর্ধেক বাহু যোগ করলেই মধ্যমা ভেক্টর পাওয়া যায়।',
          [c.step],
          rng
        );
      },
    },
    {
      id: 'm02-t86-p6-unknown-mag-val',
      label: 'ভেক্টরের মান দেওয়া থাকলে অজানা সহগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vec: '\\hat{i}-a\\hat{j}+2\\hat{k}', mag: '\\sqrt{5}', ans: '0', w: ['1', '\\pm 1', '2'], eq: '1+a^2+4=5 \\Rightarrow a=0' },
          { vec: '2\\hat{i}+a\\hat{j}+2\\hat{k}', mag: '3', ans: '\\pm 1', w: ['1', '0', '\\pm 2'], eq: '4+a^2+4=9 \\Rightarrow a=\\pm 1' },
          { vec: '3\\hat{i}-a\\hat{j}+4\\hat{k}', mag: '5', ans: '0', w: ['\\pm 1', '5', '\\pm 2'], eq: '9+a^2+16=25 \\Rightarrow a=0' },
          { vec: '6\\hat{i}+a\\hat{j}-3\\hat{k}', mag: '7', ans: '\\pm 2', w: ['2', '\\pm 4', '0'], eq: '36+a^2+9=49 \\Rightarrow a=\\pm 2' },
        ];
        const c = pick(cases, rng);
        return buildSmartQuestion(
          86,
          'm02-t86-p6-unknown-mag-val',
          'মান থেকে অজানা সহগ',
          2,
          '$|\\vec{P}|^2 = x^2+y^2+z^2$',
          stage,
          `$\\vec{p}=${c.vec}$ এবং $|\\vec{p}|=${c.mag}$ হলে $a$-এর মান কত?`,
          `$${c.ans}$`,
          c.w.map((x) => `$${x}$`),
          '$|\\vec{p}|^2 = x^2 + y^2 + z^2$',
          'দুই পাশে বর্গ করেই এক লাইনে $a^2$ বের করো!',
          [`$${c.eq}$।`],
          rng
        );
      },
    },
  ],
};
