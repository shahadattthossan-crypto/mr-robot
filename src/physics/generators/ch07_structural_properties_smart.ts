import type { GeneratedQuestion, SmartPatternDef } from '../types';

function pick<T>(arr: readonly T[], rng: () => number = Math.random): T {
  return arr[Math.floor(rng() * arr.length)];
}

function makeShuffledOptions(
  correct: string,
  wrongs: readonly string[],
  rng: () => number = Math.random
): { options: [string, string, string, string]; correctIndex: number } {
  const uniqueWrongs: string[] = [];
  for (const w of wrongs) {
    if (w !== correct && !uniqueWrongs.includes(w)) {
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }
  const pool = [correct, ...uniqueWrongs];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return {
    options: [pool[0], pool[1], pool[2], pool[3]],
    correctIndex: pool.indexOf(correct),
  };
}

function makeSmartQ(
  typeId: number,
  patternId: string,
  patternLabel: string,
  stage: string,
  rng: () => number = Math.random,
  formulaIndex: number,
  prompt: string,
  correct: string,
  wrongs: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[]
): GeneratedQuestion {
  const { options, correctIndex } = makeShuffledOptions(correct, wrongs, rng);
  const salt = Math.floor(rng() * 1e7);
  return {
    signature: `phy-ch07-smart-${typeId}-${patternId}-${stage}-${salt}`,
    typeId,
    formulaIndex,
    formulaLabel: `স্মার্ট প্যাটার্ন · ${patternLabel}`,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
    patternId,
    patternLabel,
  };
}

export const CH07_STRUCTURAL_PROPERTIES_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 49 SMART: পীড়ন, বিকৃতি, অসহ পীড়ন ও মাত্রা-একক (6 patterns)
  // =========================================================================
  49: [
    {
      id: 'stress-force-area',
      label: 'পীড়ন নির্ণয় (একক রূপান্তরসহ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: 20, A: '2\\text{ mm}^2', Am2: '2 \\times 10^{-6}', ans: '$10^7\\text{ Nm}^{-2}$', w: ['$10^6\\text{ Nm}^{-2}$', '$10^5\\text{ Nm}^{-2}$', '$4 \\times 10^7\\text{ Nm}^{-2}$'] },
          { F: 50, A: '5\\text{ mm}^2', Am2: '5 \\times 10^{-6}', ans: '$10^7\\text{ Nm}^{-2}$', w: ['$2.5 \\times 10^7\\text{ Nm}^{-2}$', '$10^6\\text{ Nm}^{-2}$', '$10^4\\text{ Nm}^{-2}$'] },
          { F: 40, A: '2\\text{ cm}^2', Am2: '2 \\times 10^{-4}', ans: '$2 \\times 10^5\\text{ Nm}^{-2}$', w: ['$2 \\times 10^7\\text{ Nm}^{-2}$', '$8 \\times 10^5\\text{ Nm}^{-2}$', '$2 \\times 10^3\\text{ Nm}^{-2}$'] },
          { F: 60, A: '3\\text{ mm}^2', Am2: '3 \\times 10^{-6}', ans: '$2 \\times 10^7\\text{ Nm}^{-2}$', w: ['$2 \\times 10^5\\text{ Nm}^{-2}$', '$1.8 \\times 10^7\\text{ Nm}^{-2}$', '$5 \\times 10^6\\text{ Nm}^{-2}$'] },
          { F: 100, A: '4\\text{ cm}^2', Am2: '4 \\times 10^{-4}', ans: '$2.5 \\times 10^5\\text{ Nm}^{-2}$', w: ['$2.5 \\times 10^7\\text{ Nm}^{-2}$', '$4 \\times 10^5\\text{ Nm}^{-2}$', '$2.5 \\times 10^4\\text{ Nm}^{-2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'stress-force-area',
          'পীড়ন নির্ণয়',
          stage,
          rng,
          0,
          `$${c.A}$ প্রস্থচ্ছেদের ক্ষেত্রফলবিশিষ্ট একটি তারে $${c.F}\\text{ N}$ বল প্রয়োগ করলে তারে সৃষ্ট পীড়ন কত হবে?`,
          c.ans,
          c.w,
          '$\\sigma = \\frac{F}{A}$',
          '$1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$ এবং $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$ বসিয়ে পীড়ন বের করা হয়।',
          [
            `$A = ${c.A} = ${c.Am2}\\text{ m}^2$`,
            `$\\sigma = \\frac{${c.F}}{${c.Am2}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'breaking-weight',
      label: 'অসহ পীড়ন ও অসহ ভার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 100, A: 2, ans: '$4.9 \\times 10^8\\text{ Nm}^{-2}$', w: ['$9.8 \\times 10^8\\text{ Nm}^{-2}$', '$4.9 \\times 10^6\\text{ Nm}^{-2}$', '$2.45 \\times 10^8\\text{ Nm}^{-2}$'] },
          { m: 50, A: 1, ans: '$4.9 \\times 10^8\\text{ Nm}^{-2}$', w: ['$4.9 \\times 10^7\\text{ Nm}^{-2}$', '$9.8 \\times 10^8\\text{ Nm}^{-2}$', '$5 \\times 10^7\\text{ Nm}^{-2}$'] },
          { m: 200, A: 4, ans: '$4.9 \\times 10^8\\text{ Nm}^{-2}$', w: ['$9.8 \\times 10^8\\text{ Nm}^{-2}$', '$4.9 \\times 10^7\\text{ Nm}^{-2}$', '$1.96 \\times 10^9\\text{ Nm}^{-2}$'] },
          { m: 20, A: 1, ans: '$1.96 \\times 10^8\\text{ Nm}^{-2}$', w: ['$1.96 \\times 10^6\\text{ Nm}^{-2}$', '$9.8 \\times 10^7\\text{ Nm}^{-2}$', '$3.92 \\times 10^8\\text{ Nm}^{-2}$'] },
          { m: 100, A: 5, ans: '$1.96 \\times 10^8\\text{ Nm}^{-2}$', w: ['$1.96 \\times 10^7\\text{ Nm}^{-2}$', '$4.9 \\times 10^8\\text{ Nm}^{-2}$', '$9.8 \\times 10^7\\text{ Nm}^{-2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'breaking-weight',
          'অসহ পীড়ন',
          stage,
          rng,
          0,
          `একটি তারের প্রস্থচ্ছেদের ক্ষেত্রফল $${c.A}\\text{ mm}^2$ এবং অসহ ভর $${c.m}\\text{ kg}$ হলে তারটির অসহ পীড়ন কত? ($g = 9.8\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$\\sigma_{\\max} = \\frac{mg}{A}$',
          'অসহ ভার $F = mg$ এবং ক্ষেত্রফলকে $\\text{m}^2$-এ রূপান্তর করে ভাগ করা হয়।',
          [
            `$F = ${c.m} \\times 9.8 = ${c.m * 9.8}\\text{ N}$, $A = ${c.A} \\times 10^{-6}\\text{ m}^2$`,
            `$\\sigma_{\\max} = \\frac{${c.m * 9.8}}{${c.A} \\times 10^{-6}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'stress-radius-ratio',
      label: 'ব্যাসার্ধ অনুপাতে পীড়নের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r1: 1, r2: 2, ans: '$4 : 1$', w: ['$1 : 4$', '$2 : 1$', '$1 : 2$'] },
          { r1: 2, r2: 3, ans: '$9 : 4$', w: ['$4 : 9$', '$3 : 2$', '$2 : 3$'] },
          { r1: 1, r2: 3, ans: '$9 : 1$', w: ['$1 : 9$', '$3 : 1$', '$1 : 3$'] },
          { r1: 3, r2: 4, ans: '$16 : 9$', w: ['$9 : 16$', '$4 : 3$', '$3 : 4$'] },
          { r1: 2, r2: 1, ans: '$1 : 4$', w: ['$4 : 1$', '$1 : 2$', '$2 : 1$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'stress-radius-ratio',
          'পীড়নের অনুপাত',
          stage,
          rng,
          1,
          `সমান বলে টানা দুটি তারের ব্যাসার্ধের অনুপাত $${c.r1} : ${c.r2}$ হলে তাদের পীড়নের অনুপাত কত হবে?`,
          c.ans,
          c.w,
          '$\\frac{\\sigma_1}{\\sigma_2} = \\left(\\frac{r_2}{r_1}\\right)^2$',
          'সমান বলে পীড়ন ব্যাসার্ধের বর্গের ব্যস্তানুপাতিক।',
          [
            `$\\sigma = \\frac{F}{\\pi r^2} \\Rightarrow \\sigma \\propto \\frac{1}{r^2}$`,
            `$\\frac{\\sigma_1}{\\sigma_2} = \\left(\\frac{${c.r2}}{${c.r1}}\\right)^2 = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'strain-calc',
      label: 'দৈর্ঘ্য বিকৃতি নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 2, l: '4\\text{ mm}', lm: '4 \\times 10^{-3}', ans: '$2 \\times 10^{-3}$', w: ['$2 \\times 10^{-2}$', '$8 \\times 10^{-3}$', '$5 \\times 10^{-4}$'] },
          { L: 5, l: '5\\text{ mm}', lm: '5 \\times 10^{-3}', ans: '$10^{-3}$', w: ['$10^{-2}$', '$2.5 \\times 10^{-2}$', '$10^{-4}$'] },
          { L: 4, l: '2\\text{ cm}', lm: '2 \\times 10^{-2}', ans: '$5 \\times 10^{-3}$', w: ['$5 \\times 10^{-2}$', '$8 \\times 10^{-3}$', '$2 \\times 10^{-3}$'] },
          { L: 1, l: '2\\text{ mm}', lm: '2 \\times 10^{-3}', ans: '$2 \\times 10^{-3}$', w: ['$2 \\times 10^{-2}$', '$2 \\times 10^{-4}$', '$5 \\times 10^{-3}$'] },
          { L: 2, l: '1\\text{ cm}', lm: '10^{-2}', ans: '$5 \\times 10^{-3}$', w: ['$2 \\times 10^{-2}$', '$5 \\times 10^{-4}$', '$10^{-2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'strain-calc',
          'দৈর্ঘ্য বিকৃতি',
          stage,
          rng,
          1,
          `$${c.L}\\text{ m}$ দীর্ঘ একটি তারে ভর ঝোলালে এর দৈর্ঘ্য $${c.l}$ বৃদ্ধি পায়। তারটির দৈর্ঘ্য বিকৃতি কত?`,
          c.ans,
          c.w,
          '$\\varepsilon = \\frac{l}{L}$',
          'দৈর্ঘ্য বৃদ্ধি $l$ ও আদি দৈর্ঘ্য $L$-কে একই এককে এনে অনুপাত নিতে হয়।',
          [
            `$l = ${c.l} = ${c.lm}\\text{ m}$, $L = ${c.L}\\text{ m}$`,
            `$\\varepsilon = \\frac{${c.lm}}{${c.L}} = ${c.ans.replace(/\$/g, '')}$ (এককবিহীন)`,
          ]
        );
      },
    },
    {
      id: 'dimension-unit-match',
      label: 'পীড়ন ও বিকৃতির মাত্রা-একক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পীড়নের মাত্রা সমীকরণ নিচের কোনটি?',
            ans: '$[ML^{-1}T^{-2}]$',
            w: ['$[MLT^{-2}]$', '$[ML^2T^{-2}]$', '$[M^0L^0T^0]$'],
            why: 'পীড়ন = বল / ক্ষেত্রফল $= \\frac{[MLT^{-2}]}{[L^2]} = [ML^{-1}T^{-2}]$।',
          },
          {
            q: 'নিচের কোন রাশিটি একক ও মাত্রাবিহীন?',
            ans: 'বিকৃতি',
            w: ['পীড়ন', 'ইয়ং-এর গুণাঙ্ক', 'পৃষ্ঠটান'],
            why: 'বিকৃতি সমজাতীয় দুই রাশির অনুপাত হওয়ায় এর কোনো একক বা মাত্রা নেই।',
          },
          {
            q: 'নিচের কোন জোড়া রাশির মাত্রা অভিন্ন?',
            ans: 'পীড়ন ও চাপ',
            w: ['পীড়ন ও বল', 'বিকৃতি ও পীড়ন', 'ইয়ং-এর গুণাঙ্ক ও পৃষ্ঠটান'],
            why: 'পীড়ন ও চাপ উভয়েরই একক $\\text{Nm}^{-2}$ এবং মাত্রা $[ML^{-1}T^{-2}]$।',
          },
          {
            q: 'স্থিতিস্থাপক গুণাঙ্কের SI একক নিচের কোনটি?',
            ans: '$\\text{Nm}^{-2}$',
            w: ['$\\text{Nm}^{-1}$', '$\\text{Nsm}^{-2}$', '$\\text{m}^2\\text{N}^{-1}$'],
            why: 'গুণাঙ্ক = পীড়ন / বিকৃতি; বিকৃতি এককহীন হওয়ায় একক পীড়নের সমান ($\\text{Nm}^{-2}$ বা $\\text{Pa}$)।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'dimension-unit-match',
          'মাত্রা ও একক',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$[\\sigma] = [ML^{-1}T^{-2}], \\quad [\\varepsilon] = [M^0L^0T^0]$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'breaking-radius-scaling',
      label: 'ব্যাসার্ধ পরিবর্তনে অসহ ভার বনাম অসহ পীড়ন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একই উপাদানের একটি তারের ব্যাসার্ধ দ্বিগুণ করলে এর অসহ ভার (Breaking Load) কত গুণ হবে?',
            ans: '$4$ গুণ',
            w: ['$2$ গুণ', 'অপরিবর্তিত থাকবে', 'অর্ধেক হবে'],
            f: '$W_{\\max} = \\sigma_{\\max} \\pi r^2 \\propto r^2$',
            why: 'অসহ ভার প্রস্থচ্ছেদের ক্ষেত্রফলের সমানুপাতিক, তাই ব্যাসার্ধ $2$ গুণ হলে $W_{\\max}$ হয় $2^2 = 4$ গুণ।',
          },
          {
            q: 'একই উপাদানের একটি তারের ব্যাসার্ধ দ্বিগুণ করলে এর অসহ পীড়ন (Breaking Stress) কত গুণ হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['$4$ গুণ', '$2$ গুণ', 'এক-চতুর্থাংশ হবে'],
            f: '$\\sigma_{\\max} = \\text{উপাদানের ধ্রুবক}$',
            why: 'অসহ পীড়ন কেবল উপাদানের ধর্ম; তারের ব্যাসার্ধ বা দৈর্ঘ্যের ওপর নির্ভর করে না।',
          },
          {
            q: 'একটি তারকে কেটে অর্ধেক দৈর্ঘ্য করলে এর অসহ ভার (Breaking Load) কী হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['অর্ধেক হবে', 'দ্বিগুণ হবে', 'চারগুণ হবে'],
            f: '$W_{\\max} = \\sigma_{\\max} A$ ($L$-এর ওপর অনির্ভরশীল)',
            why: 'অসহ ভার কেবল অসহ পীড়ন ও প্রস্থচ্ছেদের ক্ষেত্রফলের ওপর নির্ভর করে, দৈর্ঘ্যের ওপর নয়।',
          },
          {
            q: 'একই উপাদানের দুটি তারের ব্যাসের অনুপাত $1 : 3$ হলে তাদের অসহ ভারের অনুপাত কত?',
            ans: '$1 : 9$',
            w: ['$1 : 3$', '$9 : 1$', '$3 : 1$'],
            f: '$W_{\\max} \\propto d^2$',
            why: 'অসহ ভার ব্যাসের বর্গের সমানুপাতিক, তাই $(1/3)^2 = 1 : 9$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          49,
          'breaking-radius-scaling',
          'অসহ ভার ও পীড়ন',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          c.f,
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 50 SMART: ইয়ং-এর গুণাঙ্ক, দৈর্ঘ্য বৃদ্ধি ও শতকরা প্রসারণ (6 patterns)
  // =========================================================================
  50: [
    {
      id: 'young-percent-force',
      label: 'শতকরা প্রসারণে প্রয়োজনীয় বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { A: 1, Y: 2, p: 1, ans: '$2 \\times 10^3\\text{ N}$', w: ['$2 \\times 10^5\\text{ N}$', '$2 \\times 10^4\\text{ N}$', '$2 \\times 10^2\\text{ N}$'] },
          { A: 1, Y: 4, p: 1, ans: '$4 \\times 10^3\\text{ N}$', w: ['$4 \\times 10^5\\text{ N}$', '$4 \\times 10^4\\text{ N}$', '$4 \\times 10^2\\text{ N}$'] },
          { A: 2, Y: 2, p: 1, ans: '$4 \\times 10^3\\text{ N}$', w: ['$4 \\times 10^5\\text{ N}$', '$2 \\times 10^3\\text{ N}$', '$4 \\times 10^4\\text{ N}$'] },
          { A: 1, Y: 2, p: 2, ans: '$4 \\times 10^3\\text{ N}$', w: ['$2 \\times 10^3\\text{ N}$', '$4 \\times 10^5\\text{ N}$', '$8 \\times 10^3\\text{ N}$'] },
          { A: 2, Y: 3, p: 0.5, ans: '$3 \\times 10^3\\text{ N}$', w: ['$6 \\times 10^3\\text{ N}$', '$3 \\times 10^5\\text{ N}$', '$1.5 \\times 10^3\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-percent-force',
          'শতকরা প্রসারণে বল',
          stage,
          rng,
          0,
          `$${c.A}\\text{ mm}^2$ প্রস্থচ্ছেদ ও $Y = ${c.Y} \\times 10^{11}\\text{ Nm}^{-2}$ বিশিষ্ট তারের দৈর্ঘ্য $${c.p}\\%$ বৃদ্ধি করতে কত বল লাগবে?`,
          c.ans,
          c.w,
          '$F = Y A \\left(\\frac{l}{L}\\right)$',
          'শতকরা প্রসারণ $p\\%$ হলে বিকৃতি $\\frac{l}{L} = \\frac{p}{100}$ এবং $A = A_{\\text{mm}^2} \\times 10^{-6}\\text{ m}^2$।',
          [
            `$A = ${c.A} \\times 10^{-6}\\text{ m}^2$, $\\frac{l}{L} = \\frac{${c.p}}{100}$`,
            `$F = (${c.Y} \\times 10^{11}) \\times (${c.A} \\times 10^{-6}) \\times \\frac{${c.p}}{100} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'young-double-length',
      label: 'দৈর্ঘ্য দ্বিগুণ করতে প্রয়োজনীয় বল/পীড়ন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { A: 1, Y: 2, ans: '$2 \\times 10^5\\text{ N}$', w: ['$2 \\times 10^{11}\\text{ N}$', '$2 \\times 10^3\\text{ N}$', '$4 \\times 10^5\\text{ N}$'] },
          { A: 2, Y: 2, ans: '$4 \\times 10^5\\text{ N}$', w: ['$2 \\times 10^5\\text{ N}$', '$4 \\times 10^3\\text{ N}$', '$4 \\times 10^{11}\\text{ N}$'] },
          { A: 1, Y: 1.5, ans: '$1.5 \\times 10^5\\text{ N}$', w: ['$1.5 \\times 10^3\\text{ N}$', '$3 \\times 10^5\\text{ N}$', '$1.5 \\times 10^7\\text{ N}$'] },
          { A: 3, Y: 2, ans: '$6 \\times 10^5\\text{ N}$', w: ['$6 \\times 10^3\\text{ N}$', '$3 \\times 10^5\\text{ N}$', '$6 \\times 10^7\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-double-length',
          'দৈর্ঘ্য দ্বিগুণ করার বল',
          stage,
          rng,
          0,
          `$${c.A}\\text{ mm}^2$ প্রস্থচ্ছেদের তারের ইয়ং-এর গুণাঙ্ক $${c.Y} \\times 10^{11}\\text{ Nm}^{-2}$। এর দৈর্ঘ্য দ্বিগুণ করতে কত বল প্রয়োজন?`,
          c.ans,
          c.w,
          '$l = L \\Rightarrow F = Y A$',
          'দৈর্ঘ্য দ্বিগুণ হলে বৃদ্ধি $l = L$, অর্থাৎ বিকৃতি $= 1$ এবং $F = YA$।',
          [
            `দৈর্ঘ্য দ্বিগুণ হলে $\\frac{l}{L} = 1$`,
            `$F = Y A = (${c.Y} \\times 10^{11}) \\times (${c.A} \\times 10^{-6}) = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'young-calc-direct',
      label: 'ইয়ং-এর গুণাঙ্ক সরাসরি হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 2, A: 1, F: 100, l: 1, ans: '$2 \\times 10^{11}\\text{ Nm}^{-2}$', w: ['$10^{11}\\text{ Nm}^{-2}$', '$2 \\times 10^8\\text{ Nm}^{-2}$', '$4 \\times 10^{11}\\text{ Nm}^{-2}$'] },
          { L: 4, A: 2, F: 200, l: 2, ans: '$2 \\times 10^{11}\\text{ Nm}^{-2}$', w: ['$4 \\times 10^{11}\\text{ Nm}^{-2}$', '$10^{11}\\text{ Nm}^{-2}$', '$2 \\times 10^9\\text{ Nm}^{-2}$'] },
          { L: 3, A: 1, F: 100, l: 2, ans: '$1.5 \\times 10^{11}\\text{ Nm}^{-2}$', w: ['$3 \\times 10^{11}\\text{ Nm}^{-2}$', '$1.5 \\times 10^8\\text{ Nm}^{-2}$', '$6 \\times 10^{11}\\text{ Nm}^{-2}$'] },
          { L: 2, A: 2, F: 400, l: 4, ans: '$10^{11}\\text{ Nm}^{-2}$', w: ['$2 \\times 10^{11}\\text{ Nm}^{-2}$', '$4 \\times 10^{11}\\text{ Nm}^{-2}$', '$10^8\\text{ Nm}^{-2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-calc-direct',
          'ইয়ং-এর গুণাঙ্ক নির্ণয়',
          stage,
          rng,
          0,
          `$${c.L}\\text{ m}$ লম্বা ও $${c.A}\\text{ mm}^2$ প্রস্থচ্ছেদের তারে $${c.F}\\text{ N}$ বল প্রয়োগে দৈর্ঘ্য $${c.l}\\text{ mm}$ বাড়ে। তারটির ইয়ং-এর গুণাঙ্ক কত?`,
          c.ans,
          c.w,
          '$Y = \\frac{FL}{Al}$',
          '$A$-কে $\\text{m}^2$ ($10^{-6}$) এবং $l$-কে $\\text{m}$ ($10^{-3}$) এ বসিয়ে $Y$ বের করা হয়।',
          [
            `$A = ${c.A} \\times 10^{-6}\\text{ m}^2$, $l = ${c.l} \\times 10^{-3}\\text{ m}$`,
            `$Y = \\frac{${c.F} \\times ${c.L}}{(${c.A} \\times 10^{-6}) \\times (${c.l} \\times 10^{-3})} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'young-extension-ratio',
      label: 'দুই তারের প্রসারণের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { Lr: 'দ্বিগুণ', rr: 'দ্বিগুণ', l1: 4, ans: '$2\\text{ mm}$', w: ['$8\\text{ mm}$', '$4\\text{ mm}$', '$1\\text{ mm}$'], steps: ['$l \\propto \\frac{L}{r^2}$', '$\\frac{l_2}{l_1} = \\frac{2}{2^2} = \\frac{1}{2} \\Rightarrow l_2 = 2\\text{ mm}$'] },
          { Lr: 'অর্ধেক', rr: 'অর্ধেক', l1: 3, ans: '$6\\text{ mm}$', w: ['$3\\text{ mm}$', '$1.5\\text{ mm}$', '$12\\text{ mm}$'], steps: ['$l \\propto \\frac{L}{r^2}$', '$\\frac{l_2}{l_1} = \\frac{1/2}{(1/2)^2} = 2 \\Rightarrow l_2 = 6\\text{ mm}$'] },
          { Lr: 'সমান', rr: 'অর্ধেক', l1: 2, ans: '$8\\text{ mm}$', w: ['$4\\text{ mm}$', '$1\\text{ mm}$', '$0.5\\text{ mm}$'], steps: ['$l \\propto \\frac{1}{r^2}$', '$\\frac{l_2}{l_1} = \\frac{1}{(1/2)^2} = 4 \\Rightarrow l_2 = 8\\text{ mm}$'] },
          { Lr: 'দ্বিগুণ', rr: 'অর্ধেক', l1: 1, ans: '$8\\text{ mm}$', w: ['$4\\text{ mm}$', '$2\\text{ mm}$', '$0.5\\text{ mm}$'], steps: ['$l \\propto \\frac{L}{r^2}$', '$\\frac{l_2}{l_1} = \\frac{2}{(1/2)^2} = 8 \\Rightarrow l_2 = 8\\text{ mm}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-extension-ratio',
          'প্রসারণের তুলনা',
          stage,
          rng,
          1,
          `সমান বলে টানা একই উপাদানের প্রথম তারের প্রসারণ $${c.l1}\\text{ mm}$। দ্বিতীয় তারের দৈর্ঘ্য ${c.Lr} ও ব্যাসার্ধ ${c.rr} হলে তার প্রসারণ কত হবে?`,
          c.ans,
          c.w,
          '$l \\propto \\frac{L}{r^2}$ (একই উপাদান ও বলে)',
          'একই $F$ ও $Y$-এ প্রসারণ দৈর্ঘ্যের সমানুপাতিক ও ব্যাসার্ধের বর্গের ব্যস্তানুপাতিক।',
          c.steps
        );
      },
    },
    {
      id: 'young-invariance-trap',
      label: 'ইয়ং-এর গুণাঙ্ক অপরিবর্তিত থাকার শর্ত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একটি তারের দৈর্ঘ্য দ্বিগুণ ও প্রস্থচ্ছেদের ক্ষেত্রফল অর্ধেক করা হলে এর ইয়ং-এর গুণাঙ্ক কত গুণ হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['$4$ গুণ', '$2$ গুণ', 'অর্ধেক হবে'],
          },
          {
            q: 'একটি ইস্পাতের তারকে সমান দুই টুকরো করা হলো। প্রতি টুকরার ইয়ং-এর গুণাঙ্ক আদি মানের কত গুণ?',
            ans: 'একই ($1$ গুণ)',
            w: ['অর্ধেক', 'দ্বিগুণ', 'চারগুণ'],
          },
          {
            q: 'তারের ব্যাসার্ধ দ্বিগুণ করলে ইয়ং-এর গুণাঙ্ক $Y$-এর কী পরিবর্তন হবে?',
            ans: 'কোনো পরিবর্তন হবে না',
            w: ['$4$ গুণ হবে', 'এক-চতুর্থাংশ হবে', 'দ্বিগুণ হবে'],
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-invariance-trap',
          'Y-এর নির্ভরশীলতা',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          '$Y$ কেবল উপাদানের প্রকৃতি ও তাপমাত্রার ওপর নির্ভর করে',
          'তারের দৈর্ঘ্য, ব্যাসার্ধ বা আকার বদলালেও একই উপাদানের ইয়ং-এর গুণাঙ্ক $Y$ স্থির থাকে।',
          ['ইয়ং-এর গুণাঙ্ক উপাদানের একটি মৌলিক ধর্ম — জ্যামিতিক আকার বদলালে $Y$ বদলায় না।']
        );
      },
    },
    {
      id: 'young-cgs-si-compare',
      label: 'CGS-SI রূপান্তর ও উপাদানের তুলনা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ইস্পাতের ইয়ং-এর গুণাঙ্ক $2 \\times 10^{11}\\text{ Nm}^{-2}$ হলে CGS পদ্ধতিতে এর মান কত?',
            ans: '$2 \\times 10^{12}\\text{ dyne cm}^{-2}$',
            w: ['$2 \\times 10^{10}\\text{ dyne cm}^{-2}$', '$2 \\times 10^{13}\\text{ dyne cm}^{-2}$', '$2 \\times 10^9\\text{ dyne cm}^{-2}$'],
            why: '$1\\text{ Nm}^{-2} = \\frac{10^5\\text{ dyne}}{10^4\\text{ cm}^2} = 10\\text{ dyne cm}^{-2}$।',
          },
          {
            q: 'নিচের কোন পদার্থটি সর্বাপেক্ষা স্থিতিস্থাপক (সর্বোচ্চ $Y$)?',
            ans: 'ইস্পাত (Steel)',
            w: ['রাবার', 'তামা', 'অ্যালুমিনিয়াম'],
            why: 'ইস্পাতের ইয়ং-এর গুণাঙ্ক ($2 \\times 10^{11}\\text{ Nm}^{-2}$) রাবার, তামা ও অ্যালুমিনিয়ামের চেয়ে বেশি।',
          },
          {
            q: 'সমান দৈর্ঘ্য ও প্রস্থচ্ছেদের $A$ ও $B$ তারে সমান বল প্রয়োগে $A$-এর প্রসারণ $B$-এর অর্ধেক। তাহলে—',
            ans: '$Y_A = 2Y_B$',
            w: ['$Y_B = 2Y_A$', '$Y_A = 4Y_B$', '$Y_A = Y_B$'],
            why: 'একই $F, L, A$-তে $Y \\propto \\frac{1}{l}$; তাই $l_A = \\frac{1}{2}l_B \\Rightarrow Y_A = 2Y_B$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          50,
          'young-cgs-si-compare',
          'একক ও তুলনা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$1\\text{ Nm}^{-2} = 10\\text{ dyne cm}^{-2}, \\quad Y \\propto \\frac{1}{l}$',
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 51 SMART: আয়তন গুণাঙ্ক, দৃঢ়তার গুণাঙ্ক, সংনম্যতা ও অসংনম্যতা (6 patterns)
  // =========================================================================
  51: [
    {
      id: 'incompressibility-vs-compressibility',
      label: 'সংনম্যতা বনাম অসংনম্যতা ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোনো তরলের আয়তন গুণাঙ্ক $K = 2 \\times 10^9\\text{ Nm}^{-2}$ হলে এর সংনম্যতা (Compressibility) কত?',
            ans: '$5 \\times 10^{-10}\\text{ m}^2\\text{N}^{-1}$',
            w: ['$2 \\times 10^9\\text{ Nm}^{-2}$', '$2 \\times 10^{-9}\\text{ m}^2\\text{N}^{-1}$', '$5 \\times 10^{-9}\\text{ m}^2\\text{N}^{-1}$'],
            f: '$\\beta = \\frac{1}{K}$',
            why: 'সংনম্যতা হলো আয়তন গুণাঙ্কের বিপরীত রাশি: $\\frac{1}{2 \\times 10^9} = 0.5 \\times 10^{-9} = 5 \\times 10^{-10}\\text{ m}^2\\text{N}^{-1}$।',
          },
          {
            q: 'কোনো পদার্থের আয়তন গুণাঙ্ক $K = 0.8 \\times 10^9\\text{ Nm}^{-2}$ হলে এর অসংনম্যতা (Incompressibility) কত?',
            ans: '$\\frac{4}{5} \\times 10^9\\text{ Nm}^{-2}$',
            w: ['$\\frac{5}{4} \\times 10^{-9}\\text{ m}^2\\text{N}^{-1}$', '$\\frac{5}{4} \\times 10^9\\text{ Nm}^{-2}$', '$\\frac{4}{5} \\times 10^{-9}\\text{ m}^2\\text{N}^{-1}$'],
            f: 'অসংনম্যতা $= K$',
            why: 'আয়তন গুণাঙ্ক $K$-কেই অসংনম্যতা বলে — তাই মান উল্টাবে না, $0.8 = \\frac{4}{5}$।',
          },
          {
            q: 'কোনো তরলের আয়তন গুণাঙ্ক $4 \\times 10^9\\text{ Pa}$ হলে এর সংনম্যতা কত?',
            ans: '$2.5 \\times 10^{-10}\\text{ Pa}^{-1}$',
            w: ['$4 \\times 10^{-9}\\text{ Pa}^{-1}$', '$2.5 \\times 10^{-9}\\text{ Pa}^{-1}$', '$4 \\times 10^9\\text{ Pa}$'],
            f: '$\\beta = \\frac{1}{K}$',
            why: '$\\beta = \\frac{1}{4 \\times 10^9} = 0.25 \\times 10^{-9} = 2.5 \\times 10^{-10}\\text{ Pa}^{-1}$।',
          },
          {
            q: 'পানির আয়তন গুণাঙ্ক $2.1 \\times 10^9\\text{ Nm}^{-2}$ হলে এর অসংনম্যতা কত?',
            ans: '$2.1 \\times 10^9\\text{ Nm}^{-2}$',
            w: ['$2.1 \\times 10^{-9}\\text{ m}^2\\text{N}^{-1}$', '$4.76 \\times 10^{-10}\\text{ m}^2\\text{N}^{-1}$', '$1.05 \\times 10^9\\text{ Nm}^{-2}$'],
            f: 'অসংনম্যতা $= K$',
            why: 'অসংনম্যতা ও আয়তন গুণাঙ্ক একই রাশি।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          51,
          'incompressibility-vs-compressibility',
          'সংনম্যতা ও অসংনম্যতা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          c.f,
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'bulk-modulus-pressure',
      label: 'আয়তন গুণাঙ্ক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { P: '2 \\times 10^6', pct: '0.1', ans: '$2 \\times 10^9\\text{ Pa}$', w: ['$2 \\times 10^8\\text{ Pa}$', '$2 \\times 10^7\\text{ Pa}$', '$2 \\times 10^{10}\\text{ Pa}$'] },
          { P: '4 \\times 10^6', pct: '0.2', ans: '$2 \\times 10^9\\text{ Pa}$', w: ['$8 \\times 10^8\\text{ Pa}$', '$2 \\times 10^8\\text{ Pa}$', '$5 \\times 10^8\\text{ Pa}$'] },
          { P: '3 \\times 10^7', pct: '1', ans: '$3 \\times 10^9\\text{ Pa}$', w: ['$3 \\times 10^7\\text{ Pa}$', '$3 \\times 10^8\\text{ Pa}$', '$3 \\times 10^{10}\\text{ Pa}$'] },
          { P: '5 \\times 10^6', pct: '0.5', ans: '$10^9\\text{ Pa}$', w: ['$2.5 \\times 10^9\\text{ Pa}$', '$10^8\\text{ Pa}$', '$10^{10}\\text{ Pa}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          51,
          'bulk-modulus-pressure',
          'আয়তন গুণাঙ্ক',
          stage,
          rng,
          0,
          `$${c.P}\\text{ Pa}$ চাপ প্রয়োগে একটি তরলের আয়তন $${c.pct}\\%$ হ্রাস পায়। তরলটির আয়তন গুণাঙ্ক $K$ কত?`,
          c.ans,
          c.w,
          '$K = \\frac{\\Delta P}{\\Delta V / V}$',
          'শতকরা আয়তন হ্রাসকে $100$ দিয়ে ভাগ করে আয়তন বিকৃতি বের করতে হয়।',
          [
            `$\\frac{\\Delta V}{V} = \\frac{${c.pct}}{100}$`,
            `$K = \\frac{${c.P}}{${c.pct}/100} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'rigidity-shear-calc',
      label: 'দৃঢ়তার গুণাঙ্ক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: 400, A: '2 \\times 10^{-4}', th: 0.01, ans: '$2 \\times 10^8\\text{ Pa}$', w: ['$2 \\times 10^6\\text{ Pa}$', '$8 \\times 10^8\\text{ Pa}$', '$2 \\times 10^9\\text{ Pa}$'] },
          { F: 600, A: '3 \\times 10^{-4}', th: 0.02, ans: '$10^8\\text{ Pa}$', w: ['$2 \\times 10^8\\text{ Pa}$', '$10^7\\text{ Pa}$', '$4 \\times 10^8\\text{ Pa}$'] },
          { F: 500, A: '10^{-4}', th: 0.01, ans: '$5 \\times 10^8\\text{ Pa}$', w: ['$5 \\times 10^6\\text{ Pa}$', '$5 \\times 10^9\\text{ Pa}$', '$5 \\times 10^7\\text{ Pa}$'] },
          { F: 900, A: '3 \\times 10^{-4}', th: 0.01, ans: '$3 \\times 10^8\\text{ Pa}$', w: ['$3 \\times 10^6\\text{ Pa}$', '$9 \\times 10^8\\text{ Pa}$', '$3 \\times 10^9\\text{ Pa}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          51,
          'rigidity-shear-calc',
          'দৃঢ়তার গুণাঙ্ক',
          stage,
          rng,
          1,
          `$${c.A}\\text{ m}^2$ পৃষ্ঠতলে $${c.F}\\text{ N}$ স্পর্শকীয় বল প্রয়োগে কৌণিক বিকৃতি $${c.th}\\text{ rad}$ হলে দৃঢ়তার গুণাঙ্ক কত?`,
          c.ans,
          c.w,
          '$\\eta = \\frac{F}{A\\theta}$',
          'আকার পীড়ন ($F/A$) ও আকার বিকৃতি ($\\theta$)-এর অনুপাতই দৃঢ়তার গুণাঙ্ক।',
          [
            `$\\eta = \\frac{${c.F}}{(${c.A}) \\times ${c.th}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'rigidity-rod-weight',
      label: 'অনুভূমিক রডের দৃঢ়তার গুণাঙ্ক (DU স্টাইল)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { d: 2, m: 31.4, th: 0.01, ans: '$0.1\\text{ GPa}$', w: ['$1\\text{ GPa}$', '$0.01\\text{ GPa}$', '$10\\text{ GPa}$'] },
          { d: 2, m: 62.8, th: 0.01, ans: '$0.2\\text{ GPa}$', w: ['$2\\text{ GPa}$', '$0.02\\text{ GPa}$', '$0.4\\text{ GPa}$'] },
          { d: 2, m: 31.4, th: 0.02, ans: '$0.05\\text{ GPa}$', w: ['$0.5\\text{ GPa}$', '$0.1\\text{ GPa}$', '$0.2\\text{ GPa}$'] },
          { d: 4, m: 125.6, th: 0.01, ans: '$0.1\\text{ GPa}$', w: ['$0.4\\text{ GPa}$', '$1\\text{ GPa}$', '$0.025\\text{ GPa}$'] },
        ];
        const c = pick(cases, rng);
        const r = c.d / 2;
        return makeSmartQ(
          51,
          'rigidity-rod-weight',
          'রডের দৃঢ়তা গুণাঙ্ক',
          stage,
          rng,
          1,
          `$${c.d}\\text{ cm}$ ব্যাসের অনুভূমিক রডে $${c.m}\\text{ kg}$ ভর ঝোলালে কৌণিক বিকৃতি $${c.th}\\text{ rad}$ হয়। দৃঢ়তার গুণাঙ্ক কত? ($g = 10\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$\\eta = \\frac{mg}{\\pi r^2 \\theta}$',
          '$\\pi = 3.14$ ধরে ভরটি $\\pi$-এর গুণিতক হওয়ায় সহজেই কাটাকাটি হয়ে যায়।',
          [
            `$r = ${r}\\text{ cm} = ${r} \\times 10^{-2}\\text{ m} \\Rightarrow A = 3.14 \\times ${r * r} \\times 10^{-4}\\text{ m}^2$`,
            `$F = ${c.m * 10}\\text{ N} \\Rightarrow \\eta = \\frac{${c.m * 10}}{3.14 \\times ${r * r} \\times 10^{-4} \\times ${c.th}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'modulus-units-state',
      label: 'সংনম্যতার একক ও পদার্থের অবস্থা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'সংনম্যতার (Compressibility) SI একক কোনটি?',
            ans: '$\\text{m}^2\\text{N}^{-1}$',
            w: ['$\\text{Nm}^{-2}$', '$\\text{Nm}^{-1}$', 'এককবিহীন'],
            why: 'সংনম্যতা $= 1/K$, তাই এর একক $\\text{Pa}^{-1} = \\text{m}^2\\text{N}^{-1}$।',
          },
          {
            q: 'দৃঢ়তার গুণাঙ্ক বা কাঠিন্যের গুণাঙ্ক ($\\eta$) কোন পদার্থের জন্য প্রযোজ্য?',
            ans: 'কেবল কঠিন পদার্থ',
            w: ['কেবল তরল পদার্থ', 'কঠিন ও তরল উভয়ই', 'কঠিন, তরল ও গ্যাস'],
            why: 'তরল ও গ্যাসের নির্দিষ্ট আকার নেই, তাই দৃঢ়তার গুণাঙ্ক কেবল কঠিনের ধর্ম।',
          },
          {
            q: 'আয়তন গুণাঙ্ক ($K$) কোন পদার্থের জন্য প্রযোজ্য?',
            ans: 'কঠিন, তরল ও গ্যাস — তিনটিরই',
            w: ['কেবল কঠিন পদার্থ', 'কেবল তরল ও গ্যাস', 'কেবল গ্যাসীয় পদার্থ'],
            why: 'কঠিন, তরল ও গ্যাস — সবারই আয়তন পরিবর্তন হতে পারে, তাই সবার $K$ আছে।',
          },
          {
            q: 'আকার পীড়ন ও আকার বিকৃতির অনুপাতকে কী বলে?',
            ans: 'দৃঢ়তার গুণাঙ্ক',
            w: ['ইয়ং-এর গুণাঙ্ক', 'আয়তন গুণাঙ্ক', 'পয়সনের অনুপাত'],
            why: 'স্পর্শকীয় বলের ফলে আকার বিকৃতি ঘটলে অনুপাতটিকে দৃঢ়তার গুণাঙ্ক ($\\eta$) বলে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          51,
          'modulus-units-state',
          'গুণাঙ্কের একক ও ধর্ম',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          '$\\beta = 1/K \\; (\\text{m}^2\\text{N}^{-1}), \\quad \\eta = \\frac{\\text{আকার পীড়ন}}{\\text{আকার বিকৃতি}}$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'bulk-volume-change',
      label: 'চাপের ফলে শতকরা আয়তন হ্রাস',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { K: '2 \\times 10^9', P: '2 \\times 10^7', ans: '$1\\%$', w: ['$0.1\\%$', '$10\\%$', '$0.01\\%$'] },
          { K: '2 \\times 10^9', P: '4 \\times 10^6', ans: '$0.2\\%$', w: ['$2\\%$', '$0.02\\%$', '$0.5\\%$'] },
          { K: '4 \\times 10^9', P: '2 \\times 10^7', ans: '$0.5\\%$', w: ['$5\\%$', '$0.05\\%$', '$2\\%$'] },
          { K: '5 \\times 10^9', P: '5 \\times 10^6', ans: '$0.1\\%$', w: ['$1\\%$', '$0.01\\%$', '$0.5\\%$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          51,
          'bulk-volume-change',
          'শতকরা আয়তন হ্রাস',
          stage,
          rng,
          0,
          `$K = ${c.K}\\text{ Pa}$ বিশিষ্ট তরলে $${c.P}\\text{ Pa}$ চাপ প্রয়োগ করলে এর আয়তন শতকরা কত হ্রাস পাবে?`,
          c.ans,
          c.w,
          '$\\frac{\\Delta V}{V} \\times 100\\% = \\frac{\\Delta P}{K} \\times 100\\%$',
          'চাপকে আয়তন গুণাঙ্ক দিয়ে ভাগ করে $100\\%$ গুণ করলে শতকরা আয়তন হ্রাস পাওয়া যায়।',
          [
            `$\\frac{\\Delta V}{V} \\times 100\\% = \\frac{${c.P}}{${c.K}} \\times 100\\% = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 52 SMART: স্থিতিস্থাপক কৃতকাজ ও একক আয়তনে সঞ্চিত শক্তি (6 patterns)
  // =========================================================================
  52: [
    {
      id: 'work-half-fl',
      label: 'কৃতকাজ W = ½Fl',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: 100, l: 2, ans: '$0.1\\text{ J}$', w: ['$0.2\\text{ J}$', '$1\\text{ J}$', '$0.05\\text{ J}$'] },
          { F: 200, l: 4, ans: '$0.4\\text{ J}$', w: ['$0.8\\text{ J}$', '$4\\text{ J}$', '$0.2\\text{ J}$'] },
          { F: 50, l: 4, ans: '$0.1\\text{ J}$', w: ['$0.2\\text{ J}$', '$2\\text{ J}$', '$0.05\\text{ J}$'] },
          { F: 400, l: 5, ans: '$1\\text{ J}$', w: ['$2\\text{ J}$', '$0.5\\text{ J}$', '$10\\text{ J}$'] },
          { F: 80, l: 5, ans: '$0.2\\text{ J}$', w: ['$0.4\\text{ J}$', '$2\\text{ J}$', '$0.1\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'work-half-fl',
          'কৃতকাজ হিসাব',
          stage,
          rng,
          0,
          `একটি তারে $${c.F}\\text{ N}$ বল প্রয়োগ করায় এর দৈর্ঘ্য $${c.l}\\text{ mm}$ বৃদ্ধি পায়। তারটিকে টানতে কৃতকাজ কত?`,
          c.ans,
          c.w,
          '$W = \\frac{1}{2}Fl$',
          'গড় বল $\\frac{F}{2}$ ধরে কৃতকাজ হিসাব করতে হয়; $l$-কে মিটারে রূপান্তর করো।',
          [
            `$l = ${c.l}\\text{ mm} = ${c.l} \\times 10^{-3}\\text{ m}$`,
            `$W = \\frac{1}{2} \\times ${c.F} \\times ${c.l} \\times 10^{-3} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'work-yal2-2l',
      label: 'Y, A, L, l দিয়ে বিভবশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 1, A: '1\\text{ m}^2', Y: 2, l: 1, ans: '$10^5\\text{ J}$', w: ['$2 \\times 10^5\\text{ J}$', '$10^8\\text{ J}$', '$10^2\\text{ J}$'] },
          { L: 2, A: '1\\text{ mm}^2', Y: 2, l: 2, ans: '$0.2\\text{ J}$', w: ['$0.4\\text{ J}$', '$0.1\\text{ J}$', '$2\\text{ J}$'] },
          { L: 1, A: '2\\text{ mm}^2', Y: 2, l: 1, ans: '$0.2\\text{ J}$', w: ['$0.4\\text{ J}$', '$0.1\\text{ J}$', '$2\\text{ J}$'] },
          { L: 2, A: '2\\text{ mm}^2', Y: 4, l: 1, ans: '$0.2\\text{ J}$', w: ['$0.4\\text{ J}$', '$0.8\\text{ J}$', '$0.02\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'work-yal2-2l',
          'সঞ্চিত বিভবশক্তি',
          stage,
          rng,
          0,
          `$${c.L}\\text{ m}$ লম্বা ও $${c.A}$ প্রস্থচ্ছেদের তারের $Y = ${c.Y} \\times 10^{11}\\text{ Nm}^{-2}$। এর দৈর্ঘ্য $${c.l}\\text{ mm}$ বাড়াতে কৃতকাজ কত?`,
          c.ans,
          c.w,
          '$W = \\frac{YAl^2}{2L}$',
          'সব রাশি SI এককে বসিয়ে $W = \\frac{YAl^2}{2L}$ হিসাব করতে হয়।',
          [
            `$l = ${c.l} \\times 10^{-3}\\text{ m} \\Rightarrow l^2 = ${c.l * c.l} \\times 10^{-6}\\text{ m}^2$`,
            `$W = \\frac{YAl^2}{2L} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'energy-density-stress-strain',
      label: 'একক আয়তনে সঞ্চিত শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { S: '2 \\times 10^8', e: '2 \\times 10^{-3}', ans: '$2 \\times 10^5\\text{ Jm}^{-3}$', w: ['$4 \\times 10^5\\text{ Jm}^{-3}$', '$10^5\\text{ Jm}^{-3}$', '$2 \\times 10^4\\text{ Jm}^{-3}$'] },
          { S: '4 \\times 10^7', e: '5 \\times 10^{-4}', ans: '$10^4\\text{ Jm}^{-3}$', w: ['$2 \\times 10^4\\text{ Jm}^{-3}$', '$5 \\times 10^3\\text{ Jm}^{-3}$', '$10^3\\text{ Jm}^{-3}$'] },
          { S: '6 \\times 10^6', e: '10^{-3}', ans: '$3 \\times 10^3\\text{ Jm}^{-3}$', w: ['$6 \\times 10^3\\text{ Jm}^{-3}$', '$1.5 \\times 10^3\\text{ Jm}^{-3}$', '$3 \\times 10^4\\text{ Jm}^{-3}$'] },
          { S: '8 \\times 10^7', e: '2.5 \\times 10^{-3}', ans: '$10^5\\text{ Jm}^{-3}$', w: ['$2 \\times 10^5\\text{ Jm}^{-3}$', '$5 \\times 10^4\\text{ Jm}^{-3}$', '$10^4\\text{ Jm}^{-3}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'energy-density-stress-strain',
          'শক্তি ঘনত্ব নির্ণয়',
          stage,
          rng,
          1,
          `একটি তারে সৃষ্ট পীড়ন $${c.S}\\text{ Nm}^{-2}$ এবং বিকৃতি $${c.e}$ হলে তারটির একক আয়তনে সঞ্চিত স্থিতিস্থাপক শক্তি কত?`,
          c.ans,
          c.w,
          '$u = \\frac{1}{2} \\times \\text{পীড়ন} \\times \\text{বিকৃতি}$',
          'একক আয়তনে সঞ্চিত শক্তি পীড়ন ও বিকৃতির গুণফলের অর্ধেক।',
          [
            `$u = \\frac{1}{2} \\times (${c.S}) \\times (${c.e}) = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'energy-density-s2-2y',
      label: 'পীড়ন S ও গুণাঙ্ক Y থেকে শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$L$ দৈর্ঘ্য ও $A$ প্রস্থচ্ছেদের তারের ইয়ং-এর গুণাঙ্ক $Y$ এবং পীড়ন $S$ হলে মোট সঞ্চিত শক্তি কত?',
            ans: '$\\frac{S^2AL}{2Y}$',
            w: ['$\\frac{S^2}{2Y}$', '$\\frac{S^2AL}{Y}$', '$\\frac{YAL}{2S^2}$'],
            f: '$E = u \\cdot V = \\frac{S^2}{2Y} \\cdot AL$',
            why: 'একক আয়তনে শক্তি $u = \\frac{S^2}{2Y}$, তাই আয়তন $AL$ দিয়ে গুণ করলে মোট শক্তি $\\frac{S^2AL}{2Y}$।',
          },
          {
            q: 'একটি তারের পীড়ন $S$ ও ইয়ং-এর গুণাঙ্ক $Y$ হলে একক আয়তনে সঞ্চিত স্থিতিস্থাপক বিভবশক্তি কত?',
            ans: '$\\frac{S^2}{2Y}$',
            w: ['$\\frac{S^2}{Y}$', '$\\frac{S}{2Y}$', '$\\frac{YS^2}{2}$'],
            f: '$u = \\frac{1}{2} S \\varepsilon = \\frac{S^2}{2Y}$',
            why: 'বিকৃতি $\\varepsilon = S/Y$ বসালে $u = \\frac{1}{2} S (S/Y) = \\frac{S^2}{2Y}$।',
          },
          {
            q: 'একটি তারে $2 \\times 10^8\\text{ Nm}^{-2}$ পীড়ন সৃষ্টি হলে এবং $Y = 2 \\times 10^{11}\\text{ Nm}^{-2}$ হলে একক আয়তনে সঞ্চিত শক্তি কত?',
            ans: '$10^5\\text{ Jm}^{-3}$',
            w: ['$2 \\times 10^5\\text{ Jm}^{-3}$', '$4 \\times 10^5\\text{ Jm}^{-3}$', '$10^4\\text{ Jm}^{-3}$'],
            f: '$u = \\frac{S^2}{2Y}$',
            why: '$u = \\frac{(2 \\times 10^8)^2}{2 \\times 2 \\times 10^{11}} = \\frac{4 \\times 10^{16}}{4 \\times 10^{11}} = 10^5\\text{ Jm}^{-3}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'energy-density-s2-2y',
          'পীড়ন থেকে সঞ্চিত শক্তি',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          c.f,
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'work-extension-scaling',
      label: 'প্রসারণ পরিবর্তনে শক্তির অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 2, W1: 5, ans: '$20\\text{ J}$', w: ['$10\\text{ J}$', '$25\\text{ J}$', '$40\\text{ J}$'] },
          { k: 3, W1: 4, ans: '$36\\text{ J}$', w: ['$12\\text{ J}$', '$16\\text{ J}$', '$24\\text{ J}$'] },
          { k: 2, W1: 10, ans: '$40\\text{ J}$', w: ['$20\\text{ J}$', '$80\\text{ J}$', '$5\\text{ J}$'] },
          { k: 4, W1: 2, ans: '$32\\text{ J}$', w: ['$8\\text{ J}$', '$16\\text{ J}$', '$64\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'work-extension-scaling',
          'প্রসারণ ও শক্তি অনুপাত',
          stage,
          rng,
          0,
          `একটি তারকে $x$ পরিমাণ টেনে প্রসারিত করতে $${c.W1}\\text{ J}$ কাজ লাগে। ওই তারকে $${c.k}x$ পরিমাণ প্রসারিত করতে মোট কত কাজ লাগবে?`,
          c.ans,
          c.w,
          '$W \\propto l^2$',
          'সঞ্চিত স্থিতিস্থাপক শক্তি প্রসারণের বর্গের সমানুপাতিক।',
          [
            `$W_2 = ${c.k}^2 \\times W_1 = ${c.k * c.k} \\times ${c.W1} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'work-formula-identify',
      label: 'কৃন্তন ও দৈর্ঘ্য শক্তি-সূত্র যাচাই',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কৃন্তন বিকৃতির (Shear strain) ক্ষেত্রে একক আয়তনে সঞ্চিত স্থিতিস্থাপক বিভবশক্তি কোনটি?',
            ans: '$\\frac{1}{2} \\times \\text{পীড়ন} \\times \\text{বিকৃতি}$',
            w: ['$\\text{পীড়ন} \\times \\text{বিকৃতি}$', '$\\frac{\\text{পীড়ন}}{2 \\times \\text{বিকৃতি}}$', '$2 \\times \\text{পীড়ন} \\times \\text{বিকৃতি}$'],
            why: 'দৈর্ঘ্য, আয়তন ও কৃন্তন — তিন ধরনের বিকৃতিতেই একক আয়তনে সঞ্চিত শক্তি $\\frac{1}{2} \\times \\text{পীড়ন} \\times \\text{বিকৃতি}$।',
          },
          {
            q: 'একটি তারকে $F$ বল প্রয়োগে $l$ পরিমাণ বাড়ালে সঞ্চিত শক্তি $W$ এবং ব্যয়িত তাপের অনুপাত কত?',
            ans: '$1 : 1$ (অর্ধেক সঞ্চিত, অর্ধেক তাপ)',
            w: ['$2 : 1$', '$1 : 2$', 'সম্পূর্ণ শক্তি সঞ্চিত হয়'],
            why: 'হঠাৎ $F$ ওজন ঝোলালে ওজনের বিভবশক্তি হ্রাস $Fl$, তারে সঞ্চিত $\\frac{1}{2}Fl$ এবং বাকি $\\frac{1}{2}Fl$ তাপরূপে ব্যয় হয়।',
          },
          {
            q: 'একক আয়তনে সঞ্চিত স্থিতিস্থাপক শক্তির মাত্রা নিচের কোন রাশির মাত্রার সমান?',
            ans: 'চাপ ও পীড়ন',
            w: ['বল', 'ক্ষমতা', 'ভরবেগ'],
            why: '$[\\text{শক্তি}/\\text{আয়তন}] = \\frac{[ML^2T^{-2}]}{[L^3]} = [ML^{-1}T^{-2}]$, যা চাপ ও পীড়নের মাত্রার সমান।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          52,
          'work-formula-identify',
          'শক্তির ধারণা ও মাত্রা',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          '$u = \\frac{1}{2} \\sigma \\varepsilon \\; ([ML^{-1}T^{-2}])$',
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 53 SMART: পয়সনের অনুপাত, সীমা ও Y-K-σ সম্পর্ক (6 patterns)
  // =========================================================================
  53: [
    {
      id: 'poisson-direct-calc',
      label: 'পয়সনের অনুপাত সরাসরি নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 2, dL: 4, d: 2, dd: 0.001, ans: '$0.25$', w: ['$0.5$', '$0.4$', '$0.125$'] },
          { L: 1, dL: 2, d: 5, dd: 0.003, ans: '$0.3$', w: ['$0.6$', '$0.15$', '$0.45$'] },
          { L: 2, dL: 2, d: 4, dd: 0.0016, ans: '$0.4$', w: ['$0.2$', '$0.8$', '$0.25$'] },
          { L: 4, dL: 4, d: 2, dd: 0.0004, ans: '$0.2$', w: ['$0.4$', '$0.1$', '$0.5$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-direct-calc',
          'পয়সনের অনুপাত হিসাব',
          stage,
          rng,
          0,
          `$${c.L}\\text{ m}$ দৈর্ঘ্য ও $${c.d}\\text{ mm}$ ব্যাসের একটি তার টেনে $${c.dL}\\text{ mm}$ লম্বা করলে ব্যাস $${c.dd}\\text{ mm}$ কমে। পয়সনের অনুপাত $\\sigma$ কত?`,
          c.ans,
          c.w,
          '$\\sigma = \\frac{\\Delta d / d}{\\Delta L / L}$',
          'পার্শ্ব বিকৃতি ও দৈর্ঘ্য বিকৃতি আলাদাভাবে বের করে অনুপাত নিতে হয়।',
          [
            `পার্শ্ব বিকৃতি $= \\frac{${c.dd}}{${c.d}}$, দৈর্ঘ্য বিকৃতি $= \\frac{${c.dL} \\times 10^{-3}}{${c.L}}$`,
            `$\\sigma = \\frac{${c.dd}/${c.d}}{${c.dL} \\times 10^{-3}/${c.L}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'poisson-lateral-change',
      label: 'পয়সনের অনুপাত থেকে ব্যাস হ্রাস',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { sig: 0.3, eps: '10^{-3}', lat: '$3 \\times 10^{-4}$', w: ['$3 \\times 10^{-3}$', '$3 \\times 10^{-5}$', '$3.3 \\times 10^{-3}$'] },
          { sig: 0.25, eps: '4 \\times 10^{-3}', lat: '$10^{-3}$', w: ['$1.6 \\times 10^{-2}$', '$10^{-4}$', '$4 \\times 10^{-4}$'] },
          { sig: 0.4, eps: '5 \\times 10^{-3}', lat: '$2 \\times 10^{-3}$', w: ['$2 \\times 10^{-2}$', '$1.25 \\times 10^{-2}$', '$5 \\times 10^{-4}$'] },
          { sig: 0.2, eps: '2 \\times 10^{-3}', lat: '$4 \\times 10^{-4}$', w: ['$10^{-2}$', '$4 \\times 10^{-3}$', '$2 \\times 10^{-4}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-lateral-change',
          'পার্শ্ব বিকৃতি নির্ণয়',
          stage,
          rng,
          0,
          `একটি তারের পয়সনের অনুপাত $${c.sig}$ এবং দৈর্ঘ্য বিকৃতি $${c.eps}$ হলে এর পার্শ্ব বিকৃতি কত হবে?`,
          c.lat,
          c.w,
          'পার্শ্ব বিকৃতি $= \\sigma \\times \\text{দৈর্ঘ্য বিকৃতি}$',
          'সংজ্ঞানুযায়ী $\\sigma = \\frac{\\text{পার্শ্ব বিকৃতি}}{\\text{দৈর্ঘ্য বিকৃতি}}$।',
          [
            `পার্শ্ব বিকৃতি $= ${c.sig} \\times (${c.eps}) = ${c.lat.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'poisson-valid-limit',
      label: 'পয়সনের অনুপাতের সীমা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোনো পদার্থের পয়সনের অনুপাত নিচের কোনটি হতে পারে না?',
            ans: '$0.6$',
            w: ['$0.3$', '$0.45$', '$-0.5$'],
            why: 'তাত্ত্বিক সীমা $-1 < \\sigma < 0.5$ — তাই $0.5$-এর চেয়ে বড় মান ($0.6$) অসম্ভব।',
          },
          {
            q: 'পয়সনের অনুপাতের তাত্ত্বিক সীমা কোনটি?',
            ans: '$-1 < \\sigma < 0.5$',
            w: ['$0 < \\sigma < 1$', '$-0.5 < \\sigma < 1$', '$-1 < \\sigma < 1$'],
            why: 'স্থিতিস্থাপক সমদৈশিক কঠিনের জন্য $-1 < \\sigma < \\frac{1}{2}$।',
          },
          {
            q: 'নিচের কোন মানটি পয়সনের অনুপাতের জন্য সম্ভব নয়?',
            ans: '$0.75$',
            w: ['$0.25$', '$0.33$', '$-0.2$'],
            why: 'সর্বোচ্চ সীমা $0.5$, তাই $0.75$ সম্ভব নয়।',
          },
          {
            q: 'ধাতব পদার্থের পয়সনের অনুপাত সাধারণত কোন সীমায় থাকে?',
            ans: '$0.2$ থেকে $0.4$',
            w: ['$0.5$ থেকে $1.0$', '$-1$ থেকে $0$', '$1.0$ থেকে $2.0$'],
            why: 'বাস্তব ধাতব পদার্থের জন্য $\\sigma$ সাধারণত $0.2$–$0.4$ (গড়ে $\\approx 0.3$)।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-valid-limit',
          'পয়সনের অনুপাতের সীমা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$-1 < \\sigma < \\frac{1}{2}$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'poisson-yk-ratio',
      label: 'K ও Y-এর অনুপাত (Y = 3K(1-2σ))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { sig: 0.3, ask: 'K/Y', ans: '$\\frac{5}{6}$', w: ['$\\frac{6}{5}$', '$\\frac{3}{5}$', '$\\frac{2}{3}$'], steps: ['$Y = 3K(1 - 2 \\times 0.3) = 3K(0.4) = 1.2K$', '$\\frac{K}{Y} = \\frac{1}{1.2} = \\frac{5}{6}$'] },
          { sig: 0.25, ask: 'K/Y', ans: '$\\frac{2}{3}$', w: ['$\\frac{3}{2}$', '$\\frac{1}{3}$', '$\\frac{4}{3}$'], steps: ['$Y = 3K(1 - 0.5) = 1.5K$', '$\\frac{K}{Y} = \\frac{1}{1.5} = \\frac{2}{3}$'] },
          { sig: 0.4, ask: 'K/Y', ans: '$\\frac{5}{3}$', w: ['$\\frac{3}{5}$', '$\\frac{5}{6}$', '$\\frac{2}{5}$'], steps: ['$Y = 3K(1 - 0.8) = 0.6K$', '$\\frac{K}{Y} = \\frac{1}{0.6} = \\frac{5}{3}$'] },
          { sig: 0.2, ask: 'K/Y', ans: '$\\frac{5}{9}$', w: ['$\\frac{9}{5}$', '$\\frac{5}{6}$', '$\\frac{2}{3}$'], steps: ['$Y = 3K(1 - 0.4) = 1.8K$', '$\\frac{K}{Y} = \\frac{1}{1.8} = \\frac{5}{9}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-yk-ratio',
          'K ও Y-এর অনুপাত',
          stage,
          rng,
          1,
          `একটি পদার্থের পয়সনের অনুপাত $${c.sig}$ হলে, এর আয়তন গুণাঙ্ক ($K$) ও ইয়ং-এর গুণাঙ্কের ($Y$) অনুপাত $\\frac{K}{Y}$ কত?`,
          c.ans,
          c.w,
          '$Y = 3K(1 - 2\\sigma) \\Rightarrow \\frac{K}{Y} = \\frac{1}{3(1 - 2\\sigma)}$',
          'স্থিতিস্থাপক ধ্রুবকের সম্পর্ক $Y = 3K(1-2\\sigma)$ থেকে সরাসরি অনুপাত পাওয়া যায়।',
          c.steps
        );
      },
    },
    {
      id: 'poisson-yeta-ratio',
      label: 'Y ও η-এর অনুপাত (Y = 2η(1+σ))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { sig: 0.25, ans: '$2.5$', w: ['$1.5$', '$2.0$', '$3.0$'], steps: ['$Y = 2\\eta(1 + 0.25) = 2.5\\eta \\Rightarrow \\frac{Y}{\\eta} = 2.5$'] },
          { sig: 0.3, ans: '$2.6$', w: ['$1.4$', '$2.3$', '$3.2$'], steps: ['$Y = 2\\eta(1 + 0.3) = 2.6\\eta \\Rightarrow \\frac{Y}{\\eta} = 2.6$'] },
          { sig: 0.4, ans: '$2.8$', w: ['$1.2$', '$2.4$', '$3.6$'], steps: ['$Y = 2\\eta(1 + 0.4) = 2.8\\eta \\Rightarrow \\frac{Y}{\\eta} = 2.8$'] },
          { sig: 0.5, ans: '$3.0$', w: ['$2.0$', '$1.5$', '$2.5$'], steps: ['$Y = 2\\eta(1 + 0.5) = 3.0\\eta \\Rightarrow \\frac{Y}{\\eta} = 3.0$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-yeta-ratio',
          'Y ও η-এর অনুপাত',
          stage,
          rng,
          1,
          `একটি কঠিন পদার্থের পয়সনের অনুপাত $${c.sig}$ হলে ইয়ং-এর গুণাঙ্ক ($Y$) ও দৃঢ়তার গুণাঙ্কের ($\\eta$) অনুপাত $\\frac{Y}{\\eta}$ কত?`,
          c.ans,
          c.w,
          '$Y = 2\\eta(1 + \\sigma)$',
          '$Y$ এবং $\\eta$-এর সম্পর্ক $Y = 2\\eta(1 + \\sigma)$ ব্যবহার করে অনুপাত বের করা হয়।',
          c.steps
        );
      },
    },
    {
      id: 'poisson-properties-unit',
      label: 'পয়সনের অনুপাতের বৈশিষ্ট্য ও ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পয়সনের অনুপাতের একক ও মাত্রা কী?',
            ans: 'একক ও মাত্রাবিহীন',
            w: ['$\\text{Nm}^{-2}$ ও $[ML^{-1}T^{-2}]$', '$\\text{m}$ ও $[L]$', '$\\text{Nm}^{-1}$ ও $[MT^{-2}]$'],
            why: 'এটি দুটি বিকৃতির (পার্শ্ব ও দৈর্ঘ্য) অনুপাত হওয়ায় এর কোনো একক বা মাত্রা নেই।',
          },
          {
            q: 'পয়সনের অনুপাত কোন ধরনের পদার্থের বৈশিষ্ট্য?',
            ans: 'কেবল কঠিন পদার্থ',
            w: ['কেবল তরল পদার্থ', 'কেবল গ্যাসীয় পদার্থ', 'কঠিন ও তরল উভয়েরই'],
            why: 'নির্দিষ্ট আকার ও দৈর্ঘ্য-পার্শ্ব বিকৃতি কেবল কঠিন পদার্থেই ঘটে।',
          },
          {
            q: 'একটি তারকে টানলে আয়তন অপরিবর্তিত থাকে — এক্ষেত্রে পয়সনের অনুপাত $\\sigma$-এর মান কত?',
            ans: '$0.5$',
            w: ['$0$', '$1$', '$0.25$'],
            why: 'আয়তন ধ্রুব হলে $\\frac{\\Delta V}{V} = (1 - 2\\sigma)\\frac{\\Delta L}{L} = 0 \\Rightarrow \\sigma = 0.5$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          53,
          'poisson-properties-unit',
          'বৈশিষ্ট্য ও ফাঁদ',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$\\sigma = -\\frac{\\Delta d/d}{\\Delta L/L}$',
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 54 SMART: সান্দ্রতা, স্টোকসের সূত্র, প্রান্তীয় বেগ ও প্রবাহী প্রবাহ (6 patterns)
  // =========================================================================
  54: [
    {
      id: 'viscous-force-newton',
      label: 'নিউটনের সান্দ্রতা বল (F = ηA dv/dy)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eta: 0.5, A: 2, grad: 10, ans: '$10\\text{ N}$', w: ['$5\\text{ N}$', '$20\\text{ N}$', '$1\\text{ N}$'] },
          { eta: 0.2, A: 5, grad: 4, ans: '$4\\text{ N}$', w: ['$2\\text{ N}$', '$8\\text{ N}$', '$20\\text{ N}$'] },
          { eta: 1.5, A: 2, grad: 6, ans: '$18\\text{ N}$', w: ['$9\\text{ N}$', '$6\\text{ N}$', '$36\\text{ N}$'] },
          { eta: 0.4, A: 2.5, grad: 8, ans: '$8\\text{ N}$', w: ['$4\\text{ N}$', '$16\\text{ N}$', '$3.2\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'viscous-force-newton',
          'নিউটনের সান্দ্রবল',
          stage,
          rng,
          0,
          `সান্দ্রতাঙ্ক $\\eta = ${c.eta}\\text{ Pa}\\cdot\\text{s}$ বিশিষ্ট প্রবাহীতে $${c.A}\\text{ m}^2$ ক্ষেত্রফলের স্তরের বেগ অবক্রম $${c.grad}\\text{ s}^{-1}$ হলে সান্দ্রবল কত?`,
          c.ans,
          c.w,
          '$F = \\eta A \\frac{dv}{dy}$',
          'সান্দ্রবল সান্দ্রতাঙ্ক, স্তরের ক্ষেত্রফল ও বেগ অবক্রমের গুণফল।',
          [
            `$F = ${c.eta} \\times ${c.A} \\times ${c.grad} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'stokes-force-calc',
      label: 'স্টোকসের সূত্র (F = 6πηrv)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eta: 0.5, r: 2, v: 5, ans: '$0.03\\pi\\text{ N}$', w: ['$0.06\\pi\\text{ N}$', '$0.3\\pi\\text{ N}$', '$0.005\\pi\\text{ N}$'] },
          { eta: 1, r: 1, v: 2, ans: '$0.012\\pi\\text{ N}$', w: ['$0.006\\pi\\text{ N}$', '$0.12\\pi\\text{ N}$', '$0.024\\pi\\text{ N}$'] },
          { eta: 0.5, r: 1, v: 10, ans: '$0.03\\pi\\text{ N}$', w: ['$0.06\\pi\\text{ N}$', '$0.015\\pi\\text{ N}$', '$0.3\\pi\\text{ N}$'] },
          { eta: 2, r: 1, v: 5, ans: '$0.06\\pi\\text{ N}$', w: ['$0.03\\pi\\text{ N}$', '$0.6\\pi\\text{ N}$', '$0.012\\pi\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'stokes-force-calc',
          'স্টোকসের বল',
          stage,
          rng,
          0,
          `$\\eta = ${c.eta}\\text{ Pa}\\cdot\\text{s}$ সান্দ্রতাঙ্কের প্রবাহীতে $${c.r}\\text{ mm}$ ব্যাসার্ধের গোলক $${c.v}\\text{ ms}^{-1}$ বেগে পড়লে সান্দ্র বাধা কত?`,
          c.ans,
          c.w,
          '$F = 6\\pi\\eta r v$',
          'ব্যাসার্ধকে মিটারে ($10^{-3}\\text{ m}$) রূপান্তর করে স্টোকসের সূত্রে বসাতে হয়।',
          [
            `$r = ${c.r} \\times 10^{-3}\\text{ m}$`,
            `$F = 6\\pi \\times ${c.eta} \\times (${c.r} \\times 10^{-3}) \\times ${c.v} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'terminal-velocity-coalesce',
      label: 'ছোট ফোঁটা মিলে বড় ফোঁটার প্রান্তীয় বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 8, v: 8, k: 4, ans: '$32\\text{ cm/s}$', w: ['$16\\text{ cm/s}$', '$64\\text{ cm/s}$', '$24\\text{ cm/s}$'] },
          { n: 8, v: 5, k: 4, ans: '$20\\text{ cm/s}$', w: ['$10\\text{ cm/s}$', '$40\\text{ cm/s}$', '$15\\text{ cm/s}$'] },
          { n: 27, v: 2, k: 9, ans: '$18\\text{ cm/s}$', w: ['$6\\text{ cm/s}$', '$54\\text{ cm/s}$', '$9\\text{ cm/s}$'] },
          { n: 27, v: 4, k: 9, ans: '$36\\text{ cm/s}$', w: ['$12\\text{ cm/s}$', '$108\\text{ cm/s}$', '$18\\text{ cm/s}$'] },
          { n: 64, v: 1, k: 16, ans: '$16\\text{ cm/s}$', w: ['$4\\text{ cm/s}$', '$8\\text{ cm/s}$', '$64\\text{ cm/s}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'terminal-velocity-coalesce',
          'ফোঁটা সংযোজনে প্রান্তীয় বেগ',
          stage,
          rng,
          1,
          `$${c.n}$টি সমান ব্যাসার্ধের পানির ফোঁটা $${c.v}\\text{ cm/s}$ প্রান্তীয় বেগে পড়ছে। এরা একত্র হয়ে ১টি বড় ফোঁটা তৈরি করলে প্রান্তীয় বেগ কত হবে?`,
          c.ans,
          c.w,
          '$v_{\\text{big}} = n^{2/3}\\,v_{\\text{small}}$',
          '$n$টি ফোঁটা মিললে $R = n^{1/3}r$ এবং $v_t \\propto r^2$ হওয়ায় প্রান্তীয় বেগ $n^{2/3}$ গুণ হয়।',
          [
            `$n^{2/3} = ${c.n}^{2/3} = ${c.k}$`,
            `$v_{\\text{big}} = ${c.k} \\times ${c.v} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'terminal-velocity-radius',
      label: 'ব্যাসার্ধ পরিবর্তনে প্রান্তীয় বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { rRatio: 'দ্বিগুণ', v1: 5, ans: '$20\\text{ cm/s}$', w: ['$10\\text{ cm/s}$', '$40\\text{ cm/s}$', '$2.5\\text{ cm/s}$'], mult: '2^2 = 4' },
          { rRatio: 'তিনগুণ', v1: 2, ans: '$18\\text{ cm/s}$', w: ['$6\\text{ cm/s}$', '$54\\text{ cm/s}$', '$9\\text{ cm/s}$'], mult: '3^2 = 9' },
          { rRatio: 'অর্ধেক', v1: 12, ans: '$3\\text{ cm/s}$', w: ['$6\\text{ cm/s}$', '$24\\text{ cm/s}$', '$48\\text{ cm/s}$'], mult: '(1/2)^2 = 1/4' },
          { rRatio: 'দ্বিগুণ', v1: 3, ans: '$12\\text{ cm/s}$', w: ['$6\\text{ cm/s}$', '$24\\text{ cm/s}$', '$1.5\\text{ cm/s}$'], mult: '2^2 = 4' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'terminal-velocity-radius',
          'ব্যাসার্ধ ও প্রান্তীয় বেগ',
          stage,
          rng,
          1,
          `একই উপাদানের প্রথম গোলকের প্রান্তীয় বেগ $${c.v1}\\text{ cm/s}$। দ্বিতীয় গোলকের ব্যাসার্ধ ${c.rRatio} হলে এর প্রান্তীয় বেগ কত হবে?`,
          c.ans,
          c.w,
          '$v_t \\propto r^2$',
          'প্রান্তীয় বেগ গোলকের ব্যাসার্ধের বর্গের সমানুপাতিক।',
          [
            `ব্যাসার্ধ ${c.rRatio} হলে প্রান্তীয় বেগের গুণক $= ${c.mult}$`,
            `সুতরাং নতুন প্রান্তীয় বেগ $= ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'viscosity-temp-units',
      label: 'তাপমাত্রার প্রভাব, একক ও মাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'তাপমাত্রা বৃদ্ধি করলে তরল ও গ্যাসের সান্দ্রতা যথাক্রমে কী হয়?',
            ans: 'তরলে কমে, গ্যাসে বাড়ে',
            w: ['তরলে বাড়ে, গ্যাসে কমে', 'উভয়েই কমে', 'উভয়েই বাড়ে'],
            why: 'তাপ বাড়লে তরলে আন্তঃআণবিক আকর্ষণ কমে ($\\eta \\downarrow$), কিন্তু গ্যাসে অণুর ভরবেগ বিনিময় বাড়ে ($\\eta \\propto \\sqrt{T}$)।',
          },
          {
            q: 'সান্দ্রতা গুণাঙ্ক ($\\eta$)-এর মাত্রা সমীকরণ নিচের কোনটি?',
            ans: '$[ML^{-1}T^{-1}]$',
            w: ['$[ML^{-1}T^{-2}]$', '$[MLT^{-1}]$', '$[MT^{-2}]$'],
            why: '$\\eta = \\frac{F}{A(dv/dy)} \\Rightarrow \\frac{[MLT^{-2}]}{[L^2][T^{-1}]} = [ML^{-1}T^{-1}]$।',
          },
          {
            q: 'সান্দ্রতা গুণাঙ্কের SI একক কোনটি?',
            ans: '$\\text{Nsm}^{-2}$ বা $\\text{Pa}\\cdot\\text{s}$',
            w: ['$\\text{Nm}^{-1}$', '$\\text{Nm}^{-2}$', '$\\text{Ns}^{-1}\\text{m}^{-2}$'],
            why: '$1\\text{ Pa}\\cdot\\text{s} = 1\\text{ Nsm}^{-2} = 10\\text{ Poise}$।',
          },
          {
            q: 'গ্যাসের সান্দ্রতা গুণাঙ্ক পরম তাপমাত্রা $T$-এর সাথে কীভাবে সম্পর্কিত?',
            ans: '$\\eta \\propto \\sqrt{T}$',
            w: ['$\\eta \\propto T$', '$\\eta \\propto \\frac{1}{T}$', '$\\eta \\propto T^2$'],
            why: 'গ্যাসের গতিতত্ত্ব অনুযায়ী $\\eta \\propto \\sqrt{T}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'viscosity-temp-units',
          'তাপমাত্রা ও মাত্রা',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          '$[\\eta] = [ML^{-1}T^{-1}], \\quad \\eta_{\\text{gas}} \\propto \\sqrt{T}$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'fluid-flow-concepts',
      label: 'সংকট বেগ, ঘর্ষণ ও প্রবাহী ধারণা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'প্রবাহীর যে সর্বোচ্চ বেগ পর্যন্ত প্রবাহ শান্ত (ধারারেখ) থাকে এবং এরপর অশান্ত হয়, তাকে কী বলে?',
            ans: 'সংকট বেগ (Critical velocity)',
            w: ['প্রান্তীয় বেগ', 'মুক্তিবেগ', 'প্লাবন বেগ'],
            why: 'সংকট বেগ অতিক্রম করলে শান্ত প্রবাহ অশান্ত (বিক্ষিপ্ত) প্রবাহে রূপান্তরিত হয়।',
          },
          {
            q: 'তরলের সান্দ্রতা নিচের কোনটির সাথে সাদৃশ্যপূর্ণ?',
            ans: 'কঠিনের ঘর্ষণ বল',
            w: ['পৃষ্ঠটান', 'প্লবতা', 'মহাকর্ষ বল'],
            why: 'কঠিন তলের ঘর্ষণের মতোই সান্দ্রতা তরলের স্তরগুলোর আপেক্ষিক গতিতে বাধা দেয়।',
          },
          {
            q: 'একটি বিকারের পানিতে ভাসমান বরফখণ্ড সম্পূর্ণ গলে গেলে পানির তলের উচ্চতা—',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['বেড়ে যাবে', 'কমে যাবে', 'প্রথমে বাড়বে পরে কমবে'],
            why: 'আর্কিমিডিসের নীতি অনুসারে ভাসমান বরফ নিজের ওজনের সমান পানি অপসারণ করে, তাই গলে ঠিক সেই আয়তনই দখল করে।',
          },
          {
            q: 'নিচের কোন পদার্থটির সান্দ্রতা সবচেয়ে বেশি?',
            ans: 'গ্লিসারিন',
            w: ['পানি', 'কেরোসিন', 'বায়ু'],
            why: 'অণুগুলোর মধ্যকার শক্তিশালী হাইড্রোজেন বন্ধনের কারণে গ্লিসারিনের সান্দ্রতা পানি, কেরোসিন ও বায়ুর চেয়ে অনেক বেশি।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          54,
          'fluid-flow-concepts',
          'প্রবাহী প্রবাহ ধারণা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          'শান্ত $\\to$ অশান্ত সীমা = সংকট বেগ',
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 55 SMART: পৃষ্ঠটান, পৃষ্ঠশক্তি, অতিরিক্ত চাপ ও ফোঁটা বিভাজন (6 patterns)
  // =========================================================================
  55: [
    {
      id: 'surface-tension-needle',
      label: 'সুই বা পাত তুলতে বল (F = 2LT)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 5, T: '7.2 \\times 10^{-2}', ans: '$7.2 \\times 10^{-3}\\text{ N}$', w: ['$3.6 \\times 10^{-3}\\text{ N}$', '$7.2 \\times 10^{-2}\\text{ N}$', '$1.44 \\times 10^{-2}\\text{ N}$'] },
          { L: 10, T: '7.2 \\times 10^{-2}', ans: '$1.44 \\times 10^{-2}\\text{ N}$', w: ['$7.2 \\times 10^{-3}\\text{ N}$', '$2.88 \\times 10^{-2}\\text{ N}$', '$1.44 \\times 10^{-3}\\text{ N}$'] },
          { L: 5, T: '5 \\times 10^{-2}', ans: '$5 \\times 10^{-3}\\text{ N}$', w: ['$2.5 \\times 10^{-3}\\text{ N}$', '$10^{-2}\\text{ N}$', '$5 \\times 10^{-2}\\text{ N}$'] },
          { L: 2.5, T: '6 \\times 10^{-2}', ans: '$3 \\times 10^{-3}\\text{ N}$', w: ['$1.5 \\times 10^{-3}\\text{ N}$', '$6 \\times 10^{-3}\\text{ N}$', '$3 \\times 10^{-2}\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'surface-tension-needle',
          'সুই তোলার বল',
          stage,
          rng,
          0,
          `$${c.L}\\text{ cm}$ দীর্ঘ একটি সুইকে $T = ${c.T}\\text{ Nm}^{-1}$ পৃষ্ঠটানের পানির উপরিভাগ থেকে তুলতে ন্যূনতম কত অতিরিক্ত বল লাগবে?`,
          c.ans,
          c.w,
          '$F = 2LT$',
          'সুইয়ের দুই পাশ পানির সংস্পর্শে থাকে বলে মোট দৈর্ঘ্য $2L$ নিতে হয়।',
          [
            `$L = ${c.L} \\times 10^{-2}\\text{ m}$`,
            `$F = 2 \\times (${c.L} \\times 10^{-2}) \\times (${c.T}) = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'surface-energy-work',
      label: 'পৃষ্ঠশক্তি ও ক্ষেত্রফল বৃদ্ধিতে কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dA: '10\\text{ cm}^2', dAm2: '10^{-3}', T: '7.2 \\times 10^{-2}', sides: 1, label: 'তরল পৃষ্ঠের', ans: '$7.2 \\times 10^{-5}\\text{ J}$', w: ['$1.44 \\times 10^{-4}\\text{ J}$', '$7.2 \\times 10^{-3}\\text{ J}$', '$7.2 \\times 10^{-6}\\text{ J}$'] },
          { dA: '5\\text{ cm}^2', dAm2: '5 \\times 10^{-4}', T: '4 \\times 10^{-2}', sides: 2, label: 'সাবানের পর্দার', ans: '$4 \\times 10^{-5}\\text{ J}$', w: ['$2 \\times 10^{-5}\\text{ J}$', '$8 \\times 10^{-5}\\text{ J}$', '$4 \\times 10^{-3}\\text{ J}$'] },
          { dA: '20\\text{ cm}^2', dAm2: '2 \\times 10^{-3}', T: '5 \\times 10^{-2}', sides: 1, label: 'তরল পৃষ্ঠের', ans: '$10^{-4}\\text{ J}$', w: ['$2 \\times 10^{-4}\\text{ J}$', '$10^{-2}\\text{ J}$', '$5 \\times 10^{-5}\\text{ J}$'] },
          { dA: '10\\text{ cm}^2', dAm2: '10^{-3}', T: '3 \\times 10^{-2}', sides: 2, label: 'সাবানের পর্দার', ans: '$6 \\times 10^{-5}\\text{ J}$', w: ['$3 \\times 10^{-5}\\text{ J}$', '$6 \\times 10^{-3}\\text{ J}$', '$1.2 \\times 10^{-4}\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'surface-energy-work',
          'পৃষ্ঠক্ষেত্রফল বৃদ্ধিতে কাজ',
          stage,
          rng,
          0,
          `$T = ${c.T}\\text{ Nm}^{-1}$ পৃষ্ঠটানের একটি ${c.label} ক্ষেত্রফল $${c.dA}$ বাড়াতে কত কাজ করতে হবে?`,
          c.ans,
          c.w,
          c.sides === 2 ? '$W = 2T\\Delta A$ (সাবানের পর্দার ২টি মুক্ত তল)' : '$W = T\\Delta A$',
          c.sides === 2
            ? 'সাবানের পর্দার দুই দিকে মুক্ত তল থাকায় $W = 2T\\Delta A$ বসাতে হয়।'
            : 'একটি মুক্ত তলের ক্ষেত্রফল $\\Delta A$ বাড়াতে কৃতকাজ $W = T\\Delta A$।',
          [
            `$\\Delta A = ${c.dA} = ${c.dAm2}\\text{ m}^2$`,
            `$W = ${c.sides === 2 ? '2 \\times ' : ''}(${c.T}) \\times (${c.dAm2}) = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'excess-pressure-drop-bubble',
      label: 'অতিরিক্ত চাপ: ফোঁটা (2T/r) বনাম বুদবুদ (4T/r)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { kind: 'সাবানের বুদবুদের', mult: 4, r: 1, T: '3.2 \\times 10^{-2}', ans: '$12.8\\text{ Nm}^{-2}$', w: ['$6.4\\text{ Nm}^{-2}$', '$3.2\\text{ Nm}^{-2}$', '$25.6\\text{ Nm}^{-2}$'] },
          { kind: 'পানির ফোঁটার', mult: 2, r: 1, T: '7.2 \\times 10^{-2}', ans: '$14.4\\text{ Nm}^{-2}$', w: ['$28.8\\text{ Nm}^{-2}$', '$7.2\\text{ Nm}^{-2}$', '$1.44\\text{ Nm}^{-2}$'] },
          { kind: 'সাবানের বুদবুদের', mult: 4, r: 2, T: '3 \\times 10^{-2}', ans: '$6\\text{ Nm}^{-2}$', w: ['$3\\text{ Nm}^{-2}$', '$12\\text{ Nm}^{-2}$', '$1.5\\text{ Nm}^{-2}$'] },
          { kind: 'পানির ফোঁটার', mult: 2, r: 2, T: '7 \\times 10^{-2}', ans: '$7\\text{ Nm}^{-2}$', w: ['$14\\text{ Nm}^{-2}$', '$3.5\\text{ Nm}^{-2}$', '$28\\text{ Nm}^{-2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'excess-pressure-drop-bubble',
          'অতিরিক্ত চাপ হিসাব',
          stage,
          rng,
          1,
          `$${c.r}\\text{ cm}$ ব্যাসার্ধের একটি ${c.kind} পৃষ্ঠটান $${c.T}\\text{ Nm}^{-1}$ হলে ভেতর ও বাইরের অতিরিক্ত চাপ কত?`,
          c.ans,
          c.w,
          c.mult === 4 ? '$\\Delta P = \\frac{4T}{r}$' : '$\\Delta P = \\frac{2T}{r}$',
          c.mult === 4
            ? 'সাবানের বুদবুদে ২টি মুক্ত তল থাকায় $\\Delta P = \\frac{4T}{r}$।'
            : 'তরলের ফোঁটায় ১টি মুক্ত তল থাকায় $\\Delta P = \\frac{2T}{r}$।',
          [
            `$r = ${c.r} \\times 10^{-2}\\text{ m}$`,
            `$\\Delta P = \\frac{${c.mult} \\times (${c.T})}{${c.r} \\times 10^{-2}} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'drop-splitting-area-work',
      label: 'বড় ফোঁটা ভেঙে ছোট ফোঁটা হলে ক্ষেত্রফল ও শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 8, k: 2, ans: '$2$ গুণ', w: ['$4$ গুণ', '$8$ গুণ', 'অপরিবর্তিত'], why: 'মোট পৃষ্ঠক্ষেত্রফল $A_2 = n^{1/3} A_1 = 8^{1/3} A_1 = 2 A_1$।' },
          { n: 27, k: 3, ans: '$3$ গুণ', w: ['$9$ গুণ', '$27$ গুণ', 'এক-তৃতীয়াংশ'], why: 'মোট পৃষ্ঠক্ষেত্রফল $A_2 = n^{1/3} A_1 = 27^{1/3} A_1 = 3 A_1$।' },
          { n: 64, k: 4, ans: '$4$ গুণ', w: ['$8$ গুণ', '$16$ গুণ', '$64$ গুণ'], why: 'মোট পৃষ্ঠক্ষেত্রফল $A_2 = n^{1/3} A_1 = 64^{1/3} A_1 = 4 A_1$।' },
          { n: 1000, k: 10, ans: '$10$ গুণ', w: ['$100$ গুণ', '$1000$ গুণ', '$30$ গুণ'], why: 'মোট পৃষ্ঠক্ষেত্রফল $A_2 = n^{1/3} A_1 = 1000^{1/3} A_1 = 10 A_1$।' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'drop-splitting-area-work',
          'ফোঁটা বিভাজনে ক্ষেত্রফল',
          stage,
          rng,
          1,
          `একটি বড় পানির ফোঁটা ভেঙে $${c.n}$টি সমান ছোট ফোঁটায় পরিণত হলে মোট পৃষ্ঠক্ষেত্রফল (বা মোট পৃষ্ঠশক্তি) পূর্বের কত গুণ হবে?`,
          c.ans,
          c.w,
          '$A_{\\text{new}} = n^{1/3} A_{\\text{old}}$',
          c.why,
          [
            `ছোট ফোঁটার ব্যাসার্ধ $r = \\frac{R}{n^{1/3}} = \\frac{R}{${c.k}}$`,
            `মোট ক্ষেত্রফল $= n \\cdot 4\\pi r^2 = n^{1/3}(4\\pi R^2) = ${c.k} A_{\\text{old}}$`,
          ]
        );
      },
    },
    {
      id: 'surface-tension-factors',
      label: 'পৃষ্ঠটানের প্রভাবক ও সংকট তাপমাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'সংকট তাপমাত্রায় (Critical Temperature) কোনো তরলের পৃষ্ঠটানের মান কত হয়?',
            ans: 'শূন্য ($0$)',
            w: ['সর্বোচ্চ', 'অসীম', '$72 \\times 10^{-3}\\text{ Nm}^{-1}$'],
            why: 'তাপমাত্রা বাড়লে পৃষ্ঠটান কমতে থাকে এবং সংকট তাপমাত্রায় তরল ও বাষ্পের বিভেদতল বিলুপ্ত হয়ে $T = 0$ হয়।',
          },
          {
            q: 'পানিতে সাবান বা ডিটারজেন্ট মেশালে পানির পৃষ্ঠটান কী হয়?',
            ans: 'হ্রাস পায়',
            w: ['বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'দ্বিগুণ হয়'],
            why: 'সাবান বা ডিটারজেন্টের মতো জৈব পদার্থ পানির পৃষ্ঠটান কমিয়ে দেয়, ফলে কাপড় সহজে পরিষ্কার হয়।',
          },
          {
            q: 'তরলের তাপমাত্রা বাড়ালে পৃষ্ঠটানের কী পরিবর্তন হয়?',
            ans: 'কমে যায়',
            w: ['বেড়ে যায়', 'অপরিবর্তিত থাকে', 'প্রথমে কমে পরে বাড়ে'],
            why: 'তাপমাত্রা বাড়লে অণুগুলোর গতিশক্তি বাড়ে ও সংসক্তি বল দুর্বল হয়, ফলে পৃষ্ঠটান কমে।',
          },
          {
            q: 'বৃষ্টির ফোঁটা গোলাকার হওয়ার মূল কারণ কী?',
            ans: 'পৃষ্ঠটান',
            w: ['সান্দ্রতা', 'মহাকর্ষ', 'প্লবতা'],
            why: 'নির্দিষ্ট আয়তনের জন্য গোলকের পৃষ্ঠক্ষেত্রফল সর্বনিম্ন — পৃষ্ঠটান ক্ষেত্রফল সংকুচিত করে ফোঁটাকে গোলাকার করে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'surface-tension-factors',
          'পৃষ্ঠটানের প্রভাবক',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          'তাপমাত্রা/সাবান $\\uparrow \\Rightarrow T \\downarrow$; $T_c$-এ $T = 0$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'surface-tension-dim-unit',
      label: 'পৃষ্ঠটান ও পৃষ্ঠশক্তির একক-মাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পৃষ্ঠটান ও পৃষ্ঠশক্তির মাত্রা সমীকরণ কোনটি?',
            ans: '$[MT^{-2}]$',
            w: ['$[ML^{-1}T^{-2}]$', '$[MLT^{-2}]$', '$[ML^{-1}T^{-1}]$'],
            why: '$T = \\frac{F}{l} \\Rightarrow \\frac{[MLT^{-2}]}{[L]} = [MT^{-2}]$।',
          },
          {
            q: 'কোনো তরলের পৃষ্ঠটান $72 \\times 10^{-3}\\text{ Nm}^{-1}$ হলে এর পৃষ্ঠশক্তি কত?',
            ans: '$72 \\times 10^{-3}\\text{ Jm}^{-2}$',
            w: ['$36 \\times 10^{-3}\\text{ Jm}^{-2}$', '$144 \\times 10^{-3}\\text{ Jm}^{-2}$', '$7.2 \\times 10^{-3}\\text{ Jm}^{-2}$'],
            why: 'সমোষ্ণ প্রক্রিয়ায় পৃষ্ঠশক্তি ও পৃষ্ঠটান সাংখ্যিকভাবে সমান ($E = T$) এবং $1\\text{ Nm}^{-1} = 1\\text{ Jm}^{-2}$।',
          },
          {
            q: 'আণবিক তত্ত্বের সাহায্যে সর্বপ্রথম পৃষ্ঠটানের ব্যাখ্যা দেন কোন বিজ্ঞানী?',
            ans: 'ল্যাপ্লাস (Laplace)',
            w: ['নিউটন', 'স্টোকস', 'হুক'],
            why: 'ফরাসি বিজ্ঞানী ল্যাপ্লাস আন্তঃআণবিক সংসক্তি বলের সাহায্যে পৃষ্ঠটান ব্যাখ্যা করেন।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          55,
          'surface-tension-dim-unit',
          'মাত্রা ও সমতা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$E = T, \\quad [T] = [MT^{-2}]$',
          c.why,
          [c.why]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 56 SMART: কৈশিকতা, স্পর্শ কোণ ও সংসক্তি-আসঞ্জন বল (6 patterns)
  // =========================================================================
  56: [
    {
      id: 'capillary-height-calc',
      label: 'কৈশিক উচ্চতা নির্ণয় (h = 2T/rρg)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { T: '7.5 \\times 10^{-2}', r: 0.5, rho: 1000, ans: '$3\\text{ cm}$', w: ['$1.5\\text{ cm}$', '$6\\text{ cm}$', '$0.3\\text{ cm}$'] },
          { T: '5 \\times 10^{-2}', r: 0.2, rho: 1000, ans: '$5\\text{ cm}$', w: ['$2.5\\text{ cm}$', '$10\\text{ cm}$', '$1\\text{ cm}$'] },
          { T: '6 \\times 10^{-2}', r: 0.3, rho: 1000, ans: '$4\\text{ cm}$', w: ['$2\\text{ cm}$', '$8\\text{ cm}$', '$0.4\\text{ cm}$'] },
          { T: '8 \\times 10^{-2}', r: 0.4, rho: 1000, ans: '$4\\text{ cm}$', w: ['$2\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'capillary-height-calc',
          'কৈশিক উচ্চতা হিসাব',
          stage,
          rng,
          0,
          `$${c.r}\\text{ mm}$ ব্যাসার্ধের কৈশিক নল $T = ${c.T}\\text{ Nm}^{-1}$ পৃষ্ঠটানের পানিতে ডোবালে পানি কত উচ্চতায় উঠবে? ($\\theta = 0^\\circ, g = 10\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$h = \\frac{2T\\cos\\theta}{r\\rho g}$',
          '$\\cos 0^\\circ = 1$, $r = r_{\\text{mm}} \\times 10^{-3}\\text{ m}$ এবং $\\rho = 1000\\text{ kgm}^{-3}$ বসিয়ে $h$ বের করা হয়।',
          [
            `$h = \\frac{2 \\times (${c.T})}{(${c.r} \\times 10^{-3}) \\times 1000 \\times 10} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'capillary-tension-from-h',
      label: 'কৈশিক উচ্চতা থেকে পৃষ্ঠটান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 0.2, h: 6, rho: 1000, ans: '$6 \\times 10^{-2}\\text{ Nm}^{-1}$', w: ['$1.2 \\times 10^{-1}\\text{ Nm}^{-1}$', '$3 \\times 10^{-2}\\text{ Nm}^{-1}$', '$6 \\times 10^{-3}\\text{ Nm}^{-1}$'] },
          { r: 0.1, h: 15, rho: 1000, ans: '$7.5 \\times 10^{-2}\\text{ Nm}^{-1}$', w: ['$1.5 \\times 10^{-1}\\text{ Nm}^{-1}$', '$3.75 \\times 10^{-2}\\text{ Nm}^{-1}$', '$7.5 \\times 10^{-3}\\text{ Nm}^{-1}$'] },
          { r: 0.5, h: 3, rho: 1000, ans: '$7.5 \\times 10^{-2}\\text{ Nm}^{-1}$', w: ['$1.5 \\times 10^{-1}\\text{ Nm}^{-1}$', '$3.75 \\times 10^{-2}\\text{ Nm}^{-1}$', '$7.5 \\times 10^{-1}\\text{ Nm}^{-1}$'] },
          { r: 0.2, h: 5, rho: 800, ans: '$4 \\times 10^{-2}\\text{ Nm}^{-1}$', w: ['$8 \\times 10^{-2}\\text{ Nm}^{-1}$', '$2 \\times 10^{-2}\\text{ Nm}^{-1}$', '$4 \\times 10^{-3}\\text{ Nm}^{-1}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'capillary-tension-from-h',
          'উচ্চতা থেকে পৃষ্ঠটান',
          stage,
          rng,
          0,
          `$${c.r}\\text{ mm}$ ব্যাসার্ধের কৈশিক নলে $${c.rho}\\text{ kgm}^{-3}$ ঘনত্বের তরল $${c.h}\\text{ cm}$ উপরে উঠলে পৃষ্ঠটান কত? ($\\theta = 0^\\circ, g = 10\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$T = \\frac{h r \\rho g}{2}$',
          'সব রাশি SI এককে বসিয়ে $T = \\frac{hr\\rho g}{2}$ বের করা হয়।',
          [
            `$h = ${c.h} \\times 10^{-2}\\text{ m}$, $r = ${c.r} \\times 10^{-3}\\text{ m}$`,
            `$T = \\frac{(${c.h} \\times 10^{-2}) \\times (${c.r} \\times 10^{-3}) \\times ${c.rho} \\times 10}{2} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'capillary-radius-scaling',
      label: 'নলের ব্যাসার্ধ পরিবর্তন: h বনাম T ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একটি কৈশিক নলে পানি $6\\text{ cm}$ উপরে উঠে। নলের ব্যাস অর্ধেক করলে পানি কত উচ্চতায় উঠবে?',
            ans: '$12\\text{ cm}$',
            w: ['$3\\text{ cm}$', '$24\\text{ cm}$', '$6\\text{ cm}$'],
            f: '$h \\propto \\frac{1}{r}$',
            why: 'কৈশিক উচ্চতা ব্যাসার্ধের ব্যস্তানুপাতিক — ব্যাস অর্ধেক করলে উচ্চতা দ্বিগুণ ($12\\text{ cm}$) হয়।',
          },
          {
            q: 'পানির পৃষ্ঠটান $72\\text{ dyne/cm}$। কৈশিক নলের ব্যাসার্ধ অর্ধেক করলে পানির পৃষ্ঠটান কত হবে?',
            ans: '$72\\text{ dyne/cm}$ (অপরিবর্তিত)',
            w: ['$144\\text{ dyne/cm}$', '$36\\text{ dyne/cm}$', '$288\\text{ dyne/cm}$'],
            f: '$T$ কেবল তরলের ধর্ম',
            why: 'নলের ব্যাসার্ধ বদলালে উচ্চতা $h$ বদলায়, কিন্তু তরলের পৃষ্ঠটান $T$ অপরিবর্তিত থাকে!',
          },
          {
            q: 'দুটি কৈশিক নলের ব্যাসার্ধের অনুপাত $1 : 3$ হলে একই তরলে তাদের কৈশিক উচ্চতার অনুপাত কত?',
            ans: '$3 : 1$',
            w: ['$1 : 3$', '$9 : 1$', '$1 : 9$'],
            f: '$\\frac{h_1}{h_2} = \\frac{r_2}{r_1}$',
            why: 'উচ্চতা ব্যাসার্ধের ব্যস্তানুপাতিক, তাই $h_1 : h_2 = 3 : 1$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'capillary-radius-scaling',
          'নলের ব্যাস ও উচ্চতা',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          c.f,
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'contact-angle-values',
      label: 'স্পর্শ কোণের আদর্শ মান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'বিশুদ্ধ পানি ও পরিষ্কার কাচের মধ্যবর্তী স্পর্শ কোণ কত?',
            ans: '$0^\\circ$',
            w: ['$8^\\circ$', '$90^\\circ$', '$139^\\circ$'],
            why: 'বিশুদ্ধ পানি ও সম্পূর্ণ পরিষ্কার কাচের স্পর্শ কোণ প্রায় $0^\\circ$।',
          },
          {
            q: 'সাধারণ পানি ও সাধারণ কাচের মধ্যবর্তী স্পর্শ কোণ কত?',
            ans: '$8^\\circ$',
            w: ['$0^\\circ$', '$90^\\circ$', '$140^\\circ$'],
            why: 'সাধারণ কাচ ও পানির স্পর্শ কোণ প্রায় $8^\\circ$ (সূক্ষ্মকোণ)।',
          },
          {
            q: 'পারদ ও কাচের মধ্যবর্তী স্পর্শ কোণ প্রায় কত?',
            ans: '$139^\\circ\\text{–}140^\\circ$',
            w: ['$8^\\circ$', '$90^\\circ$', '$45^\\circ$'],
            why: 'পারদ কাচকে ভেজায় না; এর স্পর্শ কোণ স্থূলকোণ ($139^\\circ$–$140^\\circ$)।',
          },
          {
            q: 'পানি ও রুপার (Silver) মধ্যবর্তী স্পর্শ কোণ কত?',
            ans: '$90^\\circ$',
            w: ['$0^\\circ$', '$8^\\circ$', '$139^\\circ$'],
            why: 'পানি ও রুপার স্পর্শ কোণ $90^\\circ$, তাই রুপার পাত্রে পানির তল সমতল থাকে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'contact-angle-values',
          'স্পর্শ কোণের মান',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          'পানি-কাচ: $8^\\circ$ (বিশুদ্ধ $0^\\circ$), পারদ-কাচ: $139^\\circ\\text{–}140^\\circ$',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'meniscus-wetting-rule',
      label: 'স্পর্শ কোণ, অবতল/উত্তল ও সংসক্তি-আসঞ্জন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোনো তরল কাচকে ভেজালে স্পর্শ কোণ ও কৈশিক নলে তরলের তলের আকৃতি কেমন হয়?',
            ans: '$\\theta < 90^\\circ$ এবং অবতল (Concave)',
            w: ['$\\theta > 90^\\circ$ এবং উত্তল', '$\\theta = 90^\\circ$ এবং সমতল', '$\\theta > 90^\\circ$ এবং অবতল'],
            why: 'তরল কাচকে ভেজালে আসঞ্জন বল বড় হয়, স্পর্শ কোণ সূক্ষ্মকোণ ($< 90^\\circ$) ও তল অবতল হয়।',
          },
          {
            q: 'কৈশিক নলে পারদের স্তম্ভ নিচে নেমে যাওয়ার এবং তল উত্তল হওয়ার কারণ কী?',
            ans: 'সংসক্তি বল আসঞ্জন বলের চেয়ে বেশি ($\\theta > 90^\\circ$)',
            w: ['আসঞ্জন বল সংসক্তি বলের চেয়ে বেশি', 'স্পর্শ কোণ $90^\\circ$-এর কম', 'পারদের পৃষ্ঠটান শূন্য'],
            why: 'পারদের অণুগুলোর নিজস্ব সংসক্তি বল কাচের সাথে আসঞ্জন বলের চেয়ে অনেক বড় ($F_c > \\sqrt{2}F_a$)।',
          },
          {
            q: 'একই পদার্থের বিভিন্ন অণুর মধ্যকার পারস্পরিক আকর্ষণ বলকে কী বলে?',
            ans: 'সংসক্তি বল (Cohesive force)',
            w: ['আসঞ্জন বল (Adhesive force)', 'সান্দ্র বল', 'মহাকর্ষ বল'],
            why: 'একই পদার্থের অণুর আকর্ষণ = সংসক্তি বল; ভিন্ন পদার্থের অণুর আকর্ষণ = আসঞ্জন বল।',
          },
          {
            q: 'স্পর্শ কোণ $90^\\circ$-এর বেশি হলে কৈশিক নলে তরলের কী ঘটবে?',
            ans: 'তরল নিচে নেমে যাবে এবং কাচকে ভেজাবে না',
            w: ['তরল উপরে উঠবে এবং কাচকে ভেজাবে', 'তরল সমতলে থাকবে', 'তল অবতল হবে'],
            why: '$\\theta > 90^\\circ$ হলে $\\cos\\theta$ ঋণাত্মক হয়, তাই কৈশিক অবনমন ঘটে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'meniscus-wetting-rule',
          'তলের আকৃতি ও বল',
          stage,
          rng,
          1,
          c.q,
          c.ans,
          c.w,
          '$\\theta < 90^\\circ$: অবতল ও উঠে; $\\theta > 90^\\circ$: উত্তল ও নামে',
          c.why,
          [c.why]
        );
      },
    },
    {
      id: 'capillary-gravity-temp',
      label: 'চাঁদে, ওজনহীনতায় ও হেলানো নলে কৈশিকতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পৃথিবীতে কৈশিক নলে পানি $2\\text{ cm}$ উঠলে চাঁদে ($g_m = g/6$) একই নলে কত উচ্চতায় উঠবে?',
            ans: '$12\\text{ cm}$',
            w: ['$2\\text{ cm}$', '$0.33\\text{ cm}$', '$6\\text{ cm}$'],
            why: '$h \\propto \\frac{1}{g}$ — তাই $g$ ছয় ভাগের এক ভাগ হলে উচ্চতা $6$ গুণ ($12\\text{ cm}$) হয়।',
          },
          {
            q: 'কৃত্রিম উপগ্রহে (ওজনহীনতায়, $g_{\\text{eff}} = 0$) কৈশিক নল পানিতে ডোবালে কী ঘটবে?',
            ans: 'পানি নলের একদম মাথা পর্যন্ত উঠে থেমে যাবে',
            w: ['পানি একদমই উঠবে না', 'পানি নলের মাথা দিয়ে ফোয়ারার মতো উপচে পড়বে', 'পানি নিচে নেমে যাবে'],
            why: 'ওজনহীনতায় $h \\to \\infty$, তবে শক্তির সংরক্ষণশীলতার কারণে পানি নলের প্রান্তে পৌঁছে বক্রতা ব্যাসার্ধ বদলে থেমে যায়, উপচে পড়ে না।',
          },
          {
            q: 'কৈশিক নলকে উল্লম্বের সাথে $60^\\circ$ কোণে হেলিয়ে রাখলে নলের ভেতর পানির উল্লম্ব উচ্চতা $h$-এর কী হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['দ্বিগুণ হবে', 'অর্ধেক হবে', 'শূন্য হবে'],
            why: 'নল হেলালে তরলের উল্লম্ব উচ্চতা $h$ স্থির থাকে, তবে নল বরাবর দৈর্ঘ্য বেড়ে $l = h/\\cos\\alpha$ হয়।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          56,
          'capillary-gravity-temp',
          'অভিকর্ষ ও নল হেলানো',
          stage,
          rng,
          0,
          c.q,
          c.ans,
          c.w,
          '$h = \\frac{2T\\cos\\theta}{r\\rho g} \\propto \\frac{1}{g}$',
          c.why,
          [c.why]
        );
      },
    },
  ],
};
