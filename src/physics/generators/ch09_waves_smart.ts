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
    signature: `phy-ch09-smart-${typeId}-${patternId}-${stage}-${salt}`,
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

export const CH09_WAVES_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 64 SMART: অগ্রগামী তরঙ্গের সমীকরণ, কম্পাঙ্ক, তরঙ্গদৈর্ঘ্য ও দশা বেগ (6 patterns)
  // =========================================================================
  64: [
    {
      id: 'wave-eq-vel',
      label: 'সমীকরণ থেকে দশা বেগ নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: 'y = 2\\sin(120t - 4x)', w: 120, k: 4, v: '30\\text{ ms}^{-1}', wr: ['40\\text{ ms}^{-1}', '60\\text{ ms}^{-1}', '120\\text{ ms}^{-1}'] },
          { eq: 'y = 8\\cos(5x - 30t)', w: 30, k: 5, v: '6\\text{ ms}^{-1}', wr: ['5\\text{ ms}^{-1}', '30\\text{ ms}^{-1}', '8\\text{ ms}^{-1}'] },
          { eq: 'y = 15\\sin(10x - 20t)', w: 20, k: 10, v: '2\\text{ ms}^{-1}', wr: ['0.5\\text{ ms}^{-1}', '10\\text{ ms}^{-1}', '20\\text{ ms}^{-1}'] },
          { eq: 'y = 4\\sin(180t - 6x)', w: 180, k: 6, v: '30\\text{ ms}^{-1}', wr: ['15\\text{ ms}^{-1}', '36\\text{ ms}^{-1}', '18\\text{ ms}^{-1}'] },
          { eq: 'y = 5\\sin(100t + 2x)', w: 100, k: 2, v: '50\\text{ ms}^{-1}', wr: ['20\\text{ ms}^{-1}', '100\\text{ ms}^{-1}', '200\\text{ ms}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-vel',
          'সমীকরণ থেকে দশা বেগ নির্ণয়',
          stage,
          rng,
          1,
          `SI এককে একটি অগ্রগামী তরঙ্গের সমীকরণ $${c.eq}$ হলে তরঙ্গটির দশা বেগ কত?`,
          `$${c.v}$`,
          c.wr.map((x) => `$${x}$`),
          '$v = \\frac{\\omega}{k} = \\frac{t\\text{-এর সহগ}}{x\\text{-এর সহগ}}$',
          '$t$-এর সহগ $\\omega$-কে $x$-এর সহগ $k$ দিয়ে ভাগ করলেই দশা বেগ পাওয়া যায়।',
          [
            `সমীকরণ থেকে $\\omega = ${c.w}$ এবং $k = ${c.k}$`,
            `$v = \\frac{${c.w}}{${c.k}} = ${c.v}$`,
          ]
        );
      },
    },
    {
      id: 'wave-eq-freq',
      label: 'সমীকরণ থেকে কম্পাঙ্ক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: 'y = 0.1\\sin(100\\pi t - 2\\pi x)', wStr: '100\\pi', f: '50\\text{ Hz}', wr: ['100\\text{ Hz}', '25\\text{ Hz}', '200\\text{ Hz}'] },
          { eq: 'y = 0.5\\sin(8\\pi t + 2\\pi x)', wStr: '8\\pi', f: '4\\text{ Hz}', wr: ['8\\text{ Hz}', '2\\text{ Hz}', '16\\text{ Hz}'] },
          { eq: 'y = 0.2\\sin(60\\pi t - 4\\pi x)', wStr: '60\\pi', f: '30\\text{ Hz}', wr: ['60\\text{ Hz}', '15\\text{ Hz}', '120\\text{ Hz}'] },
          { eq: 'y = 10\\sin(31.4t - 0.5x)', wStr: '31.4 \\approx 10\\pi', f: '5\\text{ Hz}', wr: ['10\\text{ Hz}', '15\\text{ Hz}', '20\\text{ Hz}'] },
          { eq: 'y = 4\\sin(40\\pi t - 5\\pi x)', wStr: '40\\pi', f: '20\\text{ Hz}', wr: ['40\\text{ Hz}', '10\\text{ Hz}', '80\\text{ Hz}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-freq',
          'সমীকরণ থেকে কম্পাঙ্ক নির্ণয়',
          stage,
          rng,
          0,
          `একটি অগ্রগামী তরঙ্গের সমীকরণ $${c.eq}$ (SI এককে)। তরঙ্গটির কম্পাঙ্ক কত?`,
          `$${c.f}$`,
          c.wr.map((x) => `$${x}$`),
          '$f = \\frac{\\omega}{2\\pi}$',
          '$t$-এর সহগ $\\omega = 2\\pi f$, তাই $\\omega$-কে $2\\pi$ দিয়ে ভাগ করলেই কম্পাঙ্ক মেলে।',
          [
            `সমীকরণে $\\omega = ${c.wStr}$`,
            `$f = \\frac{\\omega}{2\\pi} = ${c.f}$`,
          ]
        );
      },
    },
    {
      id: 'wave-eq-lambda',
      label: 'সমীকরণ থেকে তরঙ্গদৈর্ঘ্য নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: 'y = \\sin(\\pi t - 4\\pi x)', kStr: '4\\pi', lam: '0.5\\text{ m}', wr: ['4\\text{ m}', '2\\text{ m}', '1\\text{ m}'] },
          { eq: 'y = 0.3\\sin(20\\pi t - 2\\pi x)', kStr: '2\\pi', lam: '1\\text{ m}', wr: ['2\\text{ m}', '0.5\\text{ m}', '4\\text{ m}'] },
          { eq: 'y = 5\\sin(10\\pi t - 0.5\\pi x)', kStr: '0.5\\pi', lam: '4\\text{ m}', wr: ['2\\text{ m}', '0.5\\text{ m}', '8\\text{ m}'] },
          { eq: 'y = 2\\sin(50\\pi t + \\pi x)', kStr: '\\pi', lam: '2\\text{ m}', wr: ['1\\text{ m}', '0.5\\text{ m}', '4\\text{ m}'] },
          { eq: 'y = 1.2\\sin(2000t + 0.01x)', kStr: '0.01', lam: '628\\text{ m}', wr: ['314\\text{ m}', '62.8\\text{ m}', '1256\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-lambda',
          'সমীকরণ থেকে তরঙ্গদৈর্ঘ্য নির্ণয়',
          stage,
          rng,
          0,
          `SI এককে প্রকাশিত তরঙ্গ সমীকরণ $${c.eq}$ এর তরঙ্গদৈর্ঘ্য কত?`,
          `$${c.lam}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\lambda = \\frac{2\\pi}{k}$',
          '$x$-এর সহগ $k = \\frac{2\\pi}{\\lambda}$ থেকে সরাসরি $\\lambda = \\frac{2\\pi}{k}$ পাওয়া যায়।',
          [
            `তুলনা করে $k = ${c.kStr}$`,
            `$\\lambda = \\frac{2\\pi}{${c.kStr}} = ${c.lam}$`,
          ]
        );
      },
    },
    {
      id: 'wave-eq-bracket',
      label: 'ব্র্যাকেট গুণকযুক্ত সমীকরণ বিশ্লেষণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: 'y = 0.2\\sin 4\\pi(240t - x)', kStr: '4\\pi', lam: '0.5\\text{ m}', wr: ['1\\text{ m}', '2\\text{ m}', '0.25\\text{ m}'] },
          { eq: 'y = 0.4\\sin 2\\pi(50t - 2x)', kStr: '4\\pi', lam: '0.5\\text{ m}', wr: ['2\\text{ m}', '1\\text{ m}', '4\\text{ m}'] },
          { eq: 'y = 0.5\\sin 2\\pi(100t - 0.5x)', kStr: '\\pi', lam: '2\\text{ m}', wr: ['0.5\\text{ m}', '1\\text{ m}', '4\\text{ m}'] },
          { eq: 'y = 0.1\\sin \\pi(60t - 0.25x)', kStr: '0.25\\pi', lam: '8\\text{ m}', wr: ['4\\text{ m}', '2\\text{ m}', '0.25\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-bracket',
          'ব্র্যাকেট গুণকযুক্ত সমীকরণ বিশ্লেষণ',
          stage,
          rng,
          0,
          `একটি চলমান তরঙ্গের সমীকরণ $${c.eq}$ (SI এককে) হলে এর তরঙ্গদৈর্ঘ্য কত?`,
          `$${c.lam}$`,
          c.wr.map((x) => `$${x}$`),
          '$k = \\frac{2\\pi}{\\lambda} \\implies \\lambda = \\frac{2\\pi}{k}$',
          'বাইরের গুণকটি ব্র্যাকেটের ভেতরে গুণ করলে $x$-এর প্রকৃত সহগ $k$ পাওয়া যায়।',
          [
            `গুণ করে $x$-এর সহগ $k = ${c.kStr}$`,
            `$\\lambda = \\frac{2\\pi}{${c.kStr}} = ${c.lam}$`,
          ]
        );
      },
    },
    {
      id: 'wave-eq-dir',
      label: 'তরঙ্গের গতির দিক ও আদি দশা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'কোন সমীকরণটি ঋণাত্মক $x$-অক্ষ অভিমুখে অগ্রগামী তরঙ্গ নির্দেশ করে?',
            ans: '$y = A\\sin(\\omega t + kx)$',
            wr: ['$y = A\\sin(\\omega t - kx)$', '$y = A\\sin\\omega t$', '$y = A\\cos(kx - \\omega t)$'],
            why: '$\\omega t$ ও $kx$ উভয়ের চিহ্ন একই ($+$) হলে তরঙ্গ ঋণাত্মক $x$-অক্ষ বরাবর অগ্রসর হয়।',
            step: 'ধ্রুব দশা $\\omega t + kx = c \\implies \\frac{dx}{dt} = -\\frac{\\omega}{k} < 0$ (অর্থাৎ $-x$ দিকে)।',
          },
          {
            prompt: 'একটি তরঙ্গের সমীকরণ $y = 0.5\\sin\\left(100t - 0.4x + \\frac{\\pi}{2}\\right)$। $x = 0, t = 0$ বিন্দুতে কণাটির দশা কত?',
            ans: '$\\frac{\\pi}{2}$',
            wr: ['$\\pi$', '$\\frac{3\\pi}{2}$', '$0$'],
            why: '$x = 0, t = 0$ বসালে সাইনের ভেতরের ধ্রুবক পদটিই আদি দশা।',
            step: '$\\phi = 100(0) - 0.4(0) + \\frac{\\pi}{2} = \\frac{\\pi}{2}$।',
          },
          {
            prompt: 'একটি তরঙ্গের সমীকরণ $y = 4\\sin\\left(50t + 2x + \\frac{\\pi}{3}\\right)$। $x = 0, t = 0$ বিন্দুতে এর দশা কত?',
            ans: '$\\frac{\\pi}{3}$',
            wr: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$', '$2\\pi$'],
            why: '$t = 0$ ও $x = 0$ বসালে কেবল আদি দশা $\\phi_0 = \\frac{\\pi}{3}$ অবশিষ্ট থাকে।',
            step: '$\\phi = 50(0) + 2(0) + \\frac{\\pi}{3} = \\frac{\\pi}{3}$।',
          },
          {
            prompt: 'কোন সমীকরণটি ধনাত্মক $x$-অক্ষ বরাবর অগ্রগামী তরঙ্গ নির্দেশ করে?',
            ans: '$y = A\\sin(\\omega t - kx)$',
            wr: ['$y = A\\sin(\\omega t + kx)$', '$y = A\\cos(-\\omega t - kx)$', '$y = A\\sin(kx)\\cos(\\omega t)$'],
            why: '$\\omega t$ ও $kx$-এর চিহ্ন বিপরীত হলে তরঙ্গ ধনাত্মক $x$-অক্ষ বরাবর যায়।',
            step: '$\\omega t - kx = c \\implies \\frac{dx}{dt} = +\\frac{\\omega}{k} > 0$ (অর্থাৎ $+x$ দিকে)।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-dir',
          'তরঙ্গের গতির দিক ও আদি দশা',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$y = A\\sin(\\omega t \\mp kx + \\phi_0)$',
          c.why,
          [c.step]
        );
      },
    },
    {
      id: 'wave-eq-energy',
      label: 'অগ্রগামী তরঙ্গের শক্তি ঘনত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'অগ্রগামী তরঙ্গের একক আয়তনে শক্তি ঘনত্বের সঠিক রাশিমালা কোনটি?',
            ans: '$E = 2\\pi^2 a^2 f^2 \\rho$',
            wr: ['$E = 2\\pi^2 a^2 f \\rho$', '$E = 2\\pi^2 a^2 f^2 \\rho^2$', '$E = 2\\pi^2 a f^2 \\rho$'],
            why: 'একক আয়তনের ভর $\\rho$ ও সর্বোচ্চ বেগ $2\\pi f a$ থেকে $E = \\frac{1}{2}\\rho(2\\pi f a)^2 = 2\\pi^2 a^2 f^2 \\rho$।',
            step: '$E = \\frac{1}{2}\\rho \\omega^2 a^2 = \\frac{1}{2}\\rho (2\\pi f)^2 a^2 = 2\\pi^2 a^2 f^2 \\rho$',
          },
          {
            prompt: 'একটি অগ্রগামী তরঙ্গের বিস্তার দ্বিগুণ করলে একক আয়তনে শক্তি কতগুণ হবে?',
            ans: '$4$ গুণ',
            wr: ['$2$ গুণ', '$8$ গুণ', '$\\frac{1}{2}$ গুণ'],
            why: '$E = 2\\pi^2 a^2 f^2 \\rho \\implies E \\propto a^2$।',
            step: '$a \\to 2a$ হলে $E\' = 2^2 E = 4E$।',
          },
          {
            prompt: 'একটি অগ্রগামী তরঙ্গের কম্পাঙ্ক তিনগুণ করলে (বিস্তার ও মাধ্যম স্থির) শক্তি ঘনত্ব কতগুণ হবে?',
            ans: '$9$ গুণ',
            wr: ['$3$ গুণ', '$6$ গুণ', '$27$ গুণ'],
            why: 'শক্তি ঘনত্ব কম্পাঙ্কের বর্গের সমানুপাতিক ($E \\propto f^2$)।',
            step: '$f \\to 3f$ হলে $E\' = 3^2 E = 9E$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          64,
          'wave-eq-energy',
          'অগ্রগামী তরঙ্গের শক্তি ঘনত্ব',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$E = 2\\pi^2 a^2 f^2 \\rho$',
          c.why,
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 65 SMART: পথ পার্থক্য ও দশা পার্থক্য, তরঙ্গমুখ ও দশা (6 patterns)
  // =========================================================================
  65: [
    {
      id: 'phase-from-path',
      label: 'পথ পার্থক্য থেকে দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dx: '\\frac{\\lambda}{4}', phi: '\\frac{\\pi}{2}', wr: ['\\frac{\\pi}{4}', '\\pi', '\\frac{3\\pi}{2}'] },
          { dx: '\\frac{\\lambda}{2}', phi: '\\pi', wr: ['\\frac{\\pi}{2}', '2\\pi', '\\frac{\\pi}{4}'] },
          { dx: '\\frac{3\\lambda}{4}', phi: '\\frac{3\\pi}{2}', wr: ['\\frac{2\\pi}{3}', '\\frac{\\pi}{2}', '3\\pi'] },
          { dx: '\\frac{5\\lambda}{4}', phi: '\\frac{5\\pi}{2}', wr: ['\\frac{\\pi}{4}', '5\\pi', '\\frac{5\\pi}{4}'] },
          { dx: '\\frac{\\lambda}{6}', phi: '\\frac{\\pi}{3}', wr: ['\\frac{\\pi}{6}', '\\frac{2\\pi}{3}', '\\frac{\\pi}{2}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'phase-from-path',
          'পথ পার্থক্য থেকে দশা পার্থক্য',
          stage,
          rng,
          0,
          `একটি তরঙ্গের দুটি বিন্দুর মধ্যবর্তী পথ পার্থক্য $${c.dx}$ হলে বিন্দুদ্বয়ের মধ্যে দশা পার্থক্য কত?`,
          `$${c.phi}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$',
          'পথ পার্থক্যে $\\lambda$-এর স্থলে $2\\pi$ বসালেই সরাসরি দশা পার্থক্য পাওয়া যায়।',
          [`$\\Delta\\phi = \\frac{2\\pi}{\\lambda} \\times ${c.dx} = ${c.phi}$`]
        );
      },
    },
    {
      id: 'path-from-phase',
      label: 'দশা পার্থক্য থেকে পথ পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { phi: '\\frac{\\pi}{2}', dx: '\\frac{\\lambda}{4}', wr: ['\\frac{\\lambda}{2}', '\\lambda', '2\\lambda'] },
          { phi: '\\pi', dx: '\\frac{\\lambda}{2}', wr: ['\\frac{\\lambda}{4}', '\\lambda', '2\\lambda'] },
          { phi: '4\\pi', dx: '2\\lambda', wr: ['\\lambda', '4\\lambda', '8\\lambda'] },
          { phi: '90^\\circ', dx: '\\frac{\\lambda}{4}', wr: ['\\frac{\\lambda}{2}', '\\frac{\\lambda}{8}', '\\lambda'] },
          { phi: '3\\pi', dx: '\\frac{3\\lambda}{2}', wr: ['3\\lambda', '\\frac{3\\lambda}{4}', '\\frac{\\lambda}{3}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'path-from-phase',
          'দশা পার্থক্য থেকে পথ পার্থক্য',
          stage,
          rng,
          0,
          `একটি তরঙ্গের দুটি বিন্দুর মধ্যে দশা পার্থক্য $${c.phi}$ হলে এদের মধ্যবর্তী পথ পার্থক্য কত?`,
          `$${c.dx}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\Delta x = \\frac{\\lambda}{2\\pi}\\Delta\\phi$',
          '$2\\pi$ দশা পার্থক্য মানে $\\lambda$ পথ পার্থক্য।',
          [`$\\Delta x = \\frac{\\lambda}{2\\pi} \\times ${c.phi} = ${c.dx}$`]
        );
      },
    },
    {
      id: 'phase-from-time',
      label: 'সময় পার্থক্য থেকে দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dt: '\\frac{T}{3}', phi: '\\frac{2\\pi}{3}', wr: ['\\frac{\\pi}{3}', '\\frac{\\pi}{2}', '\\pi'] },
          { dt: '\\frac{T}{6}', phi: '\\frac{\\pi}{3}', wr: ['\\frac{\\pi}{6}', '\\frac{\\pi}{2}', '\\frac{2\\pi}{3}'] },
          { dt: '\\frac{T}{4}', phi: '\\frac{\\pi}{2}', wr: ['\\frac{\\pi}{4}', '\\pi', '2\\pi'] },
          { dt: '\\frac{T}{2}', phi: '\\pi', wr: ['\\frac{\\pi}{2}', '2\\pi', '\\frac{\\pi}{4}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'phase-from-time',
          'সময় পার্থক্য থেকে দশা পার্থক্য',
          stage,
          rng,
          1,
          `দুটি তরঙ্গ যথাক্রমে $y_1 = A\\sin\\omega t$ এবং $y_2 = A\\sin\\!\\left[\\omega\\left(t + ${c.dt}\\right)\\right]$ দ্বারা প্রকাশিত। এদের দশা পার্থক্য কত?`,
          `$${c.phi}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\Delta\\phi = \\omega\\Delta t = \\frac{2\\pi}{T}\\Delta t$',
          'এক পর্যায়কাল $T$ সময়ে দশা $2\\pi$ রেডিয়ান ঘোরে।',
          [`$\\Delta\\phi = \\frac{2\\pi}{T} \\times ${c.dt} = ${c.phi}$`]
        );
      },
    },
    {
      id: 'phase-sin-cos',
      label: 'sine ও cosine তরঙ্গের দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'দুটি তরঙ্গ যথাক্রমে $y_1 = A\\sin\\omega t$ এবং $y_2 = A\\cos\\omega t$ হলে এদের দশা পার্থক্য কত?',
            ans: '$\\frac{\\pi}{2}$',
            wr: ['$0$', '$\\pi$', '$\\frac{\\pi}{4}$'],
            step: '$\\cos\\omega t = \\sin\\left(\\omega t + \\frac{\\pi}{2}\\right) \\implies \\Delta\\phi = \\frac{\\pi}{2}$',
          },
          {
            prompt: 'একটি তরঙ্গ $y_1 = A\\sin\\left(\\omega t + \\frac{\\pi}{6}\\right)$ ও অন্যটি $y_2 = A\\cos\\omega t$ হলে দশা পার্থক্য কত?',
            ans: '$\\frac{\\pi}{3}$',
            wr: ['$\\frac{\\pi}{6}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$'],
            step: '$\\Delta\\phi = \\frac{\\pi}{2} - \\frac{\\pi}{6} = \\frac{\\pi}{3}$',
          },
          {
            prompt: 'একটি তরঙ্গ $y_1 = A\\sin\\left(\\omega t + \\frac{\\pi}{4}\\right)$ ও অন্যটি $y_2 = A\\cos\\omega t$ হলে এদের দশা পার্থক্য কত?',
            ans: '$\\frac{\\pi}{4}$',
            wr: ['$\\frac{\\pi}{2}$', '$\\frac{3\\pi}{4}$', '$\\pi$'],
            step: '$\\Delta\\phi = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'phase-sin-cos',
          'sine ও cosine তরঙ্গের দশা পার্থক্য',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$\\cos\\theta = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$',
          'উভয় তরঙ্গকে $\\sin$ আকারে এনে দশা বিয়োগ করলেই উত্তর পাওয়া যায়।',
          [c.step]
        );
      },
    },
    {
      id: 'phase-modulo',
      label: 'সংখ্যাগত তরঙ্গদৈর্ঘ্য ও কার্যকর দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: 12, dx: 14, eff: 2, phi: '\\frac{\\pi}{3}', wr: ['\\frac{\\pi}{4}', '\\frac{\\pi}{6}', '\\frac{2\\pi}{3}'] },
          { lam: 12, dx: 15, eff: 3, phi: '\\frac{\\pi}{2}', wr: ['\\frac{\\pi}{3}', '\\frac{\\pi}{4}', '\\pi'] },
          { lam: 10, dx: 15, eff: 5, phi: '\\pi', wr: ['\\frac{\\pi}{2}', '\\frac{\\pi}{5}', '2\\pi'] },
          { lam: 8, dx: 10, eff: 2, phi: '\\frac{\\pi}{2}', wr: ['\\frac{\\pi}{4}', '\\pi', '\\frac{3\\pi}{2}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'phase-modulo',
          'সংখ্যাগত তরঙ্গদৈর্ঘ্য ও কার্যকর দশা পার্থক্য',
          stage,
          rng,
          0,
          `দুটি তরঙ্গের প্রতিটির তরঙ্গদৈর্ঘ্য $${c.lam}\\text{ cm}$। একটি অপরটি থেকে $${c.dx}\\text{ cm}$ অগ্রগামী হলে এদের কার্যকর দশা পার্থক্য কত?`,
          `$${c.phi}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}(\\Delta x - \\lambda)$',
          'একটি পূর্ণ তরঙ্গদৈর্ঘ্য ($2\\pi$) বাদ দিয়ে কার্যকর পথ পার্থক্য থেকে দশা বের করা যায়।',
          [
            `কার্যকর পথ পার্থক্য $= ${c.dx} - ${c.lam} = ${c.eff}\\text{ cm}$`,
            `$\\Delta\\phi = \\frac{2\\pi}{${c.lam}} \\times ${c.eff} = ${c.phi}$`,
          ]
        );
      },
    },
    {
      id: 'wavefront-phase',
      label: 'তরঙ্গমুখ ও সমদশা ধারণা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি তরঙ্গমুখের ওপর অবস্থিত যেকোনো দুটি কণার মধ্যবর্তী দশা পার্থক্য কত?',
            ans: '$0^\\circ$',
            wr: ['$90^\\circ$', '$180^\\circ$', '$45^\\circ$'],
            why: 'তরঙ্গমুখের সব কণা সর্বদা একই দশায় কম্পিত হয়।',
            step: 'সমদশা সম্পন্ন কণাসমূহের দশা পার্থক্য $\\Delta\\phi = 0^\\circ$।',
          },
          {
            prompt: 'তরঙ্গের ওপর সমদশা সম্পন্ন সকল কণার সঞ্চারপথকে কী বলে?',
            ans: 'তরঙ্গমুখ',
            wr: ['তরঙ্গদৈর্ঘ্য', 'বিস্তার', 'নিস্পন্দ বিন্দু'],
            why: 'সমদশা সম্পন্ন কণাগুলোর তল বা গতিপথই তরঙ্গমুখ (Wavefront)।',
            step: 'সংজ্ঞা অনুযায়ী সমদশা সম্পন্ন কণার সঞ্চারপথ = তরঙ্গমুখ।',
          },
          {
            prompt: 'পথ পার্থক্য ($\\alpha$) ও দশা পার্থক্য ($\\delta$)-এর মধ্যে কোন সম্পর্কটি সঠিক?',
            ans: '$\\alpha = \\frac{\\lambda\\delta}{2\\pi}$',
            wr: ['$\\alpha = \\frac{2\\pi\\delta}{\\lambda}$', '$\\alpha = \\frac{2\\pi}{\\lambda\\delta}$', '$\\alpha = 2\\pi\\lambda\\delta$'],
            why: '$\\delta = \\frac{2\\pi}{\\lambda}\\alpha \\implies \\alpha = \\frac{\\lambda\\delta}{2\\pi}$।',
            step: 'পক্ষান্তর করে $\\alpha = \\frac{\\lambda\\delta}{2\\pi}$ পাওয়া যায়।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          65,
          'wavefront-phase',
          'তরঙ্গমুখ ও সমদশা ধারণা',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x$',
          c.why,
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 66 SMART: তরঙ্গ বেগ, কম্পন সংখ্যা ও তরঙ্গদৈর্ঘ্যের পার্থক্য (6 patterns)
  // =========================================================================
  66: [
    {
      id: 'vel-basic',
      label: 'মৌলিক তরঙ্গ বেগ ও কম্পাঙ্ক ($v = f\\lambda$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: 2, v: 300, f: 150, wr: ['300\\text{ Hz}', '600\\text{ Hz}', '75\\text{ Hz}'] },
          { lam: 2.5, v: 340, f: 136, wr: ['170\\text{ Hz}', '680\\text{ Hz}', '120\\text{ Hz}'] },
          { lam: 0.5, v: 330, f: 660, wr: ['165\\text{ Hz}', '330\\text{ Hz}', '990\\text{ Hz}'] },
          { lam: 4, v: 320, f: 80, wr: ['160\\text{ Hz}', '640\\text{ Hz}', '40\\text{ Hz}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'vel-basic',
          'মৌলিক তরঙ্গ বেগ ও কম্পাঙ্ক',
          stage,
          rng,
          0,
          `$${c.lam}\\text{ m}$ তরঙ্গদৈর্ঘ্যের একটি তরঙ্গের বেগ $${c.v}\\text{ ms}^{-1}$ হলে এর কম্পাঙ্ক কত?`,
          `$${c.f}\\text{ Hz}$`,
          c.wr.map((x) => `$${x}$`),
          '$v = f\\lambda \\implies f = \\frac{v}{\\lambda}$',
          'বেগকে তরঙ্গদৈর্ঘ্য দিয়ে ভাগ করলেই কম্পাঙ্ক মেলে।',
          [`$f = \\frac{${c.v}}{${c.lam}} = ${c.f}\\text{ Hz}$`]
        );
      },
    },
    {
      id: 'wave-count-time',
      label: 'নির্দিষ্ট সময়ে উৎপন্ন তরঙ্গ সংখ্যা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 2, min: 2, sec: 120, N: 240, wr: ['120', '60', '480'] },
          { f: 5, min: 1, sec: 60, N: 300, wr: ['60', '150', '600'] },
          { f: 4, min: 2, sec: 120, N: 480, wr: ['240', '120', '960'] },
          { f: 3, min: 3, sec: 180, N: 540, wr: ['180', '270', '360'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'wave-count-time',
          'নির্দিষ্ট সময়ে উৎপন্ন তরঙ্গ সংখ্যা',
          stage,
          rng,
          0,
          `একটি তরঙ্গের কম্পাঙ্ক $${c.f}\\text{ Hz}$ হলে $${c.min}$ মিনিটে কয়টি পূর্ণ তরঙ্গ উৎপন্ন হবে?`,
          `$${c.N}$`,
          c.wr.map((x) => `$${x}$`),
          '$N = f \\times t$',
          'মিনিটকে সেকেন্ডে ($t = 60 \\times \\text{মিনিট}$) নিয়ে কম্পাঙ্ক দিয়ে গুণ করতে হবে।',
          [
            `$t = ${c.min} \\times 60 = ${c.sec}\\text{ s}$`,
            `$N = ${c.f} \\times ${c.sec} = ${c.N}$`,
          ]
        );
      },
    },
    {
      id: 'lambda-ratio',
      label: 'দুটি সুরশলাকার তরঙ্গদৈর্ঘ্যের অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f1: 128, f2: 384, ans: '3:1', wr: ['1:3', '2:1', '1:2'] },
          { f1: 128, f2: 256, ans: '2:1', wr: ['1:2', '3:1', '4:1'] },
          { f1: 200, f2: 500, ans: '5:2', wr: ['2:5', '5:1', '3:2'] },
          { f1: 300, f2: 150, ans: '1:2', wr: ['2:1', '3:1', '1:3'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'lambda-ratio',
          'দুটি সুরশলাকার তরঙ্গদৈর্ঘ্যের অনুপাত',
          stage,
          rng,
          0,
          `দুটি সুরশলাকার কম্পাঙ্ক যথাক্রমে $${c.f1}\\text{ Hz}$ ও $${c.f2}\\text{ Hz}$। বায়ুতে শলাকা দুটি থেকে সৃষ্ট তরঙ্গদৈর্ঘ্যের অনুপাত কত?`,
          `$${c.ans}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\frac{\\lambda_1}{\\lambda_2} = \\frac{f_2}{f_1}$',
          'একই মাধ্যমে বেগ সমান হওয়ায় তরঙ্গদৈর্ঘ্য কম্পাঙ্কের ব্যস্তানুপাতিক।',
          [`$\\lambda_1 : \\lambda_2 = f_2 : f_1 = ${c.f2} : ${c.f1} = ${c.ans}$`]
        );
      },
    },
    {
      id: 'two-freq-diff',
      label: 'দুই কম্পাঙ্কে তরঙ্গদৈর্ঘ্যের পার্থক্য থেকে বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f1: 600, f2: 400, dlam: 1, v: '1200\\text{ ms}^{-1}', wr: ['200\\text{ ms}^{-1}', '600\\text{ ms}^{-1}', '2400\\text{ ms}^{-1}'] },
          { f1: 480, f2: 320, dlam: 2, v: '1920\\text{ ms}^{-1}', wr: ['960\\text{ ms}^{-1}', '1600\\text{ ms}^{-1}', '3840\\text{ ms}^{-1}'] },
          { f1: 640, f2: 480, dlam: 1, v: '1920\\text{ ms}^{-1}', wr: ['1280\\text{ ms}^{-1}', '960\\text{ ms}^{-1}', '3200\\text{ ms}^{-1}'] },
          { f1: 300, f2: 200, dlam: 0.5, v: '300\\text{ ms}^{-1}', wr: ['600\\text{ ms}^{-1}', '150\\text{ ms}^{-1}', '1200\\text{ ms}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'two-freq-diff',
          'দুই কম্পাঙ্কে তরঙ্গদৈর্ঘ্যের পার্থক্য থেকে বেগ',
          stage,
          rng,
          1,
          `কোনো মাধ্যমে $${c.f1}\\text{ Hz}$ ও $${c.f2}\\text{ Hz}$ কম্পাঙ্কের দুটি শব্দ তরঙ্গের তরঙ্গদৈর্ঘ্যের পার্থক্য $${c.dlam}\\text{ m}$ হলে ঐ মাধ্যমে শব্দের বেগ কত?`,
          `$${c.v}$`,
          c.wr.map((x) => `$${x}$`),
          '$v = \\frac{f_1 f_2 \\Delta\\lambda}{f_1 - f_2}$',
          'সরাসরি গুণফলকে বিয়োগফল দিয়ে ভাগ করে $\\Delta\\lambda$ গুণ করলেই বেগ মেলে।',
          [`$v = \\frac{${c.f1} \\times ${c.f2} \\times ${c.dlam}}{${c.f1} - ${c.f2}} = ${c.v}$`]
        );
      },
    },
    {
      id: 'two-medium-diff',
      label: 'দুই মাধ্যমে তরঙ্গদৈর্ঘ্যের পার্থক্য থেকে বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 300, dlam: 4.16, va: 352, vw: 1600, wr: ['1200\\text{ ms}^{-1}', '800\\text{ ms}^{-1}', '1400\\text{ ms}^{-1}'] },
          { f: 200, dlam: 5.5, va: 340, vw: 1440, wr: ['1100\\text{ ms}^{-1}', '1540\\text{ ms}^{-1}', '760\\text{ ms}^{-1}'] },
          { f: 250, dlam: 4.4, va: 350, vw: 1450, wr: ['1100\\text{ ms}^{-1}', '1250\\text{ ms}^{-1}', '1650\\text{ ms}^{-1}'] },
          { f: 500, dlam: 2.3, va: 350, vw: 1500, wr: ['1150\\text{ ms}^{-1}', '1350\\text{ ms}^{-1}', '1600\\text{ ms}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'two-medium-diff',
          'দুই মাধ্যমে তরঙ্গদৈর্ঘ্যের পার্থক্য থেকে বেগ',
          stage,
          rng,
          1,
          `$${c.f}\\text{ Hz}$ কম্পাঙ্কের শব্দের পানি ও বাতাসে তরঙ্গদৈর্ঘ্যের পার্থক্য $${c.dlam}\\text{ m}$। বাতাসে শব্দের বেগ $${c.va}\\text{ ms}^{-1}$ হলে পানিতে বেগ কত?`,
          `$${c.vw}\\text{ ms}^{-1}$`,
          c.wr.map((x) => `$${x}$`),
          '$v_w - v_a = f\\Delta\\lambda$',
          'দুটি মাধ্যমে কম্পাঙ্ক $f$ একই থাকে, তাই $v_w = v_a + f\\Delta\\lambda$।',
          [
            `$f\\Delta\\lambda = ${c.f} \\times ${c.dlam} = ${Math.round(c.f * c.dlam)}$`,
            `$v_w = ${c.va} + ${Math.round(c.f * c.dlam)} = ${c.vw}\\text{ ms}^{-1}$`,
          ]
        );
      },
    },
    {
      id: 'n-vibrations-dist',
      label: 'N টি পূর্ণ কম্পনে অতিক্রান্ত দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: 332, f: 664, N: 50, s: 25, wr: ['50\\text{ m}', '12.5\\text{ m}', '100\\text{ m}'] },
          { v: 340, f: 170, N: 30, s: 60, wr: ['30\\text{ m}', '15\\text{ m}', '120\\text{ m}'] },
          { v: 330, f: 330, N: 45, s: 45, wr: ['90\\text{ m}', '22.5\\text{ m}', '15\\text{ m}'] },
          { v: 360, f: 120, N: 20, s: 60, wr: ['20\\text{ m}', '30\\text{ m}', '180\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          66,
          'n-vibrations-dist',
          'N টি পূর্ণ কম্পনে অতিক্রান্ত দূরত্ব',
          stage,
          rng,
          0,
          `বায়ুতে শব্দের বেগ $${c.v}\\text{ ms}^{-1}$। $${c.f}\\text{ Hz}$ কম্পাঙ্কের একটি সুরশলাকার $${c.N}$টি পূর্ণ কম্পনে শব্দ কত দূরত্ব অতিক্রম করবে?`,
          `$${c.s}\\text{ m}$`,
          c.wr.map((x) => `$${x}$`),
          '$s = N\\lambda = N\\frac{v}{f}$',
          'একটি পূর্ণ কম্পনে শব্দ $\\lambda = v/f$ দূরত্ব যায়।',
          [
            `$\\lambda = \\frac{${c.v}}{${c.f}} = ${c.v / c.f}\\text{ m}$`,
            `$s = ${c.N} \\times ${c.v / c.f} = ${c.s}\\text{ m}$`,
          ]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 67 SMART: বিভিন্ন মাধ্যমে শব্দের বেগ, তাপমাত্রা ও প্রতিসরণ (6 patterns)
  // =========================================================================
  67: [
    {
      id: 'solid-speed',
      label: 'কঠিন দণ্ডে শব্দের বেগ ($v = \\sqrt{Y/\\rho}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { Y: '2.0 \\times 10^{11}', rho: '2.0 \\times 10^3', ans: '1.0 \\times 10^4\\text{ ms}^{-1}', wr: ['1.0 \\times 10^3\\text{ ms}^{-1}', '1.0 \\times 10^2\\text{ ms}^{-1}', '2.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '9.0 \\times 10^{10}', rho: '1.0 \\times 10^4', ans: '3.0 \\times 10^3\\text{ ms}^{-1}', wr: ['9.0 \\times 10^3\\text{ ms}^{-1}', '3.0 \\times 10^2\\text{ ms}^{-1}', '3.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '1.6 \\times 10^{11}', rho: '4.0 \\times 10^3', ans: '2.0 \\times 10^3\\sqrt{10}\\text{ ms}^{-1}', wr: ['4.0 \\times 10^3\\text{ ms}^{-1}', '2.0 \\times 10^4\\text{ ms}^{-1}', '4.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '1.6 \\times 10^{11}', rho: '1.0 \\times 10^3', ans: '4.0 \\times 10^3\\sqrt{10}\\text{ ms}^{-1}', wr: ['4.0 \\times 10^4\\text{ ms}^{-1}', '1.6 \\times 10^4\\text{ ms}^{-1}', '4.0 \\times 10^3\\text{ ms}^{-1}'] },
          { Y: '8.0 \\times 10^{10}', rho: '2.0 \\times 10^3', ans: '2.0 \\times 10^3\\sqrt{10}\\text{ ms}^{-1}', wr: ['2.0 \\times 10^4\\text{ ms}^{-1}', '4.0 \\times 10^3\\text{ ms}^{-1}', '1.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '2.5 \\times 10^{11}', rho: '1.0 \\times 10^3', ans: '5.0 \\times 10^3\\sqrt{10}\\text{ ms}^{-1}', wr: ['5.0 \\times 10^4\\text{ ms}^{-1}', '2.5 \\times 10^4\\text{ ms}^{-1}', '5.0 \\times 10^3\\text{ ms}^{-1}'] },
        ];
        // Use super-clean exact integer square roots!
        const cleanCases = [
          { Y: '2.0 \\times 10^{11}', rho: '2.0 \\times 10^3', ratio: '10^8', ans: '1.0 \\times 10^4\\text{ ms}^{-1}', wr: ['1.0 \\times 10^3\\text{ ms}^{-1}', '1.0 \\times 10^2\\text{ ms}^{-1}', '2.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '9.0 \\times 10^{10}', rho: '1.0 \\times 10^4', ratio: '9 \\times 10^6', ans: '3.0 \\times 10^3\\text{ ms}^{-1}', wr: ['9.0 \\times 10^3\\text{ ms}^{-1}', '3.0 \\times 10^2\\text{ ms}^{-1}', '3.0 \\times 10^4\\text{ ms}^{-1}'] },
          { Y: '1.6 \\times 10^{11}', rho: '1.0 \\times 10^4', ratio: '16 \\times 10^6', ans: '4.0 \\times 10^3\\text{ ms}^{-1}', wr: ['4.0 \\times 10^4\\text{ ms}^{-1}', '1.6 \\times 10^4\\text{ ms}^{-1}', '2.0 \\times 10^3\\text{ ms}^{-1}'] },
          { Y: '2.5 \\times 10^{11}', rho: '1.0 \\times 10^4', ratio: '25 \\times 10^6', ans: '5.0 \\times 10^3\\text{ ms}^{-1}', wr: ['5.0 \\times 10^4\\text{ ms}^{-1}', '2.5 \\times 10^3\\text{ ms}^{-1}', '1.0 \\times 10^4\\text{ ms}^{-1}'] },
        ];
        void cases;
        const c = pick(cleanCases, rng);
        return makeSmartQ(
          67,
          'solid-speed',
          'কঠিন দণ্ডে শব্দের বেগ',
          stage,
          rng,
          0,
          `একটি ধাতব দণ্ডের ইয়ং-এর গুণাঙ্ক $${c.Y}\\text{ Nm}^{-2}$ এবং ঘনত্ব $${c.rho}\\text{ kg m}^{-3}$ হলে দণ্ডটিতে শব্দের দ্রুতি কত?`,
          `$${c.ans}$`,
          c.wr.map((x) => `$${x}$`),
          '$v = \\sqrt{\\frac{Y}{\\rho}}$',
          'কঠিন মাধ্যমে শব্দের বেগ ইয়ং গুণাঙ্ক ও ঘনত্বের অনুপাতের বর্গমূল।',
          [
            `$\\frac{Y}{\\rho} = \\frac{${c.Y}}{${c.rho}} = ${c.ratio}$`,
            `$v = \\sqrt{${c.ratio}} = ${c.ans}$`,
          ]
        );
      },
    },
    {
      id: 'temp-kelvin-mult',
      label: 'শব্দের বেগ n গুণ করার তাপমাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, T: 1092, wr: ['546\\text{ K}', '819\\text{ K}', '2457\\text{ K}'] },
          { n: 3, T: 2457, wr: ['819\\text{ K}', '1092\\text{ K}', '2048\\text{ K}'] },
          { n: 4, T: 4368, wr: ['1092\\text{ K}', '2184\\text{ K}', '2457\\text{ K}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          67,
          'temp-kelvin-mult',
          'শব্দের বেগ n গুণ করার তাপমাত্রা',
          stage,
          rng,
          1,
          `কত পরম তাপমাত্রায় বায়ুতে শব্দের বেগ $0^\\circ\\text{C}$ তাপমাত্রার বেগের $${c.n}$ গুণ হবে?`,
          `$${c.T}\\text{ K}$`,
          c.wr.map((x) => `$${x}$`),
          '$T = n^2 T_0 \\; (T_0 = 273\\text{ K})$',
          'শব্দের বেগ $v \\propto \\sqrt{T}$ হওয়ায় $n$ গুণ বেগের জন্য কেলভিন তাপমাত্রা $n^2$ গুণ হতে হবে।',
          [`$T = ${c.n}^2 \\times 273 = ${c.n * c.n} \\times 273 = ${c.T}\\text{ K}$`]
        );
      },
    },
    {
      id: 'temp-celsius-inc',
      label: 'সেলসিয়াস তাপমাত্রায় শব্দের বেগ বৃদ্ধি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'প্রতি $1^\\circ\\text{C}$ তাপমাত্রা বৃদ্ধিতে বায়ুতে শব্দের বেগ কতটুকু বৃদ্ধি পায়?',
            ans: '$0.61\\text{ ms}^{-1}$',
            wr: ['$6.1\\text{ ms}^{-1}$', '$0.06\\text{ ms}^{-1}$', '$1.61\\text{ ms}^{-1}$'],
            step: '$v_\\theta = v_0 + 0.61\\theta \\implies \\Delta v = 0.61\\text{ ms}^{-1}$ প্রতি $^\\circ\\text{C}$।',
          },
          {
            prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় শব্দের বেগ $332\\text{ ms}^{-1}$ হলে $10^\\circ\\text{C}$ তাপমাত্রায় বেগ কত?',
            ans: '$338.1\\text{ ms}^{-1}$',
            wr: ['$332.6\\text{ ms}^{-1}$', '$342\\text{ ms}^{-1}$', '$325.9\\text{ ms}^{-1}$'],
            step: '$v_{10} = 332 + 0.61 \\times 10 = 338.1\\text{ ms}^{-1}$।',
          },
          {
            prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় শব্দের বেগ $332\\text{ ms}^{-1}$ হলে $20^\\circ\\text{C}$ তাপমাত্রায় বেগ কত?',
            ans: '$344.2\\text{ ms}^{-1}$',
            wr: ['$338.1\\text{ ms}^{-1}$', '$352\\text{ ms}^{-1}$', '$320.2\\text{ ms}^{-1}$'],
            step: '$v_{20} = 332 + 0.61 \\times 20 = 344.2\\text{ ms}^{-1}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          67,
          'temp-celsius-inc',
          'সেলসিয়াস তাপমাত্রায় শব্দের বেগ বৃদ্ধি',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$v_\\theta = v_0 + 0.61\\theta$',
          'বায়ুতে প্রতি ডিগ্রি সেলসিয়াস তাপমাত্রা বৃদ্ধিতে শব্দের বেগ $0.61\\text{ ms}^{-1}$ হারে বাড়ে।',
          [c.step]
        );
      },
    },
    {
      id: 'density-elast-ratio',
      label: 'স্থিতিস্থাপকতা ও ঘনত্বের অনুপাত থেকে বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eMult: '25000', rhoMult: '1000', ans: '5', wr: ['25', '\\frac{1}{5}', '\\frac{1}{25}'] },
          { eMult: '1600', rhoMult: '100', ans: '4', wr: ['16', '2', '8'] },
          { eMult: '900', rhoMult: '100', ans: '3', wr: ['9', '6', '\\frac{1}{3}'] },
          { eMult: '36000', rhoMult: '1000', ans: '6', wr: ['36', '12', '3'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          67,
          'density-elast-ratio',
          'স্থিতিস্থাপকতা ও ঘনত্বের অনুপাত থেকে বেগ',
          stage,
          rng,
          0,
          `কোনো মাধ্যমের স্থিতিস্থাপকতা বায়ুর $${c.eMult}$ গুণ এবং ঘনত্ব বায়ুর $${c.rhoMult}$ গুণ হলে ঐ মাধ্যমে শব্দের বেগ বায়ুতে বেগের কত গুণ?`,
          `$${c.ans}$ গুণ`,
          c.wr.map((x) => `$${x}$ গুণ`),
          '$\\frac{v_2}{v_1} = \\sqrt{\\frac{E_2/E_1}{\\rho_2/\\rho_1}}$',
          'বেগ স্থিতিস্থাপকতার বর্গমূলের সমানুপাতিক ও ঘনত্বের বর্গমূলের ব্যস্তানুপাতিক।',
          [`$\\frac{v_2}{v_1} = \\sqrt{\\frac{${c.eMult}}{${c.rhoMult}}} = ${c.ans}$`]
        );
      },
    },
    {
      id: 'refraction-const',
      label: 'মাধ্যম পরিবর্তনে অপরিবর্তিত ও পরিবর্তিত রাশি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি তরঙ্গ এক মাধ্যম থেকে অন্য মাধ্যমে প্রবেশ করলে নিচের কোন রাশিটি অপরিবর্তিত থাকে?',
            ans: 'কম্পাঙ্ক',
            wr: ['তরঙ্গদৈর্ঘ্য', 'বেগ', 'দিক'],
            why: 'কম্পাঙ্ক কেবল উৎসের ওপর নির্ভর করে, মাধ্যমের ওপর নয়।',
            step: 'মাধ্যম বদলালে বেগ ও তরঙ্গদৈর্ঘ্য বদলায়, কিন্তু কম্পাঙ্ক স্থির থাকে।',
          },
          {
            prompt: 'শব্দ তরঙ্গ বায়ু থেকে পানিতে প্রবেশ করলে কোন দুটি রাশি পরিবর্তিত হয়?',
            ans: 'বেগ ও তরঙ্গদৈর্ঘ্য',
            wr: ['কম্পাঙ্ক ও বেগ', 'কম্পাঙ্ক ও তরঙ্গদৈর্ঘ্য', 'বেগ, কম্পাঙ্ক ও তরঙ্গদৈর্ঘ্য'],
            why: 'পানিতে শব্দের বেগ বেড়ে যায়; $f$ স্থির থাকায় $\\lambda = v/f$-ও বেড়ে যায়।',
            step: 'কম্পাঙ্ক অপরিবর্তিত, কেবল বেগ ও তরঙ্গদৈর্ঘ্য পরিবর্তিত হয়।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          67,
          'refraction-const',
          'মাধ্যম পরিবর্তনে অপরিবর্তিত ও পরিবর্তিত রাশি',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$v = f\\lambda \\; (f = \\text{ধ্রুবক})$',
          c.why,
          [c.step]
        );
      },
    },
    {
      id: 'pressure-independence',
      label: 'বায়ুর চাপ ও ঋতুভেদে শব্দের বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'স্থির তাপমাত্রায় বায়ুর চাপ দ্বিগুণ করলে বায়ুতে শব্দের বেগের কী পরিবর্তন হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            wr: ['দ্বিগুণ হবে', 'অর্ধেক হবে', '$\\sqrt{2}$ গুণ হবে'],
            why: 'চাপ বাড়লে সমানুপাতে ঘনত্ব বাড়ে, ফলে $P/\\rho$ অনুপাত স্থির থাকে।',
            step: '$v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M}}$ চাপের ওপর অনির্ভরশীল।',
          },
          {
            prompt: 'গ্রীষ্মকালে বায়ুর তাপমাত্রা $35^\\circ\\text{C}$ এবং শীতকালে $10^\\circ\\text{C}$ হলে শীতকালে শব্দের বেগ কেমন হবে?',
            ans: 'গ্রীষ্মকালের তুলনায় কমবে',
            wr: ['গ্রীষ্মকালের তুলনায় বাড়বে', 'একই থাকবে', 'দ্বিগুণ হবে'],
            why: 'তাপমাত্রা কমলে $v \\propto \\sqrt{T}$ অনুযায়ী শব্দের বেগ কমে যায়।',
            step: '$T_{\\text{শীত}} < T_{\\text{গ্রীষ্ম}} \\implies v_{\\text{শীত}} < v_{\\text{গ্রীষ্ম}}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          67,
          'pressure-independence',
          'বায়ুর চাপ ও ঋতুভেদে শব্দের বেগ',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$v = \\sqrt{\\frac{\\gamma RT}{M}}$',
          c.why,
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 68 SMART: স্থির তরঙ্গ, টানা তার ও অর্গান নল (6 patterns)
  // =========================================================================
  68: [
    {
      id: 'standing-nn',
      label: 'পরপর দুটি নিস্পন্দ/সুস্পন্দ দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { d: '1\\text{ m}', lam: '200\\text{ cm}', wr: ['50\\text{ cm}', '100\\text{ cm}', '25\\text{ cm}'] },
          { d: '75\\text{ cm}', lam: '1.5\\text{ m}', wr: ['0.75\\text{ m}', '0.375\\text{ m}', '3.0\\text{ m}'] },
          { d: '20\\text{ cm}', lam: '40\\text{ cm}', wr: ['10\\text{ cm}', '20\\text{ cm}', '80\\text{ cm}'] },
          { d: '0.4\\text{ m}', lam: '0.8\\text{ m}', wr: ['0.2\\text{ m}', '1.6\\text{ m}', '0.4\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'standing-nn',
          'পরপর দুটি নিস্পন্দ/সুস্পন্দ দূরত্ব',
          stage,
          rng,
          0,
          `একটি স্থির তরঙ্গে পরপর দুটি নিস্পন্দ বিন্দুর মধ্যবর্তী দূরত্ব $${c.d}$ হলে এর তরঙ্গদৈর্ঘ্য কত?`,
          `$${c.lam}$`,
          c.wr.map((x) => `$${x}$`),
          '$d_{NN} = \\frac{\\lambda}{2} \\implies \\lambda = 2d_{NN}$',
          'পরপর দুটি নিস্পন্দ (বা সুস্পন্দ) বিন্দুর দূরত্ব অর্ধ-তরঙ্গদৈর্ঘ্যের সমান।',
          [`$\\lambda = 2 \\times ${c.d} = ${c.lam}$`]
        );
      },
    },
    {
      id: 'standing-na',
      label: 'সুস্পন্দ ও নিস্পন্দ বিন্দুর দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { d: '0.5\\text{ m}', lam: '2.0\\text{ m}', wr: ['1.0\\text{ m}', '0.5\\text{ m}', '3.0\\text{ m}'] },
          { d: '0.25\\text{ m}', lam: '1.0\\text{ m}', wr: ['0.5\\text{ m}', '2.0\\text{ m}', '0.25\\text{ m}'] },
          { d: '15\\text{ cm}', lam: '60\\text{ cm}', wr: ['30\\text{ cm}', '15\\text{ cm}', '120\\text{ cm}'] },
          { d: '0.1\\text{ m}', lam: '0.4\\text{ m}', wr: ['0.2\\text{ m}', '0.8\\text{ m}', '0.05\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'standing-na',
          'সুস্পন্দ ও নিস্পন্দ বিন্দুর দূরত্ব',
          stage,
          rng,
          0,
          `কোনো স্থির তরঙ্গে একটি সুস্পন্দ বিন্দু ও তার সংলগ্ন নিস্পন্দ বিন্দুর দূরত্ব $${c.d}$ হলে তরঙ্গদৈর্ঘ্য কত?`,
          `$${c.lam}$`,
          c.wr.map((x) => `$${x}$`),
          '$d_{NA} = \\frac{\\lambda}{4} \\implies \\lambda = 4d_{NA}$',
          'সুস্পন্দ ও নিস্পন্দ বিন্দুর মধ্যবর্তী দূরত্ব $\\frac{\\lambda}{4}$।',
          [`$\\lambda = 4 \\times ${c.d} = ${c.lam}$`]
        );
      },
    },
    {
      id: 'standing-vel',
      label: 'স্থির তরঙ্গের নিস্পন্দ দূরত্ব থেকে বেগ/কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 300, d: 1.5, v: 900, wr: ['450\\text{ ms}^{-1}', '200\\text{ ms}^{-1}', '600\\text{ ms}^{-1}'] },
          { f: 200, d: 0.8, v: 320, wr: ['160\\text{ ms}^{-1}', '640\\text{ ms}^{-1}', '250\\text{ ms}^{-1}'] },
          { f: 166, d: 1, v: 332, wr: ['166\\text{ ms}^{-1}', '664\\text{ ms}^{-1}', '83\\text{ ms}^{-1}'] },
          { f: 250, d: 0.7, v: 350, wr: ['175\\text{ ms}^{-1}', '700\\text{ ms}^{-1}', '500\\text{ ms}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'standing-vel',
          'স্থির তরঙ্গের নিস্পন্দ দূরত্ব থেকে বেগ',
          stage,
          rng,
          0,
          `$${c.f}\\text{ Hz}$ কম্পাঙ্কের দুটি বিপরীতমুখী তরঙ্গের উপরিপাতনে সৃষ্ট স্থির তরঙ্গে পরপর দুটি নিস্পন্দ বিন্দুর দূরত্ব $${c.d}\\text{ m}$। তরঙ্গের বেগ কত?`,
          `$${c.v}\\text{ ms}^{-1}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\lambda = 2d_{NN}, \\; v = f\\lambda$',
          'প্রথমে $\\lambda = 2d_{NN}$ বের করে $v = f\\lambda$ দিয়ে গুণ করতে হবে।',
          [
            `$\\lambda = 2 \\times ${c.d} = ${2 * c.d}\\text{ m}$`,
            `$v = ${c.f} \\times ${2 * c.d} = ${c.v}\\text{ ms}^{-1}$`,
          ]
        );
      },
    },
    {
      id: 'string-tension-freq',
      label: 'টানা তারে টান ও কম্পাঙ্কের সম্পর্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি টানা তারের টান $4$ গুণ বাড়ালে তারটির কম্পাঙ্ক কতগুণ হবে?',
            ans: '$2$ গুণ',
            wr: ['$4$ গুণ', '$16$ গুণ', 'অর্ধেক'],
            step: '$f \\propto \\sqrt{T} \\implies f\' = \\sqrt{4}\\,f = 2f$।',
          },
          {
            prompt: 'একটি টানা তারের টান দ্বিগুণ করলে তারটির কম্পাঙ্ক কতগুণ হবে?',
            ans: '$\\sqrt{2}$ গুণ',
            wr: ['$2$ গুণ', '$4$ গুণ', '$2\\sqrt{2}$ গুণ'],
            step: '$f\' = \\sqrt{2}\\,f$।',
          },
          {
            prompt: 'টানা তারের কম্পাঙ্ক $3$ গুণ করতে হলে টান কতগুণ বাড়াতে হবে?',
            ans: '$9$ গুণ',
            wr: ['$3$ গুণ', '$6$ গুণ', '$\\sqrt{3}$ গুণ'],
            step: '$T \\propto f^2 \\implies T\' = 3^2 T = 9T$।',
          },
          {
            prompt: 'একটি পিয়ানো তারের দৈর্ঘ্য $L$, মোট ভর $M$ এবং মূল কম্পাঙ্ক $f$ হলে তারে টান কত?',
            ans: '$4MLf^2$',
            wr: ['$\\frac{2Mf^2}{L}$', '$\\frac{4f^2L^3}{M}$', '$\\frac{4fM}{L}$'],
            step: '$f = \\frac{1}{2L}\\sqrt{\\frac{T}{M/L}} \\implies T = 4MLf^2$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'string-tension-freq',
          'টানা তারে টান ও কম্পাঙ্কের সম্পর্ক',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$f = \\frac{1}{2L}\\sqrt{\\frac{T}{\\mu}}$',
          'টানা তারের কম্পাঙ্ক টানের বর্গমূলের সমানুপাতিক ($f \\propto \\sqrt{T}$)।',
          [c.step]
        );
      },
    },
    {
      id: 'string-length-freq',
      label: 'টানা তারের দৈর্ঘ্য ও সর্বাধিক তরঙ্গদৈর্ঘ্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: '1.5\\text{ m}', lam: '3\\text{ m}', wr: ['1.5\\text{ m}', '0.75\\text{ m}', '6\\text{ m}'] },
          { L: '0.8\\text{ m}', lam: '1.6\\text{ m}', wr: ['0.8\\text{ m}', '0.4\\text{ m}', '3.2\\text{ m}'] },
          { L: '2.5\\text{ m}', lam: '5\\text{ m}', wr: ['2.5\\text{ m}', '1.25\\text{ m}', '10\\text{ m}'] },
          { L: '0.6\\text{ m}', lam: '1.2\\text{ m}', wr: ['0.6\\text{ m}', '0.3\\text{ m}', '2.4\\text{ m}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'string-length-freq',
          'টানা তারের দৈর্ঘ্য ও সর্বাধিক তরঙ্গদৈর্ঘ্য',
          stage,
          rng,
          1,
          `$${c.L}$ দৈর্ঘ্যের একটি টানা তারে উৎপন্ন স্থির তরঙ্গের সর্বাধিক তরঙ্গদৈর্ঘ্য কত?`,
          `$${c.lam}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\lambda_{\\max} = 2L$',
          'মূল সুরে তারের দুই প্রান্তে নিস্পন্দ ও মাঝে একটি সুস্পন্দ বিন্দু থাকে, তাই $L = \\frac{\\lambda_{\\max}}{2}$।',
          [`$\\lambda_{\\max} = 2 \\times ${c.L} = ${c.lam}$`]
        );
      },
    },
    {
      id: 'organ-pipe-open-closed',
      label: 'অর্গান নল ও মেল্ডির পরীক্ষা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'দুই মুখ খোলা একটি অর্গান নলের মূল সুরের কম্পাঙ্ক $f$। নলটির একমুখ বন্ধ করে দিলে মূল কম্পাঙ্ক কত হবে?',
            ans: '$0.5f$',
            wr: ['$f$', '$2f$', '$4f$'],
            step: '$f_{\\text{open}} = \\frac{v}{2L}$ এবং $f_{\\text{closed}} = \\frac{v}{4L} = 0.5f$।',
          },
          {
            prompt: 'একমুখ বন্ধ একটি অর্গান নলের মূল কম্পাঙ্ক $200\\text{ Hz}$। এর বন্ধ মুখ খুলে দিলে মূল কম্পাঙ্ক কত হবে?',
            ans: '$400\\text{ Hz}$',
            wr: ['$100\\text{ Hz}$', '$200\\text{ Hz}$', '$800\\text{ Hz}$'],
            step: '$f_{\\text{open}} = 2 f_{\\text{closed}} = 2 \\times 200 = 400\\text{ Hz}$।',
          },
          {
            prompt: 'সুরশলাকার সাথে সুতা বেঁধে অনুপ্রস্থ ও অনুদৈর্ঘ্য অবস্থায় কম্পন সৃষ্টি করলে অনুপ্রস্থ ও অনুদৈর্ঘ্য কম্পাঙ্কের অনুপাত কত?',
            ans: '$2:1$',
            wr: ['$1:2$', '$4:3$', '$1:4$'],
            step: 'অনুপ্রস্থ কম্পাঙ্ক $f$ ও অনুদৈর্ঘ্য কম্পাঙ্ক $f/2$, তাই অনুপাত $f : (f/2) = 2:1$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          68,
          'organ-pipe-open-closed',
          'অর্গান নল ও মেল্ডির পরীক্ষা',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$f_{\\text{closed}} = \\frac{1}{2}f_{\\text{open}}$',
          'একমুখ বন্ধ নলের মূল সুর দুই মুখ খোলা নলের অর্ধেক হয়।',
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 69 SMART: শব্দের তীব্রতা ও তীব্রতা লেভেল (6 patterns)
  // =========================================================================
  69: [
    {
      id: 'intensity-inv-sq',
      label: 'দূরত্ব ও তীব্রতার ব্যস্তবর্গীয় সূত্র',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, ans: '$\\frac{I}{4}$', wr: ['$\\frac{I}{2}$', '$2I$', '$4I$'] },
          { n: 3, ans: '$\\frac{I}{9}$', wr: ['$\\frac{I}{3}$', '$3I$', '$9I$'] },
          { n: 4, ans: '$\\frac{I}{16}$', wr: ['$\\frac{I}{4}$', '$4I$', '$\\frac{I}{8}$'] },
          { n: 5, ans: '$\\frac{I}{25}$', wr: ['$\\frac{I}{5}$', '$5I$', '$25I$'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'intensity-inv-sq',
          'দূরত্ব ও তীব্রতার ব্যস্তবর্গীয় সূত্র',
          stage,
          rng,
          0,
          `একটি বিন্দু উৎস থেকে $d$ দূরত্বে তরঙ্গের তীব্রতা $I$ হলে $${c.n}d$ দূরত্বে তীব্রতা কত হবে?`,
          c.ans,
          c.wr,
          '$I \\propto \\frac{1}{r^2}$',
          'দূরত্ব $n$ গুণ হলে তীব্রতা $\\frac{1}{n^2}$ গুণ হয়ে যায়।',
          [`$I' = \\frac{I}{${c.n}^2} = ${c.ans.slice(1, -1)}$`]
        );
      },
    },
    {
      id: 'db-from-intensity',
      label: 'তীব্রতা থেকে ডেসিবেল লেভেল নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 6, db: 60, wr: ['6\\text{ dB}', '40\\text{ dB}', '120\\text{ dB}'] },
          { k: 8, db: 40, wr: ['80\\text{ dB}', '50\\text{ dB}', '30\\text{ dB}'] },
          { k: 5, db: 70, wr: ['50\\text{ dB}', '-70\\text{ dB}', '7\\text{ dB}'] },
          { k: 7, db: 50, wr: ['70\\text{ dB}', '60\\text{ dB}', '5\\text{ dB}'] },
          { k: 4, db: 80, wr: ['40\\text{ dB}', '90\\text{ dB}', '8\\text{ dB}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'db-from-intensity',
          'তীব্রতা থেকে ডেসিবেল লেভেল নির্ণয়',
          stage,
          rng,
          1,
          `কোনো স্থানে শব্দের তীব্রতা $10^{-${c.k}}\\text{ Wm}^{-2}$ হলে শব্দের তীব্রতা লেভেল ডেসিবেলে কত?`,
          `$${c.db}\\text{ dB}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right) = 10(12 - k)\\text{ dB}$',
          '$I = 10^{-k}$ এবং $I_0 = 10^{-12}$ হলে $\\frac{I}{I_0} = 10^{12-k}$।',
          [`$\\beta = 10(12 - ${c.k}) = 10 \\times ${12 - c.k} = ${c.db}\\text{ dB}$`]
        );
      },
    },
    {
      id: 'intensity-from-db',
      label: 'ডেসিবেল থেকে শব্দের তীব্রতা নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { db: 60, k: 6, wr: ['10^{-12}\\text{ Wm}^{-2}', '10^{-8}\\text{ Wm}^{-2}', '10^{-4}\\text{ Wm}^{-2}'] },
          { db: 50, k: 7, wr: ['10^{-5}\\text{ Wm}^{-2}', '10^{-6}\\text{ Wm}^{-2}', '10^{-10}\\text{ Wm}^{-2}'] },
          { db: 40, k: 8, wr: ['10^{-4}\\text{ Wm}^{-2}', '10^{-6}\\text{ Wm}^{-2}', '10^{-10}\\text{ Wm}^{-2}'] },
          { db: 80, k: 4, wr: ['10^{-8}\\text{ Wm}^{-2}', '10^{-6}\\text{ Wm}^{-2}', '10^{-2}\\text{ Wm}^{-2}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'intensity-from-db',
          'ডেসিবেল থেকে শব্দের তীব্রতা নির্ণয়',
          stage,
          rng,
          1,
          `কোনো কক্ষে শব্দের তীব্রতা লেভেল $${c.db}\\text{ dB}$ হলে শব্দের তীব্রতা কত?`,
          `$10^{-${c.k}}\\text{ Wm}^{-2}$`,
          c.wr.map((x) => `$${x}$`),
          '$I = I_0 \\cdot 10^{\\beta/10} = 10^{\\beta/10 - 12}\\text{ Wm}^{-2}$',
          'ডেসিবেল মানকে $10$ দিয়ে ভাগ করে $12$ থেকে বিয়োগ করলেই ঋণাত্মক ঘাত মেলে।',
          [`$I = 10^{-12} \\times 10^{${c.db / 10}} = 10^{-${c.k}}\\text{ Wm}^{-2}$`]
        );
      },
    },
    {
      id: 'db-multiple-sources',
      label: 'একাধিক উৎসে ডেসিবেল বৃদ্ধি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { from: '১টি ইঞ্জিনের জায়গায় ২টি', ratio: '2', ddb: '3\\text{ dB}', wr: ['2\\text{ dB}', '6\\text{ dB}', '10\\text{ dB}'] },
          { from: '১০০০ লোকের জায়গায় ১০,০০০', ratio: '10', ddb: '10\\text{ dB}', wr: ['1\\text{ dB}', '20\\text{ dB}', '3\\text{ dB}'] },
          { from: '১টি স্পিকারের জায়গায় ১০০টি', ratio: '100', ddb: '20\\text{ dB}', wr: ['10\\text{ dB}', '100\\text{ dB}', '30\\text{ dB}'] },
          { from: 'তীব্রতা $10^{0.1}$ গুণ', ratio: '10^{0.1}', ddb: '1\\text{ dB}', wr: ['10\\text{ dB}', '0.1\\text{ dB}', '3\\text{ dB}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'db-multiple-sources',
          'একাধিক উৎসে ডেসিবেল বৃদ্ধি',
          stage,
          rng,
          1,
          `একই ধরনের উৎসে ${c.from} চালু/সমাগম হলে শব্দের তীব্রতা লেভেল কতটুকু বৃদ্ধি পাবে?`,
          `$${c.ddb}$`,
          c.wr.map((x) => `$${x}$`),
          '$\\Delta\\beta = 10\\log_{10}\\left(\\frac{I_2}{I_1}\\right)$',
          'তীব্রতার অনুপাতের সাধারণ লগারিদমকে $10$ দিয়ে গুণ করলেই ডেসিবেল বৃদ্ধি পাওয়া যায়।',
          [`$\\Delta\\beta = 10\\log_{10}(${c.ratio}) = ${c.ddb}$`]
        );
      },
    },
    {
      id: 'bel-to-db',
      label: 'শ্রাব্যতার প্রান্তিক ও একক যাচাই',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'মানুষের কান সবচেয়ে মৃদু যে শব্দ শুনতে পায় তার প্রমাণ তীব্রতা কত?',
            ans: '$10^{-12}\\text{ W m}^{-2}$',
            wr: ['$10^{-6}\\text{ W m}^{-2}$', '$10^{-8}\\text{ W m}^{-2}$', '$10^{-10}\\text{ W m}^{-2}$'],
            step: 'শ্রাব্যতার প্রান্তিক তীব্রতা $I_0 = 10^{-12}\\text{ W m}^{-2}$।',
          },
          {
            prompt: 'শ্রাব্যতার প্রান্তিকে (Threshold of hearing) শব্দের তীব্রতা লেভেল কত?',
            ans: '$0\\text{ dB}$',
            wr: ['$1\\text{ dB}$', '$10\\text{ dB}$', '$-12\\text{ dB}$'],
            step: '$I = I_0$ হলে $\\beta = 10\\log_{10}(1) = 0\\text{ dB} = 0\\text{ বেল}$।',
          },
          {
            prompt: 'শব্দের তীব্রতা ও তীব্রতা লেভেলের SI একক যথাক্রমে কোনটি?',
            ans: '$\\text{W m}^{-2}$ ও $\\text{dB}$',
            wr: ['$\\text{dB}$ ও $\\text{W m}^{-2}$', '$\\text{W m}^2$ ও $\\text{Hz}$', '$\\text{W/m}$ ও $\\text{dB}$'],
            step: 'তীব্রতা $= \\text{ক্ষমতা/ক্ষেত্রফল} = \\text{W m}^{-2}$ এবং তীব্রতা লেভেল = ডেসিবেল ($\\text{dB}$)।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'bel-to-db',
          'শ্রাব্যতার প্রান্তিক ও একক যাচাই',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$I_0 = 10^{-12}\\text{ W m}^{-2} \\iff 0\\text{ dB}$',
          'প্রমাণ তীব্রতা $I_0$-এর সাপেক্ষেই ডেসিবেল স্কেলের শূন্য নির্ধারিত।',
          [c.step]
        );
      },
    },
    {
      id: 'amp-intensity',
      label: 'বিস্তার ও তীব্রতার বর্গীয় সম্পর্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, mult: 4, wr: ['2', '8', '16'] },
          { n: 3, mult: 9, wr: ['3', '6', '27'] },
          { n: 4, mult: 16, wr: ['4', '8', '64'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          69,
          'amp-intensity',
          'বিস্তার ও তীব্রতার বর্গীয় সম্পর্ক',
          stage,
          rng,
          0,
          `একটি শব্দ তরঙ্গের বিস্তার $${c.n}$ গুণ করলে শব্দের তীব্রতা কতগুণ হবে?`,
          `$${c.mult}$ গুণ`,
          c.wr.map((x) => `$${x}$ গুণ`),
          '$I \\propto A^2$',
          'তরঙ্গের তীব্রতা বিস্তারের বর্গের সমানুপাতিক।',
          [`$I' = (${c.n})^2 I = ${c.mult}I$`]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 70 SMART: তরঙ্গের প্রকারভেদ, সমবর্তন, শ্রাব্যতার সীমা ও EM তরঙ্গ (6 patterns)
  // =========================================================================
  70: [
    {
      id: 'em-b0-from-e0',
      label: 'তড়িৎক্ষেত্র থেকে চৌম্বকক্ষেত্র ($B_0 = E_0/c$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { E: '1.5\\text{ MVm}^{-1}', Esi: '1.5 \\times 10^6', B: '5.0 \\times 10^{-3}\\text{ T}', wr: ['3.0 \\times 10^{-3}\\text{ T}', '4.0 \\times 10^{-3}\\text{ T}', '1.5 \\times 10^{-3}\\text{ T}'] },
          { E: '3.0\\text{ MVm}^{-1}', Esi: '3.0 \\times 10^6', B: '1.0 \\times 10^{-2}\\text{ T}', wr: ['1.0 \\times 10^{-3}\\text{ T}', '3.0 \\times 10^{-2}\\text{ T}', '9.0 \\times 10^{-3}\\text{ T}'] },
          { E: '6.0\\text{ kVm}^{-1}', Esi: '6.0 \\times 10^3', B: '2.0 \\times 10^{-5}\\text{ T}', wr: ['2.0 \\times 10^{-4}\\text{ T}', '6.0 \\times 10^{-5}\\text{ T}', '1.8 \\times 10^{-5}\\text{ T}'] },
          { E: '900\\text{ Vm}^{-1}', Esi: '9.0 \\times 10^2', B: '3.0 \\times 10^{-6}\\text{ T}', wr: ['3.0 \\times 10^{-5}\\text{ T}', '9.0 \\times 10^{-6}\\text{ T}', '2.7 \\times 10^{-6}\\text{ T}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'em-b0-from-e0',
          'তড়িৎক্ষেত্র থেকে চৌম্বকক্ষেত্র নির্ণয়',
          stage,
          rng,
          1,
          `শূন্যস্থানে অগ্রগামী একটি তড়িৎচুম্বকীয় তরঙ্গের সর্বোচ্চ তড়িৎক্ষেত্র $E_0 = ${c.E}$ হলে সর্বোচ্চ চৌম্বকক্ষেত্র $B_0$ কত?`,
          `$${c.B}$`,
          c.wr.map((x) => `$${x}$`),
          '$B_0 = \\frac{E_0}{c}, \\quad c = 3 \\times 10^8\\text{ ms}^{-1}$',
          'তড়িৎক্ষেত্রের বিস্তারকে আলোর বেগ $3\\times 10^8$ দিয়ে ভাগ করলেই $B_0$ পাওয়া যায়।',
          [`$B_0 = \\frac{${c.Esi}}{3 \\times 10^8} = ${c.B}$`]
        );
      },
    },
    {
      id: 'em-e0-from-b0',
      label: 'চৌম্বকক্ষেত্র থেকে তড়িৎক্ষেত্র ($E_0 = cB_0$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { B: '2.0 \\times 10^{-6}\\text{ T}', E: '600\\text{ Vm}^{-1}', wr: ['300\\text{ Vm}^{-1}', '60\\text{ Vm}^{-1}', '6000\\text{ Vm}^{-1}'] },
          { B: '5.0 \\times 10^{-7}\\text{ T}', E: '150\\text{ Vm}^{-1}', wr: ['15\\text{ Vm}^{-1}', '300\\text{ Vm}^{-1}', '1500\\text{ Vm}^{-1}'] },
          { B: '1.0 \\times 10^{-5}\\text{ T}', E: '3000\\text{ Vm}^{-1}', wr: ['300\\text{ Vm}^{-1}', '30\\text{ Vm}^{-1}', '1000\\text{ Vm}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'em-e0-from-b0',
          'চৌম্বকক্ষেত্র থেকে তড়িৎক্ষেত্র নির্ণয়',
          stage,
          rng,
          1,
          `একটি তড়িৎচুম্বকীয় তরঙ্গের সর্বোচ্চ চৌম্বকক্ষেত্র $B_0 = ${c.B}$ হলে সর্বোচ্চ তড়িৎক্ষেত্র $E_0$ কত?`,
          `$${c.E}$`,
          c.wr.map((x) => `$${x}$`),
          '$E_0 = c B_0$',
          '$B_0$-কে আলোর বেগ $3 \\times 10^8\\text{ ms}^{-1}$ দিয়ে গুণ করলেই $E_0$ পাওয়া যায়।',
          [`$E_0 = (3 \\times 10^8) \\times (${c.B.replace('\\text{ T}', '')}) = ${c.E}$`]
        );
      },
    },
    {
      id: 'audible-range',
      label: 'শ্রাব্যতা, ইনফ্রাসনিক ও আল্ট্রাসনিক সীমা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'মানুষের শ্রাব্যতার কম্পাঙ্ক সীমা কত?',
            ans: '$20\\text{ Hz} - 20\\text{ kHz}$',
            wr: ['$20\\text{ Hz} - 20\\text{ MHz}$', '$< 20\\text{ Hz}$', '$> 20\\text{ kHz}$'],
            step: 'মানুষের কান $20\\text{ Hz}$ থেকে $20,000\\text{ Hz}$ ($20\\text{ kHz}$) পর্যন্ত শব্দ শুনতে পায়।',
          },
          {
            prompt: 'ইনফ্রাসনিক (শব্দেতর) শব্দের কম্পাঙ্ক কত?',
            ans: '$20\\text{ Hz}$-এর কম',
            wr: ['$20\\text{ kHz}$-এর বেশি', '$20\\text{ Hz} - 20\\text{ kHz}$', '$200\\text{ kHz}$'],
            step: '$20\\text{ Hz}$-এর নিচের কম্পাঙ্ককে ইনফ্রাসনিক শব্দ বলে।',
          },
          {
            prompt: 'আল্ট্রাসনিক (শব্দোত্তর) তরঙ্গের কম্পাঙ্ক কত?',
            ans: '$20\\text{ kHz}$-এর বেশি',
            wr: ['$20\\text{ Hz}$-এর কম', '$20\\text{ Hz} - 200\\text{ Hz}$', '$2\\text{ kHz}$-এর কম'],
            step: '$20\\text{ kHz}$-এর উপরের কম্পাঙ্ককে আল্ট্রাসনিক তরঙ্গ বলে।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'audible-range',
          'শ্রাব্যতা, ইনফ্রাসনিক ও আল্ট্রাসনিক সীমা',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$f_{\\text{infra}} < 20\\text{ Hz} \\le f_{\\text{audible}} \\le 20\\text{ kHz} < f_{\\text{ultra}}$',
          'শ্রাব্য সীমার নিচে ইনফ্রাসনিক ও উপরে আল্ট্রাসনিক।',
          [c.step]
        );
      },
    },
    {
      id: 'polarization-type',
      label: 'অনুপ্রস্থ, অনুদৈর্ঘ্য ও সমবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'নিচের কোন তরঙ্গটির সমবর্তন (Polarization) সম্ভব নয়?',
            ans: 'শব্দ তরঙ্গ',
            wr: ['আলোক তরঙ্গ', 'বেতার তরঙ্গ', 'এক্স-রশ্মি'],
            step: 'শব্দ বায়ুতে অনুদৈর্ঘ্য তরঙ্গ হওয়ায় এর সমবর্তন ঘটে না।',
          },
          {
            prompt: 'নিচের কোন ভৌত প্রক্রিয়াটি শব্দ তরঙ্গ দ্বারা প্রদর্শিত হয় না?',
            ans: 'সমবর্তন',
            wr: ['প্রতিসরণ', 'ব্যতিচার', 'অপবর্তন'],
            step: 'অনুদৈর্ঘ্য তরঙ্গ প্রতিসরণ, ব্যতিচার ও অপবর্তন দেখালেও সমবর্তন দেখায় না।',
          },
          {
            prompt: 'নিচের কোনটি অনুপ্রস্থ তরঙ্গ নয়?',
            ans: 'বায়ুতে শব্দ তরঙ্গ',
            wr: ['আলোক তরঙ্গ', 'বেতার তরঙ্গ', 'পানির উপরিভাগের তরঙ্গ'],
            step: 'বায়ুতে শব্দ তরঙ্গ একটি অনুদৈর্ঘ্য (লম্বিক) তরঙ্গ।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'polarization-type',
          'অনুপ্রস্থ, অনুদৈর্ঘ্য ও সমবর্তন',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          'সমবর্তন $\\iff$ কেবল অনুপ্রস্থ তরঙ্গ',
          'অনুপ্রস্থ তরঙ্গই কেবল সমবর্তিত করা যায়; অনুদৈর্ঘ্য শব্দ তরঙ্গ নয়।',
          [c.step]
        );
      },
    },
    {
      id: 'vibgyor-order',
      label: 'দৃশ্যমান বর্ণালী ও বেতার তরঙ্গ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'দৃশ্যমান তড়িৎচুম্বকীয় বর্ণালীতে (কম তরঙ্গদৈর্ঘ্য থেকে বেশি) রঙের সঠিক ক্রম কোনটি?',
            ans: 'Violet–Indigo–Blue–Green–Yellow–Orange–Red',
            wr: [
              'Violet–Blue–Indigo–Green–Yellow–Orange–Red',
              'Red–Yellow–Orange–Green–Blue–Indigo–Violet',
              'Blue–Violet–Indigo–Green–Orange–Yellow–Red',
            ],
            step: 'সঠিক ক্রম VIBGYOR: বেগুনি–নীল–আসমানি–সবুজ–হলুদ–কমলা–লাল।',
          },
          {
            prompt: 'নিচের কোনটি বেতার তরঙ্গের (Radio wave) উপবিভাগ নয়?',
            ans: 'সুর তরঙ্গ',
            wr: ['মাইক্রো তরঙ্গ', 'রাডার তরঙ্গ', 'টেলিভিশন তরঙ্গ'],
            step: 'সুর তরঙ্গ একটি যান্ত্রিক শব্দ তরঙ্গ, তড়িৎচুম্বকীয় বেতার তরঙ্গ নয়।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'vibgyor-order',
          'দৃশ্যমান বর্ণালী ও বেতার তরঙ্গ',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          'VIBGYOR: $\\lambda_V < \\lambda_I < \\lambda_B < \\lambda_G < \\lambda_Y < \\lambda_O < \\lambda_R$',
          'তড়িৎচুম্বকীয় বর্ণালী ও যান্ত্রিক শব্দ তরঙ্গের পার্থক্য জানা জরুরি।',
          [c.step]
        );
      },
    },
    {
      id: 'dispersion-medium',
      label: 'বিচ্ছুরক মাধ্যম ও তরঙ্গদৈর্ঘ্যের সংজ্ঞা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'নিচের কোনটি বিচ্ছুরক মাধ্যম (Dispersive medium) নয়?',
            ans: 'বায়ু',
            wr: ['কাঁচ', 'পানি', 'গ্লিসারিন'],
            step: 'বায়ুতে প্রায় সব রঙের আলোর বেগ সমান হওয়ায় এটি অবিচ্ছুরক মাধ্যম।',
          },
          {
            prompt: 'তরঙ্গ প্রবাহের অভিমুখে পরপর যে দুটি বিন্দুতে বস্তুকণা সমদশায় পতিত হয় তাদের মধ্যবর্তী দূরত্বকে কী বলে?',
            ans: 'তরঙ্গদৈর্ঘ্য',
            wr: ['বিস্তার', 'দশা', 'কম্পাঙ্ক'],
            step: 'সমদশায় অবস্থিত পরপর দুটি কণার দূরত্বই তরঙ্গদৈর্ঘ্য ($\\lambda$)।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          70,
          'dispersion-medium',
          'বিচ্ছুরক মাধ্যম ও তরঙ্গদৈর্ঘ্যের সংজ্ঞা',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          'অবিচ্ছুরক মাধ্যম: বায়ু ও শূন্যস্থান',
          'মৌলিক সংজ্ঞা ও মাধ্যমের আলোক ধর্ম থেকে সরাসরি উত্তর পাওয়া যায়।',
          [c.step]
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 71 SMART: বীট, ডপলার ক্রিয়া, অষ্টক, ত্রয়ী ও সুশ্রাব্য শব্দ (6 patterns)
  // =========================================================================
  71: [
    {
      id: 'beat-basic',
      label: 'প্রতি সেকেন্ডে বীট সংখ্যা নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f1: 220, f2: 210, n: 10, wr: ['430', '220', '210'] },
          { f1: 256, f2: 250, n: 6, wr: ['506', '12', '3'] },
          { f1: 384, f2: 380, n: 4, wr: ['764', '8', '2'] },
          { f1: 512, f2: 505, n: 7, wr: ['1017', '14', '5'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'beat-basic',
          'প্রতি সেকেন্ডে বীট সংখ্যা নির্ণয়',
          stage,
          rng,
          0,
          `দুটি সুরশলাকার কম্পাঙ্ক যথাক্রমে $${c.f1}\\text{ Hz}$ ও $${c.f2}\\text{ Hz}$। একত্রে শব্দায়িত করলে প্রতি সেকেন্ডে কতটি বীট উৎপন্ন হবে?`,
          `$${c.n}$`,
          c.wr.map((x) => `$${x}$`),
          '$N = |f_1 - f_2|$',
          'প্রতি সেকেন্ডে বীট সংখ্যা দুটি উৎসের কম্পাঙ্কের পার্থক্যের সমান।',
          [`$N = |${c.f1} - ${c.f2}| = ${c.n}$`]
        );
      },
    },
    {
      id: 'beat-filing-wax',
      label: 'ঘষা বা মোম লাগিয়ে অজানা কম্পাঙ্ক নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'A ও B সুরশলাকা একত্রে $5$টি বীট দেয়। A-কে ঘষে ক্ষয় করলে বীট কমে $1$টি হয়। $f_B = 320\\text{ Hz}$ হলে $f_A$ কত?',
            ans: '$315\\text{ Hz}$',
            wr: ['$325\\text{ Hz}$', '$320\\text{ Hz}$', '$319\\text{ Hz}$'],
            step: 'ঘষলে $f_A$ বাড়ে; বীট কমায় $f_A < f_B \\implies f_A = 320 - 5 = 315\\text{ Hz}$।',
          },
          {
            prompt: 'A ও B সুরশলাকা একত্রে $4$টি বীট দেয়। A-তে মোম লাগালে বীট কমে $2$টি হয়। $f_B = 256\\text{ Hz}$ হলে $f_A$ কত?',
            ans: '$260\\text{ Hz}$',
            wr: ['$252\\text{ Hz}$', '$258\\text{ Hz}$', '$254\\text{ Hz}$'],
            step: 'মোম লাগালে $f_A$ কমে; বীট কমায় $f_A > f_B \\implies f_A = 256 + 4 = 260\\text{ Hz}$।',
          },
          {
            prompt: 'A ও B একত্রে $6$টি বীট উৎপন্ন করে। A-কে সামান্য ঘষলে বীট বেড়ে $8$টি হয়। $f_B = 300\\text{ Hz}$ হলে $f_A$ কত?',
            ans: '$306\\text{ Hz}$',
            wr: ['$294\\text{ Hz}$', '$308\\text{ Hz}$', '$292\\text{ Hz}$'],
            step: 'ঘষলে $f_A$ বাড়ে; এতে বীট আরও বেড়ে যাওয়ায় $f_A > f_B \\implies f_A = 300 + 6 = 306\\text{ Hz}$।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'beat-filing-wax',
          'ঘষা বা মোম লাগিয়ে অজানা কম্পাঙ্ক নির্ণয়',
          stage,
          rng,
          0,
          c.prompt,
          c.ans,
          c.wr,
          '$f_A = f_B \\pm N$ (ঘষলে $f\\uparrow$, মোমে $f\\downarrow$)',
          'কম্পাঙ্ক বাড়িয়ে বা কমিয়ে বীট কমছে না বাড়ছে তা দেখেই সঠিক মান নির্ধারিত হয়।',
          [c.step]
        );
      },
    },
    {
      id: 'doppler-approaching-source',
      label: 'ডপলার ক্রিয়া: আগমনশীল উৎস',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vs: 25, v: 325, f0: 600, fp: 650, wr: ['550\\text{ Hz}', '625\\text{ Hz}', '700\\text{ Hz}'] },
          { vs: 30, v: 330, f0: 500, fp: 550, wr: ['450\\text{ Hz}', '530\\text{ Hz}', '600\\text{ Hz}'] },
          { vs: 20, v: 340, f0: 320, fp: 340, wr: ['300\\text{ Hz}', '360\\text{ Hz}', '310\\text{ Hz}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'doppler-approaching-source',
          'ডপলার ক্রিয়া: আগমনশীল উৎস',
          stage,
          rng,
          1,
          `একটি ট্রেন $${c.f0}\\text{ Hz}$ হুইসেল বাজিয়ে $${c.vs}\\text{ ms}^{-1}$ বেগে স্থির শ্রোতার দিকে আসছে। বাতাসে শব্দের বেগ $${c.v}\\text{ ms}^{-1}$ হলে শ্রুত কম্পাঙ্ক কত?`,
          `$${c.fp}\\text{ Hz}$`,
          c.wr.map((x) => `$${x}$`),
          "$f' = f\\left(\\frac{v}{v - v_s}\\right)$",
          'উৎস স্থির শ্রোতার দিকে এগোলে হরে $v - v_s$ বসে এবং শ্রুত কম্পাঙ্ক বাড়ে।',
          [`$f' = ${c.f0} \\times \\frac{${c.v}}{${c.v} - ${c.vs}} = ${c.f0} \\times \\frac{${c.v}}{${c.v - c.vs}} = ${c.fp}\\text{ Hz}$`]
        );
      },
    },
    {
      id: 'doppler-both-moving',
      label: 'ডপলার ক্রিয়া: উৎস ও শ্রোতা উভয় গতিশীল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { vo: 10, vs: 20, f: 480, v: 340, fp: 525, wr: ['480\\text{ Hz}', '500\\text{ Hz}', '440\\text{ Hz}'] },
          { vo: 20, vs: 20, f: 320, v: 340, fp: 360, wr: ['320\\text{ Hz}', '340\\text{ Hz}', '280\\text{ Hz}'] },
          { vo: 10, vs: 30, f: 300, v: 330, fp: 340, wr: ['300\\text{ Hz}', '320\\text{ Hz}', '360\\text{ Hz}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'doppler-both-moving',
          'ডপলার ক্রিয়া: উৎস ও শ্রোতা উভয় গতিশীল',
          stage,
          rng,
          1,
          `একজন শ্রোতা $${c.vo}\\text{ ms}^{-1}$ ও একটি ট্রেন $${c.vs}\\text{ ms}^{-1}$ বেগে পরস্পরের দিকে আসছে। সাইরেনের কম্পাঙ্ক $${c.f}\\text{ Hz}$ ও শব্দের বেগ $${c.v}\\text{ ms}^{-1}$ হলে শ্রুত কম্পাঙ্ক কত?`,
          `$${c.fp}\\text{ Hz}$`,
          c.wr.map((x) => `$${x}$`),
          "$f' = f\\left(\\frac{v + v_o}{v - v_s}\\right)$",
          'পরস্পরের দিকে এলে লবে $(v + v_o)$ ও হরে $(v - v_s)$ বসে।',
          [`$f' = ${c.f} \\times \\frac{${c.v} + ${c.vo}}{${c.v} - ${c.vs}} = ${c.f} \\times \\frac{${c.v + c.vo}}{${c.v - c.vs}} = ${c.fp}\\text{ Hz}$`]
        );
      },
    },
    {
      id: 'doppler-find-vs',
      label: 'ডপলার ক্রিয়া থেকে উৎসের বেগ নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 2000, fp: 2100, v: 336, vs: 16, wr: ['8\\text{ ms}^{-1}', '24\\text{ ms}^{-1}', '4\\text{ ms}^{-1}'] },
          { f: 600, fp: 650, v: 325, vs: 25, wr: ['15\\text{ ms}^{-1}', '50\\text{ ms}^{-1}', '20\\text{ ms}^{-1}'] },
          { f: 300, fp: 330, v: 330, vs: 30, wr: ['15\\text{ ms}^{-1}', '20\\text{ ms}^{-1}', '60\\text{ ms}^{-1}'] },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'doppler-find-vs',
          'ডপলার ক্রিয়া থেকে উৎসের বেগ নির্ণয়',
          stage,
          rng,
          1,
          `স্থির শ্রোতা $${c.f}\\text{ Hz}$ হর্নের কম্পাঙ্ক $${c.fp}\\text{ Hz}$ শুনতে পান। বাতাসে শব্দের বেগ $${c.v}\\text{ ms}^{-1}$ হলে গাড়িটি শ্রোতার দিকে কত বেগে আসছে?`,
          `$${c.vs}\\text{ ms}^{-1}$`,
          c.wr.map((x) => `$${x}$`),
          "$v_s = v\\left(1 - \\frac{f}{f'}\\right)$",
          'শ্রুত কম্পাঙ্ক প্রকৃত কম্পাঙ্কের চেয়ে বেশি, তাই উৎস শ্রোতার দিকে আসছে।',
          [`$v_s = ${c.v} \\times \\frac{${c.fp} - ${c.f}}{${c.fp}} = ${c.vs}\\text{ ms}^{-1}$`]
        );
      },
    },
    {
      id: 'octave-triad',
      label: 'অষ্টক, ত্রয়ী, অর্ধসুর ও সুশ্রাব্য শব্দ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি অর্গান নলের মূল সুরের কম্পাঙ্ক $256\\text{ Hz}$ হলে এর অষ্টক (Octave) কত?',
            ans: '$512\\text{ Hz}$',
            wr: ['$256\\text{ Hz}$', '$768\\text{ Hz}$', '$2048\\text{ Hz}$'],
            step: 'অষ্টক $= 2f = 2 \\times 256 = 512\\text{ Hz}$।',
          },
          {
            prompt: 'ত্রয়ীর (Major triad) ক্ষেত্রে তিনটি সুরের কম্পাঙ্কের অনুপাত কত?',
            ans: '$4:5:6$',
            wr: ['$2:3:9$', '$3:9:5$', '$5:6:7$'],
            step: 'স্বরগ্রামে ত্রয়ীর কম্পাঙ্ক অনুপাত $4:5:6$।',
          },
          {
            prompt: 'অর্ধসুরের (Semitone) সুরানুপাত কত?',
            ans: '$16:15$',
            wr: ['$8:9$', '$10:9$', '$6:5$'],
            step: 'অর্ধসুরের কম্পাঙ্ক অনুপাত $16:15$।',
          },
          {
            prompt: 'উৎসের কম্পন নিয়মিত ও পর্যায়বৃত্ত হলে যে শব্দের সৃষ্টি হয় তাকে কী বলে?',
            ans: 'সুশ্রাব্য শব্দ',
            wr: ['কোলাহল', 'তীক্ষ্ণতা', 'অতিস্বন'],
            step: 'নিয়মিত ও পর্যায়বৃত্ত কম্পন থেকে সুশ্রাব্য শব্দ (Musical sound) তৈরি হয়।',
          },
        ];
        const c = pick(cases, rng);
        return makeSmartQ(
          71,
          'octave-triad',
          'অষ্টক, ত্রয়ী, অর্ধসুর ও সুশ্রাব্য শব্দ',
          stage,
          rng,
          1,
          c.prompt,
          c.ans,
          c.wr,
          '$\\text{অষ্টক} = 2f, \\; \\text{ত্রয়ী} = 4:5:6, \\; \\text{অর্ধসুর} = 16:15$',
          'সংগীতের স্বরগ্রাম সম্পর্কিত অনুপাতগুলো সরাসরি মুখস্থ থাকলে ১ সেকেন্ডে উত্তর দেওয়া যায়।',
          [c.step]
        );
      },
    },
  ],
};
