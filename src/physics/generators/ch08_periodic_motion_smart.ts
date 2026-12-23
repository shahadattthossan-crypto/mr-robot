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
    signature: `phy-ch08-smart-${typeId}-${patternId}-${stage}-${salt}`,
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

export const CH08_PERIODIC_MOTION_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 57 SMART: পর্যায়বৃত্ত গতি, সরল ছন্দিত সমীকরণ ও দশা পার্থক্য (6 patterns)
  // =========================================================================
  57: [
    {
      id: 'shm-eq-period',
      label: 'সমীকরণ থেকে পর্যায়কাল নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { A: 10, wLatex: '\\frac{\\pi}{3}', phi: '\\frac{\\pi}{4}', T: '6\\text{ s}', w: ['3\\text{ s}', '12\\text{ s}', '2\\text{ s}'] },
          { A: 8, wLatex: '\\frac{\\pi}{2}', phi: '\\frac{\\pi}{6}', T: '4\\text{ s}', w: ['2\\text{ s}', '8\\text{ s}', '1\\text{ s}'] },
          { A: 5, wLatex: '\\frac{\\pi}{4}', phi: '\\frac{\\pi}{3}', T: '8\\text{ s}', w: ['4\\text{ s}', '16\\text{ s}', '2\\text{ s}'] },
          { A: 12, wLatex: '2\\pi', phi: '\\frac{\\pi}{2}', T: '1\\text{ s}', w: ['2\\text{ s}', '0.5\\text{ s}', '4\\text{ s}'] },
          { A: 6, wLatex: '4\\pi', phi: '\\frac{\\pi}{6}', T: '0.5\\text{ s}', w: ['1\\text{ s}', '2\\text{ s}', '0.25\\text{ s}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'shm-eq-period',
          'সমীকরণ থেকে পর্যায়কাল নির্ণয়',
          stage,
          rng,
          0,
          `একটি সরল ছন্দিত কণার সমীকরণ $x = ${c.A}\\sin\\left(${c.wLatex}t + ${c.phi}\\right)\\text{ m}$। কণাটির পর্যায়কাল কত?`,
          `$${c.T}$`,
          c.w.map((x) => `$${x}$`),
          '$T = \\frac{2\\pi}{\\omega}$',
          '$x = A\\sin(\\omega t + \\delta)$-এর সাথে তুলনা করে $t$-এর সহগই $\\omega$।',
          [
            `তুলনা করে $\\omega = ${c.wLatex}\\text{ rad s}^{-1}$`,
            `$T = \\frac{2\\pi}{\\omega} = ${c.T}$`,
          ]
        );
      },
    },
    {
      id: 'shm-eq-amp-freq',
      label: 'সমীকরণ থেকে বিস্তার বা কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: 'x = 6\\sin(20\\pi t + \\frac{\\pi}{6})', ask: 'কম্পাঙ্ক', ans: '$10\\text{ Hz}$', w: ['$20\\text{ Hz}$', '$6\\text{ Hz}$', '$5\\text{ Hz}$'], step: '$2\\pi f = 20\\pi \\Rightarrow f = 10\\text{ Hz}$' },
          { eq: 'x = 4\\sin(12\\pi t - \\frac{\\pi}{3})', ask: 'কম্পাঙ্ক', ans: '$6\\text{ Hz}$', w: ['$12\\text{ Hz}$', '$4\\text{ Hz}$', '$3\\text{ Hz}$'], step: '$2\\pi f = 12\\pi \\Rightarrow f = 6\\text{ Hz}$' },
          { eq: 'y = 7\\sin[2\\pi(50t - 0.1)]', ask: 'বিস্তার', ans: '$7\\text{ m}$', w: ['$50\\text{ m}$', '$0.1\\text{ m}$', '$14\\text{ m}$'], step: '$y = A\\sin(\\omega t - \\delta)$-এ $A = 7\\text{ m}$' },
          { eq: 'y = 9\\cos(16\\pi t + \\frac{\\pi}{4})', ask: 'কম্পাঙ্ক', ans: '$8\\text{ Hz}$', w: ['$16\\text{ Hz}$', '$9\\text{ Hz}$', '$4\\text{ Hz}$'], step: '$2\\pi f = 16\\pi \\Rightarrow f = 8\\text{ Hz}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'shm-eq-amp-freq',
          'সমীকরণ থেকে বিস্তার বা কম্পাঙ্ক',
          stage,
          rng,
          0,
          `সরল ছন্দিত স্পন্দনশীল কণার সমীকরণ $${c.eq}$ (SI এককে) হলে কণাটির ${c.ask} কত?`,
          c.ans,
          c.w,
          '$x = A\\sin(2\\pi f t + \\delta)$',
          'আদর্শ সমীকরণের সহগ মিলিয়েই সরাসরি বিস্তার ও কম্পাঙ্ক পাওয়া যায়।',
          [c.step]
        );
      },
    },
    {
      id: 'phase-diff-sin-cos',
      label: 'দুটি কণার দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'দুটি কণার সরণ $x_1 = A\\sin\\omega t$ এবং $x_2 = A\\cos\\omega t$ হলে এদের দশা পার্থক্য কত?',
            ans: '$\\frac{\\pi}{2}$',
            w: ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{4}$'],
            step: '$\\cos\\omega t = \\sin(\\omega t + \\frac{\\pi}{2}) \\Rightarrow \\Delta\\phi = \\frac{\\pi}{2}$',
          },
          {
            p: 'দুটি কণার সমীকরণ $x_1 = A\\sin(\\omega t + \\frac{\\pi}{3})$ এবং $x_2 = A\\cos\\omega t$ হলে দ্বিতীয়টির সাপেক্ষে প্রথমটির দশা পার্থক্য কত?',
            ans: '$-\\frac{\\pi}{6}$',
            w: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$-\\frac{\\pi}{3}$'],
            step: '$x_2 = A\\sin(\\omega t + \\frac{\\pi}{2}) \\Rightarrow \\Delta\\phi = \\frac{\\pi}{3} - \\frac{\\pi}{2} = -\\frac{\\pi}{6}$',
          },
          {
            p: 'দুটি কণার সমীকরণ $x_1 = A\\sin(\\omega t + \\frac{\\pi}{6})$ এবং $x_2 = A\\sin(\\omega t + \\frac{\\pi}{2})$ হলে এদের দশা পার্থক্য কত?',
            ans: '$\\frac{\\pi}{3}$',
            w: ['$\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$', '$\\frac{\\pi}{2}$'],
            step: '$\\Delta\\phi = \\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$',
          },
          {
            p: 'সরল ছন্দিত স্পন্দনরত একটি কণা সর্বোচ্চ বিস্তার ($x = A$) থেকে যাত্রা শুরু করলে এর আদি দশা কত?',
            ans: '$\\frac{\\pi}{2}$',
            w: ['$0$', '$\\pi$', '$\\frac{3\\pi}{2}$'],
            step: '$t = 0$-এ $A = A\\sin\\delta \\Rightarrow \\sin\\delta = 1 \\Rightarrow \\delta = \\frac{\\pi}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'phase-diff-sin-cos',
          'দুটি কণার দশা পার্থক্য',
          stage,
          rng,
          1,
          c.p,
          c.ans,
          c.w,
          '$\\cos\\theta = \\sin(\\theta + \\frac{\\pi}{2}), \\; \\Delta\\phi = \\phi_1 - \\phi_2$',
          'দুটি সমীকরণকে একই ত্রিকোণমিতিক ফাংশনে রূপান্তর করে দশা বিয়োগ করতে হয়।',
          [c.step]
        );
      },
    },
    {
      id: 'rpm-to-period-freq',
      label: 'আবর্তন সংখ্যা থেকে পর্যায়কাল ও কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { N: 300, tText: '১ মিনিটে', t: 60, ask: 'পর্যায়কাল', ans: '$0.2\\text{ s}$', w: ['$0.5\\text{ s}$', '$5\\text{ s}$', '$0.4\\text{ s}$'], eq: '$T = \\frac{60}{300} = 0.2\\text{ s}$' },
          { N: 120, tText: '১ মিনিটে', t: 60, ask: 'পর্যায়কাল', ans: '$0.5\\text{ s}$', w: ['$2\\text{ s}$', '$0.25\\text{ s}$', '$1\\text{ s}$'], eq: '$T = \\frac{60}{120} = 0.5\\text{ s}$' },
          { N: 600, tText: '১ মিনিটে', t: 60, ask: 'কম্পাঙ্ক', ans: '$10\\text{ Hz}$', w: ['$60\\text{ Hz}$', '$0.1\\text{ Hz}$', '$5\\text{ Hz}$'], eq: '$f = \\frac{600}{60} = 10\\text{ Hz}$' },
          { N: 240, tText: '১ মিনিটে', t: 60, ask: 'কম্পাঙ্ক', ans: '$4\\text{ Hz}$', w: ['$0.25\\text{ Hz}$', '$8\\text{ Hz}$', '$2\\text{ Hz}$'], eq: '$f = \\frac{240}{60} = 4\\text{ Hz}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'rpm-to-period-freq',
          'আবর্তন সংখ্যা থেকে পর্যায়কাল ও কম্পাঙ্ক',
          stage,
          rng,
          1,
          `একটি কণা বৃত্তাকার পথে ${c.tText} $${c.N}$ বার আবর্তন করে। কণাটির ${c.ask} কত?`,
          c.ans,
          c.w,
          '$T = \\frac{t}{N}, \\; f = \\frac{N}{t}$',
          'এক মিনিট $= 60\\text{ s}$ ধরে সরাসরি অনুপাত নিলেই মান পাওয়া যায়।',
          [c.eq]
        );
      },
    },
    {
      id: 'omega-from-period',
      label: 'পর্যায়কাল থেকে কৌণিক বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { T: '4\\text{ s}', ans: '$1.57\\text{ rad s}^{-1}$', w: ['$3.14\\text{ rad s}^{-1}$', '$0.78\\text{ rad s}^{-1}$', '$2.5\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{2\\pi}{4} = \\frac{\\pi}{2} \\approx 1.57\\text{ rad s}^{-1}$' },
          { T: '2\\text{ s}', ans: '$3.14\\text{ rad s}^{-1}$', w: ['$1.57\\text{ rad s}^{-1}$', '$6.28\\text{ rad s}^{-1}$', '$0.5\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{2\\pi}{2} = \\pi \\approx 3.14\\text{ rad s}^{-1}$' },
          { T: '1\\text{ min}', ans: '$\\frac{\\pi}{30}\\text{ rad s}^{-1}$', w: ['$\\frac{\\pi}{60}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{15}\\text{ rad s}^{-1}$', '$2\\pi\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{2\\pi}{60} = \\frac{\\pi}{30}\\text{ rad s}^{-1}$' },
          { T: '10\\text{ s}', ans: '$\\frac{\\pi}{5}\\text{ rad s}^{-1}$', w: ['$\\frac{\\pi}{10}\\text{ rad s}^{-1}$', '$5\\pi\\text{ rad s}^{-1}$', '$\\frac{2\\pi}{5}\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{2\\pi}{10} = \\frac{\\pi}{5}\\text{ rad s}^{-1}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'omega-from-period',
          'পর্যায়কাল থেকে কৌণিক বেগ',
          stage,
          rng,
          0,
          `সরল ছন্দিত গতিসম্পন্ন একটি কণার পর্যায়কাল $${c.T}$ হলে কৌণিক কম্পাঙ্ক (কৌণিক বেগ) কত?`,
          c.ans,
          c.w,
          '$\\omega = \\frac{2\\pi}{T}$',
          'এক পূর্ণ আবর্তনে কোণ $2\\pi\\text{ rad}$, তাই $\\omega = 2\\pi/T$।',
          [c.s]
        );
      },
    },
    {
      id: 'shm-conceptual-properties',
      label: 'পর্যায়বৃত্ত গতির বৈশিষ্ট্য ও ঘড়ির কাঁটা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'সরল ছন্দিত গতিসম্পন্ন কণার গতিপথের মধ্য অবস্থানে (সাম্যাবস্থানে) কোনটি সঠিক?',
            ans: 'বেগ সর্বাধিক, সরণ সর্বনিম্ন',
            w: ['বেগ সর্বনিম্ন, সরণ সর্বোচ্চ', 'বেগ সর্বনিম্ন, সরণ সর্বনিম্ন', 'বেগ সর্বাধিক, সরণ সর্বাধিক'],
            step: 'মধ্য অবস্থানে $x = 0$ (সর্বনিম্ন) এবং $v = \\omega A$ (সর্বাধিক)।',
          },
          {
            p: 'একটি সাধারণ হাতঘড়ির ঘণ্টার কাঁটার পর্যায়কাল কত?',
            ans: '$12\\text{ ঘণ্টা}$',
            w: ['$24\\text{ ঘণ্টা}$', '$6\\text{ ঘণ্টা}$', '$1\\text{ ঘণ্টা}$'],
            step: 'হাতঘড়ির ঘণ্টার কাঁটা প্রতি $12$ ঘণ্টায় এক পূর্ণ চক্র সম্পূর্ণ করে।',
          },
          {
            p: 'একটি ঘড়ির মিনিটের কাঁটার পর্যায়কাল কত?',
            ans: '$3600\\text{ s}$',
            w: ['$60\\text{ s}$', '$1800\\text{ s}$', '$43200\\text{ s}$'],
            step: 'মিনিটের কাঁটা $60$ মিনিট $= 60 \\times 60 = 3600\\text{ s}$-এ একবার ঘোরে।',
          },
          {
            p: 'পৃথিবীর ব্যাস বরাবর খননকৃত সুড়ঙ্গে একটি বস্তুকে ছেড়ে দিলে তার গতি কেমন হবে?',
            ans: 'সরলরৈখিক, স্পন্দন ও পর্যায়বৃত্ত',
            w: ['শুধু বৃত্তাকার ও পর্যায়বৃত্ত', 'সমবেগে সরলরৈখিক', 'অপর্যায়বৃত্ত ও ঘূর্ণন'],
            step: 'সুড়ঙ্গের ভেতর $g_d \\propto r$ হওয়ায় $a = -\\omega^2 x$ মেনে বস্তু সরলরৈখিক সরল ছন্দিত স্পন্দনে দোলে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          57,
          'shm-conceptual-properties',
          'পর্যায়বৃত্ত গতির বৈশিষ্ট্য ও ঘড়ির কাঁটা',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$x = 0 \\Rightarrow v_{\\max} = \\omega A, \\; a = 0$',
          'পর্যায়বৃত্ত গতির মৌলিক সংজ্ঞা থেকে সরাসরি উত্তর পাওয়া যায়।',
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 58 SMART: অন্তরক সমীকরণ, বেগ ও ত্বরণ (6 patterns)
  // =========================================================================
  58: [
    {
      id: 'diff-eq-omega',
      label: 'অন্তরক সমীকরণ থেকে কৌণিক কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 6, c: 150, w2: 25, w: 5, wrongs: ['6', '25', '150'] },
          { p: 4, c: 16, w2: 4, w: 2, wrongs: ['4', '16', '0.5'] },
          { p: 3, c: 27, w2: 9, w: 3, wrongs: ['9', '27', '1/3'] },
          { p: 4, c: 100, w2: 25, w: 5, wrongs: ['4', '25', '10'] },
          { p: 2, c: 72, w2: 36, w: 6, wrongs: ['36', '12', '18'] },
        ];
        const x = pick(cases, rng);
        return makeSmartQ(
          58,
          'diff-eq-omega',
          'অন্তরক সমীকরণ থেকে কৌণিক কম্পাঙ্ক',
          stage,
          rng,
          0,
          `$${x.p}\\frac{d^2x}{dt^2} + ${x.c}x = 0$ সমীকরণ দ্বারা বর্ণিত সরল ছন্দিত স্পন্দনের কৌণিক কম্পাঙ্ক কত?`,
          `$${x.w}\\text{ rad s}^{-1}$`,
          x.wrongs.map((v) => `$${v}\\text{ rad s}^{-1}$`),
          '$\\frac{d^2x}{dt^2} + \\omega^2 x = 0 \\implies \\omega = \\sqrt{\\frac{c}{p}}$',
          'প্রথমে $\\frac{d^2x}{dt^2}$-এর সহগ দিয়ে ভাগ করে $\\omega^2$ বের করতে হয়।',
          [
            `$${x.p}$ দিয়ে ভাগ করে $\\frac{d^2x}{dt^2} + ${x.w2}x = 0$`,
            `$\\omega = \\sqrt{${x.w2}} = ${x.w}\\text{ rad s}^{-1}$`,
          ]
        );
      },
    },
    {
      id: 'vmax-amax-ratio',
      label: 'সর্বোচ্চ বেগ ও ত্বরণ থেকে কৌণিক কম্পাঙ্ক বা বিস্তার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vmax: 24, amax: 40, ask: 'কৌণিক কম্পাঙ্ক', ans: '$\\frac{5}{3}\\text{ rad s}^{-1}$', w: ['$\\frac{3}{5}\\text{ rad s}^{-1}$', '$\\frac{3}{2}\\text{ rad s}^{-1}$', '$2\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{a_{\\max}}{v_{\\max}} = \\frac{40}{24} = \\frac{5}{3}\\text{ rad s}^{-1}$' },
          { vmax: 12, amax: 36, ask: 'কৌণিক কম্পাঙ্ক', ans: '$3\\text{ rad s}^{-1}$', w: ['$\\frac{1}{3}\\text{ rad s}^{-1}$', '$4\\text{ rad s}^{-1}$', '$6\\text{ rad s}^{-1}$'], s: '$\\omega = \\frac{36}{12} = 3\\text{ rad s}^{-1}$' },
          { vmax: 10, amax: 20, ask: 'বিস্তার', ans: '$5\\text{ m}$', w: ['$2\\text{ m}$', '$0.5\\text{ m}$', '$10\\text{ m}$'], s: '$\\omega = \\frac{20}{10} = 2 \\Rightarrow A = \\frac{v_{\\max}}{\\omega} = \\frac{10}{2} = 5\\text{ m}$' },
          { vmax: 8, amax: 32, ask: 'বিস্তার', ans: '$2\\text{ m}$', w: ['$4\\text{ m}$', '$0.5\\text{ m}$', '$8\\text{ m}$'], s: '$\\omega = \\frac{32}{8} = 4 \\Rightarrow A = \\frac{8}{4} = 2\\text{ m}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          58,
          'vmax-amax-ratio',
          'সর্বোচ্চ বেগ ও ত্বরণ থেকে কৌণিক কম্পাঙ্ক বা বিস্তার',
          stage,
          rng,
          2,
          `সরল ছন্দিত স্পন্দনশীল কণার সর্বোচ্চ বেগ $${c.vmax}\\text{ ms}^{-1}$ ও সর্বোচ্চ ত্বরণ $${c.amax}\\text{ ms}^{-2}$ হলে এর ${c.ask} কত?`,
          c.ans,
          c.w,
          '$\\omega = \\frac{a_{\\max}}{v_{\\max}}, \\quad A = \\frac{v_{\\max}^2}{a_{\\max}}$',
          '$a_{\\max} = \\omega^2 A$ কে $v_{\\max} = \\omega A$ দিয়ে ভাগ করলে সরাসরি $\\omega$ মেলে।',
          [c.s]
        );
      },
    },
    {
      id: 'velocity-at-fraction-x',
      label: 'নির্দিষ্ট সরণে বেগ বনাম সর্বোচ্চ বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { xDesc: 'সর্বোচ্চ সরণের অর্ধেক ($x = \\frac{A}{2}$)', ans: '$\\frac{\\sqrt{3}}{2}v_{\\max}$', w: ['$\\frac{1}{2}v_{\\max}$', '$\\frac{3}{4}v_{\\max}$', '$\\frac{1}{\\sqrt{2}}v_{\\max}$'], s: '$v = \\omega\\sqrt{A^2 - \\frac{A^2}{4}} = \\frac{\\sqrt{3}}{2}\\omega A = \\frac{\\sqrt{3}}{2}v_{\\max}$' },
          { xDesc: '$x = \\frac{A}{\\sqrt{2}}$', ans: '$\\frac{1}{\\sqrt{2}}v_{\\max}$', w: ['$\\frac{1}{2}v_{\\max}$', '$\\frac{\\sqrt{3}}{2}v_{\\max}$', '$2v_{\\max}$'], s: '$v = \\omega\\sqrt{A^2 - \\frac{A^2}{2}} = \\frac{1}{\\sqrt{2}}v_{\\max}$' },
          { xDesc: '$x = \\frac{\\sqrt{3}}{2}A$', ans: '$\\frac{1}{2}v_{\\max}$', w: ['$\\frac{\\sqrt{3}}{2}v_{\\max}$', '$\\frac{1}{4}v_{\\max}$', '$\\frac{1}{\\sqrt{2}}v_{\\max}$'], s: '$v = \\omega\\sqrt{A^2 - \\frac{3A^2}{4}} = \\frac{1}{2}v_{\\max}$' },
          { xDesc: '$x = \\frac{3}{5}A$', ans: '$\\frac{4}{5}v_{\\max}$', w: ['$\\frac{3}{5}v_{\\max}$', '$\\frac{2}{5}v_{\\max}$', '$\\frac{16}{25}v_{\\max}$'], s: '$v = \\omega\\sqrt{1 - \\frac{9}{25}}A = \\frac{4}{5}v_{\\max}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          58,
          'velocity-at-fraction-x',
          'নির্দিষ্ট সরণে বেগ বনাম সর্বোচ্চ বেগ',
          stage,
          rng,
          1,
          `সরল ছন্দিত স্পন্দনে একটি কণার সর্বোচ্চ দ্রুতি $v_{\\max}$। কণাটির সরণ ${c.xDesc} হলে ঐ অবস্থানে দ্রুতি কত হবে?`,
          c.ans,
          c.w,
          '$v = v_{\\max}\\sqrt{1 - \\left(\\frac{x}{A}\\right)^2}$',
          '$v_{\\max} = \\omega A$ বসিয়ে এক ধাপেই অনুপাত বের করা যায়।',
          [c.s]
        );
      },
    },
    {
      id: 'vmax-from-eq-or-f',
      label: 'সর্বোচ্চ বেগ ও পর্যায়কাল হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'কোনো কণার গতির সমীকরণ $x = 20\\sin(31t - \\frac{\\pi}{6})$ (SI এককে) হলে এর সর্বোচ্চ বেগ কত?',
            ans: '$620\\text{ ms}^{-1}$',
            w: ['$520\\text{ ms}^{-1}$', '$640\\text{ ms}^{-1}$', '$580\\text{ ms}^{-1}$'],
            s: '$v_{\\max} = \\omega A = 31 \\times 20 = 620\\text{ ms}^{-1}$',
          },
          {
            p: 'একটি সরল ছন্দিত কণার সর্বোচ্চ বেগ $0.3\\text{ ms}^{-1}$ এবং বিস্তার $0.06\\text{ m}$ হলে পর্যায়কাল কত?',
            ans: '$\\frac{2\\pi}{5}\\text{ s}$',
            w: ['$\\frac{\\pi}{5}\\text{ s}$', '$\\pi\\text{ s}$', '$\\frac{3\\pi}{2}\\text{ s}$'],
            s: '$T = \\frac{2\\pi A}{v_{\\max}} = \\frac{2\\pi \\times 0.06}{0.3} = \\frac{2\\pi}{5}\\text{ s}$',
          },
          {
            p: 'একটি কণার বিস্তার $0.02\\text{ m}$ এবং কম্পাঙ্ক $2.5\\text{ Hz}$ হলে সর্বোচ্চ দ্রুতি কত?',
            ans: '$0.314\\text{ ms}^{-1}$',
            w: ['$0.157\\text{ ms}^{-1}$', '$0.05\\text{ ms}^{-1}$', '$0.628\\text{ ms}^{-1}$'],
            s: '$v_{\\max} = 2\\pi f A = 2\\pi \\times 2.5 \\times 0.02 = 0.1\\pi \\approx 0.314\\text{ ms}^{-1}$',
          },
          {
            p: 'একটি সরল ছন্দিত কণার সমীকরণ $x = 5\\sin(12t + \\frac{\\pi}{4})\\text{ m}$ হলে সর্বোচ্চ বেগ কত?',
            ans: '$60\\text{ ms}^{-1}$',
            w: ['$12\\text{ ms}^{-1}$', '$17\\text{ ms}^{-1}$', '$120\\text{ ms}^{-1}$'],
            s: '$v_{\\max} = \\omega A = 12 \\times 5 = 60\\text{ ms}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          58,
          'vmax-from-eq-or-f',
          'সর্বোচ্চ বেগ ও পর্যায়কাল হিসাব',
          stage,
          rng,
          1,
          c.p,
          c.ans,
          c.w,
          '$v_{\\max} = \\omega A = 2\\pi f A = \\frac{2\\pi A}{T}$',
          'বিস্তার ও কৌণিক কম্পাঙ্কের গুণফলই সর্বোচ্চ বেগ।',
          [c.s]
        );
      },
    },
    {
      id: 'accel-displacement-relation',
      label: 'ত্বরণ ও সরণের সমীকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { T: 10, ans: '$a = -\\left(\\frac{2\\pi}{10}\\right)^2 x$', w: ['$a = -10\\pi x$', '$a = -(20\\pi)^2 x$', '$a = \\left(\\frac{2\\pi}{10}\\right)^2 x$'] },
          { T: 4, ans: '$a = -\\left(\\frac{\\pi}{2}\\right)^2 x$', w: ['$a = -\\frac{\\pi}{2}x$', '$a = \\left(\\frac{\\pi}{2}\\right)^2 x$', '$a = -4\\pi^2 x$'] },
          { T: 2, ans: '$a = -\\pi^2 x$', w: ['$a = \\pi^2 x$', '$a = -2\\pi x$', '$a = -4\\pi^2 x$'] },
          { T: 5, ans: '$a = -\\left(\\frac{2\\pi}{5}\\right)^2 x$', w: ['$a = -\\frac{2\\pi}{5}x$', '$a = \\left(\\frac{2\\pi}{5}\\right)^2 x$', '$a = -(10\\pi)^2 x$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          58,
          'accel-displacement-relation',
          'ত্বরণ ও সরণের সমীকরণ',
          stage,
          rng,
          2,
          `সরল ছন্দিত স্পন্দনশীল একটি কণার দোলনকাল $${c.T}\\text{ s}$। কোন সমীকরণটি এর ত্বরণ $a$ ও সরণ $x$-এর সম্পর্ক প্রকাশ করে?`,
          c.ans,
          c.w,
          '$a = -\\omega^2 x = -\\left(\\frac{2\\pi}{T}\\right)^2 x$',
          'ত্বরণ সর্বদা সরণের সমানুপাতিক ও বিপরীতমুখী ($-$ চিহ্ন বাধ্যতামূলক)।',
          [`$T = ${c.T}\\text{ s}$ বসিয়ে পাই ${c.ans}`]
        );
      },
    },
    {
      id: 'max-accel-position-force',
      label: 'সর্বোচ্চ ত্বরণের অবস্থান ও প্রত্যয়নী বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'একটি সরল দোলকপিণ্ডের ত্বরণের মান কোন বিন্দুতে সর্বোচ্চ হয়?',
            ans: 'সর্বোচ্চ বিস্তার বিন্দুতে ($x = \\pm A$)',
            w: ['সাম্যাবস্থানে ($x = 0$)', '$x = \\frac{A}{2}$ বিন্দুতে', 'সব বিন্দুতে সমান থাকে'],
            s: '$|a| = \\omega^2 |x|$, তাই $|x| = A$ হলে ত্বরণ সর্বোচ্চ।',
          },
          {
            p: 'সরল ছন্দিত স্পন্দনশীল কণার ওপর ক্রিয়াশীল প্রত্যয়নী বলের মূল বৈশিষ্ট্য কোনটি?',
            ans: 'বল সর্বদা একটি নির্দিষ্ট বিন্দু (সাম্যাবস্থান) অভিমুখী',
            w: ['বল সরণের ব্যস্তানুপাতিক', 'বল সর্বদা ধ্রুব ও একইমুখী', 'বল বেগের সমানুপাতিক'],
            s: '$F = -kx$ সর্বদা সাম্যাবস্থানের দিকে ক্রিয়া করে এবং সরণের সমানুপাতিক।',
          },
          {
            p: 'একটি সরল ছন্দিত কণার বেগ বনাম সরণ ($v$-$x$) লেখচিত্রের আকৃতি কেমন?',
            ans: 'একটি উপবৃত্ত',
            w: ['একটি সরলরেখা', 'একটি পরাবৃত্ত', 'একটি অধিবৃত্ত'],
            s: '$\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega A)^2} = 1$ একটি উপবৃত্তের সমীকরণ।',
          },
          {
            p: 'একটি সরল ছন্দিত কণার ত্বরণ বনাম সরণ ($a$-$x$) লেখচিত্র কেমন হয়?',
            ans: 'মূলবিন্দুগামী ঋণাত্মক ঢালের সরলরেখা',
            w: ['মূলবিন্দুগামী ধনাত্মক ঢালের সরলরেখা', 'একটি উপবৃত্ত', 'একটি বৃত্ত'],
            s: '$a = -\\omega^2 x$ সমীকরণটি $y = -mx$ আকারের মূলবিন্দুগামী সরলরেখা।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          58,
          'max-accel-position-force',
          'সর্বোচ্চ ত্বরণের অবস্থান ও প্রত্যয়নী বল',
          stage,
          rng,
          2,
          c.p,
          c.ans,
          c.w,
          '$a = -\\omega^2 x, \\quad F = -kx$',
          'সরল ছন্দিত স্পন্দনের সংজ্ঞা থেকেই ত্বরণ ও বলের অবস্থানগত ধর্ম জানা যায়।',
          [c.s]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 59 SMART: বিভবশক্তি, গতিশক্তি ও মোট শক্তি (6 patterns)
  // =========================================================================
  59: [
    {
      id: 'ek-n-ep-displacement',
      label: 'গতিশক্তি = n × বিভবশক্তি হলে সরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { A: 6, n: 2, nTxt: 'দ্বিগুণ', ans: '$2\\sqrt{3}\\text{ cm}$', w: ['$2\\sqrt{2}\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$3\\text{ cm}$'], s: '$x = \\frac{6}{\\sqrt{2+1}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}\\text{ cm}$' },
          { A: 8, n: 3, nTxt: '৩ গুণ', ans: '$4\\text{ cm}$', w: ['$2\\text{ cm}$', '$4\\sqrt{2}\\text{ cm}$', '$2\\sqrt{3}\\text{ cm}$'], s: '$x = \\frac{8}{\\sqrt{3+1}} = \\frac{8}{2} = 4\\text{ cm}$' },
          { A: 10, n: 1, nTxt: 'সমান', ans: '$5\\sqrt{2}\\text{ cm}$', w: ['$5\\text{ cm}$', '$5\\sqrt{3}\\text{ cm}$', '$2.5\\text{ cm}$'], s: '$x = \\frac{10}{\\sqrt{1+1}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}\\text{ cm}$' },
          { A: 9, n: 8, nTxt: '৮ গুণ', ans: '$3\\text{ cm}$', w: ['$1\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$4.5\\text{ cm}$'], s: '$x = \\frac{9}{\\sqrt{8+1}} = \\frac{9}{3} = 3\\text{ cm}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'ek-n-ep-displacement',
          'গতিশক্তি = n × বিভবশক্তি হলে সরণ',
          stage,
          rng,
          1,
          `$${c.A}\\text{ cm}$ বিস্তারের সরল ছন্দিত স্পন্দনে সাম্যাবস্থা থেকে কত দূরত্বে কণার গতিশক্তি বিভবশক্তির ${c.nTxt} হবে?`,
          c.ans,
          c.w,
          '$E_k = n E_p \\implies x = \\frac{A}{\\sqrt{n+1}}$',
          '$E = E_k + E_p = (n+1)E_p$ থেকে সরাসরি $x = A/\\sqrt{n+1}$ পাওয়া যায়।',
          [c.s]
        );
      },
    },
    {
      id: 'ep-fraction-total',
      label: 'বিভবশক্তি মোট শক্তির ভগ্নাংশ হলে সরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { frac: 'এক-চতুর্থাংশ ($\\frac{1}{4}$)', ans: '$\\frac{A}{2}$', w: ['$\\frac{A}{4}$', '$\\frac{A}{\\sqrt{2}}$', '$\\frac{A}{3}$'], s: '$\\frac{x^2}{A^2} = \\frac{1}{4} \\Rightarrow x = \\frac{A}{2}$' },
          { frac: 'অর্ধেক ($\\frac{1}{2}$)', ans: '$\\frac{A}{\\sqrt{2}}$', w: ['$\\frac{A}{2}$', '$\\frac{A}{4}$', '$\\frac{\\sqrt{3}}{2}A$'], s: '$\\frac{x^2}{A^2} = \\frac{1}{2} \\Rightarrow x = \\frac{A}{\\sqrt{2}}$' },
          { frac: 'এক-নবমাংশ ($\\frac{1}{9}$)', ans: '$\\frac{A}{3}$', w: ['$\\frac{A}{9}$', '$\\frac{A}{\\sqrt{3}}$', '$\\frac{2A}{3}$'], s: '$\\frac{x^2}{A^2} = \\frac{1}{9} \\Rightarrow x = \\frac{A}{3}$' },
          { frac: 'তিন-চতুর্থাংশ ($\\frac{3}{4}$)', ans: '$\\frac{\\sqrt{3}}{2}A$', w: ['$\\frac{3}{4}A$', '$\\frac{A}{2}$', '$\\frac{A}{\\sqrt{3}}$'], s: '$\\frac{x^2}{A^2} = \\frac{3}{4} \\Rightarrow x = \\frac{\\sqrt{3}}{2}A$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'ep-fraction-total',
          'বিভবশক্তি মোট শক্তির ভগ্নাংশ হলে সরণ',
          stage,
          rng,
          1,
          `$A$ বিস্তারে সরল ছন্দিত স্পন্দনে চলমান কণার কোন সরণে বিভবশক্তি মোট শক্তির ${c.frac} হবে?`,
          c.ans,
          c.w,
          '$\\frac{E_p}{E} = \\frac{x^2}{A^2}$',
          'বিভবশক্তি ও মোট শক্তির অনুপাত $(x/A)^2$-এর সমান।',
          [c.s]
        );
      },
    },
    {
      id: 'spring-potential-energy',
      label: 'স্প্রিংয়ের সঞ্চিত বিভবশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 2, x: '0.1', ans: '$0.01\\text{ J}$', w: ['$0.001\\text{ J}$', '$0.02\\text{ J}$', '$0.1\\text{ J}$'] },
          { k: 200, x: '0.1', ans: '$1\\text{ J}$', w: ['$2\\text{ J}$', '$0.5\\text{ J}$', '$10\\text{ J}$'] },
          { k: 100, x: '0.2', ans: '$2\\text{ J}$', w: ['$4\\text{ J}$', '$1\\text{ J}$', '$20\\text{ J}$'] },
          { k: 50, x: '0.2', ans: '$1\\text{ J}$', w: ['$2\\text{ J}$', '$0.5\\text{ J}$', '$5\\text{ J}$'] },
          { k: 400, x: '0.05', ans: '$0.5\\text{ J}$', w: ['$1\\text{ J}$', '$0.25\\text{ J}$', '$2\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'spring-potential-energy',
          'স্প্রিংয়ের সঞ্চিত বিভবশক্তি',
          stage,
          rng,
          0,
          `$${c.k}\\text{ Nm}^{-1}$ স্প্রিং ধ্রুবকের একটি স্প্রিংকে শিথিল অবস্থা থেকে $${c.x}\\text{ m}$ সংকুচিত করলে সঞ্চিত শক্তি কত?`,
          c.ans,
          c.w,
          '$E_p = \\frac{1}{2}kx^2$',
          'সংকোচন বা প্রসারণে স্প্রিংয়ে সঞ্চিত স্থিতিশক্তি $\\frac{1}{2}kx^2$।',
          [`$E_p = \\frac{1}{2} \\times ${c.k} \\times (${c.x})^2 = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'total-energy-scaling',
      label: 'বিস্তার বা কম্পাঙ্ক বদলালে মোট শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { desc: 'কম্পাঙ্ক অপরিবর্তিত রেখে বিস্তার দ্বিগুণ করলে', ans: '$4E$', w: ['$2E$', '$E$', '$\\frac{E}{2}$'], s: '$E \\propto A^2 \\Rightarrow E_2 = 2^2 E = 4E$' },
          { desc: 'কম্পাঙ্ক অপরিবর্তিত রেখে বিস্তার ৩ গুণ করলে', ans: '$9E$', w: ['$3E$', '$6E$', '$\\frac{E}{3}$'], s: '$E \\propto A^2 \\Rightarrow E_2 = 3^2 E = 9E$' },
          { desc: 'কম্পাঙ্ক অপরিবর্তিত রেখে বিস্তার অর্ধেক করলে', ans: '$\\frac{E}{4}$', w: ['$\\frac{E}{2}$', '$2E$', '$4E$'], s: '$E \\propto A^2 \\Rightarrow E_2 = (\\frac{1}{2})^2 E = \\frac{E}{4}$' },
          { desc: 'বিস্তার অপরিবর্তিত রেখে কম্পাঙ্ক দ্বিগুণ করলে', ans: '$4E$', w: ['$2E$', '$E$', '$8E$'], s: '$E = 2\\pi^2 m f^2 A^2 \\propto f^2 \\Rightarrow E_2 = 4E$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'total-energy-scaling',
          'বিস্তার বা কম্পাঙ্ক বদলালে মোট শক্তি',
          stage,
          rng,
          0,
          `সরল ছন্দিত গতিতে চলমান একটি বস্তুর মোট শক্তি $E$। ${c.desc} নতুন মোট শক্তি কত হবে?`,
          c.ans,
          c.w,
          '$E = \\frac{1}{2}kA^2 = 2\\pi^2 m f^2 A^2$',
          'মোট শক্তি বিস্তার ও কম্পাঙ্ক উভয়ের বর্গের সমানুপাতিক।',
          [c.s]
        );
      },
    },
    {
      id: 'ep-at-time-t',
      label: 'সমীকরণ থেকে নির্দিষ্ট সময়ে বিভবশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { A: 2, w: 3, k: 30, t: '\\frac{\\pi}{9}', x: '\\sqrt{3}', ans: '$45\\text{ J}$', wOpts: ['$30\\text{ J}$', '$60\\text{ J}$', '$90\\text{ J}$'] },
          { A: 2, w: 3, k: 40, t: '\\frac{\\pi}{18}', x: '1', ans: '$20\\text{ J}$', wOpts: ['$40\\text{ J}$', '$10\\text{ J}$', '$80\\text{ J}$'] },
          { A: 4, w: 2, k: 20, t: '\\frac{\\pi}{12}', x: '2', ans: '$40\\text{ J}$', wOpts: ['$80\\text{ J}$', '$20\\text{ J}$', '$160\\text{ J}$'] },
          { A: 2, w: 4, k: 50, t: '\\frac{\\pi}{8}', x: '2', ans: '$100\\text{ J}$', wOpts: ['$50\\text{ J}$', '$25\\text{ J}$', '$200\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'ep-at-time-t',
          'সমীকরণ থেকে নির্দিষ্ট সময়ে বিভবশক্তি',
          stage,
          rng,
          0,
          `একটি কণার সরণ $x = ${c.A}\\sin(${c.w}t)$ এবং স্প্রিং ধ্রুবক $k = ${c.k}\\text{ Nm}^{-1}$। $t = ${c.t}$ সময়ে বিভবশক্তি কত?`,
          c.ans,
          c.wOpts,
          '$E_p = \\frac{1}{2}kx^2$',
          'প্রথমে $t$-এর মান বসিয়ে সরণ $x$ বের করে $\\frac{1}{2}kx^2$-এ বসাও।',
          [
            `$t = ${c.t}$ সময়ে $x = ${c.x}$`,
            `$E_p = \\frac{1}{2} \\times ${c.k} \\times (${c.x})^2 = ${c.ans.slice(1, -1)}$`,
          ]
        );
      },
    },
    {
      id: 'pendulum-bottom-ke',
      label: 'অর্ধবৃত্তে দোলকের সর্বনিম্ন বিন্দুতে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 1, m: 0.1, ans: '$0.98\\text{ J}$', w: ['$0.49\\text{ J}$', '$0.098\\text{ J}$', '$9.8\\text{ J}$'] },
          { L: 2, m: 0.1, ans: '$1.96\\text{ J}$', w: ['$0.98\\text{ J}$', '$3.92\\text{ J}$', '$0.49\\text{ J}$'] },
          { L: 1, m: 0.2, ans: '$1.96\\text{ J}$', w: ['$0.98\\text{ J}$', '$0.196\\text{ J}$', '$3.92\\text{ J}$'] },
          { L: 0.5, m: 0.2, ans: '$0.98\\text{ J}$', w: ['$1.96\\text{ J}$', '$0.49\\text{ J}$', '$0.098\\text{ J}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          59,
          'pendulum-bottom-ke',
          'অর্ধবৃত্তে দোলকের সর্বনিম্ন বিন্দুতে গতিশক্তি',
          stage,
          rng,
          0,
          `$${c.L}\\text{ m}$ দৈর্ঘ্যের একটি সরল দোলক অর্ধবৃত্তে দোলে। ববের ভর $${c.m}\\text{ kg}$ হলে সর্বনিম্ন অবস্থানে গতিশক্তি কত?`,
          c.ans,
          c.w,
          '$E_{k,\\max} = mgL$',
          'অর্ধবৃত্তে দুললে সর্বোচ্চ বিন্দুতে উচ্চতা $h = L$, যা সর্বনিম্ন বিন্দুতে সম্পূর্ণ গতিশক্তি হয়।',
          [`$E_{k,\\max} = ${c.m} \\times 9.8 \\times ${c.L} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 60 SMART: সরল দোলকের দোলনকাল, দৈর্ঘ্য–অনুপাত ও সূত্রাবলি (6 patterns)
  // =========================================================================
  60: [
    {
      id: 'pendulum-length-factor',
      label: 'দৈর্ঘ্য পরিবর্তন হলে দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { Lf: 'দ্বিগুণ', ans: '$\\sqrt{2}\\,T$', w: ['$2T$', '$\\frac{T}{2}$', '$\\frac{T}{\\sqrt{2}}$'], s: '$T_2 = \\sqrt{2}\\,T$' },
          { Lf: '৪ গুণ', ans: '$2T$', w: ['$4T$', '$\\sqrt{2}\\,T$', '$\\frac{T}{2}$'], s: '$T_2 = \\sqrt{4}\\,T = 2T$' },
          { Lf: '৯ গুণ', ans: '$3T$', w: ['$9T$', '$\\frac{T}{3}$', '$\\sqrt{3}\\,T$'], s: '$T_2 = \\sqrt{9}\\,T = 3T$' },
          { Lf: 'এক-চতুর্থাংশ', ans: '$\\frac{T}{2}$', w: ['$\\frac{T}{4}$', '$2T$', '$4T$'], s: '$T_2 = \\sqrt{\\frac{1}{4}}\\,T = \\frac{T}{2}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'pendulum-length-factor',
          'দৈর্ঘ্য পরিবর্তন হলে দোলনকাল',
          stage,
          rng,
          1,
          `একটি সরল দোলকের দোলনকাল $T$। দোলকটির কার্যকর দৈর্ঘ্য ${c.Lf} করা হলে পরিবর্তিত দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          '$T \\propto \\sqrt{L}$',
          'একই স্থানে $g$ ধ্রুব থাকায় দোলনকাল দৈর্ঘ্যের বর্গমূলের সমানুপাতিক।',
          [c.s]
        );
      },
    },
    {
      id: 'pendulum-period-to-length',
      label: 'দোলনকাল n গুণ করতে দৈর্ঘ্য কতগুণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { tf: 'দ্বিগুণ', ans: '$4$ গুণ', w: ['$2$ গুণ', '$\\frac{1}{2}$ গুণ', '$\\frac{1}{4}$ গুণ'], s: '$L_2/L_1 = 2^2 = 4$' },
          { tf: 'তিনগুণ', ans: '$9$ গুণ', w: ['$3$ গুণ', '$\\frac{1}{9}$ গুণ', '$\\frac{1}{3}$ গুণ'], s: '$L_2/L_1 = 3^2 = 9$' },
          { tf: 'চারগুণ', ans: '$16$ গুণ', w: ['$4$ গুণ', '$8$ গুণ', '$2$ গুণ'], s: '$L_2/L_1 = 4^2 = 16$' },
          { tf: 'অর্ধেক', ans: '$\\frac{1}{4}$ গুণ', w: ['$\\frac{1}{2}$ গুণ', '$2$ গুণ', '$4$ গুণ'], s: '$L_2/L_1 = (\\frac{1}{2})^2 = \\frac{1}{4}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'pendulum-period-to-length',
          'দোলনকাল n গুণ করতে দৈর্ঘ্য কতগুণ',
          stage,
          rng,
          1,
          `একটি সরল দোলকের দোলনকাল ${c.tf} করতে হলে এর কার্যকর দৈর্ঘ্য কতগুণ করতে হবে?`,
          c.ans,
          c.w,
          '$L \\propto T^2$',
          'দোলনকাল $n$ গুণ করতে দৈর্ঘ্য $n^2$ গুণ করতে হয়।',
          [c.s]
        );
      },
    },
    {
      id: 'pendulum-percent-change',
      label: 'দোলনকাল শতকরা পরিবর্তনে দৈর্ঘ্য পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: '50\\%', dir: 'বাড়াতে', ans: '$125\\%$', w: ['$100\\%$', '$25\\%$', '$50\\%$'], s: '$T_2 = 1.5T_1 \\Rightarrow L_2 = 2.25L_1 \\Rightarrow \\Delta L = 125\\%$' },
          { p: '100\\%', dir: 'বাড়াতে', ans: '$300\\%$', w: ['$200\\%$', '$100\\%$', '$400\\%$'], s: '$T_2 = 2T_1 \\Rightarrow L_2 = 4L_1 \\Rightarrow \\Delta L = 300\\%$' },
          { p: '10\\%', dir: 'বাড়াতে', ans: '$21\\%$', w: ['$20\\%$', '$10\\%$', '$11\\%$'], s: '$T_2 = 1.1T_1 \\Rightarrow L_2 = 1.21L_1 \\Rightarrow \\Delta L = 21\\%$' },
          { p: '20\\%', dir: 'বাড়াতে', ans: '$44\\%$', w: ['$40\\%$', '$20\\%$', '$24\\%$'], s: '$T_2 = 1.2T_1 \\Rightarrow L_2 = 1.44L_1 \\Rightarrow \\Delta L = 44\\%$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'pendulum-percent-change',
          'দোলনকাল শতকরা পরিবর্তনে দৈর্ঘ্য পরিবর্তন',
          stage,
          rng,
          1,
          `একটি সরল দোলকের দোলনকাল $${c.p}$ ${c.dir} এর কার্যকর দৈর্ঘ্য শতকরা কত বাড়াতে হবে?`,
          c.ans,
          c.w,
          '$\\frac{L_2}{L_1} = \\left(\\frac{T_2}{T_1}\\right)^2$',
          'নতুন দোলনকালের অনুপাত বর্গ করে $1$ বিয়োগ করলেই শতকরা বৃদ্ধি পাওয়া যায়।',
          [c.s]
        );
      },
    },
    {
      id: 'two-pendulum-ratio',
      label: 'দুটি দোলকের অনুপাত ও মান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'দুটি সরল দোলকের দোলনকালের অনুপাত $1:2$ হলে কার্যকর দৈর্ঘ্যের অনুপাত কত?',
            ans: '$1:4$',
            w: ['$1:2$', '$2:1$', '$1:\\sqrt{2}$'],
            s: '$L_1:L_2 = T_1^2:T_2^2 = 1^2:2^2 = 1:4$',
          },
          {
            p: 'দুটি সরল দোলকের দোলনকালের অনুপাত $2:3$ হলে কার্যকর দৈর্ঘ্যের অনুপাত কত?',
            ans: '$4:9$',
            w: ['$2:3$', '$9:4$', '$3:2$'],
            s: '$L_1:L_2 = 2^2:3^2 = 4:9$',
          },
          {
            p: 'দোলক $A$-এর দৈর্ঘ্য $B$-এর $4$ গুণ। $B$-এর দোলনকাল $2.5\\text{ s}$ হলে $A$-এর দোলনকাল কত?',
            ans: '$5\\text{ s}$',
            w: ['$10\\text{ s}$', '$1.25\\text{ s}$', '$15\\text{ s}$'],
            s: '$T_A = \\sqrt{4} \\times 2.5 = 5\\text{ s}$',
          },
          {
            p: 'দোলক $x$-এর দৈর্ঘ্য $y$-এর $3$ গুণ। $y$-এর দোলনকাল $\\frac{1}{3}\\text{ s}$ হলে $x$-এর দোলনকাল কত?',
            ans: '$\\frac{1}{\\sqrt{3}}\\text{ s}$',
            w: ['$\\sqrt{3}\\text{ s}$', '$1\\text{ s}$', '$\\frac{\\sqrt{3}}{2}\\text{ s}$'],
            s: '$T_x = \\sqrt{3} \\times \\frac{1}{3} = \\frac{1}{\\sqrt{3}}\\text{ s}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'two-pendulum-ratio',
          'দুটি দোলকের অনুপাত ও মান নির্ণয়',
          stage,
          rng,
          1,
          c.p,
          c.ans,
          c.w,
          '$\\frac{T_1}{T_2} = \\sqrt{\\frac{L_1}{L_2}}$',
          'দুটি দোলকের তুলনায় $2\\pi$ ও $g$ কাটাকাটি হয়ে যায়।',
          [c.s]
        );
      },
    },
    {
      id: 'pendulum-invariance-trap',
      label: 'ভর, বিস্তার ও g-এর অনির্ভরশীলতা ট্র্যাপ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'নির্দিষ্ট দৈর্ঘ্যের একটি সরল দোলকের ববের ভর $5$ গুণ কমালে পর্যায়কাল কেমন হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['$5$ গুণ কমবে', '$5$ গুণ বাড়বে', '$\\sqrt{5}$ গুণ কমবে'],
            s: 'দোলনকাল $T = 2\\pi\\sqrt{L/g}$ ববের ভরের ওপর নির্ভর করে না।',
          },
          {
            p: 'একটি সরল দোলকের (অল্প) বিস্তার দ্বিগুণ করা হলে পর্যায়কাল কেমন হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['দ্বিগুণ হবে', 'অর্ধেক হবে', 'চারগুণ হবে'],
            s: 'অল্প কৌণিক বিস্তারে পর্যায়কাল বিস্তারের ওপর নির্ভরশীল নয়।',
          },
          {
            p: 'একটি সরল দোলকের দৈর্ঘ্য $4$ গুণ বৃদ্ধি করলে ঐ স্থানে অভিকর্ষজ ত্বরণ $g$-এর মান কতগুণ হবে?',
            ans: 'কোনো পরিবর্তন হবে না',
            w: ['$2$ গুণ', '$4$ গুণ', '$\\frac{1}{2}$ গুণ'],
            s: 'অভিকর্ষজ ত্বরণ $g$ স্থানের ধর্ম — দোলকের দৈর্ঘ্য বদলালে $g$ বদলায় না।',
          },
          {
            p: 'সরল দোলকের চতুর্থ সূত্রটি কী নামে পরিচিত?',
            ans: 'ভরের সূত্র',
            w: ['দৈর্ঘ্যের সূত্র', 'ত্বরণের সূত্র', 'সমকাল সূত্র'],
            s: '১ম সমকাল, ২য় দৈর্ঘ্য, ৩য় ত্বরণ, ৪র্থ ভরের সূত্র।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'pendulum-invariance-trap',
          'ভর, বিস্তার ও g-এর অনির্ভরশীলতা ট্র্যাপ',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$T = 2\\pi\\sqrt{\\frac{L}{g}}$',
          'সরল দোলকের চারটি সূত্র মনে রাখলেই এই ট্র্যাপগুলো ১ সেকেন্ডে ধরা যায়।',
          [c.s]
        );
      },
    },
    {
      id: 'pendulum-g-and-swing',
      label: 'g-এর সমীকরণ ও দোলনার দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'সরল দোলকের সূত্র থেকে অভিকর্ষজ ত্বরণ $g$-এর সঠিক সমীকরণ কোনটি?',
            ans: '$g = 4\\pi^2\\frac{L}{T^2}$',
            w: ['$g = 4\\pi\\frac{L}{T^2}$', '$g = 4\\pi^2\\frac{L}{T}$', '$g = 2\\pi^2\\frac{L}{T^2}$'],
            s: '$T = 2\\pi\\sqrt{L/g} \\Rightarrow T^2 = 4\\pi^2 L/g \\Rightarrow g = 4\\pi^2\\frac{L}{T^2}$',
          },
          {
            p: '$15\\text{ kg}$ ভরের এক শিশু $4\\text{ m}$ দৈর্ঘ্যের দোলনায় দুলছে ($g \\approx \\pi^2\\text{ ms}^{-2}$)। দোলনকাল প্রায় কত?',
            ans: '$4\\text{ s}$',
            w: ['$2\\text{ s}$', '$8\\text{ s}$', '$6\\text{ s}$'],
            s: '$T = 2\\pi\\sqrt{\\frac{4}{\\pi^2}} = 2 \\times 2 = 4\\text{ s}$',
          },
          {
            p: '$0.2\\text{ m}$ দৈর্ঘ্যের একটি সরল দোলকের দোলনকাল $0.9\\text{ s}$। দোলনকাল $1.8\\text{ s}$ করতে দৈর্ঘ্য কত লাগবে?',
            ans: '$0.8\\text{ m}$',
            w: ['$0.4\\text{ m}$', '$0.1\\text{ m}$', '$1.6\\text{ m}$'],
            s: '$T$ দ্বিগুণ হলে $L_2 = 4L_1 = 4 \\times 0.2 = 0.8\\text{ m}$',
          },
          {
            p: '$9\\text{ m}$ দৈর্ঘ্যের একটি সরল দোলকের দোলনকাল প্রায় কত? ($g \\approx \\pi^2\\text{ ms}^{-2}$)',
            ans: '$6\\text{ s}$',
            w: ['$3\\text{ s}$', '$9\\text{ s}$', '$18\\text{ s}$'],
            s: '$T \\approx 2\\sqrt{L} = 2\\sqrt{9} = 6\\text{ s}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          60,
          'pendulum-g-and-swing',
          'g-এর সমীকরণ ও দোলনার দোলনকাল',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$T = 2\\pi\\sqrt{\\frac{L}{g}} \\approx 2\\sqrt{L}$',
          '$\\pi^2 \\approx 9.87 \\approx g$ হওয়ায় $T \\approx 2\\sqrt{L}$ শর্টকাট খুব দ্রুত কাজ করে।',
          [c.s]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 61 SMART: সেকেন্ড দোলক, কৌণিক বিস্তার ও গ্রহে দোলনকাল (6 patterns)
  // =========================================================================
  61: [
    {
      id: 'seconds-pendulum-length',
      label: 'সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য ও সূত্র',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'কোনো স্থানে $g$ হলে সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য $L$-এর সমীকরণ কোনটি?',
            ans: '$L = \\frac{g}{\\pi^2}$',
            w: ['$L = \\frac{g^2}{\\pi^2}$', '$L = \\pi^2 g$', '$L = \\frac{\\pi^2}{g}$'],
            s: '$T = 2 \\Rightarrow 4 = 4\\pi^2\\frac{L}{g} \\Rightarrow L = \\frac{g}{\\pi^2}$',
          },
          {
            p: '$g = 9.8\\text{ ms}^{-2}$ স্থানে একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত?',
            ans: '$99.3\\text{ cm}$',
            w: ['$99.3\\text{ m}$', '$9.93\\text{ m}$', '$9.93\\text{ cm}$'],
            s: '$L = \\frac{9.8}{\\pi^2} \\approx 0.993\\text{ m} = 99.3\\text{ cm}$',
          },
          {
            p: 'সেকেন্ড দোলকের কম্পাঙ্ক কত?',
            ans: '$0.5\\text{ Hz}$',
            w: ['$1\\text{ Hz}$', '$2\\text{ Hz}$', '$0.25\\text{ Hz}$'],
            s: '$T = 2\\text{ s} \\Rightarrow f = \\frac{1}{T} = 0.5\\text{ Hz}$',
          },
          {
            p: 'কোনো গ্রহে অভিকর্ষজ ত্বরণ $g = 2\\pi^2\\text{ ms}^{-2}$ হলে সেখানে সেকেন্ড দোলকের দৈর্ঘ্য কত?',
            ans: '$2\\text{ m}$',
            w: ['$1\\text{ m}$', '$0.5\\text{ m}$', '$4\\text{ m}$'],
            s: '$L = \\frac{g}{\\pi^2} = \\frac{2\\pi^2}{\\pi^2} = 2\\text{ m}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'seconds-pendulum-length',
          'সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য ও সূত্র',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$T = 2\\text{ s} \\implies L = \\frac{g}{\\pi^2}$',
          'সেকেন্ড দোলকের দোলনকাল সর্বদা $2\\text{ s}$।',
          [c.s]
        );
      },
    },
    {
      id: 'seconds-pendulum-scaled-length',
      label: 'সেকেন্ড দোলকের দৈর্ঘ্য k গুণ করলে দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: '1.96', rt: '1.4', ans: '$2.8\\text{ s}$', w: ['$3.4\\text{ s}$', '$3.92\\text{ s}$', '$1.4\\text{ s}$'] },
          { k: '2.25', rt: '1.5', ans: '$3\\text{ s}$', w: ['$1.5\\text{ s}$', '$4.5\\text{ s}$', '$6\\text{ s}$'] },
          { k: '4', rt: '2', ans: '$4\\text{ s}$', w: ['$2\\text{ s}$', '$8\\text{ s}$', '$6\\text{ s}$'] },
          { k: '1.44', rt: '1.2', ans: '$2.4\\text{ s}$', w: ['$1.2\\text{ s}$', '$2.88\\text{ s}$', '$3.6\\text{ s}$'] },
          { k: '0.25', rt: '0.5', ans: '$1\\text{ s}$', w: ['$0.5\\text{ s}$', '$4\\text{ s}$', '$1.5\\text{ s}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'seconds-pendulum-scaled-length',
          'সেকেন্ড দোলকের দৈর্ঘ্য k গুণ করলে দোলনকাল',
          stage,
          rng,
          2,
          `কোনো সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য $${c.k}$ গুণ করলে এর নতুন দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          "$T' = 2\\sqrt{k}$",
          'সেকেন্ড দোলকের আদি দোলনকাল $2\\text{ s}$, তাই $k$-এর বর্গমূলকে $2$ দিয়ে গুণ করো।',
          [`$T' = 2\\sqrt{${c.k}} = 2 \\times ${c.rt} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'angular-amp-60-vmax',
      label: '৬০° কৌণিক বিস্তারে সর্বোচ্চ বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: '4\\text{ m}', g: '10', ans: '$\\sqrt{40}\\text{ ms}^{-1}$', w: ['$40\\text{ ms}^{-1}$', '$\\sqrt{20}\\text{ ms}^{-1}$', '$\\sqrt{80}\\text{ ms}^{-1}$'], s: '$v_{\\max} = \\sqrt{gL} = \\sqrt{10 \\times 4} = \\sqrt{40}\\text{ ms}^{-1}$' },
          { L: '2.5\\text{ m}', g: '10', ans: '$5\\text{ ms}^{-1}$', w: ['$2.5\\text{ ms}^{-1}$', '$10\\text{ ms}^{-1}$', '$25\\text{ ms}^{-1}$'], s: '$v_{\\max} = \\sqrt{10 \\times 2.5} = \\sqrt{25} = 5\\text{ ms}^{-1}$' },
          { L: '1.6\\text{ m}', g: '10', ans: '$4\\text{ ms}^{-1}$', w: ['$2\\text{ ms}^{-1}$', '$8\\text{ ms}^{-1}$', '$16\\text{ ms}^{-1}$'], s: '$v_{\\max} = \\sqrt{10 \\times 1.6} = \\sqrt{16} = 4\\text{ ms}^{-1}$' },
          { L: '0.9\\text{ m}', g: '10', ans: '$3\\text{ ms}^{-1}$', w: ['$9\\text{ ms}^{-1}$', '$1.5\\text{ ms}^{-1}$', '$6\\text{ ms}^{-1}$'], s: '$v_{\\max} = \\sqrt{10 \\times 0.9} = 3\\text{ ms}^{-1}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'angular-amp-60-vmax',
          '৬০° কৌণিক বিস্তারে সর্বোচ্চ বেগ',
          stage,
          rng,
          1,
          `$${c.L}$ কার্যকর দৈর্ঘ্যের একটি সরল দোলকের কৌণিক বিস্তার $60^\\circ$ হলে ববের সর্বোচ্চ বেগ কত? ($g = ${c.g}\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$v_{\\max} = \\sqrt{2gL(1 - \\cos 60^\\circ)} = \\sqrt{gL}$',
          '$1 - \\cos 60^\\circ = \\frac{1}{2}$ হওয়ায় $2$ কাটাকাটি হয়ে $v_{\\max} = \\sqrt{gL}$ থাকে।',
          [c.s]
        );
      },
    },
    {
      id: 'angular-amp-60-length',
      label: 'সর্বোচ্চ বেগ ও ৬০° বিস্তার থেকে দৈর্ঘ্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: 5, g: '9.8', ans: '$2.55\\text{ m}$', w: ['$5.10\\text{ m}$', '$1.28\\text{ m}$', '$3.05\\text{ m}$'], s: '$L = \\frac{v_{\\max}^2}{g} = \\frac{25}{9.8} \\approx 2.55\\text{ m}$' },
          { v: 6, g: '10', ans: '$3.6\\text{ m}$', w: ['$1.8\\text{ m}$', '$7.2\\text{ m}$', '$0.6\\text{ m}$'], s: '$L = \\frac{v_{\\max}^2}{g} = \\frac{36}{10} = 3.6\\text{ m}$' },
          { v: 7, g: '9.8', ans: '$5\\text{ m}$', w: ['$2.5\\text{ m}$', '$10\\text{ m}$', '$4\\text{ m}$'], s: '$L = \\frac{49}{9.8} = 5\\text{ m}$' },
          { v: 4, g: '10', ans: '$1.6\\text{ m}$', w: ['$0.8\\text{ m}$', '$3.2\\text{ m}$', '$4\\text{ m}$'], s: '$L = \\frac{16}{10} = 1.6\\text{ m}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'angular-amp-60-length',
          'সর্বোচ্চ বেগ ও ৬০° বিস্তার থেকে দৈর্ঘ্য',
          stage,
          rng,
          1,
          `একটি সরল দোলকের সর্বোচ্চ বেগ $${c.v}\\text{ ms}^{-1}$ এবং কৌণিক বিস্তার $60^\\circ$ হলে কার্যকর দৈর্ঘ্য কত? ($g = ${c.g}\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$L = \\frac{v_{\\max}^2}{2g(1 - \\cos 60^\\circ)} = \\frac{v_{\\max}^2}{g}$',
          '$\\theta = 60^\\circ$-এ $v_{\\max}^2 = gL$ সরাসরি ব্যবহার করো।',
          [c.s]
        );
      },
    },
    {
      id: 'planet-period-g-ratio',
      label: 'অন্য গ্রহে সেকেন্ড দোলকের দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { gDesc: 'পৃথিবীর $\\frac{1}{4}$ গুণ', ans: '$4\\text{ s}$', w: ['$1\\text{ s}$', '$8\\text{ s}$', '$2\\text{ s}$'], s: '$T_p = 2\\sqrt{4} = 4\\text{ s}$' },
          { gDesc: 'পৃথিবীর $\\frac{1}{9}$ গুণ', ans: '$6\\text{ s}$', w: ['$18\\text{ s}$', '$\\frac{2}{3}\\text{ s}$', '$3\\text{ s}$'], s: '$T_p = 2\\sqrt{9} = 6\\text{ s}$' },
          { gDesc: 'পৃথিবীর $4$ গুণ', ans: '$1\\text{ s}$', w: ['$4\\text{ s}$', '$0.5\\text{ s}$', '$2\\text{ s}$'], s: '$T_p = 2\\sqrt{\\frac{1}{4}} = 1\\text{ s}$' },
          { gDesc: 'পৃথিবীর $\\frac{1}{6}$ গুণ (চাঁদে)', ans: '$2\\sqrt{6}\\text{ s}$', w: ['$12\\text{ s}$', '$\\frac{2}{\\sqrt{6}}\\text{ s}$', '$\\sqrt{6}\\text{ s}$'], s: '$T_{\\text{moon}} = 2\\sqrt{6}\\text{ s}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'planet-period-g-ratio',
          'অন্য গ্রহে সেকেন্ড দোলকের দোলনকাল',
          stage,
          rng,
          2,
          `কোনো গ্রহের পৃষ্ঠে অভিকর্ষজ ত্বরণ ${c.gDesc}। ঐ গ্রহে একটি সেকেন্ড দোলকের দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          '$\\frac{T_p}{T_e} = \\sqrt{\\frac{g_e}{g_p}}$',
          'অভিকর্ষজ ত্বরণ কমলে দোলনকাল বর্গমূলের ব্যস্তানুপাতে বাড়ে।',
          [c.s]
        );
      },
    },
    {
      id: 'planet-mass-radius-period',
      label: 'গ্রহের ভর ও ব্যাসার্ধ থেকে দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { desc: 'ভর পৃথিবীর দ্বিগুণ ও ব্যাসার্ধও দ্বিগুণ', ans: '$2\\sqrt{2}\\text{ s}$', w: ['$2\\text{ s}$', '$4\\text{ s}$', '$\\sqrt{2}\\text{ s}$'], s: '$\\frac{g_p}{g_e} = \\frac{2}{2^2} = \\frac{1}{2} \\Rightarrow T_p = 2\\sqrt{2}\\text{ s}$' },
          { desc: 'ভর পৃথিবীর অর্ধেক ও ব্যাসার্ধও অর্ধেক', ans: '$\\sqrt{2}\\text{ s}$', w: ['$2\\sqrt{2}\\text{ s}$', '$4\\text{ s}$', '$1\\text{ s}$'], s: '$\\frac{g_p}{g_e} = \\frac{1/2}{(1/2)^2} = 2 \\Rightarrow T_p = \\frac{2}{\\sqrt{2}} = \\sqrt{2}\\text{ s}$' },
          { desc: 'ভর পৃথিবীর সমান ও ব্যাসার্ধ দ্বিগুণ', ans: '$4\\text{ s}$', w: ['$1\\text{ s}$', '$2\\sqrt{2}\\text{ s}$', '$8\\text{ s}$'], s: '$\\frac{g_p}{g_e} = \\frac{1}{4} \\Rightarrow T_p = 2\\sqrt{4} = 4\\text{ s}$' },
          { desc: 'ভর পৃথিবীর ৪ গুণ ও ব্যাসার্ধ দ্বিগুণ', ans: '$2\\text{ s}$', w: ['$4\\text{ s}$', '$1\\text{ s}$', '$2\\sqrt{2}\\text{ s}$'], s: '$\\frac{g_p}{g_e} = \\frac{4}{2^2} = 1 \\Rightarrow T_p = 2\\text{ s}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          61,
          'planet-mass-radius-period',
          'গ্রহের ভর ও ব্যাসার্ধ থেকে দোলনকাল',
          stage,
          rng,
          2,
          `একটি গ্রহের ${c.desc}। ঐ গ্রহে একটি সেকেন্ড দোলকের দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          '$T_p = T_e\\frac{R_p}{R_e}\\sqrt{\\frac{M_e}{M_p}}$',
          '$g = \\frac{GM}{R^2}$ থেকে $g_p/g_e$ বের করে $T_p = 2\\sqrt{g_e/g_p}$ বসাও।',
          [c.s]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 62 SMART: স্প্রিং দোলক ও স্প্রিং কাটা (6 patterns)
  // =========================================================================
  62: [
    {
      id: 'spring-cut-equal-n',
      label: 'স্প্রিং সমান n খণ্ডে কাটা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: '50', n: 3, ans: '$150\\text{ Nm}^{-1}$', w: ['$50\\text{ Nm}^{-1}$', '$100\\text{ Nm}^{-1}$', '$16.7\\text{ Nm}^{-1}$'] },
          { k: 'k', n: 4, ans: '$4k$', w: ['$k/4$', '$k/2$', '$2k$'] },
          { k: '20', n: 5, ans: '$100\\text{ Nm}^{-1}$', w: ['$4\\text{ Nm}^{-1}$', '$40\\text{ Nm}^{-1}$', '$80\\text{ Nm}^{-1}$'] },
          { k: '80', n: 2, ans: '$160\\text{ Nm}^{-1}$', w: ['$40\\text{ Nm}^{-1}$', '$80\\text{ Nm}^{-1}$', '$320\\text{ Nm}^{-1}$'] },
        ];
        const c = pick(cases, rng);
        const kTxt = c.k === 'k' ? '$k$' : `$${c.k}\\text{ Nm}^{-1}$`;
        return makeSmartQ(
          62,
          'spring-cut-equal-n',
          'স্প্রিং সমান n খণ্ডে কাটা',
          stage,
          rng,
          1,
          `${kTxt} স্প্রিং ধ্রুবকবিশিষ্ট একটি স্প্রিংকে সমান $${c.n}$ খণ্ডে কাটা হলো। প্রতিটি খণ্ডের স্প্রিং ধ্রুবক কত?`,
          c.ans,
          c.w,
          "$k' = nk$",
          'স্প্রিং ধ্রুবক দৈর্ঘ্যের ব্যস্তানুপাতিক ($kL = \\text{ধ্রুবক}$), তাই $n$ টুকরায় ধ্রুবক $n$ গুণ হয়।',
          [`$k' = ${c.n} \\times ${c.k} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'spring-extension-period',
      label: 'প্রসারণ থেকে স্প্রিংয়ের দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { e: '39.2\\text{ m}', ratio: 4, rt: 2, ans: '$4\\pi\\text{ s}$', w: ['$2\\pi\\text{ s}$', '$8\\pi\\text{ s}$', '$\\pi\\text{ s}$'] },
          { e: '9.8\\text{ m}', ratio: 1, rt: 1, ans: '$2\\pi\\text{ s}$', w: ['$\\pi\\text{ s}$', '$4\\pi\\text{ s}$', '$0.5\\pi\\text{ s}$'] },
          { e: '2.45\\text{ m}', ratio: 0.25, rt: 0.5, ans: '$\\pi\\text{ s}$', w: ['$2\\pi\\text{ s}$', '$0.5\\pi\\text{ s}$', '$4\\pi\\text{ s}$'] },
          { e: '0.1\\text{ m}', ratio: 0.01, rt: 0.1, ans: '$0.2\\pi\\text{ s}$', w: ['$2\\pi\\text{ s}$', '$0.1\\pi\\text{ s}$', '$0.4\\pi\\text{ s}$'] },
        ];
        const c = pick(cases, rng);
        const gVal = c.e === '0.1\\text{ m}' ? '10' : '9.8';
        return makeSmartQ(
          62,
          'spring-extension-period',
          'প্রসারণ থেকে স্প্রিংয়ের দোলনকাল',
          stage,
          rng,
          0,
          `একটি স্প্রিংয়ের প্রান্তে ভর ঝুলালে সেটি $${c.e}$ প্রসারিত হয়। একটু টেনে ছেড়ে দিলে দোলনকাল কত? ($g = ${gVal}\\text{ ms}^{-2}$)`,
          c.ans,
          c.w,
          '$T = 2\\pi\\sqrt{\\frac{e}{g}}$',
          'সাম্যাবস্থায় $ke = mg \\Rightarrow \\frac{m}{k} = \\frac{e}{g}$ হওয়ায় আলাদা ভর লাগে না।',
          [`$T = 2\\pi\\sqrt{\\frac{${c.e.split('\\')[0]}}{${gVal}}} = 2\\pi \\times ${c.rt} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'spring-mass-k-scaling',
      label: 'ভর বা বল ধ্রুবক বদলালে দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { desc: 'বস্তুর ভর $4m$ করা হলে', ans: '$2T$', w: ['$4T$', '$T$', '$\\frac{T}{2}$'], s: '$T \\propto \\sqrt{m} \\Rightarrow T_2 = \\sqrt{4}\\,T = 2T$' },
          { desc: 'বল ধ্রুবক $k$ দ্বিগুণ করা হলে', ans: '$\\frac{T}{\\sqrt{2}}$', w: ['$\\sqrt{2}\\,T$', '$2T$', '$\\frac{T}{2}$'], s: '$T \\propto \\frac{1}{\\sqrt{k}} \\Rightarrow T_2 = \\frac{T}{\\sqrt{2}}$' },
          { desc: 'বল ধ্রুবক $4k$ করা হলে', ans: '$\\frac{T}{2}$', w: ['$2T$', '$\\frac{T}{4}$', '$4T$'], s: '$T \\propto \\frac{1}{\\sqrt{k}} \\Rightarrow T_2 = \\frac{T}{\\sqrt{4}} = \\frac{T}{2}$' },
          { desc: 'স্পন্দনের বিস্তার দ্বিগুণ করা হলে', ans: '$T$', w: ['$2T$', '$\\frac{T}{2}$', '$4T$'], s: 'স্প্রিং দোলকের দোলনকাল বিস্তারের ওপর নির্ভর করে না।' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          62,
          'spring-mass-k-scaling',
          'ভর বা বল ধ্রুবক বদলালে দোলনকাল',
          stage,
          rng,
          0,
          `$k$ বল ধ্রুবকের স্প্রিংয়ে যুক্ত $m$ ভরের বস্তুর দোলনকাল $T$। ${c.desc} নতুন দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          '$T = 2\\pi\\sqrt{\\frac{m}{k}}$',
          '$T$ ভরের বর্গমূলের সমানুপাতিক ও বল ধ্রুবকের বর্গমূলের ব্যস্তানুপাতিক।',
          [c.s]
        );
      },
    },
    {
      id: 'spring-launch-compression',
      label: 'স্প্রিং সংকুচিত করে বল নিক্ষেপ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: '$k$ স্প্রিং ধ্রুবকের ভরহীন স্প্রিং দিয়ে $m$ ভরের বলকে $v$ বেগে নিক্ষেপ করতে কত সংকোচন $x$ দরকার?',
            ans: '$x = v\\sqrt{\\frac{m}{k}}$',
            w: ['$x = v\\sqrt{\\frac{k}{m}}$', '$x = v^2\\sqrt{\\frac{m}{k}}$', '$x = \\frac{vk}{m}$'],
            s: '$\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 \\Rightarrow x = v\\sqrt{\\frac{m}{k}}$',
          },
          {
            p: '$k = 100\\text{ Nm}^{-1}$ স্প্রিং দিয়ে $1\\text{ kg}$ ভরের বলকে $5\\text{ ms}^{-1}$ বেগ দিতে সংকোচন কত?',
            ans: '$0.5\\text{ m}$',
            w: ['$5\\text{ m}$', '$0.25\\text{ m}$', '$2\\text{ m}$'],
            s: '$x = 5\\sqrt{\\frac{1}{100}} = 5 \\times 0.1 = 0.5\\text{ m}$',
          },
          {
            p: '$k = 400\\text{ Nm}^{-1}$ স্প্রিংকে $0.1\\text{ m}$ সংকুচিত করে $1\\text{ kg}$ ভরের বল ছাড়লে বেগ কত?',
            ans: '$2\\text{ ms}^{-1}$',
            w: ['$4\\text{ ms}^{-1}$', '$20\\text{ ms}^{-1}$', '$0.5\\text{ ms}^{-1}$'],
            s: '$v = x\\sqrt{\\frac{k}{m}} = 0.1 \\times 20 = 2\\text{ ms}^{-1}$',
          },
          {
            p: '$k = 200\\text{ Nm}^{-1}$ স্প্রিং দিয়ে $2\\text{ kg}$ ভরের বলকে $4\\text{ ms}^{-1}$ বেগ দিতে সংকোচন কত?',
            ans: '$0.4\\text{ m}$',
            w: ['$0.2\\text{ m}$', '$0.8\\text{ m}$', '$4\\text{ m}$'],
            s: '$x = 4\\sqrt{\\frac{2}{200}} = 4 \\times 0.1 = 0.4\\text{ m}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          62,
          'spring-launch-compression',
          'স্প্রিং সংকুচিত করে বল নিক্ষেপ',
          stage,
          rng,
          1,
          c.p,
          c.ans,
          c.w,
          '$\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 \\implies x = v\\sqrt{\\frac{m}{k}}$',
          'স্প্রিংয়ের সঞ্চিত বিভবশক্তি সম্পূর্ণরূপে বলের গতিশক্তিতে রূপান্তরিত হয়।',
          [c.s]
        );
      },
    },
    {
      id: 'spring-cut-unequal-ratio',
      label: 'অসমান অনুপাতে স্প্রিং কাটা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { desc: 'একটির দৈর্ঘ্য অপরটির দ্বিগুণ ($1:2$)', ask: 'বড় টুকরার', ans: '$\\frac{3}{2}k$', w: ['$3k$', '$\\frac{k}{3}$', '$\\frac{2}{3}k$'], s: 'বড় অংশ $= \\frac{2L}{3} \\Rightarrow k_1 = \\frac{3}{2}k$' },
          { desc: 'একটির দৈর্ঘ্য অপরটির দ্বিগুণ ($1:2$)', ask: 'ছোট টুকরার', ans: '$3k$', w: ['$\\frac{3}{2}k$', '$\\frac{k}{3}$', '$2k$'], s: 'ছোট অংশ $= \\frac{L}{3} \\Rightarrow k_2 = 3k$' },
          { desc: 'দুই অংশের দৈর্ঘ্যের অনুপাত $1:3$', ask: 'ছোট টুকরার', ans: '$4k$', w: ['$\\frac{4}{3}k$', '$3k$', '$\\frac{k}{4}$'], s: 'ছোট অংশ $= \\frac{L}{4} \\Rightarrow k_1 = 4k$' },
          { desc: 'দুই অংশের দৈর্ঘ্যের অনুপাত $1:3$', ask: 'বড় টুকরার', ans: '$\\frac{4}{3}k$', w: ['$4k$', '$\\frac{3}{4}k$', '$3k$'], s: 'বড় অংশ $= \\frac{3L}{4} \\Rightarrow k_2 = \\frac{4}{3}k$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          62,
          'spring-cut-unequal-ratio',
          'অসমান অনুপাতে স্প্রিং কাটা',
          stage,
          rng,
          1,
          `$k$ স্প্রিং ধ্রুবকের একটি স্প্রিংকে এমনভাবে দুই ভাগে কাটা হলো যেন ${c.desc} হয়। ${c.ask} স্প্রিং ধ্রুবক কত?`,
          c.ans,
          c.w,
          "$k'L' = kL$",
          'মোট দৈর্ঘ্য $L$-এর যত ভগ্নাংশ হবে, স্প্রিং ধ্রুবক তার উল্টো গুণিতক হয়।',
          [c.s]
        );
      },
    },
    {
      id: 'spring-formula-and-omega',
      label: 'স্প্রিং দোলকের সূত্র ও কৌণিক কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'স্প্রিং দোলকের দোলনকালের সঠিক সমীকরণ কোনটি?',
            ans: '$T = 2\\pi\\sqrt{\\frac{m}{k}}$',
            w: ['$T = 2\\pi\\sqrt{\\frac{k}{m}}$', '$T = \\frac{1}{2\\pi}\\sqrt{\\frac{m}{k}}$', '$T = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$'],
            s: 'ভর উপরে ও স্প্রিং ধ্রুবক নিচে: $T = 2\\pi\\sqrt{m/k}$।',
          },
          {
            p: '$m = 2\\text{ kg}$ ও $k = 50\\text{ Nm}^{-1}$ বিশিষ্ট স্প্রিং দোলকের কৌণিক কম্পাঙ্ক কত?',
            ans: '$5\\text{ rad s}^{-1}$',
            w: ['$25\\text{ rad s}^{-1}$', '$10\\text{ rad s}^{-1}$', '$0.2\\text{ rad s}^{-1}$'],
            s: '$\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{50}{2}} = 5\\text{ rad s}^{-1}$',
          },
          {
            p: 'একটি স্প্রিংয়ের প্রান্তে $50\\text{ kg}$ ভর $2.28\\text{ s}$ পর্যায়কালে দুলছে। কৌণিক কম্পাঙ্ক কত?',
            ans: '$\\frac{\\pi}{1.14}\\text{ rad s}^{-1}$',
            w: ['$\\frac{\\pi}{2.28}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{50}\\text{ rad s}^{-1}$', '$2.28\\pi\\text{ rad s}^{-1}$'],
            s: '$\\omega = \\frac{2\\pi}{2.28} = \\frac{\\pi}{1.14}\\text{ rad s}^{-1}$',
          },
          {
            p: '$m = 1\\text{ kg}$ ও $k = 16\\pi^2\\text{ Nm}^{-1}$ হলে স্প্রিং দোলকের কম্পাঙ্ক কত?',
            ans: '$2\\text{ Hz}$',
            w: ['$4\\text{ Hz}$', '$0.5\\text{ Hz}$', '$8\\text{ Hz}$'],
            s: '$f = \\frac{1}{2\\pi}\\sqrt{\\frac{16\\pi^2}{1}} = \\frac{4\\pi}{2\\pi} = 2\\text{ Hz}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          62,
          'spring-formula-and-omega',
          'স্প্রিং দোলকের সূত্র ও কৌণিক কম্পাঙ্ক',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$\\omega = \\sqrt{\\frac{k}{m}} = \\frac{2\\pi}{T}, \\; T = 2\\pi\\sqrt{\\frac{m}{k}}$',
          'স্প্রিং দোলকের কৌণিক কম্পাঙ্ক সরাসরি $\\sqrt{k/m}$ অথবা $2\\pi/T$।',
          [c.s]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 63 SMART: দোলক ঘড়ি দ্রুত/ধীরে, লিফট–খনি ও পাহাড়ের উচ্চতা (6 patterns)
  // =========================================================================
  63: [
    {
      id: 'clock-lift-accel',
      label: 'ত্বরণযুক্ত লিফটে দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dir: 'উপরের দিকে $\\frac{g}{4}$ ত্বরণে উঠলে', ans: '$\\frac{2}{\\sqrt{5}}T$', w: ['$\\frac{\\sqrt{5}}{2}T$', '$\\frac{2}{\\sqrt{3}}T$', '$\\frac{4}{5}T$'], s: "$g' = g + \\frac{g}{4} = \\frac{5g}{4} \\Rightarrow T' = T\\sqrt{\\frac{4}{5}} = \\frac{2}{\\sqrt{5}}T$" },
          { dir: 'নিচের দিকে $\\frac{3g}{4}$ ত্বরণে নামলে', ans: '$2T$', w: ['$\\frac{T}{2}$', '$4T$', '$\\frac{2}{\\sqrt{3}}T$'], s: "$g' = g - \\frac{3g}{4} = \\frac{g}{4} \\Rightarrow T' = T\\sqrt{4} = 2T$" },
          { dir: 'উপরের দিকে $3g$ ত্বরণে উঠলে', ans: '$\\frac{T}{2}$', w: ['$2T$', '$\\frac{T}{4}$', '$\\frac{T}{\\sqrt{3}}$'], s: "$g' = g + 3g = 4g \\Rightarrow T' = T\\sqrt{\\frac{1}{4}} = \\frac{T}{2}$" },
          { dir: 'মুক্তভাবে নিচে পড়তে থাকলে ($a = g$)', ans: 'অসীম ($\\infty$)', w: ['$0$', '$T$', '$\\frac{T}{2}$'], s: "$g' = g - g = 0 \\Rightarrow T' = \\infty$" },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'clock-lift-accel',
          'ত্বরণযুক্ত লিফটে দোলনকাল',
          stage,
          rng,
          1,
          `স্থির লিফটে একটি সরল দোলকের দোলনকাল $T$। লিফটটি ${c.dir} নতুন দোলনকাল কত হবে?`,
          c.ans,
          c.w,
          "$T' = T\\sqrt{\\frac{g}{g \\pm a}}$",
          'লিফট উপরে উঠলে কার্যকর ত্বরণ $g+a$ এবং নিচে নামলে $g-a$ হয়।',
          [c.s]
        );
      },
    },
    {
      id: 'clock-mine-mountain-temp',
      label: 'খনি, পাহাড় ও তাপমাত্রায় ঘড়ির আচরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'একটি দোলক ঘড়িকে খনির ভেতরে নিয়ে গেলে কী ঘটবে?',
            ans: 'ধীরে চলবে ও সময় হারাবে',
            w: ['দ্রুত চলবে ও সময় লাভ করবে', 'সঠিক সময় দেবে', 'দোলনকাল কমে যাবে'],
            s: 'খনিতে $g$ কমে $\\Rightarrow T$ বাড়ে $\\Rightarrow$ ঘড়ি ধীরে চলে ও সময় হারায়।',
          },
          {
            p: 'গরমকালে তাপমাত্রা বৃদ্ধি পেলে ধাতব দণ্ডের দোলক ঘড়ি কেমন চলবে?',
            ans: 'ধীরে চলবে ও সময় হারাবে',
            w: ['দ্রুত চলবে ও সময় লাভ করবে', 'অপরিবর্তিত থাকবে', 'দোলনকাল কমবে'],
            s: 'গরমে $L$ বাড়ে $\\Rightarrow T \\propto \\sqrt{L}$ বাড়ে $\\Rightarrow$ ধীরে চলে।',
          },
          {
            p: 'শীতকালে তাপমাত্রা কমে গেলে দোলক ঘড়ির দোলনকাল ও সময় কেমন হবে?',
            ans: 'দোলনকাল কমবে ও ঘড়ি দ্রুত চলবে',
            w: ['দোলনকাল বাড়বে ও ধীরে চলবে', 'দোলনকাল বাড়বে ও দ্রুত চলবে', 'কোনো পরিবর্তন হবে না'],
            s: 'শীতে $L$ কমে $\\Rightarrow T$ কমে $\\Rightarrow$ ঘড়ি দ্রুত চলে ও সময় লাভ করে।',
          },
          {
            p: 'একটি সেকেন্ড দোলকের দোলনকাল কমে $1\\text{ s}$ হয়ে গেছে। সঠিক সময় পেতে এর দৈর্ঘ্য কী করতে হবে?',
            ans: 'বাড়াতে হবে',
            w: ['কমাতে হবে', 'অপরিবর্তিত রাখতে হবে', 'ভর বাড়াতে হবে'],
            s: '$T$ বাড়িয়ে $2\\text{ s}$ করতে হলে $T \\propto \\sqrt{L}$ অনুযায়ী দৈর্ঘ্য বাড়াতে হবে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'clock-mine-mountain-temp',
          'খনি, পাহাড় ও তাপমাত্রায় ঘড়ির আচরণ',
          stage,
          rng,
          0,
          c.p,
          c.ans,
          c.w,
          '$T \\propto \\sqrt{\\frac{L}{g}}$',
          '$T$ বাড়লে ঘড়ি ধীরে (সময় হারায়), আর $T$ কমলে ঘড়ি দ্রুত (সময় লাভ করে)।',
          [c.s]
        );
      },
    },
    {
      id: 'space-and-earth-center',
      label: 'মহাকাশ ও পৃথিবীর কেন্দ্রে দোলনকাল-কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            p: 'একটি সরল দোলককে পৃথিবীর কেন্দ্রে নিয়ে গেলে এর পর্যায়কাল কত হবে?',
            ans: 'অসীম ($\\infty$)',
            w: ['শূন্য', '$2\\text{ s}$', 'অর্ধেক'],
            s: 'পৃথিবীর কেন্দ্রে $g = 0 \\Rightarrow T = 2\\pi\\sqrt{L/0} = \\infty$।',
          },
          {
            p: 'মহাকাশে (ভারহীন অবস্থায়) একটি সেকেন্ড দোলকের কম্পাঙ্ক কত?',
            ans: '$0\\text{ Hz}$',
            w: ['$1\\text{ Hz}$', '$2\\text{ Hz}$', 'অসীম'],
            s: 'মহাকাশে $g = 0 \\Rightarrow T = \\infty \\Rightarrow f = \\frac{1}{\\infty} = 0\\text{ Hz}$।',
          },
          {
            p: 'কৃত্রিম উপগ্রহের অভ্যন্তরে রাখা একটি সরল দোলকের দোলনকাল কত?',
            ans: 'অসীম ($\\infty$)',
            w: ['$0\\text{ s}$', '$2\\text{ s}$', '$1\\text{ s}$'],
            s: 'কৃত্রিম উপগ্রহে কার্যকর $g_{\\text{eff}} = 0$, তাই দোলনকাল অসীম।',
          },
          {
            p: 'পৃথিবীর কেন্দ্রে একটি সরল দোলকের কম্পাঙ্ক কত?',
            ans: '$0\\text{ Hz}$',
            w: ['$0.5\\text{ Hz}$', '$1\\text{ Hz}$', 'অসীম'],
            s: 'কেন্দ্রে $g = 0 \\Rightarrow f = \\frac{1}{2\\pi}\\sqrt{\\frac{0}{L}} = 0\\text{ Hz}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'space-and-earth-center',
          'মহাকাশ ও পৃথিবীর কেন্দ্রে দোলনকাল-কম্পাঙ্ক',
          stage,
          rng,
          1,
          c.p,
          c.ans,
          c.w,
          '$g = 0 \\implies T = \\infty, \\; f = 0$',
          'অভিকর্ষজ প্রত্যয়নী বল না থাকলে দোলক দুলতেই পারে না — তাই $T = \\infty$ এবং $f = 0$।',
          [c.s]
        );
      },
    },
    {
      id: 'mountain-height-from-time-loss',
      label: 'সময় হারানো থেকে পাহাড়ের উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { tTxt: '$2$ ঘণ্টায়', t: 7200, n: 18, ans: '$16\\text{ km}$', w: ['$160\\text{ km}$', '$8\\text{ km}$', '$32\\text{ km}$'] },
          { tTxt: '$1$ ঘণ্টায়', t: 3600, n: 9, ans: '$16\\text{ km}$', w: ['$8\\text{ km}$', '$32\\text{ km}$', '$4\\text{ km}$'] },
          { tTxt: '$1$ ঘণ্টায়', t: 3600, n: 4.5, ans: '$8\\text{ km}$', w: ['$16\\text{ km}$', '$4\\text{ km}$', '$12\\text{ km}$'] },
          { tTxt: 'এক দিনে ($86400\\text{ s}$)', t: 86400, n: 27, ans: '$2\\text{ km}$', w: ['$4\\text{ km}$', '$1\\text{ km}$', '$20\\text{ km}$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'mountain-height-from-time-loss',
          'সময় হারানো থেকে পাহাড়ের উচ্চতা',
          stage,
          rng,
          1,
          `একটি সেকেন্ড দোলক পাহাড়ের চূড়ায় ${c.tTxt} $${c.n}\\text{ s}$ ধীরে চলে। পৃথিবীর ব্যাসার্ধ $R = 6400\\text{ km}$ হলে পাহাড়ের উচ্চতা কত?`,
          c.ans,
          c.w,
          '$h = \\frac{n \\cdot R}{t}$',
          'ছোট উচ্চতায় $\\frac{h}{R} = \\frac{n}{t}$ সম্পর্কটি ক্যালকুলেটর ছাড়াই দ্রুত উত্তর দেয়।',
          [`$h = \\frac{${c.n} \\times 6400}{${c.t}} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'clock-slow-period',
      label: 'ধীরে চলা দোলকের পরিবর্তিত দোলনকাল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 200, t: 'দিনে', ans: '$2.004\\text{ s}$', w: ['$1.996\\text{ s}$', '$1.09\\text{ s}$', '$2.04\\text{ s}$'], s: "$T' = \\frac{86400 \\times 2}{86400 - 200} \\approx 2.0046\\text{ s}$" },
          { n: 432, t: 'দিনে', ans: '$2.01\\text{ s}$', w: ['$1.99\\text{ s}$', '$2.10\\text{ s}$', '$2.001\\text{ s}$'], s: "$T' \\approx 2\\left(1 + \\frac{432}{86400}\\right) = 2(1.005) = 2.01\\text{ s}$" },
          { n: 864, t: 'দিনে', ans: '$2.02\\text{ s}$', w: ['$1.98\\text{ s}$', '$2.20\\text{ s}$', '$2.002\\text{ s}$'], s: "$T' \\approx 2\\left(1 + \\frac{864}{86400}\\right) = 2(1.01) = 2.02\\text{ s}$" },
          { n: 36, t: 'ঘণ্টায়', ans: '$2.02\\text{ s}$', w: ['$1.98\\text{ s}$', '$2.20\\text{ s}$', '$2.002\\text{ s}$'], s: "$T' \\approx 2\\left(1 + \\frac{36}{3600}\\right) = 2.02\\text{ s}$" },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'clock-slow-period',
          'ধীরে চলা দোলকের পরিবর্তিত দোলনকাল',
          stage,
          rng,
          0,
          `তাপমাত্রা বাড়ায় একটি সেকেন্ড দোলক প্রতি ${c.t} $${c.n}\\text{ s}$ ধীরে চলে। পরিবর্তিত দোলনকাল প্রায় কত?`,
          c.ans,
          c.w,
          "$T' = \\frac{t \\cdot 2}{t - n} \\approx 2\\left(1 + \\frac{n}{t}\\right)$",
          'ধীরে চললে দোলনকাল $2\\text{ s}$-এর চেয়ে সামান্য বেশি হয়।',
          [c.s]
        );
      },
    },
    {
      id: 'clock-loss-from-period',
      label: 'পরিবর্তিত দোলনকাল থেকে ঘণ্টায় সময় হারানো',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { Tp: '2.05', ans: '$87.8\\text{ s}$', w: ['$97\\text{ s}$', '$56\\text{ s}$', '$18\\text{ s}$'], s: '$\\frac{2.05}{2} = \\frac{3600}{3600-x} \\Rightarrow x \\approx 87.8\\text{ s}$' },
          { Tp: '2.02', ans: '$35.6\\text{ s}$', w: ['$72\\text{ s}$', '$18\\text{ s}$', '$90\\text{ s}$'], s: '$\\frac{2.02}{2} = \\frac{3600}{3600-x} \\Rightarrow x \\approx 35.6\\text{ s}$' },
          { Tp: '2.10', ans: '$171.4\\text{ s}$', w: ['$90\\text{ s}$', '$360\\text{ s}$', '$85\\text{ s}$'], s: '$\\frac{2.10}{2} = \\frac{3600}{3600-x} \\Rightarrow x = \\frac{3600}{21} \\approx 171.4\\text{ s}$' },
          { Tp: '2.50', ans: '$720\\text{ s}$', w: ['$900\\text{ s}$', '$360\\text{ s}$', '$180\\text{ s}$'], s: '$\\frac{2.5}{2} = \\frac{3600}{3600-x} \\Rightarrow 3600 - x = 2880 \\Rightarrow x = 720\\text{ s}$' },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          63,
          'clock-loss-from-period',
          'পরিবর্তিত দোলনকাল থেকে ঘণ্টায় সময় হারানো',
          stage,
          rng,
          0,
          `একটি সেকেন্ড দোলকের দোলনকাল বেড়ে $${c.Tp}\\text{ s}$ হলে দোলকটি প্রতি ঘণ্টায় কত সেকেন্ড ধীরে চলবে?`,
          c.ans,
          c.w,
          "$\\frac{T'}{2} = \\frac{3600}{3600 - x}$",
          'এক ঘণ্টায় $3600\\text{ s}$ ধরে সরাসরি অনুপাত সমাধান করো।',
          [c.s]
        );
      },
    },
  ],
};
