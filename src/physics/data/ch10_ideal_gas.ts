import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

export const CH10_IDEAL_GAS_META: PhysicsChapterMeta = {
  id: 'ch10-ideal-gas',
  nameBn: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব',
  nameEn: 'Ideal Gas & Kinetic Theory',
  paperInfo: 'পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ১০',
  examHighlight: 'JnU · JU · RU · GST · CU · প্রতি বছর ২–৩টি প্রশ্ন',
  typeCount: 8,
  shortDesc: 'গ্যাস সূত্র, PV=nRT, হ্রদের বুদবুদ, গতিশক্তি, RMS বেগ, গড় মুক্তপথ ও আপেক্ষিক আর্দ্রতা।',
};

export const CH10_IDEAL_GAS_TYPES: readonly PhysicsTypeItem[] = [
  {
    id: 9,
    chapterId: 'ch10-ideal-gas',
    title: 'বয়েল, চার্লস ও চাপীয় সূত্র এবং লেখচিত্র',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['JnU A 25-26', 'GST A 25-26', 'JU 25-26', 'RU C 25-26'],
    solvingCards: [
      {
        id: 'g9-boyle',
        label: 'বয়েলের সূত্র (T স্থির — সমোষ্ণ)',
        latex: String.raw`\begin{gathered} P_1V_1 = P_2V_2 = K \\ P\text{-}V\text{ লেখচিত্র: আয়তাকার অধিবৃত্ত} \end{gathered}`,
        note: 'চাপ বাড়লে আয়তন সমান অনুপাতে কমে',
      },
      {
        id: 'g9-charles',
        label: 'চার্লস ও চাপীয় সূত্র (P বা V স্থির)',
        latex: String.raw`\begin{gathered} \frac{V_1}{T_1}=\frac{V_2}{T_2}\;(P\text{ স্থির}),\quad \frac{P_1}{T_1}=\frac{P_2}{T_2}\;(V\text{ স্থির}) \\ T(\text{K}) = \theta(^\circ\text{C}) + 273 \end{gathered}`,
        note: 'V-T ও P-T লেখচিত্র মূলবিন্দুগামী সরলরেখা',
      },
      {
        id: 'g9-alpha',
        label: 'প্রসারণ সহগ ও সেলসিয়াস ছেদবিন্দু',
        latex: String.raw`\begin{gathered} V_\theta = V_0\!\left(1 + \frac{\theta}{273}\right) \\ \gamma_p = \frac{1}{273}\;^\circ\text{C}^{-1},\quad V=0 \text{ at } -273^\circ\text{C} \end{gathered}`,
        note: 'প্রতি $1^\\circ\\text{C}$-এ $V_0$-এর $\\frac{1}{273}$ অংশ বাড়ে',
      },
    ],
    speedShortcut: 'সব অঙ্কে আগে $T = ^\\circ\\text{C}+273$ করো; $27^\\circ\\text{C}=300\\text{ K},\\; 127^\\circ\\text{C}=400\\text{ K},\\; 327^\\circ\\text{C}=600\\text{ K}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: অপশন সেলসিয়াসে থাকলে শেষে $T_2$ থেকে $273$ বিয়োগ করতে কখনো ভুলো না।',
      'ধাপ ২: বয়েলের অঙ্কে “চাপ বৃদ্ধির পরিমাণ ($\\Delta P$)” চাইলে $P_2 - P_1$ বের করো, শুধু $P_2$ নয়।',
      'ধাপ ৩: $0^\\circ\\text{C}=273\\text{ K}$ এর এক-তৃতীয়াংশ $= 91\\text{ K}$ — ক্যালকুলেটর ছাড়াই মুখে কাটে।',
    ],
    whenAndUnits: [
      'বয়েল: $T$ স্থির (Isotherm); চার্লস: $P$ স্থির (Isobar); চাপীয়/রেনো: $V$ স্থির (Isochor)।',
      'দুই পাশে চাপ বা আয়তনের একক একই থাকলে ($\\text{atm}, \\text{Pa}, \\text{L}, \\text{mL}$) রূপান্তর লাগে না।',
    ],
    backgroundConcept:
      'স্থির তাপমাত্রায় চাপ দ্বিগুণ করলে অণুগুলো অর্ধেক আয়তনে সংকুচিত হয় ($PV=K$)।\nস্থির চাপে বা আয়তনে তাপমাত্রা বাড়ালে অণুর গতিশক্তি বাড়ে, তাই আয়তন বা চাপ পরম তাপমাত্রার ($\\text{K}$) সমানুপাতিক।',
    solvedExamples: [
      {
        source: 'JnU A 25-26',
        problem: '$27^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের চাপ $4.5\\times 10^5\\text{ Pa}$ হলে $127^\\circ\\text{C}$ তাপমাত্রায় চাপ কত?',
        steps: [
          { label: 'কেলভিন রূপান্তর', content: '$T_1=300\\text{ K},\\; T_2=400\\text{ K}$' },
          { label: 'চাপীয় সূত্র', content: '$P_2 = 4.5\\times 10^5 \\times \\frac{400}{300} = 6\\times 10^5\\text{ Pa}$' },
        ],
        answer: '$6\\times 10^5\\text{ Pa}$',
      },
      {
        source: 'RU C 22-23',
        problem: 'স্থির চাপে $27^\\circ\\text{C}$ তাপমাত্রার গ্যাসের আয়তন দ্বিগুণ করলে শেষ তাপমাত্রা কত $^\\circ\\text{C}$?',
        steps: [
          { label: 'চার্লস সূত্র', content: '$T_2 = 2T_1 = 2\\times 300 = 600\\text{ K}$' },
          { label: 'সেলসিয়াস', content: '$600 - 273 = 327^\\circ\\text{C}$' },
        ],
        answer: '$327^\\circ\\text{C}$',
      },
    ],
    varsityTrap: 'আয়তন দ্বিগুণ বললে $27^\\circ\\text{C}$-কে দ্বিগুণ করে $54^\\circ\\text{C}$ দাগিও না — কেলভিনে দ্বিগুণ $600\\text{ K} = 327^\\circ\\text{C}$!',
  },
  {
    id: 10,
    chapterId: 'ch10-ideal-gas',
    title: 'সমন্বিত গ্যাস সমীকরণ, ঘনত্ব ও হ্রদের বুদবুদ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'JU A 24-25', 'GST A 23-24', 'CU A 22-23'],
    solvingCards: [
      {
        id: 'g10-ideal',
        label: 'আদর্শ গ্যাস ও সমন্বয় সমীকরণ',
        latex: String.raw`\begin{gathered} PV = nRT = \frac{w}{M}RT = NkT \\ \frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2},\quad PM = dRT \end{gathered}`,
        note: 'নিম্নচাপ ও উচ্চ তাপমাত্রায় বাস্তব গ্যাস আদর্শ আচরণ করে',
      },
      {
        id: 'g10-bubble',
        label: 'হ্রদের তলদেশ থেকে বুদবুদ',
        latex: String.raw`\begin{gathered} (P_0 + h\rho g)V_1 = P_0 V_2 \\ V_2 = nV_1 \implies h = \frac{(n-1)P_0}{\rho g} \end{gathered}`,
        note: 'আয়তন $n$ গুণ হলে সরাসরি $(n-1)\\times 10.3\\text{ m}$',
      },
      {
        id: 'g10-units',
        label: 'PV-এর ভৌত অর্থ ও অণু সংখ্যা',
        latex: String.raw`\begin{gathered} PV \equiv \text{শক্তি / কাজ (J)} \\ N = \frac{PV}{kT},\quad n_1=n_2 \iff \frac{w_1}{M_1}=\frac{w_2}{M_2} \end{gathered}`,
        note: 'সমান $P,V,T$-তে সমান মোল গ্যাস থাকে',
      },
    ],
    speedShortcut: 'হ্রদের বুদবুদ আয়তনে $n$ গুণ হলে গভীরতা $h \\approx (n-1)\\times 10.3\\text{ m}$ (ব্যাসার্ধ $r$ দ্বিগুণ $\\Rightarrow V$ ৮ গুণ)।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $1\\text{ atm} = 1.01\\times 10^5\\text{ Pa}$ হলে $\\frac{P_0}{\\rho g} = \\frac{1.01\\times 10^5}{1000\\times 9.8} \\approx 10.3\\text{ m}$।',
      'ধাপ ২: আয়তন দ্বিগুণ ($n=2$) $\\to 10.3\\text{ m}$, পাঁচগুণ ($n=5$) $\\to 4\\times 10.2 \\approx 40.8\\text{ m}$।',
      'ধাপ ৩: চাপ $a$ গুণ ও আয়তন $b$ গুণ করলে পরম তাপমাত্রা $T_2 = ab\\,T_1$।',
    ],
    whenAndUnits: [
      '$P$ প্যাস্কেল ও $V$ ঘনমিটারে হলে $R=8.314$; আর $P$ $\\text{atm}$ ও $V$ লিটারে হলে $R=0.0821$।',
      'বাস্তব গ্যাস আদর্শ আচরণের শর্ত: নিম্নচাপ ($P\\downarrow$) ও উচ্চ তাপমাত্রা ($T\\uparrow$)।',
    ],
    backgroundConcept:
      'বয়েল, চার্লস ও অ্যাভোগাড্রো সূত্র মিলে $PV=nRT$ গঠিত হয়; $n=w/M$ বসালে ঘনত্বের সমীকরণ $PM=dRT$ মেলে।\nহ্রদের তলদেশে অতিরিক্ত পানিস্তম্ভের চাপ $h\\rho g$ থাকায় উপরে উঠলে চাপ কমে বুদবুদ বড় হয়।',
    solvedExamples: [
      {
        source: 'GST A 23-24',
        problem: 'হ্রদের তলদেশ থেকে বুদবুদ উপরিপৃষ্ঠে এলে আয়তন দ্বিগুণ হয়। বায়ুচাপ $1.01\\times 10^5\\text{ Pa}$ হলে গভীরতা কত?',
        steps: [
          { label: 'বুদবুদ শর্টকাট', content: '$n = 2 \\Rightarrow h = \\frac{(2-1)P_0}{\\rho g}$' },
          { label: 'মান বসানো', content: '$h = \\frac{1.01\\times 10^5}{10^3\\times 9.8} \\approx 10.3\\text{ m}$' },
        ],
        answer: '$10.3\\text{ m}$',
      },
      {
        source: 'GST A 20-21',
        problem: 'একই পাত্রে ও তাপমাত্রায় $16\\text{ g}\\;\\text{O}_2$ যে চাপ দেয়, কত গ্রাম $\\text{N}_2$ রাখলে একই চাপ দেবে?',
        steps: [
          { label: 'মোল সমান', content: '$n(\\text{O}_2) = \\frac{16}{32} = 0.5\\text{ mol}$' },
          { label: 'N₂-এর ভর', content: '$w = 0.5 \\times 28 = 14\\text{ g}$' },
        ],
        answer: '$14\\text{ g}$',
      },
    ],
    varsityTrap: '“উচ্চ চাপ ও নিম্ন তাপমাত্রা” নয় — বাস্তব গ্যাস আদর্শ আচরণ করে **নিম্ন চাপ ও উচ্চ তাপমাত্রায়**!',
  },
  {
    id: 11,
    chapterId: 'ch10-ideal-gas',
    title: 'মোলার গ্যাস ধ্রুবক (R), বোল্টজম্যান (k) ও STP',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'JU A 23-24', 'CU A 21-22', 'RU C 21-22'],
    solvingCards: [
      {
        id: 'g11-r',
        label: 'সার্বজনীন গ্যাস ধ্রুবক (R)',
        latex: String.raw`\begin{gathered} R = 8.314\;\text{J mol}^{-1}\text{K}^{-1} = 8.314\!\times\!10^7\;\text{erg} \\ = 0.0821\;\text{L}\cdot\text{atm mol}^{-1}\text{K}^{-1} \approx 2\;\text{cal} \end{gathered}`,
        note: 'SI-তে $8.314$, লিটার-atm এ $0.0821$, ক্যালরিতে $1.987$',
      },
      {
        id: 'g11-k',
        label: 'বোল্টজম্যান ধ্রুবক (k)',
        latex: String.raw`\begin{gathered} k = \frac{R}{N_A} = 1.38\!\times\!10^{-23}\;\text{J K}^{-1} \\ N = n N_A = \frac{w}{M} N_A \end{gathered}`,
        note: 'বোল্টজম্যান ধ্রুবকের একক $\\text{J K}^{-1}$ (মোল নেই)',
      },
      {
        id: 'g11-stp',
        label: 'STP ও পরম শূন্য তাপমাত্রা',
        latex: String.raw`\begin{gathered} P_0 = 1\;\text{atm} = 1.01325\!\times\!10^5\;\text{Pa} = 760\;\text{mmHg} \\ T_0 = 273\;\text{K},\; V_m = 22.4\;\text{L},\; T_{\text{abs}} = 0\;\text{K} = -273^\circ\text{C} \end{gathered}`,
        note: 'পরম শূন্য $0\\text{ K}$-এ গ্যাসের আয়তন ও গতিশক্তি শূন্য',
      },
    ],
    speedShortcut: '$R=8.314\\;\\text{J mol}^{-1}\\text{K}^{-1}$, $k=R/N_A$ ($\\text{J K}^{-1}$), STP-তে $1\\text{ mol}=22.4\\text{ L}$, পরম শূন্য $=0\\text{ K}=-273^\\circ\\text{C}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: একক চিনতে $R=\\frac{PV}{nT}=\\frac{\\text{J}}{\\text{mol}\\cdot\\text{K}}$ এবং $k=\\frac{R}{N_A}=\\frac{\\text{J}}{\\text{K}}$ মিলাও।',
      'ধাপ ২: STP-তে $n$ মোল গ্যাসের আয়তন সরাসরি $n\\times 22.4\\text{ L}$ (যেমন $4\\text{ g}\\;\\text{O}_2 = \\frac{1}{8}\\text{ mol} \\to 2.8\\text{ L}$)।',
      'ধাপ ৩: $R$ ও $k$-এর মাত্রা একই নয় — $k$-তে মোল থাকে না; মাত্রা $[ML^2T^{-2}\\Theta^{-1}]$।',
    ],
    whenAndUnits: [
      'চাপের SI একক $\\text{Pa}$ বা $\\text{N m}^{-2}$; $1\\text{ atm} = 1.01325\\times 10^5\\text{ Pa}$।',
      'পানির ত্রৈধ বিন্দু: $273.16\\text{ K}$ ($0.01^\\circ\\text{C}$) এবং চাপ $4.58\\text{ mmHg}$।',
    ],
    backgroundConcept:
      'এক মোল আদর্শ গ্যাসের তাপমাত্রা $1\\text{ K}$ বাড়াতে স্থির চাপে যে কাজ করতে হয় তার মানই মোলার গ্যাস ধ্রুবক $R$।\nএকটি মাত্র অণুর জন্য সেই ধ্রুবককে অ্যাভোগাড্রো সংখ্যা $N_A$ দিয়ে ভাগ করে বোল্টজম্যান ধ্রুবক $k$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'RU H 14-15',
        problem: 'সাধারণ তাপমাত্রা ও $1\\text{ atm}$ চাপে $4\\text{ g}$ অক্সিজেন গ্যাসের আয়তন কত?',
        steps: [
          { label: 'মোল সংখ্যা', content: '$n = \\frac{4}{32} = \\frac{1}{8}\\text{ mol}$' },
          { label: 'STP আয়তন', content: '$V = \\frac{1}{8}\\times 22.4 = 2.8\\text{ L}$' },
        ],
        answer: '$2.8\\text{ L}$',
      },
      {
        source: 'JU A 22-23',
        problem: '$64\\text{ g}$ অক্সিজেন ($\\text{O}_2$) গ্যাসে কতগুলো অণু আছে?',
        steps: [
          { label: 'মোল সংখ্যা', content: '$n = \\frac{64}{32} = 2\\text{ mol}$' },
          { label: 'অণু সংখ্যা', content: '$N = 2N_A$' },
        ],
        answer: '$2N_A$',
      },
    ],
    varsityTrap: '$-273\\text{ K}$ অপশন দেখে ভুল করে দাগিও না — পরম শূন্য তাপমাত্রা হলো $0\\text{ K}$ বা $-273^\\circ\\text{C}$!',
  },
  {
    id: 12,
    chapterId: 'ch10-ideal-gas',
    title: 'গ্যাসের গতিতত্ত্বের চাপ ও মৌলিক স্বীকার্যসমূহ',
    tier: 'medium',
    varsityTags: ['JnU', 'JU', 'RU', 'CU'],
    examTags: ['JnU A 24-25', 'RU C 24-25', 'JU 25-26', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'g12-pres',
        label: 'গতিতত্ত্বের চাপ সমীকরণ',
        latex: String.raw`\begin{gathered} P = \frac{1}{3}\rho c^2 = \frac{1}{3}\frac{mNc^2}{V} \\ P = \frac{2}{3}\left(\frac{E_k}{V}\right) \end{gathered}`,
        note: 'চাপ একক আয়তনের রৈখিক গতিশক্তির $\\frac{2}{3}$ অংশ',
      },
      {
        id: 'g12-post',
        label: 'আদর্শ গ্যাসের মূল স্বীকার্য',
        latex: String.raw`\begin{gathered} F_{\text{আকর্ষণ/বিকর্ষণ}} = 0,\quad \text{সংঘর্ষ = পূর্ণ স্থিতিস্থাপক} \\ P \propto \rho\; (T\text{ স্থির}),\quad P \propto \text{সংঘর্ষ হার} \end{gathered}`,
        note: 'অণুগুলোর আয়তন পাত্রের তুলনায় নগণ্য',
      },
    ],
    speedShortcut: '$P = \\frac{1}{3}\\rho c^2 = \\frac{2}{3}(E_k/V)$; স্থির তাপমাত্রায় $P \\propto \\rho$ এবং আদর্শ গ্যাসে কোনো আন্তঃআণবিক বল নেই।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: চাপ ও ঘনত্বের অনুপাত চাইলে স্থির তাপমাত্রায় সরাসরি $\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$।',
      'ধাপ ২: দেয়ালে সংঘর্ষ হার দ্বিগুণ হলে (স্থির $T$-তে) চাপ সরাসরি দ্বিগুণ হয়।',
      'ধাপ ৩: ডাল্টনের আংশিক চাপ সূত্র: গ্যাসমিশ্রণের মোট চাপ $P = P_1 + P_2 + \\dots$।',
    ],
    whenAndUnits: [
      'বাস্তবে কোনো গ্যাসই ($\\text{O}_2, \\text{N}_2, \\text{He}$) সম্পূর্ণ আদর্শ গ্যাস নয় — এটি কাল্পনিক মডেল।',
      'ব্রাউনীয় গতি হলো কলয়েড/ভাসমান কণার গতি, আদর্শ গ্যাসের স্বীকার্য নয়।',
    ],
    backgroundConcept:
      'পাত্রের দেয়ালে অসংখ্য গ্যাস অণুর অবিরাম স্থিতিস্থাপক সংঘর্ষে ভরবেগের পরিবর্তনের হারই গ্যাসের চাপ সৃষ্টি করে।\nএকক আয়তনে গতিশক্তি $E_k/V = \\frac{1}{2}\\rho c^2$ হওয়ায় $P = \\frac{1}{3}\\rho c^2 = \\frac{2}{3}(E_k/V)$।',
    solvedExamples: [
      {
        source: 'RU C 21-22',
        problem: 'গ্যাসের চাপ একক আয়তনের গতিশক্তির কত অংশ?',
        steps: [
          { label: 'সম্পর্ক', content: '$P = \\frac{1}{3}\\rho c^2 = \\frac{2}{3}\\left(\\frac{1}{2}\\rho c^2\\right)$' },
          { label: 'সিদ্ধান্ত', content: '$P = \\frac{2}{3} \\times \\frac{E_k}{V}$' },
        ],
        answer: '$\\frac{2}{3}$ অংশ',
      },
      {
        source: 'JU A 23-24',
        problem: 'স্থির তাপমাত্রায় নির্দিষ্ট ভরের গ্যাসের ক্ষেত্রে চাপ ও ঘনত্বের সম্পর্ক কোনটি?',
        steps: [
          { label: 'চাপ সমীকরণ', content: '$T$ স্থির $\\Rightarrow c^2$ স্থির $\\Rightarrow P \\propto \\rho$' },
          { label: 'অনুপাত', content: '$\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$' },
        ],
        answer: '$\\frac{P_1}{P_2} = \\frac{\\rho_1}{\\rho_2}$',
      },
    ],
    varsityTrap: 'চাপ $= \\frac{2}{3}$ (গতিশক্তি/আয়তন) এবং গতিশক্তি $= \\frac{3}{2}PV$ — ভগ্নাংশ $\\frac{2}{3}$ ও $\\frac{3}{2}$ উল্টে দিও না!',
  },
  {
    id: 13,
    chapterId: 'ch10-ideal-gas',
    title: 'গ্যাসের গতিশক্তি ও স্বাধীনতার মাত্রা (f, γ)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['CU A 25-26', 'JU 25-26', 'JU A 24-25', 'GST A 21-22'],
    solvingCards: [
      {
        id: 'g13-ke',
        label: 'রৈখিক ও মোট গতিশক্তি',
        latex: String.raw`\begin{gathered} E_{\text{রৈখিক}} = \frac{3}{2}nRT,\quad E_{1\text{ অণু}} = \frac{3}{2}kT \\ E_{\text{মোট}} = \frac{f}{2}nRT = \frac{f}{2}kT\;(\text{১ অণু}) \end{gathered}`,
        note: 'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি শুধু তাপমাত্রার (T) ওপর নির্ভরশীল',
      },
      {
        id: 'g13-dof',
        label: 'স্বাধীনতার মাত্রা (f) ও γ সম্পর্ক',
        latex: String.raw`\begin{gathered} \gamma = 1 + \frac{2}{f} \\ \text{এক}: f=3\,(\gamma=1.67),\; \text{দ্বি}: f=5\,(1.40),\; \text{বহু}: f=6\,(1.33) \end{gathered}`,
        note: 'প্রতিটি স্বাধীনতার মাত্রায় শক্তি $\\frac{1}{2}kT$ (সমবিভাজন নীতি)',
      },
    ],
    speedShortcut: '$E_k \\propto T$ (চাপ/আয়তন নিরপেক্ষ); $f$: এক-পরমাণু $3\\,(1.67)$, দ্বি $5\\,(1.40)$, ত্রি/বহু $6\\,(1.33)$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: গতিশক্তি দ্বিগুণ করতে পরম তাপমাত্রা $T_2 = 2T_1$ করতে হবে ($29^\\circ\\text{C}=302\\text{ K} \\to 604\\text{ K}$)।',
      'ধাপ ২: $27^\\circ\\text{C}$ ($300\\text{ K}$)-এ $1\\text{ mol}$ গ্যাসের রৈখিক গতিশক্তি $= \\frac{3}{2}(8.314)(300) \\approx 3741\\text{ J}$ মুখস্থ রাখো।',
      'ধাপ ৩: $27^\\circ\\text{C}$-এ একটি অণুর গড় গতিশক্তি $= \\frac{3}{2}(1.38\\times 10^{-23})(300) = 6.21\\times 10^{-21}\\text{ J}$।',
    ],
    whenAndUnits: [
      'সমান তাপমাত্রায় ভিন্ন ভিন্ন আদর্শ গ্যাসের ($\\text{H}_2, \\text{O}_2, \\text{He}$) প্রতি অণু বা প্রতি মোল রৈখিক গতিশক্তি সমান।',
      'দ্বি-পরমাণুক গ্যাসের ($\\text{N}_2, \\text{O}_2, \\text{H}_2$) মোট শক্তি $\\frac{5}{2}nRT$, কিন্তু রৈখিক গতিশক্তি চাইলে $\\frac{3}{2}nRT$।',
    ],
    backgroundConcept:
      'শক্তির সমবিভাজন নীতি অনুযায়ী প্রতিটি স্বাধীনতার মাত্রায় অণুপ্রতি গড় শক্তি $\\frac{1}{2}kT$।\nতাই $f$ মাত্রার গ্যাসের মোট গতিশক্তি $\\frac{f}{2}kT$ (প্রতি অণু) বা $\\frac{f}{2}nRT$ ($n$ মোল)।',
    referenceTable: {
      title: 'গ্যাসের ধরন অনুযায়ী f, মোট শক্তি ও γ',
      headers: ['গ্যাসের ধরন', 'উদাহরণ', 'f', '১ অণুর শক্তি', 'γ = Cp/Cv'],
      rows: [
        { cells: ['এক-পরমাণুক', 'He, Ne, Ar', '3', '3/2 kT', '1.67'] },
        { cells: ['দ্বি-পরমাণুক', 'H₂, N₂, O₂', '5', '5/2 kT', '1.40'] },
        { cells: ['ত্রি/বহু-পরমাণুক', 'CO₂, H₂O, CH₄', '6', '3 kT', '1.33'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: '$27^\\circ\\text{C}$ তাপমাত্রায় $14\\text{ g}$ নাইট্রোজেনের ($\\text{N}_2$) মোট গতিশক্তি কত?',
        steps: [
          { label: 'দ্বি-পরমাণুক f = 5', content: '$n = \\frac{14}{28} = 0.5\\text{ mol},\\; E = \\frac{5}{2}nRT$' },
          { label: 'মান', content: '$E = \\frac{5}{2}\\times 0.5\\,RT = 1.25\\,RT$' },
        ],
        answer: '$1.25\\,RT$',
      },
      {
        source: 'JU A 24-25',
        problem: '$29^\\circ\\text{C}$ তাপমাত্রায় $\\text{N}_2$-এর গতিশক্তি $E_1$। কোন তাপমাত্রায় গতিশক্তি দ্বিগুণ হবে?',
        steps: [
          { label: 'E ∝ T', content: '$T_1 = 29+273 = 302\\text{ K}$' },
          { label: 'দ্বিগুণ', content: '$T_2 = 2T_1 = 604\\text{ K}$' },
        ],
        answer: '$604\\text{ K}$',
      },
    ],
    varsityTrap: 'রৈখিক গতিশক্তি চাইলে সব গ্যাসের জন্যই $\\frac{3}{2}nRT$, কিন্তু দ্বি-পরমাণুকের মোট শক্তি চাইলে $\\frac{5}{2}nRT$ — অপশন দেখে মিলিয়ে নাও।',
  },
  {
    id: 14,
    chapterId: 'ch10-ideal-gas',
    title: 'মূল গড় বর্গবেগ (RMS), গড় বেগ ও সম্ভাব্যতম বেগ',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['JnU A 25-26', 'GST A 24-25', 'JU A 24-25', 'GST A 23-24'],
    solvingCards: [
      {
        id: 'g14-rms',
        label: 'মূল গড় বর্গবেগ (RMS Velocity)',
        latex: String.raw`\begin{gathered} c_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3P}{\rho}} = \sqrt{\frac{c_1^2+\dots+c_n^2}{n}} \\ c_{\text{rms}} \propto \sqrt{\frac{T}{M}} \end{gathered}`,
        note: 'SI সূত্রে $M$ সর্বদা $\\text{kg/mol}$-এ ($\\times 10^{-3}$) বসাতে হবে',
      },
      {
        id: 'g14-three',
        label: 'তিন বেগের তুলনা (Order)',
        latex: String.raw`\begin{gathered} c_{\text{rms}} = \sqrt{\tfrac{3RT}{M}} > c_{\text{avg}} = \sqrt{\tfrac{8RT}{\pi M}} > c_{\text{mp}} = \sqrt{\tfrac{2RT}{M}} \\ c_{\text{rms}} : c_{\text{avg}} : c_{\text{mp}} = 1.73 : 1.60 : 1.41 \end{gathered}`,
        note: 'সবচেয়ে বড় RMS ($\\sqrt{3}$), সবচেয়ে ছোট সম্ভাব্যতম ($\\sqrt{2}$)',
      },
    ],
    speedShortcut: '$c_{\\text{rms}}$ $k$ গুণ করতে $T$ করতে হবে $k^2$ গুণ; একই $c_{\\text{rms}}$-এ $\\frac{T_1}{M_1}=\\frac{T_2}{M_2}$; $\\text{H}_2:\\text{O}_2 = 4:1$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: বেগ দ্বিগুণ $\\Rightarrow T$ চারগুণ ($300\\text{ K}\\to 1200\\text{ K}=927^\\circ\\text{C}$; $273\\text{ K}\\to 1092\\text{ K}$)।',
      'ধাপ ২: একই তাপমাত্রায় $c_{\\text{rms}} \\propto \\frac{1}{\\sqrt{M}}$ — হালকা গ্যাসের ($\\text{H}_2$) বেগ সবচেয়ে বেশি।',
      'ধাপ ৩: একই $c_{\\text{rms}}$ হলে $\\frac{T_1}{M_1} = \\frac{T_2}{M_2}$ — যেমন $\\text{O}_2$ ($M=32$) বনাম $\\text{H}_2$ ($M=2$) এ $T_{\\text{O}_2} = 16\\,T_{\\text{H}_2}$।',
    ],
    whenAndUnits: [
      'স্থির আয়তনে $P \\propto T$ হওয়ায় $c_{\\text{rms}} \\propto \\sqrt{P}$ (চাপ $9$ গুণ বৃদ্ধি পেলে নতুন চাপ $10P \\Rightarrow c=\\sqrt{10}u$)।',
      'মোলার ভর SI এককে: $\\text{O}_2 = 32\\times 10^{-3}\\text{ kg/mol}$, $\\text{H}_2 = 2\\times 10^{-3}\\text{ kg/mol}$।',
    ],
    backgroundConcept:
      'অণুগুলোর বেগের বর্গের গড়ের বর্গমূলই $c_{\\text{rms}}$; $P=\\frac{1}{3}\\rho c^2$ ও $PM=\\rho RT$ থেকে $c_{\\text{rms}}=\\sqrt{3RT/M}$ আসে।\nসর্বাধিক সংখ্যক অণু যে বেগে চলে তা সম্ভাব্যতম বেগ $\\alpha=\\sqrt{2RT/M}$।',
    solvedExamples: [
      {
        source: 'GST A 24-25',
        problem: '$27^\\circ\\text{C}$ তাপমাত্রার গ্যাসকে কত তাপমাত্রায় নিলে মূল গড় বর্গবেগ দ্বিগুণ হবে?',
        steps: [
          { label: 'বর্গ সম্পর্ক', content: '$T_2 = 2^2 T_1 = 4\\times 300 = 1200\\text{ K}$' },
          { label: 'সেলসিয়াস', content: '$1200 - 273 = 927^\\circ\\text{C}$' },
        ],
        answer: '$927^\\circ\\text{C}$',
      },
      {
        source: 'GST A 23-24',
        problem: 'কত তাপমাত্রায় $\\text{O}_2$ অণুর RMS বেগ $-100^\\circ\\text{C}$ তাপমাত্রায় $\\text{H}_2$ অণুর RMS বেগের সমান হবে?',
        steps: [
          { label: 'অনুপাত', content: '$\\frac{T_{\\text{O}_2}}{32} = \\frac{-100+273}{2} = \\frac{173}{2}$' },
          { label: 'সমাধান', content: '$T_{\\text{O}_2} = 16 \\times 173 = 2768\\text{ K}$' },
        ],
        answer: '$2768\\text{ K}$',
      },
    ],
    varsityTrap: 'চাপ “৯ গুণ হলো” ($P_2=9P_1 \\to 3u$) বনাম চাপ “৯ গুণ বৃদ্ধি পেল” ($P_2=P_1+9P_1=10P_1 \\to \\sqrt{10}u$) — শব্দ খেয়াল করো!',
  },
  {
    id: 15,
    chapterId: 'ch10-ideal-gas',
    title: 'গড় মুক্তপথ ও সম্পৃক্ত–অসম্পৃক্ত বাষ্পচাপ',
    tier: 'low',
    varsityTags: ['JU', 'RU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'JU A 24-25', 'RU C 22-23', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'g15-mfp',
        label: 'গড় মুক্তপথ (Mean Free Path)',
        latex: String.raw`\begin{gathered} \lambda = \frac{1}{\sqrt{2}\pi d^2 n} \quad(\text{ম্যাক্সওয়েল}) \\ \lambda \propto \frac{1}{\rho},\quad \lambda \propto \frac{T}{P} \end{gathered}`,
        note: 'ঘনত্ব বা চাপ বাড়লে গড় মুক্তপথ কমে',
      },
      {
        id: 'g15-vapor',
        label: 'সম্পৃক্ত বনাম অসম্পৃক্ত বাষ্প',
        latex: String.raw`\begin{gathered} \text{সম্পৃক্ত: বয়েল-চার্লস মানে না (শুধু } T\text{-নির্ভর)} \\ \text{অসম্পৃক্ত: বয়েল ও চার্লস মানে} \end{gathered}`,
        note: 'তাপমাত্রা কমালে বা চাপ বাড়ালে অসম্পৃক্ত বাষ্প সম্পৃক্ত হয়',
      },
    ],
    speedShortcut: 'গড় মুক্তপথ $\\lambda \\propto \\frac{1}{\\rho}$; অসম্পৃক্ত বাষ্প বয়েল–চার্লস মানে, কিন্তু সম্পৃক্ত বাষ্প মানে না।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: গড় মুক্তপথের ৩ সমীকরণ: ক্লসিয়াস $\\frac{1}{\\pi d^2 n}$, বোল্টজম্যান $\\frac{3}{4\\pi d^2 n}$, ম্যাক্সওয়েল $\\frac{1}{\\sqrt{2}\\pi d^2 n}$।',
      'ধাপ ২: STP-তে হাইড্রোজেন অণুর গড় মুক্তপথ প্রায় $10^{-7}\\text{ m}$।',
      'ধাপ ৩: $0^\\circ\\text{C}$-এ পানির সম্পৃক্ত বাষ্পচাপ $4.6\\text{ mmHg}$, তাই পারিপার্শ্বিক চাপ $\\le 4\\text{ mmHg}$ হলে $0^\\circ\\text{C}$-এও পানি বাষ্পীভূত হয়।',
    ],
    whenAndUnits: [
      'গড় মুক্তপথের একক দৈর্ঘ্যের একক ($\\text{m}$ বা $\\text{cm}$); $n$ হলো একক আয়তনে অণুর সংখ্যা ($\\text{m}^{-3}$)।',
      'তাপমাত্রা বাড়লে অসম্পৃক্ত বাষ্প আরও অসম্পৃক্ত হয় — সম্পৃক্ত করতে তাপমাত্রা কমাতে হয়।',
    ],
    backgroundConcept:
      'পরপর দুটি সংঘর্ষের মধ্যবর্তী গড় দূরত্বই গড় মুক্তপথ $\\lambda$; একক আয়তনে অণু যত বেশি ($\\rho$ বেশি), সংঘর্ষ তত দ্রুত হয় ও $\\lambda$ কমে।\nসম্পৃক্ত বাষ্পচাপ আয়তনের ওপর নির্ভর করে না, কেবল তাপমাত্রার ওপর নির্ভর করে।',
    solvedExamples: [
      {
        source: 'GST A 22-23',
        problem: 'গ্যাসের অণুর গড় মুক্তপথ ($\\lambda$) ও ঘনত্ব ($\\rho$)-এর মধ্যে সম্পর্ক কোনটি?',
        steps: [
          { label: 'সম্পর্ক', content: '$\\rho = mn \\Rightarrow \\lambda = \\frac{m}{\\sqrt{2}\\pi d^2 \\rho}$' },
          { label: 'অনুপাত', content: '$\\lambda \\propto \\frac{1}{\\rho}$' },
        ],
        answer: '$\\lambda \\propto \\frac{1}{\\rho}$',
      },
      {
        source: 'RU C 22-23',
        problem: 'অসম্পৃক্ত বাষ্পের ক্ষেত্রে কোনটি সঠিক নয়?',
        steps: [
          { label: 'যাচাই', content: 'তাপমাত্রা বাড়ালে বাষ্প ধারণক্ষমতা বাড়ে, ফলে বাষ্প আরও অসম্পৃক্ত হয়।' },
          { label: 'সিদ্ধান্ত', content: '“তাপমাত্রা বৃদ্ধি করে অসম্পৃক্ত বাষ্পকে সম্পৃক্ত করা যায়” — মিথ্যা।' },
        ],
        answer: 'তাপমাত্রা বৃদ্ধি করে সম্পৃক্ত করা যায় (মিথ্যা)',
      },
    ],
    varsityTrap: 'সম্পৃক্ত বাষ্পের ওপর চাপ বাড়ালে বাষ্পচাপ বাড়ে না — বরং অতিরিক্ত বাষ্প ঘনীভূত হয়ে তরলে পরিণত হয়।',
  },
  {
    id: 16,
    chapterId: 'ch10-ideal-gas',
    title: 'আপেক্ষিক আর্দ্রতা, শিশিরাঙ্ক ও হাইগ্রোমিটার পূর্বাভাস',
    tier: 'medium',
    varsityTags: ['JnU', 'JU', 'RU', 'GST'],
    examTags: ['JnU A 24-25', 'RU C 23-24', 'GST A 21-22', 'JU A 19-20'],
    solvingCards: [
      {
        id: 'g16-rh',
        label: 'আপেক্ষিক আর্দ্রতা (Relative Humidity)',
        latex: String.raw`\begin{gathered} R = \frac{f}{F} \times 100\% \\ f = \text{শিশিরাঙ্কে চাপ},\quad F = \text{বায়ু-তাপমাত্রায় চাপ} \end{gathered}`,
        note: 'আপেক্ষিক আর্দ্রতা এককবিহীন (%), পরম আর্দ্রতা $\\text{kg m}^{-3}$',
      },
      {
        id: 'g16-hygro',
        label: 'সিক্ত–শুষ্ক বাল্ব হাইগ্রোমিটার পূর্বাভাস',
        latex: String.raw`\begin{gathered} \Delta\theta\text{ বেশি} \to \text{শুষ্ক (}R\downarrow\text{)},\quad \Delta\theta\text{ কম} \to \text{আর্দ্র (}R\uparrow\text{)} \\ \Delta\theta\text{ হঠাৎ কম} \to \text{ঝড়},\quad \Delta\theta\text{ ধীরে কম} \to \text{বৃষ্টি} \end{gathered}`,
        note: 'পার্থক্য শূন্য হলে বায়ু সম্পৃক্ত ($R=100\\%$)',
      },
    ],
    speedShortcut: '$R=\\frac{f}{F}\\times 100\\%$ (ছোট উপরে, বড় নিচে); $\\Delta\\theta$ বেশি $\\to$ শুষ্ক, হঠাৎ কম $\\to$ ঝড়, ধীরে কম $\\to$ বৃষ্টি।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $R$ বের করতে ছোট বাষ্পচাপ $f$ (শিশিরাঙ্কের) উপরে এবং বড় বাষ্পচাপ $F$ (বায়ুর তাপমাত্রার) নিচে বসাও।',
      'ধাপ ২: বায়ুর আপেক্ষিক আর্দ্রতা কমলে বাষ্পায়ন দ্রুত হয় (শীতকালে কাপড় দ্রুত শুকায়)।',
      'ধাপ ৩: পর্বতের চূড়ায় বায়ুচাপ কম, তাই পানির স্ফুটনাঙ্ক $100^\\circ\\text{C}$-এর নিচে নামে ও রান্না দেরি হয়।',
    ],
    whenAndUnits: [
      'পরম আর্দ্রতা: একক আয়তনে জলীয় বাষ্পের ভর ($\\text{kg m}^{-3}$); আপেক্ষিক আর্দ্রতা: অনুপাত ($\\text{\\%}$)।',
      'আর্দ্রতা মাপার যন্ত্র: হাইগ্রোমিটার; বায়ুচাপ মাপার যন্ত্র: ব্যারোমিটার।',
    ],
    backgroundConcept:
      'শুষ্ক বায়ুতে সিক্ত বাল্বের পানি দ্রুত বাষ্পীভূত হয়ে বাল্বকে ঠান্ডা করে, ফলে দুই থার্মোমিটারের পাঠের পার্থক্য ($\\Delta\\theta$) বেশি হয়।\nআর্দ্র বায়ুতে বাষ্পায়ন ধীর হওয়ায় $\\Delta\\theta$ কমে যায়।',
    referenceTable: {
      title: 'সিক্ত ও শুষ্ক বাল্ব থার্মোমিটারের পাঠের পূর্বাভাস',
      headers: ['পাঠের পার্থক্য (Δθ)', 'আপেক্ষিক আর্দ্রতা', 'আবহাওয়ার পূর্বাভাস'],
      rows: [
        { cells: ['অধিক পার্থক্য', 'নিম্ন (কম)', 'শুষ্ক আবহাওয়া (দ্রুত বাষ্পায়ন)'] },
        { cells: ['কম পার্থক্য', 'উচ্চ (বেশি)', 'আর্দ্র আবহাওয়া'] },
        { cells: ['ধীরে ধীরে কমলে', 'বাড়ছে', 'বৃষ্টির সম্ভাবনা'] },
        { cells: ['হঠাৎ কমে গেলে', 'হঠাৎ বেশি', 'ঝড়ের সম্ভাবনা'] },
        { cells: ['পার্থক্য শূন্য (0)', '100%', 'বায়ু সম্পৃক্ত (শিশিরাঙ্ক = বায়ু তাপমাত্রা)'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 21-22',
        problem: '$27^\\circ\\text{C}$-এ আপেক্ষিক আর্দ্রতা $70\\%$ এবং শিশিরাঙ্কে বাষ্পচাপ $14\\times 10^{-3}\\text{ mHg}$ হলে ঐ তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ কত?',
        steps: [
          { label: 'সূত্র', content: '$F = \\frac{f \\times 100}{R}$' },
          { label: 'মান', content: '$F = \\frac{14\\times 10^{-3}\\times 100}{70} = 20\\times 10^{-3}\\text{ mHg}$' },
        ],
        answer: '$20\\times 10^{-3}\\text{ mHg}$',
      },
      {
        source: 'RU C 23-24',
        problem: 'কোনো স্থানের বায়ুর প্রতি একক আয়তনে উপস্থিত জলীয় বাষ্পের ভরকে কী বলে?',
        steps: [
          { label: 'সংজ্ঞা', content: 'একক আয়তনে জলীয় বাষ্পের ভর $= \\text{পরম আর্দ্রতা}$ ($\\text{kg m}^{-3}$)।' },
        ],
        answer: 'পরম আর্দ্রতা',
      },
    ],
    varsityTrap: '“অধিক তাপমাত্রা পার্থক্য” মানে উচ্চ আর্দ্রতা নয় — বরং **নিম্ন আপেক্ষিক আর্দ্রতা** (শুষ্ক আবহাওয়া)!',
  },
];
