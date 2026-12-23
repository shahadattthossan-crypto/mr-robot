import type { MathChapterMeta, MathTypeItem } from '../types';

export const CH09_DIFFERENTIATION_META: MathChapterMeta = {
  id: 'ch09-differentiation',
  nameBn: 'অন্তরীকরণ',
  nameEn: 'Differentiation',
  paperInfo: '১ম পত্র · অধ্যায় ৯',
  examHighlight: '৪–৬ প্রশ্ন · L\'Hôpital, শর্টকাট ও চরমমান মাস্টার',
  typeCount: 9,
  shortDesc:
    'লিমিট, চেইন রুল, বিপরীত-পরামিতিক, u^v, অব্যক্ত (-Fx/Fy), n-তম অন্তরজ, স্পর্শক-অভিলম্ব ও লঘুমান-গুরুমান — ৩৭ সেকেন্ডে সলভ সিস্টেম',
};

export const CH09_DIFFERENTIATION_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 17: লিমিট ১ — L'Hôpital, 0/0 ও ত্রিকোণমিতিক/বীজগাণিতিক লিমিট
  // =========================================================================
  {
    id: 17,
    chapterId: 'ch09-differentiation',
    title: 'লিমিট ১: L\'Hôpital, $\\frac{0}{0}$ ও ত্রিকোণমিতিক লিমিট',
    tier: 'high',
    varsityTags: ['RU', 'CU', 'JU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'CU A 25-26', 'JnU A 24-25', 'GST A 23-24', 'KhU A 25-26'],
    solvingCards: [
      {
        id: 'm9-t17-f1',
        label: 'সহগ-অনুপাত ও $\\cos$ হ্যাক',
        latex:
          '\\begin{gathered} \\lim_{x\\to 0}\\tfrac{\\sin ax}{bx} = \\lim_{x\\to 0}\\tfrac{\\tan^{-1} ax}{bx} = \\tfrac{a}{b} \\\\ \\lim_{x\\to 0}\\tfrac{\\cos ax - \\cos bx}{x^2} = \\tfrac{b^2-a^2}{2} \\end{gathered}',
        note: '$1-\\cos ax \\approx \\frac{a^2x^2}{2}$; সহগের বর্গের বিয়োগফলকে ২ দিয়ে ভাগ!',
      },
      {
        id: 'm9-t17-f2',
        label: 'রুট বিয়োগ ও L\'Hôpital',
        latex:
          '\\begin{gathered} \\lim_{x\\to 0}\\tfrac{\\sqrt{1+ax}-\\sqrt{1-bx}}{x} = \\tfrac{a+b}{2} \\\\ \\tfrac{0}{0},\\;\\tfrac{\\infty}{\\infty} \\implies \\lim\\tfrac{f(x)}{g(x)} = \\lim\\tfrac{f\'(x)}{g\'(x)} \\end{gathered}',
        note: 'রুট-বিয়োগে $x$-এর সহগ দুটো যোগ করে ২ দিয়ে ভাগ দাও।',
      },
      {
        id: 'm9-t17-f3',
        label: 'সংজ্ঞা-লিমিট ও অস্তিত্ব',
        latex:
          '\\begin{gathered} \\lim_{h\\to 0}\\tfrac{f(x+h)-f(x)}{h} = f\'(x) \\\\ \\text{LHL} \\ne \\text{RHL} \\implies \\text{অস্তিত্ব নেই} \\end{gathered}',
        note: '$\\frac{\\sin x-\\sin y}{x-y}\\to \\cos y$; $|x-a|$ কোণায় অন্তরজ অসংজ্ঞায়িত।',
      },
    ],
    speedShortcut:
      '$0/0$ দেখলেই L\'Hôpital (উপরে-নিচে অন্তরজ); $\\frac{\\cos ax-\\cos bx}{\\cos cx-\\cos dx}$ হলেই সরাসরি $\\frac{b^2-a^2}{d^2-c^2}$ বসাও!',
    smartLabel: 'L\'Hôpital ও ত্রিকোণমিতিক লিমিট স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: প্রথমে লিমিটের মান বসিয়ে দেখো $0/0$ আসে কি না; না এলে সরাসরি মানই উত্তর।',
      'ধাপ ২: $0/0$ এলে লব ও হরকে আলাদাভাবে $x$-এর সাপেক্ষে অন্তরীকরণ করে মান বসাও (L\'Hôpital)।',
      'ধাপ ৩: $\\sin ax, \\tan ax, \\tan^{-1} ax$ ছোট $x$-এ সোজা $ax$ এবং $1-\\cos ax \\to \\frac{a^2x^2}{2}$ ধরে ২ সেকেন্ডে কাটো।',
      'ধাপ ৪: $\\lim_{x\\to\\infty} k^x\\sin(a/k^x)$ আকারে $k^x$ কেটে সরাসরি $a$ উত্তর দাও।',
    ],
    whenAndUnits: [
      '$\\lim_{x\\to 0}\\frac{1-\\cos x}{x} = 0$, কিন্তু $\\lim_{x\\to 0}\\frac{1-\\cos x}{x^2} = \\frac{1}{2}$ — হরের ঘাত খেয়াল রাখো।',
      '$\\cot x$ বিচ্ছিন্ন $x = n\\pi$-তে; $\\tan x$ বিচ্ছিন্ন $x = (2n+1)\\frac{\\pi}{2}$-তে।',
      'L\'Hôpital শুধু $0/0$ বা $\\infty/\\infty$ আকারেই খাটে; $\\frac{\\cos x}{x}$ ($1/0$)-এ লিমিট অস্তিত্বহীন।',
    ],
    backgroundConcept:
      'অতিক্ষুদ্র $x$-এর জন্য $\\sin x \\approx \\tan x \\approx x$ এবং $\\cos x \\approx 1 - \\frac{x^2}{2}$, যা থেকেই সব ৩-সেকেন্ড শর্টকাট আসে।',
    referenceTable: {
      title: '৫-সেকেন্ড স্ট্যান্ডার্ড লিমিট চার্ট ($x \\to 0$)',
      headers: ['লিমিট আকার', 'ডাইরেক্ট উত্তর', 'ভার্সিটি উদাহরণ'],
      rows: [
        { cells: ['$\\frac{\\sin ax}{bx},\\; \\frac{\\tan^{-1} ax}{bx}$', '$\\frac{a}{b}$', '$\\frac{\\tan^{-1}2x}{x} = 2$'] },
        { cells: ['$\\frac{1-\\cos ax}{x^2}$', '$\\frac{a^2}{2}$', '$\\frac{1-\\cos x}{x^2} = \\frac{1}{2}$'] },
        { cells: ['$\\frac{\\cos ax - \\cos bx}{x^2}$', '$\\frac{b^2-a^2}{2}$', '$\\frac{\\cos 2x-\\cos 3x}{x^2} = \\frac{5}{2}$'] },
        { cells: ['$\\frac{\\sqrt{1+ax}-\\sqrt{1-bx}}{x}$', '$\\frac{a+b}{2}$', '$\\frac{\\sqrt{1+2x}-\\sqrt{1-3x}}{x} = \\frac{5}{2}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 25-26',
        problem: '$\\lim_{x\\to 0} \\frac{\\cos 2x - \\cos 3x}{x^2} = ?$',
        steps: [
          { label: 'বর্গ-বিয়োগ হ্যাক', content: '$\\frac{b^2 - a^2}{2} = \\frac{3^2 - 2^2}{2}$' },
          { label: 'উত্তর', content: '$\\frac{9 - 4}{2} = \\frac{5}{2}$' },
        ],
        answer: '$\\frac{5}{2}$',
      },
      {
        source: 'RU C 20-21',
        problem: '$\\lim_{x\\to 0} \\frac{\\cos 7x - \\cos 9x}{\\cos 3x - \\cos 5x} = ?$',
        steps: [
          { label: 'অনুপাত হ্যাক', content: '$\\frac{9^2 - 7^2}{5^2 - 3^2} = \\frac{81 - 49}{25 - 9}$' },
          { label: 'উত্তর', content: '$\\frac{32}{16} = 2$' },
        ],
        answer: '$2$',
      },
    ],
    varsityTrap:
      '$\\lim_{x\\to 0}\\frac{\\cos x}{x}$-এ L\'Hôpital মারলে ভুল হবে—এটি $1/0$ আকার, বাম ও ডান লিমিট অসমান বলে লিমিট অস্তিত্বহীন!',
  },

  // =========================================================================
  // TYPE 18: লিমিট ২ — e^x, ln(1+x), (1+ax)^(b/x) ও x -> infinity শর্টকাট
  // =========================================================================
  {
    id: 18,
    chapterId: 'ch09-differentiation',
    title: 'লিমিট ২: $e^x$, $\\ln(1+x)$, $(1+ax)^{c/x}$ ও $x\\to\\infty$ হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['DU A 25-26', 'JnU A 25-26', 'JU A 24-25', 'CU A 23-24', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm9-t18-f1',
        label: 'সূচক ও লগ লিমিট',
        latex:
          '\\begin{gathered} \\lim_{x\\to 0}\\tfrac{e^{ax}-1}{x} = \\lim_{x\\to 0}\\tfrac{\\ln(1+ax)}{x} = a \\\\ \\lim_{x\\to 0}\\tfrac{a^x - b^x}{x} = \\ln\\!\\left(\\tfrac{a}{b}\\right) \\end{gathered}',
        note: '$e^{ax}-1$ বা $\\ln(1+ax)$ দেখলেই $x$-এর সহগ $a$ উত্তর!',
      },
      {
        id: 'm9-t18-f2',
        label: '$1^\\infty$ পাওয়ার-গুণ হ্যাক',
        latex:
          '\\begin{gathered} \\lim_{x\\to 0}(1+ax)^{\\frac{bx+c}{x}} = e^{ac} \\\\ \\lim_{x\\to\\infty}\\!\\left(1+\\tfrac{k}{x}\\right)^{mx+n} = e^{km} \\end{gathered}',
        note: 'ভিতরের সহগ $\\times$ পাওয়ারের $1/x$ সহগ = $e$-এর ঘাত!',
      },
      {
        id: 'm9-t18-f3',
        label: '$x\\to\\infty$ সর্বোচ্চ ঘাত হ্যাক',
        latex:
          '\\begin{gathered} \\lim_{x\\to\\infty}\\tfrac{px^n + \\dots}{qx^n + \\dots} = \\tfrac{p}{q} \\\\ \\lim_{x\\to\\infty}\\tfrac{a\\cdot 3^x - 3^{-x}}{b\\cdot 3^x + 3^{-x}} = \\tfrac{a}{b} \\end{gathered}',
        note: 'লব-হরের সর্বোচ্চ ঘাত সমান হলেই তাদের সহগের অনুপাত উত্তর।',
      },
    ],
    speedShortcut:
      '$(1+ax)^{c/x}\\to e^{ac}$, $\\frac{a^x-b^x}{x}\\to \\ln(a/b)$, আর $x\\to\\infty$ ভগ্নাংশে সর্বোচ্চ ঘাতের সহগ অনুপাত নাও!',
    smartLabel: 'সূচক, লগ ও অসীম লিমিট স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $1^\\infty$ আকারে $(1+ax)^{b + c/x}$ এর ধ্রুবক $b$ বাদ দাও; শুধু $a \\times c$ নিয়ে $e^{ac}$ বসাও।',
      'ধাপ ২: $\\frac{e^{ax}+e^{-ax}-2}{x^2}$ দেখলে দুইবার অন্তরজ ছাড়াই সরাসরি $a^2$ দাগাও!',
      'ধাপ ৩: $x\\to\\infty$ বহুপদী ভগ্নাংশে ছোট ঘাতগুলো বাদ দিয়ে শুধু সর্বোচ্চ ঘাতের সহগ ভাগ করো।',
      'ধাপ ৪: $x\\to -\\infty$ রুটের ভেতর $\\sqrt{x^2} = |x| = -x$ হয়—চিহ্ন সাবধানে নাও।',
    ],
    whenAndUnits: [
      '$\\lim_{x\\to\\infty}\\left(\\frac{x}{1+x}\\right)^x = \\frac{1}{\\lim(1+1/x)^x} = e^{-1} = \\frac{1}{e}$।',
      '$\\lim_{x\\to 0}\\frac{e^x}{x}$ অস্তিত্বহীন (বামে $-\\infty$, ডানে $+\\infty$)।',
      '$\\lim_{x\\to\\infty}\\{\\ln(ax+b)-\\ln(cx+d)\\} = \\ln(a/c)$ — ৩ সেকেন্ডে উত্তর!',
    ],
    backgroundConcept:
      '$e$-এর সংজ্ঞা ও টেইলর ধারা $e^{ax} = 1+ax+\\frac{a^2x^2}{2!}+\\dots$ থেকে সূচক ও $1^\\infty$ শর্টকাট সরাসরি আসে।',
    referenceTable: {
      title: 'বারবার আসা $e$ ও $\\infty$ লিমিট প্যাটার্ন',
      headers: ['প্যাটার্ন', '৩-সেকেন্ড উত্তর', 'ভার্সিটি উদাহরণ'],
      rows: [
        { cells: ['$\\lim_{x\\to 0}\\frac{a^x-b^x}{x}$', '$\\ln(a/b)$', '$\\frac{8^x-2^x}{x} = \\ln 4$'] },
        { cells: ['$\\lim_{x\\to 0}\\frac{e^{ax}+e^{-ax}-2}{x^2}$', '$a^2$', '$\\frac{e^{5x}+e^{-5x}-2}{x^2} = 25$'] },
        { cells: ['$\\lim_{x\\to 0}(1+ax)^{\\frac{bx+c}{x}}$', '$e^{ac}$', '$(1+4x)^{\\frac{3x+2}{x}} = e^8$'] },
        { cells: ['$\\lim_{x\\to\\infty}\\frac{\\sqrt{ax^2+b}}{cx+d}$', '$\\frac{\\sqrt{a}}{c}$', '$\\frac{\\sqrt{x^2+2}}{3x-6} = \\frac{1}{3}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 21-22',
        problem: '$\\lim_{x\\to 0}(1+4x)^{\\frac{3x+2}{x}}$ এর মান কত?',
        steps: [
          { label: '$e^{ac}$ হ্যাক', content: 'এখানে $a = 4,\\; c = 2$ ($3x/x = 3$ অংশের মান $1^3 = 1$)' },
          { label: 'উত্তর', content: '$e^{4\\times 2} = e^8$' },
        ],
        answer: '$e^8$',
      },
      {
        source: 'DU A 25-26',
        problem: '$\\lim_{x\\to 0}\\frac{8^x - 2^x}{x}$ এর মান কত?',
        steps: [
          { label: '$\\ln(a/b)$ হ্যাক', content: '$\\ln\\!\\left(\\frac{8}{2}\\right) = \\ln 4$' },
        ],
        answer: '$\\ln 4$',
      },
    ],
    varsityTrap:
      '$(1+4x)^{\\frac{3x+2}{x}}$-এ ভুল করে $3$ দিয়ে গুণ কোরো না—$3x/x = 3$ কেবল $(1+0)^3 = 1$ দেয়, $e$-এর ঘাতে শুধু $4\\times 2 = 8$ বসে!',
  },

  // =========================================================================
  // TYPE 19: চেইন রুল, লগ-সূচক ও ত্রিকোণমিতিক অন্তরজ
  // =========================================================================
  {
    id: 19,
    chapterId: 'ch09-differentiation',
    title: 'চেইন রুল, লগ-সূচক ও ত্রিকোণমিতিক অন্তরজ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU', 'GST'],
    examTags: ['JU 25-26', 'RU C 25-26', 'CU A 24-25', 'DU A 24-25', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm9-t19-f1',
        label: 'রুট, লগ ও সূচক চেইন',
        latex:
          '\\begin{gathered} (\\sqrt{u})\' = \\tfrac{u\'}{2\\sqrt{u}},\\; (\\ln u)\' = \\tfrac{u\'}{u} \\\\ (e^u)\' = u\'e^u,\\; (\\sin^2 u)\' = u\'\\sin 2u \\end{gathered}',
        note: 'বাইরেরটা আগে, ভেতরের অন্তরজ $u\'$ শেষে গুণ করো।',
      },
      {
        id: 'm9-t19-f2',
        label: 'ভিত্তি-$a$ লগ ও ভাগফল হ্যাক',
        latex:
          '\\begin{gathered} (\\log_a x)\' = \\tfrac{\\log_a e}{x} \\\\ (\\log_x a^k)\' = \\tfrac{-k\\ln a}{x(\\ln x)^2} \\\\ \\left(\\tfrac{ax+b}{cx+d}\\right)\' = \\tfrac{ad-bc}{(cx+d)^2} \\end{gathered}',
        note: 'রৈখিক ভগ্নাংশে নির্ণায়ক $ad-bc$ উপরে, হরের বর্গ নিচে!',
      },
      {
        id: 'm9-t19-f3',
        label: 'ডিগ্রি ও স্পেশাল শর্টকাট',
        latex:
          '\\begin{gathered} (\\ln\\sec x)\' = \\tan x \\\\ (\\ln\\sin x)\' = \\cot x \\\\ (\\sin x^\\circ)\' = \\tfrac{\\pi}{180}\\cos x^\\circ \\end{gathered}',
        note: 'ডিগ্রি ($x^\\circ$) থাকলেই সামনে $\\frac{\\pi}{180}$ গুণ; $\\frac{d}{dt}f(x)=0$।',
      },
    ],
    speedShortcut:
      '$(\\sin^2 u)\'=u\'\\sin 2u$, $(\\cos^2 u)\'=-u\'\\sin 2u$, আর $\\left(\\frac{ax+b}{cx+d}\\right)\'=\\frac{ad-bc}{(cx+d)^2}$ — ৫ সেকেন্ডে উত্তর!',
    smartLabel: 'চেইন রুল ও লগ-সূচক অন্তরজ স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\ln(ax^n) = \\ln a + n\\ln x$ ভেঙে নাও—ধ্রুবক $a$ উড়ে গিয়ে উত্তর সোজা $\\frac{n}{x}$!',
      'ধাপ ২: $\\ln(\\sec x)$ দেখলে $\\tan x$, $\\ln(\\sin x)$ দেখলে $\\cot x$, আর $\\ln(x+\\sqrt{x^2+a^2})$ দেখলেই $\\frac{1}{\\sqrt{x^2+a^2}}$ দাগাও।',
      'ধাপ ৩: ডাবল রুট $\\sqrt{f(\\sqrt{x})}$-এ নিচে দুটো $2$ মিলে $4\\sqrt{x}\\sqrt{f(\\sqrt{x})}$ আসবে।',
      'ধাপ ৪: চলক মিলিয়ে নাও—$x$-এর ফাংশনকে $t$-এর সাপেক্ষে অন্তরীকরণ করলে উত্তর $0$!',
    ],
    whenAndUnits: [
      '$\\log_x a^k = \\frac{k\\ln a}{\\ln x}$ লিখে নিলে $\\frac{1}{u}$ নিয়মে $\\frac{-k\\ln a}{x(\\ln x)^2}$ ৩ সেকেন্ডে আসে।',
      '$\\sqrt{1+\\sin 2x} = \\sin x + \\cos x$, তাই $\\frac{\\sin x+\\cos x}{\\sqrt{1+\\sin 2x}} = 1 \\implies y\' = 0$।',
      '$\\int f(x)dx = g(x)$ দিলে $f(x) = g\'(x)$ — শুধু ডানপক্ষ অন্তরীকরণ করো!',
    ],
    backgroundConcept:
      'সংযোজিত ফাংশন $f(g(x))$-এর পরিবর্তনের হার হলো বাইরের ও ভেতরের হারের গুণফল $f\'(g(x))\\cdot g\'(x)$।',
    referenceTable: {
      title: 'ভার্সিটি হট লিস্ট: ১-সেকেন্ড ফিক্সড অন্তরজ',
      headers: ['ফাংশন $y$', 'সরাসরি $\\frac{dy}{dx}$', 'লুকানো ট্রিক'],
      rows: [
        { cells: ['$\\ln(ax^n)$', '$\\frac{n}{x}$', '$a$ ধ্রুবক কেটে যায়'] },
        { cells: ['$\\sqrt{\\sec x}$', '$\\frac{y}{2}\\tan x$', '$\\frac{\\sec x\\tan x}{2\\sqrt{\\sec x}}$'] },
        { cells: ['$\\ln(x+\\sqrt{x^2+a^2})$', '$\\frac{1}{\\sqrt{x^2+a^2}}$', 'মুখস্থ রাখো, হুবহু আসে'] },
        { cells: ['$\\ln(e^x+e^{-x})$', '$\\frac{e^x-e^{-x}}{e^x+e^{-x}}$', '$\\frac{u\'}{u}$ সরাসরি'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU 25-26',
        problem: '$x$-এর সাপেক্ষে $\\sin^2(2\\ln x)$-এর অন্তরজ কোনটি?',
        steps: [
          { label: '$\\sin^2 u$ হ্যাক', content: '$u = 2\\ln x \\implies u\' = \\frac{2}{x}$' },
          { label: 'উত্তর', content: '$u\'\\sin 2u = \\frac{2}{x}\\sin(4\\ln x)$' },
        ],
        answer: '$\\frac{2\\sin(4\\ln x)}{x}$',
      },
      {
        source: 'GST A 21-22',
        problem: '$y = \\log_x a^5$ হলে $\\frac{dy}{dx} = ?$',
        steps: [
          { label: 'ভিত্তি পরিবর্তন', content: '$y = \\frac{5\\ln a}{\\ln x}$' },
          { label: 'অন্তরজ', content: '$\\frac{-5\\ln a}{x(\\ln x)^2}$' },
        ],
        answer: '$\\frac{-5\\ln a}{x(\\ln x)^2}$',
      },
    ],
    varsityTrap:
      '$y = 2x^2 + e^{\\sin x}$ দিয়ে $\\frac{dy}{dt}$ চাইলে তাড়াহুড়োয় $x$-এর সাপেক্ষে অন্তরীকরণ কোরো না—$t$ অনুপস্থিত বলে উত্তর $0$!',
  },

  // =========================================================================
  // TYPE 20: বিপরীত ত্রিকোণমিতিক ও সাপেক্ষে/পরামিতিক অন্তরজ
  // =========================================================================
  {
    id: 20,
    chapterId: 'ch09-differentiation',
    title: 'বিপরীত ত্রিকোণমিতিক ও সাপেক্ষে/পরামিতিক অন্তরজ',
    tier: 'high',
    varsityTags: ['RU', 'CU', 'JU', 'JnU', 'GST'],
    examTags: ['CU A 25-26', 'RU C 25-26', 'JU A 24-25', 'CU A 24-25', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm9-t20-f1',
        label: 'মৌলিক ইনভার্স অন্তরজ',
        latex:
          '\\begin{gathered} (\\sin^{-1} u)\' = \\tfrac{u\'}{\\sqrt{1-u^2}} \\\\ (\\tan^{-1} u)\' = \\tfrac{u\'}{1+u^2} \\end{gathered}',
        note: '$\\cos^{-1}u, \\cot^{-1}u$-এ শুধু সামনে মাইনাস ($-$) বসে।',
      },
      {
        id: 'm9-t20-f2',
        label: 'ইনভার্স সিম্প্লিফাই হ্যাক',
        latex:
          '\\begin{gathered} \\tan^{-1}\\!\\tfrac{p+qx}{q-px}=\\tan^{-1}\\!\\tfrac{p}{q}+\\tan^{-1}x \\\\ \\tan^{-1}\\!\\tfrac{2u}{1-u^2}=2\\tan^{-1}u \\end{gathered}',
        note: 'আগে সরল করে $\\tan^{-1}$ বানাও—অন্তরজ হবে ২ সেকেন্ডে!',
      },
      {
        id: 'm9-t20-f3',
        label: 'সাপেক্ষে ও পরামিতিক রুল',
        latex:
          '\\begin{gathered} \\tfrac{du}{dv} = \\tfrac{du/dx}{dv/dx},\\quad \\tfrac{dy}{dx} = \\tfrac{dy/dt}{dx/dt} \\\\ \\tfrac{d(v^n)}{dv} = nv^{n-1} \\end{gathered}',
        note: 'যার সাপেক্ষে বলবে তার অন্তরজ নিচে, বাকিটা উপরে!',
      },
    ],
    speedShortcut:
      '$\\tan^{-1}\\frac{p+qx}{q-px}$ দেখলেই উত্তর $\\frac{1}{1+x^2}$; আর "$v$-এর সাপেক্ষে $u$" মানেই $\\frac{u\'}{v\'}$!',
    smartLabel: 'বিপরীত ও পরামিতিক অন্তরজ স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\tan^{-1}\\frac{1+x}{1-x}$ বা $\\tan^{-1}\\frac{p+qx}{q-px}$ ভাঙলে $\\text{ধ্রুবক} + \\tan^{-1} x$, তাই অন্তরজ সোজা $\\frac{1}{1+x^2}$।',
      'ধাপ ২: $\\tan^{-1}\\frac{2kx}{1-k^2x^2} = 2\\tan^{-1}(kx)$, তাই অন্তরজ সরাসরি $\\frac{2k}{1+k^2x^2}$!',
      'ধাপ ৩: $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$ (ধ্রুবক) $\\implies$ অন্তরজ $0$; $\\tan^{-1}(\\cot x) = \\frac{\\pi}{2}-x \\implies$ অন্তরজ $-1$।',
      'ধাপ ৪: $e^x$-এর সাপেক্ষে $e^{nx}$ মানে $v=e^x, u=v^n \\implies \\frac{du}{dv} = nv^{n-1} = ne^{(n-1)x}$।',
    ],
    whenAndUnits: [
      '$\\tan^{-1}\\sqrt{\\frac{1-\\cos x}{1+\\cos x}} = \\tan^{-1}(\\tan\\frac{x}{2}) = \\frac{x}{2} \\implies \\frac{dy}{dx} = \\frac{1}{2}$।',
      '$e^y = \\tan^{-1} x$ হলে $y$-এর সাপেক্ষে অন্তরীকরণ করে $\\frac{dx}{dy} = (1+x^2)\\tan^{-1} x$ সরাসরি পাওয়া যায়।',
      'পরামিতিক প্রশ্নে $t$-এর মান দেওয়া থাকলে আগে $dy/dt$ ও $dx/dt$-এ $t$ বসিয়ে ভাগ করো—সরল করার দরকার নেই।',
    ],
    backgroundConcept:
      'বিপরীত ত্রিকোণমিতিক অভেদ দিয়ে ফাংশনকে সরল করলে জটিল চেইন রুল ১ লাইনের অন্তরজে নেমে আসে।',
    referenceTable: {
      title: 'ভার্সিটিতে হুবহু আসা ইনভার্স শর্টকাট',
      headers: ['প্রশ্ন ($y$)', 'সরল রূপ', 'সরাসরি $\\frac{dy}{dx}$'],
      rows: [
        { cells: ['$\\tan^{-1}\\frac{1+x}{1-x}$', '$\\frac{\\pi}{4}+\\tan^{-1} x$', '$\\frac{1}{1+x^2}$'] },
        { cells: ['$\\tan^{-1}\\frac{2ax}{1-a^2x^2}$', '$2\\tan^{-1}(ax)$', '$\\frac{2a}{1+a^2x^2}$'] },
        { cells: ['$\\tan^{-1}(\\cot x)+\\cot^{-1}(\\tan x)$', '$\\pi - 2x$', '$-2$'] },
        { cells: ['$\\sin^{-1} x + \\sin^{-1}\\sqrt{1-x^2}$', '$\\frac{\\pi}{2}$', '$0$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 23-24',
        problem: '$\\frac{d}{dx}\\left(\\tan^{-1}\\frac{4x}{1-4x^2}\\right) = ?$',
        steps: [
          { label: '$2\\tan^{-1}(2x)$ রূপ', content: 'এখানে $u = 2x$, তাই $y = 2\\tan^{-1}(2x)$' },
          { label: 'অন্তরজ', content: '$2 \\cdot \\frac{2}{1+4x^2} = \\frac{4}{1+4x^2}$' },
        ],
        answer: '$\\frac{4}{1+4x^2}$',
      },
      {
        source: 'CU A 24-25',
        problem: '$e^x$-এর সাপেক্ষে $e^{5x}$-এর অন্তরীকরণ কত?',
        steps: [
          { label: '$v = e^x$ ধরো', content: '$u = (e^x)^5 = v^5$' },
          { label: 'উত্তর', content: '$\\frac{du}{dv} = 5v^4 = 5e^{4x}$' },
        ],
        answer: '$5e^{4x}$',
      },
    ],
    varsityTrap:
      '$\\sin^{-1}(x^2)$-এর হরে $\\sqrt{1-(x^2)^2} = \\sqrt{1-x^4}$ হবে—ভুল করে $\\sqrt{1-x^2}$ দাগালে নম্বর কাটা যাবে!',
  },

  // =========================================================================
  // TYPE 21: u^v, অসীম ধারা ও অব্যক্ত ফাংশন (-Fx/Fy শর্টকাট)
  // =========================================================================
  {
    id: 21,
    chapterId: 'ch09-differentiation',
    title: '$u^v$, অসীম ধারা ও অব্যক্ত ফাংশন ($-\\frac{F_x}{F_y}$ হ্যাক)',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['JU 25-26', 'DU A 25-26', 'CU A 23-24', 'RU C 20-21', 'BUP 25-26'],
    solvingCards: [
      {
        id: 'm9-t21-f1',
        label: 'অব্যক্ত সুপার-শর্টকাট',
        latex:
          '\\begin{gathered} F(x,y) = 0 \\implies \\tfrac{dy}{dx} = -\\tfrac{F_x}{F_y} \\\\ e^{axy+b}=c \\implies \\tfrac{dy}{dx} = -\\tfrac{y}{x} \\end{gathered}',
        note: 'উপরে $x$-এর আংশিক ($y$ ধ্রুবক), নিচে $y$-এর আংশিক ($x$ ধ্রুবক)!',
      },
      {
        id: 'm9-t21-f2',
        label: '$u^v$ ও সমমাত্রিক হ্যাক',
        latex:
          '\\begin{gathered} (u^v)\' = u^v\\!\\left(\\tfrac{v}{u}u\' + v\'\\ln u\\right) \\\\ x^p y^q = (x+y)^{p+q} \\implies \\tfrac{dy}{dx} = \\tfrac{y}{x} \\end{gathered}',
        note: '$x^{kx}$ হলেই $kx^{kx}(1+\\ln x)$; সমমাত্রিক পাওয়ার সমান হলে $\\frac{y}{x}$!',
      },
      {
        id: 'm9-t21-f3',
        label: 'অসীম ধারা ২-সেকেন্ড ট্রিক',
        latex:
          '\\begin{gathered} y=\\sqrt{f+\\sqrt{f+\\dots}} \\Rightarrow y\'=\\tfrac{f\'}{2y-1} \\\\ y=e^{x+e^{x+\\dots}} \\Rightarrow y\'=\\tfrac{y}{1-y} \\end{gathered}',
        note: 'অসীম রুটে $\\frac{f\'(x)}{2y-1}$, অসীম সূচকে $\\frac{y}{1-y}$ মুখস্থ রাখো!',
      },
    ],
    speedShortcut:
      'অব্যক্ত সমীকরণে চোখ বুজে $-\\frac{F_x}{F_y}$ মারো; অসীম রুটে $\\frac{f\'}{2y-1}$, আর $x^py^q=(x+y)^{p+q}$-এ সরাসরি $\\frac{y}{x}$!',
    smartLabel: 'u^v, অসীম ধারা ও অব্যক্ত স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $F(x,y)=0$ বানিয়ে লবে $y$-কে ধ্রুবক ধরে অন্তরজ ($F_x$) এবং হরে $x$-কে ধ্রুবক ধরে অন্তরজ ($F_y$) বসিয়ে সামনে $(-)$ দাও।',
      'ধাপ ২: বিন্দু $(0,0)$ দেওয়া থাকলে প্রথমেই $x=0, y=0$ বসিয়ে অপ্রয়োজনীয় গুণফল পদ বাদ দিয়ে দাও!',
      'ধাপ ৩: $(x^x)\' = x^x(1+\\ln x)$ এবং $(x^{ax})\' = ax^{ax}(1+\\ln x)$ — লগ নেওয়ার সময় বাঁচাও।',
      'ধাপ ৪: $x^y = y^x$-এ $F = y\\ln x - x\\ln y$ ধরে $-\\frac{F_x}{F_y} = \\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$ ৫ সেকেন্ডে মেলে।',
    ],
    whenAndUnits: [
      '$(e^x)^x = e^{x^2}$ (এটি $e^{(x^x)}$ নয়!), তাই এর অন্তরজ $2xe^{x^2} = 2x(e^x)^x$।',
      'অসীম $y = x^{x^{x^{\\dots}}}$ হলে $y = x^y \\implies \\frac{dy}{dx} = \\frac{y^2}{x(1-y\\ln x)}$।',
      '$e^{axy+b} = c \\implies xy = \\text{ধ্রুবক} \\implies \\frac{dy}{dx} = -\\frac{y}{x}$ (ধ্রুবক $a,b,c$ যাই হোক!)।',
    ],
    backgroundConcept:
      'আংশিক অন্তরজ $dF = F_x dx + F_y dy = 0$ থেকেই সরাসরি অব্যক্ত শর্টকাট $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ পাওয়া যায়।',
    referenceTable: {
      title: 'অব্যক্ত ও $u^v$ ডাইরেক্ট মেমোরি টেবিল',
      headers: ['সমীকরণ / ফাংশন', 'সরাসরি $\\frac{dy}{dx}$', 'সময়'],
      rows: [
        { cells: ['$y = x^{ax}$', '$ax^{ax}(1+\\ln x)$', '৩ সেকেন্ড'] },
        { cells: ['$x^p y^q = (x+y)^{p+q}$', '$\\frac{y}{x}$', '২ সেকেন্ড'] },
        { cells: ['$e^{axy+b} = c$', '$-\\frac{y}{x}$', '২ সেকেন্ড'] },
        { cells: ['$x^y = y^x$', '$\\frac{y(x\\ln y - y)}{x(y\\ln x - x)}$', '৫ সেকেন্ড'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 25-26',
        problem: '$5y^2 + \\sin y = x^2$ হলে $\\frac{dy}{dx} = ?$',
        steps: [
          { label: '$-F_x/F_y$ হ্যাক', content: '$F = 5y^2 + \\sin y - x^2 \\implies F_x = -2x,\\; F_y = 10y + \\cos y$' },
          { label: 'উত্তর', content: '$-\\frac{-2x}{10y + \\cos y} = \\frac{2x}{10y + \\cos y}$' },
        ],
        answer: '$\\frac{2x}{10y + \\cos y}$',
      },
      {
        source: 'CU A 22-23',
        problem: '$y = \\sqrt{e^x + \\sqrt{e^x + \\dots + \\infty}}$ হলে $\\frac{dy}{dx} = ?$',
        steps: [
          { label: 'অসীম রুট হ্যাক', content: '$f(x) = e^x \\implies f\'(x) = e^x$' },
          { label: 'উত্তর', content: '$\\frac{f\'(x)}{2y - 1} = \\frac{e^x}{2y - 1}$' },
        ],
        answer: '$\\frac{e^x}{2y - 1}$',
      },
    ],
    varsityTrap:
      '$-\\frac{F_x}{F_y}$ বসানোর আগে সমীকরণের **সব পদ একপাশে** এনে $F(x,y)=0$ বানাও—নইলে চিহ্ন উল্টে যাবে!',
  },

  // =========================================================================
  // TYPE 22: পর্যায়ক্রমিক ও n-তম অন্তরজ (Successive & n-th Derivative)
  // =========================================================================
  {
    id: 22,
    chapterId: 'ch09-differentiation',
    title: 'পর্যায়ক্রমিক ও $n$-তম অন্তরজ ($y_n$ ও $y_2$ শর্টকাট)',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'JnU A 25-26', 'CU A 25-26', 'DU A 21-22', 'JU A 14-15'],
    solvingCards: [
      {
        id: 'm9-t22-f1',
        label: 'বহুপদী ও $\\frac{1}{x+a}$-এর $y_n$',
        latex:
          '\\begin{gathered} ((ax+b)^n)_n = a^n n! \\\\ (x^m)_n = 0\\;(n>m) \\\\ \\left(\\tfrac{1}{x+a}\\right)_n = \\tfrac{(-1)^n n!}{(x+a)^{n+1}} \\end{gathered}',
        note: 'ঘাত $m$-এর চেয়ে বেশিবার অন্তরীকরণ করলেই উত্তর $0$!',
      },
      {
        id: 'm9-t22-f2',
        label: '$\\ln$, $\\cos$, $e^{ax}$-এর $y_n$',
        latex:
          '\\begin{gathered} (\\ln(x+a))_n = \\tfrac{(-1)^{n-1}(n-1)!}{(x+a)^n} \\\\ (\\cos ax)_n = a^n\\cos\\!\\left(\\tfrac{n\\pi}{2}+ax\\right) \\end{gathered}',
        note: '$\\ln$-এ পাওয়ার $n$ ও $(n-1)!$; $\\frac{1}{x}$-এ পাওয়ার $n+1$ ও $n!$।',
      },
      {
        id: 'm9-t22-f3',
        label: 'সুপার-হট $y_2$ ও $y_4$ রেজাল্ট',
        latex:
          '\\begin{gathered} (x^k\\ln x)_{k+1}=\\tfrac{k!}{x},\\; (\\sin x)_4=\\sin x \\\\ y=Ae^{mx}+Be^{-mx} \\Rightarrow y_2=m^2y \\end{gathered}',
        note: '$x^3\\ln x$-এর $y_4 = \\frac{6}{x}$, আর $x^2\\ln x$-এর $y_3 = \\frac{2}{x}$!',
      },
    ],
    speedShortcut:
      '$(\\frac{1}{x})_n = \\frac{(-1)^n n!}{x^{n+1}}$, $((ax+b)^n)_n = a^n n!$, আর $(x^k\\ln x)_{k+1} = \\frac{k!}{x}$ — ৩ সেকেন্ডে উত্তর!',
    smartLabel: 'পর্যায়ক্রমিক ও n-তম অন্তরজ স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $y = \\frac{1}{x}$-এর জোড় ক্রমে ($y_{18}, y_{20}, y_{98}$) চিহ্ন ধনাত্মক ($+$), বিজোড় ক্রমে ঋণাত্মক ($-$)।',
      'ধাপ ২: $y = 1+x+\\dots+x^{10}$-এর $y_9$ চাইলে $x^8$ পর্যন্ত সব শূন্য; শুধু $9! + 10!x = 9!(1+10x)$ রাখো।',
      'ধাপ ৩: $y = (\\sin^{-1}x)^2$ বা $(\\cos^{-1}x)^2$ উভয়েরই $(1-x^2)y_2 - xy_1 = 2$ (অবশ্যই মুখস্থ!)।',
      'ধাপ ৪: $y = Ae^{mx}+Be^{-mx}$ হলে $y_2 - m^2y = 0$, আর $y = A\\cos mx+B\\sin mx$ হলে $y_2 + m^2y = 0$।',
    ],
    whenAndUnits: [
      '$(x^k\\ln x)_{k+1} = \\frac{k!}{x}$ হলে পরের ধাপ $(x^k\\ln x)_{k+2} = -\\frac{k!}{x^2}$ (যেমন $x^2\\ln x$-এ $y_4 = -\\frac{2}{x^2}$)।',
      '$y_1 = \\frac{1}{x}$ মানে $y = \\ln x$, তাই $y_n$ হবে $\\frac{(-1)^{n-1}(n-1)!}{x^n}$ — $y$ নাকি $y_1$ দেওয়া আছে দেখে নাও!',
      '$y = e^{-x}$ হলে বিজোড়ে $-e^{-x}$ এবং জোড়ে $+e^{-x}$।',
    ],
    backgroundConcept:
      'প্রতিবার অন্তরীকরণে ঘাত ১ কমে ও সহগ গুণ হয়ে ফ্যাক্টোরিয়াল ($n!$) এবং ত্রিকোণমিতিক কোণে $+\\frac{\\pi}{2}$ যোগ হয়।',
    referenceTable: {
      title: '$n$-তম অন্তরজ বনাম $y$-এর চিহ্ন-ফ্যাক্টোরিয়াল তুলনা',
      headers: ['ফাংশন', '$y_n$ সূত্র', 'বিশেষ উদাহরণ'],
      rows: [
        { cells: ['$\\frac{1}{x}$', '$\\frac{(-1)^n n!}{x^{n+1}}$', '$y_{20} = \\frac{20!}{x^{21}}$'] },
        { cells: ['$\\ln(x+1)$', '$\\frac{(-1)^{n-1}(n-1)!}{(x+1)^n}$', '$y_7 = \\frac{720}{(x+1)^7}$'] },
        { cells: ['$(ax+b)^n$', '$a^n n!$', '$((2x+3)^{10})_{10} = 2^{10}10!$'] },
        { cells: ['$x^k\\ln x$', '$y_{k+1} = \\frac{k!}{x}$', '$(x^3\\ln x)_4 = \\frac{6}{x}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$y = 1 + x + x^2 + \\dots + x^{10}$ হলে $y_9 = ?$',
        steps: [
          { label: '$x^8$ পর্যন্ত শূন্য', content: 'শুধু $(x^9)_9 = 9!$ এবং $(x^{10})_9 = 10!x$ থাকে' },
          { label: 'কমন নাও', content: '$9! + 10\\cdot 9!x = 9!(1 + 10x)$' },
        ],
        answer: '$9!(1 + 10x)$',
      },
      {
        source: 'JnU A 25-26',
        problem: '$y = \\frac{1}{x}$ হলে $y$-এর $20$-তম অন্তরক সহগ কত?',
        steps: [
          { label: 'জোড় $n=20$', content: '$(-1)^{20} = +1$, লবে $20!$, হরে $x^{20+1}$' },
        ],
        answer: '$\\frac{20!}{x^{21}}$',
      },
    ],
    varsityTrap:
      'প্রশ্নে $y = \\frac{1}{x}$ নাকি $y_1 = \\frac{1}{x}$ দেওয়া আছে খেয়াল করো—$y_1 = \\frac{1}{x}$ হলে একবার অন্তরীকরণ আগেই হয়েছে, তাই $(n-1)!$ ও $x^n$ হবে!',
  },

  // =========================================================================
  // TYPE 23: স্পর্শক ও অভিলম্বের ঢাল, কোণ ও সমীকরণ
  // =========================================================================
  {
    id: 23,
    chapterId: 'ch09-differentiation',
    title: 'স্পর্শক ও অভিলম্বের ঢাল, কোণ ও সমীকরণ',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST', 'SUST'],
    examTags: ['RU C 25-26', 'JnU A 25-26', 'GST A 24-25', 'CU A 24-25', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'm9-t23-f1',
        label: 'স্পর্শক ও অভিলম্বের ঢাল',
        latex:
          '\\begin{gathered} m_t = \\left.\\tfrac{dy}{dx}\\right|_{(x_1,y_1)} = \\tan\\theta \\\\ m_n = -\\tfrac{1}{m_t} \\end{gathered}',
        note: 'ঢাল শূন্য ($m_t=0$) মানে স্পর্শক $x$-অক্ষের সমান্তরাল।',
      },
      {
        id: 'm9-t23-f2',
        label: 'মূলবিন্দু কোণ ও পরাবৃত্ত হ্যাক',
        latex:
          '\\begin{gathered} y=ax(b\\pm cx) \\\\ \\Rightarrow m_{(0,0)}=ab=\\tan\\theta \\\\ y^2=4ax \\to \\left(\\tfrac{a}{m^2},\\tfrac{2a}{m}\\right) \\end{gathered}',
        note: 'মূলবিন্দুতে $x^2$ পদ উড়ে যায়—শুধু $x$-এর সহগ $= \\tan\\theta$!',
      },
      {
        id: 'm9-t23-f3',
        label: 'স্পর্শক ও অভিলম্ব সমীকরণ',
        latex:
          '\\begin{gathered} \\text{স্পর্শক: } y-y_1=m(x-x_1) \\\\ \\text{অভিলম্ব: } x-x_1+m(y-y_1)=0 \\end{gathered}',
        note: 'অপশনে স্পর্শবিন্দু $(x_1,y_1)$ ও ঢাল $m$ মিলিয়ে ৩ সেকেন্ডে বাছো!',
      },
    ],
    speedShortcut:
      'মূলবিন্দুতে $y = ax(b\\pm cx)$ এর স্পর্শকের ঢাল সরাসরি $ab = \\tan\\theta$; পরাবৃত্ত $y^2=4ax$-এ স্পর্শবিন্দু $\\left(\\frac{a}{m^2},\\frac{2a}{m}\\right)$!',
    smartLabel: 'স্পর্শক ও অভিলম্ব স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: মূলবিন্দু $(0,0)$-এ $y = kx(b\\pm cx)$ প্রশ্নে গুণ না করেই $x$-এর সহগ $= kb = \\tan\\theta$ বসাও।',
      'ধাপ ২: বক্ররেখার স্পর্শক/অভিলম্বের সমীকরণ প্রশ্নে আগে ঢাল $m$ বের করো, তারপর অপশনের ঢাল ও $(x_1,y_1)$ সিদ্ধ চেক করো!',
      'ধাপ ৩: $y = mx+c$ রেখা $y = px^2+q$ বা $y^2=4ax$-এর স্পর্শক হলে নিশ্চায়ক $D = 0$ বা $c = \\frac{a}{m}$ বসাও।',
      'ধাপ ৪: অব্যক্ত বক্ররেখায় $m = -\\frac{F_x}{F_y}$ বসিয়ে ঢাল বের করলে সমীকরণ ১০ সেকেন্ডে মেলে।',
    ],
    whenAndUnits: [
      '$\\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\; \\tan 45^\\circ = 1,\\; \\tan 60^\\circ = \\sqrt{3}$।',
      'স্পর্শক $y$-অক্ষের সমান্তরাল (অর্থাৎ $x$-অক্ষের লম্ব) হলে $\\frac{dx}{dy} = 0$ (বা $F_y = 0$) হয়।',
      'স্পর্শক $x$-অক্ষের সমান্তরাল (বা $y$-অক্ষের লম্ব) হলে $\\frac{dy}{dx} = 0$ হয়।',
    ],
    backgroundConcept:
      'কোনো বিন্দুতে $\\frac{dy}{dx}$ ঐ বিন্দুতে স্পর্শকের ঢাল, আর অভিলম্ব স্পর্শকের লম্ব বলে তার ঢাল $-\\frac{1}{m}$।',
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$y = 2x + c$ রেখাটি $y^2 = 4x$ পরাবৃত্তের স্পর্শক হলে স্পর্শবিন্দু কোনটি?',
        steps: [
          { label: 'পরাবৃত্ত হ্যাক', content: 'এখানে $4a = 4 \\implies a = 1$ এবং ঢাল $m = 2$' },
          { label: 'স্পর্শবিন্দু', content: '$\\left(\\frac{a}{m^2}, \\frac{2a}{m}\\right) = \\left(\\frac{1}{4}, 1\\right)$' },
        ],
        answer: '$\\left(\\frac{1}{4}, 1\\right)$',
      },
      {
        source: 'DU A 20-21',
        problem: '$y = kx(2x + \\sqrt{3})$ এর মূলবিন্দুতে স্পর্শক $x$-অক্ষের সাথে $30^\\circ$ কোণ করলে $k$ কত?',
        steps: [
          { label: '$x$-এর সহগ হ্যাক', content: '$\\sqrt{3}k = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$' },
          { label: 'উত্তর', content: '$k = \\frac{1}{3}$' },
        ],
        answer: '$\\frac{1}{3}$',
      },
    ],
    varsityTrap:
      'প্রশ্নে "স্পর্শক" নাকি "অভিলম্ব" (বা "স্পর্শকের উপর লম্ব রেখা") চেয়েছে দু\'বার পড়ো—অভিলম্বে ঢাল $-\\frac{1}{m}$ হবে!',
  },

  // =========================================================================
  // TYPE 24: লঘুমান-গুরুমান, চরম বিন্দু ও ক্রমবর্ধমান ব্যবধি
  // =========================================================================
  {
    id: 24,
    chapterId: 'ch09-differentiation',
    title: 'লঘুমান-গুরুমান, চরম বিন্দু ও ক্রমবর্ধমান ব্যবধি',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'GST A 25-26', 'JnU A 25-26', 'DU A 25-26', 'CU A 24-25'],
    solvingCards: [
      {
        id: 'm9-t24-f1',
        label: 'চরম মান ও ক্রম শর্ত',
        latex:
          '\\begin{gathered} f\'(c)=0,\\; f\'\'(c)<0 \\to \\text{গুরুমান} \\\\ f\'\'(c)>0 \\to \\text{লঘুমান} \\\\ f\'(x)>0 \\to \\text{বর্ধমান} \\end{gathered}',
        note: 'উল্টোটা মনে রাখো: $f\'\' < 0$ (মাইনাস) = গুরুমান (ম্যাক্স)!',
      },
      {
        id: 'm9-t24-f2',
        label: 'দ্বিঘাত ও $x+a^2/x$ শর্টকাট',
        latex:
          '\\begin{gathered} ax^2+bx+c \\to \\text{চরম} = c - \\tfrac{b^2}{4a} \\\\ x+\\tfrac{a^2}{x}:\\; \\text{লঘু}=2a,\\; \\text{গুরু}=-2a \\end{gathered}',
        note: '$x+\\frac{1}{x}$-এর গুরুমান ($-2$) লঘুমান ($+2$) অপেক্ষা ছোট!',
      },
      {
        id: 'm9-t24-f3',
        label: 'ত্রিকোণমিতিক ও সূচক চরমমান',
        latex:
          '\\begin{gathered} a\\sin x + b\\cos x \\to \\pm\\sqrt{a^2+b^2} \\\\ ae^x+be^{-x} \\ge 2\\sqrt{ab} \\end{gathered}',
        note: '$a\\sin^2 x+b\\cos^2 x$-এর মান সরাসরি $\\min(a,b)$ ও $\\max(a,b)$!',
      },
    ],
    speedShortcut:
      '$ae^x+be^{-x}\\ge 2\\sqrt{ab}$, $a\\sin x+b\\cos x\\le\\sqrt{a^2+b^2}$, আর $ax^2+bx+c$-এর চরম মান $c-\\frac{b^2}{4a}$ — ৩ সেকেন্ডে উত্তর!',
    smartLabel: 'লঘুমান-গুরুমান ও চরম বিন্দু স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: দ্বিঘাত $ax^2+bx+c$-এ $x = -\\frac{b}{2a}$ বসিয়ে বা সরাসরি $c - \\frac{b^2}{4a}$ দিয়ে ৫ সেকেন্ডে চরম মান বের করো।',
      'ধাপ ২: $ae^x + be^{-x}$ দেখলে $\\text{AM}\\ge\\text{GM}$ দিয়ে সরাসরি $2\\sqrt{ab}$ (যেমন $4e^x+9e^{-x} \\ge 2\\sqrt{36}=12$) দাগাও।',
      'ধাপ ৩: $a\\sin^2 x + b\\cos^2 x$-এর সর্বোচ্চ মান বড় সহগ $\\max(a,b)$, সর্বনিম্ন মান ছোট সহগ $\\min(a,b)$!',
      'ধাপ ৪: $f\'(x)=0$-এর বাস্তব মূল না থাকলে ($D < 0$) বা রৈখিক ফাংশন হলে চরম মান **নেই**।',
    ],
    whenAndUnits: [
      '$x + \\frac{1}{x}$-এর স্থানীয় গুরুমান $-2$ ($x=-1$-এ) এবং লঘুমান $+2$ ($x=1$-এ)—ভার্সিটির সবচেয়ে জনপ্রিয় ট্র্যাপ!',
      '$y = x\\ln x$-এর লঘুমান $x = \\frac{1}{e}$-তে; $y = e^x - x$-এর লঘুমান $1$ ($x=0$-এ)।',
      '$\\sin^3 x\\cos x$ ($0<x<\\pi$)-এর বৃহত্তম মান $x=\\frac{\\pi}{3}$-তে এবং ক্ষুদ্রতম মান $x=\\frac{2\\pi}{3}$-তে।',
    ],
    backgroundConcept:
      'গ্রাফের চূড়ায় স্পর্শক আনুভূমিক ($f\'=0$) ও বক্রতা নিচের দিকে ($f\'\'<0$), আর খাতে বক্রতা উপরের দিকে ($f\'\'>0$)।',
    referenceTable: {
      title: '১০-সেকেন্ড ফিক্সড চরমমান চার্ট',
      headers: ['ফাংশন', 'বিন্দু / শর্ত', 'লঘু / গুরু মান'],
      rows: [
        { cells: ['$x + \\frac{1}{x}$', '$x = \\pm 1$', 'গুরু $= -2$, লঘু $= +2$'] },
        { cells: ['$ae^x + be^{-x}$', '$e^x = \\sqrt{b/a}$', 'লঘু $= 2\\sqrt{ab}$'] },
        { cells: ['$a\\sin^2 x + b\\cos^2 x$', '$0 \\le x \\le \\frac{\\pi}{2}$', 'লঘু $= \\min(a,b)$, গুরু $= \\max(a,b)$'] },
        { cells: ['$x(2a-x)$', '$x = a$', 'গুরু $= a^2$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'KhU A 18-19',
        problem: '$4e^x + 9e^{-x}$-এর লঘিষ্ঠ মান কত?',
        steps: [
          { label: '$2\\sqrt{ab}$ হ্যাক', content: '$2\\sqrt{4 \\times 9} = 2 \\times 6$' },
          { label: 'উত্তর', content: '$12$' },
        ],
        answer: '$12$',
      },
      {
        source: 'RU C 22-23',
        problem: '$f(x) = 3\\sin^2 x + 4\\cos^2 x$ ($0\\le x\\le \\frac{\\pi}{2}$)-এর সর্বোচ্চ মান কত?',
        steps: [
          { label: '$\\max(a,b)$ হ্যাক', content: '$a=3,\\; b=4 \\implies \\max(3,4) = 4$' },
        ],
        answer: '$4$',
      },
    ],
    varsityTrap:
      '$x + \\frac{1}{x}$-এর **গুরুমান** চাইলে $+2$ নয়, **$-2$** হবে (কারণ $x=-1$-এ $f\'\'=-2<0$); আর **লঘুমান** চাইলে $+2$!',
  },

  // =========================================================================
  // TYPE 25: ব্যবহারিক প্রয়োগ — বেগ-ত্বরণ, পরিবর্তনের হার ও অপটিমাইজেশন
  // =========================================================================
  {
    id: 25,
    chapterId: 'ch09-differentiation',
    title: 'ব্যবহারিক প্রয়োগ: বেগ-ত্বরণ, পরিবর্তনের হার ও অপটিমাইজেশন',
    tier: 'medium',
    varsityTags: ['RU', 'JU', 'CU', 'SUST'],
    examTags: ['RU C 24-25', 'KhU A 24-25', 'DU A 12-13', 'RU C 15-16', 'BUP FST 19-20'],
    solvingCards: [
      {
        id: 'm9-t25-f1',
        label: 'বেগ ও ত্বরণ শর্টকাট',
        latex:
          '\\begin{gathered} v = \\tfrac{ds}{dt},\\quad a = \\tfrac{dv}{dt} = \\tfrac{d^2s}{dt^2} \\\\ v_0 = v(0) = t\\text{-এর সহগ} \\end{gathered}',
        note: 'প্রাথমিক বেগ চাইলে অন্তরীকরণ না করেই $t$-এর সহগ দাগাও!',
      },
      {
        id: 'm9-t25-f2',
        label: 'বৃত্ত ও গোলক পরিবর্তনের হার',
        latex:
          '\\begin{gathered} \\tfrac{dC}{dt} = 2\\pi\\tfrac{dr}{dt},\\quad \\tfrac{dA}{dt} = 2\\pi r\\tfrac{dr}{dt} \\\\ \\tfrac{dV}{dt} = 4\\pi r^2\\tfrac{dr}{dt} \\end{gathered}',
        note: 'গোলকের আয়তন-হার = পৃষ্ঠক্ষেত্রফল ($4\\pi r^2$) $\\times$ ব্যাসার্ধ-হার!',
      },
      {
        id: 'm9-t25-f3',
        label: 'আয়ত সর্বোচ্চ ক্ষেত্রফল হ্যাক',
        latex:
          '\\begin{gathered} \\text{৪ দিক } P \\implies A_{\\max} = \\left(\\tfrac{P}{4}\\right)^2 \\\\ \\text{৩ দিক বেড়া } L \\implies A_{\\max} = \\tfrac{L^2}{8} \\end{gathered}',
        note: '৪ দিকে বর্গ ($P/4$), ৩ দিকে দেয়াল থাকলে সরাসরি $\\frac{L^2}{8}$!',
      },
    ],
    speedShortcut:
      'প্রাথমিক বেগ = $t$-এর সহগ; ৪-দিক পরিসীমায় $A_{\\max}=(P/4)^2$, আর ৩-দিক বেড়ায় $A_{\\max}=\\frac{L^2}{8}$ — ২ সেকেন্ডে উত্তর!',
    smartLabel: 'বেগ-ত্বরণ, হার ও অপটিমাইজেশন স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: সরণ $s(t)$ থেকে বেগ $v=s\'(t)$ ও ত্বরণ $a=s\'\'(t)$ বের করে সময় $t$ বসাও (মিনিট থাকলে $60$ দিয়ে গুণ করে সেকেন্ড করো!)।',
      'ধাপ ২: বৃত্তের ক্ষেত্রফল-হার $\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$-এ $r=3.5, 7$ দেখলে $\\pi = \\frac{22}{7}$ বসিয়ে মুহূর্তে কাটাকাটি করো।',
      'ধাপ ৩: ৪-দিক পরিসীমা $P$ দিলে বাহু $P/4$, ক্ষেত্রফল $(P/4)^2$; ৩-দিক বেড়া $L$ (একদিক দেয়াল) হলে সোজা $\\frac{L^2}{8}$!',
      'ধাপ ৪: বক্ররেখা ও বিন্দুর ন্যূনতম দূরত্বে $D^2 = (x-x_0)^2 + (y-y_0)^2$ এর অন্তরজ $=0$ করো।',
    ],
    whenAndUnits: [
      'একক সতর্কতা: প্রশ্ন মিনিটে ($5\\text{ min} = 300\\text{ s}$) দিলে অবশ্যই সেকেন্ডে রূপান্তর করে বসাবে।',
      'বৃত্তের পরিধি-হার $a$ হলে ব্যাসার্ধ-হার $= \\frac{a}{2\\pi}$।',
      'মূলবিন্দুগামী সরলরেখা $y=mx$-কে অন্তরীকরণ করলে ধ্রুবক $m$ পাওয়া যায় (সরলরেখা নয়)।',
    ],
    backgroundConcept:
      'সময়ের সাপেক্ষে অন্তরজই তাৎক্ষণিক পরিবর্তনের হার, আর ক্ষেত্রফল-দৈর্ঘ্য সম্পর্ককে অপটিমাইজ করে সর্বোচ্চ ক্ষেত্রফল মেলে।',
    solvedExamples: [
      {
        source: 'KhU A 24-25',
        problem: 'আয়তের পরিসীমা $200\\text{ m}$ হলে এর সর্বোচ্চ ক্ষেত্রফল কত?',
        steps: [
          { label: '$(P/4)^2$ হ্যাক', content: 'বাহু $= \\frac{200}{4} = 50\\text{ m}$' },
          { label: 'উত্তর', content: '$A_{\\max} = 50^2 = 2500\\text{ m}^2$' },
        ],
        answer: '$2500\\text{ m}^2$',
      },
      {
        source: 'DU A 12-13',
        problem: 'একজন বাগানের তিন দিক $100\\text{ m}$ বেড়া ও চতুর্থ দিক দেয়াল দিয়ে ঘেরলে সর্বোচ্চ ক্ষেত্রফল কত?',
        steps: [
          { label: '$L^2/8$ হ্যাক', content: '$A_{\\max} = \\frac{100^2}{8} = \\frac{10000}{8}$' },
          { label: 'উত্তর', content: '$1250\\text{ m}^2$' },
        ],
        answer: '$1250\\text{ m}^2$',
      },
    ],
    varsityTrap:
      'তিন দিক বেড়া ও এক দিক দেয়াল থাকলে $(L/4)^2$ নয়, $\\frac{L^2}{8}$ হয় ($100\\text{ m}$ বেড়ায় $2500$ নয়, $1250\\text{ m}^2$)!',
  },
];
