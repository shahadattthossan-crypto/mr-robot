import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

export const CH02_VECTOR_META: PhysicsChapterMeta = {
  id: 'ch02-vector',
  nameBn: 'ভেক্টর',
  nameEn: 'Vector',
  paperInfo: 'পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ০২',
  examHighlight: 'JnU · JU · RU · GST · CU · প্রতি বছর ২–৪টি প্রশ্ন',
  typeCount: 8,
  shortDesc: 'লব্ধি, ডট–ক্রস গুণন, অভিক্ষেপ, ক্ষেত্রফল, নদী–বৃষ্টি ও ভেক্টর ক্যালকুলাস।',
};

export const CH02_VECTOR_TYPES: readonly PhysicsTypeItem[] = [
  {
    id: 1,
    chapterId: 'ch02-vector',
    title: 'ভেক্টরের লব্ধি, সর্বোচ্চ–সর্বনিম্ন মান ও বিশেষ কোণ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'RU C 22-23', 'CU A 22-23', 'JU 21-22'],
    solvingCards: [
      {
        id: 'v1-res',
        label: 'সামান্তরিক লব্ধি (Resultant)',
        latex: String.raw`\begin{gathered} R = \sqrt{P^2 + Q^2 + 2PQ\cos\alpha} \\ |P-Q| \le R \le P+Q \end{gathered}`,
        note: 'লব্ধি সর্বদা বিয়োগফল ও যোগফলের মাঝে থাকে',
      },
      {
        id: 'v1-equal',
        label: 'সমান ভেক্টর (P = Q)',
        latex: String.raw`\begin{gathered} R = 2P\cos\!\left(\tfrac{\alpha}{2}\right) \\ 60^\circ\!\to\!\sqrt{3}P,\; 90^\circ\!\to\!\sqrt{2}P,\; 120^\circ\!\to\!P \end{gathered}`,
        note: 'সমান ভেক্টরের তিন Special Angle মুখস্থ রাখো',
      },
      {
        id: 'v1-unit',
        label: 'অবস্থান ও একক ভেক্টর',
        latex: String.raw`\begin{gathered} \overrightarrow{AB} = \vec{r}_B - \vec{r}_A \\ \hat{a} = \frac{\vec{A}}{|\vec{A}|},\; a_x^2+a_y^2+a_z^2=1 \end{gathered}`,
        note: 'একক ভেক্টরের মান সর্বদা 1 হয়',
      },
    ],
    speedShortcut: 'সমান ভেক্টর: $60^\\circ \\to \\sqrt{3}P$, $90^\\circ \\to \\sqrt{2}P$, $120^\\circ \\to P$; আর $|\\vec{A}+\\vec{B}|=|\\vec{A}-\\vec{B}| \\Rightarrow 90^\\circ$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $R_{\\max}=P+Q$ এবং $R_{\\min}=|P-Q|$ থেকে $P,Q$ বের করো: $P=\\frac{R_{\\max}+R_{\\min}}{2}$, $Q=\\frac{R_{\\max}-R_{\\min}}{2}$।',
      'ধাপ ২: $90^\\circ$ কোণে সরাসরি পিথাগোরাস ত্রয়ী $(3,4,5)$, $(5,12,13)$, $(6,8,10)$ বসাও।',
      'ধাপ ৩: একক ভেক্টরের অজানা উপাংশ চাইলে $x^2+y^2+z^2=1$ থেকে বর্গমূল নাও।',
    ],
    whenAndUnits: [
      'একই বিন্দুতে দুটি বল বা বেগ $\\alpha$ কোণে ক্রিয়া করলে লব্ধি সূত্র ব্যবহার করো।',
      'একক: বল $\\text{N}$, বেগ $\\text{m s}^{-1}$, সরণ $\\text{m}$ — একক ভেক্টর মাত্রাহীন।',
      'লব্ধি সীমা $|P-Q| \\le R \\le P+Q$ এর বাইরে কোনো মান কখনো সম্ভব নয়।',
    ],
    backgroundConcept:
      'সামান্তরিকের দুটি সন্নিহিত বাহু $\\vec{P}, \\vec{Q}$ হলে কর্ণই লব্ধি $\\vec{R}$ নির্দেশ করে।\n$\\cos\\alpha$-এর মান $+1$ হলে সর্বোচ্চ, $-1$ হলে সর্বনিম্ন এবং $0$ হলে লম্ব লব্ধি পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'RU G 15-16',
        problem: 'দুটি বলের লব্ধির সর্বোচ্চ মান $14\\text{ N}$ ও সর্বনিম্ন মান $2\\text{ N}$। $90^\\circ$ কোণে ক্রিয়া করলে লব্ধি কত?',
        steps: [
          { label: 'P ও Q নির্ণয়', content: '$P=\\frac{14+2}{2}=8\\text{ N},\\; Q=\\frac{14-2}{2}=6\\text{ N}$' },
          { label: '৯০° লব্ধি', content: '$R=\\sqrt{8^2+6^2}=\\sqrt{100}=10\\text{ N}$' },
        ],
        answer: '$10\\text{ N}$',
      },
      {
        source: 'JU A 21-22',
        problem: '$60^\\circ$ কোণে ক্রিয়ারত $\\sqrt{5}$ একক মানের দুইটি সমান বলের লব্ধি কত?',
        steps: [
          { label: 'Special Angle', content: '$P=Q=\\sqrt{5},\\; \\alpha=60^\\circ \\Rightarrow R=\\sqrt{3}P$' },
          { label: 'মান বসানো', content: '$R=\\sqrt{3}\\times\\sqrt{5}=\\sqrt{15}$ একক' },
        ],
        answer: '$\\sqrt{15}$',
      },
    ],
    varsityTrap: '$60^\\circ$ ও $120^\\circ$-এর মান গুলিয়ে ফেলো না: $60^\\circ$-এ $\\sqrt{3}P$ (বড়) এবং $120^\\circ$-এ $P$ (সমান)।',
  },
  {
    id: 2,
    chapterId: 'ch02-vector',
    title: 'লব্ধির দিক, লম্ব শর্ত ও তিন বলের সাম্যাবস্থা',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'RU C 24-25', 'RU C 20-21', 'RU C 19-20'],
    solvingCards: [
      {
        id: 'v2-dir',
        label: 'লব্ধির দিক (Direction)',
        latex: String.raw`\tan\theta = \frac{Q\sin\alpha}{P + Q\cos\alpha}`,
        note: 'যার সাথে কোণ θ, সে একা নিচে (P)',
      },
      {
        id: 'v2-perp',
        label: 'ক্ষুদ্রতর বলের ওপর লম্ব শর্ত',
        latex: String.raw`\begin{gathered} P + Q\cos\alpha = 0 \Rightarrow \cos\alpha = -\frac{P}{Q} \\ R = \sqrt{Q^2 - P^2} \end{gathered}`,
        note: 'লব্ধি P-এর ওপর ৯০° হলে সরাসরি এই দুটি সূত্র',
      },
      {
        id: 'v2-eq',
        label: 'সাম্যাবস্থা (Equilibrium)',
        latex: String.raw`C^2 = A^2 + B^2 + 2AB\cos\theta`,
        note: 'তিন বল ভারসাম্যে থাকলে দুটির লব্ধি তৃতীয়টির সমান',
      },
    ],
    speedShortcut: 'লব্ধি $P$-এর ওপর লম্ব হলে $\\cos\\alpha = -P/Q$ এবং $R = \\sqrt{Q^2 - P^2}$ সরাসরি বসাও।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $\\theta=90^\\circ$ হলে $\\tan 90^\\circ = \\infty$, তাই হর $P+Q\\cos\\alpha=0 \\Rightarrow \\cos\\alpha=-P/Q$।',
      'ধাপ ২: $P/Q = 1/2 \\Rightarrow 120^\\circ$, $1/\\sqrt{2} \\Rightarrow 135^\\circ$, $\\sqrt{3}/2 \\Rightarrow 150^\\circ$।',
      'ধাপ ৩: তিনটি বল $A,B,C$ সাম্যাবস্থায় থাকলে যে দুটির মধ্যবর্তী কোণ চায়, তৃতীয়টিকে $R$ ধরে $\\cos\\theta$ বের করো।',
    ],
    whenAndUnits: [
      'বড় বল $Q$ ও ছোট বল $P$ হতে হবে; নতুবা $|\\cos\\alpha|>1$ হয়ে যাবে।',
      'কোণ সর্বদা ডিগ্রি ($^\\circ$) বা রেডিয়ান ($\\pi/2, 2\\pi/3, 3\\pi/4$) এককে অপশন দেখে মিলাও।',
    ],
    backgroundConcept:
      'লব্ধি $\\vec{R}$ যদি $\\vec{P}$-এর লম্ব হয়, তবে $\\vec{P}, \\vec{R}, \\vec{Q}$ মিলে একটি সমকোণী ত্রিভুজ গড়ে যেখানে $Q$ অতিভুজ।\nফলে পিথাগোরাস থেকেই $R^2 + P^2 = Q^2$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'JU 25-26 A',
        problem: '$P$ ও $\\sqrt{2}P$ বলদ্বয়ের লব্ধি $P$ বলের ওপর লম্ব হলে বলদ্বয়ের অন্তর্গত কোণ কত?',
        steps: [
          { label: 'লম্ব শর্ত', content: '$\\cos\\alpha = -\\frac{P}{\\sqrt{2}P} = -\\frac{1}{\\sqrt{2}}$' },
          { label: 'কোণ', content: '$\\alpha = 135^\\circ$' },
        ],
        answer: '$135^\\circ$',
      },
      {
        source: 'RU C 24-25',
        problem: '$5\\text{ N}, 7\\text{ N}$ ও $8\\text{ N}$ বলত্রয় ভারসাম্য সৃষ্টি করলে $8\\text{ N}$ ও $5\\text{ N}$-এর মধ্যবর্তী কোণ কত?',
        steps: [
          { label: 'সাম্যাবস্থা', content: '$7^2 = 8^2 + 5^2 + 2(8)(5)\\cos\\theta \\Rightarrow 49 = 89 + 80\\cos\\theta$' },
          { label: 'কোণ নির্ণয়', content: '$\\cos\\theta = -\\frac{40}{80} = -\\frac{1}{2} \\Rightarrow \\theta = 120^\\circ$' },
        ],
        answer: '$120^\\circ$',
      },
    ],
    varsityTrap: 'লব্ধি যার ওপর লম্ব, তাকেই লবে ($-P/Q$) বসাবে — উল্টো করলে মান $1$-এর বেশি আসবে!',
  },
  {
    id: 3,
    chapterId: 'ch02-vector',
    title: 'ডট গুণন, লম্ব শর্ত ও মধ্যবর্তী কোণ',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'CU', 'GST'],
    examTags: ['JnU A 25-26', 'JU A 24-25', 'RU C 22-23', 'CU A 21-22'],
    solvingCards: [
      {
        id: 'v3-dot',
        label: 'স্কেলার / ডট গুণন',
        latex: String.raw`\begin{gathered} \vec{A}\cdot\vec{B} = AB\cos\theta \\ = A_xB_x + A_yB_y + A_zB_z \end{gathered}`,
        note: 'ফলাফল স্কেলার রাশি (যেমন: কাজ $W=\\vec{F}\\cdot\\vec{s}$)',
      },
      {
        id: 'v3-perp',
        label: 'লম্ব শর্ত (Perpendicular)',
        latex: String.raw`\vec{A}\perp\vec{B} \iff A_xB_x + A_yB_y + A_zB_z = 0`,
        note: 'ভার্সিটির সবচেয়ে বেশি আসা অজানা m/a নির্ণয়ের সূত্র',
      },
      {
        id: 'v3-angle',
        label: 'মধ্যবর্তী কোণ ও অক্ষ-কোণ',
        latex: String.raw`\begin{gathered} \cos\theta = \frac{\vec{A}\cdot\vec{B}}{|\vec{A}||\vec{B}|} \\ \cos\theta_x = \frac{A_x}{|\vec{A}|},\; \vec{r}\cdot\hat{r}=|\vec{r}| \end{gathered}`,
        note: 'অক্ষের সাথে কোণ চাইলে ঐ উপাংশ ভাগ মান',
      },
    ],
    speedShortcut: 'লম্ব বললেই $A_xB_x+A_yB_y+A_zB_z=0$ বসিয়ে ৫ সেকেন্ডে অজানা $m$ বের করো।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: যে উপাংশ নেই ($\\hat{i},\\hat{j}$ বা $\\hat{k}$ অনুপস্থিত) তার সহগ $0$ ধরো — গুণফল $0$ হবে।',
      'ধাপ ২: কৃতকাজ চাইলে আগে সরণ $\\vec{s}=\\vec{r}_2-\\vec{r}_1$ বের করে $\\vec{F}\\cdot\\vec{s}$ করো।',
      'ধাপ ৩: ডট গুণফল $= \\frac{1}{2}AB$ হলে $60^\\circ$, $0$ হলে $90^\\circ$, $-AB$ হলে $180^\\circ$।',
    ],
    whenAndUnits: [
      'ভেক্টরদ্বয়ের মধ্যবর্তী কোণ, লম্ব শর্ত বা কৃতকাজ ($W=\\vec{F}\\cdot\\vec{s}$) নির্ণয়ে ব্যবহৃত হয়।',
      'ডট গুণন বিনিময় সূত্র মানে: $\\vec{A}\\cdot\\vec{B}=\\vec{B}\\cdot\\vec{A}$।',
      'একক ভেক্টর নিয়ম: $\\hat{i}\\cdot\\hat{i}=\\hat{j}\\cdot\\hat{j}=\\hat{k}\\cdot\\hat{k}=1$, ভিন্ন জুটি $=0$।',
    ],
    backgroundConcept:
      'ডট গুণন হলো একটি ভেক্টরের মান ও তার বরাবর অপর ভেক্টরের উপাংশের গুণফল।\n$\\theta=90^\\circ$ হলে $\\cos 90^\\circ=0$, তাই অশূন্য দুটি ভেক্টরের ডট গুণন শূন্য হলেই তারা পরস্পর লম্ব।',
    solvedExamples: [
      {
        source: 'JnU A 17-18',
        problem: '$m$-এর মান কত হলে $\\vec{A}=2\\hat{i}+m\\hat{j}-5\\hat{k}$ এবং $\\vec{B}=3\\hat{i}+3\\hat{j}-3\\hat{k}$ পরস্পর লম্ব হবে?',
        steps: [
          { label: 'লম্ব শর্ত', content: '$\\vec{A}\\cdot\\vec{B} = 2(3) + 3m + (-5)(-3) = 0$' },
          { label: 'সমাধান', content: '$6 + 3m + 15 = 0 \\Rightarrow 3m = -21 \\Rightarrow m = -7$' },
        ],
        answer: '$-7$',
      },
      {
        source: 'JnU A 25-26',
        problem: '$\\vec{r}=5\\hat{i}+2\\hat{j}+3\\hat{k}$ এবং এর একক ভেক্টর $\\hat{r}$-এর স্কেলার গুণফল কত?',
        steps: [
          { label: 'শর্টকাট', content: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|\\cdot 1\\cdot\\cos 0^\\circ = |\\vec{r}|$' },
          { label: 'মান', content: '$|\\vec{r}| = \\sqrt{5^2+2^2+3^2} = \\sqrt{38}$' },
        ],
        answer: '$\\sqrt{38}$',
      },
    ],
    varsityTrap: 'কোনো ভেক্টরে $\\hat{i}$ বা $\\hat{k}$ না থাকলে তা ভুলে অন্য উপাংশের সাথে গুণ করে দিও না (অনুপস্থিত সহগ $= 0$)।',
  },
  {
    id: 4,
    chapterId: 'ch02-vector',
    title: 'ক্রস গুণন, সমান্তরাল শর্ত ও একক ভেক্টর চক্র',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['CU A 25-26', 'JnU A 24-25', 'JU A 24-25', 'GST A 23-24'],
    solvingCards: [
      {
        id: 'v4-cross',
        label: 'ভেক্টর / ক্রস গুণন',
        latex: String.raw`\begin{gathered} |\vec{A}\times\vec{B}| = AB\sin\theta \\ \tan\theta = \frac{|\vec{A}\times\vec{B}|}{\vec{A}\cdot\vec{B}} \end{gathered}`,
        note: 'ক্রস ও ডট মান দিলে সরাসরি $\\tan\\theta$ অনুপাত',
      },
      {
        id: 'v4-para',
        label: 'সমান্তরাল শর্ত (Parallel)',
        latex: String.raw`\vec{A}\parallel\vec{B} \iff \frac{A_x}{B_x}=\frac{A_y}{B_y}=\frac{A_z}{B_z}`,
        note: 'ক্রস শূন্য না কষে সরাসরি সহগ অনুপাত মিলাও',
      },
      {
        id: 'v4-cycle',
        label: 'চক্রীয় নিয়ম ও লম্ব একক ভেক্টর',
        latex: String.raw`\begin{gathered} \hat{i}\!\times\!\hat{j}=\hat{k},\; \hat{j}\!\times\!\hat{k}=\hat{i},\; \hat{k}\!\times\!\hat{i}=\hat{j} \\ \hat{\eta} = \pm\frac{\vec{A}\times\vec{B}}{|\vec{A}\times\vec{B}|} \end{gathered}`,
        note: 'বিপরীত ক্রমে মাইনাস, একই একক ক্রসে শূন্য',
      },
    ],
    speedShortcut: 'সমান্তরাল বললে $\\frac{A_x}{B_x}=\\frac{A_y}{B_y}=\\frac{A_z}{B_z}$; আর ডট ও ক্রস দিলে $\\tan\\theta=\\frac{\\text{Cross}}{\\text{Dot}}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: সমান্তরাল ভেক্টরের অজানা $m$ বের করতে নির্ণায়ক না কষে সহগের অনুপাত সমান করো (৫ সেকেন্ড)।',
      'ধাপ ২: $\\hat{i} \\to \\hat{j} \\to \\hat{k} \\to \\hat{i}$ ঘড়ির দিকে পজিটিভ, উল্টো দিকে নেগেটিভ ($\\hat{i}\\times\\hat{k}=-\\hat{j}$)।',
      'ধাপ ৩: $|\\vec{A}\\cdot\\vec{B}|=|\\vec{A}\\times\\vec{B}|$ হলে $\\tan\\theta=1 \\Rightarrow \\theta=45^\\circ$ বা $\\frac{\\pi}{4}$।',
    ],
    whenAndUnits: [
      'টর্ক ($\\vec{\\tau}=\\vec{r}\\times\\vec{F}$), কৌণিক ভরবেগ ($\\vec{L}=\\vec{r}\\times\\vec{p}$) ক্রস গুণনের উদাহরণ।',
      'ক্রস গুণন বিনিময় সূত্র মানে না: $\\vec{A}\\times\\vec{B} = -(\\vec{B}\\times\\vec{A})$, এদের মধ্যবর্তী কোণ $180^\\circ$।',
    ],
    backgroundConcept:
      '$\\vec{A}\\times\\vec{B}$ সর্বদা $\\vec{A}$ ও $\\vec{B}$-এর তলের ওপর লম্ব দিকে ক্রিয়া করে।\nভেক্টরদ্বয় সমান্তরাল ($0^\\circ$ বা $180^\\circ$) হলে $\\sin\\theta=0$, ফলে ক্রস গুণফল শূন্য ভেক্টর হয়।',
    solvedExamples: [
      {
        source: 'CU A 25-26',
        problem: '$\\vec{A}=\\hat{i}-3\\hat{j}+5\\hat{k}$ ও $\\vec{B}=m\\hat{i}+6\\hat{j}-10\\hat{k}$ সমান্তরাল হলে $m$-এর মান কত?',
        steps: [
          { label: 'সহগ অনুপাত', content: '$\\frac{1}{m} = \\frac{-3}{6} = -\\frac{1}{2}$' },
          { label: 'সমাধান', content: '$m = -2$' },
        ],
        answer: '$-2$',
      },
      {
        source: 'JnU A 24-25',
        problem: '$\\hat{i}\\times(\\hat{i}\\times\\hat{j})$ এর মান কত?',
        steps: [
          { label: 'ভিতরের বন্ধনী', content: '$\\hat{i}\\times\\hat{j} = \\hat{k}$' },
          { label: 'বাইরের ক্রস', content: '$\\hat{i}\\times\\hat{k} = -\\hat{j}$' },
        ],
        answer: '$-\\hat{j}$',
      },
    ],
    varsityTrap: 'লম্ব ভেক্টর ($\\vec{A}\\times\\vec{B}$) ও লম্ব একক ভেক্টর ($\\hat{\\eta}$) আলাদা — একক চাইলে মান দিয়ে ভাগ করতে ভুলো না।',
  },
  {
    id: 5,
    chapterId: 'ch02-vector',
    title: 'উপাংশ বিভাজন, লম্ব অভিক্ষেপ ও লনরোলার–লগি',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['RU C 23-24', 'GST A 21-22', 'CU A 19-20', 'JU A 15-16'],
    solvingCards: [
      {
        id: 'v5-proj',
        label: 'লম্ব অভিক্ষেপ (Projection)',
        latex: String.raw`\begin{gathered} \vec{A}\text{-এর ওপর }\vec{B}\text{-এর অভিক্ষেপ} = \frac{\vec{A}\cdot\vec{B}}{|\vec{A}|} \\ \text{ভেক্টর উপাংশ} = \frac{\vec{A}\cdot\vec{B}}{|\vec{A}|^2}\vec{A} \end{gathered}`,
        note: 'যার ওপর অভিক্ষেপ, নিচে শুধু তার মান',
      },
      {
        id: 'v5-plane',
        label: 'সমতলে দৈর্ঘ্য ও লম্ব উপাংশ',
        latex: String.raw`\begin{gathered} A_{xy} = \sqrt{A_x^2 + A_y^2} \\ A_x = A\cos\theta,\; A_y = A\sin\theta \end{gathered}`,
        note: 'যে সমতল বলবে তার বাইরের উপাংশ বাদ দাও',
      },
      {
        id: 'v5-lawn',
        label: 'লনরোলার টানা বনাম ঠেলা',
        latex: String.raw`\begin{gathered} W_{\text{ঠেলা}} = mg + F\sin\theta \\ W_{\text{টানা}} = mg - F\sin\theta,\; \Delta W = 2F\sin\theta \end{gathered}`,
        note: 'টানা সহজ; ঠেলা ও টানার ওজন পার্থক্য $2F\\sin\\theta$',
      },
    ],
    speedShortcut: '“যার ওপর অভিক্ষেপ, সে নিচে”: $\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$; লনরোলার টানা-ঠেলা ওজন পার্থক্য $= 2F\\sin\\theta$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: “$\\vec{A}$-এর ওপর $\\vec{B}$-এর অভিক্ষেপ” থাকলে হরে $|\\vec{A}|$, আর “$\\vec{B}$-এর ওপর $\\vec{A}$” থাকলে হরে $|\\vec{B}|$।',
      'ধাপ ২: স্কেলার অভিক্ষেপ চাইলে হরে $|\\vec{A}|$, আর ভেক্টর উপাংশ চাইলে হরে $|\\vec{A}|^2$ দিয়ে $\\vec{A}$ গুণ করো।',
      'ধাপ ৩: নৌকায় লগি ঠেললে প্রতিক্রিয়া বলের আনুভূমিক উপাংশ নৌকাকে সামনে নেয়।',
    ],
    whenAndUnits: [
      'অভিক্ষেপ ধনাত্মক, ঋণাত্মক বা শূন্য হতে পারে ($\\theta=90^\\circ$ হলে শূন্য)।',
      'XY সমতলে দৈর্ঘ্য চাইলে $z$-উপাংশ বাদ দিয়ে $\\sqrt{A_x^2+A_y^2}$ নাও।',
    ],
    backgroundConcept:
      'অভিক্ষেপ হলো কোনো ভেক্টরের ছায়ার দৈর্ঘ্য যা অপর ভেক্টর বরাবর পড়ে ($B\\cos\\theta$)।\nলনরোলার ঠেললে $F\\sin\\theta$ নিচে কাজ করে আপাত ওজন বাড়ায়, আর টানলে ওপরে কাজ করে ওজন কমায়।',
    solvedExamples: [
      {
        source: 'RU C 23-24',
        problem: '$\\vec{A}=\\hat{i}+2\\hat{j}+2\\hat{k}$ এর ওপর $\\vec{B}=3\\hat{i}+2\\hat{j}-\\hat{k}$ এর অভিক্ষেপ কত?',
        steps: [
          { label: 'ডট ও মান', content: '$\\vec{A}\\cdot\\vec{B}=3+4-2=5,\\; |\\vec{A}|=\\sqrt{1+4+4}=3$' },
          { label: 'অভিক্ষেপ', content: '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|} = \\frac{5}{3}$' },
        ],
        answer: '$\\frac{5}{3}$',
      },
      {
        source: 'JU A 15-16',
        problem: 'একটি লনরোলারে অনুভূমিকের সাথে $30^\\circ$ কোণে $20\\text{ N}$ বল প্রয়োগে টানার ওজন ঠেলা অপেক্ষা কত কম হবে?',
        steps: [
          { label: 'পার্থক্য সূত্র', content: '$\\Delta W = 2F\\sin\\theta$' },
          { label: 'মান বসানো', content: '$2 \\times 20 \\times \\sin 30^\\circ = 2 \\times 20 \\times \\frac{1}{2} = 20\\text{ N}$' },
        ],
        answer: '$20\\text{ N}$',
      },
    ],
    varsityTrap: 'লনরোলারে স্থির ওজনের সাথে পার্থক্য $F\\sin\\theta$, কিন্তু টানা ও ঠেলার মধ্যকার পার্থক্য $2F\\sin\\theta$!',
  },
  {
    id: 6,
    chapterId: 'ch02-vector',
    title: 'সামান্তরিক–ত্রিভুজের ক্ষেত্রফল ও সমতলীয় শর্ত',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['GST A 24-25', 'CU A 19-20', 'RU C 17-18', 'RU H 16-17'],
    solvingCards: [
      {
        id: 'v6-area',
        label: 'ক্ষেত্রফল (বাহু বনাম কর্ণ)',
        latex: String.raw`\begin{gathered} \text{সামান্তরিক (বাহু)} = |\vec{A}\times\vec{B}| \\ \text{ত্রিভুজ / কর্ণ সামান্তরিক} = \tfrac{1}{2}|\vec{A}\times\vec{B}| \end{gathered}`,
        note: 'কর্ণ বা ত্রিভুজ বললেই সামনে $\\frac{1}{2}$ গুণ হবে',
      },
      {
        id: 'v6-vol',
        label: 'আয়তন ও সমতলীয় (Coplanar)',
        latex: String.raw`\begin{gathered} V = |\vec{A}\cdot(\vec{B}\times\vec{C})| \\ \text{সমতলীয়} \iff \vec{A}\cdot(\vec{B}\times\vec{C}) = 0 \end{gathered}`,
        note: 'নির্ণায়ক শূন্য হলেই তিনটি ভেক্টর সমতলীয়',
      },
    ],
    speedShortcut: 'সন্নিহিত বাহু $\\to |\\vec{A}\\times\\vec{B}|$; কর্ণ বা ত্রিভুজ $\\to \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$; সমতলীয় $\\to \\det=0$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: প্রশ্নে “সন্নিহিত বাহু” না “কর্ণ” লেখা আছে তা আগে দাগ দাও — কর্ণ হলেই অর্ধেক করতে হবে।',
      'ধাপ ২: সমতলীয় অজানা $a$ বের করতে $3\\times 3$ নির্ণায়ক প্রথম সারি বরাবর বিস্তার করো।',
      'ধাপ ৩: ত্রিভুজের তিনটি বাহু সমকোণী হবে যদি $|\\vec{A}|^2+|\\vec{B}|^2=|\\vec{C}|^2$ (যেকোনো জোড়ায়)।',
    ],
    whenAndUnits: [
      'ক্ষেত্রফলের একক বর্গ একক ($\\text{m}^2$) এবং ঘনবস্তুর আয়তনের একক ঘন একক ($\\text{m}^3$)।',
      '$\\hat{i}\\cdot(\\hat{j}\\times\\hat{k}) = 1$ (একক ঘনকের আয়তন)।',
    ],
    backgroundConcept:
      'সামান্তরিকের ভূমি $A$ ও উচ্চতা $B\\sin\\theta$ হওয়ায় ক্ষেত্রফল $AB\\sin\\theta = |\\vec{A}\\times\\vec{B}|$।\nতিনটি ভেক্টর একই সমতলে থাকলে তাদের দ্বারা গঠিত ঘনসামান্তরিকের উচ্চতা ও আয়তন শূন্য হয়।',
    solvedExamples: [
      {
        source: 'RU H 16-17',
        problem: 'সামান্তরিকের কর্ণদ্বয় $3\\hat{i}+\\hat{j}-2\\hat{k}$ ও $\\hat{i}-3\\hat{j}+4\\hat{k}$ হলে ক্ষেত্রফল কত?',
        steps: [
          { label: 'ক্রস গুণন', content: '$\\vec{d}_1\\times\\vec{d}_2 = -2\\hat{i}-14\\hat{j}-10\\hat{k}$' },
          { label: 'অর্ধেক মান', content: '$\\frac{1}{2}\\sqrt{4+196+100} = \\frac{10\\sqrt{3}}{2} = 5\\sqrt{3}$ বর্গ একক' },
        ],
        answer: '$5\\sqrt{3}$ বর্গ একক',
      },
      {
        source: 'RU C 17-18',
        problem: '$2\\hat{i}+\\hat{j}-\\hat{k},\\; 3\\hat{i}-2\\hat{j}+4\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+a\\hat{k}$ সমতলীয় হলে $a$ কত?',
        steps: [
          { label: 'নির্ণায়ক = ০', content: '$2(-2a+12)-1(3a-4)-1(-9+2)=0$' },
          { label: 'সমাধান', content: '$-7a + 35 = 0 \\Rightarrow a = 5$' },
        ],
        answer: '$5$',
      },
    ],
    varsityTrap: 'একই দুই ভেক্টরের জন্য কর্ণ বললে ক্ষেত্রফল বাহু-ক্ষেত্রফলের অর্ধেক হয় — $\\frac{1}{2}$ ভুলে গেলে প্রথম অপশনেই ফাঁদ থাকবে!',
  },
  {
    id: 7,
    chapterId: 'ch02-vector',
    title: 'আপেক্ষিক বেগ, বৃষ্টি–ছাতা ও নদী–নৌকা',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'RU C 25-26', 'RU C 24-25', 'CU A 22-23'],
    solvingCards: [
      {
        id: 'v7-rel',
        label: 'আপেক্ষিক বেগ ও বৃষ্টি–ছাতা',
        latex: String.raw`\begin{gathered} \vec{v}_{BA} = \vec{v}_B - \vec{v}_A \\ \tan\theta = \frac{v_{\text{man}}}{v_{\text{rain}}} \end{gathered}`,
        note: 'উল্লম্বের সাথে ছাতার কোণ: উপরে মানুষ, নিচে বৃষ্টি',
      },
      {
        id: 'v7-min-t',
        label: 'নদী: ন্যূনতম সময় (Min Time)',
        latex: String.raw`\begin{gathered} \alpha = 90^\circ,\quad t_{\min} = \frac{d}{v} \\ \text{পার্শ্ব-সরণ } x = u \cdot t_{\min} \end{gathered}`,
        note: 'ন্যূনতম সময়ে স্রোতের বেগ $u$ সময়ে প্রভাব ফেলে না',
      },
      {
        id: 'v7-min-d',
        label: 'নদী: সোজাসুজি পার (Min Distance)',
        latex: String.raw`\begin{gathered} \cos\alpha = -\frac{u}{v} \quad (v > u) \\ t = \frac{d}{\sqrt{v^2 - u^2}} \end{gathered}`,
        note: 'সোজাসুজি যেতে নৌকার বেগ স্রোতের চেয়ে বড় হতে হবে',
      },
    ],
    speedShortcut: 'ন্যূনতম সময়: $\\alpha=90^\\circ, t=d/v$; সোজাসুজি: $\\cos\\alpha=-u/v, t=d/\\sqrt{v^2-u^2}$; বৃষ্টি: $\\tan\\theta=v_m/v_r$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: একই দিকে আপেক্ষিক বেগ $= |v_1-v_2|$, বিপরীত দিকে $= v_1+v_2$, লম্ব দিকে $= \\sqrt{v_1^2+v_2^2}$।',
      'ধাপ ২: সোজাসুজি নদী পার: $v=2u \\Rightarrow 120^\\circ$, $v=\\sqrt{2}u \\Rightarrow 135^\\circ$ মুখস্থ রাখো।',
      'ধাপ ৩: বৃষ্টি ও মানুষের বেগ সমান হলে ছাতা সর্বদা $45^\\circ$ কোণে ধরতে হয়।',
    ],
    whenAndUnits: [
      'দূরত্ব $d$ মিটার হলে বেগ $\\text{m s}^{-1}$, আর $d$ কিমি হলে বেগ $\\text{km h}^{-1}$ একই এককে আনো।',
      'স্রোতের অনুকূলে বেগ $v+u$ এবং প্রতিকূলে বেগ $v-u$।',
    ],
    backgroundConcept:
      'নদীর প্রস্থ বরাবর বেগের উপাংশ $v\\sin\\alpha$; তাই পার হওয়ার সময় $t=\\frac{d}{v\\sin\\alpha}$।\n$\\alpha=90^\\circ$ হলে সময় ন্যূনতম, আর $u+v\\cos\\alpha=0$ হলে অনুভূমিক সরণ শূন্য হয়ে ঠিক বিপরীত পাড়ে পৌঁছায়।',
    solvedExamples: [
      {
        source: 'JU 25-26 A',
        problem: 'সাঁতারুর বেগ $2\\text{ km h}^{-1}$, স্রোত $1\\text{ km h}^{-1}$। লম্ব বরাবর ওপারে যেতে স্রোতের সাথে কত কোণে সাঁতার কাটবে?',
        steps: [
          { label: 'সোজাসুজি শর্ত', content: '$\\cos\\alpha = -\\frac{u}{v} = -\\frac{1}{2}$' },
          { label: 'কোণ', content: '$\\alpha = 120^\\circ$' },
        ],
        answer: '$120^\\circ$',
      },
      {
        source: 'CU A 19-20',
        problem: '$1500\\text{ m}$ প্রশস্ত নদীতে স্রোত $5\\text{ km/h}$ ও সাঁতারু $6\\text{ km/h}$। ন্যূনতম কত সময়ে পার হবে?',
        steps: [
          { label: 'একক রূপান্তর', content: '$d = 1.5\\text{ km},\\; v = 6\\text{ km/h}$ (স্রোত লাগবে না)' },
          { label: 'ন্যূনতম সময়', content: '$t_{\\min} = \\frac{1.5}{6}\\text{ h} = 0.25\\text{ h} = 15\\text{ min}$' },
        ],
        answer: '$15\\text{ min}$',
      },
    ],
    varsityTrap: 'ন্যূনতম সময়ের অঙ্কে স্রোতের বেগ $u$ বিভ্রান্ত করার জন্য দেওয়া থাকে — সময় $d/v$-এ $u$ কখনো বসে না!',
  },
  {
    id: 8,
    chapterId: 'ch02-vector',
    title: 'ভেক্টর ক্যালকুলাস: গ্র্যাডিয়েন্ট, ডাইভারজেন্স ও কার্ল',
    tier: 'medium',
    varsityTags: ['GST', 'JnU', 'RU', 'JU', 'CU'],
    examTags: ['GST A 25-26', 'RU C 25-26', 'JnU A 24-25', 'RU C 23-24'],
    solvingCards: [
      {
        id: 'v8-div',
        label: 'ডাইভারজেন্স (Divergence)',
        latex: String.raw`\begin{gathered} \vec{\nabla}\cdot\vec{F} = \frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z} \\ \vec{\nabla}\cdot\vec{F}=0 \iff \text{সলিডয়ডাল (Solenoidal)} \end{gathered}`,
        note: 'ফলাফল স্কেলার; ধনাত্মক হলে আয়তন বাড়ে, ঘনত্ব কমে',
      },
      {
        id: 'v8-curl',
        label: 'কার্ল (Curl) ও সংরক্ষণশীলতা',
        latex: String.raw`\begin{gathered} \vec{\nabla}\times\vec{F} = 0 \iff \text{অঘূর্ণনশীল / সংরক্ষণশীল} \\ \vec{\nabla}\cdot(\vec{\nabla}\times\vec{F}) = 0,\; \vec{\nabla}\times\vec{r}=0 \end{gathered}`,
        note: 'কার্ল শূন্য হলে Irrotational ও Conservative',
      },
      {
        id: 'v8-kin',
        label: 'বেগ, ত্বরণ ও গ্র্যাডিয়েন্ট',
        latex: String.raw`\begin{gathered} \vec{v} = \frac{d\vec{r}}{dt},\quad \vec{a} = \frac{d\vec{v}}{dt} \\ \vec{\nabla}\phi = \frac{\partial\phi}{\partial x}\hat{i}+\frac{\partial\phi}{\partial y}\hat{j}+\frac{\partial\phi}{\partial z}\hat{k} \end{gathered}`,
        note: 'গ্র্যাডিয়েন্ট স্কেলার ক্ষেত্রকে ভেক্টর ক্ষেত্রে রূপান্তর করে',
      },
    ],
    speedShortcut: '$\\vec{r}=ax\\hat{i}+by\\hat{j}+cz\\hat{k}$ হলে ডাইভারজেন্স $= a+b+c$ এবং কার্ল $= 0$ (৩ সেকেন্ড)।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: ডাইভারজেন্সে $\\hat{i}$-এর সহগকে শুধু $x$, $\\hat{j}$-কে শুধু $y$, $\\hat{k}$-কে শুধু $z$ দিয়ে অন্তরীকরণ করে যোগ করো।',
      'ধাপ ২: সলিডয়ডাল $\\to \\vec{\\nabla}\\cdot\\vec{F}=0$; অঘূর্ণনশীল/সংরক্ষণশীল $\\to \\vec{\\nabla}\\times\\vec{F}=0$।',
      'ধাপ ৩: অবস্থান $\\vec{r}(t)$ থেকে ১ বার অন্তরীকরণে বেগ $\\vec{v}$, ২ বারে ত্বরণ $\\vec{a}$।',
    ],
    whenAndUnits: [
      'ডাইভারজেন্স ধনাত্মক ($>0$): উৎস (আয়তন বাড়ে, ঘনত্ব কমে); ঋণাত্মক ($<0$): সিঙ্ক।',
      'যেকোনো ভেক্টর ক্ষেত্রের কার্লের ডাইভারজেন্স সর্বদা শূন্য: $\\vec{\\nabla}\\cdot(\\vec{\\nabla}\\times\\vec{A})=0$।',
    ],
    backgroundConcept:
      'ভেক্টর ডিফারেন্সিয়াল অপারেটর $\\vec{\\nabla}=\\hat{i}\\frac{\\partial}{\\partial x}+\\hat{j}\\frac{\\partial}{\\partial y}+\\hat{k}\\frac{\\partial}{\\partial z}$।\nগ্র্যাডিয়েন্ট পরিবর্তনের সর্বোচ্চ হার, ডাইভারজেন্স প্রবাহের প্রসারণ ও কার্ল ঘূর্ণন প্রবণতা নির্দেশ করে।',
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: '$\\vec{F}=(2x+y)\\hat{i}+(x-3y)\\hat{j}+4z\\hat{k}$ হলে এর ডাইভারজেন্স কত?',
        steps: [
          { label: 'আংশিক অন্তরীকরণ', content: '$\\frac{\\partial}{\\partial x}(2x+y)=2,\\; \\frac{\\partial}{\\partial y}(x-3y)=-3,\\; \\frac{\\partial}{\\partial z}(4z)=4$' },
          { label: 'যোগফল', content: '$\\vec{\\nabla}\\cdot\\vec{F} = 2 - 3 + 4 = 3$' },
        ],
        answer: '$3$',
      },
      {
        source: 'RU H 14-15',
        problem: 'একটি কণার অবস্থান $\\vec{r}=4t\\hat{i}+6t^2\\hat{j}$ হলে $t=0$ সময়ে ত্বরণের মান কত?',
        steps: [
          { label: 'বেগ ও ত্বরণ', content: '$\\vec{v}=\\frac{d\\vec{r}}{dt}=4\\hat{i}+12t\\hat{j} \\Rightarrow \\vec{a}=\\frac{d\\vec{v}}{dt}=12\\hat{j}$' },
          { label: 'মান', content: '$|\\vec{a}| = 12$' },
        ],
        answer: '$12$',
      },
    ],
    varsityTrap: 'Solenoidal ($\\vec{\\nabla}\\cdot\\vec{F}=0$) ও Irrotational ($\\vec{\\nabla}\\times\\vec{F}=0$) গুলিয়ে ফেলো না — ডট = সলিডয়ডাল, ক্রস = অঘূর্ণনশীল।',
  },
];
