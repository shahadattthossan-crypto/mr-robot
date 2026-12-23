import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

export const CH03_KINEMATICS_META: PhysicsChapterMeta = {
  id: 'ch03-kinematics',
  nameBn: 'গতিবিদ্যা',
  nameEn: 'Kinematics',
  paperInfo: 'পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ০৩',
  examHighlight: 'JnU · JU · RU · GST · CU · প্রতি বছর ২–৪টি প্রশ্ন',
  typeCount: 7,
  shortDesc: 'গড় বেগ, ক্যালকুলাস, সমত্বরণ, পড়ন্ত বস্তু, লেখচিত্র, প্রাস ও বৃত্তীয় গতি।',
};

export const CH03_KINEMATICS_TYPES: readonly PhysicsTypeItem[] = [
  {
    id: 17,
    chapterId: 'ch03-kinematics',
    title: 'সরণ, গড় দ্রুতি, গড় বেগ ও তাৎক্ষণিক বেগ (ক্যালকুলাস)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU'],
    examTags: ['GST A 25-26', 'CU A 25-26', 'JU 25-26', 'RU C 23-24'],
    solvingCards: [
      {
        id: 'k17-calc',
        label: 'তাৎক্ষণিক বেগ ও ত্বরণ (Calculus)',
        latex: String.raw`\begin{gathered} v = \frac{dx}{dt},\quad a = \frac{dv}{dt} = \frac{d^2x}{dt^2} \\ \frac{d}{dt}(ct^n) = nct^{n-1} \end{gathered}`,
        note: 'সরণ সমীকরণকে ১ বার অন্তরীকরণ করলে বেগ মেলে',
      },
      {
        id: 'k17-avg',
        label: 'গড় দ্রুতি ও গড় বেগ (Average)',
        latex: String.raw`\begin{gathered} v_{\text{avg}} = \frac{\text{মোট দূরত্ব}}{\text{মোট সময়}},\quad \bar{v} = \frac{\text{মোট সরণ}}{\text{মোট সময়}} \\ \text{সমদূরত্বে: } v_{\text{avg}} = \frac{2v_1v_2}{v_1+v_2} \end{gathered}`,
        note: 'পূর্ণ চক্রে ফিরে এলে সরণ ও গড় বেগ শূন্য',
      },
    ],
    speedShortcut: 'সমদূরত্বে যাওয়া-আসায় $v_{\\text{avg}}=\\frac{2v_1v_2}{v_1+v_2}$; আর $x=at^2+bt$ হলে সরাসরি $v=2at+b$ বসাও।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: সরণ $x(t)$ থেকে বেগ চাইলে পাওয়ার সামনে এনে ১ কমাও; ধ্রুবকের অন্তরক $0$।',
      'ধাপ ২: সময় মিনিটে দিলে ($0.5\\text{ min} = 30\\text{ s}$) আগে সেকেন্ডে নাও, নইলে অপশন মিলবে না।',
      'ধাপ ৩: সমান দূরত্ব $v_1, v_2$ বেগে অতিক্রম করলে কখনো গাণিতিক গড় $\\frac{v_1+v_2}{2}$ করো না — সর্বদা $\\frac{2v_1v_2}{v_1+v_2}$।',
    ],
    whenAndUnits: [
      'সরণ সময়ের ফাংশন হিসেবে দিলে ক্যালকুলাস ($\\frac{dx}{dt}$) ব্যবহার করো।',
      'বেগের মাত্রা $[LT^{-1}]$ ও একক $\\text{m s}^{-1}$; পূর্ণ বৃত্ত ঘুরে এলে দূরত্ব $2\\pi r$, সরণ $0$।',
    ],
    backgroundConcept:
      'সরণ হলো আদি ও শেষ বিন্দুর সরলরৈখিক দূরত্ব (ভেক্টর), আর অতিক্রান্ত পথের দৈর্ঘ্য দূরত্ব (স্কেলার)।\nক্ষুদ্র সময় $\\Delta t \\to 0$ সীমায় সরণের পরিবর্তনের হারই তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$।',
    solvedExamples: [
      {
        source: 'CU A 25-26',
        problem: 'একটি গতিশীল বস্তুর সরণ $x = 4t^2 + 10t\\text{ m}$ হলে $0.5\\text{ min}$ পর বস্তুটির বেগ কত?',
        steps: [
          { label: 'অন্তরীকরণ', content: '$v = \\frac{dx}{dt} = 8t + 10$' },
          { label: 'সময় রূপান্তর', content: '$t = 0.5\\text{ min} = 30\\text{ s} \\Rightarrow v = 8(30)+10 = 250\\text{ m s}^{-1}$' },
        ],
        answer: '$250\\text{ m s}^{-1}$',
      },
      {
        source: 'RU C 20-21',
        problem: 'একজন ছাত্র $4\\text{ m s}^{-1}$ বেগে স্কুলে গেল এবং $6\\text{ m s}^{-1}$ বেগে ফিরল। গড় দ্রুতি কত?',
        steps: [
          { label: 'শর্টকাট', content: '$v_{\\text{avg}} = \\frac{2\\times 4\\times 6}{4+6} = \\frac{48}{10} = 4.8\\text{ m s}^{-1}$' },
        ],
        answer: '$4.8\\text{ m s}^{-1}$',
      },
    ],
    varsityTrap: 'যাওয়া-আসার গড় দ্রুতিতে $\\frac{4+6}{2}=5$ দাগিও না — সঠিক উত্তর $\\frac{2\\times 4\\times 6}{10}=4.8\\text{ m s}^{-1}$!',
  },
  {
    id: 18,
    chapterId: 'ch03-kinematics',
    title: 'সমত্বরণে রৈখিক গতি, থামার দূরত্ব ও $t$-তম সেকেন্ড',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU'],
    examTags: ['JU 25-26', 'GST A 23-24', 'JU A 23-24', 'RU C 21-22'],
    solvingCards: [
      {
        id: 'k18-eq',
        label: 'সমত্বরণের চার সমীকরণ (SUVAT)',
        latex: String.raw`\begin{gathered} v = u + at,\quad s = \frac{u+v}{2}t \\ s = ut + \frac{1}{2}at^2,\quad v^2 = u^2 + 2as \end{gathered}`,
        note: 'স্থির অবস্থা ($u=0$) হলে $s \\propto t^2$ এবং $v \\propto \\sqrt{s}$',
      },
      {
        id: 'k18-stop',
        label: 'থামার দূরত্ব (Stopping Distance)',
        latex: String.raw`s = \frac{u^2}{2a},\quad u = \sqrt{2as}`,
        note: 'মন্দন দিয়ে থামালে $v=0$ ধরে সরাসরি বসাও',
      },
      {
        id: 'k18-nth',
        label: '$n$-তম সেকেন্ডে দূরত্ব',
        latex: String.raw`\begin{gathered} s_n = u + \frac{1}{2}a(2n - 1) \\ a = \frac{s_n - s_m}{n - m} \end{gathered}`,
        note: 'দুই আলাদা তম সেকেন্ড দিলে বিয়োগফল ভাগ সময় পার্থক্য',
      },
    ],
    speedShortcut: '$\\text{km/h}\\to\\text{m/s}$ করতে $3.6$ দিয়ে ভাগ; দুই $n$-তম সেকেন্ডে $a=\\frac{s_n-s_m}{n-m}$; থামার দূরত্ব $s=\\frac{u^2}{2a}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: সময় না থাকলে $v^2=u^2+2as$, আর $a$ না থাকলে গড়বেগ সূত্র $s=\\frac{u+v}{2}t$ সবচেয়ে দ্রুত।',
      'ধাপ ২: $n$-তম সেকেন্ড ও $m$-তম সেকেন্ডের দূরত্ব দিলে সরাসরি $a = \\frac{s_n-s_m}{n-m}$ (মাত্র ৫ সেকেন্ড)।',
      'ধাপ ৩: ক্ষমতা $P$ ও সময় $t$ দিলে কাজ-শক্তি উপপাদ্য $Pt = \\frac{1}{2}m(v^2-u^2)$ ব্যবহার করো।',
    ],
    whenAndUnits: [
      'ত্বরণ ধ্রুব (সমত্বরণ বা সমমন্দন) থাকলেই কেবল SUVAT সমীকরণ প্রযোজ্য।',
      '$90\\text{ km/h} = 25\\text{ m s}^{-1}$, $72\\text{ km/h} = 20\\text{ m s}^{-1}$, $36\\text{ km/h} = 10\\text{ m s}^{-1}$ মুখস্থ রাখো।',
    ],
    backgroundConcept:
      'সমত্বরণে বেগ সময়ের সাথে রৈখিকভাবে বাড়ে, তাই গড় বেগ হয় $\\frac{u+v}{2}$ এবং দূরত্ব $s = \\frac{u+v}{2}t$।\n$s_n = s(n) - s(n-1)$ বিয়োগ করলে $u + \\frac{1}{2}a(2n-1)$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'GST A 23-24',
        problem: '$20\\text{ m s}^{-1}$ বেগে ও $4\\text{ m s}^{-2}$ সমত্বরণে চলমান বস্তুকণার ৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব কত?',
        steps: [
          { label: 'সূত্র', content: '$s_5 = u + \\frac{1}{2}a(2\\times 5 - 1)$' },
          { label: 'মান', content: '$s_5 = 20 + 2\\times 9 = 38\\text{ m}$' },
        ],
        answer: '$38\\text{ m}$',
      },
      {
        source: 'RU F 13-14',
        problem: '$22\\text{ m s}^{-2}$ মন্দন সৃষ্টিকারী বল প্রয়োগ করে একটি গাড়িকে $44\\text{ m}$ দূরে থামানো হলে আদিবেগ কত?',
        steps: [
          { label: 'থামার সূত্র', content: '$u = \\sqrt{2as} = \\sqrt{2\\times 22\\times 44} = \\sqrt{44^2} = 44\\text{ m s}^{-1}$' },
        ],
        answer: '$44\\text{ m s}^{-1}$',
      },
    ],
    varsityTrap: '“৫ সেকেন্ডে দূরত্ব” ($s = ut+\\frac{1}{2}at^2$) আর “৫-তম সেকেন্ডে দূরত্ব” ($s_5 = u+\\frac{a}{2}(2n-1)$) এক নয়!',
  },
  {
    id: 19,
    chapterId: 'ch03-kinematics',
    title: 'মুক্তভাবে পড়ন্ত ও খাড়া ঊর্ধ্বে নিক্ষিপ্ত বস্তু',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU'],
    examTags: ['GST A 24-25', 'JU A 23-24', 'CU A 20-21', 'RU C 20-21'],
    solvingCards: [
      {
        id: 'k19-up',
        label: 'খাড়া ঊর্ধ্বে নিক্ষেপ (Vertical Throw)',
        latex: String.raw`\begin{gathered} H = \frac{u^2}{2g},\quad t_{\text{up}} = \frac{u}{g},\quad T = \frac{2u}{g} \\ H = \frac{1}{8}g(t_1+t_2)^2 \end{gathered}`,
        note: 'উত্থানকাল = পতনকাল; সর্বোচ্চ বিন্দুতে বেগ শূন্য',
      },
      {
        id: 'k19-drop',
        label: 'মুক্ত পতন, স্তম্ভ ও বাতাসের বাধা',
        latex: String.raw`\begin{gathered} h = \frac{1}{2}gt^2,\quad h_{\text{tower}} = -ut + \frac{1}{2}gt^2 \\ a = g - \frac{F_k}{m} \end{gathered}`,
        note: 'FPS এককে $g = 32\\text{ ft s}^{-2}$, SI-তে $9.8$ বা $10$',
      },
      {
        id: 'k19-meet',
        label: 'মিলনকাল ও শক্তি বিভাজন',
        latex: String.raw`t_{\text{meet}} = \frac{h}{u},\quad E_k = kE_p \Rightarrow x = \frac{h}{k+1}`,
        note: 'উপর থেকে ছাড়া ও নিচ থেকে ছোড়ায় $g$ কেটে যায়',
      },
    ],
    speedShortcut: 'মিলনকাল $t=\\frac{h}{u}$; $E_k=kE_p$ হলে ভূমি থেকে উচ্চতা $x=\\frac{h}{k+1}$; $19.6\\text{ m/s}\\to t=2\\text{ s}, H=19.6\\text{ m}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $h$ উচ্চতা থেকে ফেলা ও নিচ থেকে $u$ বেগে ছোড়া দুই বস্তুর ক্ষেত্রে $\\frac{1}{2}gt^2$ কেটে সরাসরি $t = \\frac{h}{u}$।',
      'ধাপ ২: বেলুন বা স্তম্ভ থেকে $u$ বেগে উপরে ছুড়ে $t$ সেকেন্ডে ভূমিতে পড়লে $h = -ut + \\frac{1}{2}gt^2$।',
      'ধাপ ৩: $u$ যদি $9.8$-এর গুণিতক হয় ($9.8, 19.6, 49, 98$), তবে $\\frac{u}{g}$ সরাসরি পূর্ণসংখ্যা ($1, 2, 5, 10\\text{ s}$)।',
    ],
    whenAndUnits: [
      'বাতাসের বাধা থাকলে নিচের দিকে নিট ত্বরণ $a = \\frac{mg - F_k}{m} = g - \\frac{F_k}{m}$।',
      'অপশন ফুটে (ft) থাকলে অবশ্যই $g = 32\\text{ ft s}^{-2}$ এবং সেমিতে থাকলে $g = 980\\text{ cm s}^{-2}$ বসাবে।',
    ],
    backgroundConcept:
      'অভিকর্ষজ ত্বরণ $g$ বস্তুর ভরের ওপর নির্ভর করে না, তাই বায়ুশূন্য স্থানে সব বস্তু একই সময়ে নিচে পড়ে।\nঅনুভূমিক বেগ থাকলেও উল্লম্ব পতনকাল $t = \\sqrt{\\frac{2h}{g}}$ অপরিবর্তিত থাকে।',
    solvedExamples: [
      {
        source: 'GST A 24-25',
        problem: '$60\\text{ m}$ উঁচু থেকে একটি বল ফেলা হলো। একই সময়ে অন্য একটি বল $30\\text{ m s}^{-1}$ বেগে উপরে নিক্ষেপ করলে কতক্ষণে তারা মিলিত হবে?',
        steps: [
          { label: 'মিলন শর্টকাট', content: '$t = \\frac{h}{u} = \\frac{60}{30} = 2\\text{ s}$' },
        ],
        answer: '$2\\text{ s}$',
      },
      {
        source: 'CU A 20-21',
        problem: 'একটি বস্তু ছাদ হতে মুক্তভাবে $4\\text{ s}$-এ ভূমিতে পতিত হয়। শেষ $2\\text{ s}$-এ বস্তুটি কত ফুট দূরত্ব অতিক্রম করল?',
        steps: [
          { label: 'মোট ৪ সেকেন্ড', content: '$s_4 = \\frac{1}{2}\\times 32\\times 4^2 = 256\\text{ ft}$' },
          { label: 'শেষ ২ সেকেন্ড', content: '$s_4 - s_2 = 256 - \\frac{1}{2}(32)(2^2) = 256 - 64 = 192\\text{ ft}$' },
        ],
        answer: '$192\\text{ ft}$',
      },
    ],
    varsityTrap: '“৫ সেকেন্ড পর ভূমি থেকে উচ্চতা” চাইলে $H_0 - \\frac{1}{2}gt^2$ বের করবে, শুধু অতিক্রান্ত দূরত্ব $\\frac{1}{2}gt^2$ দাগিও না!',
  },
  {
    id: 20,
    chapterId: 'ch03-kinematics',
    title: 'আপেক্ষিক গতি ও গতির লেখচিত্র (Slope & Area)',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'GST'],
    examTags: ['RU C 25-26', 'RU C 22-23', 'GST A 21-22', 'JU A 17-18'],
    solvingCards: [
      {
        id: 'k20-graph',
        label: 'লেখচিত্রের ঢাল ও ক্ষেত্রফল',
        latex: String.raw`\begin{gathered} s\text{-}t\text{ ঢাল} = v,\quad v\text{-}t\text{ ঢাল} = a \\ v\text{-}t\text{ ক্ষেত্রফল} = s \end{gathered}`,
        note: 'ঢাল = অন্তরীকরণ, ক্ষেত্রফল = সমাকলন',
      },
      {
        id: 'k20-shape',
        label: 'আকৃতি ও আপেক্ষিক বেগ',
        latex: String.raw`\begin{gathered} v = u+at \to y\text{-অক্ষ ছেদী রেখা},\; h=\tfrac{1}{2}gt^2 \to \text{পরাবৃত্ত} \\ v_{\text{rel}} = v_1 + v_2\;(\text{বিপরীত}),\quad t_{\text{meet}} = \frac{d}{v_1+v_2} \end{gathered}`,
        note: 'বিপরীত দিকে চললে আপেক্ষিক বেগ যোগ হয়',
      },
    ],
    speedShortcut: '$s$-$t$ ঢাল $=v$, $v$-$t$ ঢাল $=a$, $v$-$t$ ক্ষেত্রফল $=s$; বিপরীতমুখী গাড়ির মিলনকাল $t=\\frac{d}{v_1+v_2}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $v$-$t$ গ্রাফে দুটি বিন্দু $(t_1,v_1), (t_2,v_2)$ দিলে ত্বরণ $a = \\frac{v_2-v_1}{t_2-t_1}$।',
      'ধাপ ২: আদিবেগ $u \\ne 0$ থাকলে $v=u+at$ সরলরেখাটি মূলবিন্দু দিয়ে যায় না — $y$-অক্ষকে $(0, u)$ বিন্দুতে ছেদ করে।',
      'ধাপ ৩: দুটি ট্রেন স্থির লোককে $t_1, t_2$ এবং পরস্পরকে $T$ সেকেন্ডে পার হলে $\\frac{v_1}{v_2} = \\frac{|T-t_2|}{|t_1-T|}$।',
    ],
    whenAndUnits: [
      'সমবেগে চললে $s = s_0 + vt$ ($s$-$t$ লেখ সরলরেখা) এবং ত্বরণ সর্বদা $a = 0$।',
      'সমদ্রুতিতে বৃত্তাকার পথে চললে দিক বদলায় বলে কেন্দ্রমুখী ত্বরণ থাকে, কিন্তু সমবেগে ত্বরণ কখনো থাকে না।',
    ],
    backgroundConcept:
      'যেকোনো $y$-$x$ লেখচিত্রের ঢাল $\\frac{dy}{dx}$ এবং নিচের ক্ষেত্রফল $\\int y\\,dx$ নির্দেশ করে।\nতাই $v$-$t$ গ্রাফের ঢাল $\\frac{dv}{dt}=a$ এবং ক্ষেত্রফল $\\int v\\,dt = s$ পাওয়া যায়।',
    referenceTable: {
      title: 'গতির লেখচিত্র কুইক চিটশিট',
      headers: ['লেখচিত্র', 'সমবেগ (a = 0)', 'সমত্বরণ (a = ধ্রুব)', 'ঢাল / ক্ষেত্রফল'],
      rows: [
        { cells: ['s বনাম t', 'সরলরেখা (স্থির ঢাল)', 'পরাবৃত্ত (s ∝ t²)', 'ঢাল = বেগ (v)'] },
        { cells: ['v বনাম t', 't-অক্ষের সমান্তরাল', 'সরলরেখা (u≠0 হলে y-ছেদী)', 'ঢাল = a, ক্ষেত্রফল = s'] },
        { cells: ['a বনাম t', 't-অক্ষ বরাবর (a=0)', 't-অক্ষের সমান্তরাল', 'ক্ষেত্রফল = Δv'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: 'আদি বেগবিশিষ্ট বস্তু সমত্বরণে চলমান হলে বেগ-সময় লেখচিত্রের সরলরেখাটি কেমন হবে?',
        steps: [
          { label: 'সমীকরণ', content: '$v = u + at$ যেখানে $t=0$ সময়ে $v = u \\ne 0$' },
          { label: 'সিদ্ধান্ত', content: 'রেখাটি $y$-অক্ষকে $(0, u)$ বিন্দুতে ছেদ করবে।' },
        ],
        answer: '$y$-অক্ষ ছেদনকারী',
      },
      {
        source: 'JU A 12-13',
        problem: '$v$-$t$ গ্রাফে $v=u+at$ সরলরেখাটি $(0,2)$ ও $(3,5)$ বিন্দুগামী হলে ত্বরণ কত?',
        steps: [
          { label: 'ঢাল = ত্বরণ', content: '$a = \\frac{5 - 2}{3 - 0} = \\frac{3}{3} = 1\\text{ m s}^{-2}$' },
        ],
        answer: '$1\\text{ m s}^{-2}$',
      },
    ],
    varsityTrap: 'সরণ পাওয়া যায় $v$-$t$ লেখের **ক্ষেত্রফল** থেকে (ঢাল থেকে নয়); আর ত্বরণ পাওয়া যায় $v$-$t$ লেখের **ঢাল** থেকে!',
  },
  {
    id: 21,
    chapterId: 'ch03-kinematics',
    title: 'প্রাসের বিচরণকাল ($T$), উত্থানকাল ও সর্বাধিক উচ্চতা ($H$)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU'],
    examTags: ['GST A 25-26', 'RU C 20-21', 'JU A 19-20', 'RU C 13-14'],
    solvingCards: [
      {
        id: 'k21-ht',
        label: 'উচ্চতা ও বিচরণকাল (H, T)',
        latex: String.raw`\begin{gathered} t_{\text{up}} = \frac{u\sin\theta}{g},\quad T = \frac{2u\sin\theta}{g} \\ H = \frac{u^2\sin^2\theta}{2g},\quad \frac{H}{t_{\text{up}}^2} = \frac{g}{2} \end{gathered}`,
        note: 'উল্লম্ব উপাংশ $u\\sin\\theta$ দ্বারাই $H$ ও $T$ নিয়ন্ত্রিত',
      },
      {
        id: 'k21-top',
        label: 'সর্বোচ্চ বিন্দুতে বেগ ও গতিশক্তি',
        latex: String.raw`\begin{gathered} v_{\min} = u_x = u\cos\theta\;(\text{ধ্রুবক}) \\ E_{\text{top}} = E_0 \cos^2\theta \end{gathered}`,
        note: 'সর্বোচ্চ বিন্দুতে $v_y=0$, কিন্তু $v_x = u\\cos\\theta \\ne 0$',
      },
    ],
    speedShortcut: 'সর্বোচ্চ বিন্দুতে বেগ $u\\cos\\theta$ ও গতিশক্তি $E\\cos^2\\theta$ ($45^\\circ\\to E/2$); কোণ বাড়লে $u_x$ কমে, $H,T$ বাড়ে।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: সর্বোচ্চ বিন্দুতে অনুভূমিক বেগ $u\\cos\\theta$ অপরিবর্তিত থাকে — তাই গতিশক্তি $\\cos^2\\theta$ গুণ ($45^\\circ \\to \\frac{E}{2}$, $60^\\circ \\to \\frac{E}{4}$)।',
      'ধাপ ২: $\\theta = 30^\\circ$ হলে $\\sin 30^\\circ = \\frac{1}{2}$, তাই $T = \\frac{u}{g}$ এবং $H = \\frac{u^2}{8g}$ সরাসরি বসে।',
      'ধাপ ৩: সর্বোচ্চ বিন্দুতে পৌঁছাতে সময় $t$ ও উচ্চতা $H$ দিলে অনুপাত $\\frac{H}{t^2} = \\frac{g}{2}$ সর্বদা ধ্রুবক।',
    ],
    whenAndUnits: [
      'প্রাসের ওপর কেবল নিচের দিকে অভিকর্ষজ ত্বরণ $g$ কাজ করে, তাই অনুভূমিক উপাংশ $u\\cos\\theta$ সর্বদা ধ্রুবক।',
      '$30^\\circ$ থেকে $40^\\circ$ করলে $\\sin\\theta$ বাড়ে ($H, T, R$ বাড়ে), কিন্তু $\\cos\\theta$ কমে ($u_x$ কমে)।',
    ],
    backgroundConcept:
      'প্রাসের দ্বিমাত্রিক গতি দুটি স্বাধীন একমাত্রিক গতির সমষ্টি: অনুভূমিক সমবেগ ($u\\cos\\theta$) ও উল্লম্ব সমত্বরণ ($-g$)।\nসর্বোচ্চ বিন্দুতে উল্লম্ব বেগ $v_y=0$ হওয়ায় মোট বেগ হয় সর্বনিম্ন ($u\\cos\\theta$) এবং ত্বরণের সাথে লম্ব।',
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: 'একটি ক্রিকেট বলকে অনুভূমিকের সাথে $30^\\circ$ কোণে $30\\text{ m s}^{-1}$ বেগে আঘাত করলে বলটি কতক্ষণ শূন্যে থাকবে?',
        steps: [
          { label: 'বিচরণকাল', content: '$T = \\frac{2u\\sin 30^\\circ}{g} = \\frac{2\\times 30\\times 0.5}{9.8}$' },
          { label: 'ফলাফল', content: '$T = \\frac{30}{9.8} \\approx 3.061\\text{ s}$' },
        ],
        answer: '$3.061\\text{ s}$',
      },
      {
        source: 'RU C 20-21',
        problem: '$196\\text{ m s}^{-1}$ বেগে অনুভূমিকের সাথে $30^\\circ$ কোণে প্রক্ষিপ্ত বস্তুর ভ্রমণকাল কত?',
        steps: [
          { label: 'কাটাকাটি', content: '$T = \\frac{2\\times 196\\times \\frac{1}{2}}{9.8} = \\frac{196}{9.8} = 20\\text{ s}$' },
        ],
        answer: '$20\\text{ s}$',
      },
    ],
    varsityTrap: 'তির্যক প্রাসের সর্বোচ্চ বিন্দুতে বেগ ও গতিশক্তি শূন্য নয় — বরং $v = u\\cos\\theta$ এবং $E_k = E\\cos^2\\theta$!',
  },
  {
    id: 22,
    chapterId: 'ch03-kinematics',
    title: 'প্রাসের আনুভূমিক পাল্লা ($R$), অনুভূমিক প্রক্ষেপ ও গতিপথ',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'CU'],
    examTags: ['JnU A 15-16', 'RU C 20-21', 'RU G 17-18', 'RU H 13-14'],
    solvingCards: [
      {
        id: 'k22-range',
        label: 'আনুভূমিক পাল্লা ও সর্বোচ্চ পাল্লা',
        latex: String.raw`\begin{gathered} R = \frac{u^2\sin 2\theta}{g},\quad R_{\max} = \frac{u^2}{g}\;(\theta=45^\circ) \\ R = 4H\cot\theta \end{gathered}`,
        note: '$R=H$ হলে $\\tan\\theta = 4$; পূরক কোণে পাল্লা সমান',
      },
      {
        id: 'k22-horiz',
        label: 'অনুভূমিক প্রক্ষেপ (বিমান/দালান)',
        latex: String.raw`\begin{gathered} t = \sqrt{\frac{2h}{g}},\quad x = v_0 t = v_0\sqrt{\frac{2h}{g}} \\ y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}\;(\text{পরাবৃত্ত}) \end{gathered}`,
        note: 'পতনকাল কেবল উচ্চতা $h$-এর ওপর নির্ভরশীল',
      },
    ],
    speedShortcut: '$45^\\circ$-এ $R_{\\max}=\\frac{u^2}{g}$; বিমান/ছাদ থেকে অনুভূমিক নিক্ষেপে $t=\\sqrt{\\frac{2h}{g}}$ ও $x=vt$; গতিপথ পরাবৃত্ত।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $\\sin 2\\theta$-এর মান $1$ হয় যখন $2\\theta=90^\\circ \\Rightarrow \\theta=45^\\circ$, তাই $45^\\circ$ কোণে পাল্লা সর্বাধিক।',
      'ধাপ ২: বিমান থেকে বোমা বা ছাদ থেকে অনুভূমিকভাবে পাথর ছাড়লে $u_y=0$, তাই প্রথমে $t=\\sqrt{\\frac{2h}{g}}$ তারপর $x=vt$।',
      'ধাপ ৩: বায়ুশূন্য স্থানে প্রাসের গতিপথ নিখুঁত পরাবৃত্ত (Parabola), কিন্তু বায়ু থাকলে ঘর্ষণের ফলে পরাবৃত্ত থাকে না।',
    ],
    whenAndUnits: [
      'FPS এককে $u=32\\text{ ft/s}$ ও $g=32\\text{ ft/s}^2$ দিলে $u^2/g = 32\\text{ ft}$ সরাসরি কেটে যায়।',
      'দেয়ালে আঘাতের উচ্চতা চাইলে সঞ্চারপথ সমীকরণ $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$ ব্যবহার করো।',
    ],
    backgroundConcept:
      'পাল্লা $R = (u\\cos\\theta)T = \\frac{u^2(2\\sin\\theta\\cos\\theta)}{g} = \\frac{u^2\\sin 2\\theta}{g}$।\n$y(x)$ সমীকরণটি $x$-এর দ্বিঘাত হওয়ায় বায়ুশূন্য স্থানে প্রাসের গতিপথ সর্বদা পরাবৃত্তাকার।',
    solvedExamples: [
      {
        source: 'RU C 20-21',
        problem: '$32\\text{ ft s}^{-1}$ আদিবেগে ভূমির সাথে $30^\\circ$ কোণে প্রক্ষিপ্ত বস্তুর আনুভূমিক পাল্লা কত?',
        steps: [
          { label: 'FPS সূত্র', content: '$R = \\frac{32^2\\sin 60^\\circ}{32} = 32\\times\\frac{\\sqrt{3}}{2}$' },
          { label: 'মান', content: '$R = 16\\sqrt{3}\\text{ ft}$' },
        ],
        answer: '$16\\sqrt{3}\\text{ ft}$',
      },
      {
        source: 'RU G 17-18',
        problem: 'একটি বল $20\\text{ m s}^{-1}$ বেগে অনুভূমিকের সাথে $45^\\circ$ কোণে নিক্ষেপ করা হলো। বলটি কত দূরত্বে পড়বে?',
        steps: [
          { label: 'সর্বোচ্চ পাল্লা', content: '$R_{\\max} = \\frac{20^2}{10} = 40\\text{ m}$ ($g=9.8$ এ $40.8\\text{ m} \\approx 40\\text{ m}$)' },
        ],
        answer: '$40\\text{ m}$',
      },
    ],
    varsityTrap: 'বায়ুশূন্য স্থানে গতিপথ পরাবৃত্ত, কিন্তু প্রশ্নে “বায়ুযুক্ত স্থানে” বললে গতিপথ পরাবৃত্ত **নয়**!',
  },
  {
    id: 23,
    chapterId: 'ch03-kinematics',
    title: 'বৃত্তীয় গতি, কৌণিক বেগ ($\\omega$), কেন্দ্রমুখী ত্বরণ ও ঘড়ির কাঁটা',
    tier: 'medium',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['JU 25-26', 'GST A 23-24', 'JU A 23-24', 'RU C 22-23', 'JnU A 16-17'],
    solvingCards: [
      {
        id: 'k23-omega',
        label: 'কৌণিক ও রৈখিক সম্পর্ক',
        latex: String.raw`\begin{gathered} \omega = \frac{2\pi N}{t} = \frac{2\pi}{T},\quad v = \omega r \\ s = r\theta,\quad a_c = \frac{v^2}{r} = \omega^2 r \end{gathered}`,
        note: 'কৌণিক বেগ $\\omega$ ব্যাসার্ধ $r$-এর ওপর নির্ভর করে না',
      },
      {
        id: 'k23-clock',
        label: 'ঘড়ির কাঁটা ও কৌণিক ত্বরণ',
        latex: String.raw`\begin{gathered} \omega_s = \frac{\pi}{30},\;\; \omega_m = \frac{\pi}{1800},\;\; \omega_h = \frac{\pi}{21600}\;\text{rad s}^{-1} \\ \tau = I\alpha = mK^2\alpha \end{gathered}`,
        note: 'কৌণিক দূরত্ব ($\\theta$)-এর একক $\\text{rad}$, এটি মাত্রাহীন',
      },
    ],
    speedShortcut: 'মিনিটে $N$ পাক $\\Rightarrow \\omega = \\frac{\\pi N}{30}$; মিনিটের কাঁটা $\\omega_m=\\frac{\\pi}{1800}\\approx 1.74\\times 10^{-3}\\text{ rad/s}$; $a_c=\\frac{v^2}{r}$।',
    smartLabel: 'স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: মিনিটে $N$ বার ঘুরলে $t=60\\text{ s}$ বসিয়ে সরাসরি $\\omega = \\frac{2\\pi N}{60} = \\frac{\\pi N}{30}$ ($30\\text{ rpm}\\to\\pi$, $60\\text{ rpm}\\to 2\\pi$)।',
      'ধাপ ২: ঘড়ির কাঁটার দৈর্ঘ্য বা পাখার ব্যাসার্ধ $r$ দিলেও $\\omega$ বের করতে $r$ লাগে না (শুধু $v = \\omega r$-এ লাগে)।',
      'ধাপ ৩: পৃথিবীর পৃষ্ঠে দুই শহরের দূরত্ব চাইলে $s = r\\theta$ ($\\theta$ রেডিয়ানে) সরাসরি গুণ করো।',
    ],
    whenAndUnits: [
      'কৌণিক বেগের একক $\\text{rad s}^{-1}$ (কখনো $\\text{m s}^{-1}$ নয়); কৌণিক ত্বরণের একক $\\text{rad s}^{-2}$।',
      'সুষম বৃত্তীয় গতিতে দ্রুতি ধ্রুব থাকলেও দিক বদলায় বলে কেন্দ্রমুখী ত্বরণ $a_c = \\frac{v^2}{r}$ বিদ্যমান।',
    ],
    backgroundConcept:
      'একটি পূর্ণ ঘূর্ণনে কৌণিক সরণ $2\\pi$ রেডিয়ান এবং রৈখিক দূরত্ব $2\\pi r$, তাই $v = \\frac{2\\pi r}{T} = \\omega r$।\nরৈখিক বেগের দিক পরিবর্তনের কারণে কেন্দ্রের দিকে $a_c = \\frac{v^2}{r}$ ত্বরণ কাজ করে।',
    solvedExamples: [
      {
        source: 'JU 25-26',
        problem: 'একটি বৈদ্যুতিক পাখা প্রতি মিনিটে $30$ বার ঘোরে ($r$ ব্যাসার্ধ)। পাখাটির কৌণিক বেগ কত?',
        steps: [
          { label: 'সূত্র', content: '$\\omega = \\frac{2\\pi N}{t} = \\frac{2\\pi\\times 30}{60} = \\pi\\text{ rad s}^{-1}$' },
        ],
        answer: '$\\pi\\text{ rad s}^{-1}$',
      },
      {
        source: 'RU C 22-23',
        problem: 'পৃথিবীর ব্যাসার্ধ $6000\\text{ km}$। ঢাকা ও রাজশাহী কেন্দ্রে $\\frac{\\pi}{60}\\text{ rad}$ কোণ উৎপন্ন করলে দূরত্ব কত?',
        steps: [
          { label: 'বৃত্তচাপ', content: '$s = r\\theta = 6000\\times\\frac{\\pi}{60} = 100\\pi \\approx 314.16\\text{ km}$' },
        ],
        answer: '$314.16\\text{ km}$',
      },
    ],
    varsityTrap: 'মিনিটের কাঁটার দৈর্ঘ্য $18\\text{ cm}$ বা পাখার ব্যাসার্ধ $r$ প্রশ্নে বিভ্রান্ত করার জন্য দেয় — কৌণিক বেগে $r$ ব্যবহৃত হয় না!',
  },
];
