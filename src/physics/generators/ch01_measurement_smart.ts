import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * Physics 1st Paper — Chapter 1: ভৌত জগৎ ও পরিমাপ
 * 24 Parametric 3-Stage Smart Practice Patterns (Types 121..124 × 6 patterns).
 * ZERO Agri mentions anywhere.
 */

export const CH01_MEASUREMENT_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 121: মৌলিক ও লব্ধ রাশি, SI একক ও একক রূপান্তর (6 patterns)
  // =========================================================================
  121: [
    {
      id: 'm121-base-vs-derived',
      label: 'মৌলিক বনাম লব্ধ রাশি ও একক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোনটি SI মৌলিক একক?',
            ans: 'অ্যাম্পিয়ার ($\\text{A}$)',
            wrong: ['কুলম্ব ($\\text{C}$)', 'ভোল্ট ($\\text{V}$)', 'ওহম ($\\Omega$)'],
            why: 'তড়িৎ প্রবাহের একক অ্যাম্পিয়ার মৌলিক একক; বাকিগুলো লব্ধ একক।',
          },
          {
            q: 'নিচের কোনটি SI মৌলিক একক?',
            ans: 'ক্যান্ডেলা ($\\text{cd}$)',
            wrong: ['লুমেন ($\\text{lm}$)', 'লাক্স ($\\text{lx}$)', 'ওয়াট ($\\text{W}$)'],
            why: 'দীপন তীব্রতার SI মৌলিক একক হলো ক্যান্ডেলা ($\\text{cd}$)।',
          },
          {
            q: 'নিচের কোনটি মৌলিক রাশি নয়?',
            ans: 'তড়িৎ বিভব',
            wrong: ['তাপমাত্রা', 'পদার্থের পরিমাণ', 'দীপন তীব্রতা'],
            why: 'তড়িৎ বিভব ($V = W/q$) একটি লব্ধ রাশি।',
          },
          {
            q: 'নিচের কোনটি মৌলিক রাশি নয়?',
            ans: 'ঘনত্ব',
            wrong: ['ভর', 'সময়', 'তড়িৎ প্রবাহ'],
            why: 'ঘনত্ব ($\\rho = m/V$) ভর ও দৈর্ঘ্য থেকে লব্ধ।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm121-p1',
          typeId: 121,
          formulaIndex: 0,
          formulaLabel: '৭টি মৌলিক SI রাশি ও একক',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\text{m, kg, s, K, A, cd, mol}$ — ৭টি মৌলিক একক',
            whyThisValue: c.why,
            steps: ['৭টি মৌলিক রাশি ছাড়া বাকি সকল ভৌত রাশি ও একক লব্ধ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm121-micro-convert',
      label: 'ক্ষুদ্র দৈর্ঘ্য রূপান্তর ($\\text{nm}, \\text{\\AA}, \\mu\\text{m}, \\text{fm}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            n: 5,
            q: '$5\\text{ nm}$ সমান কত অ্যাংস্ট্রম ($\\text{\\AA}$)?',
            ans: '$50\\text{ \\AA}$',
            wrong: ['$5\\text{ \\AA}$', '$0.5\\text{ \\AA}$', '$500\\text{ \\AA}$'],
            step: '$1\\text{ nm} = 10\\text{ \\AA} \\Rightarrow 5\\text{ nm} = 50\\text{ \\AA}$।',
          },
          {
            n: 2,
            q: '$2\\text{ nm}$ সমান কত মাইক্রোমিটার ($\\mu\\text{m}$)?',
            ans: '$0.002\\,\\mu\\text{m}$',
            wrong: ['$0.02\\,\\mu\\text{m}$', '$0.2\\,\\mu\\text{m}$', '$2000\\,\\mu\\text{m}$'],
            step: '$1\\text{ nm} = 10^{-3}\\,\\mu\\text{m} \\Rightarrow 2\\text{ nm} = 0.002\\,\\mu\\text{m}$।',
          },
          {
            n: 4,
            q: '$4\\,\\mu\\text{m}$ সমান কত ন্যানোমিটার ($\\text{nm}$)?',
            ans: '$4000\\text{ nm}$',
            wrong: ['$400\\text{ nm}$', '$40\\text{ nm}$', '$0.004\\text{ nm}$'],
            step: '$1\\,\\mu\\text{m} = 10^3\\text{ nm} \\Rightarrow 4\\,\\mu\\text{m} = 4000\\text{ nm}$।',
          },
          {
            n: 3,
            q: '$30\\text{ \\AA}$ সমান কত ন্যানোমিটার ($\\text{nm}$)?',
            ans: '$3\\text{ nm}$',
            wrong: ['$300\\text{ nm}$', '$0.3\\text{ nm}$', '$30\\text{ nm}$'],
            step: '$10\\text{ \\AA} = 1\\text{ nm} \\Rightarrow 30\\text{ \\AA} = 3\\text{ nm}$।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm121-p2',
          typeId: 121,
          formulaIndex: 1,
          formulaLabel: 'ক্ষুদ্র দৈর্ঘ্য উপসর্গ রূপান্তর',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$1\\,\\mu\\text{m} = 10^3\\text{ nm} = 10^4\\text{ \\AA}$',
            whyThisValue: 'উপসর্গের ঘাতের পার্থক্য থেকেই সরাসরি রূপান্তর পাওয়া যায়।',
            steps: [c.step],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm121-joule-erg',
      label: 'জুল থেকে আর্গ রূপান্তর',
      generate: (stage, rng = Math.random) => {
        const exp = pickOne([1, 2, 3, 4], rng);
        const jVal = Math.pow(10, exp);
        const ergExp = 7 + exp;
        return buildSmartMcq({
          signature: 'm121-p3',
          typeId: 121,
          formulaIndex: 2,
          formulaLabel: 'জুল ও আর্গের সম্পর্ক',
          prompt: `কত আর্গে ($\\text{erg}$) $${jVal}$ জুল?`,
          correct: `$10^{${ergExp}}$`,
          distractors: [`$10^{${ergExp - 1}}$`, `$10^{${ergExp + 1}}$`, `$10^{${ergExp - 2}}$`],
          explanation: {
            formulaUsed: '$1\\text{ J} = 10^7\\text{ erg}$',
            whyThisValue: 'জুলকে আর্গে নিতে $10^7$ দিয়ে গুণ করতে হয়।',
            steps: [`$10^{${exp}}\\text{ J} = 10^{${exp}} \\times 10^7\\text{ erg} = 10^{${ergExp}}\\text{ erg}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm121-lightyear-n',
      label: '$n$ বছরে আলোর অতিক্রান্ত দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const years = pickOne([2, 3, 4, 5], rng);
        const distM = (years * 9.46).toFixed(2);
        const expM = years === 1 ? 15 : 16;
        const mantissa = (years * 0.946).toFixed(2);
        return buildSmartMcq({
          signature: 'm121-p4',
          typeId: 121,
          formulaIndex: 3,
          formulaLabel: 'আলোকবর্ষ দূরত্ব গণনা',
          prompt: `শূন্য মাধ্যমে আলো $${years}$ বছরে কত দূরত্ব অতিক্রম করবে? ($1\\text{ ly} \\approx 9.46\\times 10^{15}\\text{ m}$)`,
          correct: `$${mantissa}\\times 10^{${expM}}\\text{ m}$`,
          distractors: [
            `$${mantissa}\\times 10^{${expM - 3}}\\text{ m}$`,
            `$${distM}\\times 10^{12}\\text{ m}$`,
            `$${(years * 0.3).toFixed(2)}\\times 10^{16}\\text{ m}$`,
          ],
          explanation: {
            formulaUsed: '$d = n \\times 9.46\\times 10^{15}\\text{ m}$',
            whyThisValue: '১ আলোকবর্ষকে বছরের সংখ্যা দিয়ে গুণ করলেই মোট দূরত্ব পাওয়া যায়।',
            steps: [`$d = ${years} \\times 9.46\\times 10^{15}\\text{ m} = ${mantissa}\\times 10^{${expM}}\\text{ m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm121-parsec-ly',
      label: 'পারসেক থেকে আলোকবর্ষ',
      generate: (stage, rng = Math.random) => {
        const pc = pickOne([1, 2, 3, 5], rng);
        const ly = (pc * 3.26).toFixed(2);
        return buildSmartMcq({
          signature: 'm121-p5',
          typeId: 121,
          formulaIndex: 4,
          formulaLabel: 'পারসেক ও আলোকবর্ষ সম্পর্ক',
          prompt: `$${pc}$ পারসেক কত আলোকবর্ষের সমান?`,
          correct: `$${ly}$`,
          distractors: [
            `$${(pc * 3.16).toFixed(2)}$`,
            `$${(pc * 3.46).toFixed(2)}$`,
            `$${(pc * 2.26).toFixed(2)}$`,
          ],
          explanation: {
            formulaUsed: '$1\\text{ পারসেক} = 3.26\\text{ আলোকবর্ষ}$',
            whyThisValue: 'পারসেক সংখ্যাকে $3.26$ দিয়ে গুণ করলেই আলোকবর্ষ পাওয়া যায়।',
            steps: [`$${pc} \\times 3.26 = ${ly}$ আলোকবর্ষ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm121-unit-order',
      label: 'দৈর্ঘ্য এককের ক্রম ও বিশেষ একক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'বড় থেকে ছোট দৈর্ঘ্য এককের সঠিক ক্রম কোনটি?',
            ans: 'পারসেক $>$ আলোকবর্ষ $>$ AU $>$ মেগামিটার',
            wrong: [
              'আলোকবর্ষ $>$ পারসেক $>$ AU $>$ মেগামিটার',
              'পারসেক $>$ AU $>$ আলোকবর্ষ $>$ মেগামিটার',
              'মেগামিটার $>$ পারসেক $>$ আলোকবর্ষ $>$ AU',
            ],
            why: '$1\\text{ pc} (3.08\\times 10^{16}) > 1\\text{ ly} (9.46\\times 10^{15}) > 1\\text{ AU} (1.496\\times 10^{11}) > 1\\text{ Mm} (10^6)$।',
          },
          {
            q: 'ছোট থেকে বড় দৈর্ঘ্য এককের সঠিক ক্রম কোনটি?',
            ans: 'ফার্মি $<$ অ্যাংস্ট্রম $<$ ন্যানোমিটার $<$ মাইক্রোমিটার',
            wrong: [
              'অ্যাংস্ট্রম $<$ ফার্মি $<$ ন্যানোমিটার $<$ মাইক্রোমিটার',
              'ফার্মি $<$ ন্যানোমিটার $<$ অ্যাংস্ট্রম $<$ মাইক্রোমিটার',
              'ন্যানোমিটার $<$ অ্যাংস্ট্রম $<$ ফার্মি $<$ মাইক্রোমিটার',
            ],
            why: '$10^{-15} < 10^{-10} < 10^{-9} < 10^{-6}\\text{ m}$।',
          },
          {
            q: 'ইলেকট্রন ভোল্ট ($\\text{eV}$) ও টর্ক ($\\vec{\\tau}$)-এর একক যথাক্রমে কোন রাশি/একক নির্দেশ করে?',
            ans: 'শক্তি ও $\\text{N}\\cdot\\text{m}$',
            wrong: [
              'বিভব ও $\\text{N}\\cdot\\text{m}^{-1}$',
              'চার্জ ও $\\text{kg}\\cdot\\text{m s}^{-2}$',
              'ক্ষমতা ও $\\text{N}\\cdot\\text{m}$',
            ],
            why: '$\\text{eV}$ শক্তির একক ($1.6\\times 10^{-19}\\text{ J}$) এবং টর্কের SI একক $\\text{N}\\cdot\\text{m}$।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm121-p6',
          typeId: 121,
          formulaIndex: 5,
          formulaLabel: 'এককের ক্রম ও বিশেষ একক',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\text{pc} > \\text{ly} > \\text{AU} > \\text{Mm} > \\text{m} > \\mu\\text{m} > \\text{nm} > \\text{\\AA} > \\text{fm}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 122: মাত্রা সমীকরণ ও সমমাত্রিকতা নীতি (6 patterns)
  // =========================================================================
  122: [
    {
      id: 'm122-core-mech',
      label: 'মূল বলবিদ্যা রাশির মাত্রা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { name: 'ভরবেগ ($p = mv$)', dim: '$[MLT^{-1}]$', w: ['$[MLT^{-2}]$', '$[ML^2T^{-1}]$', '$[ML^{-1}T^{-1}]$'], f: '$[p] = [M][LT^{-1}]$' },
          { name: 'বল ($F = ma$)', dim: '$[MLT^{-2}]$', w: ['$[ML^2T^{-2}]$', '$[MLT^{-1}]$', '$[MLT^{-3}]$'], f: '$[F] = [M][LT^{-2}]$' },
          { name: 'কাজ বা শক্তি ($W = Fs$)', dim: '$[ML^2T^{-2}]$', w: ['$[MLT^{-2}]$', '$[ML^2T^{-3}]$', '$[ML^{-2}T^{-2}]$'], f: '$[W] = [MLT^{-2}][L]$' },
          { name: 'ক্ষমতা ($P = W/t$)', dim: '$[ML^2T^{-3}]$', w: ['$[ML^2T^{-2}]$', '$[ML^{-2}T^{-3}]$', '$[MLT^{-3}]$'], f: '$[P] = [ML^2T^{-2}]/[T]$' },
        ] as const;
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'm122-p1',
          typeId: 122,
          formulaIndex: 0,
          formulaLabel: 'বলবিদ্যা রাশির মাত্রা',
          prompt: `${c.name}-এর মাত্রা সমীকরণ কোনটি?`,
          correct: c.dim,
          distractors: c.w,
          explanation: {
            formulaUsed: c.f,
            whyThisValue: 'মৌলিক মাত্রা $M, L, T$ বসিয়ে সরাসরি পাওয়া যায়।',
            steps: [`${c.f} = ${c.dim}`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm122-special-const',
      label: 'বিশেষ ধ্রুবক ও সহগের মাত্রা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { name: 'প্লাঙ্কের ধ্রুবক ($h = E/f$)', dim: '$[ML^2T^{-1}]$', w: ['$[ML^2T^{-2}]$', '$[ML^{-1}T^{-1}]$', '$[MLT^{-1}]$'], s: '$[h] = [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$' },
          { name: 'স্প্রিং ধ্রুবক ($k = F/x$)', dim: '$[MT^{-2}]$', w: ['$[MLT^{-2}]$', '$[MT^2]$', '$[M^2T^{-2}]$'], s: '$[k] = [MLT^{-2}]/[L] = [MT^{-2}]$' },
          { name: 'সান্দ্রতা গুণাঙ্ক ($\\eta$)', dim: '$[ML^{-1}T^{-1}]$', w: ['$[ML^{-1}T^{-2}]$', '$[MLT^{-1}]$', '$[ML^2T^{-1}]$'], s: '$[\\eta] = [MLT^{-2}]/([L][LT^{-1}]) = [ML^{-1}T^{-1}]$' },
          { name: 'তাপ ধারণ ক্ষমতা ($C = Q/\\Delta\\theta$)', dim: '$[ML^2T^{-2}\\theta^{-1}]$', w: ['$[L^2T^{-2}\\theta^{-1}]$', '$[MLT^{-2}\\theta^{-1}]$', '$[M^{-1}L^2T^{-2}\\theta^{-1}]$'], s: '$[C] = [ML^2T^{-2}]/[\\theta] = [ML^2T^{-2}\\theta^{-1}]$' },
        ] as const;
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'm122-p2',
          typeId: 122,
          formulaIndex: 1,
          formulaLabel: 'হাই-ফ্রিকোয়েন্সি ধ্রুবকের মাত্রা',
          prompt: `${c.name}-এর মাত্রা সূত্র কোনটি?`,
          correct: c.dim,
          distractors: c.w,
          explanation: {
            formulaUsed: c.s,
            whyThisValue: 'মূল সূত্র থেকে $M, L, T$-এর ঘাত সরল করলেই উত্তর পাওয়া যায়।',
            steps: [c.s],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm122-same-dim-pair',
      label: 'সমমাত্রিক রাশি জোড়া শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { ans: 'কাজ ও টর্ক', wrong: ['বল ও পীড়ন', 'কাজ ও ক্ষমতা', 'ভরবেগ ও বল'], why: 'কাজ ও টর্ক উভয়ের মাত্রা $[ML^2T^{-2}]$।' },
          { ans: 'প্লাঙ্কের ধ্রুবক ও কৌণিক ভরবেগ', wrong: ['প্লাঙ্কের ধ্রুবক ও শক্তি', 'রৈখিক বেগ ও কৌণিক বেগ', 'বল ও শক্তি'], why: 'প্লাঙ্কের ধ্রুবক ও কৌণিক ভরবেগ উভয়ের মাত্রা $[ML^2T^{-1}]$।' },
          { ans: 'স্প্রিং ধ্রুবক ও পৃষ্ঠটান', wrong: ['পৃষ্ঠটান ও চাপ', 'কাজ ও বল', 'ক্ষমতা ও শক্তি'], why: 'উভয়ই বল/দৈর্ঘ্য, তাই মাত্রা $[MT^{-2}]$।' },
          { ans: 'চাপ ও ইয়ং-এর গুণাঙ্ক', wrong: ['বল ও চাপ', 'বিকৃতি ও পীড়ন', 'কৌণিক বেগ ও বেগ'], why: 'চাপ, পীড়ন ও ইয়ং-এর গুণাঙ্ক সবার মাত্রা $[ML^{-1}T^{-2}]$।' },
        ] as const;
        const c = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: 'm122-p3',
          typeId: 122,
          formulaIndex: 2,
          formulaLabel: 'সমমাত্রিক রাশি জোড়া',
          prompt: 'নিচের কোন জোড়াটির মাত্রা সমীকরণ অভিন্ন?',
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$[\\text{রাশি ১}] = [\\text{রাশি ২}]$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm122-power-solve',
      label: '$A = B^n C^m$ ঘাত নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'যদি $A = B^n C^m$ এবং $A, B, C$-এর মাত্রা যথাক্রমে $[LT], [L^2T^{-1}], [LT^2]$ হয়, তবে $(n, m) = ?$',
            ans: '$(\\frac{1}{5},\\; \\frac{3}{5})$',
            wrong: ['$(\\frac{2}{5},\\; \\frac{1}{5})$', '$(\\frac{3}{5},\\; \\frac{1}{5})$', '$(1,\\; 2)$'],
            step: '$2n+m=1$ ও $2m-n=1 \\Rightarrow n=\\frac{1}{5},\\; m=\\frac{3}{5}$।',
          },
          {
            prompt: 'যদি $A = B^n C^m$ এবং $A, B, C$-এর মাত্রা যথাক্রমে $[L^3T^{-2}], [LT^{-1}], [LT]$ হয়, তবে $(n, m) = ?$',
            ans: '$(\\frac{5}{2},\\; \\frac{1}{2})$',
            wrong: ['$(\\frac{1}{2},\\; \\frac{5}{2})$', '$(2,\\; 1)$', '$(1,\\; 2)$'],
            step: '$n+m=3$ ও $-n+m=-2 \\Rightarrow 2m=1 \\Rightarrow m=\\frac{1}{2},\\; n=\\frac{5}{2}$।',
          },
          {
            prompt: 'যদি $A = B^n C^m$ এবং $A, B, C$-এর মাত্রা যথাক্রমে $[L^4T^{-1}], [L^2T^{-1}], [LT]$ হয়, তবে $(n, m) = ?$',
            ans: '$(\\frac{5}{3},\\; \\frac{2}{3})$',
            wrong: ['$(\\frac{2}{3},\\; \\frac{5}{3})$', '$(2,\\; 0)$', '$(1,\\; 2)$'],
            step: '$2n+m=4$ ও $-n+m=-1 \\Rightarrow 3n=5 \\Rightarrow n=\\frac{5}{3},\\; m=\\frac{2}{3}$।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm122-p4',
          typeId: 122,
          formulaIndex: 3,
          formulaLabel: 'সমমাত্রিকতা ঘাত সমাধান',
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$[A] = [B]^n [C]^m$',
            whyThisValue: 'উভয় পাশে $L$ ও $T$-এর ঘাত সমীকৃত করে $n, m$ নির্ণয় করতে হয়।',
            steps: [c.step],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm122-omega-dimless',
      label: 'কৌণিক বেগ বনাম মাত্রাহীন রাশি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কৌণিক বেগ ($\\omega$) ও কম্পাঙ্ক ($f$)-এর সাধারণ মাত্রা কোনটি?',
            ans: '$[T^{-1}]$',
            wrong: ['$[LT^{-1}]$', '$[LT^{-2}]$', '$[M^0L^0T^0]$'],
            why: 'কোণ মাত্রাহীন হওয়ায় $\\omega = \\theta/t$ এবং $f = 1/T$ উভয়ের মাত্রা $[T^{-1}]$।',
          },
          {
            q: 'নিচের কোন ভৌত রাশিটি মাত্রাহীন ($[M^0L^0T^0]$)?',
            ans: 'বিকৃতি (Strain)',
            wrong: ['পীড়ন (Stress)', 'কৌণিক বেগ ($\\omega$)', 'স্প্রিং ধ্রুবক ($k$)'],
            why: 'বিকৃতি হলো দুটি সমজাতীয় রাশির অনুপাত ($\\Delta L / L$), তাই এটি মাত্রাহীন।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm122-p5',
          typeId: 122,
          formulaIndex: 4,
          formulaLabel: 'কৌণিক ও মাত্রাহীন রাশি',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$[\\theta] = [\\text{Strain}] = [M^0L^0T^0],\\; [\\omega] = [T^{-1}]$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm122-unit-to-dim',
      label: 'একক থেকে মাত্রা শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { unit: '$\\text{kg}\\cdot\\text{m}^2\\text{s}^{-1}$', dim: '$[ML^2T^{-1}]$', w: ['$[ML^2T^{-2}]$', '$[MLT^{-1}]$', '$[ML^{-2}T^{-1}]$'], name: 'প্লাঙ্ক ধ্রুবক / কৌণিক ভরবেগ' },
          { unit: '$\\text{kg}\\cdot\\text{m}^{-1}\\text{s}^{-2}$', dim: '$[ML^{-1}T^{-2}]$', w: ['$[MLT^{-2}]$', '$[ML^{-1}T^{-1}]$', '$[ML^2T^{-2}]$'], name: 'চাপ / পীড়ন' },
          { unit: '$\\text{kg}\\cdot\\text{m}^2\\text{s}^{-3}$', dim: '$[ML^2T^{-3}]$', w: ['$[ML^2T^{-2}]$', '$[ML^{-2}T^{-3}]$', '$[MLT^{-3}]$'], name: 'ক্ষমতা' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm122-p6',
          typeId: 122,
          formulaIndex: 5,
          formulaLabel: 'SI একক থেকে মাত্রা',
          prompt: `কোনো রাশির SI একক ${c.unit} হলে এর মাত্রা সমীকরণ কোনটি?`,
          correct: c.dim,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{kg}\\to M,\\; \\text{m}\\to L,\\; \\text{s}\\to T$',
            whyThisValue: `এককের ঘাত সরাসরি $M, L, T$-এ বসালেই মাত্রা পাওয়া যায় (${c.name})।`,
            steps: [`${c.unit} $\\Rightarrow$ ${c.dim}।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 123: পরিমাপের ত্রুটি নির্ণয় (6 patterns)
  // =========================================================================
  123: [
    {
      id: 'm123-area-err',
      label: 'ক্ষেত্রফল নির্ণয়ে শতকরা ত্রুটি ($2e_r$)',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { r: 2, dr: 0.1, pct: 10 },
          { r: 3, dr: 0.06, pct: 4 },
          { r: 5, dr: 0.1, pct: 4 },
          { r: 4, dr: 0.12, pct: 6 },
        ] as const;
        const c = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: 'm123-p1',
          typeId: 123,
          formulaIndex: 0,
          formulaLabel: 'ক্ষেত্রফলের শতকরা ত্রুটি ($A \\propto r^2$)',
          prompt: `একটি গোলকের ব্যাসার্ধ $(${c.r} \\pm ${c.dr})\\text{ cm}$ হলে এর পৃষ্ঠতলের ক্ষেত্রফল নির্ণয়ে শতকরা ত্রুটি কত?`,
          correct: `$${c.pct}\\%$`,
          distractors: [`$${c.pct / 2}\\%$`, `$${(c.pct * 3) / 2}\\%$`, `$${c.pct * 2}\\%$`],
          explanation: {
            formulaUsed: '$A = 4\\pi r^2 \\Rightarrow e_A = 2\\frac{\\Delta r}{r}\\times 100\\%$',
            whyThisValue: 'ক্ষেত্রফলে ব্যাসার্ধের ঘাত ২, তাই ত্রুটি ২ গুণ হয়।',
            steps: [`$e_A = 2 \\times \\frac{${c.dr}}{${c.r}} \\times 100\\% = ${c.pct}\\%$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm123-vol-err',
      label: 'আয়তন নির্ণয়ে শতকরা ত্রুটি ($3e_r$)',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { r: 10, dr: 0.1, pct: 3 },
          { r: 5, dr: 0.1, pct: 6 },
          { r: 2.5, dr: 0.2, pct: 24 },
          { r: 4, dr: 0.1, pct: 7.5 },
        ] as const;
        const c = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: 'm123-p2',
          typeId: 123,
          formulaIndex: 1,
          formulaLabel: 'আয়তনের শতকরা ত্রুটি ($V \\propto r^3$)',
          prompt: `একটি গোলকের ব্যাসার্ধ $(${c.r} \\pm ${c.dr})\\text{ cm}$ হলে এর আয়তন নির্ণয়ে শতকরা ত্রুটি কত?`,
          correct: `$${c.pct}\\%$`,
          distractors: [`$${c.pct / 3}\\%$`, `$${(c.pct * 2) / 3}\\%$`, `$${c.pct * 2}\\%$`],
          explanation: {
            formulaUsed: '$V = \\frac{4}{3}\\pi r^3 \\Rightarrow e_V = 3\\frac{\\Delta r}{r}\\times 100\\%$',
            whyThisValue: 'আয়তনে ব্যাসার্ধের ঘাত ৩, তাই ব্যাসার্ধের শতকরা ত্রুটিকে ৩ দিয়ে গুণ করতে হয়।',
            steps: [`$e_V = 3 \\times \\frac{${c.dr}}{${c.r}} \\times 100\\% = ${c.pct}\\%$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm123-true-val-err',
      label: 'প্রকৃত মানের সাপেক্ষে শতকরা ত্রুটি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t: 25, m: 20, ans: 20, trap: 25 },
          { t: 50, m: 45, ans: 10, trap: 11.1 },
          { t: 20, m: 17, ans: 15, trap: 17.6 },
          { t: 40, m: 36, ans: 10, trap: 12 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm123-p3',
          typeId: 123,
          formulaIndex: 2,
          formulaLabel: 'প্রকৃত বনাম পরিমাপকৃত ত্রুটি',
          prompt: `একটি দণ্ডের পরিমাপকৃত দৈর্ঘ্য $${c.m}\\text{ cm}$ এবং প্রকৃত মান $${c.t}\\text{ cm}$ হলে শতকরা ত্রুটি কত?`,
          correct: `$${c.ans}\\%$`,
          distractors: [`$${c.trap}\\%$`, `$${c.ans / 2}\\%$`, `$${c.ans + 5}\\%$`],
          explanation: {
            formulaUsed: '$e = \\frac{|\\text{প্রকৃত মান} - \\text{পরিমাপকৃত মান}|}{\\text{প্রকৃত মান}}\\times 100\\%$',
            whyThisValue: 'হরে সর্বদা প্রকৃত মান বসাতে হয়।',
            steps: [`$e = \\frac{${c.t} - ${c.m}}{${c.t}}\\times 100\\% = ${c.ans}\\%$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm123-compound-err',
      label: 'যৌগিক রাশির ত্রুটি ($\\rho, E_k, P$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোনো বস্তুর ভর ও বেগ পরিমাপে যথাক্রমে $2\\%$ ও $3\\%$ ত্রুটি হলে গতিশক্তিতে শতকরা ত্রুটি কত?',
            ans: '$8\\%$',
            wrong: ['$5\\%$', '$6\\%$', '$12\\%$'],
            f: '$E_k = \\frac{1}{2}mv^2 \\Rightarrow e_{E_k} = e_m + 2e_v$',
            step: '$2\\% + 2\\times 3\\% = 8\\%$।',
          },
          {
            q: 'ঘনকের বাহুর দৈর্ঘ্যে $2\\%$ এবং প্রযুক্ত বলে $4\\%$ ত্রুটি হলে চাপে ($P = F/L^2$) সর্বোচ্চ শতকরা ত্রুটি কত?',
            ans: '$8\\%$',
            wrong: ['$6\\%$', '$2\\%$', '$4\\%$'],
            f: '$P = \\frac{F}{L^2} \\Rightarrow e_P = e_F + 2e_L$',
            step: '$4\\% + 2\\times 2\\% = 8\\%$ (ভাগ থাকলেও ত্রুটি যোগ হয়)।',
          },
          {
            q: 'একটি বস্তুর ভরে $3\\%$ এবং আয়তনে $2\\%$ ত্রুটি হলে ঘনত্বে ($\\rho = M/V$) শতকরা ত্রুটি কত?',
            ans: '$5\\%$',
            wrong: ['$1\\%$', '$6\\%$', '$1.5\\%$'],
            f: '$\\rho = \\frac{M}{V} \\Rightarrow e_\\rho = e_M + e_V$',
            step: '$3\\% + 2\\% = 5\\%$।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm123-p4',
          typeId: 123,
          formulaIndex: 3,
          formulaLabel: 'যৌগিক রাশির ত্রুটি সঞ্চালন',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: c.f,
            whyThisValue: 'গুণ বা ভাগ যাই থাকুক, সর্বোচ্চ সম্ভাব্য ত্রুটিতে প্রতিটি চলকের ঘাতসহ ত্রুটি যোগ হয়।',
            steps: [c.step],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm123-rect-change',
      label: 'আয়তক্ষেত্রে $+x\\%, -x\\%$ ক্ষেত্রফল হ্রাস',
      generate: (stage, rng = Math.random) => {
        const x = pickOne([10, 20, 30, 40], rng);
        const drop = (x * x) / 100;
        return buildSmartMcq({
          signature: 'm123-p5',
          typeId: 123,
          formulaIndex: 4,
          formulaLabel: 'আয়তক্ষেত্রের ক্ষেত্রফল পরিবর্তন',
          prompt: `একটি আয়তক্ষেত্রের দৈর্ঘ্য $${x}\\%$ বৃদ্ধি এবং প্রস্থ $${x}\\%$ হ্রাস করলে ক্ষেত্রফলের শতকরা পরিবর্তন কত?`,
          correct: `$${drop}\\%$ হ্রাস`,
          distractors: [`$${drop}\\%$ বৃদ্ধি`, 'অপরিবর্তিত থাকবে', `$${x}\\%$ হ্রাস`],
          explanation: {
            formulaUsed: '$\\Delta A\\% = -\\frac{x^2}{100}\\%$',
            whyThisValue: 'সমান হারে বাড়ালে ও কমালে ক্ষেত্রফল সর্বদা $x^2/100\\%$ কমে যায়।',
            steps: [`$\\Delta A\\% = -\\frac{${x}^2}{100}\\% = -${drop}\\%$ (${drop}\\% হ্রাস)।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm123-error-class',
      label: 'ত্রুটির শ্রেণিবিভাগ (শূন্য বনাম লম্বন)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পর্যবেক্ষকের দৃষ্টির দিক পরিবর্তনের ফলে সৃষ্ট পরিমাপের ত্রুটিকে কী বলে?',
            ans: 'লম্বন ত্রুটি (Parallax Error)',
            wrong: ['শূন্য ত্রুটি', 'পিছট ত্রুটি', 'লেভেল ত্রুটি'],
            why: 'সঠিকভাবে লম্ব বরাবর না তাকিয়ে বাঁকা কোণে পাঠ নিলে লম্বন ত্রুটি ঘটে।',
          },
          {
            q: 'স্ক্রু-গজের শূন্য ত্রুটি নিচের কোন ধরনের ত্রুটি?',
            ans: 'পুনরাবৃত্তিক / যান্ত্রিক ত্রুটি',
            wrong: ['লম্বন ত্রুটি', 'দৈব ত্রুটি', 'পরিবেশগত ত্রুটি'],
            why: 'যন্ত্রের শূন্য ত্রুটি প্রতিবার পাঠ নেওয়ার সময় নির্দিষ্ট মানসহ পুনরাবৃত্ত হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm123-p6',
          typeId: 123,
          formulaIndex: 5,
          formulaLabel: 'পরিমাপ ত্রুটির শ্রেণিবিভাগ',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\text{যান্ত্রিক} = \\text{শূন্য ত্রুটি} \\;\\;|\\;\\; \\text{দৃষ্টিভ্রম} = \\text{লম্বন ত্রুটি}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 124: স্লাইড ক্যালিপার্স, স্ক্রু-গজ ও স্ফেরোমিটার (6 patterns)
  // =========================================================================
  124: [
    {
      id: 'm124-vc-calc',
      label: 'ভার্নিয়ার ধ্রুবক ($VC = s/n$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { s: 1, n: 20, ans: '$0.05\\text{ mm}$', w: ['$0.02\\text{ mm}$', '$0.5\\text{ mm}$', '$0.005\\text{ mm}$'] },
          { s: 1, n: 40, ans: '$0.025\\text{ mm}$', w: ['$0.05\\text{ mm}$', '$0.25\\text{ mm}$', '$0.01\\text{ mm}$'] },
          { s: 1, n: 50, ans: '$0.02\\text{ mm}$', w: ['$0.01\\text{ mm}$', '$0.2\\text{ mm}$', '$0.05\\text{ mm}$'] },
          { s: 0.5, n: 50, ans: '$10\\,\\mu\\text{m}$', w: ['$100\\,\\mu\\text{m}$', '$1\\,\\mu\\text{m}$', '$50\\,\\mu\\text{m}$'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm124-p1',
          typeId: 124,
          formulaIndex: 0,
          formulaLabel: 'ভার্নিয়ার ধ্রুবক নির্ণয়',
          prompt: `একটি স্লাইড ক্যালিপার্সের প্রধান স্কেলের ক্ষুদ্রতম ১ ভাগের মান $${c.s}\\text{ mm}$ এবং প্রধান স্কেলের $${c.n - 1}$ ভাগ ভার্নিয়ার স্কেলের $${c.n}$ ভাগের সমান। ভার্নিয়ার ধ্রুবক কত?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$VC = \\frac{s}{n}$',
            whyThisValue: '$(n-1)$ প্রধান ভাগ $= n$ ভার্নিয়ার ভাগ হলে $VC = s/n$।',
            steps: [`$VC = \\frac{${c.s}\\text{ mm}}{${c.n}} = ${c.s / c.n}\\text{ mm}$ ($1\\text{ mm} = 1000\\,\\mu\\text{m}$)।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm124-screw-lc',
      label: 'স্ক্রু-গজের লঘিষ্ঠ গণন ($LC = p/N$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { p: 1, N: 50, lc: '0.02' },
          { p: 0.5, N: 50, lc: '0.01' },
          { p: 1, N: 100, lc: '0.01' },
          { p: 0.5, N: 100, lc: '0.005' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm124-p2',
          typeId: 124,
          formulaIndex: 1,
          formulaLabel: 'স্ক্রু-গজের লঘিষ্ঠ ধ্রুবক',
          prompt: `একটি স্ক্রু-গজের পিচ $${c.p}\\text{ mm}$ এবং বৃত্তাকার স্কেলের ভাগ সংখ্যা $${c.N}$ হলে লঘিষ্ঠ গণন কত?`,
          correct: `$${c.lc}\\text{ mm}$`,
          distractors: [`$${(Number(c.lc) * 10).toFixed(2)}\\text{ mm}$`, `$${(Number(c.lc) * 2).toFixed(3)}\\text{ mm}$`, `$${(Number(c.lc) / 2).toFixed(4)}\\text{ mm}$`],
          explanation: {
            formulaUsed: '$LC = \\frac{\\text{পিচ}}{N}$',
            whyThisValue: 'এক পূর্ণ ঘূর্ণনে অতিক্রান্ত দূরত্বকে বৃত্তাকার স্কেলের ভাগ সংখ্যা দিয়ে ভাগ করতে হয়।',
            steps: [`$LC = \\frac{${c.p}\\text{ mm}}{${c.N}} = ${c.lc}\\text{ mm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm124-caliper-reading',
      label: 'ভার্নিয়ার মোট পাঠ ($L = M + V\\cdot VC$)',
      generate: (stage, rng = Math.random) => {
        const M = pickOne([12, 15, 24, 30], rng);
        const V = pickOne([4, 6, 8, 12], rng);
        const vc = 0.05;
        const ans = (M + V * vc).toFixed(2);
        return buildSmartMcq({
          signature: 'm124-p3',
          typeId: 124,
          formulaIndex: 2,
          formulaLabel: 'স্লাইড ক্যালিপার্সের মোট পাঠ',
          prompt: `শূন্য ত্রুটিমুক্ত স্লাইড ক্যালিপার্সে প্রধান স্কেল পাঠ $${M}\\text{ mm}$, ভার্নিয়ার সমপাতন $${V}$ এবং $VC = 0.05\\text{ mm}$ হলে বস্তুর দৈর্ঘ্য কত?`,
          correct: `$${ans}\\text{ mm}$`,
          distractors: [
            `$${(M + V * 0.1).toFixed(2)}\\text{ mm}$`,
            `$${(M + V * 0.01).toFixed(2)}\\text{ mm}$`,
            `$${(M - V * vc).toFixed(2)}\\text{ mm}$`,
          ],
          explanation: {
            formulaUsed: '$L = M + V \\times VC$',
            whyThisValue: 'প্রধান স্কেল পাঠের সাথে ভার্নিয়ার সমপাতন ও ভার্নিয়ার ধ্রুবকের গুণফল যোগ করতে হয়।',
            steps: [`$L = ${M} + ${V}\\times 0.05 = ${ans}\\text{ mm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm124-sphero-R',
      label: 'স্ফেরোমিটারের বক্রতার ব্যাসার্ধ ($R$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { d: 30, h: 3, ans: '51.5', w: ['50.0', '48.5', '101.5'] },
          { d: 60, h: 5, ans: '122.5', w: ['120.0', '117.5', '62.5'] },
          { d: 40, h: 3, ans: '90.4', w: ['88.9', '40.0', '120.0'] },
          { d: 24, h: 2, ans: '49.0', w: ['48.0', '50.0', '97.0'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm124-p4',
          typeId: 124,
          formulaIndex: 3,
          formulaLabel: 'স্ফেরোমিটারে $R$ নির্ণয়',
          prompt: `একটি স্ফেরোমিটারের দুটি পায়ের গড় দূরত্ব $${c.d}\\text{ mm}$ এবং গোলীয় তলের উচ্চতা $${c.h}\\text{ mm}$ হলে বক্রতার ব্যাসার্ধ $R$ কত?`,
          correct: `$${c.ans}\\text{ mm}$`,
          distractors: c.w.map((x) => `$${x}\\text{ mm}$`),
          explanation: {
            formulaUsed: '$R = \\frac{d^2}{6h} + \\frac{h}{2}$',
            whyThisValue: 'পায়ের গড় দূরত্ব $d$ ও উচ্চতা $h$ স্ফেরোমিটারের সূত্রে বসাতে হবে।',
            steps: [`$R = \\frac{${c.d}^2}{6\\times ${c.h}} + \\frac{${c.h}}{2} \\approx ${c.ans}\\text{ mm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm124-sigfig-lc',
      label: 'লঘিষ্ঠ গণন অনুযায়ী সঠিক পাঠ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lc: '0.01\\text{ mm}', ans: '$12.45\\text{ mm}$', w: ['$12\\text{ mm}$', '$12.4\\text{ mm}$', '$12.452\\text{ mm}$'], note: 'দশমিকের পর ঠিক ২ ঘর' },
          { lc: '0.1\\text{ mm}', ans: '$8.4\\text{ mm}$', w: ['$8\\text{ mm}$', '$8.42\\text{ mm}$', '$8.425\\text{ mm}$'], note: 'দশমিকের পর ঠিক ১ ঘর' },
          { lc: '0.001\\text{ cm}', ans: '$1.402\\text{ cm}$', w: ['$1.4\\text{ cm}$', '$1.40\\text{ cm}$', '$1.4025\\text{ cm}$'], note: 'দশমিকের পর ঠিক ৩ ঘর' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm124-p5',
          typeId: 124,
          formulaIndex: 4,
          formulaLabel: 'সূক্ষ্মতা ও সঠিক পাঠের অঙ্ক',
          prompt: `$${c.lc}$ লঘিষ্ঠ গণনের যন্ত্র দিয়ে মাপা দৈর্ঘ্যের সঠিক প্রকাশ কোনটি?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: `$LC = ${c.lc} \\Rightarrow \\text{${c.note}}$`,
            whyThisValue: 'যন্ত্রের লঘিষ্ঠ গণনের দশমিক ঘরের সমান সংখ্যক ঘর পর্যন্তই পাঠ লিপিবদ্ধ করতে হয়।',
            steps: [`সঠিক প্রকাশ: ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'm124-sphero-zero-trap',
      label: 'স্ফেরোমিটারে শূন্য ত্রুটি ও যন্ত্র ব্যবহার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'স্ফেরোমিটারে ধনাত্মক শূন্য ত্রুটি ($+e$) সংশোধন না করলে নির্ণীত বক্রতার ব্যাসার্ধ $R$ প্রকৃত মানের চেয়ে কেমন হবে?',
            ans: 'প্রকৃত মানের চেয়ে কম',
            wrong: ['প্রকৃত মানের চেয়ে বেশি', 'প্রকৃত মানের সমান', 'শূন্য হয়ে যাবে'],
            why: '$+e$ বাদ না দিলে $h$ বেশি হয়, আর $R \\approx d^2/(6h)$ হওয়ায় $R$ কমে যায়।',
          },
          {
            q: 'কোনো লেন্স বা গোলীয় তলের বক্রতার ব্যাসার্ধ মাপতে কোন যন্ত্র ব্যবহৃত হয়?',
            ans: 'স্ফেরোমিটার',
            wrong: ['স্লাইড ক্যালিপার্স', 'স্ক্রু-গজ', 'ব্যারোমিটার'],
            why: 'গোলীয় তলের উচ্চতা $h$ থেকে বক্রতার ব্যাসার্ধ নির্ণয়ের যন্ত্র হলো স্ফেরোমিটার।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'm124-p6',
          typeId: 124,
          formulaIndex: 5,
          formulaLabel: 'স্ফেরোমিটার শূন্য ত্রুটি ও প্রয়োগ',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$R = \\frac{d^2}{6h} + \\frac{h}{2}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
