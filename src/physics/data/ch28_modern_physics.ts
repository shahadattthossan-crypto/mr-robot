import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

/**
 * Physics 2nd Paper — Chapter 8: আধুনিক পদার্থবিজ্ঞানের সূচনা (Modern Physics)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/physics/PHYSICS_INSTRUCTION.md & src/engine/DETAILS_DRAWER_INSTRUCTION.md.
 */
export const CH28_MODERN_PHYSICS_META: PhysicsChapterMeta = {
  id: 'p2-ch08-modern-physics',
  nameBn: 'আধুনিক পদার্থবিজ্ঞান',
  nameEn: 'Modern Physics',
  paperInfo: 'পদার্থবিজ্ঞান ২য় পত্র · অধ্যায় ৮',
  examHighlight: 'DU · JU · RU · CU · GST · JnU · প্রতি বছর ২–৪টি প্রশ্ন',
  typeCount: 7,
  shortDesc:
    'আপেক্ষিকতার স্বীকার্য, দৈর্ঘ্য-সময়-ভর (০.৬c–০.৮c হ্যাক), E=mc² বনাম গতিশক্তি, ফোটন ১২৪০০/λ, ডি-ব্রগলি, এক্স-রে ও কম্পটন, এবং আলোক তড়িৎ ক্রিয়া।',
};

export const CH28_MODERN_PHYSICS_TYPES: readonly PhysicsTypeItem[] = [
  // =========================================================================
  // TYPE 88: আপেক্ষিকতার স্বীকার্য, মাইকেলসন-মর্লি ও আপেক্ষিক বেগ
  // =========================================================================
  {
    id: 88,
    chapterId: 'p2-ch08-modern-physics',
    title: 'আপেক্ষিকতার স্বীকার্য, মাইকেলসন-মর্লি ও আপেক্ষিক বেগ',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['BUP FST 24-25', 'JU A 24-25', 'JU A 22-23', 'RU C 20-21'],
    solvingCards: [
      {
        id: 'mp88-postulates',
        label: 'আইনস্টাইনের ২ স্বীকার্য ও ধ্রুবক',
        latex: String.raw`{\scriptsize \begin{gathered} \text{১) জড় কাঠামোতে পদার্থের সূত্র একই} \\ \text{২) শূন্যস্থানে } c = 3\times 10^8\text{ m/s ধ্রুব} \\ \text{পরিবর্তনশীল: } m, L, t \;\;|\;\; \text{ধ্রুব: } c \end{gathered}}`,
        note: 'আপেক্ষিক তত্ত্বে $m,L,t$ বদলায়, কিন্তু $c$ অপরিবর্তিত!',
      },
      {
        id: 'mp88-vel',
        label: 'আপেক্ষিক বেগ ও ২ ফোটনের বেগ',
        latex: String.raw`{\scriptsize \begin{gathered} v_r = \frac{v_1 \pm v_2}{1 \pm \frac{v_1 v_2}{c^2}} \\ v_1 = v_2 = c \Rightarrow v_r = \frac{c+c}{1+1} = c \end{gathered}}`,
        note: 'বিপরীতমুখী ২ ফোটনের আপেক্ষিক বেগ $2c$ নয়—সর্বদা $c$!',
      },
      {
        id: 'mp88-mm',
        label: 'মাইকেলসন-মর্লি, লরেঞ্জ ও $\varepsilon_0\mu_0$',
        latex: String.raw`{\scriptsize \begin{gathered} c = \frac{1}{\sqrt{\varepsilon_0\mu_0}} \Rightarrow \varepsilon_0\mu_0 = \frac{1}{c^2} \\ 1\text{ ly} \approx 9.46\times 10^{15}\text{ m} \\ \text{ইথার নেই (মাইকেলসন-মর্লি)} \end{gathered}}`,
        note: 'দৈর্ঘ্য সংকোচন ও কাল দীর্ঘায়ন আসে লরেঞ্জ রূপান্তর থেকে',
      },
    ],
    speedShortcut:
      'আপেক্ষিক তত্ত্বে শুধু $c$ ধ্রুব; ২ ফোটনের আপেক্ষিক বেগ সর্বদা $c$; মাইকেলসন-মর্লি $\\Rightarrow$ ইথার নেই!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**কী বদলায় বনাম কী বদলায় না:** আপেক্ষিকতায় ভর ($m$), দৈর্ঘ্য ($L$) ও সময় ($t$) কাঠামোভেদে বদলায়, কিন্তু **শূন্যস্থানে আলোর বেগ ($c$)** এবং **তড়িৎ আধান ($q$)** সর্বদা অপরিবর্তিত!',
      '**বিপরীতমুখী ২ ফোটন ($2c$ বনাম $c$ ফাঁদ):** গ্যালিলিওর নিয়মে $c+c=2c$ মনে হলেও আইনস্টাইনের নিয়মে $v_r=\\frac{c+c}{1+c^2/c^2}=c$—কোনো কিছুর আপেক্ষিক বেগ কখনোই $c$-এর বেশি নয়!',
      '**মাইকেলসন-মর্লি পরীক্ষার ৩টি রেজাল্ট:** (১) মহাবিশ্বে ইথারের অস্তিত্ব নেই, (২) গ্যালিলিও রূপান্তর উচ্চ বেগে ভুল, (৩) ইন্টারফেরোমিটারে **ব্যতিচার নকশার অপসারণ** মাপা হয়।',
      '**লরেঞ্জ রূপান্তর বনাম গ্যালিলিও রূপান্তর:** $v \\ll c$ হলে গ্যালিলিও রূপান্তর চলে, কিন্তু দৈর্ঘ্য সংকোচন ($L$) ও কাল দীর্ঘায়ন ($t$) পাওয়া যায় **লরেঞ্জ রূপান্তর** থেকে।',
      '**$\\varepsilon_0\\mu_0$ ও আলোকবর্ষ:** $c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}}$ থেকে $\\varepsilon_0\\mu_0$-এর একক $= (\\text{velocity})^{-2}$; আর $1\\text{ আলোকবর্ষ} = 9.46\\times 10^{15}\\text{ m}$ (দূরত্বের একক, সময়ের নয়!)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১: ২ ফোটনের আপেক্ষিক বেগ চাইলে অঙ্ক না কষেই সরাসরি $c$ দাগাও (দিক বিপরীত হোক বা লম্ব)।',
      'ধাপ ২: "ইথার" বা "ব্যতিচার অপসারণ" দেখলেই মাইকেলসন-মর্লি; "সংকোচন/প্রসারণ কোথা থেকে" দেখলেই লরেঞ্জ রূপান্তর।',
      'ধাপ ৩: আলোকে আধুনিক পদার্থবিজ্ঞানে তরঙ্গ ও কণা উভয় ধর্মের সমন্বয় (দ্বৈত ধর্ম) হিসেবে ধরা হয়।',
    ],
    whenAndUnits: [
      'আপেক্ষিক বেগ সূত্র $v_r = \\frac{v_1+v_2}{1+v_1v_2/c^2}$ বিপরীতমুখী গতির জন্য; একই দিকে চললে দুই জায়গায় বিয়োগ ($-$)।',
      '$1\\text{ আলোকবর্ষ (ly)} = 3\\times 10^8 \\times 365\\times 86400 \\approx 9.46\\times 10^{15}\\text{ m}$ (দূরত্বের একক)।',
      '$\\varepsilon_0\\mu_0 = \\frac{1}{c^2} \\Rightarrow$ মাত্রা $[L^{-2}T^2]$ এবং একক $\\text{s}^2\\text{m}^{-2}$ বা $1/(\\text{velocity})^2$।',
    ],
    backgroundConcept:
      'মাইকেলসন-মর্লি পরীক্ষায় ইথারের অস্তিত্ব না পাওয়ায় আইনস্টাইন ১৯০৫ সালে প্রস্তাব করেন যে আলোর বেগ $c$ সকল জড় কাঠামোতে ধ্রুব।\nএই স্বীকার্য রক্ষা করতে গিয়েই লরেঞ্জ রূপান্তর থেকে স্থান-কালের আপেক্ষিকতা (দৈর্ঘ্য সংকোচন ও কাল দীর্ঘায়ন) জন্ম নেয়।',
    referenceTable: {
      title: 'আপেক্ষিকতার ভিত্তি ও পরীক্ষা — ১-নজরে কুইক চার্ট',
      headers: ['তত্ত্ব / পরীক্ষা', 'বিজ্ঞানী', 'মূল ফলাফল / ভার্সিটি পয়েন্ট'],
      rows: [
        { cells: ['ইথার বর্জন ও ব্যতিচার অপসারণ', 'মাইকেলসন-মর্লি', 'ইথার নেই; গ্যালিলিও রূপান্তর অসম্পূর্ণ'] },
        { cells: ['বিশেষ আপেক্ষিক তত্ত্ব (১৯০৫)', 'আলবার্ট আইনস্টাইন', 'সকল জড় কাঠামোতে $c$ ধ্রুব'] },
        { cells: ['দৈর্ঘ্য সংকোচন ও কাল দীর্ঘায়ন', 'লরেঞ্জ রূপান্তর', '$x\'=\\gamma(x-vt),\\; t\'=\\gamma(t-vx/c^2)$'] },
        { cells: ['আলোর প্রকৃতি (আধুনিক)', 'আইনস্টাইন / ডি-ব্রগলি', 'তরঙ্গ ও কণা (দ্বৈত ধর্ম)'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 16-17',
        problem: 'শূন্য মাধ্যমে দুটি ফোটন বিপরীত দিক থেকে $c$ বেগে ধাবমান হলে একটির সাপেক্ষে অপরটির বেগ কত?',
        steps: [
          { label: 'বেগ সংযোজন সূত্র', content: '$v_r = \\frac{v_1+v_2}{1+\\frac{v_1v_2}{c^2}} = \\frac{c+c}{1+\\frac{c\\cdot c}{c^2}} = \\frac{2c}{2} = c$' },
        ],
        answer: '$c$',
      },
      {
        source: 'DU A 14-15',
        problem: '$\\varepsilon_0\\mu_0$-এর একক নিচের কোনটির এককের সমান?',
        steps: [
          { label: 'আলোর বেগের সম্পর্ক', content: '$c = \\frac{1}{\\sqrt{\\varepsilon_0\\mu_0}} \\Rightarrow \\varepsilon_0\\mu_0 = \\frac{1}{c^2}$' },
          { label: 'একক', content: '$1/(\\text{velocity})^2$' },
        ],
        answer: '$1/\\text{velocity}^2$',
      },
    ],
    varsityTrap:
      'বিপরীতমুখী ২ ফোটনের বেগ $c+c=2c$ দাগানো এবং আলোকবর্ষকে সময়ের একক ভাবা—এই দুটিই সবচেয়ে বড় ফাঁদ!',
  },

  // =========================================================================
  // TYPE 89: দৈর্ঘ্য সংকোচন (L), কাল দীর্ঘায়ন (t) ও ভর বৃদ্ধি (m)
  // =========================================================================
  {
    id: 89,
    chapterId: 'p2-ch08-modern-physics',
    title: 'দৈর্ঘ্য সংকোচন ($L$), কাল দীর্ঘায়ন ($t$) ও ভর বৃদ্ধি ($m$)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['DU A 25-26', 'JU A 25-26', 'RU C 25-26', 'CU A 25-26', 'BUP FST 25-26'],
    solvingCards: [
      {
        id: 'mp89-gamma',
        label: 'মাস্টার গুণক $\\gamma$ ও ৩টি সূত্র',
        latex: String.raw`{\scriptsize \begin{gathered} \gamma = \frac{1}{\sqrt{1 - v^2/c^2}} \ge 1 \\ L = \frac{L_0}{\gamma}\;(\text{কমে}),\quad t = \gamma t_0\;(\text{বাড়ে}) \\ m = \gamma m_0\;(\text{বাড়ে}),\quad v=c \Rightarrow m=\infty \end{gathered}}`,
        note: 'শুধু দৈর্ঘ্য কমে ($\\div\\gamma$), সময় ও ভর বাড়ে ($\\times\\gamma$)!',
      },
      {
        id: 'mp89-magic',
        label: '৩-সেকেন্ডে $\\beta=v/c$ ম্যাজিক মান',
        latex: String.raw`{\scriptsize \begin{gathered} 0.6c \leftrightarrow \sqrt{1-\beta^2}=0.8 \;\;(\gamma=1.25) \\ 0.8c \leftrightarrow \sqrt{1-\beta^2}=0.6 \;\;(\gamma=5/3) \\ \tfrac{\sqrt{3}}{2}c\;(0.866c) \leftrightarrow \gamma=2 \;\;(\text{অর্ধেক/দ্বিগুণ}) \end{gathered}}`,
        note: '৯০% ভার্সিটি অঙ্ক $0.6c$, $0.8c$ বা $\\frac{\\sqrt{3}}{2}c$ দিয়েই আসে!',
      },
      {
        id: 'mp89-trap',
        label: 'প্রস্থ অপরিবর্তিত ও অতিক্রম সময়',
        latex: String.raw`{\scriptsize \begin{gathered} \text{গতির লম্ব দিকে (প্রস্থ): } W = W_0 \\ \text{রড অতিক্রম সময়: } t_{\text{pass}} = \frac{L}{v} \\ \gamma = n \Rightarrow v = c\frac{\sqrt{n^2-1}}{n} \end{gathered}}`,
        note: 'প্রস্থ বরাবর চললে দৈর্ঘ্য বদলায় না—লম্ব দিক সর্বদা স্থির!',
      },
    ],
    speedShortcut:
      '$0.6c\\leftrightarrow 0.8$, $0.8c\\leftrightarrow 0.6$, দ্বিগুণ/অর্ধেক $\\Rightarrow \\frac{\\sqrt{3}}{2}c$; দৈর্ঘ্য কমে, সময়-ভর বাড়ে, লম্ব দিক অপরিবর্তিত!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**কোনটা $t_0$ আর কোনটা $t$ (নভোচারীর বয়স কনফিউশন শেষ!):** রকেটের ভেতরের সময় হলো **নিজস্ব সময় $t_0$** (সবসময় **ছোট**!), আর পৃথিবীর ক্যালেন্ডার হলো **$t$** (সবসময় **বড়**!)। তাই নভোচারীর বর্তমান বয়স $= \\text{শুরুর বয়স} + t_0$, আর ফিরে আসার সাল $= \\text{শুরুর সাল} + t$!',
      '**দৈর্ঘ্য বনাম সময়-ভর (একটাই ফ্যাক্টর $\\sqrt{1-v^2/c^2}$):** মনে রাখার মন্ত্র—**দৈর্ঘ্য সঙ্কুচিত হয়** তাই $L = L_0\\sqrt{1-v^2/c^2}$ (গুণ করলে কমে!), আর **সময় ও ভর বাড়ে** তাই $t = \\frac{t_0}{\\sqrt{1-v^2/c^2}}$ ও $m = \\frac{m_0}{\\sqrt{1-v^2/c^2}}$ (ভাগ করলে বাড়ে!)।',
      '**রকেট কত গুণ হলে বেগ কত? (১-সেকেন্ড ফর্মুলা):** ভর/সময় $n$-গুণ বা দৈর্ঘ্য $\\frac{1}{n}$ হলে সরাসরি **$v = c\\frac{\\sqrt{n^2-1}}{n}$**! মুখস্থ রাখো: $n=2 \\Rightarrow \\frac{\\sqrt{3}}{2}c \\approx 2.6\\times 10^8$, $n=3 \\Rightarrow \\frac{2\\sqrt{2}}{3}c \\approx 2.83\\times 10^8$, $n=1.25 \\Rightarrow 0.6c = 1.8\\times 10^8$!',
      '**গতির লম্ব দিকে কোনো সংকোচন হয় না (সুপার ফাঁদ!):** রকেট দৈর্ঘ্য বরাবর $0.98c$ বেগে চললে **প্রস্থ একই থাকবে**; আবার স্কেল প্রস্থ বরাবর $0.95c$ বেগে চললে **দৈর্ঘ্য একই ($1\\text{ m}$) থাকবে**!',
      '**$v=c$ হলে ভর অসীম কেন?** $m=\\frac{m_0}{\\sqrt{1-c^2/c^2}}=\\frac{m_0}{0}=\\infty$; এ কারণেই সীমিত ভরবিশিষ্ট কোনো কণা আলোর বেগে চলতে পারে না (আর যেকোনো গতিশীল ইলেকট্রনের ভর $m_e > 9.11\\times 10^{-31}\\text{ kg}$)।',
      '**মিটার স্টিক অতিক্রম সময় ($t=L/v$):** পর্যবেক্ষকের কাঠামোতে আগে সংকুচিত দৈর্ঘ্য $L = L_0\\sqrt{1-v^2/c^2}$ বের করে তারপর $t = \\frac{L}{v}$ বসাও ($0.8c$-এ $L=0.6\\text{ m} \\Rightarrow t=2.5\\text{ ns}$)!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (৩-৪-৫ ত্রয়ী দেখো): $v=1.8\\times 10^8$ মানেই $0.6c \\Rightarrow \\sqrt{1-v^2/c^2}=0.8$; আর $v=2.4\\times 10^8$ মানেই $0.8c \\Rightarrow \\sqrt{1-v^2/c^2}=0.6$!',
      'ধাপ ২ ($n$-গুণ বেগ হ্যাক): $m=nm_0$ বা $L=L_0/n$ বা $t=nt_0$ দেখলেই $v=\\frac{\\sqrt{n^2-1}}{n}c$ বসিয়ে ৩ সেকেন্ডে উত্তর!',
      'ধাপ ৩ (দিক যাচাই): দৈর্ঘ্য বরাবর চললে প্রস্থ অপরিবর্তিত; প্রস্থ বরাবর চললে দৈর্ঘ্য অপরিবর্তিত—হিসাবই করতে হবে না!',
      'ধাপ ৪ ($0.99c$ স্পেশাল): $\\sqrt{1-0.99^2}=\\sqrt{0.0199}\\approx 0.141 \\Rightarrow \\gamma \\approx 7.09$, তাই $m_e \\approx 7.09\\times 9.1\\times 10^{-31} \\approx 6.45\\times 10^{-30}\\text{ kg}$!',
    ],
    whenAndUnits: [
      '$c = 3\\times 10^8\\text{ m s}^{-1}$; বেগ $\\text{ms}^{-1}$-এ চাইলে $0.6c = 1.8\\times 10^8$, $0.8c = 2.4\\times 10^8$, $\\frac{\\sqrt{3}}{2}c \\approx 2.6\\times 10^8$।',
      'নভোচারীর অঙ্কে "পৃথিবীতে অতিবাহিত সময়" $= t$ (বড়), আর "মহাশূন্যে/রকেটে অতিবাহিত সময়" $= t_0$ (ছোট)।',
      '$1\\text{ ns} = 10^{-9}\\text{ s}$; ইলেকট্রনের স্থির ভর $m_0 = 9.11\\times 10^{-31}\\text{ kg}$।',
    ],
    backgroundConcept:
      'উচ্চ বেগে চলমান বস্তুতে আলোর বেগ ধ্রুব রাখতে গিয়ে চলমান ঘড়ি ধীরে চলে ($t=\\gamma t_0$), গতির দিকে দৈর্ঘ্য ছোট হয় ($L=L_0/\\gamma$) এবং জড়তা বা ভর বাড়ে ($m=\\gamma m_0$)।\nগতির লম্ব অক্ষের স্থানাঙ্ক ($y\'=y, z\'=z$) লরেঞ্জ রূপান্তরে বদলায় না বলে প্রস্থ/উচ্চতা অপরিবর্তিত থাকে।',
    referenceTable: {
      title: 'ক্যালকুলেটর-ছাড়া $\\beta=v/c$ ও $\\gamma$ গোল্ডেন টেবিল',
      headers: ['বেগ ($v$)', '$\\sqrt{1-v^2/c^2}$', '$\\gamma$ (ভর/সময় গুণক)', 'দৈর্ঘ্য ($L/L_0$)'],
      rows: [
        { cells: ['$0.6c\\;(1.8\\times 10^8)$', '$0.8$', '$1.25\\;(\\frac{5}{4})$', '$80\\%\\;(0.8)$'] },
        { cells: ['$0.8c\\;(2.4\\times 10^8)$', '$0.6$', '$1.67\\;(\\frac{5}{3})$', '$60\\%\\;(0.6)$'] },
        { cells: ['$\\frac{\\sqrt{3}}{2}c\\;(2.6\\times 10^8)$', '$0.5$', '$2$ (দ্বিগুণ)', '$50\\%$ (অর্ধেক)'] },
        { cells: ['$\\frac{2\\sqrt{2}}{3}c\\;(2.83\\times 10^8)$', '$\\frac{1}{3}$', '$3$ (তিনগুণ)', '$\\frac{1}{3}$'] },
        { cells: ['$0.99c$', '$0.141$', '$7.09$', '$14.1\\%$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 25-26',
        problem: 'একটি মিটার স্টিক $0.8c$ গতিতে একজন পর্যবেক্ষককে অতিক্রম করে। অতিক্রম করতে স্টিকটির কত সময় লাগে?',
        steps: [
          { label: 'সংকুচিত দৈর্ঘ্য ($0.8c \\to 0.6$)', content: '$L = 1\\times 0.6 = 0.6\\text{ m}$' },
          { label: 'অতিক্রম সময়', content: '$t = \\frac{L}{v} = \\frac{0.6}{0.8\\times 3\\times 10^8} = \\frac{0.6}{2.4\\times 10^8} = 2.5\\times 10^{-9}\\text{ s} = 2.5\\text{ ns}$' },
        ],
        answer: '$2.5\\text{ ns}$',
      },
      {
        source: 'KhU A 25-26',
        problem: '$22$ বছর বয়সে একজন নভোচারী $1.8\\times 10^8\\text{ ms}^{-1}$ বেগে গিয়ে পৃথিবীর হিসাবে $25$ বছর পর ফিরলে তার বর্তমান বয়স কত?',
        steps: [
          { label: 'রকেটের নিজস্ব সময় $t_0$', content: '$v=0.6c \\Rightarrow \\sqrt{1-v^2/c^2}=0.8 \\Rightarrow t_0 = 25\\times 0.8 = 20\\text{ বছর}$' },
          { label: 'বর্তমান বয়স', content: '$22 + 20 = 42\\text{ বছর}$' },
        ],
        answer: '$42$ বছর',
      },
    ],
    varsityTrap:
      'নভোচারীর বয়স বের করতে পৃথিবীর সময় $t$ যোগ করা এবং প্রস্থ বরাবর চললেও দৈর্ঘ্য সংকোচন সূত্র বসানো—এই ২ ভুল কখনোই করবে না!',
  },

  // =========================================================================
  // TYPE 90: ভর-শক্তি সমীকরণ (E=mc²) ও আপেক্ষিক গতিশক্তি (Ek)
  // =========================================================================
  {
    id: 90,
    chapterId: 'p2-ch08-modern-physics',
    title: 'ভর-শক্তি সমীকরণ ($E=mc^2$) ও আপেক্ষিক গতিশক্তি ($E_k$)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['DU A 24-25', 'JU A 24-25', 'JU A 23-24', 'GST A 22-23', 'DU A 21-22'],
    solvingCards: [
      {
        id: 'mp90-emc2',
        label: 'ভর-শক্তি ও গোল্ডেন ধ্রুবক',
        latex: String.raw`{\scriptsize \begin{gathered} E = mc^2,\quad E_0 = m_0c^2 \\ 1\text{ kg} \leftrightarrow 9\times 10^{16}\text{ J} \\ m_ec^2 \approx 0.511\text{ MeV} = 8.19\times 10^{-14}\text{ J} \end{gathered}}`,
        note: '$1\\text{ a.m.u.} \\approx 931.5\\text{ MeV}$; $c^2 = 9\\times 10^{16}\\text{ m}^2/\\text{s}^2$',
      },
      {
        id: 'mp90-ke',
        label: 'মোট শক্তি $E$ বনাম গতিশক্তি $E_k$',
        latex: String.raw`{\scriptsize \begin{gathered} E = E_0 + E_k \Rightarrow E_k = (m - m_0)c^2 \\ E = nE_0 \Rightarrow \gamma = n \\ E_k = kE_0 \Rightarrow \gamma = k + 1 \;\;(m = (k+1)m_0) \end{gathered}}`,
        note: 'সবচেয়ে বড় ফাঁদ: $E_k = kE_0$ হলে $m=(k+1)m_0$, $km_0$ নয়!',
      },
      {
        id: 'mp90-rel',
        label: 'গতিশক্তি শতকরা, $\\Delta m$ ও ভরবেগ',
        latex: String.raw`{\scriptsize \begin{gathered} E_k = (\gamma - 1)m_0c^2,\quad \frac{\Delta m}{m_0} = \gamma - 1 \\ m = m_0 + \frac{E_k}{c^2} \\ E^2 = p^2c^2 + m_0^2c^4 \end{gathered}}`,
        note: '$v = c/\\sqrt{2} \\Rightarrow \\gamma=\\sqrt{2} \\Rightarrow E_k = 0.414m_0c^2$',
      },
    ],
    speedShortcut:
      '$E=nE_0\\Rightarrow m=nm_0$, কিন্তু $E_k=kE_0\\Rightarrow m=(k+1)m_0$; আর $m=m_0+\\frac{E_k}{c^2}$, $m_ec^2=0.511\\text{ MeV}$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**মোট শক্তি ($E=nE_0$) বনাম গতিশক্তি ($E_k=kE_0$) — #১ কনফিউশন!** মোট শক্তি স্থির শক্তির $3$ গুণ হলে $m = 3m_0$; কিন্তু **গতিশক্তি** স্থির শক্তির $3$ গুণ হলে $E = E_0 + 3E_0 = 4E_0 \\Rightarrow m = 4m_0$ (সবসময় **$+1$ যোগ** হবে!)।',
      '**গতিশক্তি মোট শক্তির শতকরা দেওয়া থাকলে ($E_k = 75\\% E$):** $E_k = 0.75E \\Rightarrow E_0 = E - E_k = 0.25E = \\frac{E}{4} \\Rightarrow \\gamma = 4 \\Rightarrow v = \\frac{\\sqrt{4^2-1}}{4}c = \\frac{\\sqrt{15}}{4}c$ (৫ সেকেন্ডেই উত্তর!)।',
      '**ইলেকট্রনের চলমান ভর $m = m_0 + \\frac{E_k}{c^2}$:** $E_k$ জুলে থাকলে সরাসরি $9\\times 10^{16}$ দিয়ে ভাগ করে $9.1\\times 10^{-31}$ যোগ করো; আর $\\text{MeV}$-এ থাকলে $m = \\left(1 + \\frac{E_k(\\text{MeV})}{0.511}\\right)m_0$ (যেমন $10\\text{ MeV} \\Rightarrow \\approx 20.57m_0$)!',
      '**মুখস্থ মান যা সেকেন্ড বাঁচায়:** $1\\text{ kg} = 9\\times 10^{16}\\text{ J}$, $1\\text{ g} = 9\\times 10^{13}\\text{ J}$, ইলেকট্রনের স্থির শক্তি $= 0.511\\text{ MeV} = 8.19\\times 10^{-14}\\text{ J}$, $1\\text{ a.m.u.} \\approx 931.5\\text{ MeV}$ ($10\\text{ amu} \\approx 9.34\\times 10^9\\text{ eV}$)।',
      '**বিদ্যুৎ শক্তি থেকে ভর ($\\text{kWh} / \\text{MWh}$):** $1\\text{ kWh} = 3.6\\times 10^6\\text{ J}$, $1\\text{ MWh} = 3.6\\times 10^9\\text{ J}$; জুলকে $9\\times 10^{16}$ দিয়ে ভাগ করলেই $\\Delta m$ (কেজি)!',
    ],
    shortcutBreakdown: [
      'ধাপ ১: প্রশ্নে "মোট শক্তি" না "গতিশক্তি" লেখা আছে—আগে তা চিহ্নিত করে $\\gamma = n$ নাকি $\\gamma = k+1$ ঠিক করো।',
      'ধাপ ২: $E=mc^2$-এ $c^2 = 9\\times 10^{16}$ সরাসরি বসাও—যেমন $5\\text{ g} \\Rightarrow 5\\times 10^{-3}\\times 9\\times 10^{16} = 4.5\\times 10^{14}\\text{ J}$।',
      'ধাপ ৩: $v=c/\\sqrt{2}$ হলে $\\sqrt{1-1/2}=1/\\sqrt{2} \\Rightarrow \\gamma=\\sqrt{2}=1.414 \\Rightarrow E_k=(\\sqrt{2}-1)m_0c^2=0.414m_0c^2$!',
      'ধাপ ৪: আংশিক ভর বৃদ্ধি $\\frac{m-m_0}{m_0} = \\gamma - 1$; ছোট বেগে ($v=0.3c$) $\\gamma - 1 \\approx \\frac{1}{2}\\beta^2 = \\frac{0.09}{2} = 0.045 \\approx 0.048$!',
    ],
    whenAndUnits: [
      '$1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$, $1\\text{ MeV} = 1.6\\times 10^{-13}\\text{ J}$ (কাজ বা শক্তির একক)।',
      'আপেক্ষিক গতিশক্তিতে কখনোই $\\frac{1}{2}mv^2$ বসাবে না—সর্বদা $E_k = (m-m_0)c^2 = (\\gamma-1)m_0c^2$!',
      'ভরের একক গ্রাম ($\\text{g}$) থাকলে আগে $10^{-3}\\text{ kg}$ করে তবেই $9\\times 10^{16}$ গুণ করবে।',
    ],
    backgroundConcept:
      'আইনস্টাইনের ভর-শক্তি সমতুল্যতা অনুসারে ভর ও শক্তি পরস্পর রূপান্তরযোগ্য: স্থির অবস্থায় শক্তি $E_0 = m_0c^2$ এবং গতিশীল মোট শক্তি $E = mc^2$।\nমোট শক্তি ও স্থির শক্তির পার্থক্যই আপেক্ষিক গতিশক্তি $E_k = (m - m_0)c^2$।',
    referenceTable: {
      title: 'ভর-শক্তি ও আপেক্ষিক গতিশক্তির তাৎক্ষণিক রূপান্তর',
      headers: ['শর্ত / ভর', 'সরাসরি ফলাফল', 'ক্যালকুলেটর-ছাড়া ট্রিক'],
      rows: [
        { cells: ['$1\\text{ kg}$ / $1\\text{ g}$ ভর', '$9\\times 10^{16}\\text{ J}$ / $9\\times 10^{13}\\text{ J}$', 'ভরের সাথে $9\\times 10^{16}$ গুণ'] },
        { cells: ['স্থির ইলেকট্রন ($m_e$)', '$0.511\\text{ MeV}$ ($8.19\\times 10^{-14}\\text{ J}$)', '$9.1\\times 9 = 81.9$'] },
        { cells: ['$E_k = kE_0$', '$m = (k+1)m_0$', 'স্থির ভর $+1$ যোগ করতে ভুলো না'] },
        { cells: ['$E_k = 75\\% E$', '$\\gamma = 4,\\; v = \\frac{\\sqrt{15}}{4}c$', '$E_0 = 25\\% E = E/4$'] },
        { cells: ['$v = c/\\sqrt{2}$', '$E_k = 0.414\\,m_0c^2$', '$\\gamma = \\sqrt{2} = 1.414$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 24-25',
        problem: 'একটি প্রোটনের গতিশক্তি এর মোট শক্তির $75\\%$। প্রোটনটির দ্রুতি কত?',
        steps: [
          { label: '$\\gamma$ নির্ণয়', content: '$E_k = 0.75E \\Rightarrow E_0 = 0.25E \\Rightarrow \\gamma = \\frac{E}{E_0} = 4$' },
          { label: 'বেগ হ্যাক', content: '$v = c\\frac{\\sqrt{4^2-1}}{4} = \\frac{\\sqrt{15}}{4}c$' },
        ],
        answer: '$\\frac{\\sqrt{15}}{4}c$',
      },
      {
        source: 'GST A 22-23',
        problem: '$9\\times 10^{-15}\\text{ J}$ গতিশক্তিসম্পন্ন একটি ইলেকট্রনের ভর কত $\\text{kg}$?',
        steps: [
          { label: 'অতিরিক্ত ভর $\\Delta m$', content: '$\\Delta m = \\frac{E_k}{c^2} = \\frac{9\\times 10^{-15}}{9\\times 10^{16}} = 1\\times 10^{-31}\\text{ kg}$' },
          { label: 'মোট ভর', content: '$m = 9.1\\times 10^{-31} + 1\\times 10^{-31} = 10.1\\times 10^{-31}\\text{ kg}$' },
        ],
        answer: '$10.1\\times 10^{-31}\\text{ kg}$',
      },
    ],
    varsityTrap:
      'গতিশক্তি $E_k = 2E_0$ দেখে অনেকে তাড়াহুড়োয় $m=2m_0$ দাগায়—কিন্তু $E=E_0+2E_0=3E_0$, তাই সঠিক উত্তর $m=3m_0$!',
  },

  // =========================================================================
  // TYPE 91: কোয়ান্টাম তত্ত্ব, ফোটনের শক্তি (E=hf) ও ভরবেগ (p=E/c)
  // =========================================================================
  {
    id: 91,
    chapterId: 'p2-ch08-modern-physics',
    title: 'কোয়ান্টাম তত্ত্ব, ফোটনের শক্তি ($E=hf$) ও ভরবেগ ($p=E/c$)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JnU A 25-26', 'DU A 24-25', 'RU C 24-25', 'JU A 24-25', 'RU C 23-24'],
    solvingCards: [
      {
        id: 'mp91-energy',
        label: 'ফোটনের শক্তি ও $12400$ মেগা-হ্যাক',
        latex: String.raw`{\scriptsize \begin{gathered} E = hf = \frac{hc}{\lambda},\quad h = 6.63\times 10^{-34}\text{ Js} \\ E(\text{eV}) \approx \frac{12400}{\lambda(\text{Å})} = \frac{1240}{\lambda(\text{nm})} \end{gathered}}`,
        note: '$\\text{Å}$ বা $\\text{nm}$ দেখলেই $12400/\\lambda$ বসিয়ে ৫ সেকেন্ডে $\\text{eV}$!',
      },
      {
        id: 'mp91-momentum',
        label: 'ফোটনের ভরবেগ ও নিশ্চল ভর',
        latex: String.raw`{\scriptsize \begin{gathered} m_0 = 0,\quad q = 0,\quad v = c \\ p = \frac{E}{c} = \frac{hf}{c} = \frac{h}{\lambda} \neq 0 \end{gathered}}`,
        note: 'ফোটনের স্থির ভর $0$, কিন্তু ভরবেগ $p = E/c$ কখনোই $0$ নয়!',
      },
      {
        id: 'mp91-spectrum',
        label: 'তীব্রতা, বর্ণালি ও $Z^2$ অনুপাত',
        latex: String.raw`{\scriptsize \begin{gathered} \text{তীব্রতা} \propto \text{ফোটন সংখ্যা}\; (E\text{ স্থির}) \\ E:\; \gamma > \text{X-ray} > \text{UV} > \text{নীল} > \text{লাল} > \text{রেডিও} \\ \text{ধাপান্তর } n_i\to n_f:\; \lambda \propto \frac{1}{Z^2} \end{gathered}}`,
        note: 'কম্পাঙ্ক বাড়লে শক্তি বাড়ে; তরঙ্গদৈর্ঘ্য ছোট হলে শক্তি বড়!',
      },
    ],
    speedShortcut:
      '$E(\\text{eV})=\\frac{12400}{\\lambda(\\text{Å})}=\\frac{1240}{\\lambda(\\text{nm})}$; $6630\\text{ Å}\\Rightarrow 3\\times 10^{-19}\\text{ J}$; ফোটনের $m_0=0$ কিন্তু $p=E/c\\neq 0$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**$12400$ ও $6.63$ কাটাকাটি সুপার হ্যাক:** $h=6.63\\times 10^{-34}$ ও $c=3\\times 10^8$, তাই $hc \\approx 1.99\\times 10^{-25}\\text{ Jm} \\approx 1240\\text{ eV}\\cdot\\text{nm} = 12400\\text{ eV}\\cdot\\text{Å}$! আর $\\lambda=6630\\text{ Å}$ বা $E=6.63\\text{ eV}$ দেখলেই $6.63$ সরাসরি কেটে যাবে!',
      '**ফোটনের স্থির ভর শূন্য বনাম ভরবেগ অশূন্য (সবচেয়ে কমন কনফিউশন):** ফোটনের নিশ্চল ভর $m_0=0$ ও চার্জ $q=0$ (তড়িৎ নিরপেক্ষ); কিন্তু গতিশীল অবস্থায় এর শক্তি $E=hf$ এবং ভরবেগ **$p = \\frac{E}{c} = \\frac{hf}{c} = \\frac{h}{\\lambda}$** অবশ্যই আছে!',
      '**তীব্রতা বনাম কম্পাঙ্ক:** আলোর **তীব্রতা** বাড়লে প্রতি সেকেন্ডে **ফোটনের সংখ্যা** বাড়ে (একটি ফোটনের শক্তি বদলায় না); কিন্তু **কম্পাঙ্ক** বাড়লে প্রতিটি ফোটনের শক্তি $E=hf$ বাড়ে।',
      '**বিজ্ঞানী নামকরণ:** কোয়ান্টাম তত্ত্ব আবিষ্কার করেন **ম্যাক্স প্ল্যাঙ্ক** (১৯০০); আলোক কোয়ান্টামের **ফোটন** নামকরণ করেন গিলবার্ট লুইস; আলোক তড়িৎ ব্যাখ্যা করেন **আইনস্টাইন**।',
      '**হাইড্রোজেনসদৃশ আয়ন ($n=2\\to 1$):** $\\frac{1}{\\lambda} \\propto Z^2 \\Rightarrow \\lambda \\propto \\frac{1}{Z^2}$, তাই $\\text{H}(1), \\text{He}^+(2), \\text{Li}^{2+}(3)$-এর মধ্যে **$Z$ সর্বোচ্চ ($\\text{Li}^{2+}$)** হলে তরঙ্গদৈর্ঘ্য ক্ষুদ্রতম!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ ($\\text{eV} \\leftrightarrow \\text{Å}/\\text{nm}$): $E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{Å})}$ — যেমন $5000\\text{ Å} \\Rightarrow \\frac{12400}{5000} = 2.48\\text{ eV}$!',
      'ধাপ ২ ($6.63$ ট্রিক): $E = 6.63\\text{ eV}$ হলে $f = \\frac{6.63\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}} = 1.6\\times 10^{15}\\text{ Hz}$—গুণই করতে হলো না!',
      'ধাপ ৩ (ভরবেগ): $E$ যদি $\\text{eV}$-এ থাকে, $p = \\frac{E(\\text{eV})\\times 1.6\\times 10^{-19}}{3\\times 10^8}$ — যেমন $6\\text{ eV} \\Rightarrow \\frac{6}{3}\\times 1.6\\times 10^{-27} = 3.2\\times 10^{-27}$!',
    ],
    whenAndUnits: [
      '$h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}$; $1\\text{ Å} = 10^{-10}\\text{ m}$, $1\\text{ nm} = 10^{-9}\\text{ m}$।',
      'ফোটনের গতিশীল তুল্য ভর $m = \\frac{hf}{c^2} = \\frac{E}{c^2}$, কিন্তু নিশ্চল ভর সর্বদা $m_0 = 0$।',
      'একই ধাপান্তরে $\\Delta E = E_2 - E_1 = hf$ (শক্তি $\\text{eV}$-এ থাকলে $1.6\\times 10^{-19}$ গুণ করে জুলে নাও)।',
    ],
    backgroundConcept:
      'ম্যাক্স প্ল্যাঙ্কের কোয়ান্টাম তত্ত্ব অনুযায়ী তড়িৎচৌম্বক বিকিরণ নিরবচ্ছিন্ন নয়, বরং $E=hf$ শক্তির ক্ষুদ্র প্যাকেট বা ফোটন আকারে নিঃসৃত ও শোষিত হয়।\nভরহীন ($m_0=0$) কণার জন্য আপেক্ষিক সম্পর্ক $E^2=p^2c^2+m_0^2c^4$ সরাসরি $p=E/c$ দেয়।',
    referenceTable: {
      title: 'ফোটন গণনার ৫টি সুপার শর্টকাট ফর্মুলা',
      headers: ['যা নির্ণয় করবে', 'সূত্র', 'ক্যালকুলেটর-ছাড়া শর্টকাট'],
      rows: [
        { cells: ['শক্তি ($\\text{eV}$) থেকে $\\lambda$ ($\\text{Å}$)', '$E = \\frac{hc}{\\lambda}$', '$E(\\text{eV}) = \\frac{12400}{\\lambda(\\text{Å})}$'] },
        { cells: ['শক্তি ($\\text{eV}$) থেকে $\\lambda$ ($\\text{nm}$)', '$E = \\frac{hc}{\\lambda}$', '$E(\\text{eV}) = \\frac{1240}{\\lambda(\\text{nm})}$'] },
        { cells: ['ফোটনের ভরবেগ ($p$)', '$p = \\frac{E}{c} = \\frac{hf}{c} = \\frac{h}{\\lambda}$', '$6\\text{ eV} \\Rightarrow 3.2\\times 10^{-27}\\text{ kg ms}^{-1}$'] },
        { cells: ['ফোটনের ধর্ম', '$m_0=0,\\; q=0,\\; v=c$', 'চার্জ নিরপেক্ষ, কিন্তু $p\\neq 0$'] },
        { cells: ['শক্তির ক্রম (বড় $\\to$ ছোট)', '$E \\propto f \\propto \\frac{1}{\\lambda}$', '$\\gamma > \\text{X} > \\text{UV} > \\text{নীল} > \\text{লাল} > \\text{রেডিও}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 23-24',
        problem: 'একটি ফোটনের শক্তি $6\\text{ eV}$ হলে এর ভরবেগ কত?',
        steps: [
          { label: 'সূত্র $p=E/c$', content: '$p = \\frac{6\\times 1.6\\times 10^{-19}}{3\\times 10^8} = 2\\times 1.6\\times 10^{-27} = 3.2\\times 10^{-27}\\text{ kg m/s}$' },
        ],
        answer: '$3.2\\times 10^{-27}\\text{ kg m/s}$',
      },
      {
        source: 'GST A 20-21',
        problem: '$6.63\\times 10^{-19}\\text{ J}$ শক্তিবিশিষ্ট ফোটনের তরঙ্গদৈর্ঘ্য কত $\\text{nm}$?',
        steps: [
          { label: '$6.63$ কাটাকাটি', content: '$\\lambda = \\frac{hc}{E} = \\frac{6.63\\times 10^{-34}\\times 3\\times 10^8}{6.63\\times 10^{-19}} = 3\\times 10^{-7}\\text{ m} = 300\\text{ nm}$' },
        ],
        answer: '$300\\text{ nm}$',
      },
    ],
    varsityTrap:
      'ফোটনের স্থির ভর $0$ দেখে "ফোটনের ভরবেগ শূন্য" দাগানো সবচেয়ে বড় ভুল—ফোটনের ভরবেগ $p=\\frac{hf}{c}=\\frac{h}{\\lambda}$ সর্বদা অশূন্য!',
  },

  // =========================================================================
  // TYPE 92: ডি-ব্রগলি তরঙ্গদৈর্ঘ্য (λ=h/p) ও হাইজেনবার্গ অনিশ্চয়তা
  // =========================================================================
  {
    id: 92,
    chapterId: 'p2-ch08-modern-physics',
    title: 'ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ($\\lambda=h/p$) ও হাইজেনবার্গ অনিশ্চয়তা',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['JU A 25-26', 'RU C 24-25', 'RU C 22-23', 'CU A 19-20', 'CU A 18-19'],
    solvingCards: [
      {
        id: 'mp92-debroglie',
        label: 'ডি-ব্রগলি ৪ রূপ ও ইলেকট্রন হ্যাক',
        latex: String.raw`{\scriptsize \begin{gathered} \lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mE_k}} = \frac{h}{\sqrt{2meV}} \\ \text{ইলেকট্রন: } \lambda(\text{Å}) \approx \frac{12.27}{\sqrt{V}} \end{gathered}}`,
        note: 'গতিশক্তি বা বিভব $n$-গুণ হলে $\\lambda$ কমে $\\frac{1}{\\sqrt{n}}$ গুণ!',
      },
      {
        id: 'mp92-compare',
        label: 'সমান $\\lambda$: ইলেকট্রন বনাম প্রোটন',
        latex: String.raw`{\scriptsize \begin{gathered} \lambda_e = \lambda_p \Rightarrow p_e = p_p \\ E_k = \frac{p^2}{2m} \propto \frac{1}{m} \Rightarrow E_{k,e} > E_{k,p} \\ v = \frac{p}{m} \propto \frac{1}{m} \Rightarrow v_e > v_p \end{gathered}}`,
        note: 'সমান $\\lambda$-এ ভরবেগ সমান, কিন্তু হালকা ইলেকট্রনের $E_k$ ও বেগ বেশি!',
      },
      {
        id: 'mp92-heisenberg',
        label: 'হাইজেনবার্গ অনিশ্চয়তা ও ত্বরিত বেগ',
        latex: String.raw`{\scriptsize \begin{gathered} \Delta x \cdot \Delta p \ge \frac{\hbar}{2} = \frac{h}{4\pi} \\ \Delta x \uparrow \;\Rightarrow\; \Delta p \downarrow \\ \tfrac{1}{2}mv^2 = eV \Rightarrow v = \sqrt{\frac{2eV}{m}} \end{gathered}}`,
        note: 'অবস্থান অনিশ্চয়তা বাড়লে ভরবেগ অনিশ্চয়তা অবশ্যই কমে!',
      },
    ],
    speedShortcut:
      '$\\lambda=\\frac{h}{p}=\\frac{h}{\\sqrt{2mE_k}}$; সমান $\\lambda\\Rightarrow p$ সমান, $E_k\\propto\\frac{1}{m}$ (ইলেকট্রন বেশি); $\\Delta x\\uparrow\\Rightarrow\\Delta p\\downarrow$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**সমান $\\lambda$ হলে ইলেকট্রন বনাম প্রোটন (ভার্সিটির ফেভারিট প্রশ্ন!):** $\\lambda = \\frac{h}{p}$ সমান মানেই দুটির **ভরবেগ $p$ হুবহু সমান**! কিন্তু $E_k = \\frac{p^2}{2m}$ হওয়ায় যার ভর কম সেই **ইলেকট্রনের গতিশক্তি ও বেগ অনেক বেশি** ($E_{k,e} > E_{k,p}$)!',
      '**গতিশক্তি $n$-গুণ হলে $\\lambda$ কত গুণ?** $\\lambda \\propto \\frac{1}{\\sqrt{E_k}}$ — তাই $E_k$ দ্বিগুণ ($2\\times$) হলে $\\lambda$ হয় $\\frac{1}{\\sqrt{2}}$ গুণ, আর $E_k$ চারগুণ ($4\\times$) হলে $\\lambda$ হয় অর্ধেক ($\\frac{1}{2}$)!',
      '**ডি-ব্রগলি বনাম হাইজেনবার্গ (গুলিয়ে ফেলো না!):** বস্তুকণার তরঙ্গ ধর্ম ও $\\lambda = h/p$ হলো **ডি-ব্রগলির মতবাদ**; আর একই সময়ে অবস্থান ও ভরবেগ সঠিকভাবে মাপা যায় না ($\\Delta x\\Delta p \\ge \\hbar/2$) হলো **হাইজেনবার্গের অনিশ্চয়তা নীতি**!',
      '**বিভব $V$-এ ত্বরিত কণার বেগ ও $e/m$:** $\\frac{1}{2}mv^2 = eV \\Rightarrow v = \\sqrt{\\frac{2eV}{m}}$ এবং $\\frac{e}{m} = \\frac{v^2}{2V}$ (ইলেকট্রনের চার্জ ঋণাত্মক হওয়ায় অনুপাতে মাইনাস চিহ্ন খেয়াল রেখো!)।',
      '**সমান গতিশক্তি ($E_k$) হলে কী হবে?** $\\lambda = \\frac{h}{\\sqrt{2mE_k}} \\propto \\frac{1}{\\sqrt{m}}$ — অর্থাৎ সমান $E_k$-তে হালকা ইলেকট্রনের তরঙ্গদৈর্ঘ্য প্রোটনের চেয়ে বড়!',
    ],
    shortcutBreakdown: [
      'ধাপ ১: সরাসরি $p$ দিলে $\\lambda = \\frac{h}{p}$ এবং $\\lambda$ দিলে $p = \\frac{h}{\\lambda}$ (যেমন $1.5\\times 10^{-12} \\Rightarrow \\frac{6.63}{1.5} = 4.42$)!',
      'ধাপ ২: $E_k$ বা $V$ কত গুণ বদলালো দেখেই বর্গমূল করে উল্টে দাও ($2\\times \\to 1/\\sqrt{2}$, $4\\times \\to 1/2$, $9\\times \\to 1/3$)।',
      'ধাপ ৩: "অবস্থান ও ভরবেগ একই সাথে সঠিকভাবে নির্ণয় করা যায় না" দেখলেই ১ সেকেন্ডে হাইজেনবার্গ নীতি দাগাও!',
    ],
    whenAndUnits: [
      'হ্রাসকৃত প্ল্যাঙ্ক ধ্রুবক $\\hbar = \\frac{h}{2\\pi}$; হাইজেনবার্গের সীমা $\\Delta x\\cdot\\Delta p \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}$।',
      'ভরবেগ $p$-এর একক $\\text{kg m s}^{-1}$; $\\lambda$ মিটারে পেতে $m$ ($\\text{kg}$) ও $v$ ($\\text{ms}^{-1}$) SI এককে রাখো।',
      '$6.63 / 1.66 \\approx 3.99 \\approx 4$ এবং $6.63 / 1.5 = 4.42$—ক্যালকুলেটর ছাড়া দ্রুত ভাগে দারুণ কাজে লাগে।',
    ],
    backgroundConcept:
      'ডি-ব্রগলি প্রস্তাব করেন আলোর মতো প্রতিটি গতিশীল বস্তুকণারও তরঙ্গদৈর্ঘ্য $\\lambda=h/mv$ আছে।\nকণার এই তরঙ্গ-প্রকৃতির ফলেই কোনো কণার অবস্থান যত নিখুঁত করা যায়, তার ভরবেগের অনিশ্চয়তা তত বাড়ে (হাইজেনবার্গ নীতি)।',
    referenceTable: {
      title: 'ইলেকট্রন বনাম প্রোটন তুলনা — জিরো-কনফিউশন চার্ট',
      headers: ['কোন রাশি সমান?', 'ভরবেগ ($p$)', 'গতিশক্তি ($E_k$)', 'তরঙ্গদৈর্ঘ্য ($\\lambda$)'],
      rows: [
        { cells: ['$\\lambda_e = \\lambda_p$', '$p_e = p_p$ (সমান)', '$E_{k,e} > E_{k,p}$', 'সমান'] },
        { cells: ['$E_{k,e} = E_{k,p}$', '$p_p > p_e$', 'সমান', '$\\lambda_e > \\lambda_p$'] },
        { cells: ['$v_e = v_p$', '$p_p > p_e$', '$E_{k,p} > E_{k,e}$', '$\\lambda_e > \\lambda_p$'] },
        { cells: ['ত্বরক বিভব $V$ সমান', '$p_p > p_e$', '$E_{k,e} = E_{k,p}$', '$\\lambda_e > \\lambda_p$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 22-23',
        problem: 'একটি প্রোটন ও একটি ইলেকট্রনের ডি-ব্রগলি তরঙ্গদৈর্ঘ্য সমান হলে কার গতিশক্তি বেশি?',
        steps: [
          { label: 'ভরবেগ সমান', content: '$\\lambda = \\frac{h}{p}$ সমান $\\Rightarrow p_e = p_p$' },
          { label: '$E_k \\propto 1/m$', content: '$E_k = \\frac{p^2}{2m}$; যেহেতু $m_e \\ll m_p$, তাই ইলেকট্রনের গতিশক্তি বেশি।' },
        ],
        answer: 'ইলেকট্রনের গতিশক্তি বেশি',
      },
      {
        source: 'CU A 18-19',
        problem: 'কোনো মুক্ত ইলেকট্রনের গতিশক্তি দ্বিগুণ হলে ডি-ব্রগলি তরঙ্গদৈর্ঘ্য কত গুণ পরিবর্তিত হয়?',
        steps: [
          { label: 'অনুপাত সূত্র', content: '$\\lambda \\propto \\frac{1}{\\sqrt{E_k}} \\Rightarrow \\frac{\\lambda\'}{\\lambda} = \\frac{1}{\\sqrt{2}}$' },
        ],
        answer: '$\\frac{1}{\\sqrt{2}}$',
      },
    ],
    varsityTrap:
      'সমান $\\lambda$-এ ভরবেগ সমান দেখে অনেকে "গতিশক্তিও সমান" দাগায়—মনে রাখো $E_k = \\frac{p^2}{2m}$, তাই হালকা ইলেকট্রনের গতিশক্তি অনেক বেশি!',
  },

  // =========================================================================
  // TYPE 93: এক্স-রে (X-ray) ও কম্পটন ক্রিয়া (Δλ)
  // =========================================================================
  {
    id: 93,
    chapterId: 'p2-ch08-modern-physics',
    title: 'এক্স-রে (X-ray) ও কম্পটন ক্রিয়া ($\\Delta\\lambda$)',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU A 25-26', 'GST A 25-26', 'KhU B 24-25', 'RU C 24-25', 'JU A 24-25'],
    solvingCards: [
      {
        id: 'mp93-xray',
        label: 'এক্স-রে ধর্ম ও ফোটন সংখ্যা',
        latex: String.raw`{\scriptsize \begin{gathered} \lambda_{\text{X}} \approx 10^{-10}\text{ m}\;(1\text{ Å}) < \lambda_{\text{আলো}} \\ q = 0 \Rightarrow E, B\text{ ক্ষেত্রে বিচ্যুত হয় না} \\ N = \frac{E_{\text{মোট}}}{E_{\text{ফোটন}}},\quad \text{একক: রন্টজেন} \end{gathered}}`,
        note: 'এক্স-রে তড়িৎচৌম্বক তরঙ্গ, চার্জহীন ও গ্যাসকে আয়নিত করে!',
      },
      {
        id: 'mp93-compton',
        label: 'কম্পটন সরণ ও তরঙ্গদৈর্ঘ্য ($\\lambda_c$)',
        latex: String.raw`{\scriptsize \begin{gathered} \Delta\lambda = \lambda' - \lambda = \frac{h}{m_0 c}(1 - \cos\theta) \\ \lambda_c = \frac{h}{m_0 c} \approx 0.0243\text{ Å} \\ \lambda_c \propto \frac{1}{m_0} \Rightarrow \frac{\lambda_e}{\lambda_n} = \frac{m_n}{m_e} \end{gathered}}`,
        note: 'সংঘর্ষে ফোটন শক্তি হারায় $\\Rightarrow$ তরঙ্গদৈর্ঘ্য সর্বদা বাড়ে!',
      },
      {
        id: 'mp93-rays',
        label: 'ভেদনক্ষমতা বনাম গতিশক্তি ($\\alpha, \\beta, \\gamma$)',
        latex: String.raw`{\scriptsize \begin{gathered} \text{ভেদনযোগ্যতা: } \gamma > \text{X-ray} > \beta > \alpha \\ \text{গতিশক্তি: } \alpha\text{-রশ্মি সর্বোচ্চ} \\ \text{আয়নন ক্ষমতা: } \alpha > \beta > \gamma \end{gathered}}`,
        note: 'সর্বোচ্চ ভেদন ক্ষমতা $\\gamma$-রশ্মি, কিন্তু সর্বোচ্চ গতিশক্তি $\\alpha$!',
      },
    ],
    speedShortcut:
      'এক্স-রে চার্জহীন ($\\lambda\\approx 10^{-10}\\text{ m}$, একক রন্টজেন); কম্পটনে $\\lambda$ বাড়ে ও $\\lambda_c=\\frac{h}{m_0c}\\propto\\frac{1}{m_0}$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**এক্স-রে-এর ৪টি অব্যর্থ ধর্ম:** (১) চার্জহীন তড়িৎচৌম্বক তরঙ্গ, তাই **তড়িৎ বা চৌম্বক ক্ষেত্রে মোটেই বিচ্যুত হয় না**; (২) শূন্যস্থানে বেগ $= c$; (৩) তরঙ্গদৈর্ঘ্য $\\approx 10^{-10}\\text{ m}$ (সাধারণ আলোর চেয়ে অনেক ছোট); (৪) গ্যাসকে আয়নিত করতে পারে এবং এক্সপোজারের একক **রন্টজেন**।',
      '**কম্পটন সংঘর্ষে $\\lambda$ বাড়ে না কমে?** ফোটন স্থির ইলেকট্রনকে ধাক্কা দিয়ে কিছু শক্তি দেয় $\\Rightarrow$ ফোটনের শক্তি $E$ কমে, কম্পাঙ্ক $f$ কমে, আর **$E=hc/\\lambda$ অনুযায়ী তরঙ্গদৈর্ঘ্য $\\lambda$ সর্বদা বৃদ্ধি পায়** ($\\lambda\' > \\lambda$)!',
      '**কম্পটন তরঙ্গদৈর্ঘ্যের ব্যস্তানুপাত ($\\lambda_c \\propto \\frac{1}{m_0}$):** $\\lambda_c = \\frac{h}{m_0 c}$ হওয়ায় $m_0\\lambda_c =$ ধ্রুবক! তাই নিউট্রনের ভর ইলেকট্রনের $\\frac{x}{y}$ গুণ হলে ইলেকট্রনের $\\lambda_c$ হবে নিউট্রনের $\\frac{x}{y}$ গুণ!',
      '**ভেদনযোগ্যতা বনাম গতিশক্তি (কমন ফাঁদ!):** চার্জহীন ও ক্ষুদ্রতম তরঙ্গদৈর্ঘ্য হওয়ায় **ভেদনযোগ্যতা সবচেয়ে বেশি $\\gamma$-রশ্মির**; কিন্তু ভারী হিলিয়াম নিউক্লিয়াস ($4\\text{–}8\\text{ MeV}$) হওয়ায় **গতিশক্তি সবচেয়ে বেশি $\\alpha$-রশ্মির**!',
      '**এক্স-রে ফোটন সংখ্যা ও ক্যাথোড নল:** মোট শোষিত শক্তি $E_T$ হলে ফোটন সংখ্যা $N = \\frac{E_T}{E_{\\text{photon}}}$; আর এক্স-রে নলে ত্বরিত ইলেকট্রনের গতিশক্তি $E_k = eV$ এবং ন্যূনতম তরঙ্গদৈর্ঘ্য $\\lambda_{\\min} = \\frac{hc}{eV}$।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (বিচ্যুতি প্রশ্ন): এক্স-রে বা গামা-রশ্মিকে তড়িৎ বা চৌম্বক ক্ষেত্রে চালালে উত্তর সর্বদা "কোনো দিকেই হেলে পড়বে না / বিচ্যুত হয় না"!',
      'ধাপ ২ (কম্পটন অনুপাত): $\\frac{\\lambda_{c1}}{\\lambda_{c2}} = \\frac{m_2}{m_1}$ — ভর অনুপাত উল্টে বসালেই ৩ সেকেন্ডে উত্তর!',
      'ধাপ ৩ (কম্পটন কোণ): $\\theta=0^\\circ \\Rightarrow \\Delta\\lambda=0$, $\\theta=90^\\circ \\Rightarrow \\Delta\\lambda=\\lambda_c$, $\\theta=180^\\circ \\Rightarrow \\Delta\\lambda=2\\lambda_c$ (সর্বোচ্চ)।',
    ],
    whenAndUnits: [
      'এক্স-রে এক্সপোজারের একক **রন্টজেন (Roentgen)**; তেজস্ক্রিয়তার একক **বেকেরেল (Bq)**—দুটো গুলিয়ে ফেলবে না!',
      'ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য $\\lambda_c = \\frac{h}{m_e c} \\approx 2.426\\times 10^{-12}\\text{ m} = 0.0243\\text{ Å}$।',
      'এক্স-রে তরঙ্গদৈর্ঘ্য পাল্লা $0.01\\text{ nm}$ থেকে $10\\text{ nm}$ (প্রায় $10^{-10}\\text{ m}$), সাধারণ দৃশ্যমান আলো $4000\\text{–}7000\\text{ Å}$।',
    ],
    backgroundConcept:
      'উচ্চ বিভবে ত্বরিত ইলেকট্রন ভারী ধাতব টার্গেটে আঘাত করলে হঠাৎ থেমে গিয়ে এক্স-রে ফোটন সৃষ্টি করে ($eV = hc/\\lambda_{\\min}$)।\nকম্পটন ক্রিয়ায় এক্স-রে ফোটন মুক্ত ইলেকট্রনের সাথে কণার মতো স্থিতিস্থাপক সংঘর্ষ করে শক্তি হারায়, যা আলোর কণা ধর্মের প্রত্যক্ষ প্রমাণ।',
    referenceTable: {
      title: 'এক্স-রে, কম্পটন ও তেজস্ক্রিয় রশ্মির তুলনা চার্ট',
      headers: ['বিষয় / রশ্মি', 'বৈশিষ্ট্য / সূত্র', 'ভার্সিটি কুইক উত্তর'],
      rows: [
        { cells: ['এক্স-রে (X-ray)', 'চার্জ $0$, $\\lambda\\approx 10^{-10}\\text{ m}$', '$E,B$ ক্ষেত্রে বিচ্যুত নয়; একক রন্টজেন'] },
        { cells: ['কম্পটন তরঙ্গদৈর্ঘ্য', '$\\lambda_c = \\frac{h}{m_0 c}$', '$\\lambda_c \\propto \\frac{1}{m_0}$; সংঘর্ষে $\\lambda$ বাড়ে'] },
        { cells: ['$\\gamma$-রশ্মি', 'চার্জ $0$, ক্ষুদ্রতম $\\lambda$', 'ভেদনযোগ্যতা সর্বোচ্চ'] },
        { cells: ['$\\alpha$-রশ্মি', '$^4_2\\text{He}^{2+}$, ভারী কণা', 'গতিশক্তি ও আয়নন ক্ষমতা সর্বোচ্চ'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 25-26',
        problem: 'নিউট্রনের ভর ইলেকট্রনের ভরের $\\frac{x}{y}$ গুণ। ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য নিউট্রনের কত গুণ?',
        steps: [
          { label: 'ব্যস্তানুপাত $\\lambda_c \\propto 1/m$', content: '$\\frac{\\lambda_e}{\\lambda_n} = \\frac{m_n}{m_e} = \\frac{x}{y}$' },
        ],
        answer: '$\\frac{x}{y}$',
      },
      {
        source: 'RU C 21-22',
        problem: 'এক্স-রে করার সময় $1.28\\times 10^{-3}\\text{ J}$ শক্তি শোষিত হলো। প্রতিটি ফোটন $40000\\text{ eV}$ হলে ফোটন সংখ্যা কত?',
        steps: [
          { label: '১ ফোটনের শক্তি (জুল)', content: '$E = 4\\times 10^4\\times 1.6\\times 10^{-19} = 6.4\\times 10^{-15}\\text{ J}$' },
          { label: 'ফোটন সংখ্যা', content: '$N = \\frac{1.28\\times 10^{-3}}{6.4\\times 10^{-15}} = 2\\times 10^{11}$ টি' },
        ],
        answer: '$2\\times 10^{11}$',
      },
    ],
    varsityTrap:
      'এক্স-রে গ্যাস আয়নিত করে বলেই চার্জযুক্ত ভেবে চৌম্বক ক্ষেত্রে বিচ্যুত দাগানো এবং কম্পটন সংঘর্ষে $\\lambda$ কমে দাগানো—দুটোই ভুল!',
  },

  // =========================================================================
  // TYPE 94: আলোক তড়িৎ ক্রিয়া (Photoelectric Effect) ও নিবৃত্তি বিভব
  // =========================================================================
  {
    id: 94,
    chapterId: 'p2-ch08-modern-physics',
    title: 'আলোক তড়িৎ ক্রিয়া ($E_k = hf - W_0$) ও নিবৃত্তি বিভব',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['KhU A 25-26', 'CU A 24-25', 'GST A 24-25', 'DU A 23-24', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'mp94-einstein',
        label: 'আইনস্টাইনের সমীকরণ ও নিবৃত্তি বিভব',
        latex: String.raw`{\scriptsize \begin{gathered} E_{k,\max} = hf - W_0 = \frac{hc}{\lambda} - W_0 \\ E_{k,\max} = \tfrac{1}{2}mv_{\max}^2 = eV_0 \\ W_0 = hf_0 = \frac{hc}{\lambda_0} \approx \frac{12400}{\lambda_0(\text{Å})}\text{ eV} \end{gathered}}`,
        note: 'কার্যাপেক্ষক $W_0$ হলো ধাতুর ন্যূনতম শক্তি (একক $\\text{J}$ বা $\\text{eV}$)',
      },
      {
        id: 'mp94-threshold',
        label: 'নিঃসরণের শর্ত ও বর্ণ-হ্যাক',
        latex: String.raw`{\scriptsize \begin{gathered} \text{নিঃসরণ হবে: } f \ge f_0 \iff \lambda \le \lambda_0 \\ \lambda:\; \text{UV} < \text{বেগুনি} < \text{নীল} < \text{সবুজ} < \text{হলুদ} < \text{লাল} \\ \text{ক্ষার ধাতু (Na, K, Cs): দৃশ্যমানেও } e^- \end{gathered}}`,
        note: 'সবুজে বের হলে নীল/বেগুনিতে অবশ্যই বের হবে, লালে নয়!',
      },
      {
        id: 'mp94-depend',
        label: 'নির্ভরশীলতা ($f$ বনাম তীব্রতা)',
        latex: String.raw`{\scriptsize \begin{gathered} v_{\max},\; E_{k,\max},\; V_0 \leftarrow f \text{ ও } W_0 \\ \text{ফটোপ্রবাহ } I \leftarrow \text{আলোর তীব্রতা} \\ \text{প্রমাণ করে: আলোর কণা ধর্ম ও } h \end{gathered}}`,
        note: 'তীব্রতা বাড়ালে শুধু $e^-$-এর সংখ্যা বাড়ে, সর্বোচ্চ বেগ নয়!',
      },
    ],
    speedShortcut:
      '$E_{k,\\max}=hf-W_0=eV_0=\\frac{1}{2}mv^2$; নিঃসরণ শর্ত $f\\ge f_0$ বা $\\lambda\\le\\lambda_0$; $v_{\\max}$ নির্ভর করে $f$ ও $W_0$-এর ওপর!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    mustKnowSummary: [
      '**তরঙ্গদৈর্ঘ্য উল্টো শর্ত ($\\lambda \\le \\lambda_0$) — #১ কনফিউশন!** ফটোইলেকট্রন বের হতে কম্পাঙ্ক হতে হবে সূচনের চেয়ে **বড় বা সমান ($f \\ge f_0$)**, কিন্তু তরঙ্গদৈর্ঘ্য হতে হবে সূচনের চেয়ে **ছোট বা সমান ($\\lambda \\le \\lambda_0$)**! তাই সবুজে বের হলে **নীল/বেগুনি/UV**-তে অবশ্যই বের হবে, লাল/কমলা/হলুদে নয়!',
      '**কম্পাঙ্ক বনাম তীব্রতা (কখনোই গোলাবে না!):** আলোর **তীব্রতা** কেবল নির্গত ইলেকট্রনের **সংখ্যা (ফটোপ্রবাহ)** বাড়ায়; কিন্তু ইলেকট্রনের **সর্বোচ্চ বেগ ($v_{\\max}$), সর্বোচ্চ গতিশক্তি ($E_{k,\\max}$) ও নিবৃত্তি বিভব ($V_0$)** নির্ভর করে কেবল **কম্পাঙ্ক ($f$) ও কার্যাপেক্ষক ($W_0$)**-এর ওপর!',
      '**ক্ষার ধাতু বনাম সাধারণ ধাতু:** $\\text{Li, Na, K, Rb, Cs}$ (ক্ষার ধাতু)-এর কার্যাপেক্ষক খুব কম বলে দৃশ্যমান আলোতেই ইলেকট্রন বের হয়; কিন্তু $\\text{Al, Zn, Cu}$-এ সাধারণ দৃশ্যমান আলোয় সহজে বের হয় না (UV লাগে)।',
      '**কণা ধর্ম বনাম তরঙ্গ ধর্ম:** ব্যতিচার, অপবর্তন ও সমবর্তন = **তরঙ্গ ধর্ম**; আর **আলোক তড়িৎ ক্রিয়া** (ও কম্পটন ক্রিয়া) = **কণা ধর্ম (ফোটন)**, যার ব্যাখ্যাকারী **আইনস্টাইন** (প্ল্যাঙ্ক নন!) এবং এই সূত্র দিয়ে **প্ল্যাঙ্কের ধ্রুবক $h$** নির্ণয় করা যায়।',
      '**নিবৃত্তি বিভব থেকে বেগ ($v_{\\max}$ হ্যাক):** $\\frac{1}{2}mv_{\\max}^2 = eV_0 \\Rightarrow v_{\\max} = \\sqrt{\\frac{2eV_0}{m}} \\approx 5.93\\times 10^5\\sqrt{V_0}\\text{ ms}^{-1}$! আর $V_0 = \\frac{mv_{\\max}^2}{2e}$ — যেমন $v=2\\times 10^6 \\Rightarrow V_0 = \\frac{9.1\\times 4}{3.2} = 11.375\\text{ V}$!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ ($W_0 \\leftrightarrow \\lambda_0$): $W_0(\\text{eV}) = \\frac{12400}{\\lambda_0(\\text{Å})}$ এবং $\\lambda_0(\\text{Å}) = \\frac{12400}{W_0(\\text{eV})}$ (যেমন $6000\\text{ Å} \\Rightarrow 2.07\\text{ eV}$, $6.31\\text{ eV} \\Rightarrow 1970\\text{ Å}$)!',
      'ধাপ ২ ($W_0 \\to f_0$): $W_0 = 6.63\\text{ eV}$ দেখলেই $f_0 = \\frac{6.63\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}} = 1.6\\times 10^{15} = 16\\times 10^{14}\\text{ Hz}$!',
      'ধাপ ৩ (নিঃসরণ চেক): $f_0$ ও $\\lambda$ দুটো দিলে আগে $\\lambda_0 = c/f_0$ বের করো; আপতিত $\\lambda > \\lambda_0$ হলেই ইলেকট্রন বের হবে না!',
      'ধাপ ৪ ($E_{k,\\max}$ জুলে): $hf = 6.63\\times 10^{-34}\\times f$ বের করে সরাসরি $W_0$ বিয়োগ দাও—একক ($\\text{J}$ না $\\text{eV}$) আগে মিলিয়ে নাও!',
    ],
    whenAndUnits: [
      'কার্যাপেক্ষক $W_0$-এর SI একক **জুল (J)**, পারমাণবিক একক **eV** ($1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$)।',
      'ধাতব পৃষ্ঠে অতিবেগুনি রশ্মি পড়লে নির্গত কণা সর্বদা **ইলেকট্রন (ফটোইলেকট্রন)**।',
      'নিবৃত্তি বিভব $V_0$ সর্বদা অ্যানোডে প্রযুক্ত **ঋণাত্মক বিভব**, যা দ্রুততম ইলেকট্রনকেও থামিয়ে দেয় ($eV_0 = E_{k,\\max}$)।',
    ],
    backgroundConcept:
      'একটি ফোটন তার সম্পূর্ণ শক্তি $hf$ একটি ইলেকট্রনকে দেয়—তার $W_0$ অংশ ধাতু ছাড়তে খরচ হয় এবং বাকি অংশ সর্বোচ্চ গতিশক্তি $E_{k,\\max}=hf-W_0$ রূপে থাকে।\nফোটন-ইলেকট্রন এক-থেকে-এক সংঘর্ষ বলেই তীব্রতা (ফোটন সংখ্যা) বাড়ালেও প্রতিটি ইলেকট্রনের সর্বোচ্চ বেগ বাড়ে না।',
    referenceTable: {
      title: 'আলোক তড়িৎ ক্রিয়া — চিরস্থায়ী কনফিউশন ব্রেকার চার্ট',
      headers: ['পরিবর্তন', 'ফটোপ্রবাহ ($I$)', 'সর্বোচ্চ বেগ / $E_{k,\\max}$ / $V_0$', 'মনে রাখার কারণ'],
      rows: [
        { cells: ['তীব্রতা বাড়ানো ($f$ স্থির)', 'বাড়ে ($I\\propto$ তীব্রতা)', 'অপরিবর্তিত', 'বেশি ফোটন = বেশি $e^-$, শক্তি এক'] },
        { cells: ['কম্পাঙ্ক $f$ বাড়ানো ($f>f_0$)', 'প্রায় অপরিবর্তিত', 'বাড়ে', '$E_{k,\\max}=hf-W_0$'] },
        { cells: ['তরঙ্গদৈর্ঘ্য $\\lambda$ কমানো', 'প্রায় অপরিবর্তিত', 'বাড়ে', 'ছোট $\\lambda$ = বড় শক্তি $hc/\\lambda$'] },
        { cells: ['কার্যাপেক্ষক $W_0$ বেশি ধাতু', 'কম বা শূন্য', 'কমে', 'বেশি শক্তি খরচ হয় বের হতে'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 22-23',
        problem: '$2\\times 10^{15}\\text{ Hz}$ কম্পাঙ্কের আলো $3.26\\times 10^{-19}\\text{ J}$ কার্যাপেক্ষকের ধাতুতে পড়লে $E_{k,\\max}$ কত?',
        steps: [
          { label: 'ফোটন শক্তি $hf$', content: '$hf = 6.63\\times 10^{-34}\\times 2\\times 10^{15} = 13.26\\times 10^{-19}\\text{ J}$' },
          { label: 'বিয়োগ', content: '$E_{k,\\max} = (13.26 - 3.26)\\times 10^{-19} = 10\\times 10^{-19} = 1\\times 10^{-18}\\text{ J}$' },
        ],
        answer: '$1\\times 10^{-18}\\text{ J}$',
      },
      {
        source: 'DU A 10-11',
        problem: 'কোনো ধাতুর সূচন তরঙ্গদৈর্ঘ্য $6000\\text{ Å}$ হলে ধাতুটির কার্যাপেক্ষক $\\text{eV}$ এককে কত?',
        steps: [
          { label: '$12400$ শর্টকাট', content: '$W_0 = \\frac{12400}{6000}\\text{ eV} = 2.067\\text{ eV} \\approx 2.07\\text{ eV}$' },
        ],
        answer: '$2.07\\text{ eV}$',
      },
    ],
    varsityTrap:
      'আলোক তড়িৎ ক্রিয়ার ব্যাখ্যাকারী হিসেবে ম্যাক্স প্ল্যাঙ্ক দাগানো (সঠিক: আইনস্টাইন!) এবং $v_{\\max}$ তীব্রতার ওপর নির্ভরশীল ভাবা—এই ২ ভুল সবচেয়ে বেশি হয়!',
  },
];
