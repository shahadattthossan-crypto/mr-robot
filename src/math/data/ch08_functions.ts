import type { MathChapterMeta, MathTypeItem } from '../types';

/**
 * Higher Math 1st Paper — Chapter 8: ফাংশন ও ফাংশনের লেখচিত্র (Functions & Graphs of Functions)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/math/MATH_INSTRUCTION.md & src/engine/DETAILS_DRAWER_INSTRUCTION.md:
 * 99% Formula, 5-10 sec Exam Shortcuts, Calculator-Free Fast Calculation & Zero-Confusion Details.
 */
export const CH08_FUNCTIONS_META: MathChapterMeta = {
  id: 'ch08-functions',
  nameBn: 'ফাংশন ও ফাংশনের লেখচিত্র',
  nameEn: 'Functions & Graphs',
  paperInfo: '১ম পত্র · অধ্যায় ৮',
  examHighlight: '২–৩ প্রশ্ন · ডোমেন-রেঞ্জ, বিপরীত ফাংশন, সংযোজিত ফাংশন, এক-এক ও পর্যায়',
  shortDesc:
    'ডোমেন শর্টকাট (ভগ্নাংশ-বর্গমূল-লগ), রেঞ্জ ম্যাপ (|x|, √, সিগনাম), মান নির্ণয়, সংযোজিত (f∘g), বিপরীত ফাংশন (কর্ণ-বদল ও f(x)=k), এক-এক/সার্বিক, লেখচিত্র-পর্যায় ও সেট/sup-inf',
  typeCount: 7,
};

export const CH08_FUNCTIONS_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 87: ডোমেন নির্ণয় শর্টকাট (20 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 87,
    chapterId: 'ch08-functions',
    title: 'ডোমেন নির্ণয় শর্টকাট (ভগ্নাংশ, বর্গমূল, লগ ও সংযোজিত ডোমেন)',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'SUST', 'CU'],
    examTags: ['DU A 25-26', 'JnU A 25-26', 'JU 25-26', 'GST A 24-25', 'CU A 21-22'],
    solvingCards: [
      {
        id: 'm08-t87-f1',
        label: 'ডোমেনের ৪টি গোল্ডেন রুল (কোন মান নেওয়া যাবে না)',
        latex: String.raw`{\footnotesize \begin{gathered} \frac{1}{g(x)} \Rightarrow g(x)\neq 0 \;\;|\;\; \sqrt{g(x)} \Rightarrow g(x)\ge 0 \\ \frac{1}{\sqrt{g(x)}} \Rightarrow g(x) > 0 \;\;|\;\; \ln g(x) \Rightarrow g(x) > 0 \end{gathered}}`,
        note: 'লবে রুট হলে $\\ge 0$; হরে রুট বা লগ হলে অবশ্যই $> 0$!',
      },
      {
        id: 'm08-t87-f2',
        label: 'বর্গমূল দ্বিঘাত ও ডাবল-রুট শর্টকাট',
        latex: String.raw`{\footnotesize \begin{gathered} \sqrt{a^2 - x^2} \Rightarrow [-a,\,a] \;\;|\;\; \frac{1}{\sqrt{a^2-x^2}} \Rightarrow (-a,\,a) \\ \sqrt{x^2 - a^2} \Rightarrow (-\infty,-a]\cup[a,\infty) \;\;|\;\; \sqrt{x(a-x)} \Rightarrow [0,\,a] \end{gathered}}`,
        note: '$a^2-x^2$ ভেতরে (বন্ধনী বন্ধ), $x^2-a^2$ বাইরে (দুই প্রান্তে)!',
      },
      {
        id: 'm08-t87-f3',
        label: 'ডাবল রুট ও ত্রিকোণমিতিক ডোমেন',
        latex: String.raw`{\footnotesize \begin{gathered} \sqrt{a - \sqrt{x - b}} \;\Rightarrow\; b \le x \le b + a^2 \\ \sec\theta,\tan\theta \Rightarrow \mathbb{R} - \left\{(2n+1)\tfrac{\pi}{2}\right\} \;\;|\;\; \csc\theta,\cot\theta \Rightarrow \mathbb{R} - \{n\pi\} \end{gathered}}`,
        note: 'ডাবল রুটে $x\\ge b$ ও বর্গ করে $x \\le b+a^2$ — ৫ সেকেন্ডে!',
      },
    ],
    speedShortcut:
      'হর $\\neq 0$, রুট $\\ge 0$, হরে-রুট/লগ $> 0$; $a^2-x^2 \\to [-a,a]$, $x^2-a^2 \\to |x|\\ge a$; অপশন থেকে $x=0$ বসিয়ে কাটো!',
    smartLabel: 'ডোমেন স্মার্ট',
    mustKnowSummary: [
      '**ডোমেন কী? (১ লাইনে):** $x$-এর যেসব বাস্তব মান বসালে ফাংশনটি **বাস্তব ও সংজ্ঞায়িত** থাকে (অর্থাৎ হরে $0$, রুটের ভেতর ঋণাত্মক, বা লগের ভেতর $\\le 0$ না হয়) — তার সেটই ডোমেন।',
      '**তৃতীয় বন্ধনী $[\\;]$ বনাম প্রথম বন্ধনী $(\\;)$:** মানটি **নেওয়া গেলে** ($\\ge 0$) থার্ড ব্র্যাকেট $[a, b]$; মানটি **বাদ দিতে হলে** ($> 0$ বা হর $\\neq 0$) ফার্স্ট ব্র্যাকেট $(a, b)$। আর $\\pm\\infty$-এর পাশে **সবসময়** $(\\;)$ বসে!',
      '**$\\sqrt{a^2-x^2}$ বনাম $\\sqrt{x^2-a^2}$ (গুলিয়ে ফেলো না):** মাইনাসের আগে ধ্রুবক ($a^2-x^2$) $\\Rightarrow$ মাঝখানে $[-a, a]$; মাইনাসের আগে $x^2$ ($x^2-a^2$) $\\Rightarrow$ দুই বাইরে $(-\\infty,-a]\\cup[a,\\infty)$ বা $|x|\\ge a$।',
      '**ভগ্নাংশের ভেতর রুট $\\sqrt{\\frac{1-x}{x}}$:** লব $1-x=0 \\Rightarrow x=1$ (নেওয়া যাবে $\\to 1]$), হর $x=0$ (নেওয়া যাবে না $\\to (0$) $\\Rightarrow$ ডোমেন $(0, 1]$!',
      '**সদা-ধনাত্মক হর ($\\frac{1}{\\sqrt{2+|x|}}$):** যেহেতু $|x|\\ge 0$, তাই $2+|x|\\ge 2 > 0$ সবসময়! কোনো মান বাদ যায় না $\\Rightarrow$ ডোমেন $\\mathbb{R} = (-\\infty,\\infty)$।',
      '**সংযোজিত ডোমেন $(g\\circ f)(x)$:** আগে $g(f(x))$ বানাও, তারপর নতুন রাশিটির ওপর রুট/লগ/হরের শর্ত বসাও (যেমন $\\sqrt{x^2-1} \\Rightarrow |x|\\ge 1$)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (টেস্ট-ভ্যালু হ্যাক): অপশনগুলোর পার্থক্য দেখো — যেমন $[0,1]$ বনাম $(0,1]$ হলে শুধু $x=0$ ও $x=1$ বসিয়ে দেখো ফাংশনটি সংজ্ঞায়িত কি না!',
      'ধাপ ২ (ডাবল রুট $\\sqrt{a-\\sqrt{x-b}}$): ছোট রুট থেকে $x\\ge b$; বড় রুট থেকে $\\sqrt{x-b}\\le a \\Rightarrow x\\le b+a^2$।',
      'ধাপ ৩ (লগ $\\log(x-\\sqrt{x^2-4})$): রুট বলে $|x|\\ge 2$, কিন্তু $x=-2$ হলে লগের ভেতর ঋণাত্মক ($-2 < 0$), তাই শুধু ধনাত্মক অংশ $[2,\\infty)$!',
    ],
    whenAndUnits: [
      '$\\ln(\\sin x)$ সংজ্ঞায়িত যখন $\\sin x > 0 \\Rightarrow$ ১ম ও ২য় চতুর্ভাগে, অর্থাৎ $(0, \\pi)$।',
      '$\\lfloor \\sin x \\rfloor$ বা $|ax+b|$ বা বহুপদী সব বাস্তব $x$-এর জন্য সংজ্ঞায়িত $\\Rightarrow$ ডোমেন $\\mathbb{R}$।',
      '$\\log\\sqrt{x^2-a^2}$-এ $x$ ধনাত্মক বলা থাকলে শুধু $(a, \\infty)$ নাও ($a$ বাদ, কারণ $\\log 0$ অসংজ্ঞায়িত)।',
    ],
    backgroundConcept:
      'বাস্তব ফাংশনে বিভাজন বাই জিরো ($\\frac{1}{0}$), ঋণাত্মকের জোড় মূল ($\\sqrt{-}$) ও অ-ধনাত্মকের লগ ($\\ln 0, \\ln(-)$) নিষিদ্ধ — এই ৩টি বাদ দিলেই ডোমেন।',
    referenceTable: {
      title: 'ভার্সিটির ৬টি সবচেয়ে কমন ডোমেন টেমপ্লেট',
      headers: ['ফাংশনের রূপ', 'শর্ত', 'সরাসরি ডোমেন'],
      rows: [
        { cells: ['$\\sqrt{a^2 - x^2}$', '$a^2 - x^2 \\ge 0$', '$[-a,\\, a]$'] },
        { cells: ['$\\frac{1}{\\sqrt{a^2 - x^2}}$', '$a^2 - x^2 > 0$', '$(-a,\\, a)$'] },
        { cells: ['$\\sqrt{x^2 - a^2}$', '$x^2 \\ge a^2$', '$(-\\infty,-a]\\cup[a,\\infty)$'] },
        { cells: ['$\\sqrt{\\frac{a-x}{x}}$', '$x \\neq 0,\\; \\frac{a-x}{x}\\ge 0$', '$(0,\\, a]$'] },
        { cells: ['$\\sqrt{a - \\sqrt{x-b}}$', '$x\\ge b,\\; x-b\\le a^2$', '$[b,\\, b+a^2]$'] },
        { cells: ['$\\frac{px+q}{cx-d}$', '$cx - d \\neq 0$', '$\\mathbb{R} - \\{d/c\\}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 20-21',
        problem: '$f(x) = \\sqrt{3 - \\sqrt{x - 2}}$ ফাংশনটির ডোমেন কত?',
        steps: [
          { label: 'ভেতরের রুট', content: '$x - 2 \\ge 0 \\Rightarrow x \\ge 2$' },
          { label: 'বাইরের রুট', content: '$3 - \\sqrt{x-2} \\ge 0 \\Rightarrow \\sqrt{x-2} \\le 3 \\Rightarrow x - 2 \\le 9 \\Rightarrow x \\le 11$' },
        ],
        answer: '$2 \\le x \\le 11$',
      },
      {
        source: 'GST A 24-25',
        problem: '$f(x) = \\sqrt{\\frac{1-x}{x}}$ ফাংশনটির ডোমেইন কোনটি?',
        steps: [
          { label: 'সীমান্ত চেক', content: '$x = 1$ বসালে $\\sqrt{0} = 0$ (বৈধ $\\to 1]$); $x = 0$ বসালে হর $0$ (অবৈধ $\\to (0$)' },
          { label: 'উত্তর', content: 'তাই ডোমেইন $= (0, 1]$' },
        ],
        answer: '$(0, 1]$',
      },
    ],
    varsityTrap:
      'হরে বর্গমূল $\\frac{1}{\\sqrt{4-x^2}}$ থাকলে $[-2,2]$ দিয়ো না — হর $0$ হতে পারে না বলে খোলা ব্যবধি $(-2,2)$ হবে!',
  },

  // =========================================================================
  // TYPE 88: রেঞ্জ (বিস্তার) নির্ণয় শর্টকাট (13 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 88,
    chapterId: 'ch08-functions',
    title: 'রেঞ্জ (বিস্তার) নির্ণয় শর্টকাট (বর্গমূল, পরমমান, $\\frac{|x|}{x}$ ও ত্রিকোণমিতি)',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['GST A 25-26', 'JU 25-26', 'CU A 25-26', 'DU A 18-19', 'CU-A 22-23'],
    solvingCards: [
      {
        id: 'm08-t88-f1',
        label: 'পরমমান ও বর্গ ফাংশনের রেঞ্জ',
        latex: String.raw`{\footnotesize \begin{gathered} |ax + b| \Rightarrow [0,\,\infty) \;\;|\;\; x^2 + c \Rightarrow [c,\,\infty) \\ \frac{1}{(x-a)^2} \Rightarrow (0,\,\infty) \;\;|\;\; \frac{-1}{|x-a|} \Rightarrow (-\infty,\,0) \end{gathered}}`,
        note: 'বর্গ বা পরমমান সর্বনিম্ন $0$, কিন্তু হরে থাকলে $0$ বাদ $(0,\\infty)$!',
      },
      {
        id: 'm08-t88-f2',
        label: 'বর্গমূল ও সিগনাম ফাংশনের রেঞ্জ',
        latex: String.raw`{\footnotesize \begin{gathered} \sqrt{a^2 - k^2 x^2} \;\Rightarrow\; [0,\,a] \qquad (\text{সর্বোচ্চ } x=0\text{-এ}) \\ \sqrt{x^2 - a^2} \;\Rightarrow\; [0,\,\infty) \;\;|\;\; \frac{|x|}{x} \;\Rightarrow\; \{-1,\,1\} \end{gathered}}`,
        note: '$\\frac{|x|}{x}$-এর রেঞ্জ সেট $\\{-1, 1\\}$, ব্যবধি $[-1,1]$ নয়!',
      },
      {
        id: 'm08-t88-f3',
        label: 'ত্রিকোণমিতিক ও বিপরীত বৃত্তীয় রেঞ্জ',
        latex: String.raw`{\footnotesize \begin{gathered} \sin x,\cos x \Rightarrow [-1,\,1] \;\;|\;\; \sec x,\csc x \Rightarrow (-\infty,-1]\cup[1,\infty) \\ \tan^{-1}x \Rightarrow \left(-\tfrac{\pi}{2},\,\tfrac{\pi}{2}\right) \;\;|\;\; \sin^{-1}x \Rightarrow \left[-\tfrac{\pi}{2},\,\tfrac{\pi}{2}\right] \end{gathered}}`,
        note: '$\\tan^{-1}x$-এ খোলা ব্যবধি $(-\\frac{\\pi}{2},\\frac{\\pi}{2})$, $\\pm\\frac{\\pi}{2}$ কখনো হয় না!',
      },
    ],
    speedShortcut:
      '$|ax+b|\\to[0,\\infty)$; $\\sqrt{a^2-k^2x^2}\\to[0,a]$; $\\frac{|x|}{x}\\to\\{-1,1\\}$; হরে $(x-a)^2$ বা $|x-a|$ থাকলে $0$ কখনো হয় না!',
    smartLabel: 'রেঞ্জ স্মার্ট',
    mustKnowSummary: [
      '**রেঞ্জ কী? (ডোমেন বনাম রেঞ্জ):** ডোমেন হলো $x$-এর (ইনপুট) অনুমোদিত মান; আর **রেঞ্জ (বিস্তার)** হলো $y = f(x)$-এর (আউটপুট) সম্ভাব্য সকল মানের সেট।',
      '**$\\sqrt{a^2 - k^2x^2}$-এর ৩-সেকেন্ড ট্রিক:** $x$-এর সহগ $k$ রেঞ্জে কোনো প্রভাব ফেলে না! শুধু ধ্রুবকটির বর্গমূল নাও $\\Rightarrow$ সর্বোচ্চ মান $a$, সর্বনিম্ন $0 \\Rightarrow$ রেঞ্জ $[0, a]$ (যেমন $\\sqrt{196-4x^2} \\to [0, 14]$)।',
      '**$\\{-1, 1\\}$ বনাম $[-1, 1]$ (মহাফাঁদ!):** $f(x)=\\frac{|x|}{x}$ বা $\\frac{x}{|x|}$-এ $x>0$ হলে শুধু $+1$, $x<0$ হলে শুধু $-1$ — মাঝের কোনো মান নেই! তাই উত্তর সেট ব্র্যাকেটে $\\{-1, 1\\}$।',
      '**$0$ আছে নাকি নেই ($[0,\\infty)$ বনাম $(0,\\infty)$):** $|x-3|$ বা $\\sqrt{x^2-16}$-এ $y=0$ হতে পারে $\\Rightarrow [0,\\infty)$; কিন্তু $\\frac{1}{(x-3)^2}$-এ লব $1$ হওয়ায় $y$ কখনো $0$ হবে না $\\Rightarrow (0,\\infty)$!',
      '**ঋণাত্মক ভগ্নাংশ $\\frac{-1}{|1-x|}$:** হর $|1-x| > 0$, লব $-1 < 0$ $\\Rightarrow$ আউটপুট সর্বদা ঋণাত্মক (কখনো $0$ নয়) $\\Rightarrow$ রেঞ্জ $(-\\infty, 0)$।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সর্বনিম্ন ও সর্বোচ্চ আউটপুট দেখো): বর্গ ($x^2\\ge 0$), পরমমান ($|\\cdot|\\ge 0$), বা ধনাত্মক রুট ($\\sqrt{\\cdot}\\ge 0$) দেখে নিচের সীমা স্থির করো।',
      'ধাপ ২ ($y = 0$ সম্ভব কি না চেক করো): ভগ্নাংশের লব অশূন্য ধ্রুবক ($\\pm 1$) হলে $y = 0$ অসম্ভব $\\Rightarrow 0$-এর পাশে প্রথম বন্ধনী $(\\;)$ দাও।',
      'ধাপ ৩ (বিপরীত-ডোমেন পদ্ধতি): জটিল ফাংশনে $y=f(x)$ থেকে $x$ বের করে $y$-এর যেসব মানে $x$ বাস্তব হয়, সেটিই রেঞ্জ।',
    ],
    whenAndUnits: [
      '$f(x) = x^2 + c \\Rightarrow$ সর্বনিম্ন মান $c$ ($x=0$-এ), তাই রেঞ্জ $[c, \\infty)$।',
      '$\\sec\\theta$ ও $\\csc\\theta$-এর মান কখনো $-1$ থেকে $+1$-এর মাঝে পড়ে না $\\Rightarrow \\mathbb{R} - (-1, 1) = (-\\infty,-1]\\cup[1,\\infty)$।',
      'ডোমেন ও রেঞ্জ একসাথে চাইলে আগে ডোমেন, পরে রেঞ্জের ক্রম মিলিয়ে নাও ($|3x-7| \\to \\mathbb{R};\\; [0,\\infty)$)।',
    ],
    backgroundConcept:
      'প্রতিটি মৌলিক ফাংশনের লেখচিত্রের $y$-অক্ষ বরাবর বিস্তৃতিই হলো তার রেঞ্জ — তাই সর্বনিম্ন ও সর্বোচ্চ $y$-মান চিনলেই ৫ সেকেন্ডে উত্তর।',
    referenceTable: {
      title: 'ডোমেন বনাম রেঞ্জ — পাশাপাশি কনফিউশন বাস্টার',
      headers: ['ফাংশন $f(x)$', 'ডোমেন ($x$)', 'রেঞ্জ ($y$)'],
      rows: [
        { cells: ['$|ax + b|$', '$\\mathbb{R}$', '$[0,\\, \\infty)$'] },
        { cells: ['$\\sqrt{a^2 - k^2 x^2}$', '$[-a/k,\\, a/k]$', '$[0,\\, a]$'] },
        { cells: ['$\\sqrt{x^2 - a^2}$', '$|x| \\ge a$', '$[0,\\, \\infty)$'] },
        { cells: ['$\\frac{|x|}{x}$', '$\\mathbb{R} - \\{0\\}$', '$\\{-1,\\, 1\\}$'] },
        { cells: ['$\\frac{1}{(x-a)^2}$', '$\\mathbb{R} - \\{a\\}$', '$(0,\\, \\infty)$'] },
        { cells: ['$\\frac{-1}{|x-a|}$', '$\\mathbb{R} - \\{a\\}$', '$(-\\infty,\\, 0)$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: '$f(x) = \\sqrt{196 - 4x^2}$ ফাংশনের রেঞ্জ কত?',
        steps: [
          { label: 'সর্বোচ্চ মান', content: '$x = 0$ বসালে $f(0) = \\sqrt{196} = 14$' },
          { label: 'সর্বনিম্ন মান', content: '$196 - 4x^2 = 0$ হলে $f(x) = 0 \\implies$ রেঞ্জ $[0, 14]$' },
        ],
        answer: '$[0, 14]$',
      },
      {
        source: 'DU A 18-19',
        problem: '$f(x) = \\frac{-1}{|1-x|}$ ফাংশনের রেঞ্জ কোনটি?',
        steps: [
          { label: 'চিহ্ন বিশ্লেষণ', content: '$|1-x| > 0$ (সর্বদা ধনাত্মক) এবং লব $-1 < 0 \\Rightarrow f(x) < 0$' },
          { label: 'সীমা', content: '$x \\to 1$-এ $f(x) \\to -\\infty$ এবং $|x| \\to \\infty$-এ $f(x) \\to 0^- \\Rightarrow (-\\infty, 0)$' },
        ],
        answer: '$(-\\infty, 0)$',
      },
    ],
    varsityTrap:
      '$f(x)=\\sqrt{196-4x^2}$-এ ডোমেন $[-7,7]$ দেখে ভুলে $[0,7]$ দাগিও না — রেঞ্জ হলো $\\sqrt{196}=14$ পর্যন্ত, অর্থাৎ $[0,14]$!',
  },

  // =========================================================================
  // TYPE 89: ফাংশনের মান নির্ণয় (12 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 89,
    chapterId: 'ch08-functions',
    title: 'ফাংশনের মান নির্ণয় (সূচক, প্রতিস্থাপন, খণ্ডিত ফাংশন ও ত্রিকোণমিতিক রূপ)',
    tier: 'high',
    varsityTags: ['RU', 'CU', 'JU', 'GST', 'JnU'],
    examTags: ['CU A 24-25', 'KhU B 25-26', 'BUP FST 24-25', 'RU C 21-22', 'DU A 04-05'],
    solvingCards: [
      {
        id: 'm08-t89-f1',
        label: 'সূচকীয় ফাংশন $f(x) = a^x$ শর্টকাট',
        latex: String.raw`{\footnotesize \begin{gathered} \frac{f(x+p)}{f(x-q)} = a^{p+q} = f(p+q) \\ f(x+1) - f(x) = (a - 1)\,f(x) \end{gathered}}`,
        note: 'ভাগ করলে পাওয়ার বিয়োগ; $f(x+1)-f(x) = (a-1)f(x)$!',
      },
      {
        id: 'm08-t89-f2',
        label: 'ভগ্নাংশ ও ত্রিকোণমিতিক সুপার আইডেন্টিটি',
        latex: String.raw`{\footnotesize \begin{gathered} f(x) = \frac{1-x}{1+x} \;\Rightarrow\; f(\cos 2\theta) = \tan^2\theta \\ f(x) = \frac{x}{1+x} \;\Rightarrow\; f\!\left(\frac{1}{p}\right) = \frac{1}{p+1} \end{gathered}}`,
        note: '$f(\\frac{1}{p})$ বের করতে লব $1$, হর $p+1$ — ১ সেকেন্ডে!',
      },
      {
        id: 'm08-t89-f3',
        label: 'প্রতিসম ও যোজন-বিয়োজন শর্টকাট',
        latex: String.raw`{\footnotesize \begin{gathered} f(x) = x + \frac{1}{x} \;\Rightarrow\; f\!\left(\frac{1}{x}\right) = f(x) \;\Rightarrow\; f(x) - f\!\left(\frac{1}{x}\right) = 0 \\ f(x) = \frac{u+1}{u-1} \;\Rightarrow\; \frac{f(x)+1}{f(x)-1} = u \end{gathered}}`,
        note: 'যোজন-বিয়োজন করলে ধ্রুবক $1$ কাটে, সরাসরি $u$ বেরোয়!',
      },
    ],
    speedShortcut:
      '$f(x)=a^x$-এ $f(x+1)-f(x)=(a-1)f(x)$; $\\frac{1-\\cos 2\\theta}{1+\\cos 2\\theta}=\\tan^2\\theta$; খণ্ডিত ফাংশনে আগে $x$-এর শর্ত দেখে ব্রাঞ্চ বাছো!',
    smartLabel: 'মান নির্ণয় স্মার্ট',
    mustKnowSummary: [
      '**সূচক ফাংশনের পাওয়ার রুল ($f(x)=a^x$):** $f(x+p)/f(x-q) = a^{(x+p)-(x-q)} = a^{p+q} = f(p+q)$ — $x$ সরাসরি কেটে যায়!',
      '**যোজন-বিয়োজন হ্যাক:** $f(x) = \\frac{u+1}{u-1}$ হলে $\\frac{f(x)+1}{f(x)-1} = u$ (যেমন $f(x)=\\frac{2x+1}{2x-1}$ হলে উত্তর সোজা $2x$)!',
      '**খণ্ডিত ফাংশন (Piecewise Function):** একাধিক সূত্র থাকলে $f(k)$ বের করার আগে দেখো $k$ কোন শর্তে পড়ে ($x\\ge 2$ নাকি $x<2$); শুধু সেই ব্রাঞ্চে বসাও!',
      '**$f(x)=\\frac{x}{1+x}$ অনুপাত হ্যাক:** $f(1/p)=\\frac{1}{p+1}$; আর $f(a/b) = \\frac{a}{a+b}$ (তাই $f(\\frac{2}{3}) = \\frac{2}{5}$, $f(\\frac{3}{2}) = \\frac{3}{5}$, ভাগফল $= \\frac{2}{3}$)!',
      '**লগ সমীকরণ $\\ln(x^n) = k$:** $x^n = e^k \\Rightarrow x = e^{k/n}$ (ভিত্তি $e$-এর ঘাতে তুলে দাও)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (মান বসিয়ে চেক): বীজগাণিতিক রাশি সরলীকরণ জটিল লাগলে $x = 1$ বা $t = 0$ বসিয়ে অপশন মেলাও (যেমন $f(1-t)$-এ $t=0 \\Rightarrow f(1)$)।',
      'ধাপ ২ (ভগ্নাংশ $f(a/b)$): $f(x)=\\frac{x}{1+x}$-এ লব ও হরকে $b$ দিয়ে গুণ করলে সরাসরি $\\frac{a}{a+b}$ আসে।',
      'ধাপ ৩ (ত্রিকোণমিতিক অর্ধ-কোণ): $1-\\cos 2\\theta = 2\\sin^2\\theta$ এবং $1+\\cos 2\\theta = 2\\cos^2\\theta \\Rightarrow$ অনুপাত $= \\tan^2\\theta$।',
    ],
    whenAndUnits: [
      '$f(x) = x + \\frac{1}{x}$-এ $x$ কে $\\frac{1}{x}$ দিয়ে বদলালে রাশিটি অপরিবর্তিত থাকে (প্রতিসম ফাংশন)।',
      '$f(1-t)$ চাইলে মূল ফাংশনের প্রতিটি $x$-কে $(1-t)$ দিয়ে ব্র্যাকেটসহ প্রতিস্থাপন করো — চিহ্ন বদলাতে ভুলো না।',
    ],
    backgroundConcept:
      '$f(x)$ হলো একটি ইনপুট-আউটপুট মেশিন — বন্ধনীর ভেতরের সম্পূর্ণ রাশিটিকে মূল সূত্রের প্রতিটি $x$-এর জায়গায় ব্র্যাকেটসহ বসালেই মান পাওয়া যায়।',
    referenceTable: {
      title: 'মান নির্ণয়ের ৫টি ২-সেকেন্ড ফাস্ট প্যাটার্ন',
      headers: ['প্রশ্নের ধরন', 'দ্রুত ফলাফল', 'উদাহরণ'],
      rows: [
        { cells: ['$f(x)=a^x,\\; f(x+1)-f(x)$', '$(a-1)f(x)$', '$4^x \\Rightarrow 3f(x)$'] },
        { cells: ['$f(x)=a^x,\\; \\frac{f(x+p)}{f(x-q)}$', '$f(p+q)$', '$\\frac{f(x+3)}{f(x-1)} = f(4)$'] },
        { cells: ['$f(x)=\\frac{u+1}{u-1},\\; \\frac{f+1}{f-1}$', '$u$', '$u=2x \\Rightarrow 2x$'] },
        { cells: ['$f(x)=\\frac{1-x}{1+x},\\; f(\\cos 2\\theta)$', '$\\tan^2\\theta$', 'RU H 13-14'] },
        { cells: ['$f(x)=\\frac{x}{1+x},\\; f(a/b)$', '$\\frac{a}{a+b}$', '$f(2/3)=\\frac{2}{5}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'KhU B 25-26',
        problem: '$f(x) = 2^x$ হলে $\\frac{f(x+3)}{f(x-1)}$ কোনটি?',
        steps: [
          { label: 'সূচক বিয়োগ', content: '$\\frac{2^{x+3}}{2^{x-1}} = 2^{(x+3)-(x-1)} = 2^4$' },
          { label: 'ফাংশন রূপ', content: '$2^4 = f(4)$' },
        ],
        answer: '$f(4)$',
      },
      {
        source: 'DU A 04-05',
        problem: '$f(x) = \\frac{x}{1+x}$ হলে $f\\left(\\frac{2}{3}\\right) \\div f\\left(\\frac{3}{2}\\right)$ কত?',
        steps: [
          { label: 'হ্যাক ব্যবহার', content: '$f\\left(\\frac{2}{3}\\right) = \\frac{2}{2+3} = \\frac{2}{5}$ এবং $f\\left(\\frac{3}{2}\\right) = \\frac{3}{3+2} = \\frac{3}{5}$' },
          { label: 'ভাগফল', content: '$\\frac{2}{5} \\div \\frac{3}{5} = \\frac{2}{3}$' },
        ],
        answer: '$\\frac{2}{3}$',
      },
    ],
    varsityTrap:
      'খণ্ডিত ফাংশনে $f(0)$ চাইলে ওপরের প্রথম সমীকরণে বসিয়ে দিয়ো না — আগে দেখো $0$ কোন শর্তে ($x<2$ নাকি $x\\ge 2$) পড়ে!',
  },

  // =========================================================================
  // TYPE 90: সংযোজিত ফাংশন (f∘g, g∘f, f(f(x))) (14 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 90,
    chapterId: 'ch08-functions',
    title: 'সংযোজিত ফাংশন ($f\\circ g$, $g\\circ f$, $f(f(x))$ ও $f\\circ g^{-1}$)',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'CU', 'GST'],
    examTags: ['CU A 23-24', 'RU C 20-21', 'CU-A 19-20', 'JnU A 17-18', 'DU A 13-14'],
    solvingCards: [
      {
        id: 'm08-t90-f1',
        label: 'ডান-থেকে-বাম (Inside-Out) নিয়ম',
        latex: String.raw`{\footnotesize \begin{gathered} (f \circ g)(x) = f\big(g(x)\big) \;\neq\; (g \circ f)(x) = g\big(f(x)\big) \\ \text{আগে ডানেরটা } g(k) \text{ বের করো} \;\longrightarrow\; \text{তারপর বামের } f\text{-এ বসাও!} \end{gathered}}`,
        note: 'সংখ্যা থাকলে কখনোই সূত্র বানিয়ো না — ধাপে ধাপে মান বসাও!',
      },
      {
        id: 'm08-t90-f2',
        label: 'রৈখিক $f(f(x))$ ও ভগ্নাংশ $g(g(x))$ শর্টকাট',
        latex: String.raw`{\footnotesize \begin{gathered} f(x) = ax + b \;\Rightarrow\; f\big(f(x)\big) = a^2 x + b(a + 1) \\ g(x) = \frac{ax+b}{cx+d} \;\Rightarrow\; g\big(g(x)\big) = \frac{a(ax+b) + b(cx+d)}{c(ax+b) + d(cx+d)} \end{gathered}}`,
        note: 'ভগ্নাংশে লব-হরের সাধারণ হর $(cx+d)$ মনে মনেই কেটে দাও!',
      },
      {
        id: 'm08-t90-f3',
        label: 'মিশ্র সংযোজন $(f \\circ g^{-1})(k)$',
        latex: String.raw`{\footnotesize \begin{gathered} (f \circ g^{-1})(k) = f\big(g^{-1}(k)\big) \\ \text{ধাপ ১: } g(t) = k \Rightarrow t \quad|\quad \text{ধাপ ২: } f(t) \end{gathered}}`,
        note: 'আগে $g(t)=k$ থেকে $t$ বের করে সোজা $f(t)$ বসাও!',
      },
    ],
    speedShortcut:
      'সবসময় ডান থেকে বামে যাও; $f(x)=ax+b \\Rightarrow f(f(x))=a^2x+b(a+1)$; সংযোজিত সমীকরণে $x=0$ বসিয়ে অপশন কাটো!',
    smartLabel: 'সংযোজিত স্মার্ট',
    mustKnowSummary: [
      '**কোনটা আগে করব? (ডান-থেকে-বাম রুল):** $(g\\circ f)(x)$ মানে $g(f(x))$ — অর্থাৎ ডানের ফাংশন $f$-এর কাজ **আগে**, তারপর সেই ফলাফল বামের $g$-তে বসবে। ক্রম উল্টালেই উত্তর বদলে যাবে!',
      '**সংখ্যা থাকলে (যেমন $(f\\circ g)(4)$):** আগে $(f\\circ g)(x)$-এর বড় বীজগাণিতিক সূত্র বানাতে যেয়ো না! সরাসরি $g(4)$ বের করো, তারপর সেটিকে $f$-এ বসাও (৫ সেকেন্ড)!',
      '**রৈখিক $f(f(x))$ ৩-সেকেন্ড ফর্মুলা:** $f(x)=ax+b$ হলে $f(f(x))=a^2x + b(a+1)$। যেমন $f(x)=6x-3 \\Rightarrow 36x - 3(7) = 36x-21$!',
      '**$x=0$ অপশন-কাটা হ্যাক:** $(g\\circ f)(x)$ বা $g(g(x))$-এর বড় এক্সপ্রেশন চাইলে প্রশ্নে $x=0$ বসিয়ে মান বের করো (যেমন $g(g(0))$) এবং অপশনে $x=0$ বসিয়ে মিলিয়ে নাও!',
      '**ট্রিপল কম্পোজিশন $(g(g(f(3))))$:** সাবধান! একটা ধাপও বাদ দিয়ো না — প্রথমে $f(3)$, তারপর প্রথম $g$, তারপর দ্বিতীয় $g$! অপশনে না থাকলে **None** হয় (CU A 21-22 ফাঁদ)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সংখ্যা-ভিত্তিক): $(f\\circ g)(k)$ বা $(h\\circ g\\circ f)(k)$-এ ডান প্রান্তের ফাংশনে $k$ বসিয়ে সংখ্যা বের করে এক ধাপ করে বামে যাও।',
      'ধাপ ২ (ভগ্নাংশ $g(g(x))$): $g(x)=\\frac{N}{D}$ হলে $g(g(x))=\\frac{aN+bD}{cN+dD}$ সরাসরি লিখে $x$-এর সহগ ও ধ্রুবক যোগ করো।',
      'ধাপ ৩ (বীজগাণিতিক ভেরিফাই): $x=0$ বা $x=1$ বসিয়ে তোমার উত্তরটি ৩ সেকেন্ডে নিশ্চিত করো।',
    ],
    whenAndUnits: [
      'সাধারণত $(f\\circ g)(x) \\neq (g\\circ f)(x)$ — তাই প্রশ্ন পড়ার সময় কোনটা বামে আর কোনটা ডানে আছে লাল-সতর্ক থাকো।',
      'ঋণাত্মক সংখ্যা বর্গ করলে ধনাত্মক হয় এবং পরমমান $|-a| = +a$ হয় (যেমন $f(-\\sqrt{2})$ বা $(-3)^6 = 729$)।',
    ],
    backgroundConcept:
      'সংযোজিত ফাংশন মানে একটি ফাংশনের আউটপুটকে সরাসরি দ্বিতীয় ফাংশনের ইনপুট হিসেবে পাইপলাইন করা।',
    referenceTable: {
      title: 'সংযোজিত ফাংশনের ৪টি দ্রুত প্যাটার্ন',
      headers: ['প্যাটার্ন', 'সমাধানের ধাপ', 'দ্রুত উদাহরণ'],
      rows: [
        { cells: ['$(f\\circ g)(k)$', '$k \\xrightarrow{g} u \\xrightarrow{f} f(u)$', '$g(2)=3 \\to f(3)=5$'] },
        { cells: ['$f(f(x)),\\; f=ax+b$', '$a^2 x + b(a+1)$', '$4x+3 \\Rightarrow 16x+15$'] },
        { cells: ['$g(g(x)),\\; g=\\frac{ax+b}{cx+d}$', '$\\frac{a(ax+b)+b(cx+d)}{c(ax+b)+d(cx+d)}$', 'CU A 23-24'] },
        { cells: ['$(f\\circ g^{-1})(k)$', '$g(t)=k \\to t$, তারপর $f(t)$', '$2t=4\\to t=2\\to f(2)=6$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 23-24',
        problem: '$g(x) = \\frac{3x-1}{2x+9}$ হলে $g(g(x)) = ?$',
        steps: [
          { label: 'লব-হর শর্টকাট', content: '$\\frac{3(3x-1) - 1(2x+9)}{2(3x-1) + 9(2x+9)}$' },
          { label: 'সরলীকরণ', content: '$\\frac{9x-3-2x-9}{6x-2+18x+81} = \\frac{7x-12}{24x+79}$' },
        ],
        answer: '$\\frac{7x-12}{24x+79}$',
      },
      {
        source: 'RU C 20-21 (SET 2)',
        problem: '$f(x)=x+4$ এবং $g(x)=2x$ হলে $(f\\circ g^{-1})(4)$ কত?',
        steps: [
          { label: 'ধাপ ১ ($g^{-1}(4)$)', content: '$g(t)=4 \\Rightarrow 2t=4 \\Rightarrow t=2$' },
          { label: 'ধাপ ২ ($f(t)$)', content: '$f(2) = 2 + 4 = 6$' },
        ],
        answer: '$6$',
      },
    ],
    varsityTrap:
      '$g(g(f(3)))$-এ $g(f(3))=24$ বের করেই উত্তর $24$ দাগিয়ে দিয়ো না — আরেকবার $g(24)=575$ বাকি থাকে (উত্তর None)!',
  },

  // =========================================================================
  // TYPE 91: বিপরীত ফাংশন (f⁻¹(x) ও f⁻¹(k)) (15 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 91,
    chapterId: 'ch08-functions',
    title: 'বিপরীত ফাংশন ($f^{-1}(x)$, $f^{-1}(k)$ ও ভগ্নাংশ কর্ণ-বদল শর্টকাট)',
    tier: 'high',
    varsityTags: ['JnU', 'JU', 'RU', 'GST', 'CU'],
    examTags: ['GST A 25-26', 'JnU A 25-26', 'GST A 24-25', 'RU C 20-21', 'JU A 20-21'],
    solvingCards: [
      {
        id: 'm08-t91-f1',
        label: 'সংখ্যা চাইলে ২-সেকেন্ড গোল্ডেন হ্যাক',
        latex: String.raw`{\footnotesize \begin{gathered} f^{-1}(k) = x \;\iff\; f(x) = k \\ (\text{কখনোই } f^{-1}(x) \text{ বের কোরো না — সোজা } f(x)=k \text{ সমাধান করো!}) \end{gathered}}`,
        note: '$f^{-1}(k)$ চাইলে $f(x)=k$ ধরে $x$ বের করো — ২ সেকেন্ডে!',
      },
      {
        id: 'm08-t91-f2',
        label: 'ভগ্নাংশের কর্ণ-বদল ও স্ব-বিপরীত শর্ত',
        latex: String.raw`{\footnotesize \begin{gathered} f(x) = \frac{ax + b}{cx + d} \;\implies\; f^{-1}(x) = \frac{-dx + b}{cx - a} \\ f(x) = f^{-1}(x) \;\iff\; a + d = 0 \;\;(\text{অর্থাৎ } d = -a) \end{gathered}}`,
        note: 'প্রধান কর্ণ $a, d$ স্থান বদল + চিহ্ন উল্টাও; $b, c$ স্থির!',
      },
      {
        id: 'm08-t91-f3',
        label: 'স্ট্যান্ডার্ড বিপরীত ফাংশন জোড়া',
        latex: String.raw`{\footnotesize \begin{gathered} ax+b \leftrightarrow \frac{x-b}{a} \;\;|\;\; x^n+c \leftrightarrow \sqrt[n]{x-c} \\ \log x\;(\ln x) \leftrightarrow e^x \;\;|\;\; e^{x-a} \leftrightarrow \ln x + a \end{gathered}}`,
        note: 'অপারেটর উল্টাও: $+\\leftrightarrow -$, $\\times\\leftrightarrow\\div$, ঘাত $\\leftrightarrow$ মূল, $\\ln\\leftrightarrow e^x$!',
      },
    ],
    speedShortcut:
      '$f^{-1}(k)$ চাইলে $f(x)=k$ ধরো; ভগ্নাংশে $a,d$ বদল + চিহ্ন উল্টাও; $f=f^{-1} \\iff a+d=0$!',
    smartLabel: 'বিপরীত ফাংশন স্মার্ট',
    mustKnowSummary: [
      '**$f^{-1}(k)$ নির্ণয়ের সবচেয়ে বড় শর্টকাট:** মান চাইলে $f^{-1}(x)$ বের করে সময় নষ্ট কোরো না! সরাসরি **$f(x) = k$** সমীকরণ লিখে $x$ বের করো (যেমন $\\frac{3x-5}{x-2}=2 \\Rightarrow 3x-5=2x-4 \\Rightarrow x=1$)।',
      '**ভগ্নাংশ কর্ণ-বদল ট্রিক ($\\frac{ax+b}{cx+d}$):** $x$-এর ওপরের সহগ $a$ আর নিচের ধ্রুবক $d$-এর **জায়গা অদল-বদল ও চিহ্ন পরিবর্তন** করো ($a\\to -d$, $d\\to -a$); আর $b, c$ যেমন আছে তেমনই থাকবে!',
      '**স্ব-বিপরীত শর্ত ($f = f^{-1}$):** $f(x)=\\frac{ax+b}{cx+d}$ নিজেই নিজের বিপরীত হবে যদি এবং কেবল যদি **$a + d = 0$** (অর্থাৎ $d = -a$) হয়! (যেমন $\\frac{x+5}{2x+a}$-এ $1+a=0 \\Rightarrow a=-1$ — ১ সেকেন্ডে!)।',
      '**দ্বিঘাতের প্রাক-প্রতিবিম্ব ($f(x)=x^2-c$):** $f^{-1}(k)$ চাইলে $x^2-c=k \\Rightarrow x=\\pm\\sqrt{k+c}$ — দুটিই নিতে হবে $\\{-r, r\\}$ (শুধু $+r$ নয়!)।',
      '**ক্যালকুলাসে $\\log x$-এর বিপরীত:** ভিত্তি উল্লেখ না থাকলে উচ্চতর গণিতে $\\log x = \\ln x$ (ভিত্তি $e$) ধরা হয়, তাই $f^{-1}(x) = e^x$ (JU A 20-21)।',
      '**$f(g(x)) = h(x)$ থেকে $f^{-1}(k)$:** আগে $h(x) = k$ ধরে $x$ বের করো, তারপর সেই $x$ বসিয়ে $g(x)$-এর মান নাও! (যেমন $f(x^3-3)=x-2 \\Rightarrow x-2=0 \\Rightarrow x=2 \\Rightarrow f^{-1}(0)=2^3-3=5$!)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সংখ্যা $f^{-1}(k)$): $f(x)=k$ সমাধান করো। যদি $f(A(x))=B(x)$ আকারে থাকে, তবে $B(x)=k \\Rightarrow x$ বের করে $A(x)$ বসাও!',
      'ধাপ ২ (রৈখিক/ঘাত $f^{-1}(x)$): $y=f(x)$ লিখে $x$-কে একা করো, শেষে $y$-এর জায়গায় $x$ বসাও।',
      'ধাপ ৩ (ভগ্নাংশ): $a,d$ কর্ণ বদল + চিহ্ন উল্টাও; আর $f=f^{-1}$ প্রশ্নে সোজা $a+d=0$ বসাও।',
    ],
    whenAndUnits: [
      '$f^{-1}(x)$-এর ডোমেন = $f(x)$-এর রেঞ্জ; এবং $f^{-1}(x)$-এর রেঞ্জ/কোডোমেন = $f(x)$-এর ডোমেন।',
      '$f(x) = \\sqrt{x-3}$ হলে গাণিতিকভাবে রেঞ্জ $[0,\\infty)$, তবে ভার্সিটি MCQ-তে $y=\\sqrt{x-3}\\Rightarrow x=y^2+3$ বসিয়ে $f^{-1}(-2)=7$ চিহ্নিত করা হয় (GST A 24-25)।',
    ],
    backgroundConcept:
      '$f(x)=y$ মানে $x$ থেকে $y$-এ যাওয়া, আর $f^{-1}(y)=x$ মানে ঠিক উল্টো পথে $y$ থেকে $x$-এ ফিরে আসা।',
    referenceTable: {
      title: 'বিপরীত ফাংশনের ৫টি তাৎক্ষণিক শর্টকাট',
      headers: ['প্রদত্ত ফাংশন $f(x)$', 'তাৎক্ষণিক $f^{-1}(x)$ বা শর্ত', 'ভার্সিটি উদাহরণ'],
      rows: [
        { cells: ['$\\frac{ax+b}{cx+d}$', '$\\frac{-dx+b}{cx-a}$', 'GST A 25-26'] },
        { cells: ['$\\frac{ax+b}{cx+d}$ এবং $f=f^{-1}$', '$a + d = 0$', 'RU C 15-16 ($a=-1$)'] },
        { cells: ['$f(A(x)) = B(x),\\; f^{-1}(k)$', '$B(x)=k \\to x$, উত্তর $A(x)$', 'JUST 15-16 ($5$)'] },
        { cells: ['$x^n + c$', '$\\sqrt[n]{x - c}$', 'JU A 19-20'] },
        { cells: ['$e^{x-a}$', '$\\ln x + a$', 'DU A 15-16 ($4$)'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 15-16',
        problem: 'যদি $f(x) = \\frac{x+5}{2x+a}$ এবং $f(x) = f^{-1}(x)$ হয়, তবে $a = ?$',
        steps: [
          { label: 'স্ব-বিপরীত শর্ত', content: '$\\frac{ax+b}{cx+d}$ স্ব-বিপরীত হলে $a_{\\text{top}} + d_{\\text{bot}} = 0$' },
          { label: '১-সেকেন্ড উত্তর', content: '$1 + a = 0 \\implies a = -1$' },
        ],
        answer: '$-1$',
      },
      {
        source: 'JUST A 15-16',
        problem: '$f(x^3 - 3) = x - 2$ হলে $f^{-1}(0) = ?$',
        steps: [
          { label: 'ডানপক্ষ = ০ ধরো', content: '$x - 2 = 0 \\implies x = 2$' },
          { label: 'ভেতরের রাশিতে বসাও', content: '$f^{-1}(0) = x^3 - 3 = 2^3 - 3 = 5$' },
        ],
        answer: '$5$',
      },
    ],
    varsityTrap:
      '$f(x)=x^2-7$ হলে $f^{-1}(2)$-এর উত্তর শুধু $3$ নয় — ধনাত্মক ও ঋণাত্মক দুটি প্রাক-প্রতিবিম্ব মিলে $\\{3, -3\\}$!',
  },

  // =========================================================================
  // TYPE 92: এক-এক ও সার্বিক ফাংশন, অন্বয়-লেখচিত্র ও পর্যায়কাল (8 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 92,
    chapterId: 'ch08-functions',
    title: 'এক-এক ও সার্বিক ফাংশন, অন্বয়-লেখচিত্র, ক্রমবর্ধমানতা ও পর্যায়কাল',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'JnU'],
    examTags: ['CU-A 22-23', 'GST A 21-22', 'KhU A 18-19', 'CU A 14-15', 'RU H 13-14'],
    solvingCards: [
      {
        id: 'm08-t92-f1',
        label: 'এক-এক (1-1), সার্বিক (Onto) ও অন্বয় চেনার টেস্ট',
        latex: String.raw`{\footnotesize \begin{gathered} f'(x) > 0 \text{ বা } f'(x) < 0 \;\forall x \;\Rightarrow\; \text{এক-এক} \\ x \text{-এর জোড় ঘাত } (x^2, x^4, |x|) \;\Rightarrow\; f(-1)=f(1) \text{ (এক-এক নয়!)} \\ y^2 = x - c \;\Rightarrow\; y=\pm\sqrt{x-c} \text{ (ফাংশন নয়, অন্বয়!)} \end{gathered}}`,
        note: 'এক $x$-এ দুটি $y$ হলে অন্বয়; $f(-1)=f(1)$ হলে এক-এক নয়!',
      },
      {
        id: 'm08-t92-f2',
        label: 'ত্রিকোণমিতিক ফাংশনের পর্যায়কাল ($T$)',
        latex: String.raw`{\footnotesize \begin{gathered} \sin(ax+b),\;\cos(ax+b) \;\Rightarrow\; T = \frac{2\pi}{|a|} \\ \tan(ax+b),\;\cot(ax+b) \;\Rightarrow\; T = \frac{\pi}{|a|} \end{gathered}}`,
        note: '$+b$ বাদ — শুধু $x$-এর সহগ $|a|$ দিয়ে ভাগ করো!',
      },
      {
        id: 'm08-t92-f3',
        label: 'ক্রমবর্ধমানতা ও অবিচ্ছিন্ন মূলের সংখ্যা',
        latex: String.raw`{\footnotesize \begin{gathered} \text{ক্রমবর্ধমান} \iff f'(x) > 0 \;\;|\;\; \text{ক্রমহ্রাসমান} \iff f'(x) < 0 \\ f(a)\cdot f(b) > 0 \Rightarrow \text{জোড় সংখ্যক মূল} \;\;|\;\; < 0 \Rightarrow \text{বিজোড় সংখ্যক} \end{gathered}}`,
        note: 'একই চিহ্ন ($>0$) $\\Rightarrow$ জোড় মূল; বিপরীত চিহ্ন ($<0$) $\\Rightarrow$ বিজোড় মূল!',
      },
    ],
    speedShortcut:
      '$x$-এর জোড় ঘাত এক-এক নয়; $y$-এর জোড় ঘাত ফাংশন নয় (অন্বয়); $\\sin/\\cos$ পর্যায় $\\frac{2\\pi}{|a|}$, $\\tan$ পর্যায় $\\frac{\\pi}{|a|}$!',
    smartLabel: 'লেখচিত্র ও পর্যায় স্মার্ট',
    mustKnowSummary: [
      '**ফাংশন বনাম অন্বয় (Vertical Line Test):** একটি $x$-এর জন্য $y$-এর **একাধিক মান** এলে (যেমন $x = y^2+3 \\Rightarrow y=\\pm\\sqrt{x-3}$) সেটি ফাংশন নয়, শুধু **অন্বয়**। আর ক্রমজোড়ে প্রথম উপাদান রিপিট না হলেই ফাংশন!',
      '**এক-এক (One-One) চেনার ৩-সেকেন্ড টেস্ট:** $f(-1)=f(1)$ হলেই (যেমন $x^2, x^4+1, |x|$) এক-এক **নয়**। আর $f\'(x) > 0$ সর্বদা হলে (যেমন $2x+\\sin x$-এ $f\'=2+\\cos x \\ge 1 > 0$) তা অবশ্যই **এক-এক**!',
      '**সার্বিক (Onto / সর্বগ্রাহী) চেনার উপায়:** ফাংশনের **রেঞ্জ = কোডোমেন** হলেই সার্বিক। যেমন $f:\\mathbb{R}\\to\\mathbb{R}, f(x)=\\sqrt{x}$-এ রেঞ্জ $[0,\\infty)\\neq\\mathbb{R}$, তাই এক-এক হলেও সার্বিক নয়; কিন্তু $2x+\\sin x$-এর রেঞ্জ $\\mathbb{R}$, তাই এক-এক ও সার্বিক দুটোই!',
      '**পর্যায়কালের সহজ সূত্র:** $\\sin(ax+b), \\cos(ax+b)$-এর পর্যায় $\\frac{2\\pi}{|a|}$ এবং $\\tan(ax+b), \\cot(ax+b)$-এর পর্যায় $\\frac{\\pi}{|a|}$ — ভেতরের $+b$ পুরোপুরি উপেক্ষা করো!',
      '**$f(a)f(b) > 0$ বনাম $< 0$:** $[a,b]$-এ অবিচ্ছিন্ন ফাংশনের দুই প্রান্তে একই চিহ্ন ($f(a)f(b)>0$) হলে লেখচিত্র $x$-অক্ষকে **জোড় সংখ্যক বার** ($0, 2, 4,\\dots$) কাটে; বিপরীত চিহ্ন ($<0$) হলে **বিজোড় সংখ্যক বার** ($1, 3, 5,\\dots$) কাটে।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (এক-এক টেস্ট): আগে $x = 1$ ও $x = -1$ বসিয়ে দেখো মান সমান কি না — সমান হলেই এক-এক নয়; না হলে $f\'(x)$-এর চিহ্ন দেখো।',
      'ধাপ ২ (ক্রমবর্ধমান ব্যবধি): $f\'(x) > 0$ অসমতা সমাধান করো (যেমন $\\frac{x}{x^2+1} \\Rightarrow f\' = \\frac{1-x^2}{(x^2+1)^2} > 0 \\Rightarrow (-1, 1)$)।',
      'ধাপ ৩ (পর্যায়কাল): $x$-এর সহগ $a$ বের করে $2\\pi/|a|$ (সাইন/কস) বা $\\pi/|a|$ (ট্যান/কট) বসাও।',
    ],
    whenAndUnits: [
      '$R = \\{(1,4),(2,5),(3,4)\\}$-এ প্রথম উপাদানগুলো ভিন্ন $\\Rightarrow$ ফাংশন (ডোমেন $A$), কিন্তু $1$ ও $3$ উভয়ের মান $4$ হওয়ায় এক-এক নয় এবং $6$ বাকি থাকায় সার্বিকও নয়!',
      '$\\cos(\\frac{x}{3}+\\frac{\\pi}{4})$-এ $a=\\frac{1}{3} \\Rightarrow T = \\frac{2\\pi}{1/3} = 6\\pi$।',
    ],
    backgroundConcept:
      'উল্লম্ব রেখা পরীক্ষা (Vertical Line) বলে সেটি ফাংশন কি না, আর অনুভূমিক রেখা পরীক্ষা (Horizontal Line / $f\'(x)$ চিহ্ন) বলে সেটি এক-এক কি না।',
    referenceTable: {
      title: 'ফাংশনের ধরন ও পর্যায়কাল কুইক চার্ট',
      headers: ['ফাংশন / শর্ত', 'বৈশিষ্ট্য / মান', 'কারণ (১ লাইনে)'],
      rows: [
        { cells: ['$f(x) = x^4 + 1$', 'এক-এক নয়', '$f(-1) = f(1) = 2$'] },
        { cells: ['$f(x) = 2x + \\sin x$', 'এক-এক ও সার্বিক', '$f\'(x)=2+\\cos x \\ge 1 > 0$, রেঞ্জ $\\mathbb{R}$'] },
        { cells: ['$x = y^2 + 3$', 'অন্বয় (ফাংশন নয়)', '$y = \\pm\\sqrt{x-3}$ (দুটি মান)'] },
        { cells: ['$\\cos\\left(\\frac{x}{3}+\\frac{\\pi}{4}\\right)$', 'পর্যায় $= 6\\pi$', '$T = \\frac{2\\pi}{1/3} = 6\\pi$'] },
        { cells: ['$f(x)=\\frac{x}{x^2+1}$ ক্রমবর্ধমান', '$(-1,\\, 1)$', '$1-x^2 > 0 \\Rightarrow -1<x<1$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU-A 22-23 (Shift-4)',
        problem: 'কোন ব্যবধিতে $f(x) = \\frac{x}{x^2+1}$ ক্রমবর্ধমান?',
        steps: [
          { label: 'অন্তরীকরণ', content: '$f\'(x) = \\frac{(x^2+1)\\cdot 1 - x(2x)}{(x^2+1)^2} = \\frac{1-x^2}{(x^2+1)^2}$' },
          { label: 'শর্ত $f\'(x)>0$', content: '$1 - x^2 > 0 \\Rightarrow x^2 < 1 \\Rightarrow -1 < x < 1$' },
        ],
        answer: '$(-1, 1)$',
      },
      {
        source: 'RU H 13-14',
        problem: '$f:\\mathbb{R}\\to\\mathbb{R}$ কে $f(x)=2x+\\sin x$ দ্বারা সংজ্ঞায়িত করলে ফাংশনটি কেমন?',
        steps: [
          { label: 'এক-এক চেক', content: '$f\'(x) = 2 + \\cos x \\ge 2 - 1 = 1 > 0$ (সর্বদা ক্রমবর্ধমান $\\Rightarrow$ এক-এক)' },
          { label: 'সার্বিক চেক', content: '$x \\to \\pm\\infty$ হলে $f(x) \\to \\pm\\infty \\Rightarrow$ রেঞ্জ $= \\mathbb{R}$ (সার্বিক)' },
        ],
        answer: 'এক-এক এবং সর্বগ্রাহী',
      },
    ],
    varsityTrap:
      '$\\cos(\\frac{x}{3})$-এর পর্যায়ে $2\\pi$-কে $3$ দিয়ে ভাগ করে $\\frac{2\\pi}{3}$ দিয়ো না — সহগ $a=\\frac{1}{3}$ দিয়ে ভাগ করলে $2\\pi\\div\\frac{1}{3} = 6\\pi$ হয়!',
  },

  // =========================================================================
  // TYPE 93: সেট অপারেশন, কার্তেসীয় গুণজ ও সুপ্রিমাম–ইনফিমাম (13 Verified Varsity MCQs)
  // =========================================================================
  {
    id: 93,
    chapterId: 'ch08-functions',
    title: 'সেট অপারেশন, কার্তেসীয় গুণজ ও সুপ্রিমাম–ইনফিমাম ($\\sup / \\inf$)',
    tier: 'medium',
    varsityTags: ['JU', 'CU', 'GST', 'JnU'],
    examTags: ['CU A 23-24', 'GST A 20-21', 'DU A 16-17', 'JU A 14-15', 'CU A 15-16'],
    solvingCards: [
      {
        id: 'm08-t93-f1',
        label: 'সুপ্রিমাম ($\\sup$) ও ইনফিমাম ($\\inf$) শর্টকাট',
        latex: String.raw`{\footnotesize \begin{gathered} (a,\,b) \text{ বা } [a,\,b] \;\implies\; \inf S = a,\quad \sup S = b \\ S = \left\{\tfrac{1}{n} : n\in\mathbb{N}\right\} \;\implies\; \inf S = 0,\quad \sup S = 1 \end{gathered}}`,
        note: 'খোলা ব্যবধি হলেও প্রান্তবিন্দুই $\\inf$ (বৃহত্তম নিম্নসীমা) ও $\\sup$ (লঘিষ্ঠ ঊর্ধ্বসীমা)!',
      },
      {
        id: 'm08-t93-f2',
        label: 'সেট গণনা ও কার্তেসীয় গুণজ',
        latex: String.raw`{\footnotesize \begin{gathered} n(A \cup B) = n(A) + n(B) - n(A \cap B) \\ n(A \times B) = n(A) \times n(B) \;\;|\;\; n(A \times A) = [n(A)]^2 \end{gathered}}`,
        note: 'কার্তেসীয় গুণজের উপাদান সংখ্যা সোজা $n(A)\\times n(B)$!',
      },
      {
        id: 'm08-t93-f3',
        label: 'সেট বিয়োগ, পূরক ও ফাঁকা সেট',
        latex: String.raw`{\footnotesize \begin{gathered} A \setminus B = A \cap B' \;\;|\;\; B - A' = A \cap B \;\;|\;\; U \cap A = A \\ A' \cap C' = (A \cup C)' \;\;|\;\; \text{ফাঁকা সেট} = \phi \neq \{\phi\} \neq \{0\} \end{gathered}}`,
        note: 'ফাঁকা সেট $\\phi$; $\\{\\phi\\}$-এর ভেতর ১টি উপাদান আছে!',
      },
    ],
    speedShortcut:
      'ব্যবধি $(a,b)$-এর $\\inf=a, \\sup=b$; $A\\setminus B = A\\cap B\'$; $B-A\' = A\\cap B$; $n(A\\times B)=n(A)n(B)$!',
    smartLabel: 'সেট ও sup/inf স্মার্ট',
    mustKnowSummary: [
      '**সুপ্রিমাম ($\\sup$) বনাম ইনফিমাম ($\\inf$):** ব্যবধি $(a, b)$ বা $[a, b]$ যাই হোক — ডান প্রান্ত $b$ হলো **সুপ্রিমাম (লঘিষ্ঠ ঊর্ধ্বসীমা)** এবং বাম প্রান্ত $a$ হলো **ইনফিমাম (বৃহত্তম নিম্নসীমা)**। প্রান্তবিন্দু সেটে না থাকলেও চলে!',
      '**$S = \\{\\frac{1}{n} : n\\in\\mathbb{N}\\}$-এর সীমা:** উপাদানগুলো $1, \\frac{1}{2}, \\frac{1}{3}, \\dots \\to 0$। তাই সর্বোচ্চ (সুপ্রিমাম) $= 1$, আর বৃহত্তম নিম্নসীমা (ইনফিমাম) $= 0$!',
      '**সেট বিয়োগের ২টি ক্ল্যাসিক রূপান্তর:** $A \\setminus B = A \\cap B\'$ (অর্থাৎ $A$-তে আছে কিন্তু $B$-তে নেই); আর $B - A\' = B \\cap (A\')\' = A \\cap B$!',
      '**ফাঁকা সেট $\\phi$ বনাম $\\{\\phi\\}$ বনাম $\\{0\\}$ (ভুল কোরো না!):** কোনো উপাদান না থাকলে তা $\\phi$ (বা $\\{\\}$); কিন্তু $\\{\\phi\\}$ ও $\\{0\\}$ হলো ১-উপাদান বিশিষ্ট সেট (ফাঁকা নয়)!',
      '**প্রতিসম অন্তর $(A\\setminus B)\\cup(B\\setminus A)$:** দুই সেটের কমন উপাদানগুলো বাদ দিয়ে বাকি সব উপাদান নিলেই ২ সেকেন্ডে উত্তর!',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (দ্বিঘাত অসমতায় $\\sup/\\inf$): $ax^2+bx+c < 0$-এর দুটি মূল $\\alpha < \\beta$ বের করো $\\Rightarrow$ সমাধান $(\\alpha, \\beta)$, ফলে $\\sup = \\beta$ ও $\\inf = \\alpha$!',
      'ধাপ ২ ($A\'\\cap C\'$): ডি-মরগান রুল দিয়ে আগে $A\\cup C$ করো, তারপর সার্বিক সেট $U$ থেকে বাদ দাও — অর্ধেক সময়ে হবে!',
      'ধাপ ৩ (শর্তযুক্ত সেট): দুটি শর্ত কমা দিয়ে থাকলে (যেমন $x^2=9, 2x=4$) দুটি শর্ত একসাথে পূরণ করে এমন মান না থাকলে সেটটি $\\phi$।',
    ],
    whenAndUnits: [
      'প্রশ্নে “$\\sup S$ এবং $\\inf S$ যথাক্রমে” চাইলে আগে বড় মান ($\\sup$), পরে ছোট মান ($\\inf$) — ক্রম উল্টাবে না!',
      '$B = \\{x : x < 0\\} = (-\\infty, 0)$-এর লঘিষ্ঠ ঊর্ধ্বসীমা ($\\sup B$) $= 0$ ($-1$ নয়, কারণ $-0.5 \\in B$)!',
    ],
    backgroundConcept:
      'সেট অপারেশন ও ব্যবধির সীমা ($\\sup/\\inf$) ডোমেন-রেঞ্জ ও বাস্তব বিশ্লেষণের ভিত্তি তৈরি করে।',
    referenceTable: {
      title: 'সেট ও $\\sup/\\inf$-এর ৫টি রেডিমেড সূত্র',
      headers: ['রাশি / প্রশ্ন', 'তাৎক্ষণিক ফল', 'সতর্কতা'],
      rows: [
        { cells: ['$(x-\\alpha)(x-\\beta)<0\\;(\\alpha<\\beta)$', '$\\sup=\\beta,\\; \\inf=\\alpha$', 'ক্রম দেখে দাগাও'] },
        { cells: ['$B = \\{x: x < 0\\}$', '$\\sup B = 0$', '$-1$ নয়!'] },
        { cells: ['$A \\setminus B$ ও $B - A\'$', '$A\\cap B\'$ ও $A\\cap B$', 'ডাবল পূরক $(A\')\'=A$'] },
        { cells: ['$n(A\\cup B)$', '$n(A)+n(B)-n(A\\cap B)$', 'কমন বিয়োগ করতে ভুলো না'] },
        { cells: ['$n(A\\times B)$', '$n(A)\\cdot n(B)$', '$n(A\\times A)=[n(A)]^2$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 23-24',
        problem: 'যদি $S = \\{x : 5x^2 - 16x + 3 < 0\\}$ হয়, তবে $\\sup S$ এবং $\\inf S$ যথাক্রমে কত?',
        steps: [
          { label: 'উৎপাদক', content: '$(5x - 1)(x - 3) < 0 \\implies \\frac{1}{5} < x < 3$' },
          { label: 'সীমা', content: '$\\sup S = 3$ এবং $\\inf S = \\frac{1}{5}$' },
        ],
        answer: '$3,\\; \\frac{1}{5}$',
      },
      {
        source: 'BUET 11-12, CU A 15-16',
        problem: '$A$ ও $B$ দুটি সেট এবং $A\'$, $A$-এর পূরক সেট হলে $B - A\' = ?$',
        steps: [
          { label: 'সেট বিয়োগ সূত্র', content: '$B - A\' = B \\cap (A\')\'$' },
          { label: 'ডাবল পূরক', content: '$B \\cap A = A \\cap B$' },
        ],
        answer: '$A \\cap B$',
      },
    ],
    varsityTrap:
      '$B = \\{x : x < 0\\}$-এর ঊর্ধ্বসীমা চাইলে $-1$ দাগিও না — $-0.5, -0.01$ সবই $B$-তে আছে, তাই লঘিষ্ঠ ঊর্ধ্বসীমা $0$!',
  },
];
