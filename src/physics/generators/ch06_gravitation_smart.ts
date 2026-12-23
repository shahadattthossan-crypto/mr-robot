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
    signature: `phy-ch06-smart-${typeId}-${patternId}-${stage}-${salt}`,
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

export const CH06_GRAVITATION_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 41 SMART: মহাকর্ষ বল, G-এর মাত্রা ও নিষ্ক্রিয় বিন্দু (6 patterns)
  // =========================================================================
  41: [
    {
      id: 'grav-force-ratio',
      label: 'ভর ও দূরত্ব পরিবর্তনে বলের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n1: 2, n2: 3, k: 2, ans: '$1.5F$', w: ['$3F$', '$2F$', '$0.75F$'] },
          { n1: 3, n2: 4, k: 2, ans: '$3F$', w: ['$6F$', '$1.5F$', '$12F$'] },
          { n1: 2, n2: 2, k: 2, ans: '$F$', w: ['$2F$', '$4F$', '$0.5F$'] },
          { n1: 4, n2: 2, k: 2, ans: '$2F$', w: ['$4F$', '$F$', '$8F$'] },
          { n1: 3, n2: 3, k: 3, ans: '$F$', w: ['$3F$', '$9F$', '$F/3$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          41,
          'grav-force-ratio',
          'বলের অনুপাত',
          stage,
          rng,
          0,
          `দুটি কণার ভর যথাক্রমে $${c.n1}$ গুণ ও $${c.n2}$ গুণ এবং মধ্যবর্তী দূরত্ব $${c.k}$ গুণ করলে নতুন মহাকর্ষ বল কত হবে?`,
          c.ans,
          c.w,
          '$F\' = \\frac{n_1 n_2}{k^2}F$',
          'ভর গুণফলের সমানুপাতিক ও দূরত্বের বর্গের ব্যস্তানুপাতিক।',
          [
            `$F' = \\frac{${c.n1} \\times ${c.n2}}{${c.k}^2}F = \\frac{${c.n1 * c.n2}}{${c.k * c.k}}F$`,
            `সুতরাং $F' = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'grav-distance-change',
      label: 'দূরত্ব পরিবর্তনে আকর্ষণ বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f0: 36, k: 3, ans: '$4\\text{ N}$', w: ['$12\\text{ N}$', '$9\\text{ N}$', '$108\\text{ N}$'] },
          { f0: 64, k: 4, ans: '$4\\text{ N}$', w: ['$16\\text{ N}$', '$8\\text{ N}$', '$256\\text{ N}$'] },
          { f0: 40, k: 2, ans: '$10\\text{ N}$', w: ['$20\\text{ N}$', '$80\\text{ N}$', '$5\\text{ N}$'] },
          { f0: 100, k: 5, ans: '$4\\text{ N}$', w: ['$20\\text{ N}$', '$25\\text{ N}$', '$50\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          41,
          'grav-distance-change',
          'দূরত্ব ও বল',
          stage,
          rng,
          0,
          `দুটি বস্তুর মধ্যবর্তী মহাকর্ষ বল $${c.f0}\\text{ N}$। দূরত্ব $${c.k}$ গুণ করা হলে আকর্ষণ বল কত হবে?`,
          c.ans,
          c.w,
          '$F \\propto \\frac{1}{r^2}$',
          `দূরত্ব $${c.k}$ গুণ হলে বল $${c.k * c.k}$ ভাগের এক ভাগ হয়।`,
          [`$F' = \\frac{${c.f0}}{${c.k}^2} = \\frac{${c.f0}}{${c.k * c.k}} = ${c.f0 / (c.k * c.k)}\\text{ N}$`]
        );
      },
    },
    {
      id: 'grav-neutral-point',
      label: 'নিষ্ক্রিয় বিন্দুর অবস্থান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { ratio: 81, r1: 9, sum: 10, ans: '$\\frac{9}{10}d$', w: ['$\\frac{1}{10}d$', '$\\frac{9}{8}d$', '$\\frac{8}{9}d$'] },
          { ratio: 16, r1: 4, sum: 5, ans: '$\\frac{4}{5}d$', w: ['$\\frac{1}{5}d$', '$\\frac{3}{4}d$', '$\\frac{4}{3}d$'] },
          { ratio: 9, r1: 3, sum: 4, ans: '$\\frac{3}{4}d$', w: ['$\\frac{1}{4}d$', '$\\frac{2}{3}d$', '$\\frac{3}{5}d$'] },
          { ratio: 4, r1: 2, sum: 3, ans: '$\\frac{2}{3}d$', w: ['$\\frac{1}{3}d$', '$\\frac{3}{4}d$', '$\\frac{1}{2}d$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          41,
          'grav-neutral-point',
          'নিষ্ক্রিয় বিন্দু',
          stage,
          rng,
          1,
          `$M_1 = ${c.ratio}M_2$ ভরের দুটি গোলকের কেন্দ্রের দূরত্ব $d$। বড় ভর $M_1$ থেকে কত দূরত্বে লব্ধি মহাকর্ষ বল শূন্য হবে?`,
          c.ans,
          c.w,
          '$r_1 = \\frac{\\sqrt{M_1}}{\\sqrt{M_1}+\\sqrt{M_2}}d$',
          'বর্গমূল অনুপাত বসিয়ে দ্রুত নিষ্ক্রিয় বিন্দু পাওয়া যায়।',
          [
            `$\\sqrt{M_1}:\\sqrt{M_2} = \\sqrt{${c.ratio}}:1 = ${c.r1}:1$`,
            `$r_1 = \\frac{${c.r1}}{${c.r1}+1}d = \\frac{${c.r1}}{${c.sum}}d$`,
          ]
        );
      },
    },
    {
      id: 'grav-G-dimension',
      label: 'মহাকর্ষীয় ধ্রুবক G-এর মাত্রা ও একক',
      generate: (stage, rng = Math.random) => {
        const askUnit = rng() < 0.5;
        if (askUnit) {
          return makeSmartQ(
            41,
            'grav-G-dimension',
            'G-এর একক',
            stage,
            rng,
            0,
            'সার্বজনীন মহাকর্ষীয় ধ্রুবক $G$-এর SI একক কোনটি?',
            '$\\text{Nm}^2\\text{kg}^{-2}$',
            ['$\\text{Nm}^{-2}\\text{kg}^2$', '$\\text{Nm kg}^{-2}$', '$\\text{N}^2\\text{m}^2\\text{kg}^{-2}$'],
            '$G = \\frac{Fr^2}{m_1 m_2}$',
            'বলের একক $\\text{N}$, দূরত্ব বর্গ $\\text{m}^2$, ভর গুণফল $\\text{kg}^2$।',
            ['$G = \\frac{\\text{N}\\cdot\\text{m}^2}{\\text{kg}\\cdot\\text{kg}} = \\text{Nm}^2\\text{kg}^{-2}$']
          );
        }
        return makeSmartQ(
          41,
          'grav-G-dimension',
          'G-এর মাত্রা',
          stage,
          rng,
          0,
          'সার্বজনীন মহাকর্ষীয় ধ্রুবক $G$-এর মাত্রা সমীকরণ কোনটি?',
          '$[M^{-1}L^3T^{-2}]$',
          ['$[ML^3T^{-2}]$', '$[M^{-1}L^2T^{-2}]$', '$[M^{-2}L^3T^{-1}]$'],
          '$[G] = \\frac{[F][r^2]}{[m^2]}$',
          '$\\frac{MLT^{-2}\\cdot L^2}{M^2}$ সরল করলে $[M^{-1}L^3T^{-2}]$।',
          ['$[G] = \\frac{[MLT^{-2}][L^2]}{[M^2]} = [M^{-1}L^3T^{-2}]$']
        );
      },
    },
    {
      id: 'grav-medium-independence',
      label: 'মাধ্যম ও ক্রিয়া-প্রতিক্রিয়া ধর্ম',
      generate: (stage, rng = Math.random) => {
        const medium = pick(['ভারী লোহার পাত', 'পানির স্তর', 'পুরু কাচের ফলক'], rng);
        const fVal = pick([12, 20, 35, 50], rng);
        return makeSmartQ(
          41,
          'grav-medium-independence',
          'মাধ্যম-নিরপেক্ষতা',
          stage,
          rng,
          0,
          `শূন্য মাধ্যমে দুটি কণার আকর্ষণ বল $${fVal}\\text{ N}$। এদের মাঝে একটি ${medium} রাখলে আকর্ষণ বল কত হবে?`,
          `$${fVal}\\text{ N}$`,
          [`$${fVal / 2}\\text{ N}$`, '$0\\text{ N}$', `$${fVal * 2}\\text{ N}$`],
          '$F = G\\frac{m_1 m_2}{r^2}$',
          'মহাকর্ষ বল মধ্যবর্তী মাধ্যমের প্রকৃতির ওপর নির্ভরশীল নয়।',
          ['$G$ সার্বজনীন ধ্রুবক এবং মাধ্যমভেদে বদলায় না', `তাই নতুন বল $= ${fVal}\\text{ N}$`]
        );
      },
    },
    {
      id: 'grav-direct-force',
      label: 'সরাসরি মহাকর্ষ বল হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 10, m2: 20, r: 1, coeff: '200', ans: '$200G$', w: ['$100G$', '$20G$', '$400G$'] },
          { m1: 8, m2: 12, r: 2, coeff: '24', ans: '$24G$', w: ['$48G$', '$96G$', '$12G$'] },
          { m1: 9, m2: 15, r: 3, coeff: '15', ans: '$15G$', w: ['$45G$', '$5G$', '$135G$'] },
          { m1: 16, m2: 10, r: 4, coeff: '10', ans: '$10G$', w: ['$40G$', '$160G$', '$20G$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          41,
          'grav-direct-force',
          'সরাসরি সূত্র প্রয়োগ',
          stage,
          rng,
          0,
          `$${c.m1}\\text{ kg}$ ও $${c.m2}\\text{ kg}$ ভরের দুটি বস্তুর মধ্যবর্তী দূরত্ব $${c.r}\\text{ m}$ হলে এদের মধ্যকার মহাকর্ষ বল কত?`,
          c.ans,
          c.w,
          '$F = G\\frac{m_1 m_2}{r^2}$',
          `ভর গুণফলকে দূরত্বের বর্গ দিয়ে ভাগ করলে $${c.coeff}G$।`,
          [`$F = G \\times \\frac{${c.m1} \\times ${c.m2}}{${c.r}^2} = ${c.coeff}G$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 42 SMART: অভিকর্ষজ ত্বরণ g, ঘনত্ব রূপ, ভর-ওজন ও মুক্ত পতন (6 patterns)
  // =========================================================================
  42: [
    {
      id: 'g-mass-radius-ratio',
      label: 'দুই গ্রহের g-এর অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mB: 2, rB: 2, ans: '$2:1$', w: ['$1:2$', '$1:1$', '$4:1$'] },
          { mB: 4, rB: 2, ans: '$1:1$', w: ['$2:1$', '$1:2$', '$4:1$'] },
          { mB: 2, rB: 4, ans: '$8:1$', w: ['$4:1$', '$1:8$', '$2:1$'] },
          { mB: 3, rB: 3, ans: '$3:1$', w: ['$1:3$', '$9:1$', '$1:1$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          42,
          'g-mass-radius-ratio',
          'গ্রহের g অনুপাত',
          stage,
          rng,
          0,
          `$A$ ও $B$ গ্রহের ভর যথাক্রমে $M, ${c.mB}M$ এবং ব্যাসার্ধ $R, ${c.rB}R$ হলে $g_A : g_B$ কত?`,
          c.ans,
          c.w,
          '$\\frac{g_A}{g_B} = \\frac{M_A}{M_B}\\left(\\frac{R_B}{R_A}\\right)^2$',
          'ভর অনুপাত ও ব্যাসার্ধ বর্গের ব্যস্তানুপাত গুণ করো।',
          [`$\\frac{g_A}{g_B} = \\frac{1}{${c.mB}} \\times (${c.rB})^2 = \\frac{${c.rB * c.rB}}{${c.mB}} = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'g-density-scaling',
      label: 'সমঘনত্বে g ও ব্যাসার্ধ সম্পর্ক',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, 4, 5], rng);
        return makeSmartQ(
          42,
          'g-density-scaling',
          'ঘনত্ব ধ্রুবক শর্ত',
          stage,
          rng,
          0,
          `একটি গ্রহের ঘনত্ব পৃথিবীর সমান কিন্তু ব্যাসার্ধ পৃথিবীর $${k}$ গুণ হলে ওই গ্রহের পৃষ্ঠে অভিকর্ষজ ত্বরণ কত?`,
          `$${k}g$`,
          [`$${k * k}g$`, `$\\frac{g}{${k}}$`, `$\\frac{g}{${k * k}}$`],
          '$g = \\frac{4}{3}\\pi G R \\rho$',
          'ঘনত্ব $\\rho$ ধ্রুবক হলে $g \\propto R$।',
          [`$\\frac{g'}{g} = \\frac{R'}{R} = ${k} \\Rightarrow g' = ${k}g$`]
        );
      },
    },
    {
      id: 'g-mass-vs-weight',
      label: 'ভর অপরিবর্তনীয় বনাম ওজন',
      generate: (stage, rng = Math.random) => {
        const m = pick([6, 12, 30, 48, 60], rng);
        const askMass = rng() < 0.5;
        if (askMass) {
          return makeSmartQ(
            42,
            'g-mass-vs-weight',
            'চাঁদে ভর নির্ণয়',
            stage,
            rng,
            0,
            `পৃথিবীতে একটি বস্তুর ভর $${m}\\text{ kg}$। চাঁদে $g$ পৃথিবীর $\\frac{1}{6}$ গুণ হলে চাঁদে বস্তুটির ভর কত?`,
            `$${m}\\text{ kg}$`,
            [`$${m / 6}\\text{ kg}$`, '$0\\text{ kg}$', `$${m * 6}\\text{ kg}$`],
            '$m = \\text{ধ্রুবক}$',
            'ভর স্থান বা $g$-এর ওপর নির্ভর করে না।',
            [`পৃথিবী ও চাঁদ উভয় স্থানেই ভর $= ${m}\\text{ kg}$`]
          );
        }
        return makeSmartQ(
          42,
          'g-mass-vs-weight',
          'চাঁদে ওজন নির্ণয়',
          stage,
          rng,
          0,
          `পৃথিবীতে কোনো বস্তুর ওজন $${m}\\text{ N}$। চাঁদে $g_m = \\frac{g_e}{6}$ হলে চাঁদে বস্তুটির ওজন কত?`,
          `$${m / 6}\\text{ N}$`,
          [`$${m}\\text{ N}$`, `$${m / 2}\\text{ N}$`, `$${m / 3}\\text{ N}$`],
          '$W_m = \\frac{W_e}{6}$',
          'ওজন $W = mg$ হওয়ায় চাঁদে ওজন ৬ ভাগের ১ ভাগ হয়।',
          [`$W_m = \\frac{${m}}{6} = ${m / 6}\\text{ N}$`]
        );
      },
    },
    {
      id: 'fall-time-gravity',
      label: 'দুই গ্রহে পতনকালের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 4, ratio: '$2:1$', w: ['$1:2$', '$4:1$', '$1:4$'] },
          { k: 9, ratio: '$3:1$', w: ['$1:3$', '$9:1$', '$1:9$'] },
          { k: 16, ratio: '$4:1$', w: ['$1:4$', '$16:1$', '$2:1$'] },
        ];
        const c = pick(cases, rng);
        const root = Math.sqrt(c.k);
        return makeSmartQ(
          42,
          'fall-time-gravity',
          'পতনকালের অনুপাত',
          stage,
          rng,
          1,
          `সমান ব্যাসার্ধের গ্রহ $B$-এর ভর গ্রহ $A$-এর $${c.k}$ গুণ। সমান উচ্চতা থেকে বল ফেললে পতনকালের অনুপাত $t_A : t_B$ কত?`,
          c.ratio,
          c.w,
          '$t = \\sqrt{\\frac{2h}{g}} \\propto \\frac{1}{\\sqrt{g}}$',
          `$g_B = ${c.k}g_A$ হওয়ায় $A$ গ্রহে সময় $\\sqrt{${c.k}} = ${root}$ গুণ বেশি লাগবে।`,
          [`$\\frac{t_A}{t_B} = \\sqrt{\\frac{g_B}{g_A}} = \\sqrt{${c.k}} = ${root}:1$`]
        );
      },
    },
    {
      id: 'fall-distance-ratio',
      label: 'মুক্ত পতনের দূরত্বের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t1: 4, t2: 2, ans: '$4:1$', w: ['$2:1$', '$1:4$', '$8:1$'] },
          { t1: 6, t2: 2, ans: '$9:1$', w: ['$3:1$', '$1:9$', '$6:1$'] },
          { t1: 3, t2: 1, ans: '$9:1$', w: ['$3:1$', '$1:3$', '$6:1$'] },
          { t1: 4, t2: 1, ans: '$16:1$', w: ['$4:1$', '$8:1$', '$1:16$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          42,
          'fall-distance-ratio',
          'পতনের দূরত্ব অনুপাত',
          stage,
          rng,
          1,
          `স্থির অবস্থান থেকে মুক্তভাবে পড়ন্ত বস্তুর প্রথম $${c.t1}\\text{ s}$ ও প্রথম $${c.t2}\\text{ s}$ সময়ে অতিক্রান্ত দূরত্বের অনুপাত কত?`,
          c.ans,
          c.w,
          '$h = \\frac{1}{2}gt^2 \\Rightarrow h \\propto t^2$',
          'মুক্ত পতনে দূরত্ব সময়ের বর্গের সমানুপাতিক।',
          [`$\\frac{h_1}{h_2} = \\left(\\frac{${c.t1}}{${c.t2}}\\right)^2 = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'vertical-throw-time',
      label: 'খাড়া নিক্ষেপে বিচরণকাল ও বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { u: 4.9, ans: '$1\\text{ s}$', w: ['$2\\text{ s}$', '$0.5\\text{ s}$', '$4.9\\text{ s}$'], tVal: 1 },
          { u: 9.8, ans: '$2\\text{ s}$', w: ['$1\\text{ s}$', '$4\\text{ s}$', '$9.8\\text{ s}$'], tVal: 2 },
          { u: 19.6, ans: '$4\\text{ s}$', w: ['$2\\text{ s}$', '$8\\text{ s}$', '$1\\text{ s}$'], tVal: 4 },
          { u: 14.7, ans: '$3\\text{ s}$', w: ['$1.5\\text{ s}$', '$6\\text{ s}$', '$4.5\\text{ s}$'], tVal: 3 },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          42,
          'vertical-throw-time',
          'বিচরণকাল $T = 2u/g$',
          stage,
          rng,
          1,
          `একটি পাথরকে $${c.u}\\text{ ms}^{-1}$ বেগে খাড়া ওপরে নিক্ষেপ করলে কত সময় পর ভূপৃষ্ঠে ফিরে আসবে? ($g = 9.8\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$T = \\frac{2u}{g}$',
          'বিচরণকাল ভরের ওপর নির্ভর করে না, সরাসরি $2u/g$।',
          [`$T = \\frac{2 \\times ${c.u}}{9.8} = ${c.tVal}\\text{ s}$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 43 SMART: উচ্চতায় g পরিবর্তন ও গ্রহ-চাঁদে ওজন তুলনা (6 patterns)
  // =========================================================================
  43: [
    {
      id: 'height-fraction-g',
      label: 'g/n হওয়ার উচ্চতা শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 4, root: 2, h: '$R$', w: ['$2R$', '$3R$', '$4R$'] },
          { n: 9, root: 3, h: '$2R$', w: ['$3R$', '$8R$', '$R$'] },
          { n: 16, root: 4, h: '$3R$', w: ['$4R$', '$15R$', '$2R$'] },
          { n: 64, root: 8, h: '$7R$', w: ['$8R$', '$63R$', '$16R$'] },
          { n: 100, root: 10, h: '$9R$', w: ['$10R$', '$99R$', '$8R$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          43,
          'height-fraction-g',
          'উচ্চতা শর্টকাট',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠ হতে কত উচ্চতায় অভিকর্ষজ ত্বরণের মান ভূপৃষ্ঠের মানের $\\frac{1}{${c.n}}$ অংশ হবে?`,
          c.h,
          c.w,
          '$h = (\\sqrt{n} - 1)R$',
          `$\\sqrt{${c.n}} = ${c.root}$ বসিয়ে $1$ বিয়োগ করলেই উত্তর।`,
          [`$h = (\\sqrt{${c.n}} - 1)R = (${c.root} - 1)R = ${c.h.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'height-given-find-g',
      label: 'নির্দিষ্ট উচ্চতায় g নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 1, den: 4, gVal: '$2.45\\text{ ms}^{-2}$', w: ['$4.9\\text{ ms}^{-2}$', '$1.225\\text{ ms}^{-2}$', '$9.8\\text{ ms}^{-2}$'] },
          { k: 2, den: 9, gVal: '$\\frac{g}{9}$', w: ['$\\frac{g}{4}$', '$\\frac{g}{3}$', '$\\frac{g}{6}$'] },
          { k: 3, den: 16, gVal: '$\\frac{g}{16}$', w: ['$\\frac{g}{9}$', '$\\frac{g}{4}$', '$\\frac{g}{8}$'] },
        ];
        const c = pick(cases, rng);
        const hText = c.k === 1 ? '$R$ ($6400\\text{ km}$)' : `$${c.k}R$`;
        return makeSmartQ(
          43,
          'height-given-find-g',
          'h উচ্চতায় g',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠ থেকে ${hText} উচ্চতায় অভিকর্ষজ ত্বরণের মান কত হবে?`,
          c.gVal,
          c.w,
          '$g_h = g\\left(\\frac{R}{R+h}\\right)^2$',
          `কেন্দ্র থেকে দূরত্ব $(1+${c.k})R = ${c.k + 1}R$ হওয়ায় $g$ কমে $${c.den}$ ভাগের এক ভাগ হয়।`,
          [`$g_h = g\\left(\\frac{R}{${c.k + 1}R}\\right)^2 = \\frac{g}{${c.den}}$`]
        );
      },
    },
    {
      id: 'earth-shrink-g',
      label: 'পৃথিবী সংকুচিত হলে নতুন g',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 2, ans: '$39.2\\text{ ms}^{-2}$', w: ['$19.6\\text{ ms}^{-2}$', '$4.9\\text{ ms}^{-2}$', '$9.8\\text{ ms}^{-2}$'] },
          { k: 3, ans: '$9g$', w: ['$3g$', '$\\frac{g}{3}$', '$\\frac{g}{9}$'] },
          { k: 4, ans: '$16g$', w: ['$4g$', '$8g$', '$\\frac{g}{16}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          43,
          'earth-shrink-g',
          'ব্যাসার্ধ সংকোচন',
          stage,
          rng,
          0,
          `ভর অপরিবর্তিত রেখে পৃথিবীর ব্যাসার্ধ বর্তমানের $\\frac{1}{${c.k}}$ অংশ করা হলে নতুন অভিকর্ষজ ত্বরণ কত হবে?`,
          c.ans,
          c.w,
          '$g\' = k^2 g$',
          'ভর ধ্রুবক থাকলে $g \\propto \\frac{1}{R^2}$।',
          [`$g' = \\frac{GM}{(R/${c.k})^2} = ${c.k * c.k}g = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'moon-weight-loss',
      label: 'চাঁদে হারানো ওজন হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { we: 810, wm: 160, loss: 650, w: ['$160\\text{ N}$', '$750\\text{ N}$', '$520\\text{ N}$'] },
          { we: 648, wm: 128, loss: 520, w: ['$128\\text{ N}$', '$480\\text{ N}$', '$600\\text{ N}$'] },
          { we: 405, wm: 80, loss: 325, w: ['$80\\text{ N}$', '$300\\text{ N}$', '$250\\text{ N}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          43,
          'moon-weight-loss',
          'চাঁদে হারানো ওজন',
          stage,
          rng,
          1,
          `পৃথিবীর ভর ও ব্যাসার্ধ চাঁদের $81$ ও $4$ গুণ। পৃথিবীতে একজন লোকের ওজন $${c.we}\\text{ N}$ হলে চাঁদে গেলে কত ওজন হারাবেন?`,
          `$${c.loss}\\text{ N}$`,
          c.w,
          '$W_m = \\frac{16}{81}W_e, \\; \\Delta W = W_e - W_m$',
          'প্রথমে চাঁদে ওজন বের করে পৃথিবীর ওজন থেকে বিয়োগ করতে হবে।',
          [
            `$W_m = ${c.we} \\times \\frac{16}{81} = ${c.wm}\\text{ N}$`,
            `হারানো ওজন $= ${c.we} - ${c.wm} = ${c.loss}\\text{ N}$`,
          ]
        );
      },
    },
    {
      id: 'moon-jump-range',
      label: 'চাঁদে লাফের উচ্চতা ও পাল্লা',
      generate: (stage, rng = Math.random) => {
        const hEarth = pick([2, 3, 4, 5], rng);
        const hMoon = hEarth * 6;
        return makeSmartQ(
          43,
          'moon-jump-range',
          'চাঁদে লাফ/পাল্লা',
          stage,
          rng,
          1,
          `চাঁদের অভিকর্ষজ ত্বরণ পৃথিবীর $\\frac{1}{6}$ গুণ। একজন ব্যক্তি পৃথিবীতে $${hEarth}\\text{ m}$ উচ্চতায় লাফ দিতে পারলে চাঁদে কত উচ্চতায় লাফ দিতে পারবেন?`,
          `$${hMoon}\\text{ m}$`,
          [`$${hEarth}\\text{ m}$`, `$${hEarth * 3}\\text{ m}$`, `$${hEarth * 12}\\text{ m}$`],
          '$H \\propto \\frac{1}{g}$',
          'একই প্রাথমিক বেগে $H = \\frac{u^2}{2g}$ হওয়ায় চাঁদে উচ্চতা ৬ গুণ হয়।',
          [`$H_m = 6 \\times H_e = 6 \\times ${hEarth} = ${hMoon}\\text{ m}$`]
        );
      },
    },
    {
      id: 'percent-weight-loss-height',
      label: 'উচ্চতায় ওজন হ্রাসের শতকরা হার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { frac: '\\frac{g}{4}', pct: '$75\\%$', w: ['$25\\%$', '$50\\%$', '$67\\%$'], num: 75 },
          { frac: '\\frac{g}{3}', pct: '$67\\%$', w: ['$33\\%$', '$50\\%$', '$75\\%$'], num: 67 },
          { frac: '\\frac{g}{2}', pct: '$50\\%$', w: ['$25\\%$', '$75\\%$', '$100\\%$'], num: 50 },
          { frac: '\\frac{g}{5}', pct: '$80\\%$', w: ['$20\\%$', '$75\\%$', '$60\\%$'], num: 80 },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          43,
          'percent-weight-loss-height',
          'শতকরা ওজন হ্রাস',
          stage,
          rng,
          0,
          `কোনো উচ্চতায় অভিকর্ষজ ত্বরণ $${c.frac}$ হলে বস্তুটি সেখানে তার ওজনের কত শতাংশ হারাবে?`,
          c.pct,
          c.w,
          '$\\frac{\\Delta W}{W} \\times 100\\% = \\left(1 - \\frac{g_h}{g}\\right) \\times 100\\%$',
          'অবশিষ্ট অংশ $1$ থেকে বিয়োগ করে $100\\%$ গুণ করো।',
          [`হ্রাসের হার $= \\left(1 - \\frac{${c.frac}}{g}\\right) \\times 100\\% \\approx ${c.num}\\%$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 44 SMART: গভীরতায় g, কেন্দ্র, অক্ষাংশ ও আহ্নিক গতি (6 patterns)
  // =========================================================================
  44: [
    {
      id: 'depth-fraction-g',
      label: 'g/n হওয়ার গভীরতা শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, ans: '$\\frac{R}{2}$', w: ['$\\frac{R}{4}$', '$\\frac{2R}{3}$', '$R$'], num: 1 },
          { n: 3, ans: '$\\frac{2R}{3}$', w: ['$\\frac{R}{3}$', '$\\frac{R}{2}$', '$\\frac{R}{4}$'], num: 2 },
          { n: 4, ans: '$\\frac{3R}{4}$', w: ['$\\frac{R}{4}$', '$\\frac{R}{2}$', '$\\frac{2R}{3}$'], num: 3 },
          { n: 5, ans: '$\\frac{4R}{5}$', w: ['$\\frac{R}{5}$', '$\\frac{3R}{5}$', '$\\frac{2R}{5}$'], num: 4 },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          44,
          'depth-fraction-g',
          'গভীরতা শর্টকাট',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠ থেকে কত গভীরতায় অভিকর্ষজ ত্বরণের মান ভূপৃষ্ঠের মানের $\\frac{1}{${c.n}}$ অংশ হবে?`,
          c.ans,
          c.w,
          '$d = \\left(1 - \\frac{1}{n}\\right)R$',
          `গভীরতায় $g$ সরলরৈখিকভাবে কমে, তাই $d = \\frac{${c.n}-1}{${c.n}}R$।`,
          [`$d = \\left(1 - \\frac{1}{${c.n}}\\right)R = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'depth-density-form',
      label: 'গভীরতায় ঘনত্ব আকারে g',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 4, ans: '$\\pi GR\\rho$', w: ['$\\frac{4}{3}\\pi GR\\rho$', '$\\frac{2}{3}\\pi GR\\rho$', '$\\frac{3}{2}\\pi GR\\rho$'] },
          { k: 3, ans: '$\\frac{8}{9}\\pi GR\\rho$', w: ['$\\frac{4}{9}\\pi GR\\rho$', '$\\frac{4}{3}\\pi GR\\rho$', '$\\frac{5}{3}\\pi GR\\rho$'] },
          { k: 10, ans: '$\\frac{6}{5}\\pi GR\\rho$', w: ['$\\frac{4}{3}\\pi GR\\rho$', '$\\frac{12}{5}\\pi GR\\rho$', '$\\frac{9}{10}\\pi GR\\rho$'] },
          { k: 20, ans: '$\\frac{19}{15}\\pi GR\\rho$', w: ['$\\frac{17}{15}\\pi GR\\rho$', '$\\frac{19}{20}\\pi GR\\rho$', '$\\frac{4}{3}\\pi GR\\rho$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          44,
          'depth-density-form',
          'গভীরতায় ঘনত্ব রূপ',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠ থেকে পৃথিবীর ব্যাসার্ধের $\\frac{1}{${c.k}}$ অংশ গভীরে অভিকর্ষজ ত্বরণের মান কত?`,
          c.ans,
          c.w,
          '$g_d = \\frac{4}{3}\\pi G\\rho(R-d)$',
          `$R - \\frac{R}{${c.k}} = \\frac{${c.k - 1}}{${c.k}}R$ বসিয়ে সরল করো।`,
          [`$g_d = \\frac{4}{3}\\pi GR\\rho \\times \\frac{${c.k - 1}}{${c.k}} = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'height-vs-depth-ratio',
      label: 'একই দূরত্বের উচ্চতা বনাম গভীরতা অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dText: '$R/2$', gh: '\\frac{4}{9}', gd: '\\frac{1}{2}', ans: '$8:9$', w: ['$4:9$', '$2:9$', '$1:2$'] },
          { dText: '$R/3$', gh: '\\frac{9}{16}', gd: '\\frac{2}{3}', ans: '$27:32$', w: ['$9:16$', '$3:4$', '$16:27$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          44,
          'height-vs-depth-ratio',
          'উচ্চতা ও গভীরতার অনুপাত',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠ থেকে ${c.dText} উচ্চতায় ও একই ${c.dText} গভীরতায় অভিকর্ষজ ত্বরণের অনুপাত ($g_h : g_d$) কত?`,
          c.ans,
          c.w,
          '$\\frac{g_h}{g_d} = \\frac{(R/(R+h))^2}{1 - h/R}$',
          'আলাদাভাবে $g_h$ ও $g_d$ বের করে ভাগ করো।',
          [`$g_h = ${c.gh}g$, $g_d = ${c.gd}g \\Rightarrow g_h:g_d = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'earth-center-properties',
      label: 'পৃথিবীর কেন্দ্রে ওজন ও দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const askPendulum = rng() < 0.5;
        if (askPendulum) {
          return makeSmartQ(
            44,
            'earth-center-properties',
            'কেন্দ্রে দোলনকাল',
            stage,
            rng,
            0,
            'একটি সরল দোলককে পৃথিবীর কেন্দ্রে নিয়ে গেলে এর দোলনকাল কত হবে?',
            'অসীম',
            ['শূন্য', '$2\\text{ s}$', 'পৃথিবী পৃষ্ঠের অর্ধেক'],
            '$T = 2\\pi\\sqrt{\\frac{L}{g}}$',
            'পৃথিবীর কেন্দ্রে $g = 0$ হওয়ায় $T = \\infty$।',
            ['কেন্দ্রে $d = R \\Rightarrow g = 0$', '$T = 2\\pi\\sqrt{L/0} = \\infty$ (অসীম)']
          );
        }
        const m = pick([5, 10, 25, 50], rng);
        return makeSmartQ(
          44,
          'earth-center-properties',
          'কেন্দ্রে ওজন',
          stage,
          rng,
          0,
          `$${m}\\text{ kg}$ ভরের কোনো বস্তুকে পৃথিবীর কেন্দ্রে নিলে এর ওজন কত হবে?`,
          '$0\\text{ N}$',
          [`$${m}\\text{ N}$`, `$${m * 10}\\text{ N}$`, 'অসীম'],
          '$W = mg_d$',
          'পৃথিবীর কেন্দ্রে $g = 0$, তাই ওজন শূন্য।',
          [`কেন্দ্রে $g = 0 \\Rightarrow W = ${m} \\times 0 = 0\\text{ N}$`]
        );
      },
    },
    {
      id: 'latitude-rotation-effect',
      label: 'অক্ষাংশ ও আহ্নিক গতির প্রভাব',
      generate: (stage, rng = Math.random) => {
        const askStop = rng() < 0.5;
        if (askStop) {
          return makeSmartQ(
            44,
            'latitude-rotation-effect',
            'ঘূর্ণন থামলে ওজন',
            stage,
            rng,
            1,
            'পৃথিবীর আহ্নিক ঘূর্ণন হঠাৎ থেমে গেলে বিষুব অঞ্চলে কোনো বস্তুর ওজন কী হবে?',
            'বৃদ্ধি পাবে',
            ['হ্রাস পাবে', 'শূন্য হবে', 'অপরিবর্তিত থাকবে'],
            '$g_\\lambda = g - \\omega^2 R\\cos^2\\lambda$',
            'ঘূর্ণন থামলে $\\omega = 0$, তাই বিয়োজ্য কেন্দ্রবিমুখী অংশ শূন্য হয়ে $g$ বাড়ে।',
            ['বিষুবে $\\lambda = 0^\\circ$, আগে ছিল $g - \\omega^2 R$', '$\\omega = 0$ হলে নতুন মান $g$, অর্থাৎ ওজন বৃদ্ধি পাবে']
          );
        }
        return makeSmartQ(
          44,
          'latitude-rotation-effect',
          'সর্বাধিক g-এর অক্ষাংশ',
          stage,
          rng,
          1,
          'পৃথিবী পৃষ্ঠের কত অক্ষাংশে অভিকর্ষজ ত্বরণ $g$-এর মান সর্বাধিক হয়?',
          '$90^\\circ$',
          ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$'],
          '$g_\\lambda = g - \\omega^2 R\\cos^2\\lambda$',
          'মেরুতে ($\\lambda = 90^\\circ$) ব্যাসার্ধ সর্বনিম্ন এবং $\\cos 90^\\circ = 0$।',
          ['$\\lambda = 90^\\circ \\Rightarrow \\cos 90^\\circ = 0 \\Rightarrow g_\\lambda = g$ (সর্বাধিক)']
        );
      },
    },
    {
      id: 'mine-depth-numeric',
      label: 'খনির গভীরতা ও তলদেশে g',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { gd: 5, d: '$3 \\times 10^6\\text{ m}$', w: ['$1.5 \\times 10^6\\text{ m}$', '$4.5 \\times 10^6\\text{ m}$', '$6 \\times 10^6\\text{ m}$'] },
          { gd: 7.5, d: '$1.5 \\times 10^6\\text{ m}$', w: ['$3 \\times 10^6\\text{ m}$', '$4.5 \\times 10^6\\text{ m}$', '$2 \\times 10^6\\text{ m}$'] },
          { gd: 2.5, d: '$4.5 \\times 10^6\\text{ m}$', w: ['$1.5 \\times 10^6\\text{ m}$', '$3 \\times 10^6\\text{ m}$', '$5 \\times 10^6\\text{ m}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          44,
          'mine-depth-numeric',
          'খনির গভীরতা',
          stage,
          rng,
          0,
          `ভূপৃষ্ঠে $g = 10\\text{ ms}^{-2}$ এবং পৃথিবীর ব্যাসার্ধ $6 \\times 10^6\\text{ m}$। একটি খনির তলদেশে $g = ${c.gd}\\text{ ms}^{-2}$ হলে খনির গভীরতা কত?`,
          c.d,
          c.w,
          '$g_d = g\\left(1 - \\frac{d}{R}\\right)$',
          `$\\frac{d}{R} = 1 - \\frac{${c.gd}}{10}$ থেকে সরাসরি $d$ পাওয়া যায়।`,
          [`$\\frac{d}{R} = 1 - ${c.gd / 10} = ${(10 - c.gd) / 10}$`, `$d = ${(10 - c.gd) / 10} \\times 6 \\times 10^6 = ${c.d.replace(/\$/g, '')}$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 45 SMART: মহাকর্ষীয় প্রাবল্য, বিভব ও উত্তোলনে কৃতকাজ (6 patterns)
  // =========================================================================
  45: [
    {
      id: 'lift-work-nR',
      label: 'h = nR উচ্চতায় উত্তোলনে কৃতকাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 1, ans: '$\\frac{1}{2}mgR$', w: ['$mgR$', '$2mgR$', '$\\frac{2}{3}mgR$'] },
          { n: 2, ans: '$\\frac{2}{3}mgR$', w: ['$2mgR$', '$\\frac{1}{2}mgR$', '$3mgR$'] },
          { n: 3, ans: '$\\frac{3}{4}mgR$', w: ['$3mgR$', '$\\frac{1}{4}mgR$', '$\\frac{4}{3}mgR$'] },
          { n: 4, ans: '$\\frac{4}{5}mgR$', w: ['$4mgR$', '$\\frac{1}{5}mgR$', '$\\frac{3}{4}mgR$'] },
        ];
        const c = pick(cases, rng);
        const hStr = c.n === 1 ? '$R$' : `$${c.n}R$`;
        return makeSmartQ(
          45,
          'lift-work-nR',
          'উত্তোলনে কৃতকাজ',
          stage,
          rng,
          1,
          `ভূপৃষ্ঠ থেকে $m$ ভরের কোনো বস্তুকে ${hStr} উচ্চতায় উত্তোলন করলে কৃতকাজ কত হবে?`,
          c.ans,
          c.w,
          '$W = \\frac{n}{n+1}mgR$',
          `উচ্চতা $h = ${c.n}R$ হলে $W = \\frac{${c.n}}{${c.n}+1}mgR$।`,
          [`$W = \\frac{${c.n}}{${c.n}+1}mgR = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'field-potential-relation',
      label: 'প্রাবল্য ও বিভবের সম্পর্ক',
      generate: (stage, rng = Math.random) => {
        return makeSmartQ(
          45,
          'field-potential-relation',
          'প্রাবল্য-বিভব সম্পর্ক',
          stage,
          rng,
          0,
          'মহাকর্ষীয় প্রাবল্য $E$ এবং মহাকর্ষীয় বিভব $V$-এর মধ্যকার সঠিক সম্পর্ক কোনটি?',
          '$E = -\\frac{dV}{dr}$',
          ['$E = \\frac{dV}{dr}$', '$E = V \\cdot r$', '$E = -\\frac{V}{r^2}$'],
          '$E = -\\frac{dV}{dr}$',
          'প্রাবল্য হলো বিভবের ঋণাত্মক নতিমাত্রা (Negative gradient)।',
          ['$V = -\\frac{GM}{r} \\Rightarrow -\\frac{dV}{dr} = -\\frac{GM}{r^2}$ (কেন্দ্রমুখী প্রাবল্য)']
        );
      },
    },
    {
      id: 'field-dimension-unit',
      label: 'প্রাবল্য ও বিভবের মাত্রা-একক',
      generate: (stage, rng = Math.random) => {
        const askPot = rng() < 0.5;
        if (askPot) {
          return makeSmartQ(
            45,
            'field-dimension-unit',
            'বিভবের একক',
            stage,
            rng,
            0,
            'মহাকর্ষীয় বিভবের SI একক কোনটি?',
            '$\\text{J kg}^{-1}$',
            ['$\\text{N kg}^{-1}$', '$\\text{J kg}$', '$\\text{kg J}^{-1}$'],
            '$V = \\frac{W}{m}$',
            'একক ভরকে অসীম থেকে আনতে কৃতকাজই বিভব।',
            ['একক $= \\frac{\\text{J}}{\\text{kg}} = \\text{J kg}^{-1}$ (বা $\\text{Nm kg}^{-1}$)']
          );
        }
        return makeSmartQ(
          45,
          'field-dimension-unit',
          'প্রাবল্যের মাত্রা',
          stage,
          rng,
          0,
          'মহাকর্ষীয় ক্ষেত্র প্রাবল্যের মাত্রা কোনটি?',
          '$[LT^{-2}]$',
          ['$[MLT^{-2}]$', '$[L^2T^{-2}]$', '$[LT^{-1}]$'],
          '$E = \\frac{F}{m}$',
          'প্রাবল্য সংখ্যাগতভাবে অভিকর্ষজ ত্বরণ $g$-এর সমান।',
          ['$[E] = \\frac{[MLT^{-2}]}{[M]} = [LT^{-2}]$']
        );
      },
    },
    {
      id: 'point-mass-potential',
      label: 'বিন্দু ভরের বিভব ও অসীমে মান',
      generate: (stage, rng = Math.random) => {
        const askInf = rng() < 0.5;
        if (askInf) {
          return makeSmartQ(
            45,
            'point-mass-potential',
            'অসীমে বিভব',
            stage,
            rng,
            0,
            'মহাকর্ষীয় বিভবের সর্বোচ্চ মান কত এবং তা কোথায় পাওয়া যায়?',
            '$0$ (অসীমে)',
            ['$-1$ (অসীমে)', '$\\infty$ (পৃষ্ঠে)', '$0$ (পৃথিবীর কেন্দ্রে)'],
            '$V = -\\frac{GM}{r}$',
            'সকল সসীম দূরত্বে $V$ ঋণাত্মক, তাই অসীমে $V = 0$-ই সর্বোচ্চ।',
            ['$r \\to \\infty \\Rightarrow V = -\\frac{GM}{\\infty} = 0$']
          );
        }
        return makeSmartQ(
          45,
          'point-mass-potential',
          'বিন্দু ভরের বিভব',
          stage,
          rng,
          0,
          '$M$ বিন্দু ভর থেকে $r$ দূরত্বে মহাকর্ষীয় বিভব কোনটি?',
          '$-\\frac{GM}{r}$',
          ['$-\\frac{GM}{r^2}$', '$\\frac{GM}{r}$', '$\\frac{GM}{r^2}$'],
          '$V = -\\frac{GM}{r}$',
          'মহাকর্ষ আকর্ষণধর্মী হওয়ায় বিভব ঋণাত্মক এবং $1/r$-এর সমানুপাতিক।',
          ['বিন্দু ভরের বিভব $V = -\\frac{GM}{r}$']
        );
      },
    },
    {
      id: 'launch-speed-max-height',
      label: 'নির্দিষ্ট উচ্চতায় পৌঁছার আদিবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 1, ans: '$\\sqrt{gR}$', w: ['$\\sqrt{2gR}$', '$\\sqrt{\\frac{gR}{2}}$', '$2\\sqrt{gR}$'] },
          { n: 3, ans: '$\\sqrt{\\frac{3}{2}gR}$', w: ['$\\sqrt{2gR}$', '$\\sqrt{3gR}$', '$\\sqrt{gR}$'] },
        ];
        const c = pick(cases, rng);
        const hLabel = c.n === 1 ? '$R$' : `$${c.n}R$`;
        return makeSmartQ(
          45,
          'launch-speed-max-height',
          'সর্বোচ্চ উচ্চতার আদিবেগ',
          stage,
          rng,
          1,
          `ভূপৃষ্ঠ থেকে একটি বস্তুকে খাড়া ওপরে নিক্ষেপ করলে তা সর্বোচ্চ ${hLabel} উচ্চতায় ওঠে। বস্তুটির আদিবেগ কত?`,
          c.ans,
          c.w,
          '$\\frac{1}{2}mv^2 = \\frac{n}{n+1}mgR$',
          'গতিশক্তিকে বিভবশক্তি বৃদ্ধির সমান বসাও।',
          [
            `$\\frac{1}{2}v^2 = \\frac{${c.n}}{${c.n}+1}gR \\Rightarrow v = \\sqrt{\\frac{${2 * c.n}}{${c.n + 1}}gR} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'same-density-field',
      label: 'সমঘনত্বের গ্রহে প্রাবল্য তুলনা',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, 4], rng);
        return makeSmartQ(
          45,
          'same-density-field',
          'সমঘনত্ব গ্রহে প্রাবল্য',
          stage,
          rng,
          0,
          `পৃথিবীপৃষ্ঠে মহাকর্ষীয় প্রাবল্য $g$। সমঘনত্বের কোনো গ্রহের ব্যাসার্ধ পৃথিবীর $${k}$ গুণ হলে ওই গ্রহের পৃষ্ঠে প্রাবল্য কত?`,
          `$${k}g$`,
          [`$${k * k}g$`, `$\\frac{g}{${k}}$`, `$g$`],
          '$E = \\frac{4}{3}\\pi G R \\rho$',
          'ঘনত্ব ধ্রুবক থাকায় $E \\propto R$।',
          [`$E' = ${k} \\times E = ${k}g$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 46 SMART: কেপলারের গ্রহীয় গতিসূত্র (6 patterns)
  // =========================================================================
  46: [
    {
      id: 'kepler-third-power',
      label: 'কেপলারের ৩য় সূত্রের সূচক',
      generate: (stage, rng = Math.random) => {
        const form = rng() < 0.5;
        if (form) {
          return makeSmartQ(
            46,
            'kepler-third-power',
            'T ও r সম্পর্ক',
            stage,
            rng,
            0,
            'গ্রহের পর্যায়কাল $T$ এবং সূর্য থেকে গড় দূরত্ব $r$ হলে কেপলারের তৃতীয় সূত্রানুসারে নিচের কোনটি সঠিক?',
            '$T \\propto r^{3/2}$',
            ['$T \\propto r^3$', '$T \\propto r^{2/3}$', '$T \\propto r^2$'],
            '$T^2 \\propto r^3$',
            'উভয় পক্ষে বর্গমূল নিলে $T \\propto r^{3/2}$।',
            ['$T^2 \\propto r^3 \\Rightarrow T \\propto r^{3/2}$']
          );
        }
        return makeSmartQ(
          46,
          'kepler-third-power',
          'কেপলার ৩য় সূত্র',
          stage,
          rng,
          0,
          'কেপলারের সময়ের সূত্রানুসারে পর্যায়কালের বর্গ সূর্য হতে গড় দূরত্বের—',
          'ঘনের সমানুপাতিক',
          ['বর্গের সমানুপাতিক', 'সমানুপাতিক', 'বর্গের ব্যস্তানুপাতিক'],
          '$T^2 \\propto r^3$',
          'তৃতীয় সূত্র: $T^2 \\propto r^3$।',
          ['পর্যায়কালের বর্গ ($T^2$) গড় দূরত্বের ঘনের ($r^3$) সমানুপাতিক।']
        );
      },
    },
    {
      id: 'kepler-period-ratio',
      label: 'কক্ষপথের ব্যাসার্ধ থেকে পর্যায়কাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 4, t: '$8$ বছর', w: ['$4$ বছর', '$16$ বছর', '$2$ বছর'] },
          { r: 9, t: '$27$ বছর', w: ['$9$ বছর', '$81$ বছর', '$3$ বছর'] },
          { r: 16, t: '$64$ বছর', w: ['$16$ বছর', '$32$ বছর', '$8$ বছর'] },
        ];
        const c = pick(cases, rng);
        const root = Math.sqrt(c.r);
        return makeSmartQ(
          46,
          'kepler-period-ratio',
          'পর্যায়কাল নির্ণয়',
          stage,
          rng,
          0,
          `একটি গ্রহের কক্ষপথের ব্যাসার্ধ পৃথিবীর কক্ষপথের ব্যাসার্ধের $${c.r}$ গুণ হলে গ্রহটির পর্যায়কাল কত বছর?`,
          c.t,
          c.w,
          '$T = r^{3/2}$ (পৃথিবীর এককে)',
          `প্রথমে বর্গমূল ($${root}$) তারপর ঘন ($${root}^3 = ${root * root * root}$)।`,
          [`$T = (${c.r})^{3/2} = (\\sqrt{${c.r}})^3 = ${root}^3 = ${root * root * root}$ বছর`]
        );
      },
    },
    {
      id: 'kepler-radius-from-period',
      label: 'পর্যায়কাল থেকে দূরত্ব অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t: 8, r: '$4\\text{ AU}$', w: ['$2\\text{ AU}$', '$8\\text{ AU}$', '$16\\text{ AU}$'] },
          { t: 27, r: '$9\\text{ AU}$', w: ['$3\\text{ AU}$', '$27\\text{ AU}$', '$6\\text{ AU}$'] },
          { t: 64, r: '$16\\text{ AU}$', w: ['$4\\text{ AU}$', '$8\\text{ AU}$', '$32\\text{ AU}$'] },
        ];
        const c = pick(cases, rng);
        const cbrt = Math.round(Math.cbrt(c.t));
        return makeSmartQ(
          46,
          'kepler-radius-from-period',
          'দূরত্ব নির্ণয়',
          stage,
          rng,
          0,
          `কোনো গ্রহের পর্যায়কাল $${c.t}$ বছর হলে সূর্য হতে এর গড় দূরত্ব কত জ্যোতির্বিদ্যার একক ($\\text{AU}$)?`,
          c.r,
          c.w,
          '$r = T^{2/3}$',
          `প্রথমে ঘনমূল ($${cbrt}$) তারপর বর্গ ($${cbrt}^2 = ${cbrt * cbrt}$)।`,
          [`$r = (${c.t})^{2/3} = (${cbrt})^2 = ${cbrt * cbrt}\\text{ AU}$`]
        );
      },
    },
    {
      id: 'kepler-mass-independence',
      label: 'গ্রহের ভর পরিবর্তনে আবর্তনকাল',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, 5], rng);
        return makeSmartQ(
          46,
          'kepler-mass-independence',
          'ভর-নিরপেক্ষতা',
          stage,
          rng,
          0,
          `কক্ষপথ অপরিবর্তিত রেখে পৃথিবীর ভর $${k}$ গুণ করা হলে সূর্যকে একবার আবর্তন করতে কত সময় লাগবে?`,
          '$1$ বছর',
          [`$${k}$ বছর`, `$\\sqrt{${k}}$ বছর`, `$\\frac{1}{${k}}$ বছর`],
          '$T^2 = \\frac{4\\pi^2}{GM_{\\text{sun}}}r^3$',
          'পর্যায়কালের সূত্রে গ্রহের নিজের ভর নেই, তাই সময় $1$ বছরই থাকে।',
          ['$T$ কেবল সূর্যের ভর $M_{\\text{sun}}$ ও দূরত্ব $r$-এর ওপর নির্ভর করে', 'তাই আবর্তনকাল $1$ বছরই থাকবে']
        );
      },
    },
    {
      id: 'kepler-second-law-conservation',
      label: '২য় সূত্র ও কৌণিক ভরবেগ',
      generate: (stage, rng = Math.random) => {
        return makeSmartQ(
          46,
          'kepler-second-law-conservation',
          '২য় সূত্রের মূলনীতি',
          stage,
          rng,
          1,
          'গ্রহ ও সূর্যের সংযোগ রেখা সমান সময়ে সমান ক্ষেত্রফল অতিক্রম করে — এটি কোন সংরক্ষণ নীতির সরাসরি ফলাফল?',
          'কৌণিক ভরবেগের সংরক্ষণ নীতি',
          ['রৈখিক ভরবেগের সংরক্ষণ নীতি', 'যান্ত্রিক শক্তির সংরক্ষণ নীতি', 'ভরের সংরক্ষণ নীতি'],
          '$\\frac{dA}{dt} = \\frac{L}{2m} = \\text{ধ্রুবক}$',
          'কেন্দ্রমুখী বলের টর্ক শূন্য হওয়ায় কৌণিক ভরবেগ $L$ ধ্রুবক থাকে।',
          ['কেন্দ্রমুখী মহাকর্ষ বলের টর্ক $\\tau = 0 \\Rightarrow L = \\text{ধ্রুবক}$', 'তাই ক্ষেত্রফলীয় বেগ $dA/dt = L/2m$ ধ্রুবক']
        );
      },
    },
    {
      id: 'kepler-satellite-period-ratio',
      label: 'দুটি উপগ্রহের পর্যায়কাল অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r1: 'R', r2: '4R', ans: '$1:8$', w: ['$1:4$', '$1:16$', '$1:2$'] },
          { r1: 'R', r2: '2R', ans: '$1:2\\sqrt{2}$', w: ['$1:4$', '$1:8$', '$2\\sqrt{2}:1$'] },
          { r1: '2R', r2: '8R', ans: '$1:8$', w: ['$1:4$', '$1:64$', '$1:2\\sqrt{2}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          46,
          'kepler-satellite-period-ratio',
          'উপগ্রহের T অনুপাত',
          stage,
          rng,
          0,
          `পৃথিবীর কেন্দ্র থেকে $${c.r1}$ ও $${c.r2}$ দূরত্বে প্রদক্ষিণরত দুটি উপগ্রহের পর্যায়কালের অনুপাত কত?`,
          c.ans,
          c.w,
          '$\\frac{T_1}{T_2} = \\left(\\frac{r_1}{r_2}\\right)^{3/2}$',
          'দূরত্বের অনুপাতের $3/2$ ঘাত নাও।',
          [`$\\frac{T_1}{T_2} = \\left(\\frac{${c.r1}}{${c.r2}}\\right)^{3/2} = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 47 SMART: মুক্তিবেগ, গ্রহ-তুলনা ও সুড়ঙ্গ বেগ (6 patterns)
  // =========================================================================
  47: [
    {
      id: 'escape-gR-ratio',
      label: 'g ও R অনুপাতে মুক্তিবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { g: 4, r: 2, ans: '$\\sqrt{8}$ গুণ', w: ['$2$ গুণ', '$4$ গুণ', '$\\sqrt{2}$ গুণ'] },
          { g: 8, r: 2, ans: '$4$ গুণ', w: ['$2$ গুণ', '$8$ গুণ', '$16$ গুণ'] },
          { g: 4, r: 4, ans: '$4$ গুণ', w: ['$2$ গুণ', '$8$ গুণ', '$16$ গুণ'] },
          { g: 2, r: 2, ans: '$2$ গুণ', w: ['$4$ গুণ', '$\\sqrt{2}$ গুণ', '$8$ গুণ'] },
          { g: 9, r: 4, ans: '$6$ গুণ', w: ['$3$ গুণ', '$12$ গুণ', '$36$ গুণ'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          47,
          'escape-gR-ratio',
          'g-R অনুপাতে মুক্তিবেগ',
          stage,
          rng,
          1,
          `কোনো গ্রহের ব্যাসার্ধ পৃথিবীর $${c.r}$ গুণ এবং পৃষ্ঠে $g$ পৃথিবীর $${c.g}$ গুণ হলে মুক্তিবেগ পৃথিবীর কত গুণ হবে?`,
          c.ans,
          c.w,
          '$\\frac{v_p}{v_e} = \\sqrt{\\frac{g_p R_p}{g_e R_e}}$',
          'দুটি গুণক গুণ করে বর্গমূল নাও।',
          [`$\\frac{v_p}{v_e} = \\sqrt{${c.g} \\times ${c.r}} = \\sqrt{${c.g * c.r}} = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'escape-MR-ratio',
      label: 'ভর ও ব্যাসার্ধ অনুপাতে মুক্তিবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mText: 'দ্বিগুণ', rText: 'অর্ধেক', ans: '$22.4\\text{ km/s}$', w: ['$11.2\\text{ km/s}$', '$5.6\\text{ km/s}$', '$44.8\\text{ km/s}$'], factor: '2' },
          { mText: 'অর্ধেক', rText: 'দ্বিগুণ', ans: '$5.6\\text{ km/s}$', w: ['$11.2\\text{ km/s}$', '$22.4\\text{ km/s}$', '$2.8\\text{ km/s}$'], factor: '1/2' },
          { mText: 'চারগুণ', rText: 'সমান', ans: '$22.4\\text{ km/s}$', w: ['$44.8\\text{ km/s}$', '$11.2\\text{ km/s}$', '$5.6\\text{ km/s}$'], factor: '2' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          47,
          'escape-MR-ratio',
          'M-R অনুপাতে মুক্তিবেগ',
          stage,
          rng,
          0,
          `পৃথিবীর মুক্তিবেগ $11.2\\text{ km/s}$। কোনো গ্রহের ভর পৃথিবীর ${c.mText} ও ব্যাসার্ধ ${c.rText} হলে মুক্তিবেগ কত?`,
          c.ans,
          c.w,
          '$v_e \\propto \\sqrt{\\frac{M}{R}}$',
          `নতুন মুক্তিবেগ পৃথিবীর $${c.factor}$ গুণ হবে।`,
          [`$v' = ${c.factor} \\times 11.2 = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'escape-angle-mass-invariance',
      label: 'কোণ ও বস্তুর ভরে মুক্তিবেগ অপরিবর্তিত',
      generate: (stage, rng = Math.random) => {
        const askAngle = rng() < 0.5;
        if (askAngle) {
          const deg = pick([30, 45, 60], rng);
          return makeSmartQ(
            47,
            'escape-angle-mass-invariance',
            'নিক্ষেপ কোণ-নিরপেক্ষতা',
            stage,
            rng,
            1,
            `ভূপৃষ্ঠ থেকে অনুভূমিকের সাথে $${deg}^\\circ$ কোণে নিক্ষিপ্ত বস্তুর মুক্তিবেগ কত হবে?`,
            '$11.2\\text{ kms}^{-1}$',
            ['$11.2\\sqrt{2}\\text{ kms}^{-1}$', '$\\frac{11.2}{\\sqrt{2}}\\text{ kms}^{-1}$', '$5.6\\text{ kms}^{-1}$'],
            '$v_e = \\sqrt{2gR}$',
            'মুক্তিবেগ একটি স্কেলার মান; এটি নিক্ষেপ কোণের ওপর নির্ভর করে না।',
            ['নিক্ষেপ কোণ যাই হোক, পৃথিবীপৃষ্ঠে মুক্তিবেগ $11.2\\text{ kms}^{-1}$']
          );
        }
        const k = pick([2, 4, 10], rng);
        return makeSmartQ(
          47,
          'escape-angle-mass-invariance',
          'ভর-নিরপেক্ষতা',
          stage,
          rng,
          1,
          `একটি বস্তুর ভর $${k}$ গুণ করা হলে পৃথিবীপৃষ্ঠ থেকে এর মুক্তিবেগ কত হবে?`,
          '$11.2\\text{ kms}^{-1}$',
          [`$${(11.2 * k).toFixed(1)}\\text{ kms}^{-1}$`, `$${(11.2 / k).toFixed(2)}\\text{ kms}^{-1}$`, '$11.2\\text{ ms}^{-1}$'],
          '$v_e = \\sqrt{2gR}$',
          'মুক্তিবেগ নিক্ষিপ্ত বস্তুর ভরের ওপর নির্ভর করে না।',
          ['$v_e = \\sqrt{2gR}$ সূত্রে বস্তুর ভর $m$ অনুপস্থিত', 'তাই মুক্তিবেগ $11.2\\text{ kms}^{-1}$-ই থাকবে']
        );
      },
    },
    {
      id: 'escape-planet-values',
      label: 'পৃথিবী, মঙ্গল ও চাঁদের মুক্তিবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { body: 'পৃথিবীর', ans: '$11.2\\text{ kms}^{-1}$', w: ['$11.2\\text{ ms}^{-1}$', '$5.1\\text{ kms}^{-1}$', '$7.9\\text{ kms}^{-1}$'] },
          { body: 'মঙ্গল গ্রহের', ans: '$5.1\\text{ kms}^{-1}$', w: ['$11.2\\text{ kms}^{-1}$', '$2.4\\text{ kms}^{-1}$', '$5.1\\text{ ms}^{-1}$'] },
          { body: 'চাঁদের', ans: '$2.4\\text{ kms}^{-1}$', w: ['$5.1\\text{ kms}^{-1}$', '$11.2\\text{ kms}^{-1}$', '$4.3\\text{ kms}^{-1}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          47,
          'escape-planet-values',
          'গ্রহের মুক্তিবেগ মান',
          stage,
          rng,
          0,
          `${c.body} পৃষ্ঠে কোনো বস্তুর মুক্তিবেগের মান প্রায় কত?`,
          c.ans,
          c.w,
          '$v_e = \\sqrt{2gR}$',
          'একক $\\text{kms}^{-1}$ লক্ষ রেখে মান যাচাই করো।',
          [`${c.body} পৃষ্ঠে মুক্তিবেগ $\\approx ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'escape-direct-numeric',
      label: 'ব্যাস ও g থেকে মুক্তিবেগ হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dKm: 1000, g: 4, ans: '$2\\text{ kms}^{-1}$', w: ['$4\\text{ kms}^{-1}$', '$2\\sqrt{2}\\text{ kms}^{-1}$', '$1\\text{ kms}^{-1}$'] },
          { dKm: 2000, g: 8, ans: '$4\\text{ kms}^{-1}$', w: ['$8\\text{ kms}^{-1}$', '$2\\text{ kms}^{-1}$', '$16\\text{ kms}^{-1}$'] },
          { dKm: 4000, g: 9, ans: '$6\\text{ kms}^{-1}$', w: ['$12\\text{ kms}^{-1}$', '$3\\text{ kms}^{-1}$', '$9\\text{ kms}^{-1}$'] },
        ];
        const c = pick(cases, rng);
        const rKm = c.dKm / 2;
        return makeSmartQ(
          47,
          'escape-direct-numeric',
          'ব্যাস থেকে মুক্তিবেগ',
          stage,
          rng,
          0,
          `একটি গ্রহের ব্যাস $${c.dKm}\\text{ km}$ এবং পৃষ্ঠে $g = ${c.g}\\text{ ms}^{-2}$ হলে মুক্তিবেগ কত?`,
          c.ans,
          c.w,
          '$v_e = \\sqrt{2gR}$',
          'ব্যাসার্ধ $R = D/2$ বসিয়ে ক্যালকুলেটর ছাড়াই পূর্ণবর্গ পাওয়া যায়।',
          [
            `$R = \\frac{${c.dKm}}{2} = ${rKm}\\text{ km} = ${rKm} \\times 10^3\\text{ m}$`,
            `$v_e = \\sqrt{2 \\times ${c.g} \\times ${rKm} \\times 10^3} = ${c.ans.replace(/\$/g, '')}$`,
          ]
        );
      },
    },
    {
      id: 'escape-tunnel-speed',
      label: 'সুড়ঙ্গ দিয়ে পৃথিবীর কেন্দ্রে বেগ',
      generate: (stage, rng = Math.random) => {
        return makeSmartQ(
          47,
          'escape-tunnel-speed',
          'সুড়ঙ্গ বেগ ও মুক্তিবেগ',
          stage,
          rng,
          1,
          'পৃথিবীর ব্যাস বরাবর সুড়ঙ্গে ভূপৃষ্ঠ থেকে একটি বস্তু ছেড়ে দিলে কেন্দ্রে পৌঁছার মুহূর্তে মুক্তিবেগ $v_e$-এর সাপেক্ষে এর বেগ কত?',
          '$\\frac{v_e}{\\sqrt{2}}$',
          ['$\\frac{v_e}{2}$', '$\\sqrt{2}v_e$', '$0$'],
          '$v_{\\text{center}} = \\sqrt{gR} = \\frac{v_e}{\\sqrt{2}}$',
          'কেন্দ্রে বিভবশক্তি $-\\frac{3GMm}{2R}$, তাই গতিশক্তি $= \\frac{GMm}{2R}$।',
          [
            '$\\frac{1}{2}mv^2 = \\frac{3GMm}{2R} - \\frac{GMm}{R} = \\frac{GMm}{2R}$',
            '$v = \\sqrt{\\frac{GM}{R}} = \\frac{v_e}{\\sqrt{2}}$',
          ]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 48 SMART: কৃত্রিম উপগ্রহের কক্ষীয় বেগ, পর্যায়কাল ও উচ্চতা (6 patterns)
  // =========================================================================
  48: [
    {
      id: 'sat-orbit-speed-ratio',
      label: 'কক্ষপথ ব্যাসার্ধ পরিবর্তনে কক্ষীয় বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 2, ans: '$\\frac{v}{\\sqrt{2}}$', w: ['$\\frac{v}{2}$', '$\\sqrt{2}v$', '$2v$'] },
          { k: 4, ans: '$\\frac{v}{2}$', w: ['$\\frac{v}{4}$', '$2v$', '$\\frac{v}{\\sqrt{2}}$'] },
          { k: 9, ans: '$\\frac{v}{3}$', w: ['$\\frac{v}{9}$', '$3v$', '$\\frac{v}{\\sqrt{3}}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          48,
          'sat-orbit-speed-ratio',
          'কক্ষীয় বেগ অনুপাত',
          stage,
          rng,
          0,
          `একটি উপগ্রহ $r$ ব্যাসার্ধের কক্ষপথে $v$ বেগে ঘুরছে। কক্ষপথের ব্যাসার্ধ $${c.k}r$ করলে নতুন কক্ষীয় বেগ কত হবে?`,
          c.ans,
          c.w,
          '$v = \\sqrt{\\frac{GM}{r}} \\propto \\frac{1}{\\sqrt{r}}$',
          `ব্যাসার্ধ $${c.k}$ গুণ হলে বেগ $\\sqrt{${c.k}}$ ভাগের এক ভাগ হয়।`,
          [`$v' = \\frac{v}{\\sqrt{${c.k}}} = ${c.ans.replace(/\$/g, '')}$`]
        );
      },
    },
    {
      id: 'sat-height-from-gh-v',
      label: 'বেগ ও g_h থেকে উপগ্রহের উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { gh: 8, vKm: 8, hKm: 1600, w: ['$3200\\text{ km}$', '$6400\\text{ km}$', '$800\\text{ km}$'] },
          { gh: 5, vKm: 7, hKm: 3400, w: ['$1600\\text{ km}$', '$4900\\text{ km}$', '$2400\\text{ km}$'] },
          { gh: 4, vKm: 6, hKm: 2600, w: ['$3600\\text{ km}$', '$1600\\text{ km}$', '$9000\\text{ km}$'] },
        ];
        const c = pick(cases, rng);
        const totalKm = (c.vKm * c.vKm * 1000) / c.gh;
        return makeSmartQ(
          48,
          'sat-height-from-gh-v',
          'উপগ্রহের উচ্চতা নির্ণয়',
          stage,
          rng,
          0,
          `যে উচ্চতায় $g_h = ${c.gh}\\text{ ms}^{-2}$, সেখানে উপগ্রহের বেগ $${c.vKm}\\text{ kms}^{-1}$ হলে ভূপৃষ্ঠ থেকে উচ্চতা $h$ কত? ($R = 6400\\text{ km}$)`,
          `$${c.hKm}\\text{ km}$`,
          c.w,
          '$v^2 = g_h(R+h) \\Rightarrow h = \\frac{v^2}{g_h} - R$',
          '$v^2/g_h$ থেকে পৃথিবীর ব্যাসার্ধ $R$ বিয়োগ করো।',
          [
            `$R+h = \\frac{(${c.vKm}\\times 10^3)^2}{${c.gh}} = ${totalKm}\\text{ km}$`,
            `$h = ${totalKm} - 6400 = ${c.hKm}\\text{ km}$`,
          ]
        );
      },
    },
    {
      id: 'sat-geostationary-facts',
      label: 'ভূ-স্থির উপগ্রহ ও পার্কিং কক্ষপথ',
      generate: (stage, rng = Math.random) => {
        const mode = pick([0, 1, 2], rng);
        if (mode === 0) {
          return makeSmartQ(
            48,
            'sat-geostationary-facts',
            'ভূ-স্থির পর্যায়কাল',
            stage,
            rng,
            1,
            'ভূ-স্থির (Geostationary) কৃত্রিম উপগ্রহের পর্যায়কাল কত?',
            '$24$ ঘণ্টা',
            ['$12$ ঘণ্টা', '$365$ দিন', '$1$ ঘণ্টা'],
            '$T_{\\text{geo}} = T_{\\text{earth}} = 24\\text{ h}$',
            'পৃথিবীর আহ্নিক গতির সমান পর্যায়কাল হলেই উপগ্রহটি স্থির দেখায়।',
            ['ভূ-স্থির উপগ্রহের আবর্তনকাল $= 24$ ঘণ্টা (নিরক্ষীয় তলে পশ্চিম থেকে পূর্বে)']
          );
        }
        if (mode === 1) {
          return makeSmartQ(
            48,
            'sat-geostationary-facts',
            'পার্কিং কক্ষপথ',
            stage,
            rng,
            1,
            'নিচের কোনটিকে পার্কিং কক্ষপথ (Parking Orbit) বলা হয়?',
            'ভূ-স্থির উপগ্রহের কক্ষপথ',
            ['পোলার উপগ্রহের কক্ষপথ', 'পৃথিবীর সূর্য-কেন্দ্রিক কক্ষপথ', 'বিমান চলাচলের পথ'],
            'পার্কিং কক্ষপথ = ভূ-স্থির কক্ষপথ',
            'ভূপৃষ্ঠের সাপেক্ষে স্থির মনে হয় বলে ভূ-স্থির উপগ্রহের কক্ষপথকে পার্কিং কক্ষপথ বলে।',
            ['ভূ-স্থির উপগ্রহের উচ্চতা $\\approx 36,000\\text{ km}$ এবং এর কক্ষপথই পার্কিং কক্ষপথ']
          );
        }
        return makeSmartQ(
          48,
          'sat-geostationary-facts',
          'ভূ-স্থির উচ্চতা',
          stage,
          rng,
          1,
          'ভূপৃষ্ঠ থেকে ভূ-স্থির উপগ্রহের কক্ষপথের উচ্চতা প্রায় কত?',
          '$36,000\\text{ km}$',
          ['$6,400\\text{ km}$', '$1,600\\text{ km}$', '$100,000\\text{ km}$'],
          '$h = \\sqrt[3]{\\frac{GMT^2}{4\\pi^2}} - R$',
          '$T = 86400\\text{ s}$ বসালে $h \\approx 36,000\\text{ km}$।',
          ['কেন্দ্র থেকে দূরত্ব $\\approx 42,400\\text{ km}$, তাই $h \\approx 36,000\\text{ km}$']
        );
      },
    },
    {
      id: 'sat-height-formula',
      label: 'উপগ্রহের উচ্চতা ও কক্ষীয় বেগের সূত্র',
      generate: (stage, rng = Math.random) => {
        const askHeight = rng() < 0.5;
        if (askHeight) {
          return makeSmartQ(
            48,
            'sat-height-formula',
            'উচ্চতার সমীকরণ',
            stage,
            rng,
            1,
            'ভূপৃষ্ঠ থেকে কৃত্রিম উপগ্রহের উচ্চতা $h$ নির্ণয়ের সঠিক সমীকরণ কোনটি?',
            '$h = \\sqrt[3]{\\frac{GMT^2}{4\\pi^2}} - R$',
            [
              '$h = \\sqrt[3]{\\frac{GMT^2}{4\\pi^2}} + R$',
              '$h = \\sqrt{\\frac{GMT^2}{4\\pi^2}} - R$',
              '$h = \\sqrt[3]{\\frac{4\\pi^2}{GMT^2}} - R$',
            ],
            '$T = 2\\pi\\sqrt{\\frac{(R+h)^3}{GM}}$',
            'উভয় পক্ষে বর্গ করে $(R+h)^3$ আলাদা করে ঘনমূল ও শেষে $-R$।',
            ['$(R+h)^3 = \\frac{GMT^2}{4\\pi^2} \\Rightarrow h = \\sqrt[3]{\\frac{GMT^2}{4\\pi^2}} - R$']
          );
        }
        return makeSmartQ(
          48,
          'sat-height-formula',
          'কক্ষীয় বেগের সমীকরণ',
          stage,
          rng,
          0,
          'ভূপৃষ্ঠ থেকে $x$ উচ্চতায় ঘূর্ণায়মান উপগ্রহের কক্ষীয় বেগ $v$ (যেখানে পৃষ্ঠে ত্বরণ $g$) কোনটি?',
          '$\\sqrt{\\frac{gR^2}{R+x}}$',
          ['$\\sqrt{\\frac{gR^2}{R-x}}$', '$\\sqrt{\\frac{gR}{R+x}}$', '$\\sqrt{\\frac{2gR^2}{R+x}}$'],
          '$v = \\sqrt{\\frac{GM}{R+x}} = \\sqrt{\\frac{gR^2}{R+x}}$',
          '$GM = gR^2$ প্রতিস্থাপন করো।',
          ['$\\frac{mv^2}{R+x} = \\frac{GMm}{(R+x)^2} \\Rightarrow v = \\sqrt{\\frac{gR^2}{R+x}}$']
        );
      },
    },
    {
      id: 'sat-weightlessness-speed',
      label: 'ভূপৃষ্ঠ ঘেঁষে ওজনহীনতার বেগ',
      generate: (stage, rng = Math.random) => {
        return makeSmartQ(
          48,
          'sat-weightlessness-speed',
          'ভূপৃষ্ঠ ঘেঁষে বেগ',
          stage,
          rng,
          0,
          'ভূপৃষ্ঠ ঘেঁষে একটি উপগ্রহ কত বেগে আবর্তন করলে এর ভেতরের যাত্রীরা ওজনহীনতা অনুভব করবে?',
          '$7.9\\text{ kms}^{-1}$',
          ['$11.2\\text{ kms}^{-1}$', '$3.5\\text{ kms}^{-1}$', '$9.8\\text{ kms}^{-1}$'],
          '$v_0 = \\sqrt{gR} = \\frac{v_e}{\\sqrt{2}}$',
          '$\\sqrt{9.8 \\times 6.4 \\times 10^6} \\approx 7.9\\text{ kms}^{-1}$।',
          ['$v_0 = \\sqrt{gR} = \\frac{11.2}{\\sqrt{2}} \\approx 7.9\\text{ kms}^{-1}$']
        );
      },
    },
    {
      id: 'sat-small-percent-change',
      label: 'কক্ষপথ ব্যাসার্ধের ক্ষুদ্র শতকরা পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 1, dv: 0.5, w: ['$1\\%$', '$1.5\\%$', '$2\\%$'] },
          { p: 2, dv: 1, w: ['$2\\%$', '$4\\%$', '$0.5\\%$'] },
          { p: 4, dv: 2, w: ['$4\\%$', '$8\\%$', '$1\\%$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          48,
          'sat-small-percent-change',
          'ক্ষুদ্র শতকরা পরিবর্তন',
          stage,
          rng,
          0,
          `একটি উপগ্রহের বৃত্তাকার কক্ষপথের ব্যাসার্ধ $${c.p}\\%$ কমলে এর কক্ষীয় বেগ প্রায় কত শতাংশ বাড়বে?`,
          `$${c.dv}\\%$`,
          c.w,
          '$\\frac{\\Delta v}{v} \\approx \\frac{1}{2}\\frac{\\Delta r}{r}$',
          '$v \\propto r^{-1/2}$ হওয়ায় ক্ষুদ্র পরিবর্তনে ঘাত $\\frac{1}{2}$ দিয়ে গুণ হয়।',
          [`বেগ বৃদ্ধি $\\approx \\frac{1}{2} \\times ${c.p}\\% = ${c.dv}\\%$`]
        );
      },
    },
  ],
};
