import type { StaticMcqSpec } from './helpers';

/**
 * Physics 2nd Paper — Chapter 11: জ্যোতির্বিজ্ঞান (Astronomy)
 * Verified non-Agri Varsity 'A' Unit MCQs (33 questions across Types 125..127).
 * ZERO Agri mentions anywhere.
 */

// ===========================================================================
// TYPE 125: মহাবিশ্বের গঠন, হাবলের সূত্র, রেড শিফট ও মহাবিশ্বের পরিণতি (13 MCQs)
// ===========================================================================
export const T125_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'ju25-open-univ',
    formulaLabel: 'সংকট ঘনত্ব ও মহাবিশ্বের আকৃতি',
    sourceTag: 'JU A 25-26',
    prompt: 'মহাবিশ্বের গড় ঘনত্ব সংকট ঘনত্বের কম হলে এর আকৃতি কেমন হবে?',
    options: ['সমতল', 'রুদ্ধ', 'উন্মুক্ত', 'দ্বিখাকার'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\rho < \\rho_c \\Rightarrow \\text{উন্মুক্ত (Open Universe)}$',
      whyThisValue: 'গড় ঘনত্ব সংকট ঘনত্বের কম হলে মহাকর্ষীয় আকর্ষণ প্রসারণ থামাতে পারে না, ফলে মহাবিশ্ব উন্মুক্ত হয়।',
      steps: ['$\\rho < \\rho_c \\to$ উন্মুক্ত; $\\rho = \\rho_c \\to$ সমতল; $\\rho > \\rho_c \\to$ রুদ্ধ/বদ্ধ।'],
    },
  },
  {
    id: 'du15-hubble-calc',
    formulaLabel: 'হাবলের সূত্র ($d = v/H_0$)',
    sourceTag: 'DU A 15-16',
    prompt: 'NGC 4472 গ্যালাক্সি আমাদের গ্যালাক্সি সাপেক্ষে $770\\text{ km/s}$ দ্রুতিতে দূরে সরে যাচ্ছে। হাবল ধ্রুবক $55\\text{ (km/s)/Mpc}$ হলে এর দূরত্ব কত?',
    options: ['$14\\text{ Mpc}$', '$77\\text{ Mpc}$', '$55\\text{ Mpc}$', '$28\\text{ Mpc}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v = H_0 d \\Rightarrow d = \\frac{v}{H_0}$',
      whyThisValue: 'অপসারণ বেগকে হাবল ধ্রুবক দিয়ে ভাগ করলেই দূরত্ব $\\text{Mpc}$ এককে পাওয়া যায়।',
      steps: ['$d = \\frac{770}{55} = \\frac{70}{5} = 14\\text{ Mpc}$।'],
    },
  },
  {
    id: 'bup18-hubble-prop',
    formulaLabel: 'হাবলের সূত্রের সমানুপাতিকতা',
    sourceTag: 'BUP FST 18-19',
    prompt: 'মহাবিশ্বের ছায়াপথসমূহের পরস্পর থেকে অপসারণের বেগ দূরত্বের—',
    options: ['ব্যস্তানুপাতিক', 'বর্গের ব্যস্তানুপাতিক', 'সমানুপাতিক', 'বর্গের সমানুপাতিক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = H_0 d \\Rightarrow v \\propto d$',
      whyThisValue: 'হাবলের সূত্রানুসারে ছায়াপথ যত দূরে থাকে, তত দ্রুত বেগে দূরে সরে যায়।',
      steps: ['অপসারণ বেগ দূরত্বের সরাসরি সমানুপাতিক।'],
    },
  },
  {
    id: 'ru17-redshift',
    formulaLabel: 'প্রসারণের প্রমাণ (Red Shift)',
    sourceTag: 'RU C 17-18',
    prompt: 'মহাবিশ্ব যে সম্প্রসারণশীল তা বোঝা যায়—',
    options: ['Red shift থেকে', 'Blue shift থেকে', 'সূর্যের ভর থেকে', 'অভিকর্ষজ ত্বরণ থেকে'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{দূরে অপসারণ} \\Rightarrow \\lambda\\uparrow \\Rightarrow \\text{Red Shift}$',
      whyThisValue: 'দূরবর্তী গ্যালাক্সির বর্ণালির লোহিত অপসারণ (Red shift) মহাবিশ্বের প্রসারণের প্রত্যক্ষ প্রমাণ।',
      steps: ['উৎস দূরে সরে গেলে ডপলার ক্রিয়ায় তরঙ্গদৈর্ঘ্য বেড়ে লাল প্রান্তের দিকে সরে যায়।'],
    },
  },
  {
    id: 'ru17-hubble-name',
    formulaLabel: 'মহাবিশ্বের প্রসারণের আবিষ্কারক',
    sourceTag: 'RU G 17-18',
    prompt: '"মহাবিশ্ব প্রতিনিয়ত প্রসারিত হচ্ছে"—বিষয়টি উপস্থাপন করেন কে?',
    options: ['স্টিফেন হকিং', 'ফ্রিডম্যান', 'আইনস্টাইন', 'এডুইন হাবল'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$v = H_0 d \\quad (\\text{এডুইন হাবল, ১৯২৯})$',
      whyThisValue: 'মার্কিন জ্যোতির্বিদ এডুইন হাবল পর্যবেক্ষণের মাধ্যমে মহাবিশ্বের প্রসারণ প্রমাণ ও উপস্থাপন করেন।',
      steps: ['গ্যালাক্সির লোহিত অপসারণ থেকে হাবল এই সিদ্ধান্তে পৌঁছান।'],
    },
  },
  {
    id: 'ju17-bigbang-hawking',
    formulaLabel: 'বিগ ব্যাং-এর আধুনিক ব্যাখ্যা',
    sourceTag: 'JU A 17-18',
    prompt: 'বিগ ব্যাং তত্ত্বের আধুনিক ব্যাখ্যা উপস্থাপন করেন কে?',
    options: ['স্টিফেন হকিংস', 'জর্জ লেমাইটার', 'ফ্রিডলার', 'হাবল'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{আদি প্রবক্তা: লেমাইটার} \\;\\;|\\;\\; \\text{আধুনিক ব্যাখ্যা: স্টিফেন হকিং}$',
      whyThisValue: 'স্টিফেন হকিং তাঁর বিখ্যাত গ্রন্থে ও সিংগুলারিটি উপপাদ্যে বিগ ব্যাং তত্ত্বের আধুনিক পদার্থবৈজ্ঞানিক ব্যাখ্যা দেন।',
      steps: ['প্রচলিত HSC পাঠ্যবই অনুযায়ী বিগ ব্যাং-এর আধুনিক ব্যাখ্যাকারী স্টিফেন হকিং।'],
    },
  },
  {
    id: 'ru16-univ-age',
    formulaLabel: 'মহাবিশ্বের বয়স',
    sourceTag: 'RU H 16-17',
    prompt: 'মহাবিশ্বের সৃষ্টি কত বিলিয়ন বছর পূর্বে?',
    options: ['$12.3$', '$14.7$', '$18.5$', '$13.7$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$t_0 \\approx \\frac{1}{H_0} \\approx 13.7\\text{–}13.8\\text{ বিলিয়ন বছর}$',
      whyThisValue: 'বিগ ব্যাং-এর মাধ্যমে প্রায় $13.7$ বিলিয়ন বছর আগে মহাবিশ্বের সৃষ্টি হয়।',
      steps: ['প্রদত্ত অপশনগুলোর মধ্যে সঠিক মান $13.7$ বিলিয়ন বছর।'],
    },
  },
  {
    id: 'khu17-darkmatter-ratio',
    formulaLabel: 'ডার্ক ম্যাটার বনাম দৃশ্যমান ভর',
    sourceTag: 'KhU A 17-18',
    prompt: 'ডার্ক ম্যাটার বা অদৃশ্য বস্তুর ভর দৃশ্যমান বস্তুর ভরের তুলনায় কেমন?',
    options: ['দশ গুণ', 'অসীম', 'অর্ধেক', 'সহস্রাংশ'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$M_{\\text{dark}} \\approx 10 \\times M_{\\text{visible}}$ (HSC পাঠ্যবই)',
      whyThisValue: 'HSC পাঠ্যবই অনুসারে গ্যালাক্সিতে অদৃশ্য বস্তুর (ডার্ক ম্যাটার) ভর দৃশ্যমান ভরের প্রায় দশ গুণ।',
      steps: ['অদৃশ্য ভর দৃশ্যমান ভরের তুলনায় অনেক বেশি (প্রায় ১০ গুণ)।'],
    },
  },
  {
    id: 'ju19-most-abundant',
    formulaLabel: 'মহাবিশ্বের সর্বাধিক উপাদান',
    sourceTag: 'JU A 19-20',
    prompt: 'মহাবিশ্বে নিচের কোনটির পরিমাণ সবচেয়ে বেশি?',
    options: ['কৃষ্ণ গহ্বরসমূহ', 'নীহারিকাসমূহ', 'গ্যালাক্সিসমূহ', 'ডার্ক এনার্জি ও ডার্ক বস্তু'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\text{ডার্ক এনার্জি + ডার্ক ম্যাটার} \\approx 95\\text{–}96\\%$',
      whyThisValue: 'মহাবিশ্বের প্রায় ৯৫–৯৬% জুড়েই রয়েছে ডার্ক এনার্জি ও ডার্ক ম্যাটার; দৃশ্যমান পদার্থ মাত্র ৪–৫%।',
      steps: ['সবচেয়ে বেশি পরিমাণে রয়েছে ডার্ক এনার্জি ও ডার্ক বস্তু।'],
    },
  },
  {
    id: 'du17-ly-unit',
    formulaLabel: 'আলোকবর্ষের রাশি',
    sourceTag: 'DU A 17-18',
    prompt: 'আলোকবর্ষ কিসের একক?',
    options: ['দ্রুতির', 'দূরত্বের', 'সময়ের', 'কম্পাঙ্কের'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$1\\text{ ly} = c \\times 1\\text{ year} = 9.46\\times 10^{15}\\text{ m}$',
      whyThisValue: 'আলো এক বছরে শূন্য মাধ্যমে যে দূরত্ব অতিক্রম করে তাকে ১ আলোকবর্ষ বলে।',
      steps: ['বর্ষ শব্দ থাকলেও আলোকবর্ষ সময়ের নয়, দূরত্বের একক।'],
    },
  },
  {
    id: 'ru17-ly-km',
    formulaLabel: '১ আলোকবর্ষের মান',
    sourceTag: 'RU G 17-18',
    prompt: 'শূন্য মাধ্যমে এক আলোকবর্ষ প্রায় সমান—',
    options: [
      '$10^{10}$ মাইল',
      '$10^{12}$ মাইল',
      '$400$ মাইল',
      '$9.46\\times 10^{12}\\text{ km}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$1\\text{ ly} = 3\\times 10^8 \\times 365.25\\times 86400\\text{ m}$',
      whyThisValue: 'মিটারে প্রায় $9.46\\times 10^{15}\\text{ m}$, যা কিলোমিটারে $9.46\\times 10^{12}\\text{ km}$।',
      steps: ['$1\\text{ ly} \\approx 9.46\\times 10^{12}\\text{ km}$।'],
    },
  },
  {
    id: 'ju16-milkyway',
    formulaLabel: 'পৃথিবীর গ্যালাক্সি',
    sourceTag: 'JU A 16-17',
    prompt: 'পৃথিবী যে গ্যালাক্সিতে অবস্থিত তার নাম কী?',
    options: ['মিল্কিওয়ে', 'মহাবিশ্ব', 'সৌরজগৎ', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{পৃথিবীর গ্যালাক্সি} = \\text{মিল্কিওয়ে (আকাশগঙ্গা)}$',
      whyThisValue: 'সৌরজগৎ ও পৃথিবী মিল্কিওয়ে বা আকাশগঙ্গা ছায়াপথের অংশ।',
      steps: ['মিল্কিওয়ে একটি সর্পিলাকার গ্যালাক্সি যাতে প্রায় $10^{11}$টি নক্ষত্র আছে।'],
    },
  },
  {
    id: 'ju16-mars-moons',
    formulaLabel: 'মঙ্গল গ্রহের উপগ্রহ',
    sourceTag: 'JU A 16-17',
    prompt: 'মঙ্গল গ্রহের উপগ্রহ কয়টি?',
    options: ['$1$ টি', '$2$ টি', '$3$ টি', '$4$ টি'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{মঙ্গলের উপগ্রহ} = 2\\text{ টি (ফোবোস ও ডিমোস)}$',
      whyThisValue: 'মঙ্গল গ্রহের দুটি প্রাকৃতিক উপগ্রহ রয়েছে—ফোবোস (Phobos) ও ডিমোস (Deimos)।',
      steps: ['মঙ্গল গ্রহের উপগ্রহ সংখ্যা ২টি।'],
    },
  },
];

// ===========================================================================
// TYPE 126: নক্ষত্রের জীবনচক্র, চন্দ্রশেখর সীমা ও শোয়ার্জশিল্ড ব্যাসার্ধ (12 MCQs)
// ===========================================================================
export const T126_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'fet23-star-fuel',
    formulaLabel: 'নক্ষত্রের মূল জ্বালানি',
    sourceTag: 'FET 23-24',
    prompt: 'কোনটি নক্ষত্রের মূল জ্বালানি?',
    options: ['অক্সিজেন', 'হিলিয়াম', 'কার্বন', 'হাইড্রোজেন'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$4\\,{}^1_1\\text{H} \\to {}^4_2\\text{He} + \\text{শক্তি}$',
      whyThisValue: 'নক্ষত্রের কেন্দ্রে হাইড্রোজেনের নিউক্লীয় ফিউশনের মাধ্যমে শক্তি উৎপন্ন হয়।',
      steps: ['নক্ষত্রের প্রধান জ্বালানি হলো হাইড্রোজেন।'],
    },
  },
  {
    id: 'bup24-gt3m',
    formulaLabel: '৩ সৌরভরের বেশি নক্ষত্রের পরিণতি',
    sourceTag: 'BUP FST 24-25',
    prompt: 'কোনো নক্ষত্রের ভর $2$ বা $3$ সৌরভর অপেক্ষা বেশি হলে নক্ষত্রটির পরিণতি কী হবে?',
    options: ['শ্বেত বামন', 'কালো বামন', 'নিউট্রন তারকা', 'কৃষ্ণ বিবর'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$M > 3\\,M_\\odot \\Rightarrow \\text{কৃষ্ণ বিবর (Black Hole)}$',
      whyThisValue: '$3$ সৌরভরের বেশি অবশিষ্ট ভরের নক্ষত্র প্রচণ্ড মহাকর্ষীয় সংকোচনে কৃষ্ণ বিবরে পরিণত হয়।',
      steps: ['$\\le 1.4M_\\odot \\to$ শ্বেত বামন; $1.4\\text{–}3M_\\odot \\to$ নিউট্রন তারকা; $> 3M_\\odot \\to$ কৃষ্ণ বিবর।'],
    },
  },
  {
    id: 'khu19-wd-14',
    formulaLabel: 'চন্দ্রশেখর সীমা ($1.4\\,M_\\odot$)',
    sourceTag: 'KhU A 19-20',
    prompt: '"শ্বেত বামন" নক্ষত্রে পরিণত হতে হলে নক্ষত্রের ভর সৌর ভরের কত গুণ হতে হয়?',
    options: [
      '$1.4$ গুণ বা তার কম',
      '$1.4$ গুণ বা তার বেশি',
      '$3$ গুণ বা তার কম',
      '$3$ গুণ বা তার বেশি',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$M \\le 1.4\\,M_\\odot \\Rightarrow \\text{শ্বেত বামন}$',
      whyThisValue: 'চন্দ্রশেখর সীমা ($1.4\\,M_\\odot$)-এর সমান বা কম ভরের নক্ষত্র শ্বেত বামনে পরিণত হয়।',
      steps: ['ইলেকট্রন ডিজেনারেসি চাপ $1.4\\,M_\\odot$ পর্যন্ত ভরকে ধরে রাখতে পারে।'],
    },
  },
  {
    id: 'ju25-rs-ratio',
    formulaLabel: 'শোয়ার্জশিল্ড ব্যাসার্ধ থেকে সৌরভর',
    sourceTag: 'JU A 25-26',
    prompt: 'একটি নক্ষত্র কৃষ্ণ বিবরে পরিণত হলে এর ঘটনা দিগন্তের ব্যাসার্ধ হয় $17.70\\text{ km}$। নক্ষত্রটি সূর্যের ভরের কত গুণ?',
    options: ['$2$', '$3$', '$4$', '$6$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{M}{M_\\odot} = \\frac{R_s}{R_{s,\\odot}}, \\quad R_{s,\\odot} = 2.95\\text{ km}$',
      whyThisValue: '$R_s \\propto M$ হওয়ায় $17.70\\text{ km}$-কে সূর্যের শোয়ার্জশিল্ড ব্যাসার্ধ $2.95\\text{ km}$ দিয়ে ভাগ করলেই উত্তর আসে।',
      steps: ['$\\frac{M}{M_\\odot} = \\frac{17.70}{2.95} = 6$ গুণ।'],
    },
  },
  {
    id: 'ju25-bh-diam',
    formulaLabel: 'কৃষ্ণগহ্বরের ব্যাস ($2R_s$)',
    sourceTag: 'JU A 25-26',
    prompt: 'একটি নক্ষত্রের ভর $4.5\\times 10^{30}\\text{ kg}$। নক্ষত্রটি কৃষ্ণগহ্বরে পরিণত হলে এর ব্যাস কত হবে?',
    options: ['$3.35\\text{ km}$', '$6.7\\text{ km}$', '$13.4\\text{ km}$', '$26.8\\text{ km}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R_s = \\frac{2GM}{c^2}, \\quad D = 2R_s$',
      whyThisValue: 'ব্যাসার্ধ $R_s \\approx 6.67\\text{ km}$, কিন্তু প্রশ্নে ব্যাস চেয়েছে তাই দ্বিগুণ করতে হবে।',
      steps: ['$R_s = \\frac{2\\times 6.67\\times 10^{-11}\\times 4.5\\times 10^{30}}{9\\times 10^{16}} = 6.67\\text{ km}$।', 'ব্যাস $D = 2R_s \\approx 13.4\\text{ km}$।'],
    },
  },
  {
    id: 'du06-rs-5m',
    formulaLabel: '৫ সৌরভরের শোয়ার্জশিল্ড ব্যাসার্ধ',
    sourceTag: 'DU A 06-07',
    prompt: 'একটি তারকার ভর পাঁচ সৌর ভরের সমান ($M_\\odot = 2\\times 10^{30}\\text{ kg}$)। তারকাটি কৃষ্ণ বিবরে পরিণত হলে এর শোয়ার্জশিল্ড ব্যাসার্ধ কত হবে?',
    options: ['$14.8\\text{ km}$', '$7.2\\text{ km}$', '$14.2\\text{ km}$', '$15.8\\text{ km}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$R_s = \\frac{2GM}{c^2} \\approx 2.96\\text{ km}\\times \\frac{M}{M_\\odot}$',
      whyThisValue: '১ সৌরভরের জন্য $R_s \\approx 2.96\\text{ km}$, তাই ৫ সৌরভরে $5\\times 2.96 = 14.8\\text{ km}$।',
      steps: ['$R_s = \\frac{2\\times 6.67\\times 10^{-11}\\times 10^{31}}{9\\times 10^{16}} = 14.82\\text{ km} \\approx 14.8\\text{ km}$।'],
    },
  },
  {
    id: 'jnu16-wd-lt14',
    formulaLabel: 'শ্বেত বামনের ভর সীমা',
    sourceTag: 'JnU A 16-17',
    prompt: 'তারকার ভর কত হলে তারকাটি শ্বেত বামনে পরিণত হবে?',
    options: [
      'তারকার ভর $= 1.4\\,M$',
      'তারকার ভর $> 1.4\\,M$',
      'তারকার ভর $< 1.4\\,M$',
      'ক ও খ উভয়ই',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$M < 1.4\\,M_\\odot \\Rightarrow \\text{শ্বেত বামন}$',
      whyThisValue: 'চন্দ্রশেখর সীমা ($1.4\\,M_\\odot$)-এর চেয়ে কম ভরের নক্ষত্র শ্বেত বামনে পরিণত হয়।',
      steps: ['সঠিক শর্ত: তারকার ভর $< 1.4\\,M$।'],
    },
  },
  {
    id: 'bup19-rs-796',
    formulaLabel: 'শোয়ার্জশিল্ড ব্যাসার্ধ নির্ণয়',
    sourceTag: 'BUP FST 19-20',
    prompt: 'একটি নক্ষত্রের ভর $7.96\\times 10^{30}\\text{ kg}$। নক্ষত্রটি কৃষ্ণ বিবরে রূপান্তরিত হলে $R_s$ কত হবে?',
    options: ['$17.57\\text{ km}$', '$19.67\\text{ km}$', '$11.8\\text{ km}$', '$23.87\\text{ km}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R_s = \\frac{2GM}{c^2} \\approx 2.95\\text{ km}\\times \\frac{M}{M_\\odot}$',
      whyThisValue: '$7.96\\times 10^{30}\\text{ kg} \\approx 4\\,M_\\odot$, তাই $R_s \\approx 4\\times 2.95 = 11.8\\text{ km}$।',
      steps: ['$R_s = \\frac{2\\times 6.67\\times 10^{-11}\\times 7.96\\times 10^{30}}{9\\times 10^{16}} = 11.8\\text{ km}$।'],
    },
  },
  {
    id: 'afmc20-supernova',
    formulaLabel: 'তারার বিস্ফোরণ (Supernova)',
    sourceTag: 'AFMC 20-21 · BUTEX 13-14',
    prompt: 'মহাকাশে তারার প্রচণ্ড বিস্ফোরণকে কী বলে?',
    options: ['Star', 'Blast', 'Supernova', 'Kilonova'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{ভারী নক্ষত্রের প্রচণ্ড বিস্ফোরণ} = \\text{সুপারনোভা (Supernova)}$',
      whyThisValue: 'ভারী নক্ষত্রের জ্বালানি ফুরিয়ে গেলে তীব্র সংকোচনের পর প্রচণ্ড বিস্ফোরণে তার মৃত্যুকে সুপারনোভা বলে।',
      steps: ['সুপারনোভা বিস্ফোরণের পর নিউট্রন তারা বা কৃষ্ণ বিবর গঠিত হয়।'],
    },
  },
  {
    id: 'ru16-chandrasekhar',
    formulaLabel: 'চন্দ্রশেখর সীমার নিচে পরিণতি',
    sourceTag: 'RU C 16-17',
    prompt: 'চন্দ্রশেখর সীমার চেয়ে কম ভরের তারার পরিণতি কী?',
    options: ['শ্বেত বামন', 'নিউট্রন তারা', 'সুপারনোভা', 'কৃষ্ণ বিবর'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$M < 1.44\\,M_\\odot \\Rightarrow \\text{শ্বেত বামন}$',
      whyThisValue: 'চন্দ্রশেখর সীমার চেয়ে কম ভরের নক্ষত্র সংকুচিত হয়ে শ্বেত বামন গঠন করে।',
      steps: ['উত্তর: শ্বেত বামন।'],
    },
  },
  {
    id: 'ju17-nearest-star',
    formulaLabel: 'পৃথিবীর নিকটতম নক্ষত্র',
    sourceTag: 'JU A 17-18',
    prompt: 'পৃথিবীর নিকটতম নক্ষত্র কোনটি?',
    options: ['লুব্ধক', 'সূর্য', 'শুক্র', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{১ম নিকটতম: সূর্য} \\;\\;|\\;\\; \\text{২য় নিকটতম: প্রক্সিমা সেন্টারাই}$',
      whyThisValue: 'সূর্য পৃথিবীর সবচেয়ে কাছের নক্ষত্র (শুক্র গ্রহ, নক্ষত্র নয়)।',
      steps: ['সূর্য থেকে পৃথিবীতে আলো আসতে প্রায় ৮ মিনিট ১৯ সেকেন্ড সময় লাগে।'],
    },
  },
  {
    id: 'ju17-dwarf-stage',
    formulaLabel: 'বামন নক্ষত্রের ধাপ',
    sourceTag: 'JU A 17-18',
    prompt: 'বামন নক্ষত্র হলো নক্ষত্রের—',
    options: ['প্রাথমিক ধাপ', 'শেষ ধাপ', 'মধ্য ধাপ', 'অন্তর্বস্তু'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{প্রধান ধারা} \\to \\text{লোহিত দানব} \\to \\text{শ্বেত বামন (শেষ ধাপ)}$',
      whyThisValue: 'কম ভরের ($\\le 1.4\\,M_\\odot$) নক্ষত্রের বিবর্তনের শেষ ধাপ হলো শ্বেত বামন (পরে শীতল হয়ে কালো বামন)।',
      steps: ['বামন নক্ষত্র নক্ষত্রের জীবনচক্রের শেষ ধাপ।'],
    },
  },
];

// ===========================================================================
// TYPE 127: হকিং বিকিরণ, পালসার, হিগস বোসন, বিটা ক্ষয় ও কৃত্রিম উপগ্রহ (8 MCQs)
// ===========================================================================
export const T127_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'ju19-hawking-rad',
    formulaLabel: 'হকিং বিকিরণ',
    sourceTag: 'JU A 19-20',
    prompt: 'বর্তমানে প্রচলিত তত্ত্ব অনুযায়ী কোয়ান্টাম ব্ল্যাক হোল থেকে খুব সামান্য বিকিরণ নির্গত হলে একে কী বলা হয়?',
    options: ['নিউট্রিনো বিকিরণ', 'হকিং বিকিরণ', 'TOV লিমিট', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{কোয়ান্টাম ব্ল্যাক হোল বিকিরণ} = \\text{হকিং বিকিরণ}$',
      whyThisValue: 'স্টিফেন হকিং তাত্ত্বিকভাবে দেখান যে কোয়ান্টাম ক্রিয়ার কারণে ব্ল্যাক হোলের ঘটনা দিগন্ত থেকে ক্ষীণ বিকিরণ নির্গত হয়।',
      steps: ['এই বিকিরণকে হকিং বিকিরণ (Hawking Radiation) বলা হয়।'],
    },
  },
  {
    id: 'dat12-wheeler',
    formulaLabel: 'কৃষ্ণ গহ্বরের আবিষ্কারক/নামকরণকারী',
    sourceTag: 'DAT 12-13',
    prompt: 'কৃষ্ণ গহ্বরের (Black Hole) আবিষ্কারক বা নামকরণকারী হিসেবে পরিচিত কে?',
    options: ['নিউটন', 'স্টিফেন হকিং', 'জন হুইলার', 'আইনস্টাইন'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{জন হুইলার (১৯৬৭)} \\to \\text{Black Hole নামকরণ}$',
      whyThisValue: 'আমেরিকান পদার্থবিজ্ঞানী জন হুইলার ১৯৬৭ সালে কৃষ্ণ গহ্বর (Black Hole) নামটি প্রচলন করেন।',
      steps: ['প্রদত্ত বিকল্প অনুযায়ী সঠিক উত্তর জন হুইলার।'],
    },
  },
  {
    id: 'ru22-pulsar',
    formulaLabel: 'পালসার (রেডিও নিউট্রন তারকা)',
    sourceTag: 'RU C 22-23',
    prompt: 'যেসব নিউট্রন তারকা রেডিও তরঙ্গ বিকিরণ করে তাদেরকে কী বলে?',
    options: ['শ্বেত-বামন', 'কৃষ্ণগহ্বর', 'পালসার', 'সুপারনোভা'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{ঘূর্ণায়মান রেডিও নিউট্রন তারকা} = \\text{পালসার (Pulsar)}$',
      whyThisValue: 'পালসার হলো দ্রুত ঘূর্ণায়মান অত্যন্ত চৌম্বক নিউট্রন তারকা যা স্পন্দিত রেডিও তরঙ্গ বিকিরণ করে।',
      steps: ['উত্তর: পালসার।'],
    },
  },
  {
    id: 'ru14-god-particle',
    formulaLabel: 'ঈশ্বর কণা (হিগস বোসন)',
    sourceTag: 'RU F 14-15',
    prompt: 'কোনটি ঈশ্বর কণা (God Particle)?',
    options: ['হিগস বোসন', 'গ্লুওন', 'ফোটন', 'লেপ্টন'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{ঈশ্বর কণা} = \\text{হিগস বোসন (Higgs Boson)}$',
      whyThisValue: 'লিওন লেডারম্যান তাঁর গ্রন্থে হিগস বোসন কণাকে "ঈশ্বর কণা" নামে অভিহিত করেন।',
      steps: ['সঠিক উত্তর: হিগস বোসন।'],
    },
  },
  {
    id: 'du12-higgs-mass',
    formulaLabel: 'হিগস প্রক্রিয়া',
    sourceTag: 'DU A 12-13',
    prompt: 'Higgs প্রক্রিয়া এক ধরনের—',
    options: [
      'ভর তৈরির প্রক্রিয়া',
      'শক্তি তৈরির প্রক্রিয়া',
      'ইলেকট্রন তৈরির প্রক্রিয়া',
      'বল তৈরির প্রক্রিয়া',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{Higgs Mechanism} \\to \\text{মৌলিক কণার ভর অর্জন}$',
      whyThisValue: 'হিগস ক্ষেত্রের সাথে মিথস্ক্রিয়ার মাধ্যমে মৌলিক কণাগুলো ভর লাভ করে—তাই এটি ভর তৈরির প্রক্রিয়া।',
      steps: ['উত্তর: ভর তৈরির প্রক্রিয়া।'],
    },
  },
  {
    id: 'ru22-beta-decay',
    formulaLabel: 'বিটা ($\\beta^-$) ক্ষয়',
    sourceTag: 'RU C 22-23',
    prompt: 'যখন একটি পরমাণুর নিউক্লিয়াস থেকে একটি বিটা কণা নির্গত হয়, তখন—',
    options: [
      'পারমাণবিক সংখ্যা এক কমে যায়',
      'ভর সংখ্যা এক কমে যায়',
      'পারমাণবিক সংখ্যা এক বেড়ে যায়',
      'ভর সংখ্যা এক বেড়ে যায়',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$n \\to p + e^- + \\bar{\\nu}_e \\;\\Rightarrow\\; Z \\to Z+1,\\; A \\text{ স্থির}$',
      whyThisValue: 'ঋণাত্মক বিটা ক্ষয়ে একটি নিউট্রন প্রোটনে পরিণত হয়, তাই পারমাণবিক সংখ্যা ($Z$) এক বেড়ে যায় এবং ভর সংখ্যা ($A$) অপরিবর্তিত থাকে।',
      steps: ['মোট নিউক্লিয়ন সংখ্যা ($A$) অপরিবর্তিত থাকে, কেবল প্রোটন সংখ্যা ($Z$) ১ বৃদ্ধি পায়।'],
    },
  },
  {
    id: 'du11-stefan-t4',
    formulaLabel: 'কৃষ্ণবস্তুর বিকিরণ ($P \\propto T^4$)',
    sourceTag: 'DU A 11-12',
    prompt: 'কৃষ্ণ বস্তুর তাপমাত্রা দ্বিগুণ বৃদ্ধি করলে বিকিরণ হার কত গুণ বৃদ্ধি পাবে?',
    options: ['$16$', '$2$', '$4$', '$10$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\sigma T^4 \\Rightarrow \\frac{P_2}{P_1} = \\left(\\frac{T_2}{T_1}\\right)^4$',
      whyThisValue: 'স্টিফান-বোল্টজমান সূত্রানুসারে বিকিরণ হার পরম তাপমাত্রার চতুর্থ ঘাতের সমানুপাতিক।',
      steps: ['$T_2 = 2T_1 \\Rightarrow \\frac{P_2}{P_1} = 2^4 = 16$ গুণ।'],
    },
  },
  {
    id: 'ju16-weather-sat',
    formulaLabel: 'আবহাওয়া কৃত্রিম উপগ্রহ',
    sourceTag: 'JU A 16-17',
    prompt: 'পৃথিবীর দুর্যোগ ব্যবস্থাপনা পর্যবেক্ষণের জন্য স্থাপিত কৃত্রিম উপগ্রহকে বলা হয়—',
    options: ['পর্যবেক্ষক উপগ্রহ', 'সামরিক উপগ্রহ', 'মহাকাশ কেন্দ্র', 'আবহাওয়া উপগ্রহ'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\text{দুর্যোগ ব্যবস্থাপনা ও পূর্বাভাস} \\to \\text{আবহাওয়া উপগ্রহ}$',
      whyThisValue: 'ঘূর্ণিঝড়, বৃষ্টিপাত ও প্রাকৃতিক দুর্যোগ পূর্বাভাস ও পর্যবেক্ষণের জন্য আবহাওয়া উপগ্রহ স্থাপন করা হয়।',
      steps: ['সঠিক উত্তর: আবহাওয়া উপগ্রহ।'],
    },
  },
];
