import type { MathChapterMeta, MathTypeItem } from '../types';

export const CH07_INVERSE_TRIG_META: MathChapterMeta = {
  id: 'ch07-inverse-trig',
  nameBn: 'বিপরীত ত্রিকোণমিতি ও সমীকরণ',
  nameEn: 'Inverse Trig & Equations',
  paperInfo: '২য় পত্র · অধ্যায় ৭',
  examHighlight: '২–৪ প্রশ্ন · ত্রিভুজ, π/2-জোড়া, xy>1 ফাঁদ ও সাধারণ সমাধান কোড',
  typeCount: 6,
  shortDesc:
    '১-সেকেন্ড sec²/csc² ও ত্রিভুজ রূপান্তর, π/2-জোড়া ও মিরর-চেইন কাটাকাটি, tan⁻¹ যোগে xy>1 (π-যোগ) ফাঁদ এবং ত্রিকোণমিতিক সমীকরণের সাধারণ ও ব্যবধি সমাধান হ্যাক',
};

export const CH07_INVERSE_TRIG_TYPES: readonly MathTypeItem[] = [
  // =========================================================================
  // TYPE 49: ডোমেন, রেঞ্জ, মুখ্য মান ও পর্যায়কাল (T) হ্যাক
  // =========================================================================
  {
    id: 49,
    chapterId: 'ch07-inverse-trig',
    title: 'ডোমেন, মুখ্য মানের সীমা, পর্যায়কাল ($T$) ও সর্বনিম্ন মান হ্যাক',
    tier: 'medium',
    varsityTags: ['JU', 'GST', 'CU', 'RU', 'JnU'],
    examTags: ['JU 25-26', 'JU A 24-25', 'JU A 23-24', 'GST A 23-24', 'CU A 16-17'],
    solvingCards: [
      {
        id: 'm07-t49-f1',
        label: 'ডোমেন ও মুখ্য রেঞ্জ কোড',
        latex:
          '\\begin{gathered} \\sin^{-1}x, \\cos^{-1}x:\\; D=[-1,1] \\\\ \\sin^{-1}x \\in [-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}] \\\\ \\cos^{-1}x \\in [0, \\pi] \\\\ \\tan^{-1}x \\in (-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2}) \\end{gathered}',
        note: '$\\sin^{-1}$ নেগেটিভ-পজিটিভ $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$, $\\cos^{-1}$ শুধু $[0,\\pi]$!',
      },
      {
        id: 'm07-t49-f2',
        label: '১-সেকেন্ড মৌলিক পর্যায় ($T$)',
        latex:
          '\\begin{gathered} \\sin,\\cos,\\sec,\\csc(kx) \\Rightarrow \\frac{2\\pi}{|k|} \\\\ \\tan,\\cot(kx) \\Rightarrow \\frac{\\pi}{|k|} \\\\ \\sin^4x+\\cos^4x \\Rightarrow \\frac{\\pi}{2} \\end{gathered}',
        note: 'সামনের গুণক ($4\\tan 4\\theta$-এর $4$) পর্যায় বদলায় না—শুধু কোণের $k$!',
      },
      {
        id: 'm07-t49-f3',
        label: 'সর্বনিম্ন মান ও চতুর্ভাগ কোণ',
        latex:
          '\\begin{gathered} a\\sin k\\theta + b\\cos k\\theta \\\\ \\in [-\\sqrt{a^2+b^2},\\; +\\sqrt{a^2+b^2}] \\\\ \\tan\\{\\tfrac{n\\pi}{2}+(-1)^n\\tfrac{\\pi}{4}\\} = 1 \\end{gathered}',
        note: '$\\theta$ না $2\\theta$ তা মুখ্য নয়—সর্বনিম্ন মান সরাসরি $-\\sqrt{a^2+b^2}$!',
      },
    ],
    speedShortcut:
      '$\\sin^{-1}x\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$, $\\cos^{-1}x\\in[0,\\pi]$; $\\tan(kx)$-এর পর্যায় $\\frac{\\pi}{|k|}$; আর $a\\sin+b\\cos$-এর সর্বনিম্ন $-\\sqrt{a^2+b^2}$!',
    smartLabel: 'ডোমেন, রেঞ্জ ও পর্যায় স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (মুখ্য মানের সীমা): $\\sin^{-1}, \\tan^{-1}, \\csc^{-1}$ থাকে ডান অর্ধে $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ (খোলা/বন্ধ খেয়াল রাখো); আর $\\cos^{-1}, \\cot^{-1}, \\sec^{-1}$ থাকে উপরের অর্ধে $[0, \\pi]$!',
      'ধাপ ২ (মৌলিক পর্যায় ১ সেকেন্ডে): $\\sin, \\cos, \\sec, \\csc$-এ $\\frac{2\\pi}{|k|}$ এবং $\\tan, \\cot$-এ $\\frac{\\pi}{|k|}$। জোড় ঘাত থাকলে ($\\sin^2 x, |\\sin x|$) পর্যায় $\\pi$, আর $\\sin^4 x+\\cos^4 x = 1-\\frac{1}{2}\\sin^2 2x$-এর পর্যায় $\\frac{\\pi}{2}$!',
      'ধাপ ৩ (সর্বনিম্ন/সর্বোচ্চ মান): $a\\sin(k\\theta)+b\\cos(k\\theta)$-এর মান কোণের গুণিতক $k$-এর উপর নির্ভর করে না—সর্বনিম্ন $-\\sqrt{a^2+b^2}$, সর্বোচ্চ $+\\sqrt{a^2+b^2}$!',
      'ধাপ ৪ ($n$-যুক্ত রাশির মান): $\\tan\\{\\frac{n\\pi}{2}+(-1)^n\\frac{\\pi}{4}\\}$-এর মতো প্রশ্নে $n=0, 1$ বসিয়েই ১ সেকেন্ডে ধ্রুবক উত্তর বের করো!',
    ],
    whenAndUnits: [
      'বন্ধ ব্যবধি $[\\cdot]$ বনাম খোলা ব্যবধি $(\\cdot)$ ফাঁদ: $\\sin^{-1}x$-এর রেঞ্জ $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$ (বন্ধ), কিন্তু $\\tan^{-1}x$-এর রেঞ্জ $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ (খোলা)!',
      'চতুর্ভাগ শর্ত দিলে (যেমন $\\sec\\theta=-2,\\; \\frac{\\pi}{2}<\\theta<\\pi$) দ্বিতীয় চতুর্ভাগে $\\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$ নেবে!',
      'সামনের সহগ $A$ (যেমন $4\\tan 4\\theta$) কেবল বিস্তার বদলায়, পর্যায়কাল নয়।',
    ],
    backgroundConcept:
      'ত্রিকোণমিতিক ফাংশনকে এক-এক (invertible) করার জন্যই মুখ্য শাখা সীমাবদ্ধ করা হয় এবং কোণের সহগ $k$ দ্বারা আনুভূমিক স্কেলিং হওয়ায় পর্যায় $|k|$ দিয়ে ভাগ হয়।',
    referenceTable: {
      title: 'ডোমেন, মুখ্য রেঞ্জ ও মৌলিক পর্যায় মাস্টার টেবিল',
      headers: ['ফাংশন', 'ডোমেন / শর্ত', 'মুখ্য রেঞ্জ / পর্যায়'],
      rows: [
        { cells: ['$\\sin^{-1}x$', '$[-1, 1]$', '$[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$'] },
        { cells: ['$\\cos^{-1}x$', '$[-1, 1]$', '$[0, \\pi]$'] },
        { cells: ['$\\tan^{-1}x$', '$(-\\infty, \\infty)$', '$(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$'] },
        { cells: ['$\\sin(kx),\\;\\cos(kx),\\;\\sec(kx)$', 'সকল বাস্তব (বৈধ বিন্দু)', 'পর্যায় $= \\frac{2\\pi}{|k|}$'] },
        { cells: ['$\\tan(kx),\\;\\cot(kx)$', 'সকল বাস্তব (বৈধ বিন্দু)', 'পর্যায় $= \\frac{\\pi}{|k|}$'] },
        { cells: ['$\\sin^4 x + \\cos^4 x$', 'সকল বাস্তব', 'পর্যায় $= \\frac{\\pi}{2}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 23-24',
        problem: '$\\sin^4 x + \\cos^4 x$ ফাংশনটির মৌলিক পর্যায় কত?',
        steps: [
          { label: 'অভেদ রূপান্তর', content: '$(\\sin^2x+\\cos^2x)^2 - 2\\sin^2x\\cos^2x = 1 - \\frac{1}{2}\\sin^2 2x$' },
          { label: 'জোড় ঘাত পর্যায়', content: '$\\sin^2(kx)$-এর পর্যায় $\\frac{\\pi}{|k|} = \\frac{\\pi}{2}$' },
        ],
        answer: '$\\frac{\\pi}{2}$',
      },
      {
        source: 'JU A 24-25',
        problem: '$\\sin 2\\theta - \\cos 2\\theta$-এর সর্বনিম্ন মান কত?',
        steps: [
          { label: '$-\\sqrt{a^2+b^2}$ হ্যাক', content: '$a=1,\\; b=-1 \\Rightarrow -\\sqrt{1^2+(-1)^2} = -\\sqrt{2}$' },
        ],
        answer: '$-\\sqrt{2}$',
      },
    ],
    varsityTrap:
      '$\\sin^{-1}x$-এর ডোমেন $[-1, 1]$ আর মুখ্য রেঞ্জ $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$—তাড়াহুড়োয় ডোমেন চাইলে রেঞ্জ অথবা বন্ধ $[\\cdot]$-এর বদলে খোলা $(\\cdot)$ দাগিয়ো না!',
  },

  // =========================================================================
  // TYPE 50: সমকোণী ত্রিভুজ ও sec²/csc² ১-সেকেন্ড মান নির্ণয়
  // =========================================================================
  {
    id: 50,
    chapterId: 'ch07-inverse-trig',
    title: 'সমকোণী ত্রিভুজ, $\\sec^2/\\csc^2$ ও $\\cos 2\\theta$ ১-সেকেন্ড মান নির্ণয়',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'GST', 'JnU', 'CU'],
    examTags: ['DU A 25-26', 'RU C 25-26', 'JnU A 25-26', 'GST A 24-25', 'DU A 24-25'],
    solvingCards: [
      {
        id: 'm07-t50-f1',
        label: '১-সেকেন্ড $\\sec^2/\\csc^2$ হ্যাক',
        latex:
          '\\begin{gathered} \\sec^2(\\tan^{-1}a) = 1 + a^2 \\\\ \\csc^2(\\cot^{-1}b) = 1 + b^2 \\\\ \\tan^2(\\sec^{-1}c) = c^2 - 1 \\end{gathered}',
        note: 'ত্রিভুজ না এঁকেই সরাসরি $1+a^2$, $1+b^2$ ও $c^2-1$ বসাও!',
      },
      {
        id: 'm07-t50-f2',
        label: 'ত্রিভুজ ও $\\cos 2\\theta$ শর্টকাট',
        latex:
          '\\begin{gathered} \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta} = \\cos 2\\theta \\\\ = 1 - 2\\sin^2\\theta = 2\\cos^2\\theta - 1 \\\\ (3,4,5),\\; (5,12,13),\\; (1,2,\\sqrt{5}) \\end{gathered}',
        note: '$\\theta=\\sin^{-1}(\\frac{3}{5})$ দিলে $\\tan\\theta$ ছাড়াই $1-2(\\frac{3}{5})^2=\\frac{7}{25}$!',
      },
      {
        id: 'm07-t50-f3',
        label: 'ব্যস্ত, স্কয়ার ও ত্রিগুণ রূপ',
        latex:
          '\\begin{gathered} \\cot(\\tan^{-1}\\tfrac{a}{b}) = \\tfrac{b}{a} \\\\ \\cos^2(\\sin^{-1}x) = 1 - x^2 \\\\ \\sin(3\\sin^{-1}x) = 3x - 4x^3 \\end{gathered}',
        note: 'ভেতরে $\\sin^{-1}x=\\theta$ ধরলে $\\sin 3\\theta = 3x-4x^3$!',
      },
    ],
    speedShortcut:
      '$\\sec^2(\\tan^{-1}a)=1+a^2$, $\\csc^2(\\cot^{-1}b)=1+b^2$, $\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}=1-2\\sin^2\\theta$, আর $\\cos^2(\\sin^{-1}x)=1-x^2$!',
    smartLabel: 'ত্রিভুজ ও sec²/csc² স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ ($\\sec^2, \\csc^2$ ১ সেকেন্ডে): $\\sec^2(\\tan^{-1}2)+\\csc^2(\\cot^{-1}3) = (1+2^2)+(1+3^2) = 5+10 = 15$! আর $\\sec^2(\\tan^{-1}5)+\\tan^2(\\sec^{-1}2) = (1+25)+(4-1) = 29$!',
      'ধাপ ২ ($\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$ হ্যাক): এটা আসলে $\\cos 2\\theta$! তাই $\\theta=\\sin^{-1}(\\frac{3}{5})$ হলে $1-2(\\frac{9}{25})=\\frac{7}{25}$, আর $\\theta=\\cos^{-1}(\\frac{4}{5})$ হলে $2(\\frac{16}{25})-1=\\frac{7}{25}$!',
      'ধাপ ৩ (উল্টে-দাও হ্যাক): $\\cot(\\tan^{-1}\\frac{a}{b}) = \\frac{b}{a}$ এবং $\\tan(\\cot^{-1}\\frac{a}{b}) = \\frac{b}{a}$—তাই দুটির যোগফল সরাসরি $\\frac{2b}{a}$!',
      'ধাপ ৪ (সমীকরণে ত্রিভুজ): $\\sec^{-1}x = \\csc^{-1}y = \\theta \\Rightarrow \\cos\\theta=\\frac{1}{x},\\; \\sin\\theta=\\frac{1}{y} \\Rightarrow \\frac{1}{x^2}+\\frac{1}{y^2}=1$!',
    ],
    whenAndUnits: [
      'বিখ্যাত পিথাগোরাস ত্রিয়ী মুখস্থ রাখো: $(3,4,5)$, $(5,12,13)$, $(1,2,\\sqrt{5})$, $(1,2\\sqrt{2},3)$—ত্রিভুজ ছাড়াই ২ সেকেন্ডে বাহু মিলবে!',
      '$\\tan(\\sin^{-1}\\sqrt{1-x^2}) = \\frac{\\sqrt{1-x^2}}{|x|}$: বর্গ করে সমাধান করলে **$\\pm$** দুটো চিহ্নই আসে—শুধু প্লাস দাগিয়ো না!',
      '$\\csc^2(\\tan^{-1}a) = 1 + \\cot^2(\\tan^{-1}a) = 1 + \\frac{1}{a^2}$—উল্টানো ভুলো না!',
    ],
    backgroundConcept:
      'যেকোনো বিপরীত ত্রিকোণমিতিক রাশিকে $\\theta$ ধরলে একটি সমকোণী ত্রিভুজের তিন বাহু নির্দিষ্ট হয়, যার থেকে পিথাগোরাস অভেদ $\\sec^2=1+\\tan^2$ ও $\\cos 2\\theta$ সরাসরি প্রযোজ্য।',
    solvedExamples: [
      {
        source: 'DU A 25-26',
        problem: '$\\theta = \\sin^{-1}\\left(\\frac{3}{5}\\right)$ হলে $\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta} = ?$',
        steps: [
          { label: '$\\cos 2\\theta$ হ্যাক', content: '$\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta} = \\cos 2\\theta = 1 - 2\\sin^2\\theta$' },
          { label: 'মান বসানো', content: '$1 - 2\\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{18}{25} = \\frac{7}{25}$' },
        ],
        answer: '$\\frac{7}{25}$',
      },
      {
        source: 'DU A 21-22',
        problem: '$\\csc^2\\left(\\tan^{-1}\\frac{1}{2}\\right) - 3\\sec^2\\left(\\cot^{-1}\\sqrt{3}\\right) = ?$',
        steps: [
          { label: 'উল্টে-বর্গ হ্যাক', content: '$\\csc^2(\\cot^{-1}2) - 3\\sec^2(\\tan^{-1}\\tfrac{1}{\\sqrt{3}}) = (1+4) - 3(1+\\tfrac{1}{3}) = 5-4 = 1$' },
        ],
        answer: '$1$',
      },
    ],
    varsityTrap:
      '$\\csc^2(\\tan^{-1}\\frac{1}{2})$ দেখে ভুলেও $1+(\\frac{1}{2})^2$ বসিয়ো না—আগে $\\tan^{-1}\\frac{1}{2} = \\cot^{-1}2$ উল্টে তারপর $1+2^2=5$ নাও!',
  },

  // =========================================================================
  // TYPE 51: π/2-জোড়া, মিরর-চেইন কাটাকাটি ও x²+y²=1 হ্যাক
  // =========================================================================
  {
    id: 51,
    chapterId: 'ch07-inverse-trig',
    title: '$\\frac{\\pi}{2}$-জোড়া, মিরর-চেইন কাটাকাটি ও $x^2+y^2=1$ তাৎক্ষণিক হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'GST', 'JnU', 'RU', 'CU'],
    examTags: ['GST A 25-26', 'JU 25-26', 'BUP 25-26', 'JnU A 24-25', 'RU C 23-24'],
    solvingCards: [
      {
        id: 'm07-t51-f1',
        label: '$\\frac{\\pi}{2}$-জোড়া ও কো-রেশিও',
        latex:
          '\\begin{gathered} \\sin^{-1}x + \\cos^{-1}x = \\tfrac{\\pi}{2} \\\\ \\tan^{-1}x + \\cot^{-1}x = \\tfrac{\\pi}{2} \\\\ \\sin(\\tfrac{\\pi}{2}-\\cos^{-1}x) = x \\\\ \\cos(\\tfrac{\\pi}{2}+\\cos^{-1}x) = -\\sqrt{1-x^2} \\end{gathered}',
        note: 'একই $x$-এর $\\sin^{-1}+\\cos^{-1}$ দেখলেই ১ সেকেন্ডে $\\frac{\\pi}{2}$!',
      },
      {
        id: 'm07-t51-f2',
        label: '$x^2+y^2=1$ তাৎক্ষণিক শর্ত',
        latex:
          '\\begin{gathered} \\sin^{-1}x + \\sin^{-1}y = \\tfrac{\\pi}{2} \\\\ \\text{বা } \\cos^{-1}x + \\cos^{-1}y = \\tfrac{\\pi}{2} \\\\ \\iff x^2 + y^2 = 1 \\\\ x\\sqrt{1-y^2}+y\\sqrt{1-x^2} = 1 \\end{gathered}',
        note: 'যোগফল $\\frac{\\pi}{2}$ হলেই $x^2+y^2=1$ এবং সাইন-যোগ রাশি $= 1$!',
      },
      {
        id: 'm07-t51-f3',
        label: 'মিরর-চেইন কাটাকাটি ($= x$)',
        latex:
          '\\begin{gathered} \\cos\\tan^{-1}\\cot\\sin^{-1}x = x \\\\ \\sin\\cot^{-1}\\tan\\cos^{-1}x = x \\\\ \\sin^{-1}\\cos\\tan^{-1}\\cot x = x \\end{gathered}',
        note: 'বাইরের-ভেতরের জোড়া মিরর ($\\cos\\leftrightarrow\\sin, \\tan\\leftrightarrow\\cot$) হলেই উত্তর $x$!',
      },
    ],
    speedShortcut:
      'একই $x$-এ $\\sin^{-1}+\\cos^{-1}=\\frac{\\pi}{2}$; $\\sin^{-1}x+\\sin^{-1}y=\\frac{\\pi}{2} \\Rightarrow x^2+y^2=1$; মিরর-চেইনে সব কেটে সরাসরি $x$!',
    smartLabel: 'π/2-জোড়া ও মিরর-চেইন স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (মিরর-চেইন ১ সেকেন্ডে): ৪ স্তরের রাশিতে মাঝের দুটো যদি $\\tan^{-1}\\cot$ বা $\\cot^{-1}\\tan$ হয়, তাহলে $\\frac{\\pi}{2}-\\theta$ ঢুকে বাইরের ফাংশনকে কো-ফাংশনে বদলে ভেতরের ইনভার্স কেটে সরাসরি **$x$** দেয়!',
      'ধাপ ২ ($\\sin^{-1}x+\\sin^{-1}y=\\frac{2\\pi}{3}$ ও $\\cos^{-1}x-\\cos^{-1}y=\\frac{\\pi}{3}$): দ্বিতীয়টিকে $\\frac{\\pi}{2}$ দিয়ে পাল্টালেই $\\sin^{-1}y-\\sin^{-1}x=\\frac{\\pi}{3}$! যোগ করে সরাসরি $\\sin^{-1}y=\\frac{\\pi}{2}\\Rightarrow y=1,\\; x=\\frac{1}{2}$!',
      'ধাপ ৩ (২-গুণ বিভাজন): $\\sin(\\sin^{-1}x+2\\cos^{-1}x) = \\sin(\\frac{\\pi}{2}+\\cos^{-1}x) = \\cos(\\cos^{-1}x) = x$!',
      'ধাপ ৪ (ঋণাত্মক কোণ): $\\sin^{-1}(-x) = -\\sin^{-1}x$, $\\tan^{-1}(-x)=-\\tan^{-1}x$, কিন্তু $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$!',
    ],
    whenAndUnits: [
      'মিরর-চেইন ফাঁদ (BUP 25-26): $\\tan\\cos^{-1}\\cot\\sin^{-1}x \\neq x$! মিরর হওয়ার জন্য বাইরে-ভেতরে $(\\sin,\\cos)$ এবং মাঝে $(\\tan,\\cot)$ জোড়া থাকতেই হবে!',
      '$\\sin^{-1}(-\\cos x) + \\sin^{-1}(\\cos 3x) = -(\\frac{\\pi}{2}-x) + (\\frac{\\pi}{2}-3x) = -2x$—৩ সেকেন্ডেই $\\frac{\\pi}{2}$ কেটে যায়!',
      'সমান্তরাল কোণ বসাও: $3\\sin^{-1}x = 2\\sin^{-1}y$-এ $x=\\frac{\\sqrt{3}}{2}$ মানে সরাসরি $60^\\circ \\Rightarrow 3(60^\\circ)=180^\\circ \\Rightarrow \\sin^{-1}y=90^\\circ \\Rightarrow y=1$!',
    ],
    backgroundConcept:
      'পূরক কোণের অভেদ $\\sin(\\frac{\\pi}{2}-\\theta)=\\cos\\theta$ এবং $\\tan(\\frac{\\pi}{2}-\\theta)=\\cot\\theta$ একাধিক স্তরে প্রয়োগ হলে $\\frac{\\pi}{2}$ পরস্পর কেটে সরল রূপ দেয়।',
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: '$\\sin^{-1}x+\\sin^{-1}y=\\frac{2\\pi}{3}$ এবং $\\cos^{-1}x-\\cos^{-1}y=\\frac{\\pi}{3}$ হলে $x^2+y^2=?$',
        steps: [
          { label: '$\\frac{\\pi}{2}$-রূপান্তর', content: '$\\cos^{-1}x-\\cos^{-1}y=\\frac{\\pi}{3} \\Rightarrow \\sin^{-1}y-\\sin^{-1}x=\\frac{\\pi}{3}$' },
          { label: 'যোগ করে $x, y$', content: '$2\\sin^{-1}y=\\pi \\Rightarrow y=1,\\; \\sin^{-1}x=\\frac{\\pi}{6} \\Rightarrow x=\\frac{1}{2} \\therefore x^2+y^2=\\frac{5}{4}$' },
        ],
        answer: '$\\frac{5}{4}$',
      },
      {
        source: 'RU C 23-24',
        problem: '$\\sin^{-1}(-\\cos x) + \\sin^{-1}(\\cos 3x) = ?$',
        steps: [
          { label: '$\\frac{\\pi}{2}$-বিয়োগ হ্যাক', content: '$-\\sin^{-1}(\\sin(\\frac{\\pi}{2}-x)) + \\sin^{-1}(\\sin(\\frac{\\pi}{2}-3x)) = -\\frac{\\pi}{2}+x+\\frac{\\pi}{2}-3x = -2x$' },
        ],
        answer: '$-2x$',
      },
    ],
    varsityTrap:
      '$\\cos(\\frac{\\pi}{2}+\\cos^{-1}x)$-এ দ্বিতীয় চতুর্ভাগে $\\cos$ ঋণাত্মক, তাই উত্তর $-\\sqrt{1-x^2}$—চিহ্ন ভুলে $+\\sqrt{1-x^2}$ বা $-x$ দাগিয়ো না!',
  },

  // =========================================================================
  // TYPE 52: tan⁻¹x + tan⁻¹y যোগ-বিয়োগ ও xy>1 (π-যোগ) ফাঁদ
  // =========================================================================
  {
    id: 52,
    chapterId: 'ch07-inverse-trig',
    title: '$\\tan^{-1}x+\\tan^{-1}y$ যোগ-বিয়োগ, গোল্ডেন $\\frac{\\pi}{4}$ ও $xy>1$ ($\\pi$-যোগ) ফাঁদ',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'JU A 24-25', 'RU C 24-25', 'DU A 23-24', 'CU A 23-24'],
    solvingCards: [
      {
        id: 'm07-t52-f1',
        label: '$\\tan^{-1}x+\\tan^{-1}y$ ও $xy>1$ ফাঁদ',
        latex:
          '\\begin{gathered} xy < 1:\\; \\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right) \\\\ x,y>0,\\; xy>1: \\\\ \\pi + \\tan^{-1}\\!\\left(\\frac{x+y}{1-xy}\\right) \\end{gathered}',
        note: '$xy>1$ হলেই হর নেগেটিভ—সামনে অবশ্যই $\\pi$ যোগ করবে!',
      },
      {
        id: 'm07-t52-f2',
        label: 'গোল্ডেন $\\frac{\\pi}{4}$ ও $\\pi$ মান (মুখস্থ!)',
        latex:
          '\\begin{gathered} \\tan^{-1}\\tfrac{1}{2}+\\tan^{-1}\\tfrac{1}{3} = \\tfrac{\\pi}{4} \\\\ 2\\tan^{-1}\\tfrac{1}{3}+\\tan^{-1}\\tfrac{1}{7} = \\tfrac{\\pi}{4} \\\\ \\tan^{-1}1+\\tan^{-1}2+\\tan^{-1}3 = \\pi \\end{gathered}',
        note: 'এই ৩টি ভার্সিটির সবচেয়ে কমন মান—দেখলেই ১ সেকেন্ডে দাগাও!',
      },
      {
        id: 'm07-t52-f3',
        label: '$2\\tan^{-1}x$ ত্রয়ী রূপান্তর',
        latex:
          '\\begin{gathered} 2\\tan^{-1}x = \\sin^{-1}\\frac{2x}{1+x^2} \\\\ = \\cos^{-1}\\frac{1-x^2}{1+x^2} = \\tan^{-1}\\frac{2x}{1-x^2} \\end{gathered}',
        note: 'তিনটি রূপই $2\\tan^{-1}x$—দেখলেই $2$ কেটে এক লাইনে সমাধান!',
      },
    ],
    speedShortcut:
      '$\\tan^{-1}\\frac{1}{2}+\\tan^{-1}\\frac{1}{3}=\\frac{\\pi}{4}$, $\\tan^{-1}2+\\tan^{-1}3=\\frac{3\\pi}{4}$ ($xy>1$-এ $\\pi$ যোগ!), আর সব $\\sin^{-1}/\\cos^{-1}$ যোগে $\\tan^{-1}$ বানাও!',
    smartLabel: 'tan⁻¹ যোগ-বিয়োগ স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (সব অনুপাতকে $\\tan^{-1}$ বানাও): $\\sin^{-1}(\\frac{4}{5})+\\cos^{-1}(\\frac{2}{\\sqrt{5}}) = \\tan^{-1}(\\frac{4}{3})+\\tan^{-1}(\\frac{1}{2}) = \\tan^{-1}(\\frac{11/6}{1/3}) = \\tan^{-1}(\\frac{11}{2})$!',
      'ধাপ ২ (ভয়ংকর $xy>1$ চেক): যেমন $\\tan^{-1}2 + \\tan^{-1}3$-এ $xy=6>1$, তাই $\\pi + \\tan^{-1}(\\frac{5}{-5}) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$! এর সাথে $\\tan^{-1}1$ যোগ হলে $\\frac{\\pi}{4}+\\frac{3\\pi}{4} = \\pi$!',
      'ধাপ ৩ (পূরক হ্যাক): $\\tan^{-1}(\\frac{2}{3}) + \\cos^{-1}(\\frac{2}{\\sqrt{13}}) = \\tan^{-1}(\\frac{2}{3}) + \\tan^{-1}(\\frac{3}{2})$—দুটির গুণফল $1$ মানেই উত্তর সরাসরি $\\frac{\\pi}{2}$!',
      'ধাপ ৪ ($2\\tan^{-1}x$ শর্টকাট): $\\tan^{-1}\\frac{2x}{1-x^2}=\\sin^{-1}\\frac{2a}{1+a^2}+\\cos^{-1}\\frac{1-b^2}{1+b^2} \\Rightarrow 2\\tan^{-1}x = 2\\tan^{-1}a+2\\tan^{-1}b \\Rightarrow x = \\frac{a+b}{1-ab}$!',
    ],
    whenAndUnits: [
      '$xy = 1$ (যেমন $\\tan^{-1}\\frac{2}{3}+\\tan^{-1}\\frac{3}{2}$ বা $\\tan^{-1}2+\\tan^{-1}x=\\frac{\\pi}{2}$): হর $1-xy=0 \\Rightarrow$ সরাসরি $xy = 1$ বসিয়েই $x = \\frac{1}{2}$!',
      'ত্রিভুজে $A=\\tan^{-1}2,\\; B=\\tan^{-1}3$ হলে $A+B=\\frac{3\\pi}{4} \\Rightarrow C = \\pi - \\frac{3\\pi}{4} = \\frac{\\pi}{4}$!',
      '$\\cot^{-1}3 + \\csc^{-1}\\sqrt{5} = \\tan^{-1}\\frac{1}{3} + \\tan^{-1}\\frac{1}{2} = \\frac{\\pi}{4}$—চোখের পলকে চেনো!',
    ],
    backgroundConcept:
      '$x, y > 0$ হলে $\\tan^{-1}x, \\tan^{-1}y \\in (0, \\frac{\\pi}{2})$, কিন্তু $xy > 1$ হলে যোগফল দ্বিতীয় চতুর্ভাগে ($(\\frac{\\pi}{2}, \\pi)$) পড়ে বলে মুখ্য মানের সাথে $\\pi$ যোগ করতে হয়।',
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: '$\\tan^{-1}6 + \\tan^{-1}\\left(\\frac{7}{5}\\right)$-এর মান কত?',
        steps: [
          { label: '$xy > 1$ চেক', content: '$6\\times\\frac{7}{5} = \\frac{42}{5} > 1 \\Rightarrow \\pi + \\tan^{-1}\\frac{6+7/5}{1-42/5}$' },
          { label: 'সরলীকরণ', content: '$\\pi + \\tan^{-1}\\left(\\frac{37/5}{-37/5}\\right) = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$' },
        ],
        answer: '$\\frac{3\\pi}{4}$',
      },
      {
        source: 'DU A 23-24',
        problem: '$2\\tan^{-1}\\left(\\frac{1}{3}\\right) + \\tan^{-1}\\left(\\frac{1}{7}\\right) = ?$',
        steps: [
          { label: '$2\\tan^{-1}x$ রূপান্তর', content: '$2\\tan^{-1}\\frac{1}{3} = \\tan^{-1}\\frac{2/3}{8/9} = \\tan^{-1}\\frac{3}{4}$' },
          { label: 'যোগফল', content: '$\\tan^{-1}\\frac{3/4+1/7}{1-3/28} = \\tan^{-1}\\frac{25}{25} = \\frac{\\pi}{4}$' },
        ],
        answer: '$\\frac{\\pi}{4}$',
      },
    ],
    varsityTrap:
      '$\\tan^{-1}2 + \\tan^{-1}3$-এ $xy=6>1$ না দেখে ভুলে $\\tan^{-1}(-1)=-\\frac{\\pi}{4}$ দাগিয়ো না—দুটি ধনাত্মক কোণের যোগফল ঋণাত্মক হতে পারে না, উত্তর $\\frac{3\\pi}{4}$!',
  },

  // =========================================================================
  // TYPE 53: ত্রিকোণমিতিক সমীকরণ ১ — সাধারণ সমাধান ও শূন্য/±1 কোড-লাইন
  // =========================================================================
  {
    id: 53,
    chapterId: 'ch07-inverse-trig',
    title: 'ত্রিকোণমিতিক সমীকরণ ১: সাধারণ সমাধান ও শূন্য/$\\pm 1$ কোড-লাইন',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'JnU', 'GST', 'CU'],
    examTags: ['JU 25-26', 'RU C 25-26', 'JnU A 25-26', 'BUP 25-26', 'DU A 18-19'],
    solvingCards: [
      {
        id: 'm07-t53-f1',
        label: 'শূন্য ও $\\pm 1$ কোড-লাইন',
        latex:
          '\\begin{gathered} \\sin,\\tan\\theta=0 \\Rightarrow n\\pi \\\\ \\cos\\theta=0 \\Rightarrow (2n+1)\\tfrac{\\pi}{2} \\\\ {\\small \\cos\\theta=1\\Rightarrow 2n\\pi,\\;-1\\Rightarrow(2n+1)\\pi} \\\\ \\sin\\theta=\\pm 1 \\Rightarrow (4n\\pm 1)\\tfrac{\\pi}{2} \\end{gathered}',
        note: 'এই ৫টি শূন্য/$\\pm 1$ মান সরাসরি ভার্সিটি MCQ-তে আসে!',
      },
      {
        id: 'm07-t53-f2',
        label: 'তিন সাধারণ সমাধান সূত্র',
        latex:
          '\\begin{gathered} \\sin\\theta=\\sin\\alpha \\Rightarrow n\\pi+(-1)^n\\alpha \\\\ \\cos\\theta=\\cos\\alpha \\Rightarrow 2n\\pi \\pm \\alpha \\\\ \\tan\\theta=\\tan\\alpha \\Rightarrow n\\pi + \\alpha \\end{gathered}',
        note: '$\\sin$-এ $(-1)^n$, $\\cos$-এ $2n\\pi\\pm\\alpha$, আর $\\tan$-এ $n\\pi+\\alpha$!',
      },
      {
        id: 'm07-t53-f3',
        label: '৫-সেকেন্ড রূপান্তর হ্যাক',
        latex:
          '\\begin{gathered} \\cot x - \\tan x = 2\\cot 2x \\\\ {\\small \\cot A\\cot B=1 \\Rightarrow \\cos(A{+}B)=0} \\\\ {\\small \\tan A+\\tan B=0 \\Rightarrow \\sin(A{+}B)=0} \\end{gathered}',
        note: '$\\cot\\theta\\cot 3\\theta=1 \\Rightarrow \\cos 4\\theta=0 \\Rightarrow (2n+1)\\frac{\\pi}{8}$!',
      },
    ],
    speedShortcut:
      '$\\cos=0\\to(2n+1)\\frac{\\pi}{2}$, $\\sin=1\\to(4n+1)\\frac{\\pi}{2}$; $\\cot A\\cot B=1\\Rightarrow\\cos(A+B)=0$; আর অপশনে $n=0,1$ বসিয়ে ভেরিফাই করো!',
    smartLabel: 'সাধারণ সমাধান স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (শূন্য/$\\pm 1$ কোড): $\\sin\\theta=0$ বা $\\tan\\theta=0 \\Rightarrow n\\pi$; $\\cos\\theta=0 \\Rightarrow (2n+1)\\frac{\\pi}{2} = n\\pi+\\frac{\\pi}{2}$; $\\cos\\theta=1 \\Rightarrow 2n\\pi$; $\\cos\\theta=-1 \\Rightarrow (2n+1)\\pi$; $\\sin\\theta=1 \\Rightarrow (4n+1)\\frac{\\pi}{2}$!',
      'ধাপ ২ ($\\cot x - \\tan x = 2$ হ্যাক): $\\cot x - \\tan x = 2\\cot 2x = 2 \\Rightarrow \\tan 2x = 1 \\Rightarrow 2x = n\\pi+\\frac{\\pi}{4} \\Rightarrow x = (4n+1)\\frac{\\pi}{8}$!',
      'ধাপ ৩ ($\\tan A + \\tan B + k\\tan A\\tan B = k$): সোজা $\\tan(A+B) = k$! যেমন $\\tan\\theta+\\tan 2\\theta+\\sqrt{3}\\tan\\theta\\tan 2\\theta=\\sqrt{3} \\Rightarrow \\tan 3\\theta = \\sqrt{3} \\Rightarrow \\theta = \\frac{n\\pi}{3}+\\frac{\\pi}{9}$!',
      'ধাপ ৪ ($n=0$ অপশন-টেস্ট): $\\tan\\theta+1=0$-এর সমাধান $(4n-1)\\frac{\\pi}{4}$-এ $n=0$ বসালে $-\\frac{\\pi}{4}$ যা $\\tan(-\\frac{\\pi}{4})=-1$ স্যাটিসফাই করে—ভুল অপশন ১ সেকেন্ডে কাটা!',
    ],
    whenAndUnits: [
      'অসম্ভব মান বাদ দাও: $\\sin 2\\theta+3\\sin\\theta=0 \\Rightarrow \\sin\\theta(2\\cos\\theta+3)=0$, এখানে $\\cos\\theta=-\\frac{3}{2}$ অসম্ভব (কারণ $|\\cos\\theta|\\le 1$), তাই শুধু $\\theta=n\\pi$!',
      '$2(\\sec x+\\cos x)=5$: $\\cos x + \\frac{1}{\\cos x} = \\frac{5}{2} = 2 + \\frac{1}{2} \\Rightarrow \\cos x = \\frac{1}{2}$ (কারণ $2$ অসম্ভব) $\\Rightarrow x=2n\\pi\\pm\\frac{\\pi}{3}$!',
      '$\\sqrt{2}\\sec x+\\tan x=1$: $\\cos x$ গুণ করে $\\cos x-\\sin x=\\sqrt{2} \\Rightarrow \\cos(x+\\frac{\\pi}{4})=1 \\Rightarrow x=2n\\pi-\\frac{\\pi}{4}$!',
    ],
    backgroundConcept:
      'ত্রিকোণমিতিক ফাংশনের পর্যাবৃত্ততা ($2\\pi$ বা $\\pi$) ও প্রতিসাম্যের কারণে প্রতিটি সমীকরণের অসীম সংখ্যক মূল একটি $n\\in\\mathbb{Z}$ সাধারণ সূত্রে প্রকাশ পায়।',
    referenceTable: {
      title: 'সাধারণ সমাধান মাস্টার টেবিল ($n \\in \\mathbb{Z}$)',
      headers: ['সমীকরণ', 'সাধারণ সমাধান $\\theta$', 'দ্রুত চেক ($n=0$)'],
      rows: [
        { cells: ['$\\sin\\theta = 0$ বা $\\tan\\theta = 0$', '$n\\pi$', '$0$'] },
        { cells: ['$\\cos\\theta = 0$', '$(2n+1)\\frac{\\pi}{2}$ বা $n\\pi+\\frac{\\pi}{2}$', '$\\frac{\\pi}{2}$'] },
        { cells: ['$\\sin\\theta = 1$', '$(4n+1)\\frac{\\pi}{2}$', '$\\frac{\\pi}{2}$'] },
        { cells: ['$\\sin\\theta = -1$', '$(4n-1)\\frac{\\pi}{2}$', '$-\\frac{\\pi}{2}$'] },
        { cells: ['$\\cos\\theta = 1$', '$2n\\pi$', '$0$'] },
        { cells: ['$\\cos\\theta = -1$', '$(2n+1)\\pi$', '$\\pi$'] },
        { cells: ['$\\sin\\theta = \\sin\\alpha$', '$n\\pi + (-1)^n\\alpha$', '$\\alpha$'] },
        { cells: ['$\\cos\\theta = \\cos\\alpha$', '$2n\\pi \\pm \\alpha$', '$\\pm\\alpha$'] },
        { cells: ['$\\tan\\theta = \\tan\\alpha$', '$n\\pi + \\alpha$', '$\\alpha$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'BUP 25-26',
        problem: '$\\sqrt{2}\\sec x + \\tan x = 1$ হলে $x$-এর সাধারণ সমাধান কোনটি?',
        steps: [
          { label: '$\\cos x$ গুণ ও $R=\\sqrt{2}$ ভাগ', content: '$\\cos x - \\sin x = \\sqrt{2} \\Rightarrow \\cos\\left(x+\\frac{\\pi}{4}\\right) = 1$' },
          { label: 'সাধারণ সমাধান', content: '$x + \\frac{\\pi}{4} = 2n\\pi \\Rightarrow x = 2n\\pi - \\frac{\\pi}{4}$' },
        ],
        answer: '$2n\\pi - \\frac{\\pi}{4}$',
      },
      {
        source: 'DU A 18-19',
        problem: '$\\cot\\theta\\cot 3\\theta = 1$ সমীকরণের সাধারণ সমাধান কোনটি?',
        steps: [
          { label: '$\\cos(A+B)=0$ হ্যাক', content: '$\\cos\\theta\\cos 3\\theta - \\sin\\theta\\sin 3\\theta = 0 \\Rightarrow \\cos 4\\theta = 0$' },
          { label: 'সমাধান', content: '$4\\theta = (2n+1)\\frac{\\pi}{2} \\Rightarrow \\theta = (2n+1)\\frac{\\pi}{8}$' },
        ],
        answer: '$(2n+1)\\frac{\\pi}{8}$',
      },
    ],
    varsityTrap:
      '$\\cos\\theta = 0$-এর উত্তর $(2n+1)\\frac{\\pi}{2}$ আর $n\\pi+\\frac{\\pi}{2}$ একই! অপশনে যে রূপ আছে তা চিনতে $n=0, 1$ বসিয়ে মিলিয়ে নাও।',
  },

  // =========================================================================
  // TYPE 54: ত্রিকোণমিতিক সমীকরণ ২ — নির্দিষ্ট ব্যবধি ও অপশন-প্লাগ হ্যাক
  // =========================================================================
  {
    id: 54,
    chapterId: 'ch07-inverse-trig',
    title: 'ত্রিকোণমিতিক সমীকরণ ২: নির্দিষ্ট ব্যবধি, $a\\cos x+b\\sin x=c$ ও অপশন-প্লাগ',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'GST', 'JnU', 'CU'],
    examTags: ['RU C 25-26', 'RU C 24-25', 'JnU A 24-25', 'KhU A 24-25', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm07-t54-f1',
        label: '$a\\cos x + b\\sin x = c$ হ্যাক',
        latex:
          '\\begin{gathered} R = \\sqrt{a^2+b^2} \\text{ দিয়ে ভাগ} \\\\ \\sin\\theta+\\cos\\theta=\\sqrt{2} \\Rightarrow \\theta=\\tfrac{\\pi}{4} \\\\ \\sqrt{3}\\cos x+\\sin x=1 \\Rightarrow x=\\tfrac{\\pi}{2} \\end{gathered}',
        note: 'সবসময় $\\sqrt{a^2+b^2}$ দিয়ে ভাগ করে $\\cos(x\\pm\\alpha)$ বানাও!',
      },
      {
        id: 'm07-t54-f2',
        label: '$\\csc+\\cot$, $\\tan A\\tan B=1$ ও দ্বিঘাত',
        latex:
          '\\begin{gathered} \\csc\\theta+\\cot\\theta = \\cot\\tfrac{\\theta}{2} \\\\ \\tan A\\tan B = 1 \\Rightarrow A+B=90^\\circ \\\\ 2\\cos^2\\theta - 1 = \\cos 2\\theta \\end{gathered}',
        note: '$\\csc\\theta+\\cot\\theta=\\sqrt{3} \\Rightarrow \\cot\\frac{\\theta}{2}=\\sqrt{3} \\Rightarrow \\theta=\\frac{\\pi}{3}$!',
      },
      {
        id: 'm07-t54-f3',
        label: '৫-সেকেন্ড অপশন-প্লাগ হ্যাক',
        latex:
          '\\begin{gathered} \\text{১. ব্যবধির বাইরের অপশন কাটো} \\\\ \\text{২. সহজ কোণ বসিয়ে চেক করো} \\\\ \\text{৩. } \\tan,\\sec \\text{ অসংজ্ঞায়িত বাদ} \\end{gathered}',
        note: 'নির্দিষ্ট ব্যবধির MCQ-তে অপশন বসানোই অনেক সময় দ্রুততম!',
      },
    ],
    speedShortcut:
      '$\\csc\\theta+\\cot\\theta=\\cot\\frac{\\theta}{2}$; $\\tan A\\tan B=1\\Rightarrow A+B=90^\\circ$; আর ব্যবধির প্রশ্নে রেঞ্জের বাইরের অপশন কেটে কোণ প্লাগ করো!',
    smartLabel: 'ব্যবধি সমীকরণ স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (ব্যবধি ছাঁকনি ১ সেকেন্ডে): যেমন $5\\tan^2\\theta-\\sec^2\\theta=11\\;(\\pi<\\theta<2\\pi)$-এ অপশনে $\\frac{\\pi}{3}, \\frac{2\\pi}{3}, \\frac{7\\pi}{3}$ সব ব্যবধির বাইরে—ক্যালকুলেশন ছাড়াই একমাত্র বৈধ অপশন $\\frac{4\\pi}{3}$!',
      'ধাপ ২ ($\\csc\\theta+\\cot\\theta=\\sqrt{3}$ ৩ সেকেন্ডে): $\\frac{1+\\cos\\theta}{\\sin\\theta}=\\cot\\frac{\\theta}{2}=\\sqrt{3} \\Rightarrow \\frac{\\theta}{2}=\\frac{\\pi}{6} \\Rightarrow \\theta=\\frac{\\pi}{3}$!',
      'ধাপ ৩ (দ্বিঘাত সমীকরণ দ্রুত): $2\\cos^2 x+3\\cos x-2=0 \\Rightarrow \\cos x=\\frac{1}{2}$ (কারণ $-2$ অসম্ভব) $\\Rightarrow (0,2\\pi)$-এ ১ম ও ৪র্থ চতুর্ভাগে $\\{\\frac{\\pi}{3}, \\frac{5\\pi}{3}\\}$!',
      'ধাপ ৪ (সহ-ফাংশন সমীকরণ): $\\sin 3x = \\cos x \\Rightarrow \\sin 3x = \\sin(90^\\circ-x) \\Rightarrow 3x = 90^\\circ-x$ বা $90^\\circ+x \\Rightarrow x = 22.5^\\circ, 45^\\circ$!',
    ],
    whenAndUnits: [
      '$\\cos 4\\theta = \\frac{7}{18}$ থেকে $\\cos 2\\theta$: $\\cos 2\\theta = \\pm\\sqrt{\\frac{1+\\cos 4\\theta}{2}} = \\pm\\frac{5}{6}$; এখানে $270^\\circ\\le 4\\theta\\le 360^\\circ \\Rightarrow 135^\\circ\\le 2\\theta\\le 180^\\circ$ (২য় চতুর্ভাগ), তাই **$-\\frac{5}{6}$**!',
      '$\\tan 2x\\tan x = 1 \\Rightarrow \\frac{2\\tan^2 x}{1-\\tan^2 x}=1 \\Rightarrow \\tan x=\\pm\\frac{1}{\\sqrt{3}} \\Rightarrow x=n\\pi\\pm\\frac{\\pi}{6}$ (অর্থাৎ $\\frac{\\pi}{6}$ হরের ভগ্নাংশ, যেখানে লব $6$-এর গুণিতক $\\pm 1$)!',
      'খোলা ব্যবধি $0 < x < \\pi$ হলে $x=0$ বা $x=\\pi$ প্রান্তবিন্দু বাদ যাবে; বন্ধ ব্যবধি $[-\\pi, \\pi]$ হলে $-\\pi, \\pi$ উভয়ই থাকবে!',
    ],
    backgroundConcept:
      'একটি নির্দিষ্ট ব্যবধিতে ত্রিকোণমিতিক সমীকরণের মূলসমূহ চতুর্ভাগের চিহ্ন ও প্রান্তবিন্দুর অন্তর্ভুক্তি (খোলা বনাম বন্ধ ব্যবধি) দ্বারা নির্ধারিত হয়।',
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$2(\\cos^2\\theta - \\sin^2\\theta) = 1$ সমীকরণটির একটি সমাধান নিচের কোনটি?',
        steps: [
          { label: '$\\cos 2\\theta$ রূপ', content: '$2\\cos 2\\theta = 1 \\Rightarrow \\cos 2\\theta = \\frac{1}{2} \\Rightarrow 2\\theta = 2n\\pi\\pm\\frac{\\pi}{3}$' },
          { label: '$n=1$ বসিয়ে', content: '$\\theta = n\\pi\\pm\\frac{\\pi}{6} \\Rightarrow \\theta = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$' },
        ],
        answer: '$\\frac{5\\pi}{6}$',
      },
      {
        source: 'DU A 17-18',
        problem: '$0\\le x\\le 90^\\circ$ হলে $\\sin 3x = \\cos x$ সমীকরণের সমাধান কত?',
        steps: [
          { label: 'সহ-ফাংশন হ্যাক', content: '$\\sin 3x = \\sin(90^\\circ-x) \\Rightarrow 3x = 90^\\circ-x \\text{ বা } 180^\\circ-(90^\\circ-x)$' },
          { label: 'দুটি মূল', content: '$4x=90^\\circ\\Rightarrow x=22.5^\\circ$ এবং $2x=90^\\circ\\Rightarrow x=45^\\circ$' },
        ],
        answer: '$22.5^\\circ,\\; 45^\\circ$',
      },
    ],
    varsityTrap:
      'খোলা বনাম বন্ধ ব্যবধি এবং চতুর্ভাগের চিহ্ন ফাঁদ: $270^\\circ\\le 4\\theta\\le 360^\\circ$ থেকে $2\\theta$ নিলে ব্যবধিও অর্ধেক হয়ে $135^\\circ\\le 2\\theta\\le 180^\\circ$ হয়—২য় চতুর্ভাগে $\\cos 2\\theta$ ঋণাত্মক!',
  },
];
