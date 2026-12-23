import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * 3-Stage Smart Practice Parametric Patterns — Modern Physics (Types 88–94)
 * 7 Types × 6 distinct calculator-free patterns = 42 Smart Practice patterns.
 */
export const CH28_MODERN_PHYSICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 88: আপেক্ষিকতার স্বীকার্য, মাইকেলসন-মর্লি ও আপেক্ষিক বেগ
  // =========================================================================
  88: [
    {
      id: 'mp88-p1',
      label: 'দুই কণার আপেক্ষিক বেগ ($v_r$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '0.6c', v2: '0.6c', ans: '$0.88c$', num: '1.2', den: '1.36', wrong: ['$1.2c$', '$0.6c$', '$c$'] },
          { v1: '0.5c', v2: '0.5c', ans: '$0.8c$', num: '1.0', den: '1.25', wrong: ['$c$', '$0.5c$', '$0.75c$'] },
          { v1: '0.8c', v2: '0.5c', ans: '$\\frac{13}{14}c$', num: '1.3', den: '1.4', wrong: ['$1.3c$', '$0.65c$', '$\\frac{14}{13}c$'] },
          { v1: 'c', v2: 'c', ans: '$c$', num: '2', den: '2', wrong: ['$2c$', '$0$', '$\\frac{c}{2}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp88-p1-${c.v1}-${c.v2}`,
          typeId: 88,
          formulaIndex: 1,
          formulaLabel: 'আপেক্ষিক বেগ সংযোজন',
          prompt: `দুটি কণা পরস্পরের বিপরীত দিকে যথাক্রমে $${c.v1}$ ও $${c.v2}$ বেগে গতিশীল হলে একটির সাপেক্ষে অপরটির আপেক্ষিক বেগ কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$v_r = \\frac{v_1 + v_2}{1 + \\frac{v_1v_2}{c^2}}$',
            whyThisValue: 'আপেক্ষিক বেগ কখনোই $c$-এর বেশি হতে পারে না।',
            steps: [`$v_r = \\frac{${c.num}c}{${c.den}} = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp88-p2',
      label: 'একই দিকে আপেক্ষিক বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v1: '0.8c', v2: '0.5c', ans: '$0.5c$', num: '0.3', den: '0.6', wrong: ['$0.3c$', '$0.65c$', '$0.4c$'] },
          { v1: '0.9c', v2: '0.5c', ans: '$\\frac{8}{11}c$', num: '0.4', den: '0.55', wrong: ['$0.4c$', '$0.7c$', '$\\frac{11}{8}c$'] },
          { v1: 'c', v2: '0.5c', ans: '$c$', num: '0.5', den: '0.5', wrong: ['$0.5c$', '$1.5c$', '$0.25c$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp88-p2-${c.v1}-${c.v2}`,
          typeId: 88,
          formulaIndex: 1,
          formulaLabel: 'একই দিকে আপেক্ষিক বেগ',
          prompt: `দুটি রকেট একই দিকে $${c.v1}$ ও $${c.v2}$ বেগে চললে প্রথমটির সাপেক্ষে দ্বিতীয়টির আপেক্ষিক বেগের মান কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$v_r = \\frac{v_1 - v_2}{1 - \\frac{v_1v_2}{c^2}}$',
            whyThisValue: 'একই দিকে চললে লব ও হর উভয় জায়গায় বিয়োগ চিহ্ন বসে।',
            steps: [`$v_r = \\frac{${c.num}c}{${c.den}} = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp88-p3',
      label: 'অপরিবর্তনীয় রাশি চেনা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'বিশেষ আপেক্ষিক তত্ত্বে সকল জড় প্রসঙ্গ কাঠামোতে কোন রাশিটি ধ্রুব থাকে?', a: 'শূন্যস্থানে আলোর বেগ ($c$)', w: ['বস্তুর দৈর্ঘ্য ($L$)', 'বস্তুর ভর ($m$)', 'অতিবাহিত সময় ($t$)'] },
          { q: 'কোন পরীক্ষায় মহাবিশ্বে ইথারের কোনো অস্তিত্ব নেই বলে প্রমাণিত হয়?', a: 'মাইকেলসন-মর্লি পরীক্ষা', w: ['ইয়ং-এর দ্বি-চিড় পরীক্ষা', 'মিলিকানের তৈলবিন্দু পরীক্ষা', 'রাদারফোর্ড বিচ্ছুরণ পরীক্ষা'] },
          { q: 'দৈর্ঘ্য সংকোচন ও কাল দীর্ঘায়ন নিচের কোন রূপান্তর থেকে পাওয়া যায়?', a: 'লরেঞ্জ রূপান্তর', w: ['গ্যালিলিও রূপান্তর', 'নিউটনীয় রূপান্তর', 'ফুরিয়ার রূপান্তর'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp88-p3-${c.a.slice(0, 6)}`,
          typeId: 88,
          formulaIndex: 0,
          formulaLabel: 'আপেক্ষিকতার মূল ধারণা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$c = \\text{ধ্রুব},\\quad \\text{লরেঞ্জ রূপান্তর}$',
            whyThisValue: 'আইনস্টাইনের বিশেষ আপেক্ষিক তত্ত্ব ও লরেঞ্জ রূপান্তরের মৌলিক সিদ্ধান্ত।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp88-p4',
      label: '$\\varepsilon_0\\mu_0$-এর মাত্রা ও একক',
      generate: (stage, rng = Math.random) => {
        const variants = [
          { q: '$\\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$-এর মাত্রা নিচের কোনটির সমান?', a: '$[LT^{-1}]$', w: ['$[L^2T^{-2}]$', '$[L^{-1}T]$', '$[L^{-2}T^2]$'] },
          { q: '$\\varepsilon_0\\mu_0$-এর মাত্রা নিচের কোনটি?', a: '$[L^{-2}T^2]$', w: ['$[L^2T^{-2}]$', '$[LT^{-1}]$', '$[L^{-1}T]$'] },
          { q: '$(\\varepsilon_0\\mu_0)^{-1}$-এর একক কোনটির সমান?', a: '$(\\text{velocity})^2$', w: ['$1/(\\text{velocity})^2$', '$\\text{velocity}$', '$1/\\text{velocity}$'] },
        ];
        const v = pickOne(variants, rng);
        return buildSmartMcq({
          signature: `mp88-p4-${v.a}`,
          typeId: 88,
          formulaIndex: 2,
          formulaLabel: '$c = 1/\\sqrt{\\varepsilon_0\\mu_0}$',
          prompt: v.q,
          correct: v.a,
          distractors: v.w,
          explanation: {
            formulaUsed: '$c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\Rightarrow \\varepsilon_0\\mu_0 = \\frac{1}{c^2}$',
            whyThisValue: 'শূন্যস্থানে আলোর বেগের সাথে সরাসরি সম্পর্কিত।',
            steps: ['$[c] = [LT^{-1}]$, তাই $[\\varepsilon_0\\mu_0] = [L^{-2}T^2]$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp88-p5',
      label: 'আলোকবর্ষ থেকে মিটার',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([1, 2, 5, 10], rng);
        const val = +(9.46 * n).toFixed(2);
        return buildSmartMcq({
          signature: `mp88-p5-${n}`,
          typeId: 88,
          formulaIndex: 2,
          formulaLabel: 'আলোকবর্ষ রূপান্তর',
          prompt: `$${n}$ আলোকবর্ষ (light year) সমান প্রায় কত মিটার?`,
          correct: `$${val}\\times 10^{15}\\text{ m}$`,
          distractors: [
            `$${val}\\times 10^{12}\\text{ m}$`,
            `$${val}\\times 10^{18}\\text{ m}$`,
            `$${(3 * n).toFixed(1)}\\times 10^{15}\\text{ m}$`,
          ],
          explanation: {
            formulaUsed: '$1\\text{ ly} = 9.46\\times 10^{15}\\text{ m}$',
            whyThisValue: '$1$ আলোকবর্ষ $= 9.46\\times 10^{15}\\text{ m}$ দিয়ে সরাসরি গুণ করো।',
            steps: [`$${n}\\text{ ly} = ${n}\\times 9.46\\times 10^{15} = ${val}\\times 10^{15}\\text{ m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp88-p6',
      label: 'ফোটনের সাপেক্ষে রকেট/ফোটনের বেগ',
      generate: (stage, rng = Math.random) => {
        const vRocket = pickOne(['0.5c', '0.6c', '0.8c', '0.9c'], rng);
        return buildSmartMcq({
          signature: `mp88-p6-${vRocket}`,
          typeId: 88,
          formulaIndex: 1,
          formulaLabel: 'আলোর বেগের ধ্রুবতা',
          prompt: `$${vRocket}$ বেগে পৃথিবীর দিকে ধাবমান একটি রকেট থেকে সামনের দিকে একটি আলোক রশ্মি ছোড়া হলে, পৃথিবীর পর্যবেক্ষকের কাছে ওই আলোর বেগ কত হবে?`,
          correct: '$c$',
          distractors: [`$${vRocket}$`, `$1.${vRocket.slice(2)}$`, `$2c$`],
          explanation: {
            formulaUsed: '$v_r = \\frac{c + v}{1 + \\frac{cv}{c^2}} = c$',
            whyThisValue: 'উৎসের বেগ যা-ই হোক, শূন্যস্থানে আলোর বেগ সর্বদা ধ্রুব $c$।',
            steps: ['আইনস্টাইনের ২য় স্বীকার্য অনুযায়ী শূন্যস্থানে আলোর বেগ সর্বদা $c$।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 89: দৈর্ঘ্য সংকোচন, কাল দীর্ঘায়ন ও ভর বৃদ্ধি
  // =========================================================================
  89: [
    {
      id: 'mp89-p1',
      label: 'দৈর্ঘ্য সংকোচন ($0.6c / 0.8c$)',
      generate: (stage, rng = Math.random) => {
        const L0 = pickOne([10, 20, 50, 100], rng);
        const speed = pickOne(
          [
            { v: '0.6c', fac: 0.8 },
            { v: '0.8c', fac: 0.6 },
          ],
          rng
        );
        const L = L0 * speed.fac;
        return buildSmartMcq({
          signature: `mp89-p1-${L0}-${speed.v}`,
          typeId: 89,
          formulaIndex: 1,
          formulaLabel: 'দৈর্ঘ্য সংকোচন হ্যাক',
          prompt: `একটি রকেটের নিশ্চল দৈর্ঘ্য $${L0}\\text{ m}$। রকেটটি $${speed.v}$ বেগে দৈর্ঘ্য বরাবর চললে স্থির পর্যবেক্ষকের কাছে এর দৈর্ঘ্য কত মনে হবে?`,
          correct: `$${L}\\text{ m}$`,
          distractors: [
            `$${L0 * (speed.fac === 0.8 ? 0.6 : 0.8)}\\text{ m}$`,
            `$${Math.round(L0 / speed.fac)}\\text{ m}$`,
            `$${L0}\\text{ m}$`,
          ],
          explanation: {
            formulaUsed: '$L = L_0\\sqrt{1-v^2/c^2}$',
            whyThisValue: `$${speed.v}$-এ $\\sqrt{1-v^2/c^2} = ${speed.fac}$ সরাসরি বসাও।`,
            steps: [`$L = ${L0}\\times ${speed.fac} = ${L}\\text{ m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp89-p2',
      label: 'নভোচারীর বর্তমান বয়স',
      generate: (stage, rng = Math.random) => {
        const startAge = pickOne([20, 22, 25, 30], rng);
        const tEarth = pickOne([20, 25, 30, 40], rng);
        const tProper = Math.round(tEarth * 0.8);
        const nowAge = startAge + tProper;
        return buildSmartMcq({
          signature: `mp89-p2-${startAge}-${tEarth}`,
          typeId: 89,
          formulaIndex: 1,
          formulaLabel: 'নভোচারীর বয়স ($0.6c$)',
          prompt: `$${startAge}$ বছর বয়সী একজন নভোচারী $1.8\\times 10^8\\text{ ms}^{-1}$ বেগে মহাকাশ ভ্রমণ করে পৃথিবীর হিসাবে $${tEarth}$ বছর পর ফিরলে তার বর্তমান বয়স কত?`,
          correct: `$${nowAge}$ বছর`,
          distractors: [
            `$${startAge + tEarth}$ বছর`,
            `$${startAge + Math.round(tEarth * 0.6)}$ বছর`,
            `$${tProper}$ বছর`,
          ],
          explanation: {
            formulaUsed: '$t_0 = t\\sqrt{1-v^2/c^2}$',
            whyThisValue: '$v=0.6c$-এ রকেটের নিজস্ব সময় $t_0 = 0.8t$, যা শুরুর বয়সের সাথে যোগ হয়।',
            steps: [
              `$t_0 = ${tEarth}\\times 0.8 = ${tProper}$ বছর।`,
              `বর্তমান বয়স $= ${startAge} + ${tProper} = ${nowAge}$ বছর।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp89-p3',
      label: '$\\gamma = n$ হলে বেগ $v$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: '২', ans: '$\\frac{\\sqrt{3}}{2}c$', w: ['$\\frac{1}{2}c$', '$\\frac{2}{\\sqrt{3}}c$', '$\\frac{\\sqrt{2}}{2}c$'] },
          { n: '৩', ans: '$\\frac{2\\sqrt{2}}{3}c$', w: ['$\\frac{\\sqrt{3}}{2}c$', '$\\frac{1}{3}c$', '$\\frac{3}{2\\sqrt{2}}c$'] },
          { n: '৪', ans: '$\\frac{\\sqrt{15}}{4}c$', w: ['$\\frac{3}{4}c$', '$\\frac{\\sqrt{3}}{2}c$', '$\\frac{15}{16}c$'] },
          { n: '৫', ans: '$\\frac{2\\sqrt{6}}{5}c$', w: ['$\\frac{4}{5}c$', '$\\frac{\\sqrt{5}}{5}c$', '$\\frac{3}{5}c$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp89-p3-${c.n}`,
          typeId: 89,
          formulaIndex: 2,
          formulaLabel: '$n$-গুণ ভর/সময় $\\Rightarrow v$',
          prompt: `কোনো কণার চলমান ভর তার স্থির ভরের ${c.n} গুণ হতে হলে কণাটির বেগ কত হতে হবে?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$v = c\\frac{\\sqrt{n^2-1}}{n}$',
            whyThisValue: '$\\gamma = n$ বসিয়ে এক ধাপেই বেগ পাওয়া যায়।',
            steps: [`$v = c\\frac{\\sqrt{n^2-1}}{n} = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp89-p4',
      label: 'গতির লম্ব দিকে প্রস্থ ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const L0 = pickOne([80, 100, 120, 150], rng);
        const W0 = pickOne([12, 15, 20, 25], rng);
        return buildSmartMcq({
          signature: `mp89-p4-${L0}-${W0}`,
          typeId: 89,
          formulaIndex: 2,
          formulaLabel: 'প্রস্থ অপরিবর্তিত',
          prompt: `একটি মহাকাশযানের দৈর্ঘ্য $${L0}\\text{ m}$ ও প্রস্থ $${W0}\\text{ m}$। যানটি $0.8c$ বেগে দৈর্ঘ্য বরাবর চললে এর প্রস্থ কত হবে?`,
          correct: `$${W0}\\text{ m}$`,
          distractors: [
            `$${+(W0 * 0.6).toFixed(1)}\\text{ m}$`,
            `$${+(W0 * 0.8).toFixed(1)}\\text{ m}$`,
            `$${+(L0 * 0.6).toFixed(1)}\\text{ m}$`,
          ],
          explanation: {
            formulaUsed: '$W = W_0$',
            whyThisValue: 'দৈর্ঘ্য সংকোচন কেবল গতির দিকেই হয়; গতির লম্ব দিকে প্রস্থ অপরিবর্তিত থাকে।',
            steps: [`যানটি দৈর্ঘ্য বরাবর চলছে, তাই প্রস্থ $= ${W0}\\text{ m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp89-p5',
      label: 'চলমান ভর ($0.6c$ / $0.8c$)',
      generate: (stage, rng = Math.random) => {
        const m0 = pickOne([4, 8, 12, 16], rng);
        const m = m0 * 1.25;
        return buildSmartMcq({
          signature: `mp89-p5-${m0}`,
          typeId: 89,
          formulaIndex: 1,
          formulaLabel: 'আপেক্ষিক ভর ($0.6c$)',
          prompt: `স্থির অবস্থায় একটি কণার ভর $${m0}\\times 10^{-27}\\text{ kg}$। কণাটি $0.6c$ বেগে গতিশীল হলে এর চলমান ভর কত হবে?`,
          correct: `$${m}\\times 10^{-27}\\text{ kg}$`,
          distractors: [
            `$${+(m0 * 0.8).toFixed(1)}\\times 10^{-27}\\text{ kg}$`,
            `$${+(m0 * 0.6).toFixed(1)}\\times 10^{-27}\\text{ kg}$`,
            `$${m0 * 2}\\times 10^{-27}\\text{ kg}$`,
          ],
          explanation: {
            formulaUsed: '$m = \\frac{m_0}{\\sqrt{1-v^2/c^2}}$',
            whyThisValue: '$0.6c$-এ $\\gamma = \\frac{1}{0.8} = 1.25$, তাই ভর $1.25$ গুণ হয়।',
            steps: [`$m = 1.25\\times ${m0}\\times 10^{-27} = ${m}\\times 10^{-27}\\text{ kg}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp89-p6',
      label: 'রড অতিক্রম করার সময় ($t=L/v$)',
      generate: (stage, rng = Math.random) => {
        const L0 = pickOne([1, 2, 3, 4], rng);
        const tNs = +(2.5 * L0).toFixed(1);
        return buildSmartMcq({
          signature: `mp89-p6-${L0}`,
          typeId: 89,
          formulaIndex: 2,
          formulaLabel: 'রড অতিক্রম সময়',
          prompt: `$${L0}\\text{ m}$ নিশ্চল দৈর্ঘ্যের একটি দণ্ড $0.8c$ বেগে একজন পর্যবেক্ষককে অতিক্রম করে। পর্যবেক্ষকের কাঠামোতে দণ্ডটি পেরোতে কত সময় লাগবে?`,
          correct: `$${tNs}\\text{ ns}$`,
          distractors: [
            `$${+(tNs * 2).toFixed(1)}\\text{ ns}$`,
            `$${+(4.17 * L0).toFixed(1)}\\text{ ns}$`,
            `$${+(1.5 * L0).toFixed(1)}\\text{ ns}$`,
          ],
          explanation: {
            formulaUsed: '$L = 0.6L_0,\\quad t = \\frac{L}{0.8c}$',
            whyThisValue: '$0.8c$-এ $L=0.6L_0$ এবং $v=2.4\\times 10^8\\text{ m/s}$, তাই প্রতি মিটারে লাগে $2.5\\text{ ns}$।',
            steps: [
              `$L = ${L0}\\times 0.6 = ${+(0.6 * L0).toFixed(1)}\\text{ m}$।`,
              `$t = \\frac{${+(0.6 * L0).toFixed(1)}}{2.4\\times 10^8} = ${tNs}\\text{ ns}$।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 90: ভর-শক্তি সমীকরণ ও আপেক্ষিক গতিশক্তি
  // =========================================================================
  90: [
    {
      id: 'mp90-p1',
      label: '$E_k = kE_0 \\Rightarrow m$',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([1, 2, 3, 4, 5], rng);
        return buildSmartMcq({
          signature: `mp90-p1-${k}`,
          typeId: 90,
          formulaIndex: 1,
          formulaLabel: 'গতিশক্তি থেকে ভর',
          prompt: `কোনো কণার গতিশক্তি এর স্থিতাবস্থার শক্তির $${k}$ গুণ হলে কণাটির গতিশীল ভর স্থির ভরের কত গুণ?`,
          correct: `$${k + 1}$ গুণ`,
          distractors: [`$${k}$ গুণ`, `$${k + 2}$ গুণ`, `$${Math.max(1, k - 1) === k ? k * 2 : k * k}$ গুণ`],
          explanation: {
            formulaUsed: '$E_k = (m - m_0)c^2 = km_0c^2$',
            whyThisValue: 'মোট ভর পেতে গতিশক্তির গুণক $k$-এর সাথে স্থির ভর $+1$ যোগ করতে হয়।',
            steps: [`$m - m_0 = ${k}m_0 \\Rightarrow m = ${k + 1}m_0$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp90-p2',
      label: 'গ্রাম ভর থেকে জুল শক্তি',
      generate: (stage, rng = Math.random) => {
        const g = pickOne([2, 3, 5, 8], rng);
        const val = +(g * 0.9).toFixed(1);
        return buildSmartMcq({
          signature: `mp90-p2-${g}`,
          typeId: 90,
          formulaIndex: 0,
          formulaLabel: '$E = mc^2$ (গ্রাম)',
          prompt: `$${g}\\text{ g}$ ভর সম্পূর্ণরূপে শক্তিতে রূপান্তরিত হলে কত জুল শক্তি পাওয়া যাবে?`,
          correct: `$${val}\\times 10^{14}\\text{ J}$`,
          distractors: [
            `$${val}\\times 10^{17}\\text{ J}$`,
            `$${+(g * 0.3).toFixed(1)}\\times 10^{14}\\text{ J}$`,
            `$${val}\\times 10^{11}\\text{ J}$`,
          ],
          explanation: {
            formulaUsed: '$E = mc^2$',
            whyThisValue: '$1\\text{ g} = 9\\times 10^{13}\\text{ J} = 0.9\\times 10^{14}\\text{ J}$।',
            steps: [`$E = ${g}\\times 10^{-3}\\times 9\\times 10^{16} = ${val}\\times 10^{14}\\text{ J}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp90-p3',
      label: '$E_k$ থেকে ইলেকট্রনের চলমান ভর',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([1, 2, 3, 4], rng);
        const Ek = 9 * k;
        const m = +(9.1 + k).toFixed(1);
        return buildSmartMcq({
          signature: `mp90-p3-${k}`,
          typeId: 90,
          formulaIndex: 2,
          formulaLabel: '$m = m_0 + E_k/c^2$',
          prompt: `$${Ek}\\times 10^{-15}\\text{ J}$ গতিশক্তিসম্পন্ন একটি ইলেকট্রনের চলমান ভর কত?`,
          correct: `$${m}\\times 10^{-31}\\text{ kg}$`,
          distractors: [
            `$${+(9.1 - k * 0.5).toFixed(1)}\\times 10^{-31}\\text{ kg}$`,
            `$${k}\\times 10^{-31}\\text{ kg}$`,
            `$${+(9.1 + k * 2).toFixed(1)}\\times 10^{-31}\\text{ kg}$`,
          ],
          explanation: {
            formulaUsed: '$m = m_0 + \\frac{E_k}{c^2}$',
            whyThisValue: `$\\Delta m = \\frac{${Ek}\\times 10^{-15}}{9\\times 10^{16}} = ${k}\\times 10^{-31}\\text{ kg}$।`,
            steps: [`$m = (9.1 + ${k})\\times 10^{-31} = ${m}\\times 10^{-31}\\text{ kg}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp90-p4',
      label: 'গতিশক্তি মোট শক্তির শতকরা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { pct: 50, gamma: 2, ans: '$\\frac{\\sqrt{3}}{2}c$', w: ['$\\frac{1}{2}c$', '$\\frac{\\sqrt{15}}{4}c$', '$\\frac{3}{4}c$'] },
          { pct: 75, gamma: 4, ans: '$\\frac{\\sqrt{15}}{4}c$', w: ['$\\frac{3}{4}c$', '$\\frac{\\sqrt{3}}{2}c$', '$\\frac{15}{16}c$'] },
          { pct: 20, gamma: 1.25, ans: '$0.6c$', w: ['$0.8c$', '$0.2c$', '$0.5c$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp90-p4-${c.pct}`,
          typeId: 90,
          formulaIndex: 1,
          formulaLabel: '$E_k$ শতকরা $\\Rightarrow v$',
          prompt: `একটি প্রোটনের গতিশক্তি এর মোট শক্তির $${c.pct}\\%$। প্রোটনটির দ্রুতি কত?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$E_0 = (1 - \\frac{E_k}{E})E \\Rightarrow \\gamma = \\frac{E}{E_0}$',
            whyThisValue: `$E_0 = ${100 - c.pct}\\% E \\Rightarrow \\gamma = ${c.gamma}$।`,
            steps: [`$\\gamma = ${c.gamma} \\Rightarrow v = c\\frac{\\sqrt{\\gamma^2-1}}{\\gamma} = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp90-p5',
      label: 'শক্তি থেকে ভর হ্রাস ($\\Delta m = E/c^2$)',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([1.8, 2.7, 3.6, 4.5], rng);
        const dm = +(n / 0.9).toFixed(1);
        return buildSmartMcq({
          signature: `mp90-p5-${n}`,
          typeId: 90,
          formulaIndex: 0,
          formulaLabel: '$\\Delta m = E/c^2$',
          prompt: `একটি বিক্রিয়ায় $${n}\\times 10^{15}\\text{ J}$ শক্তি উৎপন্ন হলে রূপান্তরিত ভরের পরিমাণ কত?`,
          correct: `$${dm}\\times 10^{-2}\\text{ kg}$`,
          distractors: [
            `$${dm}\\times 10^{-1}\\text{ kg}$`,
            `$${dm}\\times 10^{-3}\\text{ kg}$`,
            `$${+(n * 3).toFixed(1)}\\times 10^{-2}\\text{ kg}$`,
          ],
          explanation: {
            formulaUsed: '$\\Delta m = \\frac{E}{c^2}$',
            whyThisValue: '$c^2 = 9\\times 10^{16}$ দিয়ে ভাগ করলেই $\\Delta m$ কেজিতে মেলে।',
            steps: [`$\\Delta m = \\frac{${n}\\times 10^{15}}{9\\times 10^{16}} = ${dm}\\times 10^{-2}\\text{ kg}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp90-p6',
      label: 'আপেক্ষিক শক্তি-ভরবেগ ($E^2=p^2c^2+m_0^2c^4$)',
      generate: (stage, rng = Math.random) => {
        const triples = [
          { E: 5, p: 4, m0: 3 },
          { E: 10, p: 8, m0: 6 },
          { E: 13, p: 12, m0: 5 },
          { E: 15, p: 12, m0: 9 },
        ];
        const t = pickOne(triples, rng);
        return buildSmartMcq({
          signature: `mp90-p6-${t.E}`,
          typeId: 90,
          formulaIndex: 2,
          formulaLabel: '$E^2 = p^2c^2 + m_0^2c^4$',
          prompt: `একটি কণার মোট আপেক্ষিক শক্তি $${t.E}\\text{ J}$ এবং আপেক্ষিক ভরবেগ $${t.p}\\text{ J}/c$। কণাটির স্থির ভর $\\text{J}/c^2$ এককে কত?`,
          correct: `$${t.m0}\\text{ J}/c^2$`,
          distractors: [
            `$${t.E - t.p}\\text{ J}/c^2$`,
            `$${t.E + t.p}\\text{ J}/c^2$`,
            `$${t.m0 * 2}\\text{ J}/c^2$`,
          ],
          explanation: {
            formulaUsed: '$m_0c^2 = \\sqrt{E^2 - (pc)^2}$',
            whyThisValue: 'পাইথাগোরীয় ত্রয়ী দিয়ে বর্গমূল মুখেই বের হয়।',
            steps: [`$m_0 = \\frac{\\sqrt{${t.E}^2 - ${t.p}^2}}{c^2} = ${t.m0}\\text{ J}/c^2$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 91: কোয়ান্টাম তত্ত্ব, ফোটনের শক্তি ও ভরবেগ
  // =========================================================================
  91: [
    {
      id: 'mp91-p1',
      label: '$12400/\\lambda$ ফোটন শক্তি (eV)',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { lam: 2000, E: '6.2' },
          { lam: 4000, E: '3.1' },
          { lam: 5000, E: '2.48' },
          { lam: 6200, E: '2.0' },
        ];
        const p = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: `mp91-p1-${p.lam}`,
          typeId: 91,
          formulaIndex: 0,
          formulaLabel: '$E(\\text{eV})=12400/\\lambda$',
          prompt: `$${p.lam}\\text{ Å}$ তরঙ্গদৈর্ঘ্যের একটি ফোটনের শক্তি $\\text{eV}$ এককে কত?`,
          correct: `$${p.E}\\text{ eV}$`,
          distractors: [
            `$${+(Number(p.E) * 2).toFixed(2)}\\text{ eV}$`,
            `$${+(Number(p.E) / 2).toFixed(2)}\\text{ eV}$`,
            `$${+(Number(p.E) + 1.5).toFixed(2)}\\text{ eV}$`,
          ],
          explanation: {
            formulaUsed: '$E(\\text{eV}) \\approx \\frac{12400}{\\lambda(\\text{Å})}$',
            whyThisValue: 'ক্যালকুলেটর ছাড়া $12400/\\lambda$ বসালেই সরাসরি $\\text{eV}$ পাওয়া যায়।',
            steps: [`$E = \\frac{12400}{${p.lam}} = ${p.E}\\text{ eV}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp91-p2',
      label: '$6.63$ কাটাকাটি কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([1, 2, 3, 5], rng);
        const Eev = +(6.63 * k).toFixed(2);
        const f = +(1.6 * k).toFixed(1);
        return buildSmartMcq({
          signature: `mp91-p2-${k}`,
          typeId: 91,
          formulaIndex: 0,
          formulaLabel: '$f = E/h$ কাটাকাটি',
          prompt: `$${Eev}\\text{ eV}$ শক্তিবিশিষ্ট একটি ফোটনের কম্পাঙ্ক কত?`,
          correct: `$${f}\\times 10^{15}\\text{ Hz}$`,
          distractors: [
            `$${f}\\times 10^{14}\\text{ Hz}$`,
            `$${+(f * 2).toFixed(1)}\\times 10^{15}\\text{ Hz}$`,
            `$${Eev}\\times 10^{15}\\text{ Hz}$`,
          ],
          explanation: {
            formulaUsed: '$f = \\frac{E}{h}$',
            whyThisValue: '$6.63$ লব-হর থেকে সরাসরি কেটে গিয়ে শুধু $1.6k\\times 10^{15}$ থাকে।',
            steps: [`$f = \\frac{${Eev}\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}} = ${f}\\times 10^{15}\\text{ Hz}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp91-p3',
      label: 'ফোটনের ভরবেগ ($p = E/c$)',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([3, 6, 9, 12], rng);
        const pVal = +((k / 3) * 1.6).toFixed(1);
        return buildSmartMcq({
          signature: `mp91-p3-${k}`,
          typeId: 91,
          formulaIndex: 1,
          formulaLabel: '$p = E/c$',
          prompt: `একটি ফোটনের শক্তি $${k}\\text{ eV}$ হলে এর রৈখিক ভরবেগ কত?`,
          correct: `$${pVal}\\times 10^{-27}\\text{ kg ms}^{-1}$`,
          distractors: [
            `$${pVal}\\times 10^{-30}\\text{ kg ms}^{-1}$`,
            `$${+(pVal * 2).toFixed(1)}\\times 10^{-27}\\text{ kg ms}^{-1}$`,
            `$${pVal}\\times 10^{-20}\\text{ kg ms}^{-1}$`,
          ],
          explanation: {
            formulaUsed: '$p = \\frac{E}{c}$',
            whyThisValue: `$\\frac{${k}}{3}\\times 1.6 = ${pVal}$ এবং ঘাত $10^{-19-8}=10^{-27}$।`,
            steps: [`$p = \\frac{${k}\\times 1.6\\times 10^{-19}}{3\\times 10^8} = ${pVal}\\times 10^{-27}\\text{ kg ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp91-p4',
      label: 'জুল শক্তি থেকে $\\lambda$ (nm)',
      generate: (stage, rng = Math.random) => {
        const factor = pickOne([1, 2, 3, 5], rng);
        const Ecoef = +(6.63 / factor).toFixed(2);
        const lamNm = 300 * factor;
        return buildSmartMcq({
          signature: `mp91-p4-${factor}`,
          typeId: 91,
          formulaIndex: 0,
          formulaLabel: '$\\lambda = hc/E$',
          prompt: `$${Ecoef}\\times 10^{-19}\\text{ J}$ শক্তিবিশিষ্ট ফোটনের তরঙ্গদৈর্ঘ্য কত $\\text{nm}$?`,
          correct: `$${lamNm}\\text{ nm}$`,
          distractors: [
            `$${lamNm * 2}\\text{ nm}$`,
            `$${Math.round(lamNm / 2)}\\text{ nm}$`,
            `$${lamNm / 10}\\text{ nm}$`,
          ],
          explanation: {
            formulaUsed: '$\\lambda = \\frac{hc}{E}$',
            whyThisValue: '$6.63\\times 10^{-19}\\text{ J} \\leftrightarrow 300\\text{ nm}$, এবং $\\lambda \\propto 1/E$।',
            steps: [`$\\lambda = \\frac{6.63\\times 10^{-34}\\times 3\\times 10^8}{${Ecoef}\\times 10^{-19}} = ${lamNm}\\text{ nm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp91-p5',
      label: 'বর্ণালির শক্তির ক্রম',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'নিচের কোন বিকিরণের ফোটন শক্তি সর্বাধিক?', a: 'গামা রশ্মি', w: ['এক্স-রে', 'অতিবেগুনি রশ্মি', 'বেগুনি আলো'] },
          { q: 'নিচের কোনটির ফোটন শক্তি সর্বনিম্ন?', a: 'রেডিও তরঙ্গ', w: ['অবলোহিত রশ্মি', 'লাল আলো', 'মাইক্রোওয়েভ'] },
          { q: 'আলোর তীব্রতা দ্বিগুণ করলে (কম্পাঙ্ক স্থির) প্রতিটি ফোটনের শক্তি কেমন হবে?', a: 'অপরিবর্তিত থাকবে', w: ['দ্বিগুণ হবে', 'অর্ধেক হবে', 'চারগুণ হবে'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp91-p5-${c.a.slice(0, 5)}`,
          typeId: 91,
          formulaIndex: 2,
          formulaLabel: 'বর্ণালি ও তীব্রতা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$E = hf = \\frac{hc}{\\lambda}$',
            whyThisValue: 'ফোটনের শক্তি কেবল কম্পাঙ্কের ওপর নির্ভর করে, তীব্রতার ওপর নয়।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp91-p6',
      label: 'হাইড্রোজেনসদৃশ আয়নের $\\lambda \\propto 1/Z^2$',
      generate: (stage, rng = Math.random) => {
        const ion = pickOne(
          [
            { name: '$\\text{He}^+$', Z: 2 },
            { name: '$\\text{Li}^{2+}$', Z: 3 },
            { name: '$\\text{Be}^{3+}$', Z: 4 },
          ],
          rng
        );
        return buildSmartMcq({
          signature: `mp91-p6-${ion.Z}`,
          typeId: 91,
          formulaIndex: 2,
          formulaLabel: '$\\lambda \\propto 1/Z^2$',
          prompt: `$n=2\\to n=1$ ধাপান্তরে $\\text{H}$ পরমাণুর নিঃসৃত তরঙ্গদৈর্ঘ্য $\\lambda$ হলে ${ion.name} আয়নের একই ধাপান্তরে তরঙ্গদৈর্ঘ্য কত হবে?`,
          correct: `$\\frac{\\lambda}{${ion.Z * ion.Z}}$`,
          distractors: [
            `$\\frac{\\lambda}{${ion.Z}}$`,
            `$${ion.Z * ion.Z}\\lambda$`,
            `$${ion.Z}\\lambda$`,
          ],
          explanation: {
            formulaUsed: '$\\frac{1}{\\lambda} \\propto Z^2 \\Rightarrow \\lambda \\propto \\frac{1}{Z^2}$',
            whyThisValue: `${ion.name}-এর $Z=${ion.Z}$ হওয়ায় তরঙ্গদৈর্ঘ্য $Z^2=${ion.Z * ion.Z}$ গুণ কমবে।`,
            steps: [`$\\lambda\' = \\frac{\\lambda}{${ion.Z}^2} = \\frac{\\lambda}{${ion.Z * ion.Z}}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 92: ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ও হাইজেনবার্গ অনিশ্চয়তা
  // =========================================================================
  92: [
    {
      id: 'mp92-p1',
      label: '$E_k$ $n$-গুণ হলে $\\lambda$ পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: '২', ans: '$\\frac{1}{\\sqrt{2}}$ গুণ', w: ['$\\frac{1}{2}$ গুণ', '$\\sqrt{2}$ গুণ', '$2$ গুণ'] },
          { n: '৪', ans: '$\\frac{1}{2}$ গুণ', w: ['$\\frac{1}{4}$ গুণ', '$2$ গুণ', '$4$ গুণ'] },
          { n: '৯', ans: '$\\frac{1}{3}$ গুণ', w: ['$\\frac{1}{9}$ গুণ', '$3$ গুণ', '$\\frac{1}{\\sqrt{3}}$ গুণ'] },
          { n: '১৬', ans: '$\\frac{1}{4}$ গুণ', w: ['$\\frac{1}{16}$ গুণ', '$4$ গুণ', '$\\frac{1}{2}$ গুণ'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp92-p1-${c.n}`,
          typeId: 92,
          formulaIndex: 0,
          formulaLabel: '$\\lambda \\propto 1/\\sqrt{E_k}$',
          prompt: `কোনো মুক্ত ইলেকট্রনের গতিশক্তি ${c.n} গুণ করা হলে এর ডি-ব্রগলি তরঙ্গদৈর্ঘ্য পূর্বের কত গুণ হবে?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\lambda = \\frac{h}{\\sqrt{2mE_k}} \\propto \\frac{1}{\\sqrt{E_k}}$',
            whyThisValue: 'গতিশক্তি $n$-গুণ হলে তরঙ্গদৈর্ঘ্য $1/\\sqrt{n}$ গুণ হয়।',
            steps: [`$\\frac{\\lambda\'}{\\lambda} = \\frac{1}{\\sqrt{n}} = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp92-p2',
      label: 'ইলেকট্রনের $\\lambda \\approx 12.27/\\sqrt{V}$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { V: 100, ans: '$1.23\\text{ Å}$', w: ['$12.27\\text{ Å}$', '$0.123\\text{ Å}$', '$2.45\\text{ Å}$'] },
          { V: 10000, ans: '$0.123\\text{ Å}$', w: ['$1.23\\text{ Å}$', '$0.012\\text{ Å}$', '$12.27\\text{ Å}$'] },
          { V: 400, ans: '$0.61\\text{ Å}$', w: ['$1.23\\text{ Å}$', '$0.31\\text{ Å}$', '$2.45\\text{ Å}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp92-p2-${c.V}`,
          typeId: 92,
          formulaIndex: 0,
          formulaLabel: '$\\lambda = 12.27/\\sqrt{V}$',
          prompt: `$${c.V}\\text{ V}$ বিভব পার্থক্যে ত্বরিত একটি ইলেকট্রনের ডি-ব্রগলি তরঙ্গদৈর্ঘ্য কত?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\lambda(\\text{Å}) \\approx \\frac{12.27}{\\sqrt{V}}$',
            whyThisValue: `$\\sqrt{${c.V}} = ${Math.sqrt(c.V)}$ দিয়ে $12.27$-কে ভাগ করলেই উত্তর!`,
            steps: [`$\\lambda = \\frac{12.27}{${Math.sqrt(c.V)}} \\approx $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp92-p3',
      label: 'ইলেকট্রন বনাম প্রোটন তুলনা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'একটি ইলেকট্রন ও একটি প্রোটনের ডি-ব্রগলি তরঙ্গদৈর্ঘ্য সমান হলে কার গতিশক্তি বেশি?', a: 'ইলেকট্রনের গতিশক্তি বেশি', w: ['প্রোটনের গতিশক্তি বেশি', 'উভয়ের গতিশক্তি সমান', 'ইলেকট্রনের ভরবেগ বেশি'] },
          { q: 'একটি ইলেকট্রন ও একটি প্রোটনের গতিশক্তি সমান হলে কার ডি-ব্রগলি তরঙ্গদৈর্ঘ্য বেশি?', a: 'ইলেকট্রনের তরঙ্গদৈর্ঘ্য বেশি', w: ['প্রোটনের তরঙ্গদৈর্ঘ্য বেশি', 'উভয়ের তরঙ্গদৈর্ঘ্য সমান', 'উভয়ের ভরবেগ সমান'] },
          { q: 'একটি ইলেকট্রন ও একটি প্রোটনের ডি-ব্রগলি তরঙ্গদৈর্ঘ্য সমান হলে কোন রাশিটি উভয়ের সমান?', a: 'ভরবেগ ($p$)', w: ['বেগ ($v$)', 'গতিশক্তি ($E_k$)', 'স্থির ভর ($m_0$)'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp92-p3-${c.a.slice(0, 6)}`,
          typeId: 92,
          formulaIndex: 1,
          formulaLabel: 'ইলেকট্রন বনাম প্রোটন',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mE_k}}$',
            whyThisValue: 'ইলেকট্রনের ভর প্রোটনের চেয়ে অনেক কম ($m_e \\ll m_p$) হওয়ায় ব্যস্তানুপাত নিয়মে ইলেকট্রন বড় হয়।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp92-p4',
      label: '$p = h/\\lambda$ সরাসরি গণনা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: '1.5', p: '4.42' },
          { lam: '3.0', p: '2.21' },
          { lam: '2.21', p: '3.0' },
          { lam: '6.63', p: '1.0' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp92-p4-${c.lam}`,
          typeId: 92,
          formulaIndex: 0,
          formulaLabel: '$p = h/\\lambda$',
          prompt: `একটি কণার ডি-ব্রগলি তরঙ্গদৈর্ঘ্য $${c.lam}\\times 10^{-12}\\text{ m}$ হলে এর ভরবেগ কত?`,
          correct: `$${c.p}\\times 10^{-22}\\text{ kg ms}^{-1}$`,
          distractors: [
            `$${c.p}\\times 10^{-21}\\text{ kg ms}^{-1}$`,
            `$${c.p}\\times 10^{-23}\\text{ kg ms}^{-1}$`,
            `$${+(Number(c.p) * 2).toFixed(2)}\\times 10^{-22}\\text{ kg ms}^{-1}$`,
          ],
          explanation: {
            formulaUsed: '$p = \\frac{h}{\\lambda}$',
            whyThisValue: `$\\frac{6.63}{${c.lam}} = ${c.p}$ এবং ঘাত $10^{-34+12} = 10^{-22}$।`,
            steps: [`$p = \\frac{6.63\\times 10^{-34}}{${c.lam}\\times 10^{-12}} = ${c.p}\\times 10^{-22}\\text{ kg ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp92-p5',
      label: 'হাইজেনবার্গ অনিশ্চয়তা অনুপাত',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4, 5], rng);
        return buildSmartMcq({
          signature: `mp92-p5-${n}`,
          typeId: 92,
          formulaIndex: 2,
          formulaLabel: 'হাইজেনবার্গ অনুপাত',
          prompt: `হাইজেনবার্গের অনিশ্চয়তা নীতি অনুসারে কোনো কণার অবস্থান-অনিশ্চয়তা $${n}$ গুণ বৃদ্ধি করলে ন্যূনতম ভরবেগ-অনিশ্চয়তা কী হবে?`,
          correct: `$\\frac{1}{${n}}$ গুণ হবে`,
          distractors: [`$${n}$ গুণ হবে`, `$\\frac{1}{${n * n}}$ গুণ হবে`, 'অপরিবর্তিত থাকবে'],
          explanation: {
            formulaUsed: '$\\Delta x \\cdot \\Delta p_{\\min} = \\frac{\\hbar}{2} = \\text{ধ্রুব}$',
            whyThisValue: '$\\Delta p_{\\min} \\propto \\frac{1}{\\Delta x}$, তাই অবস্থান অনিশ্চয়তা $n$ গুণ বাড়লে ভরবেগ অনিশ্চয়তা $1/n$ গুণ হয়।',
            steps: [`$\\Delta p\' = \\frac{\\Delta p}{${n}}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp92-p6',
      label: 'বিভব $V$-এ ত্বরিত কণার বেগ',
      generate: (stage, rng = Math.random) => {
        const factor = pickOne([4, 9, 16, 25], rng);
        const root = Math.sqrt(factor);
        return buildSmartMcq({
          signature: `mp92-p6-${factor}`,
          typeId: 92,
          formulaIndex: 2,
          formulaLabel: '$v = \\sqrt{2eV/m}$',
          prompt: `একটি ইলেকট্রনকে স্থিরাবস্থা থেকে ত্বরিত করার বিভব পার্থক্য $${factor}$ গুণ করা হলে এর বেগ কত গুণ হবে?`,
          correct: `$${root}$ গুণ`,
          distractors: [`$${factor}$ গুণ`, `$\\frac{1}{${root}}$ গুণ`, `$${root * 2}$ গুণ`],
          explanation: {
            formulaUsed: '$v = \\sqrt{\\frac{2eV}{m}} \\propto \\sqrt{V}$',
            whyThisValue: 'বেগ ত্বরক বিভবের বর্গমূলের সমানুপাতিক।',
            steps: [`$\\frac{v\'}{v} = \\sqrt{${factor}} = ${root}$ গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 93: এক্স-রে ও কম্পটন ক্রিয়া
  // =========================================================================
  93: [
    {
      id: 'mp93-p1',
      label: 'কম্পটন সরণ কোণ ($\\theta=0^\\circ, 90^\\circ, 180^\\circ$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { deg: 0, ans: '$0$', w: ['$\\lambda_c$', '$2\\lambda_c$', '$\\frac{\\lambda_c}{2}$'] },
          { deg: 60, ans: '$\\frac{\\lambda_c}{2}$', w: ['$\\lambda_c$', '$2\\lambda_c$', '$0$'] },
          { deg: 90, ans: '$\\lambda_c$', w: ['$2\\lambda_c$', '$\\frac{\\lambda_c}{2}$', '$0$'] },
          { deg: 180, ans: '$2\\lambda_c$', w: ['$\\lambda_c$', '$0$', '$4\\lambda_c$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp93-p1-${c.deg}`,
          typeId: 93,
          formulaIndex: 1,
          formulaLabel: '$\\Delta\\lambda = \\lambda_c(1-\\cos\\theta)$',
          prompt: `কম্পটন ক্রিয়ায় বিক্ষেপণ কোণ $${c.deg}^\\circ$ হলে তরঙ্গদৈর্ঘ্যের পরিবর্তন $\\Delta\\lambda$ কত হবে? [কম্পটন তরঙ্গদৈর্ঘ্য $= \\lambda_c$]`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\Delta\\lambda = \\lambda_c(1 - \\cos\\theta)$',
            whyThisValue: `$\\theta = ${c.deg}^\\circ$ বসালে সরাসরি ${c.ans} পাওয়া যায়।`,
            steps: [`$\\Delta\\lambda = \\lambda_c(1 - \\cos ${c.deg}^\\circ) = $ ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp93-p2',
      label: 'কম্পটন তরঙ্গদৈর্ঘ্য ভর অনুপাত',
      generate: (stage, rng = Math.random) => {
        const ratio = pickOne(
          [
            { label: '$\\frac{a}{b}$', inv: '$\\frac{b}{a}$', sq: '$\\frac{a^2}{b^2}$', sqi: '$\\frac{b^2}{a^2}$' },
            { label: '$1836$', inv: '$\\frac{1}{1836}$', sq: '$\\sqrt{1836}$', sqi: '$1836^2$' },
            { label: '$\\frac{x}{y}$', inv: '$\\frac{y}{x}$', sq: '$\\frac{x^2}{y}$', sqi: '$\\frac{y^2}{x^2}$' },
          ],
          rng
        );
        return buildSmartMcq({
          signature: `mp93-p2-${ratio.label}`,
          typeId: 93,
          formulaIndex: 1,
          formulaLabel: '$\\lambda_c \\propto 1/m_0$',
          prompt: `প্রোটনের ভর ইলেকট্রনের ভরের ${ratio.label} গুণ হলে, ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য প্রোটনের কম্পটন তরঙ্গদৈর্ঘ্যের কত গুণ?`,
          correct: ratio.label,
          distractors: [ratio.inv, ratio.sq, ratio.sqi],
          explanation: {
            formulaUsed: '$\\lambda_c = \\frac{h}{m_0c} \\Rightarrow \\frac{\\lambda_e}{\\lambda_p} = \\frac{m_p}{m_e}$',
            whyThisValue: 'কম্পটন তরঙ্গদৈর্ঘ্য ভরের ব্যস্তানুপাতিক।',
            steps: [`$\\frac{\\lambda_e}{\\lambda_p} = \\frac{m_p}{m_e} = $ ${ratio.label}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp93-p3',
      label: 'এক্স-রে ফোটন সংখ্যা ($N=E_T/E$)',
      generate: (stage, rng = Math.random) => {
        const nMult = pickOne([1, 2, 3, 5], rng);
        const Et = +(0.64 * nMult).toFixed(2);
        return buildSmartMcq({
          signature: `mp93-p3-${nMult}`,
          typeId: 93,
          formulaIndex: 0,
          formulaLabel: 'এক্স-রে ফোটন সংখ্যা',
          prompt: `এক্স-রে করার সময় $${Et}\\times 10^{-3}\\text{ J}$ শক্তি শোষিত হলো। প্রতিটি ফোটনের শক্তি $40\\text{ keV}$ হলে মোট ফোটন সংখ্যা কত?`,
          correct: `$${nMult}\\times 10^{11}$`,
          distractors: [
            `$${nMult}\\times 10^{12}$`,
            `$${nMult}\\times 10^{10}$`,
            `$${nMult * 2}\\times 10^{11}$`,
          ],
          explanation: {
            formulaUsed: '$N = \\frac{E_T}{E_{\\text{ফোটন}}}$',
            whyThisValue: '$40\\text{ keV} = 6.4\\times 10^{-15}\\text{ J}$ দিয়ে সরাসরি ভাগ করো।',
            steps: [`$N = \\frac{${Et}\\times 10^{-3}}{6.4\\times 10^{-15}} = ${nMult}\\times 10^{11}$ টি।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp93-p4',
      label: 'এক্স-রে ন্যূনতম তরঙ্গদৈর্ঘ্য ($12400/V$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { kV: 12.4, lam: '1.0' },
          { kV: 24.8, lam: '0.5' },
          { kV: 62, lam: '0.2' },
          { kV: 31, lam: '0.4' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp93-p4-${c.kV}`,
          typeId: 93,
          formulaIndex: 0,
          formulaLabel: '$\\lambda_{\\min} = 12400/V$',
          prompt: `একটি এক্স-রে নলে $${c.kV}\\text{ kV}$ বিভব প্রয়োগ করলে উৎপন্ন এক্স-রে-এর ন্যূনতম তরঙ্গদৈর্ঘ্য কত?`,
          correct: `$${c.lam}\\text{ Å}$`,
          distractors: [
            `$${+(Number(c.lam) * 2).toFixed(1)}\\text{ Å}$`,
            `$${+(Number(c.lam) * 10).toFixed(1)}\\text{ Å}$`,
            `$${+(Number(c.lam) / 2).toFixed(2)}\\text{ Å}$`,
          ],
          explanation: {
            formulaUsed: '$\\lambda_{\\min}(\\text{Å}) = \\frac{12400}{V(\\text{volt})}$',
            whyThisValue: '$eV = hc/\\lambda_{\\min}$ থেকে সরাসরি $12400/V$ হ্যাক।',
            steps: [`$\\lambda_{\\min} = \\frac{12400}{${c.kV * 1000}} = ${c.lam}\\text{ Å}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp93-p5',
      label: 'এক্স-রে ধর্ম ও বিচ্যুতি',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'উচ্চ শক্তির তড়িৎ ক্ষেত্রে এক্স-রে প্রবেশ করলে কী ঘটবে?', a: 'কোনো দিকেই বিচ্যুত হবে না', w: ['ধনাত্মক পাতের দিকে বেঁকে যাবে', 'ঋণাত্মক পাতের দিকে বেঁকে যাবে', 'থেমে যাবে'] },
          { q: 'এক্স-রে এক্সপোজারের একক নিচের কোনটি?', a: 'রন্টজেন', w: ['বেকরেল', 'কুরি', 'টেসলা'] },
          { q: 'কম্পটন ক্রিয়ায় মুক্ত ইলেকট্রনের সাথে সংঘর্ষের পর ফোটনের কম্পাঙ্ক কী হয়?', a: 'হ্রাস পায়', w: ['বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'শূন্য হয়ে যায়'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp93-p5-${c.a.slice(0, 5)}`,
          typeId: 93,
          formulaIndex: 0,
          formulaLabel: 'এক্স-রে ও কম্পটন ধর্ম',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$q_{\\text{X-ray}} = 0,\\quad E\' < E \\Rightarrow f\' < f$',
            whyThisValue: 'এক্স-রে চার্জহীন এবং কম্পটন সংঘর্ষে ফোটন শক্তি হারায়।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp93-p6',
      label: 'ভেদনক্ষমতা বনাম গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'আলফা, বিটা, গামা ও এক্স-রশ্মির মধ্যে কার ভেদনযোগ্যতা সর্বাধিক?', a: 'গামা রশ্মি ($\\gamma$)', w: ['আলফা রশ্মি ($\\alpha$)', 'বিটা রশ্মি ($\\beta$)', 'এক্স-রশ্মি'] },
          { q: '$\\alpha, \\beta, \\gamma$ রশ্মির মধ্যে সাধারণত কার গতিশক্তি সবচেয়ে বেশি?', a: '$\\alpha$-রশ্মি', w: ['$\\gamma$-রশ্মি', '$\\beta$-রশ্মি', 'সবার সমান'] },
          { q: '$\\alpha, \\beta, \\gamma$ রশ্মির মধ্যে গ্যাসকে আয়নিত করার ক্ষমতা সবচেয়ে বেশি কার?', a: '$\\alpha$-রশ্মি', w: ['$\\gamma$-রশ্মি', '$\\beta$-রশ্মি', 'কোনোটিরই নয়'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp93-p6-${c.a.slice(0, 5)}`,
          typeId: 93,
          formulaIndex: 2,
          formulaLabel: '$\\alpha, \\beta, \\gamma$ তুলনা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{ভেদন: } \\gamma > \\text{X} > \\beta > \\alpha;\\quad \\text{আয়নন/গতিশক্তি: } \\alpha \\text{ সর্বোচ্চ}$',
            whyThisValue: 'গামার ভেদনক্ষমতা সর্বোচ্চ, আর ভারী আলফার গতিশক্তি ও আয়নন ক্ষমতা সর্বোচ্চ।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 94: আলোক তড়িৎ ক্রিয়া ও নিবৃত্তি বিভব
  // =========================================================================
  94: [
    {
      id: 'mp94-p1',
      label: 'সর্বোচ্চ গতিশক্তি ($E_{k,\\max}=hf-W_0$)',
      generate: (stage, rng = Math.random) => {
        const fMult = pickOne([2, 3, 4], rng);
        const hfVal = +(6.63 * fMult).toFixed(2);
        const W0 = +(hfVal - 10).toFixed(2);
        return buildSmartMcq({
          signature: `mp94-p1-${fMult}`,
          typeId: 94,
          formulaIndex: 0,
          formulaLabel: '$E_{k,\\max} = hf - W_0$',
          prompt: `$${fMult}\\times 10^{15}\\text{ Hz}$ কম্পাঙ্কের আলো $${W0}\\times 10^{-19}\\text{ J}$ কার্যাপেক্ষকের ধাতুতে আপতিত হলে নির্গত ইলেকট্রনের সর্বোচ্চ গতিশক্তি কত?`,
          correct: '$1\\times 10^{-18}\\text{ J}$',
          distractors: [
            '$5\\times 10^{-19}\\text{ J}$',
            '$2\\times 10^{-18}\\text{ J}$',
            '$1\\times 10^{-19}\\text{ J}$',
          ],
          explanation: {
            formulaUsed: '$E_{k,\\max} = hf - W_0$',
            whyThisValue: `$hf = ${hfVal}\\times 10^{-19}\\text{ J}$; বিয়োগফল $= 10\\times 10^{-19} = 1\\times 10^{-18}\\text{ J}$।`,
            steps: [
              `$hf = 6.63\\times ${fMult}\\times 10^{-19} = ${hfVal}\\times 10^{-19}\\text{ J}$।`,
              `$E_{k,\\max} = (${hfVal} - ${W0})\\times 10^{-19} = 1\\times 10^{-18}\\text{ J}$।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp94-p2',
      label: 'নিবৃত্তি বিভব ($V_0 = E_{k,\\max}/e$)',
      generate: (stage, rng = Math.random) => {
        const lam = pickOne([2000, 3100, 4000], rng);
        const E = +(12400 / lam).toFixed(1);
        const W0 = +(E - 1.5).toFixed(1);
        const V0 = +(E - W0).toFixed(1);
        return buildSmartMcq({
          signature: `mp94-p2-${lam}`,
          typeId: 94,
          formulaIndex: 0,
          formulaLabel: 'নিবৃত্তি বিভব $V_0$',
          prompt: `$${lam}\\text{ Å}$ তরঙ্গদৈর্ঘ্যের আলো $${W0}\\text{ eV}$ কার্যাপেক্ষকের ধাতুতে পড়লে নিবৃত্তি বিভব কত হবে?`,
          correct: `$${V0}\\text{ V}$`,
          distractors: [
            `$${+(E + W0).toFixed(1)}\\text{ V}$`,
            `$${E}\\text{ V}$`,
            `$${W0}\\text{ V}$`,
          ],
          explanation: {
            formulaUsed: '$eV_0 = \\frac{12400}{\\lambda} - W_0$',
            whyThisValue: 'শক্তি $\\text{eV}$-এ বের করলে তার সংখ্যাসূচক মানই সরাসরি ভোল্টে নিবৃত্তি বিভব $V_0$!',
            steps: [
              `$E = \\frac{12400}{${lam}} = ${E}\\text{ eV}$।`,
              `$V_0 = ${E} - ${W0} = ${V0}\\text{ V}$।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp94-p3',
      label: 'সূচন তরঙ্গদৈর্ঘ্য $\\leftrightarrow$ কার্যাপেক্ষক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { W0: '2.0', lam0: '6200' },
          { W0: '3.1', lam0: '4000' },
          { W0: '4.0', lam0: '3100' },
          { W0: '6.2', lam0: '2000' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp94-p3-${c.lam0}`,
          typeId: 94,
          formulaIndex: 0,
          formulaLabel: '$\\lambda_0 = 12400/W_0$',
          prompt: `একটি ধাতুর কার্যাপেক্ষক $${c.W0}\\text{ eV}$ হলে ধাতুটির সূচন তরঙ্গদৈর্ঘ্য কত?`,
          correct: `$${c.lam0}\\text{ Å}$`,
          distractors: [
            `$${Number(c.lam0) * 2}\\text{ Å}$`,
            `$${Math.round(Number(c.lam0) / 2)}\\text{ Å}$`,
            `$${Number(c.lam0) + 1000}\\text{ Å}$`,
          ],
          explanation: {
            formulaUsed: '$\\lambda_0(\\text{Å}) = \\frac{12400}{W_0(\\text{eV})}$',
            whyThisValue: '১২৪০০ শর্টকাটে সরাসরি অ্যাংস্ট্রম পাওয়া যায়।',
            steps: [`$\\lambda_0 = \\frac{12400}{${c.W0}} = ${c.lam0}\\text{ Å}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp94-p4',
      label: 'বর্ণ-হ্যাক (কোন বর্ণে ইলেকট্রন বের হবে?)',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'কোনো ধাতুতে হলুদ আলো ফেললে ফটোইলেকট্রন নির্গত হয়। নিচের কোন আলোতে অবশ্যই ইলেকট্রন নির্গত হবে?', a: 'সবুজ আলো', w: ['কমলা আলো', 'লাল আলো', 'অবলোহিত রশ্মি'] },
          { q: 'কোনো ধাতুতে সবুজ আলো ফেললে ফটোইলেকট্রন নির্গত হয়। নিচের কোন আলোতে অবশ্যই ইলেকট্রন নির্গত হবে?', a: 'নীল আলো', w: ['হলুদ আলো', 'কমলা আলো', 'লাল আলো'] },
          { q: 'কোনো ধাতুতে নীল আলো ফেললে ফটোইলেকট্রন নির্গত হয়। নিচের কোন আলোতে অবশ্যই ইলেকট্রন নির্গত হবে?', a: 'বেগুনি আলো', w: ['সবুজ আলো', 'হলুদ আলো', 'লাল আলো'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp94-p4-${c.a.slice(0, 4)}`,
          typeId: 94,
          formulaIndex: 1,
          formulaLabel: 'বর্ণ ও সূচন শর্ত',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$f \\ge f_0 \\iff \\lambda \\le \\lambda_0$',
            whyThisValue: 'বেগুনি-নীল-সবুজ-হলুদ-কমলা-লাল ক্রমে বাম দিকের আলোর কম্পাঙ্ক বেশি।',
            steps: [`${c.a}-এর কম্পাঙ্ক বেশি (তরঙ্গদৈর্ঘ্য ছোট), তাই অবশ্যই ইলেকট্রন নির্গত হবে।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp94-p5',
      label: 'কম্পাঙ্ক বনাম তীব্রতা কনফিউশন টেস্ট',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'আলোক তড়িৎ ক্রিয়ায় আপতিত আলোর তীব্রতা দ্বিগুণ করলে (কম্পাঙ্ক স্থির) নিবৃত্তি বিভব $V_0$ কী হবে?', a: 'অপরিবর্তিত থাকবে', w: ['দ্বিগুণ হবে', 'অর্ধেক হবে', 'চারগুণ হবে'] },
          { q: 'আলোক তড়িৎ ক্রিয়ায় নির্গত ইলেকট্রনের সর্বোচ্চ বেগ কিসের ওপর নির্ভর করে?', a: 'কম্পাঙ্ক ও কার্যাপেক্ষকের ওপর', w: ['শুধু তীব্রতার ওপর', 'তীব্রতা ও সময়ের ওপর', 'শুধু তীব্রতা ও কম্পাঙ্কের ওপর'] },
          { q: 'সূচন কম্পাঙ্কের বেশি কম্পাঙ্কের আলোর তীব্রতা বাড়ালে কোন রাশিটি বৃদ্ধি পায়?', a: 'আলোক তড়িৎ প্রবাহ (ফটোপ্রবাহ)', w: ['নিবৃত্তি বিভব', 'সর্বোচ্চ গতিশক্তি', 'ধাতুর কার্যাপেক্ষক'] },
        ];
        const c = pickOne(items, rng);
        return buildSmartMcq({
          signature: `mp94-p5-${c.a.slice(0, 6)}`,
          typeId: 94,
          formulaIndex: 2,
          formulaLabel: 'তীব্রতা বনাম কম্পাঙ্ক',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$I \\propto \\text{তীব্রতা};\\quad E_{k,\\max}, V_0 \\leftarrow f, W_0$',
            whyThisValue: 'তীব্রতা কেবল ফটোইলেকট্রনের সংখ্যা (প্রবাহ) বাড়ায়; সর্বোচ্চ গতিশক্তি বা নিবৃত্তি বিভব নয়।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'mp94-p6',
      label: 'বেগ থেকে নিবৃত্তি বিভব ($V_0 = mv^2/2e$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: '1.0', V0: '2.84' },
          { v: '2.0', V0: '11.38' },
          { v: '4.0', V0: '45.5' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `mp94-p6-${c.v}`,
          typeId: 94,
          formulaIndex: 0,
          formulaLabel: '$V_0 = mv_{\\max}^2 / 2e$',
          prompt: `কোনো ধাতু থেকে নিঃসৃত ফটোইলেকট্রনের সর্বোচ্চ বেগ $${c.v}\\times 10^6\\text{ ms}^{-1}$ হলে নিবৃত্তি বিভব প্রায় কত?`,
          correct: `$${c.V0}\\text{ V}$`,
          distractors: [
            `$${+(Number(c.V0) * 2).toFixed(2)}\\text{ V}$`,
            `$${+(Number(c.V0) / 2).toFixed(2)}\\text{ V}$`,
            `$${+(Number(c.V0) + 5).toFixed(2)}\\text{ V}$`,
          ],
          explanation: {
            formulaUsed: '$V_0 = \\frac{mv_{\\max}^2}{2e}$',
            whyThisValue: '$\\frac{m}{2e} \\approx 2.844\\times 10^{-12}$, তাই $v=10^6$-এ $2.84\\text{ V}$ এবং $V_0 \\propto v^2$!',
            steps: [`$V_0 = \\frac{9.1\\times 10^{-31}\\times (${c.v}\\times 10^6)^2}{3.2\\times 10^{-19}} \\approx ${c.V0}\\text{ V}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
