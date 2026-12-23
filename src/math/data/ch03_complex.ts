import type { MathChapterMeta, MathTypeItem } from '../types';

/**
 * Higher Math 2nd Paper — Chapter 3: জটিল সংখ্যা (Complex Numbers)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/math/MATH_INSTRUCTION.md: 99% Formula, 5-10 sec Exam Shortcuts & Fast Calculation.
 */
export const CH03_COMPLEX_META: MathChapterMeta = {
  id: 'ch03-complex',
  nameBn: 'জটিল সংখ্যা',
  nameEn: 'Complex Numbers',
  paperInfo: '২য় পত্র · অধ্যায় ৩',
  examHighlight: '২–৪ প্রশ্ন · i-চক্র, ω, আর্গুমেন্ট ও সঞ্চারপথ হ্যাক',
  shortDesc:
    '১-লাইন A+iB ও অনুবন্ধী, মডুলাস-দূরত্ব, ৪-চতুর্ভাগ আর্গুমেন্ট, i ও ω-এর ঘাত-চক্র, বর্গমূল/চতুর্মূল এবং ১-সেকেন্ড জটিল সঞ্চারপথ শর্টকাট',
  typeCount: 7,
};

export const CH03_COMPLEX_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 55: A+iB আকার, অনুবন্ধী ও সমতা হ্যাক
  // =========================================================================
  {
    id: 55,
    chapterId: 'ch03-complex',
    title: '$A+iB$ আকার, অনুবন্ধী ($\\bar{z}$) ও সমতা হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'CU', 'RU', 'GST', 'JnU'],
    examTags: ['BUP 25-26', 'JU A 24-25', 'CU A 24-25', 'RU C 23-24', 'DU A 18-19'],
    solvingCards: [
      {
        id: 'm03c-t55-f1',
        label: 'ভাগফল ১-লাইন র‍্যাশনাল হ্যাক',
        latex:
          '\\begin{gathered} \\frac{a+bi}{c+di} = \\frac{(ac+bd)+i(bc-ad)}{c^2+d^2} \\\\ \\frac{1+i}{1-i} = i,\\quad \\frac{1-i}{1+i} = -i \\\\ \\frac{a+bi}{b-ai} = i \\end{gathered}',
        note: 'হরের অনুবন্ধী না লিখেই নিচে $c^2+d^2$ বসিয়ে সরাসরি মান নাও!',
      },
      {
        id: 'm03c-t55-f2',
        label: 'অনুবন্ধী ($\\bar{z}$) ও বাস্তব ধর্ম',
        latex:
          '\\begin{gathered} z=a+bi \\Rightarrow \\bar{z}=a-bi \\\\ z+\\bar{z} = 2a,\\quad z-\\bar{z} = 2bi \\\\ z\\bar{z} = a^2+b^2 \\;\\text{(সর্বদা বাস্তব)} \\end{gathered}',
        note: 'দুটি অনুবন্ধীর যোগফল ও গুণফল সবসময় বাস্তব সংখ্যা!',
      },
      {
        id: 'm03c-t55-f3',
        label: 'সমতা ও $x,y$ যুগল মান',
        latex:
          '\\begin{gathered} a+bi = c+di \\Rightarrow a=c,\\; b=d \\\\ x=a+bi,\\; y=a-bi: \\\\ x^2+xy+y^2 = 3a^2-b^2 \\end{gathered}',
        note: 'বাস্তব = বাস্তব ও কাল্পনিক = কাল্পনিক ধরে ১ সেকেন্ডে সলভ!',
      },
    ],
    speedShortcut:
      '$\\frac{1+i}{1-i}=i$, $\\frac{a+bi}{b-ai}=i$; $z\\bar{z}=a^2+b^2$ সর্বদা বাস্তব; আর $(a\\pm bi)$-এর $x^2+xy+y^2 = 3a^2-b^2$!',
    smartLabel: 'A+iB ও অনুবন্ধী স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (মেগা শর্টকাট): $\\frac{1+i}{1-i}=i$, $\\frac{1-i}{1+i}=-i$, $\\frac{1}{1\\pm i}=\\frac{1\\mp i}{2}$—এই ৩টি দেখলেই কলম না ছুঁয়ে উত্তর দাগাও!',
      'ধাপ ২ (সহগ অদল-বদল হ্যাক): লব ও হরের সহগ উল্টে চিহ্ন বদলালে ($\\frac{3+4i}{4-3i}$ বা $\\frac{a+bi}{b-ai}$) ভাগফল সরাসরি $i$!',
      'ধাপ ৩ (১-লাইন ভাগ): $\\frac{a+bi}{c+di}$-এ বাস্তব অংশ $= \\frac{ac+bd}{c^2+d^2}$ আর কাল্পনিক অংশ $= \\frac{bc-ad}{c^2+d^2}$!',
      'ধাপ ৪ (অনুবন্ধী বর্গ রাশি): $x=a+bi,\\; y=a-bi$ হলে $x+y=2a$ এবং $xy=a^2+b^2$, তাই $x^2+xy+y^2 = (x+y)^2-xy = 3a^2-b^2$!',
    ],
    whenAndUnits: [
      '$\\frac{a+bi}{i} = b - ai$—নিচে শুধু $i$ থাকলে লবে $-i$ গুণ (অর্থাৎ $i$-এর অংশ বাস্তব, আর বাস্তব অংশের চিহ্ন বদলে $i$)!',
      'জটিল সংখ্যা $z=x+iy$-এর চতুর্ভাগ নির্ণয়ে আগে বাস্তব ($x$) ও পরে কাল্পনিক ($y$) সাজাও—যেমন $-3i-8 = (-8,-3)$ তৃতীয় চতুর্ভাগ!',
      '$(a+bi)(c+di)=p+qi$ সমীকরণে $x$ বের করতে সোজা ভাগ না করে বাস্তব ও কাল্পনিক অংশ সমীকৃত করো।',
    ],
    backgroundConcept:
      'প্রতিটি জটিল সংখ্যা $z=a+bi$ আর্গন্ড সমতলে $(a,b)$ বিন্দু নির্দেশ করে; $i^2=-1$ হওয়ায় $z\\bar{z}=a^2+b^2\\ge 0$ সর্বদা অঋণাত্মক বাস্তব।',
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: '$x = 3+2i$ এবং $y = 3-2i$ হলে $x^2+xy+y^2 = ?$',
        steps: [
          { label: 'অনুবন্ধী শর্টকাট', content: '$a=3,\\; b=2 \\Rightarrow x^2+xy+y^2 = 3a^2-b^2$' },
          { label: 'মান বসানো', content: '$3(9)-4 = 27-4 = 23$' },
        ],
        answer: '$23$',
      },
      {
        source: 'CU A 23-24',
        problem: '$(1+i)(x+iy) = 2+4i$ হলে $5x$-এর মান কত?',
        steps: [
          { label: 'বাস্তব ও কাল্পনিক তুলনা', content: '$(x-y)+i(x+y) = 2+4i \\Rightarrow x-y=2,\\; x+y=4$' },
          { label: 'যোগ করে $x$', content: '$2x=6 \\Rightarrow x=3 \\Rightarrow 5x = 15$' },
        ],
        answer: '$15$',
      },
    ],
    varsityTrap:
      '$-3i-8$-এ আগে $-3$ দেখে ভুল চতুর্ভাগ দাগিয়ো না—বাস্তব অংশ আগে ($x=-8, y=-3$), তাই তৃতীয় চতুর্ভাগ!',
  },

  // =========================================================================
  // TYPE 56: পরমমান (Modulus) ও ত্রিভুজ অসমতা হ্যাক
  // =========================================================================
  {
    id: 56,
    chapterId: 'ch03-complex',
    title: 'পরমমান (Modulus) ও ন্যূনতম/সর্বোচ্চ দূরত্ব হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['RU C 25-26', 'KhU B 25-26', 'JU A 24-25', 'RU C 24-25', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm03c-t56-f1',
        label: 'মডুলাস গুণ-ভাগ-ঘাত হ্যাক',
        latex:
          '\\begin{gathered} |a+bi| = \\sqrt{a^2+b^2} \\\\ \\left|\\frac{z_1^n}{z_2^m}\\right| = \\frac{|z_1|^n}{|z_2|^m},\\quad |z_1 z_2|=|z_1||z_2| \\\\ |\\bar{z}| = |z|,\\quad |z\\bar{z}| = |z|^2 \\end{gathered}',
        note: 'ভেতরে গুণ-ভাগ-কিউব না করে আগেই আলাদা মডুলাস নাও!',
      },
      {
        id: 'm03c-t56-f2',
        label: 'একক মডুলাস ($=1$) শর্টকাট',
        latex:
          '\\begin{gathered} \\left|\\frac{a+bi}{a-bi}\\right| = 1,\\quad \\left|\\frac{a+bi}{b+ai}\\right| = 1 \\\\ \\left|\\frac{1\\pm i}{1\\mp i}\\right| = 1,\\quad |e^{i\\theta}| = 1 \\end{gathered}',
        note: 'লব-হরে $a^2+b^2$ সমান হলেই যেকোনো ঘাতে মডুলাস $= 1$!',
      },
      {
        id: 'm03c-t56-f3',
        label: 'বৃত্তে ন্যূনতম ও সর্বোচ্চ দূরত্ব',
        latex:
          '\\begin{gathered} |z - z_0| = r \\text{ বৃত্তে } |z - z_1|:\\\\ d_{\\min} = \\big|\\,|z_0-z_1| - r\\,\\big| \\\\ d_{\\max} = |z_0-z_1| + r \\end{gathered}',
        note: 'কেন্দ্র $z_0$ থেকে $z_1$-এর দূরত্ব বের করে $r$ বিয়োগ/যোগ!',
      },
    ],
    speedShortcut:
      'ভেতরে গুণ বা কিউব না করে আলাদা মডুলাস নাও: $\\left|\\frac{(2-i)^3}{2+3i}\\right|=\\frac{5\\sqrt{5}}{\\sqrt{13}}$; বৃত্তে ন্যূনতম মান $= |d-r|$!',
    smartLabel: 'পরমমান ও দূরত্ব স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (কখনই ঘন/গুণ কোরো না!): $\\left|\\frac{(2-i)^3}{2+3i}\\right| = \\frac{(\\sqrt{5})^3}{\\sqrt{13}} = \\frac{5\\sqrt{5}}{\\sqrt{13}} = \\frac{5\\sqrt{65}}{13}$—৩ সেকেন্ডে শেষ!',
      'ধাপ ২ (একক মডুলাস চোখ-বন্ধ হ্যাক): $|a+bi| = |a-bi| = |-a+bi|$ হওয়ায় $\\left|\\frac{1-i}{1+i}\\right| = 1$ এবং এর যেকোনো ঘাতও $= 1$!',
      'ধাপ ৩ (ন্যূনতম দূরত্ব জ্যামিতি): $|z-4|=2$ বৃত্তের কেন্দ্র $(4,0)$, ব্যাসার্ধ $2$; $(0,3)$ থেকে কেন্দ্রের দূরত্ব $=\\sqrt{4^2+3^2}=5 \\Rightarrow$ ন্যূনতম মান $= 5-2 = 3$!',
      'ধাপ ৪ (গুণফলের মডুলাস): $|z_1\\bar{z}_2| = |z_1|\\cdot|z_2|$—অনুবন্ধী চিহ্ন মডুলাসে কোনো প্রভাব ফেলে না!',
    ],
    whenAndUnits: [
      'পাইথাগোরীয় ত্রয়ী মুখস্থ রাখো: $(3,4)\\to 5$, $(5,12)\\to 13$, $(1,1)\\to\\sqrt{2}$, $(1,\\sqrt{3})\\to 2$, $(2,1)\\to\\sqrt{5}$!',
      '$(3\\sqrt{3}-3i)(-3\\sqrt{3}+9i)$-এর মডুলাস: $|3\\sqrt{3}-3i| = 3\\sqrt{3+1}=6$ এবং $|-3\\sqrt{3}+9i|=3\\sqrt{3+9}=6\\sqrt{3} \\Rightarrow 6\\times 6\\sqrt{3}=36\\sqrt{3}$!',
      'মডুলাস কখনোই ঋণাত্মক বা $i$-যুক্ত হতে পারে না—তাই ঋণাত্মক বা $i$-যুক্ত অপশন দেখলেই কাটো!',
    ],
    backgroundConcept:
      '$|z_1 - z_2|$ হলো আর্গন্ড সমতলে $z_1$ ও $z_2$ বিন্দুর ইউক্লিডীয় দূরত্ব, তাই মডুলাসের সব ন্যূনতম/সর্বোচ্চ প্রশ্ন বৃত্ত ও কেন্দ্র-দূরত্ব দিয়ে সরাসরি সলভ হয়।',
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$|z-4|=2$ হলে $|z-3i|$-এর ন্যূনতম মান কত?',
        steps: [
          { label: 'কেন্দ্র ও বিন্দুর দূরত্ব', content: 'কেন্দ্র $(4,0)$, ব্যাসার্ধ $r=2$; $(0,3)$ থেকে দূরত্ব $d = \\sqrt{4^2+3^2} = 5$' },
          { label: 'ন্যূনতম দূরত্ব', content: '$d_{\\min} = d - r = 5 - 2 = 3$' },
        ],
        answer: '$3$',
      },
      {
        source: 'JU A 24-25',
        problem: '$\\left|\\frac{(2-i)^3}{2+3i}\\right|$-এর মান কত?',
        steps: [
          { label: 'আলাদা মডুলাস', content: '$|2-i|^3 = (\\sqrt{5})^3 = 5\\sqrt{5}$, $|2+3i| = \\sqrt{13}$' },
          { label: 'হর নিরসন', content: '$\\frac{5\\sqrt{5}}{\\sqrt{13}} = \\frac{5\\sqrt{65}}{13}$' },
        ],
        answer: '$\\frac{5\\sqrt{65}}{13}$',
      },
    ],
    varsityTrap:
      '$|z_1 z_2|$ বের করতে $(a+bi)(c+di)$ গুণ করে সময় নষ্ট কোরো না—আলাদা আলাদা মডুলাস নিয়ে গুণ করলেই ৫ সেকেন্ডে উত্তর!',
  },

  // =========================================================================
  // TYPE 57: আর্গুমেন্ট (নতি) ও ৪-চতুর্ভাগ রোটেশন হ্যাক
  // =========================================================================
  {
    id: 57,
    chapterId: 'ch03-complex',
    title: 'আর্গুমেন্ট (নতি), ৪-চতুর্ভাগ কোড ও লগ-রোটেশন হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU', 'GST'],
    examTags: ['JU 25-26', 'RU C 25-26', 'BUP 25-26', 'JU A 24-25', 'CU A 23-24'],
    solvingCards: [
      {
        id: 'm03c-t57-f1',
        label: '৪-চতুর্ভাগ আর্গুমেন্ট কোড',
        latex:
          '\\begin{gathered} \\alpha = \\tan^{-1}\\!\\left|\\tfrac{y}{x}\\right| \\\\ {\\small \\text{Q1}(+,+):\\alpha,\\; \\text{Q2}(-,+):\\pi-\\alpha} \\\\ {\\small \\text{Q3}(-,-):-\\pi+\\alpha \\text{ বা } \\pi+\\alpha} \\\\ {\\small \\text{Q4}(+,-):-\\alpha} \\end{gathered}',
        note: 'আগে $(x,y)$ চিহ্ন দেখে চতুর্ভাগ ঠিক করো, তারপর $\\alpha$ বসাও!',
      },
      {
        id: 'm03c-t57-f2',
        label: 'অক্ষের ৪টি কোণ (০-সেকেন্ড)',
        latex:
          '\\begin{gathered} +k \\Rightarrow 0,\\quad -k \\Rightarrow \\pi \\\\ +ki \\Rightarrow \\tfrac{\\pi}{2},\\quad -ki \\Rightarrow -\\tfrac{\\pi}{2} \\\\ (k>0) \\end{gathered}',
        note: 'ধনাত্মক বাস্তব $0$, ঋণাত্মক $\\pi$; $+i\\to\\frac{\\pi}{2}$, $-i\\to -\\frac{\\pi}{2}$!',
      },
      {
        id: 'm03c-t57-f3',
        label: 'আর্গুমেন্ট লগ ও রোটেশন নিয়ম',
        latex:
          '\\begin{gathered} {\\small \\arg(z_1 z_2)=\\arg z_1+\\arg z_2} \\\\ {\\small \\arg\\!\\left(\\tfrac{z}{\\bar{z}}\\right)=2\\arg z,\\; \\arg(z\\bar{z})=0} \\\\ {\\small \\arg(iz)=\\arg z+\\tfrac{\\pi}{2}} \\\\ {\\small \\arg(\\sqrt{z})=\\tfrac{1}{2}\\arg z} \\end{gathered}',
        note: '$i$ গুণ $= +\\frac{\\pi}{2}$, $i^2$ গুণ $= +\\pi$, আর বর্গমূল $= \\frac{1}{2}$ কোণ!',
      },
    ],
    speedShortcut:
      '$i$ গুণ মানে $+\\frac{\\pi}{2}$, $i^2=-1$ গুণ মানে $+\\pi$, $\\arg(z/\\bar{z})=2\\arg z$, $\\arg(z\\bar{z})=0$—আর্গুমেন্ট লগের মতো কাজ করে!',
    smartLabel: 'আর্গুমেন্ট ও রোটেশন স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (৪-চতুর্ভাগ স্পিড কোড): $1+i\\to\\frac{\\pi}{4}$, $-1+i\\to\\frac{3\\pi}{4}$, $1-i\\to -\\frac{\\pi}{4}$, $-1-i\\to -\\frac{3\\pi}{4}$ (ধনাত্মক রূপ $\\frac{5\\pi}{4}$)!',
      'ধাপ ২ (লগ-নিয়ম রোটেশন): $\\arg(iz)=\\arg(i)+\\arg(z)=\\frac{\\pi}{2}+\\arg z$; $\\arg(i^2 z)=\\pi+\\arg z$; $\\arg(\\frac{z}{\\bar{z}})=\\arg z-(-\\arg z)=2\\arg z$!',
      'ধাপ ৩ (বর্গমূল ও $z\\bar{z}$): $\\arg(\\sqrt{z})=\\frac{1}{2}\\arg z$; আর যেকোনো $z\\neq 0$-এর জন্য $z\\bar{z}=x^2+y^2>0$, তাই $\\arg(z\\bar{z})=0$!',
      'ধাপ ৪ (ভগ্নাংশে কোণ বিয়োগ): $\\arg\\left(\\frac{1}{1+i}\\right) = 0 - \\frac{\\pi}{4} = -\\frac{\\pi}{4}$—র‍্যাশনাল না করেই ১ সেকেন্ডে উত্তর!',
    ],
    whenAndUnits: [
      'তৃতীয় চতুর্ভাগে ভার্সিটি অপশনে কখনো মুখ্য মান $(-\\pi+\\alpha)$ আবার কখনো ধনাত্মক মান $(\\pi+\\alpha)$ থাকে—অপশন দেখে ২টির যেটি আছে তা দাগাও!',
      '$(1+i\\sqrt{3})$-এ $y/x = \\sqrt{3} \\Rightarrow 60^\\circ = \\frac{\\pi}{3}$; $(\\sqrt{3}+i)$-এ $y/x = \\frac{1}{\\sqrt{3}} \\Rightarrow 30^\\circ = \\frac{\\pi}{6}$!',
      'জটিল ভগ্নাংশ $1-\\frac{1}{1-\\frac{1}{1+i}}$ নিচে থেকে ধাপে ধাপে সরল করে $i$ পেলেই মডুলাস $1$, আর্গুমেন্ট $\\frac{\\pi}{2}$!',
    ],
    backgroundConcept:
      'পোলার রূপে $z = r e^{i\\theta}$ হওয়ায় গুণ করলে কোণ যোগ হয় ($\\theta_1+\\theta_2$), ভাগ করলে বিয়োগ হয়, এবং $n$-তম ঘাতে কোণ $n$ গুণ হয়।',
    referenceTable: {
      title: '৪ চতুর্ভাগ ও অক্ষের আর্গুমেন্ট মাস্টার টেবিল',
      headers: ['জটিল সংখ্যা $z$', 'অবস্থান', 'মুখ্য মান $(-\\pi,\\pi]$', 'ধনাত্মক $[0,2\\pi)$'],
      rows: [
        { cells: ['$1+i$ বা $a+ia\\;(a>0)$', '১ম চতুর্ভাগ', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{4}$'] },
        { cells: ['$-1+i$', '২য় চতুর্ভাগ', '$\\frac{3\\pi}{4}$', '$\\frac{3\\pi}{4}$'] },
        { cells: ['$-1-i$ বা $-2-2i$', '৩য় চতুর্ভাগ', '$-\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{4}$'] },
        { cells: ['$1-i$', '৪র্থ চতুর্ভাগ', '$-\\frac{\\pi}{4}$', '$\\frac{7\\pi}{4}$'] },
        { cells: ['$-1-\\sqrt{3}i$', '৩য় চতুর্ভাগ', '$-\\frac{2\\pi}{3}$', '$\\frac{4\\pi}{3}$'] },
        { cells: ['$+i,\\; -i$', 'কাল্পনিক অক্ষ', '$\\frac{\\pi}{2},\\; -\\frac{\\pi}{2}$', '$\\frac{\\pi}{2},\\; \\frac{3\\pi}{2}$'] },
        { cells: ['$+k,\\; -k\\;(k>0)$', 'বাস্তব অক্ষ', '$0,\\; \\pi$', '$0,\\; \\pi$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$\\arg(z) = \\frac{\\pi}{6}$ হলে $\\arg\\left(\\frac{z}{\\bar{z}}\\right) = ?$',
        steps: [
          { label: 'অনুবন্ধী লগ-নিয়ম', content: '$\\arg\\left(\\frac{z}{\\bar{z}}\\right) = \\arg(z) - (-\\arg z) = 2\\arg(z)$' },
          { label: 'মান বসানো', content: '$2 \\times \\frac{\\pi}{6} = \\frac{\\pi}{3}$' },
        ],
        answer: '$\\frac{\\pi}{3}$',
      },
      {
        source: 'RU C 23-24',
        problem: '$\\operatorname{Arg}(z) = \\frac{\\pi}{3}$ হলে $\\operatorname{Arg}(iz) = ?$',
        steps: [
          { label: '$i$-রোটেশন হ্যাক', content: '$\\operatorname{Arg}(iz) = \\operatorname{Arg}(i) + \\operatorname{Arg}(z)$' },
          { label: 'যোগফল', content: '$\\frac{\\pi}{2} + \\frac{\\pi}{3} = \\frac{5\\pi}{6}$' },
        ],
        answer: '$\\frac{5\\pi}{6}$',
      },
    ],
    varsityTrap:
      '$-1+i$ বা $-2-2i$-এ সরাসরি $\\tan^{-1}(y/x)$ করে $\\pm\\frac{\\pi}{4}$ দাগিয়ো না—২য়/৩য় চতুর্ভাগে অবশ্যই $\\pi$ যোগ-বিয়োগ করতে হবে!',
  },

  // =========================================================================
  // TYPE 58: i-এর ঘাত, ক্রমিক ধারা ও (1±i)^n হ্যাক
  // =========================================================================
  {
    id: 58,
    chapterId: 'ch03-complex',
    title: '$i$-এর ঘাত (ভাগশেষ ৪-চক্র), ধারা ও $(1\\pm i)^n$ হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'GST', 'JnU', 'CU'],
    examTags: ['GST A 25-26', 'JU 25-26', 'JnU A 25-26', 'RU C 24-25', 'JU A 24-25'],
    solvingCards: [
      {
        id: 'm03c-t58-f1',
        label: '$i$-এর ৪-চক্র ও ক্রমিক যোগ $=0$',
        latex:
          '\\begin{gathered} i^0=1,\\; i^1=i,\\; i^2=-1,\\; i^3=-i \\\\ i^m+i^{m+1}+i^{m+2}+i^{m+3} = 0 \\\\ i^{-1} = -i \\end{gathered}',
        note: 'ঘাতের শেষ ২ অঙ্ককে $4$ দিয়ে ভাগ করো—ভাগশেষই ঘাত!',
      },
      {
        id: 'm03c-t58-f2',
        label: 'সুপারস্টার $(1\\pm i)^2$ হ্যাক',
        latex:
          '\\begin{gathered} (1+i)^2 = 2i,\\quad (1-i)^2 = -2i \\\\ \\left(\\tfrac{1+i}{\\sqrt{2}}\\right)^2 = i,\\quad \\left(\\tfrac{1-i}{\\sqrt{2}}\\right)^2 = -i \\\\ \\sqrt{i}+\\sqrt{-i} = \\pm\\sqrt{2} \\end{gathered}',
        note: '$a=\\frac{1\\pm i}{\\sqrt{2}}$ দেখলেই সাথে সাথে $a^2 = \\pm i$ বসাও!',
      },
      {
        id: 'm03c-t58-f3',
        label: 'জটিল মূলে বহুপদীর মান',
        latex:
          '\\begin{gathered} x = p + qi \\Rightarrow (x-p)^2 = -q^2 \\\\ x^2 - 2px + (p^2+q^2) = 0 \\\\ \\text{এটি দিয়ে বহুপদী ভাগ} \\Rightarrow \\text{ভাগশেষ!} \\end{gathered}',
        note: 'আগে $i$ মুক্ত করে দ্বিঘাত $=0$ বানাও, তারপর বহুপদী সাজাও!',
      },
    ],
    speedShortcut:
      '৪টি ক্রমিক $i$-পদের যোগ $=0$; $\\left(\\frac{1\\pm i}{\\sqrt{2}}\\right)^2=\\pm i$; $(1\\pm i)^2=\\pm 2i$; আর $i^{-1}=-i$ বসালেই ৩ সেকেন্ডে সলভ!',
    smartLabel: 'i-ঘাত ও ধারা স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (শেষ ২ অঙ্ক $\\div 4$): $i^{161} \\to 61 \\equiv 1\\pmod 4 \\Rightarrow i$; $i^{51} \\to 51 \\equiv 3\\pmod 4 \\Rightarrow -i$!',
      'ধাপ ২ (৪-জোড়া কাটা): $1+i+i^2+\\dots+i^{39}$ মোট $40$ পদ ($4$-এর গুণিতক) $\\Rightarrow 0$; $i^9+i^{10}+i^{11}+i^{12}+i^{13}$-এ প্রথম ৪টি $=0$, বাকি শুধু $i^{13}=i$!',
      'ধাপ ৩ ($a=\\frac{1\\pm i}{\\sqrt{2}}$ গোল্ডেন হ্যাক): $a^2=i \\Rightarrow a^6 = i^3 = -i$, $a^8 = i^4 = 1$, $a^6+a^4+a^2+1 = -i-1+i+1 = 0$!',
      'ধাপ ৪ ($(i-1)^{10}$ স্পিড): $(i-1)^2 = -2i \\Rightarrow (-2i)^5 = -32 i^5 = -32i$!',
    ],
    whenAndUnits: [
      'ভগ্নাংশে $i^{-1}$ দেখলেই মনে মনে $-i$ বসাও: $\\frac{i-i^{-1}}{i+2i^{-1}} = \\frac{i+i}{i-2i} = \\frac{2i}{-i} = -2$!',
      '$i = \\sqrt{2}y - 1$ মানেই $y = \\frac{1+i}{\\sqrt{2}} \\Rightarrow y^2 = i \\Rightarrow y^8 = i^4 = 1$—ছদ্মবেশ চেনো!',
      '$x = -1+i\\sqrt{2}$ হলে $(x+1)^2 = -2 \\Rightarrow x^2+2x+3=0$—বহুপদীটিকে $(x^2+2x+3)$-এর গুণিতক হিসেবে সাজালেই অবশিষ্টই উত্তর!',
    ],
    backgroundConcept:
      'আর্গন্ড সমতলে $i$ গুণ মানে $90^\\circ$ ঘূর্ণন, তাই ৪ বার ঘুরলেই ($i^4=1$) আগের জায়গায় ফিরে আসে এবং প্রতি ৪ ক্রমিক ঘাতের ভেক্টর-সমষ্টি $0$ হয়।',
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: '$a = \\frac{1+i}{\\sqrt{2}}$ হলে $a^6$-এর মান কত?',
        steps: [
          { label: 'বর্গ করে $a^2$', content: '$a^2 = \\frac{(1+i)^2}{2} = \\frac{2i}{2} = i$' },
          { label: 'ঘন করা', content: '$a^6 = (a^2)^3 = i^3 = -i$' },
        ],
        answer: '$-i$',
      },
      {
        source: 'RU C 24-25',
        problem: '$y = \\frac{1-i}{\\sqrt{2}}$ হলে $y^{20} = ?$',
        steps: [
          { label: 'বর্গ হ্যাক', content: '$y^2 = \\frac{(1-i)^2}{2} = -i$' },
          { label: 'ঘাত ১০', content: '$y^{20} = (-i)^{10} = i^{10} = i^2 = -1$' },
        ],
        answer: '$-1$',
      },
    ],
    varsityTrap:
      '$1+i+i^2+\\dots+i^{39}$-এ পদসংখ্যা $39$ নয়, $1=i^0$ সহ মোট $40$টি পদ—তাই সব ৪-জোড়ায় কেটে উত্তর $0$!',
  },

  // =========================================================================
  // TYPE 59: এককের ঘনমূল (ω) — ৩-চক্র ও অঙ্ক-যোগফল হ্যাক
  // =========================================================================
  {
    id: 59,
    chapterId: 'ch03-complex',
    title: 'এককের ঘনমূল ($\\omega$): ৩-চক্র, $1+\\omega+\\omega^2=0$ ও অঙ্ক-যোগফল হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'CU', 'JnU'],
    examTags: ['JU 25-26', 'GST A 25-26', 'CU A 25-26', 'RU C 25-26', 'DU A 24-25'],
    solvingCards: [
      {
        id: 'm03c-t59-f1',
        label: '$\\omega$-এর ২টি অমর সূত্র',
        latex:
          '\\begin{gathered} \\omega = \\tfrac{-1+i\\sqrt{3}}{2},\\quad \\omega^2 = \\tfrac{-1-i\\sqrt{3}}{2} \\\\ \\omega^3 = 1,\\quad 1+\\omega+\\omega^2 = 0 \\\\ \\tfrac{1}{\\omega}=\\omega^2,\\quad \\tfrac{1}{\\omega^2}=\\omega \\end{gathered}',
        note: 'ঘাতের অঙ্কগুলোর যোগফলকে $3$ দিয়ে ভাগ করো—ভাগশেষই ঘাত!',
      },
      {
        id: 'm03c-t59-f2',
        label: '২-সেকেন্ড গোল্ডেন গুণফল',
        latex:
          '\\begin{gathered} {\\small (1+\\omega-\\omega^2)(1-\\omega+\\omega^2) = 4} \\\\ {\\small (1+\\omega-\\omega^2)(\\omega+\\omega^2-1)} \\\\ {\\small \\times(\\omega^2+1-\\omega) = -8} \\\\ {\\small (1+\\omega)^3 = (-\\omega^2)^3 = -1} \\end{gathered}',
        note: 'মাইনাস পদের দ্বিগুণ বসাও: $(1+\\omega-\\omega^2) = -2\\omega^2$!',
      },
      {
        id: 'm03c-t59-f3',
        label: '$(-1\\pm\\sqrt{-3})^n$ মেগা হ্যাক',
        latex:
          '\\begin{gathered} (-1+\\sqrt{-3})^n + (-1-\\sqrt{-3})^n \\\\ = 2^n(\\omega^n + \\omega^{2n}) \\\\ = \\begin{cases} 2\\cdot 2^n & 3\\mid n \\\\ -2^n & 3\\nmid n \\end{cases} \\end{gathered}',
        note: '$n$ যদি $3$-এর গুণিতক না হয়, উত্তর সরাসরি $-2^n$!',
      },
    ],
    speedShortcut:
      '$(-1+\\sqrt{-3})^n+(-1-\\sqrt{-3})^n = -2^n$ ($3\\nmid n$ হলে); যেকোনো ২টি উৎপাদক $=4$, ৩টি $=-8$; আর অঙ্ক-যোগ $\\div 3$ দিয়ে ঘাত ছোট করো!',
    smartLabel: 'Omega (ω) শর্টকাট স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (অঙ্ক-যোগফল $\\div 3$ ট্রিক): $\\omega^{19999} \\to 1+9+9+9+9=37 \\equiv 1\\pmod 3 \\Rightarrow \\omega$; $\\omega^{15558} \\to 24 \\equiv 0 \\Rightarrow 1$!',
      'ধাপ ২ ($-2^n$ ব্রহ্মাস্ত্র): $(-1+\\sqrt{-3})^4+(-1-\\sqrt{-3})^4$: যেহেতু $3\\nmid 4$, সরাসরি $-2^4 = -16$; $n=5$ হলে সরাসরি $-2^5 = -32$!',
      'ধাপ ৩ (প্রতিটি বন্ধনীকে ১-পদ বানাও): $1+\\omega-\\omega^2 = -2\\omega^2$, $1-\\omega+\\omega^2 = -2\\omega$, $\\omega+\\omega^2-1 = -2$—গুণ করলেই ২ সেকেন্ডে $4$ বা $-8$!',
      'ধাপ ৪ ($x=\\omega, y=\\omega^2$ সম্পর্ক): $x+y=-1$, $xy=1$, $x=y^2$, $y=x^2$, আর $x^2+xy+y^2 = \\omega^2+1+\\omega = 0$!',
    ],
    whenAndUnits: [
      '$x=\\omega$ হলে $x^{3k}+x^{-3k} = 1+1 = 2$ (যেকোনো পূর্ণসংখ্যা $k$-এর জন্য উত্তর সবসময় $2$)!',
      'জোড় ঘাতের ধারা $1+\\omega^2+\\omega^4+\\dots+\\omega^{16}$: প্রতি ৩টি ক্রমিক পদের যোগ $= 1+\\omega^2+\\omega = 0$, মোট $9$ পদ ($3$-এর গুণিতক) $\\Rightarrow 0$!',
      '$\\frac{1}{\\omega}+\\frac{1}{\\omega^2}-\\frac{1}{\\omega^3} = \\omega^2+\\omega-1 = -1-1 = -2$!',
    ],
    backgroundConcept:
      '$x^3-1 = (x-1)(x^2+x+1)=0$ সমীকরণের জটিল মূলদ্বয় $\\omega, \\omega^2$ একে অপরের বর্গ ও অনুবন্ধী, তাই $\\omega^3=1$ ও $1+\\omega+\\omega^2=0$।',
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$(-1+\\sqrt{-3})^5 + (-1-\\sqrt{-3})^5 = ?$',
        steps: [
          { label: '$2\\omega, 2\\omega^2$ রূপান্তর', content: '$(2\\omega)^5 + (2\\omega^2)^5 = 32(\\omega^5+\\omega^{10}) = 32(\\omega^2+\\omega)$' },
          { label: '$-2^n$ উত্তর', content: '$32(-1) = -32$' },
        ],
        answer: '$-32$',
      },
      {
        source: 'GST A 23-24',
        problem: '$1 + \\omega^{19999} + \\omega^{15558} = ?$',
        steps: [
          { label: 'অঙ্ক-যোগ $\\div 3$', content: '$19999 \\to 37 \\equiv 1\\pmod 3$; $15558 \\to 24 \\equiv 0\\pmod 3$' },
          { label: 'যোগফল', content: '$1 + \\omega^1 + \\omega^0 = 1 + \\omega + 1 = 2 + \\omega$' },
        ],
        answer: '$2 + \\omega$',
      },
    ],
    varsityTrap:
      '$(-1+\\sqrt{-3})^n + (-1-\\sqrt{-3})^n$-এ $n$ যদি $3$-এর গুণিতক হয় (যেমন $n=3,6$), উত্তর $-2^n$ নয় বরং $+2\\cdot 2^n$!',
  },

  // =========================================================================
  // TYPE 60: বর্গমূল, ঘনমূল ও চতুর্মূল শর্টকাট
  // =========================================================================
  {
    id: 60,
    chapterId: 'ch03-complex',
    title: 'বর্গমূল ($\\sqrt{a\\pm bi}$), ঘনমূল ও চতুর্মূল ($\\sqrt[4]{-k^4}$) হ্যাক',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'GST', 'JnU', 'SUST'],
    examTags: ['GST A 24-25', 'JU A 24-25', 'RU C 22-23', 'KhU A 19-20', 'JnU A 17-18'],
    solvingCards: [
      {
        id: 'm03c-t60-f1',
        label: 'বর্গমূল ১-লাইন সূত্র',
        latex:
          '\\begin{gathered} \\sqrt{a\\pm bi} = \\pm\\!\\left(\\sqrt{\\tfrac{r+a}{2}} \\pm i\\sqrt{\\tfrac{r-a}{2}}\\right) \\\\ r = \\sqrt{a^2+b^2} \\\\ \\sqrt{\\pm 2i} = \\pm(1\\pm i) \\end{gathered}',
        note: 'অপশন বর্গ করে চেক করা অনেক সময় আরও দ্রুত!',
      },
      {
        id: 'm03c-t60-f2',
        label: 'চতুর্মূল $\\sqrt[4]{-k^4}$ ও ঘনমূল',
        latex:
          '\\begin{gathered} \\sqrt[4]{-k^4} = \\pm\\frac{k}{\\sqrt{2}}(1\\pm i) \\\\ \\sqrt[3]{k^3} = k,\\; k\\omega,\\; k\\omega^2 \\\\ \\sqrt[3]{-k^3} = -k,\\; -k\\omega,\\; -k\\omega^2 \\end{gathered}',
        note: '$\\sqrt[4]{-81}$-এ $k=3 \\Rightarrow \\pm\\frac{3}{\\sqrt{2}}(1\\pm i)$ সরাসরি!',
      },
      {
        id: 'm03c-t60-f3',
        label: '$\\sqrt[3]{a+ib}=x+iy$ সুপার কোড',
        latex:
          '\\begin{gathered} \\frac{a}{x} + \\frac{b}{y} = 4(x^2 - y^2) \\\\ \\frac{b}{y} - \\frac{a}{x} = 2(x^2 + y^2) \\end{gathered}',
        note: 'যোগ থাকলে $4(x^2-y^2)$, আর $\\frac{b}{y}-\\frac{a}{x}$ হলে $2(x^2+y^2)$!',
      },
    ],
    speedShortcut:
      '$\\sqrt{a\\pm bi}$-এ $r=\\sqrt{a^2+b^2}$ নাও বা অপশন বর্গ করো; $\\sqrt[4]{-k^4}=\\pm\\frac{k}{\\sqrt{2}}(1\\pm i)$; আর $\\frac{a}{x}\\pm\\frac{b}{y}$ কোড মুখস্থ রাখো!',
    smartLabel: 'বর্গমূল ও চতুর্মূল স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (অপশন-স্কয়ার ২-সেকেন্ড হ্যাক): $z^2=5+12i$-এ অপশন $\\pm(3+2i)$ বর্গ করলে $(9-4)+12i=5+12i$—সূত্র ছাড়াই ২ সেকেন্ডে নিশ্চিত!',
      'ধাপ ২ ($r$ সূত্র): $5+12i$-এ $r=13 \\Rightarrow x=\\sqrt{\\frac{13+5}{2}}=3,\\; y=\\sqrt{\\frac{13-5}{2}}=2 \\Rightarrow \\pm(3+2i)$!',
      'ধাপ ৩ (চতুর্মূল ফিক্সড কোড): $\\sqrt[4]{-k^4}$ মানেই $\\pm\\frac{k}{\\sqrt{2}}(1\\pm i)$—যেমন $\\sqrt[4]{-81} = \\pm\\frac{3}{\\sqrt{2}}(1\\pm i)$ ও $\\sqrt[4]{-16} = \\pm\\sqrt{2}(1\\pm i)$!',
      'ধাপ ৪ (ঘনমূল অভেদ): $\\sqrt[3]{a+ib}=x+iy$ হলে $\\frac{a}{x}=x^2-3y^2$ ও $\\frac{b}{y}=3x^2-y^2$; যোগ করলে $4(x^2-y^2)$, আর $\\frac{b}{y}-\\frac{a}{x} = 2(x^2+y^2)$!',
    ],
    whenAndUnits: [
      'বর্গমূলে মাঝের চিহ্ন সবসময় $b$-এর চিহ্নের সাথে মিলে: $+bi$ হলে মাঝখানে $+$, আর $-bi$ হলে মাঝখানে $-$!',
      '$x^3 = 8$-এর ৩টি মূল $= 2,\\; 2\\omega,\\; 2\\omega^2 = 2,\\; -1+i\\sqrt{3},\\; -1-i\\sqrt{3}$!',
      '$\\sqrt{8+4\\sqrt{5}i}$-এ $4\\sqrt{5}=2\\cdot\\sqrt{10}\\cdot\\sqrt{2}$ এবং $(\\sqrt{10})^2-(\\sqrt{2})^2=8 \\Rightarrow \\pm(\\sqrt{10}+\\sqrt{2}i)$!',
    ],
    backgroundConcept:
      'ডি-ময়ভার উপপাদ্য অনুযায়ী যেকোনো অশূন্য জটিল সংখ্যার ঠিক $n$-টি $n$-তম মূল থাকে, যেগুলো আর্গন্ড সমতলে সুষম $n$-ভুজের শীর্ষবিন্দু গঠন করে।',
    solvedExamples: [
      {
        source: 'GST A 24-25',
        problem: '$z^2 = 5+12i$ হলে $z$-এর মান কত?',
        steps: [
          { label: 'মডুলাস $r$', content: '$r = \\sqrt{5^2+12^2} = 13$' },
          { label: 'বর্গমূল সূত্র', content: '$x = \\sqrt{\\frac{13+5}{2}}=3,\\; y = \\sqrt{\\frac{13-5}{2}}=2 \\Rightarrow z = \\pm(3+2i)$' },
        ],
        answer: '$\\pm(3+2i)$',
      },
      {
        source: 'JU A 24-25',
        problem: '$\\sqrt[4]{-81}$-এর মান কত?',
        steps: [
          { label: '$k$ চিহ্নিতকরণ', content: '$81 = 3^4 \\Rightarrow k = 3$' },
          { label: 'চতুর্মূল শর্টকাট', content: '$\\sqrt[4]{-k^4} = \\pm\\frac{k}{\\sqrt{2}}(1\\pm i) = \\pm\\frac{3}{\\sqrt{2}}(1\\pm i)$' },
        ],
        answer: '$\\pm\\frac{3}{\\sqrt{2}}(1\\pm i)$',
      },
    ],
    varsityTrap:
      '$\\sqrt[3]{a+ib}=x+iy$ প্রশ্নে $\\frac{a}{x}+\\frac{b}{y}=4(x^2-y^2)$ আর $\\frac{b}{y}-\\frac{a}{x}=2(x^2+y^2)$—যোগ আর বিয়োগ উল্টে ফেলো না!',
  },

  // =========================================================================
  // TYPE 61: সঞ্চারপথ ও জটিল মূলবিশিষ্ট সমীকরণ সমাধান
  // =========================================================================
  {
    id: 61,
    chapterId: 'ch03-complex',
    title: 'জটিল সঞ্চারপথ (বৃত্ত, রেখা, উপবৃত্ত) ও দ্বিঘাত সমীকরণ হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'GST', 'JnU', 'CU'],
    examTags: ['GST A 25-26', 'JU 25-26', 'RU C 25-26', 'JnU A 24-25', 'RU C 22-23'],
    solvingCards: [
      {
        id: 'm03c-t61-f1',
        label: 'বৃত্ত ও সরলরেখা চিট-কোড',
        latex:
          '\\begin{gathered} |z-z_0|=r,\\; z\\bar{z}=r^2 \\Rightarrow \\text{বৃত্ত} \\\\ |az+p|=|bz+q|\\;(a\\neq b) \\Rightarrow \\text{বৃত্ত} \\\\ |z-a|=|z-b| \\Rightarrow \\text{সরলরেখা} \\end{gathered}',
        note: 'দুপাশে $z$-এর সহগ সমান হলে সরলরেখা, অসমান হলে বৃত্ত!',
      },
      {
        id: 'm03c-t61-f2',
        label: 'উপবৃত্ত ও ক্ষেত্রফল $\\pi ab$',
        latex:
          '\\begin{gathered} |z-c|+|z+c| = 2a\\;(a>c) \\\\ \\Rightarrow \\text{উপবৃত্ত},\\quad b = \\sqrt{a^2-c^2} \\\\ \\text{ক্ষেত্রফল} = \\pi ab \\end{gathered}',
        note: 'পাইথাগোরীয় ত্রয়ীতে $(c,b,a)$ থেকেই ১ সেকেন্ডে $b$ পাও!',
      },
      {
        id: 'm03c-t61-f3',
        label: 'অনুবন্ধী মূলের দ্বিঘাত সমীকরণ',
        latex:
          '\\begin{gathered} \\text{মূল } p \\pm qi: \\\\ x^2 - 2px + (p^2+q^2) = 0 \\\\ {\\small x^2-2px+c=0 \\Rightarrow p\\pm i\\sqrt{c-p^2}} \\end{gathered}',
        note: 'বাস্তব অংশের দ্বিগুণ বিয়োগ, আর মডুলাসের বর্গ ধ্রুবপদ!',
      },
    ],
    speedShortcut:
      'সহগ সমান ($|z-a|=|z-b|$) = সরলরেখা; অসমান ($|3z-1|=2|z-2|$) = বৃত্ত; যোগ ($|z-c|+|z+c|=2a$) = উপবৃত্ত (ক্ষেত্রফল $\\pi a\\sqrt{a^2-c^2}$)!',
    smartLabel: 'সঞ্চারপথ ও দ্বিঘাত স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১ (বৃত্তের কেন্দ্র ও ব্যাসার্ধ): $|z-(h+ik)|=r$ হলে সরাসরি কেন্দ্র $(h,k)$ ও ব্যাসার্ধ $r$; আর $|kz-z_1|=r$ হলে $k$ দিয়ে ভাগ করে ব্যাসার্ধ $\\frac{r}{|k|}$!',
      'ধাপ ২ (অ্যাপোলোনিয়াস বৃত্ত vs সরলরেখা): $|az+p|=|bz+q|$ বা $|z+i|=|\\bar{z}+2|$—দুপাশে $x^2+y^2$-এর সহগ সমান হলে কেটে গিয়ে সরলরেখা, অসমান ($a\\neq b$) হলেই বৃত্ত!',
      'ধাপ ৩ (উপবৃত্তের ক্ষেত্রফল ৫-সেকেন্ডে): $|z+8|+|z-8|=20 \\Rightarrow c=8,\\; 2a=20\\Rightarrow a=10 \\Rightarrow b=\\sqrt{10^2-8^2}=6 \\Rightarrow$ ক্ষেত্রফল $= \\pi(10)(6) = 60\\pi$!',
      'ধাপ ৪ (অনুবন্ধী মূল থেকে দ্বিঘাত): মূল $5+3i$ হলে অপর মূল $5-3i \\Rightarrow x^2 - 2(5)x + (5^2+3^2) = x^2 - 10x + 34 = 0$!',
    ],
    whenAndUnits: [
      '$|z+1|=|z-1|$: $(-1,0)$ ও $(1,0)$-এর লম্ব সমদ্বিখণ্ডক সরাসরি $x=0$ অর্থাৎ $y$-অক্ষ!',
      '$|2z-1|=|z-2|$: $4(x^2+y^2)-4x+1 = x^2+y^2-4x+4 \\Rightarrow x^2+y^2=1$ (একক বৃত্ত)!',
      'বাস্তব সহগবিশিষ্ট দ্বিঘাত সমীকরণের একটি জটিল মূল $p+qi$ হলে অপর মূলটি অবশ্যই অনুবন্ধী $p-qi$!',
    ],
    backgroundConcept:
      'আর্গন্ড সমতলে মডুলাস হলো দূরত্ব; তাই জটিল সমীকরণকে $(x,y)$ দূরত্বের জ্যামিতিক সংজ্ঞায় পড়লেই বীজগণিত ছাড়াই বৃত্ত, সরলরেখা বা উপবৃত্ত চেনা যায়।',
    referenceTable: {
      title: 'জটিল সঞ্চারপথ ১-সেকেন্ড চিট-টেবিল ($z = x+iy$)',
      headers: ['জটিল সমীকরণ', 'জ্যামিতিক সঞ্চারপথ', 'দ্রুত তথ্য'],
      rows: [
        { cells: ['$|z - z_0| = r$ বা $z\\bar{z}=r^2$', 'বৃত্ত', 'কেন্দ্র $z_0$, ব্যাসার্ধ $r$'] },
        { cells: ['$|az+p| = |bz+q|\\;(|a|\\neq|b|)$', 'বৃত্ত', '$x^2+y^2$ কাটে না'] },
        { cells: ['$|z-a| = |z-b|$ বা $|z+i|=|\\bar{z}+2|$', 'সরলরেখা', '$x^2+y^2$ দুপাশে কাটে'] },
        { cells: ['$|z-c| + |z+c| = 2a\\;(a>c)$', 'উপবৃত্ত', '$b=\\sqrt{a^2-c^2}$, ক্ষেত্রফল $\\pi ab$'] },
        { cells: ['$\\big||z-c|-|z+c|\\big| = 2a\\;(a<c)$', 'অধিবৃত্ত', 'উপকেন্দ্র $(\\pm c, 0)$'] },
        { cells: ['$|z-z_0| = \\text{রেখা হতে দূরত্ব}$', 'পরাবৃত্ত', 'উৎকেন্দ্রিকতা $e=1$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 22-23',
        problem: '$z=x+iy$ হলে $|z+8|+|z-8|=20$-এর ক্ষেত্রফল কত?',
        steps: [
          { label: '$a, c$ ও $b$ নির্ণয়', content: '$2a=20 \\Rightarrow a=10$, $c=8 \\Rightarrow b = \\sqrt{10^2-8^2} = 6$' },
          { label: 'উপবৃত্তের ক্ষেত্রফল', content: '$\\text{Area} = \\pi ab = \\pi \\times 10 \\times 6 = 60\\pi$' },
        ],
        answer: '$60\\pi$',
      },
      {
        source: 'JnU A 15-16',
        problem: '$(5+3i)$ মূলবিশিষ্ট দ্বিঘাত সমীকরণ কোনটি?',
        steps: [
          { label: 'শর্টকাট সূত্র', content: '$x^2 - 2px + (p^2+q^2) = 0$, এখানে $p=5, q=3$' },
          { label: 'মান বসানো', content: '$x^2 - 10x + (25+9) = 0 \\Rightarrow x^2 - 10x + 34 = 0$' },
        ],
        answer: '$x^2 - 10x + 34 = 0$',
      },
    ],
    varsityTrap:
      '$|z+1|=|z-1|$ মানে $x=0$, যা $x$-অক্ষ নয় বরং **$y$-অক্ষ**—অক্ষ চেনার সময় কখনোই তাড়াহুড়োয় উল্টোটা দাগিয়ো না!',
  },
];
