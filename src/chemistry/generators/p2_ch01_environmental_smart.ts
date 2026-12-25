import type { GeneratedQuestion, SmartPatternDef, SmartStage } from '../types';

function pick<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function fmt(n: number, decimals = 2): string {
  const rounded = Number(n.toFixed(decimals));
  return String(rounded);
}

function buildOptions(
  correct: string,
  distractors: readonly string[],
  rng: () => number
): { options: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 } {
  const unique: string[] = [correct];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) {
      unique.push(d);
    }
    if (unique.length === 4) break;
  }
  while (unique.length < 4) {
    unique.push(`$${unique.length + 13}$`);
  }
  const items = unique.slice(0, 4).map((text, idx) => ({ text, isCorrect: idx === 0 }));
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const correctIndex = items.findIndex((x) => x.isCorrect) as 0 | 1 | 2 | 3;
  return {
    options: [items[0].text, items[1].text, items[2].text, items[3].text],
    correctIndex,
  };
}

function makeQ(
  typeId: number,
  patternIndex: number,
  patternId: string,
  patternLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: () => number
): GeneratedQuestion {
  const { options, correctIndex } = buildOptions(correct, distractors, rng);
  return {
    signature: `p2c1-smart-t${typeId}-${patternId}-${stage}-${Math.floor(rng() * 1e6)}`,
    typeId,
    formulaIndex: patternIndex,
    formulaLabel: patternLabel,
    patternId,
    patternLabel,
    prompt,
    options,
    correctIndex,
    explanation: { formulaUsed, whyThisValue, steps },
  };
}

// =========================================================================
// TYPE 32 SMART: বায়ুমণ্ডলের স্তরবিন্যাস, ল্যাপস রেট ও গ্যাসীয় সংযুক্তি (8 Patterns)
// =========================================================================
const T32_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t32-p1',
    label: 'চার স্তরের উচ্চতা পরিসর',
    generate: (stage, rng = Math.random) => {
      const layers = [
        { name: 'ট্রপোস্ফিয়ার', ans: '$0\\text{–}15\\text{ km}$', d: ['$15\\text{–}50\\text{ km}$', '$50\\text{–}85\\text{ km}$', '$85\\text{–}500\\text{ km}$'] },
        { name: 'স্ট্র্যাটোস্ফিয়ার', ans: '$15\\text{–}50\\text{ km}$', d: ['$0\\text{–}15\\text{ km}$', '$50\\text{–}85\\text{ km}$', '$85\\text{–}500\\text{ km}$'] },
        { name: 'মেসোস্ফিয়ার', ans: '$50\\text{–}85\\text{ km}$', d: ['$0\\text{–}15\\text{ km}$', '$15\\text{–}50\\text{ km}$', '$85\\text{–}500\\text{ km}$'] },
        { name: 'থার্মোস্ফিয়ার', ans: '$85\\text{–}500\\text{ km}$', d: ['$0\\text{–}15\\text{ km}$', '$15\\text{–}50\\text{ km}$', '$50\\text{–}85\\text{ km}$'] },
      ];
      const item = pick(layers, rng);
      return makeQ(
        32, 0, 'p2c1-t32-p1', 'চার স্তরের উচ্চতা পরিসর', stage,
        `ভূপৃষ্ঠ থেকে ${item.name} স্তরের উচ্চতা পরিসর কত?`,
        item.ans, item.d,
        'ট্রপো $0\\text{–}15$, স্ট্র্যাটো $15\\text{–}50$, মেসো $50\\text{–}85$, থার্মো $85\\text{–}500\\text{ km}$',
        `${item.name}-এর উচ্চতা পরিসর ${item.ans}।`,
        ['চারটি স্তর পরপর সাজালে উচ্চতার সীমা মনে রাখা সহজ'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p2',
    label: 'Positive ও Negative Lapse Rate',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'উচ্চতা বৃদ্ধির সাথে তাপমাত্রা বৃদ্ধি পায় (Negative lapse rate) কোন স্তরে?', a: 'স্ট্র্যাটোস্ফিয়ার', d: ['ট্রপোস্ফিয়ার', 'মেসোস্ফিয়ার', 'ট্রপোবিরতি'] },
        { q: 'উচ্চতা বৃদ্ধির সাথে প্রতি $\\text{km}$-এ $6.5^\\circ\\text{C}$ তাপমাত্রা কমে (Positive lapse rate) কোন স্তরে?', a: 'ট্রপোস্ফিয়ার', d: ['স্ট্র্যাটোস্ফিয়ার', 'থার্মোস্ফিয়ার', 'আয়নোস্ফিয়ার'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 1, 'p2c1-t32-p2', 'Positive ও Negative Lapse Rate', stage,
        item.q, item.a, item.d,
        '$T\\downarrow \\Rightarrow$ Positive (+); $T\\uparrow \\Rightarrow$ Negative (−)',
        `ল্যাপস রেটের সংজ্ঞা অনুযায়ী সঠিক স্তর ${item.a}।`,
        ['ট্রপোস্ফিয়ারে $T$ কমে, স্ট্র্যাটোস্ফিয়ারে $O_3$ UV শোষণ করায় $T$ বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p3',
    label: 'ল্যাপস রেট থেকে উচ্চতায় তাপমাত্রা নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const h = pick(stage === 'core' ? [2, 4, 6] : [4, 6, 8, 10], rng);
      const t0 = pick([20, 25, 30], rng);
      const tH = t0 - 6.5 * h;
      const ans = `$${fmt(tH, 1)}^\\circ\\text{C}$`;
      return makeQ(
        32, 2, 'p2c1-t32-p3', 'ল্যাপস রেট থেকে উচ্চতায় তাপমাত্রা নির্ণয়', stage,
        `ভূপৃষ্ঠের তাপমাত্রা $${t0}^\\circ\\text{C}$ এবং ট্রপোস্ফিয়ারের ল্যাপস রেট $6.5^\\circ\\text{C/km}$ হলে $${h}\\text{ km}$ উচ্চতায় তাপমাত্রা কত?`,
        ans,
        [`$${fmt(t0 + 6.5 * h, 1)}^\\circ\\text{C}$`, `$${fmt(t0 - 5 * h, 1)}^\\circ\\text{C}$`, `$${fmt(tH - 10, 1)}^\\circ\\text{C}$`],
        '$T_h = T_0 - 6.5h$',
        `$T_h = ${t0} - 6.5 \\times ${h} = ${fmt(tH, 1)}^\\circ\\text{C}$।`,
        [`$${h}\\text{ km}$ উচ্চতায় তাপমাত্রা কমবে $6.5 \\times ${h} = ${fmt(6.5 * h, 1)}^\\circ\\text{C}$`, `$T = ${t0} - ${fmt(6.5 * h, 1)} = ${fmt(tH, 1)}^\\circ\\text{C}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p4',
    label: 'UV/X/γ শোষণ ও ওজোন স্তর পার্থক্য',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'সূর্যের অধিকাংশ উচ্চশক্তির বিকিরণ (UV, X, $\\gamma$) সর্বপ্রথম কোন স্তরে শোষিত হয়?', a: 'থার্মোস্ফিয়ার', d: ['স্ট্র্যাটোস্ফিয়ার', 'মেসোস্ফিয়ার', 'ট্রপোস্ফিয়ার'] },
        { q: 'বায়ুমণ্ডলের প্রায় ৯০% ওজোন ($O_3$) কোন স্তরে অবস্থান করে?', a: 'স্ট্র্যাটোস্ফিয়ার', d: ['থার্মোস্ফিয়ার', 'মেসোস্ফিয়ার', 'ট্রপোস্ফিয়ার'] },
        { q: 'ভূপৃষ্ঠ থেকে প্রেরিত বেতার তরঙ্গ কোন স্তরে প্রতিফলিত হয়ে ফিরে আসে?', a: 'আয়নোস্ফিয়ার', d: ['মেসোস্ফিয়ার', 'এক্সোস্ফিয়ার', 'ট্রপোস্ফিয়ার'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 3, 'p2c1-t32-p4', 'UV/X/γ শোষণ ও ওজোন স্তর পার্থক্য', stage,
        item.q, item.a, item.d,
        'উচ্চশক্তির UV/X/$\\gamma$ $\\to$ থার্মো; $O_3$ $\\to$ স্ট্র্যাটো; বেতার $\\to$ আয়নো',
        `সঠিক স্তর হলো ${item.a}।`,
        ['প্রশ্নের ভাষা সতর্কভাবে পড়লেই কনফিউশন দূর হয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p5',
    label: 'শুষ্ক বায়ুর শতকরা সংযুক্তি',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { gas: 'নাইট্রোজেন ($N_2$)', a: '$78.09\\%$', d: ['$20.95\\%$', '$0.93\\%$', '$0.033\\%$'] },
        { gas: 'অক্সিজেন ($O_2$)', a: '$20.95\\%$', d: ['$78.09\\%$', '$0.93\\%$', '$15.5\\%$'] },
        { gas: 'আর্গন ($Ar$)', a: '$0.93\\%$', d: ['$0.033\\%$', '$2.03\\%$', '$0.23\\%$'] },
        { gas: 'কার্বন ডাই-অক্সাইড ($CO_2$)', a: '$0.033\\%$', d: ['$0.33\\%$', '$0.0033\\%$', '$0.93\\%$'] },
        { gas: 'নিয়ন ($Ne$)', a: '$0.0018\\%$', d: ['$0.018\\%$', '$0.18\\%$', '$1.8\\%$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 4, 'p2c1-t32-p5', 'শুষ্ক বায়ুর শতকরা সংযুক্তি', stage,
        `শুষ্ক বায়ুতে ${item.gas} গ্যাসের শতকরা পরিমাণ কত?`,
        item.a, item.d,
        '$N_2\\ 78.09\\%,\\ O_2\\ 20.95\\%,\\ Ar\\ 0.93\\%,\\ CO_2\\ 0.033\\%,\\ Ne\\ 0.0018\\%$',
        `শুষ্ক বায়ুতে ${item.gas}-এর পরিমাণ ${item.a}।`,
        ['দশমিকের ঘরগুলো নির্ভুলভাবে মনে রাখো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p6',
    label: 'শীতলতম স্তর, ক্ষুব্ধ মণ্ডল ও শান্তমণ্ডল',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'বায়ুমণ্ডলের কোন স্তরটি সবচেয়ে শীতলতম ($-93^\\circ\\text{C}$) এবং উল্কাপিণ্ড পুড়ে ছাই হয়?', a: 'মেসোস্ফিয়ার', d: ['ট্রপোস্ফিয়ার', 'স্ট্র্যাটোস্ফিয়ার', 'থার্মোস্ফিয়ার'] },
        { q: 'ঝড়-বৃষ্টি ঘটে বলে কোন স্তরকে "ক্ষুব্ধ মণ্ডল" বলা হয়?', a: 'ট্রপোস্ফিয়ার', d: ['স্ট্র্যাটোস্ফিয়ার', 'মেসোস্ফিয়ার', 'থার্মোস্ফিয়ার'] },
        { q: 'হাইড্রোজেন স্তরের (এক্সোস্ফিয়ার) উচ্চতা ভূপৃষ্ঠ থেকে কত?', a: '$3500\\text{–}10000\\text{ km}$', d: ['$85\\text{–}200\\text{ km}$', '$200\\text{–}1100\\text{ km}$', '$1100\\text{–}3500\\text{ km}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 5, 'p2c1-t32-p6', 'শীতলতম স্তর, ক্ষুব্ধ মণ্ডল ও শান্তমণ্ডল', stage,
        item.q, item.a, item.d,
        'ক্ষুব্ধ $=$ ট্রপো; শান্ত $=$ স্ট্র্যাটো; শীতলতম $=$ মেসো',
        `সঠিক উত্তর ${item.a}।`,
        ['বায়ুমণ্ডলের স্তরগুলোর উপনাম ভর্তি পরীক্ষায় বারবার আসে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p7',
    label: 'বায়ুমণ্ডলের ভর, ৯৯% পরিসর ও ভূ-উপাদান',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'বায়ুমণ্ডলের গ্যাসীয় পদার্থের মোট ভর প্রায় কত?', a: '$5.0 \\times 10^{18}\\text{ kg}$', d: ['$5.0 \\times 10^{18}\\text{ ton}$', '$5.0 \\times 10^{16}\\text{ kg}$', '$5.0 \\times 10^{16}\\text{ ton}$'] },
        { q: 'বায়ুমণ্ডলের প্রায় $99\\%$ গ্যাস ভূপৃষ্ঠ থেকে কত উচ্চতার মধ্যে থাকে?', a: '$30\\text{ km}$', d: ['$5.5\\text{ km}$', '$11\\text{ km}$', '$100\\text{ km}$'] },
        { q: 'পৃথিবীর ভূত্বকে সবচেয়ে বেশি বিদ্যমান মৌল কোনটি?', a: 'অক্সিজেন ($46\\%$)', d: ['সিলিকন ($27\\%$)', 'আয়রন', 'অ্যালুমিনিয়াম'] },
        { q: 'অশ্মমণ্ডলের গভীরতা কত কিলোমিটার?', a: '$80\\text{–}100\\text{ km}$', d: ['$70\\text{–}80\\text{ km}$', '$800\\text{–}1000\\text{ km}$', '$2885\\text{ km}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 6, 'p2c1-t32-p7', 'বায়ুমণ্ডলের ভর, ৯৯% পরিসর ও ভূ-উপাদান', stage,
        item.q, item.a, item.d,
        'ভর $5.0\\times 10^{18}\\text{ kg}$, $99\\%$ বায়ু $30\\text{ km}$-এ, ভূত্বকে $O > Si$',
        `তথ্যসূত্র অনুযায়ী সঠিক মান ${item.a}।`,
        ['ভরের একক $\\text{kg}$ আর $\\text{ton}$ আলাদা করে খেয়াল রাখো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t32-p8',
    label: 'ঘূর্ণিঝড়, STP/SATP ও নবায়নযোগ্য জ্বালানি',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'সাইক্লোন তৈরি হতে সাগরের পানির সর্বনিম্ন তাপমাত্রা ও বায়ুর চাপ কীরূপ হতে হয়?', a: '$27^\\circ\\text{C}$ ও নিম্নচাপ', d: ['$25^\\circ\\text{C}$ ও উচ্চচাপ', '$30^\\circ\\text{C}$ ও স্থিরচাপ', '$20^\\circ\\text{C}$ ও নিম্নচাপ'] },
        { q: 'নিচের কোনটি STP-এর সঠিক শর্ত?', a: '$0^\\circ\\text{C}$ ও $76\\text{ cmHg}$', d: ['$0^\\circ\\text{C}$ ও $760\\text{ cmHg}$', '$25^\\circ\\text{C}$ ও $76\\text{ cmHg}$', '$0\\text{ K}$ ও $76\\text{ cmHg}$'] },
        { q: 'নিচের কোনটি নবায়নযোগ্য জ্বালানি?', a: 'মিথানল (বায়োমাস)', d: ['কয়লা', 'অপরিশোধিত তেল', 'প্রাকৃতিক গ্যাস'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        32, 7, 'p2c1-t32-p8', 'ঘূর্ণিঝড়, STP/SATP ও নবায়নযোগ্য জ্বালানি', stage,
        item.q, item.a, item.d,
        'সাইক্লোন $\\to \\ge 27^\\circ\\text{C}$ নিম্নচাপ; STP $= 0^\\circ\\text{C}, 76\\text{ cmHg}$',
        `সঠিক উত্তর ${item.a}।`,
        ['$760\\text{ mmHg} = 76\\text{ cmHg} = 1\\text{ atm}$'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 33 SMART: বয়েল, চার্লস, গে-লুসাক, অ্যাভোগাড্রো সূত্র ও লেখচিত্র (8 Patterns)
// =========================================================================
const T33_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t33-p1',
    label: 'বয়েলের সূত্র (চূড়ান্ত আয়তন V2)',
    generate: (stage, rng = Math.random) => {
      const p1 = pick([1, 2, 3], rng);
      const k = pick([2, 3, 4, 5], rng);
      const p2 = p1 * k;
      const v2 = pick([0.6, 0.8, 1.1, 1.5, 2.0], rng);
      const v1 = Number((v2 * k).toFixed(2));
      const ans = `$${fmt(v2, 2)}\\text{ L}$`;
      return makeQ(
        33, 0, 'p2c1-t33-p1', 'বয়েলের সূত্র (চূড়ান্ত আয়তন V2)', stage,
        `স্থির তাপমাত্রায় ও $${p1}\\text{ atm}$ চাপে নির্দিষ্ট ভরের গ্যাসের আয়তন $${fmt(v1, 2)}\\text{ L}$। চাপ বাড়িয়ে $${p2}\\text{ atm}$ করলে আয়তন কত হবে?`,
        ans,
        [`$${fmt(v1 * k, 2)}\\text{ L}$`, `$${fmt(v2 + 1, 2)}\\text{ L}$`, `$${fmt(v2 * 2, 2)}\\text{ L}$`],
        '$P_1V_1 = P_2V_2 \\Rightarrow V_2 = \\frac{P_1V_1}{P_2}$',
        `$V_2 = \\frac{${p1} \\times ${fmt(v1, 2)}}{${p2}} = ${fmt(v2, 2)}\\text{ L}$।`,
        [`চাপ $${k}$ গুণ বাড়ায় আয়তন $\\frac{1}{${k}}$ গুণ হয়ে $${fmt(v2, 2)}\\text{ L}$ হবে`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p2',
    label: 'চাপ বৃদ্ধি (ΔP = P2 − P1) ট্র্যাপ',
    generate: (stage, rng = Math.random) => {
      const p1 = pick([1, 2], rng);
      const ratio = pick([2, 3, 4, 5], rng);
      const v2 = pick([0.5, 0.8, 1.0, 2.0], rng);
      const v1 = Number((v2 * ratio).toFixed(2));
      const p2 = p1 * ratio;
      const dp = p2 - p1;
      const ans = `$${dp}\\text{ atm}$`;
      return makeQ(
        33, 1, 'p2c1-t33-p2', 'চাপ বৃদ্ধি (ΔP = P2 − P1) ট্র্যাপ', stage,
        `স্থির তাপমাত্রায় ও $${p1}\\text{ atm}$ চাপে $${fmt(v1, 1)}\\text{ L}$ গ্যাসকে সংকুচিত করে $${fmt(v2, 1)}\\text{ L}$ করতে চাপ কতটুকু বাড়াতে হবে ($\\Delta P$)?`,
        ans,
        [`$${p2}\\text{ atm}$`, `$${dp + p1 + 1}\\text{ atm}$`, `$${fmt(p1 / ratio, 2)}\\text{ atm}$`],
        '$P_2 = \\frac{P_1V_1}{V_2},\\ \\Delta P = P_2 - P_1$',
        `$P_2 = ${p2}\\text{ atm}$; সুতরাং চাপ বৃদ্ধি $\\Delta P = ${p2} - ${p1} = ${dp}\\text{ atm}$।`,
        [`চূড়ান্ত চাপ $P_2 = ${p1} \\times ${ratio} = ${p2}\\text{ atm}$`, `বৃদ্ধি $\\Delta P = ${p2} - ${p1} = ${dp}\\text{ atm}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p3',
    label: 'চার্লসের সূত্র (তাপমাত্রা থেকে V2)',
    generate: (stage, rng = Math.random) => {
      const v1 = pick([300, 600], rng);
      const t2C = pick([7, 17, 47, 57], rng);
      const t2K = t2C + 273;
      const v2 = (v1 * t2K) / 300;
      const ans = `$${fmt(v2, 0)}\\text{ mL}$`;
      return makeQ(
        33, 2, 'p2c1-t33-p3', 'চার্লসের সূত্র (তাপমাত্রা থেকে V2)', stage,
        `স্থির চাপে $27^\\circ\\text{C}$ তাপমাত্রায় $${v1}\\text{ mL}$ গ্যাসকে $${t2C}^\\circ\\text{C}$ তাপমাত্রায় আনলে আয়তন কত হবে?`,
        ans,
        [`$${fmt((v1 * t2C) / 27, 0)}\\text{ mL}$`, `$${fmt(v2 + 40, 0)}\\text{ mL}$`, `$${fmt(v2 - 30, 0)}\\text{ mL}$`],
        '$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$',
        `$T_1 = 300\\text{ K},\\ T_2 = ${t2K}\\text{ K} \\Rightarrow V_2 = ${v1} \\times \\frac{${t2K}}{300} = ${fmt(v2, 0)}\\text{ mL}$।`,
        ['তাপমাত্রা অবশ্যই কেলভিনে নিতে হবে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p4',
    label: 'সিলিন্ডার থেকে নির্গত গ্যাস (ΔV)',
    generate: (stage, rng = Math.random) => {
      const v1 = pick([5, 6, 10], rng);
      const dT = pick([3, 6, 9, 15], rng);
      const t2C = 27 + dT;
      const dv = (v1 * dT) / 300;
      const ans = `$${fmt(dv, 2)}\\text{ L}$`;
      return makeQ(
        33, 3, 'p2c1-t33-p4', 'সিলিন্ডার থেকে নির্গত গ্যাস (ΔV)', stage,
        `$27^\\circ\\text{C}$ তাপমাত্রায় একটি গ্যাস সিলিন্ডারে $${v1}.0\\text{ L}$ গ্যাস আছে। স্থির চাপে তাপমাত্রা $${t2C}^\\circ\\text{C}$ করলে সিলিন্ডার থেকে কত আয়তন গ্যাস বের হয়ে যাবে?`,
        ans,
        [`$${fmt(v1 + dv, 2)}\\text{ L}$`, `$${fmt(dv * 2, 2)}\\text{ L}$`, `$${fmt(dv / 2, 3)}\\text{ L}$`],
        '$\\Delta V = V_2 - V_1 = V_1 \\frac{\\Delta T}{T_1}$',
        `$\\Delta V = ${v1} \\times \\frac{${dT}}{300} = ${fmt(dv, 2)}\\text{ L}$।`,
        [`$V_2 = ${fmt(v1 + dv, 2)}\\text{ L}$`, `নির্গত আয়তন $= V_2 - V_1 = ${fmt(dv, 2)}\\text{ L}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p5',
    label: 'গে-লুসাক সিলিন্ডার বিস্ফোরণ তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const p1 = pick([100, 125, 150], rng);
      const factor = pick([2, 3], rng);
      const p2 = p1 * factor;
      const t2K = 300 * factor;
      const t2C = t2K - 273;
      const ans = `$${t2C}^\\circ\\text{C}$`;
      return makeQ(
        33, 4, 'p2c1-t33-p5', 'গে-লুসাক সিলিন্ডার বিস্ফোরণ তাপমাত্রা', stage,
        `একটি সিলিন্ডার সর্বোচ্চ $${p2}\\text{ atm}$ চাপ সহ্য করতে পারে। $27^\\circ\\text{C}$-এ $${p1}\\text{ atm}$ চাপে গ্যাস পূর্ণ করলে কত তাপমাত্রায় এটি বিস্ফোরিত হবে?`,
        ans,
        [`$${t2C}\\text{ K}$`, `$${t2K}^\\circ\\text{C}$`, `$${t2C - 50}^\\circ\\text{C}$`],
        '$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$',
        `$T_2 = 300 \\times \\frac{${p2}}{${p1}} = ${t2K}\\text{ K} = ${t2C}^\\circ\\text{C}$।`,
        [`$T_2(\\text{K}) = ${t2K}\\text{ K}$`, `সেলসিয়াসে $= ${t2K} - 273 = ${t2C}^\\circ\\text{C}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p6',
    label: 'অ্যাভোগাড্রো সম-আয়তন ভর নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { g1: 'N_2', m1: 28, g2: 'H_2S', m2: 34 },
        { g1: 'N_2', m1: 28, g2: 'CO_2', m2: 44 },
        { g1: 'O_2', m1: 32, g2: 'CH_4', m2: 16 },
        { g1: 'CO_2', m1: 44, g2: 'NH_3', m2: 17 },
      ];
      const p = pick(pairs, rng);
      const n = pick([1, 2, 3], rng);
      const w1 = p.m1 * n;
      const w2 = p.m2 * n;
      const ans = `$${w2}\\text{ g}$`;
      return makeQ(
        33, 5, 'p2c1-t33-p6', 'অ্যাভোগাড্রো সম-আয়তন ভর নির্ণয়', stage,
        `একই তাপমাত্রা ও চাপে কত গ্রাম $${p.g2}$-এর আয়তন $${w1}\\text{ g}\\ ${p.g1}$-এর আয়তনের সমান হবে?`,
        ans,
        [`$${w1}\\text{ g}$`, `$${p.m2}\\text{ g}$`, `$${w2 + p.m2}\\text{ g}$`],
        '$\\frac{W_1}{M_1} = \\frac{W_2}{M_2}$',
        `$n = \\frac{${w1}}{${p.m1}} = ${n}\\text{ mol} \\Rightarrow W_2 = ${n} \\times ${p.m2} = ${w2}\\text{ g}$।`,
        [`সম-আয়তন মানেই সমান মোল সংখ্যা ($${n}\\text{ mol}$)`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p7',
    label: 'STP-তে মোলার আয়তন ও অজানা গ্যাস',
    generate: (stage, rng = Math.random) => {
      const gases = [
        { name: '$O_2$', m: 32 },
        { name: '$N_2$', m: 28 },
        { name: '$CO_2$', m: 44 },
        { name: '$CH_4$', m: 16 },
      ];
      const target = pick(gases, rng);
      const v = pick([2.24, 4.48, 11.2], rng);
      const w = (target.m * v) / 22.4;
      return makeQ(
        33, 6, 'p2c1-t33-p7', 'STP-তে মোলার আয়তন ও অজানা গ্যাস', stage,
        `STP-তে $${fmt(w, 2)}\\text{ g}$ একটি গ্যাস $${fmt(v, 2)}\\text{ L}$ আয়তন দখল করলে গ্যাসটি কোনটি?`,
        target.name,
        gases.filter((g) => g.name !== target.name).map((g) => g.name),
        '$M = \\frac{W \\times 22.4}{V}$',
        `$M = \\frac{${fmt(w, 2)} \\times 22.4}{${fmt(v, 2)}} = ${target.m}\\text{ g/mol}$, যা ${target.name}।`,
        ['STP-তে $1\\text{ mol} = 22.4\\text{ L}$ থেকে $M$ বের করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t33-p8',
    label: 'গ্যাস লেখচিত্র ও R-এর একক',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'আদর্শ গ্যাসের জন্য স্থির তাপমাত্রায় $PV$ বনাম $\\frac{1}{P}$ লেখচিত্র কীরূপ হয়?', a: '$X$-অক্ষের সমান্তরাল সরলরেখা', d: ['মূলবিন্দুগামী সরলরেখা', 'অধিবৃত্ত', 'ছেদকসহ ঢালু সরলরেখা'] },
        { q: 'স্থির চাপে আদর্শ গ্যাসের $V$ বনাম $T(\\text{K})$ লেখচিত্র কীরূপ হয়?', a: 'মূলবিন্দুগামী সরলরেখা', d: ['$X$-অক্ষের সমান্তরাল সরলরেখা', 'আয়তাকার অধিবৃত্ত', 'প্যারাবোলা'] },
        { q: 'SI এককে মোলার গ্যাস ধ্রুবক $R$-এর মান কোনটি?', a: '$8.314\\text{ J K}^{-1}\\text{mol}^{-1}$', d: ['$0.0821\\text{ J K}^{-1}\\text{mol}^{-1}$', '$1.987\\text{ J K}^{-1}\\text{mol}^{-1}$', '$8.314 \\times 10^7\\text{ J K}^{-1}\\text{mol}^{-1}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        33, 7, 'p2c1-t33-p8', 'গ্যাস লেখচিত্র ও R-এর একক', stage,
        item.q, item.a, item.d,
        'বয়েল $PV = k$; চার্লস $V = kT$; SI $R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['অক্ষের রাশিগুলো মিলিয়ে লেখচিত্রের ধরন নির্ধারণ করো'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 34 SMART: সমন্বিত গ্যাস সূত্র, PV=nRT ও ঘনত্ব-আণবিক ভর (8 Patterns)
// =========================================================================
const T34_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t34-p1',
    label: 'সমন্বিত গ্যাস সূত্র (চূড়ান্ত T বা V)',
    generate: (stage, rng = Math.random) => {
      const pMul = pick([2, 3], rng);
      const vMul = pick([2, 3, 4], rng);
      const ansNum = pMul * vMul;
      const ans = `$${ansNum}T$`;
      return makeQ(
        34, 0, 'p2c1-t34-p1', 'সমন্বিত গ্যাস সূত্র (চূড়ান্ত T বা V)', stage,
        `প্রাথমিক তাপমাত্রা $T$-তে থাকা কোনো গ্যাসের চাপ $${pMul}$ গুণ এবং আয়তন $${vMul}$ গুণ করলে চূড়ান্ত তাপমাত্রা কত হবে?`,
        ans,
        [`$${pMul + vMul}T$`, `$${fmt(ansNum / 2, 1)}T$`, `$${ansNum * 2}T$`],
        '$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$',
        `$T_2 = T \\times ${pMul} \\times ${vMul} = ${ansNum}T$।`,
        ['চাপ ও আয়তনের গুণিতক পরস্পর গুণ করলেই $T_2$ পাওয়া যায়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p2',
    label: 'সমন্বিত সূত্র (তাপমাত্রা বৃদ্ধি ΔT)',
    generate: (stage, rng = Math.random) => {
      const factor = pick([2, 3, 4], rng);
      const t2 = 300 * factor;
      const dT = t2 - 300;
      const ans = `$${dT}^\\circ\\text{C}$`;
      return makeQ(
        34, 1, 'p2c1-t34-p2', 'সমন্বিত সূত্র (তাপমাত্রা বৃদ্ধি ΔT)', stage,
        `$27^\\circ\\text{C}$ তাপমাত্রার কোনো গ্যাসের $PV$-এর গুণফল $${factor}$ গুণ করতে হলে তাপমাত্রা কত ডিগ্রি সেলসিয়াস **বাড়াতে** হবে?`,
        ans,
        [`$${t2}^\\circ\\text{C}$`, `$${t2 - 273}^\\circ\\text{C}$`, `$${dT - 100}^\\circ\\text{C}$`],
        '$T_2 = kT_1,\\ \\Delta T = T_2 - T_1$',
        `$T_2 = ${factor} \\times 300 = ${t2}\\text{ K}$; সুতরাং বৃদ্ধি $\\Delta T = ${t2} - 300 = ${dT}^\\circ\\text{C}$।`,
        ['চূড়ান্ত তাপমাত্রা নয়, তাপমাত্রা বৃদ্ধি $\\Delta T$ চাওয়া হয়েছে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p3',
    label: 'নির্দিষ্ট ভরের PV = nRT রূপ',
    generate: (stage, rng = Math.random) => {
      const items = [
        { text: '$6\\text{ g}\\ He$', a: '$2PV = 3RT$', d: ['$PV = 6RT$', '$3PV = 2RT$', '$PV = 3RT$'] },
        { text: '$8\\text{ g}\\ He$', a: '$PV = 2RT$', d: ['$PV = 8RT$', '$2PV = RT$', '$PV = 4RT$'] },
        { text: '$96\\text{ g}\\ O_2$', a: '$PV = 3RT$', d: ['$PV = 6RT$', '$PV = 2RT$', '$3PV = RT$'] },
        { text: '$14\\text{ g}\\ N_2$', a: '$2PV = RT$', d: ['$PV = 2RT$', '$PV = 14RT$', '$PV = RT$'] },
      ];
      const item = pick(items, rng);
      return makeQ(
        34, 2, 'p2c1-t34-p3', 'নির্দিষ্ট ভরের PV = nRT রূপ', stage,
        `${item.text} গ্যাসের জন্য আদর্শ গ্যাস সমীকরণ কোনটি?`,
        item.a, item.d,
        '$PV = \\frac{W}{M}RT$',
        `মোল সংখ্যা $n = \\frac{W}{M}$ বসিয়ে সরলীকরণ করলে পাওয়া যায় ${item.a}।`,
        ['ভগ্নাংশ থাকলে হর দিয়ে বাম পাশে গুণ করে পূর্ণসংখ্যা করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p4',
    label: 'ঘনত্বের সাথে চাপের সম্পর্ক (PM = dRT)',
    generate: (stage, rng = Math.random) => {
      const d1 = pick([1.1, 1.2, 1.25, 1.4], rng);
      const k = pick([2, 3, 4], rng);
      const d2 = d1 * k;
      const ans = `$${fmt(d2, 2)}\\text{ g L}^{-1}$`;
      return makeQ(
        34, 3, 'p2c1-t34-p4', 'ঘনত্বের সাথে চাপের সম্পর্ক (PM = dRT)', stage,
        `স্থির তাপমাত্রায় ও $1\\text{ atm}$ চাপে একটি গ্যাসের ঘনত্ব $${fmt(d1, 2)}\\text{ g L}^{-1}$। চাপ $${k}$ গুণ করলে গ্যাসটির নতুন ঘনত্ব কত হবে?`,
        ans,
        [`$${fmt(d1 / k, 2)}\\text{ g L}^{-1}$`, `$${fmt(d1 + k, 2)}\\text{ g L}^{-1}$`, `$${fmt(d1, 2)}\\text{ g L}^{-1}$`],
        '$d = \\frac{PM}{RT} \\Rightarrow d \\propto P$',
        `স্থির তাপমাত্রায় চাপ $${k}$ গুণ হলে ঘনত্ব $${k}$ গুণ হয়: $d_2 = ${k} \\times ${fmt(d1, 2)} = ${fmt(d2, 2)}\\text{ g L}^{-1}$।`,
        ['তাপমাত্রা স্থির থাকলে ঘনত্ব চাপের সরাসরি সমানুপাতিক'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p5',
    label: 'M = WRT/PV (ক্যালকুলেটর ছাড়া হিসাব)',
    generate: (stage, rng = Math.random) => {
      const w = pick([6, 8, 12, 16], rng);
      const m = w * 3;
      const ans = `$${m}\\text{ g/mol}$`;
      return makeQ(
        34, 4, 'p2c1-t34-p5', 'M = WRT/PV (ক্যালকুলেটর ছাড়া হিসাব)', stage,
        `$27^\\circ\\text{C}$ তাপমাত্রা ও $1.0\\text{ atm}$ চাপে $8.2\\text{ L}$ আয়তনের কোনো গ্যাসের ভর $${w}.0\\text{ g}$ হলে গ্যাসটির আণবিক ভর কত? ($R = 0.082$)`,
        ans,
        [`$${w * 2}\\text{ g/mol}$`, `$${w * 4}\\text{ g/mol}$`, `$${fmt(w / 3, 1)}\\text{ g/mol}$`],
        '$M = \\frac{WRT}{PV}$',
        `$M = \\frac{${w} \\times 0.082 \\times 300}{1.0 \\times 8.2} = ${w} \\times 3 = ${m}\\text{ g/mol}$।`,
        ['$\\frac{0.082 \\times 300}{8.2} = 3$ দিয়ে সরাসরি ভরকে গুণ করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p6',
    label: 'একই ভরে সর্বোচ্চ আয়তন (V ∝ 1/M)',
    generate: (stage, rng = Math.random) => {
      const sets = [
        { a: '$NH_3$', d: ['$N_2$', '$O_2$', '$Ar$'], m: 17 },
        { a: '$CH_4$', d: ['$NH_3$', '$CO$', '$CO_2$'], m: 16 },
        { a: '$He$', d: ['$CH_4$', '$Ne$', '$O_2$'], m: 4 },
      ];
      const s = pick(sets, rng);
      return makeQ(
        34, 5, 'p2c1-t34-p6', 'একই ভরে সর্বোচ্চ আয়তন (V ∝ 1/M)', stage,
        `একই তাপমাত্রা ও চাপে নিচের কোন গ্যাসের $1.0\\text{ g}$ সবচেয়ে বেশি আয়তন দখল করে?`,
        s.a, s.d,
        '$V \\propto n = \\frac{1}{M}$',
        `অপশনগুলোর মধ্যে ${s.a}-এর আণবিক ভর ($${s.m}$) সর্বনিম্ন হওয়ায় এর মোল ও আয়তন সর্বোচ্চ।`,
        ['একই ভরে সর্বনিম্ন আণবিক ভর $\\Rightarrow$ সর্বোচ্চ মোল ও আয়তন'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p7',
    label: 'আদর্শ গ্যাস সমীকরণের সঠিক-ভুল রূপ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি আদর্শ গ্যাস সমীকরণের সাথে সামঞ্জস্যপূর্ণ **নয়**?', a: '$PM = cRT$', d: ['$P = cRT$', '$PM = \\rho RT$', '$PMV = mRT$'] },
        { q: 'সাইকেলের টায়ার হঠাৎ ফেটে গেলে ভেতরের বাতাসের প্রসারণ কোন প্রক্রিয়া?', a: 'রুদ্ধতাপীয় (Adiabatic)', d: ['সমোষ্ণ (Isothermal)', 'সমচাপীয় (Isobaric)', 'সমআয়তন (Isochoric)'] },
        { q: 'পানিতে নিচের কোন গ্যাসের ক্ষেত্রে হেনরির সূত্র সবচেয়ে ভালো প্রযোজ্য?', a: '$CO_2$', d: ['$HCl$', '$NH_3$', '$SO_3$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        34, 6, 'p2c1-t34-p7', 'আদর্শ গ্যাস সমীকরণের সঠিক-ভুল রূপ', stage,
        item.q, item.a, item.d,
        '$P = cRT$ এবং $PM = \\rho RT$',
        `সঠিক উত্তর: ${item.a}।`,
        ['ঘনমাত্রা $c = n/V$ বসালে $P = cRT$ হয়, $M$ গুণ হয় না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t34-p8',
    label: 'STP-তে নির্দিষ্ট লিটারে অণু সংখ্যা',
    generate: (stage, rng = Math.random) => {
      const v = pick([1, 2.24, 11.2], rng);
      const ratio = v / 22.4;
      const exp = ratio < 0.1 ? 22 : 23;
      const coeff = (ratio * 6.022 * (exp === 22 ? 10 : 1));
      const ans = `$${fmt(coeff, 2)} \\times 10^{${exp}}$`;
      return makeQ(
        34, 7, 'p2c1-t34-p8', 'STP-তে নির্দিষ্ট লিটারে অণু সংখ্যা', stage,
        `প্রমাণ তাপমাত্রা ও চাপে (STP) $${fmt(v, 2)}\\text{ L}$ অক্সিজেন গ্যাসে প্রায় কয়টি অণু থাকে?`,
        ans,
        [`$${fmt(coeff * 2, 2)} \\times 10^{${exp}}$`, `$${fmt(coeff / 2, 2)} \\times 10^{${exp}}$`, `$6.02 \\times 10^{23}$`],
        '$N = \\frac{V}{22.4} \\times 6.022 \\times 10^{23}$',
        `$N = \\frac{${fmt(v, 2)}}{22.4} \\times 6.022 \\times 10^{23} \\approx ${fmt(coeff, 2)} \\times 10^{${exp}}$ টি।`,
        ['STP-তে $22.4\\text{ L}$-এ অ্যাভোগাড্রো সংখ্যক অণু থাকে'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 35 SMART: ডাল্টনের আংশিক চাপ সূত্র ও মোল ভগ্নাংশ (8 Patterns)
// =========================================================================
const T35_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t35-p1',
    label: 'মোল থেকে আংশিক চাপ (Pi = Xi·P)',
    generate: (stage, rng = Math.random) => {
      const nA = pick([2, 3, 4, 7], rng);
      const nB = 10 - nA;
      const pTot = pick([10, 20, 50, 760], rng);
      const pA = (nA / 10) * pTot;
      const unit = pTot === 760 ? '\\text{ mmHg}' : '\\text{ atm}';
      const ans = `$${fmt(pA, 0)}${unit}$`;
      return makeQ(
        35, 0, 'p2c1-t35-p1', 'মোল থেকে আংশিক চাপ (Pi = Xi·P)', stage,
        `$${nA}\\text{ mol}\\ A$ ও $${nB}\\text{ mol}\\ B$ গ্যাসের মিশ্রণের মোট চাপ $${pTot}${unit}$ হলে $A$-এর আংশিক চাপ কত?`,
        ans,
        [`$${fmt(pTot - pA, 0)}${unit}$`, `$${fmt(pA / 2, 0)}${unit}$`, `$${pTot}${unit}$`],
        '$P_A = \\frac{n_A}{n_A + n_B} P_{\\text{total}}$',
        `$P_A = \\frac{${nA}}{10} \\times ${pTot} = ${fmt(pA, 0)}${unit}$।`,
        [`মোট মোল $= ${nA} + ${nB} = 10$`, `$X_A = 0.${nA}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p2',
    label: 'ভর থেকে গ্যাসের মোল ভগ্নাংশ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g1: 'CH_4', w1: 4, m1: 16, g2: 'O_2', w2: 24, m2: 32, x1: 0.25 },
        { g1: 'N_2', w1: 14, m1: 28, g2: 'O_2', w2: 16, m2: 32, x1: 0.50 },
        { g1: 'He', w1: 4, m1: 4, g2: 'N_2', w2: 28, m2: 28, x1: 0.50 },
        { g1: 'H_2', w1: 3, m1: 2, g2: 'O_2', w2: 16, m2: 32, x1: 0.75 },
      ];
      const c = pick(cases, rng);
      const ans = `$${fmt(c.x1, 2)}$`;
      return makeQ(
        35, 1, 'p2c1-t35-p2', 'ভর থেকে গ্যাসের মোল ভগ্নাংশ', stage,
        `$${c.w1}\\text{ g}\\ ${c.g1}$ এবং $${c.w2}\\text{ g}\\ ${c.g2}$ গ্যাসের মিশ্রণে $${c.g1}$-এর মোল ভগ্নাংশ কত?`,
        ans,
        [`$${fmt(1 - c.x1, 2)}$`, `$${fmt(c.x1 / 2, 2)}$`, `$${fmt(Math.min(0.95, c.x1 + 0.15), 2)}$`],
        '$X_1 = \\frac{W_1/M_1}{W_1/M_1 + W_2/M_2}$',
        `$n_1 = ${fmt(c.w1 / c.m1, 2)},\\ n_2 = ${fmt(c.w2 / c.m2, 2)} \\Rightarrow X_1 = ${fmt(c.x1, 2)}$।`,
        ['ভর নয়, আগে মোল বের করে অনুপাত নাও'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p3',
    label: 'দুই ফ্লাস্ক শূন্য ফ্লাস্কে মিশানো (Pmix)',
    generate: (stage, rng = Math.random) => {
      const p1 = pick([20, 30, 40], rng);
      const v1 = pick([200, 300], rng);
      const p2 = pick([30, 40, 50], rng);
      const v2 = pick([200, 300], rng);
      const vTot = pick([400, 500], rng);
      const pMix = (p1 * v1 + p2 * v2) / vTot;
      const ans = `$${fmt(pMix, 1)}\\text{ cmHg}$`;
      return makeQ(
        35, 2, 'p2c1-t35-p3', 'দুই ফ্লাস্ক শূন্য ফ্লাস্কে মিশানো (Pmix)', stage,
        `স্থির তাপমাত্রায় $${p1}\\text{ cmHg}$ চাপে $${v1}\\text{ cm}^3\\ H_2$ এবং $${p2}\\text{ cmHg}$ চাপে $${v2}\\text{ cm}^3\\ N_2$-কে $${vTot}\\text{ cm}^3$ শূন্য ফ্লাস্কে রাখলে মোট চাপ কত?`,
        ans,
        [`$${fmt(p1 + p2, 1)}\\text{ cmHg}$`, `$${fmt(pMix + 10, 1)}\\text{ cmHg}$`, `$${fmt(pMix / 2, 1)}\\text{ cmHg}$`],
        '$P_{\\text{mix}} = \\frac{P_1V_1 + P_2V_2}{V_{\\text{total}}}$',
        `$P_{\\text{mix}} = \\frac{${p1} \\times ${v1} + ${p2} \\times ${v2}}{${vTot}} = ${fmt(pMix, 1)}\\text{ cmHg}$।`,
        ['প্রতিটি গ্যাসের চূড়ান্ত আংশিক চাপ বের করে যোগ করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p4',
    label: 'তিন গ্যাসের মিশ্রণে নির্দিষ্ট গ্যাসের আংশিক চাপ',
    generate: (stage, rng = Math.random) => {
      const pTot = pick([0.4, 0.8, 1.2, 2.0], rng);
      const pHe = pTot * 0.5;
      const ans = `$${fmt(pHe, 2)}\\text{ atm}$`;
      return makeQ(
        35, 3, 'p2c1-t35-p4', 'তিন গ্যাসের মিশ্রণে নির্দিষ্ট গ্যাসের আংশিক চাপ', stage,
        `একটি সিলিন্ডারে $0.4\\text{ g}\\ He,\\ 1.6\\text{ g}\\ O_2$ ও $1.4\\text{ g}\\ N_2$ আছে। মিশ্রণের মোট চাপ $${fmt(pTot, 1)}\\text{ atm}$ হলে $He$-এর আংশিক চাপ কত?`,
        ans,
        [`$${fmt(pTot * 0.25, 2)}\\text{ atm}$`, `$${fmt(pTot * 0.75, 2)}\\text{ atm}$`, `$${fmt(pTot, 2)}\\text{ atm}$`],
        '$P_{He} = \\frac{n_{He}}{n_{\\text{total}}} P_{\\text{total}}$',
        `$n_{He}=0.1,\\ n_{O_2}=0.05,\\ n_{N_2}=0.05$ (মোট $0.2$); $P_{He} = 0.5 \\times ${fmt(pTot, 1)} = ${fmt(pHe, 2)}\\text{ atm}$।`,
        ['মোট মোলের অর্ধেকই হিলিয়াম ($X_{He} = 0.5$)'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p5',
    label: 'সর্বাধিক আংশিক চাপ শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: '$8\\text{ g}\\ He$', d: ['$17\\text{ g}\\ NH_3$', '$2\\text{ g}\\ H_2$', '$32\\text{ g}\\ O_2$'], n: 2 },
        { a: '$4\\text{ g}\\ H_2$', d: ['$4\\text{ g}\\ He$', '$28\\text{ g}\\ N_2$', '$44\\text{ g}\\ CO_2$'], n: 2 },
        { a: '$4\\text{ g}\\ He$', d: ['$14\\text{ g}\\ N_2$', '$16\\text{ g}\\ O_2$', '$22\\text{ g}\\ CO_2$'], n: 1 },
      ];
      const item = pick(cases, rng);
      return makeQ(
        35, 4, 'p2c1-t35-p5', 'সর্বাধিক আংশিক চাপ শনাক্তকরণ', stage,
        'সম-আয়তন পাত্রে ও একই তাপমাত্রায় নিচের কোন গ্যাসটির আংশিক চাপ সর্বাধিক হবে?',
        item.a, item.d,
        'স্থির $V, T$-তে $P_i \\propto n_i$',
        `${item.a}-এর মোল সংখ্যা ($${item.n}\\text{ mol}$) বাকি সবার চেয়ে বেশি, তাই এর আংশিক চাপ সর্বোচ্চ।`,
        ['আংশিক চাপ ভরের নয়, মোল সংখ্যার সমানুপাতিক'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p6',
    label: 'দ্রবণে দ্রব বা দ্রাবকের মোল ভগ্নাংশ',
    generate: (stage, rng = Math.random) => {
      const wUrea = pick([6, 12, 30], rng);
      const nUrea = wUrea / 60;
      const nWater = 5; // 90 g water
      const xWater = nWater / (nWater + nUrea);
      const ans = `$${fmt(xWater, 3)}$`;
      return makeQ(
        35, 5, 'p2c1-t35-p6', 'দ্রবণে দ্রব বা দ্রাবকের মোল ভগ্নাংশ', stage,
        `$${wUrea}\\text{ g}$ ইউরিয়া ($M=60$) $90\\text{ g}$ পানিতে দ্রবীভূত করলে দ্রাবক (পানি)-এর মোল ভগ্নাংশ কত?`,
        ans,
        [`$${fmt(1 - xWater, 3)}$`, `$${fmt(xWater - 0.15, 3)}$`, `$${fmt(nUrea / nWater, 3)}$`],
        '$X_{\\text{water}} = \\frac{n_{H_2O}}{n_{H_2O} + n_{\\text{urea}}}$',
        `$n_{H_2O} = 5,\\ n_{\\text{urea}} = ${fmt(nUrea, 2)} \\Rightarrow X_{H_2O} = \\frac{5}{${fmt(5 + nUrea, 2)}} \\approx ${fmt(xWater, 3)}$।`,
        ['দ্রাবক অর্থাৎ পানির মোল লবে বসাতে হবে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p7',
    label: 'মোল ভগ্নাংশের বৈশিষ্ট্য ও রাউল্টের সূত্র',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'আদর্শ তরল-তরল দ্রবণ নিচের কোন সূত্রটি মেনে চলে?', a: 'রাউল্টের সূত্র', d: ['ডাল্টনের সূত্র', 'বয়েলের সূত্র', 'গ্রাহামের সূত্র'] },
        { q: 'একটি দ্বি-উপাদান গ্যাস মিশ্রণে $X_A = 0.35$ হলে $X_B$-এর মান ও মোল ভগ্নাংশের একক কী?', a: '$0.65$ এবং এককহীন', d: ['$0.65\\text{ mol}$', '$0.35$ এবং $\\text{atm}$', '$1.35$ এবং এককহীন'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        35, 6, 'p2c1-t35-p7', 'মোল ভগ্নাংশের বৈশিষ্ট্য ও রাউল্টের সূত্র', stage,
        item.q, item.a, item.d,
        '$\\sum X_i = 1$ (এককহীন); আদর্শ দ্রবণ $\\to$ রাউল্টের সূত্র',
        `সঠিক উত্তর: ${item.a}।`,
        ['মোল ভগ্নাংশ দুটি মোলের অনুপাত বলে এর কোনো একক নেই'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t35-p8',
    label: 'দুই গ্যাসের মিশ্রণে মোট চাপ (STP-তে)',
    generate: (stage, rng = Math.random) => {
      const n1 = pick([1, 2], rng);
      const n2 = pick([0.5, 1, 1.5], rng);
      const v = 22.4;
      const pTot = n1 + n2;
      const ans = `$${fmt(pTot, 1)}\\text{ atm}$`;
      return makeQ(
        35, 7, 'p2c1-t35-p8', 'দুই গ্যাসের মিশ্রণে মোট চাপ (STP-তে)', stage,
        `$0^\\circ\\text{C}$ তাপমাত্রায় $22.4\\text{ L}$ পাত্রে $${n1}\\text{ mol}\\ H_2$ এবং $${n2}\\text{ mol}\\ N_2$ রাখলে মিশ্রণের মোট চাপ কত হবে?`,
        ans,
        [`$${fmt(pTot * 2, 1)}\\text{ atm}$`, `$${fmt(Math.abs(n1 - n2) + 0.2, 1)}\\text{ atm}$`, `$1.0\\text{ atm}$`],
        '$P = (n_1 + n_2)\\frac{RT}{V}$',
        `$0^\\circ\\text{C}$-এ $22.4\\text{ L}$ পাত্রে প্রতি $1\\text{ mol}$ গ্যাস $1\\text{ atm}$ চাপ দেয়; তাই মোট চাপ $= ${n1} + ${n2} = ${fmt(pTot, 1)}\\text{ atm}$।`,
        [`মোট মোল $= ${fmt(pTot, 1)}\\text{ mol}$`, `$V = 22.4\\text{ L},\\ T = 273\\text{ K} \\Rightarrow P = n_{\\text{total}}\\text{ atm}$`],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 36 SMART: গ্রাহামের ব্যাপন সূত্র ও বাষ্পীয় ঘনত্ব (8 Patterns)
// =========================================================================
const T36_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t36-p1',
    label: 'ব্যাপন হার k গুণ হলে ঘনত্বের অনুপাত',
    generate: (stage, rng = Math.random) => {
      const k = pick([2, 3, 4, 5, 6], rng);
      const ans = `$\\frac{1}{${k * k}}$`;
      return makeQ(
        36, 0, 'p2c1-t36-p1', 'ব্যাপন হার k গুণ হলে ঘনত্বের অনুপাত', stage,
        `যদি $A$ গ্যাসের ব্যাপন হার $B$ গ্যাসের ব্যাপন হারের $${k}$ গুণ হয়, তবে $A$ এবং $B$-এর ঘনত্বের অনুপাত ($d_A : d_B$) কত?`,
        ans,
        [`$\\frac{1}{${k}}$`, `$${k * k}$`, `$${k}$`],
        '$\\frac{r_A}{r_B} = \\sqrt{\\frac{d_B}{d_A}} \\Rightarrow \\frac{d_A}{d_B} = \\frac{1}{k^2}$',
        `$\\frac{d_A}{d_B} = \\frac{1}{${k}^2} = \\frac{1}{${k * k}}$।`,
        ['বেশি ব্যাপন হার মানেই $k^2$ গুণ কম ঘনত্ব'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p2',
    label: 'সম-ব্যাপন জোড়া শনাক্তকরণ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { a: '$N_2$ ও $CO$', d: ['$N_2$ ও $CO_2$', '$H_2$ ও $He$', '$CO$ ও $O_2$'], m: 28 },
        { a: '$CO_2$ ও $N_2O$', d: ['$CO_2$ ও $NO_2$', '$N_2O$ ও $NO_2$', '$CO$ ও $N_2O$'], m: 44 },
        { a: '$C_2H_4$ ও $N_2$', d: ['$C_2H_4$ ও $O_2$', '$C_2H_6$ ও $N_2$', '$CH_4$ ও $NH_3$'], m: 28 },
      ];
      const item = pick(qs, rng);
      return makeQ(
        36, 1, 'p2c1-t36-p2', 'সম-ব্যাপন জোড়া শনাক্তকরণ', stage,
        'নিচের কোন গ্যাসজোড়ার ব্যাপন হার পরস্পর সমান?',
        item.a, item.d,
        '$M_1 = M_2 \\Rightarrow r_1 = r_2$',
        `${item.a} উভয়ের আণবিক ভর $${item.m}\\text{ g/mol}$ হওয়ায় এদের ব্যাপন হার সমান।`,
        ['আণবিক ভর যোগ করে মিলিয়ে নাও'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p3',
    label: 'H2-এর ব্যাপন k গুণ হলে অজানা গ্যাসের M',
    generate: (stage, rng = Math.random) => {
      const k = pick([3, 4, 5, 6], rng);
      const m = 2 * k * k;
      const ans = `$${m}\\text{ g/mol}$`;
      return makeQ(
        36, 2, 'p2c1-t36-p3', 'H2-এর ব্যাপন k গুণ হলে অজানা গ্যাসের M', stage,
        `$H_2$ গ্যাসের ব্যাপন হার একটি অজানা গ্যাসের ব্যাপন হারের $${k}$ গুণ হলে অজানা গ্যাসটির আণবিক ভর কত?`,
        ans,
        [`$${2 * k}\\text{ g/mol}$`, `$${k * k}\\text{ g/mol}$`, `$${m * 2}\\text{ g/mol}$`],
        '$M_x = k^2 M_{H_2}$',
        `$M_x = ${k}^2 \\times 2 = ${m}\\text{ g/mol}$।`,
        [`$${k} = \\sqrt{M_x / 2} \\Rightarrow M_x = ${m}$`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p4',
    label: 'ব্যাপন সময় থেকে অজানা গ্যাসের M',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: 'CH_4', m1: 16, t1: 10, t2: 20, mx: 64 },
        { g: 'He', m1: 4, t1: 12, t2: 36, mx: 36 },
        { g: 'O_2', m1: 32, t1: 20, t2: 10, mx: 8 },
        { g: 'CH_4', m1: 16, t1: 15, t2: 30, mx: 64 },
      ];
      const c = pick(cases, rng);
      const ans = `$${c.mx}\\text{ g/mol}$`;
      return makeQ(
        36, 3, 'p2c1-t36-p4', 'ব্যাপন সময় থেকে অজানা গ্যাসের M', stage,
        `একই আয়তনের $${c.g}$ ($M=${c.m1}$) ও একটি অজানা গ্যাসের ব্যাপন সময় যথাক্রমে $${c.t1}\\text{ s}$ ও $${c.t2}\\text{ s}$ হলে অজানা গ্যাসের আণবিক ভর কত?`,
        ans,
        [`$${fmt((c.m1 * c.t2) / c.t1, 0)}\\text{ g/mol}$`, `$${fmt(c.mx * 2, 0)}\\text{ g/mol}$`, `$${fmt(c.mx / 2, 0)}\\text{ g/mol}$`],
        '$M_x = M_1 \\left(\\frac{t_x}{t_1}\\right)^2$',
        `$M_x = ${c.m1} \\times \\left(\\frac{${c.t2}}{${c.t1}}\\right)^2 = ${c.mx}\\text{ g/mol}$।`,
        ['সময়ের অনুপাত বর্গ করে $M_1$ দিয়ে গুণ করতে হয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p5',
    label: 'বাষ্পীয় ঘনত্ব (D = M/2)',
    generate: (stage, rng = Math.random) => {
      const gases = [
        { name: '$SO_3$', m: 80, d: 40 },
        { name: '$SO_2$', m: 64, d: 32 },
        { name: '$CO_2$', m: 44, d: 22 },
        { name: '$O_3$', m: 48, d: 24 },
      ];
      const g = pick(gases, rng);
      return makeQ(
        36, 4, 'p2c1-t36-p5', 'বাষ্পীয় ঘনত্ব (D = M/2)', stage,
        `${g.name} গ্যাসের বাষ্পীয় ঘনত্ব কত?`,
        `$${g.d}$`,
        [`$${g.m}$`, `$${g.d / 2}$`, `$${g.d + 16}$`],
        '$D = \\frac{M}{2}$',
        `${g.name}-এর আণবিক ভর $${g.m}$, তাই বাষ্পীয় ঘনত্ব $= \\frac{${g.m}}{2} = ${g.d}$।`,
        ['আণবিক ভরকে $2$ দিয়ে ভাগ করলেই বাষ্প ঘনত্ব'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p6',
    label: 'বাষ্প ঘনত্ব + ব্যাপন হার সমন্বিত ম্যাথ',
    generate: (stage, rng = Math.random) => {
      const dX = pick([2, 4, 8], rng);
      const k = pick([2, 3], rng);
      const mX = 2 * dX;
      const mY = mX * k * k;
      return makeQ(
        36, 5, 'p2c1-t36-p6', 'বাষ্প ঘনত্ব + ব্যাপন হার সমন্বিত ম্যাথ', stage,
        `গ্যাস $X$-এর ব্যাপন হার $Y$-এর $${k}$ গুণ এবং $X$-এর বাষ্পীয় ঘনত্ব $${dX}$ হলে $Y$-এর আণবিক ভর কত?`,
        `$${mY}$`,
        [`$${dX * k * k}$`, `$${mX * k}$`, `$${mY / 2}$`],
        '$M_X = 2D_X,\\ M_Y = k^2 M_X$',
        `$M_X = 2 \\times ${dX} = ${mX}$; সুতরাং $M_Y = ${k}^2 \\times ${mX} = ${mY}$।`,
        ['প্রথমে বাষ্প ঘনত্বকে দ্বিগুণ করে $M_X$ বের করতে ভুলো না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p7',
    label: 'সর্বাধিক ও সর্বনিম্ন ব্যাপন হার তুলনা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'একই শর্তে কোন গ্যাসটি ব্যাপিত হতে সবচেয়ে বেশি সময় নেবে?', a: '$SO_2$', d: ['$CO_2$', '$HCl$', '$NH_3$'] },
        { q: 'একই শর্তে কোন গ্যাসের ব্যাপন হার সবচেয়ে বেশি?', a: '$CH_4$', d: ['$NH_3$', '$N_2$', '$CO_2$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        36, 6, 'p2c1-t36-p7', 'সর্বাধিক ও সর্বনিম্ন ব্যাপন হার তুলনা', stage,
        item.q, item.a, item.d,
        '$r \\propto \\frac{1}{\\sqrt{M}},\\ t \\propto \\sqrt{M}$',
        `আণবিক ভর তুলনা করলে সঠিক উত্তর ${item.a}।`,
        ['ভারী গ্যাসে সময় বেশি, হালকা গ্যাসে হার বেশি'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t36-p8',
    label: 'গ্রাহামের সূত্রের প্রয়োগ, ভুল সম্পর্ক ও সাদা ধোঁয়া',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'গ্রাহামের ব্যাপন সূত্রের সবচেয়ে উল্লেখযোগ্য আধুনিক প্রয়োগ কোনটি?', a: 'একই মৌলের আইসোটোপ পৃথকীকরণ', d: ['গ্যাসের তরলীকরণ', 'মোলার তাপধারণ নির্ণয়', 'পানির খরতা নির্ণয়'] },
        { q: 'নিচের কোন সম্পর্কটি গ্রাহামের সূত্রের ক্ষেত্রে **সত্য নয়**?', a: '$\\frac{r_1}{r_2} = \\frac{t_1}{t_2}$', d: ['$\\frac{r_1}{r_2} = \\frac{t_2}{t_1}$', '$r_1\\sqrt{M_1} = r_2\\sqrt{M_2}$', '$\\frac{r_1}{r_2} = \\sqrt{\\frac{d_2}{d_1}}$'] },
        { q: '$NH_3$ গ্যাস কোন এসিডের সংস্পর্শে সাদা ঘন ধোঁয়া ($NH_4Cl$) উৎপন্ন করে?', a: '$HCl$', d: ['$HNO_3$', '$H_2SO_3$', '$H_3PO_4$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        36, 7, 'p2c1-t36-p8', 'গ্রাহামের সূত্রের প্রয়োগ, ভুল সম্পর্ক ও সাদা ধোঁয়া', stage,
        item.q, item.a, item.d,
        '$\\frac{r_1}{r_2} = \\frac{t_2}{t_1} = \\sqrt{\\frac{M_2}{M_1}}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['সময় ও ব্যাপন হার পরস্পর ব্যস্তানুপাতিক'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 37 SMART: গ্যাসের গতিতত্ত্ব — বেগ, গতিশক্তি ও গড় মুক্ত পথ (8 Patterns)
// =========================================================================
const T37_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t37-p1',
    label: 'RMS, গড় ও সম্ভাব্যতম বেগের সূত্র',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'গ্যাসের গড় বেগের ($\\bar{c}$) সঠিক সমীকরণ কোনটি?', a: '$\\sqrt{\\frac{8RT}{\\pi M}}$', d: ['$\\sqrt{\\frac{3RT}{M}}$', '$\\sqrt{\\frac{2RT}{M}}$', '$\\sqrt{\\frac{RT}{M}}$'] },
        { q: 'গ্যাসের বর্গমূল গড় বর্গবেগের ($C_{\\text{rms}}$) সঠিক সমীকরণ কোনটি?', a: '$\\sqrt{\\frac{3RT}{M}}$', d: ['$\\sqrt{\\frac{8RT}{\\pi M}}$', '$\\sqrt{\\frac{2RT}{M}}$', '$\\sqrt{\\frac{RT}{M}}$'] },
        { q: 'গ্যাসের সম্ভাব্যতম বেগের ($\\alpha$) সঠিক সমীকরণ কোনটি?', a: '$\\sqrt{\\frac{2RT}{M}}$', d: ['$\\sqrt{\\frac{3RT}{M}}$', '$\\sqrt{\\frac{8RT}{\\pi M}}$', '$\\sqrt{\\frac{RT}{2M}}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        37, 0, 'p2c1-t37-p1', 'RMS, গড় ও সম্ভাব্যতম বেগের সূত্র', stage,
        item.q, item.a, item.d,
        '$C_{\\text{rms}} > \\bar{c} > \\alpha$',
        `সঠিক সমীকরণ: ${item.a}।`,
        ['লবের ধ্রুবক: RMS-এ $3$, গড় বেগে $8/\\pi$, সম্ভাব্যতম বেগে $2$'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p2',
    label: 'দুই গ্যাসের RMS বেগের অনুপাত',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { g1: 'O_3', g2: 'O_2', a: '$\\sqrt{2}:\\sqrt{3}$', d: ['$\\sqrt{3}:\\sqrt{2}$', '$2:3$', '$3:2$'] },
        { g1: 'H_2', g2: 'O_2', a: '$4:1$', d: ['$1:4$', '$16:1$', '$2:1$'] },
        { g1: 'He', g2: 'CH_4', a: '$2:1$', d: ['$1:2$', '$4:1$', '$1:4$'] },
        { g1: 'SO_2', g2: 'CH_4', a: '$1:2$', d: ['$2:1$', '$1:4$', '$4:1$'] },
      ];
      const p = pick(pairs, rng);
      return makeQ(
        37, 1, 'p2c1-t37-p2', 'দুই গ্যাসের RMS বেগের অনুপাত', stage,
        `একই তাপমাত্রায় $${p.g1}$ এবং $${p.g2}$ গ্যাসের RMS বেগের অনুপাত কত?`,
        p.a, p.d,
        '$\\frac{C_1}{C_2} = \\sqrt{\\frac{M_2}{M_1}}$',
        `ভরের ব্যস্ত বর্গমূল অনুপাত নিলে পাওয়া যায় ${p.a}।`,
        ['ভারী গ্যাসের বেগ কম—তাই অনুপাত উল্টে নিতে ভুলো না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p3',
    label: 'R আকারে গ্যাসের গতিশক্তি (3/2 nRT)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: 'CO_2', w: 2, m: 44, tC: 35, rCoeff: 21 },
        { g: 'O_2', w: 16, m: 32, tC: 27, rCoeff: 225 },
        { g: 'N_2', w: 14, m: 28, tC: 27, rCoeff: 225 },
        { g: 'He', w: 4, m: 4, tC: 27, rCoeff: 450 },
      ];
      const c = pick(cases, rng);
      const ans = `$${c.rCoeff}R$`;
      return makeQ(
        37, 2, 'p2c1-t37-p3', 'R আকারে গ্যাসের গতিশক্তি (3/2 nRT)', stage,
        `$${c.tC}^\\circ\\text{C}$ তাপমাত্রায় $${c.w}\\text{ g}\\ ${c.g}$ অণুর মোট গতিশক্তি কত? ($R =$ আদর্শ গ্যাস ধ্রুবক)`,
        ans,
        [`$${fmt(c.rCoeff / 2, 1)}R$`, `$${c.rCoeff * 2}R$`, `$${fmt(c.rCoeff * 3, 0)}R$`],
        '$E_k = \\frac{3}{2} \\cdot \\frac{W}{M} \\cdot RT$',
        `$E_k = \\frac{3}{2} \\times \\frac{${c.w}}{${c.m}} \\times ${c.tC + 273}R = ${c.rCoeff}R$।`,
        [`$T = ${c.tC + 273}\\text{ K}$ বসিয়ে সরাসরি কাটাকাটি করো`],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p4',
    label: 'জুল এককে গতিশক্তি (Ek = 3/2 nRT)',
    generate: (stage, rng = Math.random) => {
      const n = pick([0.1, 0.5, 1.0, 2.0], rng);
      const ek = 1.5 * n * 8.314 * 300;
      const ans = `$${fmt(ek, 2)}\\text{ J}$`;
      return makeQ(
        37, 3, 'p2c1-t37-p4', 'জুল এককে গতিশক্তি (Ek = 3/2 nRT)', stage,
        `$27^\\circ\\text{C}$ তাপমাত্রায় $${n}\\text{ mol}$ আদর্শ গ্যাসের গতিশক্তি কত জুল?`,
        ans,
        [`$${fmt(ek / 2, 2)}\\text{ J}$`, `$${fmt(ek * 2, 2)}\\text{ J}$`, `$${fmt(ek, 2)}\\text{ kJ}$`],
        '$E_k = \\frac{3}{2}nRT$',
        `$E_k = 1.5 \\times ${n} \\times 8.314 \\times 300 = ${fmt(ek, 2)}\\text{ J}$।`,
        ['$R = 8.314$ বসালে উত্তর সর্বদা জুল ($\\text{J}$) এককে আসে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p5',
    label: 'নির্দিষ্ট সংখ্যক অণু/পরমাণুর গতিশক্তি (3/2 NkT)',
    generate: (stage, rng = Math.random) => {
      const N = pick([1, 2, 3, 4], rng);
      const val = 1.5 * N * 1.38 * 3; // in 10^-21 J
      const ans = `$${fmt(val, 2)} \\times 10^{-21}\\text{ J}$`;
      return makeQ(
        37, 4, 'p2c1-t37-p5', 'নির্দিষ্ট সংখ্যক অণু/পরমাণুর গতিশক্তি (3/2 NkT)', stage,
        `$27^\\circ\\text{C}$ তাপমাত্রায় $${N}$টি অক্সিজেন পরমাণুর মোট গতিশক্তি কত? ($k = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$)`,
        ans,
        [`$${fmt(val / 2, 2)} \\times 10^{-21}\\text{ J}$`, `$${fmt(val * 2, 2)} \\times 10^{-21}\\text{ J}$`, `$${fmt(val, 2)} \\times 10^{-23}\\text{ J}$`],
        '$E_k = \\frac{3}{2}NkT$',
        `$E_k = \\frac{3}{2} \\times ${N} \\times 1.38 \\times 10^{-23} \\times 300 = ${fmt(val, 2)} \\times 10^{-21}\\text{ J}$।`,
        ['১টি কণার $27^\\circ\\text{C}$-এ গতিশক্তি $6.21 \\times 10^{-21}\\text{ J}$'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p6',
    label: 'তাপমাত্রা পরিবর্তনে Ek ও Crms তুলনা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'একটি আদর্শ গ্যাসের পরম তাপমাত্রা $T$ থেকে $2T$ করলে কোন রাশিটি ঠিক দ্বিগুণ হবে?', a: 'অণুগুলোর গড় গতিশক্তি', d: ['অণুগুলোর RMS বেগ', 'অণুগুলোর গড় বেগ', 'অণুগুলোর ভর'] },
        { q: 'কোনো গ্যাসের RMS বেগ দ্বিগুণ করতে হলে পরম তাপমাত্রা কত গুণ করতে হবে?', a: '$4$ গুণ', d: ['$2$ গুণ', '$\\sqrt{2}$ গুণ', '$8$ গুণ'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        37, 5, 'p2c1-t37-p6', 'তাপমাত্রা পরিবর্তনে Ek ও Crms তুলনা', stage,
        item.q, item.a, item.d,
        '$E_k \\propto T$, কিন্তু $C_{\\text{rms}} \\propto \\sqrt{T}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['বেগ দ্বিগুণ করতে তাপমাত্রা $2^2 = 4$ গুণ করতে হয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p7',
    label: 'স্ট্যান্ডার্ড RMS মান ও ক্রম',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'স্থির তাপমাত্রায় RMS বেগের সঠিক ক্রম কোনটি?', a: '$H_2 > N_2 > CO_2$', d: ['$CO_2 > N_2 > H_2$', '$N_2 > H_2 > CO_2$', '$CO_2 > H_2 > N_2$'] },
        { q: 'স্বাভাবিক তাপমাত্রা ও চাপে ($0^\\circ\\text{C}$) অক্সিজেন অণুর RMS বেগ কত?', a: '$461\\text{ m s}^{-1}$', d: ['$517\\text{ m s}^{-1}$', '$361\\text{ m s}^{-1}$', '$261\\text{ m s}^{-1}$'] },
        { q: '$27^\\circ\\text{C}$ তাপমাত্রায় নাইট্রোজেন অণুর RMS বেগ কত?', a: '$517\\text{ m s}^{-1}$', d: ['$461\\text{ m s}^{-1}$', '$155\\text{ m s}^{-1}$', '$49\\text{ m s}^{-1}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        37, 6, 'p2c1-t37-p7', 'স্ট্যান্ডার্ড RMS মান ও ক্রম', stage,
        item.q, item.a, item.d,
        '$C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$',
        `সঠিক মান/ক্রম: ${item.a}।`,
        ['$0^\\circ\\text{C}$-এ $O_2 = 461$, $27^\\circ\\text{C}$-এ $O_2 = 483.6$ এবং $N_2 = 517\\text{ m/s}$'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t37-p8',
    label: 'বোল্টজম্যান ধ্রুবক ও গড় মুক্ত পথ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'SI এককে বোল্টজম্যান ধ্রুবকের মান ও একক কোনটি?', a: '$1.38 \\times 10^{-23}\\text{ J K}^{-1}$', d: ['$6.023 \\times 10^{-23}\\text{ J K}^{-1}$', '$1.38 \\times 10^{-23}\\text{ J s}$', '$8.314\\text{ J K}^{-1}$'] },
        { q: 'অণুর গড় মুক্ত পথ ($\\lambda$) গ্যাসের চাপের সাথে কীভাবে সম্পর্কিত?', a: 'ব্যস্তানুপাতিক ($\\lambda \\propto 1/P$)', d: ['সমানুপাতিক', 'বর্গের ব্যস্তানুপাতিক', 'চাপের ওপর নির্ভরশীল নয়'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        37, 7, 'p2c1-t37-p8', 'বোল্টজম্যান ধ্রুবক ও গড় মুক্ত পথ', stage,
        item.q, item.a, item.d,
        '$k = R/N_A = 1.38\\times 10^{-23}\\text{ J K}^{-1};\\ \\lambda \\propto 1/P$',
        `সঠিক উত্তর: ${item.a}।`,
        ['চাপ বাড়লে অণু ঘন হয় ও ধাক্কা বাড়ে, তাই গড় মুক্ত পথ কমে'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 38 SMART: বাস্তব গ্যাস, ভ্যান ডার ওয়ালস ও তরলীকরণ (8 Patterns)
// =========================================================================
const T38_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t38-p1',
    label: 'আদর্শ আচরণ বনাম সর্বাধিক বিচ্যুতি শর্ত',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'কোন শর্তে বাস্তব গ্যাস আদর্শ গ্যাসের মতো আচরণ করে?', a: 'উচ্চ তাপমাত্রা ও নিম্ন চাপ', d: ['নিম্ন তাপমাত্রা ও উচ্চ চাপ', 'উচ্চ তাপমাত্রা ও উচ্চ চাপ', 'নিম্ন তাপমাত্রা ও নিম্ন চাপ'] },
        { q: 'কোন শর্তে বাস্তব গ্যাস আদর্শ আচরণ থেকে সর্বাধিক বিচ্যুত হয়?', a: 'নিম্ন তাপমাত্রা ও উচ্চ চাপ', d: ['উচ্চ তাপমাত্রা ও নিম্ন চাপ', 'উচ্চ তাপমাত্রা ও উচ্চ চাপ', 'নিম্ন তাপমাত্রা ও নিম্ন চাপ'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 0, 'p2c1-t38-p1', 'আদর্শ আচরণ বনাম সর্বাধিক বিচ্যুতি শর্ত', stage,
        item.q, item.a, item.d,
        'আদর্শ: উচ্চ $T$, নিম্ন $P$; সর্বাধিক বিচ্যুতি: নিম্ন $T$, উচ্চ $P$',
        `সঠিক শর্ত: ${item.a}।`,
        ['"উ-নি আদর্শ" (উচ্চ $T$, নিম্ন $P$) মনে রাখলেই দুটি শর্ত পরিষ্কার'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p2',
    label: 'বিচ্যুতির ক্রম ও পোলার গ্যাস',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'আদর্শ গ্যাস আচরণ থেকে বিচ্যুতির সঠিক ক্রম কোনটি?', a: '$NH_3 > CO_2 > N_2 > H_2$', d: ['$CO_2 > N_2 > NH_3 > H_2$', '$H_2 > N_2 > CO_2 > NH_3$', '$N_2 > H_2 > CO_2 > NH_3$'] },
        { q: 'নিম্নের কোন গ্যাসটি আদর্শ আচরণ থেকে সবচেয়ে বেশি বিচ্যুত?', a: '$HCl$', d: ['$He$', '$CH_4$', '$N_2$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 1, 'p2c1-t38-p2', 'বিচ্যুতির ক্রম ও পোলার গ্যাস', stage,
        item.q, item.a, item.d,
        'পোলার ও উচ্চ $a$-যুক্ত গ্যাসের বিচ্যুতি সর্বাধিক',
        `সঠিক উত্তর: ${item.a}।`,
        ['$NH_3$ ও $HCl$ পোলার হওয়ায় এদের আন্তঃআণবিক আকর্ষণ সর্বাধিক'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p3',
    label: 'ভ্যান ডার ওয়ালস ধ্রুবক a ও b-এর অর্থ ও একক',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'ভ্যান ডার ওয়ালস ধ্রুবক $a$-এর একক কোনটি?', a: '$\\text{atm L}^2\\text{mol}^{-2}$', d: ['$\\text{L mol}^{-1}$', '$\\text{atm mol}^{-1}$', '$\\text{atm}^2\\text{L mol}^{-1}$'] },
        { q: 'ভ্যান ডার ওয়ালস সমীকরণে ধ্রুবক $a$ কী নির্দেশ করে?', a: 'আন্তঃআণবিক আকর্ষণ বল', d: ['গ্যাসের গতিশক্তি', 'অণুর নিজস্ব আয়তন', 'আন্তঃআণবিক বিকর্ষণ'] },
        { q: 'ভ্যান ডার ওয়ালস ধ্রুবক $b$-এর একক কোনটি?', a: '$\\text{L mol}^{-1}$', d: ['$\\text{atm L}^2\\text{mol}^{-2}$', '$\\text{atm L mol}^{-1}$', '$\\text{mol L}^{-1}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 2, 'p2c1-t38-p3', 'ভ্যান ডার ওয়ালস ধ্রুবক a ও b-এর অর্থ ও একক', stage,
        item.q, item.a, item.d,
        '$(P + \\frac{n^2a}{V^2})(V - nb) = nRT$',
        `সঠিক উত্তর: ${item.a}।`,
        ['$a$-এর একক $PV^2/n^2$ থেকে এবং $b$-এর একক $V/n$ থেকে আসে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p4',
    label: 'সহজ তরলীকরণ ও সংকট তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোন গ্যাসটি সবচেয়ে সহজে তরলীকরণ করা যায়?', a: '$NH_3$', d: ['$N_2$', '$O_2$', '$CH_4$'] },
        { q: '$CO_2$ গ্যাসের সংকট (সন্ধি) তাপমাত্রা কত?', a: '$31.1^\\circ\\text{C}$', d: ['$-31.1^\\circ\\text{C}$', '$-118.8^\\circ\\text{C}$', '$118.8^\\circ\\text{C}$'] },
        { q: '$H_2$ গ্যাসের সংকট তাপমাত্রা কত?', a: '$-240^\\circ\\text{C}$', d: ['$130^\\circ\\text{C}$', '$-150^\\circ\\text{C}$', '$-31.1^\\circ\\text{C}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 3, 'p2c1-t38-p4', 'সহজ তরলীকরণ ও সংকট তাপমাত্রা', stage,
        item.q, item.a, item.d,
        '$T_c(NH_3) = 132.4^\\circ\\text{C},\\ T_c(CO_2) = 31.1^\\circ\\text{C},\\ T_c(H_2) = -240^\\circ\\text{C}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['সংকট তাপমাত্রার উপরে কেবল চাপ দিয়ে কোনো গ্যাসকে তরল করা যায় না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p5',
    label: 'শতাংশ বিচ্যুতিতে চূড়ান্ত আয়তন',
    generate: (stage, rng = Math.random) => {
      const v1 = pick([10, 20], rng);
      const pct = pick([10, 20, 25], rng);
      const vIdeal = v1 / 2;
      const vReal = vIdeal * (1 + pct / 100);
      const ans = `$${fmt(vReal, 2)}\\text{ L}$`;
      return makeQ(
        38, 4, 'p2c1-t38-p5', 'শতাংশ বিচ্যুতিতে চূড়ান্ত আয়তন', stage,
        `$500\\text{ K}$ তাপমাত্রায় $${v1}.0\\text{ L}$ গ্যাসকে $250\\text{ K}$-এ আনা হলে বিচ্যুতির কারণে আয়তন $${pct}\\%$ বৃদ্ধি পায়। চূড়ান্ত আয়তন কত?`,
        ans,
        [`$${fmt(vIdeal, 2)}\\text{ L}$`, `$${fmt(vIdeal * (1 - pct / 100), 2)}\\text{ L}$`, `$${fmt(v1 * (1 + pct / 100), 2)}\\text{ L}$`],
        '$V_{\\text{final}} = V_{\\text{ideal}} \\times (1 + \\frac{p}{100})$',
        `আদর্শ আয়তন $${fmt(vIdeal, 1)}\\text{ L}$; $${pct}\\%$ বাড়লে $${fmt(vIdeal, 1)} \\times ${fmt(1 + pct / 100, 2)} = ${fmt(vReal, 2)}\\text{ L}$।`,
        ['আগে চার্লসের সূত্র দিয়ে আদর্শ আয়তন বের করো, তারপর বিচ্যুতি যোগ করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p6',
    label: 'LPG, LNG ও CNG ক্যাসকেড',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'রান্নার কাজে ব্যবহৃত সিলিন্ডার গ্যাসের (LPG) প্রধান উপাদান কোনটি?', a: 'বিউটেন ও প্রোপেন', d: ['মিথেন', 'কেরোসিন', 'ইথেন'] },
        { q: 'প্রাকৃতিক গ্যাসকে $-160^\\circ\\text{C}$-এ তরলীকরণ করলে কী পাওয়া যায়?', a: 'LNG', d: ['CNG', 'LPG', 'NLG'] },
        { q: 'CNG স্টেশনের ক্যাসকেডের সর্বশেষ (৪র্থ) ধাপে কত $\\text{atm}$ চাপ প্রয়োগ করা হয়?', a: '$82\\text{–}220\\text{ atm}$', d: ['$28\\text{–}82\\text{ atm}$', '$7\\text{–}28\\text{ atm}$', '$220\\text{–}320\\text{ atm}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 5, 'p2c1-t38-p6', 'LPG, LNG ও CNG ক্যাসকেড', stage,
        item.q, item.a, item.d,
        'LPG $=$ বিউটেন/প্রোপেন; LNG $=$ তরল $CH_4$; CNG ৪র্থ ধাপ $82\\text{–}220\\text{ atm}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['CNG সংকুচিত গ্যাস, আর LNG তরলীকৃত প্রাকৃতিক গ্যাস'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p7',
    label: 'বাংলাদেশের প্রাকৃতিক গ্যাস ও অ্যামাগা ট্র্যাপ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'বাংলাদেশে প্রাপ্ত প্রাকৃতিক গ্যাসে মিথেনের ($CH_4$) শতকরা পরিমাণ প্রায় কত?', a: '$93.98\\text{–}99.6\\%$', d: ['$60\\text{–}70.5\\%$', '$50\\text{–}59.4\\%$', '$< 80\\%$'] },
        { q: '$H_2, O_2, CO_2$-এর মধ্যে কোনটির জন্য $PV$ বনাম $P$ লেখচিত্র $X$-অক্ষের সমান্তরাল সরলরেখা?', a: 'কোনোটিই নয় (সবই বাস্তব গ্যাস)', d: ['$H_2$', '$O_2$', '$CO_2$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 6, 'p2c1-t38-p7', 'বাংলাদেশের প্রাকৃতিক গ্যাস ও অ্যামাগা ট্র্যাপ', stage,
        item.q, item.a, item.d,
        'কেবল আদর্শ গ্যাসের $PV$ vs $P$ সরলরেখা; বাংলাদেশে $CH_4 \\approx 94\\text{–}99.6\\%$',
        `সঠিক উত্তর: ${item.a}।`,
        ['অ্যামাগা লেখচিত্রে কোনো বাস্তব গ্যাসই অনুভূমিক সরলরেখা দেয় না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t38-p8',
    label: 'আদর্শ গ্যাস ও (∂E/∂V)_T ধারণা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'আদর্শ গ্যাসের ক্ষেত্রে স্থির তাপমাত্রায় $\\left(\\frac{\\partial E}{\\partial V}\\right)_T$-এর মান কত?', a: '$0$', d: ['$1$', '$R$', '$\\infty$'] },
        { q: 'আদর্শ গ্যাসের ক্ষেত্রে নিচের কোন উক্তিটি **সত্য নয়**?', a: 'রাউল্টের সূত্র মেনে চলে', d: ['বয়েলের সূত্র মেনে চলে', 'চার্লসের সূত্র মেনে চলে', '$PV = nRT$ মেনে চলে'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        38, 7, 'p2c1-t38-p8', 'আদর্শ গ্যাস ও (∂E/∂V)_T ধারণা', stage,
        item.q, item.a, item.d,
        'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি কেবল $T$-নির্ভর $\\Rightarrow (\\partial E/\\partial V)_T = 0$',
        `সঠিক উত্তর: ${item.a}।`,
        ['আয়তন বদলালেও আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি বদলায় না'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 39 SMART: বায়ুদূষণ, গ্রিনহাউস, CFC, এসিড বৃষ্টি ও N-ফিক্সেশন (8 Patterns)
// =========================================================================
const T39_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t39-p1',
    label: 'প্রাইমারি বনাম সেকেন্ডারি বায়ুদূষক',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি প্রাইমারি বায়ুদূষক?', a: '$NO$', d: ['$SO_3$', '$N_2O_5$', '$HNO_3$'] },
        { q: 'নিচের কোনটি সেকেন্ডারি বায়ুদূষক?', a: 'PAN', d: ['$CO$', '$NO$', '$H_2S$'] },
        { q: 'নিচের কোনটি সেকেন্ডারি দূষক **নয়**?', a: '$H_2S$', d: ['$HNO_3$', '$H_2SO_4$', '$N_2O_4$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 0, 'p2c1-t39-p1', 'প্রাইমারি বনাম সেকেন্ডারি বায়ুদূষক', stage,
        item.q, item.a, item.d,
        '$1^\\circ$: $CO, NO, SO_2, H_2S$; $2^\\circ$: $SO_3, N_2O_5, HNO_3, H_2SO_4, \\text{PAN}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['উৎস থেকে সরাসরি বের হলে প্রাইমারি, বায়ুতে বিক্রিয়ায় তৈরি হলে সেকেন্ডারি'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p2',
    label: 'ফ্রেয়ন "৯০-নিয়ম" সংকেত নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const freons = [
        { name: 'ফ্রেয়ন-11 (CFC-11)', code: 11, sum: 101, a: '$CCl_3F$', d: ['$CCl_2F_2$', '$CF_3Cl$', '$C_2Cl_2F_4$'] },
        { name: 'ফ্রেয়ন-12 (CFC-12)', code: 12, sum: 102, a: '$CCl_2F_2$', d: ['$CCl_3F$', '$CF_3Cl$', '$CHClF_2$'] },
        { name: 'ফ্রেয়ন-22 (HCFC-22)', code: 22, sum: 112, a: '$CHClF_2$', d: ['$CCl_2F_2$', '$CCl_3F$', '$CH_2F_2$'] },
      ];
      const f = pick(freons, rng);
      return makeQ(
        39, 1, 'p2c1-t39-p2', 'ফ্রেয়ন "৯০-নিয়ম" সংকেত নির্ণয়', stage,
        `৯০-নিয়ম অনুযায়ী ${f.name}-এর রাসায়নিক সংকেত কোনটি?`,
        f.a, f.d,
        `$90 + ${f.code} = ${f.sum} \\Rightarrow \\text{C H F}$`,
        `$90 + ${f.code} = ${f.sum}$ থেকে কার্বন, হাইড্রোজেন ও ফ্লোরিন সংখ্যা এবং বাকি যোজ্যতায় $Cl$ বসিয়ে পাওয়া যায় ${f.a}।`,
        ['৯০ যোগ করলে তিন অঙ্কের ১মটি $C$, ২য়টি $H$, ৩য়টি $F$'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p3',
    label: 'গ্রিনহাউস গ্যাস ও অবদান',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'গ্রিনহাউস প্রভাব সৃষ্টিতে CFC-এর অবদান প্রায় কত শতাংশ?', a: '$16\\%$', d: ['$50\\%$', '$19\\%$', '$6\\%$'] },
        { q: 'গ্রিনহাউস গ্যাসগুলো কোন রশ্মি শোষণ করে বায়ুমণ্ডল উত্তপ্ত করে?', a: 'অবলোহিত (Infrared) রশ্মি', d: ['অতিবেগুনি (UV) রশ্মি', 'মাইক্রোওয়েভ', 'গামা রশ্মি'] },
        { q: 'নিচের কোন গ্যাসটি গ্রিনহাউস প্রভাবের জন্য দায়ী **নয়**?', a: 'ক্রিপ্টন ($Kr$)', d: ['$CO_2$', '$CH_4$', '$N_2O$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 2, 'p2c1-t39-p3', 'গ্রিনহাউস গ্যাস ও অবদান', stage,
        item.q, item.a, item.d,
        'IR শোষণ: $CO_2(50\\%) > CH_4(19\\%) > \\text{CFC}(16\\%) > O_3(8\\%) > N_2O(5\\%)$',
        `সঠিক উত্তর: ${item.a}।`,
        ['নিষ্ক্রিয় এক-পরমাণুক গ্যাস IR শোষণ করতে পারে না'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p4',
    label: 'ওজোন স্তর ক্ষয়কারী বনাম নয়',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি ওজোন স্তর ক্ষয়ের জন্য দায়ী **নয়**?', a: '$CO_2$', d: ['CFC-12', '$Cl^\\bullet$ ফ্রি-রেডিক্যাল', '$NO$'] },
        { q: 'CFC-এর বিকল্প HCFC যৌগের বায়ুমণ্ডলীয় আয়ুষ্কাল কত বছর?', a: '$2\\text{–}14$ বছর', d: ['$100$ বছর', '$2\\text{–}4$ বছর', '$50\\text{–}60$ বছর'] },
        { q: 'CFC-11 ($CCl_3F$) প্রধানত কোনটি তৈরিতে ব্যবহৃত হয়?', a: 'নরম ফোম', d: ['কঠিন সিমেন্ট', 'লুব্রিক্যান্ট গ্রিজ', 'গ্লু'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 3, 'p2c1-t39-p4', 'ওজোন স্তর ক্ষয়কারী বনাম নয়', stage,
        item.q, item.a, item.d,
        'ওজোন ক্ষয়: CFC, $Cl^\\bullet$, $NO$ (নয়: $CO_2, CO, SO_2$)',
        `সঠিক উত্তর: ${item.a}।`,
        ['$CO_2, CO, SO_2$ ওজোন স্তর ক্ষয়কারী (ODS) নয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p5',
    label: 'এসিড বৃষ্টির pH ও দায়ী গ্যাস',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'বৃষ্টির পানির $\\text{pH}$ কত হলে তাকে এসিড বৃষ্টি বলা হয়?', a: '$5.6$-এর কম', d: ['$5.6$-এর বেশি', '$6.5$-এর কম', '$7.0$-এর কম'] },
        { q: 'নিচের কোন গ্যাসটি এসিড বৃষ্টির সাথে সংশ্লিষ্ট **নয়**?', a: '$CO_2$', d: ['$SO_2$', '$SO_3$', '$NO_2$'] },
        { q: 'কলকারখানা অঞ্চলের এসিড বৃষ্টির পানির $\\text{pH}$ সাধারণত কত থাকে?', a: '$5.6\\text{–}3.5$', d: ['$6.5\\text{–}5.8$', '$7.0\\text{–}6.0$', '$2.0\\text{–}1.0$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 4, 'p2c1-t39-p5', 'এসিড বৃষ্টির pH ও দায়ী গ্যাস', stage,
        item.q, item.a, item.d,
        'এসিড বৃষ্টি: $\\text{pH} < 5.6$ ($SO_2, SO_3, NO_x$ দায়ী; $CO_2, CO$ নয়)',
        `সঠিক উত্তর: ${item.a}।`,
        ['স্বাভাবিক বৃষ্টির $\\text{pH}$ প্রায় $5.6$ থাকে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p6',
    label: 'নীরব ঘাতক CO, সিলিকোসিস ও ঢাকা বায়ু',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'কোন গ্যাসকে "নীরব ঘাতক" বলা হয়?', a: '$CO$', d: ['$CO_2$', '$SO_2$', '$N_2O$'] },
        { q: 'কোন পদার্থের উপস্থিতির জন্য গাড়ি থেকে নির্গত ধোঁয়া কালো হয়?', a: 'মুক্ত কার্বন ($C$)', d: ['$CO_2$', '$CO$', '$NO_2$'] },
        { q: 'ফুসফুসের ক্যান্সার ও সিলিকোসিসের জন্য দায়ী কোনটি?', a: '$SiO_2$', d: ['$CO_2$', '$MnO_2$', '$H_2S$'] },
        { q: 'প্রতি ঘনমিটার বাতাসে সিসার ($Pb$) পরিমাণ কত হলে বাতাস দূষিত ধরা হয়?', a: '$2\\ \\mu\\text{g}$', d: ['$0.02\\ \\mu\\text{g}$', '$0.01\\ \\mu\\text{g}$', '$0.04\\ \\mu\\text{g}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 5, 'p2c1-t39-p6', 'নীরব ঘাতক CO, সিলিকোসিস ও ঢাকা বায়ু', stage,
        item.q, item.a, item.d,
        'নীরব ঘাতক $CO$; কালো ধোঁয়া $C$; সিলিকোসিস $SiO_2$; বায়ুতে $Pb = 2\\ \\mu\\text{g/m}^3$',
        `সঠিক উত্তর: ${item.a}।`,
        ['$CO$ রক্তে কার্বক্সিহিমোগ্লোবিন তৈরি করে $O_2$ পরিবহন বন্ধ করে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p7',
    label: 'বজ্রপাত, হেবার ও ওসওয়াল্ড N-ফিক্সেশন',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'বজ্রপাতের সময় কত তাপমাত্রায় $N_2$ ও $O_2$ বিক্রিয়া করে $NO$ তৈরি করে?', a: '$3000^\\circ\\text{C}$', d: ['$1000^\\circ\\text{C}$', '$500^\\circ\\text{C}$', '$2000^\\circ\\text{C}$'] },
        { q: 'বজ্রবৃষ্টির ফলে মাটিতে কোন আয়নের পরিমাণ বৃদ্ধি পায়?', a: '$NO_3^-$', d: ['$Cl^-$', '$SO_4^{2-}$', '$OH^-$'] },
        { q: 'হেবার পদ্ধতিতে $N_2 + 3H_2 \\to 2NH_3$ বিক্রিয়ায় প্রধান প্রভাবক কোনটি?', a: '$Fe$ (উদ্দীপক $Al_2O_3$)', d: ['$Pt\\text{-}Rh$', '$V_2O_5$', '$TiO_2$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 6, 'p2c1-t39-p7', 'বজ্রপাত, হেবার ও ওসওয়াল্ড N-ফিক্সেশন', stage,
        item.q, item.a, item.d,
        'বজ্রপাত: $3000^\\circ\\text{C} \\to NO \\to NO_3^-$; হেবার: $Fe$',
        `সঠিক উত্তর: ${item.a}।`,
        ['ওসওয়াল্ড পদ্ধতিতে $Pt\\text{-}Rh$ প্রভাবক ব্যবহৃত হয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t39-p8',
    label: 'সংশ্লেষ গ্যাস, বায়োগ্যাস ও স্মগ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'কোন মিশ্রণটি সংশ্লেষ গ্যাস (Synthesis gas) নামে পরিচিত?', a: '$CO + 3H_2$', d: ['$CO + N_2$', '$CO_2 + N_2$', '$CO + N_2 + H_2$'] },
        { q: 'বায়োগ্যাসের প্রধান উপাদান কোনটি?', a: 'মিথেন ($CH_4$)', d: ['নাইট্রোজেন', 'হাইড্রোজেন', 'কার্বন মনোক্সাইড'] },
        { q: 'আলোক-রাসায়নিক স্মগ গঠনে নিচের কোনটি ভূমিকা রাখে **না**?', a: '$CO_2$', d: ['$NO_2$', '$O_3$', 'হাইড্রোকার্বন'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        39, 7, 'p2c1-t39-p8', 'সংশ্লেষ গ্যাস, বায়োগ্যাস ও স্মগ', stage,
        item.q, item.a, item.d,
        'সংশ্লেষ গ্যাস $= CO + 3H_2$; বায়োগ্যাস $= CH_4$',
        `সঠিক উত্তর: ${item.a}।`,
        ['বায়োগ্যাসে প্রায় $50\\text{–}70\\%$ মিথেন থাকে'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 40 SMART: অ্যাসিড-ক্ষার তত্ত্ব, অনুবন্ধী যুগল ও তীব্রতা (8 Patterns)
// =========================================================================
const T40_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t40-p1',
    label: 'লুইস এসিড শনাক্তকরণ (অষ্টক অপূর্ণ / ক্যাটায়ন)',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি লুইস এসিড?', a: '$BF_3$', d: ['$NH_3$', '$CH_3OH$', '$PH_3$'] },
        { q: 'নিচের কোনটি লুইস এসিড?', a: '$AlCl_3$', d: ['$NH_3$', '$H_2O$', '$NH_2\\text{-}NH_2$'] },
        { q: 'নিচের কোনটি লুইস এসিড **নয়**?', a: '$NH_3$', d: ['$B(OH)_3$', '$BF_3$', '$AlCl_3$'] },
        { q: 'লুইস তত্ত্ব অনুযায়ী $Fe^{3+}, Al^{3+}, H^+$ আয়নগুলো কী?', a: 'সবগুলোই লুইস এসিড', d: ['সবগুলোই লুইস ক্ষার', 'কেবল $H^+$ এসিড', 'সবগুলোই প্রশম'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 0, 'p2c1-t40-p1', 'লুইস এসিড শনাক্তকরণ (অষ্টক অপূর্ণ / ক্যাটায়ন)', stage,
        item.q, item.a, item.d,
        'লুইস এসিড $= e^-$ জোড় গ্রহীতা ($BF_3, AlCl_3, BeCl_2, B(OH)_3,$ ক্যাটায়ন)',
        `সঠিক উত্তর: ${item.a}।`,
        ['অষ্টক অপূর্ণ যৌগ এবং ধনাত্মক আয়ন ইলেকট্রন জোড় গ্রহণ করে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p2',
    label: 'লুইস ক্ষার শনাক্তকরণ (মুক্তজোড় দাতা)',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি লুইস ক্ষার?', a: '$NH_2\\text{-}NH_2$', d: ['$BF_3$', '$AlCl_3$', '$BeCl_2$'] },
        { q: 'নিচের কোনটি লুইস ক্ষার **নয়**?', a: '$AlCl_3$', d: ['$PH_3$', '$AsH_3$', '$NH_3$'] },
        { q: 'ফসফিন ($PH_3$) কোন ধরনের যৌগ?', a: 'লুইস ক্ষারক', d: ['লুইস এসিড', 'তীব্র অম্ল', 'উভধর্মী অক্সাইড'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 1, 'p2c1-t40-p2', 'লুইস ক্ষার শনাক্তকরণ (মুক্তজোড় দাতা)', stage,
        item.q, item.a, item.d,
        'লুইস ক্ষার $=$ নিঃসঙ্গ $e^-$ জোড় দাতা ($NH_3, PH_3, AsH_3, NH_2\\text{-}NH_2, H_2O$)',
        `সঠিক উত্তর: ${item.a}।`,
        ['কেন্দ্রীয় $N, P, As, O$ পরমাণুতে মুক্তজোড় থাকলে তা লুইস ক্ষার'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p3',
    label: 'আরহেনিয়াস বনাম ব্রনস্টেড-লাউরি বনাম লুইস',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'পানির অনুপস্থিতিতে কোন তত্ত্ব অম্ল ও ক্ষারকের ধর্ম ব্যাখ্যা করতে পারে না?', a: 'আরহেনিয়াস তত্ত্ব', d: ['ব্রনস্টেড-লাউরি তত্ত্ব', 'লুইস তত্ত্ব', 'ব্রনস্টেড ও লুইস উভয়ই'] },
        { q: 'কোন তত্ত্ব অনুযায়ী $BF_3$ একটি এসিড?', a: 'লুইস তত্ত্ব', d: ['আরহেনিয়াস তত্ত্ব', 'ব্রনস্টেড-লাউরি তত্ত্ব', 'ডালটন তত্ত্ব'] },
        { q: 'যে পদার্থ প্রোটন ($H^+$) দান করে তা অম্ল এবং প্রোটন গ্রহণ করে তা ক্ষার—এটি কোন তত্ত্ব?', a: 'ব্রনস্টেড-লাউরি তত্ত্ব', d: ['আরহেনিয়াস তত্ত্ব', 'লুইস তত্ত্ব', 'লাক্স-ফ্লাড তত্ত্ব'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 2, 'p2c1-t40-p3', 'আরহেনিয়াস বনাম ব্রনস্টেড-লাউরি বনাম লুইস', stage,
        item.q, item.a, item.d,
        'আরহেনিয়াস (জলীয় $H^+/OH^-$) $\\subset$ ব্রনস্টেড ($H^+$) $\\subset$ লুইস ($e^-$ জোড়)',
        `সঠিক উত্তর: ${item.a}।`,
        ['পানি না থাকলে আরহেনিয়াস অচল, কিন্তু ব্রনস্টেড ও লুইস সচল'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p4',
    label: 'অনুবন্ধী অম্ল নির্ণয় (+H⁺ রুল)',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { base: '$HCO_3^-$', a: '$H_2CO_3$', d: ['$CO_3^{2-}$', '$OH^-$', '$HCOO^-$'] },
        { base: '$OH^-$', a: '$H_2O$', d: ['$O^{2-}$', '$H_3O^+$', '$H_2O_2$'] },
        { base: '$NH_3$', a: '$NH_4^+$', d: ['$NH_2^-$', '$N_2H_4$', '$NH^{2-}$'] },
        { base: '$HSO_4^-$', a: '$H_2SO_4$', d: ['$SO_4^{2-}$', '$H_2SO_3$', '$HSO_3^-$'] },
      ];
      const p = pick(pairs, rng);
      return makeQ(
        40, 3, 'p2c1-t40-p4', 'অনুবন্ধী অম্ল নির্ণয় (+H⁺ রুল)', stage,
        `${p.base}-এর কনজুগেট অ্যাসিড (অনুবন্ধী অম্ল) কোনটি?`,
        p.a, p.d,
        'অনুবন্ধী অম্ল $=$ ক্ষার $+ H^+$',
        `${p.base} একটি প্রোটন ($H^+$) গ্রহণ করে ${p.a} গঠন করে।`,
        ['অনুবন্ধী অম্ল চাইলে একটি $H$ ও $+1$ চার্জ যোগ করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p5',
    label: 'অনুবন্ধী ক্ষার নির্ণয় (−H⁺ রুল)',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        { acid: '$HPO_4^{2-}$', a: '$PO_4^{3-}$', d: ['$H_2PO_4^-$', '$HPO_3^{2-}$', '$H_3PO_4$'] },
        { acid: '$HSO_4^-$', a: '$SO_4^{2-}$', d: ['$H_2SO_4$', '$HSO_3^-$', '$H_3O^+$'] },
        { acid: '$H_2SO_4$', a: '$HSO_4^-$', d: ['$SO_4^{2-}$', '$H_3O^+$', '$H_2SO_3$'] },
        { acid: '$HCO_3^-$', a: '$CO_3^{2-}$', d: ['$H_2CO_3$', '$OH^-$', '$CO_2$'] },
      ];
      const p = pick(pairs, rng);
      return makeQ(
        40, 4, 'p2c1-t40-p5', 'অনুবন্ধী ক্ষার নির্ণয় (−H⁺ রুল)', stage,
        `${p.acid}-এর অনুবন্ধী ক্ষারক (Conjugate base) কোনটি?`,
        p.a, p.d,
        'অনুবন্ধী ক্ষারক $=$ অম্ল $- H^+$',
        `${p.acid} একটি প্রোটন ($H^+$) দান করলে ${p.a} তৈরি হয়।`,
        ['অনুবন্ধী ক্ষার চাইলে একটি $H$ বাদ দিয়ে চার্জ $1$ কমাও'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p6',
    label: 'উভধর্মী (অ্যামফিপ্রোটিক) আয়ন বনাম OH⁻ ট্র্যাপ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'নিচের কোনটি অ্যামফিপ্রোটিক (উভধর্মী) পদার্থ **নয়**?', a: '$OH^-$', d: ['$H_2O$', '$HCO_3^-$', '$HSO_4^-$'] },
        { q: 'নিচের কোনটি প্রোটন দাতা ও গ্রহীতা উভয় হিসেবেই (অ্যামফিপ্রোটিক) কাজ করে?', a: '$HSO_4^-$', d: ['$CO_3^{2-}$', '$NH_4^+$', '$SO_4^{2-}$'] },
        { q: 'যে যৌগ প্রোটন দান ও গ্রহণ দুটোই করতে পারে তাকে কী বলে?', a: 'Amphiprotic যৌগ', d: ['Protophilic যৌগ', 'Diprotic যৌগ', 'Aprotic যৌগ'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 5, 'p2c1-t40-p6', 'উভধর্মী (অ্যামফিপ্রোটিক) আয়ন বনাম OH⁻ ট্র্যাপ', stage,
        item.q, item.a, item.d,
        'অ্যামফিপ্রোটিক: $H_2O, HCO_3^-, HSO_4^-$ (নয়: $OH^-, CO_3^{2-}$)',
        `সঠিক উত্তর: ${item.a}।`,
        ['$OH^-$ কেবল প্রোটন গ্রহণ করে ক্ষার হিসেবে কাজ করে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p7',
    label: 'অক্সোঅ্যাসিডের তীব্রতা ও অনুরণন সুস্থিতি',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: '$HClO_4$ ও $HClO_3$-এর মধ্যে $HClO_4$ বেশি তীব্র এসিড হওয়ার কারণ কী?', a: '$ClO_4^-$ আয়নের অনুরণন সুস্থিতি বেশি', d: ['$ClO_4^-$ আয়নে অনুরণন নেই', '$ClO_4^-$ আয়নের সুস্থিতি কম', '$HClO_4$-এ হাইড্রোজেন বেশি'] },
        { q: 'অ্যাসিডের তীব্রতার ক্ষেত্রে কোন সম্পর্কটি **ভুল**?', a: '$H_2SO_4 > HClO_4$', d: ['$HClO_4 > H_2SO_4$', '$H_2SO_4 > HNO_2$', '$HNO_3 > H_2SO_3$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 6, 'p2c1-t40-p7', 'অক্সোঅ্যাসিডের তীব্রতা ও অনুরণন সুস্থিতি', stage,
        item.q, item.a, item.d,
        '$HClO_4 > H_2SO_4 > HI > HBr > HCl > HNO_3 > H_2SO_3 > H_3PO_4 > HNO_2$',
        `সঠিক উত্তর: ${item.a}।`,
        ['কেন্দ্রীয় পরমাণুর জারণ মান ও অনুবন্ধী ক্ষারের অনুরণন বাড়লে তীব্রতা বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t40-p8',
    label: 'বিক্রিয়ায় অম্ল-ক্ষার ভূমিকা ও AlCl3 আর্দ্রবিশ্লেষণ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: '$(NH_4)_2CO_3 \\xrightarrow{\\Delta} 2NH_3 + CO_2 + H_2O$ বিক্রিয়ায় $CO_3^{2-}$ আয়ন কী হিসেবে কাজ করে?', a: 'ক্ষারক', d: ['অম্ল', 'জারক', 'বিজারক'] },
        { q: '$AlCl_3$-এর জলীয় দ্রবণ কোন প্রকৃতির?', a: 'অম্লধর্মী', d: ['ক্ষারধর্মী', 'নিরপেক্ষ', 'উভধর্মী'] },
        { q: '$H_2O + NH_3 \\rightleftharpoons NH_4^+ + OH^-$ বিক্রিয়ায় $H_2O$-এর ভূমিকা কী?', a: 'অম্ল (প্রোটন দাতা)', d: ['ক্ষারক', 'নিরপেক্ষ দ্রাবক', 'জারক'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        40, 7, 'p2c1-t40-p8', 'বিক্রিয়ায় অম্ল-ক্ষার ভূমিকা ও AlCl3 আর্দ্রবিশ্লেষণ', stage,
        item.q, item.a, item.d,
        '$H^+$ দাতা $=$ অম্ল, $H^+$ গ্রহীতা $=$ ক্ষার; $Al^{3+}$ আর্দ্রবিশ্লেষণে $H^+$ দেয়',
        `সঠিক উত্তর: ${item.a}।`,
        ['প্রোটন কোন দিক থেকে কোন দিকে গেল তা দেখলেই অম্ল-ক্ষার চেনা যায়'],
        rng
      );
    },
  },
];

// =========================================================================
// TYPE 41 SMART: পানির বিশুদ্ধতার মানদণ্ড — DO, BOD, COD, TDS, খরতা (8 Patterns)
// =========================================================================
const T41_SMART: readonly SmartPatternDef[] = [
  {
    id: 'p2c1-t41-p1',
    label: 'WHO বনাম বাংলাদেশ আর্সেনিক মাত্রা',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'WHO-এর মতে পানীয় জলে আর্সেনিকের সর্বোচ্চ নিরাপদ মাত্রা কত?', a: '$0.01\\text{ ppm}$', d: ['$0.05\\text{ ppm}$', '$0.10\\text{ ppm}$', '$1.0\\text{ ppm}$'] },
        { q: 'বাংলাদেশে সুপেয় পানিতে আর্সেনিকের গ্রহণযোগ্য সর্বোচ্চ মাত্রা কত?', a: '$0.05\\text{ ppm}$', d: ['$0.01\\text{ ppm}$', '$0.50\\text{ ppm}$', '$0.10\\text{ ppm}$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 0, 'p2c1-t41-p1', 'WHO বনাম বাংলাদেশ আর্সেনিক মাত্রা', stage,
        item.q, item.a, item.d,
        'WHO: $0.01\\text{ ppm}$; বাংলাদেশ: $0.05\\text{ ppm}$',
        `সঠিক মাত্রা হলো ${item.a}।`,
        ['বাংলাদেশ মানদণ্ড WHO-এর চেয়ে ৫ গুণ শিথিল'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p2',
    label: 'DO আদর্শ সীমা, মোহনা ও সারফেস ওয়াটার',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'WHO মানদণ্ডে আদর্শ পানির DO সীমা কত?', a: '$5\\text{–}6\\text{ mg L}^{-1}$', d: ['$2\\text{–}3\\text{ mg L}^{-1}$', '$8\\text{–}12\\text{ mg L}^{-1}$', '$1\\text{–}4\\text{ mg L}^{-1}$'] },
        { q: 'নদীর মোহনায় এবং সারফেস ওয়াটারে DO-এর মান যথাক্রমে কত থাকা উচিত?', a: '$> 6\\text{ mg/L}$ ও $\\ge 5\\text{ mg/L}$', d: ['$< 6\\text{ mg/L}$ ও $\\le 5\\text{ mg/L}$', '$< 3\\text{ mg/L}$ ও $\\ge 2\\text{ mg/L}$', '$2\\text{ mg/L}$ ও $3\\text{ mg/L}$'] },
        { q: 'একটি নদীর পানির DO $= 2.0\\text{ mg L}^{-1}$ হলে জলজ প্রাণীর জন্য তা কেমন?', a: 'অত্যন্ত খারাপ', d: ['অত্যন্ত ভালো', 'মোটামুটি ভালো', 'আদর্শ'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 1, 'p2c1-t41-p2', 'DO আদর্শ সীমা, মোহনা ও সারফেস ওয়াটার', stage,
        item.q, item.a, item.d,
        'DO বেশি হলে ভালো: WHO $5\\text{–}6$, সাধারণ $4\\text{–}8$, সারফেস $\\ge 5$, মোহনা $> 6$',
        `সঠিক উত্তর: ${item.a}।`,
        ['DO কমলে মাছ মারা যায় এবং ভাসমান শৈবাল বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p3',
    label: 'DO-এর ppm থেকে গ্রাম হিসাব',
    generate: (stage, rng = Math.random) => {
      const ppm = pick([4, 5, 6, 8], rng);
      const kg = pick([50, 100, 200], rng);
      const grams = (ppm * kg) / 1000;
      const ans = `$${fmt(grams, 2)}\\text{ g}$`;
      return makeQ(
        41, 2, 'p2c1-t41-p3', 'DO-এর ppm থেকে গ্রাম হিসাব', stage,
        `নমুনা পানিতে DO-এর মান $${ppm}\\text{ ppm}$ হলে প্রতি $${kg}\\text{ kg}$ পানিতে দ্রবীভূত অক্সিজেনের পরিমাণ কত গ্রাম?`,
        ans,
        [`$${fmt(grams / 10, 3)}\\text{ g}$`, `$${fmt(grams * 10, 1)}\\text{ g}$`, `$${fmt(grams / 100, 4)}\\text{ g}$`],
        '$1\\text{ ppm} = 1\\text{ mg/kg}$',
        `$${ppm}\\text{ mg/kg} \\times ${kg}\\text{ kg} = ${ppm * kg}\\text{ mg} = ${fmt(grams, 2)}\\text{ g}$।`,
        ['$\\text{mg}$ থেকে $\\text{g}$ করতে $1000$ দিয়ে ভাগ করো'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p4',
    label: 'BOD মানদণ্ড ও শ্রেণিবিভাগ',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'পানিতে BOD-এর মান $3\\text{ mg/L}$ হলে পানির অবস্থা কেমন?', a: 'মোটামুটি ভালো', d: ['খুবই ভালো', 'দূষণমাত্রা খারাপ', 'অত্যন্ত খারাপ'] },
        { q: 'WHO অনুমোদিত পানিতে BOD-এর সর্বোচ্চ মাত্রা কত?', a: '$6\\text{ mg L}^{-1}$', d: ['$10\\text{ mg L}^{-1}$', '$8\\text{ mg L}^{-1}$', '$4\\text{ mg L}^{-1}$'] },
        { q: 'শুধুমাত্র পচনশীল জৈব পদার্থ অণুজীব দ্বারা বিয়োজিত করতে প্রয়োজনীয় $O_2$-কে কী বলে?', a: 'BOD', d: ['COD', 'DO', 'TDS'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 3, 'p2c1-t41-p4', 'BOD মানদণ্ড ও শ্রেণিবিভাগ', stage,
        item.q, item.a, item.d,
        'BOD: আদর্শ $1\\text{–}4$, $3$ মোটামুটি ভালো, WHO সর্বোচ্চ $6\\text{ mg/L}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['BOD কম হলে পানি বেশি বিশুদ্ধ'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p5',
    label: 'COD মানদণ্ড ও COD > BOD সম্পর্ক',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'WHO অনুমোদিত পানিতে COD-এর সর্বোচ্চ মাত্রা কত?', a: '$10.0\\text{ mg/L}$', d: ['$6.0\\text{ mg/L}$', '$15.0\\text{ mg/L}$', '$20.0\\text{ mg/L}$'] },
        { q: 'বিশুদ্ধ পানির COD মান কত এবং BOD-এর সাথে এর সম্পর্ক কী?', a: '$4\\text{ ppm}$ এবং সর্বদা $\\text{COD} > \\text{BOD}$', d: ['$4\\text{ ppm}$ এবং $\\text{COD} < \\text{BOD}$', '$10\\text{ ppm}$ এবং $\\text{COD} = \\text{BOD}$', '$6\\text{ ppm}$ এবং $\\text{COD} < \\text{BOD}$'] },
        { q: 'নিচের কোন মানটি দূষিত পানির নির্দেশক?', a: '$\\text{COD} = 100\\text{ mg/L}$', d: ['$\\text{DO} = 6\\text{ mg/L}$', '$\\text{BOD} = 2\\text{ mg/L}$', '$\\text{pH} = 7.2$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 4, 'p2c1-t41-p5', 'COD মানদণ্ড ও COD > BOD সম্পর্ক', stage,
        item.q, item.a, item.d,
        'সর্বদা $\\text{COD} > \\text{BOD}$; বিশুদ্ধ COD $= 4\\text{ ppm}$, WHO সর্বোচ্চ $10\\text{ mg/L}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['COD জৈব ও অজৈব উভয় দূষক জারিত করে বলে এর মান BOD-এর চেয়ে বড়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p6',
    label: 'TDS, pH ও শিল্প বর্জ্যের প্রভাব',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'WHO অনুমোদিত পানীয় জলে TDS-এর সর্বোচ্চ মাত্রা এবং $\\text{pH}$ পরিসর কত?', a: '$500\\text{ ppm}$ এবং $6.5\\text{–}8.5$', d: ['$1000\\text{ ppm}$ এবং $6.5\\text{–}9.2$', '$400\\text{ ppm}$ এবং $4.5\\text{–}9.5$', '$1500\\text{ ppm}$ এবং $6.5\\text{–}8.5$'] },
        { q: 'টেক্সটাইল শিল্পের বর্জ্য নদীতে পড়লে DO, BOD ও TDS-এর কী পরিবর্তন হয়?', a: 'DO কমে; BOD ও TDS বাড়ে', d: ['DO ও BOD কমে; TDS বাড়ে', 'DO বাড়ে; BOD ও TDS কমে', 'সবগুলোই কমে'] },
        { q: 'নিচের কোনটি পানির বিশুদ্ধতা পরিমাপের মানদণ্ড **নয়**?', a: 'SDS', d: ['TDS', 'BOD', 'DO'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 5, 'p2c1-t41-p6', 'TDS, pH ও শিল্প বর্জ্যের প্রভাব', stage,
        item.q, item.a, item.d,
        'WHO: TDS $\\le 500\\text{ ppm},\\ \\text{pH } 6.5\\text{–}8.5$; দূষণে DO$\\downarrow$, BOD$\\uparrow$, TDS$\\uparrow$',
        `সঠিক উত্তর: ${item.a}।`,
        ['দূষণ বাড়লে কেবল DO কমে, বাকি সূচকগুলো বাড়ে'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p7',
    label: 'অস্থায়ী-স্থায়ী খরতা ও EDTA টাইট্রেশন',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'পানিতে অস্থায়ী খরতার জন্য কোন লবণ দায়ী এবং তা কীভাবে দূর করা যায়?', a: '$Ca/Mg(HCO_3)_2$; ফুটিয়ে', d: ['$CaCl_2$; ফুটিয়ে', '$MgSO_4$; ঠান্ডা করে', '$NaCl$; ছেঁকে'] },
        { q: 'পানির স্থায়ী খরতার জন্য কোন আয়নগুলোর ক্লোরাইড/সালফেট দায়ী?', a: '$Ca^{2+},\\ Mg^{2+},\\ Fe^{2+}$', d: ['$Na^+,\\ K^+$', '$NH_4^+,\\ K^+$', '$Na^+,\\ Cl^-$'] },
        { q: 'EDTA পদ্ধতিতে পানির খরতা নির্ণয়ের সময় দ্রবণের $\\text{pH}$ কত রাখা হয়?', a: '$10.0$', d: ['$7.0$', '$6.6$', '$5.5$'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 6, 'p2c1-t41-p7', 'অস্থায়ী-স্থায়ী খরতা ও EDTA টাইট্রেশন', stage,
        item.q, item.a, item.d,
        'অস্থায়ী $= HCO_3^-$ (ফুটিয়ে); স্থায়ী $= Cl^-/SO_4^{2-}$; EDTA $\\text{pH} = 10.0$',
        `সঠিক উত্তর: ${item.a}।`,
        ['$NH_4OH/NH_4Cl$ বাফার দিয়ে $\\text{pH} = 10.0$ স্থির রাখা হয়'],
        rng
      );
    },
  },
  {
    id: 'p2c1-t41-p8',
    label: 'ভারী ধাতু বিষক্রিয়া ও সমুদ্রের পানি',
    generate: (stage, rng = Math.random) => {
      const qs = [
        { q: 'কোন ভারী ধাতুর বিষাক্ততায় শিশুর মস্তিষ্কের বিকাশ ব্যাহত হয়ে IQ হ্রাস পায়?', a: 'লেড ($Pb$)', d: ['ক্রোমিয়াম ($Cr$)', 'জিংক ($Zn$)', 'আয়রন ($Fe$)'] },
        { q: '$Cd^{2+}$ আয়ন এনজাইম থেকে কোন আয়নকে প্রতিস্থাপন করে বিষক্রিয়া ঘটায়?', a: '$Zn^{2+}$', d: ['$Ca^{2+}$', '$Mg^{2+}$', '$K^+$'] },
        { q: 'ট্যানারি শিল্পকারখানার বর্জ্যে পানি দূষণের প্রধান ভারী ধাতু কোনটি?', a: 'ক্রোমিয়াম ($Cr$)', d: ['কপার ($Cu$)', 'সিলভার ($Ag$)', 'জিংক ($Zn$)'] },
      ];
      const item = pick(qs, rng);
      return makeQ(
        41, 7, 'p2c1-t41-p8', 'ভারী ধাতু বিষক্রিয়া ও সমুদ্রের পানি', stage,
        item.q, item.a, item.d,
        'ট্যানারি $\\to Cr$; শিশু IQ $\\to Pb$; এনজাইম $Zn^{2+}$ প্রতিস্থাপন $\\to Cd^{2+}$',
        `সঠিক উত্তর: ${item.a}।`,
        ['তিনটি ভারী ধাতুর নির্দিষ্ট উৎস ও প্রভাব ভর্তি পরীক্ষায় খুব কমন'],
        rng
      );
    },
  },
];

export const P2_CH01_ENVIRONMENTAL_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  32: T32_SMART,
  33: T33_SMART,
  34: T34_SMART,
  35: T35_SMART,
  36: T36_SMART,
  37: T37_SMART,
  38: T38_SMART,
  39: T39_SMART,
  40: T40_SMART,
  41: T41_SMART,
};
