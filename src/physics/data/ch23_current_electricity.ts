import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

/**
 * Physics 2nd Paper — Chapter 3: চল তড়িৎ (Current Electricity)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/physics/PHYSICS_INSTRUCTION.md.
 */
export const CH23_CURRENT_ELECTRICITY_META: PhysicsChapterMeta = {
  id: 'p2-ch03-current-electricity',
  nameBn: 'চল তড়িৎ',
  nameEn: 'Current Electricity',
  paperInfo: 'পদার্থবিজ্ঞান ২য় পত্র · অধ্যায় ৩',
  examHighlight: 'JnU · JU · RU · GST · CU · প্রতি বছর ২–৪টি প্রশ্ন',
  typeCount: 8,
  shortDesc:
    'তাড়নবেগ, ও’মের সূত্র, রোধ (n²R), কালার কোড, কোষের r, জুল তাপ, বাল্ব ক্ষমতা, বিদ্যুৎ বিল, শান্ট ও হুইটস্টোন ব্রিজ।',
};

export const CH23_CURRENT_ELECTRICITY_TYPES: readonly PhysicsTypeItem[] = [
  // =========================================================================
  // TYPE 72: তড়িৎ প্রবাহ, তাড়নবেগ ও ও'মের সূত্র
  // =========================================================================
  {
    id: 72,
    chapterId: 'p2-ch03-current-electricity',
    title: 'তড়িৎ প্রবাহ ($I=Q/t$), তাড়নবেগ ($v_d$) ও ও’মের সূত্র',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JnU A 25-26', 'JU A 24-25', 'RU C 22-23', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'ce72-drift',
        label: 'তড়িৎ প্রবাহ ও তাড়নবেগ',
        latex: String.raw`\begin{gathered} I = \frac{Q}{t} = \frac{ne}{t} \\ J = \frac{I}{A} = nev_d \Rightarrow v_d = \frac{J}{ne} \end{gathered}`,
        note: 'ইলেকট্রন চার্জ $e = 1.6\\times 10^{-19}\\text{ C}$',
      },
      {
        id: 'ce72-ohm',
        label: 'ও’মের সূত্র ও $I$-$V$ ঢাল',
        latex: String.raw`\begin{gathered} I \propto V\;(T\text{ স্থির}),\quad V = IR \\ I\text{-}V\text{ ঢাল} = \frac{1}{R},\quad V\text{-}I\text{ ঢাল} = R \end{gathered}`,
        note: 'ধাতব পরিবাহীর $I$-$V$ লেখচিত্র মূলবিন্দুগামী সরলরেখা',
      },
      {
        id: 'ce72-ohmic',
        label: 'ওহমিক, অ-ওহমিক ও AC ফ্রিকোয়েন্সি',
        latex: String.raw`\begin{gathered} {\small \text{ওহমিক: ধাতব তার, রোধক}} \\ {\small \text{অ-ওহমিক: অর্ধপরিবাহী, ধারক}} \\ {\small X_C = \frac{1}{2\pi f C},\quad f_{\text{গৃহ}} = 50\text{ Hz}} \end{gathered}`,
        note: 'উচ্চ ফ্রিকোয়েন্সিতে ধারক শর্ট সার্কিট হয়',
      },
    ],
    speedShortcut:
      '$t=\\frac{ne}{I}$ ও $v_d=\\frac{J}{ne}$-এ $10^{-19}$ আগে কাটো; $V=IR$ এবং অর্ধপরিবাহী/ধারক অ-ওহমিক!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: তাড়নবেগে $n\\cdot e$-এর $10^{19}$ ও $10^{-19}$ সরাসরি কেটে যায়, বাকি থাকে শুধু সহজ ভাগ।',
      'ধাপ ২: সময় মিনিটে থাকলে $60$ এবং ঘণ্টায় থাকলে $3600$ দিয়ে গুণ করে $Q=It$ বের করো।',
      'ধাপ ৩: ও’মের সূত্র কেবল স্থির তাপমাত্রার ধাতব পরিবাহীতে প্রযোজ্য—অর্ধপরিবাহী ও ধারকে নয়।',
    ],
    whenAndUnits: [
      'তড়িৎ প্রবাহ $I$ ($\\text{A}$), চার্জ $Q$ ($\\text{C}$), প্রবাহ ঘনত্ব $J$ ($\\text{A m}^{-2}$), তাড়নবেগ $v_d$ ($\\text{m s}^{-1}$)।',
      'খুব উচ্চ ফ্রিকোয়েন্সিতে $f\\to\\infty \\Rightarrow X_C = \\frac{1}{2\\pi fC}\\to 0$, তাই ধারক শর্ট সার্কিট হিসেবে কাজ করে।',
    ],
    backgroundConcept:
      'পরিবাহীর ভেতরে মুক্ত ইলেকট্রনের প্রবাহই তড়িৎ প্রবাহ; প্রচলিত প্রবাহের দিক ইলেকট্রন প্রবাহের বিপরীত।\nস্থির তাপমাত্রায় বিভব পার্থক্য বাড়ালে প্রবাহ সমানুপাতে বাড়ে ($I\\propto V$), যা ও’মের সূত্র।',
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: 'কোনো পরিবাহীর মধ্য দিয়ে $20$টি ইলেকট্রন কত সময়ে প্রবাহিত হলে $2\\text{ mA}$ তড়িৎ প্রবাহ পাওয়া যাবে?',
        steps: [
          { label: 'চার্জ ও সূত্র', content: '$t = \\frac{ne}{I} = \\frac{20 \\times 1.6\\times 10^{-19}}{2\\times 10^{-3}}$' },
          { label: 'হিসাব', content: '$t = 10 \\times 1.6\\times 10^{-16} = 1.6\\times 10^{-15}\\text{ s}$' },
        ],
        answer: '$1.6\\times 10^{-15}\\text{ s}$',
      },
      {
        source: 'RU C 22-23',
        problem: 'তামার তারে $n = 3\\times 10^{19}\\text{ m}^{-3}$ ও $J = 1.65\\times 10^6\\text{ A m}^{-2}$ হলে তাড়নবেগ কত?',
        steps: [
          { label: 'সূত্র', content: '$v_d = \\frac{J}{ne} = \\frac{1.65\\times 10^6}{3\\times 10^{19}\\times 1.6\\times 10^{-19}}$' },
          { label: 'সরল ভাগ', content: '$v_d = \\frac{1.65\\times 10^6}{4.8} = 3.4375\\times 10^5\\text{ m s}^{-1}$' },
        ],
        answer: '$3.437\\times 10^5\\text{ m s}^{-1}$',
      },
    ],
    varsityTrap:
      '$V\\propto I$ নয়—ও’মের সূত্রের প্রমিত বিবৃতি হলো $I\\propto V$ (বিভব কারণ, প্রবাহ ফল); আর মিলিঅ্যাম্পিয়ারে $10^{-3}$ বসাতে ভুলো না!',
  },

  // =========================================================================
  // TYPE 73: রোধ, টেনে n-গুণ (n²R) ও আপেক্ষিক রোধ
  // =========================================================================
  {
    id: 73,
    chapterId: 'p2-ch03-current-electricity',
    title: 'রোধ ($R=\\rho L/A$), টেনে $n$-গুণ ($n^2 R$) ও আপেক্ষিক রোধ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'KhU B 25-26', 'JU A 24-25', 'RU C 23-24'],
    solvingCards: [
      {
        id: 'ce73-res',
        label: 'রোধ, আপেক্ষিক রোধ ও পরিবাহিতা',
        latex: String.raw`\begin{gathered} R = \rho\frac{L}{A} = \frac{4\rho L}{\pi d^2},\quad G = \frac{1}{R} \\ \rho = \frac{RA}{L}\;(\Omega\cdot\text{m}) \end{gathered}`,
        note: '$\\rho$ শুধু উপাদান ও তাপমাত্রায় নির্ভরশীল',
      },
      {
        id: 'ce73-stretch',
        label: 'সম-আয়তনে তার টানলে ($n$-গুণ)',
        latex: String.raw`\begin{gathered} {\small L'=nL \Rightarrow R'=n^2 R} \\ {\small r'=kr \Rightarrow R'=\frac{R}{k^4}} \\ {\small R_1=R_2 \Rightarrow \frac{r_1}{r_2}=\frac{d_1}{d_2}=\sqrt{\frac{L_1}{L_2}}} \end{gathered}`,
        note: 'দৈর্ঘ্য ও ব্যাস উভয় $k$-গুণ হলে $R\'=R/k$',
      },
      {
        id: 'ce73-temp',
        label: 'উষ্ণতা সহগ ($\\alpha$) ও তাপমাত্রা',
        latex: String.raw`\begin{gathered} R_t = R_0(1+\alpha t) \\ {\small \text{ধাতু }(\alpha>0): T\uparrow \Rightarrow R\uparrow} \\ {\small \text{অর্ধপরিবাহী }(\alpha<0): T\uparrow \Rightarrow R\downarrow} \end{gathered}`,
        note: '$\\alpha$-এর একক ${}^\\circ\\text{C}^{-1}$ বা $\\text{K}^{-1}$',
      },
    ],
    speedShortcut:
      'আয়তন স্থির রেখে টেনে $n$-গুণ করলে $R\'=n^2 R$; একই উপাদানের তারে দৈর্ঘ্য-ব্যাস বদলালেও $\\rho$ অপরিবর্তিত!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: “টেনে $n$-গুণ” বা “আয়তন অপরিবর্তিত রেখে $n$-গুণ” দেখলেই সরাসরি $R\'=n^2R$ বসাও।',
      'ধাপ ২: দৈর্ঘ্য $k$-গুণ এবং ব্যাস/ব্যাসার্ধও $k$-গুণ হলে $R \\propto \\frac{L}{d^2} \\Rightarrow R\'=\\frac{k}{k^2}R=\\frac{R}{k}$।',
      'ধাপ ৩: সমান রোধের একই ধাতুর দুটি তারে $d_1:d_2 = r_1:r_2 = \\sqrt{L_1:L_2}$ (বর্গমূল নাও)।',
      'ধাপ ৪: দৈর্ঘ্য/ক্ষেত্রফল যতই বদলাক, উপাদান ও তাপমাত্রা এক থাকলে আপেক্ষিক রোধ $\\rho$ একই থাকে!',
    ],
    whenAndUnits: [
      'রোধের একক $\\Omega$, আপেক্ষিক রোধের একক $\\Omega\\cdot\\text{m}$, পরিবাহিতা $G=1/R$-এর একক সিমেন্স ($\\text{S}$ বা $\\Omega^{-1}$)।',
      'ভরের ঘনত্ব $d_{\\text{mass}}$ ও ভর $m$ দেওয়া থাকলে আয়তন $V=m/d_{\\text{mass}}$ এবং $A=V/L$ থেকে $R=\\rho L/A$ নাও।',
    ],
    backgroundConcept:
      'তার টেনে $n$-গুণ লম্বা করলে আয়তন $AL$ স্থির রাখতে ক্ষেত্রফল $A/n$ হয়, তাই $R\'=\\rho\\frac{nL}{A/n}=n^2R$।\nরোধ দৈর্ঘ্য, ক্ষেত্রফল, তাপমাত্রা ও উপাদানের উপর নির্ভর করে—আয়তন বা তড়িৎ প্রবাহের উপর নয়।',
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: '$9\\,\\Omega$ রোধের তারের আয়তন অপরিবর্তিত রেখে তিনগুণ লম্বা করলে নতুন রোধ কত?',
        steps: [
          { label: '$n^2 R$ শর্টকাট', content: '$n = 3,\\; R = 9\\,\\Omega$' },
          { label: 'গুণফল', content: '$R\' = 3^2 \\times 9 = 81\\,\\Omega$' },
        ],
        answer: '$81\\,\\Omega$',
      },
      {
        source: 'JU 25-26',
        problem: 'একই উপাদানের সমান রোধবিশিষ্ট দুটি রোধকের দৈর্ঘ্যের অনুপাত $4:1$ হলে ব্যাসের অনুপাত কত?',
        steps: [
          { label: 'বর্গমূল সূত্র', content: '$\\frac{d_1}{d_2} = \\sqrt{\\frac{L_1}{L_2}} = \\sqrt{\\frac{4}{1}} = 2:1$' },
        ],
        answer: '$2:1$',
      },
    ],
    varsityTrap:
      'দৈর্ঘ্য দ্বিগুণ ও ব্যাস অর্ধেক করলে “আপেক্ষিক রোধ” কত গুণ হবে—অপশনে $4$-গুণ দেখে ফাঁদে পোড়ো না, উত্তর **একই থাকবে**!',
  },

  // =========================================================================
  // TYPE 74: কালার কোড ও রোধের সমবায়
  // =========================================================================
  {
    id: 74,
    chapterId: 'p2-ch03-current-electricity',
    title: 'কালার কোড (B B ROY) ও রোধের সমবায় (ত্রিভুজ, কাটা-তার)',
    tier: 'medium',
    varsityTags: ['JnU', 'GST', 'RU', 'JU', 'CU'],
    examTags: ['JnU A 25-26', 'GST A 25-26', 'BUP 25-26', 'DU A 25-26'],
    solvingCards: [
      {
        id: 'ce74-color',
        label: '৪-ব্যান্ড কালার কোড',
        latex: String.raw`\begin{gathered} R = (AB \times 10^C) \pm D\% \\ {\small \text{সোনালী: }10^{-1},\,\pm 5\%} \\ {\small \text{রুপালী: }10^{-2},\,\pm 10\%} \end{gathered}`,
        note: 'B-B-R-O-Y-G-B-V-G-W = $0..9$',
      },
      {
        id: 'ce74-combo',
        label: 'শ্রেণি ও সমান্তরাল সমবায়',
        latex: String.raw`\begin{gathered} R_s = R_1+R_2,\quad R_p = \frac{R_1 R_2}{R_1+R_2} \\ {\small R_p < R_{\min},\quad n\text{ সমান সমান্তরাল} = \frac{R}{n}} \end{gathered}`,
        note: 'সমান্তরালে $0\\,\\Omega$ থাকলে তুল্য রোধ $= 0\\,\\Omega$',
      },
      {
        id: 'ce74-shapes',
        label: 'কাটা তার ও সমবাহু ত্রিভুজ হ্যাক',
        latex: String.raw`\begin{gathered} {\small n\text{ টুকরা সমান্তরালে: } R_p = \frac{R}{n^2}} \\ {\small \text{সমবাহু ত্রিভুজের এক বাহু: } R_{\text{eq}} = \frac{2}{9}R} \end{gathered}`,
        note: '$27\\,\\Omega$ ত্রিভুজ $\\Rightarrow \\frac{2}{9}(27)=6\\,\\Omega$!',
      },
    ],
    speedShortcut:
      '$n$ টুকরা সমান্তরালে $=\\frac{R}{n^2}$; সমবাহু ত্রিভুজে $=\\frac{2}{9}R$; সমান্তরালে তুল্য রোধ সর্বদা ক্ষুদ্রতম রোধের চেয়ে কম!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১ (কালার কোড): B(কালো 0)-B(বাদামী 1)-R(লাল 2)-O(কমলা 3)-Y(হলুদ 4)-G(সবুজ 5)-B(নীল 6)-V(বেগুনী 7)-G(ধূসর 8)-W(সাদা 9)।',
      'ধাপ ২ (ত্রিভুজ তার): মোট রোধ $R$ হলে প্রতি বাহু $R/3$; এক বাহুর দুপ্রান্তে $(R/3) \\parallel (2R/3) = \\frac{2}{9}R$।',
      'ধাপ ৩ (কেটে সমান্তরাল): $R$ রোধকে $n$ সমান ভাগে কাটলে প্রতি ভাগ $R/n$, সমান্তরালে $\\frac{R/n}{n} = \\frac{R}{n^2}$।',
      'ধাপ ৪ (দুটি রোধের ৪ মান): $R_1, R_2$ দিয়ে পাওয়া $4$ মানের সর্বোচ্চ $=R_s$, সর্বনিম্ন $=R_p$, মাঝের দুটিই $R_1, R_2$!',
    ],
    whenAndUnits: [
      'সমান্তরালে ২টি ভিন্ন রোধে $R_p$ সবসময় ছোট রোধটির চেয়েও কম হয়—যেমন $20\\,\\Omega \\parallel 1000\\,\\Omega < 20\\,\\Omega$।',
      'সমান্তরালে একটি $0\\,\\Omega$ (শর্ট) শাখা থাকলে বাকি সব রোধ যত বড়ই হোক তুল্য রোধ সরাসরি $0\\,\\Omega$।',
    ],
    backgroundConcept:
      'কার্বন রোধকের গায়ে প্রথম দুটি ব্যান্ড অঙ্ক ($A, B$), তৃতীয় ব্যান্ড গুণক ($10^C$) এবং চতুর্থ ব্যান্ড সহনশীলতা ($\\pm D\\%$) বোঝায়।\nসমান্তরাল সমবায়ে বিভব সমান ও প্রবাহ ভাগ হয়; শ্রেণি সমবায়ে প্রবাহ সমান ও বিভব ভাগ হয়।',
    referenceTable: {
      title: 'রোধের কালার কোড মাস্টার টেবিল (B B ROY Good Boy Very Good Worker)',
      headers: ['রং', 'অঙ্ক', 'গুণক', 'সহনশীলতা'],
      rows: [
        { cells: ['কালো (Black)', '0', '$10^0$', '—'] },
        { cells: ['বাদামী (Brown)', '1', '$10^1$', '$\\pm 1\\%$'] },
        { cells: ['লাল (Red)', '2', '$10^2$', '$\\pm 2\\%$'] },
        { cells: ['কমলা (Orange)', '3', '$10^3$', '—'] },
        { cells: ['হলুদ (Yellow)', '4', '$10^4$', '—'] },
        { cells: ['সবুজ (Green)', '5', '$10^5$', '—'] },
        { cells: ['নীল / বেগুনী / ধূসর / সাদা', '6 / 7 / 8 / 9', '$10^6..10^9$', '—'] },
        { cells: ['সোনালী / রুপালী / বর্ণহীন', '—', '$10^{-1} / 10^{-2}$', '$\\pm 5\\% / \\pm 10\\% / \\pm 20\\%$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: 'একটি $3\\,\\Omega$ রোধের তারকে সমবাহু ত্রিভুজের আকারে বাঁকালে এক বাহুর দুই প্রান্তের তুল্য রোধ কত?',
        steps: [
          { label: 'ত্রিভুজ হ্যাক', content: '$R_{\\text{eq}} = \\frac{2}{9}R = \\frac{2}{9} \\times 3 = \\frac{2}{3}\\,\\Omega$' },
        ],
        answer: '$\\frac{2}{3}\\,\\Omega$',
      },
      {
        source: 'JnU A 25-26',
        problem: 'রোধের ব্যান্ডে লাল, লাল, বাদামী রং থাকলে রোধের মান কত?',
        steps: [
          { label: 'কোড বসানো', content: 'লাল $=2$, লাল $=2$, বাদামী $=10^1$' },
          { label: 'মান', content: '$R = 22 \\times 10^1 = 220\\,\\Omega$' },
        ],
        answer: '$220\\,\\Omega$',
      },
    ],
    varsityTrap:
      'তার টেনে দ্বিগুণ করে তারপর সমান $2$ ভাগে কেটে সমান্তরালে দিলে আগে $R\'=4R$, পরে $4R/2^2 = R$—দুটি ধাপ একসাথে না গুলিয়ে পরপর করো!',
  },

  // =========================================================================
  // TYPE 75: কোষের E, অভ্যন্তরীণ রোধ (r) ও বিভব-প্রবাহ বিভাজন
  // =========================================================================
  {
    id: 75,
    chapterId: 'p2-ch03-current-electricity',
    title: 'কোষের $E$, অভ্যন্তরীণ রোধ ($r$) ও বিভব-প্রবাহ বিভাজন',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'GST', 'JnU'],
    examTags: ['RU C 25-26', 'JU A 24-25', 'RU C 23-24', 'DU A 21-22'],
    solvingCards: [
      {
        id: 'ce75-cell',
        label: 'কোষ ও অভ্যন্তরীণ রোধ ($r$)',
        latex: String.raw`\begin{gathered} I = \frac{E}{R+r},\quad E = V + Ir \\ r = \frac{E-V}{I} = R\left(\frac{E-V}{V}\right) \end{gathered}`,
        note: 'মুক্ত বর্তনীতে ($I=0$) $E=V$; আদর্শ কোষে $r=0$',
      },
      {
        id: 'ce75-series',
        label: 'কোষের শ্রেণি ও দুই-রোধ অনুপাত',
        latex: String.raw`\begin{gathered} I = \frac{nE}{R+nr}\;(\text{শ্রেণি কোষ}) \\ {\small \frac{I_2}{I_1} = \frac{R_1+r}{R_2+r}} \end{gathered}`,
        note: 'সম-বিভবে $I \\propto \\frac{1}{R}$ সরাসরি অনুপাত নাও',
      },
      {
        id: 'ce75-div',
        label: 'ভোল্টেজ ও কারেন্ট ডিভাইডার',
        latex: String.raw`\begin{gathered} {\small V_1 = \frac{R_1}{R_1+R_2}V\;(\text{শ্রেণি})} \\ {\small I_1 = \frac{R_2}{R_1+R_2}I\;(\text{সমান্তরাল})} \end{gathered}`,
        note: 'সমান্তরালে কম রোধে বেশি প্রবাহ, বিভব সমান!',
      },
    ],
    speedShortcut:
      '$V=E/2$ হলে $r=R$; মুক্ত বর্তনীতে $E=V$; শ্রেণিতে $V\\propto R$, সমান্তরালে $I\\propto 1/R$ ও $V$ সমান!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১ (অর্ধ-বিভব ট্রিক): যদি $V = \\frac{E}{2}$ হয় (যেমন $12\\text{ V}\\to 6\\text{ V}$), তাহলে সরাসরি $r = R$!',
      'ধাপ ২ (অভ্যন্তরীণ রোধ): $I$ দেওয়া থাকলে $r=\\frac{E-V}{I}$; শুধু $R,E,V$ থাকলে $r=R\\frac{E-V}{V}$।',
      'ধাপ ৩ (প্রবাহ বিভাজক): $R_1 \\parallel R_2$ হলে $R_1$-এর প্রবাহ বের করতে উপরে **বিপরীত রোধ** $R_2$ বসাও।',
      'ধাপ ৪ (প্রবাহ কমে যাওয়া): শ্রেণিতে $R_x$ যোগে $I_1:I_2=a:b$ হলে $\\frac{R+R_x}{R}=\\frac{a}{b}$ থেকে $R$ পাও।',
    ],
    whenAndUnits: [
      'তড়িচ্চালক বল $E$ ও প্রান্তীয় বিভব $V$-এর একক ভোল্ট ($\\text{V} = \\text{J C}^{-1}$); $E$-এর ধারণা দেন ফ্যারাডে।',
      'সমান্তরালে যুক্ত একাধিক রোধের প্রতিটির দুই প্রান্তে বিভব পার্থক্য একই থাকে ($V$ ধ্রুবক)।',
    ],
    backgroundConcept:
      'কোষের ভেতরে $Ir$ বিভব পতন (নষ্ট ভোল্ট) হওয়ায় প্রান্তীয় বিভব $V = E - Ir$ সর্বদা $E$-এর চেয়ে কম (যখন $I>0$)।\nঅ্যামিটারকে শ্রেণিতে বসালে এর রোধ $R_m$ মোট রোধে যোগ হয়: $I = \\frac{E}{R+R_m}$।',
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$E=12\\text{ V}$ ব্যাটারিতে $5\\,\\Omega$ রোধ যুক্ত করলে বিভব $6\\text{ V}$ হয়। অভ্যন্তরীণ রোধ $r$ কত?',
        steps: [
          { label: 'অর্ধ-বিভব শর্টকাট', content: '$V = 6\\text{ V} = \\frac{E}{2} \\Rightarrow r = R = 5\\,\\Omega$' },
        ],
        answer: '$5\\,\\Omega$',
      },
      {
        source: 'JU A 24-25',
        problem: '$1.5\\text{ V}$ ও $1\\,\\Omega$ অভ্যন্তরীণ রোধের $10$টি কোষ শ্রেণিতে $150\\,\\Omega$ রোধে যুক্ত করলে $I$ কত?',
        steps: [
          { label: 'শ্রেণি কোষ সূত্র', content: '$I = \\frac{nE}{R+nr} = \\frac{10\\times 1.5}{150+10\\times 1} = \\frac{15}{160} = \\frac{3}{32}\\text{ A}$' },
        ],
        answer: '$\\frac{3}{32}\\text{ A}$',
      },
    ],
    varsityTrap:
      'সমান্তরাল রোধ $15\\,\\Omega, 50\\,\\Omega, 60\\,\\Omega$ এর সাথে $250\\text{ V}$ কোষ যুক্ত করলে $50\\,\\Omega$-এর বিভব হিসাব করতে যেয়ো না—সমান্তরালে সবগুলোর বিভব সরাসরি $250\\text{ V}$!',
  },

  // =========================================================================
  // TYPE 76: তড়িৎ তাপ (H=I²Rt) ও জুল-ক্যালরি রূপান্তর
  // =========================================================================
  {
    id: 76,
    chapterId: 'p2-ch03-current-electricity',
    title: 'তড়িৎ তাপ ($H=I^2Rt=\\frac{V^2}{R}t$) ও জুল-ক্যালরি রূপান্তর',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'BUP FST 24-25', 'JU A 24-25', 'RU C 20-21'],
    solvingCards: [
      {
        id: 'ce76-joule',
        label: 'জুলের তাপীয় সূত্র (৪ রূপ)',
        latex: String.raw`\begin{gathered} H = I^2Rt = VIt = \frac{V^2}{R}t = Pt \\ H_{\text{cal}} = \frac{H}{4.2} = 0.24\,H \end{gathered}`,
        note: '১ জুল $= 0.24\\text{ cal}$, ১ ক্যালরি $= 4.2\\text{ J}$',
      },
      {
        id: 'ce76-water',
        label: 'পানি/ধাতু উত্তপ্ত করা',
        latex: String.raw`\begin{gathered} I^2Rt = Pt = ms\Delta\theta \\ {\small s_{\text{পানি}} = 4200\text{ J kg}^{-1}\text{K}^{-1}} \end{gathered}`,
        note: 'সময় $t$ সর্বদা সেকেন্ডে বসাও',
      },
      {
        id: 'ce76-ratio',
        label: 'তাপ অনুপাত ও তাপ-তড়িৎ ক্রিয়া',
        latex: String.raw`\begin{gathered} {\small I\text{ স্থির} \Rightarrow H\propto R;\quad V\text{ স্থির} \Rightarrow H\propto \frac{1}{R}} \\ {\small \text{সিবেক: ব্যাটারিহীন তাপ-তড়িৎ}} \\ {\small \text{থমসন: অসম উত্তপ্ত পরিবাহী}} \end{gathered}`,
        note: 'স্থির $V$-এ সম-ভরের তারে $H \\propto 1/L^2$',
      },
    ],
    speedShortcut:
      'জুল থেকে ক্যালরি করতে $4.2$ দিয়ে ভাগ (বা $0.24$ গুণ); সম-প্রবাহে $H\\propto R$, সম-বিভবে $H\\propto 1/R$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: অপশন জুলে চাইলে $H=I^2Rt=VIt$; ক্যালরিতে চাইলে $4.2$ দিয়ে ভাগ বা $0.24$ দিয়ে গুণ করো।',
      'ধাপ ২: সময় মিনিটে থাকলে $60$ দিয়ে গুণ করে সেকেন্ডে নিতে ভুলো না।',
      'ধাপ ৩: দুটি তারের উপাদান ও ভর সমান ($V=AL$ স্থির) হলে $R\\propto L^2$, তাই স্থির $V$-এ $H\\propto \\frac{1}{R}\\propto \\frac{1}{L^2}$।',
      'ধাপ ৪: সিবেক ক্রিয়ায় ২ ভিন্ন ধাতুর সংযোগস্থলের তাপমাত্রা পার্থক্যে ব্যাটারি ছাড়াই প্রবাহ চলে; থমসন ক্রিয়ায় অসম উত্তপ্ত পরিবাহীতে তাপ উদ্ভব ও শোষণ হয়।',
    ],
    whenAndUnits: [
      'জুলের ৩টি সূত্র: $H\\propto I^2$, $H\\propto R$, $H\\propto t \\Rightarrow H\\propto I^2Rt$।',
      'তাপমাত্রা পার্থক্য $\\Delta\\theta$ সেলসিয়াস ও কেলভিনে একই মান দেয়।',
    ],
    backgroundConcept:
      'পরিবাহীর রোধ অতিক্রম করতে বৈদ্যুতিক শক্তি $W=VIt=I^2Rt$ সম্পূর্ণরূপে তাপশক্তিতে রূপান্তরিত হয়।\nতাপ-তড়িৎ ক্রিয়ায় (সিবেক, পেল্টিয়ার, থমসন) তাপমাত্রার পার্থক্য ও তড়িৎ প্রবাহ পরস্পরে রূপান্তরিত হয়।',
    solvedExamples: [
      {
        source: 'JU A 23-24',
        problem: '$100\\,\\Omega$ রোধে $5.25\\text{ s}$ ধরে $2\\text{ A}$ প্রবাহ চললে কত ক্যালরি তাপ উৎপন্ন হয়?',
        steps: [
          { label: 'জুলে তাপ', content: '$H = I^2Rt = 2^2 \\times 100 \\times 5.25 = 2100\\text{ J}$' },
          { label: 'ক্যালরিতে রূপান্তর', content: '$H_{\\text{cal}} = \\frac{2100}{4.2} = 500\\text{ cal}$' },
        ],
        answer: '$500\\text{ cal}$',
      },
      {
        source: 'JU A 24-25',
        problem: 'একই উপাদান ও ভরের দুটি তারের দৈর্ঘ্য $4:1$। সমান বিভবে উৎপন্ন তাপের অনুপাত কত?',
        steps: [
          { label: 'রোধের অনুপাত', content: 'ভর সমান $\\Rightarrow R\\propto L^2 \\Rightarrow R_1:R_2 = 16:1$' },
          { label: 'তাপের অনুপাত', content: 'সমান $V$-এ $H\\propto \\frac{1}{R} \\Rightarrow H_1:H_2 = 1:16$' },
        ],
        answer: '$1:16$',
      },
    ],
    varsityTrap:
      'প্রশ্নে $I$ স্থির থাকলে $H_s:H_p = R_s:R_p = 4:1$, কিন্তু $V$ স্থির থাকলে $H_s:H_p = 1:4$—কোন রাশিটি স্থির তা আগে দেখে নাও!',
  },

  // =========================================================================
  // TYPE 77: বৈদ্যুতিক ক্ষমতা, বাল্বের রোধ ও নিরাপদ বাল্ব সংখ্যা
  // =========================================================================
  {
    id: 77,
    chapterId: 'p2-ch03-current-electricity',
    title: 'বৈদ্যুতিক ক্ষমতা ($P=VI=\\frac{V^2}{R}$), বাল্ব ও নিরাপদ সংখ্যা',
    tier: 'high',
    varsityTags: ['CU', 'JU', 'GST', 'RU', 'JnU'],
    examTags: ['CU A 25-26', 'KhU A 25-26', 'GST A 24-25', 'CU A 24-25'],
    solvingCards: [
      {
        id: 'ce77-power',
        label: 'ক্ষমতা ও বাল্বের রোধ',
        latex: String.raw`\begin{gathered} P = VI = I^2R = \frac{V^2}{R} \\ R = \frac{V^2}{P},\quad I = \frac{P}{V} \end{gathered}`,
        note: 'যান্ত্রিক ক্ষমতা $P = Fv = \\frac{W}{t}$',
      },
      {
        id: 'ce77-ratio',
        label: 'বাল্বের রোধ ও প্রবাহ অনুপাত',
        latex: String.raw`\begin{gathered} {\small \text{একই }V: R \propto \frac{1}{P}\;(\text{বেশি W = কম }R)} \\ {\small \text{একই }P: \frac{R_1}{R_2} = \left(\frac{V_1}{V_2}\right)^2} \end{gathered}`,
        note: 'হিটার ($1000\\text{ W}$)-এর রোধ বাতির চেয়ে কম!',
      },
      {
        id: 'ce77-bulbs',
        label: 'বাড়ির মিটারে নিরাপদ বাল্ব',
        latex: String.raw`\begin{gathered} P_{\max} = V I_{\max} \\ n = \left\lfloor\frac{V I_{\max}}{P_{\text{bulb}}}\right\rfloor \end{gathered}`,
        note: 'দশমিক এলে সবসময় নিচের পূর্ণসংখ্যা নাও',
      },
    ],
    speedShortcut:
      'নিরাপদ বাল্ব $n=\\lfloor\\frac{VI}{P}\\rfloor$; বাল্বের রোধ $R=\\frac{V^2}{P}$; একই ভোল্টেজে হিটারের ক্ষমতা বেশি তাই রোধ সবচেয়ে কম!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১ (নিরাপদ বাল্ব): $220\\text{ V}-10\\text{ A}$ মিটারে $40\\text{ W}$ বাতি $\\Rightarrow \\frac{2200}{40} = 55$টি; $11.5$ এলে নিরাপদ সংখ্যা $11$টি!',
      'ধাপ ২ (বাল্বের রোধ): $200\\text{ V}-40\\text{ W} \\Rightarrow R = \\frac{40000}{40} = 1000\\,\\Omega$; $220\\text{ V}-100\\text{ W} \\Rightarrow R = 484\\,\\Omega$।',
      'ধাপ ৩ (অনুপাত শর্টকাট): $60\\text{ W}-220\\text{ V}$ ও $60\\text{ W}-110\\text{ V}$ বাল্বে $P$ সমান হওয়ায় $R_1:R_2 = (220/110)^2 = 4:1$।',
      'ধাপ ৪ ($1$ মোল ইলেকট্রন সময়): $Q = 1\\text{ F} = 96500\\text{ C}$ এবং $I=P/V$ থেকে $t = \\frac{96500}{3600\\cdot I}\\text{ hr}$।',
    ],
    whenAndUnits: [
      'ক্ষমতার একক ওয়াট ($\\text{W} = \\text{J s}^{-1}$); $1\\text{ kW} = 10^3\\text{ W}$, $1\\text{ MW} = 10^6\\text{ W}$।',
      'সমান্তরালে একাধিক বাল্বের মোট ক্ষমতা যোগ হয়; শ্রেণিতে কম ওয়াটের (বেশি রোধের) বাল্ব বেশি উজ্জ্বল জ্বলে।',
    ],
    backgroundConcept:
      'বাল্বের গায়ে লেখা $(V, P)$ থেকে এর ফিলামেন্টের স্থির রোধ $R = V^2/P$ নির্ধারিত হয়।\nমেইন মিটারের রেটিং $(V, I)$ হলো সর্বোচ্চ নিরাপদ ক্ষমতা $P_{\\max}=VI$, যা সমান্তরাল সংযোগে সব বাতির ক্ষমতার যোগফল বহন করে।',
    solvedExamples: [
      {
        source: 'GST A 23-24',
        problem: 'বাড়ির মিটারে $10\\text{ A}-220\\text{ V}$ লেখা আছে। $40\\text{ W}$-এর কতগুলো বাতি নিরাপদে লাগানো যাবে?',
        steps: [
          { label: 'মোট ক্ষমতা', content: '$P_{\\max} = 220 \\times 10 = 2200\\text{ W}$' },
          { label: 'বাতির সংখ্যা', content: '$n = \\frac{2200}{40} = 55$টি' },
        ],
        answer: '$55$',
      },
      {
        source: 'KhU A 25-26',
        problem: '$60\\text{ W}-220\\text{ V}$ এবং $60\\text{ W}-110\\text{ V}$ বাল্ব দুটির রোধের অনুপাত কত?',
        steps: [
          { label: 'অনুপাত হ্যাক', content: 'একই $P \\Rightarrow \\frac{R_1}{R_2} = \\left(\\frac{220}{110}\\right)^2 = 4:1$' },
        ],
        answer: '$4:1$',
      },
    ],
    varsityTrap:
      '$n = \\frac{230\\times 5}{100} = 11.5$ হলে রাউন্ড করে $12$ দাগিয়ো না—$12$টি জ্বালালে ফিউজ উড়বে, নিরাপদ সংখ্যা $11$টি!',
  },

  // =========================================================================
  // TYPE 78: বিদ্যুৎ বিল (B.O.T / kWh) ও শক্তি তুলনা
  // =========================================================================
  {
    id: 78,
    chapterId: 'p2-ch03-current-electricity',
    title: 'বিদ্যুৎ বিল ($1\\text{ B.O.T}=3.6\\times 10^6\\text{ J}$) ও শক্তি তুলনা',
    tier: 'medium',
    varsityTags: ['JU', 'CU', 'GST', 'RU', 'JnU'],
    examTags: ['JU 25-26', 'CU A 23-24', 'GST A 22-23', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'ce78-unit',
        label: 'ইউনিট (kWh / B.O.T) ও একক',
        latex: String.raw`\begin{gathered} 1\text{ kWh} = 1\text{ B.O.T} = 3.6\times 10^6\text{ J} \\ 1\text{ MW} = 10^6\text{ W} = 1000\text{ kW} \end{gathered}`,
        note: 'kWh হলো বৈদ্যুতিক **শক্তির** একক, ক্ষমতার নয়!',
      },
      {
        id: 'ce78-bill',
        label: 'মাসিক/দৈনিক বিদ্যুৎ বিল সূত্র',
        latex: String.raw`\begin{gathered} \text{Unit} = \frac{P(\text{W})\times N\times t(\text{h})\times d}{1000} \\ \text{Bill} = \text{Unit} \times \text{প্রতি ইউনিট দর} \end{gathered}`,
        note: 'মে $=31$, লিপ-ইয়ার ফেব্রুয়ারি $=29$, সাধারণ মাস $=30$',
      },
      {
        id: 'ce78-compare',
        label: 'দুটি যন্ত্রের শক্তি তুলনা',
        latex: String.raw`\begin{gathered} E = P\cdot t,\quad \frac{E_1}{E_2} = \frac{P_1 t_1}{P_2 t_2} \\ {\small 15\text{ min}=\tfrac{1}{4}\text{ h},\quad 20\text{ min}=\tfrac{1}{3}\text{ h}} \end{gathered}`,
        note: 'অনুপাতে সময় একই এককে (ঘণ্টা বা মিনিট) রাখো',
      },
    ],
    speedShortcut:
      'বিল $= \\frac{P\\cdot N\\cdot t\\cdot d\\cdot b}{1000}$; $1\\text{ kWh}=3.6\\times 10^6\\text{ J}=36\\times 10^5\\text{ J}$; মাসের দিনসংখ্যা (২৯/৩০/৩১) চেক করো!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১ (শূন্য কাটা ট্রিক): $\\frac{P\\cdot N\\cdot t\\cdot d}{1000}$-এ আগে উপরের তিনটি শূন্য নিচের $1000$-এর সাথে কেটে দাও।',
      'ধাপ ২ (ক্যালেন্ডার ফাঁদ): “মে মাস” $=31$ দিন, “২০১২ ফেব্রুয়ারি” (লিপ ইয়ার) $=29$ দিন, সাধারণ “এক মাস” $=30$ দিন।',
      'ধাপ ৩ (শক্তি তুলনা): $250\\text{ W}\\times 1\\text{ h}=250\\text{ Wh}$ বনাম $2000\\text{ W}\\times \\frac{1}{4}\\text{ h}=500\\text{ Wh} \\Rightarrow 1:2$।',
      'ধাপ ৪ (পয়সা $\\to$ টাকা): প্রতি ইউনিট $40$ পয়সা $= 0.40$ টাকা বসিয়ে সরাসরি টাকায় বিল বের করো।',
    ],
    whenAndUnits: [
      'কিলোওয়াট-ঘণ্টা ($\\text{kWh}$) বা $\\text{B.O.T}$ ইউনিট = বৈদ্যুতিক শক্তির ব্যবহারিক একক।',
      'মিনিটকে ঘণ্টায় নিতে $60$ দিয়ে ভাগ করো: $15\\text{ min}=0.25\\text{ h}$, $30\\text{ min}=0.5\\text{ h}$।',
    ],
    backgroundConcept:
      '১ কিলোওয়াট ($1000\\text{ W}$) ক্ষমতার যন্ত্র ১ ঘণ্টা ($3600\\text{ s}$) চললে $1000\\times 3600 = 3.6\\times 10^6\\text{ J}$ শক্তি ব্যয় হয়, যাকে ১ ইউনিট (B.O.T) বলে।\nএকাধিক যন্ত্রের ক্ষেত্রে প্রতিটির ইউনিট আলাদা বের করে যোগ করে তারপর প্রতি ইউনিট মূল্য দিয়ে গুণ করতে হয়।',
    solvedExamples: [
      {
        source: 'GST A 22-23',
        problem: '$100\\text{ W}$-এর $5$টি বাতি দিনে $8$ ঘণ্টা জ্বললে মে মাসে কত $\\text{kWh}$ বিদ্যুৎ ব্যয় হবে?',
        steps: [
          { label: 'মে মাস $= 31$ দিন', content: '$\\text{Unit} = \\frac{100\\times 5\\times 8\\times 31}{1000}$' },
          { label: 'শূন্য কেটে গুণ', content: '$4 \\times 31 = 124\\text{ kWh}$' },
        ],
        answer: '$124\\text{ kWh}$',
      },
      {
        source: 'JU 25-26',
        problem: '$250\\text{ W}$ টিভি $1\\text{ h}$ এবং $2000\\text{ W}$ ওভেন $15\\text{ min}$ চললে কোনটির শক্তি বেশি?',
        steps: [
          { label: 'শক্তি হিসাব', content: '$E_{\\text{TV}} = 250\\times 1 = 250\\text{ Wh}$, $E_{\\text{oven}} = 2000\\times \\frac{1}{4} = 500\\text{ Wh}$' },
          { label: 'তুলনা', content: '$E_{\\text{oven}} = 2 \\times E_{\\text{TV}}$' },
        ],
        answer: 'ওভেনের শক্তি $= 2\\times$ টিভির শক্তি',
      },
    ],
    varsityTrap:
      'মে মাসে $30$ দিন বসিয়ে $120\\text{ kWh}$ দাগিয়ো না—মে মাস $31$ দিন, তাই সঠিক উত্তর $124\\text{ kWh}$!',
  },

  // =========================================================================
  // TYPE 79: কার্শফ, শান্ট, ভোল্টমিটার ও হুইটস্টোন-মিটার ব্রিজ
  // =========================================================================
  {
    id: 79,
    chapterId: 'p2-ch03-current-electricity',
    title: 'কার্শফ, শান্ট, ভোল্টমিটার ও হুইটস্টোন-মিটার ব্রিজ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JnU A 25-26', 'RU C 25-26', 'KhU A 25-26', 'BUP 25-26'],
    solvingCards: [
      {
        id: 'ce79-shunt',
        label: 'শান্ট ও অ্যামিটার পাল্লা',
        latex: String.raw`\begin{gathered} S = \frac{G}{n-1}\;\left(n=\frac{I}{I_g}\right) \\ \frac{I_g}{I} = \frac{S}{S+G},\quad I = I_g\frac{S+G}{S} \end{gathered}`,
        note: 'শান্ট = গ্যালভানোমিটারে **সমান্তরালে** স্বল্প রোধ',
      },
      {
        id: 'ce79-volt',
        label: 'ভোল্টমিটার পাল্লা ও $e\%$ ত্রুটি',
        latex: String.raw`\begin{gathered} R_m = (n-1)G,\quad n=\frac{V'}{V} \\ {\small e\%\text{ ত্রুটি} \Rightarrow R_V = \frac{100-e}{e}\,r} \end{gathered}`,
        note: 'শ্রেণিতে যুক্ত; $1\\%$ ত্রুটিতে $R_V = 99r$!',
      },
      {
        id: 'ce79-bridge',
        label: 'হুইটস্টোন, কার্শফ ও ট্যাঞ্জেন্ট',
        latex: String.raw`\begin{gathered} \frac{P}{Q} = \frac{R}{S}\;(I_g = 0) \\ {\small \text{KCL: আধান},\;\; \text{KVL: শক্তি}} \\ {\small I \propto \tan\theta,\;\; r \propto \cot\theta} \end{gathered}`,
        note: 'মিটার ব্রিজ ও পোস্ট অফিস বক্স = হুইটস্টোন নীতি',
      },
    ],
    speedShortcut:
      'শান্ট $S=\\frac{G}{n-1}$ (সমান্তরাল); ভোল্টমিটার $R_m=(n-1)G$ (শ্রেণি), $1\\%$ ত্রুটি $\\Rightarrow 99r$; হুইটস্টোনে $S_{\\text{req}}=\\frac{QR}{P}$!',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১ (হুইটস্টোন ৪র্থ বাহু): আগে $S_{\\text{req}} = \\frac{QR}{P}$ বের করো। বর্তমান $S < S_{\\text{req}}$ হলে শ্রেণিতে $(S_{\\text{req}}-S)$, আর $S > S_{\\text{req}}$ হলে সমান্তরালে $\\frac{S\\cdot S_{\\text{req}}}{S-S_{\\text{req}}}$ যোগ করো!',
      'ধাপ ২ (শান্টের $1\\%$ হ্যাক): গ্যালভানোমিটারে $1\\%$ প্রবাহ মানে $n=100 \\Rightarrow S = \\frac{G}{99} \\approx \\frac{G}{100}$ (যেমন $G=20\\Rightarrow 0.2\\,\\Omega$, $G=100\\Rightarrow 1.01\\,\\Omega$)।',
      'ধাপ ৩ (ভোল্টমিটার ত্রুটি): $1\\%$ ত্রুটি $\\Rightarrow \\frac{r}{R_V+r} = 0.01 \\Rightarrow R_V = 99r$ (যেমন $r=1\\Rightarrow 99\\,\\Omega$, $r=10\\Rightarrow 990\\,\\Omega$)।',
      'ধাপ ৪ (কার্শফ ও ট্যাঞ্জেন্ট): KCL = আধান সংরক্ষণ ($\\sum I_{\\text{in}}=\\sum I_{\\text{out}}$), KVL = শক্তি সংরক্ষণ; ট্যাঞ্জেন্ট গ্যালভানোমিটারে $I\\propto\\tan\\theta$, আর শ্রেণি সংযোগে $r_1:r_2 = \\tan\\theta_2:\\tan\\theta_1$।',
    ],
    whenAndUnits: [
      'অ্যামিটার (কম রোধ) বর্তনীতে **শ্রেণিতে** এবং ভোল্টমিটার (উচ্চ রোধ) **সমান্তরালে** যুক্ত হয়।',
      'মাল্টিমিটার দিয়ে প্রবাহ, বিভব ও রোধ মাপা হয়; পটেনশিওমিটার দিয়ে নিখুঁত $E$ ও বিভব পার্থক্য মাপা হয়।',
    ],
    backgroundConcept:
      'অতিরিক্ত প্রবাহ থেকে গ্যালভানোমিটার রক্ষা করতে সমান্তরালে অল্প রোধের শান্ট এবং ভোল্টমিটারের পাল্লা বাড়াতে শ্রেণিতে উচ্চ রোধ যুক্ত করা হয়।\nহুইটস্টোন ব্রিজের সাম্যাবস্থার শর্ত $P/Q=R/S$ কার্শফের ১ম ও ২য় সূত্র থেকে প্রতিপাদন করা হয়।',
    referenceTable: {
      title: 'তড়িৎ যন্ত্র ও সংযোগ মাস্টার টেবিল',
      headers: ['যন্ত্র', 'নীতি / পরিমাপ', 'বর্তনীতে সংযোগ'],
      rows: [
        { cells: ['অ্যামিটার', 'তড়িৎ প্রবাহ (স্বল্প রোধ + শান্ট)', 'শ্রেণি (Series)'] },
        { cells: ['ভোল্টমিটার', 'বিভব পার্থক্য (উচ্চ রোধ শ্রেণিতে)', 'সমান্তরাল (Parallel)'] },
        { cells: ['হুইটস্টোন / পোস্ট অফিস বক্স', 'কার্শফের সূত্র ($P/Q=R/S$) — অজানা রোধ', 'নাল বিন্দু ($I_g=0$)'] },
        { cells: ['মিটার ব্রিজ', 'হুইটস্টোন নীতি — রোধ ও আপেক্ষিক রোধ', '$\\frac{P}{Q}=\\frac{l}{100-l}$'] },
        { cells: ['পটেনশিওমিটার', 'বিভব পতন পদ্ধতিতে $E$ ও বিভব পার্থক্য', 'শূন্য-প্রবাহ নাল পদ্ধতি'] },
        { cells: ['মাল্টিমিটার', 'প্রবাহ, বিভব ও রোধ একসাথে', 'পরিমাপ অনুযায়ী'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JnU A 25-26',
        problem: 'হুইটস্টোন ব্রিজের চার বাহুতে $6, 3, 4, 6\\,\\Omega$ রোধ আছে। ৪র্থ বাহুতে কত রোধ সমান্তরালে দিলে সাম্যাবস্থা আসবে?',
        steps: [
          { label: 'প্রয়োজনীয় ৪র্থ রোধ', content: '$S_{\\text{req}} = \\frac{QR}{P} = \\frac{3\\times 4}{6} = 2\\,\\Omega$' },
          { label: 'সমান্তরাল রোধ', content: '$R_x = \\frac{6\\times 2}{6-2} = 3\\,\\Omega$' },
        ],
        answer: '$3\\,\\Omega$',
      },
      {
        source: 'JnU A 25-26',
        problem: 'ব্যাটারির অভ্যন্তরীণ রোধ $10\\,\\Omega$; ভোল্টমিটারে $E$ মাপলে $1\\%$ ত্রুটি হয়। ভোল্টমিটারের রোধ কত?',
        steps: [
          { label: '১% ত্রুটি শর্টকাট', content: '$R_V = 99r = 99 \\times 10 = 990\\,\\Omega$' },
        ],
        answer: '$990\\,\\Omega$',
      },
    ],
    varsityTrap:
      'হুইটস্টোন ব্রিজে রোধ কমাতে **সমান্তরালে** আর বাড়াতে **শ্রেণিতে** যোগ করতে হয়; আর শ্রেণি ট্যাঞ্জেন্ট গ্যালভানোমিটারে $r_1:r_2 = \\tan\\theta_2:\\tan\\theta_1$ (ব্যস্তানুপাতিক)!',
  },
];
