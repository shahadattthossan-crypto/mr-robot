import type { StaticMcqSpec } from './helpers';

/**
 * Physics 2nd Paper — Chapter 2: স্থির তড়িৎ (Electrostatics)
 * Verified non-Agri Varsity MCQs for Types 114–117.
 * Strictly sourced from user-provided Varsity archive — ZERO Agri questions.
 */

// ============================================================================
// TYPE 114: আধান, কোয়ান্টায়ন, তল ঘনত্ব ও চার্জ স্থানান্তর (10 Verified MCQs)
// ============================================================================
export const CH22_T114_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: '$Q = ne$',
    sourceTag: 'CU A 24-25',
    prompt: 'চার্জের কোয়ান্টাম নিয়মানুসারে নিচের কোন চার্জটি কোনো বস্তুতে থাকা সম্ভব? ($e = 1.6\\times 10^{-19}\\text{ C}$)',
    options: [
      '$3 \\times 10^{-19}\\text{ C}$',
      '$3.2 \\times 10^{-19}\\text{ C}$',
      '$4.9 \\times 10^{-19}\\text{ C}$',
      '$6 \\times 10^{-19}\\text{ C}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$Q = ne \\Rightarrow n = \\frac{Q}{e} \\in \\mathbb{Z}^+$',
      whyThisValue: 'কেবল $3.2\\times 10^{-19}\\text{ C}$-কে $1.6\\times 10^{-19}\\text{ C}$ দিয়ে ভাগ করলে পূর্ণসংখ্যা ($n=2$) পাওয়া যায়।',
      steps: [
        '$n = \\frac{3.2 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 2$ (পূর্ণসংখ্যা, সম্ভব)',
        'অন্য অপশনগুলো $1.875, 3.0625, 3.75$ (ভগ্নাংশ, অসম্ভব)',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 2,
    formulaLabel: 'চার্জ বণ্টন ও তল ঘনত্ব',
    sourceTag: 'KhU A 19-20',
    prompt: 'সবচেয়ে বেশি চার্জ থাকে চার্জিত বস্তুর কোন অংশে?',
    options: ['অবতল তলে', 'উত্তল তলে', 'কেন্দ্রে', 'সমতল তলে'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\sigma = \\frac{Q}{4\\pi r^2} \\propto \\frac{1}{r^2}$',
      whyThisValue: 'উত্তল বা বাইরের সূচালো অংশে বক্রতার ব্যাসার্ধ $r$ ক্ষুদ্রতম হওয়ায় চার্জের তল ঘনত্ব সর্বাধিক হয়।',
      steps: [
        'পরিবাহীর সমস্ত চার্জ বাইরের পৃষ্ঠে অবস্থান করে (কেন্দ্রে $0$)',
        'ক্ষুদ্র বক্রতার ব্যাসার্ধযুক্ত উত্তল তলে চার্জ ঘনত্ব সবচেয়ে বেশি',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 2,
    formulaLabel: 'ঘর্ষণে চার্জ সৃষ্টি',
    sourceTag: 'JU A 25-26',
    prompt: 'কাচ থেকে রেশমে ইলেকট্রন চলে গেলে রেশমের আধান কোনটি হবে?',
    options: ['ধনাত্মক', 'ঋণাত্মক', 'অঋণাত্মক', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$e^- \\text{ গ্রহণ} \\Rightarrow \\text{ঋণাত্মক আধান}$',
      whyThisValue: 'রেশম অতিরিক্ত ইলেকট্রন গ্রহণ করায় এতে ঋণাত্মক আধানের আধিক্য সৃষ্টি হয়।',
      steps: [
        'কাচ $e^-$ ত্যাগ করে ধনাত্মক হয়',
        'রেশম $e^-$ গ্রহণ করে ঋণাত্মক হয়',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: '$Q = \\sigma \\cdot 4\\pi r^2$',
    sourceTag: 'RU C 24-25',
    prompt: '$4\\text{ cm}$ ব্যাসার্ধের একটি চার্জিত গোলকের চার্জের তল ঘনত্ব $2.5$ একক। ঐ গোলকে সঞ্চিত চার্জের পরিমাণ কত একক?',
    options: ['$402.4$', '$502.6$', '$202.4$', '$125.6$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\sigma = \\frac{Q}{4\\pi r^2} \\Rightarrow Q = 4\\pi r^2 \\sigma$',
      whyThisValue: '$4\\times 2.5 = 10$ হলে $10 \\times 16 \\times \\pi = 160\\pi \\approx 502.6$ একক।',
      steps: [
        '$Q = 2.5 \\times 4 \\times 3.1416 \\times 4^2$',
        '$= 10 \\times 16 \\times 3.1416 = 502.65 \\approx 502.6$ একক',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 1,
    formulaLabel: '$Q = It$',
    sourceTag: 'BUP FST 17-18',
    prompt: 'কোনো ধাতব পরিবাহীর মধ্য দিয়ে $2.5\\text{ A}$ তড়িৎ প্রবাহ চলছে। $1$ মিনিটে এর যেকোনো প্রস্থচ্ছেদের মধ্য দিয়ে কী পরিমাণ চার্জ স্থানান্তরিত হবে?',
    options: ['$24\\text{ C}$', '$0.0417\\text{ C}$', '$150\\text{ C}$', '$2.5\\text{ C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$Q = It$',
      whyThisValue: '$1\\text{ min} = 60\\text{ s}$ বসিয়ে $2.5 \\times 60 = 150\\text{ C}$।',
      steps: [
        '$t = 1\\text{ min} = 60\\text{ s}$',
        '$Q = 2.5 \\times 60 = 150\\text{ C}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: '$n = Q/e$',
    sourceTag: 'CU A 16-17',
    prompt: '$1$ কুলম্ব চার্জের জন্য কতগুলো ইলেকট্রনের প্রয়োজন হবে?',
    options: [
      '$6.02 \\times 10^{23}$',
      '$1.6 \\times 10^{19}$',
      '$9.0 \\times 10^{16}$',
      '$6.25 \\times 10^{18}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$n = \\frac{Q}{e}$',
      whyThisValue: '$1\\text{ C}$-কে $1.6\\times 10^{-19}\\text{ C}$ দিয়ে ভাগ করলে $6.25\\times 10^{18}$ পাওয়া যায়।',
      steps: [
        '$n = \\frac{1}{1.6\\times 10^{-19}} = \\frac{10}{1.6}\\times 10^{18}$',
        '$= 6.25 \\times 10^{18}$ টি ইলেকট্রন',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 2,
    formulaLabel: 'স্থির তড়িতের প্রয়োগ',
    sourceTag: 'JU A 22-23',
    prompt: 'নিচের কোনটি স্থির বিদ্যুতের ব্যবহারিক প্রয়োগ?',
    options: ['এয়ার ফিল্টার', 'কপিয়ার', 'পেইন্ট স্প্রেয়ার', 'উপরের সবগুলো'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'স্থির তড়িৎ আকর্ষণ ও আবেশ নীতি',
      whyThisValue: 'এয়ার ফিল্টার, ফটোকপিয়ার ও পেইন্ট স্প্রেয়ার—তিনটিই স্থির বিদ্যুতের সরাসরি ব্যবহার।',
      steps: [
        'কপিয়ার ও লেজার প্রিন্টার: স্থির তড়িৎ আবেশে টোনার বসায়',
        'এয়ার ফিল্টার ও পেইন্ট স্প্রেয়ার: চার্জিত কণা আকর্ষণ নীতি',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 1,
    formulaLabel: '$Q = It$',
    sourceTag: 'DU A 15-16',
    prompt: 'যদি $5\\text{ A}$ তড়িৎ $3$ ঘণ্টা ধরে একটি বাতির মধ্য দিয়ে প্রবাহিত হয়, তাহলে ঐ বাতির মধ্য দিয়ে প্রবাহিত চার্জের মান কত?',
    options: [
      '$3.6 \\times 10^{4}\\text{ C}$',
      '$5.4 \\times 10^{4}\\text{ C}$',
      '$1.4 \\times 10^{3}\\text{ C}$',
      '$3.6 \\times 10^{6}\\text{ C}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$Q = It$',
      whyThisValue: '$3\\text{ hr} = 10800\\text{ s}$ হলে $5\\times 10800 = 54000 = 5.4\\times 10^4\\text{ C}$।',
      steps: [
        '$t = 3 \\times 3600 = 10800\\text{ s}$',
        '$Q = 5 \\times 10800 = 5.4 \\times 10^{4}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'আধানের কোয়ান্টায়ন',
    sourceTag: 'JU A 18-19',
    prompt: 'আধানের কোয়ান্টায়ন (Quantization of Charge) নীতি অনুসারে কোনো বস্তুতে নিচের কোন আধানটি থাকা সম্ভব?',
    options: [
      '$9.4 \\times 10^{-19}\\text{ C}$',
      '$3.2 \\times 10^{-19}\\text{ C}$',
      '$6.2 \\times 10^{-19}\\text{ C}$',
      '$5.0 \\times 10^{-19}\\text{ C}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$n = \\frac{Q}{1.6\\times 10^{-19}}$',
      whyThisValue: '$3.2\\times 10^{-19}\\text{ C} = 2e$, যা পূর্ণসংখ্যক গুণিতক।',
      steps: [
        '$3.2 / 1.6 = 2$ (পূর্ণসংখ্যা)',
        '$9.4/1.6 = 5.875$, $6.2/1.6 = 3.875$, $5.0/1.6 = 3.125$ (ভগ্নাংশ)',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: '$\\sigma_1/\\sigma_2 = (Q_1/Q_2)(r_2/r_1)^2$',
    sourceTag: 'JU A 14-15',
    prompt: 'দুটি গোলকের ব্যাসার্ধ যথাক্রমে $2\\text{ cm}$ এবং $4\\text{ cm}$। এদেরকে যথাক্রমে $1000\\text{ C}$ এবং $2000\\text{ C}$ চার্জে চার্জিত করা হলো। ক্ষুদ্র ও বৃহৎ গোলকের চার্জের তল ঘনত্বের অনুপাত কত?',
    options: ['$2 : 1$', '$1 : 2$', '$4 : 1$', '$1 : 4$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{\\sigma_1}{\\sigma_2} = \\frac{Q_1}{Q_2}\\cdot\\left(\\frac{r_2}{r_1}\\right)^2$',
      whyThisValue: 'চার্জ অর্ধেক হলেও ক্ষেত্রফল এক-চতুর্থাংশ হওয়ায় ক্ষুদ্র গোলকের তল ঘনত্ব দ্বিগুণ।',
      steps: [
        '$\\frac{\\sigma_1}{\\sigma_2} = \\frac{1000}{2000} \\times \\left(\\frac{4}{2}\\right)^2$',
        '$= \\frac{1}{2} \\times 4 = 2 \\Rightarrow 2 : 1$',
      ],
    },
  },
];

// ============================================================================
// TYPE 115: কুলম্বের সূত্র, মাধ্যমের প্রভাব ও লব্ধি বল (19 Verified MCQs)
// ============================================================================
export const CH22_T115_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: '$F_{\\text{med}} = F/K$',
    sourceTag: 'GST A 25-26',
    prompt: 'বায়ু মাধ্যমে দুটি চার্জের মধ্যবর্তী বল $F$। এদেরকে $4$ পরাবৈদ্যুতিক ধ্রুবক বিশিষ্ট মাধ্যমে স্থাপন করা হলে বল কত হবে?',
    options: ['$F/16$', '$4F$', '$F/4$', '$F$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F_{\\text{med}} = \\frac{F_{\\text{air}}}{K}$',
      whyThisValue: 'পরাবৈদ্যুতিক মাধ্যমে তড়িৎ বল $K$ গুণ হ্রাস পায়।',
      steps: [
        '$K = 4$ বসিয়ে, $F^{\\prime} = \\frac{F}{K} = \\frac{F}{4}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: '$F \\propto 1/r^2$',
    sourceTag: 'JU A 25-26',
    prompt: 'দুটি চার্জের মধ্যে বিকর্ষণ বল $400\\text{ N}$। চার্জ দুটির মধ্যবর্তী দূরত্ব দ্বিগুণ করলে বল কত হবে?',
    options: ['$20\\text{ N}$', '$200\\text{ N}$', '$100\\text{ N}$', '$10\\text{ N}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F_2 = \\frac{F_1}{n^2}$',
      whyThisValue: 'দূরত্ব দ্বিগুণ ($n=2$) হলে বল $2^2 = 4$ গুণ কমে যায়।',
      steps: [
        '$F_2 = \\frac{400}{2^2} = \\frac{400}{4} = 100\\text{ N}$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: 'মাধ্যমের প্রভাব',
    sourceTag: 'RU C 25-26',
    prompt: 'দুটি সমান চার্জকে বায়ু থেকে একটি নিরোধক মাধ্যমে স্থাপন করলে তাদের মধ্যকার বৈদ্যুতিক বল—',
    options: ['হ্রাস পায়', 'বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'শূন্য হয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F_{\\text{med}} = \\frac{F_{\\text{air}}}{K} \\quad (K > 1)$',
      whyThisValue: 'নিরোধক মাধ্যমের পরাবৈদ্যুতিক ধ্রুবক $K > 1$ হওয়ায় মধ্যবর্তী বল হ্রাস পায়।',
      steps: [
        'বায়ুতে $K \\approx 1$, নিরোধক মাধ্যমে $K > 1$',
        'তাই $F_{\\text{med}} = F_{\\text{air}}/K < F_{\\text{air}}$ (হ্রাস পায়)',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 2,
    formulaLabel: 'বর্গক্ষেত্রের সাম্যাবস্থা',
    sourceTag: 'DU A 24-25',
    prompt: 'একটি বর্গক্ষেত্রের দুটি বিপরীত শীর্ষে $Q$ চার্জ এবং অপর দুটি শীর্ষে $q$ চার্জ স্থাপন করা হয়। $Q$ চার্জের যেকোনোটির উপর লব্ধি বৈদ্যুতিক বল শূন্য হলে $\\frac{Q}{q}$-এর মান কত?',
    options: ['$-1$', '$1$', '$-\\frac{1}{\\sqrt{2}}$', '$-2\\sqrt{2}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\sqrt{2}\\,\\frac{kQq}{a^2} + \\frac{kQ^2}{(\\sqrt{2}a)^2} = 0$',
      whyThisValue: 'পাশের দুটি $q$-এর লব্ধি $\\sqrt{2}F_1$ বিপরীত শীর্ষের $Q$-এর বল $F_3$-কে নাকচ করে।',
      steps: [
        '$\\sqrt{2}\\,\\frac{kQq}{a^2} = -\\frac{kQ^2}{2a^2}$',
        '$\\Rightarrow \\sqrt{2}q = -\\frac{Q}{2} \\Rightarrow \\frac{Q}{q} = -2\\sqrt{2}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'কুলম্বের সূত্র',
    sourceTag: 'CU A 22-23',
    prompt: 'কুলম্বের সূত্রানুসারে শূন্য মাধ্যমে দুটি আধানের মধ্যকার বল হচ্ছে—',
    options: [
      '$\\frac{1}{4\\pi}\\frac{q_1 q_2}{d^2}$',
      '$\\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{d^2}$',
      '$\\frac{1}{4\\pi\\epsilon_0}\\frac{q_1^2 q_2^2}{d}$',
      '$\\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{d}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{d^2}$',
      whyThisValue: 'তড়িৎ বল চার্জদ্বয়ের গুণফলের সমানুপাতিক ও মধ্যবর্তী দূরত্বের বর্গের ব্যস্তানুপাতিক।',
      steps: [
        'সমানুপাতিক ধ্রুবক $k = \\frac{1}{4\\pi\\epsilon_0}$',
        'তাই $F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{d^2}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 1,
    formulaLabel: 'শূন্য-বল বিন্দু',
    sourceTag: 'DU A 23-24',
    prompt: '$q$ এবং $9q$ পরিমাণের দুটি বিন্দু আধান পরস্পর থেকে $d$ দূরত্বে অবস্থিত। এদের সংযোগ রেখাংশের ওপর $q$ হতে কত দূরত্বে $5q$ আধান রাখলে লব্ধি বল শূন্য হবে?',
    options: ['$\\frac{d}{4}$', '$\\frac{d}{3}$', '$\\frac{d}{2}$', '$\\frac{3d}{4}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{d}{1 + \\sqrt{q_2/q_1}}$',
      whyThisValue: 'তৃতীয় চার্জ $5q$ উভয় পাশ থেকে কাটাকাটি যায়; অবস্থান কেবল $q_2/q_1$-এর ওপর নির্ভরশীল।',
      steps: [
        '$\\frac{q}{x^2} = \\frac{9q}{(d-x)^2} \\Rightarrow \\frac{1}{x} = \\frac{3}{d-x}$',
        '$x = \\frac{d}{1 + \\sqrt{9}} = \\frac{d}{1 + 3} = \\frac{d}{4}$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: '$F \\propto 1/d^2$',
    sourceTag: 'JU A 24-25',
    prompt: 'মাধ্যম এবং আধানের পরিমাণ ঠিক রেখে দুটি আধানের মধ্যবর্তী দূরত্ব পাঁচ গুণ করা হলো। আধান দুটির মধ্যবর্তী বল পূর্বের বলের কত গুণ হবে?',
    options: ['$\\frac{1}{9}$', '$\\frac{1}{25}$', '$\\frac{1}{5}$', '$25$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F_2 = \\frac{F_1}{n^2}$',
      whyThisValue: 'দূরত্ব $5$ গুণ করলে বল $5^2 = 25$ গুণ কমে $\\frac{1}{25}$ গুণ হয়।',
      steps: [
        '$\\frac{F_2}{F_1} = \\left(\\frac{d_1}{5d_1}\\right)^2 = \\frac{1}{25}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'প্রোটন-প্রোটন কুলম্ব বল',
    sourceTag: 'CU A 20-21',
    prompt: 'আয়রন নিউক্লিয়াসের দুটি প্রোটন $4\\times 10^{-15}\\text{ m}$ দূরত্বে অবস্থান করলে তাদের মধ্যে বৈদ্যুতিক বল কত হবে?',
    options: ['$7.2\\text{ N}$', '$14.4\\text{ N}$', '$1.44\\text{ N}$', '$144.0\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = 9\\times 10^9 \\frac{e^2}{r^2}$',
      whyThisValue: '$9 \\times \\frac{2.56}{16} \\times 10^1 = 9 \\times 0.16 \\times 10 = 14.4\\text{ N}$।',
      steps: [
        '$F = 9\\times 10^9 \\times \\frac{(1.6\\times 10^{-19})^2}{(4\\times 10^{-15})^2}$',
        '$= 9 \\times \\frac{2.56}{16} \\times 10^{9-38+30} = 14.4\\text{ N}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'প্রোটন-প্রোটন কুলম্ব বল',
    sourceTag: 'CU A 18-19',
    prompt: 'লোহার নিউক্লিয়াসে দুটি প্রোটনের মধ্যে ক্রিয়াশীল তড়িৎ বল কত হবে যদি তাদের দূরত্ব $4\\times 10^{-15}\\text{ m}$ হয়?',
    options: ['$100\\text{ N}$', '$14.4\\text{ N}$', '$11.8\\text{ N}$', '$12\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q_p^2}{d^2}$',
      whyThisValue: '$q_p = 1.6\\times 10^{-19}\\text{ C}$ ও $d = 4\\times 10^{-15}\\text{ m}$ বসালে $14.4\\text{ N}$ আসে।',
      steps: [
        '$F = 9\\times 10^9 \\times \\frac{2.56\\times 10^{-38}}{16\\times 10^{-30}}$',
        '$= 9 \\times 0.16 \\times 10 = 14.4\\text{ N}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'একক চার্জের কুলম্ব বল',
    sourceTag: 'CU A 17-18',
    prompt: 'যদি $1\\text{ C}$ মানের দুটি চার্জ বাতাসে পরস্পরের সাথে $1\\text{ m}$ দূরত্ব রেখে অবস্থান করে, তবে তাদের মধ্যবর্তী বল কত?',
    options: [
      '$2.2\\text{ N}$',
      '$8.85\\times 10^{22}\\text{ N}$',
      '$1.6\\times 10^{19}\\text{ N}$',
      '$9\\times 10^{9}\\text{ N}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$F = 9\\times 10^9 \\frac{q_1 q_2}{d^2}$',
      whyThisValue: '$q_1 = q_2 = 1\\text{ C}$ এবং $d = 1\\text{ m}$ হলে বল সরাসরি $k = 9\\times 10^9\\text{ N}$।',
      steps: [
        '$F = 9\\times 10^9 \\times \\frac{1\\times 1}{1^2} = 9\\times 10^9\\text{ N}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: '$F \\propto 1/r^2$',
    sourceTag: 'CU A 15-16',
    prompt: 'দুটি আধানের মধ্যবর্তী দূরত্ব অর্ধেক হলে আধানদ্বয়ের মধ্যে ক্রিয়াশীল বল কী হয়?',
    options: ['দ্বিগুণ', 'তিনগুণ', 'চারগুণ', 'পাঁচগুণ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F \\propto \\frac{1}{r^2}$',
      whyThisValue: 'দূরত্ব অর্ধেক ($r/2$) হলে $F_2 = \\frac{F_1}{(1/2)^2} = 4F_1$, অর্থাৎ চারগুণ হয়।',
      steps: [
        '$F_2 = k\\frac{q_1 q_2}{(r/2)^2} = 4k\\frac{q_1 q_2}{r^2} = 4F_1$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'কুলম্ব ধ্রুবকের মান ও একক',
    sourceTag: 'CU A 15-16',
    prompt: '$\\frac{1}{4\\pi\\epsilon_0}$-এর মান কত?',
    options: [
      '$9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^{-2}\\text{C}^2$',
      '$9.0 \\times 10^9\\text{ N}\\cdot\\text{m}\\cdot\\text{C}^{-2}$',
      '$9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$',
      '$8.85 \\times 10^{-12}\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$k = \\frac{Fr^2}{q_1 q_2} = \\frac{1}{4\\pi\\epsilon_0}$',
      whyThisValue: '$F r^2 / q^2$-এর একক $\\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$ এবং মান $9.0\\times 10^9$।',
      steps: [
        'একক: $\\frac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2} = \\text{N}\\cdot\\text{m}^2\\text{C}^{-2}$',
        'মান: $9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\text{C}^{-2}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 0,
    formulaLabel: 'শূন্যস্থানের ভেদ্যতা ($\\epsilon_0$)',
    sourceTag: 'CU A 12-13',
    prompt: 'শূন্য স্থানের ভেদ্যতা ($\\epsilon_0$) কত?',
    options: [
      '$8.854 \\times 10^{-16}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$8.854 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$8.854 \\times 10^{-8}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
      '$8.854 \\times 10^{-1}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\epsilon_0 = \\frac{1}{4\\pi k}$',
      whyThisValue: 'শূন্যস্থানের তড়িৎ ভেদ্যতার প্রমিত মান $8.854 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$।',
      steps: [
        '$\\epsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$ (বা $\\text{F}\\cdot\\text{m}^{-1}$)',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: 'বিকর্ষণ বল',
    sourceTag: 'JU A 20-21',
    prompt: 'বায়ুতে $1$ কুলম্বের দুটি চার্জকে $1\\text{ m}$ দূরত্বে স্থাপন করলে বিকর্ষণ বলের মান হবে—',
    options: [
      '$8\\times 10^9\\text{ N}$',
      '$9\\times 10^9\\text{ N}$',
      '$1.6\\times 10^9\\text{ N}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{d^2}$',
      whyThisValue: 'একক চার্জ ও একক দূরত্বে বল কুলম্ব ধ্রুবক $9\\times 10^9\\text{ N}$-এর সমান।',
      steps: [
        '$F = 9\\times 10^9 \\times \\frac{1\\times 1}{1^2} = 9\\times 10^9\\text{ N}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: '$F = VQ/d$',
    sourceTag: 'DU A 14-15',
    prompt: 'সমান্তরাল দুটি ধাতব পাতের মধ্যকার দূরত্ব $d$ এবং বিভব পার্থক্য $V$। যদি $Q$ আধানের একটি বিন্দু চার্জ পাত দুটির ঠিক মধ্যবর্তী বিন্দুতে রাখা হয়, তবে চার্জটির উপর ক্রিয়াশীল স্থির তড়িৎ বলের মান কত?',
    options: ['$2VQ/d$', '$VQ/d$', '$VQ/2d$', '$dQ/V$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = QE = Q\\frac{V}{d}$',
      whyThisValue: 'সমান্তরাল পাতদ্বয়ের মধ্যবর্তী সুষম তড়িৎক্ষেত্রে যেকোনো বিন্দুতেই $E = V/d$ ধ্রুবক।',
      steps: [
        'সুষম প্রাবল্য $E = \\frac{V}{d}$ (অবস্থানের ওপর অনির্ভরশীল)',
        'তড়িৎ বল $F = QE = \\frac{VQ}{d}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'কুলম্বের সূত্রের সীমাবদ্ধতা',
    sourceTag: 'JU A 16-17',
    prompt: 'কুলম্বের সূত্র নিচের কোনটির ক্ষেত্রে প্রযোজ্য?',
    options: [
      'গতিশীল চার্জের ক্ষেত্রে',
      'বৃহৎ চার্জের ক্ষেত্রে',
      'আবদ্ধ চার্জের ক্ষেত্রে',
      'কোনোটিই নয়',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'কুলম্বের সূত্র কেবল স্থির বিন্দু চার্জের জন্য ($r > 10^{-15}\\text{ m}$)',
      whyThisValue: 'গতিশীল চার্জে চৌম্বক ক্ষেত্র তৈরি হয় এবং বৃহৎ চার্জ বিন্দু-চার্জ নয়—তাই প্রদত্ত কোনোটির ক্ষেত্রেই সরাসরি প্রযোজ্য নয়।',
      steps: [
        'শর্ত ১: চার্জ অবশ্যই স্থির হতে হবে',
        'শর্ত ২: চার্জ অবশ্যই বিন্দু আধান হতে হবে',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 0,
    formulaLabel: 'শূন্য মাধ্যমে কুলম্ব বল',
    sourceTag: 'JU A 15-16',
    prompt: 'শূন্য মাধ্যমে $1\\text{ C}$ মানের দুটি চার্জকে $1\\text{ m}$ দূরত্বে স্থাপন করলে এদের বিকর্ষণ বলের মান হবে—',
    options: [
      '$9\\times 10^9\\text{ N}$',
      '$11\\times 10^9\\text{ N}$',
      '$1.6\\times 10^9\\text{ N}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F = 9\\times 10^9 \\frac{q_1 q_2}{d^2}$',
      whyThisValue: '$q_1 = q_2 = 1\\text{ C},\\; d = 1\\text{ m} \\Rightarrow F = 9\\times 10^9\\text{ N}$।',
      steps: [
        '$F = 9\\times 10^9 \\times \\frac{1\\times 1}{1^2} = 9\\times 10^9\\text{ N}$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 2,
    formulaLabel: 'আপেক্ষিক ভেদনযোগ্যতা ($K$)',
    sourceTag: 'RU G 17-18',
    prompt: 'নিচের কোন পদার্থটির আপেক্ষিক ভেদনযোগ্যতা ($K$) সবচেয়ে বেশি?',
    options: ['অভ্রের', 'ইবোনাইটের', 'কাচের', 'প্লাস্টিকের'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$K_{\\text{অভ্র}} \\approx 7 > K_{\\text{কাচ}} \\approx 5.1 > K_{\\text{ইবোনাইট}} \\approx 2.8$',
      whyThisValue: 'প্রদত্ত চারটি অন্তরকের মধ্যে অভ্রের (Mica) পরাবৈদ্যুতিক ধ্রুবক সর্বোচ্চ ($\\approx 7$)।',
      steps: [
        'অভ্র $\\approx 7.0$, কাচ $\\approx 5.1$, ইবোনাইট $\\approx 2.8$, প্লাস্টিক/পলিথিন $\\approx 2.3$',
        'সুতরাং অভ্রের আপেক্ষিক ভেদনযোগ্যতা সর্বোচ্চ',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 2,
    formulaLabel: 'বলের মান বনাম প্রকৃতি',
    sourceTag: 'DU A 02-03',
    prompt: '$1\\text{ C}$ মানের দুটি ধনাত্মক আধান $1\\text{ cm}$ দূরে অবস্থিত। যদি একটি ধনাত্মক আধানকে সরিয়ে সেখানে একটি $1\\text{ C}$ মানের ঋণাত্মক আধান বসানো হয়, তবে আধান দুটির মধ্যকার বলের মান—',
    options: ['শূন্য', 'আগের চেয়ে কম', 'আগের চেয়ে বেশি', 'আগের সমান'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$|F| = \\frac{1}{4\\pi\\epsilon_0}\\frac{|q_1||q_2|}{r^2}$',
      whyThisValue: 'বলের মান কেবল চার্জের পরম মান ও দূরত্বের ওপর নির্ভর করে—চিহ্ন বদলালে কেবল বিকর্ষণ আকর্ষণে রূপ নেয়।',
      steps: [
        '$|q_1| = 1\\text{ C}$, $|q_2| = 1\\text{ C}$ ও $r = 1\\text{ cm}$ সবই অপরিবর্তিত',
        'তাই বলের মান আগের সমানই থাকবে',
      ],
    },
  },
];

// ============================================================================
// TYPE 116: তড়িৎ ক্ষেত্র, প্রাবল্য ও ঝুলন্ত চার্জ সাম্যাবস্থা (28 Verified MCQs)
// ============================================================================
export const CH22_T116_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: '$E = V/d$',
    sourceTag: 'BUP FST 25-26',
    prompt: 'একটি সুষম তড়িৎক্ষেত্রে $50\\text{ cm}$ ব্যবধানে অবস্থিত দুটি বিন্দুর বিভব পার্থক্য $200\\text{ V}$। তড়িৎ প্রাবল্য নির্ণয় করো।',
    options: [
      '$1000\\text{ V}\\cdot\\text{m}^{-1}$',
      '$40\\text{ V}\\cdot\\text{m}^{-1}$',
      '$400\\text{ V}\\cdot\\text{m}^{-1}$',
      '$100\\text{ V}\\cdot\\text{m}^{-1}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{V}{d}$',
      whyThisValue: '$d = 50\\text{ cm} = 0.5\\text{ m}$ হলে $E = 200 / 0.5 = 400\\text{ V/m}$।',
      steps: [
        '$d = 50\\text{ cm} = 0.50\\text{ m}$',
        '$E = \\frac{200}{0.50} = 400\\text{ V}\\cdot\\text{m}^{-1}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: '$E = kq/r^2$',
    sourceTag: 'KhU A 24-25',
    prompt: '$15\\text{ cm}$ ব্যাসার্ধের একটি চার্জিত গোলকের কেন্দ্র থেকে $20\\text{ cm}$ দূরে অবস্থিত একটি বিন্দুতে বৈদ্যুতিক ক্ষেত্র $6.0\\times 10^3\\text{ N/C}$। গোলকটিতে চার্জের পরিমাণ কত $\\text{nC}$?',
    options: ['$27.6$', '$26.7$', '$37.6$', '$36.7$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$q = \\frac{Er^2}{k}$',
      whyThisValue: 'বিন্দুটি গোলকের বাইরে ($r = 0.20\\text{ m} > R$) হওয়ায় $q = \\frac{6\\times 10^3 \\times 0.04}{9\\times 10^9} = 26.7\\text{ nC}$।',
      steps: [
        '$r = 20\\text{ cm} = 0.2\\text{ m} \\Rightarrow r^2 = 0.04\\text{ m}^2$',
        '$q = \\frac{6\\times 10^3 \\times 0.04}{9\\times 10^9} = \\frac{0.24}{9}\\times 10^{-6} = 26.7\\times 10^{-9}\\text{ C} = 26.7\\text{ nC}$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 1,
    formulaLabel: 'ঝুলন্ত চার্জ ($qE = mg$)',
    sourceTag: 'BUP FST 24-25',
    prompt: 'একটি $m$ ভরের পানির ফোঁটাকে শূন্যে ভাসিয়ে রাখতে হলে এতে $e$ পরিমাণ চার্জ দেওয়া হলো। পানির ফোঁটাকে শূন্যে ভাসিয়ে রাখতে কী পরিমাণ তড়িৎক্ষেত্র প্রয়োজন হবে?',
    options: ['$\\frac{mg}{e}$', '$\\frac{em}{g}$', '$emg$', '$mg$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$eE = mg \\Rightarrow E = \\frac{mg}{e}$',
      whyThisValue: 'ওজন $mg$-কে ঊর্ধ্বমুখী তড়িৎ বল $eE$ দ্বারা প্রশমিত করতে হয়।',
      steps: [
        'সাম্যাবস্থায় $F_e = F_g \\Rightarrow eE = mg$',
        '$\\therefore E = \\frac{mg}{e}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: '$E = mg/q$',
    sourceTag: 'JU A 25-26',
    prompt: '$10\\text{ kg}$ ভরের একটি বল $100\\text{ C}$ চার্জে চার্জিত। বলটিকে অভিকর্ষীয় ক্ষেত্রে স্থির রাখতে প্রয়োজনীয় তড়িৎক্ষেত্রের তীব্রতা কত $\\text{N/C}$ হবে?',
    options: ['$0.98$', '$10$', '$9.8$', '$1.0$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E = \\frac{mg}{q}$',
      whyThisValue: '$10 \\times 9.8 / 100 = 98/100 = 0.98\\text{ N/C}$।',
      steps: [
        '$E = \\frac{10 \\times 9.8}{100} = \\frac{98}{100} = 0.98\\text{ N/C}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'ফাঁপা গোলকের অভ্যন্তরে $E$',
    sourceTag: 'RU C 24-25',
    prompt: 'একটি পাতলা ফাঁপা পরিবাহী গোলকের ব্যাসার্ধ $R = 15\\text{ cm}$। এতে $Q = 6\\times 10^{-6}\\text{ C}$ আধান প্রদান করা হয়েছে। গোলকের কেন্দ্রে বৈদ্যুতিক ক্ষেত্রের মান কত?',
    options: [
      '$0\\text{ N}\\cdot\\text{C}^{-1}$',
      '$2.4\\times 10^6\\text{ N}\\cdot\\text{C}^{-1}$',
      '$4.8\\times 10^6\\text{ N}\\cdot\\text{C}^{-1}$',
      '$6.0\\times 10^6\\text{ N}\\cdot\\text{C}^{-1}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'ফাঁপা পরিবাহী গোলকের অভ্যন্তরে $E = 0$',
      whyThisValue: 'সমস্ত আধান পৃষ্ঠে অবস্থান করায় গোলকের কেন্দ্রসহ ভেতরের সর্বত্র তড়িৎ প্রাবল্য শূন্য।',
      steps: [
        'গোলকের ভেতরে আবদ্ধ চার্জ $q_{\\text{in}} = 0$',
        'অতএব কেন্দ্রে $E = 0\\text{ N}\\cdot\\text{C}^{-1}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: 'সমবিভব তল ও তড়িৎক্ষেত্র',
    sourceTag: 'JU A 24-25',
    prompt: 'সমবিভব তল এবং তড়িৎক্ষেত্রের মধ্যবর্তী কোণ কত?',
    options: ['$60^\\circ$', '$90^\\circ$', '$45^\\circ$', '$180^\\circ$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dV = -\\vec{E}\\cdot d\\vec{r} = 0 \\Rightarrow \\theta = 90^\\circ$',
      whyThisValue: 'সমবিভব তলে চার্জ সরাতে কাজ শূন্য হওয়ায় তড়িৎক্ষেত্র সর্বদা সমবিভব তলের সাথে লম্বভাবে থাকে।',
      steps: [
        'সমবিভব তলে $\\Delta V = 0 \\Rightarrow E\\,dr\\cos\\theta = 0$',
        '$\\Rightarrow \\cos\\theta = 0 \\Rightarrow \\theta = 90^\\circ$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 1,
    formulaLabel: '$m = qE/g$',
    sourceTag: 'GST A 22-23',
    prompt: '$40\\times 10^{-20}\\text{ C}$ চার্জযুক্ত একটি বস্তু $4.9\\times 10^4\\text{ V}\\cdot\\text{m}^{-1}$ মানের সুষম বৈদ্যুতিক ক্ষেত্রে ঝুলন্ত অবস্থায় আছে। বস্তুটির ভর কত $\\text{kg}$?',
    options: [
      '$20\\times 10^{-16}$',
      '$30\\times 10^{-16}$',
      '$40\\times 10^{-16}$',
      '$60\\times 10^{-16}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$m = \\frac{qE}{g}$',
      whyThisValue: '$4.9 / 9.8 = 1/2$ হওয়ায় $40 \\times \\frac{1}{2} = 20$ এবং ঘাত $10^{-20+4} = 10^{-16}\\text{ kg}$।',
      steps: [
        '$m = \\frac{40\\times 10^{-20} \\times 4.9\\times 10^4}{9.8}$',
        '$= 20\\times 10^{-16}\\text{ kg}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 2,
    formulaLabel: 'সমবাহু ত্রিভুজের কেন্দ্রে $E$ ও $V$',
    sourceTag: 'GST A 22-23',
    prompt: 'একটি সমবাহু ত্রিভুজের তিনটি শীর্ষবিন্দুতে সমান $+q$ বিন্দু চার্জ রাখা হলো। প্রতিটি শীর্ষ থেকে সমদূরবর্তী ($r$) কেন্দ্রবিন্দু $P$-তে তড়িৎ ক্ষেত্রের প্রাবল্য ও বিভব যথাক্রমে কত?',
    options: [
      '$\\frac{3q}{4\\pi\\epsilon_0 r^2},\\; 0$',
      '$\\frac{q}{4\\pi\\epsilon_0 r^2},\\; 0$',
      '$0,\\; \\frac{1}{4\\pi\\epsilon_0}\\frac{3q}{r}$',
      '$\\frac{q}{4\\pi\\epsilon_0 r},\\; 0$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{E}_{\\text{net}} = 0,\\quad V = \\sum \\frac{kq_i}{r}$',
      whyThisValue: 'প্রতিসাম্যের কারণে $120^\\circ$ কোণে তিনটি সমান প্রাবল্যের ভেক্টর যোগ শূন্য, কিন্তু স্কেলার বিভব ৩ গুণ যোগ হয়।',
      steps: [
        'তিনটি সমান প্রাবল্য $120^\\circ$ কোণে থাকায় লব্ধি $E = 0$',
        'বিভব স্কেলার হওয়ায় $V = 3\\times\\frac{1}{4\\pi\\epsilon_0}\\frac{q}{r} = \\frac{1}{4\\pi\\epsilon_0}\\frac{3q}{r}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 2,
    formulaLabel: 'বৃত্তাকার প্রতিসাম্যে $E = 0$',
    sourceTag: 'Varsity Standard',
    prompt: '$q$ মানের পাঁচটি ধনাত্মক চার্জ $r$ ব্যাসার্ধের একটি বৃত্তের পরিধি বরাবর প্রতিসমভাবে সাজানো হলো। বৃত্তের কেন্দ্রে বৈদ্যুতিক ক্ষেত্রের মান কত?',
    options: [
      '$\\frac{4q}{4\\pi\\epsilon_0 r^2}$',
      '$\\frac{q^5}{4\\pi\\epsilon_0 r^2}$',
      '$0$',
      '$\\frac{5q}{4\\pi\\epsilon_0 r^2}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'সুষম বহুভুজ/বৃত্ত প্রতিসাম্যে $\\sum \\vec{E}_i = 0$',
      whyThisValue: 'সমান মানের ৫টি চার্জ সমকোণী ব্যবধানে ($72^\\circ$) সাজানো থাকায় কেন্দ্রে লব্ধি প্রাবল্য শূন্য।',
      steps: [
        'সমান মানের $n$টি ভেক্টর $360^\\circ/n$ কোণে বিন্যস্ত হলে লব্ধি শূন্য',
        'অতএব কেন্দ্রে $E = 0$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 2,
    formulaLabel: 'সমজাতীয় চার্জের মধ্যবিন্দুতে $E$',
    sourceTag: 'JU A 24-25',
    prompt: 'পরস্পর থেকে $2\\text{ m}$ দূরে অবস্থিত $-9\\times 10^{-9}\\text{ C}$ ও $-9\\times 10^{-9}\\text{ C}$-এর দুটি চার্জের সংযোগ রেখার মধ্যবিন্দুতে তড়িৎ প্রাবল্য কত হবে?',
    options: [
      '$1\\text{ N}\\cdot\\text{C}^{-1}$',
      '$2\\text{ N}\\cdot\\text{C}^{-1}$',
      '$3\\text{ N}\\cdot\\text{C}^{-1}$',
      'শূন্য',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$E_{\\text{mid}} = |E_1 - E_2|$',
      whyThisValue: 'দুটি সমান ও সমজাতীয় চার্জের মধ্যবিন্দুতে প্রাবল্য সমান ও বিপরীতমুখী হওয়ায় লব্ধি শূন্য।',
      steps: [
        '$E_1 = E_2$ এবং দিক পরস্পর বিপরীত',
        '$\\therefore E_{\\text{mid}} = E_1 - E_2 = 0$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: '$F = qV/d$ ও ডাইন রূপান্তর',
    sourceTag: 'RU C 23-24',
    prompt: '$1000\\text{ V}$ বিভব পার্থক্যসহ দুটি তামার পাত পরস্পর সমান্তরালে $10\\text{ m}$ দূরত্বে অবস্থিত। পাতদ্বয়ের মাঝখানে $1\\times 10^{-10}\\text{ C}$ চার্জের বস্তুর ওপর প্রযুক্ত বৈদ্যুতিক বলের মান কত?',
    options: ['$0.01\\text{ ডাইন}$', '$0.001\\text{ ডাইন}$', '$0.01\\text{ মিলিডাইন}$', '$0.1\\text{ ডাইন}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = q\\frac{V}{d},\\quad 1\\text{ N} = 10^5\\text{ dyne}$',
      whyThisValue: '$F = 10^{-8}\\text{ N} = 10^{-8}\\times 10^5\\text{ dyne} = 10^{-3}\\text{ dyne} = 0.001\\text{ ডাইন}$।',
      steps: [
        '$F = \\frac{10^{-10} \\times 1000}{10} = 10^{-8}\\text{ N}$',
        '$= 10^{-8} \\times 10^5\\text{ dyne} = 0.001\\text{ ডাইন}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 2,
    formulaLabel: '$V = -\\int E\\,dx$',
    sourceTag: 'DU A 18-19',
    prompt: 'যদি তড়িৎ ক্ষেত্রের প্রাবল্য $+x$ অক্ষ বরাবর ক্রিয়া করে এবং এর মান $E = cx^2$ হয় (যেখানে $c$ ধ্রুবক), তবে তড়িৎ বিভব $V$ কত?',
    options: ['$-2cx$', '$2cx$', '$-\\frac{cx^3}{3}$', '$\\frac{cx^3}{3}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = -\\frac{dV}{dx} \\Rightarrow V = -\\int E\\,dx$',
      whyThisValue: '$cx^2$-কে সমাকলন করে সামনে ঋণাত্মক চিহ্ন বসালে $-\\frac{cx^3}{3}$ পাওয়া যায়।',
      steps: [
        '$V = -\\int cx^2\\,dx = -\\frac{cx^3}{3}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 2,
    formulaLabel: '$V = -\\int E\\,dx + b$',
    sourceTag: 'RU C 20-21',
    prompt: 'তড়িৎক্ষেত্রের প্রাবল্যের সমীকরণ $E(x) = ax^2$ হলে তড়িৎ বিভবের রাশি কোনটি?',
    options: ['$2ax$', '$-\\frac{ax^3}{3} + b$', '$\\frac{ax^3}{3}$', '$\\frac{ax^3}{3} - b$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V = -\\int E(x)\\,dx + b$',
      whyThisValue: 'অনির্দিষ্ট সমাকলনে সমাকলন ধ্রুবক $b$ যুক্ত হয়ে $-\\frac{ax^3}{3} + b$ হয়।',
      steps: [
        '$V = -\\int ax^2\\,dx = -\\frac{ax^3}{3} + b$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: '$E = V/d$',
    sourceTag: 'JU A 22-23',
    prompt: '$300\\text{ V}$ বিভব পার্থক্যে থাকা দুটি কণার মধ্যকার বৈদ্যুতিক ক্ষেত্র নির্ধারণ করতে আপনার কোন পরিবর্তনশীল মানের প্রয়োজন হবে?',
    options: [
      'একটি কণার চার্জ',
      'উভয় কণার চার্জ',
      'দুটি কণার মধ্যবর্তী দূরত্ব',
      'উপরের সবগুলো',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{V}{d}$',
      whyThisValue: 'বিভব পার্থক্য $V = 300\\text{ V}$ দেওয়া আছে; কেবল দূরত্ব $d$ জানলেই $E = V/d$ নির্ণয় করা যায়।',
      steps: [
        '$E = \\frac{V}{d}$-এ চার্জ $q$ অনুপস্থিত',
        'তাই কেবল দুটি কণার মধ্যবর্তী দূরত্ব $d$ প্রয়োজন',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 0,
    formulaLabel: '$E \\propto 1/r^2$',
    sourceTag: 'DU A 15-16',
    prompt: 'একটি বিন্দু চার্জ হতে $2\\text{ m}$ দূরত্বে তড়িৎক্ষেত্রের প্রাবল্যের মান $E$ হলে, $1\\text{ m}$ দূরত্বে তড়িৎক্ষেত্রের প্রাবল্যের মান কত?',
    options: ['$E$', '$2E$', '$4E$', '$6E$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{E_2}{E_1} = \\left(\\frac{r_1}{r_2}\\right)^2$',
      whyThisValue: 'দূরত্ব অর্ধেক ($2\\text{ m} \\to 1\\text{ m}$) হলে প্রাবল্য $2^2 = 4$ গুণ হয়।',
      steps: [
        '$E_2 = E \\times \\left(\\frac{2}{1}\\right)^2 = 4E$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: '$F = qE$',
    sourceTag: 'JU A 18-19',
    prompt: 'তড়িৎক্ষেত্রের কোনো বিন্দুর প্রাবল্য $E$ হলে সেখানে $q$ আধান যে বল অনুভব করে তা—',
    options: ['$qE$', '$\\frac{q}{E}$', '$\\frac{E}{q}$', '$\\frac{q^2}{E}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F = qE$',
      whyThisValue: 'সংজ্ঞানুসারে $E = F/q \\Rightarrow F = qE$।',
      steps: [
        'ধনাত্মক আধান $\\vec{E}$-এর দিকে এবং ঋণাত্মক আধান বিপরীতে $qE$ বল অনুভব করে',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 1,
    formulaLabel: '$a \\propto F$',
    sourceTag: 'DU A 12-13',
    prompt: 'একটি তড়িৎক্ষেত্রে ইলেকট্রনের ত্বরণ ও প্রযুক্ত বল সমানুপাতিক। $10^{-20}\\text{ N}$ বলের জন্য ত্বরণ $100\\text{ m/s}^2$ হলে, $10^{-25}\\text{ N}$ বলের জন্য ত্বরণ কত হবে?',
    options: [
      '$10^5\\text{ m/s}^2$',
      '$10^{15}\\text{ m/s}^2$',
      '$10^{-15}\\text{ m/s}^2$',
      '$10^{-3}\\text{ m/s}^2$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{a_2}{a_1} = \\frac{F_2}{F_1}$',
      whyThisValue: 'বল $10^{-5}$ গুণ কমায় ত্বরণও $100 \\times 10^{-5} = 10^{-3}\\text{ m/s}^2$ হবে।',
      steps: [
        '$a_2 = 100 \\times \\frac{10^{-25}}{10^{-20}} = 10^2 \\times 10^{-5} = 10^{-3}\\text{ m/s}^2$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 1,
    formulaLabel: '$E = mg/q$',
    sourceTag: 'JU A 17-18',
    prompt: '$0.002\\text{ kg}$ ভরের একটি শোলার বল $10^{-4}\\text{ C}$ চার্জিত। বলটিকে স্থির রাখতে হলে কত তড়িৎ ক্ষেত্রের প্রয়োজন হবে?',
    options: [
      '$\\frac{0.002 \\times 9.8}{10^{-4}}$',
      '$\\frac{0.002 \\times 10^{-4}}{9.8}$',
      '$\\frac{10^{-4}}{0.002}$',
      '$0.002 \\times 10^{-4}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$qE = mg \\Rightarrow E = \\frac{mg}{q}$',
      whyThisValue: 'সরাসরি $m = 0.002$, $g = 9.8$ এবং $q = 10^{-4}$ বসালে $\\frac{0.002\\times 9.8}{10^{-4}}$ হয়।',
      steps: [
        '$E = \\frac{mg}{q} = \\frac{0.002 \\times 9.8}{10^{-4}}\\text{ N/C}$',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 0,
    formulaLabel: 'গোলকের কেন্দ্রে $E = 0$',
    sourceTag: 'Varsity Standard',
    prompt: '$0.50\\text{ m}$ ব্যাসার্ধের একটি পরিবাহী গোলকে $20\\text{ C}$ চার্জ দেওয়া আছে। গোলকের কেন্দ্রে বৈদ্যুতিক প্রাবল্যের মান কত?',
    options: ['$0$', '$3.6\\times 10^{11}$', '$2.81\\times 10^{11}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'পরিবাহী গোলকের ভেতরে $E = 0$',
      whyThisValue: 'চার্জ কেবল পৃষ্ঠে থাকে বলে কেন্দ্রসহ গোলকের ভেতরের সর্বত্র তড়িৎ প্রাবল্য শূন্য।',
      steps: [
        '$r = 0 < R = 0.50\\text{ m} \\Rightarrow E = 0$',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 2,
    formulaLabel: 'সমজাতীয় চার্জের মধ্যবিন্দুতে $E$',
    sourceTag: 'JU A 15-16',
    prompt: 'পরস্পর থেকে $10\\text{ cm}$ দূরে অবস্থিত $2\\times 10^{-9}\\text{ C}$ ও $2\\times 10^{-9}\\text{ C}$ দুটি চার্জের সংযোগ রেখার ঠিক মধ্যবিন্দুতে প্রাবল্য হবে—',
    options: [
      '$200\\text{ N}\\cdot\\text{C}^{-1}$',
      '$180\\text{ N}\\cdot\\text{C}^{-1}$',
      '$0\\text{ N}\\cdot\\text{C}^{-1}$',
      '$400\\text{ N}\\cdot\\text{C}^{-1}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_{\\text{mid}} = \\frac{k(q_1 - q_2)}{(d/2)^2}$',
      whyThisValue: '$q_1 = q_2$ এবং সমজাতীয় হওয়ায় মধ্যবিন্দুতে প্রাবল্য পরস্পরকে বাতিল করে।',
      steps: [
        '$E_1 = E_2$ এবং বিপরীতমুখী $\\Rightarrow E = 0\\text{ N}\\cdot\\text{C}^{-1}$',
      ],
    },
  },
  {
    id: 'q21',
    formulaIndex: 0,
    formulaLabel: 'গোলকের ভেতরে $E$ ও $V$',
    sourceTag: 'JU A 15-16',
    prompt: '$1\\times 10^{-9}\\text{ C}$ চার্জে চার্জিত $100\\text{ cm}$ ব্যাসার্ধের একটি গোলককে বায়ুতে স্থাপন করা হলো। গোলকের কেন্দ্র থেকে $0.1\\text{ cm}$ দূরে কোনো বিন্দুতে তড়িৎ প্রাবল্য ও বিভব যথাক্রমে—',
    options: [
      '$9\\text{ N}\\cdot\\text{C}^{-1}$ ও $9\\text{ V}$',
      '$0\\text{ N}\\cdot\\text{C}^{-1}$ ও $9\\text{ V}$',
      '$10\\text{ N}\\cdot\\text{C}^{-1}$ ও $9\\text{ V}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$r < R \\Rightarrow E = 0,\\; V = \\frac{kq}{R}$',
      whyThisValue: 'ব্যাসার্ধ $R = 1\\text{ m}$-এর ভেতরে $E = 0$, আর বিভব পৃষ্ঠের সমান $9\\times 10^9 \\times 10^{-9}/1 = 9\\text{ V}$।',
      steps: [
        '$r = 0.1\\text{ cm} < R = 100\\text{ cm} = 1\\text{ m} \\Rightarrow E = 0$',
        '$V = 9\\times 10^9 \\times \\frac{1\\times 10^{-9}}{1} = 9\\text{ V}$',
      ],
    },
  },
  {
    id: 'q22',
    formulaIndex: 0,
    formulaLabel: '$E = V/d$',
    sourceTag: 'RU H 13-14',
    prompt: 'দুটি ধাতুর পাত একটি $9\\text{ V}$ ব্যাটারির দুই প্রান্তে যুক্ত আছে। পাত দুটি $10\\text{ cm}$ দূরত্বে অবস্থান করলে পাত দুটির মধ্যবর্তী কোনো বিন্দুতে বৈদ্যুতিক প্রাবল্যের মান কত হবে?',
    options: ['শূন্য হবে', '$90\\text{ N}\\cdot\\text{C}^{-1}$', '$9.0\\text{ N}\\cdot\\text{C}^{-1}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E = \\frac{V}{d}$',
      whyThisValue: '$d = 10\\text{ cm} = 0.1\\text{ m}$ হলে $E = 9 / 0.1 = 90\\text{ N/C}$।',
      steps: [
        '$E = \\frac{9}{10\\times 10^{-2}} = 90\\text{ N}\\cdot\\text{C}^{-1}$',
      ],
    },
  },
  {
    id: 'q23',
    formulaIndex: 0,
    formulaLabel: 'গোলকের ভেতরে $V$ ও $E$',
    sourceTag: 'JU A 12-13',
    prompt: '$2\\text{ m}$ ব্যাসের একটি গোলাকৃতি পরিবাহী পৃষ্ঠে $3\\times 10^{-9}\\text{ C}$ চার্জ দেওয়া হলো। গোলকের কেন্দ্র থেকে $0.80\\text{ m}$ দূরে কোনো বিন্দুর বিভব ও প্রাবল্য কত হবে?',
    options: [
      '$20\\text{ V}$ ও $20\\text{ N/C}$',
      '$27\\text{ V}$ ও $27\\text{ N/C}$',
      '$27\\text{ V}$ ও $0\\text{ N/C}$',
      '$0\\text{ V}$ ও $20\\text{ N/C}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R = D/2 = 1\\text{ m};\\; r < R \\Rightarrow E = 0,\\; V = kq/R$',
      whyThisValue: 'ব্যাসার্ধ $1\\text{ m}$ হওয়ায় $0.80\\text{ m}$ ভেতরের বিন্দু: তাই $E=0$ এবং $V = 9\\times 3 = 27\\text{ V}$।',
      steps: [
        'ব্যাসার্ধ $R = 2/2 = 1\\text{ m}$; এখানে $0.80\\text{ m} < 1\\text{ m} \\Rightarrow E = 0$',
        '$V = 9\\times 10^9 \\times \\frac{3\\times 10^{-9}}{1} = 27\\text{ V}$',
      ],
    },
  },
  {
    id: 'q24',
    formulaIndex: 1,
    formulaLabel: 'ইলেকট্রনের ওজন সাম্য',
    sourceTag: 'JU A 11-12',
    prompt: 'কত প্রাবল্যের একটি বৈদ্যুতিক ক্ষেত্রের মধ্যে একটি ইলেকট্রন স্থাপন করলে ইলেকট্রনটি তার ওজনের সমান বল অনুভব করবে?',
    options: [
      '$5.57\\times 10^{-11}\\text{ N/C}$',
      '$5.57\\times 10^{-11}\\text{ C/N}$',
      '$5.57\\times 10^{11}\\text{ N/C}$',
      '$5.57\\times 10^{11}\\text{ C/N}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E = \\frac{m_e g}{e}$',
      whyThisValue: '$\\frac{9.11\\times 10^{-31}\\times 9.8}{1.6\\times 10^{-19}} \\approx 5.57\\times 10^{-11}\\text{ N/C}$ (একক খেয়াল রাখো!)।',
      steps: [
        '$E = \\frac{9.11\\times 10^{-31}\\times 9.8}{1.6\\times 10^{-19}} \\approx 5.57\\times 10^{-11}\\text{ N/C}$',
      ],
    },
  },
  {
    id: 'q25',
    formulaIndex: 2,
    formulaLabel: 'শূন্য-প্রাবল্য বিন্দু',
    sourceTag: 'DU A 07-08',
    prompt: 'দুটি ধনাত্মক বিন্দু চার্জ $q_1$ ও $q_2$ পরস্পর থেকে $d$ দূরত্বে অবস্থান করছে। $q_1/q_2 = 16$ হলে $q_1$ থেকে কত দূরত্বে তড়িৎক্ষেত্র প্রাবল্যের মান শূন্য হবে?',
    options: ['$\\frac{d}{2}$', '$\\frac{4}{5}d$', '$\\frac{1}{16}d$', '$2d$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$x = \\frac{d}{1 + \\sqrt{q_2/q_1}}$',
      whyThisValue: '$\\sqrt{q_2/q_1} = \\frac{1}{4}$ হলে $x = \\frac{d}{1 + 1/4} = \\frac{4}{5}d$।',
      steps: [
        '$\\frac{q_2}{q_1} = \\frac{1}{16} \\Rightarrow \\sqrt{\\frac{q_2}{q_1}} = \\frac{1}{4}$',
        '$x = \\frac{d}{1 + \\frac{1}{4}} = \\frac{4}{5}d$',
      ],
    },
  },
  {
    id: 'q26',
    formulaIndex: 2,
    formulaLabel: 'বিপরীত চার্জের মধ্যবিন্দুতে $E$',
    sourceTag: 'DU A 03-04',
    prompt: 'দুটি চার্জ যথাক্রমে $-60\\text{ C}$ এবং $+60\\text{ C}$ পরস্পর থেকে $0.12\\text{ m}$ দূরত্বে অবস্থিত। চার্জ দুটির সংযোগ রেখার ঠিক মধ্যস্থলে প্রাবল্য হবে—',
    options: [
      '$3\\times 10^{14}\\text{ N/C}$',
      '$3.5\\times 10^{15}\\text{ N/C}$',
      '$2.5\\times 10^{16}\\text{ N/C}$',
      '$4\\times 10^{15}\\text{ N/C}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E = E_1 + E_2 = \\frac{k(|q_1| + |q_2|)}{(d/2)^2}$',
      whyThisValue: 'বিপরীতধর্মী হওয়ায় মধ্যবিন্দুতে উভয় প্রাবল্য একই দিকে কাজ করে যোগ হয়।',
      steps: [
        '$r = 0.12 / 2 = 0.06\\text{ m} \\Rightarrow r^2 = 36\\times 10^{-4}\\text{ m}^2$',
        '$E = \\frac{9\\times 10^9 \\times (60 + 60)}{36\\times 10^{-4}} = \\frac{120}{4}\\times 10^{13} = 3\\times 10^{14}\\text{ N/C}$',
      ],
    },
  },
  {
    id: 'q27',
    formulaIndex: 0,
    formulaLabel: '3D গ্রেডিয়েন্ট ($\\vec{E} = -\\nabla V$)',
    sourceTag: 'RU G 15-16',
    prompt: 'একটি বিন্দুতে তড়িৎ বিভব $V = -5x + 3y + \\sqrt{15}\\,z$। ঐ বিন্দুতে তড়িৎ প্রাবল্যের মান কত?',
    options: ['$4$ একক', '$5$ একক', '$6$ একক', '$7$ একক'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$|\\vec{E}| = \\sqrt{\\left(\\frac{\\partial V}{\\partial x}\\right)^2 + \\left(\\frac{\\partial V}{\\partial y}\\right)^2 + \\left(\\frac{\\partial V}{\\partial z}\\right)^2}$',
      whyThisValue: 'সহগগুলোর বর্গের যোগফল $25 + 9 + 15 = 49$, যার বর্গমূল $7$।',
      steps: [
        '$\\vec{E} = 5\\hat{i} - 3\\hat{j} - \\sqrt{15}\\,\\hat{k}$',
        '$|\\vec{E}| = \\sqrt{25 + 9 + 15} = \\sqrt{49} = 7$ একক',
      ],
    },
  },
  {
    id: 'q28',
    formulaIndex: 0,
    formulaLabel: '$E = F/q$',
    sourceTag: 'DU A 00-01',
    prompt: 'একটি টেলিভিশন টিউবের কোনো এক বিন্দুতে $1.6\\times 10^{-19}\\text{ C}$ চার্জের একটি ইলেকট্রনের উপর $8\\times 10^{-14}\\text{ N}$ বল অনুভূত হয়। ঐ বিন্দুতে বৈদ্যুতিক ক্ষেত্রের তীব্রতা কত?',
    options: [
      '$8\\times 10^{-14}\\text{ N/C}$',
      '$2.5\\times 10^{-33}\\text{ N/C}$',
      '$5\\times 10^5\\text{ N/C}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E = \\frac{F}{q}$',
      whyThisValue: '$8 / 1.6 = 5$ এবং ঘাত $10^{-14 - (-19)} = 10^5\\text{ N/C}$।',
      steps: [
        '$E = \\frac{8\\times 10^{-14}}{1.6\\times 10^{-19}} = 5\\times 10^5\\text{ N/C}$',
      ],
    },
  },
  {
    id: 'q29',
    formulaIndex: 0,
    formulaLabel: '$E = V/d$',
    sourceTag: 'CU A 12-13',
    prompt: 'একটি সুষম তড়িৎ ক্ষেত্রে $25\\text{ cm}$ ব্যবধানে অবস্থিত দুটি বিন্দুর বিভব পার্থক্য $150\\text{ V}$। তড়িৎ ক্ষেত্রের প্রাবল্য কত?',
    options: [
      '$60\\text{ V}\\cdot\\text{m}^{-1}$',
      '$600\\text{ V}\\cdot\\text{m}^{-1}$',
      '$60\\text{ V}\\cdot\\text{m}$',
      '$600\\text{ V}\\cdot\\text{m}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E = \\frac{V}{d}$',
      whyThisValue: '$d = 0.25\\text{ m} = \\frac{1}{4}\\text{ m}$ হলে $E = 150 \\times 4 = 600\\text{ V/m}$।',
      steps: [
        '$E = \\frac{150}{0.25} = 600\\text{ V}\\cdot\\text{m}^{-1}$',
      ],
    },
  },
  {
    id: 'q30',
    formulaIndex: 1,
    formulaLabel: '$F = qE$',
    sourceTag: 'RU H 12-13',
    prompt: 'একটি ক্ষুদ্র বল $8\\,\\mu\\text{C}$ ধনাত্মক আধান বহন করে। বলটিকে $600\\text{ N/C}$ প্রাবল্যের নিম্নমুখী তড়িৎক্ষেত্রে স্থাপন করলে এর ওপর ক্রিয়াশীল তড়িৎ বল কত?',
    options: [
      '$8.28\\times 10^{-3}\\text{ N}$',
      '$4.8\\times 10^{-3}\\text{ N}$',
      '$7.35\\times 10^{-3}\\text{ N}$',
      '$12.15\\times 10^{-3}\\text{ N}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = qE$',
      whyThisValue: '$8\\times 600 = 4800\\,\\mu\\text{N} = 4.8\\times 10^{-3}\\text{ N}$।',
      steps: [
        '$F = (8\\times 10^{-6}) \\times 600 = 4.8\\times 10^{-3}\\text{ N}$',
      ],
    },
  },
];

// ============================================================================
// TYPE 117: তড়িৎ বিভব, কৃতকাজ, সমবিভব তল ও গোলক বিভব (20 Verified MCQs)
// ============================================================================
export const CH22_T117_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 2,
    formulaLabel: 'সমবিভব তল',
    sourceTag: 'FET 23-24',
    prompt: 'সমবিভব তলের যেকোনো দুটি বিন্দুর বিভব পার্থক্য কত?',
    options: ['শূন্য', 'অসীম', 'এক ভোল্ট', 'দুই ভোল্ট'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V_A = V_B \\Rightarrow \\Delta V = 0$',
      whyThisValue: 'সমবিভব তলের প্রতিটি বিন্দুতে বিভবের মান সমান হওয়ায় যেকোনো দুটি বিন্দুর বিভব পার্থক্য শূন্য।',
      steps: [
        'সমবিভব তলে $V_A - V_B = 0$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: 'তড়িৎ বিভবের সংজ্ঞা',
    sourceTag: 'FET 21-22',
    prompt: 'তড়িৎ ক্ষেত্রের যেকোনো বিন্দুতে বিভব হলো—',
    options: [
      'ঐ বিন্দুতে একক ধনাত্মক চার্জের ওপর প্রযুক্ত বল',
      'ঐ বিন্দুতে একক ঋণাত্মক চার্জের ওপর প্রযুক্ত বল',
      'অসীম থেকে একক ধনাত্মক চার্জ আনতে কৃতকাজ',
      'অসীম থেকে একক ঋণাত্মক চার্জ আনতে কৃতকাজ',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$V = \\frac{W_{\\infty \\to P}}{+1\\text{ C}}$',
      whyThisValue: 'অসীম দূরত্ব থেকে একক ধনাত্মক আধানকে তড়িৎক্ষেত্রের কোনো বিন্দুতে আনতে কৃতকাজই ঐ বিন্দুর বিভব।',
      steps: [
        'বল প্রতি একক চার্জ = প্রাবল্য ($E$)',
        'কাজ প্রতি একক ধনাত্মক চার্জ = বিভব ($V$)',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 2,
    formulaLabel: 'বর্গের কেন্দ্রে $V = 0$',
    sourceTag: 'JU A 24-25',
    prompt: 'কোনো একটি বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে যথাক্রমে $10\\text{ C}, 18\\text{ C}$ এবং $-12\\text{ C}$ মানের চার্জ স্থাপন করা হলো। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপন করলে কেন্দ্রে বৈদ্যুতিক বিভব শূন্য হবে?',
    options: ['$-15\\text{ C}$', '$-16\\text{ C}$', '$-12\\text{ C}$', '$12\\text{ C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$q_1 + q_2 + q_3 + q_4 = 0$',
      whyThisValue: 'চারটি শীর্ষ থেকে কেন্দ্রের দূরত্ব সমান হওয়ায় মোট চার্জ শূন্য হলেই কেন্দ্রে বিভব শূন্য।',
      steps: [
        '$10 + 18 - 12 + q_4 = 0$',
        '$\\Rightarrow 16 + q_4 = 0 \\Rightarrow q_4 = -16\\text{ C}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 2,
    formulaLabel: 'বর্গের কেন্দ্রে $V = 0$',
    sourceTag: 'JnU A 24-25',
    prompt: 'একটি বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে যথাক্রমে $6\\text{ C}, 8\\text{ C}$ ও $-2\\text{ C}$ চার্জ আছে। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপন করলে বর্গক্ষেত্রটির কেন্দ্রে বিভব শূন্য হবে?',
    options: ['$-12\\text{ C}$', '$12\\text{ C}$', '$-16\\text{ C}$', '$-10\\text{ C}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$q_4 = -(q_1 + q_2 + q_3)$',
      whyThisValue: '$6 + 8 - 2 = 12$ হওয়ায় কেন্দ্রে বিভব শূন্য করতে $q_4 = -12\\text{ C}$ লাগবে।',
      steps: [
        '$q_4 = -(6 + 8 - 2) = -12\\text{ C}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'ইলেকট্রন-ভোল্টের একক',
    sourceTag: 'CU A 23-24',
    prompt: 'ইলেকট্রন-ভোল্ট ($\\text{eV}$) কিসের একক?',
    options: ['আধান', 'প্রাবল্য', 'কাজ', 'প্রবাহ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$',
      whyThisValue: '$W = qV$ অনুযায়ী আধান ($e$) ও বিভবের ($1\\text{ V}$) গুণফল কাজ বা শক্তির একক।',
      steps: [
        '$1\\text{ eV} = (1.6\\times 10^{-19}\\text{ C})\\times 1\\text{ V} = 1.6\\times 10^{-19}\\text{ J}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: 'তড়িচ্চালক শক্তির মাত্রা',
    sourceTag: 'BUP FST 19-20',
    prompt: 'তড়িচ্চালক শক্তির (EMF) মাত্রা সমীকরণ কোনটি?',
    options: [
      '$[ML^2T^{-3}I^{-1}]$',
      '$[MLT^{-2}I]$',
      '$[ML^2T^{-2}I]$',
      '$[ML^2T^{-3}I^2]$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$[V] = \\frac{[W]}{[q]} = \\frac{ML^2T^{-2}}{IT}$',
      whyThisValue: 'কাজের মাত্রাকে আধানের মাত্রা $IT$ দিয়ে ভাগ করলে $[ML^2T^{-3}I^{-1}]$ পাওয়া যায়।',
      steps: [
        '$[V] = \\frac{ML^2T^{-2}}{IT} = ML^2T^{-3}I^{-1}$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: '$W = qV$',
    sourceTag: 'RU C 22-23',
    prompt: 'দুটি বিন্দুর মধ্যে বিভব পার্থক্য $3.43\\text{ kV}$। এদের এক বিন্দু থেকে অপর বিন্দুতে $9\\,\\mu\\text{C}$ চার্জ স্থানান্তর করলে কৃতকাজ কত?',
    options: ['$2.342\\text{ J}$', '$2.898\\text{ J}$', '$2.542\\text{ J}$', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = qV$',
      whyThisValue: '$W = 9\\times 10^{-6} \\times 3.43\\times 10^3 = 0.03087\\text{ J}$, যা প্রথম তিন অপশনে নেই।',
      steps: [
        '$W = (9\\times 10^{-6}) \\times (3.43\\times 10^3) = 30.87\\times 10^{-3}\\text{ J}$',
        '$= 0.03087\\text{ J}$ (অপশনে নেই $\\Rightarrow$ কোনোটিই নয়)',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 1,
    formulaLabel: 'গোলকের ভেতরে বিভব ($V = kQ/R$)',
    sourceTag: 'JU A 24-25',
    prompt: '$2\\text{ m}$ ব্যাসের একটি গোলকে $40\\text{ C}$ চার্জ দেওয়া হলো। গোলকের কেন্দ্র হতে $0.40\\text{ m}$ দূরে কোনো বিন্দুতে বিভব কত হবে?',
    options: [
      '$9\\times 10^{11}\\text{ V}$',
      '$3.6\\times 10^{11}\\text{ V}$',
      '$4.5\\times 10^9\\text{ V}$',
      '$4.5\\times 10^{-9}\\text{ V}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V_{\\text{inside}} = \\frac{kQ}{R}$',
      whyThisValue: 'ব্যাসার্ধ $R = 1\\text{ m} > 0.40\\text{ m}$ হওয়ায় ভেতরের বিভব পৃষ্ঠের বিভবের সমান ($9\\times 40 = 360\\times 10^9\\text{ V}$)।',
      steps: [
        '$R = \\frac{2}{2} = 1\\text{ m}$ ($0.40\\text{ m}$ ভেতরে অবস্থিত)',
        '$V = 9\\times 10^9 \\times \\frac{40}{1} = 3.6\\times 10^{11}\\text{ V}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 1,
    formulaLabel: 'গোলকের ভেতরে বিভব',
    sourceTag: 'BUP FST 17-18',
    prompt: 'কোনো গোলকের পৃষ্ঠে $20\\text{ C}$ মানের $10$টি আধান সুষমভাবে ছড়িয়ে দেওয়া হলো। গোলকের ব্যাসার্ধ $15\\text{ cm}$ হলে কেন্দ্র থেকে $5\\text{ cm}$ দূরে বিভব কত?',
    options: [
      '$1.2\\times 10^{13}\\text{ V}$',
      '$3.6\\times 10^{13}\\text{ V}$',
      '$8\\times 10^{13}\\text{ V}$',
      '$7.2\\times 10^{14}\\text{ V}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V = \\frac{kQ}{R}$',
      whyThisValue: 'মোট চার্জ $200\\text{ C}$ এবং $5\\text{ cm} < 15\\text{ cm}$ হওয়ায় $R = 0.15\\text{ m}$ বসিয়ে $1.2\\times 10^{13}\\text{ V}$।',
      steps: [
        '$Q = 20\\times 10 = 200\\text{ C},\\; R = 0.15\\text{ m}$',
        '$V = \\frac{9\\times 10^9 \\times 200}{0.15} = \\frac{1800}{0.15}\\times 10^9 = 1.2\\times 10^{13}\\text{ V}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 2,
    formulaLabel: 'বর্গের কেন্দ্রে $V = 0$',
    sourceTag: 'CU A 10-11',
    prompt: 'একটি বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে $2\\times 10^{-9}\\text{ C}, 4\\times 10^{-9}\\text{ C}$ এবং $8\\times 10^{-9}\\text{ C}$ চার্জ স্থাপন করা হলো। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপন করলে কেন্দ্রে বিভব শূন্য হবে?',
    options: [
      '$7\\times 10^{-9}\\text{ C}$',
      '$-14\\times 10^{-9}\\text{ C}$',
      '$10\\times 10^{-9}\\text{ C}$',
      '$12\\times 10^{-9}\\text{ C}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$q_4 = -(q_1 + q_2 + q_3)$',
      whyThisValue: 'তিন চার্জের যোগফল $+14\\times 10^{-9}\\text{ C}$, তাই চতুর্থ চার্জ $-14\\times 10^{-9}\\text{ C}$।',
      steps: [
        '$q_4 = -(2 + 4 + 8)\\times 10^{-9} = -14\\times 10^{-9}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: 'গোলকের পৃষ্ঠতলে বিভব',
    sourceTag: 'RU C 16-17',
    prompt: '$18\\text{ cm}$ ব্যাসার্ধবিশিষ্ট একটি ফাঁপা গোলকীয় পরিবাহীতে চার্জের পরিমাণ $10^{-2}\\,\\mu\\text{C}$। গোলকের পৃষ্ঠতলে বিভব কত?',
    options: ['$0\\text{ V}$', '$50\\text{ V}$', '$200\\text{ V}$', '$500\\text{ V}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$V = \\frac{kQ}{R}$',
      whyThisValue: '$Q = 10^{-8}\\text{ C}$ হলে $9\\times 10^9\\times 10^{-8} = 90$, এবং $90 / 0.18 = 500\\text{ V}$।',
      steps: [
        '$Q = 10^{-2}\\times 10^{-6} = 10^{-8}\\text{ C},\\; R = 0.18\\text{ m}$',
        '$V = \\frac{9\\times 10^9 \\times 10^{-8}}{0.18} = \\frac{90}{0.18} = 500\\text{ V}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: '$W = qV$',
    sourceTag: 'JU A 18-19',
    prompt: 'একটি মোটর গাড়ির ব্যাটারির দুই প্রান্তের বিভব পার্থক্য $12\\text{ V}$। $2.5\\text{ C}$ চার্জ ব্যাটারির ঋণাত্মক প্রান্ত থেকে ধনাত্মক প্রান্তে স্থানান্তরের জন্য কাজের পরিমাণ কত?',
    options: ['$20\\text{ J}$', '$25\\text{ J}$', '$30\\text{ J}$', '$35\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$W = qV$',
      whyThisValue: '$2.5 \\times 12 = 30\\text{ J}$।',
      steps: [
        '$W = 2.5 \\times 12 = 30\\text{ J}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 1,
    formulaLabel: 'গোলকের পৃষ্ঠে বিভব',
    sourceTag: 'JU A 18-19',
    prompt: '$10\\text{ cm}$ ব্যাসার্ধের একটি গোলকের পৃষ্ঠে $10\\text{ C}$ আধান স্থাপন করলে এর পৃষ্ঠে তড়িৎ বিভব কত হবে?',
    options: [
      '$9\\times 10^{11}\\text{ V}$',
      '$0.9\\times 10^{11}\\text{ V}$',
      '$9\\times 10^{12}\\text{ V}$',
      '$0.9\\times 10^{10}\\text{ V}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V = \\frac{kq}{R}$',
      whyThisValue: '$10 / 0.1 = 100$ হওয়ায় $9\\times 10^9 \\times 100 = 9\\times 10^{11}\\text{ V}$।',
      steps: [
        '$V = 9\\times 10^9 \\times \\frac{10}{0.10} = 9\\times 10^{11}\\text{ V}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 1,
    formulaLabel: 'গোলকের ভেতরে $E$ ও $V$',
    sourceTag: 'JU A 15-16',
    prompt: '$1\\text{ m}$ ব্যাসার্ধের একটি গোলককে বায়ুতে স্থাপন করে $2\\times 10^{-9}\\text{ C}$ চার্জে চার্জিত করা হলো। গোলকের কেন্দ্র থেকে $0.1\\text{ m}$ দূরে কোনো বিন্দুতে তড়িৎ প্রাবল্য ও বিভব যথাক্রমে—',
    options: [
      '$180\\text{ N}\\cdot\\text{C}^{-1},\\; 18\\text{ V}$',
      '$1.8\\text{ N}\\cdot\\text{C}^{-1},\\; 1.8\\text{ V}$',
      '$0\\text{ N}\\cdot\\text{C}^{-1},\\; 18\\text{ V}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$r < R \\Rightarrow E = 0,\\; V = \\frac{kQ}{R}$',
      whyThisValue: '$0.1\\text{ m} < 1\\text{ m}$ হওয়ায় ভেতরে $E = 0$, আর বিভব $9\\times 10^9\\times 2\\times 10^{-9}/1 = 18\\text{ V}$।',
      steps: [
        'ভেতরের বিন্দুতে $E = 0\\text{ N}\\cdot\\text{C}^{-1}$',
        '$V = \\frac{9\\times 10^9 \\times 2\\times 10^{-9}}{1} = 18\\text{ V}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 0,
    formulaLabel: '$q = Vr/k$',
    sourceTag: 'JU A 13-14',
    prompt: 'কোনো নিঃসঙ্গ চার্জ হতে $10\\text{ cm}$ দূরে $100\\text{ V}$ বিভব সৃষ্টি হলে ঐ চার্জটির পরিমাণ কত?',
    options: [
      '$11\\times 10^{-10}\\text{ C}$',
      '$1.1\\times 10^{-10}\\text{ C}$',
      '$0.11\\times 10^{-9}\\text{ C}$',
      '$1.1\\times 10^{-9}\\text{ C}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$q = \\frac{Vr}{k}$',
      whyThisValue: '$100\\times 0.1 = 10$, আর $10 / (9\\times 10^9) = 1.11\\times 10^{-9}\\text{ C}$।',
      steps: [
        '$q = \\frac{100 \\times 0.1}{9\\times 10^9} = \\frac{10}{9}\\times 10^{-9} \\approx 1.1\\times 10^{-9}\\text{ C}$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 2,
    formulaLabel: 'বর্গের কেন্দ্রে $V = 0$',
    sourceTag: 'RU H 11-12',
    prompt: 'কোনো বর্গক্ষেত্রের তিনটি কৌণিক বিন্দুতে যথাক্রমে $3, -6$ এবং $7$ কুলম্ব চার্জ স্থাপন করা আছে। চতুর্থ কৌণিক বিন্দুতে কত চার্জ স্থাপন করলে ঐ বর্গক্ষেত্রের কেন্দ্রে বিভবের মান শূন্য হবে?',
    options: ['$-6\\text{ C}$', '$-4\\text{ C}$', '$5\\text{ C}$', '$6\\text{ C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$q_1 + q_2 + q_3 + q_4 = 0$',
      whyThisValue: '$3 - 6 + 7 = +4$, তাই চতুর্থ চার্জ $-4\\text{ C}$।',
      steps: [
        '$3 - 6 + 7 + q_4 = 0 \\Rightarrow q_4 = -4\\text{ C}$',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 0,
    formulaLabel: 'আধান ও বিভবের গুণফলের একক',
    sourceTag: 'RU G 16-17',
    prompt: 'আধান ও বিভবের গুণফলের একক কী?',
    options: ['জুল', 'ভোল্ট', 'ফ্যারাড', 'হেনরি'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = QV$',
      whyThisValue: 'আধান ও বিভবের গুণফল কৃতকাজ নির্দেশ করে, যার SI একক জুল ($\\text{J}$)।',
      steps: [
        '$W = QV \\Rightarrow \\text{C}\\cdot\\text{V} = \\text{J}$ (জুল)',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 1,
    formulaLabel: 'গোলকের ভেতরে বিভব',
    sourceTag: 'DU A 01-02',
    prompt: '$5.0\\text{ cm}$ ব্যাসার্ধের একটি পরিবাহী গোলকের চার্জ $4.0\\,\\mu\\text{C}$। কেন্দ্র থেকে $4.0\\text{ cm}$ দূরত্বে বিভব কত?',
    options: [
      '$5.2\\times 10^5\\text{ V}$',
      '$0\\text{ V}$',
      '$3.7\\times 10^5\\text{ V}$',
      '$7.2\\times 10^5\\text{ V}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$V_{\\text{in}} = \\frac{kQ}{R}$',
      whyThisValue: '$4.0\\text{ cm} < 5.0\\text{ cm}$ হওয়ায় $R = 0.05\\text{ m}$ বসিয়ে $7.2\\times 10^5\\text{ V}$।',
      steps: [
        '$V = \\frac{9\\times 10^9 \\times 4\\times 10^{-6}}{0.05} = \\frac{36\\times 10^3}{0.05} = 7.2\\times 10^5\\text{ V}$',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 1,
    formulaLabel: 'অভিন্ন গোলক স্পর্শ',
    sourceTag: 'DU A 00-01',
    prompt: '$a$ ব্যাসার্ধবিশিষ্ট দুটি পরিবাহী গোলকের একটিতে $+Q$ আধান আছে এবং অন্যটিতে কোনো আধান নেই। এদের পরস্পরের সংস্পর্শে আনলে চূড়ান্ত বিভব কত হবে?',
    options: [
      '$\\frac{1}{8\\pi\\epsilon_0}\\cdot\\frac{Q}{a}$',
      '$\\frac{1}{4\\pi\\epsilon_0}\\cdot\\frac{Q}{a}$',
      '$\\frac{1}{2\\pi\\epsilon_0}\\cdot\\frac{Q}{a}$',
      'কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$q^{\\prime} = \\frac{Q + 0}{2} = \\frac{Q}{2},\\quad V = \\frac{1}{4\\pi\\epsilon_0}\\frac{q^{\\prime}}{a}$',
      whyThisValue: 'অভিন্ন গোলক স্পর্শ করালে চার্জ সমান অর্ধেক ($Q/2$) হয়ে বিভবও অর্ধেক হয়।',
      steps: [
        'প্রতিটির চার্জ $q^{\\prime} = Q/2$',
        '$V = \\frac{1}{4\\pi\\epsilon_0}\\cdot\\frac{Q/2}{a} = \\frac{1}{8\\pi\\epsilon_0}\\cdot\\frac{Q}{a}$',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 2,
    formulaLabel: 'বদ্ধ পথে কৃতকাজ $W = 0$',
    sourceTag: 'CU A 19-20',
    prompt: '$r$ ব্যাসার্ধের একটি বৃত্তের কেন্দ্রে $Q$ আধান আছে। বৃত্তের পরিধি বরাবর একটি আধান $q$-কে একবার ঘুরিয়ে আনতে কৃতকাজ কত?',
    options: [
      '$\\frac{qQ}{4\\pi\\epsilon_0 r}$',
      '$\\frac{qQ}{4\\pi\\epsilon_0^2 r^2}$',
      '$\\frac{qQ}{4\\pi\\epsilon_0 r^2}$',
      '$0$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = q\\Delta V = 0$',
      whyThisValue: 'বৃত্তের পরিধি একটি সমবিভব পথ এবং সংরক্ষণশীল ক্ষেত্রে যেকোনো বদ্ধ পথে কৃতকাজ শূন্য।',
      steps: [
        'পরিধির সর্বত্র বিভব $V = \\frac{kQ}{r}$ সমান $\\Rightarrow \\Delta V = 0$',
        '$\\therefore W = q\\Delta V = 0$',
      ],
    },
  },
];
