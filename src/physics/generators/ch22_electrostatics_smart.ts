import type { GeneratedQuestion, QuizExplanation, SmartPatternDef } from '../types';
import { buildSmartMcq as buildSmartMcqBase, pickOne } from './helpers';

interface ElectrostaticsSmartInput {
  signature: string;
  typeId: number;
  patternId: string;
  patternLabel: string;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  correct: string;
  distractors: readonly string[];
  explanation: QuizExplanation;
  rng: () => number;
}

function buildSmartMcq(input: ElectrostaticsSmartInput): GeneratedQuestion {
  const stageMatch = input.signature.match(/-(core|mistakes|infinite)$/);
  const stage = (stageMatch ? stageMatch[1] : 'core') as 'core' | 'mistakes' | 'infinite';
  return {
    ...buildSmartMcqBase({
      signature: input.signature,
      typeId: input.typeId,
      formulaIndex: input.formulaIndex,
      formulaLabel: input.formulaLabel,
      prompt: input.prompt,
      correct: input.correct,
      distractors: input.distractors,
      explanation: input.explanation,
      rng: input.rng,
      stage,
    }),
    patternId: input.patternId,
    patternLabel: input.patternLabel,
  };
}

/**
 * Physics 2nd Paper — Chapter 2: স্থির তড়িৎ (Electrostatics)
 * 42 Parametric 3-Stage Smart Practice Patterns (Types 114–120 × 6 patterns each).
 */
export const CH22_ELECTROSTATICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 114: আধান, কোয়ান্টায়ন, তল ঘনত্ব ও চার্জ স্থানান্তর (6 patterns)
  // =========================================================================
  114: [
    {
      id: 'es114-p1-quantization',
      label: 'আধানের কোয়ান্টায়ন যাচাই ($Q = ne$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, q: '3.2', bad: ['2.4', '4.2', '5.0'] },
          { n: 3, q: '4.8', bad: ['3.6', '5.2', '6.0'] },
          { n: 4, q: '6.4', bad: ['5.4', '7.0', '4.2'] },
          { n: 5, q: '8.0', bad: ['6.8', '7.2', '9.0'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p1-quantization',
          patternLabel: 'আধানের কোয়ান্টায়ন যাচাই ($Q = ne$)',
          formulaIndex: 0,
          formulaLabel: '$Q = ne$',
          signature: `es114-p1-${c.n}-${stage}`,
          prompt: `আধানের কোয়ান্টায়ন নীতি অনুযায়ী নিচের কোন চার্জটি কোনো বস্তুতে থাকা সম্ভব? ($e = 1.6\\times 10^{-19}\\text{ C}$)`,
          correct: `$${c.q}\\times 10^{-19}\\text{ C}$`,
          distractors: c.bad.map((b) => `$${b}\\times 10^{-19}\\text{ C}$`),
          explanation: {
            formulaUsed: '$n = \\frac{Q}{e} \\in \\mathbb{Z}^+$',
            whyThisValue: `$${c.q} / 1.6 = ${c.n}$ একটি পূর্ণসংখ্যা; বাকিগুলো ভগ্নাংশ।`,
            steps: [`$n = \\frac{${c.q}\\times 10^{-19}}{1.6\\times 10^{-19}} = ${c.n}$ (পূর্ণসংখ্যা)`],
          },
          rng,
        });
      },
    },
    {
      id: 'es114-p2-electron-count',
      label: 'নির্দিষ্ট চার্জে ইলেকট্রন সংখ্যা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 1, ans: '6.25', exp: 18, bad: ['1.6', '3.125', '12.5'] },
          { q: 2, ans: '1.25', exp: 19, bad: ['6.25', '3.2', '2.5'] },
          { q: 4, ans: '2.5', exp: 19, bad: ['6.25', '1.25', '5.0'] },
          { q: 8, ans: '5.0', exp: 19, bad: ['2.5', '1.25', '6.25'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p2-electron-count',
          patternLabel: 'নির্দিষ্ট চার্জে ইলেকট্রন সংখ্যা',
          formulaIndex: 0,
          formulaLabel: '$n = Q/e$',
          signature: `es114-p2-${c.q}-${stage}`,
          prompt: `$${c.q}\\text{ C}$ চার্জ তৈরি করতে কতগুলো ইলেকট্রন প্রয়োজন হবে?`,
          correct: `$${c.ans}\\times 10^{${c.exp}}$`,
          distractors: [
            `$${c.bad[0]}\\times 10^{${c.exp}}$`,
            `$${c.bad[1]}\\times 10^{${c.exp}}$`,
            `$${c.ans}\\times 10^{-${c.exp}}$`,
          ],
          explanation: {
            formulaUsed: '$n = Q \\times 6.25\\times 10^{18}$',
            whyThisValue: `$1\\text{ C} = 6.25\\times 10^{18}\\,e^-$ হওয়ায় $${c.q}\\text{ C}$-এ $${c.ans}\\times 10^{${c.exp}}$ টি ইলেকট্রন।`,
            steps: [`$n = ${c.q} \\times 6.25\\times 10^{18} = ${c.ans}\\times 10^{${c.exp}}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es114-p3-q-it',
      label: 'প্রবাহ থেকে চার্জ ($Q = It$)',
      generate: (stage, rng = Math.random) => {
        const iVal = pickOne([2, 2.5, 3, 4, 5], rng);
        const mins = pickOne([1, 2, 3, 4], rng);
        const q = iVal * mins * 60;
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p3-q-it',
          patternLabel: 'প্রবাহ থেকে চার্জ ($Q = It$)',
          formulaIndex: 1,
          formulaLabel: '$Q = It$',
          signature: `es114-p3-${iVal}-${mins}-${stage}`,
          prompt: `কোনো পরিবাহীর মধ্য দিয়ে $${iVal}\\text{ A}$ তড়িৎ প্রবাহ $${mins}$ মিনিট ধরে চললে কত চার্জ স্থানান্তরিত হবে?`,
          correct: `$${q}\\text{ C}$`,
          distractors: [
            `$${iVal * mins}\\text{ C}$`,
            `$${q / 2}\\text{ C}$`,
            `$${q * 2}\\text{ C}$`,
          ],
          explanation: {
            formulaUsed: '$Q = It$',
            whyThisValue: `সময় $${mins}\\text{ min} = ${mins * 60}\\text{ s}$ বসিয়ে গুণ করলে $${q}\\text{ C}$ পাওয়া যায়।`,
            steps: [
              `$t = ${mins}\\times 60 = ${mins * 60}\\text{ s}$`,
              `$Q = ${iVal}\\times ${mins * 60} = ${q}\\text{ C}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es114-p4-surface-ratio',
      label: 'দুটি গোলকের তল ঘনত্বের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r1: 2, r2: 4, q1: 100, q2: 200, ans: '2 : 1', bad: ['1 : 2', '4 : 1', '1 : 4'] },
          { r1: 1, r2: 3, q1: 100, q2: 300, ans: '3 : 1', bad: ['1 : 3', '9 : 1', '1 : 9'] },
          { r1: 2, r2: 6, q1: 200, q2: 600, ans: '3 : 1', bad: ['1 : 3', '9 : 1', '2 : 3'] },
          { r1: 3, r2: 6, q1: 300, q2: 300, ans: '4 : 1', bad: ['1 : 4', '2 : 1', '1 : 2'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p4-surface-ratio',
          patternLabel: 'দুটি গোলকের তল ঘনত্বের অনুপাত',
          formulaIndex: 1,
          formulaLabel: '$\\sigma_1/\\sigma_2 = (Q_1/Q_2)(r_2/r_1)^2$',
          signature: `es114-p4-${c.r1}-${c.r2}-${c.q1}-${stage}`,
          prompt: `$${c.r1}\\text{ cm}$ ও $${c.r2}\\text{ cm}$ ব্যাসার্ধের দুটি গোলকে যথাক্রমে $${c.q1}\\text{ C}$ ও $${c.q2}\\text{ C}$ চার্জ দেওয়া হলো। এদের চার্জের তল ঘনত্বের অনুপাত কত?`,
          correct: `$${c.ans}$`,
          distractors: c.bad.map((b) => `$${b}$`),
          explanation: {
            formulaUsed: '$\\frac{\\sigma_1}{\\sigma_2} = \\frac{Q_1}{Q_2}\\left(\\frac{r_2}{r_1}\\right)^2$',
            whyThisValue: `ব্যাসার্ধের অনুপাতের বর্গ চার্জের অনুপাতের সাথে গুণ করে $${c.ans}$ পাওয়া যায়।`,
            steps: [
              `$\\frac{\\sigma_1}{\\sigma_2} = \\frac{${c.q1}}{${c.q2}}\\times\\left(\\frac{${c.r2}}{${c.r1}}\\right)^2 = ${c.ans}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es114-p5-surface-charge',
      label: 'তল ঘনত্ব থেকে মোট চার্জ ($Q = 4\\pi r^2 \\sigma$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 2, sigma: 2.5, mult: 40, bad: [20, 80, 10] },
          { r: 4, sigma: 2.5, mult: 160, bad: [80, 40, 320] },
          { r: 3, sigma: 5, mult: 180, bad: [90, 60, 360] },
          { r: 5, sigma: 2, mult: 200, bad: [100, 50, 400] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p5-surface-charge',
          patternLabel: 'তল ঘনত্ব থেকে মোট চার্জ ($Q = 4\\pi r^2 \\sigma$)',
          formulaIndex: 1,
          formulaLabel: '$Q = 4\\pi r^2 \\sigma$',
          signature: `es114-p5-${c.r}-${c.sigma}-${stage}`,
          prompt: `$${c.r}\\text{ cm}$ ব্যাসার্ধের একটি গোলকের চার্জের তল ঘনত্ব $${c.sigma}$ একক হলে গোলকে সঞ্চিত মোট চার্জ কত একক?`,
          correct: `$${c.mult}\\pi$`,
          distractors: c.bad.map((b) => `$${b}\\pi$`),
          explanation: {
            formulaUsed: '$Q = \\sigma \\cdot 4\\pi r^2$',
            whyThisValue: `$4\\times ${c.sigma} \\times ${c.r}^2 = ${c.mult}$, তাই মোট চার্জ $${c.mult}\\pi$ একক।`,
            steps: [`$Q = 4\\pi \\times ${c.r}^2 \\times ${c.sigma} = ${c.mult}\\pi$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es114-p6-concept',
      label: 'চার্জ বণ্টন ও স্থানান্তর কনসেপ্ট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একটি চার্জিত অনিয়মিত পরিবাহীর কোন অংশে চার্জের তল ঘনত্ব সর্বাধিক থাকে?',
            a: 'উত্তল বা সূচালো প্রান্তে',
            bad: ['অবতল তলে', 'বস্তুর কেন্দ্রে', 'সর্বত্র সমান'],
            why: 'ক্ষুদ্র বক্রতার ব্যাসার্ধযুক্ত উত্তল প্রান্তে $\\sigma \\propto 1/r^2$ সর্বাধিক হয়।',
          },
          {
            q: 'ঘর্ষণের ফলে বস্তু A থেকে বস্তু B-তে ইলেকট্রন স্থানান্তরিত হলে বস্তু B কোন আধানে আহিত হবে?',
            a: 'ঋণাত্মক আধানে',
            bad: ['ধনাত্মক আধানে', 'চার্জ নিরপেক্ষ থাকবে', 'অর্ধেক ধনাত্মক'],
            why: 'ইলেকট্রন গ্রহণ করলে ঋণাত্মক আধানের আধিক্য সৃষ্টি হয়।',
          },
          {
            q: 'নিচের কোন যন্ত্রটি স্থির তড়িতের নীতিতে কাজ করে?',
            a: 'ফটোকপি মেশিন ও এয়ার ফিল্টার',
            bad: ['ট্রান্সফরমার', 'বৈদ্যুতিক মোটর', 'ডায়নামো'],
            why: 'কপিয়ার, লেজার প্রিন্টার, পেইন্ট স্প্রেয়ার ও এয়ার ফিল্টার স্থির তড়িতের প্রয়োগ।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 114,
          patternId: 'es114-p6-concept',
          patternLabel: 'চার্জ বণ্টন ও স্থানান্তর কনসেপ্ট',
          formulaIndex: 2,
          formulaLabel: 'স্থির তড়িৎ ধর্ম',
          signature: `es114-p6-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: '$\\sigma = Q/(4\\pi r^2)$ ও চার্জ সংরক্ষণ নীতি',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 115: কুলম্বের সূত্র, মাধ্যমের প্রভাব ও লব্ধি বল (6 patterns)
  // =========================================================================
  115: [
    {
      id: 'es115-p1-distance-scaling',
      label: 'দূরত্ব পরিবর্তনে বলের পরিবর্তন ($F \\propto 1/r^2$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f1: 400, n: 2, ans: 100, bad: [200, 800, 50] },
          { f1: 360, n: 3, ans: 40, bad: [120, 90, 1080] },
          { f1: 160, n: 4, ans: 10, bad: [40, 20, 640] },
          { f1: 250, n: 5, ans: 10, bad: [50, 25, 125] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p1-distance-scaling',
          patternLabel: 'দূরত্ব পরিবর্তনে বলের পরিবর্তন ($F \\propto 1/r^2$)',
          formulaIndex: 0,
          formulaLabel: '$F_2 = F_1 / n^2$',
          signature: `es115-p1-${c.f1}-${c.n}-${stage}`,
          prompt: `দুটি চার্জের মধ্যবর্তী বিকর্ষণ বল $${c.f1}\\text{ N}$। এদের মধ্যবর্তী দূরত্ব $${c.n}$ গুণ করলে নতুন বল কত হবে?`,
          correct: `$${c.ans}\\text{ N}$`,
          distractors: c.bad.map((b) => `$${b}\\text{ N}$`),
          explanation: {
            formulaUsed: '$F_2 = \\frac{F_1}{n^2}$',
            whyThisValue: `দূরত্ব $${c.n}$ গুণ করলে বল $${c.n}^2 = ${c.n * c.n}$ গুণ কমে যায়।`,
            steps: [`$F_2 = \\frac{${c.f1}}{${c.n}^2} = \\frac{${c.f1}}{${c.n * c.n}} = ${c.ans}\\text{ N}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es115-p2-dielectric',
      label: 'পরাবৈদ্যুতিক মাধ্যমে কুলম্ব বল ($F/K$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 80, k: 4, ans: 20, bad: [320, 5, 40] },
          { f: 120, k: 6, ans: 20, bad: [720, 60, 10] },
          { f: 100, k: 5, ans: 20, bad: [500, 4, 25] },
          { f: 90, k: 3, ans: 30, bad: [270, 10, 45] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p2-dielectric',
          patternLabel: 'পরাবৈদ্যুতিক মাধ্যমে কুলম্ব বল ($F/K$)',
          formulaIndex: 0,
          formulaLabel: '$F_{\\text{med}} = F/K$',
          signature: `es115-p2-${c.f}-${c.k}-${stage}`,
          prompt: `বায়ু মাধ্যমে দুটি চার্জের মধ্যবর্তী বল $${c.f}\\text{ N}$। এদেরকে $K = ${c.k}$ পরাবৈদ্যুতিক ধ্রুবকের মাধ্যমে স্থাপন করলে বল কত হবে?`,
          correct: `$${c.ans}\\text{ N}$`,
          distractors: c.bad.map((b) => `$${b}\\text{ N}$`),
          explanation: {
            formulaUsed: '$F_{\\text{med}} = \\frac{F_{\\text{air}}}{K}$',
            whyThisValue: `নিরোধক মাধ্যমে বল $K = ${c.k}$ গুণ হ্রাস পায়।`,
            steps: [`$F^{\\prime} = \\frac{${c.f}}{${c.k}} = ${c.ans}\\text{ N}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es115-p3-null-point',
      label: 'শূন্য-বল বিন্দুর অবস্থান ($x = d/(1+\\sqrt{q_2/q_1})$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 4, d: 15, ans: '5\\text{ cm}', bad: ['10\\text{ cm}', '3\\text{ cm}', '7.5\\text{ cm}'] },
          { r: 9, d: 20, ans: '5\\text{ cm}', bad: ['15\\text{ cm}', '4\\text{ cm}', '10\\text{ cm}'] },
          { r: 16, d: 25, ans: '5\\text{ cm}', bad: ['20\\text{ cm}', '10\\text{ cm}', '12.5\\text{ cm}'] },
          { r: 9, d: 12, ans: '3\\text{ cm}', bad: ['9\\text{ cm}', '4\\text{ cm}', '6\\text{ cm}'] },
        ];
        const c = pickOne(cases, rng);
        const root = Math.sqrt(c.r);
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p3-null-point',
          patternLabel: 'শূন্য-বল বিন্দুর অবস্থান',
          formulaIndex: 1,
          formulaLabel: '$x = \\frac{d}{1 + \\sqrt{q_2/q_1}}$',
          signature: `es115-p3-${c.r}-${c.d}-${stage}`,
          prompt: `$+q$ এবং $+${c.r}q$ মানের দুটি চার্জ পরস্পর থেকে $${c.d}\\text{ cm}$ দূরে আছে। $+q$ চার্জ হতে কত দূরত্বে তৃতীয় কোনো চার্জের ওপর লব্ধি বল শূন্য হবে?`,
          correct: `$${c.ans}$`,
          distractors: c.bad.map((b) => `$${b}$`),
          explanation: {
            formulaUsed: '$x = \\frac{d}{1 + \\sqrt{q_2/q_1}}$',
            whyThisValue: `$\\sqrt{${c.r}} = ${root}$ হলে $x = \\frac{${c.d}}{1 + ${root}} = ${c.d / (1 + root)}\\text{ cm}$।`,
            steps: [`$x = \\frac{${c.d}}{1 + \\sqrt{${c.r}}} = \\frac{${c.d}}{${1 + root}} = ${c.d / (1 + root)}\\text{ cm}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es115-p4-direct-coulomb',
      label: 'সরাসরি কুলম্ব বল হিসাব ($k q_1 q_2 / r^2$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q1: 2, q2: 4, r: 2, ans: 18, bad: [9, 36, 72] },
          { q1: 3, q2: 6, r: 3, ans: 18, bad: [9, 54, 6] },
          { q1: 4, q2: 5, r: 2, ans: 45, bad: [90, 18, 20] },
          { q1: 2, q2: 8, r: 4, ans: 9, bad: [18, 36, 4.5] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p4-direct-coulomb',
          patternLabel: 'সরাসরি কুলম্ব বল হিসাব',
          formulaIndex: 0,
          formulaLabel: '$F = 9\\times 10^9 q_1 q_2 / r^2$',
          signature: `es115-p4-${c.q1}-${c.q2}-${c.r}-${stage}`,
          prompt: `শূন্যস্থানে $${c.q1}\\,\\mu\\text{C}$ ও $${c.q2}\\,\\mu\\text{C}$ মানের দুটি চার্জ $${c.r}\\text{ m}$ দূরত্বে থাকলে এদের মধ্যবর্তী বল কত?`,
          correct: `$${c.ans}\\times 10^{-3}\\text{ N}$`,
          distractors: c.bad.map((b) => `$${b}\\times 10^{-3}\\text{ N}$`),
          explanation: {
            formulaUsed: '$F = 9\\times 10^9 \\frac{q_1 q_2}{r^2}$',
            whyThisValue: `ঘাত $10^{9-6-6} = 10^{-3}$ এবং মান $9\\times\\frac{${c.q1}\\times ${c.q2}}{${c.r * c.r}} = ${c.ans}$।`,
            steps: [
              `$F = 9\\times 10^9 \\times \\frac{${c.q1}\\times ${c.q2}\\times 10^{-12}}{${c.r}^2} = ${c.ans}\\times 10^{-3}\\text{ N}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es115-p5-uniform-plate-force',
      label: 'সমান্তরাল পাতের মধ্যে বল ($F = VQ/d$)',
      generate: (stage, rng = Math.random) => {
        const v = pickOne([100, 200, 300, 500], rng);
        const dCm = pickOne([5, 10, 20, 25], rng);
        const qMicro = pickOne([2, 4, 5], rng);
        const fMilli = (v * qMicro * 1e-3) / (dCm * 1e-2);
        const ans = Number(fMilli.toFixed(1));
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p5-uniform-plate-force',
          patternLabel: 'সমান্তরাল পাতের মধ্যে বল ($F = VQ/d$)',
          formulaIndex: 2,
          formulaLabel: '$F = VQ/d$',
          signature: `es115-p5-${v}-${dCm}-${qMicro}-${stage}`,
          prompt: `$${dCm}\\text{ cm}$ ব্যবধানে থাকা দুটি সমান্তরাল পাতের বিভব পার্থক্য $${v}\\text{ V}$। পাতদ্বয়ের মাঝে $${qMicro}\\,\\mu\\text{C}$ চার্জ রাখলে প্রযুক্ত বল কত?`,
          correct: `$${ans}\\text{ mN}$`,
          distractors: [
            `$${Number((ans * 2).toFixed(1))}\\text{ mN}$`,
            `$${Number((ans / 2).toFixed(2))}\\text{ mN}$`,
            `$${Number((ans * 10).toFixed(1))}\\text{ mN}$`,
          ],
          explanation: {
            formulaUsed: '$F = \\frac{VQ}{d}$',
            whyThisValue: `$E = ${v} / ${dCm / 100} = ${Math.round((v * 100) / dCm)}\\text{ V/m}$ হলে $F = qE = ${ans}\\text{ mN}$।`,
            steps: [
              `$F = \\frac{${v} \\times ${qMicro}\\times 10^{-6}}{${dCm / 100}} = ${ans}\\times 10^{-3}\\text{ N} = ${ans}\\text{ mN}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es115-p6-constants',
      label: 'ধ্রুবক, একক ও কুলম্বের শর্তাবলি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'শূন্যস্থানের ভেদ্যতা $\\epsilon_0$-এর সঠিক মান ও একক কোনটি?',
            a: '$8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
            bad: [
              '$8.854\\times 10^{-12}\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$',
              '$9.0\\times 10^9\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
              '$8.854\\times 10^{12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
            ],
            why: '$\\epsilon_0 = \\frac{1}{4\\pi k} = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$।',
          },
          {
            q: 'দুটি $+2\\text{ C}$ চার্জের একটিকে সরিয়ে $-2\\text{ C}$ বসালে এদের মধ্যবর্তী বলের মান—',
            a: 'আগের সমান থাকবে',
            bad: ['শূন্য হয়ে যাবে', 'দ্বিগুণ হয়ে যাবে', 'অর্ধেক হয়ে যাবে'],
            why: 'চিহ্ন বদলালে কেবল বিকর্ষণ আকর্ষণে রূপ নেয়; বলের পরম মান অপরিবর্তিত থাকে।',
          },
          {
            q: 'অভ্র, কাচ, ইবোনাইট ও পলিথিনের মধ্যে কোনটির পরাবৈদ্যুতিক ধ্রুবক সর্বোচ্চ?',
            a: 'অভ্র ($K \\approx 7$)',
            bad: ['কাচ ($K \\approx 5.1$)', 'ইবোনাইট ($K \\approx 2.8$)', 'পলিথিন ($K \\approx 2.3$)'],
            why: 'কঠিন অন্তরকগুলোর মধ্যে অভ্রের (Mica) আপেক্ষিক ভেদনযোগ্যতা সর্বোচ্চ।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 115,
          patternId: 'es115-p6-constants',
          patternLabel: 'ধ্রুবক, একক ও কুলম্বের শর্তাবলি',
          formulaIndex: 2,
          formulaLabel: 'কুলম্ব ধ্রুবক ও $K$',
          signature: `es115-p6-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: '$k = 9\\times 10^9\\text{ Nm}^2\\text{C}^{-2},\\; \\epsilon_0 = 8.854\\times 10^{-12}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 116: তড়িৎ ক্ষেত্র, প্রাবল্য ও ঝুলন্ত চার্জ সাম্যাবস্থা (6 patterns)
  // =========================================================================
  116: [
    {
      id: 'es116-p1-v-over-d',
      label: 'সুষম তড়িৎক্ষেত্র প্রাবল্য ($E = V/d$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: 200, d: 50, e: 400 },
          { v: 150, d: 25, e: 600 },
          { v: 120, d: 20, e: 600 },
          { v: 90, d: 10, e: 900 },
          { v: 125, d: 25, e: 500 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p1-v-over-d',
          patternLabel: 'সুষম তড়িৎক্ষেত্র প্রাবল্য ($E = V/d$)',
          formulaIndex: 0,
          formulaLabel: '$E = V/d$',
          signature: `es116-p1-${c.v}-${c.d}-${stage}`,
          prompt: `একটি সুষম তড়িৎক্ষেত্রে $${c.d}\\text{ cm}$ ব্যবধানে থাকা দুটি বিন্দুর বিভব পার্থক্য $${c.v}\\text{ V}$। তড়িৎ প্রাবল্য কত?`,
          correct: `$${c.e}\\text{ V}\\cdot\\text{m}^{-1}$`,
          distractors: [
            `$${c.e / 10}\\text{ V}\\cdot\\text{m}^{-1}$`,
            `$${c.e / 2}\\text{ V}\\cdot\\text{m}^{-1}$`,
            `$${c.e * 2}\\text{ V}\\cdot\\text{m}^{-1}$`,
          ],
          explanation: {
            formulaUsed: '$E = \\frac{V}{d}$',
            whyThisValue: `$d = ${c.d / 100}\\text{ m}$ বসিয়ে ভাগ করলে $${c.e}\\text{ V/m}$ পাওয়া যায়।`,
            steps: [`$E = \\frac{${c.v}}{${c.d / 100}} = ${c.e}\\text{ V}\\cdot\\text{m}^{-1}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es116-p2-floating',
      label: 'ঝুলন্ত চার্জ সাম্যাবস্থা ($qE = mg$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 40, e: 4.9, m: 20, bad: [10, 40, 80] },
          { q: 20, e: 4.9, m: 10, bad: [20, 40, 5] },
          { q: 60, e: 4.9, m: 30, bad: [15, 60, 120] },
          { q: 50, e: 9.8, m: 50, bad: [25, 100, 10] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p2-floating',
          patternLabel: 'ঝুলন্ত চার্জ সাম্যাবস্থা ($qE = mg$)',
          formulaIndex: 1,
          formulaLabel: '$m = qE/g$',
          signature: `es116-p2-${c.q}-${c.e}-${stage}`,
          prompt: `$${c.q}\\times 10^{-20}\\text{ C}$ চার্জযুক্ত একটি বস্তু $${c.e}\\times 10^4\\text{ V/m}$ সুষম তড়িৎক্ষেত্রে স্থিরভাবে ঝুলন্ত আছে। বস্তুটির ভর কত $\\text{kg}$? ($g = 9.8\\text{ m/s}^2$)`,
          correct: `$${c.m}\\times 10^{-16}\\text{ kg}$`,
          distractors: c.bad.map((b) => `$${b}\\times 10^{-16}\\text{ kg}$`),
          explanation: {
            formulaUsed: '$mg = qE \\Rightarrow m = \\frac{qE}{g}$',
            whyThisValue: `$${c.e} / 9.8$ সরল ভগ্নাংশ হওয়ায় ক্যালকুলেটর ছাড়াই $${c.m}\\times 10^{-16}\\text{ kg}$ আসে।`,
            steps: [`$m = \\frac{${c.q}\\times 10^{-20}\\times ${c.e}\\times 10^4}{9.8} = ${c.m}\\times 10^{-16}\\text{ kg}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es116-p3-hollow-sphere',
      label: 'গোলকের ভেতরে $E = 0$ ও বিভব $V = kQ/R$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 1, dIn: 0.4, q: 2, v: 18 },
          { r: 1, dIn: 0.5, q: 3, v: 27 },
          { r: 2, dIn: 0.8, q: 4, v: 18 },
          { r: 3, dIn: 1.0, q: 9, v: 27 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p3-hollow-sphere',
          patternLabel: 'গোলকের ভেতরে $E = 0$ ও $V = kQ/R$',
          formulaIndex: 0,
          formulaLabel: '$r < R \\Rightarrow E = 0,\\; V = kQ/R$',
          signature: `es116-p3-${c.r}-${c.q}-${stage}`,
          prompt: `$${c.r}\\text{ m}$ ব্যাসার্ধের একটি পরিবাহী গোলকে $${c.q}\\times 10^{-9}\\text{ C}$ চার্জ দেওয়া হলো। কেন্দ্র থেকে $${c.dIn}\\text{ m}$ দূরে তড়িৎ প্রাবল্য ও বিভব যথাক্রমে কত?`,
          correct: `$0\\text{ N/C}$ ও $${c.v}\\text{ V}$`,
          distractors: [
            `$${c.v}\\text{ N/C}$ ও $${c.v}\\text{ V}$`,
            `$0\\text{ N/C}$ ও $0\\text{ V}$`,
            `$${c.v}\\text{ N/C}$ ও $0\\text{ V}$`,
          ],
          explanation: {
            formulaUsed: '$r < R \\Rightarrow E = 0,\\; V = \\frac{kQ}{R}$',
            whyThisValue: `বিন্দুটি গোলকের ভেতরে থাকায় $E = 0$, কিন্তু বিভব পৃষ্ঠের সমান $${c.v}\\text{ V}$।`,
            steps: [
              `$r = ${c.dIn}\\text{ m} < R = ${c.r}\\text{ m} \\Rightarrow E = 0$`,
              `$V = \\frac{9\\times 10^9 \\times ${c.q}\\times 10^{-9}}{${c.r}} = ${c.v}\\text{ V}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es116-p4-gradient-3d',
      label: '3D বিভব থেকে প্রাবল্য ($|\\vec{E}| = |\\nabla V|$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: -3, b: 4, c: 0, expr: '-3x + 4y', mag: 5, bad: [7, 1, 12] },
          { a: -5, b: 3, c: 15, expr: '-5x + 3y + \\sqrt{15}z', mag: 7, bad: [5, 6, 8] },
          { a: 6, b: -8, c: 0, expr: '6x - 8y', mag: 10, bad: [14, 2, 12] },
          { a: -2, b: 3, c: 12, expr: '-2x + 3y + 2\\sqrt{3}z', mag: 5, bad: [7, 4, 6] },
        ];
        const item = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p4-gradient-3d',
          patternLabel: '3D বিভব থেকে প্রাবল্য ($|\\vec{E}| = |\\nabla V|$)',
          formulaIndex: 0,
          formulaLabel: '$|\\vec{E}| = \\sqrt{V_x^2 + V_y^2 + V_z^2}$',
          signature: `es116-p4-${item.mag}-${item.a}-${stage}`,
          prompt: `কোনো বিন্দুতে তড়িৎ বিভব $V = ${item.expr}$ হলে ঐ বিন্দুতে তড়িৎ প্রাবল্যের মান কত একক?`,
          correct: `$${item.mag}$ একক`,
          distractors: item.bad.map((b) => `$${b}$ একক`),
          explanation: {
            formulaUsed: '$|\\vec{E}| = \\sqrt{V_x^2 + V_y^2 + V_z^2}$',
            whyThisValue: `উপাংশগুলোর বর্গের যোগফল $${item.mag * item.mag}$, যার বর্গমূল $${item.mag}$।`,
            steps: [`$|\\vec{E}| = \\sqrt{${item.a * item.a} + ${item.b * item.b} + ${item.c}} = \\sqrt{${item.mag * item.mag}} = ${item.mag}$ একক`],
          },
          rng,
        });
      },
    },
    {
      id: 'es116-p5-calculus-e-v',
      label: '$E(x)$ থেকে বিভব $V = -\\int E\\,dx$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 1, coeff: 'a', eStr: 'ax', vStr: '-\\frac{ax^2}{2}', bad: ['\\frac{ax^2}{2}', '-a', '2ax'] },
          { n: 2, coeff: 'c', eStr: 'cx^2', vStr: '-\\frac{cx^3}{3}', bad: ['\\frac{cx^3}{3}', '-2cx', '2cx'] },
          { n: 3, coeff: 'k', eStr: 'kx^3', vStr: '-\\frac{kx^4}{4}', bad: ['\\frac{kx^4}{4}', '-3kx^2', '3kx^2'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p5-calculus-e-v',
          patternLabel: '$E(x)$ থেকে বিভব $V = -\\int E\\,dx$',
          formulaIndex: 2,
          formulaLabel: '$V = -\\int E\\,dx$',
          signature: `es116-p5-${c.n}-${stage}`,
          prompt: `$+x$ অক্ষ বরাবর তড়িৎ প্রাবল্য $E = ${c.eStr}$ হলে তড়িৎ বিভব $V$ (ধ্রুবক শূন্য ধরে) কোনটি?`,
          correct: `$${c.vStr}$`,
          distractors: c.bad.map((b) => `$${b}$`),
          explanation: {
            formulaUsed: '$V = -\\int E\\,dx$',
            whyThisValue: `$${c.eStr}$-কে সমাকলন করে সামনে মাইনাস চিহ্ন বসালে $${c.vStr}$ পাওয়া যায়।`,
            steps: [`$V = -\\int ${c.eStr}\\,dx = ${c.vStr}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es116-p6-midpoint-field',
      label: 'দুই চার্জের মধ্যবিন্দুতে প্রাবল্য',
      generate: (stage, rng = Math.random) => {
        const sameSign = rng() < 0.5;
        if (sameSign) {
          const q = pickOne([4, 6, 9, 12], rng);
          const sign = pickOne(['+', '-'], rng);
          return buildSmartMcq({
            typeId: 116,
            patternId: 'es116-p6-midpoint-field',
            patternLabel: 'দুই চার্জের মধ্যবিন্দুতে প্রাবল্য',
            formulaIndex: 2,
            formulaLabel: 'মধ্যবিন্দুতে $E$',
            signature: `es116-p6-same-${q}-${stage}`,
            prompt: `পরস্পর থেকে $20\\text{ cm}$ দূরে অবস্থিত $${sign}${q}\\times 10^{-9}\\text{ C}$ ও $${sign}${q}\\times 10^{-9}\\text{ C}$ চার্জদ্বয়ের মধ্যবিন্দুতে প্রাবল্য কত?`,
            correct: `$0\\text{ N/C}$`,
            distractors: [
              `$${q * 900}\\text{ N/C}$`,
              `$${q * 1800}\\text{ N/C}$`,
              `$${q * 450}\\text{ N/C}$`,
            ],
            explanation: {
              formulaUsed: '$E_{\\text{mid}} = |E_1 - E_2|$',
              whyThisValue: 'দুটি সমান ও সমজাতীয় চার্জের মধ্যবিন্দুতে প্রাবল্য সমান ও বিপরীতমুখী হওয়ায় লব্ধি শূন্য।',
              steps: ['$E_1 = E_2$ এবং দিক বিপরীত $\\Rightarrow E = 0\\text{ N/C}$'],
            },
            rng,
          });
        }
        const q = pickOne([2, 4, 5, 8], rng);
        const eVal = 9 * (2 * q) * 100; // d = 0.2m => r = 0.1m => r^2 = 0.01 => 9e9 * 2q*1e-9 / 0.01 = 1800q
        return buildSmartMcq({
          typeId: 116,
          patternId: 'es116-p6-midpoint-field',
          patternLabel: 'দুই চার্জের মধ্যবিন্দুতে প্রাবল্য',
          formulaIndex: 2,
          formulaLabel: '$E = E_1 + E_2$',
          signature: `es116-p6-opp-${q}-${stage}`,
          prompt: `পরস্পর থেকে $20\\text{ cm}$ দূরে অবস্থিত $+${q}\\times 10^{-9}\\text{ C}$ ও $-${q}\\times 10^{-9}\\text{ C}$ চার্জদ্বয়ের ঠিক মধ্যবিন্দুতে প্রাবল্য কত?`,
          correct: `$${eVal}\\text{ N/C}$`,
          distractors: [
            `$0\\text{ N/C}$`,
            `$${eVal / 2}\\text{ N/C}$`,
            `$${eVal * 2}\\text{ N/C}$`,
          ],
          explanation: {
            formulaUsed: '$E = \\frac{k(|q_1| + |q_2|)}{(d/2)^2}$',
            whyThisValue: 'বিপরীতধর্মী চার্জের মধ্যবিন্দুতে উভয় প্রাবল্য একই দিকে কাজ করে যোগ হয়।',
            steps: [
              `$r = 0.1\\text{ m} \\Rightarrow r^2 = 0.01\\text{ m}^2$`,
              `$E = \\frac{9\\times 10^9 \\times ${2 * q}\\times 10^{-9}}{0.01} = ${eVal}\\text{ N/C}$`,
            ],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 117: তড়িৎ বিভব, কৃতকাজ, সমবিভব তল ও গোলক বিভব (6 patterns)
  // =========================================================================
  117: [
    {
      id: 'es117-p1-square-zero',
      label: 'বর্গক্ষেত্রের কেন্দ্রে $V = 0$ (৪র্থ চার্জ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q1: 6, q2: 8, q3: -2, q4: -12 },
          { q1: 10, q2: 18, q3: -12, q4: -16 },
          { q1: 3, q2: -6, q3: 7, q4: -4 },
          { q1: 5, q2: 9, q3: -4, q4: -10 },
          { q1: 4, q2: 8, q3: 2, q4: -14 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p1-square-zero',
          patternLabel: 'বর্গক্ষেত্রের কেন্দ্রে $V = 0$ (৪র্থ চার্জ)',
          formulaIndex: 2,
          formulaLabel: '$q_4 = -(q_1 + q_2 + q_3)$',
          signature: `es117-p1-${c.q1}-${c.q2}-${stage}`,
          prompt: `একটি বর্গক্ষেত্রের তিনটি শীর্ষবিন্দুতে যথাক্রমে $${c.q1}\\text{ C}, ${c.q2}\\text{ C}$ এবং $${c.q3}\\text{ C}$ চার্জ আছে। চতুর্থ শীর্ষে কত চার্জ রাখলে কেন্দ্রে বিভব শূন্য হবে?`,
          correct: `$${c.q4}\\text{ C}$`,
          distractors: [
            `$${-c.q4}\\text{ C}$`,
            `$${c.q4 - 2}\\text{ C}$`,
            `$${c.q4 + 4}\\text{ C}$`,
          ],
          explanation: {
            formulaUsed: '$q_1 + q_2 + q_3 + q_4 = 0$',
            whyThisValue: `প্রথম তিনটির যোগফল $${-c.q4}\\text{ C}$ হওয়ায় চতুর্থ চার্জ $${c.q4}\\text{ C}$ হতে হবে।`,
            steps: [`$q_4 = -(${c.q1} + ${c.q2} + (${c.q3})) = ${c.q4}\\text{ C}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es117-p2-work-qv',
      label: 'আধান স্থানান্তরে কৃতকাজ ($W = qV$)',
      generate: (stage, rng = Math.random) => {
        const v = pickOne([12, 15, 20, 24], rng);
        const q = pickOne([2, 2.5, 3, 4], rng);
        const w = v * q;
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p2-work-qv',
          patternLabel: 'আধান স্থানান্তরে কৃতকাজ ($W = qV$)',
          formulaIndex: 0,
          formulaLabel: '$W = qV$',
          signature: `es117-p2-${v}-${q}-${stage}`,
          prompt: `একটি ব্যাটারির দুই প্রান্তের বিভব পার্থক্য $${v}\\text{ V}$। $${q}\\text{ C}$ চার্জ এক প্রান্ত থেকে অন্য প্রান্তে স্থানান্তরের জন্য কৃতকাজ কত?`,
          correct: `$${w}\\text{ J}$`,
          distractors: [
            `$${w + 10}\\text{ J}$`,
            `$${w / 2}\\text{ J}$`,
            `$${w * 2}\\text{ J}$`,
          ],
          explanation: {
            formulaUsed: '$W = qV$',
            whyThisValue: `$${q}\\times ${v} = ${w}\\text{ J}$।`,
            steps: [`$W = ${q} \\times ${v} = ${w}\\text{ J}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es117-p3-sphere-pot',
      label: 'গোলকের ভেতরে/পৃষ্ঠে বিভব ($V = kQ/R$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { rCm: 10, dIn: 4, qMicro: 2, ans: '1.8\\times 10^5' },
          { rCm: 5, dIn: 3, qMicro: 4, ans: '7.2\\times 10^5' },
          { rCm: 20, dIn: 10, qMicro: 4, ans: '1.8\\times 10^5' },
          { rCm: 15, dIn: 5, qMicro: 5, ans: '3.0\\times 10^5' },
        ];
        const c = pickOne(cases, rng);
        const valNum = (9 * c.qMicro) / (c.rCm * 0.01) / 1e2; // in 10^5
        const d1 = (valNum * 2).toFixed(1);
        const d2 = (valNum / 2).toFixed(1);
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p3-sphere-pot',
          patternLabel: 'গোলকের ভেতরে/পৃষ্ঠে বিভব',
          formulaIndex: 1,
          formulaLabel: '$V_{\\text{in}} = kQ/R$',
          signature: `es117-p3-${c.rCm}-${c.qMicro}-${stage}`,
          prompt: `$${c.rCm}\\text{ cm}$ ব্যাসার্ধের একটি পরিবাহী গোলকে $${c.qMicro}\\,\\mu\\text{C}$ চার্জ দেওয়া হলো। কেন্দ্র থেকে $${c.dIn}\\text{ cm}$ দূরে বিভব কত?`,
          correct: `$${c.ans}\\text{ V}$`,
          distractors: [
            `$0\\text{ V}$`,
            `$${d1}\\times 10^5\\text{ V}$`,
            `$${d2}\\times 10^5\\text{ V}$`,
          ],
          explanation: {
            formulaUsed: '$V_{\\text{in}} = \\frac{kQ}{R}$',
            whyThisValue: `ভেতরের বিভব পৃষ্ঠের বিভবের সমান—দূরত্ব $${c.dIn}\\text{ cm}$ নয়, ব্যাসার্ধ $${c.rCm}\\text{ cm}$ বসবে।`,
            steps: [
              `$V = \\frac{9\\times 10^9 \\times ${c.qMicro}\\times 10^{-6}}{${c.rCm / 100}} = ${c.ans}\\text{ V}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es117-p4-point-charge-pot',
      label: 'বিন্দু চার্জের বিভব থেকে চার্জ বা বিভব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { rCm: 18, qExp: '10^{-8}', v: 500, bad: [250, 1000, 50] },
          { rCm: 30, qExp: '10^{-8}', v: 300, bad: [150, 600, 30] },
          { rCm: 9, qExp: '10^{-8}', v: 1000, bad: [500, 100, 2000] },
          { rCm: 45, qExp: '10^{-8}', v: 200, bad: [100, 400, 20] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p4-point-charge-pot',
          patternLabel: 'গোলকের পৃষ্ঠতলে বিভব ($V = kQ/r$)',
          formulaIndex: 0,
          formulaLabel: '$V = kQ/r$',
          signature: `es117-p4-${c.rCm}-${stage}`,
          prompt: `$${c.rCm}\\text{ cm}$ ব্যাসার্ধবিশিষ্ট একটি গোলকীয় পরিবাহীতে চার্জের পরিমাণ $${c.qExp}\\text{ C}$। গোলকের পৃষ্ঠতলে বিভব কত?`,
          correct: `$${c.v}\\text{ V}$`,
          distractors: c.bad.map((b) => `$${b}\\text{ V}$`),
          explanation: {
            formulaUsed: '$V = \\frac{kQ}{r}$',
            whyThisValue: `$9\\times 10^9 \\times 10^{-8} = 90$; অতএব $90 / ${c.rCm / 100} = ${c.v}\\text{ V}$।`,
            steps: [`$V = \\frac{90}{${c.rCm / 100}} = ${c.v}\\text{ V}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es117-p5-touching-spheres',
      label: 'অভিন্ন গোলক স্পর্শে চূড়ান্ত বিভব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q1: 10, q2: 2, avg: 6, bad: [12, 8, 4] },
          { q1: 12, q2: -4, avg: 4, bad: [8, 16, 2] },
          { q1: 8, q2: 0, avg: 4, bad: [8, 2, 16] },
          { q1: 14, q2: 6, avg: 10, bad: [20, 8, 5] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p5-touching-spheres',
          patternLabel: 'অভিন্ন গোলক স্পর্শে চার্জ ভাগাভাগি',
          formulaIndex: 1,
          formulaLabel: '$q^{\\prime} = (q_1 + q_2)/2$',
          signature: `es117-p5-${c.q1}-${c.q2}-${stage}`,
          prompt: `দুটি অভিন্ন পরিবাহী গোলকে যথাক্রমে $${c.q1}\\,\\mu\\text{C}$ এবং $${c.q2}\\,\\mu\\text{C}$ চার্জ আছে। এদের পরস্পরের সংস্পর্শে এনে আলাদা করলে প্রতিটিতে কত চার্জ থাকবে?`,
          correct: `$${c.avg}\\,\\mu\\text{C}$`,
          distractors: c.bad.map((b) => `$${b}\\,\\mu\\text{C}$`),
          explanation: {
            formulaUsed: '$q^{\\prime} = \\frac{q_1 + q_2}{2}$',
            whyThisValue: 'অভিন্ন গোলক স্পর্শ করালে মোট চার্জ দুই গোলকে সমান ভাগে ভাগ হয়ে যায়।',
            steps: [`$q^{\\prime} = \\frac{${c.q1} + (${c.q2})}{2} = ${c.avg}\\,\\mu\\text{C}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es117-p6-units-equipotential',
      label: 'সমবিভব তল, মাত্রা ও একক কনসেপ্ট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'তড়িৎ বিভব বা তড়িচ্চালক শক্তির মাত্রা সমীকরণ কোনটি?',
            a: '$[ML^2T^{-3}I^{-1}]$',
            bad: ['$[ML^2T^{-2}I^{-1}]$', '$[MLT^{-3}I^{-1}]$', '$[ML^2T^{-3}I]$'],
            why: '$[V] = [W]/[q] = ML^2T^{-2} / IT = ML^2T^{-3}I^{-1}$।',
          },
          {
            q: 'বৃত্তের কেন্দ্রে $+Q$ চার্জ রেখে পরিধি বরাবর $q$ চার্জকে একবার ঘুরিয়ে আনলে কৃতকাজ কত?',
            a: '$0$',
            bad: ['$\\frac{kQq}{r}$', '$\\frac{2\\pi kQq}{r}$', '$\\frac{kQq}{r^2}$'],
            why: 'পরিধি একটি সমবিভব পথ এবং বদ্ধ পথে সংরক্ষণশীল বলের কৃতকাজ সর্বদা শূন্য।',
          },
          {
            q: 'ইলেকট্রন-ভোল্ট ($\\text{eV}$) ও আধান-বিভব গুণফল ($QV$) উভয়ই কিসের একক?',
            a: 'কাজ বা শক্তির',
            bad: ['তড়িৎ বিভবের', 'আধানের', 'তড়িৎ প্রাবল্যের'],
            why: '$W = qV$ এবং $1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 117,
          patternId: 'es117-p6-units-equipotential',
          patternLabel: 'সমবিভব তল, মাত্রা ও একক কনসেপ্ট',
          formulaIndex: 2,
          formulaLabel: 'বিভব মাত্রা ও সমবিভব',
          signature: `es117-p6-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: '$W = q\\Delta V,\\; [V] = [ML^2T^{-3}I^{-1}]$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 118: সমান্তরাল পাত ও গোলকীয় ধারক, ডাইইলেকট্রিক ও সঞ্চিত শক্তি (6 patterns)
  // =========================================================================
  118: [
    {
      id: 'es118-p1-geometry-scale',
      label: 'ক্ষেত্রফল ও দূরত্ব পরিবর্তনে ধারকত্ব ($C \\propto A/d$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { aMult: 2, dDiv: 2, ans: 4, bad: [2, 1, 8] },
          { aMult: 3, dDiv: 6, ans: 18, bad: [2, 9, 36] },
          { aMult: 4, dDiv: 2, ans: 8, bad: [2, 4, 16] },
          { aMult: 3, dDiv: 3, ans: 9, bad: [1, 3, 6] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p1-geometry-scale',
          patternLabel: 'ক্ষেত্রফল ও দূরত্ব পরিবর্তনে ধারকত্ব',
          formulaIndex: 0,
          formulaLabel: '$C \\propto A/d$',
          signature: `es118-p1-${c.aMult}-${c.dDiv}-${stage}`,
          prompt: `একটি সমান্তরাল পাত ধারকের পাতের ক্ষেত্রফল $${c.aMult}$ গুণ বৃদ্ধি এবং পাতদ্বয়ের দূরত্ব $${c.dDiv}$ গুণ হ্রাস করলে ধারকত্ব কতগুণ বৃদ্ধি পাবে?`,
          correct: `$${c.ans}$ গুণ`,
          distractors: c.bad.map((b) => `$${b}$ গুণ`),
          explanation: {
            formulaUsed: '$\\frac{C_2}{C_1} = \\frac{A_2}{A_1}\\cdot\\frac{d_1}{d_2}$',
            whyThisValue: `$${c.aMult} / (1/${c.dDiv}) = ${c.ans}$ গুণ বৃদ্ধি পাবে।`,
            steps: [`$\\frac{C_2}{C_1} = \\frac{${c.aMult}}{1/${c.dDiv}} = ${c.ans}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es118-p2-dielectric',
      label: 'ডাইইলেকট্রিক ধ্রুবক ও ধারকত্ব ($C_k = KC_0$)',
      generate: (stage, rng = Math.random) => {
        const c0 = pickOne([4, 5, 8, 10], rng);
        const k = pickOne([5, 6, 8, 12], rng);
        const ck = c0 * k;
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p2-dielectric',
          patternLabel: 'ডাইইলেকট্রিক ধ্রুবক ($K = C_k/C_0$)',
          formulaIndex: 0,
          formulaLabel: '$K = C_k / C_0$',
          signature: `es118-p2-${c0}-${k}-${stage}`,
          prompt: `একটি সমান্তরাল পাত ধারকের মাঝখানে ডাইইলেকট্রিক প্রবেশ করায় ধারকত্ব $${c0}\\,\\mu\\text{F}$ থেকে বেড়ে $${ck}\\,\\mu\\text{F}$ হলো। ডাইইলেকট্রিক ধ্রুবক $K$ কত?`,
          correct: `$${k}$`,
          distractors: [`$${ck - c0}$`, `$${ck + c0}$`, `$${k * 2}$`],
          explanation: {
            formulaUsed: '$K = \\frac{C_k}{C_0}$',
            whyThisValue: `$${ck} / ${c0} = ${k}$।`,
            steps: [`$K = \\frac{${ck}}{${c0}} = ${k}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es118-p3-energy-cv2',
      label: 'সঞ্চিত শক্তি হিসাব ($U = \\frac{1}{2}CV^2$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { c: 2, v: 2000, u: 4, bad: [2, 8, 16] },
          { c: 4, v: 1000, u: 2, bad: [4, 1, 8] },
          { c: 6, v: 1000, u: 3, bad: [6, 1.5, 12] },
          { c: 8, v: 1000, u: 4, bad: [8, 2, 16] },
        ];
        const item = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p3-energy-cv2',
          patternLabel: 'সঞ্চিত শক্তি ($U = \\frac{1}{2}CV^2$)',
          formulaIndex: 1,
          formulaLabel: '$U = \\frac{1}{2}CV^2$',
          signature: `es118-p3-${item.c}-${item.v}-${stage}`,
          prompt: `$${item.c}\\,\\mu\\text{F}$ ধারকত্বের একটি ধারকে $${item.v}\\text{ V}$ বিভব পার্থক্য প্রয়োগ করলে সঞ্চিত শক্তির পরিমাণ কত?`,
          correct: `$${item.u}\\text{ J}$`,
          distractors: item.bad.map((b) => `$${b}\\text{ J}$`),
          explanation: {
            formulaUsed: '$U = \\frac{1}{2}CV^2$',
            whyThisValue: `$10^{-6}$ ও $(10^3)^2$ কাটাকাটি গিয়ে $${item.u}\\text{ J}$ আসে।`,
            steps: [`$U = \\frac{1}{2}\\times ${item.c}\\times 10^{-6} \\times (${item.v})^2 = ${item.u}\\text{ J}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es118-p4-voltage-ratio',
      label: 'বিভব পরিবর্তনে শক্তির অনুপাত ($U \\propto V^2$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: 3, v2: 9, mult: 9, bad: [3, 6, 27] },
          { v1: 4, v2: 12, mult: 9, bad: [3, 6, 16] },
          { v1: 5, v2: 10, mult: 4, bad: [2, 8, 16] },
          { v1: 2, v2: 8, mult: 16, bad: [4, 8, 32] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p4-voltage-ratio',
          patternLabel: 'বিভব পরিবর্তনে শক্তির অনুপাত ($U \\propto V^2$)',
          formulaIndex: 1,
          formulaLabel: '$U_2 / U_1 = (V_2 / V_1)^2$',
          signature: `es118-p4-${c.v1}-${c.v2}-${stage}`,
          prompt: `একটি নির্দিষ্ট ধারকে বিভব পার্থক্য $${c.v1}\\text{ V}$ হলে সঞ্চিত শক্তি $X$। বিভব পার্থক্য বাড়িয়ে $${c.v2}\\text{ V}$ করলে সঞ্চিত শক্তি কত হবে?`,
          correct: `$${c.mult}X$`,
          distractors: c.bad.map((b) => `$${b}X$`),
          explanation: {
            formulaUsed: '$U = \\frac{1}{2}CV^2 \\Rightarrow U \\propto V^2$',
            whyThisValue: `বিভব $${c.v2 / c.v1}$ গুণ হওয়ায় সঞ্চিত শক্তি $(${c.v2 / c.v1})^2 = ${c.mult}$ গুণ হবে।`,
            steps: [`$\\frac{U_2}{U_1} = \\left(\\frac{${c.v2}}{${c.v1}}\\right)^2 = ${c.mult} \\Rightarrow U_2 = ${c.mult}X$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es118-p5-battery-disconnect',
      label: 'ব্যাটারি বিচ্ছিন্ন বনাম ধাতব পাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ধারক চার্জিত করে ব্যাটারি খুলে ফেলার পর (শক্তি $U_0$) পাতদ্বয়ের দূরত্ব $3$ গুণ করলে নতুন সঞ্চিত শক্তি কত হবে?',
            a: '$3U_0$',
            bad: ['$U_0/3$', '$9U_0$', '$U_0/9$'],
            why: 'ব্যাটারি খোলা থাকলে $Q$ স্থির, তাই $U = \\frac{Q^2 d}{2\\epsilon_0 A} \\propto d$।',
          },
          {
            q: 'পাত-দূরত্ব $d$ ও ধারকত্ব $C$-এর ধারকের মাঝে $\\frac{3d}{4}$ পুরুত্বের ধাতব পাত ঢোকালে নতুন ধারকত্ব কত?',
            a: '$4C$',
            bad: ['$C/4$', '$\\frac{4}{3}C$', '$2C$'],
            why: 'কার্যকর বায়ু-স্তর $d - \\frac{3d}{4} = \\frac{d}{4}$, তাই $C^{\\prime} = \\frac{\\epsilon_0 A}{d/4} = 4C$।',
          },
          {
            q: 'ধারক চার্জিত করে ব্যাটারি বিচ্ছিন্ন করার পর পাত দুটি দূরে সরালে নিচের কোনটি বৃদ্ধি পায়?',
            a: 'বিভব পার্থক্য ($V$) ও সঞ্চিত শক্তি ($U$)',
            bad: ['ধারকত্ব ($C$)', 'ধারকের আধান ($Q$)', 'কোনোটিই নয়'],
            why: '$Q$ স্থির এবং $d\\uparrow \\Rightarrow C\\downarrow \\Rightarrow V = Q/C\\uparrow$ এবং $U = Q^2/2C\\uparrow$।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p5-battery-disconnect',
          patternLabel: 'ব্যাটারি বিচ্ছিন্ন বনাম ধাতব পাত',
          formulaIndex: 2,
          formulaLabel: '$C^{\\prime} = \\frac{\\epsilon_0 A}{d-t},\\; U \\propto d$',
          signature: `es118-p5-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: '$Q = \\text{ধ্রুবক} \\Rightarrow U = \\frac{Q^2}{2C} \\propto d$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
    {
      id: 'es118-p6-spherical-cap',
      label: 'গোলকীয় পরিবাহীর ধারকত্ব ($C = Kr / 9\\times 10^9$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { rCm: 9, k: 1, pf: 10, bad: [1, 90, 100] },
          { rCm: 18, k: 1, pf: 20, bad: [2, 18, 40] },
          { rCm: 12, k: 1.2, pf: 16, bad: [12, 8, 32] },
          { rCm: 9, k: 5, pf: 50, bad: [10, 45, 25] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 118,
          patternId: 'es118-p6-spherical-cap',
          patternLabel: 'গোলকীয় পরিবাহীর ধারকত্ব',
          formulaIndex: 0,
          formulaLabel: '$C = Kr / (9\\times 10^9)$',
          signature: `es118-p6-${c.rCm}-${c.k}-${stage}`,
          prompt: `$K = ${c.k}$ পরাবৈদ্যুতিক ধ্রুবকের মাধ্যমে $${c.rCm}\\text{ cm}$ ব্যাসার্ধের একটি গোলকীয় পরিবাহীর ধারকত্ব কত?`,
          correct: `$${c.pf}\\times 10^{-12}\\text{ F}$`,
          distractors: c.bad.map((b) => `$${b}\\times 10^{-12}\\text{ F}$`),
          explanation: {
            formulaUsed: '$C = 4\\pi\\epsilon_0 K r = \\frac{Kr}{9\\times 10^9}$',
            whyThisValue: `$\\frac{${c.k} \\times ${c.rCm / 100}}{9\\times 10^9} = ${c.pf}\\times 10^{-12}\\text{ F}$।`,
            steps: [`$C = \\frac{${c.k}\\times ${c.rCm}\\times 10^{-2}}{9\\times 10^9} = ${c.pf}\\times 10^{-12}\\text{ F}$`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 119: ধারকের শ্রেণি ও সমান্তরাল সমবায় ও বর্তনী (6 patterns)
  // =========================================================================
  119: [
    {
      id: 'es119-p1-ratio-n2',
      label: '$n$টি সমান ধারকের $C_p / C_s = n^2$',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4, 5, 6], rng);
        const sq = n * n;
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p1-ratio-n2',
          patternLabel: '$n$টি সমান ধারকের $C_p / C_s = n^2$',
          formulaIndex: 1,
          formulaLabel: '$C_p / C_s = n^2$',
          signature: `es119-p1-${n}-${stage}`,
          prompt: `সমান ধারকত্বের $${n}$টি ধারকের সমান্তরাল সমবায়ের তুল্য ধারকত্ব শ্রেণি সমবায়ের তুল্য ধারকত্বের কত গুণ?`,
          correct: `$${sq}$ গুণ`,
          distractors: [`$${n}$ গুণ`, `$${2 * n}$ গুণ`, `$\\frac{1}{${sq}}$ গুণ`],
          explanation: {
            formulaUsed: '$\\frac{C_p}{C_s} = \\frac{nC}{C/n} = n^2$',
            whyThisValue: `$n = ${n}$ হলে $n^2 = ${sq}$ গুণ।`,
            steps: [`$\\frac{C_p}{C_s} = ${n}^2 = ${sq}$ গুণ`],
          },
          rng,
        });
      },
    },
    {
      id: 'es119-p2-mixed-combo',
      label: 'মিশ্র ধারক সমবায়ের তুল্য ধারকত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p1: 6, p2: 3, s: 2, ans: '\\frac{18}{11}', bad: ['\\frac{11}{18}', '11', '3.5'] },
          { p1: 4, p2: 2, s: 3, ans: '2', bad: ['9', '4.5', '1.5'] },
          { p1: 6, p2: 6, s: 4, ans: '3', bad: ['16', '8', '2'] },
          { p1: 3, p2: 3, s: 6, ans: '3', bad: ['12', '4', '1.5'] },
        ];
        const c = pickOne(cases, rng);
        const cp = c.p1 + c.p2;
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p2-mixed-combo',
          patternLabel: 'মিশ্র ধারক সমবায়ের তুল্য ধারকত্ব',
          formulaIndex: 0,
          formulaLabel: '$C_{\\text{eq}} = \\frac{(C_1+C_2)C_3}{C_1+C_2+C_3}$',
          signature: `es119-p2-${c.p1}-${c.p2}-${c.s}-${stage}`,
          prompt: `$${c.p1}\\,\\mu\\text{F}$ ও $${c.p2}\\,\\mu\\text{F}$ ধারক দুটি সমান্তরালে যুক্ত হয়ে $${c.s}\\,\\mu\\text{F}$ ধারকের সাথে শ্রেণিতে যুক্ত। তুল্য ধারকত্ব কত?`,
          correct: `$${c.ans}\\,\\mu\\text{F}$`,
          distractors: c.bad.map((b) => `$${b}\\,\\mu\\text{F}$`),
          explanation: {
            formulaUsed: '$C_p = C_1 + C_2,\\quad C_{\\text{eq}} = \\frac{C_p C_3}{C_p + C_3}$',
            whyThisValue: `সমান্তরাল তুল্য $${cp}\\,\\mu\\text{F}$ ও $${c.s}\\,\\mu\\text{F}$ শ্রেণিতে যুক্ত হয়ে $${c.ans}\\,\\mu\\text{F}$।`,
            steps: [
              `$C_p = ${c.p1} + ${c.p2} = ${cp}\\,\\mu\\text{F}$`,
              `$C_{\\text{eq}} = \\frac{${cp}\\times ${c.s}}{${cp} + ${c.s}} = ${c.ans}\\,\\mu\\text{F}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es119-p3-find-unknown',
      label: 'শ্রেণি সমবায়ে অজানা ধারক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { c1: 6, cs: 2.4, c2: 4, bad: [3, 2, 8.4] },
          { c1: 6, cs: 2, c2: 3, bad: [4, 8, 1.5] },
          { c1: 12, cs: 3, c2: 4, bad: [9, 6, 15] },
          { c1: 10, cs: 2, c2: 2.5, bad: [8, 5, 12] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p3-find-unknown',
          patternLabel: 'শ্রেণি সমবায়ে অজানা ধারক নির্ণয়',
          formulaIndex: 0,
          formulaLabel: '$C_2 = \\frac{C_1 C_s}{C_1 - C_s}$',
          signature: `es119-p3-${c.c1}-${c.cs}-${stage}`,
          prompt: `দুটি ধারক শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব $${c.cs}\\,\\mu\\text{F}$ হয়। একটির মান $${c.c1}\\,\\mu\\text{F}$ হলে অপরটির মান কত?`,
          correct: `$${c.c2}\\,\\mu\\text{F}$`,
          distractors: c.bad.map((b) => `$${b}\\,\\mu\\text{F}$`),
          explanation: {
            formulaUsed: '$C_2 = \\frac{C_1 C_s}{C_1 - C_s}$',
            whyThisValue: `$\\frac{${c.c1}\\times ${c.cs}}{${c.c1} - ${c.cs}} = ${c.c2}\\,\\mu\\text{F}$।`,
            steps: [`$C_2 = \\frac{${c.c1}\\times ${c.cs}}{${c.c1} - ${c.cs}} = ${c.c2}\\,\\mu\\text{F}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es119-p4-sum-product',
      label: '$C_p$ ও $C_s$ থেকে ধারক দুটি নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { cp: 5, cs: 1.2, a: 3, b: 2, bad: ['4,\\; 1', '3.5,\\; 1.5', '4.2,\\; 0.8'] },
          { cp: 9, cs: 2, a: 6, b: 3, bad: ['7,\\; 2', '5,\\; 4', '8,\\; 1'] },
          { cp: 10, cs: 2.4, a: 6, b: 4, bad: ['8,\\; 2', '7,\\; 3', '5,\\; 5'] },
          { cp: 8, cs: 1.5, a: 6, b: 2, bad: ['5,\\; 3', '4,\\; 4', '7,\\; 1'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p4-sum-product',
          patternLabel: '$C_p$ ও $C_s$ থেকে ধারক দুটি নির্ণয়',
          formulaIndex: 0,
          formulaLabel: '$C_1 + C_2 = C_p,\\; C_1 C_2 = C_p C_s$',
          signature: `es119-p4-${c.cp}-${c.cs}-${stage}`,
          prompt: `দুটি ধারক সমান্তরালে যুক্ত করলে $${c.cp}\\,\\mu\\text{F}$ এবং শ্রেণিতে যুক্ত করলে $${c.cs}\\,\\mu\\text{F}$ হয়। ধারক দুটির মান কত $\\mu\\text{F}$?`,
          correct: `$${c.a},\\; ${c.b}$`,
          distractors: c.bad.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$C_1 + C_2 = C_p,\\quad C_1 C_2 = C_p C_s$',
            whyThisValue: `যোগফল $${c.cp}$ এবং গুণফল $${c.cp}\\times ${c.cs} = ${c.a * c.b}$ কেবল $${c.a}$ ও $${c.b}$-তেই মেলে।`,
            steps: [
              `$C_1 + C_2 = ${c.cp}$ এবং $C_1 C_2 = ${c.a * c.b}$`,
              `$\\therefore C_1 = ${c.a}\\,\\mu\\text{F},\\; C_2 = ${c.b}\\,\\mu\\text{F}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es119-p5-series-charge-energy',
      label: 'শ্রেণি সমবায়ে মোট চার্জ বা শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { c1: 2, c2: 3, c3: 6, v: 10, q: '1.0\\times 10^{-5}', bad: ['2.0\\times 10^{-5}', '6.0\\times 10^{-5}', '1.1\\times 10^{-4}'] },
          { c1: 3, c2: 6, c3: 2, v: 20, q: '2.0\\times 10^{-5}', bad: ['4.0\\times 10^{-5}', '1.0\\times 10^{-5}', '2.2\\times 10^{-4}'] },
          { c1: 6, c2: 6, c3: 6, v: 15, q: '3.0\\times 10^{-5}', bad: ['9.0\\times 10^{-5}', '1.5\\times 10^{-5}', '2.7\\times 10^{-4}'] },
        ];
        const c = pickOne(cases, rng);
        const ceq = c.c1 === 6 ? 2 : 1;
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p5-series-charge-energy',
          patternLabel: 'শ্রেণি সমবায়ে মোট চার্জ ($Q = C_s V$)',
          formulaIndex: 2,
          formulaLabel: '$Q = C_s V$',
          signature: `es119-p5-${c.c1}-${c.v}-${stage}`,
          prompt: `$${c.c1}, ${c.c2}$ ও $${c.c3}\\,\\mu\\text{F}$ ধারকত্বের তিনটি ধারককে শ্রেণিতে যুক্ত করে $${c.v}\\text{ V}$ ব্যাটারিতে লাগালে বর্তনীতে চার্জের পরিমাণ কত?`,
          correct: `$${c.q}\\text{ C}$`,
          distractors: c.bad.map((b) => `$${b}\\text{ C}$`),
          explanation: {
            formulaUsed: '$Q = C_s V$',
            whyThisValue: `তুল্য ধারকত্ব $C_s = ${ceq}\\,\\mu\\text{F}$ হওয়ায় $Q = ${ceq}\\times 10^{-6}\\times ${c.v} = ${c.q}\\text{ C}$।`,
            steps: [
              `$C_s = ${ceq}\\,\\mu\\text{F}$`,
              `$Q = ${ceq}\\times 10^{-6} \\times ${c.v} = ${c.q}\\text{ C}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'es119-p6-dc-steady-state',
      label: 'DC স্থির অবস্থায় RC বর্তনী ও সমবায় নীতি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একটি $12\\text{ V}$ ব্যাটারি $10\\,\\Omega$ রোধ ও $10\\,\\mu\\text{F}$ ধারকের সাথে শ্রেণিতে যুক্ত। অনেক সময় পর রোধের দুই প্রান্তে বিভব পার্থক্য কত?',
            a: '$0\\text{ V}$',
            bad: ['$12\\text{ V}$', '$6\\text{ V}$', '$1.2\\text{ V}$'],
            why: 'DC স্থির অবস্থায় পূর্ণ চার্জিত ধারক Open Circuit হয়ে যায় $\\Rightarrow I = 0 \\Rightarrow V_R = 0\\text{ V}$।',
          },
          {
            q: 'কয়েকটি ভিন্ন মানের ধারককে শ্রেণি সমবায়ে যুক্ত করলে কোন রাশিটি প্রত্যেকটিতে সমান থাকে?',
            a: 'চার্জ ($Q$)',
            bad: ['বিভব পার্থক্য ($V$)', 'সঞ্চিত শক্তি ($U$)', 'তড়িৎ প্রাবল্য ($E$)'],
            why: 'শ্রেণি সমবায়ে সব ধারকের চার্জ $Q$ সমান, আর সমান্তরাল সমবায়ে বিভব $V$ সমান থাকে।',
          },
          {
            q: '$2\\,\\mu\\text{F}, 50\\,\\mu\\text{F}$ ও $500\\,\\mu\\text{F}$ ধারক তিনটি শ্রেণিতে থাকলে তুল্য ধারকত্ব কত হবে?',
            a: '$2\\,\\mu\\text{F}$-এর চেয়ে ছোট',
            bad: ['$500\\,\\mu\\text{F}$-এর চেয়ে বড়', '$552\\,\\mu\\text{F}$', '$50\\,\\mu\\text{F}$'],
            why: 'শ্রেণিতে তুল্য ধারকত্ব সর্বদা ক্ষুদ্রতম ধারকের চেয়েও কম হয় ($C_s < C_{\\min}$)।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 119,
          patternId: 'es119-p6-dc-steady-state',
          patternLabel: 'DC স্থির অবস্থায় RC বর্তনী ও সমবায় নীতি',
          formulaIndex: 2,
          formulaLabel: 'শ্রেণি/সমান্তরাল ও DC Open Circuit',
          signature: `es119-p6-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: 'DC স্থির অবস্থা: $I = 0$; শ্রেণি: $Q$ সমান ও $C_s < C_{\\min}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 120: তড়িৎ ফ্লাক্স, গাউসের সূত্র, বলরেখা ও তড়িৎ দ্বিমেরু (6 patterns)
  // =========================================================================
  120: [
    {
      id: 'es120-p1-gauss-symbolic',
      label: 'গাউসের সূত্র প্রতীকী ফ্লাক্স ($q/\\epsilon_0$)',
      generate: (stage, rng = Math.random) => {
        const q = pickOne([2, 3, 5, 7], rng);
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p1-gauss-symbolic',
          patternLabel: 'গাউসের সূত্র প্রতীকী ফ্লাক্স',
          formulaIndex: 0,
          formulaLabel: '$\\Phi_E = q/\\epsilon_0$',
          signature: `es120-p1-${q}-${stage}`,
          prompt: `কোনো বদ্ধ তলের ভেতরে $${q}$ একক ধনাত্মক চার্জ আবদ্ধ থাকলে শূন্যস্থানে তলটির মধ্য দিয়ে মোট তড়িৎ ফ্লাক্স কত?`,
          correct: `$\\frac{${q}}{\\epsilon_0}$`,
          distractors: [
            `$${q}\\epsilon_0$`,
            `$\\frac{1}{${q}\\epsilon_0}$`,
            `$\\frac{${q}}{4\\pi\\epsilon_0}$`,
          ],
          explanation: {
            formulaUsed: '$\\Phi_E = \\frac{q_{\\text{in}}}{\\epsilon_0}$',
            whyThisValue: `গাউসের সূত্রানুযায়ী মোট ফ্লাক্স আবদ্ধ চার্জের $\\frac{1}{\\epsilon_0}$ গুণ।`,
            steps: [`$\\Phi_E = \\frac{${q}}{\\epsilon_0}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es120-p2-gauss-numeric',
      label: 'গাউসের সূত্র সংখ্যাসূচক ফ্লাক্স',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mult: 1, exp: -6, ans: '1.13\\times 10^5' },
          { mult: 4, exp: -3, ans: '4.5\\times 10^8' },
          { mult: 8.854, exp: -9, ans: '1.0\\times 10^3' },
          { mult: 17.71, exp: -12, ans: '2.0' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p2-gauss-numeric',
          patternLabel: 'গাউসের সূত্র সংখ্যাসূচক ফ্লাক্স',
          formulaIndex: 0,
          formulaLabel: '$\\Phi_E = q / \\epsilon_0$',
          signature: `es120-p2-${c.mult}-${c.exp}-${stage}`,
          prompt: `একটি গোলকের অভ্যন্তরে $${c.mult}\\times 10^{${c.exp}}\\text{ C}$ চার্জ থাকলে গোলকপৃষ্ঠে মোট বৈদ্যুতিক ফ্লাক্স কত? ($\\epsilon_0 = 8.854\\times 10^{-12}\\text{ SI}$)`,
          correct: `$${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
          distractors: [
            `$4.5\\times 10^{-8}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
            `$8.85\\times 10^{-6}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
            `$9.0\\times 10^{9}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
          ],
          explanation: {
            formulaUsed: '$\\Phi_E = \\frac{q}{\\epsilon_0}$',
            whyThisValue: `$q$-কে $\\epsilon_0 = 8.854\\times 10^{-12}$ দিয়ে ভাগ করলে $${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$ পাওয়া যায়।`,
            steps: [`$\\Phi_E = \\frac{${c.mult}\\times 10^{${c.exp}}}{8.854\\times 10^{-12}} \\approx ${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es120-p3-flux-ea',
      label: 'সুষম ক্ষেত্রে ফ্লাক্স ($\\Phi = EA\\cos\\theta$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { e: 200, a: 0.5, deg: 0, ans: 100, bad: [0, 50, 200] },
          { e: 400, a: 0.5, deg: 60, ans: 100, bad: [200, 0, 400] },
          { e: 300, a: 2, deg: 60, ans: 300, bad: [600, 150, 0] },
          { e: 500, a: 0.4, deg: 90, ans: 0, bad: [200, 100, 500] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p3-flux-ea',
          patternLabel: 'সুষম ক্ষেত্রে ফ্লাক্স ($\\Phi = EA\\cos\\theta$)',
          formulaIndex: 0,
          formulaLabel: '$\\Phi = EA\\cos\\theta$',
          signature: `es120-p3-${c.e}-${c.deg}-${stage}`,
          prompt: `$${c.e}\\text{ N/C}$ সুষম তড়িৎক্ষেত্র একটি $${c.a}\\text{ m}^2$ তলের ক্ষেত্রফল ভেক্টরের সাথে $${c.deg}^\\circ$ কোণ করলে তলটির মধ্য দিয়ে তড়িৎ ফ্লাক্স কত?`,
          correct: `$${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`,
          distractors: c.bad.map((b) => `$${b}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`),
          explanation: {
            formulaUsed: '$\\Phi_E = EA\\cos\\theta$',
            whyThisValue: `$${c.e}\\times ${c.a}\\times\\cos ${c.deg}^\\circ = ${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$।`,
            steps: [`$\\Phi_E = ${c.e}\\times ${c.a}\\times\\cos ${c.deg}^\\circ = ${c.ans}\\text{ N}\\cdot\\text{m}^2/\\text{C}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es120-p4-dipole-moment',
      label: 'তড়িৎ দ্বিমেরু ভ্রামক ($p = qd$)',
      generate: (stage, rng = Math.random) => {
        const q = pickOne([2, 3, 4, 5], rng);
        const dMm = pickOne([2, 3, 4, 5], rng);
        const p = q * dMm;
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p4-dipole-moment',
          patternLabel: 'তড়িৎ দ্বিমেরু ভ্রামক ($p = qd$)',
          formulaIndex: 1,
          formulaLabel: '$p = qd$',
          signature: `es120-p4-${q}-${dMm}-${stage}`,
          prompt: `$+${q}\\,\\mu\\text{C}$ ও $-${q}\\,\\mu\\text{C}$ দুটি চার্জ পরস্পর থেকে $${dMm}\\text{ mm}$ দূরে অবস্থিত। দ্বিমেরু ভ্রামকের মান কত?`,
          correct: `$${p}\\times 10^{-9}\\text{ C}\\cdot\\text{m}$`,
          distractors: [
            `$${p * 2}\\times 10^{-9}\\text{ C}\\cdot\\text{m}$`,
            `$${p}\\times 10^{-6}\\text{ C}\\cdot\\text{m}$`,
            `$${p / 2}\\times 10^{-9}\\text{ C}\\cdot\\text{m}$`,
          ],
          explanation: {
            formulaUsed: '$p = q \\cdot d$',
            whyThisValue: `$10^{-6}\\times 10^{-3} = 10^{-9}$ এবং $${q}\\times ${dMm} = ${p}$।`,
            steps: [`$p = (${q}\\times 10^{-6})\\times (${dMm}\\times 10^{-3}) = ${p}\\times 10^{-9}\\text{ C}\\cdot\\text{m}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es120-p5-dipole-torque',
      label: 'সুষম ক্ষেত্রে দ্বিমেরুর টর্ক ($\\tau = pE\\sin\\theta$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 4, e: 5, deg: 30, ans: 10, bad: [20, 5, 40] },
          { p: 6, e: 5, deg: 30, ans: 15, bad: [30, 10, 60] },
          { p: 4, e: 3, deg: 90, ans: 12, bad: [6, 24, 0] },
          { p: 5, e: 8, deg: 30, ans: 20, bad: [40, 10, 80] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p5-dipole-torque',
          patternLabel: 'সুষম ক্ষেত্রে দ্বিমেরুর টর্ক',
          formulaIndex: 2,
          formulaLabel: '$\\tau = pE\\sin\\theta$',
          signature: `es120-p5-${c.p}-${c.e}-${c.deg}-${stage}`,
          prompt: `$${c.p}\\times 10^{-6}\\text{ C}\\cdot\\text{m}$ ভ্রামকের একটি তড়িৎ দ্বিমেরু $${c.e}\\times 10^4\\text{ N/C}$ সুষম তড়িৎক্ষেত্রের সাথে $${c.deg}^\\circ$ কোণে থাকলে প্রযুক্ত টর্ক কত?`,
          correct: `$${c.ans}\\times 10^{-2}\\text{ N}\\cdot\\text{m}$`,
          distractors: c.bad.map((b) => `$${b}\\times 10^{-2}\\text{ N}\\cdot\\text{m}$`),
          explanation: {
            formulaUsed: '$\\tau = pE\\sin\\theta$',
            whyThisValue: `ঘাত $10^{-6+4} = 10^{-2}$ এবং $${c.p}\\times ${c.e}\\times \\sin ${c.deg}^\\circ = ${c.ans}$।`,
            steps: [`$\\tau = (${c.p}\\times 10^{-6})(${c.e}\\times 10^4)\\sin ${c.deg}^\\circ = ${c.ans}\\times 10^{-2}\\text{ N}\\cdot\\text{m}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'es120-p6-dipole-fieldlines',
      label: 'দ্বিমেরু দূরত্ব, বলরেখা ও অসম ক্ষেত্র',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একটি তড়িৎ দ্বিমেরুর জন্য তড়িৎক্ষেত্র প্রাবল্য দূরত্ব $r$-এর সাথে কীভাবে পরিবর্তিত হয়?',
            a: '$r^{-3}$',
            bad: ['$r^{-2}$', '$r^{-1}$', '$r^2$'],
            why: 'দ্বিমেরু প্রাবল্য $E \\propto r^{-3}$ (আর একক বিন্দু চার্জে $E \\propto r^{-2}$)।',
          },
          {
            q: 'অসম তড়িৎক্ষেত্রে কোনো তড়িৎ দ্বিমেরুকে $30^\\circ$ কোণে রাখলে দ্বিমেরুটির ওপর কী ক্রিয়া করবে?',
            a: 'টর্ক ও রৈখিক বল উভয়ই',
            bad: ['কেবল টর্ক', 'কেবল রৈখিক বল', 'কোনো বল বা টর্ক নয়'],
            why: 'অসম ক্ষেত্রে দুই প্রান্তে বল অসমান হওয়ায় লব্ধি রৈখিক বল এবং কোণের কারণে টর্ক দুটোই থাকে।',
          },
          {
            q: 'তড়িৎ বলরেখার ক্ষেত্রে নিচের কোন বক্তব্যটি সঠিক?',
            a: 'দুটি বলরেখা কখনোই পরস্পরকে ছেদ করে না',
            bad: [
              'বলরেখা পরিবাহীর পৃষ্ঠের সাথে সমান্তরাল থাকে',
              'বলরেখা দৈর্ঘ্য বরাবর প্রসারিত হতে চায়',
              'বলরেখা পরস্পরকে পার্শ্ব বরাবর আকর্ষণ করে',
            ],
            why: 'ছেদবিন্দুতে প্রাবল্যের দুটি দিক সম্ভব নয় বলে বলরেখা কখনোই ছেদ করে না।',
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          typeId: 120,
          patternId: 'es120-p6-dipole-fieldlines',
          patternLabel: 'দ্বিমেরু দূরত্ব, বলরেখা ও অসম ক্ষেত্র',
          formulaIndex: 2,
          formulaLabel: 'দ্বিমেরু ও বলরেখা ধর্ম',
          signature: `es120-p6-${c.a.length}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.bad,
          explanation: {
            formulaUsed: '$E_{\\text{dipole}} \\propto r^{-3}$ ও বলরেখার মৌলিক ধর্ম',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],
};
