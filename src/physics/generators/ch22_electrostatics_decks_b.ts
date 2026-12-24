import type { StaticMcqSpec } from './helpers';

/**
 * Physics 2nd Paper — Chapter 2: স্থির তড়িৎ (Electrostatics)
 * Verified non-Agri Varsity MCQs for Types 118–120.
 * Strictly sourced from user-provided Varsity archive — ZERO Agri questions.
 */

// ============================================================================
// TYPE 118: সমান্তরাল পাত ও গোলকীয় ধারক, ডাইইলেকট্রিক ও সঞ্চিত শক্তি (30 Verified MCQs)
// ============================================================================
export const CH22_T118_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 1,
    formulaLabel: 'ধারকে সঞ্চিত শক্তি',
    sourceTag: 'KhU A 24-25',
    prompt: 'ধারকের সঞ্চিত শক্তির ক্ষেত্রে নিচের কোনটি সঠিক?',
    options: [
      '$U = \\frac{1}{2}VC^2$',
      '$U = \\frac{1}{2}CI^2$',
      '$U = \\frac{1}{2}V^2C$',
      '$U = \\frac{1}{2}\\cdot\\frac{Q}{C}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}CV^2 = \\frac{1}{2}V^2C$',
      whyThisValue: 'ধারকে সঞ্চিত শক্তি $U = \\frac{1}{2}CV^2 = \\frac{1}{2}QV = \\frac{Q^2}{2C}$।',
      steps: [
        '$C$ ও $V$-এর গুণনের বিনিময় বিধি অনুযায়ী $\\frac{1}{2}CV^2 = \\frac{1}{2}V^2C$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'শক্তির অনুপাত',
    sourceTag: 'DU A 25-26',
    prompt: 'একটি সমান্তরাল পাত ধারককে চার্জ করার ফলে এর পাত দুটির মধ্যে $x$ ভোল্ট বিভব পার্থক্য তৈরি হয়। পাতদ্বয়ের মধ্যবর্তী দূরত্ব অর্ধেক করে বিভব পার্থক্য দ্বিগুণ করা হলে এই দুই অবস্থায় সঞ্চিত শক্তির অনুপাত কত হবে?',
    options: ['$4 : 1$', '$1 : 8$', '$1 : 2$', '$1 : 4$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C \\propto \\frac{1}{d},\\quad U = \\frac{1}{2}CV^2$',
      whyThisValue: 'দূরত্ব অর্ধেকে $C_2 = 2C_1$ এবং বিভব দ্বিগুণে $V_2 = 2V_1$; তাই $U_2 = 2\\times 2^2 U_1 = 8U_1$।',
      steps: [
        '$\\frac{U_1}{U_2} = \\frac{C_1 V_1^2}{(2C_1)(2V_1)^2} = \\frac{1}{2\\times 4} = \\frac{1}{8}$',
        '$\\therefore U_1 : U_2 = 1 : 8$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 2,
    formulaLabel: 'ধাতব পাত প্রবেশ',
    sourceTag: 'DU A 23-24',
    prompt: 'পাত-দূরত্ব $d$ এবং ধারকত্ব $C$—এমন একটি সমান্তরাল পাত ধারকের পাত দুটির মাঝখানে $\\frac{d}{2}$ পুরুত্ববিশিষ্ট একটি ধাতব পাত স্থাপন করা হলো। নতুন ধারকত্ব কত হবে?',
    options: ['$\\frac{C}{d}$', '$\\frac{C}{2}$', '$4Cd$', '$2C$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C^{\\prime} = \\frac{\\epsilon_0 A}{d - t}$',
      whyThisValue: '$t = d/2$ পুরু ধাতব পাত বসানোয় কার্যকর বায়ু-দূরত্ব অর্ধেক ($d/2$) হয়ে ধারকত্ব দ্বিগুণ হয়।',
      steps: [
        '$C^{\\prime} = \\frac{\\epsilon_0 A}{d - d/2} = \\frac{\\epsilon_0 A}{d/2} = 2C$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: '$U = \\frac{1}{2}CV^2$',
    sourceTag: 'GST A 22-23',
    prompt: '$2\\,\\mu\\text{F}$ ধারকত্বের একটি ধারকে $2000\\text{ V}$ বিভব পার্থক্য প্রয়োগের পর ধারকে সঞ্চিত শক্তির পরিমাণ কত $\\text{J}$?',
    options: ['$8$', '$6$', '$4$', '$2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}CV^2$',
      whyThisValue: '$10^{-6}$ ও $(10^3)^2$ কাটাকাটি গিয়ে $\\frac{1}{2}\\times 2\\times 2^2 = 4\\text{ J}$।',
      steps: [
        '$U = \\frac{1}{2} \\times (2\\times 10^{-6}) \\times (2\\times 10^3)^2$',
        '$= 1 \\times 4 = 4\\text{ J}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'রৈখিক মাত্রা স্কেলিং',
    sourceTag: 'Varsity Standard',
    prompt: '$a$ দৈর্ঘ্যবিশিষ্ট দুটি বর্গাকার পাত দিয়ে গঠিত সমান্তরাল পাত ধারকের মধ্যবর্তী দূরত্ব $d$। ধারকের সমস্ত রৈখিক মাত্রা তিনগুণ করা হলে ধারকত্ব কতগুণ পরিবর্তন হবে?',
    options: ['$\\frac{1}{3}$', '$1$', '$3$', '$9$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C = \\frac{\\epsilon_0 a^2}{d}$',
      whyThisValue: '$a \\to 3a$ হলে $A \\to 9A$ এবং $d \\to 3d$, ফলে $C^{\\prime} = \\frac{9}{3}C = 3C$।',
      steps: [
        '$C^{\\prime} = \\frac{\\epsilon_0 (3a)^2}{3d} = \\frac{9}{3}\\frac{\\epsilon_0 a^2}{d} = 3C$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: '$C_k = KC_0$',
    sourceTag: 'BUP FST 19-20',
    prompt: 'বায়ুতে একটি ধারকের ধারকত্ব $10\\,\\mu\\text{F}$ হলে কাচে ঐ ধারকের ধারকত্ব কত? (কাচের ডাইইলেকট্রিক ধ্রুবক $5$)',
    options: ['$2\\,\\mu\\text{F}$', '$0.5\\,\\mu\\text{F}$', '$50\\,\\mu\\text{F}$', '$100\\,\\mu\\text{F}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C = KC_0$',
      whyThisValue: 'ডাইইলেকট্রিক মাধ্যম বসালে ধারকত্ব $K$ গুণ বাড়ে।',
      steps: [
        '$C = 5 \\times 10\\,\\mu\\text{F} = 50\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: '$Q = CV = \\frac{\\epsilon_0 A}{d}V$',
    sourceTag: 'BUP FST 18-19',
    prompt: 'একটি সমান্তরাল পাত ধারকের প্রত্যেক পাতের ক্ষেত্রফল $1.5\\times 10^6\\text{ mm}^2$ এবং পাতদ্বয়ের মধ্যবর্তী দূরত্ব $2\\text{ mm}$। বিভব পার্থক্য $60\\text{ V}$ হলে প্রত্যেক পাতের চার্জ কত $\\text{C}$?',
    options: [
      '$1.56\\times 10^{-9}$',
      '$3.98\\times 10^{-7}$',
      '$4.82\\times 10^{-9}$',
      '$5.15\\times 10^{-9}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$Q = \\frac{\\epsilon_0 A V}{d}$',
      whyThisValue: '$A = 1.5\\text{ m}^2, d = 2\\times 10^{-3}\\text{ m}$ হলে $Q = 8.854\\times 10^{-12} \\times 4.5\\times 10^4 \\approx 3.98\\times 10^{-7}\\text{ C}$।',
      steps: [
        '$A = 1.5\\text{ m}^2,\\; \\frac{AV}{d} = \\frac{1.5\\times 60}{2\\times 10^{-3}} = 4.5\\times 10^4$',
        '$Q = 8.854\\times 10^{-12} \\times 4.5\\times 10^4 = 3.98\\times 10^{-7}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 2,
    formulaLabel: 'ব্যাটারি বিচ্ছিন্ন ($Q$ স্থির)',
    sourceTag: 'DU A 20-21',
    prompt: 'একটি সমান্তরাল পাত ধারককে চার্জিত করার পর ব্যাটারি খুলে ফেলা হলো। এ অবস্থায় ধারকে সঞ্চিত শক্তি $U_0$। পাত দুটির দূরত্ব দ্বিগুণ করা হলে ধারকে সঞ্চিত শক্তি কত হবে?',
    options: ['$U_0/2$', '$U_0/4$', '$2U_0$', '$4U_0$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$U = \\frac{Q^2}{2C} = \\frac{Q^2 d}{2\\epsilon_0 A} \\propto d$',
      whyThisValue: 'ব্যাটারি খুলে ফেলায় চার্জ $Q$ স্থির; তাই শক্তি $d$-এর সমানুপাতিক হয়ে দ্বিগুণ ($2U_0$) হবে।',
      steps: [
        'ব্যাটারি খোলা $\\Rightarrow Q$ ধ্রুবক',
        '$d \\to 2d \\Rightarrow C \\to C/2 \\Rightarrow U = \\frac{Q^2}{2(C/2)} = 2U_0$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 1,
    formulaLabel: 'শক্তি ঘনত্বের একক',
    sourceTag: 'CU A 19-20',
    prompt: 'একটি সমান্তরাল পাত ধারকের একক আয়তনে সঞ্চিত স্থিতিশক্তির একক কোনটি?',
    options: [
      '$\\text{N/m}^3$',
      '$\\text{J/m}^3$',
      '$\\text{J/m}^2$',
      '$\\text{N}\\cdot\\text{m}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$u = \\frac{U}{\\text{Volume}}$',
      whyThisValue: 'শক্তির একক জুল ($\\text{J}$) এবং আয়তনের একক $\\text{m}^3$, তাই একক $\\text{J/m}^3$।',
      steps: [
        'একক আয়তনে শক্তি $= \\frac{\\text{জুল}}{\\text{মিটার}^3} = \\text{J/m}^3$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'গোলকীয় ধারকের ব্যাসার্ধ',
    sourceTag: 'JU A 24-25',
    prompt: 'কোনো গোলাকার পরিবাহীর ধারকত্ব $1\\text{ F}$ হলে এর ব্যাসার্ধ কত?',
    options: [
      '$1\\text{ m}$',
      '$9\\times 10^9\\text{ m}$',
      '$9\\times 10^5\\text{ m}$',
      '$9\\times 10^{11}\\text{ m}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C = 4\\pi\\epsilon_0 r \\Rightarrow r = \\frac{C}{4\\pi\\epsilon_0} = (9\\times 10^9)C$',
      whyThisValue: '$C = 1\\text{ F}$ হলে $r = 1 \\times 9\\times 10^9 = 9\\times 10^9\\text{ m}$।',
      steps: [
        '$r = 9\\times 10^9 \\times 1 = 9\\times 10^9\\text{ m}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: '$Q = CV$',
    sourceTag: 'CU A 14-15',
    prompt: '$1\\,\\mu\\text{F}$ ধারকত্বের কোনো ধারক $100\\text{ V}$ বিশিষ্ট বিদ্যুৎ উৎসের সাথে সংযুক্ত করলে ধারকে সঞ্চিত আধান কত কুলম্ব হবে?',
    options: ['$10^{-4}$', '$10^{-3}$', '$10^{-2}$', '$10^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$Q = CV$',
      whyThisValue: '$10^{-6} \\times 10^2 = 10^{-4}\\text{ C}$।',
      steps: [
        '$Q = (1\\times 10^{-6}) \\times 100 = 10^{-4}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 1,
    formulaLabel: '$U = \\frac{1}{2}CV^2$',
    sourceTag: 'CU A 13-14',
    prompt: '$4\\,\\mu\\text{F}$ ধারকত্ববিশিষ্ট একটি ধারককে $9.0\\text{ V}$ ব্যাটারি দ্বারা চার্জিত করলে এতে সঞ্চিত শক্তির পরিমাণ কত?',
    options: [
      '$1.82\\times 10^{-5}\\text{ J}$',
      '$1.62\\times 10^{-4}\\text{ J}$',
      '$1.72\\times 10^{-5}\\text{ J}$',
      '$1.62\\times 10^{-5}\\text{ J}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}CV^2$',
      whyThisValue: '$\\frac{1}{2}\\times 4\\times 81 = 162\\,\\mu\\text{J} = 1.62\\times 10^{-4}\\text{ J}$।',
      steps: [
        '$U = \\frac{1}{2} \\times 4\\times 10^{-6} \\times 9^2$',
        '$= 2 \\times 81 \\times 10^{-6} = 1.62\\times 10^{-4}\\text{ J}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 1,
    formulaLabel: 'সঞ্চিত শক্তির সূত্র',
    sourceTag: 'MBSTU A 17-18',
    prompt: 'ধারকে সঞ্চিত শক্তির ক্ষেত্রে কোনটি সঠিক?',
    options: [
      '$W = \\frac{1}{2}CV$',
      '$W = \\frac{1}{2}V^2C$',
      '$W = \\frac{1}{2}C^2V$',
      '$W = \\frac{1}{2}QV^2$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = \\frac{1}{2}CV^2$',
      whyThisValue: 'বিভবের বর্গের সাথে $C$-এর গুণফলের অর্ধেকই ধারকের সঞ্চিত শক্তি।',
      steps: [
        '$W = \\frac{1}{2}CV^2 = \\frac{1}{2}V^2C$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: '$Q = CV$',
    sourceTag: 'JU A 20-21',
    prompt: 'একটি পরিবাহকের ধারকত্ব $40\\text{ F}$ হলে এতে কত চার্জ প্রদান করলে এর বিভব $8\\text{ V}$ হবে?',
    options: ['$280\\text{ C}$', '$300\\text{ C}$', '$320\\text{ C}$', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q = CV$',
      whyThisValue: '$40 \\times 8 = 320\\text{ C}$।',
      steps: [
        '$Q = 40 \\times 8 = 320\\text{ C}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 1,
    formulaLabel: 'শক্তি কোথায় জমা থাকে',
    sourceTag: 'JU A 19-20',
    prompt: '$4.7\\,\\mu\\text{F}$ মানের একটি ধারকের দুই প্রান্তের বিভব $+12\\text{ V}$ থেকে বাড়িয়ে $+24\\text{ V}$ করা হলে ধারকের সঞ্চিত শক্তি—',
    options: [
      'ধনাত্মক পাতে বাড়বে',
      'ঋণাত্মক পাতে বাড়বে',
      'পাতের মধ্যবর্তী বৈদ্যুতিক ক্ষেত্রে জমা হবে',
      'কোনোটিই নয়',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$u = \\frac{1}{2}\\epsilon_0 E^2$',
      whyThisValue: 'ধারকের শক্তি কোনো নির্দিষ্ট পাতে নয়, বরং দুই পাতের মধ্যবর্তী বৈদ্যুতিক ক্ষেত্রে সঞ্চিত থাকে।',
      steps: [
        'বিভব বাড়লে পাতদ্বয়ের মধ্যবর্তী তড়িৎক্ষেত্র $E$ শক্তিশালী হয়',
        'ফলে শক্তি ঐ বৈদ্যুতিক ক্ষেত্রে জমা হয়',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'ডাইইলেকট্রিকের প্রভাব',
    sourceTag: 'JU A 19-20',
    prompt: 'সমান্তরাল পাত ধারকের ধারকত্ব বাড়বে যদি দুই পাতের মধ্যবর্তী স্থানটি—',
    options: [
      'বায়ুশূন্য করা হয়',
      'বায়ু চলাচল বাড়িয়ে দেওয়া হয়',
      'ডাইইলেকট্রিক দিয়ে পূর্ণ করা হয়',
      'কোনোটিই নয়',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C = \\frac{K\\epsilon_0 A}{d} \\propto K$',
      whyThisValue: 'ডাইইলেকট্রিক পদার্থের $K > 1$ হওয়ায় এটি প্রবেশ করালে ধারকত্ব $K$ গুণ বাড়ে।',
      steps: [
        '$C \\propto K$; ডাইইলেকট্রিক পূর্ণ করলে $K$ বাড়ে $\\Rightarrow C$ বাড়ে',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 0,
    formulaLabel: '$K = C_k / C_0$',
    sourceTag: 'RU C 15-16',
    prompt: 'সমান্তরাল পাত ধারকের দুটি পাতের মধ্যবর্তী স্থান একটি ডাইইলেকট্রিক দ্বারা পূর্ণ করায় ধারকত্ব $5\\,\\mu\\text{F}$ থেকে বেড়ে $60\\,\\mu\\text{F}$ হয়। ডাইইলেকট্রিকটির পরাবৈদ্যুতিক ধ্রুবকের মান কত?',
    options: ['$65$', '$55$', '$12$', '$10$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$K = \\frac{C_k}{C_0}$',
      whyThisValue: '$60 / 5 = 12$।',
      steps: [
        '$K = \\frac{60\\,\\mu\\text{F}}{5\\,\\mu\\text{F}} = 12$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 1,
    formulaLabel: '$U \\propto V^2$',
    sourceTag: 'DU A 12-13',
    prompt: 'একটি নির্দিষ্ট ধারকের দুই পাতের মধ্যে বিভব পার্থক্য $3\\text{ V}$ এবং ধারকের সঞ্চিত শক্তি $X$। ধারকের বিভব পার্থক্য বৃদ্ধি করে $9\\text{ V}$ করা হলে সঞ্চিত শক্তি কত হবে?',
    options: ['$3X$', '$6X$', '$9X$', '$27X$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}CV^2 \\Rightarrow U \\propto V^2$',
      whyThisValue: 'নির্দিষ্ট ধারকত্ব $C$-তে বিভব $3$ গুণ ($3\\text{ V}\\to 9\\text{ V}$) করলে সঞ্চিত শক্তি $3^2 = 9$ গুণ হয়।',
      steps: [
        '$\\frac{U_2}{U_1} = \\left(\\frac{V_2}{V_1}\\right)^2 = \\left(\\frac{9}{3}\\right)^2 = 9$',
        '$\\therefore U_2 = 9X$',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 0,
    formulaLabel: '$C \\propto A/d$',
    sourceTag: 'RU C 13-14',
    prompt: 'একটি সমান্তরাল পাত ধারকের মধ্যবর্তী দূরত্ব ও পাতদ্বয়ের ক্ষেত্রফল উভয়ই দুই গুণ বৃদ্ধি করলে ধারকত্ব কী হবে?',
    options: ['$2$ গুণ বাড়বে', '$2$ গুণ কমবে', '$4$ গুণ বাড়বে', 'অপরিবর্তিত থাকবে'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C = \\frac{\\epsilon_0 A}{d}$',
      whyThisValue: '$A$ ও $d$ উভয়ই দ্বিগুণ করলে $\\frac{2A}{2d} = \\frac{A}{d}$, তাই ধারকত্ব অপরিবর্তিত থাকে।',
      steps: [
        '$C^{\\prime} = \\frac{\\epsilon_0 (2A)}{2d} = \\frac{\\epsilon_0 A}{d} = C$',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 0,
    formulaLabel: '$C$-এর নির্ভরশীলতা',
    sourceTag: 'JU A 16-17',
    prompt: 'একটি স্থির দূরত্বে রাখা সমান্তরাল পাত ধারকের ধারকত্ব তার উপর প্রযুক্ত বিদ্যুৎ বিভবের—',
    options: ['সমানুপাতিক', 'ব্যস্তানুপাতিক', 'বর্গানুপাতিক', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C = \\frac{K\\epsilon_0 A}{d}$',
      whyThisValue: 'ধারকত্ব কেবল জ্যামিতি ($A, d$) ও মাধ্যমের ($K$) ওপর নির্ভর করে—প্রযুক্ত বিভব $V$-এর ওপর নয়।',
      steps: [
        '$V$ বদলালে $Q$ সমানুপাতে বদলায়, কিন্তু অনুপাত $C = Q/V$ ধ্রুবক থাকে',
      ],
    },
  },
  {
    id: 'q21',
    formulaIndex: 2,
    formulaLabel: 'ব্যাটারি বিচ্ছিন্ন করে $d$ বৃদ্ধি',
    sourceTag: 'RU H 17-18',
    prompt: 'একটি সমান্তরাল পাত ধারককে আহিত করার পর ব্যাটারি থেকে বিমুক্ত করা হলো। যদি ধারকের পাত দুটি একটি অন্তরকের হাতল দ্বারা দূরে সরানো হয়, তবে—',
    options: [
      'ধারকের আধান বৃদ্ধি পাবে',
      'পাত দুটির বিভব পার্থক্য বৃদ্ধি পাবে',
      'ধারকত্ব বৃদ্ধি পাবে',
      'ধারকে সঞ্চিত শক্তি হ্রাস পাবে',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$Q = \\text{ধ্রুবক},\\; C \\propto \\frac{1}{d},\\; V = \\frac{Q}{C} \\propto d$',
      whyThisValue: 'ব্যাটারি খোলা থাকায় $Q$ স্থির; $d$ বাড়ালে $C$ কমে, ফলে $V = Q/C$ এবং $U = Q^2/2C$ উভয়ই বাড়ে।',
      steps: [
        '$d\\uparrow \\Rightarrow C\\downarrow$',
        '$Q$ স্থির থাকায় $V = Q/C \\uparrow$ (বিভব পার্থক্য বৃদ্ধি পাবে)',
      ],
    },
  },
  {
    id: 'q22',
    formulaIndex: 0,
    formulaLabel: '$C = 4\\pi\\epsilon_0 K r$',
    sourceTag: 'JU A 15-16',
    prompt: '$1.2$ তড়িৎ মাধ্যাঙ্কবিশিষ্ট মাধ্যমে $12\\text{ cm}$ ব্যাসার্ধের একটি গোলাকার ধাতব পরিবাহীর ধারকত্ব কত?',
    options: [
      '$16\\times 10^{-9}\\text{ F}$',
      '$16\\times 10^{-12}\\text{ F}$',
      '$16\\times 10^{-13}\\text{ F}$',
      '$10\\times 10^{-13}\\text{ F}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C = \\frac{Kr}{9\\times 10^9}$',
      whyThisValue: '$1.2 \\times 0.12 = 0.144$; এবং $0.144 / 9 = 0.016 \\Rightarrow 16\\times 10^{-12}\\text{ F}$।',
      steps: [
        '$C = \\frac{1.2 \\times 0.12}{9\\times 10^9} = \\frac{144\\times 10^{-3}}{9}\\times 10^{-9}$',
        '$= 16\\times 10^{-12}\\text{ F}$',
      ],
    },
  },
  {
    id: 'q23',
    formulaIndex: 0,
    formulaLabel: '$C = Q/V$',
    sourceTag: 'JU A 14-15',
    prompt: 'একটি পরিবাহীতে $10$ কুলম্ব চার্জ প্রদান করায় এর বিভব $2\\text{ V}$ হলো। পরিবাহীর ধারকত্ব কত হবে?',
    options: ['$5\\text{ F}$', '$1/5\\text{ F}$', '$20\\text{ F}$', '$1/20\\text{ F}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C = \\frac{Q}{V}$',
      whyThisValue: '$10 / 2 = 5\\text{ F}$।',
      steps: [
        '$C = \\frac{10}{2} = 5\\text{ F}$',
      ],
    },
  },
  {
    id: 'q24',
    formulaIndex: 0,
    formulaLabel: '$C \\propto A/d$',
    sourceTag: 'JU A 14-15',
    prompt: 'একটি সমান্তরাল পাত ধারকের প্রত্যেক পাতের ক্ষেত্রফল $3$ গুণ বৃদ্ধি পেলে ও পাতদ্বয়ের মধ্যবর্তী দূরত্ব $6$ গুণ হ্রাস পেলে ধারকের ধারকত্ব কী হবে?',
    options: [
      '$18$ গুণ বৃদ্ধি পাবে',
      '$18$ গুণ হ্রাস পাবে',
      '$2$ গুণ বৃদ্ধি পাবে',
      '$2$ গুণ হ্রাস পাবে',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C \\propto \\frac{A}{d}$',
      whyThisValue: '$A \\to 3A$ এবং $d \\to d/6$ হলে $\\frac{3}{1/6} = 18$ গুণ বৃদ্ধি পাবে।',
      steps: [
        '$\\frac{C_2}{C_1} = \\frac{3}{1/6} = 18$',
      ],
    },
  },
  {
    id: 'q25',
    formulaIndex: 1,
    formulaLabel: '$U = \\frac{1}{2}QV$',
    sourceTag: 'RU H 12-13',
    prompt: '$1000\\text{ V}$ ব্যাটারির দুই প্রান্তে একটি ধারক যুক্ত করায় ধারকে $50\\text{ J}$ শক্তি সঞ্চিত হলো। ধারকে সঞ্চিত চার্জের পরিমাণ কত?',
    options: ['$10\\text{ C}$', '$1\\text{ C}$', '$10^{-1}\\text{ C}$', '$10^{-2}\\text{ C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}QV \\Rightarrow Q = \\frac{2U}{V}$',
      whyThisValue: '$\\frac{2\\times 50}{1000} = \\frac{100}{1000} = 10^{-1}\\text{ C}$।',
      steps: [
        '$Q = \\frac{2 \\times 50}{1000} = 0.1\\text{ C} = 10^{-1}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q26',
    formulaIndex: 0,
    formulaLabel: '$C \\propto A/d$',
    sourceTag: 'RU H 11-12',
    prompt: 'একটি সমান্তরাল পাত ধারকের পাতদ্বয়ের মধ্যবর্তী দূরত্ব অর্ধেক ও পাতদ্বয়ের ক্ষেত্রফল দ্বিগুণ করলে ধারকত্ব কতগুণ বৃদ্ধি পাবে?',
    options: ['দ্বিগুণ', 'তিনগুণ', 'চারগুণ', 'পূর্বের ন্যায় থাকবে'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C \\propto \\frac{A}{d}$',
      whyThisValue: '$\\frac{2A}{d/2} = 4\\frac{A}{d}$, অর্থাৎ চারগুণ হবে।',
      steps: [
        '$C^{\\prime} = \\frac{\\epsilon_0(2A)}{d/2} = 4C$',
      ],
    },
  },
  {
    id: 'q27',
    formulaIndex: 0,
    formulaLabel: 'বৃত্তাকার পাতের ব্যাস ও $d$ দ্বিগুণ',
    sourceTag: 'DU A 08-09',
    prompt: 'একটি বৃত্তাকার পৃষ্ঠতলবিশিষ্ট সমান্তরাল পাত ধারকের পৃষ্ঠতলের ব্যাস ও পাত দুটির মধ্যবর্তী দূরত্ব দুটিকেই দ্বিগুণ করা হলো। ধারকটির নতুন ধারকত্ব পূর্বের তুলনায়—',
    options: ['একই থাকবে', 'দ্বিগুণ হবে', 'চারগুণ হবে', 'অর্ধেক হবে'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C = \\frac{\\pi r^2 \\epsilon_0}{d}$',
      whyThisValue: 'ব্যাস দ্বিগুণে ক্ষেত্রফল $4$ গুণ হয়, আর দূরত্ব দ্বিগুণে ভাগ $2$ হয়ে নিট $4/2 = 2$ গুণ হয়।',
      steps: [
        '$C^{\\prime} = \\frac{\\pi (2r)^2 \\epsilon_0}{2d} = \\frac{4}{2}C = 2C$',
      ],
    },
  },
  {
    id: 'q28',
    formulaIndex: 0,
    formulaLabel: 'সমান্তরাল পাত = গোলকীয় ধারক',
    sourceTag: 'DU A 05-06',
    prompt: 'একটি সমান্তরাল পাত ধারকের প্রত্যেক পাতের ক্ষেত্রফল $0.01\\text{ m}^2$। পাত দুটির মধ্যে কত পুরুত্বের অভ্র পাত ($K = 6$) প্রবেশ করালে ধারকটির ধারকত্ব $1\\text{ m}$ ব্যাসার্ধবিশিষ্ট একটি গোলকীয় পরিবাহীর ধারকত্বের সমান হবে?',
    options: [
      '$5\\times 10^{-3}\\text{ m}$',
      '$4.8\\times 10^{-3}\\text{ m}$',
      '$4.7\\times 10^{-3}\\text{ m}$',
      '$4.77\\times 10^{-3}\\text{ m}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{K\\epsilon_0 A}{d} = 4\\pi\\epsilon_0 r \\Rightarrow d = \\frac{KA}{4\\pi r}$',
      whyThisValue: 'উভয় পাশ থেকে $\\epsilon_0$ কাটা গিয়ে $d = \\frac{6\\times 0.01}{4\\pi\\times 1} = 4.77\\times 10^{-3}\\text{ m}$।',
      steps: [
        '$d = \\frac{6 \\times 0.01}{4 \\times 3.1416 \\times 1} = \\frac{0.06}{12.566}$',
        '$= 4.77\\times 10^{-3}\\text{ m}$',
      ],
    },
  },
  {
    id: 'q29',
    formulaIndex: 2,
    formulaLabel: 'একই আধানে ডাইইলেকট্রিক প্রবেশ',
    sourceTag: 'DU A 03-04',
    prompt: 'একটি সমান্তরাল পাত ধারকের পাতদ্বয়ের মধ্যবর্তী স্থান বায়ুর ($K=1$) পরিবর্তে $K=20$ ডাইইলেকট্রিক ধ্রুবকের পদার্থ দ্বারা পূর্ণ করা হলো। কিন্তু দুই পাতে একই আধান রাখা হলে—',
    options: [
      'শুধু পাতদ্বয়ের বিভব পার্থক্য পরিবর্তিত হবে',
      'শুধু ধারকত্ব পরিবর্তিত হবে',
      'ধারকত্ব ও বিভব পার্থক্য একই থাকবে',
      'উভয়ই পরিবর্তিত হবে',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C^{\\prime} = KC,\\quad V^{\\prime} = \\frac{Q}{C^{\\prime}} = \\frac{V}{K}$',
      whyThisValue: 'ডাইইলেকট্রিক প্রবেশে ধারকত্ব $20$ গুণ বাড়ে এবং আধান স্থির থাকায় বিভব পার্থক্য $20$ গুণ কমে—অর্থাৎ উভয়ই পরিবর্তিত হয়।',
      steps: [
        '$C \\to 20C$ (ধারকত্ব বাড়ে)',
        '$Q$ স্থির থাকায় $V = Q/C \\to V/20$ (বিভব পার্থক্য কমে)',
      ],
    },
  },
  {
    id: 'q30',
    formulaIndex: 1,
    formulaLabel: '$U = \\frac{1}{2}CV^2$',
    sourceTag: 'DU A 00-01',
    prompt: '$3\\,\\mu\\text{F}$ ধারকত্ববিশিষ্ট একটি ধারককে একটি $200\\text{ V}$ ব্যাটারি দ্বারা পূর্ণ চার্জিত করা হলো। ধারকে সঞ্চিত শক্তির পরিমাণ কত?',
    options: [
      '$0.66\\times 10^{10}\\text{ J}$',
      '$0.06\\text{ J}$',
      '$0.12\\text{ J}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}CV^2$',
      whyThisValue: '$\\frac{1}{2}\\times 3\\times 10^{-6}\\times 4\\times 10^4 = 6\\times 10^{-2} = 0.06\\text{ J}$।',
      steps: [
        '$U = \\frac{1}{2} \\times 3\\times 10^{-6} \\times (200)^2$',
        '$= 1.5 \\times 4 \\times 10^{-2} = 0.06\\text{ J}$',
      ],
    },
  },
];

// ============================================================================
// TYPE 119: ধারকের শ্রেণি ও সমান্তরাল সমবায় ও বর্তনী (20 Verified MCQs)
// ============================================================================
export const CH22_T119_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'মিশ্র ধারক সমবায়',
    sourceTag: 'JU A 25-26',
    prompt: '$6\\,\\mu\\text{F}$ ও $3\\,\\mu\\text{F}$ ধারক দুটি সমান্তরালে যুক্ত রয়েছে। এই সমান্তরাল সমাবেশটিকে পরে $2\\,\\mu\\text{F}$ ধারকের সঙ্গে শ্রেণিবদ্ধভাবে যুক্ত করলে মোট তুল্য ধারকত্ব কত হবে?',
    options: [
      '$\\frac{18}{11}\\,\\mu\\text{F}$',
      '$\\frac{7}{2}\\,\\mu\\text{F}$',
      '$\\frac{11}{18}\\,\\mu\\text{F}$',
      '$\\frac{5}{2}\\,\\mu\\text{F}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C_p = C_1 + C_2,\\quad C_{\\text{eq}} = \\frac{C_p C_3}{C_p + C_3}$',
      whyThisValue: 'প্রথমে $6+3=9\\,\\mu\\text{F}$, পরে $9$ ও $2$ শ্রেণিতে যুক্ত হয়ে $\\frac{9\\times 2}{9+2} = \\frac{18}{11}\\,\\mu\\text{F}$।',
      steps: [
        'সমান্তরালে $C_p = 6 + 3 = 9\\,\\mu\\text{F}$',
        'শ্রেণিতে $C_{\\text{eq}} = \\frac{9\\times 2}{9 + 2} = \\frac{18}{11}\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: '$C_p / C_s = n^2$',
    sourceTag: 'RU C 24-25',
    prompt: 'তিনটি সমান মানের ধারক সমান্তরালে যুক্ত থাকলে বর্তনীর তুল্য ধারকত্ব শ্রেণি সমবায়ে যুক্ত তুল্য ধারকত্বের তুলনায় কত গুণ?',
    options: ['এক-তৃতীয়াংশ', '$3$ গুণ', '$9$ গুণ', 'এক-নবমাংশ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{C_p}{C_s} = n^2$',
      whyThisValue: '$n = 3$ হলে $C_p = 3C$ ও $C_s = C/3$, তাই $C_p / C_s = 3^2 = 9$ গুণ।',
      steps: [
        '$C_p = 3C,\\; C_s = C/3$',
        '$\\frac{C_p}{C_s} = 3^2 = 9$ গুণ',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: '$C_1 + C_2$ ও $C_1 C_2 = C_p C_s$',
    sourceTag: 'KhU A 17-18',
    prompt: 'দুটি ধারককে সমান্তরালভাবে যুক্ত করলে তুল্য ধারকত্ব $5\\text{ F}$ এবং শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব $1.2\\text{ F}$ হয়। ধারক দুটির ধারকত্ব কত ফ্যারাড?',
    options: ['$1,\\; 4$', '$1,\\; 0.2$', '$3,\\; 2$', '$0.8,\\; 0.4$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C_1 + C_2 = C_p,\\quad C_1 C_2 = C_p C_s$',
      whyThisValue: 'যোগফল $5$ এবং গুণফল $5\\times 1.2 = 6$ একমাত্র $3$ ও $2$-এর ক্ষেত্রেই মেলে।',
      steps: [
        '$C_1 + C_2 = 5$ এবং $C_1 C_2 = 5 \\times 1.2 = 6$',
        '$\\Rightarrow C_1 = 3\\text{ F},\\; C_2 = 2\\text{ F}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 0,
    formulaLabel: 'শ্রেণিতে ক্ষুদ্রতম সীমা',
    sourceTag: 'JU A 24-25',
    prompt: '$1.0\\,\\mu\\text{F}, 100.0\\,\\mu\\text{F}$ এবং $1000.0\\,\\mu\\text{F}$ মানের তিনটি ধারককে শ্রেণি সমবায়ে যুক্ত করা হলো। এদের সমতুল্য ধারকত্ব—',
    options: [
      '$C_s > 1000\\,\\mu\\text{F}$',
      '$C_s < 1.0\\,\\mu\\text{F}$',
      '$C_s = 10\\,\\mu\\text{F}$',
      '$C_s > 100\\,\\mu\\text{F}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'শ্রেণিতে $C_s < C_{\\min}$',
      whyThisValue: 'ধারক শ্রেণিতে থাকলে তুল্য ধারকত্ব সর্বদা সবচেয়ে ছোট ধারকটির ($1.0\\,\\mu\\text{F}$) চেয়েও কম হয়।',
      steps: [
        '$\\frac{1}{C_s} = 1 + 0.01 + 0.001 = 1.011 > 1$',
        '$\\Rightarrow C_s \\approx 0.989\\,\\mu\\text{F} < 1.0\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: '$C_p / C_s = n^2$',
    sourceTag: 'JU A 13-14',
    prompt: 'সমান ধারকত্বের দুটি ধারকের সমান্তরাল সমবায়ে থাকাকালীন ধারকত্ব শ্রেণিবদ্ধ সমবায়ে থাকাকালীন ধারকত্বের কত গুণ হবে?',
    options: ['$2$ গুণ', '$3$ গুণ', '$4$ গুণ', '$6$ গুণ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{C_p}{C_s} = n^2$',
      whyThisValue: '$n = 2$ হলে $C_p / C_s = 2^2 = 4$ গুণ।',
      steps: [
        '$C_p = 2C,\\; C_s = C/2 \\Rightarrow \\frac{C_p}{C_s} = 4$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 1,
    formulaLabel: '$C_p / C_s = n^2$',
    sourceTag: 'BUP FST 18-19',
    prompt: 'সমান ধারকত্বের $4$টি ধারকের সমান্তরাল সমবায়ে থাকাকালীন সমতুল্য ধারকত্ব তাদের শ্রেণি সমবায়ে থাকাকালীন সমতুল্য ধারকত্বের কত গুণ?',
    options: ['$4$', '$8$', '$16$', '$2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{C_p}{C_s} = n^2$',
      whyThisValue: '$n = 4$ হলে $C_p = 4C$ এবং $C_s = C/4$, ফলে $C_p / C_s = 4^2 = 16$ গুণ।',
      steps: [
        '$\\frac{C_p}{C_s} = \\frac{4C}{C/4} = 16$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'মিশ্র ধারক সমবায়',
    sourceTag: 'JU A 23-24',
    prompt: 'একটি বর্তনীতে $5\\,\\mu\\text{F}$-এর দুটি ধারক সমান্তরালে সংযোগ করে তার সাথে আরেকটি $5\\,\\mu\\text{F}$-এর ধারক সিরিজে সংযোগ করা হলো। মোট তুল্য ধারকত্ব কত?',
    options: [
      '$3.33\\,\\mu\\text{F}$',
      '$7.80\\,\\mu\\text{F}$',
      '$8.43\\,\\mu\\text{F}$',
      '$15\\,\\mu\\text{F}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C_p = 5 + 5 = 10\\,\\mu\\text{F},\\quad C_{\\text{eq}} = \\frac{10\\times 5}{10 + 5}$',
      whyThisValue: '$10\\,\\mu\\text{F}$ ও $5\\,\\mu\\text{F}$ শ্রেণিতে যুক্ত হলে $\\frac{50}{15} = 3.33\\,\\mu\\text{F}$।',
      steps: [
        'সমান্তরালে $C_p = 5 + 5 = 10\\,\\mu\\text{F}$',
        'শ্রেণিতে $C_{\\text{eq}} = \\frac{10\\times 5}{10+5} = \\frac{50}{15} = 3.33\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: '৩ ধারকের শ্রেণি সমবায়',
    sourceTag: 'JU A 23-24',
    prompt: '$2\\,\\mu\\text{F}, 4\\,\\mu\\text{F}$ এবং $5\\,\\mu\\text{F}$ ধারকত্ববিশিষ্ট তিনটি ধারক শ্রেণি সমবায়ে সংযোগ করা হলো। এদের সমতুল্য ধারকত্ব কত?',
    options: [
      '$0.95\\,\\mu\\text{F}$',
      '$11\\,\\mu\\text{F}$',
      '$1.05\\,\\mu\\text{F}$',
      '$1.33\\,\\mu\\text{F}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{1}{C_s} = \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{5}$',
      whyThisValue: '$\\frac{10+5+4}{20} = \\frac{19}{20}$ হলে উল্টে $C_s = \\frac{20}{19} \\approx 1.05\\,\\mu\\text{F}$।',
      steps: [
        '$\\frac{1}{C_s} = \\frac{10 + 5 + 4}{20} = \\frac{19}{20}$',
        '$C_s = \\frac{20}{19} \\approx 1.05\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'অজানা ৩য় ধারক নির্ণয়',
    sourceTag: 'JU A 23-24',
    prompt: 'তিনটি ধারকের শ্রেণিবদ্ধ বিন্যাসের মোট ধারকত্ব $1\\,\\mu\\text{F}$। দুটি ধারকের মান যথাক্রমে $3\\,\\mu\\text{F}$ ও $6\\,\\mu\\text{F}$ হলে তৃতীয়টির মান কত?',
    options: ['$9\\,\\mu\\text{F}$', '$3\\,\\mu\\text{F}$', '$2\\,\\mu\\text{F}$', '$18\\,\\mu\\text{F}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{1}{1} = \\frac{1}{3} + \\frac{1}{6} + \\frac{1}{C_3}$',
      whyThisValue: '$3$ ও $6$-এর শ্রেণি তুল্য $2\\,\\mu\\text{F}$; আরেকটি $2\\,\\mu\\text{F}$ শ্রেণিতে দিলে $2/2 = 1\\,\\mu\\text{F}$ হয়।',
      steps: [
        '$\\frac{1}{3} + \\frac{1}{6} = \\frac{1}{2}$',
        '$\\frac{1}{C_3} = 1 - \\frac{1}{2} = \\frac{1}{2} \\Rightarrow C_3 = 2\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'মিশ্র বর্তনীর তুল্য ধারকত্ব',
    sourceTag: 'GST A 23-24',
    prompt: 'একটি বর্তনীর উপরের শাখায় দুটি $4\\,\\mu\\text{F}$ ধারক শ্রেণিতে যুক্ত হয়ে মাঝের $2\\,\\mu\\text{F}$ ও নিচের $2\\,\\mu\\text{F}$ ধারকের সাথে সমান্তরালে আছে এবং এই সমান্তরাল অংশটি একটি $3\\,\\mu\\text{F}$ ধারকের সাথে শ্রেণিতে যুক্ত। পুরো বর্তনীর তুল্য ধারকত্ব কত $\\mu\\text{F}$?',
    options: ['$1$', '$2$', '$3$', '$2.2$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'ধাপে ধাপে শ্রেণি $\\to$ সমান্তরাল $\\to$ শ্রেণি',
      whyThisValue: '$(4\\text{-series-}4) = 2$; সমান্তরালে $2+2+2 = 6$; শেষে $6$ ও $3$ শ্রেণিতে $= 2\\,\\mu\\text{F}$।',
      steps: [
        'উপরের শাখা: $4/2 = 2\\,\\mu\\text{F}$',
        'সমান্তরালে: $2 + 2 + 2 = 6\\,\\mu\\text{F}$',
        'শেষে শ্রেণিতে: $\\frac{6\\times 3}{6+3} = 2\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'মিশ্র সজ্জার তুল্য ধারকত্ব',
    sourceTag: 'RU C 20-21',
    prompt: 'প্রতিটি $100\\text{ F}$ মানের $7$টি ধারকের মধ্যে মাঝের $5$টি শ্রেণিতে যুক্ত হয়ে প্রথম ও শেষ ধারক দুটির সাথে সমান্তরালে যুক্ত থাকলে পুরো সজ্জার তুল্য ধারকত্ব কত?',
    options: ['$100\\text{ F}$', '$700\\text{ F}$', '$220\\text{ F}$', '$45.45\\text{ F}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C_s = C/5,\\quad C_{\\text{eq}} = C + C_s + C$',
      whyThisValue: 'মাঝের ৫টি শ্রেণিতে $100/5 = 20\\text{ F}$, এবং দুপাশের $100\\text{ F}$ সমান্তরালে যোগ হয়ে $220\\text{ F}$।',
      steps: [
        '$C_s = \\frac{100}{5} = 20\\text{ F}$',
        '$C_{\\text{eq}} = 100 + 20 + 100 = 220\\text{ F}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'অজানা ২য় ধারক',
    sourceTag: 'JU A 23-24',
    prompt: 'দুটি ধারক শ্রেণি সমবায়ে যুক্ত করলে তুল্য ধারকত্ব $2.4\\,\\mu\\text{F}$ হয়। একটি ধারকের ধারকত্ব $6\\,\\mu\\text{F}$ হলে অন্যটির ধারকত্ব কত হবে?',
    options: ['$3\\,\\mu\\text{F}$', '$4\\,\\mu\\text{F}$', '$2\\,\\mu\\text{F}$', '$6\\,\\mu\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_2 = \\frac{C_1 C_s}{C_1 - C_s}$',
      whyThisValue: '$\\frac{6\\times 2.4}{6 - 2.4} = \\frac{14.4}{3.6} = 4\\,\\mu\\text{F}$।',
      steps: [
        '$C_2 = \\frac{6 \\times 2.4}{6 - 2.4} = \\frac{14.4}{3.6} = 4\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 2,
    formulaLabel: 'শ্রেণি সমবায়ে সঞ্চিত শক্তি',
    sourceTag: 'RU C 20-21',
    prompt: '$4\\,\\mu\\text{F}$ ও $5\\,\\mu\\text{F}$-এর দুটি ধারক শ্রেণিতে সংযুক্ত। এই সমবায়কে $900\\text{ V}$ বিভব পার্থক্যের উৎসের সাথে সংযুক্ত করলে সঞ্চিত শক্তি কত হবে?',
    options: ['$0.9\\text{ J}$', '$9\\text{ J}$', '$90\\text{ J}$', '$0.009\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C_s = \\frac{C_1 C_2}{C_1 + C_2},\\quad U = \\frac{1}{2}C_s V^2$',
      whyThisValue: '$C_s = \\frac{20}{9}\\,\\mu\\text{F}$ হলে $9$ এবং $900^2$-এর $9$ সুন্দরভাবে কাটা গিয়ে $0.9\\text{ J}$ আসে।',
      steps: [
        '$C_s = \\frac{4\\times 5}{4+5} = \\frac{20}{9}\\,\\mu\\text{F}$',
        '$U = \\frac{1}{2}\\times \\frac{20}{9}\\times 10^{-6}\\times (900)^2 = 10\\times 9\\times 10^{-2} = 0.9\\text{ J}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 1,
    formulaLabel: '$C_s = C/n$',
    sourceTag: 'JU A 23-24',
    prompt: '$4\\,\\mu\\text{F}$-এর $5$টি ধারক সিরিজ সংযোগ করা হলো। তাদের সমতুল্য ধারকত্ব কত?',
    options: ['$0.5\\,\\mu\\text{F}$', '$0.8\\,\\mu\\text{F}$', '$1\\,\\mu\\text{F}$', '$20\\,\\mu\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_s = \\frac{C}{n}$',
      whyThisValue: '$4 / 5 = 0.8\\,\\mu\\text{F}$।',
      steps: [
        '$C_s = \\frac{4}{5} = 0.8\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 0,
    formulaLabel: 'সমান্তরাল সমবায়',
    sourceTag: 'CU A 11-12',
    prompt: 'তিনটি ধারকের ধারকত্ব যথাক্রমে $2\\,\\mu\\text{F}, 3\\,\\mu\\text{F}$ এবং $6\\,\\mu\\text{F}$। সমান্তরাল সমবায়ে এদের তুল্য ধারকত্ব কত?',
    options: ['$1\\,\\mu\\text{F}$', '$11\\,\\mu\\text{F}$', '$6\\,\\mu\\text{F}$', '$7\\,\\mu\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_p = C_1 + C_2 + C_3$',
      whyThisValue: 'সমান্তরালে ধারকত্ব সরাসরি যোগ হয়: $2 + 3 + 6 = 11\\,\\mu\\text{F}$।',
      steps: [
        '$C_p = 2 + 3 + 6 = 11\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'মিশ্র সমবায়ে অজানা ধারক',
    sourceTag: 'RU C 17-18',
    prompt: '$5\\,\\mu\\text{F}$ ও $20\\,\\mu\\text{F}$-এর দুটি ধারককে শ্রেণি সমবায়ে রেখে তৃতীয় একটি ধারকের সাথে সমান্তরালে যুক্ত করা হলো। তুল্য ধারকত্ব $16\\,\\mu\\text{F}$ হলে তৃতীয় ধারকটির মান কত?',
    options: ['$3\\,\\mu\\text{F}$', '$12\\,\\mu\\text{F}$', '$41\\,\\mu\\text{F}$', '$20\\,\\mu\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} + C_3$',
      whyThisValue: '$5$ ও $20$ শ্রেণিতে $= 4\\,\\mu\\text{F}$; সমান্তরালে $4 + C_3 = 16 \\Rightarrow C_3 = 12\\,\\mu\\text{F}$।',
      steps: [
        '$C_s = \\frac{5\\times 20}{5+20} = 4\\,\\mu\\text{F}$',
        '$4 + C_3 = 16 \\Rightarrow C_3 = 12\\,\\mu\\text{F}$',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 2,
    formulaLabel: 'DC স্থির অবস্থায় RC বর্তনী',
    sourceTag: 'RU C 17-18',
    prompt: 'একটি $5\\text{ V}$ ব্যাটারি $5\\,\\Omega$ রোধ ও $5\\,\\mu\\text{F}$ ধারকের সাথে শ্রেণি সমবায়ে যুক্ত আছে। সংযোগের $15$ মিনিট পরে রোধের দুই প্রান্তের বিভব পার্থক্য কত হবে?',
    options: ['$5\\text{ V}$', '$2.5\\text{ V}$', '$10\\text{ V}$', '$0\\text{ V}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'DC স্থির অবস্থায় ধারক = Open Circuit ($I = 0 \\Rightarrow V_R = IR = 0$)',
      whyThisValue: 'সময় ধ্রুবক $RC = 25\\,\\mu\\text{s}$-এর তুলনায় $15$ মিনিটে ধারক সম্পূর্ণ চার্জিত হয়ে প্রবাহ বন্ধ করে দেয়।',
      steps: [
        'ধারক পূর্ণ চার্জিত হলে বর্তনীতে প্রবাহ $I = 0$',
        'তাই রোধের দুই প্রান্তে বিভব পার্থক্য $V_R = IR = 0\\text{ V}$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 1,
    formulaLabel: '$C_1 = 2C_2$ অনুপাত',
    sourceTag: 'RU H 15-16',
    prompt: 'একটি ধারকের ধারকত্বের মান অপরটির মানের অর্ধেক হলে তাদের সমান্তরাল সমবায়ে থাকাকালীন তুল্য ধারকত্ব শ্রেণি সমবায়ে থাকাকালীন তুল্য ধারকত্বের কত গুণ হবে?',
    options: ['$2$ গুণ', '$4.5$ গুণ', '$3.5$ গুণ', '$2.5$ গুণ'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_p = 3C,\\quad C_s = \\frac{2}{3}C$',
      whyThisValue: '$C$ ও $2C$ ধরলে $C_p/C_s = 3 / (2/3) = 9/2 = 4.5$ গুণ।',
      steps: [
        'ধরি ধারক দুটি $C$ ও $2C$: $C_p = 3C$, $C_s = \\frac{2C^2}{3C} = \\frac{2}{3}C$',
        '$\\frac{C_p}{C_s} = \\frac{3}{2/3} = \\frac{9}{2} = 4.5$ গুণ',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 1,
    formulaLabel: '$C_s : C_p = 1 : n^2$',
    sourceTag: 'DU A 07-08',
    prompt: 'দুটি সমান ধারকত্বের ধারককে প্রথমে শ্রেণিতে ও পরে সমান্তরালে সংযুক্ত করা হলো। শ্রেণি ও সমান্তরাল সংযোগে তুল্য ধারকত্বের অনুপাত কত?',
    options: ['$1 : 1$', '$4 : 1$', '$1 : 2$', '$1 : 4$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C_s : C_p = 1 : n^2$',
      whyThisValue: 'প্রথমে শ্রেণি ($C/2$) ও পরে সমান্তরাল ($2C$) চাওয়ায় অনুপাত $1 : 4$।',
      steps: [
        '$\\frac{C_s}{C_p} = \\frac{C/2}{2C} = \\frac{1}{4} \\Rightarrow 1 : 4$',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 0,
    formulaLabel: 'শ্রেণি সমবায়ের বৈশিষ্ট্য',
    sourceTag: 'DU A 02-03',
    prompt: 'কয়েকটি ধারক শ্রেণি সমবায়ে যুক্ত হলে—',
    options: [
      'প্রত্যেকটির বিভব পার্থক্য সমান',
      'প্রত্যেকটির চার্জ সমান',
      'লব্ধি ধারকত্ব সবগুলো ধারকের সমষ্টি থেকে বড়',
      'লব্ধি ধারকত্ব সবগুলো ধারকের সমষ্টির সমান',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'শ্রেণিতে $Q$ সমান, সমান্তরালে $V$ সমান',
      whyThisValue: 'শ্রেণি সংযোগে এক ধারকের পাত থেকে অন্য ধারকে আবেশে একই পরিমাণ চার্জ জমা হয়।',
      steps: [
        'শ্রেণি সমবায়: প্রত্যেকের চার্জ $Q$ সমান',
        'সমান্তরাল সমবায়: প্রত্যেকের বিভব পার্থক্য $V$ সমান',
      ],
    },
  },
];

// ============================================================================
// TYPE 120: তড়িৎ ফ্লাক্স, গাউসের সূত্র, বলরেখা ও তড়িৎ দ্বিমেরু (12 Verified MCQs)
// ============================================================================
export const CH22_T120_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'গাউসের সূত্র ($\\Phi_E = q/\\epsilon_0$)',
    sourceTag: 'JnU A 25-26',
    prompt: 'একটি গোলকের ভিতর $4\\times 10^{-3}\\text{ C}$ চার্জ আছে। গোলকের পৃষ্ঠে মোট বৈদ্যুতিক ফ্লাক্স কত? ($\\epsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$)',
    options: [
      '$4.5\\times 10^8\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$4.5\\times 10^{-8}\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$4.9\\times 10^{-9}\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$1.2\\times 10^{-8}\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Phi_E = \\frac{q}{\\epsilon_0}$',
      whyThisValue: '$4/8.854 \\approx 0.452$ এবং ঘাত $10^{-3 - (-12)} = 10^9 \\Rightarrow 4.5\\times 10^8\\text{ N}\\cdot\\text{m}^2/\\text{C}$।',
      steps: [
        '$\\Phi_E = \\frac{4\\times 10^{-3}}{8.854\\times 10^{-12}} \\approx 0.4518\\times 10^9$',
        '$= 4.5\\times 10^8\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: 'গাউসের সূত্র',
    sourceTag: 'GST A 20-21',
    prompt: 'কোনো তল দ্বারা আবদ্ধকৃত $2$ একক চার্জের জন্য শূন্যস্থানে বৈদ্যুতিক ফ্লাক্স কত?',
    options: [
      '$2\\epsilon_0$',
      '$\\epsilon_0$',
      '$\\frac{1}{4\\pi\\epsilon_0}$',
      '$\\frac{2}{\\epsilon_0}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Phi_E = \\frac{q}{\\epsilon_0}$',
      whyThisValue: 'বদ্ধ তল দ্বারা আবদ্ধ চার্জ $q = 2$ একক হলে মোট ফ্লাক্স $\\frac{2}{\\epsilon_0}$।',
      steps: [
        '$\\Phi_E = \\frac{q}{\\epsilon_0} = \\frac{2}{\\epsilon_0}$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: 'বৈদ্যুতিক ফ্লাক্সের একক',
    sourceTag: 'DU A 16-17',
    prompt: 'বৈদ্যুতিক ফ্লাক্সের SI একক কোনটি?',
    options: [
      '$\\text{N}\\cdot\\text{m}^2/\\text{C}$',
      '$\\text{N}\\cdot\\text{m}/\\text{C}$',
      '$\\text{N}/\\text{C}$',
      '$\\text{N}/\\text{m}^2$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Phi_E = EA$',
      whyThisValue: 'প্রাবল্য ($\\text{N/C}$) ও ক্ষেত্রফলের ($\\text{m}^2$) গুণফল $\\text{N}\\cdot\\text{m}^2/\\text{C}$।',
      steps: [
        '$[\\Phi_E] = (\\text{N/C}) \\times \\text{m}^2 = \\text{N}\\cdot\\text{m}^2/\\text{C}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 2,
    formulaLabel: 'তড়িৎ বলরেখার ধর্ম',
    sourceTag: 'RU H 10-11',
    prompt: 'তড়িৎ বলরেখার সঠিক ধর্ম কোনটি?',
    options: [
      'বলরেখাগুলো সর্বদা দৈর্ঘ্য বরাবর প্রসারিত হতে চেষ্টা করে',
      'বলরেখাগুলো পরস্পরকে পাশের দিকে আকর্ষণ করে',
      'বলরেখাগুলো সর্বদা চার্জিত পরিবাহীর পৃষ্ঠের সাথে সমান্তরাল থাকে',
      'দুটি বলরেখা পরস্পরকে ছেদ করে না',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'ছেদবিন্দুতে প্রাবল্যের দুটি দিক অসম্ভব',
      whyThisValue: 'কোনো বিন্দুতে তড়িৎ প্রাবল্যের কেবল একটিই দিক থাকতে পারে, তাই দুটি বলরেখা কখনোই ছেদ করে না।',
      steps: [
        'বলরেখা দৈর্ঘ্যে সংকুচিত হয়, পাশে বিকর্ষণ করে এবং পৃষ্ঠে লম্ব থাকে',
        'এবং দুটি বলরেখা কখনোই পরস্পরকে ছেদ করে না',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'একক চার্জে বলরেখা',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি একক ধনাত্মক চার্জ ($1\\text{ C}$) থেকে শূন্যস্থানে সর্বোচ্চ কত সংখ্যক তড়িৎ বলরেখা বের হতে পারে?',
    options: [
      '$\\frac{1}{\\epsilon_0}$ সংখ্যক',
      '$\\epsilon_0$ সংখ্যক',
      '$\\epsilon_0 k$ সংখ্যক',
      '$\\epsilon_0 \\pi$ সংখ্যক',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Phi = \\frac{q}{\\epsilon_0}$',
      whyThisValue: 'গাউসের সূত্র অনুযায়ী $q = 1\\text{ C}$ হলে নির্গত মোট বলরেখা বা ফ্লাক্স $\\frac{1}{\\epsilon_0}$।',
      steps: [
        '$q = 1\\text{ C}$ বসিয়ে $\\Phi = \\frac{1}{\\epsilon_0}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: 'তড়িৎক্ষেত্র নির্ণয়ের সূত্র',
    sourceTag: 'KhU A 18-19',
    prompt: 'তড়িৎ ক্ষেত্রের মান নির্ণয় করা যায়— (i) কুলম্বের সূত্র থেকে (ii) অ্যাম্পিয়ারের সূত্র থেকে (iii) গাউসের সূত্র থেকে। নিচের কোনটি সঠিক?',
    options: ['i ও ii', 'i ও iii', 'ii ও iii', 'i, ii ও iii'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'স্থির তড়িৎক্ষেত্র $\\to$ কুলম্ব ও গাউস; চৌম্বক ক্ষেত্র $\\to$ অ্যাম্পিয়ার',
      whyThisValue: 'অ্যাম্পিয়ারের সূত্র চৌম্বক ক্ষেত্রের জন্য; তড়িৎ ক্ষেত্র কেবল কুলম্ব ও গাউসের সূত্র থেকে পাওয়া যায়।',
      steps: [
        'i (কুলম্ব) ও iii (গাউস) তড়িৎক্ষেত্র নির্ণয়ে ব্যবহৃত হয়',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'গাউসের সূত্র ও পরিবাহী গোলক',
    sourceTag: 'RU C 25-26',
    prompt: 'একটি বিচ্ছিন্ন পরিবাহী গোলকের উপর চার্জ ($Q$) প্রদান করা হলে গাউসের সূত্রানুযায়ী গোলকের ভেতরের যেকোনো বিন্দুতে বৈদ্যুতিক ক্ষেত্রের মান কত?',
    options: ['$Q/(4\\pi r^2)$', 'শূন্য', 'সর্বাধিক', 'দূরত্বের সমানুপাতিক'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\epsilon_0} = 0$',
      whyThisValue: 'পরিবাহী গোলকের সমস্ত চার্জ বাইরের পৃষ্ঠে থাকে বলে ভেতরের গাউসীয় তলে আবদ্ধ চার্জ শূন্য।',
      steps: [
        'ভেতরে $q_{\\text{in}} = 0 \\Rightarrow \\Phi_E = 0 \\Rightarrow E = 0$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'গাউসীয় তল প্রয়োগ',
    sourceTag: 'JU A 24-25',
    prompt: '$1\\text{ m}$ ব্যাসার্ধের একটি গোলাকার পরিবাহীতে $100\\text{ C}$ চার্জ দেওয়া হলো। কেন্দ্র হতে $1\\text{ cm}$ দূরে কোনো বিন্দুতে তড়িৎ প্রাবল্য হবে—',
    options: [
      '$9\\times 10^{-7}\\text{ N}\\cdot\\text{C}^{-1}$',
      '$0\\text{ N}\\cdot\\text{C}^{-1}$',
      '$4\\times 10^{-11}\\text{ N}\\cdot\\text{C}^{-1}$',
      '$9\\times 10^{11}\\text{ N}\\cdot\\text{C}^{-1}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\oint \\vec{E}\\cdot d\\vec{s} = \\frac{q_{\\text{in}}}{\\epsilon_0} = 0$',
      whyThisValue: '$1\\text{ cm} < 1\\text{ m}$ ব্যাসার্ধের গাউসীয় তল কোনো চার্জ আবদ্ধ করে না, তাই $E = 0$।',
      steps: [
        '$r = 0.01\\text{ m} < R = 1\\text{ m} \\Rightarrow q_{\\text{in}} = 0$',
        '$\\therefore E = 0\\text{ N}\\cdot\\text{C}^{-1}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'বলরেখার নল (Tube of Force)',
    sourceTag: 'JnU A 15-16',
    prompt: '$\\epsilon$ ভেদ্যতার মাধ্যমে একটি একক বলনলে বা চোঙ্গে কত সংখ্যক বলরেখা থাকে?',
    options: ['$\\frac{1}{\\epsilon}$', '$2\\epsilon$', '$\\epsilon$', '$\\frac{\\epsilon}{2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'একক বলনলে বলরেখা $= \\frac{1}{\\epsilon}$',
      whyThisValue: 'শূন্যস্থানে $1/\\epsilon_0$ এবং $\\epsilon$ ভেদ্যতার মাধ্যমে প্রতিটি একক বলনলে $\\frac{1}{\\epsilon}$ সংখ্যক বলরেখা থাকে।',
      steps: [
        'মাধ্যমের ভেদ্যতা $\\epsilon$ হলে একক বলনলে বলরেখার সংখ্যা $= \\frac{1}{\\epsilon}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: 'দ্বিমেরু প্রাবল্য ($E \\propto r^{-3}$)',
    sourceTag: 'DU A 14-15',
    prompt: 'একটি তড়িৎ দ্বিপোলের জন্য তড়িৎক্ষেত্র দূরত্ব $r$-এর সাথে কীভাবে পরিবর্তিত হয়?',
    options: ['$r^{-1}$', '$r^{-2}$', '$r^{-3}$', '$r$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{p}{4\\pi\\epsilon_0 r^3}\\sqrt{1 + 3\\cos^2\\theta}$',
      whyThisValue: 'তড়িৎ দ্বিপোলের প্রাবল্য দূরত্বের ঘনের ব্যস্তানুপাতিক ($E \\propto r^{-3}$)।',
      steps: [
        'একক চার্জে $E \\propto r^{-2}$, কিন্তু দ্বিপোলে $E \\propto r^{-3}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 2,
    formulaLabel: 'অসম ক্ষেত্রে তড়িৎ দ্বিমেরু',
    sourceTag: 'DU A 11-12',
    prompt: 'একটি বৈদ্যুতিক দ্বিপোলকে অসম বৈদ্যুতিক ক্ষেত্রে $30^\\circ$ কোণে রাখা হলে দ্বিপোলটিতে কী সংঘটিত হবে?',
    options: [
      'কেবল একটি টর্ক (torque only)',
      'ক্ষেত্রের দিকে কেবল একটি রৈখিক বল (translational force only)',
      'টর্কের সাথে লম্বভাবে কেবল একটি রৈখিক বল',
      'টর্ক এবং রৈখিক বল উভয়ই (torque as well as translational force)',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\tau = pE\\sin 30^\\circ \\neq 0,\\quad F_{\\text{net}} = q(E_1 - E_2) \\neq 0$',
      whyThisValue: 'অসম ক্ষেত্রে $+q$ ও $-q$-এর ওপর প্রযুক্ত বল অসমান হওয়ায় লব্ধি রৈখিক বল এবং $30^\\circ$ কোণে টর্ক উভয়ই ক্রিয়া করে।',
      steps: [
        'কোণ $30^\\circ \\neq 0^\\circ, 180^\\circ \\Rightarrow$ টর্ক $\\tau \\neq 0$',
        'ক্ষেত্র অসম ($E_1 \\neq E_2$) $\\Rightarrow$ লব্ধি রৈখিক বল $F_{\\text{net}} \\neq 0$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 1,
    formulaLabel: 'পানির অণুর দ্বিপোল ভ্রামক ($p = qd$)',
    sourceTag: 'KhU B 25-26',
    prompt: 'জলীয় বাষ্পে একটি পানির অণুর ($q = 10e = 1.6\\times 10^{-18}\\text{ C}$) ধনাত্মক ও ঋণাত্মক আধান কেন্দ্রের মধ্যবর্তী দূরত্ব $3.9\\text{ pm}$। পানির অণুর দ্বিপোল ভ্রামক কত?',
    options: [
      '$6.24\\times 10^{-30}\\text{ C}\\cdot\\text{m}$',
      '$6.24\\times 10^{-31}\\text{ C}\\cdot\\text{m}$',
      '$3.9\\times 10^{-30}\\text{ C}\\cdot\\text{m}$',
      '$1.6\\times 10^{-30}\\text{ C}\\cdot\\text{m}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$p = qd$',
      whyThisValue: 'পানির অণুতে মোট $10$টি প্রোটন ও $10$টি ইলেকট্রন থাকায় $q = 10e = 1.6\\times 10^{-18}\\text{ C}$, ফলে $p = 1.6\\times 3.9\\times 10^{-30} = 6.24\\times 10^{-30}\\text{ C}\\cdot\\text{m}$।',
      steps: [
        '$d = 3.9\\text{ pm} = 3.9\\times 10^{-12}\\text{ m}$',
        '$p = (1.6\\times 10^{-18}) \\times (3.9\\times 10^{-12}) = 6.24\\times 10^{-30}\\text{ C}\\cdot\\text{m}$',
      ],
    },
  },
];
