import type { MathChapterMeta, MathTypeItem } from '../types';

export const CH07_TRIGONOMETRY_META: MathChapterMeta = {
  id: 'ch07-trigonometry',
  nameBn: 'সংযুক্ত ও যৌগিক কোণের ত্রিকোণমিতি',
  nameEn: 'Trigonometric Ratios of Associated & Compound Angles',
  paperInfo: '১ম পত্র · অধ্যায় ৭',
  examHighlight: '৩–৪ প্রশ্ন · মেমোরি হ্যাক ও ১০-সেকেন্ড শর্টকাট',
  typeCount: 9,
  shortDesc:
    'ASTC, ৪৫° ম্যাজিক, C±D ছন্দ, ২θ-৩θ-θ/২, ৬০° ট্রিপল, ধারা ও ত্রিভুজ — ৩৭ সেকেন্ডে দাগানোর ফুল শর্টকাট সিস্টেম',
};

export const CH07_TRIGONOMETRY_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 8: বড় কোণ, চতুর্ভাগ (ASTC) ও পূরক কোণ শর্টকাট
  // =========================================================================
  {
    id: 8,
    chapterId: 'ch07-trigonometry',
    title: 'বড় কোণ, চতুর্ভাগ (ASTC) ও পূরক কোণ শর্টকাট',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST', 'SUST'],
    examTags: ['JU 25-26', 'GST A 25-26', 'KhU B 25-26', 'RU C 24-25', 'DU A 03-04'],
    solvingCards: [
      {
        id: 'm7-t8-f1',
        label: 'ঋণাত্মক ও বড় কোণ',
        latex: '\\begin{gathered} \\cos(-\\theta)=\\cos\\theta \\\\ \\sin(-\\theta)=-\\sin\\theta \\\\ \\theta \\to \\theta \\bmod 360^\\circ \\end{gathered}',
        note: 'শুধু $\\cos,\\sec$ মাইনাস গিলে খায়; বাকি সবাই মাইনাস বাইরে আনে।',
      },
      {
        id: 'm7-t8-f2',
        label: '$90^\\circ$ গুণিতক ও পূরক',
        latex: '\\begin{gathered} (2k+1)\\tfrac{\\pi}{2}\\pm\\theta \\to \\text{সহ-অনুপাত} \\\\ \\sin A = \\cos B \\iff A+B = 90^\\circ \\end{gathered}',
        note: 'জোড় গুণিতকে অনুপাত একই; বিজোড়ে $\\sin\\leftrightarrow\\cos,\\; \\tan\\leftrightarrow\\cot$।',
      },
      {
        id: 'm7-t8-f3',
        label: '$n\\pi$ সাধারণ কোণ',
        latex: '\\sin\\!\\left(n\\pi + (-1)^n\\alpha\\right) = \\sin\\alpha',
        note: 'যেকোনো পূর্ণসংখ্যা $n$-এর জন্য মান সবসময় ধ্রুবক $\\sin\\alpha$।',
      },
    ],
    speedShortcut:
      'বড় কোণ থেকে $360^\\circ$-এর গুণিতক বাদ দাও; $\\sin A=\\cos B$ দেখলেই ৩ সেকেন্ডে $A+B=90^\\circ$ বসাও।',
    smartLabel: 'বড় কোণ ও ASTC স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: ঋণাত্মক কোণে আগে চিহ্ন বের করো—$\\cos(-\\theta)=\\cos\\theta$, আর $\\sin,\\tan$-এ $(-)$ সামনে আসবে।',
      'ধাপ ২: বড় কোণ থেকে $360^\\circ$ এর নিকটতম গুণিতক ($360, 720, 1080, 1440, 3600, 4320$) বাদ দাও।',
      'ধাপ ৩: মূল কোণটির চতুর্ভাগ দেখে ASTC ("অল স্টুডেন্টস টেক কফি") অনুযায়ী $+$ বা $-$ বসাও।',
      'ধাপ ৪: $\\sin(3x+10)=\\cos(2x-5)$ ধরনের প্রশ্নে সোজা $(3x+10)+(2x-5)=90$ কষে ৫ সেকেন্ডে $x$ বের করো।',
    ],
    whenAndUnits: [
      'দ্রুত মনে রাখো: $360\\times 2=720$, $\\times 4=1440$, $\\times 10=3600$, $\\times 12=4320$।',
      '$180^\\circ\\pm\\theta$ বা $360^\\circ-\\theta$-এ অনুপাত বদলায় না—তাই $90^\\circ$ নয়, $180^\\circ/360^\\circ$ ধরে ভাঙলে ভুল কম হয়।',
      '$\\sin(n\\pi+(-1)^n\\alpha)$ প্রশ্নে সময় বাঁচাতে সরাসরি $n=0$ বসিয়ে মান বের করে নাও!',
    ],
    backgroundConcept:
      'একক বৃত্তে প্রতি $360^\\circ$ ঘূর্ণনে বিন্দু একই অবস্থানে ফেরে এবং পূরক কোণে লম্ব ও ভূমি অদলবদল হয়।',
    referenceTable: {
      title: 'ASTC চতুর্ভাগ ও চিহ্ন (১ সেকেন্ড চার্ট)',
      headers: ['চতুর্ভাগ', 'কোণের সীমা', 'ধনাত্মক অনুপাত', 'রূপান্তর ফর্ম'],
      rows: [
        { cells: ['১ম (A)', '$0^\\circ - 90^\\circ$', 'সবগুলো ($+$)', '$\\theta$'] },
        { cells: ['২য় (S)', '$90^\\circ - 180^\\circ$', '$\\sin,\\; \\csc$', '$180^\\circ - \\theta$'] },
        { cells: ['৩য় (T)', '$180^\\circ - 270^\\circ$', '$\\tan,\\; \\cot$', '$180^\\circ + \\theta$'] },
        { cells: ['৪র্থ (C)', '$270^\\circ - 360^\\circ$', '$\\cos,\\; \\sec$', '$360^\\circ - \\theta$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: '$\\sin(3x + 10) = \\cos(2x - 5)$ হলে $x$ কত?',
        steps: [
          { label: 'পূরক শর্টকাট', content: '$(3x + 10) + (2x - 5) = 90 \\implies 5x + 5 = 90$' },
          { label: 'উত্তর', content: '$5x = 85 \\implies x = 17$' },
        ],
        answer: '$17$',
      },
      {
        source: 'KhU B 25-26',
        problem: '$\\tan(-1590^\\circ)$ এর মান কত?',
        steps: [
          { label: '$1440^\\circ$ বাদ দাও', content: '$-\\tan(1590^\\circ - 1440^\\circ) = -\\tan 150^\\circ$' },
          { label: '২য় চতুর্ভাগ', content: '$-(-\\tan 30^\\circ) = \\frac{1}{\\sqrt{3}}$' },
        ],
        answer: '$\\frac{1}{\\sqrt{3}}$',
      },
    ],
    varsityTrap:
      'চিহ্ন সবসময় **মূল (পরিবর্তনের আগের)** অনুপাত দেখে বসাতে হয়—রূপান্তরিত নতুন অনুপাত দেখে নয়!',
  },

  // =========================================================================
  // TYPE 9: পিথাগোরীয় অনুপাত, sec ± tan ও sin + csc = 2 ম্যাজিক
  // =========================================================================
  {
    id: 9,
    chapterId: 'ch07-trigonometry',
    title: 'পিথাগোরীয় অনুপাত, $\\sec\\pm\\tan$ ও $\\sin+\\csc=2$ ম্যাজিক',
    tier: 'high',
    varsityTags: ['RU', 'CU', 'JU', 'JnU', 'GST'],
    examTags: ['JnU A 25-26', 'CU A 25-26', 'RU C 24-25', 'CU A 24-25', 'JU A 23-24'],
    solvingCards: [
      {
        id: 'm7-t9-f1',
        label: '$\\sec\\theta \\pm \\tan\\theta$ ব্যস্তানুপাত',
        latex: '\\begin{gathered} \\sec\\theta \\pm \\tan\\theta = x^{\\pm 1} \\\\ \\sin\\theta = \\tfrac{x^2-1}{x^2+1},\\; \\csc\\theta = \\tfrac{x^2+1}{x^2-1} \\end{gathered}',
        note: 'যোগফল $x$ হলেই বিয়োগফল $1/x$—২ সেকেন্ডে উত্তর!',
      },
      {
        id: 'm7-t9-f2',
        label: '$\\sin+\\csc=2$ ঘাত ট্রিক',
        latex: '\\begin{gathered} \\sin\\theta + \\csc\\theta = 2 \\\\ \\implies \\sin^m\\theta + \\csc^n\\theta = 2 \\end{gathered}',
        note: 'যেকোনো ঘাত ($n, 10, 20, 21$) দিলেই উত্তর সরাসরি $2$।',
      },
      {
        id: 'm7-t9-f3',
        label: 'ট্রিপলেট ও ভগ্নাংশ হ্যাক',
        latex: '\\begin{gathered} \\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta} = \\frac{\\tan\\theta - 1}{\\tan\\theta + 1} \\\\ \\sqrt{\\frac{1-\\sin A}{1+\\sin A}} = \\sec A - \\tan A \\end{gathered}',
        note: '$\\tan\\theta = p/q$ দিলে সরাসরি $\\sin\\to p,\\; \\cos\\to q$ বসাও।',
      },
    ],
    speedShortcut:
      '$\\sin+\\csc=2$ বা $\\cos+\\sec=2$ দেখলেই যেকোনো ঘাতে উত্তর $2$; $\\sec+\\tan=x$ হলে $\\sin=\\frac{x^2-1}{x^2+1}$।',
    smartLabel: 'অনুপাত ও sec±tan স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: সমমাত্রিক ভগ্নাংশে $\\tan\\theta = \\frac{p}{q}$ দিলে অতিভুজ বের না করেই সরাসরি $\\sin\\theta \\to p,\\; \\cos\\theta \\to q$ বসাও।',
      'ধাপ ২: $(3,4,5)$ এবং $(5,12,13)$ ট্রিপলেট দেখলেই চিত্র ছাড়াই ১ সেকেন্ডে $\\sin,\\cos,\\sec$ লিখে ফেলো।',
      'ধাপ ৩: $\\sec\\theta + \\tan\\theta = x$ থেকে যোগ-বিয়োগ না করেই মুখস্থ বসাও: $\\sin\\theta = \\frac{x^2-1}{x^2+1}$, $\\cos\\theta = \\frac{2x}{x^2+1}$, $\\csc\\theta = \\frac{x^2+1}{x^2-1}$।',
      'ধাপ ৪: $\\frac{\\sin A}{1+\\cos A}+\\frac{\\cos A}{\\sin A}$ ধরনের অভেদে $A=30^\\circ$ বা $45^\\circ$ বসিয়ে ৩ সেকেন্ডে অপশন মেলানো যায়!',
    ],
    whenAndUnits: [
      'চতুর্ভাগ বলা না থাকলে $\\cos\\theta = \\frac{12}{13} \\implies \\tan\\theta = \\pm\\frac{5}{12}$ (দুটি চিহ্নই $\\pm$ নিতে হবে)।',
      'মনে রাখো: $\\frac{1}{\\sec\\theta+\\tan\\theta} = \\sec\\theta-\\tan\\theta$ এবং $\\frac{1}{\\csc\\theta+\\cot\\theta} = \\csc\\theta-\\cot\\theta$।',
      '$\\sqrt{\\frac{1+\\sin A}{1-\\sin A}} = \\sec A + \\tan A$, আর উপরে $(-)$ থাকলে $\\sec A - \\tan A$।',
    ],
    backgroundConcept:
      '$a + \\frac{1}{a} = 2 \\iff (a-1)^2 = 0 \\iff a = 1$ এবং $\\sec^2\\theta - \\tan^2\\theta = 1$ থেকেই সব ব্যস্তানুপাত শর্টকাট আসে।',
    solvedExamples: [
      {
        source: 'JnU A 25-26',
        problem: '$\\tan\\theta = \\frac{3}{4}$ হলে $\\frac{\\sin\\theta - \\cos\\theta}{\\sin\\theta + \\cos\\theta}$ কত?',
        steps: [
          { label: 'সরাসরি মান বসাও', content: '$\\sin\\theta \\to 3,\\; \\cos\\theta \\to 4 \\implies \\frac{3-4}{3+4} = -\\frac{1}{7}$' },
        ],
        answer: '$-\\frac{1}{7}$',
      },
      {
        source: 'RU C 20-21',
        problem: '$\\tan\\theta + \\sec\\theta = x$ হলে $\\sin\\theta$ কত?',
        steps: [
          { label: '৩-সেকেন্ড ফর্মুলা', content: '$\\sec\\theta+\\tan\\theta=x \\implies \\sin\\theta = \\frac{x^2-1}{x^2+1}$' },
        ],
        answer: '$\\frac{x^2-1}{x^2+1}$',
      },
    ],
    varsityTrap:
      '$\\cos\\theta = \\frac{12}{13}$ থেকে $\\tan\\theta$ চাইলে শুধু $+\\frac{5}{12}$ দাগিও না—চতুর্ভাগ না বলা থাকলে সঠিক উত্তর $\\pm\\frac{5}{12}$!',
  },

  // =========================================================================
  // TYPE 10: যৌগিক কোণ (A±B), 15°/75° ও tan 45° হ্যাক
  // =========================================================================
  {
    id: 10,
    chapterId: 'ch07-trigonometry',
    title: 'যৌগিক কোণ $(A\\pm B)$, $15^\\circ/75^\\circ$ ও $\\tan 45^\\circ$ হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JnU', 'GST', 'CU', 'JU'],
    examTags: ['RU C 25-26', 'JnU A 25-26', 'GST A 24-25', 'DU A 23-24', 'JU A 22-23'],
    solvingCards: [
      {
        id: 'm7-t10-f1',
        label: '$45^\\circ$ ম্যাজিক ফ্যামিলি',
        latex: '\\begin{gathered} A \\pm B = 45^\\circ \\\\ \\iff (1+\\tan A)(1\\pm\\tan B) = 2 \\end{gathered}',
        note: 'যোগ হলে দুটোই $(+)$, বিয়োগ হলে ২য়টি $(-)$—১ সেকেন্ডে $2$!',
      },
      {
        id: 'm7-t10-f2',
        label: '$\\tan(45^\\circ\\pm\\theta)$ রূপান্তর',
        latex: '\\begin{gathered} \\frac{1\\pm\\tan\\theta}{1\\mp\\tan\\theta} = \\frac{\\cos\\theta\\pm\\sin\\theta}{\\cos\\theta\\mp\\sin\\theta} \\\\ = \\tan(45^\\circ\\pm\\theta) \\end{gathered}',
        note: 'উপরের চিহ্নটাই $45^\\circ$-এর সাথে বসবে!',
      },
      {
        id: 'm7-t10-f3',
        label: '$15^\\circ$ ও $75^\\circ$ ফিক্সড মান',
        latex: '\\begin{gathered} \\sin 15^\\circ = \\cos 75^\\circ = \\frac{\\sqrt{3}-1}{2\\sqrt{2}} \\\\ \\cos 15^\\circ = \\sin 75^\\circ = \\frac{\\sqrt{3}+1}{2\\sqrt{2}} \\end{gathered}',
        note: 'ছোট কোণ $\\sin 15^\\circ$-এ $(-)$, বড় মান $\\cos 15^\\circ$-এ $(+)$।',
      },
    ],
    speedShortcut:
      '$A+B=45^\\circ$ হলে $(1+\\tan A)(1+\\tan B)=2$ ও $\\tan A+\\tan B+\\tan A\\tan B=1$; $A-B=45^\\circ$ হলে $B$ ঋণাত্মক ধরো।',
    smartLabel: 'যৌগিক কোণ ও ৪৫° ম্যাজিক স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $A+B=45^\\circ$ বা $A-B=45^\\circ$ দেখলেই সরাসরি $B=0^\\circ, A=45^\\circ$ বসিয়ে ৩ সেকেন্ডে উত্তর যাচাই করো!',
      'ধাপ ২: $\\tan A + \\tan B + \\tan A\\tan B$ (যেখানে $A+B=45^\\circ$) দেখলেই উত্তর $1$; আর $\\tan A - \\tan B - \\tan A\\tan B$ (যেখানে $A-B=45^\\circ$) দেখলেও উত্তর $1$!',
      'ধাপ ৩: $f(x)=\\frac{1-\\tan x}{1+\\tan x}=\\tan(\\frac{\\pi}{4}-x)$—এতে $x\\to \\frac{\\pi}{4}-x$ বসালে ফাংশন নিজেকে কেটে সরাসরি $\\tan x$ দেয়!',
      'ধাপ ৪: $\\tan 54^\\circ - \\tan 36^\\circ$ ধরনের পূরক বিয়োগে $\\tan A\\tan B=1$ হওয়ায় সরাসরি $2\\tan(A-B)$ বসাও।',
    ],
    whenAndUnits: [
      'মনে রাখার হ্যাক: $\\cos(A-B)$ সূত্রে মাঝখানে $(+)$, আর $\\cos(A+B)$-এ $(-)$—$\\cos$ সবসময় উল্টো চিহ্ন নেয়!',
      '$\\cos A = \\frac{5}{13}, \\cos B = \\frac{12}{13}$ হলে $A+B = 90^\\circ$ (একই ৫-১২-১৩ ত্রিভুজের দুই কোণ), তাই $\\sin(A+B)=1$!',
      '$\\cot\\alpha+\\cot\\beta=a,\\; \\tan\\alpha+\\tan\\beta=b \\implies \\cot(\\alpha+\\beta) = \\frac{1}{b} - \\frac{1}{a}$ (মুখস্থ রাখো)।',
    ],
    backgroundConcept:
      '$\\tan 45^\\circ = 1$ হওয়ায় $\\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B} = 1$ গুণ করলেই সব ৪৫° ফ্যামিলি শর্টকাট তৈরি হয়।',
    referenceTable: {
      title: '$15^\\circ$ ও $75^\\circ$ মেমোরি চার্ট (১ সেকেন্ড রিকল)',
      headers: ['কোণ', '$\\sin$', '$\\cos$', '$\\tan$'],
      rows: [
        { cells: ['$15^\\circ$', '$\\frac{\\sqrt{3}-1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3}+1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3}-1}{\\sqrt{3}+1} = 2-\\sqrt{3}$'] },
        { cells: ['$75^\\circ$', '$\\frac{\\sqrt{3}+1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3}-1}{2\\sqrt{2}}$', '$\\frac{\\sqrt{3}+1}{\\sqrt{3}-1} = 2+\\sqrt{3}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26, JU A 23-24',
        problem: '$f(x) = \\frac{1 - \\tan x}{1 + \\tan x}$ হলে $f\\left(\\frac{\\pi}{4} - x\\right)$ কত?',
        steps: [
          { label: 'রূপান্তর', content: '$f(x) = \\tan\\left(\\frac{\\pi}{4} - x\\right)$' },
          { label: '১-সেকেন্ড উত্তর', content: '$f\\left(\\frac{\\pi}{4}-x\\right) = \\tan\\left(\\frac{\\pi}{4}-(\\frac{\\pi}{4}-x)\\right) = \\tan x$' },
        ],
        answer: '$\\tan x$',
      },
      {
        source: 'RU H 14-15, RUET 10-11',
        problem: '$\\frac{\\cos 27^\\circ - \\cos 63^\\circ}{\\cos 27^\\circ + \\cos 63^\\circ}$ এর মান কত?',
        steps: [
          { label: 'পূরক বদল', content: '$\\cos 63^\\circ = \\sin 27^\\circ \\implies \\frac{\\cos 27^\\circ - \\sin 27^\\circ}{\\cos 27^\\circ + \\sin 27^\\circ}$' },
          { label: '৪৫° শর্টকাট', content: '$\\tan(45^\\circ - 27^\\circ) = \\tan 18^\\circ$' },
        ],
        answer: '$\\tan 18^\\circ$',
      },
    ],
    varsityTrap:
      '$\\frac{\\cos\\theta - \\sin\\theta}{\\cos\\theta + \\sin\\theta} = \\tan(45^\\circ - \\theta)$—লবে $\\sin$ আগে থাকলে কিন্তু চিহ্ন উল্টে যাবে!',
  },

  // =========================================================================
  // TYPE 11: যোগফল ↔ গুণফল (C±D) ও a sin x + b cos x শর্টকাট
  // =========================================================================
  {
    id: 11,
    chapterId: 'ch07-trigonometry',
    title: 'যোগফল $\\leftrightarrow$ গুণফল ($C\\pm D$) ও $\\sin\\theta+\\cos\\theta$ শর্টকাট',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'GST', 'CU', 'SUST'],
    examTags: ['RU C 25-26', 'KhU A 24-25', 'BUP 24-25', 'JU A 23-24', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm7-t11-f1',
        label: '$C\\pm D$ ছন্দ (SC·CS·CC·SS)',
        latex: '\\begin{gathered} S\\pm S = 2\\text{SC / }2\\text{CS} \\\\ C+C = 2\\text{CC},\\; C-C = 2\\text{SS}^* \\end{gathered}',
        note: 'মনে রাখো: S+S=2SC, S−S=2CS, C+C=2CC, C−C=2SS (D−C)।',
      },
      {
        id: 'm7-t11-f2',
        label: '$\\sin\\theta + \\cos\\theta$ সুপার হ্যাক',
        latex: '\\begin{gathered} \\sin\\theta + \\cos\\theta = \\sqrt{2}\\cos(45^\\circ\\!-\\theta) \\\\ \\sin A\\!+\\!\\cos A = \\sin B\\!+\\!\\cos B \\\\ \\implies A + B = \\tfrac{\\pi}{2} \\end{gathered}',
        note: '$\\theta$-কে $45^\\circ$ থেকে বিয়োগ করে $\\sqrt{2}\\cos$ বসাও!',
      },
      {
        id: 'm7-t11-f3',
        label: 'অনুপাত ও $120^\\circ$ ট্রিক',
        latex: '\\begin{gathered} \\frac{\\sin x + \\sin y}{\\cos x + \\cos y} = \\tan\\frac{x+y}{2} \\\\ \\sin x+\\sin(120^\\circ\\!+x) \\\\ = \\sin(x+60^\\circ) \\end{gathered}',
        note: 'সমান কোণযোগে $\\cos\\frac{x-y}{2}$ কেটে সরাসরি $\\tan\\frac{x+y}{2}$ মেলে।',
      },
    ],
    speedShortcut:
      '$\\sin A+\\cos A=\\sin B+\\cos B$ দেখলেই $A+B=\\frac{\\pi}{2}$; আর $\\sin\\theta+\\cos\\theta = \\sqrt{2}\\cos|45^\\circ-\\theta|$।',
    smartLabel: 'C±D ও sin+cos স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: ৪টি $C\\pm D$ সূত্র ভুলে গেলে শুধু প্রথম অক্ষর মনে রাখো—**S+S → SC, S−S → CS, C+C → CC, C−C → SS (উল্টো $D-C$)**; প্রথম কোণ $\\frac{C+D}{2}$, দ্বিতীয়টি $\\frac{C-D}{2}$।',
      'ধাপ ২: $\\sin\\theta + \\cos\\theta$ (যেমন $\\sin 20^\\circ+\\cos 20^\\circ$ বা $\\sin 65^\\circ+\\cos 65^\\circ$) দেখলেই $45^\\circ$ থেকে কোণের পার্থক্য নিয়ে $\\sqrt{2}\\cos(|45^\\circ-\\theta|)$ লিখে দাও!',
      'ধাপ ৩: $a=\\sin\\theta-\\sin\\phi,\\; b=\\cos\\theta-\\cos\\phi$ দিলে ভাগ করে $\\tan\\frac{\\theta+\\phi}{2}=-\\frac{b}{a}$, তাই $\\cos(\\theta+\\phi)=\\frac{a^2-b^2}{a^2+b^2}$।',
      'ধাপ ৪: $\\frac{\\sin 75^\\circ+\\sin 15^\\circ}{\\sin 75^\\circ-\\sin 15^\\circ} = \\tan\\frac{75+15}{2}\\cot\\frac{75-15}{2} = \\tan 45^\\circ\\cot 30^\\circ = \\sqrt{3}$।',
    ],
    whenAndUnits: [
      '$\\cos 40^\\circ + \\cos 80^\\circ + \\cos 160^\\circ = 0$ (৩ কোণের ব্যবধান $120^\\circ$ বা $60^\\circ+\\dots$ সম্পূরক হলেই শূন্য হয়)।',
      '$\\sin\\left(\\alpha - \\frac{\\pi}{6}\\right) + \\sin\\left(\\alpha + \\frac{5\\pi}{6}\\right) = 0$ — কারণ দুই কোণের পার্থক্য ঠিক $\\pi$ ($180^\\circ$)!',
      '$a\\sin x + b\\cos x$-এর সর্বোচ্চ মান $+\\sqrt{a^2+b^2}$, আর $F(x)=1+\\sqrt{\\sin^2 x+1}$-এ $\\sin^2 x_{\\max}=1$ বসাও।',
    ],
    backgroundConcept:
      'দুই কোণের পার্থক্য $180^\\circ$ হলে $\\sin(\\theta+180^\\circ)=-\\sin\\theta$ হওয়ায় যোগফল সরাসরি শূন্য হয়।',
    referenceTable: {
      title: '৪টি $C\\pm D$ সূত্রের মেমোরি হ্যাক (ভোলার সুযোগ নেই)',
      headers: ['রাশি', 'কোড', 'পূর্ণ সূত্র (আগে গড় $\\frac{C+D}{2}$, পরে অর্ধ-বিয়োগ $\\frac{C-D}{2}$)'],
      rows: [
        { cells: ['$\\sin C + \\sin D$', '2SC', '$2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$'] },
        { cells: ['$\\sin C - \\sin D$', '2CS', '$2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}$'] },
        { cells: ['$\\cos C + \\cos D$', '2CC', '$2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$'] },
        { cells: ['$\\cos C - \\cos D$', '2SS*', '$2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$ (লক্ষ্য করো: $D-C$!)'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26 (Shift-1)',
        problem: '$\\sin x - \\cos x = \\cos y - \\sin y$ হলে $x + y$ কত?',
        steps: [
          { label: 'সাজাও', content: '$\\sin x + \\sin y = \\cos x + \\cos y \\implies \\tan\\frac{x+y}{2} = 1$' },
          { label: '২-সেকেন্ড উত্তর', content: '$\\frac{x+y}{2} = \\frac{\\pi}{4} \\implies x + y = \\frac{\\pi}{2}$' },
        ],
        answer: '$\\frac{\\pi}{2}$',
      },
      {
        source: 'KhU B 24-25',
        problem: '$\\frac{1}{\\sin 10^\\circ} - \\frac{\\sqrt{3}}{\\cos 10^\\circ}$ এর মান কত?',
        steps: [
          { label: 'লসাগু ও কোণ রূপান্তর', content: '$\\frac{2(\\frac{1}{2}\\cos 10^\\circ - \\frac{\\sqrt{3}}{2}\\sin 10^\\circ)}{\\frac{1}{2}\\sin 20^\\circ} = \\frac{2\\cos 70^\\circ}{\\frac{1}{2}\\sin 20^\\circ}$' },
          { label: 'কাটাকাটি', content: '$\\cos 70^\\circ = \\sin 20^\\circ \\implies \\frac{2}{1/2} = 4$' },
        ],
        answer: '$4$',
      },
    ],
    varsityTrap:
      '$\\cos C - \\cos D$ সূত্রে শেষে $\\sin\\frac{D-C}{2}$ হয় (অর্থাৎ $C-D$ নয়!)—এখানেই ৯০% শিক্ষার্থী চিহ্ন ভুল করে।',
  },

  // =========================================================================
  // TYPE 12: গুণিতক কোণ (2θ, 3θ) ও tan θ রূপান্তর
  // =========================================================================
  {
    id: 12,
    chapterId: 'ch07-trigonometry',
    title: 'গুণিতক কোণ ($2\\theta, 3\\theta$) ও $\\tan\\theta$ রূপান্তর',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'SUST', 'JnU', 'CU'],
    examTags: ['JU 25-26', 'RU C 24-25', 'KhU A 24-25', 'RU C 23-24', 'SUST 15-16'],
    solvingCards: [
      {
        id: 'm7-t12-f1',
        label: '$2\\theta$ (সাইন–কস–ট্যান)',
        latex: '\\begin{gathered} \\sin 2\\theta = \\tfrac{2t}{1+t^2},\\; \\cos 2\\theta = \\tfrac{1-t^2}{1+t^2} \\\\ \\tan 2\\theta = \\tfrac{2t}{1-t^2} \\;\\;(t=\\tan\\theta) \\end{gathered}',
        note: 'তিনটাই $\\tan\\theta = t$ দিয়ে! $\\sin,\\cos$-এর হরে $(+)$, $\\tan$-এর হরে $(-)$।',
      },
      {
        id: 'm7-t12-f2',
        label: '$3\\theta$ মিরর হ্যাক (৩৪ / ৪৩)',
        latex: '\\begin{gathered} \\sin 3A = 3\\sin A - 4\\sin^3 A \\\\ \\cos 3A = 4\\cos^3 A - 3\\cos A \\end{gathered}',
        note: 'মনে রাখো: **সাইন ৩৪** ($3-4$), আর **কস ৪৩** ($4-3$)!',
      },
      {
        id: 'm7-t12-f3',
        label: 'ভার্সিটি ফিক্সড শর্টকাট',
        latex: '\\begin{gathered} x\\cos 2\\theta + y\\sin 2\\theta = x \\\\ \\cos 2\\theta = \\tfrac{1}{2}(x^2 + x^{-2}) \\end{gathered}',
        note: 'এই দুটি ভার্সিটিতে হুবহু আসে—দেখলেই ২ সেকেন্ডে দাগানো!',
      },
    ],
    speedShortcut:
      '$\\sin 2\\theta = \\frac{2t}{1+t^2},\\; \\cos 2\\theta = \\frac{1-t^2}{1+t^2},\\; \\tan 2\\theta = \\frac{2t}{1-t^2}$; আর $\\sin 3A$ হলো ৩৪, $\\cos 3A$ হলো ৪৩!',
    smartLabel: 'গুণিতক কোণ (2θ, 3θ) স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $\\cos 2\\theta$-এর ৩টি ফর্মই দরকারমতো নাও: $\\sin$ দিলে $1-2\\sin^2\\theta$, $\\cos$ দিলে $2\\cos^2\\theta-1$, $\\tan$ দিলে $\\frac{1-t^2}{1+t^2}$।',
      'ধাপ ২: $\\sin 4\\theta$ চাইলে প্রথমে $t=\\tan\\theta$ থেকে $\\sin 2\\theta, \\cos 2\\theta$ বের করে $2\\sin 2\\theta\\cos 2\\theta$ গুণ করো (যেমন $t=1/3 \\implies 2\\cdot\\frac{3}{5}\\cdot\\frac{4}{5}=\\frac{24}{25}$)।',
      'ধাপ ৩: $\\cos 20^\\circ=x$ দিয়ে $\\sin 40^\\circ$ চাইলে সরাসরি $2x\\sqrt{1-x^2}$ (মনে রাখো: $\\sqrt{1-x^2}$, কখনোই $\\sqrt{x^2-1}$ নয়!)।',
      'ধাপ ৪: $\\sin 10^\\circ = y$ দিলে $\\sin 30^\\circ = 3y - 4y^3 = \\frac{1}{2} \\implies 8y^3 - 6y + 1 = 0$ দিয়ে বড় বহুপদী ১ লাইনে শূন্য করো!',
    ],
    whenAndUnits: [
      '$\\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta} = \\cos 2\\theta$, আর উল্টোটি $\\frac{1+\\tan^2\\theta}{1-\\tan^2\\theta} = \\sec 2\\theta = \\frac{1}{2\\cos^2\\theta - 1}$।',
      '$\\sin^2\\theta - \\cos^2\\theta = -\\cos 2\\theta$ (চিহ্ন মাইনাস খেয়াল রেখো!)।',
      '$\\cos 4\\theta$ থেকে $\\cos 2\\theta$ চাইলে $2\\cos^2 2\\theta - 1 = \\cos 4\\theta$ বসাও।',
    ],
    backgroundConcept:
      '$\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ থেকে $\\sin^2+\\cos^2=1$ বসিয়েই দ্বিগুণ কোণের সব রূপ পাওয়া যায়।',
    referenceTable: {
      title: 'গুণিতক কোণের ৪টি দ্রুত ভ্যালু (মুখে মুখে উত্তর)',
      headers: ['দেওয়া আছে', '$\\sin 2\\theta$', '$\\cos 2\\theta$', '$\\tan 2\\theta$'],
      rows: [
        { cells: ['$\\tan\\theta = 1/2$', '$4/5$', '$3/5$', '$4/3$'] },
        { cells: ['$\\tan\\theta = 1/3$', '$3/5$', '$4/5$', '$3/4$'] },
        { cells: ['$\\tan\\theta = 3/4$', '$24/25$', '$7/25$', '$24/7$'] },
        { cells: ['$\\tan\\theta = 5/12$', '$120/169$', '$119/169$', '$120/119$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 23-24 (Group 1)',
        problem: '$\\tan\\theta = \\frac{1}{3}$ হলে $\\sin 4\\theta$ কত?',
        steps: [
          { label: '$2\\theta$ ভ্যালু', content: '$t=\\frac{1}{3} \\implies \\sin 2\\theta = \\frac{3}{5},\\; \\cos 2\\theta = \\frac{4}{5}$' },
          { label: '$\\sin 4\\theta$', content: '$2\\sin 2\\theta\\cos 2\\theta = 2\\times\\frac{3}{5}\\times\\frac{4}{5} = \\frac{24}{25}$' },
        ],
        answer: '$\\frac{24}{25}$',
      },
      {
        source: 'BUET 11-12, JU A 22-23',
        problem: '$\\cot\\theta = 2$ হলে $10\\sin 2\\theta - 6\\tan 2\\theta$ কত?',
        steps: [
          { label: 'টেবিল থেকে সরাসরি', content: '$\\tan\\theta=\\frac{1}{2} \\implies \\sin 2\\theta=\\frac{4}{5},\\; \\tan 2\\theta=\\frac{4}{3}$' },
          { label: 'হিসাব', content: '$10(\\frac{4}{5}) - 6(\\frac{4}{3}) = 8 - 8 = 0$' },
        ],
        answer: '$0$',
      },
    ],
    varsityTrap:
      '$\\sin 5^\\circ = p$ হলে $\\sin 10^\\circ = 2p\\sqrt{1-p^2}$—অপশনে ফাঁদ হিসেবে $2p\\sqrt{p^2-1}$ থাকে, চোখ খোলা রাখো!',
  },

  // =========================================================================
  // TYPE 13: উপগুণিতক কোণ (θ/2) ও 1 ± cos θ গোল্ডেন হ্যাক
  // =========================================================================
  {
    id: 13,
    chapterId: 'ch07-trigonometry',
    title: 'উপগুণিতক কোণ ($\\theta/2$) ও $1\\pm\\cos\\theta$ গোল্ডেন হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'CU', 'JU', 'GST'],
    examTags: ['RU C 24-25', 'JU A 23-24', 'FET 22-23', 'DU A 18-19', 'CU A 17-18'],
    solvingCards: [
      {
        id: 'm7-t13-f1',
        label: 'মাইনাস=সাইনাস, প্লাস=কস',
        latex: '\\begin{gathered} 1 - \\cos\\theta = 2\\sin^2\\frac{\\theta}{2} \\\\ 1 + \\cos\\theta = 2\\cos^2\\frac{\\theta}{2} \\end{gathered}',
        note: 'ত্রিকোণমিতি ও ক্যালকুলাসের সবচেয়ে দরকারি জোড়া সূত্র!',
      },
      {
        id: 'm7-t13-f2',
        label: '$\\tan(\\theta/2)$ ও $\\cot-\\tan$',
        latex: '\\begin{gathered} \\tan\\tfrac{\\theta}{2} = \\pm\\sqrt{\\tfrac{1-\\cos\\theta}{1+\\cos\\theta}} \\\\ \\cot\\tfrac{A}{2} - \\tan\\tfrac{A}{2} = 2\\cot A \\end{gathered}',
        note: '$\\frac{\\sin A}{1+\\cos A}$ এবং $\\frac{1-\\cos A}{\\sin A}$ দুটোই সরাসরি $\\tan\\frac{A}{2}$!',
      },
      {
        id: 'm7-t13-f3',
        label: 'নেস্টেড রুট ($\\pi/2^n$)',
        latex: '\\begin{gathered} \\cos\\frac{\\pi}{8} = \\frac{1}{2}\\sqrt{2+\\sqrt{2}} \\\\ \\sin\\frac{\\pi}{16} = \\frac{1}{2}\\sqrt{2-\\sqrt{2+\\sqrt{2}}} \\end{gathered}',
        note: '$\\frac{\\pi}{2^n}$-এ রুটের ভেতর $(n-1)$টি ২; $\\sin$-এ প্রথম চিহ্ন $(-)$!',
      },
    ],
    speedShortcut:
      'মনে রাখো: মাইনাস=সাইনাস ($1-\\cos=2\\sin^2$), প্লাস=কস ($1+\\cos=2\\cos^2$); আর $\\cot\\frac{A}{2}-\\tan\\frac{A}{2}=2\\cot A$।',
    smartLabel: 'উপগুণিতক কোণ (θ/2) স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $\\frac{\\sin A}{1+\\cos A} = \\frac{1-\\cos A}{\\sin A} = \\tan\\frac{A}{2}$—এই দুটি দেখলেই আলাদা না ভেবে সরাসরি $\\tan\\frac{A}{2}$ বসাও।',
      'ধাপ ২: $\\tan\\frac{\\theta}{2} = t$ দিলে $\\cos\\theta = \\frac{1-t^2}{1+t^2}$ এবং $\\sin\\theta = \\frac{2t}{1+t^2}$ (গুণিতক সূত্রের হুবহু অর্ধেক কোণ!)।',
      'ধাপ ৩: $8\\sin^4\\frac{\\theta}{2} - 8\\sin^2\\frac{\\theta}{2} + 1$ ধরনের বড় অভেদে $\\theta = 90^\\circ$ বা $60^\\circ$ বসিয়ে ৫ সেকেন্ডে অপশন টেস্ট করো!',
      'ধাপ ৪: $\\sin\\frac{\\pi}{2^n}$ বা $\\cos\\frac{\\pi}{2^n}$ চাইলে $\\frac{1}{2}$-এর পর $(n-1)$টা ২ রুটের ভেতরে বসাও; $\\cos$-এ সব $(+)$, $\\sin$-এ শুধু প্রথমটা $(-)$!',
    ],
    whenAndUnits: [
      '$\\cos^2(60^\\circ+A)+\\cos^2(60^\\circ-A) = 1 - \\frac{1}{2}\\cos 2A$ (দ্রুত যাচাই: $A=0^\\circ$ বসালে $\\frac{1}{4}+\\frac{1}{4}=\\frac{1}{2}$, অপশনেও $1-\\frac{1}{2}=\\frac{1}{2}$!)।',
      '$\\cot\\frac{A}{2} - \\tan\\frac{A}{2} = 2\\cot A$, আর যোগ করলে $\\cot\\frac{A}{2} + \\tan\\frac{A}{2} = 2\\csc A$।',
      '$\\cos\\theta$ দিয়ে $\\tan\\frac{\\theta}{2}$ চাইলে চতুর্ভাগ না বলা থাকলে অবশ্যই $\\pm$ চিহ্ন নাও।',
    ],
    backgroundConcept:
      '$\\cos\\theta = 1-2\\sin^2\\frac{\\theta}{2} = 2\\cos^2\\frac{\\theta}{2}-1$ থেকেই অর্ধেক কোণের সব শর্টকাট বের হয়।',
    solvedExamples: [
      {
        source: 'JU A 23-24 SET-M',
        problem: '$\\sin\\left(\\frac{\\pi}{2^4}\\right)$ এর মান কোনটি?',
        steps: [
          { label: 'নেস্টেড রুট হ্যাক', content: '$n=4 \\implies (4-1)=3$টি $2$ রুটে থাকবে; $\\sin$ তাই প্রথম চিহ্ন $(-)$' },
          { label: '২-সেকেন্ড উত্তর', content: '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$' },
        ],
        answer: '$\\frac{1}{2}\\sqrt{2 - \\sqrt{2 + \\sqrt{2}}}$',
      },
      {
        source: 'JU A 23-24 SET-P',
        problem: '$8\\sin^4\\frac{\\theta}{2} - 8\\sin^2\\frac{\\theta}{2} + 1$ সমান কোনটি?',
        steps: [
          { label: 'মান বসিয়ে ৩ সেকেন্ডে', content: '$\\theta=90^\\circ$ বসাও: $\\sin^2 45^\\circ=\\frac{1}{2} \\implies 8(\\frac{1}{4})-8(\\frac{1}{2})+1 = -1$' },
          { label: 'অপশন মিল', content: '$\\cos 2(90^\\circ) = \\cos 180^\\circ = -1 \\implies \\cos 2\\theta$' },
        ],
        answer: '$\\cos 2\\theta$',
      },
    ],
    varsityTrap:
      '$\\sin\\frac{\\pi}{2^n}$-এ শুধু **বাইরের প্রথম চিহ্নটি** $(-)$ হয়, ভেতরের সব চিহ্ন $(+)$ থাকে—সবগুলো $(-)$ দাগিও না!',
  },

  // =========================================================================
  // TYPE 14: 60° ± θ গুণফল ও cos θ cos 2θ ... চেইন ট্রিক
  // =========================================================================
  {
    id: 14,
    chapterId: 'ch07-trigonometry',
    title: '$60^\\circ\\pm\\theta$ গুণফল ও $\\cos\\theta\\cos 2\\theta\\dots$ চেইন ট্রিক',
    tier: 'medium',
    varsityTags: ['CU', 'JnU', 'RU', 'JU'],
    examTags: ['CU A 20-21', 'KhU A 18-19', 'JnU A 17-18', 'DU A 16-17', 'RU H 12-13'],
    solvingCards: [
      {
        id: 'm7-t14-f1',
        label: '$60^\\circ\\pm\\theta$ ট্রিপল ম্যাজিক',
        latex: '\\begin{gathered} \\sin\\theta\\sin(60^\\circ\\!-\\theta)\\sin(60^\\circ\\!+\\theta) \\\\ = \\tfrac{1}{4}\\sin 3\\theta \\;\\;(\\cos\\to\\tfrac{1}{4}\\cos 3\\theta) \\end{gathered}',
        note: 'সাইন ও কসে সামনে $\\frac{1}{4}$ বসে, কোণ হয় $3\\theta$!',
      },
      {
        id: 'm7-t14-f2',
        label: '$\\tan$ ট্রিপল ও পূরক গুণফল',
        latex: '\\begin{gathered} \\tan\\theta\\tan(60^\\circ\\!-\\theta)\\tan(60^\\circ\\!+\\theta) \\\\ = \\tan 3\\theta \\quad (\\tfrac{1}{4}\\text{ নেই!}) \\end{gathered}',
        note: '$\\tan$ ট্রিপলে $\\frac{1}{4}$ নেই—সরাসরি $\\tan 3\\theta$!',
      },
      {
        id: 'm7-t14-f3',
        label: 'ডাবল-অ্যাঙ্গেল কস চেইন',
        latex: '\\begin{gathered} \\cos\\theta\\cos 2\\theta\\cdots\\cos 2^{n-1}\\theta \\\\ = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta} \\end{gathered}',
        note: 'কোণ দ্বিগুণ হতে থাকলে $n$ পদের গুণফল $\\frac{\\sin 2^n\\theta}{2^n\\sin\\theta}$।',
      },
    ],
    speedShortcut:
      '$\\theta, 60^\\circ-\\theta, 60^\\circ+\\theta$ দেখলেই $\\sin/\\cos$-এ $\\frac{1}{4}f(3\\theta)$, $\\tan$-এ সরাসরি $\\tan 3\\theta$; আর $\\cos$ দ্বিগুণ চেইনে $\\frac{\\sin 2^n\\theta}{2^n\\sin\\theta}$।',
    smartLabel: '৬০° ট্রিপল ও কস চেইন স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: গুণফলে যদি $60^\\circ$ আলাদা করে থাকে (যেমন $\\cos 20^\\circ\\cos 40^\\circ\\cos 60^\\circ\\cos 80^\\circ$), তবে $\\cos 60^\\circ=\\frac{1}{2}$ আলাদা রেখে বাকি ৩টিতে $\\frac{1}{4}\\cos(3\\times 20^\\circ)=\\frac{1}{8}$ বসাও $\\implies \\frac{1}{16}$!',
      'ধাপ ২: $\\tan A\\tan B\\dots$ গুণফলে আগে খুঁজে দেখো কোন দুটির যোগফল $90^\\circ$—তাদের গুণফল $1$ করে বাদ দাও!',
      'ধাপ ৩: $9\\theta=\\pi$ হলে $\\cos\\theta\\cos 2\\theta\\cos 4\\theta = \\frac{\\sin 8\\theta}{8\\sin\\theta} = \\frac{\\sin(\\pi-\\theta)}{8\\sin\\theta} = \\frac{1}{8}$।',
      'ধাপ ৪: $\\cot\\theta\\cot 3\\theta\\dots\\cot 19\\theta$ ($\\theta=\\frac{\\pi}{20}$)-এ প্রথম ৫ পদ (১ম চতুর্ভাগ) $=1$, শেষ ৫ পদ (২য় চতুর্ভাগ) $=(-1)^5 = -1$।',
    ],
    whenAndUnits: [
      'বিখ্যাত ভার্সিটি মুখস্থ ভ্যালু: $\\cos 20^\\circ\\cos 40^\\circ\\cos 60^\\circ\\cos 80^\\circ = \\frac{1}{16}$, $\\sin 20^\\circ\\sin 40^\\circ\\sin 60^\\circ\\sin 80^\\circ = \\frac{3}{16}$।',
      '$\\tan 20^\\circ\\tan 40^\\circ\\tan 80^\\circ = \\tan 60^\\circ = \\sqrt{3}$; আর $\\tan 10^\\circ\\tan 50^\\circ\\tan 70^\\circ = \\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$।',
      '$\\cos$ চেইনে পদসংখ্যা $n$ ঠিকমতো গোনো: $\\theta, 2\\theta, 4\\theta$ মানে $n=3 \\implies 2^3=8$।',
    ],
    backgroundConcept:
      '$\\cos$ চেইনকে $2\\sin\\theta$ দিয়ে গুণ ও ভাগ করলে পরপর $\\sin 2\\theta, \\sin 4\\theta, \\dots$ হয়ে চেইনটি ভেঙে যায়।',
    referenceTable: {
      title: 'ভার্সিটি হিট-লিস্ট গুণফল (২ সেকেন্ডে উত্তর)',
      headers: ['গুণফল রাশি', 'সূত্র প্রয়োগ', 'সরাসরি উত্তর'],
      rows: [
        { cells: ['$\\tan 20^\\circ\\tan 40^\\circ\\tan 80^\\circ$', '$\\tan(3\\times 20^\\circ)$', '$\\sqrt{3}$'] },
        { cells: ['$\\cos 20^\\circ\\cos 40^\\circ\\cos 60^\\circ\\cos 80^\\circ$', '$\\frac{1}{2}\\cdot\\frac{1}{4}\\cos 60^\\circ$', '$\\frac{1}{16}$'] },
        { cells: ['$\\sin 10^\\circ\\sin 50^\\circ\\sin 70^\\circ$', '$\\frac{1}{4}\\sin 30^\\circ$', '$\\frac{1}{8}$'] },
        { cells: ['$\\cos\\frac{\\pi}{9}\\cos\\frac{2\\pi}{9}\\cos\\frac{4\\pi}{9}$', '$\\frac{\\sin(8\\pi/9)}{8\\sin(\\pi/9)}$', '$\\frac{1}{8}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 20-21',
        problem: '$\\cos 20^\\circ\\cos 40^\\circ\\cos 60^\\circ\\cos 80^\\circ$ কত?',
        steps: [
          { label: '$60^\\circ$ আলাদা করো', content: '$\\cos 60^\\circ \\times (\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ)$' },
          { label: 'ট্রিপল শর্টকাট', content: '$\\frac{1}{2} \\times \\frac{1}{4}\\cos 60^\\circ = \\frac{1}{8}\\times\\frac{1}{2} = \\frac{1}{16}$' },
        ],
        answer: '$\\frac{1}{16}$',
      },
      {
        source: 'DU A 16-17',
        problem: '$9\\theta = \\pi$ হলে $\\cos\\theta\\cos 2\\theta\\cos 4\\theta$ কত?',
        steps: [
          { label: 'কস চেইন ($n=3$)', content: '$\\frac{\\sin 8\\theta}{8\\sin\\theta} = \\frac{\\sin(\\pi - \\theta)}{8\\sin\\theta} = \\frac{1}{8}$' },
        ],
        answer: '$\\frac{1}{8}$',
      },
    ],
    varsityTrap:
      '$\\tan$ ট্রিপলে $\\frac{1}{4}$ গুণ করে ফেলো না—$\\sin/\\cos$-এ $\\frac{1}{4}$ ভাগ হয়ে কেটে $\\tan$-এ শুধু $\\tan 3\\theta$ থাকে!',
  },

  // =========================================================================
  // TYPE 15: ত্রিকোণমিতিক ধারা (sin²/cos² জোড়া ও সমষ্টি)
  // =========================================================================
  {
    id: 15,
    chapterId: 'ch07-trigonometry',
    title: 'ত্রিকোণমিতিক ধারা ($\\sin^2/\\cos^2$ জোড়া ও সমষ্টি)',
    tier: 'medium',
    varsityTags: ['RU', 'JU', 'CU', 'GST'],
    examTags: ['KhU B 24-25', 'FET 20-21', 'RU H 11-12', 'DU A 08-09', 'DU A 06-07'],
    solvingCards: [
      {
        id: 'm7-t15-f1',
        label: 'পূরক বর্গ জোড়া = ১',
        latex: '\\begin{gathered} A + B = 90^\\circ \\\\ \\sin^2 A + \\sin^2 B = 1 \\\\ \\cos^2 A + \\cos^2 B = 1 \\end{gathered}',
        note: 'যোগফল $90^\\circ$ এমন প্রতি জোড়া $= 1$—হিসাব ছাড়াই জোড়া গোনো!',
      },
      {
        id: 'm7-t15-f2',
        label: 'সমান্তর বর্গ ধারা শর্টকাট',
        latex: 'S = \\frac{N_{\\text{জোড়া}}}{2} + \\text{বিশেষ পদ}',
        note: '$\\sin^2 90^\\circ=1,\\; \\cos^2 180^\\circ=1,\\; \\sin^2 45^\\circ=\\frac{1}{2}$ আলাদা যোগ করো।',
      },
      {
        id: 'm7-t15-f3',
        label: '$\\pi$-ব্যবধানের পর্যায় ধারা',
        latex: '\\begin{gathered} \\cos\\theta + \\cos(\\pi+\\theta) + \\dots \\\\ (2n\\text{ পদ}) = 0 \\end{gathered}',
        note: 'প্রতি জোড়া পদ বিপরীত চিহ্নে কাটাকাটি হয়ে শূন্য দেয়।',
      },
    ],
    speedShortcut:
      '$A+B=90^\\circ$ বা $\\frac{\\pi}{2}$ দেখলেই $\\sin^2 A+\\sin^2 B=1$; পুরো ধারায় জোড়া গুনে ৫ সেকেন্ডে সমষ্টি বের করো!',
    smartLabel: 'ত্রিকোণমিতিক ধারা স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: $\\sin^2 10^\\circ + \\sin^2 20^\\circ + \\dots + \\sin^2 90^\\circ$ ধারায় $90^\\circ$ বাদে ৮টি পদ আছে ($10+80, 20+70, 30+60, 40+50$) $\\implies 4$ জোড়া $+ \\sin^2 90^\\circ(1) = 5$।',
      'ধাপ ২: রেডিয়ান ধারায় ($\\frac{\\pi}{7}, \\frac{5\\pi}{14}, \\frac{8\\pi}{7}, \\frac{9\\pi}{14}$) স্থূলকোণকে $\\pi\\pm\\theta$ দিয়ে সূক্ষ্মকোণে নামাও, তারপর যোগফল $\\frac{\\pi}{2}$ জোড়া বানাও।',
      'ধাপ ৩: $\\cos^2 30^\\circ + \\cos^2 60^\\circ + \\dots + \\cos^2 180^\\circ$-এ $30^\\circ+60^\\circ\\to 1$, $120^\\circ+150^\\circ\\to 1$, $\\cos^2 90^\\circ=0$, $\\cos^2 180^\\circ=1 \\implies 3$।',
    ],
    whenAndUnits: [
      'মনে রাখো: $\\sin^2(180^\\circ-\\theta) = \\sin^2\\theta$ এবং $\\cos^2(180^\\circ-\\theta) = \\cos^2\\theta$ (বর্গ থাকায় মাইনাস নেই!)।',
      'সমান্তর ধারার পদসংখ্যা $= \\frac{\\text{শেষ} - \\text{প্রথম}}{\\text{অন্তর}} + 1$।',
      'বিজোড় সংখ্যক পূরক পদ থাকলে মাঝের পদটি সবসময় $45^\\circ$ হয়, যার বর্গের মান $\\frac{1}{2}$।',
    ],
    backgroundConcept:
      '$\\sin(90^\\circ-A)=\\cos A$ হওয়ায় $\\sin^2 A + \\sin^2(90^\\circ-A) = \\sin^2 A + \\cos^2 A = 1$।',
    solvedExamples: [
      {
        source: 'DU A 08-09, DU A 04-05',
        problem: '$\\sin^2 10^\\circ + \\sin^2 20^\\circ + \\dots + \\sin^2 80^\\circ + \\sin^2 90^\\circ$ কত?',
        steps: [
          { label: 'পূরক জোড়া', content: '$10^\\circ$ থেকে $80^\\circ$ পর্যন্ত ৮টি পদ $= 4$ জোড়া $= 4$' },
          { label: 'শেষ পদ যোগ', content: '$4 + \\sin^2 90^\\circ = 4 + 1 = 5$' },
        ],
        answer: '$5$',
      },
      {
        source: 'KhU B 24-25',
        problem: '$\\sin^2\\frac{\\pi}{7}+\\sin^2\\frac{5\\pi}{14}+\\sin^2\\frac{8\\pi}{7}+\\sin^2\\frac{9\\pi}{14}$ কত?',
        steps: [
          { label: 'জোড়া মেলাও', content: '$\\frac{\\pi}{7}+\\frac{5\\pi}{14}=\\frac{\\pi}{2} \\to 1$; $\\sin^2\\frac{8\\pi}{7}=\\sin^2\\frac{\\pi}{7},\\; \\sin^2\\frac{9\\pi}{14}=\\sin^2\\frac{5\\pi}{14} \\to 1$' },
          { label: 'যোগফল', content: '$1 + 1 = 2$' },
        ],
        answer: '$2$',
      },
    ],
    varsityTrap:
      'শেষ পদ $90^\\circ$ বা $180^\\circ$ বাদ দিয়ে জোড়া গুনতে হয়—নইলে পদসংখ্যা ভুল করে $\\frac{9}{2}=4.5$ দিয়ে ভুল উত্তর আসবে!',
  },

  // =========================================================================
  // TYPE 16: ত্রিভুজের সাইন–কোসাইন সূত্র, পরিব্যাসার্ধ ও ত্রিভুজ চেনা
  // =========================================================================
  {
    id: 16,
    chapterId: 'ch07-trigonometry',
    title: 'ত্রিভুজের সাইন–কোসাইন সূত্র, পরিব্যাসার্ধ ও ত্রিভুজ চেনা',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'GST'],
    examTags: ['KhU A 25-26', 'JU A 24-25', 'DU A 24-25', 'JU A 23-24', 'RU C 22-23'],
    solvingCards: [
      {
        id: 'm7-t16-f1',
        label: 'সাইন সূত্র ও পরিব্যাসার্ধ',
        latex: '\\begin{gathered} \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R \\\\ \\text{সমবাহু বাহু } a = \\sqrt{3}R \\end{gathered}',
        note: 'একক বৃত্তে ($R=1$) অন্তর্লিখিত সমবাহু ত্রিভুজের বাহু সরাসরি $\\sqrt{3}$।',
      },
      {
        id: 'm7-t16-f2',
        label: 'কোসাইন সূত্র ও ৬০°/১২০° হ্যাক',
        latex: '\\begin{gathered} \\cos C = \\frac{a^2 + b^2 - c^2}{2ab} \\\\ 3,5,7 \\to 120^\\circ \\;\\vert\\; 3bc \\to 60^\\circ \\end{gathered}',
        note: 'সবচেয়ে বড় বাহুর বিপরীত কোণই বৃহত্তম কোণ!',
      },
      {
        id: 'm7-t16-f3',
        label: 'সমকোণী চেনা ও ক্ষেত্রফল',
        latex: '\\begin{gathered} \\cos A\\!+\\!\\cos B = \\sin C \\to 90^\\circ \\\\ \\Delta = \\sqrt{s(s\\!-\\!a)(s\\!-\\!b)(s\\!-\\!c)} \\end{gathered}',
        note: 'সমকোণীতে $\\cos^2 A+\\cos^2 B+\\cos^2 C=1$; $s=\\frac{a+b+c}{2}$।',
      },
    ],
    speedShortcut:
      'বাহু $3,5,7$ দেখলেই কোণ $120^\\circ$; $(a+b+c)(b+c-a)=3bc$ বা $\\frac{1}{a+c}+\\frac{1}{b+c}=\\frac{3}{a+b+c}$ দেখলেই কোণ $60^\\circ$!',
    smartLabel: 'ত্রিভুজের সূত্রাবলি স্মার্ট প্র্যাকটিস',
    shortcutBreakdown: [
      'ধাপ ১: বাহু $a,b,c$ দিয়ে কোণের ধরন চাইলে সবচেয়ে বড় বাহু $c$ ধরে চেক করো: $a^2+b^2=c^2 \\implies$ সমকোণী, $< c^2 \\implies$ স্থূলকোণী, $> c^2 \\implies$ সূক্ষ্মকোণী।',
      'ধাপ ২: $(a+b+c)(b+c-a)=3bc$ মানে $(b+c)^2-a^2=3bc \\implies b^2+c^2-a^2=bc \\implies \\cos A=\\frac{1}{2} \\implies 60^\\circ$।',
      'ধাপ ৩: $\\triangle ABC$-এ $\\cos A+\\cos B=\\sin C$ বা $\\cos A=\\sin B-\\cos C$ দেখলেই ১ সেকেন্ডে সমকোণী দাগাও (যাচাই: $A=90^\\circ, B+C=90^\\circ$ বসাও!)।',
      'ধাপ ৪: $A+B+C=\\frac{\\pi}{2}$ হলে $\\cot B+\\cot C = \\frac{\\sin(B+C)}{\\sin B\\sin C} = \\frac{\\cos A}{\\sin B\\sin C}$—তাই $\\sin B\\sin C=-\\sin A$ হলে যোগফল $0$।',
    ],
    whenAndUnits: [
      'সমকোণী ত্রিভুজের চেনা ট্রিপলেট: $(3,4,5),\\; (5,12,13),\\; (8,15,17),\\; (7,24,25)$।',
      'স্থূলকোণী $120^\\circ$-এর ফেমাস ট্রিপলেট: $(3,5,7)$ এবং $(7,8,13)$ (বৃহত্তম বাহুর বিপরীত কোণ $120^\\circ$)!',
      'বাহুর অনুপাত $a:b:c = 3:7:5$ দিলে বাহুগুলো সরাসরি $3, 7, 5$ ধরে কোসাইন সূত্র বসাও।',
    ],
    backgroundConcept:
      'পরিবৃত্তের ব্যাস $2R$ হওয়ায় যেকোনো জ্যা $a = 2R\\sin A$, এবং কোসাইন সূত্র পিথাগোরাসের সাধারণ রূপ।',
    referenceTable: {
      title: 'ভার্সিটি ত্রিভুজ সুপার মেমোরি টেবিল (২ সেকেন্ড উত্তর)',
      headers: ['প্রশ্নের শর্ত', 'তাৎক্ষণিক ফলাফল', 'মনে রাখার সূত্র'],
      rows: [
        { cells: ['বাহু $3, 5, 7$ (বা অনুপাত $3:7:5$)', 'বৃহত্তম কোণ $= 120^\\circ$', '$\\cos = \\frac{9+25-49}{30}=-\\frac{1}{2}$'] },
        { cells: ['$(a+b+c)(b+c-a)=3bc$', '$A = 60^\\circ$', '$b^2+c^2-a^2=bc$'] },
        { cells: ['$\\frac{1}{a+c}+\\frac{1}{b+c}=\\frac{3}{a+b+c}$', '$C = 60^\\circ$', '$a^2+b^2-c^2=ab$'] },
        { cells: ['$\\cos A+\\cos B=\\sin C$', 'সমকোণী ত্রিভুজ', '$\\cos^2 A+\\cos^2 B+\\cos^2 C=1$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'DU A 24-25, JU A 23-24',
        problem: 'ত্রিভুজের বাহু $3, 5, 7$ হলে বৃহত্তম কোণ কত?',
        steps: [
          { label: 'কোসাইন সূত্র', content: '$\\cos C = \\frac{3^2+5^2-7^2}{2\\cdot 3\\cdot 5} = \\frac{-15}{30} = -\\frac{1}{2}$' },
          { label: 'উত্তর', content: '$C = 120^\\circ$' },
        ],
        answer: '$120^\\circ$',
      },
      {
        source: 'JU A 24-25 [Set: 4]',
        problem: 'বাহু $5, 6, 7$ একক হলে ত্রিভুজের ক্ষেত্রফল কত?',
        steps: [
          { label: 'অর্ধপরিসীমা', content: '$s = \\frac{5+6+7}{2} = 9$' },
          { label: 'হেরন সূত্র', content: '$\\Delta = \\sqrt{9\\times 4\\times 3\\times 2} = 6\\sqrt{6}$' },
        ],
        answer: '$6\\sqrt{6}$',
      },
    ],
    varsityTrap:
      '$a:b:c = 3:7:5$ প্রশ্নে $b=7$ হলো বৃহত্তম বাহু, তাই $B$ কোণ বের করার সময় $7^2$ বিয়োগ করতে হবে—$c^2$ নয়!',
  },
];
