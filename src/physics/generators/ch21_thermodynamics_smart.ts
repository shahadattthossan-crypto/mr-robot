import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * Physics 2nd Paper — Chapter 1: তাপগতিবিদ্যা (Thermodynamics)
 * 3-Stage Smart Practice Parametric Generators (8 Types × 6 = 48 Sub-Patterns).
 * 100% Calculator-Free Varsity 'A' Unit numbers, zero Agri, zero NaN.
 */
export const CH21_THERMODYNAMICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 80: তাপমাত্রার স্কেল, ত্রুটিপূর্ণ ও রোধ থার্মোমিটার এবং ত্রৈধবিন্দু
  // =========================================================================
  80: [
    {
      id: 'td80-c-to-f',
      label: 'সেলসিয়াস $\\to$ ফারেনহাইট',
      generate: (stage, rng = Math.random) => {
        const c = pickOne([10, 15, 20, 25, 30, 35, 40, 45, 50, 60], rng);
        const f = Math.round((c * 9) / 5 + 32);
        return buildSmartMcq({
          signature: `td80-cf-${c}`,
          typeId: 80,
          formulaIndex: 0,
          formulaLabel: 'সেলসিয়াস $\\to$ ফারেনহাইট',
          prompt: `সেলসিয়াস স্কেলে তাপমাত্রা $${c}^\\circ\\text{C}$ হলে ফারেনহাইট স্কেলে এর মান কত?`,
          correct: `$${f}^\\circ\\text{F}$`,
          distractors: [`$${f - 32}^\\circ\\text{F}$`, `$${f + 18}^\\circ\\text{F}$`, `$${c + 32}^\\circ\\text{F}$`],
          explanation: {
            formulaUsed: '$F = 1.8\\,C + 32$',
            whyThisValue: `$\\frac{9}{5}\\times ${c} + 32 = ${f}^\\circ\\text{F}$।`,
            steps: [`$F = \\frac{9}{5} \\times ${c} + 32 = ${f - 32} + 32 = ${f}^\\circ\\text{F}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td80-f-to-k',
      label: 'ফারেনহাইট $\\to$ কেলভিন',
      generate: (stage, rng = Math.random) => {
        const kStep = pickOne([1, 2, 3, 4, 5, 6, 8], rng);
        const f = 32 + 9 * kStep;
        const c = 5 * kStep;
        const k = c + 273;
        return buildSmartMcq({
          signature: `td80-fk-${f}`,
          typeId: 80,
          formulaIndex: 0,
          formulaLabel: 'ফারেনহাইট $\\to$ কেলভিন',
          prompt: `ফারেনহাইট স্কেলে কোনো বস্তুর তাপমাত্রা $${f}^\\circ\\text{F}$ হলে কেলভিন স্কেলে কত?`,
          correct: `$${k}\\text{ K}$`,
          distractors: [`$${k + 10}\\text{ K}$`, `$${k - 10}\\text{ K}$`, `$${f + 273}\\text{ K}$`],
          explanation: {
            formulaUsed: '$C = \\frac{5}{9}(F - 32)$ এবং $K = C + 273$',
            whyThisValue: `$C = ${c}^\\circ\\text{C} \\Rightarrow K = ${c} + 273 = ${k}\\text{ K}$।`,
            steps: [
              `$C = \\frac{5}{9}(${f} - 32) = 5 \\times ${kStep} = ${c}^\\circ\\text{C}$`,
              `$K = ${c} + 273 = ${k}\\text{ K}$`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td80-delta',
      label: 'তাপমাত্রার পার্থক্য ($\\Delta F = 1.8\\Delta C$)',
      generate: (stage, rng = Math.random) => {
        const dc = pickOne([5, 10, 15, 20, 25, 30, 40], rng);
        const df = Math.round(dc * 1.8);
        return buildSmartMcq({
          signature: `td80-df-${dc}`,
          typeId: 80,
          formulaIndex: 0,
          formulaLabel: 'তাপমাত্রার পার্থক্য রূপান্তর',
          prompt: `সেলসিয়াস স্কেলে তাপমাত্রা $${dc}^\\circ\\text{C}$ বৃদ্ধি পেলে ফারেনহাইট স্কেলে কত ডিগ্রি বৃদ্ধি পাবে?`,
          correct: `$${df}^\\circ\\text{F}$`,
          distractors: [`$${df + 32}^\\circ\\text{F}$`, `$${dc}^\\circ\\text{F}$`, `$${df + 9}^\\circ\\text{F}$`],
          explanation: {
            formulaUsed: '$\\Delta F = 1.8\\,\\Delta C$',
            whyThisValue: `পার্থক্যে $32$ যোগ হয় না—সরাসরি $1.8 \\times ${dc} = ${df}^\\circ\\text{F}$।`,
            steps: [`$\\Delta F = \\frac{9}{5} \\times ${dc} = ${df}^\\circ\\text{F}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td80-faulty',
      label: 'ত্রুটিপূর্ণ থার্মোমিটার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l: 4, u: 98, x: 51, c: 50 },
          { l: 2, u: 96, x: 49, c: 50 },
          { l: 5, u: 95, x: 50, c: 50 },
          { l: 4, u: 84, x: 24, c: 25 },
          { l: 6, u: 86, x: 66, c: 75 },
          { l: 2, u: 102, x: 42, c: 40 },
        ] as const;
        const item = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td80-flt-${item.l}-${item.x}`,
          typeId: 80,
          formulaIndex: 1,
          formulaLabel: 'ত্রুটিপূর্ণ থার্মোমিটার',
          prompt: `একটি ত্রুটিপূর্ণ থার্মোমিটার বরফে $${item.l}^\\circ\\text{C}$ এবং শুষ্ক বাষ্পে $${item.u}^\\circ\\text{C}$ পাঠ দেয়। এটি $${item.x}^\\circ\\text{C}$ পাঠ দিলে প্রকৃত তাপমাত্রা কত?`,
          correct: `$${item.c}^\\circ\\text{C}$`,
          distractors: [`$${item.x}^\\circ\\text{C}$`, `$${item.c + 5}^\\circ\\text{C}$`, `$${item.c - 10}^\\circ\\text{C}$`],
          explanation: {
            formulaUsed: '$\\frac{C}{100} = \\frac{X - L}{U - L}$',
            whyThisValue: `$\\frac{${item.x} - ${item.l}}{${item.u} - ${item.l}} = \\frac{${item.x - item.l}}{${item.u - item.l}} \\Rightarrow C = ${item.c}^\\circ\\text{C}$।`,
            steps: [
              `$\\frac{C}{100} = \\frac{${item.x - item.l}}{${item.u - item.l}} \\Rightarrow C = ${item.c}^\\circ\\text{C}$`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td80-resist',
      label: 'রোধ থার্মোমিটার',
      generate: (stage, rng = Math.random) => {
        const r0 = pickOne([4, 6, 8, 10], rng);
        const span = pickOne([4, 6, 10, 12], rng);
        const mult = pickOne([2, 3, 4, 5], rng);
        const r100 = r0 + span;
        const r = r0 + span * mult;
        const theta = mult * 100;
        return buildSmartMcq({
          signature: `td80-res-${r0}-${span}-${mult}`,
          typeId: 80,
          formulaIndex: 1,
          formulaLabel: 'রোধ থার্মোমিটার',
          prompt: `একটি রোধ থার্মোমিটারের রোধ $0^\\circ\\text{C}$-এ $${r0}\\,\\Omega$ এবং $100^\\circ\\text{C}$-এ $${r100}\\,\\Omega$। চুল্লিতে রোধ $${r}\\,\\Omega$ হলে চুল্লির তাপমাত্রা কত?`,
          correct: `$${theta}^\\circ\\text{C}$`,
          distractors: [`$${theta - 50}^\\circ\\text{C}$`, `$${theta + 100}^\\circ\\text{C}$`, `$${Math.round(theta / 2)}^\\circ\\text{C}$`],
          explanation: {
            formulaUsed: '$\\theta = \\frac{R - R_0}{R_{100} - R_0}\\times 100$',
            whyThisValue: `$\\frac{${r} - ${r0}}{${r100} - ${r0}} = ${mult} \\Rightarrow \\theta = ${theta}^\\circ\\text{C}$।`,
            steps: [`$\\theta = \\frac{${r - r0}}{${span}} \\times 100 = ${theta}^\\circ\\text{C}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td80-special',
      label: 'সমান পাঠ ও ত্রৈধবিন্দু',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'cf',
            q: 'কোন তাপমাত্রায় সেলসিয়াস ও ফারেনহাইট স্কেলে একই পাঠ পাওয়া যায়?',
            a: '$-40^\\circ$',
            d: ['$40^\\circ$', '$-32^\\circ$', '$574.25^\\circ$'],
            f: '$\\frac{x}{5} = \\frac{x - 32}{9} \\Rightarrow x = -40^\\circ$',
            w: '$-40^\\circ\\text{C} = -40^\\circ\\text{F}$।',
          },
          {
            id: 'fk',
            q: 'কোন তাপমাত্রায় ফারেনহাইট ও কেলভিন স্কেলে একই মান পাওয়া যায়?',
            a: '$574.25$',
            d: ['$-40$', '$273.16$', '$457.25$'],
            f: '$\\frac{x - 32}{9} = \\frac{x - 273}{5} \\Rightarrow x = 574.25$',
            w: '$574.25^\\circ\\text{F} = 574.25\\text{ K}$।',
          },
          {
            id: 'tr',
            q: 'পানির ত্রৈধবিন্দুর তাপমাত্রা ও চাপ কত?',
            a: '$273.16\\text{ K},\\;4.58\\text{ mmHg}$',
            d: ['$0^\\circ\\text{C},\\;760\\text{ mmHg}$', '$273\\text{ K},\\;4.85\\text{ mmHg}$', '$4^\\circ\\text{C},\\;4.58\\text{ mmHg}$'],
            f: '$T_{\\text{tr}} = 273.16\\text{ K},\\;P_{\\text{tr}} = 4.58\\text{ mmHg}$',
            w: 'এই তাপমাত্রা ও চাপে বরফ, পানি ও বাষ্প একসাথে সাম্যাবস্থায় থাকে।',
          },
          {
            id: 'pyro',
            q: '$1000^\\circ\\text{C}$-এর বেশি তাপমাত্রা মাপার যন্ত্র কোনটি?',
            a: 'পাইরোমিটার',
            d: ['পারদ থার্মোমিটার', 'ক্যালরিমিটার', 'হাইগ্রোমিটার'],
            f: 'উচ্চ তাপমাত্রা ($>1000^\\circ\\text{C}$) $\\to$ পাইরোমিটার',
            w: 'বিকিরণভিত্তিক পাইরোমিটার অত্যন্ত উচ্চ তাপমাত্রা পরিমাপ করে।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td80-sp-${pick.id}`,
          typeId: 80,
          formulaIndex: 2,
          formulaLabel: 'সমান পাঠ ও ত্রৈধবিন্দু',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 81: তাপগতিবিদ্যার ১ম সূত্র (dQ=dU+dW), অভ্যন্তরীণ শক্তি ও PΔV কাজ
  // =========================================================================
  81: [
    {
      id: 'td81-du',
      label: '১ম সূত্র ($dU = dQ - dW$)',
      generate: (stage, rng = Math.random) => {
        const dq = pickOne([500, 800, 1000, 1200, 1500], rng);
        const dw = pickOne([150, 200, 300, 400], rng);
        const du = dq - dw;
        return buildSmartMcq({
          signature: `td81-du-${dq}-${dw}`,
          typeId: 81,
          formulaIndex: 0,
          formulaLabel: '১ম সূত্র ($\\Delta U = Q - W$)',
          prompt: `কোনো সিস্টেম পরিবেশ থেকে $${dq}\\text{ J}$ তাপ শোষণ করে $${dw}\\text{ J}$ কাজ করলে অভ্যন্তরীণ শক্তির পরিবর্তন কত?`,
          correct: `$${du}\\text{ J}$`,
          distractors: [`$${dq + dw}\\text{ J}$`, `$${dw}\\text{ J}$`, `$${du - 100}\\text{ J}$`],
          explanation: {
            formulaUsed: '$\\Delta U = \\Delta Q - \\Delta W$',
            whyThisValue: `$\\Delta U = ${dq} - ${dw} = ${du}\\text{ J}$।`,
            steps: [`$\\Delta U = ${dq} - ${dw} = ${du}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td81-pdv',
      label: 'সমচাপে $dU = Q - P\\Delta V$',
      generate: (stage, rng = Math.random) => {
        const p = pickOne([200, 400, 500, 1000], rng);
        const dv = pickOne([1, 2, 3], rng);
        const w = p * dv;
        const extra = pickOne([0, 200, 400, 500], rng);
        const q = w + extra;
        return buildSmartMcq({
          signature: `td81-pdv-${p}-${dv}-${extra}`,
          typeId: 81,
          formulaIndex: 1,
          formulaLabel: 'সমচাপে ১ম সূত্র',
          prompt: `$${p}\\text{ Pa}$ স্থির চাপে সিস্টেমে $${q}\\text{ J}$ তাপ সরবরাহ করায় আয়তন $${dv}\\text{ m}^3$ বৃদ্ধি পেল। $\\Delta U$ কত?`,
          correct: `$${extra}\\text{ J}$`,
          distractors: [`$${w}\\text{ J}$`, `$${q + w}\\text{ J}$`, `$${extra + 150}\\text{ J}$`],
          explanation: {
            formulaUsed: '$\\Delta U = Q - P\\Delta V$',
            whyThisValue: `$W = ${p}\\times ${dv} = ${w}\\text{ J}$, তাই $\\Delta U = ${q} - ${w} = ${extra}\\text{ J}$।`,
            steps: [`$W = ${p} \\times ${dv} = ${w}\\text{ J}$`, `$\\Delta U = ${q} - ${w} = ${extra}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td81-path',
      label: 'পথ-নিরপেক্ষ $\\Delta U$',
      generate: (stage, rng = Math.random) => {
        const q1 = pickOne([600, 800, 1000], rng);
        const w1 = pickOne([200, 300, 400], rng);
        const du = q1 - w1;
        const q2 = q1 + pickOne([100, 200, 300], rng);
        const w2 = q2 - du;
        return buildSmartMcq({
          signature: `td81-path-${q1}-${w1}-${q2}`,
          typeId: 81,
          formulaIndex: 0,
          formulaLabel: 'পথ-নিরপেক্ষ অভ্যন্তরীণ শক্তি',
          prompt: `$A$ থেকে $B$-তে ১ম পথে $Q_1 = ${q1}\\text{ J},\\;W_1 = ${w1}\\text{ J}$। ২য় পথে $Q_2 = ${q2}\\text{ J}$ হলে কৃতকাজ $W_2$ কত?`,
          correct: `$${w2}\\text{ J}$`,
          distractors: [`$${w1}\\text{ J}$`, `$${du}\\text{ J}$`, `$${w2 + 100}\\text{ J}$`],
          explanation: {
            formulaUsed: '$Q_1 - W_1 = Q_2 - W_2$',
            whyThisValue: `উভয় পথে $\\Delta U = ${du}\\text{ J}$ সমান, তাই $W_2 = ${q2} - ${du} = ${w2}\\text{ J}$।`,
            steps: [`$\\Delta U = ${q1} - ${w1} = ${du}\\text{ J}$`, `$W_2 = ${q2} - ${du} = ${w2}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td81-atm',
      label: 'বায়ুমণ্ডলীয় চাপে $W = P\\Delta V$',
      generate: (stage, rng = Math.random) => {
        const mult = pickOne([1, 2, 3, 5], rng);
        const dvStr = `0.0${mult}`;
        const w = +(1.013 * mult).toFixed(3);
        return buildSmartMcq({
          signature: `td81-atm-${mult}`,
          typeId: 81,
          formulaIndex: 1,
          formulaLabel: '$1\\text{ atm}$ চাপে কৃতকাজ',
          prompt: `$1\\text{ atm}$ ($1.013\\times 10^5\\text{ Pa}$) চাপে আদর্শ গ্যাসের আয়তন $${dvStr}\\text{ m}^3$ বৃদ্ধি করলে কৃতকাজ কত?`,
          correct: `$${w}\\times 10^3\\text{ J}$`,
          distractors: [`$${w}\\times 10^2\\text{ J}$`, `$${w}\\times 10^5\\text{ J}$`, `$${+(w * 2).toFixed(3)}\\times 10^3\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = P\\Delta V$',
            whyThisValue: `$1.013\\times 10^5 \\times ${dvStr} = ${w}\\times 10^3\\text{ J}$।`,
            steps: [`$W = 1.013\\times 10^5 \\times ${mult}\\times 10^{-2} = ${w}\\times 10^3\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td81-iso-work',
      label: 'সমোষ্ণ কৃতকাজ ($nRT\\ln 2$)',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([1, 2], rng);
        const t = pickOne([300, 400, 500], rng);
        const w = Math.round(n * 8.3 * t * 0.693);
        return buildSmartMcq({
          signature: `td81-isow-${n}-${t}`,
          typeId: 81,
          formulaIndex: 1,
          formulaLabel: 'সমোষ্ণ প্রসারণে কাজ',
          prompt: `সমোষ্ণ প্রক্রিয়ায় $${n}\\text{ mol}$ আদর্শ গ্যাস $${t}\\text{ K}$ তাপমাত্রায় আয়তন দ্বিগুণ করলে কৃতকাজ কত? ($R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1},\\;\\ln 2 = 0.693$)`,
          correct: `$${w}\\text{ J}$`,
          distractors: [`$${Math.round(w / 2)}\\text{ J}$`, `$${w * 2}\\text{ J}$`, `$${Math.round(n * 8.3 * t)}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = nRT\\ln\\frac{V_2}{V_1}$',
            whyThisValue: `$${n} \\times 8.3 \\times ${t} \\times 0.693 \\approx ${w}\\text{ J}$।`,
            steps: [`$W = ${n} \\times 8.3 \\times ${t} \\times 0.693 \\approx ${w}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td81-concept',
      label: 'মুক্ত প্রসারণ, চক্র ও ১ম সূত্র কনসেপ্ট',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'free',
            q: 'তাপ-অন্তরক পাত্রে আদর্শ গ্যাসের মুক্ত সম্প্রসারণে (শূন্য মাধ্যমে) নিচের কোনটি ঘটে?',
            a: 'অভ্যন্তরীণ শক্তির পরিবর্তন শূন্য ($dU = 0$)',
            d: ['তাপমাত্রা দ্রুত হ্রাস পায়', 'গ্যাস ধনাত্মক কাজ করে', 'এনট্রপি হ্রাস পায়'],
            f: '$dQ = 0,\\;dW = 0 \\Rightarrow dU = 0$',
            w: 'শূন্য মাধ্যমে বাহ্যিক চাপ শূন্য বলে $dW=0$ এবং তাপ নিরোধক বলে $dQ=0$, ফলে $dU=0$।',
          },
          {
            id: 'cycle',
            q: 'প্রত্যাবর্তী চক্রাকার প্রক্রিয়ার এক পূর্ণ চক্রে কোনটি অশূন্য থাকে?',
            a: 'কৃতকাজ ($W$)',
            d: ['$\\Delta U$', '$\\Delta S$', '$\\Delta P$'],
            f: 'পূর্ণ চক্রে $\\Delta U = \\Delta S = \\Delta P = 0$, কিন্তু $W \\neq 0$',
            w: 'কাজ পথ-নির্ভর রাশি (লুপের ক্ষেত্রফল), তাই পূর্ণ চক্রেও $W \\neq 0$।',
          },
          {
            id: 'dep',
            q: 'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি ($U$) শুধুমাত্র কিসের ওপর নির্ভরশীল?',
            a: 'তাপমাত্রার ওপর',
            d: ['চাপের ওপর', 'আয়তনের ওপর', 'পাত্রের আকারের ওপর'],
            f: '$U = f(T)$ (মেয়ারের প্রকল্প)',
            w: 'আদর্শ গ্যাসের $U$ কেবল পরম তাপমাত্রার ফাংশন।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td81-con-${pick.id}`,
          typeId: 81,
          formulaIndex: 2,
          formulaLabel: '১ম সূত্র কনসেপ্ট',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 82: ৪ তাপগতীয় প্রক্রিয়া ও Cp, Cv, γ
  // =========================================================================
  82: [
    {
      id: 'td82-mayer',
      label: 'মেয়ারের সূত্র ($C_p - C_v = R$)',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { cp: '\\frac{5R}{2}', cv: '\\frac{3R}{2}', g: '1.67' },
          { cp: '\\frac{7R}{2}', cv: '\\frac{5R}{2}', g: '1.40' },
          { cp: '4R', cv: '3R', g: '1.33' },
        ] as const;
        const item = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: `td82-myr-${item.g}`,
          typeId: 82,
          formulaIndex: 1,
          formulaLabel: 'মেয়ারের সূত্র',
          prompt: `কোনো আদর্শ গ্যাসের স্থির চাপে মোলার আপেক্ষিক তাপ $C_p = ${item.cp}$ হলে স্থির আয়তনে $C_v$ কত?`,
          correct: `$${item.cv}$`,
          distractors: [`$${item.cp}$`, '$\\frac{R}{2}$', '$\\frac{9R}{2}$'],
          explanation: {
            formulaUsed: '$C_p - C_v = R \\Rightarrow C_v = C_p - R$',
            whyThisValue: `$C_p = ${item.cp}$ থেকে $R$ বিয়োগ করলে $C_v = ${item.cv}$ হয়।`,
            steps: [`$C_v = ${item.cp} - R = ${item.cv}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td82-gamma-type',
      label: '$\\gamma$ দেখে গ্যাসের পারমাণবিকতা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { g: '1.67', ans: 'এক-পারমাণবিক', ex: '$He, Ne, Ar$' },
          { g: '1.40', ans: 'দ্বি-পারমাণবিক', ex: '$O_2, N_2, H_2$' },
          { g: '1.33', ans: 'বহু-পারমাণবিক', ex: '$CO_2, CH_4$' },
        ] as const;
        const item = pickOne(items, rng);
        const wrong = ['এক-পারমাণবিক', 'দ্বি-পারমাণবিক', 'বহু-পারমাণবিক', 'নিষ্ক্রিয় নয়'].filter((x) => x !== item.ans);
        return buildSmartMcq({
          signature: `td82-gam-${item.g}`,
          typeId: 82,
          formulaIndex: 1,
          formulaLabel: '$\\gamma$ ও পারমাণবিকতা',
          prompt: `একটি আদর্শ গ্যাসের আপেক্ষিক তাপদ্বয়ের অনুপাত $\\gamma = ${item.g}$ হলে গ্যাসটির অণু কোন ধরনের?`,
          correct: item.ans,
          distractors: wrong,
          explanation: {
            formulaUsed: '$\\gamma = 1 + \\frac{2}{f}$',
            whyThisValue: `${item.ans} গ্যাসের (${item.ex}) জন্য $\\gamma = ${item.g}$।`,
            steps: ['এক: $1.67$, দ্বি: $1.40$, বহু: $1.33$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td82-adiab-du',
      label: 'রুদ্ধতাপীয় প্রসারণ/সংকোচনে $dU$',
      generate: (stage, rng = Math.random) => {
        const w = pickOne([80, 100, 150, 250, 400], rng);
        const expand = rng() > 0.5;
        const ans = expand ? `$-${w}\\text{ J}$` : `$+${w}\\text{ J}$`;
        return buildSmartMcq({
          signature: `td82-adu-${w}-${expand ? 'e' : 'c'}`,
          typeId: 82,
          formulaIndex: 0,
          formulaLabel: 'রুদ্ধতাপীয় $dU = -dW$',
          prompt: expand
            ? `রুদ্ধতাপীয় প্রসারণের সময় গ্যাস $${w}\\text{ J}$ কাজ করলে অন্তঃস্থ শক্তির পরিবর্তন কত?`
            : `রুদ্ধতাপীয় সংকোচনের সময় গ্যাসের উপর $${w}\\text{ J}$ কাজ করা হলে অন্তঃস্থ শক্তির পরিবর্তন কত?`,
          correct: ans,
          distractors: [expand ? `$+${w}\\text{ J}$` : `$-${w}\\text{ J}$`, '$0\\text{ J}$', `$${w * 2}\\text{ J}$`],
          explanation: {
            formulaUsed: '$dQ = 0 \\Rightarrow dU = -dW$',
            whyThisValue: expand
              ? `প্রসারণে গ্যাস নিজে কাজ করায় $U$ কমে ($dU = -${w}\\text{ J}$)।`
              : `সংকোচনে গ্যাসের উপর কাজ করায় $U$ বাড়ে ($dU = +${w}\\text{ J}$)।`,
            steps: [`$dQ = 0 \\Rightarrow dU = ${ans}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td82-he-adiab',
      label: 'হিলিয়ামের হঠাৎ $8$-গুণ প্রসারণ ($TV^{\\gamma-1}$)',
      generate: (stage, rng = Math.random) => {
        const t1K = pickOne([288, 320, 360, 400], rng);
        const t1C = t1K - 273;
        const t2K = Math.round(t1K / 4);
        const t2C = t2K - 273;
        return buildSmartMcq({
          signature: `td82-he-${t1K}`,
          typeId: 82,
          formulaIndex: 0,
          formulaLabel: 'রুদ্ধতাপীয় $TV^{\\gamma-1}$',
          prompt: `$${t1C}^\\circ\\text{C}$ ($${t1K}\\text{ K}$) তাপমাত্রায় হিলিয়াম গ্যাসের ($\\gamma = 5/3$) আয়তন হঠাৎ $8$ গুণ বাড়লে চূড়ান্ত তাপমাত্রা কত?`,
          correct: `$${t2C}^\\circ\\text{C}$`,
          distractors: [`$${t2K}^\\circ\\text{C}$`, `$${Math.round(t1K / 2) - 273}^\\circ\\text{C}$`, `$${t1C - 50}^\\circ\\text{C}$`],
          explanation: {
            formulaUsed: '$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma-1}$',
            whyThisValue: `$(1/8)^{2/3} = 1/4 \\Rightarrow T_2 = ${t1K}/4 = ${t2K}\\text{ K} = ${t2C}^\\circ\\text{C}$।`,
            steps: [
              `$\\gamma - 1 = \\frac{5}{3} - 1 = \\frac{2}{3}$, $(1/8)^{2/3} = 1/4$`,
              `$T_2 = \\frac{${t1K}}{4} = ${t2K}\\text{ K} = ${t2C}^\\circ\\text{C}$`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td82-isochoric',
      label: 'সমআয়তন চাপ-তাপমাত্রা ($P/T = \\text{const}$)',
      generate: (stage, rng = Math.random) => {
        const t1K = pickOne([300, 320, 350, 400], rng);
        const pct = pickOne([10, 20, 25, 50], rng);
        const t2K = Math.round((t1K * (100 + pct)) / 100);
        return buildSmartMcq({
          signature: `td82-iso-${t1K}-${pct}`,
          typeId: 82,
          formulaIndex: 2,
          formulaLabel: 'সমআয়তন ($P_1/T_1 = P_2/T_2$)',
          prompt: `দৃঢ় টায়ারে $${t1K}\\text{ K}$ তাপমাত্রায় বায়ু আছে। চাপ $${pct}\\%$ বৃদ্ধি পেতে হলে চূড়ান্ত তাপমাত্রা কত কেলভিন হবে?`,
          correct: `$${t2K}\\text{ K}$`,
          distractors: [`$${t1K + pct}\\text{ K}$`, `$${t2K + 20}\\text{ K}$`, `$${t2K - 30}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_2 = T_1 \\frac{P_2}{P_1}$',
            whyThisValue: `চাপ $${pct}\\%$ বাড়লে $T_2 = ${t1K} \\times ${1 + pct / 100} = ${t2K}\\text{ K}$।`,
            steps: [`$T_2 = ${t1K} \\times \\frac{${100 + pct}}{100} = ${t2K}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td82-process-id',
      label: 'প্রক্রিয়া ও অপ্রত্যাবর্তী শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'tyre',
            q: 'চলন্ত গাড়ির টায়ারের ভেতরে কোন তাপগতীয় প্রক্রিয়া চলে?',
            a: 'সমআয়তন প্রক্রিয়া',
            d: ['রুদ্ধতাপীয় প্রক্রিয়া', 'সমোষ্ণ প্রক্রিয়া', 'সমচাপ প্রক্রিয়া'],
            f: 'চলন্ত টায়ারে আয়তন স্থির $\\Rightarrow$ সমআয়তন',
            w: 'টায়ারের আয়তন স্থির থাকে বলে চলন্ত অবস্থায় সমআয়তন প্রক্রিয়া চলে।',
          },
          {
            id: 'const',
            q: 'রুদ্ধতাপীয় প্রক্রিয়ায় কোন ভৌত রাশিটি স্থির থাকে?',
            a: 'এনট্রপি ($S$)',
            d: ['অভ্যন্তরীণ শক্তি ($U$)', 'তাপমাত্রা ($T$)', 'চাপ ($P$)'],
            f: '$dQ = 0 \\Rightarrow dS = 0$',
            w: 'তাপ আদান-প্রদান শূন্য বলে কেবল এনট্রপি স্থির থাকে।',
          },
          {
            id: 'irrev',
            q: 'নিচের কোনটি অপ্রত্যাবর্তী প্রক্রিয়া?',
            a: 'ঘর্ষণ বা রোধে তড়িৎ প্রবাহে তাপ উৎপাদন',
            d: ['খুব ধীর সমোষ্ণ প্রসারণ', 'খুব ধীর রুদ্ধতাপীয় প্রসারণ', 'সাম্যাবস্থায় বরফ গলন'],
            f: 'ঘর্ষণ, জুল হিটিং, বিস্ফোরণ $\\to$ অপ্রত্যাবর্তী',
            w: 'ঘর্ষণ ও তড়িৎ তাপ পরিবেশে ছড়িয়ে পড়ে—একে বিপরীতমুখী করা যায় না।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td82-pid-${pick.id}`,
          typeId: 82,
          formulaIndex: 2,
          formulaLabel: 'প্রক্রিয়া শনাক্ত',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 83: কার্নো চক্র, ৪ ধাপ, দক্ষতা ও দক্ষতা পরিবর্তন
  // =========================================================================
  83: [
    {
      id: 'td83-eff-c',
      label: 'সেলসিয়াস থেকে কার্নো দক্ষতা',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { t1: 127, t2: 27, eta: 25 },
          { t1: 227, t2: 27, eta: 40 },
          { t1: 327, t2: 27, eta: 50 },
          { t1: 527, t2: 127, eta: 50 },
          { t1: 327, t2: 87, eta: 40 },
          { t1: 227, t2: 77, eta: 30 },
        ] as const;
        const p = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: `td83-ec-${p.t1}-${p.t2}`,
          typeId: 83,
          formulaIndex: 0,
          formulaLabel: 'কার্নো দক্ষতা ($^\\circ\\text{C}\\to\\text{K}$)',
          prompt: `$${p.t1}^\\circ\\text{C}$ এবং $${p.t2}^\\circ\\text{C}$ তাপমাত্রার মধ্যে কার্যরত কার্নো ইঞ্জিনের দক্ষতা কত?`,
          correct: `$${p.eta}\\%$`,
          distractors: [`$${p.eta + 15}\\%$`, `$${100 - p.eta}\\%$`, `$${Math.max(10, p.eta - 10)}\\%$`],
          explanation: {
            formulaUsed: '$\\eta = \\frac{T_1 - T_2}{T_1}\\times 100\\%$',
            whyThisValue: `$T_1 = ${p.t1 + 273}\\text{ K},\\;T_2 = ${p.t2 + 273}\\text{ K} \\Rightarrow \\eta = ${p.eta}\\%$।`,
            steps: [`$\\eta = \\left(1 - \\frac{${p.t2 + 273}}{${p.t1 + 273}}\\right)\\times 100\\% = ${p.eta}\\%$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td83-find-t1',
      label: 'উৎসের তাপমাত্রা $T_1 = \\frac{T_2}{1-\\eta}$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t2: 300, eta: 40, t1: 500 },
          { t2: 350, eta: 30, t1: 500 },
          { t2: 320, eta: 60, t1: 800 },
          { t2: 400, eta: 60, t1: 1000 },
          { t2: 240, eta: 40, t1: 400 },
          { t2: 300, eta: 75, t1: 1200 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td83-t1-${c.t2}-${c.eta}`,
          typeId: 83,
          formulaIndex: 0,
          formulaLabel: 'উৎসের তাপমাত্রা $T_1$',
          prompt: `একটি কার্নো ইঞ্জিনের দক্ষতা $${c.eta}\\%$ এবং তাপ গ্রাহকের তাপমাত্রা $${c.t2}\\text{ K}$ হলে তাপ উৎসের তাপমাত্রা কত?`,
          correct: `$${c.t1}\\text{ K}$`,
          distractors: [`$${Math.round(c.t2 * (1 - c.eta / 100))}\\text{ K}$`, `$${c.t1 + 200}\\text{ K}$`, `$${Math.round(c.t2 / (c.eta / 100))}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_1 = \\frac{T_2}{1 - \\eta}$',
            whyThisValue: `$T_1 = \\frac{${c.t2}}{${(1 - c.eta / 100).toFixed(2)}} = ${c.t1}\\text{ K}$।`,
            steps: [`$T_1 = \\frac{${c.t2}}{1 - ${c.eta / 100}} = ${c.t1}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td83-find-t2',
      label: 'গ্রাহকের তাপমাত্রা $T_2 = T_1(1-\\eta)$',
      generate: (stage, rng = Math.random) => {
        const t1 = pickOne([400, 500, 600, 800, 1000], rng);
        const eta = pickOne([20, 25, 30, 40, 60, 70], rng);
        const t2 = Math.round((t1 * (100 - eta)) / 100);
        return buildSmartMcq({
          signature: `td83-t2-${t1}-${eta}`,
          typeId: 83,
          formulaIndex: 0,
          formulaLabel: 'গ্রাহকের তাপমাত্রা $T_2$',
          prompt: `একটি কার্নো ইঞ্জিনের দক্ষতা $${eta}\\%$ এবং তাপ উৎসের তাপমাত্রা $${t1}\\text{ K}$ হলে গ্রাহকের তাপমাত্রা কত?`,
          correct: `$${t2}\\text{ K}$`,
          distractors: [`$${t1 - t2}\\text{ K}$`, `$${t2 + 50}\\text{ K}$`, `$${Math.max(40, t2 - 40)}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_2 = T_1(1 - \\eta)$',
            whyThisValue: `$T_2 = ${t1} \\times ${(1 - eta / 100).toFixed(2)} = ${t2}\\text{ K}$।`,
            steps: [`$T_2 = ${t1} \\times (1 - ${eta / 100}) = ${t2}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td83-inc-eff',
      label: 'দক্ষতা বাড়াতে নতুন $T_2\'$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t1: 500, t2: 400, add: 10, newT2: 350 },
          { t1: 600, t2: 450, add: 15, newT2: 360 },
          { t1: 500, t2: 350, add: 20, newT2: 250 },
          { t1: 800, t2: 600, add: 15, newT2: 480 },
        ] as const;
        const c = pickOne(cases, rng);
        const eta1 = Math.round((1 - c.t2 / c.t1) * 100);
        const eta2 = eta1 + c.add;
        return buildSmartMcq({
          signature: `td83-inc-${c.t1}-${c.t2}`,
          typeId: 83,
          formulaIndex: 0,
          formulaLabel: 'দক্ষতা বৃদ্ধি ($T_2\'$)',
          prompt: `উচ্চ তাপমাত্রা $${c.t1}\\text{ K}$ ও নিম্ন তাপমাত্রা $${c.t2}\\text{ K}$। দক্ষতা আরও $${c.add}\\%$ বাড়াতে নিম্ন তাপমাত্রা কত হতে হবে?`,
          correct: `$${c.newT2}\\text{ K}$`,
          distractors: [`$${c.newT2 - 50}\\text{ K}$`, `$${c.newT2 + 30}\\text{ K}$`, `$${c.t2 - c.add}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_2\' = T_1(1 - \\eta_2)$',
            whyThisValue: `আদি দক্ষতা $${eta1}\\% \\Rightarrow \\eta_2 = ${eta2}\\%$, তাই $T_2\' = ${c.t1}(1 - ${eta2 / 100}) = ${c.newT2}\\text{ K}$।`,
            steps: [`$\\eta_1 = ${eta1}\\% \\Rightarrow \\eta_2 = ${eta2}\\%$`, `$T_2\' = ${c.t1} \\times ${(1 - eta2 / 100).toFixed(2)} = ${c.newT2}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td83-double-eff',
      label: 'দক্ষতা দ্বিগুণ করতে নতুন $T_1\'$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t2: 420, eta: 30, newT1: 1050 },
          { t2: 300, eta: 25, newT1: 600 },
          { t2: 280, eta: 30, newT1: 700 },
          { t2: 360, eta: 20, newT1: 600 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td83-dbl-${c.t2}-${c.eta}`,
          typeId: 83,
          formulaIndex: 0,
          formulaLabel: 'দক্ষতা দ্বিগুণ ($T_1\'$)',
          prompt: `কোনো কার্নো ইঞ্জিনের গ্রাহকের তাপমাত্রা $${c.t2}\\text{ K}$ ও দক্ষতা $${c.eta}\\%$। দক্ষতা দ্বিগুণ করতে উৎসের তাপমাত্রা কত হতে হবে?`,
          correct: `$${c.newT1}\\text{ K}$`,
          distractors: [`$${c.newT1 - 200}\\text{ K}$`, `$${c.t2 * 2}\\text{ K}$`, `$${c.newT1 + 150}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_1\' = \\frac{T_2}{1 - 2\\eta}$',
            whyThisValue: `নতুন দক্ষতা $${2 * c.eta}\\%$, তাই $T_1\' = \\frac{${c.t2}}{1 - ${(2 * c.eta) / 100}} = ${c.newT1}\\text{ K}$।`,
            steps: [`$T_1\' = \\frac{${c.t2}}{${(1 - (2 * c.eta) / 100).toFixed(1)}} = ${c.newT1}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td83-steps',
      label: 'কার্নো চক্রের ধাপ ও শর্ত',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 's4',
            q: 'কার্নো চক্রের চতুর্থ ধাপে কোন প্রক্রিয়া ঘটে?',
            a: 'রুদ্ধতাপীয় সংকোচন',
            d: ['সমোষ্ণ প্রসারণ', 'রুদ্ধতাপীয় প্রসারণ', 'সমোষ্ণ সংকোচন'],
            f: 'ধাপ ১–৪: সমোষ্ণ প্রসারণ $\\to$ রুদ্ধতাপীয় প্রসারণ $\\to$ সমোষ্ণ সংকোচন $\\to$ রুদ্ধতাপীয় সংকোচন',
            w: '৪র্থ ধাপ হলো রুদ্ধতাপীয় সংকোচন, যা গ্যাসকে আদি অবস্থায় ফিরিয়ে আনে।',
          },
          {
            id: 'cnt',
            q: 'একটি কার্নো চক্রে সমোষ্ণ ও রুদ্ধতাপীয় প্রক্রিয়ার সংখ্যা যথাক্রমে কত?',
            a: '$2,\\;2$',
            d: ['$1,\\;3$', '$3,\\;1$', '$1,\\;1$'],
            f: 'কার্নো চক্র $= 2$ সমোষ্ণ $+ 2$ রুদ্ধতাপীয়',
            w: '২টি সমোষ্ণ ও ২টি রুদ্ধতাপীয় মিলে ৪ ধাপের কার্নো চক্র গঠিত হয়।',
          },
          {
            id: '100',
            q: 'কার্নো ইঞ্জিনের দক্ষতা $100\\%$ হতে হলে গ্রাহকের তাপমাত্রা কত হতে হবে?',
            a: '$0\\text{ K}$',
            d: ['$0^\\circ\\text{C}$', '$273\\text{ K}$', '$100\\text{ K}$'],
            f: '$1 - \\frac{T_2}{T_1} = 1 \\Rightarrow T_2 = 0\\text{ K}$',
            w: 'পরম শূন্য তাপমাত্রায় ($0\\text{ K}$) কেবল $100\\%$ দক্ষতা সম্ভব।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td83-st-${pick.id}`,
          typeId: 83,
          formulaIndex: 1,
          formulaLabel: 'কার্নো চক্র কনসেপ্ট',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 84: তাপ ইঞ্জিনের তাপ-কাজ ও রেফ্রিজারেটর (COP)
  // =========================================================================
  84: [
    {
      id: 'td84-q2-t',
      label: 'বর্জিত তাপ $Q_2 = Q_1\\frac{T_2}{T_1}$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t1: 600, t2: 400, q1: 4500, q2: 3000 },
          { t1: 600, t2: 300, q1: 1200, q2: 600 },
          { t1: 500, t2: 300, q1: 2500, q2: 1500 },
          { t1: 400, t2: 300, q1: 1600, q2: 1200 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td84-q2-${c.t1}-${c.q1}`,
          typeId: 84,
          formulaIndex: 0,
          formulaLabel: 'বর্জিত তাপ $Q_2$',
          prompt: `কার্নো ইঞ্জিনের উৎস $${c.t1}\\text{ K}$ ও গ্রাহক $${c.t2}\\text{ K}$। উৎস থেকে $${c.q1}\\text{ J}$ তাপ গ্রহণ করলে বর্জিত তাপ কত?`,
          correct: `$${c.q2}\\text{ J}$`,
          distractors: [`$${c.q1 - c.q2}\\text{ J}$`, `$${c.q2 + 500}\\text{ J}$`, `$${Math.round(c.q2 / 2)}\\text{ J}$`],
          explanation: {
            formulaUsed: '$Q_2 = Q_1\\frac{T_2}{T_1}$',
            whyThisValue: `$Q_2 = ${c.q1} \\times \\frac{${c.t2}}{${c.t1}} = ${c.q2}\\text{ J}$।`,
            steps: [`$Q_2 = ${c.q1} \\times \\frac{${c.t2}}{${c.t1}} = ${c.q2}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td84-t2-q',
      label: 'তাপ থেকে $T_2 = T_1\\frac{Q_2}{Q_1}$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t1: 600, q1: 1200, q2: 300, t2: 150 },
          { t1: 400, q1: 800, q2: 400, t2: 200 },
          { t1: 400, q1: 300, q2: 225, t2: 300 },
          { t1: 500, q1: 1000, q2: 700, t2: 350 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td84-t2q-${c.t1}-${c.q2}`,
          typeId: 84,
          formulaIndex: 0,
          formulaLabel: 'তাপ-তাপমাত্রা অনুপাত',
          prompt: `কার্নো ইঞ্জিন $${c.t1}\\text{ K}$ উৎস থেকে $${c.q1}\\text{ J}$ তাপ নিয়ে গ্রাহকে $${c.q2}\\text{ J}$ বর্জন করে। গ্রাহকের তাপমাত্রা কত?`,
          correct: `$${c.t2}\\text{ K}$`,
          distractors: [`$${c.t1 - c.t2}\\text{ K}$`, `$${c.t2 + 100}\\text{ K}$`, `$${c.t1}\\text{ K}$`],
          explanation: {
            formulaUsed: '$T_2 = T_1\\frac{Q_2}{Q_1}$',
            whyThisValue: `$T_2 = ${c.t1} \\times \\frac{${c.q2}}{${c.q1}} = ${c.t2}\\text{ K}$।`,
            steps: [`$T_2 = ${c.t1} \\times \\frac{${c.q2}}{${c.q1}} = ${c.t2}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td84-work-eta',
      label: 'কৃতকাজ $W = \\eta Q_1$',
      generate: (stage, rng = Math.random) => {
        const q1 = pickOne([1000, 2000, 3000, 4000, 5000], rng);
        const eta = pickOne([20, 25, 30, 40, 60], rng);
        const w = Math.round((q1 * eta) / 100);
        return buildSmartMcq({
          signature: `td84-w-${q1}-${eta}`,
          typeId: 84,
          formulaIndex: 0,
          formulaLabel: 'ইঞ্জিনের কৃতকাজ $W$',
          prompt: `কোনো তাপ ইঞ্জিন $${q1}\\text{ J}$ তাপ গ্রহণ করে। দক্ষতা $${eta}\\%$ হলে সম্পাদিত কাজের পরিমাণ কত?`,
          correct: `$${w}\\text{ J}$`,
          distractors: [`$${q1 - w}\\text{ J}$`, `$${w + 200}\\text{ J}$`, `$${Math.round(w / 2)}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\eta Q_1$',
            whyThisValue: `$W = ${eta / 100} \\times ${q1} = ${w}\\text{ J}$।`,
            steps: [`$W = \\frac{${eta}}{100} \\times ${q1} = ${w}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td84-two-sinks',
      label: 'দুই সিঙ্কে তাপ বর্জন',
      generate: (stage, rng = Math.random) => {
        const q1 = pickOne([1000, 2000], rng);
        const s1 = q1 === 1000 ? 200 : 300;
        const s2 = q1 === 1000 ? pickOne([50, 100, 200], rng) : pickOne([100, 300, 500], rng);
        const eta = Math.round(((q1 - s1 - s2) / q1) * 100);
        return buildSmartMcq({
          signature: `td84-snk-${q1}-${s2}`,
          typeId: 84,
          formulaIndex: 0,
          formulaLabel: 'দুই সিঙ্কে দক্ষতা',
          prompt: `একটি ইঞ্জিন $${q1}\\text{ J}$ তাপ গ্রহণ করে দুটি সিঙ্কে যথাক্রমে $${s1}\\text{ J}$ ও $${s2}\\text{ J}$ বর্জন করে। কর্মদক্ষতা কত?`,
          correct: `$${eta}\\%$`,
          distractors: [`$${100 - eta}\\%$`, `$${Math.min(95, eta + 10)}\\%$`, `$${Math.max(10, eta - 10)}\\%$`],
          explanation: {
            formulaUsed: '$\\eta = \\left(1 - \\frac{Q_{2a}+Q_{2b}}{Q_1}\\right)\\times 100\\%$',
            whyThisValue: `মোট বর্জিত তাপ $${s1 + s2}\\text{ J}$, তাই $\\eta = ${eta}\\%$।`,
            steps: [`$Q_2 = ${s1} + ${s2} = ${s1 + s2}\\text{ J}$`, `$\\eta = \\frac{${q1 - s1 - s2}}{${q1}}\\times 100\\% = ${eta}\\%$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td84-cop-q',
      label: 'রেফ্রিজারেটরের COP ($K$)',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([1, 2, 3, 4, 5], rng);
        const w = pickOne([100, 150, 200, 250], rng);
        const q2 = k * w;
        const q1 = q2 + w;
        return buildSmartMcq({
          signature: `td84-cop-${k}-${w}`,
          typeId: 84,
          formulaIndex: 1,
          formulaLabel: 'রেফ্রিজারেটরের COP',
          prompt: `একটি রেফ্রিজারেটর শীতল তাপাধার থেকে $${q2}\\text{ J}$ গ্রহণ করে উষ্ণ তাপাধারে $${q1}\\text{ J}$ বর্জন করে। এর কার্যসম্পাদন সহগ ($K$) কত?`,
          correct: `$${k}$`,
          distractors: [`$${k + 1}$`, `$${Math.max(0.5, k - 1)}$`, `$${+(q1 / q2).toFixed(2)}$`],
          explanation: {
            formulaUsed: '$K = \\frac{Q_2}{Q_1 - Q_2}$',
            whyThisValue: `$K = \\frac{${q2}}{${q1} - ${q2}} = \\frac{${q2}}{${w}} = ${k}$।`,
            steps: [`$K = \\frac{${q2}}{${w}} = ${k}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td84-fridge-w',
      label: 'রেফ্রিজারেটরের কাজ ($W = Q_2/K$)',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([2, 2.5, 4, 5], rng);
        const w = pickOne([100, 120, 150, 200], rng);
        const q2 = Math.round(k * w);
        return buildSmartMcq({
          signature: `td84-fw-${k}-${w}`,
          typeId: 84,
          formulaIndex: 1,
          formulaLabel: 'রেফ্রিজারেটরের কৃতকাজ',
          prompt: `একটি রেফ্রিজারেটরের কর্মসম্পাদন সহগ $${k}$। এটি শীতল আধার থেকে $${q2}\\text{ J}$ তাপ শোষণ করলে বাইরে থেকে কৃতকাজ কত?`,
          correct: `$${w}\\text{ J}$`,
          distractors: [`$${w * 2}\\text{ J}$`, `$${Math.round(w / 2)}\\text{ J}$`, `$${q2 + w}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\frac{Q_2}{K}$',
            whyThisValue: `$W = \\frac{${q2}}{${k}} = ${w}\\text{ J}$।`,
            steps: [`$W = \\frac{${q2}}{${k}} = ${w}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 85: এনট্রপি (dS = dQ/T), দশা/তাপমাত্রা পরিবর্তন ও ২য় সূত্র
  // =========================================================================
  85: [
    {
      id: 'td85-ice-273',
      label: '$0^\\circ\\text{C}$ বরফ গলনে এনট্রপি',
      generate: (stage, rng = Math.random) => {
        const mult = pickOne([1, 2, 3], rng);
        const m = 273 * mult;
        const ans = 80 * mult;
        return buildSmartMcq({
          signature: `td85-ice-${m}`,
          typeId: 85,
          formulaIndex: 0,
          formulaLabel: 'বরফ গলনে $\\Delta S$',
          prompt: `$0^\\circ\\text{C}$-এর $${m}\\text{ g}$ বরফকে একই তাপমাত্রায় পানিতে পরিণত করলে এনট্রপির পরিবর্তন কত? ($L_f = 80\\text{ cal g}^{-1}$)`,
          correct: `$${ans}\\text{ cal K}^{-1}$`,
          distractors: [`$${m}\\text{ cal K}^{-1}$`, `$${ans * 2}\\text{ cal K}^{-1}$`, `$${Math.round(ans / 2)}\\text{ cal K}^{-1}$`],
          explanation: {
            formulaUsed: '$\\Delta S = \\frac{mL_f}{T}$',
            whyThisValue: `$\\frac{${m}}{273} = ${mult}$, তাই $\\Delta S = ${mult} \\times 80 = ${ans}\\text{ cal K}^{-1}$।`,
            steps: [`$\\Delta S = \\frac{${m} \\times 80}{273} = ${ans}\\text{ cal K}^{-1}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td85-steam-373',
      label: '$100^\\circ\\text{C}$ বাষ্পে $373$ কাটাকাটি',
      generate: (stage, rng = Math.random) => {
        const mult = pickOne([1, 2, 3], rng);
        const m = 373 * mult;
        const ans = +(2.26 * mult).toFixed(2);
        return buildSmartMcq({
          signature: `td85-stm-${m}`,
          typeId: 85,
          formulaIndex: 0,
          formulaLabel: 'বাষ্পীভবনে $\\Delta S$',
          prompt: `$100^\\circ\\text{C}$-এর $${m}\\text{ kg}$ পানিকে বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত? ($L_v = 2.26\\times 10^6\\text{ J kg}^{-1}$)`,
          correct: `$${ans}\\times 10^6\\text{ J K}^{-1}$`,
          distractors: [`$${ans}\\times 10^4\\text{ J K}^{-1}$`, `$${+(ans * 2).toFixed(2)}\\times 10^6\\text{ J K}^{-1}$`, `$${m}\\times 10^5\\text{ J K}^{-1}$`],
          explanation: {
            formulaUsed: '$\\Delta S = \\frac{mL_v}{373}$',
            whyThisValue: `$\\frac{${m}}{373} = ${mult}$, ফলে $\\Delta S = ${ans}\\times 10^6\\text{ J K}^{-1}$।`,
            steps: [`$\\Delta S = \\frac{${m} \\times 2.26\\times 10^6}{373} = ${ans}\\times 10^6\\text{ J K}^{-1}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td85-steam-kg',
      label: '$m\\text{ kg}$ পানি বাষ্পীভবনে $\\Delta S$',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([1, 2, 3, 4], rng);
        const val = +(m * 6.06).toFixed(2);
        const ans = val >= 10 ? `$${+(val / 10).toFixed(2)}\\times 10^4\\text{ J K}^{-1}$` : `$${val}\\times 10^3\\text{ J K}^{-1}$`;
        return buildSmartMcq({
          signature: `td85-kg-${m}`,
          typeId: 85,
          formulaIndex: 0,
          formulaLabel: '$100^\\circ\\text{C}$ বাষ্পীভবন এনট্রপি',
          prompt: `$100^\\circ\\text{C}$ তাপমাত্রার $${m}\\text{ kg}$ পানিকে $100^\\circ\\text{C}$ বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন প্রায় কত?`,
          correct: ans,
          distractors: [
            `$${+(m * 2.26).toFixed(2)}\\times 10^3\\text{ J K}^{-1}$`,
            `$${+(m * 3.03).toFixed(2)}\\times 10^4\\text{ J K}^{-1}$`,
            `$${+(m * 1.13).toFixed(2)}\\times 10^6\\text{ J K}^{-1}$`,
          ],
          explanation: {
            formulaUsed: '$\\Delta S = m \\times 6.06\\times 10^3\\text{ J K}^{-1}$',
            whyThisValue: `$1\\text{ kg}$ বাষ্পে $6.06\\times 10^3$, তাই $${m}\\text{ kg}$-এ ${ans}।`,
            steps: [`$\\Delta S = \\frac{${m} \\times 2.26\\times 10^6}{373} \\approx ${ans}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td85-temp-ln',
      label: 'তাপমাত্রা পরিবর্তনে এনট্রপি',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([1, 2, 3, 5], rng);
        const dt = pickOne([10, 20, 30], rng);
        const up = rng() > 0.35;
        return buildSmartMcq({
          signature: `td85-ln-${m}-${dt}-${up ? 'u' : 'd'}`,
          typeId: 85,
          formulaIndex: 1,
          formulaLabel: 'তাপমাত্রা পরিবর্তনে $\\Delta S$',
          prompt: up
            ? `$0^\\circ\\text{C}$-এর $${m}\\text{ kg}$ পানিকে $${dt}^\\circ\\text{C}$-এ উন্নীত করলে এনট্রপির পরিবর্তন কেমন হবে?`
            : `$${dt + 20}^\\circ\\text{C}$-এর $${m}\\text{ kg}$ পানিকে $10^\\circ\\text{C}$-এ ঠান্ডা করলে এনট্রপির পরিবর্তন কেমন হবে?`,
          correct: up ? 'ধনাত্মক ($\\Delta S > 0$)' : 'ঋণাত্মক ($\\Delta S < 0$)',
          distractors: [up ? 'ঋণাত্মক ($\\Delta S < 0$)' : 'ধনাত্মক ($\\Delta S > 0$)', 'শূন্য ($\\Delta S = 0$)', 'অসীম'],
          explanation: {
            formulaUsed: '$\\Delta S = ms\\ln\\frac{T_2}{T_1}$',
            whyThisValue: up ? '$T_2 > T_1 \\Rightarrow \\Delta S > 0$।' : '$T_2 < T_1 \\Rightarrow \\Delta S < 0$।',
            steps: [up ? 'তাপ শোষণ ও তাপমাত্রা বৃদ্ধি $\\Rightarrow$ ধনাত্মক।' : 'তাপ বর্জন ও তাপমাত্রা হ্রাস $\\Rightarrow$ ঋণাত্মক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td85-dim-law',
      label: 'এনট্রপির মাত্রা ও সমন্বিত সূত্র',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'dim',
            q: 'এনট্রপির মাত্রিক সমীকরণ কোনটি?',
            a: '$[ML^2T^{-2}\\Theta^{-1}]$',
            d: ['$[MLT^{-2}\\Theta^{-1}]$', '$[ML^2T^{-1}\\Theta^{-1}]$', '$[ML^2T^{-2}]$'],
            f: '$[S] = [Q]/[T] = [ML^2T^{-2}\\Theta^{-1}]$',
            w: 'শক্তির মাত্রাকে তাপমাত্রা $[\\Theta]$ দিয়ে ভাগ করলে এনট্রপির মাত্রা মেলে।',
          },
          {
            id: 'comb',
            q: 'তাপগতিবিদ্যার ১ম ও ২য় সূত্রের সমন্বিত সমীকরণ কোনটি?',
            a: '$TdS = dU + PdV$',
            d: ['$TdS = dU - PdV$', '$TdS = dU + VdP$', '$TdS = dU - VdP$'],
            f: '$dQ = TdS = dU + PdV$',
            w: '১ম সূত্র $dQ = dU + PdV$-এ $dQ = TdS$ বসালেই এটি পাওয়া যায়।',
          },
          {
            id: 'unit',
            q: 'এনট্রপির SI একক কোনটি?',
            a: '$\\text{J K}^{-1}$',
            d: ['$\\text{J kg}^{-1}$', '$\\text{J K}$', '$\\text{J}^{-1}\\text{K}^{-1}$'],
            f: '$dS = dQ/T \\to \\text{J K}^{-1}$',
            w: 'তাপ জুল ($\\text{J}$) ও তাপমাত্রা কেলভিন ($\\text{K}$) হওয়ায় একক $\\text{J K}^{-1}$।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td85-dl-${pick.id}`,
          typeId: 85,
          formulaIndex: 0,
          formulaLabel: 'এনট্রপির একক-মাত্রা-সূত্র',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td85-order',
      label: 'বিশৃঙ্খলা ক্রম ও চক্রীয় $\\Delta S$',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'min',
            q: 'পদার্থের কোন অবস্থায় এনট্রপি সবচেয়ে কম থাকে?',
            a: 'কঠিন',
            d: ['তরল', 'গ্যাসীয়', 'প্লাজমা'],
            f: '$S_{\\text{কঠিন}} < S_{\\text{তরল}} < S_{\\text{গ্যাস}}$',
            w: 'কঠিন অবস্থায় অণুগুলো সবচেয়ে সুশৃঙ্খল বলে এনট্রপি সর্বনিম্ন।',
          },
          {
            id: 'car',
            q: 'এক পূর্ণ কার্নো চক্রে কার্যকরী পদার্থের মোট এনট্রপির পরিবর্তন কত?',
            a: 'শূন্য ($\\Delta S = 0$)',
            d: ['ধনাত্মক', 'ঋণাত্মক', 'অসীম'],
            f: 'প্রত্যাবর্তী চক্রে $\\oint dQ/T = 0$',
            w: 'কার্নো চক্র প্রত্যাবর্তী বলে মোট এনট্রপির পরিবর্তন শূন্য।',
          },
          {
            id: 'sc',
            q: 'সুপারকন্ডাক্টর ($S_s$) সাধারণ কন্ডাক্টরের ($S_n$) চেয়ে বেশি সুশৃঙ্খল। কোনটি সঠিক?',
            a: '$S_s < S_n$',
            d: ['$S_s > S_n$', '$S_s = S_n$', '$S_s \\ge S_n$'],
            f: 'বেশি সুশৃঙ্খল $\\Rightarrow$ কম এনট্রপি',
            w: 'সুপারকন্ডাক্টর বেশি সুশৃঙ্খল হওয়ায় $S_s < S_n$।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td85-ord-${pick.id}`,
          typeId: 85,
          formulaIndex: 2,
          formulaLabel: 'এনট্রপি ক্রম',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 86: ক্যালরিমিতি, মিশ্রণ ও জলপ্রপাত-বুলেট শর্টকাট
  // =========================================================================
  86: [
    {
      id: 'td86-bullet-dt',
      label: 'বুলেট শর্টকাট ($\\Delta T = v^2/2s$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: 100, s: 200, dt: 25 },
          { v: 200, s: 200, dt: 100 },
          { v: 200, s: 125, dt: 160 },
          { v: 252, s: 126, dt: 252 },
          { v: 300, s: 150, dt: 300 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td86-bdt-${c.v}-${c.s}`,
          typeId: 86,
          formulaIndex: 1,
          formulaLabel: 'বুলেট $\\Delta T$',
          prompt: `$${c.v}\\text{ m s}^{-1}$ বেগের ধাতব বুলেট ($s = ${c.s}\\text{ J kg}^{-1}\\text{K}^{-1}$) থামানো হলে তাপমাত্রা কত বাড়বে?`,
          correct: `$${c.dt}\\text{ K}$`,
          distractors: [`$${c.dt * 2}\\text{ K}$`, `$${Math.round(c.dt / 2)}\\text{ K}$`, `$${c.dt + 50}\\text{ K}$`],
          explanation: {
            formulaUsed: '$\\Delta T = \\frac{v^2}{2s}$',
            whyThisValue: `$\\frac{${c.v}^2}{2\\times ${c.s}} = ${c.dt}\\text{ K}$।`,
            steps: [`$\\Delta T = \\frac{${c.v * c.v}}{${2 * c.s}} = ${c.dt}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td86-bullet-v',
      label: 'বুলেটের বেগ ($v = \\sqrt{2s\\Delta T}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { s: 200, dt: 100, v: 200 },
          { s: 125, dt: 160, v: 200 },
          { s: 200, dt: 25, v: 100 },
          { s: 450, dt: 100, v: 300 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td86-bv-${c.s}-${c.dt}`,
          typeId: 86,
          formulaIndex: 1,
          formulaLabel: 'বুলেটের বেগ',
          prompt: `একটি বুলেট ($s = ${c.s}\\text{ J kg}^{-1}\\text{K}^{-1}$) থেমে গিয়ে তাপমাত্রা $${c.dt}\\text{ K}$ বাড়লে এর বেগ কত ছিল?`,
          correct: `$${c.v}\\text{ m s}^{-1}$`,
          distractors: [`$${c.v * 2}\\text{ m s}^{-1}$`, `$${Math.round(c.v / 2)}\\text{ m s}^{-1}$`, `$${c.v + 50}\\text{ m s}^{-1}$`],
          explanation: {
            formulaUsed: '$v = \\sqrt{2s\\Delta T}$',
            whyThisValue: `$\\sqrt{2\\times ${c.s}\\times ${c.dt}} = ${c.v}\\text{ m s}^{-1}$।`,
            steps: [`$v = \\sqrt{${2 * c.s * c.dt}} = ${c.v}\\text{ m s}^{-1}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td86-waterfall',
      label: 'জলপ্রপাত শর্টকাট ($\\Delta\\theta = gh/s$)',
      generate: (stage, rng = Math.random) => {
        const mult = pickOne([1, 2, 5, 10], rng);
        const h = 420 * mult;
        const useTen = rng() > 0.5;
        const g = useTen ? 10 : 9.8;
        const dt = +(useTen ? mult : 0.98 * mult).toFixed(2);
        return buildSmartMcq({
          signature: `td86-wf-${h}-${g}`,
          typeId: 86,
          formulaIndex: 1,
          formulaLabel: 'জলপ্রপাত শর্টকাট',
          prompt: `$${h}\\text{ m}$ উঁচু জলপ্রপাতের তলদেশ ও শীর্ষের পানির তাপমাত্রার পার্থক্য কত? ($g = ${g}\\text{ m s}^{-2},\\;s = 4200\\text{ J kg}^{-1}\\text{K}^{-1}$)`,
          correct: `$${dt}\\text{ K}$`,
          distractors: [`$${+(dt * 10).toFixed(1)}\\text{ K}$`, `$${+(dt / 2).toFixed(2)}\\text{ K}$`, `$${+(dt * 2).toFixed(2)}\\text{ K}$`],
          explanation: {
            formulaUsed: '$\\Delta\\theta = \\frac{gh}{s}$',
            whyThisValue: `$\\frac{${g}\\times ${h}}{4200} = ${dt}\\text{ K}$।`,
            steps: [`$\\Delta\\theta = \\frac{${g} \\times ${h}}{4200} = ${dt}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td86-mix',
      label: 'পানি-পানি মিশ্রণের তাপমাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 2, t1: 20, m2: 1, t2: 50, ans: 30 },
          { m1: 1, t1: 10, m2: 2, t2: 70, ans: 50 },
          { m1: 3, t1: 20, m2: 1, t2: 60, ans: 30 },
          { m1: 2, t1: 10, m2: 2, t2: 50, ans: 30 },
          { m1: 1, t1: 20, m2: 3, t2: 60, ans: 50 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td86-mix-${c.m1}-${c.t1}-${c.t2}`,
          typeId: 86,
          formulaIndex: 0,
          formulaLabel: 'মিশ্রণের তাপমাত্রা',
          prompt: `$${c.t1}^\\circ\\text{C}$-এর $${c.m1}\\text{ kg}$ পানির সাথে $${c.t2}^\\circ\\text{C}$-এর $${c.m2}\\text{ kg}$ পানি মেশালে চূড়ান্ত তাপমাত্রা কত হবে?`,
          correct: `$${c.ans}^\\circ\\text{C}$`,
          distractors: [`$${Math.round((c.t1 + c.t2) / 2) === c.ans ? c.ans + 5 : Math.round((c.t1 + c.t2) / 2)}^\\circ\\text{C}$`, `$${c.ans + 10}^\\circ\\text{C}$`, `$${c.ans - 10}^\\circ\\text{C}$`],
          explanation: {
            formulaUsed: '$\\theta = \\frac{m_1\\theta_1 + m_2\\theta_2}{m_1 + m_2}$',
            whyThisValue: `$\\frac{${c.m1 * c.t1} + ${c.m2 * c.t2}}{${c.m1 + c.m2}} = ${c.ans}^\\circ\\text{C}$।`,
            steps: [`$\\theta = \\frac{${c.m1}\\times ${c.t1} + ${c.m2}\\times ${c.t2}}{${c.m1 + c.m2}} = ${c.ans}^\\circ\\text{C}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td86-heatcap',
      label: 'তাপ ধারণ ক্ষমতা ($Q = C\\Delta\\theta$)',
      generate: (stage, rng = Math.random) => {
        const cap = pickOne([150, 200, 250, 300], rng);
        const dt = pickOne([20, 40, 50, 60], rng);
        const q = cap * dt;
        return buildSmartMcq({
          signature: `td86-cap-${cap}-${dt}`,
          typeId: 86,
          formulaIndex: 0,
          formulaLabel: 'তাপ ধারণ ক্ষমতা',
          prompt: `কোনো বস্তুর তাপ ধারণ ক্ষমতা $${cap}\\text{ J K}^{-1}$ হলে তাপমাত্রা $${dt}^\\circ\\text{C}$ কমাতে কত তাপ বের করতে হবে?`,
          correct: `$${q}\\text{ J}$`,
          distractors: [`$${Math.round(q / 2)}\\text{ J}$`, `$${q * 2}\\text{ J}$`, `$${cap + dt}\\text{ J}$`],
          explanation: {
            formulaUsed: '$Q = C\\Delta\\theta$',
            whyThisValue: `$Q = ${cap} \\times ${dt} = ${q}\\text{ J}$।`,
            steps: [`$Q = ${cap} \\times ${dt} = ${q}\\text{ J}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td86-water-props',
      label: 'পানির বিশেষ ধর্ম ও সুপ্ততাপ',
      generate: (stage, rng = Math.random) => {
        const items = [
          {
            id: 'anom',
            q: 'বিশুদ্ধ পানিকে $8^\\circ\\text{C}$ থেকে $1^\\circ\\text{C}$-এ ঠান্ডা করলে আয়তন—',
            a: 'প্রথমে হ্রাস পাবে ও পরে বৃদ্ধি পাবে',
            d: ['ক্রমাগত হ্রাস পাবে', 'ক্রমাগত বৃদ্ধি পাবে', 'প্রথমে বৃদ্ধি ও পরে হ্রাস পাবে'],
            f: '$4^\\circ\\text{C}$-এ পানির ঘনত্ব সর্বোচ্চ ও আয়তন সর্বনিম্ন',
            w: '$8^\\circ\\to 4^\\circ$ আয়তন কমে, এরপর $4^\\circ\\to 1^\\circ$ আয়তন বাড়ে।',
          },
          {
            id: 'float',
            q: 'বিকারে ভাসমান একখণ্ড বরফ সম্পূর্ণ গলে গেলে পানির উচ্চতা—',
            a: 'অপরিবর্তিত থাকবে',
            d: ['বৃদ্ধি পাবে', 'কমে যাবে', 'অর্ধেক হবে'],
            f: 'অপসারিত পানির ওজন = বরফের ওজন',
            w: 'গলিত পানির আয়তন বরফের নিমজ্জিত আয়তনের সমান, তাই উচ্চতা বদলায় না।',
          },
          {
            id: 'mt',
            q: 'উঁচু পর্বতের উপর খোলা পাত্রে রান্না কঠিন হওয়ার মূল কারণ কী?',
            a: 'বায়ুচাপ কমে স্ফুটনাঙ্ক হ্রাস পাওয়া',
            d: ['বায়ুচাপ বৃদ্ধি পাওয়া', 'স্ফুটনাঙ্ক বৃদ্ধি পাওয়া', 'পানির আপেক্ষিক তাপ কমে যাওয়া'],
            f: 'উচ্চতা $\\uparrow \\Rightarrow$ চাপ $\\downarrow \\Rightarrow$ স্ফুটনাঙ্ক $\\downarrow$',
            w: 'কম তাপমাত্রায় পানি ফুটে যাওয়ায় খাবার সিদ্ধ হতে পর্যাপ্ত তাপ পায় না।',
          },
        ] as const;
        const pick = pickOne(items, rng);
        return buildSmartMcq({
          signature: `td86-wp-${pick.id}`,
          typeId: 86,
          formulaIndex: 2,
          formulaLabel: 'পানির ধর্ম ও সুপ্ততাপ',
          prompt: pick.q,
          correct: pick.a,
          distractors: pick.d,
          explanation: { formulaUsed: pick.f, whyThisValue: pick.w, steps: [pick.w] },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 87: কৃষ্ণবস্তুর বিকিরণ ও তাপ সঞ্চালন
  // =========================================================================
  87: [
    {
      id: 'td87-stefan-n',
      label: 'স্টিফেন $T \\to nT \\Rightarrow E \\to n^4 E$',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4], rng);
        const ans = n ** 4;
        return buildSmartMcq({
          signature: `td87-sn-${n}`,
          typeId: 87,
          formulaIndex: 0,
          formulaLabel: 'স্টিফেনের ৪র্থ ঘাত',
          prompt: `কোনো কৃষ্ণবস্তুর পরম তাপমাত্রা $${n}$ গুণ করলে এর বিকিরণ হার কতগুণ হবে?`,
          correct: `$${ans}$ গুণ`,
          distractors: [`$${n * n}$ গুণ`, `$${n * 4}$ গুণ`, `$${n ** 3}$ গুণ`],
          explanation: {
            formulaUsed: '$E \\propto T^4$',
            whyThisValue: `$${n}^4 = ${ans}$ গুণ।`,
            steps: [`$\\frac{E_2}{E_1} = ${n}^4 = ${ans}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td87-stefan-inv',
      label: 'বিকিরণ অনুপাত $\\to$ তাপমাত্রা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { ratio: 16, root: 2, t2: 3000, t1: 6000 },
          { ratio: 16, root: 2, t2: 1500, t1: 3000 },
          { ratio: 81, root: 3, t2: 1000, t1: 3000 },
          { ratio: 81, root: 3, t2: 2000, t1: 6000 },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td87-si-${c.ratio}-${c.t2}`,
          typeId: 87,
          formulaIndex: 0,
          formulaLabel: 'স্টিফেন বিপরীত অনুপাত',
          prompt: `দুটি কৃষ্ণবস্তুর বিকীর্ণ শক্তির অনুপাত $${c.ratio}:1$। দ্বিতীয়টির তাপমাত্রা $${c.t2}\\text{ K}$ হলে প্রথমটির তাপমাত্রা কত?`,
          correct: `$${c.t1}\\text{ K}$`,
          distractors: [`$${Math.round(c.t2 / c.root)}\\text{ K}$`, `$${c.t1 + 1000}\\text{ K}$`, `$${c.t2 * 4}\\text{ K}$`],
          explanation: {
            formulaUsed: '$\\frac{T_1}{T_2} = \\left(\\frac{E_1}{E_2}\\right)^{1/4}$',
            whyThisValue: `$${c.ratio}^{1/4} = ${c.root} \\Rightarrow T_1 = ${c.root} \\times ${c.t2} = ${c.t1}\\text{ K}$।`,
            steps: [`$T_1 = ${c.root} \\times ${c.t2} = ${c.t1}\\text{ K}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td87-stefan-p',
      label: 'বিকিরণ ক্ষমতা $P = \\sigma A T^4$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { aStr: '5\\times 10^{-5}', t: 2000, p: '45.6\\text{ W}' },
          { aStr: '2\\times 10^{-2}', t: 2000, p: '18240\\text{ W}' },
          { aStr: '1\\times 10^{-4}', t: 1000, p: '5.7\\text{ W}' },
          { aStr: '2\\times 10^{-4}', t: 1000, p: '11.4\\text{ W}' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td87-sp-${c.t}-${c.aStr.charAt(0)}`,
          typeId: 87,
          formulaIndex: 0,
          formulaLabel: '$P = \\sigma A T^4$',
          prompt: `$${c.aStr}\\text{ m}^2$ ক্ষেত্রফলের কৃষ্ণবস্তু $${c.t}\\text{ K}$-এ কত হারে শক্তি বিকিরণ করবে? ($\\sigma = 5.7\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$)`,
          correct: `$${c.p}$`,
          distractors: ['$91.2\\text{ W}$', '$182.4\\text{ W}$', '$22.8\\text{ W}$'],
          explanation: {
            formulaUsed: '$P = \\sigma A T^4$',
            whyThisValue: `মান ও ১০-এর ঘাত বসালেই $${c.p}$ পাওয়া যায়।`,
            steps: [`$P = 5.7\\times 10^{-8} \\times (${c.aStr}) \\times (${c.t})^4 = ${c.p}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td87-wien-l',
      label: 'ভীনের সূত্র ($\\lambda_m T = b$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t: 2900, l: '1\\,\\mu\\text{m}' },
          { t: 5800, l: '0.5\\,\\mu\\text{m}' },
          { t: 290, l: '10\\,\\mu\\text{m}' },
          { t: 1450, l: '2\\,\\mu\\text{m}' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td87-wl-${c.t}`,
          typeId: 87,
          formulaIndex: 1,
          formulaLabel: 'ভীনের সরণ সূত্র',
          prompt: `কোনো কৃষ্ণবস্তুর তাপমাত্রা $${c.t}\\text{ K}$ হলে সর্বোচ্চ বিকীর্ণ শক্তির তরঙ্গদৈর্ঘ্য কত? ($b = 2.9\\times 10^{-3}\\text{ m K}$)`,
          correct: `$${c.l}$`,
          distractors: ['$5\\,\\mu\\text{m}$', '$0.1\\,\\mu\\text{m}$', '$20\\,\\mu\\text{m}$'],
          explanation: {
            formulaUsed: '$\\lambda_m = \\frac{b}{T}$',
            whyThisValue: `$\\frac{2.9\\times 10^{-3}}{${c.t}} = ${c.l}$।`,
            steps: [`$\\lambda_m = \\frac{2.9\\times 10^{-3}}{${c.t}} = ${c.l}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td87-wien-ratio',
      label: 'দুই তারার তাপমাত্রার অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l1: 3.6, l2: 4.8, ans: '4:3', wrong: ['3:4', '5:4', '2:3'] },
          { l1: 4.0, l2: 6.0, ans: '3:2', wrong: ['2:3', '4:3', '9:4'] },
          { l1: 2.5, l2: 5.0, ans: '2:1', wrong: ['1:2', '4:1', '3:2'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `td87-wr-${c.l1}-${c.l2}`,
          typeId: 87,
          formulaIndex: 1,
          formulaLabel: 'ভীনের অনুপাত ($T_1:T_2$)',
          prompt: `দুটি তারার সর্বোচ্চ বিকিরণের তরঙ্গদৈর্ঘ্য $${c.l1}\\times 10^{-7}\\text{ m}$ ও $${c.l2}\\times 10^{-7}\\text{ m}$। এদের তাপমাত্রার অনুপাত $T_1 : T_2$ কত?`,
          correct: `$${c.ans}$`,
          distractors: c.wrong.map((w) => `$${w}$`),
          explanation: {
            formulaUsed: '$\\frac{T_1}{T_2} = \\frac{\\lambda_2}{\\lambda_1}$',
            whyThisValue: `ব্যস্তানুপাত হওয়ায় $T_1 : T_2 = ${c.l2} : ${c.l1} = ${c.ans}$।`,
            steps: [`$\\frac{T_1}{T_2} = \\frac{${c.l2}}{${c.l1}} = ${c.ans}$`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'td87-cond-con',
      label: 'তাপ পরিবহন, প্ল্যাঙ্ক ও সীবেক ক্রিয়া',
      generate: (stage, rng = Math.random) => {
        const a = pickOne([20, 30, 40], rng);
        const dt = pickOne([4, 5, 10], rng);
        const rate = Math.round((0.6 * a * dt) / 0.25);
        return buildSmartMcq({
          signature: `td87-cond-${a}-${dt}`,
          typeId: 87,
          formulaIndex: 2,
          formulaLabel: 'তাপ পরিবহন হার',
          prompt: `$${a}\\text{ m}^2$ ক্ষেত্রফল ও $25\\text{ cm}$ পুরু দেয়ালের ($k = 0.6\\text{ W m}^{-1}\\text{K}^{-1}$) দুই পাশের তাপমাত্রা পার্থক্য $${dt}^\\circ\\text{C}$ হলে তাপ প্রবাহের হার কত?`,
          correct: `$${rate}\\text{ W}$`,
          distractors: [`$${Math.round(rate / 4)}\\text{ W}$`, `$${rate + 24}\\text{ W}$`, `$${rate * 2}\\text{ W}$`],
          explanation: {
            formulaUsed: '$\\frac{Q}{t} = \\frac{kA\\Delta\\theta}{d}$',
            whyThisValue: `$d = 0.25\\text{ m} = \\frac{1}{4}\\text{ m}$, তাই $0.6 \\times ${a} \\times ${dt} \\times 4 = ${rate}\\text{ W}$।`,
            steps: [`$\\frac{Q}{t} = \\frac{0.6 \\times ${a} \\times ${dt}}{0.25} = ${rate}\\text{ W}$`],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
