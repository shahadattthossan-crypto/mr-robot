import type { StaticMcqSpec } from './helpers';

/**
 * Physics 2nd Paper — Chapter 1: তাপগতিবিদ্যা (Thermodynamics)
 * Verified Varsity 'A' Unit Real Past MCQs — Part B (Types 84–87)
 * ZERO Agri tags/questions.
 */

// =============================================================================
// TYPE 84: তাপ ইঞ্জিনের তাপ-কাজ (Q1/T1 = Q2/T2) ও রেফ্রিজারেটর (COP K) (16 MCQs)
// =============================================================================
export const T84_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 1,
    formulaLabel: 'রেফ্রিজারেটরের কাজ ($W = Q_2/K$)',
    sourceTag: 'KhU B 24-25',
    prompt: 'একটি রেফ্রিজারেটরের কর্মসম্পাদন সহগ $2.5$। এটি শীতল তাপাধার থেকে $500\\text{ J}$ তাপ শোষণ করলে বাইরে থেকে কৃতকাজ কত?',
    options: ['$200\\text{ J}$', '$250\\text{ J}$', '$100\\text{ J}$', '$150\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$K = \\frac{Q_2}{W} \\Rightarrow W = \\frac{Q_2}{K}$',
      whyThisValue: '$W = \\frac{500}{2.5} = 200\\text{ J}$।',
      steps: [
        '$W = \\frac{500}{2.5} = 200\\text{ J}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'রেফ্রিজারেটরের COP ($K$)',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি রেফ্রিজারেটর শীতল তাপাধার থেকে $400\\text{ J}$ তাপ গ্রহণ করে উষ্ণ তাপাধারে $800\\text{ J}$ তাপ বর্জন করে। এর কার্যসম্পাদন সহগ কত?',
    options: ['$1$', '$0.5$', '$2$', '$3$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$K = \\frac{Q_2}{Q_1 - Q_2}$',
      whyThisValue: '$K = \\frac{400}{800 - 400} = \\frac{400}{400} = 1$।',
      steps: [
        '$W = Q_1 - Q_2 = 800 - 400 = 400\\text{ J}$',
        '$K = \\frac{400}{400} = 1$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 2,
    formulaLabel: 'বদ্ধ ঘরে ফ্রিজের দরজা খোলা ফাঁদ',
    sourceTag: 'DU A 21-22',
    prompt: 'তাপীয় অন্তরক দেয়ালযুক্ত রান্নাঘরে একটি সাধারণ রেফ্রিজারেটরের দরজা খুলে চালু রাখলে রান্নাঘরের তাপমাত্রা—',
    options: ['কমবে', 'স্থির থাকবে', 'বাড়বে', 'প্রথমে বাড়বে পরে কমবে'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q_1 = Q_2 + W > Q_2$',
      whyThisValue: 'ফ্রিজ ঘর থেকে $Q_2$ শোষণ করে কম্প্রেসরের কাজ $W$ সহ আরও বেশি তাপ $Q_1 = Q_2 + W$ ঘরেই ছেড়ে দেয়, তাই তাপমাত্রা বাড়বে।',
      steps: [
        'বদ্ধ ঘরে নিট তাপ বৃদ্ধি $= Q_1 - Q_2 = W > 0$।',
        'তাই ঘরের তাপমাত্রা ক্রমশ বাড়বে।',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: 'রেফ্রিজারেটরের কৃতকাজ ($300\\text{ J}$)',
    sourceTag: 'JU A 21-22',
    prompt: 'একটি রেফ্রিজারেটরের কার্যসম্পাদন সহগ $2.5$। এটি শীতল তাপাধার হতে প্রতি চক্রে $300\\text{ J}$ তাপ গ্রহণ করলে বাইরে থেকে কৃতকাজ কত?',
    options: ['$120\\text{ J}$', '$240\\text{ J}$', '$\\frac{2.5}{300}\\text{ J}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\frac{Q_2}{K}$',
      whyThisValue: '$W = \\frac{300}{2.5} = 120\\text{ J}$।',
      steps: [
        '$W = \\frac{300}{2.5} = \\frac{600}{5} = 120\\text{ J}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: 'রেফ্রিজারেটরের COP ($450\\text{ J}, 600\\text{ J}$)',
    sourceTag: 'DB 24',
    prompt: 'একটি রেফ্রিজারেটর শীতল তাপাধার থেকে $450\\text{ J}$ গ্রহণ করে উষ্ণ তাপাধারে $600\\text{ J}$ বর্জন করে। কার্যসম্পাদন সহগ কত?',
    options: ['$1$', '$3$', '$5$', '$7$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$K = \\frac{Q_2}{Q_1 - Q_2}$',
      whyThisValue: '$K = \\frac{450}{600 - 450} = \\frac{450}{150} = 3$।',
      steps: [
        '$K = \\frac{450}{150} = 3$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 2,
    formulaLabel: 'তাপ গ্রহণ ছাড়াই কাজ (সূত্র লঙ্ঘন)',
    sourceTag: 'DU A 25-26, DU A 18-19',
    prompt: 'একটি তাপীয় ইঞ্জিন প্রতি চক্রে ধনাত্মক কাজ করে এবং তাপ হারায়, কিন্তু কোনো তাপ গ্রহণ করে না। ইঞ্জিনটি কোন সূত্র লঙ্ঘন করে?',
    options: ['তৃতীয় সূত্র', 'দ্বিতীয় সূত্র', 'প্রথম সূত্র', 'দ্বিতীয় ও প্রথম উভয়ই'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'পূর্ণ চক্রে $W = Q_{\\text{in}} - Q_{\\text{out}}$',
      whyThisValue: '$Q_{\\text{in}} = 0$ হয়েও $W > 0$ ও $Q_{\\text{out}} > 0$ হলে শূন্য থেকে শক্তি সৃষ্টি হয়—যা তাপগতিবিদ্যার ১ম সূত্রের লঙ্ঘন।',
      steps: [
        '১ম সূত্র মতে $Q_{\\text{in}} = 0 \\Rightarrow W = -Q_{\\text{out}} < 0$ হওয়া উচিত।',
        'ধনাত্মক কাজ করায় এটি সরাসরি শক্তির নিত্যতা (১ম সূত্র) লঙ্ঘন করে।',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'তাপ-তাপমাত্রা অনুপাত ($Q_2/T_2$)',
    sourceTag: 'RU C 24-25',
    prompt: 'একটি কার্নো ইঞ্জিন $400\\text{ K}$ উৎস থেকে $300\\text{ cal}$ তাপ গ্রহণ করে গ্রাহকে $225\\text{ cal}$ বর্জন করে। তাপ গ্রাহকের তাপমাত্রা কত?',
    options: ['$425\\text{ K}$', '$525\\text{ K}$', '$325\\text{ K}$', '$300\\text{ K}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{T_2}{Q_2} = \\frac{T_1}{Q_1}$',
      whyThisValue: '$T_2 = \\frac{225}{300} \\times 400 = \\frac{3}{4} \\times 400 = 300\\text{ K}$।',
      steps: [
        '$T_2 = \\frac{225}{300} \\times 400 = 300\\text{ K}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'বর্জিত তাপ নির্ণয় ($Q_2$)',
    sourceTag: 'GST A 20-21',
    prompt: 'কার্নো ইঞ্জিনের উৎস ও গ্রাহক যথাক্রমে $327^\\circ\\text{C}$ ও $127^\\circ\\text{C}$। উৎস থেকে $4500\\text{ J}$ তাপ গ্রহণ করলে বর্জিত তাপ কত?',
    options: ['$1500\\text{ J}$', '$2000\\text{ J}$', '$2500\\text{ J}$', '$3000\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{Q_2}{Q_1} = \\frac{T_2}{T_1}$',
      whyThisValue: '$\\frac{T_2}{T_1} = \\frac{400}{600} = \\frac{2}{3}$, তাই $Q_2 = \\frac{2}{3}\\times 4500 = 3000\\text{ J}$।',
      steps: [
        '$T_1 = 600\\text{ K},\\;T_2 = 400\\text{ K}$',
        '$Q_2 = \\frac{400}{600} \\times 4500 = 3000\\text{ J}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'কিলোক্যালরি $\\to$ ক্যালরি ফাঁদ',
    sourceTag: 'DU A 19-20',
    prompt: 'কার্নো ইঞ্জিন $500\\text{ K}$ ও $250\\text{ K}$-এর মধ্যে চলে। উৎস থেকে $1\\text{ kcal}$ তাপ গ্রহণ করলে গ্রাহকে বর্জিত তাপ কত?',
    options: ['$500\\text{ kcal}$', '$1000\\text{ kcal}$', '$500\\text{ cal}$', '$10\\text{ kcal}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q_2 = Q_1\\frac{T_2}{T_1}$',
      whyThisValue: '$Q_2 = 1\\text{ kcal} \\times \\frac{250}{500} = 0.5\\text{ kcal} = 500\\text{ cal}$।',
      steps: [
        '$Q_2 = 1\\text{ kcal} \\times \\frac{1}{2} = 0.5\\text{ kcal} = 500\\text{ cal}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'কাজে রূপান্তরিত তাপ ($W$)',
    sourceTag: 'RU C 22-23',
    prompt: '$27^\\circ\\text{C}$ ও $127^\\circ\\text{C}$-এর মধ্যে কার্যকর কার্নো ইঞ্জিনে $1000\\text{ J}$ তাপ সরবরাহ করলে কতটুকু তাপ কাজে রূপান্তরিত হবে?',
    options: ['$500\\text{ J}$', '$250\\text{ J}$', '$750\\text{ J}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = \\eta Q_1 = \\left(1 - \\frac{T_2}{T_1}\\right)Q_1$',
      whyThisValue: '$127^\\circ/27^\\circ$-এ দক্ষতা $25\\%$, তাই কাজ $= 25\\%$ of $1000 = 250\\text{ J}$।',
      steps: [
        '$\\eta = 1 - \\frac{300}{400} = 0.25$',
        '$W = 0.25 \\times 1000 = 250\\text{ J}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'গৃহীত তাপ $Q_1$ নির্ণয়',
    sourceTag: 'JU A 23-24',
    prompt: 'একটি কার্নো ইঞ্জিন $327^\\circ\\text{C}$ ও $27^\\circ\\text{C}$-এর মধ্যে চলে। গ্রাহকে $3000\\text{ J}$ তাপ বর্জন করলে উৎস থেকে গৃহীত তাপ $Q$ কত?',
    options: ['$1000\\text{ J}$', '$1500\\text{ J}$', '$2000\\text{ J}$', '$6000\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$Q_1 = Q_2\\frac{T_1}{T_2}$',
      whyThisValue: '$T_1 = 600\\text{ K}, T_2 = 300\\text{ K}$ হওয়ায় $Q_1 = 2Q_2 = 6000\\text{ J}$।',
      steps: [
        '$Q_1 = 3000 \\times \\frac{600}{300} = 6000\\text{ J}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'দুই সিঙ্কে তাপ বর্জন',
    sourceTag: 'RU H 17-18',
    prompt: 'কার্নো ইঞ্জিন $500\\text{ K}$ উৎস থেকে $1000\\text{ J}$ তাপ গ্রহণ করে দুটি সিঙ্কে যথাক্রমে $200\\text{ J}$ ও $50\\text{ J}$ বর্জন করে। কর্মদক্ষতা কত?',
    options: ['$75\\%$', '$80\\%$', '$95\\%$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\eta = \\left(1 - \\frac{Q_2}{Q_1}\\right)\\times 100\\%$',
      whyThisValue: 'মোট বর্জিত তাপ $Q_2 = 200 + 50 = 250\\text{ J}$, তাই $\\eta = 1 - \\frac{250}{1000} = 75\\%$।',
      steps: [
        '$Q_2 = 200 + 50 = 250\\text{ J}$',
        '$\\eta = \\left(1 - \\frac{250}{1000}\\right)\\times 100\\% = 75\\%$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 0,
    formulaLabel: 'দক্ষতা থেকে কাজ ($W = \\eta Q_1$)',
    sourceTag: 'JU A 14-15',
    prompt: 'একটি ইঞ্জিন $3000\\text{ J}$ তাপ গ্রহণ করে। ইঞ্জিনটির দক্ষতা $40\\%$ হলে কত কাজ সম্পাদিত হবে?',
    options: ['$1000\\text{ J}$', '$1500\\text{ J}$', '$1200\\text{ J}$', '$3000\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$W = \\eta Q_1$',
      whyThisValue: '$W = 0.40 \\times 3000 = 1200\\text{ J}$।',
      steps: [
        '$W = \\frac{40}{100} \\times 3000 = 1200\\text{ J}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: '$Q_1, Q_2$ থেকে দক্ষতা',
    sourceTag: 'RU H 13-14, DU A 02-03',
    prompt: 'কার্নো ইঞ্জিন $400\\text{ K}$ উৎস থেকে $836\\text{ J}$ তাপ গ্রহণ করে এবং সিঙ্কে $627\\text{ J}$ বর্জন করে। ইঞ্জিনটির দক্ষতা কত?',
    options: ['$25\\%$', '$26.8\\%$', '$28.9\\%$', '$36\\%$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\eta = \\frac{Q_1 - Q_2}{Q_1}\\times 100\\%$',
      whyThisValue: '$836 - 627 = 209$ এবং $209 \\times 4 = 836$, তাই দক্ষতা ঠিক $\\frac{1}{4} = 25\\%$।',
      steps: [
        '$W = 836 - 627 = 209\\text{ J}$',
        '$\\eta = \\frac{209}{836}\\times 100\\% = 25\\%$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 0,
    formulaLabel: 'কাজ $W$ থেকে বর্জিত তাপ $Q_2$',
    sourceTag: 'Varsity Archive',
    prompt: 'একটি কার্নো ইঞ্জিন $227^\\circ\\text{C}$ ও $127^\\circ\\text{C}$-এর মধ্যে কাজ করে। কৃতকাজ $500\\text{ J}$ হলে গ্রাহকে বর্জিত তাপ কত?',
    options: ['$2000\\text{ J}$', '$1500\\text{ J}$', '$500\\text{ J}$', '$1000\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$Q_2 = \\frac{T_2}{T_1 - T_2}W$',
      whyThisValue: '$T_1 = 500\\text{ K}, T_2 = 400\\text{ K} \\Rightarrow Q_2 = \\frac{400}{100}\\times 500 = 2000\\text{ J}$।',
      steps: [
        '$Q_2 = \\frac{400}{500 - 400} \\times 500 = 4 \\times 500 = 2000\\text{ J}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'কোনো তাপ বর্জন না করলে দক্ষতা',
    sourceTag: 'JU A 24-25',
    prompt: 'যদি কোনো তাপ ইঞ্জিন থেকে কোনো তাপ বের না করা হয় ($Q_2 = 0$), তবে ইঞ্জিনের দক্ষতা কত?',
    options: ['$0\\%$', '$30\\%$', '$10\\%$', '$100\\%$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\eta = 1 - \\frac{Q_2}{Q_1}$',
      whyThisValue: '$Q_2 = 0$ হলে $\\eta = 1 - 0 = 1$ অর্থাৎ $100\\%$ (যদিও ২য় সূত্র অনুযায়ী বাস্তবে এটি অসম্ভব)।',
      steps: [
        '$\\eta = \\left(1 - \\frac{0}{Q_1}\\right)\\times 100\\% = 100\\%$',
      ],
    },
  },
];

// =============================================================================
// TYPE 85: এনট্রপি (dS = dQ/T), দশা/তাপমাত্রা পরিবর্তন ও ২য় সূত্র (18 MCQs)
// =============================================================================
export const T85_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'এনট্রপির মাত্রা',
    sourceTag: 'CU A 25-26',
    prompt: 'এনট্রপির মাত্রিক সমীকরণ কোনটি?',
    options: [
      '$[MLT^2\\Theta^{-1}]$',
      '$[ML^2T^{-1}]$',
      '$[ML^2T^{-2}\\Theta^{-1}]$',
      '$[ML^2T^{-1}\\Theta^{-1}]$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$[S] = \\frac{[Q]}{[T]} = \\frac{[ML^2T^{-2}]}{[\\Theta]}$',
      whyThisValue: 'তাপশক্তির মাত্রা $[ML^2T^{-2}]$-কে তাপমাত্রা $[\\Theta]$ দিয়ে ভাগ করলেই এনট্রপির মাত্রা পাওয়া যায়।',
      steps: [
        '$[S] = [ML^2T^{-2}\\Theta^{-1}]$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'তাপমাত্রা পরিবর্তনে এনট্রপি',
    sourceTag: 'KhU A 25-26',
    prompt: '$5\\text{ kg}$ পানির তাপমাত্রা $10^\\circ\\text{C}$ থেকে $100^\\circ\\text{C}$-এ বৃদ্ধি করলে এনট্রপির পরিবর্তন কত হবে?',
    options: [
      '$7.599\\times 10^3\\text{ J K}^{-1}$',
      '$3.998\\times 10^3\\text{ J K}^{-1}$',
      '$5.799\\times 10^3\\text{ J K}^{-1}$',
      '$8.559\\times 10^3\\text{ J K}^{-1}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\Delta S = ms\\ln\\frac{T_2}{T_1}$',
      whyThisValue: '$5\\times 4200\\times \\ln(373/283) = 21000\\times 0.276 \\approx 5.799\\times 10^3\\text{ J K}^{-1}$।',
      steps: [
        '$T_1 = 283\\text{ K},\\;T_2 = 373\\text{ K},\\;ms = 5\\times 4200 = 21000$',
        '$\\Delta S = 21000 \\times \\ln(1.318) \\approx 5.799\\times 10^3\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: '২য় সূত্রের গাণিতিক সমীকরণ',
    sourceTag: 'BUP 25-26',
    prompt: 'নিচের কোনটি তাপগতিবিদ্যার ২য় সূত্রের সমীকরণ?',
    options: [
      '$dQ = dU + dW$',
      '$dS = \\frac{dQ}{T}$',
      '$\\eta = \\frac{T_1 - T_2}{T_1}$',
      '$\\eta = \\left(1 - \\frac{Q_2}{Q_1}\\right)\\times 100\\%$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dS = \\frac{dQ}{T}$',
      whyThisValue: 'এনট্রপির সংজ্ঞা $dS = dQ/T$-ই তাপগতিবিদ্যার ২য় সূত্রের গাণিতিক রূপ।',
      steps: [
        '$dQ = dU + dW$ ১ম সূত্র; বাকি দুটি ইঞ্জিনের দক্ষতার সূত্র।',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 0,
    formulaLabel: '১ম ও ২য় সূত্রের সমন্বিত রূপ',
    sourceTag: 'GST A 21-22',
    prompt: 'তাপগতিবিদ্যার ১ম ও ২য় সূত্রের সমন্বিত রূপ কোনটি?',
    options: ['$TdS = dU - VdP$', '$TdS = dU - PdV$', '$TdS = dU + VdP$', '$TdS = dU + PdV$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$dQ = TdS$ এবং $dQ = dU + PdV$',
      whyThisValue: 'উভয় সমীকরণে $dQ$ সমান বসালেই পাওয়া যায় $TdS = dU + PdV$।',
      steps: [
        '$dQ = dU + PdV$ এবং $dQ = TdS \\Rightarrow TdS = dU + PdV$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: 'পানির এনট্রপি বৃদ্ধি ($0^\\circ \\to 10^\\circ$)',
    sourceTag: 'GST A 24-25',
    prompt: '$3\\text{ kg}$ পানির তাপমাত্রা $0^\\circ\\text{C}$ থেকে $10^\\circ\\text{C}$ বৃদ্ধি করলে এনট্রপির পরিবর্তন কত হবে?',
    options: ['$453\\text{ J K}^{-1}$', '$101\\text{ J K}^{-1}$', '$151\\text{ J K}^{-1}$', '$602\\text{ J K}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta S = ms\\ln\\frac{T_2}{T_1}$',
      whyThisValue: '$3\\times 4200\\times \\ln(283/273) \\approx 12600\\times 0.036 = 453\\text{ J K}^{-1}$।',
      steps: [
        '$ms = 3 \\times 4200 = 12600\\text{ J K}^{-1}$',
        '$\\Delta S = 12600 \\times \\ln\\frac{283}{273} \\approx 453\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 2,
    formulaLabel: 'প্রত্যাবর্তী প্রক্রিয়ায় $\\Delta S$',
    sourceTag: 'JnU A 17-18',
    prompt: 'প্রত্যাবর্তী প্রক্রিয়ায় এনট্রপির পরিবর্তনের জন্য কোনটি সত্য?',
    options: ['$\\Delta S > 0$', '$\\Delta S < 0$', '$\\Delta S = 0$', '$\\Delta S \\ge 0$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\oint \\frac{dQ}{T} = 0$',
      whyThisValue: 'প্রত্যাবর্তী প্রক্রিয়ায় সিস্টেম ও পরিবেশের মোট এনট্রপির পরিবর্তন শূন্য থাকে।',
      steps: [
        'প্রত্যাবর্তী: $\\Delta S = 0$; অপ্রত্যাবর্তী: $\\Delta S > 0$।',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'বরফ গলনে এনট্রপি ($40\\text{ g}$)',
    sourceTag: 'RB 23',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় $40\\text{ g}$ বরফকে $0^\\circ\\text{C}$ পানিতে পরিণত করতে এনট্রপির পরিবর্তন কত?',
    options: [
      '$49.2\\text{ J K}^{-1}$',
      '$49.2\\times 10^2\\text{ J K}^{-1}$',
      '$49.2\\times 10^1\\text{ J K}^{-1}$',
      '$49.2\\times 10^3\\text{ J K}^{-1}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_f}{T}$',
      whyThisValue: '$\\frac{0.04 \\times 3.36\\times 10^5}{273} = \\frac{13440}{273} \\approx 49.2\\text{ J K}^{-1}$।',
      steps: [
        '$mL_f = 0.04 \\times 3.36\\times 10^5 = 13440\\text{ J}$',
        '$\\Delta S = \\frac{13440}{273} = 49.2\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 2,
    formulaLabel: 'এনট্রপির ভৌত তাৎপর্য',
    sourceTag: 'JU A 24-25, NSTU C 18-19, DU A 07-08',
    prompt: 'এনট্রপি সিস্টেমের কোন ধর্মের পরিমাপ প্রদান করে?',
    options: ['তাপমাত্রা', 'শৃঙ্খলা', 'অন্তঃস্থ শক্তি', 'বিশৃঙ্খলা'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'এনট্রপি = সিস্টেমের বিশৃঙ্খলার পরিমাপ',
      whyThisValue: 'অণুগুলোর এলোমেলোতা বা বিশৃঙ্খলা যত বাড়ে, এনট্রপি তত বেশি হয়।',
      steps: [
        'কঠিনে সবচেয়ে কম এবং গ্যাসে বিশৃঙ্খলা তথা এনট্রপি সবচেয়ে বেশি।',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 2,
    formulaLabel: 'সর্বনিম্ন এনট্রপির অবস্থা',
    sourceTag: 'GST A 21-22',
    prompt: 'কোন অবস্থায় বস্তুর এনট্রপি সবচেয়ে কম থাকে?',
    options: ['তরল', 'বায়বীয়', 'কঠিন', 'প্লাজমা'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$S_{\\text{কঠিন}} < S_{\\text{তরল}} < S_{\\text{গ্যাস}} < S_{\\text{প্লাজমা}}$',
      whyThisValue: 'কঠিন অবস্থায় অণুগুলো সবচেয়ে সুশৃঙ্খলভাবে বিন্যস্ত থাকে বলে এনট্রপি সর্বনিম্ন।',
      steps: [
        'সুশৃঙ্খলতা সর্বোচ্চ $\\Rightarrow$ বিশৃঙ্খলা (এনট্রপি) সর্বনিম্ন।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: '$273\\text{ g}$ বরফ কাটাকাটি হ্যাক',
    sourceTag: 'RU C 22-23',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় $273\\text{ g}$ বরফকে একই তাপমাত্রায় পানিতে পরিণত করলে এনট্রপির পরিবর্তন কত? ($L_f = 80\\text{ cal g}^{-1}$)',
    options: ['$273\\text{ cal K}^{-1}$', '$80\\text{ cal K}^{-1}$', '$3.41\\text{ cal K}^{-1}$', '$0.293\\text{ cal K}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_f}{T}$',
      whyThisValue: 'উপরে $m = 273$ আর নিচে $T = 273\\text{ K}$ সরাসরি কেটে শুধু $80\\text{ cal K}^{-1}$ থাকে!',
      steps: [
        '$\\Delta S = \\frac{273 \\times 80}{273} = 80\\text{ cal K}^{-1}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: '$373\\text{ kg}$ বাষ্প কাটাকাটি হ্যাক',
    sourceTag: 'DU A 17-18',
    prompt: '$100^\\circ\\text{C}$-এর $373\\text{ kg}$ পানিকে $100^\\circ\\text{C}$-এর বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত? ($L_v = 2.26\\times 10^6\\text{ J kg}^{-1}$)',
    options: [
      '$2.26\\times 10^6\\text{ J K}^{-1}$',
      '$842.98\\times 10^6\\text{ J K}^{-1}$',
      '$165.04\\times 10^6\\text{ J K}^{-1}$',
      '$847.01\\times 10^6\\text{ J K}^{-1}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_v}{T}$',
      whyThisValue: '$m = 373$ ও $T = 373\\text{ K}$ কেটে সরাসরি $2.26\\times 10^6\\text{ J K}^{-1}$ থাকে।',
      steps: [
        '$\\Delta S = \\frac{373 \\times 2.26\\times 10^6}{373} = 2.26\\times 10^6\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: '$273\\text{ kg}$ বরফ কাটাকাটি হ্যাক',
    sourceTag: 'DU A 16-17',
    prompt: '$0^\\circ\\text{C}$-এর $273\\text{ kg}$ বরফকে $0^\\circ\\text{C}$-এর পানিতে রূপান্তর করলে এনট্রপির পরিবর্তন কত? ($L_f = 3.36\\times 10^5\\text{ J kg}^{-1}$)',
    options: [
      '$917.28\\times 10^5\\text{ J K}^{-1}$',
      '$3.36\\times 10^5\\text{ J K}^{-1}$',
      '$273\\times 10^5\\text{ J K}^{-1}$',
      '$0\\text{ J K}^{-1}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_f}{T}$',
      whyThisValue: '$273$ ও $273$ কেটে গিয়ে সরাসরি $3.36\\times 10^5\\text{ J K}^{-1}$ পাওয়া যায়।',
      steps: [
        '$\\Delta S = \\frac{273 \\times 3.36\\times 10^5}{273} = 3.36\\times 10^5\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 2,
    formulaLabel: 'সর্বোচ্চ এনট্রপি (গ্যাস মিশ্রণ)',
    sourceTag: 'RU C 20-21',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় নিচের কোনটির এনট্রপি সবচেয়ে বেশি?',
    options: [
      '$1.0\\text{ mol }H_2O(s)$',
      '$1.0\\text{ mol }H_2O(l)$',
      '$1.0\\text{ mol }H_2O(g)$',
      '$1.0\\text{ mol }H_2(g) + 0.5\\text{ mol }O_2(g)$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'মোট গ্যাসীয় মোল সংখ্যা বেশি ($1.5\\text{ mol}$) + মিশ্রণ $\\Rightarrow$ সর্বোচ্চ এনট্রপি',
      whyThisValue: 'দুটি ভিন্ন গ্যাসের $1.5\\text{ mol}$ মিশ্রণে কণার সংখ্যা ও বিশৃঙ্খলা $1.0\\text{ mol }H_2O(g)$-এর চেয়েও বেশি।',
      steps: [
        'কঠিন < তরল < $1\\text{ mol}$ গ্যাস < $1.5\\text{ mol}$ গ্যাস মিশ্রণ।',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 1,
    formulaLabel: 'তাপমাত্রা বৃদ্ধিতে এনট্রপির চিহ্ন',
    sourceTag: 'JU A 21-22',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রার $5\\text{ kg}$ ঠান্ডা পানিকে $32^\\circ\\text{C}$-এ উন্নীত করলে এনট্রপির পরিবর্তন কেমন হবে?',
    options: ['ধনাত্মক', 'ঋণাত্মক', 'সমান থাকবে', 'উত্তর সম্ভব নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta S = ms\\ln\\frac{T_2}{T_1}$',
      whyThisValue: '$T_2 > T_1$ হওয়ায় $\\ln(T_2/T_1) > 0$, তাই এনট্রপির পরিবর্তন ধনাত্মক।',
      steps: [
        'তাপ শোষণ ও তাপমাত্রা বৃদ্ধি $\\Rightarrow \\Delta S > 0$ (ধনাত্মক)।',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 0,
    formulaLabel: '$4\\text{ kg}$ পানি বাষ্পীভবনে $\\Delta S$',
    sourceTag: 'JU A 20-21',
    prompt: '$100^\\circ\\text{C}$-এর $4\\text{ kg}$ পানিকে $100^\\circ\\text{C}$-এর বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত?',
    options: [
      '$2.42\\times 10^4\\text{ J K}^{-1}$',
      '$3.42\\times 10^4\\text{ J K}^{-1}$',
      '$4.42\\times 10^4\\text{ J K}^{-1}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_v}{T}$',
      whyThisValue: '$1\\text{ kg}$ বাষ্পে $6.06\\times 10^3\\text{ J K}^{-1}$, তাই $4\\text{ kg}$-এ $4\\times 6.06\\times 10^3 = 2.42\\times 10^4\\text{ J K}^{-1}$।',
      steps: [
        '$\\Delta S = \\frac{4 \\times 2.26\\times 10^6}{373} \\approx 2.42\\times 10^4\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 2,
    formulaLabel: 'সুপারকন্ডাক্টর বনাম সাধারণ কন্ডাক্টর',
    sourceTag: 'DU A 13-14',
    prompt: 'সুপারকন্ডাক্টর সাধারণ কন্ডাক্টরের চেয়ে বেশি সুশৃঙ্খল। এদের এনট্রপি যথাক্রমে $S_s$ ও $S_n$ হলে কোনটি সঠিক?',
    options: ['$S_s = S_n$', '$S_s > S_n$', '$S_s < S_n$', '$S_s \\ge S_n$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'বেশি সুশৃঙ্খল $\\Rightarrow$ কম বিশৃঙ্খলা $\\Rightarrow$ কম এনট্রপি',
      whyThisValue: 'সুপারকন্ডাক্টর বেশি সুশৃঙ্খল বলে এর এনট্রপি $S_s$, সাধারণ কন্ডাক্টরের $S_n$-এর চেয়ে কম।',
      steps: [
        'তাই $S_s < S_n$ সঠিক।',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 0,
    formulaLabel: '$2\\text{ kg}$ পানি বাষ্পীভবনে $\\Delta S$',
    sourceTag: 'RU H 12-13, RU H 10-11',
    prompt: '$100^\\circ\\text{C}$-এর $2\\text{ kg}$ পানিকে $100^\\circ\\text{C}$-এর বাষ্পে পরিণত করলে এনট্রপির পরিবর্তন কত?',
    options: [
      '$4.52\\times 10^4\\text{ J K}^{-1}$',
      '$1.21\\times 10^4\\text{ J K}^{-1}$',
      '$165.6\\times 10^4\\text{ J K}^{-1}$',
      '$1.13\\times 10^4\\text{ J K}^{-1}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta S = \\frac{mL_v}{T}$',
      whyThisValue: '$2 \\times 6.06\\times 10^3 = 1.21\\times 10^4\\text{ J K}^{-1}$।',
      steps: [
        '$\\Delta S = \\frac{2 \\times 2.26\\times 10^6}{373} \\approx 1.21\\times 10^4\\text{ J K}^{-1}$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 2,
    formulaLabel: '২য় সূত্রের মূল ধারণা',
    sourceTag: 'RU C 16-17',
    prompt: 'তাপগতিবিদ্যার দ্বিতীয় সূত্র হতে পাওয়া যায়—',
    options: ['শক্তির সংরক্ষণশীলতা', 'জড়তার ধারণা', 'দশা পার্থক্য', 'এনট্রপির ধারণা'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '২য় সূত্র $\\to$ এনট্রপির ধারণা ($dS = dQ/T$)',
      whyThisValue: 'তাপগতিবিদ্যার ২য় সূত্র থেকে এনট্রপি ও স্বতঃস্ফূর্ত প্রক্রিয়ার দিকের ধারণা পাওয়া যায়।',
      steps: [
        'শূন্যতম $\\to$ তাপমাত্রা; ১ম $\\to$ শক্তির সংরক্ষণ; ২য় $\\to$ এনট্রপি।',
      ],
    },
  },
];

// =============================================================================
// TYPE 86: ক্যালরিমিতি (Q=msΔθ, mL), মিশ্রণ ও জলপ্রপাত-বুলেট শর্টকাট (20 MCQs)
// =============================================================================
export const T86_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 1,
    formulaLabel: 'বুলেট শর্টকাট ($\\Delta T = v^2/2s$)',
    sourceTag: 'JU 25-26',
    prompt: '$100\\text{ m s}^{-1}$ বেগের একটি ধাতব বুলেট থামানোয় সমস্ত গতিশক্তি তাপে গেলে তাপমাত্রা কত বাড়বে? ($s = 200\\text{ J kg}^{-1}\\text{K}^{-1}$)',
    options: ['$100\\text{ K}$', '$50\\text{ K}$', '$400\\text{ K}$', '$25\\text{ K}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Delta T = \\frac{v^2}{2s}$',
      whyThisValue: '$\\frac{10000}{400} = 25\\text{ K}$।',
      steps: [
        '$\\frac{1}{2}mv^2 = ms\\Delta T \\Rightarrow \\Delta T = \\frac{v^2}{2s}$',
        '$\\Delta T = \\frac{100^2}{2 \\times 200} = 25\\text{ K}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'বুলেট শর্টকাট ($252\\text{ m s}^{-1}$)',
    sourceTag: 'JU A 24-25',
    prompt: '$252\\text{ m s}^{-1}$ বেগের সিসার বুলেট ($s = 126\\text{ J kg}^{-1}\\text{K}^{-1}$) থামানো হলে তাপমাত্রা কত বৃদ্ধি পাবে?',
    options: ['$252^\\circ\\text{C}$', '$126^\\circ\\text{C}$', '$240^\\circ\\text{C}$', '$158^\\circ\\text{C}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta\\theta = \\frac{v^2}{2s}$',
      whyThisValue: '$2s = 2\\times 126 = 252$ হওয়ায় একটি $252$ সরাসরি কেটে উত্তর $252^\\circ\\text{C}$!',
      steps: [
        '$\\Delta\\theta = \\frac{252 \\times 252}{2 \\times 126} = \\frac{252 \\times 252}{252} = 252^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 1,
    formulaLabel: 'বুলেটের বেগ ($v = \\sqrt{2s\\Delta\\theta}$)',
    sourceTag: 'JU A 15-16',
    prompt: 'একটি সিসার বুলেট ($s = 200\\text{ J kg}^{-1}\\text{K}^{-1}$) বাধাপ্রাপ্ত হয়ে তাপমাত্রা $100^\\circ\\text{C}$ বাড়লে বুলেটের বেগ কত ছিল?',
    options: ['$100\\text{ m s}^{-1}$', '$1200\\text{ m s}^{-1}$', '$200\\text{ m s}^{-1}$', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\sqrt{2s\\Delta\\theta}$',
      whyThisValue: '$\\sqrt{2\\times 200\\times 100} = \\sqrt{40000} = 200\\text{ m s}^{-1}$।',
      steps: [
        '$v = \\sqrt{2 \\times 200 \\times 100} = \\sqrt{4\\times 10^4} = 200\\text{ m s}^{-1}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: 'বুলেটের বেগ ($s = 125$)',
    sourceTag: 'RU H 12-13',
    prompt: '$5\\text{ g}$ ভরের সিসার বুলেট ($s = 125\\text{ J kg}^{-1}\\text{K}^{-1}$) দেয়ালে বাধাপ্রাপ্ত হয়ে তাপমাত্রা $160\\text{ K}$ বাড়লে বেগ কত ছিল?',
    options: ['$137\\text{ m s}^{-1}$', '$141.42\\text{ m s}^{-1}$', '$200\\text{ m s}^{-1}$', '$500\\text{ m s}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\sqrt{2s\\Delta\\theta}$',
      whyThisValue: '$2\\times 125 = 250$; $250\\times 160 = 40000 \\Rightarrow \\sqrt{40000} = 200\\text{ m s}^{-1}$।',
      steps: [
        'ভর $5\\text{ g}$ কেটে যায়; $v = \\sqrt{2 \\times 125 \\times 160} = \\sqrt{40000} = 200\\text{ m s}^{-1}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: 'জলপ্রপাত শর্টকাট ($g = 10$)',
    sourceTag: 'JU A 24-25',
    prompt: 'পতনশীল পানির সমস্ত শক্তি তাপমাত্রা বৃদ্ধিতে ব্যয় হলে $420\\text{ m}$ উঁচু জলপ্রপাতের তলদেশ ও শীর্ষের তাপমাত্রার পার্থক্য কত? ($g = 10\\text{ m s}^{-2}$)',
    options: ['$1.0\\text{ K}$', '$0.50\\text{ K}$', '$4.0\\text{ K}$', '$0.4\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta\\theta = \\frac{gh}{s}$',
      whyThisValue: '$\\frac{10 \\times 420}{4200} = 1.0\\text{ K}$।',
      steps: [
        '$\\Delta\\theta = \\frac{10 \\times 420}{4200} = 1.0\\text{ K}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 1,
    formulaLabel: 'জলপ্রপাত শর্টকাট ($g = 9.8$)',
    sourceTag: 'RU H 15-16',
    prompt: '$420\\text{ m}$ উঁচু একটি জলপ্রপাতের তলদেশ ও শীর্ষদেশের তাপমাত্রার পার্থক্য কত? ($g = 9.8\\text{ m s}^{-2}$)',
    options: ['$9.8\\text{ K}$', '$0.98\\text{ K}$', '$98\\text{ K}$', '$196\\text{ K}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta\\theta = \\frac{gh}{s}$',
      whyThisValue: '$\\frac{9.8 \\times 420}{4200} = \\frac{9.8}{10} = 0.98\\text{ K}$।',
      steps: [
        '$\\Delta\\theta = \\frac{9.8 \\times 420}{4200} = 0.98\\text{ K}$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 1,
    formulaLabel: 'জলপ্রপাত (অর্ধেক শক্তি তাপে)',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি জলপ্রপাত $900\\text{ m}$ উঁচু। পতিত পানির শক্তির অর্ধেক তাপে পরিণত হলে তাপমাত্রা বৃদ্ধি কত?',
    options: ['$0.1^\\circ\\text{C}$', '$0.53^\\circ\\text{C}$', '$1^\\circ\\text{C}$', '$1.05^\\circ\\text{C}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{1}{2}mgh = ms\\Delta\\theta \\Rightarrow \\Delta\\theta = \\frac{gh}{2s}$',
      whyThisValue: '$\\frac{9.8 \\times 900}{2 \\times 4200} = \\frac{8820}{8400} = 1.05^\\circ\\text{C}$।',
      steps: [
        '$\\Delta\\theta = \\frac{9.8 \\times 900}{8400} = 1.05^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 1,
    formulaLabel: 'জলপ্রপাত ($120\\text{ m}$)',
    sourceTag: 'JU A 12-13, BUTEX 12-13',
    prompt: 'একটি জলপ্রপাতে $120\\text{ m}$ উপর হতে পানি নিচে পতিত হলে উপরের ও নিচের পানির তাপমাত্রার পার্থক্য কত?',
    options: ['$0.28^\\circ\\text{C}$', '$0.26^\\circ\\text{C}$', '$0.24^\\circ\\text{C}$', '$0.21^\\circ\\text{C}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta\\theta = \\frac{gh}{s}$',
      whyThisValue: '$\\frac{9.8 \\times 120}{4200} = \\frac{9.8}{35} = 0.28^\\circ\\text{C}$।',
      steps: [
        '$\\Delta\\theta = \\frac{9.8 \\times 120}{4200} = 0.28^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 1,
    formulaLabel: 'পতিত বরফের $\\frac{1}{4}$ অংশ গলন',
    sourceTag: 'KhU A 18-19',
    prompt: 'একখণ্ড বরফ উপর থেকে পড়ায় পতন শক্তির $50\\%$ তাপে রূপান্তরিত হয়ে বরফের এক-চতুর্থাংশ গলে গেল। খণ্ডটি কত $\\text{km}$ উচ্চতা হতে পড়েছিল?',
    options: ['$1.714$', '$8.57$', '$17.14$', '$34.28$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$0.5\\,mgh = \\frac{m}{4}L_f \\Rightarrow h = \\frac{L_f}{2g}$',
      whyThisValue: '$h = \\frac{3.36\\times 10^5}{2\\times 9.8} = 17143\\text{ m} = 17.14\\text{ km}$।',
      steps: [
        '$h = \\frac{3.36\\times 10^5}{19.6} = 17143\\text{ m} = 17.14\\text{ km}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'পানি-পানি মিশ্রণ শর্টকাট',
    sourceTag: 'DU A 03-04',
    prompt: '$20^\\circ\\text{C}$-এর $2\\text{ kg}$ পানির সাথে $50^\\circ\\text{C}$-এর $1\\text{ kg}$ পানি মেশালে মিশ্রণের তাপমাত্রা কত হবে?',
    options: ['$35^\\circ\\text{C}$', '$50^\\circ\\text{C}$', '$30^\\circ\\text{C}$', '$70^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\theta = \\frac{m_1\\theta_1 + m_2\\theta_2}{m_1 + m_2}$',
      whyThisValue: '$\\frac{2\\times 20 + 1\\times 50}{2 + 1} = \\frac{90}{3} = 30^\\circ\\text{C}$।',
      steps: [
        '$\\theta = \\frac{40 + 50}{3} = 30^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'বরফ-পানি মিশ্রণ',
    sourceTag: 'DU A 12-13',
    prompt: '$0^\\circ\\text{C}$-এর $2.1\\text{ kg}$ বরফ $40^\\circ\\text{C}$-এর $5.9\\text{ kg}$ পানির সাথে মেশালে মিশ্রণের তাপমাত্রা কত হবে?',
    options: ['$7.5^\\circ\\text{C}$', '$9.5^\\circ\\text{C}$', '$10.5^\\circ\\text{C}$', '$8.5^\\circ\\text{C}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$m_i L_f + m_i s\\theta = m_w s(40 - \\theta)$',
      whyThisValue: 'উভয় পাশকে $s = 4200$ দিয়ে ভাগ করলে $L_f/s = 80$ হয়: $2.1(80+\\theta) = 5.9(40-\\theta) \\Rightarrow 8\\theta = 68 \\Rightarrow \\theta = 8.5^\\circ\\text{C}$!',
      steps: [
        '$L_f/s = 80$ বসালে $2.1(80 + \\theta) = 5.9(40 - \\theta)$',
        '$168 + 2.1\\theta = 236 - 5.9\\theta \\Rightarrow 8\\theta = 68 \\Rightarrow \\theta = 8.5^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'তাপ ধারণ ক্ষমতা ($Q = C\\Delta\\theta$)',
    sourceTag: 'DU A 01-02',
    prompt: 'কোনো বস্তুর তাপ ধারণ ক্ষমতা $150\\text{ J }{}^\\circ\\text{C}^{-1}$ হলে তাপমাত্রা $80^\\circ\\text{C}$ থেকে $20^\\circ\\text{C}$-এ নামাতে কত তাপ বের করতে হবে?',
    options: ['$1200\\text{ J}$', '$3000\\text{ J}$', '$9000\\text{ J}$', '$15000\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q = C\\Delta\\theta$',
      whyThisValue: '$Q = 150 \\times (80 - 20) = 150 \\times 60 = 9000\\text{ J}$।',
      steps: [
        '$Q = 150 \\times 60 = 9000\\text{ J}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 0,
    formulaLabel: 'তাপ ধারকত্ব থেকে নির্গত তাপ',
    sourceTag: 'DU A 08-09',
    prompt: 'গরম কফিকে $80^\\circ\\text{C}$ থেকে $30^\\circ\\text{C}$-এ ঠান্ডা করা হলো। তাপ ধারকত্ব $2.0\\text{ kJ K}^{-1}$ হলে কত তাপ নির্গত হলো?',
    options: ['$0.04\\text{ kJ}$', '$60\\text{ kJ}$', '$100\\text{ kJ}$', '$160\\text{ kJ}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$H = C\\Delta\\theta$',
      whyThisValue: '$H = 2.0 \\times (80 - 30) = 100\\text{ kJ}$।',
      steps: [
        '$H = 2.0 \\times 50 = 100\\text{ kJ}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: '$1\\text{ kg}$ বরফ গলনের তাপ',
    sourceTag: 'BUP FST 20-21',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রার $1\\text{ kg}$ বরফ গলাতে কত $\\text{kJ}$ তাপ প্রয়োজন?',
    options: ['$3.3\\text{ kJ}$', '$33.6\\text{ kJ}$', '$336.0\\text{ kJ}$', '$3360\\text{ kJ}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q = mL_f$',
      whyThisValue: '$1 \\times 3.36\\times 10^5\\text{ J} = 336\\text{ kJ}$।',
      steps: [
        '$Q = 336000\\text{ J} = 336.0\\text{ kJ}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: 'নিমজ্জক হিটারের দক্ষতা',
    sourceTag: 'RU H 13-14',
    prompt: '$1000\\text{ W}$ হিটার ($90\\%$ দক্ষতা) $15$ মিনিটে কিছু পানির তাপমাত্রা $25^\\circ\\text{C}$ থেকে $100^\\circ\\text{C}$ করে। পানির ভর কত ছিল?',
    options: ['$2.22\\text{ kg}$', '$2.57\\text{ kg}$', '$2.99\\text{ kg}$', '$3.03\\text{ kg}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta Pt = ms\\Delta\\theta$',
      whyThisValue: '$m = \\frac{0.9\\times 1000\\times 900}{4200\\times 75} = \\frac{810000}{315000} \\approx 2.57\\text{ kg}$।',
      steps: [
        '$\\eta Pt = 0.9 \\times 1000 \\times (15 \\times 60) = 810000\\text{ J}$',
        '$m = \\frac{810000}{4200 \\times 75} = \\frac{810}{315} = 2.57\\text{ kg}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'ক্যালরিতে পানির তাপ ($Q = ms\\Delta\\theta$)',
    sourceTag: 'DU A 08-09, RU F 13-14',
    prompt: '$10\\text{ g}$ পানিকে $4^\\circ\\text{C}$ থেকে $14^\\circ\\text{C}$ তাপমাত্রায় উন্নীত করতে কত ক্যালরি তাপ প্রয়োজন?',
    options: ['$10\\text{ cal}$', '$14\\text{ cal}$', '$100\\text{ cal}$', '$140\\text{ cal}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q = ms\\Delta\\theta$ ($s = 1\\text{ cal g}^{-1}{}^\\circ\\text{C}^{-1}$)',
      whyThisValue: 'CGS-এ সরাসরি $10 \\times 1 \\times (14 - 4) = 100\\text{ cal}$!',
      steps: [
        '$Q = 10 \\times 1 \\times 10 = 100\\text{ cal}$',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 2,
    formulaLabel: 'পানির ব্যতিক্রমী প্রসারণ',
    sourceTag: 'RU H 14-15',
    prompt: 'বিশুদ্ধ পানিকে $8^\\circ\\text{C}$ হতে $1^\\circ\\text{C}$ পর্যন্ত ঠান্ডা করা হলে পানির আয়তন—',
    options: [
      'বৃদ্ধি পাবে',
      'হ্রাস পাবে',
      'প্রথমে বৃদ্ধি পাবে ও পরে হ্রাস পাবে',
      'প্রথমে হ্রাস পাবে ও পরে বৃদ্ধি পাবে',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$4^\\circ\\text{C}$-এ পানির ঘনত্ব সর্বোচ্চ ও আয়তন সর্বনিম্ন',
      whyThisValue: '$8^\\circ\\to 4^\\circ$ ঠান্ডায় আয়তন কমে সর্বনিম্ন হয়, তারপর $4^\\circ\\to 1^\\circ$ আবার বাড়ে।',
      steps: [
        '$8^\\circ\\text{C} \\to 4^\\circ\\text{C}$: আয়তন হ্রাস; $4^\\circ\\text{C} \\to 1^\\circ\\text{C}$: আয়তন বৃদ্ধি।',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 2,
    formulaLabel: 'ভাসমান বরফ গলন',
    sourceTag: 'DU A 14-15, RU C 14-15',
    prompt: 'পানিতে ভাসমান একটি বরফখণ্ড (বা কর্কযুক্ত বরফখণ্ড) সম্পূর্ণ গলে গেলে পানির স্তরের উচ্চতা—',
    options: ['বৃদ্ধি পাবে', 'কমে যাবে', 'সমান থাকবে', 'অনুপাতের উপর নির্ভরশীল'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'আর্কিমিডিসের নীতি: অপসারিত পানির ওজন = বরফের ওজন',
      whyThisValue: 'গলে যাওয়া পানির আয়তন ঠিক বরফের নিমজ্জিত অংশের সমান, তাই পানির উচ্চতা অপরিবর্তিত থাকে।',
      steps: [
        'কর্ক বরফের চেয়ে হালকা বলে গলার পরও ভেসেই সমপরিমাণ পানি অপসারণ করে—তাই উচ্চতা সমান থাকে।',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 0,
    formulaLabel: 'দশা পরিবর্তন ও সুপ্ততাপ',
    sourceTag: 'DU A 13-14',
    prompt: 'একটি পদার্থে তাপ প্রয়োগ করার পরও তাপমাত্রার পরিবর্তন হয়নি। নিচের কোন উক্তিটি সঠিক ব্যাখ্যা?',
    options: [
      'পদার্থটি অবশ্যই গ্যাস',
      'পদার্থটির দশা পরিবর্তন হচ্ছে',
      'পদার্থটির ধর্ম ব্যতিক্রমধর্মী',
      'পরিবেশের তুলনায় তাপমাত্রা কম',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$Q = mL$ (তাপমাত্রা স্থির)',
      whyThisValue: 'দশা পরিবর্তনের সময় সব তাপ আন্তঃআণবিক বন্ধন ভাঙতে (সুপ্ততাপ হিসেবে) ব্যয় হয়, তাই তাপমাত্রা বাড়ে না।',
      steps: [
        'গলন বা বাষ্পীভবনের সময় তাপ দিলেও $T$ স্থির থাকে।',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 2,
    formulaLabel: 'পর্বতের উপর রান্না ও আপেক্ষিক তাপ',
    sourceTag: 'RU C 11-12',
    prompt: 'উঁচু পর্বতের উপর খোলা পাত্রে রান্না করা কঠিন হওয়ার কারণ কী?',
    options: ['উচ্চতা', 'বায়ুচাপের বৃদ্ধি', 'স্ফুটনাঙ্কের হ্রাস', 'স্ফুটনাঙ্কের বৃদ্ধি'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'উচ্চতা $\\uparrow \\Rightarrow$ বায়ুচাপ $\\downarrow \\Rightarrow$ স্ফুটনাঙ্ক $\\downarrow$',
      whyThisValue: 'কম চাপে পানি $100^\\circ\\text{C}$-এর আগেই ফুটে যায় বলে খাবার সিদ্ধ হওয়ার মতো পর্যাপ্ত তাপমাত্রা পাওয়া যায় না।',
      steps: [
        'চাপ কমলে স্ফুটনাঙ্ক কমে—তাই প্রেসার কুকারে চাপ বাড়িয়ে স্ফুটনাঙ্ক বাড়ানো হয়।',
      ],
    },
  },
];

// =============================================================================
// TYPE 87: কৃষ্ণবস্তুর বিকিরণ (স্টিফেন, ভীন) ও তাপ সঞ্চালন (12 MCQs)
// =============================================================================
export const T87_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'স্টিফেনের সূত্র ($2^4 = 16$)',
    sourceTag: 'Varsity Archive',
    prompt: 'কোনো কৃষ্ণবস্তুর পরম তাপমাত্রা দ্বিগুণ করলে বিকিরণ হার কতগুণ বৃদ্ধি পাবে?',
    options: ['$16$', '$2$', '$4$', '$10$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E \\propto T^4$',
      whyThisValue: 'তাপমাত্রা $2$ গুণ হলে বিকিরণ হার $2^4 = 16$ গুণ হয়।',
      steps: [
        '$\\frac{E_2}{E_1} = \\left(\\frac{2T}{T}\\right)^4 = 16$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'কৃষ্ণবস্তু বিকিরণের তত্ত্ব',
    sourceTag: 'GST A 22-23',
    prompt: 'কৃষ্ণবস্তুর বিকিরণ সম্পূর্ণরূপে ব্যাখ্যা করে—',
    options: [
      'র‍্যালে-জিন্সের তত্ত্ব',
      'চিরায়ত পদার্থবিজ্ঞানের তত্ত্ব',
      'প্ল্যাঙ্কের তত্ত্ব',
      'তেজস্ক্রিয় ক্ষয়ের তত্ত্ব',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = hf$ (প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব)',
      whyThisValue: 'চিরায়ত র‍্যালে-জিন্স তত্ত্ব অতিবেগুনি বিপর্যয়ে ব্যর্থ হয়; কেবল প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব পুরো বর্ণালি ব্যাখ্যা করে।',
      steps: [
        'ম্যাক্স প্ল্যাঙ্ক (১৯০০) শক্তির কোয়ান্টা প্রস্তাব করে কৃষ্ণবস্তুর বিকিরণ ব্যাখ্যা করেন।',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: 'স্টিফেনের সূত্র ($P = \\sigma A T^4$)',
    sourceTag: 'BUP FST 17-18',
    prompt: '$\\sigma = 5.7\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$ হলে $5\\times 10^{-5}\\text{ m}^2$ ক্ষেত্রফলের কৃষ্ণকায়া $2000\\text{ K}$-এ কত শক্তি বিকিরণ করবে?',
    options: ['$45.6\\text{ W}$', '$55.6\\text{ W}$', '$35.6\\text{ W}$', '$75.6\\text{ W}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\sigma A T^4$',
      whyThisValue: '$5.7\\times 5\\times 16\\times 10^{-1} = 45.6\\text{ W}$।',
      steps: [
        '$(2000)^4 = 16\\times 10^{12}$; ঘাত: $10^{-8}\\times 10^{-5}\\times 10^{12} = 10^{-1}$',
        '$P = 5.7 \\times 5 \\times 16 \\times 10^{-1} = 5.7 \\times 8 = 45.6\\text{ W}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 0,
    formulaLabel: 'বিকিরণ অনুপাত $16:1 \\to$ তাপমাত্রা',
    sourceTag: 'RU H 17-18',
    prompt: 'দুটি কৃষ্ণবস্তুর নির্গত তাপশক্তির অনুপাত $16:1$। দ্বিতীয় বস্তুর তাপমাত্রা $3000\\text{ K}$ হলে প্রথম বস্তুর তাপমাত্রা কত?',
    options: ['$6000\\text{ K}$', '$187.5\\text{ K}$', '$8000\\text{ K}$', '$1500\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{T_1}{T_2} = \\left(\\frac{E_1}{E_2}\\right)^{1/4}$',
      whyThisValue: '$16^{1/4} = 2$, তাই $T_1 = 2 \\times 3000 = 6000\\text{ K}$।',
      steps: [
        '$\\frac{T_1}{3000} = \\sqrt[4]{16} = 2 \\Rightarrow T_1 = 6000\\text{ K}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: 'ভীনের সরণ সূত্র (চন্দ্রপৃষ্ঠ)',
    sourceTag: 'DU A 10-11',
    prompt: 'চন্দ্রপৃষ্ঠ হতে বিকিরিত সর্বোচ্চ তরঙ্গদৈর্ঘ্য $14\\,\\mu\\text{m}$ হলে চন্দ্রপৃষ্ঠের তাপমাত্রা কত? ($b = 2.9\\times 10^{-3}\\text{ m K}$)',
    options: ['$207.1\\text{ K}$', '$273\\text{ K}$', '$207.1^\\circ\\text{C}$', '$273^\\circ\\text{F}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$T = \\frac{b}{\\lambda_m}$',
      whyThisValue: '$\\frac{2.9\\times 10^{-3}}{14\\times 10^{-6}} = \\frac{2900}{14} = 207.1\\text{ K}$ (একক অবশ্যই কেলভিন!)।',
      steps: [
        '$T = \\frac{2.9\\times 10^{-3}}{14\\times 10^{-6}} = \\frac{2900}{14} \\approx 207.1\\text{ K}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: 'স্টিফেন বিকিরণ ($2\\times 10^{-2}\\text{ m}^2$)',
    sourceTag: 'JU A 14-15',
    prompt: '$2\\times 10^{-2}\\text{ m}^2$ ক্ষেত্রফলের আদর্শ কৃষ্ণবস্তুর তাপমাত্রা $2000\\text{ K}$ হলে বিকিরণের হার কত? ($\\sigma = 5.7\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$)',
    options: ['$182.4\\text{ W}$', '$1824\\text{ W}$', '$18240\\text{ W}$', '$182400\\text{ W}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = \\sigma A T^4$',
      whyThisValue: '$5.7\\times 2\\times 16\\times 10^2 = 182.4\\times 100 = 18240\\text{ W}$।',
      steps: [
        'ঘাত: $10^{-8}\\times 10^{-2}\\times 10^{12} = 10^2$',
        '$P = 5.7 \\times 2 \\times 16 \\times 10^2 = 18240\\text{ W}$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 1,
    formulaLabel: 'ভীনের সূত্র ($\\lambda_m$ নির্ণয়)',
    sourceTag: 'JU A 12-13',
    prompt: 'একটি কৃষ্ণবস্তু $28.98\\text{ K}$-এ রাখা আছে ($b = 28.98\\times 10^{-4}\\text{ m K}$)। সর্বোচ্চ বিকীর্ণ শক্তির তরঙ্গদৈর্ঘ্য কত?',
    options: ['$1\\text{ m}$', '$1\\text{ cm}$', '$0.1\\text{ mm}$', '$28.98\\text{ cm}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\lambda_m = \\frac{b}{T}$',
      whyThisValue: '$28.98$ সরাসরি কেটে $\\lambda_m = 10^{-4}\\text{ m} = 0.1\\text{ mm}$।',
      steps: [
        '$\\lambda_m = \\frac{28.98\\times 10^{-4}}{28.98} = 10^{-4}\\text{ m} = 0.1\\text{ mm}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 1,
    formulaLabel: 'ভীনের সমানুপাত সম্পর্ক',
    sourceTag: 'JU A 10-11',
    prompt: 'কৃষ্ণবস্তুর সর্বাধিক শক্তির তরঙ্গদৈর্ঘ্য এর পরম তাপমাত্রার—',
    options: ['সমানুপাতিক', 'বর্গের ব্যস্তানুপাতিক', 'ব্যস্তানুপাতিক', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\lambda_m T = b \\Rightarrow \\lambda_m \\propto \\frac{1}{T}$',
      whyThisValue: 'ভীনের সরণ সূত্রানুসারে $\\lambda_m$ পরম তাপমাত্রা $T$-এর ব্যস্তানুপাতিক।',
      steps: [
        'তাপমাত্রা বাড়লে সর্বোচ্চ বিকিরণের তরঙ্গদৈর্ঘ্য ছোট হয়।',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'স্টিফেনের সূত্রের রূপ',
    sourceTag: 'JU A 10-11',
    prompt: 'নিচের কোনটি স্টিফেনের সূত্র?',
    options: ['$E \\propto T^5$', '$E \\propto T^3$', '$E \\propto T^4$', '$E \\propto T^{-4}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\sigma T^4 \\Rightarrow E \\propto T^4$',
      whyThisValue: 'একক ক্ষেত্রফল হতে প্রতি সেকেন্ডে বিকীর্ণ তাপ পরম তাপমাত্রার চতুর্থ ঘাতের সমানুপাতিক।',
      steps: [
        'স্টিফেনের সূত্র: $E \\propto T^4$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 2,
    formulaLabel: 'তাপ পরিবহন হার ($Q/t$)',
    sourceTag: 'DU A 03-04',
    prompt: '$30\\text{ m}^2$ ক্ষেত্রফল ও $25\\text{ cm}$ পুরুত্বের ইটের দেয়ালের ($k = 0.6\\text{ W m}^{-1}\\text{K}^{-1}$) তাপমাত্রা পার্থক্য $4^\\circ\\text{C}$ হলে তাপ প্রবাহের হার কত?',
    options: ['$280\\text{ W}$', '$284\\text{ W}$', '$288\\text{ W}$', '$292\\text{ W}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{Q}{t} = \\frac{kA\\Delta\\theta}{d}$',
      whyThisValue: '$d = 0.25\\text{ m} = \\frac{1}{4}\\text{ m}$ হওয়ায় $0.6\\times 30\\times 4\\times 4 = 288\\text{ W}$!',
      steps: [
        '$\\frac{Q}{t} = \\frac{0.6 \\times 30 \\times 4}{0.25} = 18 \\times 16 = 288\\text{ W}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 2,
    formulaLabel: 'বিকিরণ ও সীবেক ক্রিয়া',
    sourceTag: 'RU H 16-17',
    prompt: 'তাপমাত্রার পার্থক্য থেকে সরাসরি বিদ্যুৎ শক্তি পাওয়া সম্ভব কোন ক্রিয়ায়?',
    options: ['সীবেক ক্রিয়া', 'পেলশিয়ার ক্রিয়া', 'থমসন ক্রিয়া', 'সম্ভব নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'তাপমাত্রা পার্থক্য $\\to$ তড়িৎ প্রবাহ = সীবেক ক্রিয়া',
      whyThisValue: 'দুটি ভিন্ন ধাতুর সংযোগস্থল ভিন্ন তাপমাত্রায় রাখলে তড়িৎচালক শক্তি সৃষ্টি হয়—একেই সীবেক ক্রিয়া বলে।',
      steps: [
        'সীবেক: তাপ $\\to$ বিদ্যুৎ; পেলশিয়ার: বিদ্যুৎ $\\to$ তাপমাত্রা পার্থক্য।',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 2,
    formulaLabel: 'ধাতব রিংয়ের তাপীয় প্রসারণ',
    sourceTag: 'DU A 18-19',
    prompt: 'অ্যালুমিনিয়াম পাত থেকে কেটে তৈরি একটি বলয়াকার রিং গরম করলে এর ভেতরের ছিদ্রের কী ঘটে?',
    options: [
      'ছিদ্র একই আকারের থাকে',
      'ছিদ্রের ব্যাস কমে যায়',
      'ছিদ্রের ক্ষেত্রফল ধাতুর সমান অনুপাতে বৃদ্ধি পায়',
      'ছিদ্রের ক্ষেত্রফল ধাতুর চেয়ে বেশি অনুপাতে বাড়ে',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'সুষম তাপীয় প্রসারণ (ফটোগ্রাফিক জুম নীতি)',
      whyThisValue: 'তাপ দিলে ধাতুর প্রতিটি অংশ সমান অনুপাতে প্রসারিত হয়, ফলে বাইরের ব্যাস ও ভেতরের ছিদ্র উভয়ই একই অনুপাতে বাড়ে।',
      steps: [
        'তাপ দিলে রিংয়ের ছিদ্র কখনোই ছোট হয় না—ধাতুর সমান অনুপাতে বড় হয়।',
      ],
    },
  },
];
