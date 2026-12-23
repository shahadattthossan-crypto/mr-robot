import type { MathChapterMeta, MathTypeItem } from '../types';

/**
 * Higher Math 2nd Paper — Chapter 4: বহুপদী ও বহুপদী সমীকরণ (Polynomials & Polynomial Equations)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/math/MATH_INSTRUCTION.md & src/engine/DETAILS_DRAWER_INSTRUCTION.md:
 * 99% Formula, 5-10 sec Exam Shortcuts, Calculator-Free Fast Calculation & Zero-Confusion Guides.
 */
export const P2_CH04_POLYNOMIAL_META: MathChapterMeta = {
  id: 'p2-ch04-polynomial',
  nameBn: 'বহুপদী ও বহুপদী সমীকরণ',
  nameEn: 'Polynomials & Equations',
  paperInfo: '২য় পত্র · অধ্যায় ৪',
  examHighlight: '২–৪ প্রশ্ন · নিশ্চায়ক, বিশেষ মূল, অনুবন্ধী, ত্রিঘাত ভিয়েটা ও সর্বোচ্চ-সর্বনিম্ন মান',
  shortDesc:
    'নিশ্চায়ক ও পূর্ণবর্গ শর্ত, মূল-সহগ ও প্রতিসম রাশি, উল্টো-বিপরীত-n গুণ-বর্গ মূল, অনুবন্ধী ও রূপান্তরিত সমীকরণ, ত্রিঘাত ভিয়েটা ও AP/GP, সাধারণ মূল এবং দ্বিঘাত রাশির চরম মান',
  typeCount: 7,
};

export const P2_CH04_POLYNOMIAL_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 69: নিশ্চায়ক (D = b² - 4ac), মূলের প্রকৃতি ও পূর্ণবর্গ শর্ত
  // =========================================================================
  {
    id: 69,
    chapterId: 'p2-ch04-polynomial',
    title: 'নিশ্চায়ক ($D = b^2 - 4ac$), মূলের প্রকৃতি ও পূর্ণবর্গ শর্ত',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['CU A 25-26', 'GST A 24-25', 'JnU A 24-25', 'DU A 21-22', 'JU A 24-25'],
    solvingCards: [
      {
        id: 'm204-t69-f1',
        label: 'নিশ্চায়ক ও মূলের প্রকৃতি',
        latex:
          '{\\footnotesize \\begin{gathered} D = b^2 - 4ac \\\\ D > 0 \\text{: বাস্তব, অসমান} \\\\ D = 0 \\text{: বাস্তব, সমান} \\\\ D < 0 \\text{: জটিল} \\;\\vert\\; D \\ge 0 \\text{: বাস্তব} \\end{gathered}}',
        note: 'আগে $ax^2+bx+c=0$ সাজিয়ে তবেই $a,b,c$ ধরো!',
      },
      {
        id: 'm204-t69-f2',
        label: 'পূর্ণবর্গ রাশি ও মূলদ মূল',
        latex:
          '{\\footnotesize \\begin{gathered} ax^2+bx+c \\text{ পূর্ণবর্গ} \\iff D = 0 \\\\ D = k^2 > 0 \\; (a,b,c \\in \\mathbb{Q}) \\\\ \\implies \\text{বাস্তব, মূলদ ও অসমান} \\end{gathered}}',
        note: 'পূর্ণবর্গ মানেই $D=0$; $D$ পূর্ণবর্গ সংখ্যা হলে মূলদ!',
      },
      {
        id: 'm204-t69-f3',
        label: 'অসমতা শর্টকাট ($k$-এর সীমা)',
        latex:
          '{\\footnotesize \\begin{gathered} (k-\\alpha)(k-\\beta)<0 \\Rightarrow \\alpha<k<\\beta \\\\ (k-\\alpha)(k-\\beta)>0 \\Rightarrow k<\\alpha \\text{ বা } k>\\beta \\\\ \\tfrac{1}{x}+a-bx=0 \\xrightarrow{D=0} a^2+4b=0 \\end{gathered}}',
        note: '$<0$ মানে দুই মূলের ভেতরে, $>0$ মানে বাইরে!',
      },
    ],
    speedShortcut:
      'সমান বা পূর্ণবর্গ দেখলেই $b^2=4ac$; জটিল দেখলে $b^2<4ac$; বাস্তব দেখলে $D\\ge 0$ বসাও!',
    smartLabel: 'নিশ্চায়ক ও প্রকৃতি স্মার্ট',
    mustKnowSummary: [
      '**বাস্তব ($D \\ge 0$) বনাম বাস্তব ও অসমান ($D > 0$):** শুধু বাস্তব বললে সমান চিহ্নসহ $D \\ge 0$; কিন্তু বাস্তব ও অসমান বললে কঠোরভাবে $D > 0$ নিতে হবে।',
      '**দ্বিঘাত অসমতায় $k$-এর চিহ্ন উল্টানো:** $(k-1)(k-85) < 0$ হলে $1 < k < 85$ (ভেতরে), কিন্তু $(p+2)(p-6) > 0$ হলে $p < -2$ বা $p > 6$ (বাইরে) — ঋণাত্মক গুণ করলে অসমতার মুখ ঘুরে যায়!',
      '**ভগ্নাংশ সমীকরণে $x$ দিয়ে গুণ:** $\\frac{1}{x} + a - bx = 0$-কে $x$ দিয়ে গুণ করে $bx^2 - ax - 1 = 0$ বানাও; এখানে $c = -1$ বলে $D = (-a)^2 - 4b(-1) = a^2 + 4b = 0$ হয় ($a^2-4b=0$ নয়!)।',
      '**পূর্ণবর্গ রাশি বনাম পূর্ণবর্গ নিশ্চায়ক:** রাশিটি নিজে পূর্ণবর্গ হলে $D = 0$; আর $D$ ধনাত্মক পূর্ণবর্গ (যেমন $49, 25$) হলে মূলদ্বয় বাস্তব, মূলদ ও অসমান হয়।',
      '**$b$-জোড় হলে ৪ ভাগ শর্টকাট ($D/4$):** $b = 2b_1$ হলে $b^2 - 4ac = 0$-এর বদলে সরাসরি $b_1^2 - ac = 0$ বসালে হিসাব ৪ গুণ ছোট হয়!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (আদর্শ রূপ): $2x - x^2 + k = 0$ বা $\\frac{c}{x} + ax - b = 0$-কে আগে $Ax^2 + Bx + C = 0$ সাজাও।',
      'ধাপ ২ (সঠিক অসমতা): সমান/পূর্ণবর্গ $\\to D=0$, জটিল $\\to D<0$, বাস্তব $\\to D\\ge 0$, বাস্তব ও অসমান $\\to D>0$।',
      'ধাপ ৩ (মুখে অসমতা সমাধান): $k^2 < r^2 \\iff -r < k < r$; $k^2 > r^2 \\iff k < -r$ বা $k > r$।',
      'ধাপ ৪ ($x^2$ সহগ যাচাই): $px^2 + 3x + 4 = 0$-এ দ্বিঘাত থাকতে $p \\neq 0$ মাথায় রাখো।',
    ],
    whenAndUnits: [
      '$b^2 - 4ac$ দিয়ে মূলদ/অমূলদ বিচার করতে হলে অবশ্যই $a, b, c$ মূলদ সংখ্যা হতে হবে।',
      '$x^4 + a^2 x^2 + a^4 = 0$-এর মতো দ্বি-দ্বিঘাত সমীকরণে $y = x^2$ ধরে $D_y = -3a^4 < 0 \\Rightarrow$ সব মূল জটিল।',
      'বাস্তব সহগবিশিষ্ট $2x^2 - 2(a+d)x + a^2 + d^2 = 0$-এ $D = -4(a-d)^2 \\ge 0$ কেবল তখনই সম্ভব যখন $a = d$।',
    ],
    backgroundConcept:
      'দ্বিঘাত সূত্র $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$-এ বর্গমূলের ভেতরের রাশি $D = b^2-4ac$-এর চিহ্নই নির্ধারণ করে মূল বাস্তব, সমান নাকি জটিল হবে।',
    referenceTable: {
      title: 'নিশ্চায়ক $D = b^2 - 4ac$ ও মূলের প্রকৃতি (১-নজরে)',
      headers: ['শর্ত ($a,b,c \\in \\mathbb{Q}$)', 'মূলের প্রকৃতি', 'জ্যামিতিক/বীজগাণিতিক বৈশিষ্ট্য'],
      rows: [
        { cells: ['$D > 0$ এবং পূর্ণবর্গ', 'বাস্তব, মূলদ ও অসমান', 'দুটি ভিন্ন মূলদ মূল'] },
        { cells: ['$D > 0$ (অপূর্ণবর্গ)', 'বাস্তব, অমূলদ ও অসমান', 'অনুবন্ধী জোড়া $p \\pm \\sqrt{q}$'] },
        { cells: ['$D = 0$', 'বাস্তব, মূলদ ও সমান', 'রাশিটি পূর্ণবর্গ; $x = -\\frac{b}{2a}$'] },
        { cells: ['$D < 0$', 'জটিল (অবাস্তব) ও অসমান', 'অনুবন্ধী জোড়া $p \\pm iq$'] },
        { cells: ['$D \\ge 0$', 'বাস্তব (সমান বা অসমান)', 'প্যারাবোলা $x$-অক্ষ স্পর্শ বা ছেদ করে'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 21-22 · GST A 24-25',
        problem: '$\\frac{1}{x} + a - bx = 0$ সমীকরণের মূলদ্বয় সমান হলে কোনটি সঠিক?',
        steps: [
          { label: '$x$ দিয়ে গুণ করে আদর্শ রূপ', content: '$1 + ax - bx^2 = 0 \\implies bx^2 - ax - 1 = 0$' },
          { label: 'সমান মূলের শর্ত $D = 0$', content: '$(-a)^2 - 4(b)(-1) = 0 \\implies a^2 + 4b = 0$' },
        ],
        answer: '$a^2 + 4b = 0$',
      },
      {
        source: 'GST A 21-22',
        problem: '$k$-এর মান কত হলে $(k+1)x^2 + (k+1)x + 1 = 0$ সমীকরণের মূলগুলি কাল্পনিক হবে?',
        steps: [
          { label: 'জটিল মূলের শর্ত $D < 0$', content: '$(k+1)^2 - 4(k+1)(1) < 0$' },
          { label: 'উৎপাদক করে ভেতরের সীমা', content: '$(k+1)(k-3) < 0 \\implies -1 < k < 3$' },
        ],
        answer: '$-1 < k < 3$',
      },
    ],
    varsityTrap:
      '$2x - x^2 + k = 0$-এ $x^2$-এর সহগ $-1$ আর $x$-এর সহগ $2$ — ক্রম না সাজিয়ে $a=2, b=-1$ ধরলেই উত্তর উল্টে যাবে!',
    writtenTip:
      'JnU A 24-25 লিখিত: $2x^2-(k+2)x+k=0$-এর মূল সমান হলে $D=(k+2)^2-8k=(k-2)^2=0 \\Rightarrow k=2$ দুই লাইনেই শেষ।',
  },

  // =========================================================================
  // TYPE 70: দ্বিঘাত মূলের যোগফল-গুণফল, প্রতিসম রাশি ও ভাগশেষ উপপাদ্য
  // =========================================================================
  {
    id: 70,
    chapterId: 'p2-ch04-polynomial',
    title: 'দ্বিঘাত মূলের যোগফল-গুণফল, প্রতিসম রাশি ও ভাগশেষ উপপাদ্য',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['DU A 24-25', 'CU A 25-26', 'RU C 25-26', 'GST A 24-25', 'JnU A 24-25'],
    solvingCards: [
      {
        id: 'm204-t70-f1',
        label: 'ভিয়েটার মূল-সহগ ও পার্থক্য',
        latex:
          '{\\footnotesize \\begin{gathered} \\alpha+\\beta = -\\tfrac{b}{a},\\quad \\alpha\\beta = \\tfrac{c}{a} \\\\ \\tfrac{1}{\\alpha}+\\tfrac{1}{\\beta} = -\\tfrac{b}{c} \\\\ \\alpha-\\beta = \\pm\\tfrac{\\sqrt{b^2-4ac}}{a} \\end{gathered}}',
        note: '$\\frac{1}{\\alpha}+\\frac{1}{\\beta}$ সরাসরি $-\\frac{b}{c}$ — $a$ কেটে যায়!',
      },
      {
        id: 'm204-t70-f2',
        label: 'বর্গ, ঘন ও বর্গমূল প্রতিসম রাশি',
        latex:
          '{\\footnotesize \\begin{gathered} \\alpha^2+\\beta^2 = S^2 - 2P \\\\ \\alpha^3+\\beta^3 = S^3 - 3PS \\\\ \\sqrt{\\tfrac{\\alpha}{\\beta}}+\\sqrt{\\tfrac{\\beta}{\\alpha}} = \\tfrac{\\alpha+\\beta}{\\sqrt{\\alpha\\beta}} \\end{gathered}}',
        note: 'সব প্রতিসম রাশি শুধু $S=\\alpha+\\beta$ আর $P=\\alpha\\beta$ দিয়ে লেখো!',
      },
      {
        id: 'm204-t70-f3',
        label: 'ভাগশেষ, উৎপাদক ও শূন্য মূল',
        latex:
          '{\\footnotesize \\begin{gathered} f(x)\\div(x-a) \\Rightarrow \\text{ভাগশেষ } f(a) \\\\ (x-a) \\text{ উৎপাদক} \\iff f(a)=0 \\\\ \\text{১টি মূল } 0 \\iff c=0 \\\\ \\text{২টি মূল } 0 \\iff b=c=0 \\end{gathered}}',
        note: '$(x+k)$ দিয়ে ভাগ মানেই $x=-k$ বসাবে!',
      },
    ],
    speedShortcut:
      '$\\alpha+\\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$, $\\frac{1}{\\alpha}+\\frac{1}{\\beta} = -\\frac{b}{c}$ আর $\\alpha+\\beta+\\alpha\\beta = \\frac{c-b}{a}$ — ৫ সেকেন্ডে উত্তর!',
    smartLabel: 'মূল-সহগ ও প্রতিসম স্মার্ট',
    mustKnowSummary: [
      '**$-b/a$-এর মাইনাস চিহ্ন ভুল:** $x^2 - 5x + 6 = 0$-এ $\\alpha+\\beta = +5$ (মাইনাসে-মাইনাসে প্লাস); কিন্তু $x^2 + 5x + 6 = 0$-এ $\\alpha+\\beta = -5$।',
      '**$\\frac{1}{\\alpha} + \\frac{1}{\\beta} = -\\frac{b}{c}$ ডাইরেক্ট হ্যাক:** $a$ দিয়ে ভাগ করার দরকারই নেই! যেমন $3x^2 + x + 2 = 0 \\Rightarrow \\frac{1}{\\alpha}+\\frac{1}{\\beta} = -\\frac{1}{2}$ সরাসরি ২ সেকেন্ডে।',
      '**যোগফল ও গুণফলের সমষ্টি ($\\alpha+\\beta+\\alpha\\beta$):** সরাসরি $\\frac{c-b}{a}$ বসাও! যেমন $3x^2+7x-2=0 \\Rightarrow \\frac{-2-7}{3} = -3$।',
      '**একটি মূল দেওয়া থাকলে অপর মূল:** ধ্রুবক $k$ বের করার ঝামেলায় যেও না! সরাসরি $\\alpha + \\beta = -\\frac{b}{a}$ থেকে $\\beta = -\\frac{b}{a} - \\alpha$ বের করো।',
      '**উৎপাদক বনাম ভাগশেষ উপপাদ্য:** $f(p^2)$-কে $(p^2 + b)$ দিয়ে ভাগ করলে $p^2 = -b$ বসাবে, তাই ভাগশেষ $f(-b)$ ($f(-b^2)$ নয়!)।',
      '**$e^a, e^b$ মূল হলে $a+b$:** গুণফল $e^a \\cdot e^b = e^{a+b} = \\frac{c}{a} \\Rightarrow a+b = \\ln\\left(\\frac{c}{a}\\right)$ — যোগফল নয়, গুণফল ধরতে হবে!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (একটি মূল জানা থাকলে): অপর মূল চাইলে $\\beta = -\\frac{b}{a} - \\alpha$; ধ্রুবক $c$ চাইলে সমীকরণে $x = \\alpha$ বসাও।',
      'ধাপ ২ (পার্থক্য $\\alpha - \\beta$): সরাসরি $\\pm \\frac{\\sqrt{b^2-4ac}}{a}$ — অপশনে ধনাত্মক থাকলে $+\\frac{\\sqrt{D}}{a}$।',
      'ধাপ ৩ (ঘন সমষ্টি $\\alpha^3+\\beta^3$): $x^2-x+1=0$ বা $x^2-2x+1=0$ থাকলে মুখেই $\\alpha+\\beta, \\alpha\\beta$ বসিয়ে $(\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta)$।',
      'ধাপ ৪ (ক্রমিক পূর্ণসংখ্যা মূল): মূল $n, n+1$ ধরলে $2n+1 = -b/a$ থেকে $n$ বের করে $c = n(n+1)$।',
    ],
    whenAndUnits: [
      'একটি মূল $0$ হওয়ার শর্ত $c = 0, b \\neq 0$; উভয় মূল $0$ হলে $b = c = 0$; আর উভয় মূল অশূন্য হলে $c \\neq 0$।',
      '$ax+b=0$ রৈখিক সমীকরণের কোনো সমাধান না থাকার শর্ত: $x$-এর সহগ $= 0$ কিন্তু ধ্রুবপদ $\\neq 0$।',
      'সূচকীয় দ্বিঘাত $3\\cdot 9^x - 4\\cdot 3^x + 1 = 0$-এ $u = 3^x > 0$ ধরে মিডল টার্ম করলে $u=1, \\frac{1}{3} \\Rightarrow x=0,-1$।',
    ],
    backgroundConcept:
      'যেকোনো দ্বিঘাত সমীকরণ $a(x-\\alpha)(x-\\beta)=0$ বিস্তার করলে $ax^2 - a(\\alpha+\\beta)x + a\\alpha\\beta = 0$ হয়, যেখান থেকে ভিয়েটার সূত্র $\\alpha+\\beta=-\\frac{b}{a}$ ও $\\alpha\\beta=\\frac{c}{a}$ পাওয়া যায়।',
    referenceTable: {
      title: 'সুপার-ফাস্ট প্রতিসম রাশির শর্টকাট চার্ট ($S = \\alpha+\\beta,\\; P = \\alpha\\beta$)',
      headers: ['প্রশ্নে চাওয়া রাশি', 'সরাসরি সূত্র', 'সহগ শর্টকাট'],
      rows: [
        { cells: ['$\\frac{1}{\\alpha}+\\frac{1}{\\beta}$', '$\\frac{S}{P}$', '$-\\frac{b}{c}$'] },
        { cells: ['$\\alpha+\\beta+\\alpha\\beta$', '$S + P$', '$\\frac{c-b}{a}$'] },
        { cells: ['$\\alpha - \\beta$', '$\\pm\\sqrt{S^2 - 4P}$', '$\\pm\\frac{\\sqrt{b^2-4ac}}{a}$'] },
        { cells: ['$\\alpha^2 + \\beta^2$', '$S^2 - 2P$', '$\\frac{b^2-2ac}{a^2}$'] },
        { cells: ['$\\alpha^3 + \\beta^3$', '$S^3 - 3PS$', '$\\frac{-b^3 + 3abc}{a^3}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 24-25',
        problem: '$x^2 + 3x - 4 = 0$ সমীকরণের মূলদ্বয় $a, b$ হলে $\\frac{1}{a} + \\frac{1}{b} + ab$ এর মান কত?',
        steps: [
          { label: 'সরাসরি $\\frac{1}{a}+\\frac{1}{b} = -\\frac{B}{C}$', content: '$\\frac{1}{a}+\\frac{1}{b} = -\\frac{3}{-4} = \\frac{3}{4}$ এবং $ab = -4$' },
          { label: 'যোগফল', content: '$\\frac{3}{4} - 4 = \\frac{3-16}{4} = -\\frac{13}{4}$' },
        ],
        answer: '$-\\frac{13}{4}$',
      },
      {
        source: 'CU A 25-26',
        problem: '$kx^2 + 8x + (k+2) = 0$ এর মূলদ্বয়ের যোগফল ও গুণফল সমান হলে $k$-এর মান কত?',
        steps: [
          { label: 'শর্ত $-b/a = c/a \\implies -b = c$', content: '$-8 = k + 2$ ($k \\neq 0$ কেটে যায়)' },
          { label: 'সমাধান', content: '$k = -10$' },
        ],
        answer: '$-10$',
      },
    ],
    varsityTrap:
      '$x^2 + px + q = 0$-এর মূলদ্বয় $p, q$ (অশূন্য) হলে $pq = q \\Rightarrow p = 1$, তারপর $p+q = -p \\Rightarrow q = -2$ — ভুলেও $q=0$ বসিয়ে দিও না!',
    writtenTip:
      'DU A লিখিত বা MCQ-তে $a, b$ প্রতীক প্রশ্নে মূল হিসেবে থাকলে সহগকে বড় হাতের $A, B, C$ লিখে নাও, তাহলে চিহ্ন-গোলমাল শূন্য হবে।',
  },

  // =========================================================================
  // TYPE 71: বিশেষ সম্পর্কযুক্ত মূল (উল্টো, বিপরীত চিহ্ন, n-গুণ, বর্গ, পার্থক্য)
  // =========================================================================
  {
    id: 71,
    chapterId: 'p2-ch04-polynomial',
    title: 'বিশেষ সম্পর্কযুক্ত মূল (উল্টো, বিপরীত চিহ্ন, $n$-গুণ, বর্গ ও পার্থক্য)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['JU A 25-26', 'GST A 25-26', 'RU C 25-26', 'DU A 21-22', 'CU A 22-23'],
    solvingCards: [
      {
        id: 'm204-t71-f1',
        label: 'উল্টো, বিপরীত চিহ্ন ও উল্টো-বিপরীত',
        latex:
          '{\\footnotesize \\begin{gathered} \\text{উল্টো } (\\alpha,\\tfrac{1}{\\alpha}) \\iff c = a \\\\ \\text{বিপরীত চিহ্ন } (\\alpha,-\\alpha) \\iff b = 0 \\\\ \\text{উল্টো-বিপরীত } (\\alpha,-\\tfrac{1}{\\alpha}) \\iff a+c=0 \\end{gathered}}',
        note: '১ সেকেন্ডে সহগ দেখে সমীকরণ বানাও — ধরা-ধরি লাগবে না!',
      },
      {
        id: 'm204-t71-f2',
        label: '$n$-গুণ, $p:q$ অনুপাত ও সমান অনুপাত',
        latex:
          '{\\footnotesize \\begin{gathered} n\\text{-গুণ} \\iff nb^2 = (n+1)^2 ac \\\\ p:q \\iff pq\\,b^2 = (p+q)^2 ac \\\\ \\text{সমান অনুপাত} \\iff \\tfrac{b_1^2}{a_1 c_1} = \\tfrac{b_2^2}{a_2 c_2} \\end{gathered}}',
        note: 'দ্বিগুণ ($2b^2=9ac$), তিনগুণ ($3b^2=16ac$), চারগুণ ($4b^2=25ac$)!',
      },
      {
        id: 'm204-t71-f3',
        label: 'মূলদ্বয়ের পার্থক্য $d$ ও বর্গ-মূল',
        latex:
          '{\\footnotesize \\begin{gathered} |\\alpha-\\beta|=d \\iff b^2-4ac = a^2 d^2 \\\\ \\text{ক্রমিক } (d=1) \\iff b^2-4ac = a^2 \\\\ \\text{বর্গ } (\\alpha,\\alpha^2):\\; \\alpha^3=\\tfrac{c}{a},\\; \\alpha+\\alpha^2=-\\tfrac{b}{a} \\end{gathered}}',
        note: 'বর্গ-মূলে আগে গুণফল $\\alpha^3=\\frac{c}{a}$ বা যোগফল থেকে $\\alpha$ ধরো!',
      },
    ],
    speedShortcut:
      'উল্টো $\\to c=a$, বিপরীত চিহ্ন $\\to b=0$, উল্টো-বিপরীত $\\to a+c=0$, $n$-গুণ $\\to nb^2=(n+1)^2ac$!',
    smartLabel: 'বিশেষ সম্পর্কযুক্ত মূল স্মার্ট',
    mustKnowSummary: [
      '**উল্টো ($c=a$) বনাম সমান ও বিপরীত চিহ্ন ($b=0$) বনাম উল্টো ও বিপরীত ($a+c=0$):** বাংলায় "বিপরীত" বলতে কখনো গুণাত্মক বিপরীত ($\\frac{1}{\\alpha}$), কখনো যোগাত্মক বিপরীত ($-\\alpha$) বোঝায় — "পরস্পর বিপরীত/উল্টো" = গুণফল $1$ ($c=a$); "সমান ও বিপরীত চিহ্নযুক্ত" = যোগফল $0$ ($b=0$); "উল্টো ও বিপরীত চিহ্ন" = গুণফল $-1$ ($a+c=0$)!',
      '**সহগ অদলবদল ফাঁদ ($bx^2 + cx + a = 0$):** GST A 25-26-এ $x^2$-এর সহগ $b$ আর ধ্রুবপদ $a$ দিয়েছিল! তাই অন্ধভাবে $a+c=0$ না বলে "প্রথম সহগ + ধ্রুবপদ $= 0 \\Rightarrow b+a=0$" মনে রাখো।',
      '**$n$-গুণ শর্টকাট $nb^2 = (n+1)^2 ac$:** দ্বিগুণ ($n=2 \\Rightarrow 2b^2=9ac$), তিনগুণ ($n=3 \\Rightarrow 3b^2=16ac$), চারগুণ ($n=4 \\Rightarrow 4b^2=25ac$) — ৫ সেকেন্ডে $k$ বা $p$ বের হয়!',
      '**বর্গ-মূল ($\\alpha, m\\alpha^2$) শর্টকাট:** যদি $c/a$ জানা থাকে (যেমন $2x^2-kx+1=0$-এ $\\alpha \\cdot 4\\alpha^2 = \\frac{1}{2}$), আগে গুণফল থেকে $\\alpha^3$ বের করো! আর যদি $b/a$ জানা থাকে (যেমন $27x^2+6x-(p+2)=0$), আগে যোগফল $\\alpha+\\alpha^2=-\\frac{2}{9}$ থেকে $\\alpha$ বের করো।',
      '**পার্থক্য $1$ শর্টকাট ($b^2 - 4ac = a^2$):** $x^2+px+q=0$-এর পার্থক্য $1$ হলে সরাসরি $p^2 - 4q = 1 \\Rightarrow p^2 = 1 + 4q$; তারপর $p^2 + 4q^2 = (1+2q)^2$ দুই সেকেন্ডেই মেলে!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সম্পর্ক শনাক্ত): প্রশ্ন পড়ে উল্টো / বিপরীত চিহ্ন / $n$-গুণ / বর্গ / পার্থক্য $d$ কোনটা তা চিহ্নিত করো।',
      'ধাপ ২ (প্রথম সহগ ও ধ্রুবপদ খেয়াল): $Ax^2+Bx+C=0$ হিসেবে $A, B, C$ বসাও — অক্ষরের নামে ধোঁকা খেয়ো না।',
      'ধাপ ৩ ($k$-এর দুই মান যাচাই): $k^2-3k-4=0 \\Rightarrow k=4, -1$; অপশনে একটি থাকলে সেটাই টিক দাও এবং নিশ্চিত করো $A \\neq 0$।',
      'ধাপ ৪ (বর্গমূল চিহ্ন): $k^2 = 64 \\Rightarrow k = \\pm 8$; অপশনে $\\pm$ না থাকলে ধনাত্মক মানটিই নাও।',
    ],
    whenAndUnits: [
      '$n$-গুণ মূলের সূত্র $nb^2 = (n+1)^2 ac$ যেকোনো $n > 0$ (ভগ্নাংশ হলেও, যেমন $p:q$) এর জন্য সত্য।',
      'বর্গ-মূলের সরাসরি অভেদ: $b^3 + a^2 c + ac^2 = 3abc$ (তবে ২ ধাপে $\\alpha$ বের করা আরও দ্রুত ও নির্ভুল)।',
      'সমান অনুপাতের দুটি সমীকরণ $a_1x^2+b_1x+c_1=0$ ও $a_2x^2+b_2x+c_2=0$-এ সরাসরি $\\frac{b_1^2}{a_1c_1} = \\frac{b_2^2}{a_2c_2}$ বসাবে।',
    ],
    backgroundConcept:
      'মূলদ্বয়ের অনুপাত $p:q$ হলে মূল $p\\alpha, q\\alpha$ ধরে যোগফল $(p+q)\\alpha = -\\frac{b}{a}$ ও গুণফল $pq\\alpha^2 = \\frac{c}{a}$ থেকে $\\alpha$ অপসারণ করলেই $pq b^2 = (p+q)^2 ac$ পাওয়া যায়।',
    referenceTable: {
      title: 'বিশেষ সম্পর্কযুক্ত মূলের সুপার শর্টকাট চার্ট ($Ax^2+Bx+C=0$)',
      headers: ['মূলদ্বয়ের সম্পর্ক', 'মূলদ্বয়', '১-সেকেন্ডের শর্ত'],
      rows: [
        { cells: ['পরস্পর উল্টো (গুণাত্মক বিপরীত)', '$\\alpha, \\frac{1}{\\alpha}$', '$C = A$'] },
        { cells: ['সমান ও বিপরীত চিহ্নযুক্ত', '$\\alpha, -\\alpha$', '$B = 0$'] },
        { cells: ['উল্টো ও বিপরীত চিহ্নযুক্ত', '$\\alpha, -\\frac{1}{\\alpha}$', '$A + C = 0$'] },
        { cells: ['একটি অপরটির $n$-গুণ', '$\\alpha, n\\alpha$', '$nB^2 = (n+1)^2 AC$'] },
        { cells: ['মূলদ্বয়ের অনুপাত $p:q$', '$p\\alpha, q\\alpha$', '$pq\\,B^2 = (p+q)^2 AC$'] },
        { cells: ['পার্থক্য $d$ (ক্রমিক হলে $d=1$)', '$\\alpha, \\alpha+d$', '$B^2 - 4AC = A^2 d^2$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 24-25 Set-13',
        problem: '$4x^2 - px + 25 = 0$ সমীকরণের একটি মূল অপরটির $4$ গুণ হলে $p$-এর মান কত?',
        steps: [
          { label: '$n$-গুণ সূত্র ($n=4$)', content: '$nb^2 = (n+1)^2 ac \\implies 4(-p)^2 = 5^2 \\cdot 4 \\cdot 25$' },
          { label: 'বর্গমূল করে উত্তর', content: '$p^2 = 25 \\times 25 = 625 \\implies p = \\pm 25$' },
        ],
        answer: '$\\pm 25$',
      },
      {
        source: 'DU A 21-22 · CU A 22-23',
        problem: '$k$-এর কোন মানের জন্য $2x^2 - kx + 1 = 0$ এর একটি মূল অপরটির বর্গের চারগুণ হবে?',
        steps: [
          { label: 'গুণফল থেকে $\\alpha$ বের', content: '$\\alpha \\cdot 4\\alpha^2 = \\frac{1}{2} \\implies \\alpha^3 = \\frac{1}{8} \\implies \\alpha = \\frac{1}{2}$' },
          { label: 'যোগফলে বসিয়ে $k$', content: '$\\frac{k}{2} = \\alpha + 4\\alpha^2 = \\frac{1}{2} + 1 = \\frac{3}{2} \\implies k = 3$' },
        ],
        answer: '$3$',
      },
    ],
    varsityTrap:
      '$bx^2 + cx + a = 0$-এ $x^2$-এর সহগ $b$ ও ধ্রুবপদ $a$ — তাই "উল্টো ও বিপরীত চিহ্ন" বললে $a+b=0$ হবে, মুখস্থ $a+c=0$ দাগিও না!',
    writtenTip:
      'DU A 23-24 ও 21-22 লিখিত: অনুপাত $3:4$ হলে $3\\alpha, 4\\alpha$ ধরে $12b^2=49ac$, আর সমান অনুপাতে $\\frac{b_1^2}{a_1c_1}=\\frac{b_2^2}{a_2c_2}$ দেখিয়ে দাও।',
  },

  // =========================================================================
  // TYPE 72: অনুবন্ধী মূল (জটিল/অমূলদ) ও রূপান্তরিত দ্বিঘাত সমীকরণ গঠন
  // =========================================================================
  {
    id: 72,
    chapterId: 'p2-ch04-polynomial',
    title: 'অনুবন্ধী মূল (জটিল/অমূলদ) ও রূপান্তরিত দ্বিঘাত সমীকরণ গঠন',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['JnU A 25-26', 'RU C 24-25', 'JU A 24-25', 'GST A 21-22', 'DU A 18-19'],
    solvingCards: [
      {
        id: 'm204-t72-f1',
        label: 'অনুবন্ধী মূল থেকে ১-লাইনে সমীকরণ',
        latex:
          '{\\footnotesize \\begin{gathered} a\\pm bi \\Rightarrow x^2-2ax+(a^2+b^2)=0 \\\\ a\\pm\\sqrt{b} \\Rightarrow x^2-2ax+(a^2-b)=0 \\\\ \\tfrac{1}{a\\pm bi} \\Rightarrow (a^2+b^2)x^2-2ax+1=0 \\end{gathered}}',
        note: '$\\frac{1}{a+bi}$ দেখলেই সরাসরি $(a^2+b^2)x^2-2ax+1=0$!',
      },
      {
        id: 'm204-t72-f2',
        label: 'রূপান্তরিত সমীকরণ (প্রতিস্থাপন হ্যাক)',
        latex:
          '{\\footnotesize \\begin{gathered} \\tfrac{1}{\\alpha},\\tfrac{1}{\\beta} \\Rightarrow cx^2 + bx + a = 0 \\\\ \\alpha+k,\\beta+k \\Rightarrow f(x-k) = 0 \\\\ \\alpha-k,\\beta-k \\Rightarrow f(x+k) = 0 \\end{gathered}}',
        note: 'মূল $k$ বাড়লে $x$-এর বদলে $x-k$, কমলে $x+k$ বসাও!',
      },
      {
        id: 'm204-t72-f3',
        label: 'জটিল মান বসিয়ে বহুপদীর মান',
        latex:
          '{\\footnotesize \\begin{gathered} x = a + bi \\\\ \\implies (x-a)^2 + b^2 = 0 \\\\ P(x) = Q(x)\\cdot 0 + R \\Rightarrow P(x) = R \\end{gathered}}',
        note: 'ঘন/চতুর্ঘাতে মান না বসিয়ে দ্বিঘাত সমীকরণ $=0$ বানাও!',
      },
    ],
    speedShortcut:
      'মূল $a+bi \\to x^2-2ax+(a^2+b^2)=0$; মূল $\\frac{1}{a+bi} \\to (a^2+b^2)x^2-2ax+1=0$; উল্টো মূল $\\to$ সহগ উল্টাও!',
    smartLabel: 'অনুবন্ধী ও সমীকরণ গঠন স্মার্ট',
    mustKnowSummary: [
      '**জটিল ($a^2+b^2$) বনাম অমূলদ ($a^2-b$) চিহ্ন পার্থক্য:** $2+i\\sqrt{3}$-এ $c = 2^2 + (\\sqrt{3})^2 = 4+3 = 7$; কিন্তু $2+\\sqrt{3}$-এ $c = 2^2 - 3 = 1$ — $i$ থাকলে প্লাস, না থাকলে মাইনাস!',
      '**$\\frac{1}{a+bi}$ সুপার শর্টকাট:** হর নিরসন করার দরকারই নেই! সরাসরি $(a^2+b^2)x^2 - 2ax + 1 = 0$ বসাও। যেমন $\\frac{1}{2+i} \\Rightarrow 5x^2 - 4x + 1 = 0$, আর $\\frac{1}{1+i} \\Rightarrow 2x^2 - 2x + 1 = 0$।',
      '**আগে সরল করো, তারপর অনুবন্ধী নাও:** $\\sqrt{-3} + 5i^2 = -5 + i\\sqrt{3}$ (কারণ $i^2=-1$), তাই অনুবন্ধী $-5 - i\\sqrt{3}$; আর $\\frac{1}{2-\\sqrt{5}} = -2 - \\sqrt{5}$, তাই অনুবন্ধী $-2 + \\sqrt{5}$!',
      '**প্রতিস্থাপনে চিহ্ন উল্টে যায়:** মূলদ্বয় হতে $2$ কম ($\\alpha-2, \\beta-2$) চাইলে $x$-এর বদলে $(x+2)$ বসাবে; আর $2$ বেশি ($\\alpha+2, \\beta+2$) চাইলে $(x-2)$ বসাবে!',
      '**উল্টো মূলের ১-সেকেন্ড নিয়ম:** $ax^2+bx+c=0$-এর মূল $\\alpha,\\beta$ হলে $\\frac{1}{\\alpha}, \\frac{1}{\\beta}$ মূলবিশিষ্ট সমীকরণ হলো শুধু $a$ আর $c$ অদলবদল: $cx^2+bx+a=0$!',
      '**$x^2+x+1=0$ বিশেষ জাদু:** এর মূল $\\omega, \\omega^2$ হওয়ায় $x^3=1$, এবং $\\alpha^2, \\beta^2$ মূলবিশিষ্ট সমীকরণও হুবহু একই $x^2+x+1=0$ থাকে!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (মূলকে $a+bi$ সাজাও): $\\sqrt{-3}=i\\sqrt{3}$, $i^3=-i$, $i^2=-1$ আগে ঠিক করে নাও।',
      'ধাপ ২ (সমীকরণ গঠন): $x^2 - 2ax + (a^2+b^2)=0$; আর ভগ্নাংশ $\\frac{1}{a+bi}$ হলে $(a^2+b^2)x^2-2ax+1=0$।',
      'ধাপ ৩ (রূপান্তরিত সমীকরণ): নতুন মূল $y = g(\\alpha)$ থেকে $\\alpha = g^{-1}(y)$ বের করে মূল সমীকরণে বসিয়ে দাও।',
      'ধাপ ৪ (বহুপদীর মান): $x=-1+i \\Rightarrow x^2+2x+2=0$ বানিয়ে $P(x)$-কে ভাগশেষ রূপে ভেঙে দাও।',
    ],
    whenAndUnits: [
      'অনুবন্ধী জোড়া উপপাদ্য প্রযোজ্য কেবল যখন সমীকরণের সব সহগ বাস্তব (জটিল মূলের জন্য) বা মূলদ (অমূলদ মূলের জন্য)।',
      'একটি মূল $a - bi$ হলে মূলদ্বয়ের যোগফল $= 2a$ এবং গুণফল $= a^2 + b^2$ (সর্বদা ধনাত্মক)।',
      'নতুন মূল $\\alpha^2, \\beta^2$ চাইলে $S_{new} = S^2 - 2P$ এবং $P_{new} = P^2$ বসিয়ে $x^2 - S_{new}x + P_{new} = 0$ লেখো।',
    ],
    backgroundConcept:
      'বাস্তব সহগবিশিষ্ট বহুপদী সমীকরণে $P(\\bar{z}) = \\overline{P(z)} = 0$ হওয়ায় জটিল মূল সর্বদা অনুবন্ধী যুগল $(a \\pm bi)$ আকারে আসে।',
    referenceTable: {
      title: 'রূপান্তরিত দ্বিঘাত সমীকরণ গঠনের সুপার টেবিল ($f(x) = ax^2+bx+c=0$)',
      headers: ['নতুন মূলদ্বয়', 'প্রতিস্থাপন', '১-সেকেন্ডের নতুন সমীকরণ'],
      rows: [
        { cells: ['$-\\alpha, -\\beta$', '$x \\to -x$', '$ax^2 - bx + c = 0$'] },
        { cells: ['$\\frac{1}{\\alpha}, \\frac{1}{\\beta}$', '$x \\to \\frac{1}{x}$', '$cx^2 + bx + a = 0$'] },
        { cells: ['$\\alpha + k, \\beta + k$', '$x \\to x - k$', '$a(x-k)^2 + b(x-k) + c = 0$'] },
        { cells: ['$\\alpha - k, \\beta - k$', '$x \\to x + k$', '$a(x+k)^2 + b(x+k) + c = 0$'] },
        { cells: ['$k\\alpha, k\\beta$', '$x \\to \\frac{x}{k}$', '$ax^2 + kbx + k^2c = 0$'] },
        { cells: ['$\\alpha^2, \\beta^2$', '$x \\to \\sqrt{x}$', '$a^2x^2 - (b^2-2ac)x + c^2 = 0$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 24-25',
        problem: 'দ্বিঘাত সমীকরণের একটি মূল $\\frac{1}{2+i}$ হলে সমীকরণটি হবে—',
        steps: [
          { label: '$\\frac{1}{a+bi}$ শর্টকাট ($a=2, b=1$)', content: '$(a^2+b^2)x^2 - 2ax + 1 = 0$' },
          { label: 'মান বসিয়ে উত্তর', content: '$(2^2+1^2)x^2 - 2(2)x + 1 = 0 \\implies 5x^2 - 4x + 1 = 0$' },
        ],
        answer: '$5x^2 - 4x + 1 = 0$',
      },
      {
        source: 'JU A 24-25 Set-4',
        problem: '$x = -1 + i$ হলে $x^3 + 3x^2 + 4x + 7$ এর মান কোনটি?',
        steps: [
          { label: 'দ্বিঘাত শূন্য-উৎপাদক গঠন', content: '$x + 1 = i \\implies (x+1)^2 = -1 \\implies x^2 + 2x + 2 = 0$' },
          { label: 'বহুপদী সাজিয়ে মান', content: '$x(x^2+2x+2) + 1(x^2+2x+2) + 5 = 0 + 0 + 5 = 5$' },
        ],
        answer: '$5$',
      },
    ],
    varsityTrap:
      '$x = \\sqrt{-5} - 1$ দেখে আগে বাস্তব অংশ $-1$ বামে সাজাও ($-1 + i\\sqrt{5}$); তা না হলে $-2ax$ পদে চিহ্ন উল্টে $x^2 - 2x + 6 = 0$ দাগিয়ে ফেলবে!',
    writtenTip:
      'DU A 22-23 লিখিত: $m+\\frac{1}{n}$ মূলবিশিষ্ট সমীকরণে $mn=\\frac{2}{3}$ বসিয়ে $x = \\frac{5}{3n} \\Rightarrow n = \\frac{5}{3x}$ মূল সমীকরণে বসালে ৩ লাইনে উত্তর আসে!',
  },

  // =========================================================================
  // TYPE 73: ত্রিঘাত ও উচ্চঘাত সমীকরণ (ভিয়েটা, অনুবন্ধী মূল ও AP/GP শর্ত)
  // =========================================================================
  {
    id: 73,
    chapterId: 'p2-ch04-polynomial',
    title: 'ত্রিঘাত ও উচ্চঘাত সমীকরণ (ভিয়েটা, অনুবন্ধী মূল ও AP/GP শর্ত)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'SUST'],
    examTags: ['KhU A 25-26', 'RU C 25-26', 'GST A 25-26', 'JU A 23-24', 'DU A 16-17'],
    solvingCards: [
      {
        id: 'm204-t73-f1',
        label: 'ত্রিঘাত ভিয়েটা সূত্র ($ax^3+bx^2+cx+d=0$)',
        latex:
          '{\\footnotesize \\begin{gathered} \\sum\\alpha=-\\tfrac{b}{a},\\; \\sum\\alpha\\beta=\\tfrac{c}{a},\\; \\alpha\\beta\\gamma=-\\tfrac{d}{a} \\\\ \\sum\\alpha^2 = (\\sum\\alpha)^2 - 2\\sum\\alpha\\beta \\\\ \\sum\\alpha^2\\beta = (\\sum\\alpha)(\\sum\\alpha\\beta) - 3\\alpha\\beta\\gamma \\end{gathered}}',
        note: 'চিহ্নের ক্রম মনে রাখো: $-, +, -$ (মাইনাস-প্লাস-মাইনাস)!',
      },
      {
        id: 'm204-t73-f2',
        label: 'অনুবন্ধী মূল ও দুটি মূলের যোগফল ০',
        latex:
          '{\\footnotesize \\begin{gathered} \\alpha=p+qi \\Rightarrow \\beta=p-qi \\\\ \\gamma = -\\tfrac{b}{a} - 2p \\\\ \\alpha+\\beta=0 \\Rightarrow \\gamma=-\\tfrac{b}{a},\\; bc=ad \\end{gathered}}',
        note: 'দুটি মূলের যোগফল $0$ হলে তৃতীয় মূলই $-\\frac{b}{a}$ এবং $bc=ad$!',
      },
      {
        id: 'm204-t73-f3',
        label: 'AP, GP মধ্যমূল ও এককের মূল',
        latex:
          '{\\footnotesize \\begin{gathered} \\text{AP } (\\alpha\\pm d,\\alpha) \\Rightarrow \\alpha = -\\tfrac{b}{3a} \\\\ \\text{GP } (\\tfrac{\\alpha}{r},\\alpha,\\alpha r) \\Rightarrow \\alpha^3 = -\\tfrac{d}{a} \\\\ \\sum\\tfrac{1}{\\alpha\\beta} = \\tfrac{\\sum\\alpha}{\\alpha\\beta\\gamma} = \\tfrac{b}{d} \\end{gathered}}',
        note: 'AP-তে মধ্যমূল $-\\frac{b}{3a}$, GP-তে মধ্যমূলের ঘন $-\\frac{d}{a}$!',
      },
    ],
    speedShortcut:
      'ত্রিঘাতে $p\\pm qi$ দিলে বাস্তব মূল $-\\frac{b}{a}-2p$; দুটি মূলের যোগফল $0 \\to bc=ad$; AP $\\to -\\frac{b}{3a}$; GP $\\to \\alpha^3=-\\frac{d}{a}$!',
    smartLabel: 'ত্রিঘাত ভিয়েটা ও AP/GP স্মার্ট',
    mustKnowSummary: [
      '**অনুপস্থিত পদের সহগ $0$ ধরো!** $x^3 + px + q = 0$-এ $x^2$ নেই তাই $\\sum\\alpha = 0$; আর $3x^3 - 2x^2 + 1 = 0$-এ $x$ নেই তাই $\\sum\\alpha\\beta = 0$ — পদের ঘাত গুনে সহগ নাও!',
      '**বাস্তব মূল বের করার ৩-সেকেন্ড হ্যাক:** $x^3 - 6x^2 + 12x - 16 = 0$-এর একটি মূল $1+\\sqrt{3}i$ হলে অন্যটি $1-\\sqrt{3}i$; যোগফল $2$, মোট যোগফল $6$, তাই বাস্তব মূল $= 6 - 2 = 4$!',
      '**দুটি মূলের যোগফল শূন্য ($bc = ad$):** $ax^3+bx^2+cx+d=0$-এ $\\alpha+\\beta=0$ হলে তৃতীয় মূল $\\gamma = -\\frac{b}{a}$ এবং শর্ত $bc = ad$ (যেমন $x^3-mx^2+nx+r=0$-এ $(-m)(n)=(1)(r) \\Rightarrow mn+r=0$)!',
      '**$\\sum\\alpha^2\\beta$ বনাম $\\sum\\frac{1}{\\alpha\\beta}$ সুপার হ্যাক:** $\\sum\\alpha^2\\beta = (\\sum\\alpha)(\\sum\\alpha\\beta) - 3\\alpha\\beta\\gamma$ (৬টি পদ থাকে!); আর $\\sum\\frac{1}{\\alpha\\beta} = \\frac{\\sum\\alpha}{\\alpha\\beta\\gamma} = \\frac{b}{d}$ সরাসরি!',
      '**AP বনাম GP মধ্যমূল (RU C 25-26):** মূলগুলো AP হলে মধ্যমূল $\\alpha = -\\frac{b}{3a}$, আর GP হলে মধ্যমূলের ঘন $\\alpha^3 = -\\frac{d}{a}$ (একই সাথে শিফট-১-এ দুটোই এসেছে!)।',
      '**উচ্চঘাত এককের মূল ($x^n - 1 = 0$):** $x^5 - 1 = (x-1)(x^4+x^3+x^2+x+1)=0$ তাই কাল্পনিক মূলগুলো $x^4+x^3+x^2+x+1=0$-এর; আর $x^4-1=0$-এ $(1-\\alpha)(1-\\beta)(1-\\gamma) = 4$ (সাধারণভাবে $n$)!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (ঘাত সাজাও): $ax^3 + bx^2 + cx + d = 0$-এ কোন ঘাত নেই তা দেখে তার সহগ $0$ বসাও।',
      'ধাপ ২ (চিহ্ন পর্যায়ক্রম): $\\sum\\alpha = -b/a$, $\\sum\\alpha\\beta = +c/a$, $\\alpha\\beta\\gamma = -d/a$।',
      'ধাপ ৩ (অনুবন্ধী থাকলে): $p\\pm qi$ বা $p\\pm\\sqrt{q}$-এর যোগফল $2p$, তাই তৃতীয় মূল সরাসরি $-\\frac{b}{a} - 2p$।',
      'ধাপ ৪ (একটি মূল দেওয়া থাকলে): বাকি দুই মূলের যোগফল $= -\\frac{b}{a} - r_1$ ও গুণফল $= -\\frac{d}{a r_1}$।',
    ],
    whenAndUnits: [
      'বাস্তব সহগবিশিষ্ট ত্রিঘাত সমীকরণে কমপক্ষে ১টি বাস্তব মূল থাকেই, আর জটিল মূল থাকতে পারে সর্বোচ্চ ২টি (০টি বা ২টি)।',
      '$x^3 + px + q = 0$-এ $\\sum\\alpha = 0$ বলে $(\\alpha+\\beta-\\gamma) = -2\\gamma$; ফলে তিনটির গুণফল $(-2)^3\\alpha\\beta\\gamma = 8q$!',
      '$x^n - 1 = 0$-এর মূল $1, \\alpha_1, \\dots, \\alpha_{n-1}$ হলে $(1-\\alpha_1)\\cdots(1-\\alpha_{n-1}) = n$ (যেমন $n=4$ হলে $4$)!',
    ],
    backgroundConcept:
      'ত্রিঘাত বহুপদী $a(x-\\alpha)(x-\\beta)(x-\\gamma)=0$ বিস্তার করে সহগ তুলনা করলে $\\sum\\alpha=-\\frac{b}{a}$, $\\sum\\alpha\\beta=\\frac{c}{a}$, $\\alpha\\beta\\gamma=-\\frac{d}{a}$ পাওয়া যায়।',
    referenceTable: {
      title: 'ত্রিঘাত সমীকরণের সব শর্টকাট ($ax^3 + bx^2 + cx + d = 0$)',
      headers: ['প্রশ্নের ধরন', 'সরাসরি শর্টকাট সূত্র', 'দ্রুত উদাহরণ'],
      rows: [
        { cells: ['একটি মূল $p+qi$ বা $p+\\sqrt{q}$', 'তৃতীয় মূল $= -\\frac{b}{a} - 2p$', '$x^3-6x^2+\\dots, 1+\\sqrt{3}i \\Rightarrow 6-2=4$'] },
        { cells: ['দুটি মূলের যোগফল $=0$', '$\\gamma = -\\frac{b}{a}$ এবং $bc = ad$', '$x^3-3x^2-16x+48 \\Rightarrow \\gamma=3$'] },
        { cells: ['মূলগুলো সমান্তর (AP)', 'মধ্যমূল $= -\\frac{b}{3a}$', '$x^3+ax^2+bx+c=0 \\Rightarrow -\\frac{a}{3}$'] },
        { cells: ['মূলগুলো গুণোত্তর (GP)', 'মধ্যমূলের ঘন $\\alpha^3 = -\\frac{d}{a}$', '$x^3+ax^2+bx+c=0 \\Rightarrow -c$'] },
        { cells: ['$\\sum\\alpha^2\\beta$ (৬টি পদ)', '$(\\sum\\alpha)(\\sum\\alpha\\beta) - 3\\alpha\\beta\\gamma$', '$3x^3-2x^2+1=0 \\Rightarrow 0 - 3(-\\frac{1}{3})=1$'] },
        { cells: ['$\\frac{1}{\\alpha\\beta}+\\frac{1}{\\beta\\gamma}+\\frac{1}{\\gamma\\alpha}$', '$\\frac{\\sum\\alpha}{\\alpha\\beta\\gamma} = \\frac{b}{d}$', '$3x^3-2x^2+1=0 \\Rightarrow \\frac{-2}{1}=-2$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'KhU A 25-26',
        problem: '$x^3 + px + q = 0$ সমীকরণের মূলগুলো $\\alpha, \\beta, \\gamma$ হলে $(\\alpha+\\beta-\\gamma)(\\beta+\\gamma-\\alpha)(\\gamma+\\alpha-\\beta)$ কত?',
        steps: [
          { label: '$x^2$ পদ নেই তাই $\\alpha+\\beta+\\gamma = 0$', content: '$\\alpha+\\beta-\\gamma = -2\\gamma$, এভাবে বাকি দুটি $-2\\alpha, -2\\beta$' },
          { label: 'গুণফল ও $\\alpha\\beta\\gamma = -q$', content: '$(-2\\gamma)(-2\\alpha)(-2\\beta) = -8\\alpha\\beta\\gamma = -8(-q) = 8q$' },
        ],
        answer: '$8q$',
      },
      {
        source: 'DU A 16-17 · JU A 21-22 · RU C 22-23',
        problem: '$3x^3 - 2x^2 + 1 = 0$ সমীকরণের মূলগুলো $\\alpha, \\beta, \\gamma$ হলে $\\sum\\alpha^2\\beta$ এর মান কত?',
        steps: [
          { label: 'ভিয়েটার মান ($x$-এর সহগ $0$)', content: '$\\sum\\alpha = \\frac{2}{3},\\; \\sum\\alpha\\beta = 0,\\; \\alpha\\beta\\gamma = -\\frac{1}{3}$' },
          { label: 'সূত্রে বসানো', content: '$\\sum\\alpha^2\\beta = (\\frac{2}{3})(0) - 3(-\\frac{1}{3}) = 1$' },
        ],
        answer: '$1$',
      },
    ],
    varsityTrap:
      '$x^3 + px + q = 0$-এ $p$-কে ভুলেও $x^2$-এর সহগ ভেবো না! এখানে $b=0, c=p, d=q$, তাই $\\sum\\alpha = 0$ এবং $\\sum\\alpha^2 = -2p$।',
    writtenTip:
      'ত্রিঘাত সমীকরণে $1+\\sqrt{3}$ বা $2+\\sqrt{3}$ মূল দেওয়া থাকলে $(x-p)^2 - q = 0$ উৎপাদক দিয়ে ভাগ করে বা $\\gamma = -\\frac{b}{a}-2p$ দিয়ে ৩ সেকেন্ডে যাচাই করো।',
  },

  // =========================================================================
  // TYPE 74: দুটি দ্বিঘাত সমীকরণের সাধারণ মূল (১টি বা উভয় মূল সাধারণ)
  // =========================================================================
  {
    id: 74,
    chapterId: 'p2-ch04-polynomial',
    title: 'দুটি দ্বিঘাত সমীকরণের সাধারণ মূল (১টি বা উভয় মূল সাধারণ)',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['JU A 24-25', 'CU A 23-24', 'GST A 23-24', 'DU A 15-16', 'RU C 12-13'],
    solvingCards: [
      {
        id: 'm204-t74-f1',
        label: 'উভয় মূল সাধারণ (অভিন্ন সমীকরণ)',
        latex:
          '{\\footnotesize \\begin{gathered} a_1 x^2 + b_1 x + c_1 = 0 \\\\ a_2 x^2 + b_2 x + c_2 = 0 \\\\ \\text{উভয় সাধারণ} \\iff \\tfrac{a_1}{a_2} = \\tfrac{b_1}{b_2} = \\tfrac{c_1}{c_2} \\end{gathered}}',
        note: 'সহগগুলো সমানুপাতিক হলেই উভয় মূল এক!',
      },
      {
        id: 'm204-t74-f2',
        label: 'একটি সাধারণ মূল (বিয়োগ ও বজ্রগুণন)',
        latex:
          '{\\footnotesize \\begin{gathered} (a_1b_2 - a_2b_1)(b_1c_2 - b_2c_1) \\\\ = (a_1c_2 - a_2c_1)^2 \\\\ a_1=a_2=1 \\Rightarrow \\text{বিয়োগ করে } \\alpha \\text{ বসাও!} \\end{gathered}}',
        note: '$x^2$-এর সহগ সমান হলে শুধু বিয়োগ করলেই ৫ সেকেন্ডে $\\alpha$!',
      },
      {
        id: 'm204-t74-f3',
        label: 'সিমেট্রিক জোড়া শর্টকাট (১-সেকেন্ড)',
        latex:
          '{\\footnotesize \\begin{gathered} x^2+ax+b=0,\\; x^2+bx+a=0 \\\\ \\Rightarrow \\alpha=1,\\; a+b+1=0 \\\\ x^2-ax+b=0,\\; x^2-bx+a=0 \\\\ \\Rightarrow \\alpha=-1,\\; a+b+1=0 \\end{gathered}}',
        note: 'প্লাস হোক বা মাইনাস, উভয় ক্ষেত্রেই শর্ত $a + b + 1 = 0$!',
      },
    ],
    speedShortcut:
      '$x^2$-সহগ সমান হলে বিয়োগ করে $\\alpha$ বের করে বসাও; সিমেট্রিক জোড়ায় $a+b+1=0$; উভয় মূল সাধারণ হলে $\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=\\frac{c_1}{c_2}$!',
    smartLabel: 'সাধারণ মূল স্মার্ট',
    mustKnowSummary: [
      '**১টি সাধারণ মূল বনাম উভয় মূল সাধারণ:** উভয় মূল সাধারণ হলে সরাসরি অনুপাত $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$; কিন্তু কেবল ১টি সাধারণ মূল হলে $x^2$ অপসারণ করে $\\alpha$ বের করতে হবে।',
      '**বিয়োগ হ্যাক (বজ্রগুণনের চেয়ে ৩ গুণ দ্রুত):** $x^2 - 11x + a = 0$ ও $x^2 - 14x + 2a = 0$ বিয়োগ করলেই $3x - a = 0 \\Rightarrow x = \\frac{a}{3}$ (বা $a = 3x$); ১ম সমীকরণে বসিয়ে $x^2 - 8x = 0 \\Rightarrow x = 0, 8 \\Rightarrow a = 0, 24$!',
      '**সিমেট্রিক জোড়ায় চিহ্নের জাদু ($a + b + 1 = 0$):** $x^2 + ax + b = 0$ ও $x^2 + bx + a = 0$-এ সাধারণ মূল $x = 1$, এবং শর্ত $a + b + 1 = 0$ ($a+b = -1$)! আবার $x^2 - ax + b = 0$ ও $x^2 - bx + a = 0$-এ সাধারণ মূল $x = -1$, তবুও শর্ত একই $a + b + 1 = 0$!',
      '**$a = 0$ বাদ দিও না!** $x^2 - 11x + a = 0$ ও $x^2 - 14x + 2a = 0$-এ $a = 0$ হলে উভয়েরই একটি সাধারণ মূল $x = 0$ থাকে; তাই উত্তর শুধু $24$ নয়, $0, 24$।',
      '**অপর মূলদ্বয়ের অনুপাত (DU A 15-16):** দুটি নির্দিষ্ট সমীকরণ দিলে (যেমন $2x^2-7x+5=0$ ও $x^2-4x+3=0$) মিডল টার্ম করে সাধারণ মূল $\\beta=1$ বাদ দিয়ে সরাসরি $\\alpha, \\gamma$ নাও!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (অভিন্ন কি না দেখো): $3x^2-2x+4=0$ ও $9x^2-6x+12=0$-এর সহগ অনুপাত $1:3$ সমান $\\Rightarrow$ উভয় মূল সাধারণ।',
      'ধাপ ২ ($x^2$-এর সহগ সমান হলে): সমীকরণ (১) $-$ (২) করে রৈখিক সম্পর্ক থেকে $\\alpha$ বা $a$ বের করো।',
      'ধাপ ৩ (প্রতিস্থাপন): প্রাপ্ত মান ১ম সমীকরণে বসালেই অজানা ধ্রুবকের সব মান বের হয়ে আসে।',
      'ধাপ ৪ ($a_1 \\neq a_2$ হলে): বজ্রগুণন শর্ত $(a_1b_2-a_2b_1)(b_1c_2-b_2c_1) = (a_1c_2-a_2c_1)^2$ ব্যবহার করো।',
    ],
    whenAndUnits: [
      '$x^2 + ax + b = 0$ ও $x^2 + bx + a = 0$-এর একটি সাধারণ মূল থাকলে $a \\neq b$ হতে হবে (নইলে দুটি মূলই সাধারণ)।',
      'উভয় সমীকরণের অপর মূল দুটি $b$ ও $a$ হয়; তাই অপর মূলদ্বয় বিশিষ্ট সমীকরণটি হলো $x^2 + x + ab = 0$।',
      'উভয় সমীকরণের সাধারণ মূল থাকলে $(x^2\\text{-সহগ})$ সমান করে বিয়োগ করাই সবচেয়ে নির্ভুল পদ্ধতি।',
    ],
    backgroundConcept:
      'দুটি দ্বিঘাত সমীকরণের সাধারণ মূল $\\alpha$ উভয় সমীকরণকে সিদ্ধ করে বলে বজ্রগুণন করে $\\alpha^2$ ও $\\alpha$ অপসারণ করলে $(a_1b_2-a_2b_1)(b_1c_2-b_2c_1)=(a_1c_2-a_2c_1)^2$ শর্ত পাওয়া যায়।',
    referenceTable: {
      title: 'সাধারণ মূলের ৪টি কেস — ১-নজরে',
      headers: ['সমীকরণ জোড়া', 'সাধারণ মূল ($\\alpha$)', 'শর্ত / উত্তর'],
      rows: [
        { cells: ['উভয় মূল সাধারণ', 'দুটিই একই', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$'] },
        { cells: ['$x^2+ax+b=0,\\; x^2+bx+a=0$', '$\\alpha = 1$', '$a + b + 1 = 0$'] },
        { cells: ['$x^2-ax+b=0,\\; x^2-bx+a=0$', '$\\alpha = -1$', '$a + b + 1 = 0$'] },
        { cells: ['সাধারণ ১টি মূল ($a_1x^2+\\dots$)', '$\\alpha = \\frac{c_1a_2-c_2a_1}{a_1b_2-a_2b_1}$', '$(a_1b_2-a_2b_1)(b_1c_2-b_2c_1)=(a_1c_2-a_2c_1)^2$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 24-25 · GST A 23-24',
        problem: '$x^2 - 11x + a = 0$ এবং $x^2 - 14x + 2a = 0$ এর একটি সাধারণ মূল থাকলে $a$-এর মান কত?',
        steps: [
          { label: 'বিয়োগ করে $x^2$ বাদ', content: '$(x^2-11x+a)-(x^2-14x+2a)=0 \\implies 3x - a = 0 \\implies a = 3x$' },
          { label: '১ম সমীকরণে $a = 3x$', content: '$x^2 - 8x = 0 \\implies x = 0, 8 \\implies a = 3x = 0, 24$' },
        ],
        answer: '$0, 24$',
      },
      {
        source: 'CU A 23-24',
        problem: '$x^2 + a_1 x + b_1 = 0$ এবং $x^2 + b_1 x + a_1 = 0$ এর একটি সাধারণ মূল থাকলে $a_1 + b_1 = ?$',
        steps: [
          { label: 'বিয়োগ করে সাধারণ মূল', content: '$(a_1-b_1)x + (b_1-a_1) = 0 \\implies x = 1$ ($a_1 \\neq b_1$)' },
          { label: '$x = 1$ বসিয়ে শর্ত', content: '$1 + a_1 + b_1 = 0 \\implies a_1 + b_1 = -1$' },
        ],
        answer: '$-1$',
      },
    ],
    varsityTrap:
      '$x^2 - ax + b = 0$ ও $x^2 - bx + a = 0$-এ মাইনাস দেখে অনেকেই ভুল করে $a + b - 1 = 0$ দাগায় — আসলে এখানে সাধারণ মূল $-1$, তাই $(-1)^2 - a(-1) + b = 1 + a + b = 0$!',
    writtenTip:
      'লিখিত পরীক্ষায় $x^2+px+q=0$ ও $x^2+qx+p=0$-এর অপর মূলদ্বয়ের সমীকরণ চাইলে $\\alpha=1 \\Rightarrow \\beta=q, \\delta=p$ এবং $p+q=-1$ দেখিয়ে $x^2+x+pq=0$ প্রমাণ করবে।',
  },

  // =========================================================================
  // TYPE 75: দ্বিঘাত রাশির সর্বোচ্চ ও সর্বনিম্ন মান
  // =========================================================================
  {
    id: 75,
    chapterId: 'p2-ch04-polynomial',
    title: 'দ্বিঘাত রাশির সর্বোচ্চ ও সর্বনিম্ন মান ($c - \\frac{b^2}{4a}$)',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU A 23-24', 'JU A 22-23', 'CU A 19-20', 'DU A 02-03', 'RU H 12-13'],
    solvingCards: [
      {
        id: 'm204-t75-f1',
        label: 'সর্বোচ্চ ও সর্বনিম্ন মানের সুপার ফর্মুলা',
        latex:
          '{\\footnotesize \\begin{gathered} f(x) = ax^2 + bx + c \\\\ \\text{বিন্দু: } x = -\\tfrac{b}{2a} \\\\ f_{\\text{ext}} = c - \\tfrac{b^2}{4a} = \\tfrac{4ac - b^2}{4a} \\end{gathered}}',
        note: '$a>0$ হলে সর্বনিম্ন, $a<0$ হলে সর্বোচ্চ মান!',
      },
      {
        id: 'm204-t75-f2',
        label: 'পূর্ণবর্গ ও অন্তরীকরণ শর্টকাট',
        latex:
          '{\\footnotesize \\begin{gathered} f(x) = a(x - h)^2 + k \\\\ \\implies f_{\\text{ext}} = k \\; (x = h) \\\\ f\'(x) = 2ax + b = 0 \\Rightarrow x = -\\tfrac{b}{2a} \\end{gathered}}',
        note: '$(x-h)^2+k$ রূপে দেখলেই উত্তর $x=h$ ও মান $k$!',
      },
      {
        id: 'm204-t75-f3',
        label: '$a$-এর চিহ্ন অনুযায়ী সীমা',
        latex:
          '{\\footnotesize \\begin{gathered} a > 0 \\Rightarrow f_{\\min} = c - \\tfrac{b^2}{4a} \\\\ a < 0 \\Rightarrow f_{\\max} = c - \\tfrac{b^2}{4a} \\end{gathered}}',
        note: 'উল্টানো রাশি $c + bx - ax^2$-এ $a$ ঋণাত্মক ধরতে ভুলো না!',
      },
    ],
    speedShortcut:
      'দ্বিঘাত রাশি $ax^2+bx+c$-এর চরম মান $c - \\frac{b^2}{4a}$, যা পাওয়া যায় $x = -\\frac{b}{2a}$ বিন্দুতে!',
    smartLabel: 'সর্বোচ্চ ও সর্বনিম্ন মান স্মার্ট',
    mustKnowSummary: [
      '**মান চেয়েছে নাকি $x$-এর মান চেয়েছে (সবচেয়ে বড় ফাঁদ!):** প্রশ্ন ভালো করে পড়ো — "সর্বোচ্চ/ক্ষুদ্রতম মান কত?" বললে উত্তর $c - \\frac{b^2}{4a}$; কিন্তু "$x$-এর কোন মানের জন্য পাওয়া যাবে?" বললে উত্তর শুধু $x = -\\frac{b}{2a}$!',
      '**উল্টো সাজানো রাশিতে $a$-এর চিহ্ন:** $5 + 3x - x^2$-এ $a = -1,\\; b = 3,\\; c = 5$; তাই $c - \\frac{b^2}{4a} = 5 - \\frac{9}{-4} = 5 + \\frac{9}{4} = \\frac{29}{4}$ — মাইনাসে মাইনাসে প্লাস হয়!',
      '**পূর্ণবর্গ রূপ $(x - 2)^2 + 3$ দেখলেই ১ সেকেন্ডে উত্তর:** বর্গরাশি $(x-2)^2 \\ge 0$ সর্বনিম্ন হয় $0$ হলে, অর্থাৎ $x = 2$ বিন্দুতে ক্ষুদ্রতম মান $= 3$।',
      '**ক্যালকুলাস ব্যাকআপ ($f\'(x) = 0$):** সূত্র ভুলে গেলেও $f\'(x) = 0$ থেকে $x$ বের করে $f(x)$-এ বসালেই ৫ সেকেন্ডে উত্তর মিলবে (যেমন $-4x^2 + 4ax + b^2 \\Rightarrow -8x + 4a = 0 \\Rightarrow x = \\frac{a}{2} \\Rightarrow a^2 + b^2$)!',
      '**$a > 0$ হলে সর্বনিম্ন, $a < 0$ হলে সর্বোচ্চ:** $x^2$-এর সহগ ধনাত্মক হলে গ্রাফ ওপরমুখী $\\cup$ (সর্বনিম্ন মান থাকে), আর ঋণাত্মক হলে নিচমুখী $\\cap$ (সর্বোচ্চ মান থাকে)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সাজানো): রাশিটিকে $ax^2 + bx + c$ ক্রমে পড়ে $a, b, c$ চিহ্নসহ নাও।',
      'ধাপ ২ (প্রশ্নের দাবি দেখো): "$x$-এর কোন মান" চাইলে $-\\frac{b}{2a}$; আর "সর্বোচ্চ/ক্ষুদ্রতম মান" চাইলে $c - \\frac{b^2}{4a}$।',
      'ধাপ ৩ (ভগ্নাংশ হিসাব): $c - \\frac{b^2}{4a}$-তে $a$ ঋণাত্মক হলে সরাসরি $c + \\frac{b^2}{4|a|}$ যোগ করো।',
      'ধাপ ৪ (যাচাই): $x = -\\frac{b}{2a}$ বসিয়ে মুখেই মিলিয়ে নাও।',
    ],
    whenAndUnits: [
      'এই সূত্রটি কেবল $x \\in \\mathbb{R}$ (সব বাস্তব সংখ্যা) ডোমেনের জন্য প্রযোজ্য।',
      '$c - \\frac{b^2}{4a} = -\\frac{D}{4a}$, অর্থাৎ প্যারাবোলার শীর্ষবিন্দু $\\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)$-এর কোটিই চরম মান!',
      'JU A ইউনিটে প্রতি বছর এই টাইপ থেকে ১টি প্রশ্ন সরাসরি আসে — $5$ সেকেন্ডে নিশ্চিত ১ মার্ক!',
    ],
    backgroundConcept:
      '$ax^2+bx+c = a\\left(x+\\frac{b}{2a}\\right)^2 + \\left(c-\\frac{b^2}{4a}\\right)$ হওয়ায় বর্গপদ শূন্য হলেই $x=-\\frac{b}{2a}$ বিন্দুতে চরম মান $c-\\frac{b^2}{4a}$ অর্জিত হয়।',
    referenceTable: {
      title: 'দ্বিঘাত রাশির চরম মানের দ্রুত রেফারেন্স',
      headers: ['রাশির ধরন', 'চরম মানের ধরন', 'কোন $x$-এ?', 'চরম মান'],
      rows: [
        { cells: ['$x^2 + bx + c$', 'সর্বনিম্ন', '$x = -\\frac{b}{2}$', '$c - \\frac{b^2}{4}$'] },
        { cells: ['$c + bx - x^2$', 'সর্বোচ্চ', '$x = \\frac{b}{2}$', '$c + \\frac{b^2}{4}$'] },
        { cells: ['$ax^2 + bx + c\\; (a>0)$', 'সর্বনিম্ন', '$x = -\\frac{b}{2a}$', '$c - \\frac{b^2}{4a}$'] },
        { cells: ['$ax^2 + bx + c\\; (a<0)$', 'সর্বোচ্চ', '$x = -\\frac{b}{2a}$', '$c + \\frac{b^2}{4|a|}$'] },
        { cells: ['$a(x-h)^2 + k$', '$a>0$ ন্যূনতম / $a<0$ সর্বোচ্চ', '$x = h$', '$k$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 23-24 · JU A 22-23',
        problem: '$x$ বাস্তব হলে $5 + 3x - x^2$ রাশিটির সর্বোচ্চ মান কোনটি?',
        steps: [
          { label: 'সহগ চিহ্নিত', content: '$a = -1,\\; b = 3,\\; c = 5$' },
          { label: 'সূত্রে বসানো $c - \\frac{b^2}{4a}$', content: '$5 - \\frac{3^2}{4(-1)} = 5 + \\frac{9}{4} = \\frac{29}{4}$' },
        ],
        answer: '$\\frac{29}{4}$',
      },
      {
        source: 'DU A 02-03 · JU A 17-18',
        problem: '$x$-এর মান বাস্তব হলে $-4x^2 + 4ax + b^2$ এর সর্বোচ্চ মান কোনটি?',
        steps: [
          { label: 'চরম মানের সূত্র', content: '$C - \\frac{B^2}{4A} = b^2 - \\frac{(4a)^2}{4(-4)}$' },
          { label: 'সরলীকরণ', content: '$b^2 + \\frac{16a^2}{16} = a^2 + b^2$' },
        ],
        answer: '$a^2 + b^2$',
      },
    ],
    varsityTrap:
      '$f(x) = (x-2)^2 + 3$ প্রশ্নে "ক্ষুদ্রতম মানের জন্য $x$-এর মান কত?" চাইলে উত্তর $2$, ক্ষুদ্রতম মান $3$ দাগিও না!',
    writtenTip:
      'লিখিত পরীক্ষায় $ax^2+bx+c = a\\left(x+\\frac{b}{2a}\\right)^2 + \\left(c-\\frac{b^2}{4a}\\right)$ পূর্ণবর্গ সাজিয়ে বা $f\'(x)=0, f\'\'(x)$ চিহ্ন দেখিয়ে দুইভাবেই পূর্ণ নম্বর পাওয়া যায়।',
  },
];
