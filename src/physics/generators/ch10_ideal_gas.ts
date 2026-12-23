import type { SmartPatternDef, TypeGenerator } from '../types';
import { buildSmartMcq, buildStaticDeck, pickOne, type StaticMcqSpec } from './helpers';

// ============================================================================
// REAL VARSITY QUESTION DECKS (STRICTLY FROM USER'S CH10 IDEAL GAS QUESTION BANK)
// ZERO Agri GST / BAU / SAU / CVASU / BSMRAU tags or questions.
// ============================================================================

const T9_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q12',
    formulaLabel: 'চাপীয় সূত্র (JnU)',
    sourceTag: 'JnU A 25-26',
    prompt: '$27^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের চাপ $4.5\\times 10^5\\text{ Pa}$ হলে স্থির আয়তনে $127^\\circ\\text{C}$ তাপমাত্রায় চাপ কত হবে?',
    options: ['$6\\times 10^5\\text{ Pa}$', '$4.5\\times 10^5\\text{ Pa}$', '$9\\times 10^5\\text{ Pa}$', '$6.5\\times 10^5\\text{ Pa}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$',
      whyThisValue: '$T_1=300\\text{ K}, T_2=400\\text{ K}$ হওয়ায় $P_2 = 4.5\\times 10^5\\times\\frac{400}{300} = 6\\times 10^5\\text{ Pa}$।',
      steps: [
        '$T_1 = 27+273 = 300\\text{ K},\\; T_2 = 127+273 = 400\\text{ K}$',
        '$P_2 = 4.5\\times 10^5 \\times \\frac{4}{3} = 6\\times 10^5\\text{ Pa}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaLabel: 'চাপ এক-তৃতীয়াংশ হওয়ার তাপমাত্রা',
    sourceTag: 'GST A 25-26',
    prompt: 'একটি পাত্রে $0^\\circ\\text{C}$ তাপমাত্রায় কিছু গ্যাস রক্ষিত আছে। কত তাপমাত্রায় গ্যাসের চাপ $0^\\circ\\text{C}$ তাপমাত্রার চাপের এক-তৃতীয়াংশ হবে?',
    options: ['$91\\text{ K}$', '$71\\text{ K}$', '$51\\text{ K}$', '$111\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P \\propto T \\Rightarrow T_2 = \\frac{T_1}{3}$',
      whyThisValue: '$T_1 = 273\\text{ K}$ এর এক-তৃতীয়াংশ $= \\frac{273}{3} = 91\\text{ K}$।',
      steps: [
        '$T_1 = 273\\text{ K}$',
        '$T_2 = \\frac{273}{3} = 91\\text{ K}$',
      ],
    },
  },
  {
    id: 'q17',
    formulaLabel: 'পরম স্কেলে চার্লসের সূত্র',
    sourceTag: 'JU 25-26 A',
    prompt: 'পরম স্কেলে চার্লসের সূত্র কোনটি?',
    options: ['$PV = k$', '$V = kT$', '$\\frac{V_1}{T_2} = \\frac{V_2}{T_1}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V \\propto T \\Rightarrow V = kT$ (স্থির চাপে)',
      whyThisValue: 'স্থির চাপে নির্দিষ্ট ভরের গ্যাসের আয়তন পরম তাপমাত্রার সমানুপাতিক।',
      steps: [
        'চার্লসের সূত্র: $V \\propto T \\Rightarrow V = kT$।',
      ],
    },
  },
  {
    id: 'q18',
    formulaLabel: 'সমোষ্ণ P-V লেখচিত্র',
    sourceTag: 'RU C 25-26',
    prompt: '$PV = RT$ সমীকরণ অনুসারে স্থির তাপমাত্রায় $P$-$V$ লেখচিত্র কেমন হবে?',
    options: ['মূলবিন্দুগামী সরলরেখা', '$V$-অক্ষের সমান্তরাল রেখা', 'পরাবৃত্ত', 'আয়তাকার অধিবৃত্ত'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$PV = \\text{ধ্রুবক} \\Rightarrow$ আয়তাকার অধিবৃত্ত (Hyperbola)',
      whyThisValue: '$xy = c$ সমীকরণের লেখচিত্র সর্বদা আয়তাকার অধিবৃত্ত হয়।',
      steps: [
        '$T$ স্থির হলে $PV = K$ (সমোষ্ণ লেখচিত্র), যা আয়তাকার অধিবৃত্ত।',
      ],
    },
  },
  {
    id: 'q26',
    formulaLabel: 'বয়েলের সূত্রের প্রকাশ',
    sourceTag: 'JnU A 16-17',
    prompt: '$PV = K$ সমীকরণটি সাধারণভাবে কোন সূত্রের প্রকাশ?',
    options: ['বয়েলের সূত্র', 'চাপের সূত্র', 'চার্লসের সূত্র', 'আদর্শ গ্যাস সমীকরণ'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V \\propto \\frac{1}{P} \\iff PV = K$',
      whyThisValue: 'স্থির তাপমাত্রায় $PV = K$ হলো বয়েলের সূত্রের গাণিতিক রূপ।',
      steps: [
        'বয়েলের সূত্র: স্থির তাপমাত্রায় চাপ ও আয়তনের গুণফল ধ্রুবক।',
      ],
    },
  },
  {
    id: 'q27',
    formulaLabel: 'সমোষ্ণ প্রসারণে চূড়ান্ত চাপ',
    sourceTag: 'GST A 22-23',
    prompt: '$30^\\circ\\text{C}$ তাপমাত্রা ও $6\\times 10^5\\text{ Pa}$ চাপের একটি গ্যাসকে সমোষ্ণ প্রক্রিয়ায় তিনগুণ আয়তনে প্রসারিত করলে চূড়ান্ত চাপ কত $\\text{Pa}$?',
    options: ['$2\\times 10^5$', '$2.5\\times 10^5$', '$3\\times 10^5$', '$4.5\\times 10^5$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P_1V_1 = P_2V_2$',
      whyThisValue: 'আয়তন তিনগুণ হলে চাপ এক-তৃতীয়াংশ হয়: $\\frac{6\\times 10^5}{3} = 2\\times 10^5\\text{ Pa}$।',
      steps: [
        '$P_2 = \\frac{6\\times 10^5 \\times V}{3V} = 2\\times 10^5\\text{ Pa}$',
      ],
    },
  },
  {
    id: 'q39',
    formulaLabel: 'স্থির চাপে আয়তন দ্বিগুণ',
    sourceTag: 'RU C 22-23',
    prompt: 'স্থির চাপে কোনো গ্যাসের আয়তন দ্বিগুণ করা হলো। প্রসারণের পূর্বে গ্যাসের তাপমাত্রা $27^\\circ\\text{C}$ হলে শেষ তাপমাত্রা কত?',
    options: ['$327^\\circ\\text{C}$', '$373^\\circ\\text{C}$', '$600^\\circ\\text{C}$', '$327\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$',
      whyThisValue: '$T_2 = 2\\times 300\\text{ K} = 600\\text{ K} = 327^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 27+273 = 300\\text{ K}$',
        '$T_2 = 2\\times 300 = 600\\text{ K} = 327^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q50',
    formulaLabel: 'চাপ বৃদ্ধির পরিমাণ (ΔP)',
    sourceTag: 'RU C 19-20',
    prompt: '$25^\\circ\\text{C}$ তাপমাত্রায় $1\\text{ atm}$ চাপে $4\\text{ L}\\;\\text{O}_2$ গ্যাসকে $0.8\\text{ L}$-এ পরিণত করতে চাপ বৃদ্ধির পরিমাণ হবে—',
    options: ['$5\\text{ atm}$', '$4\\text{ atm}$', '$3\\text{ atm}$', '$2\\text{ atm}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P_2 = \\frac{P_1V_1}{V_2},\\quad \\Delta P = P_2 - P_1$',
      whyThisValue: 'চূড়ান্ত চাপ $5\\text{ atm}$, তাই চাপ বৃদ্ধির পরিমাণ $5 - 1 = 4\\text{ atm}$।',
      steps: [
        '$P_2 = \\frac{1\\times 4}{0.8} = 5\\text{ atm}$',
        '$\\Delta P = 5 - 1 = 4\\text{ atm}$',
      ],
    },
  },
  {
    id: 'q52',
    formulaLabel: 'বয়েলের সূত্র (JU)',
    sourceTag: 'JU A 21-22',
    prompt: '$30^\\circ\\text{C}$ তাপমাত্রায় $120\\text{ cm}^3$ আয়তনের পাত্রে একটি গ্যাস $120\\text{ kPa}$ চাপ দেয়। একই তাপমাত্রায় $100\\text{ cm}^3$ পাত্রে নিলে চাপ কত?',
    options: ['$140\\text{ kPa}$', '$14.4\\text{ kPa}$', '$144\\text{ kPa}$', '$1.44\\text{ kPa}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P_1V_1 = P_2V_2$',
      whyThisValue: '$P_2 = \\frac{120\\times 120}{100} = 144\\text{ kPa}$।',
      steps: [
        '$P_2 = \\frac{120\\times 120}{100} = 144\\text{ kPa}$',
      ],
    },
  },
  {
    id: 'q65',
    formulaLabel: 'সিলিন্ডার বিস্ফোরণ তাপমাত্রা',
    sourceTag: 'RU C 12-13',
    prompt: 'একটি অক্সিজেন সিলিন্ডার $300\\text{ atm}$ চাপ সহ্য করতে পারে। $150\\text{ atm}$ চাপ ও $27^\\circ\\text{C}$ তাপমাত্রায় পূর্ণ করলে কত তাপমাত্রায় বিস্ফোরিত হবে?',
    options: ['$300^\\circ\\text{C}$', '$325^\\circ\\text{C}$', '$327^\\circ\\text{C}$', '$330^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{P_2}{P_1} = \\frac{T_2}{T_1}$',
      whyThisValue: 'চাপ দ্বিগুণ হলে $T_2 = 2\\times 300 = 600\\text{ K} = 327^\\circ\\text{C}$।',
      steps: [
        '$T_2 = \\frac{300}{150}\\times 300 = 600\\text{ K}$',
        '$600 - 273 = 327^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q77',
    formulaLabel: 'V বনাম °C লেখচিত্রের ছেদবিন্দু',
    sourceTag: 'RU H 11-12',
    prompt: 'স্থির চাপে কোনো আদর্শ গ্যাসের আয়তন ($V$) বনাম সেলসিয়াস তাপমাত্রা ($^\\circ\\text{C}$) লেখচিত্রটি তাপমাত্রা-অক্ষকে কত ডিগ্রি সেলসিয়াসে ছেদ করে?',
    options: ['$0^\\circ\\text{C}$', '$-273^\\circ\\text{C}$', '$273\\text{ K}$', '$25^\\circ\\text{C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V = V_0\\left(1 + \\frac{\\theta}{273}\\right) = 0 \\Rightarrow \\theta = -273^\\circ\\text{C}$',
      whyThisValue: 'সেলসিয়াস স্কেলে $-273^\\circ\\text{C}$ বিন্দুতে আয়তন শূন্য হয়।',
      steps: [
        'তাপমাত্রা অক্ষে $V = 0 \\Rightarrow \\theta = -273^\\circ\\text{C}$।',
      ],
    },
  },
];

const T10_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaLabel: 'আদর্শ গ্যাস সমীকরণ',
    sourceTag: 'JU 25-26 A',
    prompt: 'আদর্শ গ্যাসের ক্ষেত্রে চাপ, আয়তন ও তাপমাত্রার মধ্যে সঠিক সম্পর্ক কোনটি?',
    options: ['$PV = RT$', '$PV = nRT$', '$PV = KT^{-1}$', '$PV = RT^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$PV = nRT$',
      whyThisValue: '$n$ মোল আদর্শ গ্যাসের সাধারণ অবস্থার সমীকরণ $PV = nRT$।',
      steps: [
        '$PV = RT$ কেবল $1$ মোল গ্যাসের জন্য; সাধারণ রূপ $PV = nRT$।',
      ],
    },
  },
  {
    id: 'q7',
    formulaLabel: 'বাস্তব গ্যাসের আদর্শ আচরণের শর্ত',
    sourceTag: 'CU A 19-20; DU A 16-17',
    prompt: 'কোন শর্তে বাস্তব গ্যাসগুলো আদর্শ গ্যাস সমীকরণ অনুসরণ করে?',
    options: ['কম চাপ ও অধিক তাপমাত্রা', 'বেশি চাপ ও কম তাপমাত্রা', 'পরম শূন্য তাপমাত্রা', 'অধিক তাপমাত্রা'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'নিম্নচাপ ($P\\downarrow$) ও উচ্চ তাপমাত্রা ($T\\uparrow$)',
      whyThisValue: 'কম চাপে অণু দূরে থাকে ও উচ্চ তাপমাত্রায় আন্তঃআণবিক আকর্ষণ নগণ্য হয়।',
      steps: [
        'নিম্নচাপ ও উচ্চ তাপমাত্রায় বাস্তব গ্যাস আদর্শ গ্যাসের মতো আচরণ করে।',
      ],
    },
  },
  {
    id: 'q8',
    formulaLabel: 'সমান চাপে মোল তুলনা',
    sourceTag: 'GST A 20-21',
    prompt: '$10\\text{ L}$ বদ্ধ পাত্রে $300\\text{ K}$ তাপমাত্রায় $16\\text{ g}$ অক্সিজেন যে চাপ দেয়, একই পাত্রে একই তাপমাত্রায় কত গ্রাম নাইট্রোজেন রাখলে একই চাপ দেবে?',
    options: ['$14$', '$16$', '$18$', '$32$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$n_1 = n_2 \\Rightarrow \\frac{w_1}{M_1} = \\frac{w_2}{M_2}$',
      whyThisValue: '$16\\text{ g}\\;\\text{O}_2 = 0.5\\text{ mol}$, তাই $0.5\\text{ mol}\\;\\text{N}_2 = 0.5\\times 28 = 14\\text{ g}$।',
      steps: [
        '$n(\\text{O}_2) = \\frac{16}{32} = 0.5\\text{ mol}$',
        '$w(\\text{N}_2) = 0.5 \\times 28 = 14\\text{ g}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaLabel: 'PV-এর ভৌত রাশি',
    sourceTag: 'KhU A 24-25',
    prompt: 'গ্যাস প্রসঙ্গে $PV$ কী নির্দেশ করে?',
    options: ['ক্ষমতা', 'ভরবেগ', 'শক্তি', 'জড়তা'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P\\cdot V = \\frac{F}{A}\\cdot(A\\cdot l) = F\\cdot l = \\text{কাজ / শক্তি}$',
      whyThisValue: '$PV$-এর মাত্রা ও একক জুল ($\\text{J}$), যা শক্তি বা কাজ নির্দেশ করে।',
      steps: [
        '$\\text{N m}^{-2} \\times \\text{m}^3 = \\text{N}\\cdot\\text{m} = \\text{J}$ (শক্তি)।',
      ],
    },
  },
  {
    id: 'q16',
    formulaLabel: 'PV তুলনায় সর্বোচ্চ তাপমাত্রা',
    sourceTag: 'DU A 25-26',
    prompt: 'চারটি পাত্রে প্রতিটিতে $0.5\\text{ mol}$ গ্যাস রাখা আছে। কোনটির তাপমাত্রা সর্বোচ্চ হবে?',
    options: [
      '$3.0\\text{ L}$ ক্রিপ্টন $300\\text{ kPa}$ চাপে',
      '$6.0\\text{ L}$ নিয়ন $160\\text{ kPa}$ চাপে',
      '$8.0\\text{ L}$ হিলিয়াম $120\\text{ kPa}$ চাপে',
      '$4.0\\text{ L}$ আর্গন $250\\text{ kPa}$ চাপে',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$T = \\frac{PV}{nR} \\Rightarrow T \\propto PV$ ($n$ সমান)',
      whyThisValue: 'আর্গনের $PV = 250\\times 4.0 = 1000\\text{ kPa}\\cdot\\text{L}$ যা সবার চেয়ে বেশি।',
      steps: [
        'ক) $900$, খ) $960$, গ) $960$, ঘ) $250\\times 4 = 1000$ (সর্বোচ্চ)।',
      ],
    },
  },
  {
    id: 'q23',
    formulaLabel: 'PV/kT রাশিটি কী',
    sourceTag: 'CU A 22-23',
    prompt: '$\\frac{PV}{kT}$ রাশিটি কী বর্ণনা করে?',
    options: ['গ্যাসের ভর', 'গ্যাসের গতিশক্তি', 'গ্যাসের মোল সংখ্যা', 'গ্যাসের মধ্যে অণুর সংখ্যা'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$PV = NkT \\Rightarrow N = \\frac{PV}{kT}$',
      whyThisValue: 'বোল্টজম্যান ধ্রুবক $k$ থাকলে $\\frac{PV}{kT}$ সরাসরি অণুর সংখ্যা $N$ নির্দেশ করে।',
      steps: [
        '$PV = nRT = nN_A kT = NkT \\Rightarrow N = \\frac{PV}{kT}$',
      ],
    },
  },
  {
    id: 'q28',
    formulaLabel: 'PV দ্বিগুণ করার তাপমাত্রা',
    sourceTag: 'JU A 24-25',
    prompt: '$30^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাস নমুনার আয়তন-চাপ গুণফল ($PV$) দ্বিগুণ করতে কত তাপমাত্রা প্রয়োজন?',
    options: ['$540^\\circ\\text{C}$', '$906^\\circ\\text{C}$', '$303^\\circ\\text{C}$', '$333^\\circ\\text{C}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$PV \\propto T \\Rightarrow T_2 = 2T_1$',
      whyThisValue: '$T_1=303\\text{ K} \\Rightarrow T_2=606\\text{ K} = 333^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 30 + 273 = 303\\text{ K}$',
        '$T_2 = 2\\times 303 = 606\\text{ K} = 333^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q37',
    formulaLabel: 'চাপ ও আয়তন ৩ গুণ',
    sourceTag: 'JU A 24-25',
    prompt: '$T$ তাপমাত্রায় বায়ুকে উত্তপ্ত করা হলো যতক্ষণ না বায়ুর আয়তন ও চাপ উভয়ই $3$ গুণ হয়। চূড়ান্ত তাপমাত্রা কত?',
    options: ['$9T$', '$3T$', '$6T$', '$12T$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$',
      whyThisValue: '$P$ ও $V$ উভয়ই $3$ গুণ হওয়ায় $T_2 = 3\\times 3\\,T = 9T$।',
      steps: [
        '$T_2 = \\frac{(3P)(3V)}{PV}\\,T = 9T$',
      ],
    },
  },
  {
    id: 'q43',
    formulaLabel: '14 g N₂ আদর্শ গ্যাস সমীকরণ',
    sourceTag: 'RU C 20-21',
    prompt: '$14\\text{ g}\\;\\text{N}_2$ গ্যাসের জন্য নিচের কোনটি আদর্শ গ্যাস সমীকরণ?',
    options: ['$PV = nRT$', '$PV = \\frac{RT}{2}$', '$\\frac{PV}{2} = RT$', '$PV = RT$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$PV = \\frac{w}{M}RT$',
      whyThisValue: '$n = \\frac{14}{28} = \\frac{1}{2}$ হওয়ায় $PV = \\frac{RT}{2}$।',
      steps: [
        '$n = \\frac{14}{28} = \\frac{1}{2} \\Rightarrow PV = \\frac{RT}{2}$',
      ],
    },
  },
  {
    id: 'q108',
    formulaLabel: 'হ্রদের তলদেশে বুদবুদ (GST)',
    sourceTag: 'GST A 23-24',
    prompt: 'কোনো একটি হ্রদের তলদেশ হতে একটি বায়ু বুদবুদ পানির উপরিপৃষ্ঠে এলে এর আয়তন দ্বিগুণ হয়। বায়ুর চাপ $1.01\\times 10^5\\text{ Pa}$ হলে হ্রদের গভীরতা কত?',
    options: ['$10.0\\text{ m}$', '$10.1\\text{ m}$', '$10.2\\text{ m}$', '$10.3\\text{ m}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$h = \\frac{(n-1)P_0}{\\rho g}$',
      whyThisValue: '$n=2$ হওয়ায় $h = \\frac{1.01\\times 10^5}{1000\\times 9.8} \\approx 10.3\\text{ m}$।',
      steps: [
        '$(P_0 + h\\rho g)V = P_0(2V) \\Rightarrow h\\rho g = P_0$',
        '$h = \\frac{1.01\\times 10^5}{9800} \\approx 10.3\\text{ m}$',
      ],
    },
  },
];

const T11_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q72',
    formulaLabel: 'STP-তে অক্সিজেনের আয়তন',
    sourceTag: 'RU H 14-15',
    prompt: 'সাধারণ তাপমাত্রা ও $1\\text{ atm}$ চাপে $4\\text{ g}$ অক্সিজেন গ্যাসের আয়তন কত হবে?',
    options: ['$28\\text{ L}$', '$2.8\\text{ L}$', '$4\\text{ L}$', '$5.6\\text{ L}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V = n \\times 22.4\\text{ L}$ (STP)',
      whyThisValue: '$4\\text{ g}\\;\\text{O}_2 = \\frac{1}{8}\\text{ mol}$, ফলে $V = \\frac{22.4}{8} = 2.8\\text{ L}$।',
      steps: [
        '$n = \\frac{4}{32} = 0.125\\text{ mol}$',
        '$V = 0.125 \\times 22.4 = 2.8\\text{ L}$',
      ],
    },
  },
  {
    id: 'q89',
    formulaLabel: 'আয়তন শূন্য হওয়ার তাপমাত্রা',
    sourceTag: 'RU F 11-12',
    prompt: 'তাত্ত্বিকভাবে গ্যাসের আয়তন কোন তাপমাত্রায় শূন্য হয়?',
    options: ['$-273\\text{ K}$', '$0^\\circ\\text{C}$', '$32^\\circ\\text{F}$', '$0\\text{ K}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$V \\propto T \\Rightarrow T = 0\\text{ K}$ হলে $V = 0$',
      whyThisValue: 'পরম শূন্য তাপমাত্রা $0\\text{ K}$ বা $-273^\\circ\\text{C}$-এ গ্যাসের আয়তন শূন্য হয়।',
      steps: [
        'পরম শূন্য $= 0\\text{ K}$ (কখনো $-273\\text{ K}$ নয়)।',
      ],
    },
  },
  {
    id: 'q96',
    formulaLabel: 'সেলসিয়াস থেকে কেলভিন',
    sourceTag: 'CU A 21-22',
    prompt: '$127^\\circ\\text{C}$ এর সমতুল্য কেলভিন তাপমাত্রা কত?',
    options: ['$200\\text{ K}$', '$300\\text{ K}$', '$400\\text{ K}$', '$40\\text{ K}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T = \\theta + 273$',
      whyThisValue: '$127 + 273 = 400\\text{ K}$।',
      steps: [
        '$T = 127 + 273 = 400\\text{ K}$',
      ],
    },
  },
  {
    id: 'q97',
    formulaLabel: 'চাপের SI একক',
    sourceTag: 'RU C 21-22',
    prompt: '$\\text{SI}$ এককে গ্যাসের চাপ কোনটি?',
    options: ['$\\text{N}$', '$\\text{Pa}$', '$\\text{N m}$', '$\\text{J K}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P = \\frac{F}{A} \\to \\text{N m}^{-2} = \\text{Pa}$',
      whyThisValue: 'চাপের আন্তর্জাতিক (SI) একক প্যাস্কেল ($\\text{Pa}$)।',
      steps: [
        '$1\\text{ Pa} = 1\\text{ N m}^{-2}$।',
      ],
    },
  },
  {
    id: 'q99',
    formulaLabel: 'অক্সিজেনের অণু সংখ্যা',
    sourceTag: 'JU A 22-23',
    prompt: '$64\\text{ g}$ অক্সিজেন ($\\text{O}_2$) গ্যাসে কতগুলো অণু আছে?',
    options: ['$N_A$', '$2N_A$', '$32N_A$', '$64N_A$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$N = \\frac{w}{M} N_A$',
      whyThisValue: '$\\frac{64}{32} = 2$ মোল হওয়ায় অণুর সংখ্যা $2N_A$।',
      steps: [
        '$n = \\frac{64}{32} = 2\\text{ mol} \\Rightarrow N = 2N_A$',
      ],
    },
  },
  {
    id: 'q101',
    formulaLabel: 'প্রমাণ বায়ুচাপ',
    sourceTag: 'RU C 13-14',
    prompt: 'প্রমাণ বায়ুচাপ সমান—',
    options: [
      '$1.01325\\times 10^5\\text{ N m}^{-2}$',
      '$101.325\\text{ N m}^{-2}$',
      '$101.325\\times 10^5\\text{ N m}^{-2}$',
      '$760\\text{ N m}^{-2}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P_0 = h\\rho g = 0.76\\times 13596\\times 9.806$',
      whyThisValue: '$1\\text{ atm} = 1.01325\\times 10^5\\text{ N m}^{-2}$।',
      steps: [
        '$760\\text{ mmHg} = 1.01325\\times 10^5\\text{ Pa}$।',
      ],
    },
  },
  {
    id: 'q113',
    formulaLabel: 'মোলার গ্যাস ধ্রুবকের SI একক',
    sourceTag: 'JU 25-26 A; JU A 23-24',
    prompt: 'মোলার গ্যাস ধ্রুবক $R$-এর $\\text{SI}$ একক কোনটি?',
    options: [
      '$\\text{erg K}^{-1}\\text{mol}^{-1}$',
      '$\\text{J K}^{-1}\\text{mol}^{-1}$',
      '$\\text{cal m}^{-1}\\text{mol}^{-1}$',
      '$\\text{J K mol}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = \\frac{PV}{nT}$',
      whyThisValue: 'SI এককে শক্তি $\\text{J}$, মোল $\\text{mol}$ ও তাপমাত্রা $\\text{K}$ হওয়ায় $\\text{J K}^{-1}\\text{mol}^{-1}$।',
      steps: [
        '$\\frac{\\text{J}}{\\text{mol}\\cdot\\text{K}} = \\text{J K}^{-1}\\text{mol}^{-1}$।',
      ],
    },
  },
  {
    id: 'q117',
    formulaLabel: 'R-এর অশুদ্ধ মান যাচাই',
    sourceTag: 'RU C 20-21',
    prompt: 'সার্বজনীন গ্যাস ধ্রুবক $R$-এর কোন মানটি সঠিক নয়?',
    options: [
      '$0.082\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1}$',
      '$8.32\\times 10^7\\text{ erg mol}^{-1}\\text{K}^{-1}$',
      '$1.987\\text{ cal mol}^{-1}\\text{K}^{-1}$',
      '$0.8314\\text{ J mol}^{-1}\\text{K}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$',
      whyThisValue: 'SI-তে মান $8.314$ (০.৮৩১৪ নয়) এবং এককে $\\text{K}^{-1}$ থাকে।',
      steps: [
        'সঠিক SI মান $8.314\\text{ J mol}^{-1}\\text{K}^{-1}$।',
      ],
    },
  },
  {
    id: 'q118',
    formulaLabel: 'বোল্টজম্যান ধ্রুবকের একক',
    sourceTag: 'DU A 12-13',
    prompt: 'বোল্টজম্যান ধ্রুবকের ($k$) একক হলো—',
    options: ['$\\text{J/molecule}$', '$\\text{J}\\cdot\\text{s}$', '$\\text{J/K}$', '$\\text{g/cc}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$k = \\frac{R}{N_A}$',
      whyThisValue: '$\\text{J mol}^{-1}\\text{K}^{-1} \\div \\text{mol}^{-1} = \\text{J K}^{-1}$।',
      steps: [
        '$k = 1.38\\times 10^{-23}\\text{ J K}^{-1}$।',
      ],
    },
  },
  {
    id: 'q120',
    formulaLabel: 'লিটার-atm এককে R',
    sourceTag: 'RU H 16-17',
    prompt: 'লিটার-অ্যাটমসফিয়ার পদ্ধতিতে $R$-এর মান কত?',
    options: ['$0.085$', '$0.9$', '$0.0821$', '$1$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R = \\frac{1\\text{ atm}\\times 22.414\\text{ L}}{1\\text{ mol}\\times 273.15\\text{ K}}$',
      whyThisValue: 'লিটার-atm এককে $R = 0.0821\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1}$।',
      steps: [
        '$\\frac{22.414}{273.15} \\approx 0.0821$',
      ],
    },
  },
];

const T12_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q3',
    formulaLabel: 'আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপ',
    sourceTag: 'JnU A 24-25; JU A 23-24',
    prompt: 'আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপ হলো—',
    options: ['$\\frac{1}{2}\\rho^2 c$', '$\\frac{1}{4}\\rho c^2$', '$\\frac{1}{3}\\rho c^2$', '$\\frac{1}{3}\\rho c^3$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = \\frac{1}{3}\\rho c^2$',
      whyThisValue: 'গ্যাসের গতিতত্ত্ব অনুযায়ী চাপ $P = \\frac{1}{3}\\rho c^2$।',
      steps: [
        '$P = \\frac{1}{3}\\frac{mN}{V}c^2 = \\frac{1}{3}\\rho c^2$।',
      ],
    },
  },
  {
    id: 'q4',
    formulaLabel: 'আদর্শ গ্যাসের বৈশিষ্ট্য নয়',
    sourceTag: 'RU C 24-25',
    prompt: 'নিচের কোনটি আদর্শ গ্যাসের বৈশিষ্ট্য নয়?',
    options: [
      'গ্যাস অণুগুলোর মধ্যে কোনো আন্তঃআণবিক বল থাকে না',
      'গ্যাসের আণবিক গতিশক্তি নির্দিষ্ট তাপমাত্রায় সবসময় একই থাকে',
      'গ্যাস অণুগুলোর মধ্যে স্থিতিস্থাপক সংঘর্ষ হয়',
      'গ্যাসের আণবিক গতি ব্রাউনীয় গতির সাথে সম্পর্কিত থাকে',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'গতিতত্ত্বের স্বীকার্যসমূহ',
      whyThisValue: 'ব্রাউনীয় গতি হলো প্রবাহীতে ভাসমান কলয়েড কণার গতি, আদর্শ গ্যাসের বৈশিষ্ট্য নয়।',
      steps: [
        'আদর্শ গ্যাসে আকর্ষণ বল নেই, সংঘর্ষ পূর্ণ স্থিতিস্থাপক এবং $E_k \\propto T$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaLabel: 'আদর্শ গ্যাস বাস্তবে আছে কি',
    sourceTag: 'CU A 13-14',
    prompt: 'নিচের কোনটি আদর্শ গ্যাস?',
    options: ['$\\text{O}_2$', '$\\text{He}$', '$\\text{N}_2$', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'আদর্শ গ্যাস একটি কাল্পনিক মডেল',
      whyThisValue: 'বাস্তবে কোনো গ্যাসই সকল তাপমাত্রা ও চাপে আদর্শ গ্যাস সমীকরণ পুরোপুরি মানে না।',
      steps: [
        '$\\text{O}_2, \\text{He}, \\text{N}_2$ সবই বাস্তব গ্যাস।',
      ],
    },
  },
  {
    id: 'q22',
    formulaLabel: 'ডাল্টনের আংশিক চাপ সূত্র',
    sourceTag: 'JU 25-26 D',
    prompt: 'কোন সূত্রানুসারে শুষ্ক বায়ুতে জলীয় বাষ্প মেশালে ঐ জলীয় বাষ্পের চাপ যোগ হয়ে মোট চাপ বেড়ে যায়?',
    options: ['বয়েলের সূত্র', 'চার্লসের সূত্র', 'গে-লুসাকের সূত্র', 'ডাল্টনের আংশিক চাপ সূত্র'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P_{\\text{মোট}} = P_1 + P_2 + \\dots$',
      whyThisValue: 'ডাল্টনের সূত্র অনুযায়ী মিশ্রণের মোট চাপ উপাদানগুলোর আংশিক চাপের যোগফল।',
      steps: [
        'শুষ্ক বায়ু ও জলীয় বাষ্প পরস্পর বিক্রিয়া না করায় চাপ সরাসরি যোগ হয়।',
      ],
    },
  },
  {
    id: 'q40',
    formulaLabel: 'স্থির তাপমাত্রায় চাপ ও ঘনত্ব',
    sourceTag: 'JU A 23-24',
    prompt: 'স্থির তাপমাত্রায় একটি নির্দিষ্ট ভরের গ্যাসের ক্ষেত্রে কোনটি সঠিক?',
    options: [
      '$\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$',
      '$\\frac{2P_1}{V_2} = \\frac{P_1}{V_1}$',
      '$\\frac{T_1}{T_2} = \\frac{\\rho_1}{\\rho_2}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{1}{3}\\rho c^2 \\Rightarrow P \\propto \\rho$ ($T$ স্থির)',
      whyThisValue: 'তাপমাত্রা স্থির থাকলে $c^2$ ধ্রুবক, তাই চাপ ঘনত্বের সমানুপাতিক।',
      steps: [
        '$\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$।',
      ],
    },
  },
  {
    id: 'q105',
    formulaLabel: 'গতিতত্ত্বের স্বীকার্য নয়',
    sourceTag: 'JU 25-26 D',
    prompt: 'গ্যাসের আণবিক গতিতত্ত্বের স্বীকার্য নয় কোনটি?',
    options: [
      'অণুগুলোর গড় গতিশক্তি কেলভিন তাপমাত্রার সমানুপাতিক',
      'গ্যাসের মোট আয়তনের অধিকাংশ স্থানই খালি',
      'অণুগুলোর মধ্যে পারস্পরিক আকর্ষণ-বিকর্ষণ প্রবল',
      'যেকোনো গ্যাস অসংখ্য ক্ষুদ্র কণিকার সমন্বয়ে গঠিত',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'আদর্শ গ্যাসে আন্তঃআণবিক বল $= 0$',
      whyThisValue: 'গতিতত্ত্ব অনুযায়ী অণুগুলোর মধ্যে কোনো আকর্ষণ বা বিকর্ষণ বল নেই।',
      steps: [
        'তাই “আকর্ষণ-বিকর্ষণ প্রবল” উক্তিটি স্বীকার্য নয়।',
      ],
    },
  },
  {
    id: 'q106',
    formulaLabel: 'গতিতত্ত্বের মূল সমীকরণ',
    sourceTag: 'FET 23-24',
    prompt: 'নিচের কোন সমীকরণটি গ্যাসের গতিতত্ত্ব থেকে উদ্ভূত?',
    options: [
      '$c = \\sqrt{\\frac{3R}{M}}$',
      '$PV = \\frac{2}{3}kT$',
      '$V = \\sqrt{\\frac{8R}{kM}}$',
      '$PV = \\frac{1}{3}mNc^2$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P = \\frac{1}{3}\\frac{mNc^2}{V} \\Rightarrow PV = \\frac{1}{3}mNc^2$',
      whyThisValue: 'বাকি সমীকরণগুলোতে $T$ বা $N$ অনুপস্থিত; কেবল $PV=\\frac{1}{3}mNc^2$ সঠিক।',
      steps: [
        'গতিতত্ত্বের মৌলিক চাপ সমীকরণ $PV = \\frac{1}{3}mNc^2$।',
      ],
    },
  },
  {
    id: 'q133',
    formulaLabel: 'চাপ ও একক আয়তনের গতিশক্তি',
    sourceTag: 'RU C 21-22',
    prompt: 'গ্যাসের চাপ একক আয়তনের গতিশক্তির কত অংশ?',
    options: ['$\\frac{2}{3}$', '$\\frac{3}{2}$', '$\\frac{1}{2}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{1}{3}\\rho c^2 = \\frac{2}{3}\\left(\\frac{1}{2}\\rho c^2\\right) = \\frac{2}{3}\\frac{E_k}{V}$',
      whyThisValue: 'চাপ একক আয়তনের রৈখিক গতিশক্তির $\\frac{2}{3}$ অংশ।',
      steps: [
        '$E_k/V = \\frac{1}{2}\\rho c^2 \\Rightarrow P = \\frac{2}{3}(E_k/V)$।',
      ],
    },
  },
  {
    id: 'q186',
    formulaLabel: 'সংঘর্ষ হার ও চাপ',
    sourceTag: 'KhU A 25-26',
    prompt: 'একটি বদ্ধ পাত্রে গ্যাসের অণুর সঙ্গে দেয়ালের সংঘর্ষ $2$ গুণ বেড়ে গেল। তাপমাত্রা অপরিবর্তিত থাকলে চাপ কত হবে?',
    options: ['একই থাকবে', 'অর্ধেক হবে', 'দ্বিগুণ হবে', 'চারগুণ হবে'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P \\propto \\text{একক সময়ে সংঘর্ষ সংখ্যা}$ ($T$ স্থির)',
      whyThisValue: 'তাপমাত্রা স্থির থাকলে প্রতিটি সংঘর্ষে ভরবেগ পরিবর্তন স্থির, তাই সংঘর্ষ দ্বিগুণ হলে চাপ দ্বিগুণ হবে।',
      steps: [
        '$P \\propto N/V$ এবং সংঘর্ষ হার দ্বিগুণ $\\Rightarrow P$ দ্বিগুণ।',
      ],
    },
  },
];

const T13_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q100',
    formulaLabel: 'অণুর গতিশক্তি শূন্য হওয়ার তাপমাত্রা',
    sourceTag: 'CU A 12-13; JU 25-26 A',
    prompt: 'কোন তাপমাত্রায় গ্যাসের একটি অণুর রৈখিক গতিশক্তি শূন্য হবে?',
    options: ['$298\\text{ K}$', '$116^\\circ\\text{C}$', '$-273^\\circ\\text{C}$', '$0^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k = \\frac{3}{2}kT = 0 \\iff T = 0\\text{ K} = -273^\\circ\\text{C}$',
      whyThisValue: 'পরম শূন্য তাপমাত্রায় ($-273^\\circ\\text{C}$) অণুর রৈখিক গতিশক্তি শূন্য হয়।',
      steps: [
        '$T = 0\\text{ K} = -273^\\circ\\text{C} \\Rightarrow E_k = 0$।',
      ],
    },
  },
  {
    id: 'q128',
    formulaLabel: 'দ্বি-পরমাণুক গ্যাসের গতিশক্তি (JU)',
    sourceTag: 'JU A 24-25',
    prompt: '$27^\\circ\\text{C}$ তাপমাত্রায় $14\\text{ g}$ নাইট্রোজেনের ($\\text{N}_2$) মোট গতিশক্তি কত?',
    options: ['$2.5\\,RT$', '$2\\,RT$', '$1.25\\,RT$', '$5\\,RT$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{f}{2}nRT = \\frac{5}{2}\\frac{w}{M}RT$',
      whyThisValue: '$\\text{N}_2$ দ্বি-পরমাণুক ($f=5$) এবং $n=0.5\\text{ mol}$, ফলে $E=1.25\\,RT$।',
      steps: [
        '$n = \\frac{14}{28} = 0.5\\text{ mol},\\; f = 5$',
        '$E = \\frac{5}{2}\\times 0.5\\,RT = 1.25\\,RT$',
      ],
    },
  },
  {
    id: 'q129',
    formulaLabel: 'স্থির আয়তনে তাপমাত্রা বৃদ্ধি',
    sourceTag: 'GST A 21-22',
    prompt: 'স্থির আয়তনে একটি গ্যাসের তাপমাত্রা বাড়ালে ঐ গ্যাসের—',
    options: ['চাপ ও গতিশক্তি কমবে', 'ঘনত্ব বাড়বে', 'চাপ ও গতিশক্তি বাড়বে', 'ঘনত্ব কমবে'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P \\propto T$ এবং $E_k \\propto T$',
      whyThisValue: 'স্থির আয়তনে ঘনত্ব অপরিবর্তিত থাকে, কিন্তু $T$ বাড়লে চাপ ও গতিশক্তি উভয়ই বাড়ে।',
      steps: [
        '$V$ স্থির $\\Rightarrow \\rho$ স্থির; $T\\uparrow \\Rightarrow P\\uparrow$ ও $E_k\\uparrow$।',
      ],
    },
  },
  {
    id: 'q132',
    formulaLabel: 'গতিশক্তি দ্বিগুণ করার তাপমাত্রা',
    sourceTag: 'JU A 24-25',
    prompt: '$29^\\circ\\text{C}$ তাপমাত্রায় নাইট্রোজেনের মোট গতিশক্তি $E_1$ জুল। কোন তাপমাত্রায় এর মোট গতিশক্তি দ্বিগুণ হবে?',
    options: ['$302\\text{ K}$', '$604\\text{ K}$', '$453\\text{ K}$', '$403\\text{ K}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E \\propto T \\Rightarrow T_2 = 2T_1$',
      whyThisValue: '$T_1 = 29 + 273 = 302\\text{ K}$, দ্বিগুণ করলে $604\\text{ K}$।',
      steps: [
        '$T_2 = 2 \\times 302 = 604\\text{ K}$',
      ],
    },
  },
  {
    id: 'q135',
    formulaLabel: '১ মোল গ্যাসের রৈখিক গতিশক্তি',
    sourceTag: 'JU A 23-24',
    prompt: '$T$ পরম তাপমাত্রায় এক গ্রাম-অণু (১ মোল) গ্যাসের রৈখিক গতিশক্তি কত?',
    options: ['$\\frac{3}{5}RT$', '$\\frac{3}{2}RT$', '$\\frac{4}{3}RT$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E_k = \\frac{3}{2}nRT$ ($n=1$)',
      whyThisValue: 'এক মোল গ্যাসের গড় রৈখিক গতিশক্তি সর্বদা $\\frac{3}{2}RT$।',
      steps: [
        '$n = 1 \\Rightarrow E_k = \\frac{3}{2}RT$।',
      ],
    },
  },
  {
    id: 'q137',
    formulaLabel: 'দুই গ্যাসের গতিশক্তি সমান শর্ত',
    sourceTag: 'JU A 23-24; RU C 17-18',
    prompt: 'দুইটি আদর্শ গ্যাসের গড় রৈখিক গতিশক্তি কখন সমান হয়?',
    options: ['চাপ সমান থাকলে', 'তাপমাত্রা সমান হলে', 'আণবিক ভর সমান হলে', 'আয়তন সমান হলে'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E_k = \\frac{3}{2}kT \\Rightarrow E_k \\propto T$',
      whyThisValue: 'গ্যাসের গড় গতিশক্তি শুধু পরম তাপমাত্রার ওপর নির্ভর করে।',
      steps: [
        'তাপমাত্রা সমান হলেই যেকোনো দুটি আদর্শ গ্যাসের গড় রৈখিক গতিশক্তি সমান।',
      ],
    },
  },
  {
    id: 'q140',
    formulaLabel: 'দ্বি-পরমাণুক অণুর মোট শক্তি',
    sourceTag: 'JU A 20-21; DU A 15-16',
    prompt: 'দ্বি-পরমাণুক গ্যাসের একটি অণুর মোট গতিশক্তির পরিমাণ কত?',
    options: ['$\\frac{3}{4}kT$', '$\\frac{3}{2}kT$', '$\\frac{5}{2}kT$', '$\\frac{7}{2}kT$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{f}{2}kT$ ($f = 5$)',
      whyThisValue: 'দ্বি-পরমাণুক গ্যাসের স্বাধীনতার মাত্রা $5$, তাই মোট শক্তি $\\frac{5}{2}kT$।',
      steps: [
        '$f = 5 \\Rightarrow E = 5\\times\\frac{1}{2}kT = \\frac{5}{2}kT$।',
      ],
    },
  },
  {
    id: 'q142',
    formulaLabel: '২৭°C-এ হিলিয়াম অণুর গতিশক্তি',
    sourceTag: 'DU A 11-12',
    prompt: 'একটি পাত্রে $27^\\circ\\text{C}$ তাপমাত্রায় হিলিয়াম গ্যাস আছে। একটি হিলিয়াম অণুর গড় গতিশক্তি কত? ($k = 1.38\\times 10^{-23}\\text{ J/K}$)',
    options: ['$6.21\\times 10^{-21}\\text{ J}$', '$5.6\\times 10^{-22}\\text{ J}$', '$1.9\\times 10^{-21}\\text{ J}$', '$2\\times 10^{-21}\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E_k = \\frac{3}{2}kT$',
      whyThisValue: '$1.5\\times 1.38\\times 10^{-23}\\times 300 = 6.21\\times 10^{-21}\\text{ J}$।',
      steps: [
        '$T = 300\\text{ K}$',
        '$E_k = 450 \\times 1.38\\times 10^{-23} = 6.21\\times 10^{-21}\\text{ J}$',
      ],
    },
  },
  {
    id: 'q185',
    formulaLabel: 'ত্রি-পরমাণুক গ্যাসের γ',
    sourceTag: 'CU A 25-26',
    prompt: 'ত্রি-পারমাণবিক গ্যাসের স্থির চাপ ও স্থির আয়তনে মোলার আপেক্ষিক তাপের অনুপাত ($\\gamma$) কত?',
    options: ['$1.33$', '$1.40$', '$1.21$', '$1.67$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\gamma = 1 + \\frac{2}{f}$ ($f=6$)',
      whyThisValue: 'ত্রি/বহু-পরমাণুক গ্যাসে $f=6$, ফলে $\\gamma = 1 + \\frac{2}{6} = 1.33$।',
      steps: [
        '$\\gamma = 1 + \\frac{2}{6} = \\frac{4}{3} \\approx 1.33$।',
      ],
    },
  },
  {
    id: 'q187',
    formulaLabel: 'দ্বি-পরমাণুক গ্যাসের স্বাধীনতার মাত্রা',
    sourceTag: 'CU A 16-17; JU A 21-22',
    prompt: 'মুক্ত হাইড্রোজেন বা যেকোনো দ্বি-পারমাণবিক গ্যাসের স্বাধীনতার মাত্রা কত?',
    options: ['$3$', '$8$', '$4$', '$5$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'এক-পরমাণুক $3$, দ্বি-পরমাণুক $5$, বহু-পরমাণুক $6$',
      whyThisValue: 'দ্বি-পরমাণুক অণুতে $3$টি রৈখিক ও $2$টি ঘূর্ণন মিলে মোট $5$টি স্বাধীনতার মাত্রা।',
      steps: [
        '$f = 3 + 2 = 5$।',
      ],
    },
  },
];

const T14_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q57',
    formulaLabel: 'চাপ ৯ গুণ বৃদ্ধি পেলে RMS বেগ',
    sourceTag: 'DU A 14-15',
    prompt: 'স্থির আয়তনের সিলিন্ডারে আদর্শ গ্যাসের অণুগুলোর RMS বেগ $u$। তাপ প্রয়োগে চাপ $9$ গুণ বৃদ্ধি পেলে পরিবর্তিত RMS বেগ কত?',
    options: ['$9u$', '$6u$', '$\\frac{\\sqrt{3}}{2}u$', '$\\sqrt{10}u$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P_2 = P_1 + 9P_1 = 10P_1,\\quad c_{\\text{rms}} \\propto \\sqrt{P}$',
      whyThisValue: '“৯ গুণ বৃদ্ধি” মানে নতুন চাপ $10P_1$, তাই বেগ $\\sqrt{10}u$।',
      steps: [
        '$P_2 = P_1 + 9P_1 = 10P_1$',
        '$c_2 = \\sqrt{\\frac{10P_1}{P_1}}\\,u = \\sqrt{10}u$',
      ],
    },
  },
  {
    id: 'q127',
    formulaLabel: 'তাপমাত্রা ৪ গুণে RMS বেগ',
    sourceTag: 'JU A 24-25; DU A 20-21',
    prompt: 'কোনো আদর্শ গ্যাসের তাপমাত্রা কেলভিন স্কেলে চারগুণ করলে তার অণুগুলোর RMS বেগ কত গুণ হবে?',
    options: ['$4$', '$2$', '$1.41$', '$3$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$c_{\\text{rms}} \\propto \\sqrt{T}$',
      whyThisValue: 'তাপমাত্রা $4$ গুণ হলে বেগ $\\sqrt{4} = 2$ গুণ হয়।',
      steps: [
        '$\\frac{c_2}{c_1} = \\sqrt{\\frac{4T}{T}} = 2$',
      ],
    },
  },
  {
    id: 'q154',
    formulaLabel: 'RMS বেগের সূত্র',
    sourceTag: 'JnU A 25-26',
    prompt: 'মূল গড় বর্গবেগের ($c_{\\text{rms}}$) সাথে পরম তাপমাত্রা $T$-এর সম্পর্ক কোনটি?',
    options: [
      '$c = \\frac{3}{2}RT$',
      '$c = \\sqrt{\\frac{3RT}{M}}$',
      '$c = \\sqrt{\\frac{3RT}{2M}}$',
      '$c = \\sqrt{\\frac{3RT}{4M}}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$',
      whyThisValue: 'আদর্শ গ্যাসের মূল গড় বর্গবেগের সূত্র $\\sqrt{\\frac{3RT}{M}}$।',
      steps: [
        '$P = \\frac{1}{3}\\rho c^2$ ও $PM = \\rho RT$ থেকে $c = \\sqrt{\\frac{3RT}{M}}$।',
      ],
    },
  },
  {
    id: 'q157',
    formulaLabel: 'RMS বেগ দ্বিগুণ করার তাপমাত্রা',
    sourceTag: 'GST A 24-25',
    prompt: '$27^\\circ\\text{C}$ তাপমাত্রার গ্যাসকে কত তাপমাত্রায় নেওয়া হলে মূল গড় বর্গবেগ দ্বিগুণ হবে?',
    options: ['$54^\\circ\\text{C}$', '$927^\\circ\\text{C}$', '$27^\\circ\\text{C}$', '$540^\\circ\\text{C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T_2 = k^2 T_1$',
      whyThisValue: '$T_2 = 4\\times 300 = 1200\\text{ K} = 927^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 300\\text{ K} \\Rightarrow T_2 = 4\\times 300 = 1200\\text{ K}$',
        '$1200 - 273 = 927^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q162',
    formulaLabel: 'O₂ ও H₂ সমান RMS বেগ',
    sourceTag: 'GST A 23-24',
    prompt: 'কত তাপমাত্রায় অক্সিজেন অণুর মূল গড় বর্গবেগ $-100^\\circ\\text{C}$ তাপমাত্রায় হাইড্রোজেন অণুর মূল গড় বর্গবেগের সমান হবে?',
    options: ['$27.68\\text{ K}$', '$227.8\\text{ K}$', '$276.8\\text{ K}$', '$2768\\text{ K}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{T_{\\text{O}_2}}{M_{\\text{O}_2}} = \\frac{T_{\\text{H}_2}}{M_{\\text{H}_2}}$',
      whyThisValue: '$T_{\\text{O}_2} = 16\\times (-100+273) = 16\\times 173 = 2768\\text{ K}$।',
      steps: [
        '$\\frac{T_{\\text{O}_2}}{32} = \\frac{173}{2}$',
        '$T_{\\text{O}_2} = 16 \\times 173 = 2768\\text{ K}$',
      ],
    },
  },
  {
    id: 'q163',
    formulaLabel: 'পাঁচটি বেগের RMS মান',
    sourceTag: 'JU A 24-25',
    prompt: 'পাঁচটি বস্তুর বেগ $2v, \\sqrt{6}v, 3v, 4v, 5v$। বস্তুগুলোর গড় বর্গের বর্গমূল কত $v$?',
    options: ['$\\sqrt{11}$', '$\\sqrt{12}$', '$\\sqrt{10}$', '$\\sqrt{13}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$c_{\\text{rms}} = \\sqrt{\\frac{\\sum c_i^2}{n}}$',
      whyThisValue: 'বর্গগুলোর যোগফল $4+6+9+16+25=60$, $5$ দিয়ে ভাগ করলে $\\sqrt{12}v$।',
      steps: [
        '$\\sqrt{\\frac{4+6+9+16+25}{5}}\\,v = \\sqrt{\\frac{60}{5}}\\,v = \\sqrt{12}v$',
      ],
    },
  },
  {
    id: 'q165',
    formulaLabel: 'SI এককে O₂-এর RMS বেগ',
    sourceTag: 'JU A 24-25',
    prompt: '$32\\text{ K}$ তাপমাত্রায় অক্সিজেন গ্যাসের RMS বেগ SI এককে কত $\\text{m s}^{-1}$?',
    options: ['$\\sqrt{R}$', '$\\sqrt{6R}$', '$\\sqrt{3R\\times 10^3}$', '$\\sqrt{3R}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ ($M = 32\\times 10^{-3}\\text{ kg/mol}$)',
      whyThisValue: '$32$ কেটে গিয়ে নিচের $10^{-3}$ উপরে $10^3$ হয়: $\\sqrt{3R\\times 10^3}$।',
      steps: [
        '$c_{\\text{rms}} = \\sqrt{\\frac{3R\\times 32}{32\\times 10^{-3}}} = \\sqrt{3R\\times 10^3}$',
      ],
    },
  },
  {
    id: 'q170',
    formulaLabel: 'ম্যাক্সওয়েলের সম্ভাব্যতম বেগ',
    sourceTag: 'RU C 22-23; JU A 14-15',
    prompt: 'ম্যাক্সওয়েলের সম্ভাব্যতম বেগ ($\\alpha$)-এর ক্ষেত্রে কোনটি সঠিক?',
    options: [
      '$\\alpha = \\sqrt{\\frac{RT}{M}}$',
      '$\\alpha = \\sqrt{\\frac{2RT}{M}}$',
      '$\\alpha = \\sqrt{\\frac{3RT}{M}}$',
      '$\\alpha = \\sqrt{\\frac{4RT}{M}}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\alpha = c_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$',
      whyThisValue: 'সম্ভাব্যতম বেগে লবে $2RT$, আর RMS বেগে $3RT$ থাকে।',
      steps: [
        '$c_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$।',
      ],
    },
  },
  {
    id: 'q172',
    formulaLabel: '120 K থেকে 480 K RMS বেগ',
    sourceTag: 'CU A 18-19',
    prompt: 'কোনো আদর্শ গ্যাসের তাপমাত্রা $120\\text{ K}$ থেকে $480\\text{ K}$-এ উন্নীত করা হলো। $120\\text{ K}$-এ RMS বেগ $v$ হলে $480\\text{ K}$-এ কত হবে?',
    options: ['$4v$', '$2v$', '$\\frac{v}{2}$', '$\\frac{v}{4}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{c_2}{c_1} = \\sqrt{\\frac{T_2}{T_1}}$',
      whyThisValue: '$\\frac{480}{120} = 4$, বর্গমূল করলে $2v$।',
      steps: [
        '$c_2 = \\sqrt{\\frac{480}{120}}\\,v = \\sqrt{4}\\,v = 2v$',
      ],
    },
  },
  {
    id: 'q175',
    formulaLabel: 'STP-এর দ্বিগুণ RMS বেগ তাপমাত্রা',
    sourceTag: 'RU H 14-15',
    prompt: 'স্থির চাপে কত তাপমাত্রায় কোনো গ্যাস অণুর RMS বেগ স্বাভাবিক চাপ ও তাপমাত্রার RMS বেগের দ্বিগুণ হবে?',
    options: ['$1000\\text{ K}$', '$1092\\text{ K}$', '$2000\\text{ K}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T_2 = 4T_0 = 4\\times 273\\text{ K}$',
      whyThisValue: '$4\\times 273 = 1092\\text{ K}$।',
      steps: [
        '$T_2 = 2^2 \\times 273 = 1092\\text{ K}$',
      ],
    },
  },
  {
    id: 'q177',
    formulaLabel: 'H₂ ও O₂-এর RMS বেগ অনুপাত',
    sourceTag: 'DU A 08-09; DU A 04-05',
    prompt: 'একই তাপমাত্রায় $\\text{H}_2$ ও $\\text{O}_2$ গ্যাসের RMS বেগের অনুপাত কত?',
    options: ['$1:8$', '$4:1$', '$1:4$', '$8:1$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{c_{\\text{H}_2}}{c_{\\text{O}_2}} = \\sqrt{\\frac{M_{\\text{O}_2}}{M_{\\text{H}_2}}}$',
      whyThisValue: '$\\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4$, অর্থাৎ $4:1$।',
      steps: [
        '$\\frac{c_{\\text{H}_2}}{c_{\\text{O}_2}} = \\sqrt{\\frac{32}{2}} = 4:1$',
      ],
    },
  },
];

const T15_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q109',
    formulaLabel: 'গড় মুক্তপথ গণনা (ক্লসিয়াস)',
    sourceTag: 'DU A 16-17',
    prompt: 'একটি গ্যাস অণুর ব্যাস $2\\times 10^{-8}\\text{ cm}$ এবং প্রতি ঘন সেন্টিমিটারে অণুর সংখ্যা $3\\times 10^{19}$ হলে গড় মুক্তপথ কত?',
    options: ['$3\\times 10^{-3}\\text{ cm}$', '$3\\times 10^{-4}\\text{ cm}$', '$2.65\\times 10^{-5}\\text{ cm}$', '$3\\times 10^{-6}\\text{ cm}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\lambda = \\frac{1}{\\pi d^2 n}$',
      whyThisValue: '$\\frac{1}{3.14\\times 4\\times 10^{-16}\\times 3\\times 10^{19}} = \\frac{1}{37.68\\times 10^3} \\approx 2.65\\times 10^{-5}\\text{ cm}$।',
      steps: [
        '$d^2 n = 4\\times 10^{-16}\\times 3\\times 10^{19} = 1.2\\times 10^4$',
        '$\\lambda = \\frac{1}{3.14\\times 1.2\\times 10^4} \\approx 2.65\\times 10^{-5}\\text{ cm}$',
      ],
    },
  },
  {
    id: 'q110',
    formulaLabel: 'কঠিন পদার্থের কম্পন গতি',
    sourceTag: 'DU A 06-07',
    prompt: 'নিচের কোন বস্তুর কণাগুলোর শুধুমাত্র কম্পন-গতি রয়েছে?',
    options: ['$\\text{NaCl}(s)$', '$\\text{H}_2\\text{O}(l)$', '$\\text{H}_2\\text{O}(g)$', '$\\text{H}_2(g)$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'কঠিন পদার্থে কণাগুলো কেবল নিজ অবস্থানে কম্পিত হয়',
      whyThisValue: '$\\text{NaCl}(s)$ কঠিন হওয়ায় এর কণাগুলোর স্থানান্তর গতি নেই, শুধু কম্পন গতি আছে।',
      steps: [
        'কঠিন ($s$) পদার্থের অণু/আয়ন কেবল সাম্যাবস্থার দুদিকে কম্পিত হয়।',
      ],
    },
  },
  {
    id: 'q111',
    formulaLabel: 'STP-তে H₂-এর গড় মুক্তপথ',
    sourceTag: 'DU A 05-06',
    prompt: 'স্বাভাবিক তাপমাত্রা ও চাপে (STP) হাইড্রোজেন অণুর গড় মুক্তপথ প্রায়—',
    options: ['$10^9\\text{ m}$', '$10^{-7}\\text{ m}$', '$10^5\\text{ m}$', '$10^4\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'STP-তে $\\lambda_{\\text{H}_2} \\approx 10^{-7}\\text{ m}$ ($100\\text{ nm}$)',
      whyThisValue: 'স্বাভাবিক তাপমাত্রা ও চাপে গ্যাসের গড় মুক্তপথ $10^{-7}\\text{ m}$ ক্রমের হয়।',
      steps: [
        'STP-তে হাইড্রোজেন অণুর গড় মুক্তপথ প্রায় $10^{-7}\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q182',
    formulaLabel: 'গড় মুক্তপথ ও ঘনত্ব (JU)',
    sourceTag: 'JU 25-26 A; JnU A 16-17',
    prompt: 'গ্যাসের অণুর গড় মুক্তপথ তার ঘনত্বের—',
    options: ['বর্গের সমানুপাতিক', 'সমানুপাতিক', 'ব্যস্তানুপাতিক', 'বর্গমূলের ব্যস্তানুপাতিক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\lambda \\propto \\frac{1}{\\rho}$',
      whyThisValue: 'ঘনত্ব বাড়লে একক আয়তনে অণু বাড়ে ও সংঘর্ষ দ্রুত হয়, তাই গড় মুক্তপথ কমে।',
      steps: [
        '$\\lambda = \\frac{m}{\\sqrt{2}\\pi d^2 \\rho} \\Rightarrow \\lambda \\propto \\frac{1}{\\rho}$।',
      ],
    },
  },
  {
    id: 'q183',
    formulaLabel: 'গড় মুক্তপথ ও ঘনত্বের সমীকরণ',
    sourceTag: 'GST A 22-23',
    prompt: 'গ্যাসের অণুর গড় মুক্তপথ ($\\lambda$) ও ঘনত্ব ($\\rho$)-এর মধ্যে সম্পর্ক—',
    options: ['$\\lambda \\propto \\rho$', '$\\lambda \\propto \\frac{1}{\\rho}$', '$\\lambda \\propto \\frac{1}{\\rho^2}$', '$\\lambda \\propto \\rho^2$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\lambda \\propto \\frac{1}{\\rho}$',
      whyThisValue: 'গড় মুক্তপথ ঘনত্বের ব্যস্তানুপাতিক।',
      steps: [
        '$\\lambda \\propto \\frac{1}{n} \\propto \\frac{1}{\\rho}$।',
      ],
    },
  },
  {
    id: 'q190',
    formulaLabel: 'অসম্পৃক্ত বাষ্পের ধর্ম',
    sourceTag: 'RU C 22-23',
    prompt: 'অসম্পৃক্ত বাষ্পের ক্ষেত্রে কোনটি সঠিক নয়?',
    options: [
      'অসম্পৃক্ত বাষ্প বয়েলের সূত্র মানে',
      'অসম্পৃক্ত বাষ্প আবদ্ধ স্থানে তৈরি হয়',
      'তাপমাত্রা বৃদ্ধি করে অসম্পৃক্ত বাষ্পকে সম্পৃক্ত বাষ্পে পরিণত করা যায়',
      'অসম্পৃক্ত বাষ্প চার্লসের সূত্র মেনে চলে',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'তাপমাত্রা কমালে অসম্পৃক্ত বাষ্প সম্পৃক্ত হয়',
      whyThisValue: 'তাপমাত্রা বাড়ালে বাষ্প আরও অসম্পৃক্ত হয়; সম্পৃক্ত করতে তাপমাত্রা কমাতে হয়।',
      steps: [
        'তাপমাত্রা বৃদ্ধি করলে সম্পৃক্ত বাষ্পচাপ বাড়ে, তাই বাষ্প সম্পৃক্ত হয় না।',
      ],
    },
  },
  {
    id: 'q191',
    formulaLabel: '০°C তাপমাত্রায় পানি বাষ্পীভবন',
    sourceTag: 'JU A 24-25',
    prompt: '$0^\\circ\\text{C}$ তাপমাত্রায় পানিকে বাষ্পীভূত করা যেতে পারে, যদি পারিপার্শ্বিক চাপ হয়—',
    options: ['$760\\text{ mmHg}$', '$76\\text{ mmHg}$', '$40\\text{ mmHg}$', '$4\\text{ mmHg}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$0^\\circ\\text{C}$-এ পানির সম্পৃক্ত বাষ্পচাপ $\\approx 4.6\\text{ mmHg}$',
      whyThisValue: 'পারিপার্শ্বিক চাপ $4.6\\text{ mmHg}$-এর কম (যেমন $4\\text{ mmHg}$) হলে $0^\\circ\\text{C}$-এও পানি ফুটতে/বাষ্পীভূত হতে পারে।',
      steps: [
        'বায়ুচাপ $\\le 4.6\\text{ mmHg}$ হতে হবে $\\Rightarrow 4\\text{ mmHg}$।',
      ],
    },
  },
  {
    id: 'q203',
    formulaLabel: 'সম্পৃক্ত বাষ্পের গ্যাস সূত্র',
    sourceTag: 'JU A 21-22',
    prompt: 'সম্পৃক্ত বাষ্প কোন সূত্র মেনে চলে?',
    options: ['বয়েলের সূত্র', 'চার্লসের সূত্র', 'উভয়টি', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'সম্পৃক্ত বাষ্প বয়েল ও চার্লস কোনোটিই মানে না',
      whyThisValue: 'অসম্পৃক্ত বাষ্প বয়েল ও চার্লসের সূত্র মানলেও সম্পৃক্ত বাষ্প কোনোটিই মানে না।',
      steps: [
        'সম্পৃক্ত বাষ্পচাপ আয়তনের ওপর নির্ভরশীল নয়।',
      ],
    },
  },
];

const T16_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q194',
    formulaLabel: 'হাইগ্রোমিটার পার্থক্য হঠাৎ কমে গেলে',
    sourceTag: 'BUP 25-26 FST',
    prompt: 'শুষ্ক ও সিক্ত বাল্ব আর্দ্রতামাপক যন্ত্রে থার্মোমিটার দুটির তাপমাত্রা পার্থক্য হঠাৎ কমে গেলে কী বোঝায়?',
    options: ['বাতাস শুষ্ক', 'বৃষ্টি হতে পারে', 'ঝড় হতে পারে', 'বাতাস আর্দ্র'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\Delta\\theta$ হঠাৎ কম $\\to$ ঝড়; ধীরে কম $\\to$ বৃষ্টি',
      whyThisValue: 'তাপমাত্রার পার্থক্য হঠাৎ কমে গেলে জলীয় বাষ্প দ্রুত বেড়ে ঝড়ের পূর্বাভাস দেয়।',
      steps: [
        'হঠাৎ হ্রাস $=$ ঝড়; ধীরে হ্রাস $=$ বৃষ্টি।',
      ],
    },
  },
  {
    id: 'q195',
    formulaLabel: 'আর্দ্রতা পরিমাপক যন্ত্র',
    sourceTag: 'JnU A 24-25',
    prompt: 'বায়ুর জলীয় বাষ্পের পরিমাণ মাপার জন্য কোন যন্ত্র ব্যবহৃত হয়?',
    options: ['ব্যারোমিটার', 'হাইগ্রোমিটার', 'ভোল্টমিটার', 'থার্মোমিটার'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'হাইগ্রোমিটার (Hygrometer) = আর্দ্রতামাপক যন্ত্র',
      whyThisValue: 'বায়ুর আর্দ্রতা বা জলীয় বাষ্প পরিমাপে হাইগ্রোমিটার ব্যবহৃত হয়।',
      steps: [
        'ব্যারোমিটার বায়ুচাপ ও হাইগ্রোমিটার আর্দ্রতা মাপে।',
      ],
    },
  },
  {
    id: 'q197',
    formulaLabel: 'আপেক্ষিক আর্দ্রতা ও বাষ্পায়ন',
    sourceTag: 'BUP FST 21-22',
    prompt: 'বায়ুর আপেক্ষিক আর্দ্রতা হ্রাস পেলে বাষ্পায়নের কিরূপ পরিবর্তন হবে?',
    options: ['দ্রুত', 'অতি ধীরে', 'ধীরে', 'অপরিবর্তিত'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'বাষ্পায়নের হার $\\propto (100\\% - R)$',
      whyThisValue: 'আপেক্ষিক আর্দ্রতা কম হলে বাতাস শুষ্ক থাকে, ফলে বাষ্পায়ন দ্রুত হয়।',
      steps: [
        'কম আর্দ্রতা $\\Rightarrow$ বাতাসে জলীয় বাষ্প ধারণক্ষমতা বেশি $\\Rightarrow$ দ্রুত বাষ্পায়ন।',
      ],
    },
  },
  {
    id: 'q198',
    formulaLabel: 'পরম আর্দ্রতার সংজ্ঞা',
    sourceTag: 'RU C 23-24; RU C 21-22',
    prompt: 'কোনো স্থানের বায়ুর প্রতি একক আয়তনে উপস্থিত জলীয় বাষ্পের ভরকে ঐ স্থানের কী বলে?',
    options: ['আর্দ্রতা', 'শিশিরাঙ্ক', 'পরম আর্দ্রতা', 'আপেক্ষিক আর্দ্রতা'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'পরম আর্দ্রতা $= \\frac{\\text{জলীয় বাষ্পের ভর}}{\\text{বায়ুর আয়তন}}$ ($\\text{kg m}^{-3}$)',
      whyThisValue: 'একক আয়তনের বায়ুতে উপস্থিত জলীয় বাষ্পের ভরকেই পরম আর্দ্রতা বলে।',
      steps: [
        'SI একক $\\text{kg m}^{-3}$।',
      ],
    },
  },
  {
    id: 'q199',
    formulaLabel: 'আপেক্ষিক আর্দ্রতা থেকে F নির্ণয়',
    sourceTag: 'GST A 21-22',
    prompt: '$27^\\circ\\text{C}$ তাপমাত্রায় বায়ুর আপেক্ষিক আর্দ্রতা $70\\%$ এবং শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পচাপ $14\\times 10^{-3}\\text{ mHg}$ হলে ঐ তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ কত?',
    options: ['$12\\times 10^{-3}$', '$16\\times 10^{-3}$', '$20\\times 10^{-3}$', '$22\\times 10^{-3}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R = \\frac{f}{F}\\times 100\\% \\Rightarrow F = \\frac{100f}{R}$',
      whyThisValue: '$F = \\frac{14\\times 10^{-3}\\times 100}{70} = 20\\times 10^{-3}\\text{ mHg}$।',
      steps: [
        '$0.7 = \\frac{14\\times 10^{-3}}{F}$',
        '$F = \\frac{14\\times 10^{-3}}{0.7} = 20\\times 10^{-3}\\text{ mHg}$',
      ],
    },
  },
  {
    id: 'q204',
    formulaLabel: 'হাইগ্রোমিটারে অধিক পার্থক্য',
    sourceTag: 'JU A 19-20; RU H 15-16',
    prompt: 'শুষ্ক ও সিক্ত হাইগ্রোমিটার বাল্বের মধ্যে তাপমাত্রার পার্থক্য অধিক নির্দেশ করলে কী বোঝায়?',
    options: ['উচ্চ আপেক্ষিক আর্দ্রতা', 'নিম্ন আপেক্ষিক আর্দ্রতা', 'উচ্চ শিশিরাঙ্ক', 'নিম্ন শিশিরাঙ্ক'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta\\theta$ বেশি $\\iff$ দ্রুত বাষ্পায়ন $\\iff$ নিম্ন আপেক্ষিক আর্দ্রতা',
      whyThisValue: 'শুষ্ক বাতাসে সিক্ত বাল্ব বেশি ঠান্ডা হয় বলে পার্থক্য বেশি দেখায়।',
      steps: [
        'বেশি পার্থক্য $=$ শুষ্ক আবহাওয়া $=$ নিম্ন আপেক্ষিক আর্দ্রতা।',
      ],
    },
  },
  {
    id: 'q205',
    formulaLabel: 'বাষ্পায়নের নির্ধারক নয়',
    sourceTag: 'JU A 18-19',
    prompt: 'প্রচলিত পাঠ্যপুস্তক অনুযায়ী নিচের কোনটির ওপর বাষ্পায়ন নির্ভর করে না?',
    options: ['তরলের প্রকৃতি', 'বায়ুর তাপমাত্রা', 'তরলের তাপমাত্রা', 'বায়ুর আর্দ্রতা'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'বাষ্পায়ন নির্ভর করে: তরলের প্রকৃতি, তরলের তাপমাত্রা, ক্ষেত্রফল, চাপ, বায়ুপ্রবাহ ও আর্দ্রতা',
      whyThisValue: 'HSC পদার্থবিজ্ঞান তালিকায় তরলের তাপমাত্রা আছে, বায়ুর তাপমাত্রা নেই।',
      steps: [
        'ভর্তি পরীক্ষার মানদণ্ডে সঠিক উত্তর: বায়ুর তাপমাত্রা।',
      ],
    },
  },
  {
    id: 'q207',
    formulaLabel: 'পর্বতের চূড়ায় পানির স্ফুটনাঙ্ক',
    sourceTag: 'DU A 09-10',
    prompt: 'কোনো ব্যক্তি পর্বতের চূড়ায় পানি ফোটাতে চাইলে পানির পাত্রকে যে তাপমাত্রায় উত্তপ্ত করতে হবে তা—',
    options: ['$100^\\circ\\text{C}$-এর বেশি', '$100^\\circ\\text{C}$-এর কম', 'ঠিক $100^\\circ\\text{C}$', 'নির্ণয় করা সম্ভব নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'উচ্চতা$\\uparrow \\Rightarrow$ বায়ুচাপ$\\downarrow \\Rightarrow$ স্ফুটনাঙ্ক$\\downarrow$',
      whyThisValue: 'পর্বতের চূড়ায় বায়ুচাপ কম হওয়ায় পানি $100^\\circ\\text{C}$-এর কম তাপমাত্রায় ফোটে।',
      steps: [
        'চাপ কমলে তরলের স্ফুটনাঙ্ক কমে যায়।',
      ],
    },
  },
];

export const CH10_IDEAL_GAS_GENERATORS: Record<number, TypeGenerator> = {
  9: () => buildStaticDeck(9, 'phy-gas', T9_SPECS),
  10: () => buildStaticDeck(10, 'phy-gas', T10_SPECS),
  11: () => buildStaticDeck(11, 'phy-gas', T11_SPECS),
  12: () => buildStaticDeck(12, 'phy-gas', T12_SPECS),
  13: () => buildStaticDeck(13, 'phy-gas', T13_SPECS),
  14: () => buildStaticDeck(14, 'phy-gas', T14_SPECS),
  15: () => buildStaticDeck(15, 'phy-gas', T15_SPECS),
  16: () => buildStaticDeck(16, 'phy-gas', T16_SPECS),
};

// ============================================================================
// 3-STAGE SMART PRACTICE PARAMETRIC GENERATORS (6 PATTERNS PER TYPE = 48 TOTAL)
// Calculator-free Varsity 'A' Unit numbers, 4 unique options, zero NaN.
// ============================================================================

const SMART_T9: readonly SmartPatternDef[] = [
  {
    id: 'g9-boyle-p2',
    label: 'বয়েলের সূত্রে চূড়ান্ত চাপ',
    generate: (stage, rng = Math.random) => {
      const p1 = pickOne([4, 6, 8, 9, 12], rng);
      const k = pickOne([2, 3, 4], rng);
      // ensure clean division
      const p1Clean = p1 % k === 0 ? p1 : k * 3;
      const p2 = p1Clean / k;
      return buildSmartMcq({
        signature: `sg9-bp-${p1Clean}-${k}`,
        typeId: 9,
        formulaIndex: 0,
        formulaLabel: 'বয়েলের সূত্র',
        prompt: `সমোষ্ণ প্রক্রিয়ায় $${p1Clean}\\times 10^5\\text{ Pa}$ চাপের একটি গ্যাসকে $${k}$ গুণ আয়তনে প্রসারিত করলে চূড়ান্ত চাপ কত?`,
        correct: `$${p2}\\times 10^5\\text{ Pa}$`,
        distractors: [`$${p1Clean * k}\\times 10^5\\text{ Pa}$`, `$${p2 + 1}\\times 10^5\\text{ Pa}$`, `$${p2 + 2}\\times 10^5\\text{ Pa}$`],
        explanation: {
          formulaUsed: '$P_1V_1 = P_2V_2$',
          whyThisValue: `আয়তন $${k}$ গুণ হলে চাপ $\\frac{1}{${k}}$ অংশ হয়: $${p2}\\times 10^5\\text{ Pa}$।`,
          steps: [
            `$P_2 = \\frac{${p1Clean}\\times 10^5}{${k}} = ${p2}\\times 10^5\\text{ Pa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g9-boyle-dp',
    label: 'চাপ বৃদ্ধির পরিমাণ (ΔP)',
    generate: (stage, rng = Math.random) => {
      const n = pickOne([3, 4, 5, 6], rng);
      const v2 = pickOne([0.5, 1, 2], rng);
      const v1 = n * v2;
      const p1 = pickOne([1, 2], rng);
      const p2 = p1 * n;
      const dp = p2 - p1;
      return buildSmartMcq({
        signature: `sg9-dp-${n}-${p1}-${v2}`,
        typeId: 9,
        formulaIndex: 0,
        formulaLabel: 'চাপ বৃদ্ধি (ΔP)',
        prompt: `স্থির তাপমাত্রায় $${p1}\\text{ atm}$ চাপে $${v1}\\text{ L}$ গ্যাসকে সংকুচিত করে $${v2}\\text{ L}$ করতে চাপ বৃদ্ধির পরিমাণ ($\\Delta P$) কত?`,
        correct: `$${dp}\\text{ atm}$`,
        distractors: [`$${p2}\\text{ atm}$`, `$${dp + 1}\\text{ atm}$`, `$${Math.max(1, dp - 1)}\\text{ atm}$`],
        explanation: {
          formulaUsed: '$P_2 = \\frac{P_1V_1}{V_2},\\quad \\Delta P = P_2 - P_1$',
          whyThisValue: `চূড়ান্ত চাপ $${p2}\\text{ atm}$, তাই বৃদ্ধি $${p2}-${p1}=${dp}\\text{ atm}$।`,
          steps: [
            `$P_2 = \\frac{${p1}\\times ${v1}}{${v2}} = ${p2}\\text{ atm}$`,
            `$\\Delta P = ${p2} - ${p1} = ${dp}\\text{ atm}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g9-charles-c',
    label: 'চার্লস সূত্রে শেষ সেলসিয়াস তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const c1 = pickOne([27, 17, 7, 13], rng);
      const t1 = c1 + 273;
      const mult = pickOne([2, 3], rng);
      const t2 = t1 * mult;
      const c2 = t2 - 273;
      return buildSmartMcq({
        signature: `sg9-ch-${c1}-${mult}`,
        typeId: 9,
        formulaIndex: 1,
        formulaLabel: 'চার্লসের সূত্র',
        prompt: `স্থির চাপে $${c1}^\\circ\\text{C}$ তাপমাত্রার কোনো গ্যাসের আয়তন $${mult}$ গুণ করলে শেষ তাপমাত্রা কত ডিগ্রি সেলসিয়াস হবে?`,
        correct: `$${c2}^\\circ\\text{C}$`,
        distractors: [`$${c1 * mult}^\\circ\\text{C}$`, `$${t2}^\\circ\\text{C}$`, `$${c2 + 100}^\\circ\\text{C}$`],
        explanation: {
          formulaUsed: '$T_2 = \\frac{V_2}{V_1}T_1,\\quad \\theta_2 = T_2 - 273$',
          whyThisValue: `$T_1=${t1}\\text{ K} \\Rightarrow T_2=${t2}\\text{ K} = ${c2}^\\circ\\text{C}$।`,
          steps: [
            `$T_1 = ${c1}+273 = ${t1}\\text{ K}$`,
            `$T_2 = ${mult}\\times ${t1} = ${t2}\\text{ K} \\Rightarrow ${c2}^\\circ\\text{C}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g9-press-law',
    label: 'চাপীয় সূত্রে চূড়ান্ত চাপ',
    generate: (stage, rng = Math.random) => {
      const p1 = pickOne([3, 4.5, 6, 9], rng);
      const cases = [
        { c1: 27, t1: 300, c2: 127, t2: 400 },
        { c1: 27, t1: 300, c2: 327, t2: 600 },
        { c1: 127, t1: 400, c2: 327, t2: 600 },
      ] as const;
      const c = pickOne(cases, rng);
      const p2 = Number(((p1 * c.t2) / c.t1).toFixed(2));
      return buildSmartMcq({
        signature: `sg9-pl-${p1}-${c.c1}-${c.c2}`,
        typeId: 9,
        formulaIndex: 1,
        formulaLabel: 'চাপীয় সূত্র',
        prompt: `স্থির আয়তনে $${c.c1}^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $${p1}\\times 10^5\\text{ Pa}$ হলে $${c.c2}^\\circ\\text{C}$ তাপমাত্রায় চাপ কত?`,
        correct: `$${p2}\\times 10^5\\text{ Pa}$`,
        distractors: [`$${p1}\\times 10^5\\text{ Pa}$`, `$${Number((p2 + 1.5).toFixed(2))}\\times 10^5\\text{ Pa}$`, `$${Number((p2 * 1.5).toFixed(2))}\\times 10^5\\text{ Pa}$`],
        explanation: {
          formulaUsed: '$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$',
          whyThisValue: `$T_1=${c.t1}\\text{ K}, T_2=${c.t2}\\text{ K}$ বসিয়ে $P_2 = ${p2}\\times 10^5\\text{ Pa}$।`,
          steps: [
            `$P_2 = ${p1}\\times 10^5 \\times \\frac{${c.t2}}{${c.t1}} = ${p2}\\times 10^5\\text{ Pa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g9-burst-cyl',
    label: 'সিলিন্ডার বিস্ফোরণ তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const p1 = pickOne([100, 120, 150], rng);
      const k = pickOne([2, 3], rng);
      const pMax = p1 * k;
      const t2 = 300 * k;
      const c2 = t2 - 273;
      return buildSmartMcq({
        signature: `sg9-cyl-${p1}-${k}`,
        typeId: 9,
        formulaIndex: 1,
        formulaLabel: 'সিলিন্ডার বিস্ফোরণ',
        prompt: `একটি সিলিন্ডার সর্বোচ্চ $${pMax}\\text{ atm}$ চাপ সহ্য করতে পারে। $27^\\circ\\text{C}$-এ $${p1}\\text{ atm}$ চাপে গ্যাস ভরলে কত তাপমাত্রায় বিস্ফোরিত হবে?`,
        correct: `$${c2}^\\circ\\text{C}$`,
        distractors: [`$${27 * k}^\\circ\\text{C}$`, `$${t2}^\\circ\\text{C}$`, `$${c2 - 27}^\\circ\\text{C}$`],
        explanation: {
          formulaUsed: '$T_2 = \\frac{P_{\\max}}{P_1}T_1$',
          whyThisValue: `চাপ $${k}$ গুণ হলে $T_2 = ${t2}\\text{ K} = ${c2}^\\circ\\text{C}$।`,
          steps: [
            `$T_2 = \\frac{${pMax}}{${p1}} \\times 300 = ${t2}\\text{ K} = ${c2}^\\circ\\text{C}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g9-graph',
    label: 'গ্যাস সূত্রের লেখচিত্র',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: 'স্থির তাপমাত্রায় আদর্শ গ্যাসের $P$ বনাম $V$ লেখচিত্রের আকৃতি কেমন?',
          ans: 'আয়তাকার অধিবৃত্ত',
          wrong: ['মূলবিন্দুগামী সরলরেখা', 'পরাবৃত্ত', 'অক্ষের সমান্তরাল সরলরেখা'],
        },
        {
          q: 'স্থির চাপে আদর্শ গ্যাসের আয়তন ($V$) বনাম পরম তাপমাত্রা ($T$) লেখচিত্র কেমন?',
          ans: 'মূলবিন্দুগামী সরলরেখা',
          wrong: ['আয়তাকার অধিবৃত্ত', 'পরাবৃত্ত', '$T$-অক্ষের সমান্তরাল রেখা'],
        },
        {
          q: 'স্থির চাপে $V$ বনাম সেলসিয়াস তাপমাত্রা ($^\\circ\\text{C}$) রেখাটি তাপমাত্রা অক্ষকে কোথায় ছেদ করে?',
          ans: '$-273^\\circ\\text{C}$',
          wrong: ['$0^\\circ\\text{C}$', '$273^\\circ\\text{C}$', '$-100^\\circ\\text{C}$'],
        },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg9-gr-${c.ans}`,
        typeId: 9,
        formulaIndex: 2,
        formulaLabel: 'গ্যাস সূত্র লেখচিত্র',
        prompt: c.q,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: '$PV=K$ (অধিবৃত্ত), $V=KT$ (মূলবিন্দুগামী সরলরেখা)',
          whyThisValue: `গ্যাস সূত্রের জ্যামিতিক প্রকৃতি অনুযায়ী সঠিক উত্তর: ${c.ans}।`,
          steps: [
            `বয়েলের $P$-$V$ লেখচিত্র আয়তাকার অধিবৃত্ত এবং চার্লসের $V$-$T(\\text{K})$ লেখচিত্র মূলবিন্দুগামী সরলরেখা।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T10: readonly SmartPatternDef[] = [
  {
    id: 'g10-bubble-h',
    label: 'হ্রদের তলদেশ থেকে বুদবুদের গভীরতা',
    generate: (stage, rng = Math.random) => {
      const n = pickOne([2, 3, 4, 5, 6], rng);
      const h = (n - 1) * 10; // using P0 = 10^5 Pa, g = 10 m/s^2 for ultra-clean calculator-free arithmetic
      return buildSmartMcq({
        signature: `sg10-bub-${n}`,
        typeId: 10,
        formulaIndex: 1,
        formulaLabel: 'হ্রদের বুদবুদ',
        prompt: `হ্রদের তলদেশ থেকে একটি বায়ু বুদবুদ উপরিপৃষ্ঠে এলে আয়তন $${n}$ গুণ হয়। বায়ুচাপ $10^5\\text{ Pa}$ ও $g = 10\\text{ m s}^{-2}$ হলে হ্রদের গভীরতা কত?`,
        correct: `$${h}\\text{ m}$`,
        distractors: [`$${n * 10}\\text{ m}$`, `$${h + 5}\\text{ m}$`, `$${Math.max(5, h - 5)}\\text{ m}$`],
        explanation: {
          formulaUsed: '$h = \\frac{(n-1)P_0}{\\rho g}$',
          whyThisValue: `$\\frac{P_0}{\\rho g} = 10\\text{ m}$, তাই $h = (${n}-1)\\times 10 = ${h}\\text{ m}$।`,
          steps: [
            `$h = \\frac{(${n}-1)\\times 10^5}{10^3\\times 10} = ${h}\\text{ m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g10-bubble-r',
    label: 'বুদবুদের ব্যাসার্ধ দ্বিগুণ হলে গভীরতা',
    generate: (stage, rng = Math.random) => {
      const rMult = pickOne([2, 3], rng);
      const vMult = rMult ** 3;
      const h = (vMult - 1) * 10;
      return buildSmartMcq({
        signature: `sg10-br-${rMult}`,
        typeId: 10,
        formulaIndex: 1,
        formulaLabel: 'বুদবুদের ব্যাসার্ধ শর্ত',
        prompt: `হ্রদের তলদেশ থেকে উপরে ওঠায় একটি বুদবুদের ব্যাসার্ধ $${rMult}$ গুণ হলো। $P_0=10^5\\text{ Pa}$ ও $g=10\\text{ m s}^{-2}$ হলে হ্রদের গভীরতা কত?`,
        correct: `$${h}\\text{ m}$`,
        distractors: [`$${(rMult - 1) * 10}\\text{ m}$`, `$${vMult * 10}\\text{ m}$`, `$${(rMult * rMult - 1) * 10}\\text{ m}$`],
        explanation: {
          formulaUsed: '$V \\propto r^3 \\Rightarrow n = r_{\\text{mult}}^3,\\; h = (n-1)\\frac{P_0}{\\rho g}$',
          whyThisValue: `ব্যাসার্ধ $${rMult}$ গুণ মানে আয়তন $${rMult}^3 = ${vMult}$ গুণ, তাই $h = (${vMult}-1)\\times 10 = ${h}\\text{ m}$।`,
          steps: [
            `$V_2/V_1 = ${rMult}^3 = ${vMult}$`,
            `$h = (${vMult}-1)\\times 10 = ${h}\\text{ m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g10-combined-v2',
    label: 'সমন্বিত গ্যাস সমীকরণে নতুন আয়তন',
    generate: (stage, rng = Math.random) => {
      const v1 = pickOne([3, 6, 9, 12], rng);
      const pMult = pickOne([3, 2], rng);
      const tMult = pickOne([2, 4], rng);
      const v2 = (v1 * tMult) / pMult;
      const cleanV1 = Number.isInteger(v2) ? v1 : 6;
      const cleanV2 = (cleanV1 * tMult) / pMult;
      return buildSmartMcq({
        signature: `sg10-cv-${cleanV1}-${pMult}-${tMult}`,
        typeId: 10,
        formulaIndex: 0,
        formulaLabel: 'সমন্বিত গ্যাস সমীকরণ',
        prompt: `$${cleanV1}\\text{ L}$ গ্যাসের চাপ $${pMult}$ গুণ এবং পরম তাপমাত্রা $${tMult}$ গুণ করা হলে নতুন আয়তন কত লিটার হবে?`,
        correct: `$${cleanV2}\\text{ L}$`,
        distractors: [`$${cleanV1 * pMult}\\text{ L}$`, `$${cleanV2 + 2}\\text{ L}$`, `$${Math.max(1, cleanV2 - 1)}\\text{ L}$`],
        explanation: {
          formulaUsed: '$V_2 = V_1\\cdot\\frac{P_1}{P_2}\\cdot\\frac{T_2}{T_1}$',
          whyThisValue: `$V_2 = ${cleanV1} \\times \\frac{${tMult}}{${pMult}} = ${cleanV2}\\text{ L}$।`,
          steps: [
            `$V_2 = ${cleanV1} \\times \\frac{1}{${pMult}} \\times ${tMult} = ${cleanV2}\\text{ L}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g10-same-pressure',
    label: 'একই চাপে ভিন্ন গ্যাসের ভর',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g1: '\\text{O}_2', m1: 32, w1: 16, g2: '\\text{N}_2', m2: 28, w2: 14 },
        { g1: '\\text{CO}_2', m1: 44, w1: 22, g2: '\\text{O}_2', m2: 32, w2: 16 },
        { g1: '\\text{O}_2', m1: 32, w1: 32, g2: '\\text{CH}_4', m2: 16, w2: 16 },
        { g1: '\\text{N}_2', m1: 28, w1: 14, g2: '\\text{CO}_2', m2: 44, w2: 22 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg10-sp-${c.g1}-${c.g2}`,
        typeId: 10,
        formulaIndex: 2,
        formulaLabel: 'সমান চাপে গ্যাসের ভর',
        prompt: `একই পাত্রে ও তাপমাত্রায় $${c.w1}\\text{ g}\\;${c.g1}$ যে চাপ দেয়, কত গ্রাম $${c.g2}$ রাখলে একই চাপ দেবে?`,
        correct: `$${c.w2}\\text{ g}$`,
        distractors: [`$${c.w1 === c.w2 ? c.w2 + 8 : c.w1}\\text{ g}$`, `$${c.w2 * 2}\\text{ g}$`, `$${c.w2 / 2}\\text{ g}$`],
        explanation: {
          formulaUsed: '$n_1 = n_2 \\Rightarrow \\frac{w_1}{M_1} = \\frac{w_2}{M_2}$',
          whyThisValue: `মোল সংখ্যা সমান ($${c.w1 / c.m1}\\text{ mol}$), তাই $w_2 = ${c.w1 / c.m1}\\times ${c.m2} = ${c.w2}\\text{ g}$।`,
          steps: [
            `$n = \\frac{${c.w1}}{${c.m1}} = ${c.w1 / c.m1}\\text{ mol}$`,
            `$w_2 = ${c.w1 / c.m1}\\times ${c.m2} = ${c.w2}\\text{ g}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g10-pv-mult',
    label: 'চাপ ও আয়তন উভয়ই বাড়লে T₂',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([2, 3], rng);
      const b = pickOne([2, 3, 4], rng);
      const prod = a * b;
      return buildSmartMcq({
        signature: `sg10-pvm-${a}-${b}`,
        typeId: 10,
        formulaIndex: 0,
        formulaLabel: 'সমন্বিত সমীকরণ',
        prompt: `$T$ পরম তাপমাত্রায় কোনো আদর্শ গ্যাসের চাপ $${a}$ গুণ ও আয়তন $${b}$ গুণ করা হলে চূড়ান্ত তাপমাত্রা কত হবে?`,
        correct: `$${prod}T$`,
        distractors: [`$${a + b}T$`, `$\\frac{${a}}{${b}}T$`, `$${prod + 2}T$`],
        explanation: {
          formulaUsed: '$T \\propto PV$',
          whyThisValue: `$P$ $${a}$ গুণ ও $V$ $${b}$ গুণ হলে $T_2 = ${a}\\times ${b}\\,T = ${prod}T$।`,
          steps: [
            `$T_2 = \\frac{(${a}P)(${b}V)}{PV}T = ${prod}T$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g10-mole-eq',
    label: 'নির্দিষ্ট ভরের গ্যাসের PV সমীকরণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: '\\text{N}_2', w: 14, m: 28, ans: 'PV = \\frac{RT}{2}' },
        { g: '\\text{O}_2', w: 64, m: 32, ans: 'PV = 2RT' },
        { g: '\\text{CO}_2', w: 22, m: 44, ans: 'PV = \\frac{RT}{2}' },
        { g: '\\text{He}', w: 12, m: 4, ans: 'PV = 3RT' },
      ] as const;
      const c = pickOne(cases, rng);
      const pool = ['PV = \\frac{RT}{2}', 'PV = 2RT', 'PV = 3RT', 'PV = RT', 'PV = 4RT'];
      const wrong = pool.filter((x) => x !== c.ans).slice(0, 3).map((x) => `$${x}$`);
      return buildSmartMcq({
        signature: `sg10-meq-${c.g}-${c.w}`,
        typeId: 10,
        formulaIndex: 0,
        formulaLabel: 'নির্দিষ্ট ভরের আদর্শ সমীকরণ',
        prompt: `$${c.w}\\text{ g}\\;${c.g}$ গ্যাসের জন্য সঠিক আদর্শ গ্যাস সমীকরণ কোনটি?`,
        correct: `$${c.ans}$`,
        distractors: wrong,
        explanation: {
          formulaUsed: '$PV = \\frac{w}{M}RT$',
          whyThisValue: `মোল সংখ্যা $n = \\frac{${c.w}}{${c.m}}$ বসালে $${c.ans}$ পাওয়া যায়।`,
          steps: [
            `$n = \\frac{${c.w}}{${c.m}} \\Rightarrow ${c.ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T11: readonly SmartPatternDef[] = [
  {
    id: 'g11-stp-vol',
    label: 'STP-তে নির্দিষ্ট ভরের আয়তন',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: '\\text{O}_2', m: 32, w: 4, v: '2.8' },
        { g: '\\text{O}_2', m: 32, w: 8, v: '5.6' },
        { g: '\\text{N}_2', m: 28, w: 14, v: '11.2' },
        { g: '\\text{CO}_2', m: 44, w: 11, v: '5.6' },
        { g: '\\text{H}_2', m: 2, w: 4, v: '44.8' },
      ] as const;
      const c = pickOne(cases, rng);
      const val = Number(c.v);
      return buildSmartMcq({
        signature: `sg11-sv-${c.g}-${c.w}`,
        typeId: 11,
        formulaIndex: 2,
        formulaLabel: 'STP মোলার আয়তন',
        prompt: `প্রমাণ তাপমাত্রা ও চাপে (STP) $${c.w}\\text{ g}\\;${c.g}$ গ্যাসের আয়তন কত লিটার?`,
        correct: `$${c.v}\\text{ L}$`,
        distractors: [`$${Number((val * 2).toFixed(1))}\\text{ L}$`, `$${Number((val / 2).toFixed(1))}\\text{ L}$`, `$22.4\\text{ L}$`],
        explanation: {
          formulaUsed: '$V = \\frac{w}{M}\\times 22.4\\text{ L}$',
          whyThisValue: `$n = \\frac{${c.w}}{${c.m}}$ মোল, ফলে $V = ${c.v}\\text{ L}$।`,
          steps: [
            `$V = \\frac{${c.w}}{${c.m}}\\times 22.4 = ${c.v}\\text{ L}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g11-mol-count',
    label: 'অণু সংখ্যা (NA-এর গুণিতক)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: '\\text{O}_2', m: 32, n: 2 },
        { g: '\\text{O}_2', m: 32, n: 0.5 },
        { g: '\\text{N}_2', m: 28, n: 3 },
        { g: '\\text{CO}_2', m: 44, n: 2 },
        { g: '\\text{CH}_4', m: 16, n: 4 },
      ] as const;
      const c = pickOne(cases, rng);
      const w = c.m * c.n;
      return buildSmartMcq({
        signature: `sg11-mc-${c.g}-${w}`,
        typeId: 11,
        formulaIndex: 1,
        formulaLabel: 'অণু সংখ্যা',
        prompt: `$${w}\\text{ g}\\;${c.g}$ গ্যাসে কতগুলো অণু আছে?`,
        correct: `$${c.n}N_A$`,
        distractors: [`$${c.n * 2}N_A$`, `$${w}N_A$`, `$${c.m}N_A$`],
        explanation: {
          formulaUsed: '$N = \\frac{w}{M}N_A$',
          whyThisValue: `$n = \\frac{${w}}{${c.m}} = ${c.n}$ মোল, তাই অণু সংখ্যা $${c.n}N_A$।`,
          steps: [
            `$N = \\frac{${w}}{${c.m}}N_A = ${c.n}N_A$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g11-r-values',
    label: 'R-এর বিভিন্ন এককের মান',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { unit: 'SI ($\\text{J mol}^{-1}\\text{K}^{-1}$)', ans: '$8.314$', wrong: ['$0.0821$', '$1.987$', '$8.314\\times 10^7$'] },
        { unit: 'লিটার-অ্যাটমসফিয়ার', ans: '$0.0821$', wrong: ['$8.314$', '$1.987$', '$0.821$'] },
        { unit: 'CGS ($\\text{erg mol}^{-1}\\text{K}^{-1}$)', ans: '$8.314\\times 10^7$', wrong: ['$8.314\\times 10^5$', '$8.314$', '$1.987\\times 10^7$'] },
        { unit: 'ক্যালরি ($\\text{cal mol}^{-1}\\text{K}^{-1}$)', ans: '$1.987$', wrong: ['$8.314$', '$0.0821$', '$4.2$'] },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg11-rv-${c.ans}`,
        typeId: 11,
        formulaIndex: 0,
        formulaLabel: 'R-এর মান',
        prompt: `${c.unit} এককে সার্বজনীন গ্যাস ধ্রুবক $R$-এর মান কোনটি?`,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: '$R = 8.314\\text{ J} = 0.0821\\text{ L}\\cdot\\text{atm} = 1.987\\text{ cal}$',
          whyThisValue: `${c.unit} এককে $R = ${c.ans.replaceAll('$', '')}$।`,
          steps: [
            `প্রতি এককে $R$-এর প্রমাণ মান মনে রাখো।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g11-c-to-k',
    label: 'সেলসিয়াস ↔ কেলভিন রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const c = pickOne([27, 77, 127, 227, 327, -73], rng);
      const k = c + 273;
      return buildSmartMcq({
        signature: `sg11-ck-${c}`,
        typeId: 11,
        formulaIndex: 2,
        formulaLabel: 'তাপমাত্রা রূপান্তর',
        prompt: `$${c}^\\circ\\text{C}$ তাপমাত্রা কেলভিন স্কেলে কত?`,
        correct: `$${k}\\text{ K}$`,
        distractors: [`$${k + 100}\\text{ K}$`, `$${Math.abs(k - 100)}\\text{ K}$`, `$${c}\\text{ K}$`],
        explanation: {
          formulaUsed: '$T(\\text{K}) = \\theta(^\\circ\\text{C}) + 273$',
          whyThisValue: `$${c} + 273 = ${k}\\text{ K}$।`,
          steps: [
            `$T = ${c} + 273 = ${k}\\text{ K}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g11-k-unit',
    label: 'বোল্টজম্যান ধ্রুবক (k) ও একক',
    generate: (stage, rng = Math.random) => {
      const mode = pickOne(['unit', 'val'] as const, rng);
      return buildSmartMcq({
        signature: `sg11-ku-${mode}`,
        typeId: 11,
        formulaIndex: 1,
        formulaLabel: 'বোল্টজম্যান ধ্রুবক',
        prompt:
          mode === 'unit'
            ? 'বোল্টজম্যান ধ্রুবক $k = \\frac{R}{N_A}$ এর $\\text{SI}$ একক কোনটি?'
            : 'বোল্টজম্যান ধ্রুবক $k$-এর মান কোনটি?',
        correct: mode === 'unit' ? '$\\text{J K}^{-1}$' : '$1.38\\times 10^{-23}\\text{ J K}^{-1}$',
        distractors:
          mode === 'unit'
            ? ['$\\text{J K}^{-1}\\text{mol}^{-1}$', '$\\text{J}\\cdot\\text{s}$', '$\\text{N m}^{-2}$']
            : ['$1.38\\times 10^{23}\\text{ J K}^{-1}$', '$8.314\\times 10^{-23}\\text{ J K}^{-1}$', '$6.02\\times 10^{-23}\\text{ J K}^{-1}$'],
        explanation: {
          formulaUsed: '$k = \\frac{R}{N_A} = 1.38\\times 10^{-23}\\text{ J K}^{-1}$',
          whyThisValue: '$R$-কে অ্যাভোগাড্রো সংখ্যা দিয়ে ভাগ করলে মোল কেটে গিয়ে $\\text{J K}^{-1}$ থাকে।',
          steps: [
            '$k = \\frac{8.314}{6.023\\times 10^{23}} \\approx 1.38\\times 10^{-23}\\text{ J K}^{-1}$।',
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g11-atm-pa',
    label: 'atm থেকে Pa চাপ রূপান্তর',
    generate: (stage, rng = Math.random) => {
      const atm = pickOne([2, 2.5, 3, 4, 5], rng);
      const pa = Number((atm * 1.013).toFixed(3));
      return buildSmartMcq({
        signature: `sg11-ap-${atm}`,
        typeId: 11,
        formulaIndex: 2,
        formulaLabel: 'চাপ একক রূপান্তর',
        prompt: `প্রমাণ বায়ুচাপের $${atm}$ গুণ চাপ $\\text{Pa}$ এককে প্রায় কত?`,
        correct: `$${pa}\\times 10^5\\text{ Pa}$`,
        distractors: [
          `$${pa}\\times 10^4\\text{ Pa}$`,
          `$${Number((pa * 2).toFixed(2))}\\times 10^5\\text{ Pa}$`,
          `$${atm}\\times 10^3\\text{ Pa}$`,
        ],
        explanation: {
          formulaUsed: '$1\\text{ atm} = 1.013\\times 10^5\\text{ Pa}$',
          whyThisValue: `$${atm}\\times 1.013\\times 10^5 = ${pa}\\times 10^5\\text{ Pa}$।`,
          steps: [
            `$P = ${atm} \\times 1.013\\times 10^5 = ${pa}\\times 10^5\\text{ Pa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T12: readonly SmartPatternDef[] = [
  {
    id: 'g12-p-rho-c',
    label: 'P = (1/3)ρc² গণনা',
    generate: (stage, rng = Math.random) => {
      const rho = pickOne([1.2, 1.5, 3], rng);
      const c = pickOne([200, 300, 400, 500], rng);
      const p = Math.round((rho * c * c) / 3);
      return buildSmartMcq({
        signature: `sg12-prc-${rho}-${c}`,
        typeId: 12,
        formulaIndex: 0,
        formulaLabel: 'গতিতত্ত্বের চাপ',
        prompt: `কোনো গ্যাসের ঘনত্ব $${rho}\\text{ kg m}^{-3}$ এবং অণুগুলোর RMS বেগ $${c}\\text{ m s}^{-1}$ হলে গ্যাসের চাপ কত?`,
        correct: `$${p}\\text{ Pa}$`,
        distractors: [`$${p * 3}\\text{ Pa}$`, `$${Math.round(p * 1.5)}\\text{ Pa}$`, `$${Math.round(p / 2)}\\text{ Pa}$`],
        explanation: {
          formulaUsed: '$P = \\frac{1}{3}\\rho c^2$',
          whyThisValue: `$\\frac{1}{3}\\times ${rho}\\times ${c}^2 = ${p}\\text{ Pa}$।`,
          steps: [
            `$P = \\frac{1}{3}\\times ${rho}\\times ${c * c} = ${p}\\text{ Pa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g12-p-ke-vol',
    label: 'একক আয়তনের গতিশক্তি ও চাপ',
    generate: (stage, rng = Math.random) => {
      const ePerV = pickOne([3, 6, 9, 12, 15], rng);
      const p = (2 * ePerV) / 3;
      return buildSmartMcq({
        signature: `sg12-kev-${ePerV}`,
        typeId: 12,
        formulaIndex: 0,
        formulaLabel: 'চাপ ও গতিশক্তি ঘনত্ব',
        prompt: `কোনো আদর্শ গ্যাসের একক আয়তনে রৈখিক গতিশক্তি $${ePerV}\\times 10^5\\text{ J m}^{-3}$ হলে গ্যাসের চাপ কত?`,
        correct: `$${p}\\times 10^5\\text{ Pa}$`,
        distractors: [`$${(3 * ePerV) / 2}\\times 10^5\\text{ Pa}$`, `$${ePerV}\\times 10^5\\text{ Pa}$`, `$${ePerV / 3}\\times 10^5\\text{ Pa}$`],
        explanation: {
          formulaUsed: '$P = \\frac{2}{3}\\left(\\frac{E_k}{V}\\right)$',
          whyThisValue: `$\\frac{2}{3}\\times ${ePerV}\\times 10^5 = ${p}\\times 10^5\\text{ Pa}$।`,
          steps: [
            `$P = \\frac{2}{3}\\times ${ePerV}\\times 10^5 = ${p}\\times 10^5\\text{ Pa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g12-p-rho-ratio',
    label: 'স্থির তাপমাত্রায় ঘনত্ব পরিবর্তনে চাপ',
    generate: (stage, rng = Math.random) => {
      const p1 = pickOne([1, 2, 3, 4], rng);
      const k = pickOne([2, 3, 4], rng);
      return buildSmartMcq({
        signature: `sg12-prr-${p1}-${k}`,
        typeId: 12,
        formulaIndex: 1,
        formulaLabel: 'চাপ ও ঘনত্ব অনুপাত',
        prompt: `স্থির তাপমাত্রায় $${p1}\\text{ atm}$ চাপের গ্যাসের ঘনত্ব $${k}$ গুণ করা হলে নতুন চাপ কত হবে?`,
        correct: `$${p1 * k}\\text{ atm}$`,
        distractors: [`$${p1}\\text{ atm}$`, `$${p1 * k * k}\\text{ atm}$`, `$\\frac{${p1}}{${k}}\\text{ atm}$`],
        explanation: {
          formulaUsed: '$P \\propto \\rho$ ($T$ স্থির)',
          whyThisValue: `তাপমাত্রা স্থির থাকলে চাপ ঘনত্বের সমানুপাতিক, তাই $${p1}\\times ${k}=${p1 * k}\\text{ atm}$।`,
          steps: [
            `$P_2 = ${k} P_1 = ${p1 * k}\\text{ atm}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g12-c-double-p',
    label: 'RMS বেগ বাড়লে চাপের পরিবর্তন',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3], rng);
      return buildSmartMcq({
        signature: `sg12-cdp-${k}`,
        typeId: 12,
        formulaIndex: 0,
        formulaLabel: 'চাপ ও বেগ সম্পর্ক',
        prompt: `স্থির ঘনত্বে গ্যাস অণুগুলোর RMS বেগ $${k}$ গুণ করা হলে গ্যাসের চাপ কত গুণ হবে?`,
        correct: `$${k * k}$ গুণ`,
        distractors: [`$${k}$ গুণ`, `$${k * 2 === k * k ? k + 3 : k * 2}$ গুণ`, `$\\frac{1}{${k * k}}$ গুণ`],
        explanation: {
          formulaUsed: '$P = \\frac{1}{3}\\rho c^2 \\Rightarrow P \\propto c^2$',
          whyThisValue: `চাপ RMS বেগের বর্গের সমানুপাতিক, তাই $${k}^2 = ${k * k}$ গুণ।`,
          steps: [
            `$\\frac{P_2}{P_1} = \\left(\\frac{${k}c}{c}\\right)^2 = ${k * k}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g12-dalton',
    label: 'ডাল্টনের আংশিক চাপ যোগফল',
    generate: (stage, rng = Math.random) => {
      const p1 = pickOne([20, 30, 40], rng);
      const p2 = pickOne([15, 25, 35], rng);
      const p3 = pickOne([10, 20], rng);
      const tot = p1 + p2 + p3;
      return buildSmartMcq({
        signature: `sg12-dal-${p1}-${p2}-${p3}`,
        typeId: 12,
        formulaIndex: 1,
        formulaLabel: 'ডাল্টনের আংশিক চাপ',
        prompt: `একটি পাত্রে বিক্রিয়াবিহীন তিনটি গ্যাসের আংশিক চাপ $${p1}\\text{ kPa}, ${p2}\\text{ kPa}$ ও $${p3}\\text{ kPa}$। মিশ্রণের মোট চাপ কত?`,
        correct: `$${tot}\\text{ kPa}$`,
        distractors: [`$${Math.round(tot / 3)}\\text{ kPa}$`, `$${p1 + p2}\\text{ kPa}$`, `$${tot + 10}\\text{ kPa}$`],
        explanation: {
          formulaUsed: '$P = P_1 + P_2 + P_3$',
          whyThisValue: `ডাল্টনের সূত্র অনুযায়ী মোট চাপ $= ${p1}+${p2}+${p3} = ${tot}\\text{ kPa}$।`,
          steps: [
            `$P = ${p1} + ${p2} + ${p3} = ${tot}\\text{ kPa}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g12-postulates',
    label: 'গতিতত্ত্বের মৌলিক স্বীকার্য',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: 'গ্যাসের গতিতত্ত্ব অনুসারে অণুগুলোর নিজেদের মধ্যে সংঘর্ষ কিরূপ হয়?',
          ans: 'সম্পূর্ণ স্থিতিস্থাপক',
          wrong: ['সম্পূর্ণ অস্থিতিস্থাপক', 'আংশিক স্থিতিস্থাপক', 'কোনো সংঘর্ষ হয় না'],
        },
        {
          q: 'গ্যাসের গতিতত্ত্ব অনুসারে অণুগুলোর পারস্পরিক আকর্ষণ-বিকর্ষণ বল কত?',
          ans: 'শূন্য (নেই)',
          wrong: ['অসীম', 'ঘনত্বের সমানুপাতিক', 'তাপমাত্রার সমানুপাতিক'],
        },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg12-pos-${c.ans}`,
        typeId: 12,
        formulaIndex: 1,
        formulaLabel: 'গতিতত্ত্বের স্বীকার্য',
        prompt: c.q,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: 'আদর্শ গ্যাসের গতিতত্ত্বের স্বীকার্য',
          whyThisValue: `আদর্শ গ্যাসে আন্তঃআণবিক বল শূন্য এবং অণুগুলোর সংঘর্ষ সম্পূর্ণ স্থিতিস্থাপক।`,
          steps: [
            `সঠিক উত্তর: ${c.ans}।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T13: readonly SmartPatternDef[] = [
  {
    id: 'g13-ke-rt',
    label: 'মোল ও স্বাধীনতার মাত্রা থেকে মোট শক্তি (RT-তে)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g: 'হিলিয়াম (He)', f: 3, n: 2, ans: '3RT' },
        { g: 'নাইট্রোজেন (N₂)', f: 5, n: 0.5, ans: '1.25RT' },
        { g: 'অক্সিজেন (O₂)', f: 5, n: 2, ans: '5RT' },
        { g: 'মিথেন (CH₄)', f: 6, n: 1, ans: '3RT' },
        { g: 'নিয়ন (Ne)', f: 3, n: 1, ans: '1.5RT' },
      ] as const;
      const c = pickOne(cases, rng);
      const pool = ['1.25RT', '1.5RT', '2.5RT', '3RT', '5RT', '6RT'];
      const wrong = pool.filter((x) => x !== c.ans).slice(0, 3).map((x) => `$${x}$`);
      return buildSmartMcq({
        signature: `sg13-rt-${c.f}-${c.n}`,
        typeId: 13,
        formulaIndex: 0,
        formulaLabel: 'মোট গতিশক্তি',
        prompt: `$T$ তাপমাত্রায় $${c.n}$ মোল ${c.g} গ্যাসের মোট গতিশক্তি কত?`,
        correct: `$${c.ans}$`,
        distractors: wrong,
        explanation: {
          formulaUsed: '$E = \\frac{f}{2}nRT$',
          whyThisValue: `$f=${c.f}$ এবং $n=${c.n}$ বসালে $E = \\frac{${c.f}}{2}\\times ${c.n}\\,RT = ${c.ans}$।`,
          steps: [
            `$E = \\frac{${c.f}}{2} \\times ${c.n} RT = ${c.ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g13-ke-temp',
    label: 'গতিশক্তি k গুণ করার তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const c1 = pickOne([27, 29, 17, 7], rng);
      const t1 = c1 + 273;
      const k = pickOne([2, 3], rng);
      const t2 = t1 * k;
      return buildSmartMcq({
        signature: `sg13-kt-${c1}-${k}`,
        typeId: 13,
        formulaIndex: 0,
        formulaLabel: 'গতিশক্তি ও তাপমাত্রা',
        prompt: `$${c1}^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের গতিশক্তি $E$। কত কেলভিন তাপমাত্রায় এর গতিশক্তি $${k}E$ হবে?`,
        correct: `$${t2}\\text{ K}$`,
        distractors: [`$${t2 - 273}\\text{ K}$`, `$${t1}\\text{ K}$`, `$${t2 + 100}\\text{ K}$`],
        explanation: {
          formulaUsed: '$E_k \\propto T$',
          whyThisValue: `$T_1 = ${t1}\\text{ K}$, তাই $${k}$ গুণ গতিশক্তির জন্য $T_2 = ${k}\\times ${t1} = ${t2}\\text{ K}$।`,
          steps: [
            `$T_2 = ${k}\\times (${c1}+273) = ${t2}\\text{ K}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g13-gamma-f',
    label: 'স্বাধীনতার মাত্রা থেকে γ নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { name: 'এক-পারমাণবিক (He)', f: 3, g: '1.67' },
        { name: 'দ্বি-পারমাণবিক (O₂)', f: 5, g: '1.40' },
        { name: 'বহু-পারমাণবিক (CH₄)', f: 6, g: '1.33' },
      ] as const;
      const c = pickOne(cases, rng);
      const wrong = ['1.67', '1.40', '1.33', '1.25']
        .filter((x) => x !== c.g)
        .map((x) => `$${x}$`);
      return buildSmartMcq({
        signature: `sg13-gf-${c.f}`,
        typeId: 13,
        formulaIndex: 1,
        formulaLabel: 'f থেকে γ নির্ণয়',
        prompt: `${c.name} গ্যাসের স্বাধীনতার মাত্রা $f = ${c.f}$ হলে মোলার আপেক্ষিক তাপদ্বয়ের অনুপাত ($\\gamma$) কত?`,
        correct: `$${c.g}$`,
        distractors: wrong,
        explanation: {
          formulaUsed: '$\\gamma = 1 + \\frac{2}{f}$',
          whyThisValue: `$1 + \\frac{2}{${c.f}} \\approx ${c.g}$।`,
          steps: [
            `$\\gamma = 1 + \\frac{2}{${c.f}} \\approx ${c.g}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g13-equipartition',
    label: 'শক্তির সমবিভাজন নীতি',
    generate: (stage, rng = Math.random) => {
      const f = pickOne([3, 5, 6, 7], rng);
      return buildSmartMcq({
        signature: `sg13-eq-${f}`,
        typeId: 13,
        formulaIndex: 1,
        formulaLabel: 'সমবিভাজন নীতি',
        prompt: `একটি গ্যাস অণুর স্বাধীনতার মাত্রা $${f}$ হলে শক্তির সমবিভাজন নীতি অনুযায়ী অণুটির মোট গড় শক্তি কত?`,
        correct: `$\\frac{${f}}{2}kT$`,
        distractors: [`$${f}kT$`, `$\\frac{2}{${f}}kT$`, `$\\frac{${f + 2}}{2}kT$`],
        explanation: {
          formulaUsed: '$E = \\frac{f}{2}kT$',
          whyThisValue: `প্রতিটি মাত্রায় $\\frac{1}{2}kT$ করে মোট $${f}$টি মাত্রায় $\\frac{${f}}{2}kT$।`,
          steps: [
            `$E = ${f}\\times\\frac{1}{2}kT = \\frac{${f}}{2}kT$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g13-single-mol-j',
    label: 'একটি অণুর রৈখিক গতিশক্তি (J)',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c: 27, t: 300, ans: '6.21\\times 10^{-21}' },
        { c: 127, t: 400, ans: '8.28\\times 10^{-21}' },
        { c: -73, t: 200, ans: '4.14\\times 10^{-21}' },
      ] as const;
      const item = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg13-sm-${item.t}`,
        typeId: 13,
        formulaIndex: 0,
        formulaLabel: 'একক অণুর গতিশক্তি',
        prompt: `$${item.c}^\\circ\\text{C}$ তাপমাত্রায় একটি আদর্শ গ্যাস অণুর গড় রৈখিক গতিশক্তি কত? ($k = 1.38\\times 10^{-23}\\text{ J K}^{-1}$)`,
        correct: `$${item.ans}\\text{ J}$`,
        distractors: ['$2.07\\times 10^{-21}\\text{ J}$', '$1.38\\times 10^{-21}\\text{ J}$', '$9.32\\times 10^{-21}\\text{ J}$'],
        explanation: {
          formulaUsed: '$E_k = \\frac{3}{2}kT$',
          whyThisValue: `$1.5\\times 1.38\\times 10^{-23}\\times ${item.t} = ${item.ans}\\text{ J}$।`,
          steps: [
            `$T = ${item.t}\\text{ K}$`,
            `$E_k = 1.5 \\times ${item.t} \\times 1.38\\times 10^{-23} = ${item.ans}\\text{ J}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g13-same-t-ratio',
    label: 'একই তাপমাত্রায় দুই গ্যাসের গতিশক্তি অনুপাত',
    generate: (stage, rng = Math.random) => {
      const pair = pickOne(
        [
          ['\\text{H}_2', '\\text{O}_2'],
          ['\\text{He}', '\\text{CO}_2'],
          ['\\text{N}_2', '\\text{Ar}'],
        ] as const,
        rng
      );
      return buildSmartMcq({
        signature: `sg13-rat-${pair[0]}-${pair[1]}`,
        typeId: 13,
        formulaIndex: 0,
        formulaLabel: 'গতিশক্তি অনুপাত',
        prompt: `একই তাপমাত্রায় $${pair[0]}$ এবং $${pair[1]}$ গ্যাসের প্রতি অণুর গড় রৈখিক গতিশক্তির অনুপাত কত?`,
        correct: '$1 : 1$',
        distractors: ['$1 : 4$', '$4 : 1$', '$1 : 2$'],
        explanation: {
          formulaUsed: '$E_k = \\frac{3}{2}kT$ (আণবিক ভর $M$ নিরপেক্ষ)',
          whyThisValue: 'তাপমাত্রা একই হলে যেকোনো দুটি গ্যাসের প্রতি অণু রৈখিক গতিশক্তি সমান ($1:1$)।',
          steps: [
            '$E_1 : E_2 = T : T = 1 : 1$।',
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T14: readonly SmartPatternDef[] = [
  {
    id: 'g14-t-for-k',
    label: 'RMS বেগ k গুণ করার তাপমাত্রা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { c1: 27, t1: 300, k: 2, t2: 1200, c2: 927 },
        { c1: 0, t1: 273, k: 2, t2: 1092, c2: 819 },
        { c1: 27, t1: 300, k: 3, t2: 2700, c2: 2427 },
        { c1: -73, t1: 200, k: 2, t2: 800, c2: 527 },
      ] as const;
      const item = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg14-tk-${item.c1}-${item.k}`,
        typeId: 14,
        formulaIndex: 0,
        formulaLabel: 'RMS বেগ ও তাপমাত্রা',
        prompt: `$${item.c1}^\\circ\\text{C}$ তাপমাত্রার গ্যাসকে কত সেলসিয়াস তাপমাত্রায় নিলে মূল গড় বর্গবেগ $${item.k}$ গুণ হবে?`,
        correct: `$${item.c2}^\\circ\\text{C}$`,
        distractors: [`$${item.t2}^\\circ\\text{C}$`, `$${item.t1 * item.k - 273}^\\circ\\text{C}$`, `$${item.c2 + 100}^\\circ\\text{C}$`],
        explanation: {
          formulaUsed: '$T_2 = k^2 T_1$',
          whyThisValue: `$T_2 = ${item.k}^2\\times ${item.t1} = ${item.t2}\\text{ K} = ${item.c2}^\\circ\\text{C}$।`,
          steps: [
            `$T_2 = ${item.k * item.k} \\times ${item.t1} = ${item.t2}\\text{ K}$`,
            `$\\theta_2 = ${item.t2} - 273 = ${item.c2}^\\circ\\text{C}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g14-mass-ratio',
    label: 'দুই গ্যাসের RMS বেগের অনুপাত',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g1: '\\text{H}_2', m1: 2, g2: '\\text{O}_2', m2: 32, ans: '4 : 1' },
        { g1: '\\text{He}', m1: 4, g2: '\\text{CH}_4', m2: 16, ans: '2 : 1' },
        { g1: '\\text{He}', m1: 4, g2: '\\text{SO}_2', m2: 64, ans: '4 : 1' },
        { g1: '\\text{CH}_4', m1: 16, g2: '\\text{SO}_2', m2: 64, ans: '2 : 1' },
        { g1: '\\text{O}_2', m1: 32, g2: '\\text{H}_2', m2: 2, ans: '1 : 4' },
      ] as const;
      const c = pickOne(cases, rng);
      const wrong = ['4 : 1', '1 : 4', '2 : 1', '1 : 2', '8 : 1']
        .filter((x) => x !== c.ans)
        .slice(0, 3)
        .map((x) => `$${x}$`);
      return buildSmartMcq({
        signature: `sg14-mr-${c.g1}-${c.g2}`,
        typeId: 14,
        formulaIndex: 0,
        formulaLabel: 'RMS বেগ অনুপাত',
        prompt: `একই তাপমাত্রায় $${c.g1}$ ($M=${c.m1}$) এবং $${c.g2}$ ($M=${c.m2}$) গ্যাসের RMS বেগের অনুপাত কত?`,
        correct: `$${c.ans}$`,
        distractors: wrong,
        explanation: {
          formulaUsed: '$\\frac{c_1}{c_2} = \\sqrt{\\frac{M_2}{M_1}}$',
          whyThisValue: `$\\sqrt{\\frac{${c.m2}}{${c.m1}}} = ${c.ans}$।`,
          steps: [
            `$\\frac{c_1}{c_2} = \\sqrt{\\frac{${c.m2}}{${c.m1}}} = ${c.ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g14-equal-rms',
    label: 'দুই ভিন্ন গ্যাসের সমান RMS বেগ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { g1: '\\text{O}_2', m1: 32, g2: '\\text{H}_2', m2: 2, t2: 150, t1: 2400 },
        { g1: '\\text{SO}_2', m1: 64, g2: '\\text{O}_2', m2: 32, t2: 300, t1: 600 },
        { g1: '\\text{CH}_4', m1: 16, g2: '\\text{He}', m2: 4, t2: 200, t1: 800 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg14-eq-${c.g1}-${c.t2}`,
        typeId: 14,
        formulaIndex: 0,
        formulaLabel: 'সমান RMS তাপমাত্রা',
        prompt: `কত কেলভিন তাপমাত্রায় $${c.g1}$ ($M=${c.m1}$)-এর RMS বেগ $${c.t2}\\text{ K}$ তাপমাত্রায় $${c.g2}$ ($M=${c.m2}$)-এর RMS বেগের সমান হবে?`,
        correct: `$${c.t1}\\text{ K}$`,
        distractors: [`$${c.t1 / 2}\\text{ K}$`, `$$${c.t1 * 2}\\text{ K}$`.replace('$$', '$'), `$${c.t2}\\text{ K}$`],
        explanation: {
          formulaUsed: '$\\frac{T_1}{M_1} = \\frac{T_2}{M_2}$',
          whyThisValue: `$T_1 = \\frac{${c.m1}}{${c.m2}}\\times ${c.t2} = ${c.t1}\\text{ K}$।`,
          steps: [
            `$T_1 = ${c.m1 / c.m2}\\times ${c.t2} = ${c.t1}\\text{ K}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g14-discrete-rms',
    label: 'নির্দিষ্ট কয়েকটি বেগের RMS মান',
    generate: (stage, rng = Math.random) => {
      const sets = [
        { v: '2, 3, 4, 5', sum: 54, n: 4, ans: '\\sqrt{13.5}' },
        { v: '1, 2, 3, 4', sum: 30, n: 4, ans: '\\sqrt{7.5}' },
        { v: '2, \\sqrt{6}, 3, 4, 5', sum: 60, n: 5, ans: '\\sqrt{12}' },
        { v: '1, 3, 5, 5', sum: 60, n: 4, ans: '\\sqrt{15}' },
      ] as const;
      const s = pickOne(sets, rng);
      return buildSmartMcq({
        signature: `sg14-dis-${s.sum}-${s.n}`,
        typeId: 14,
        formulaIndex: 0,
        formulaLabel: 'বিচ্ছিন্ন বেগের RMS',
        prompt: `কয়েকটি অণুর বেগ যথাক্রমে $${s.v}\\text{ m s}^{-1}$। এদের মূল গড় বর্গবেগ কত $\\text{m s}^{-1}$?`,
        correct: `$${s.ans}$`,
        distractors: [`$${s.sum / s.n}$`, `$\\sqrt{${s.sum}}$`, `$\\sqrt{${s.sum / s.n + 2}}$`],
        explanation: {
          formulaUsed: '$c_{\\text{rms}} = \\sqrt{\\frac{\\sum c_i^2}{n}}$',
          whyThisValue: `বর্গের যোগফল $${s.sum}$ ভাগ $${s.n}$-এর বর্গমূল $= ${s.ans}$।`,
          steps: [
            `$c_{\\text{rms}} = \\sqrt{\\frac{${s.sum}}{${s.n}}} = ${s.ans}\\text{ m s}^{-1}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g14-temp-scale',
    label: 'T₁ থেকে T₂-এ নতুন RMS বেগ',
    generate: (stage, rng = Math.random) => {
      const t1 = pickOne([100, 120, 150, 200], rng);
      const k = pickOne([2, 3], rng);
      const t2 = t1 * k * k;
      return buildSmartMcq({
        signature: `sg14-ts-${t1}-${k}`,
        typeId: 14,
        formulaIndex: 0,
        formulaLabel: 'তাপমাত্রা পরিবর্তনে RMS',
        prompt: `কোনো গ্যাসের তাপমাত্রা $${t1}\\text{ K}$ থেকে $${t2}\\text{ K}$-এ উন্নীত করা হলো। $${t1}\\text{ K}$-এ RMS বেগ $v$ হলে $${t2}\\text{ K}$-এ কত হবে?`,
        correct: `$${k}v$`,
        distractors: [`$${k * k}v$`, `$\\frac{v}{${k}}$`, `$\\sqrt{${k}}v$`],
        explanation: {
          formulaUsed: '$c_2 = c_1\\sqrt{\\frac{T_2}{T_1}}$',
          whyThisValue: `$\\sqrt{\\frac{${t2}}{${t1}}} = \\sqrt{${k * k}} = ${k}$, তাই $${k}v$।`,
          steps: [
            `$c_2 = v\\sqrt{\\frac{${t2}}{${t1}}} = ${k}v$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g14-speed-order',
    label: 'তিন প্রকার বেগের সূত্র ও ক্রম',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: 'আদর্শ গ্যাসের মূল গড় বর্গবেগ ($c_{\\text{rms}}$), গড় বেগ ($c_{\\text{avg}}$) ও সম্ভাব্যতম বেগ ($c_{\\text{mp}}$)-এর সঠিক ক্রম কোনটি?',
          ans: '$c_{\\text{rms}} > c_{\\text{avg}} > c_{\\text{mp}}$',
          wrong: [
            '$c_{\\text{mp}} > c_{\\text{avg}} > c_{\\text{rms}}$',
            '$c_{\\text{avg}} > c_{\\text{rms}} > c_{\\text{mp}}$',
            '$c_{\\text{rms}} = c_{\\text{avg}} = c_{\\text{mp}}$',
          ],
        },
        {
          q: 'সর্বাধিক সংখ্যক গ্যাস অণু যে বেগে চলে তার সমীকরণ কোনটি?',
          ans: '$\\sqrt{\\frac{2RT}{M}}$',
          wrong: ['$\\sqrt{\\frac{3RT}{M}}$', '$\\sqrt{\\frac{8RT}{\\pi M}}$', '$\\sqrt{\\frac{RT}{M}}$'],
        },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg14-ord-${c.ans}`,
        typeId: 14,
        formulaIndex: 1,
        formulaLabel: 'বেগের ক্রম ও সূত্র',
        prompt: c.q,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: '$c_{\\text{rms}}:\\;c_{\\text{avg}}:\\;c_{\\text{mp}} = \\sqrt{3}:\\sqrt{8/\\pi}:\\sqrt{2}$',
          whyThisValue: '$1.73 > 1.60 > 1.41$, তাই RMS সবচেয়ে বড় ও সম্ভাব্যতম বেগ সবচেয়ে ছোট।',
          steps: [
            'সর্বাধিক সংখ্যক অণুর বেগ $=$ সম্ভাব্যতম বেগ $= \\sqrt{\\frac{2RT}{M}}$।',
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T15: readonly SmartPatternDef[] = [
  {
    id: 'g15-mfp-rho',
    label: 'ঘনত্ব পরিবর্তনে গড় মুক্তপথ',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3, 4], rng);
      return buildSmartMcq({
        signature: `sg15-mr-${k}`,
        typeId: 15,
        formulaIndex: 0,
        formulaLabel: 'গড় মুক্তপথ ও ঘনত্ব',
        prompt: `একটি গ্যাসের ঘনত্ব $${k}$ গুণ বৃদ্ধি করা হলে অণুগুলোর গড় মুক্তপথ কত গুণ হবে?`,
        correct: `$\\frac{1}{${k}}$ গুণ`,
        distractors: [`$${k}$ গুণ`, `$\\frac{1}{${k * k}}$ গুণ`, `$${k * k}$ গুণ`],
        explanation: {
          formulaUsed: '$\\lambda \\propto \\frac{1}{\\rho}$',
          whyThisValue: `গড় মুক্তপথ ঘনত্বের ব্যস্তানুপাতিক, তাই $\\frac{1}{${k}}$ গুণ হবে।`,
          steps: [
            `$\\frac{\\lambda_2}{\\lambda_1} = \\frac{\\rho_1}{${k}\\rho_1} = \\frac{1}{${k}}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g15-mfp-d',
    label: 'আণবিক ব্যাস পরিবর্তনে গড় মুক্তপথ',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3], rng);
      return buildSmartMcq({
        signature: `sg15-md-${k}`,
        typeId: 15,
        formulaIndex: 0,
        formulaLabel: 'ব্যাস ও গড় মুক্তপথ',
        prompt: `একক আয়তনে অণুর সংখ্যা স্থির রেখে গ্যাস অণুর ব্যাস $${k}$ গুণ করলে গড় মুক্তপথ কত গুণ হবে?`,
        correct: `$\\frac{1}{${k * k}}$ গুণ`,
        distractors: [`$\\frac{1}{${k}}$ গুণ`, `$${k * k}$ গুণ`, `$${k}$ গুণ`],
        explanation: {
          formulaUsed: '$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n} \\Rightarrow \\lambda \\propto \\frac{1}{d^2}$',
          whyThisValue: `ব্যাসের বর্গের ব্যস্তানুপাতিক হওয়ায় $\\frac{1}{${k}^2} = \\frac{1}{${k * k}}$ গুণ।`,
          steps: [
            `$\\lambda \\propto \\frac{1}{d^2} \\Rightarrow \\frac{1}{${k * k}}$ গুণ।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g15-mfp-tp',
    label: 'চাপ ও তাপমাত্রা পরিবর্তনে গড় মুক্তপথ',
    generate: (stage, rng = Math.random) => {
      const tMult = pickOne([2, 4, 6], rng);
      const pMult = pickOne([2, 3], rng);
      const ratio = tMult / pMult;
      const cleanT = Number.isInteger(ratio) ? tMult : pMult * 2;
      const ans = cleanT / pMult;
      return buildSmartMcq({
        signature: `sg15-tp-${cleanT}-${pMult}`,
        typeId: 15,
        formulaIndex: 0,
        formulaLabel: 'তাপমাত্রা–চাপ ও মুক্তপথ',
        prompt: `কোনো গ্যাসের পরম তাপমাত্রা $${cleanT}$ গুণ এবং চাপ $${pMult}$ গুণ করা হলে গড় মুক্তপথ কত গুণ হবে?`,
        correct: `$${ans}$ গুণ`,
        distractors: [`$${cleanT * pMult}$ গুণ`, `$\\frac{1}{${ans}}$ গুণ`, `$${ans + 2}$ গুণ`],
        explanation: {
          formulaUsed: '$\\lambda \\propto \\frac{T}{P}$',
          whyThisValue: `$\\frac{\\lambda_2}{\\lambda_1} = \\frac{${cleanT}}{${pMult}} = ${ans}$ গুণ।`,
          steps: [
            `$\\lambda \\propto \\frac{T}{P} \\Rightarrow \\frac{${cleanT}}{${pMult}} = ${ans}$ গুণ।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g15-maxwell-eq',
    label: 'ম্যাক্সওয়েল বনাম ক্লসিয়াস সূত্র',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { name: 'ম্যাক্সওয়েলের', ans: '$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$' },
        { name: 'ক্লসিয়াসের', ans: '$\\lambda = \\frac{1}{\\pi d^2 n}$' },
        { name: 'বোল্টজম্যানের', ans: '$\\lambda = \\frac{3}{4\\pi d^2 n}$' },
      ] as const;
      const c = pickOne(cases, rng);
      const wrong = [
        '$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$',
        '$\\lambda = \\frac{1}{\\pi d^2 n}$',
        '$\\lambda = \\frac{3}{4\\pi d^2 n}$',
        '$\\lambda = \\frac{1}{2\\pi d^2 n}$',
      ].filter((x) => x !== c.ans);
      return buildSmartMcq({
        signature: `sg15-eq-${c.name}`,
        typeId: 15,
        formulaIndex: 0,
        formulaLabel: 'গড় মুক্তপথ সূত্র',
        prompt: `${c.name} মতে গ্যাস অণুর গড় মুক্তপথের সমীকরণ কোনটি?`,
        correct: c.ans,
        distractors: wrong,
        explanation: {
          formulaUsed: 'ম্যাক্সওয়েল $\\frac{1}{\\sqrt{2}\\pi d^2 n}$, ক্লসিয়াস $\\frac{1}{\\pi d^2 n}$, বোল্টজম্যান $\\frac{3}{4\\pi d^2 n}$',
          whyThisValue: `${c.name} সমীকরণটি হলো ${c.ans}।`,
          steps: [
            `সর্বাধিক প্রচলিত সমীকরণ হলো ম্যাক্সওয়েলের $\\frac{1}{\\sqrt{2}\\pi d^2 n}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g15-vapor-laws',
    label: 'সম্পৃক্ত বনাম অসম্পৃক্ত বাষ্পের সূত্র',
    generate: (stage, rng = Math.random) => {
      const sat = pickOne([true, false], rng);
      return buildSmartMcq({
        signature: `sg15-vap-${sat}`,
        typeId: 15,
        formulaIndex: 1,
        formulaLabel: 'বাষ্প ও গ্যাস সূত্র',
        prompt: `${sat ? 'সম্পৃক্ত' : 'অসম্পৃক্ত'} বাষ্প নিচের কোন সূত্র মেনে চলে?`,
        correct: sat ? 'কোনোটিই নয়' : 'বয়েল ও চার্লস উভয় সূত্র',
        distractors: sat
          ? ['শুধু বয়েলের সূত্র', 'শুধু চার্লসের সূত্র', 'বয়েল ও চার্লস উভয় সূত্র']
          : ['শুধু বয়েলের সূত্র', 'শুধু চার্লসের সূত্র', 'কোনোটিই নয়'],
        explanation: {
          formulaUsed: 'সম্পৃক্ত: মানে না; অসম্পৃক্ত: বয়েল ও চার্লস মানে',
          whyThisValue: sat
            ? 'সম্পৃক্ত বাষ্পের চাপ কেবল তাপমাত্রার ওপর নির্ভর করে, তাই বয়েল–চার্লস মানে না।'
            : 'অসম্পৃক্ত বাষ্প প্রায় আদর্শ গ্যাসের মতো আচরণ করে বলে বয়েল ও চার্লস উভয় সূত্রই মানে।',
          steps: [
            sat ? 'সম্পৃক্ত বাষ্পচাপ আয়তনের ওপর নির্ভরশীল নয়।' : 'অসম্পৃক্ত বাষ্প বয়েল ও চার্লস উভয় সূত্র মেনে চলে।',
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g15-sat-make',
    label: 'অসম্পৃক্তকে সম্পৃক্ত করার উপায়',
    generate: (stage, rng = Math.random) => {
      return buildSmartMcq({
        signature: 'sg15-make-sat',
        typeId: 15,
        formulaIndex: 1,
        formulaLabel: 'বাষ্প সম্পৃক্তকরণ',
        prompt: 'কোনো আবদ্ধ স্থানের অসম্পৃক্ত বাষ্পকে সম্পৃক্ত বাষ্পে পরিণত করতে হলে কী করতে হবে?',
        correct: 'তাপমাত্রা কমাতে হবে অথবা আয়তন কমাতে হবে',
        distractors: [
          'তাপমাত্রা বাড়াতে হবে',
          'আয়তন বাড়াতে হবে',
          'চাপ কমাতে হবে',
        ],
        explanation: {
          formulaUsed: 'তাপমাত্রা$\\downarrow$ বা আয়তন$\\downarrow \\Rightarrow$ বাষ্প সম্পৃক্ত হয়',
          whyThisValue: 'তাপমাত্রা বা আয়তন কমালে বাষ্পচাপ সম্পৃক্ত মানের সমান হয়ে যায়।',
          steps: [
            'তাপমাত্রা বাড়ালে বাষ্প আরও অসম্পৃক্ত হয়; তাই তাপমাত্রা কমাতে হয়।',
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T16: readonly SmartPatternDef[] = [
  {
    id: 'g16-rh-calc',
    label: 'f ও F থেকে আপেক্ষিক আর্দ্রতা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { f: 12, F: 16, r: 75 },
        { f: 14, F: 20, r: 70 },
        { f: 15, F: 25, r: 60 },
        { f: 16, F: 20, r: 80 },
        { f: 9, F: 15, r: 60 },
        { f: 18, F: 24, r: 75 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg16-rh-${c.f}-${c.F}`,
        typeId: 16,
        formulaIndex: 0,
        formulaLabel: 'আপেক্ষিক আর্দ্রতা',
        prompt: `কোনো স্থানের বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $${c.F}\\text{ mmHg}$ এবং শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ $${c.f}\\text{ mmHg}$ হলে আপেক্ষিক আর্দ্রতা কত?`,
        correct: `$${c.r}\\%$`,
        distractors: [`$${100 - c.r}\\%$`, `$${c.r - 10}\\%$`, `$${Math.min(95, c.r + 10)}\\%$`],
        explanation: {
          formulaUsed: '$R = \\frac{f}{F}\\times 100\\%$',
          whyThisValue: `$\\frac{${c.f}}{${c.F}}\\times 100\\% = ${c.r}\\%$।`,
          steps: [
            `$R = \\frac{${c.f}}{${c.F}}\\times 100\\% = ${c.r}\\%$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g16-find-F',
    label: 'R ও f থেকে F নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { r: 70, f: 14, F: 20 },
        { r: 80, f: 16, F: 20 },
        { r: 60, f: 15, F: 25 },
        { r: 75, f: 15, F: 20 },
        { r: 50, f: 12, F: 24 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg16-fF-${c.r}-${c.f}`,
        typeId: 16,
        formulaIndex: 0,
        formulaLabel: 'সম্পৃক্ত বাষ্পচাপ F',
        prompt: `বায়ুর আপেক্ষিক আর্দ্রতা $${c.r}\\%$ এবং শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পচাপ $${c.f}\\text{ mmHg}$ হলে বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ কত?`,
        correct: `$${c.F}\\text{ mmHg}$`,
        distractors: [`$${c.F - 4}\\text{ mmHg}$`, `$$${c.F + 4}\\text{ mmHg}$`.replace('$$', '$'), `$${Math.round((c.f * c.r) / 100)}\\text{ mmHg}$`],
        explanation: {
          formulaUsed: '$F = \\frac{100f}{R}$',
          whyThisValue: `$F = \\frac{100\\times ${c.f}}{${c.r}} = ${c.F}\\text{ mmHg}$।`,
          steps: [
            `$F = \\frac{${c.f}\\times 100}{${c.r}} = ${c.F}\\text{ mmHg}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g16-find-f',
    label: 'R ও F থেকে শিশিরাঙ্কে বাষ্পচাপ f',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { r: 60, F: 20, f: 12 },
        { r: 75, F: 24, f: 18 },
        { r: 80, F: 25, f: 20 },
        { r: 50, F: 18, f: 9 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg16-ff-${c.r}-${c.F}`,
        typeId: 16,
        formulaIndex: 0,
        formulaLabel: 'শিশিরাঙ্কে চাপ f',
        prompt: `কোনো দিনে আপেক্ষিক আর্দ্রতা $${c.r}\\%$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত জলীয় বাষ্পচাপ $${c.F}\\text{ mmHg}$ হলে শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ কত?`,
        correct: `$${c.f}\\text{ mmHg}$`,
        distractors: [`$${c.f + 3}\\text{ mmHg}$`, `$${Math.max(2, c.f - 3)}\\text{ mmHg}$`, `$${c.F}\\text{ mmHg}$`],
        explanation: {
          formulaUsed: '$f = \\frac{R\\cdot F}{100}$',
          whyThisValue: `$f = \\frac{${c.r}\\times ${c.F}}{100} = ${c.f}\\text{ mmHg}$।`,
          steps: [
            `$f = \\frac{${c.r}}{100}\\times ${c.F} = ${c.f}\\text{ mmHg}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g16-hygro-forecast',
    label: 'হাইগ্রোমিটার আবহাওয়া পূর্বাভাস',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { cond: 'হঠাৎ কমে গেলে', ans: 'ঝড় হতে পারে' },
        { cond: 'ধীরে ধীরে কমতে থাকলে', ans: 'বৃষ্টি হতে পারে' },
        { cond: 'অনেক বেশি হলে', ans: 'আবহাওয়া শুষ্ক (নিম্ন আর্দ্রতা)' },
        { cond: 'শূন্য (সমান পাঠ) হলে', ans: 'বায়ু সম্পৃক্ত (R = 100%)' },
      ] as const;
      const c = pickOne(cases, rng);
      const wrong = [
        'ঝড় হতে পারে',
        'বৃষ্টি হতে পারে',
        'আবহাওয়া শুষ্ক (নিম্ন আর্দ্রতা)',
        'বায়ু সম্পৃক্ত (R = 100%)',
      ].filter((x) => x !== c.ans);
      return buildSmartMcq({
        signature: `sg16-hf-${c.cond}`,
        typeId: 16,
        formulaIndex: 1,
        formulaLabel: 'হাইগ্রোমিটার পূর্বাভাস',
        prompt: `শুষ্ক ও সিক্ত বাল্ব হাইগ্রোমিটারের দুই থার্মোমিটারের তাপমাত্রার পার্থক্য ${c.cond} কী বোঝায়?`,
        correct: c.ans,
        distractors: wrong,
        explanation: {
          formulaUsed: 'হাইগ্রোমিটার পাঠের পার্থক্য ($\\Delta\\theta$) নিয়ম',
          whyThisValue: `পার্থক্য ${c.cond} পূর্বাভাস হলো: ${c.ans}।`,
          steps: [
            'বেশি পার্থক্য $\\to$ শুষ্ক, ধীরে কম $\\to$ বৃষ্টি, হঠাৎ কম $\\to$ ঝড়, শূন্য $\\to$ সম্পৃক্ত।',
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g16-abs-hum',
    label: 'পরম আর্দ্রতার তাৎপর্য',
    generate: (stage, rng = Math.random) => {
      const g = pickOne([5, 10, 15, 20], rng);
      const kgStr = g === 10 ? '10^{-2}' : `${g}\\times 10^{-3}`;
      return buildSmartMcq({
        signature: `sg16-ah-${g}`,
        typeId: 16,
        formulaIndex: 0,
        formulaLabel: 'পরম আর্দ্রতা',
        prompt: `কোনো স্থানের বায়ুর পরম আর্দ্রতা $${kgStr}\\text{ kg m}^{-3}$ বলতে প্রতি ঘনমিটার বায়ুতে কত গ্রাম জলীয় বাষ্প বোঝায়?`,
        correct: `$${g}\\text{ g}$`,
        distractors: [`$${g * 10}\\text{ g}$`, `$${g / 10}\\text{ g}$`, `$${g * 100}\\text{ g}$`],
        explanation: {
          formulaUsed: '$1\\text{ kg} = 1000\\text{ g}$',
          whyThisValue: `$${kgStr}\\text{ kg} = ${g}\\text{ g}$ জলীয় বাষ্প প্রতি $1\\text{ m}^3$ বায়ুতে।`,
          steps: [
            `প্রতি ঘনমিটারে ভর $= ${g}\\text{ g}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'g16-evap-boil',
    label: 'বাষ্পায়ন ও স্ফুটনাঙ্ক ধারণা',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: 'বর্ষাকালের চেয়ে শীতকালে ভেজা কাপড় তাড়াতাড়ি শুকায় কেন?',
          ans: 'শীতকালে বায়ুর আপেক্ষিক আর্দ্রতা কম থাকে',
          wrong: ['শীতকালে তাপমাত্রা বেশি থাকে', 'শীতকালে বায়ু সম্পৃক্ত থাকে', 'শীতকালে জলীয় বাষ্প বেশি থাকে'],
        },
        {
          q: 'পর্বতের চূড়ায় রান্না করতে বেশি সময় লাগে কেন?',
          ans: 'বায়ুচাপ কম থাকায় পানির স্ফুটনাঙ্ক $100^\\circ\\text{C}$-এর নিচে নামে',
          wrong: ['বায়ুচাপ বেশি থাকে', 'পানির স্ফুটনাঙ্ক $100^\\circ\\text{C}$-এর বেশি হয়', 'অভিকর্ষজ ত্বরণ বেশি হয়'],
        },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sg16-eb-${c.ans}`,
        typeId: 16,
        formulaIndex: 1,
        formulaLabel: 'আর্দ্রতা ও স্ফুটনাঙ্ক',
        prompt: c.q,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: 'কম আর্দ্রতা $\\to$ দ্রুত বাষ্পায়ন; কম চাপ $\\to$ কম স্ফুটনাঙ্ক',
          whyThisValue: `${c.ans}।`,
          steps: [
            `সঠিক কারণ: ${c.ans}।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

export const CH10_IDEAL_GAS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  9: SMART_T9,
  10: SMART_T10,
  11: SMART_T11,
  12: SMART_T12,
  13: SMART_T13,
  14: SMART_T14,
  15: SMART_T15,
  16: SMART_T16,
};
