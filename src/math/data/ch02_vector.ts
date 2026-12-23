import type { MathChapterMeta, MathTypeItem } from '../types';

/**
 * Higher Math 1st Paper — Chapter 2: ভেক্টর (Vector)
 * Strictly Varsity 'A' Unit (JnU, JU, RU, GST, SUST, CU) — ZERO Agri.
 * Follows src/math/MATH_INSTRUCTION.md & src/engine/DETAILS_DRAWER_INSTRUCTION.md:
 * 99% Formula, 5-10 sec Exam Shortcuts, Calculator-Free Fast Calculation & Ultra-Crisp Details.
 */
export const CH02_VECTOR_META: MathChapterMeta = {
  id: 'ch02-vector',
  nameBn: 'ভেক্টর',
  nameEn: 'Vector',
  paperInfo: '১ম পত্র · অধ্যায় ২',
  examHighlight: '১–২ প্রশ্ন · মধ্যবর্তী কোণ, লম্ব-সমান্তরাল, ডট-ক্রস, অভিক্ষেপ ও সমতলীয় শর্ত',
  shortDesc:
    'মান ও অন্তর্ভুক্ত কোণ, লম্ব-সমান্তরাল ভেক্টর ও একক ভেক্টর, ডট-ক্রস গুণন ও tanθ শর্টকাট, স্কেলার অভিক্ষেপ ও উপাংশ, ভেক্টর যোগ-বিয়োগ, জ্যামিতি ও সমতলীয় নির্ণায়ক',
  typeCount: 5,
};

export const CH02_VECTOR_TYPES: MathTypeItem[] = [
  // =========================================================================
  // TYPE 82: মান ও অন্তর্ভুক্ত কোণ নির্ণয় শর্টকাট
  // =========================================================================
  {
    id: 82,
    chapterId: 'ch02-vector',
    title: 'মান ও অন্তর্ভুক্ত কোণ নির্ণয় ($\\theta$, $0^\\circ$, $90^\\circ$)',
    tier: 'high',
    varsityTags: ['JnU', 'RU', 'CU', 'GST', 'JU'],
    examTags: ['RU C 22-23', 'RU C 19-20', 'CU A 18-19', 'DU A 18-19', 'JnU A 16-17'],
    solvingCards: [
      {
        id: 'm02-t82-f1',
        label: 'মধ্যবর্তী কোণ (ডট সূত্র)',
        latex:
          '{\\footnotesize \\begin{gathered} \\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|\\,|\\vec{B}|} = \\frac{a_1 b_1 + a_2 b_2 + a_3 b_3}{\\sqrt{\\sum a_i^2}\\,\\sqrt{\\sum b_i^2}} \\\\ \\vec{B} = k\\vec{A}\\;(k>0) \\Rightarrow 0^\\circ \\;\\vert\\; (k<0) \\Rightarrow 180^\\circ \\end{gathered}}',
        note: 'আগে সহগ অনুপাত দেখো — মিললে ২ সেকেন্ডেই $0^\\circ$ বা $180^\\circ$!',
      },
      {
        id: 'm02-t82-f2',
        label: 'যোগ-বিয়োগ লম্ব হ্যাক ($90^\\circ$)',
        latex:
          '{\\footnotesize \\begin{gathered} |\\vec{p}| = |\\vec{q}| \\iff (\\vec{p}+\\vec{q}) \\perp (\\vec{p}-\\vec{q}) \\\\ \\implies \\theta = 90^\\circ \\\\ (24,7)\\text{ ও }(20,15) \\text{ উভয়ের মান } = 25 \\end{gathered}}',
        note: 'দুই ভেক্টরের মান সমান হলেই $(\\vec{p}+\\vec{q})$ ও $(\\vec{p}-\\vec{q})$ লম্ব!',
      },
      {
        id: 'm02-t82-f3',
        label: 'অক্ষের সাথে দিক কোসাইন',
        latex:
          '{\\footnotesize \\begin{gathered} \\cos\\alpha = \\frac{a_x}{|\\vec{A}|},\\quad \\cos\\beta = \\frac{a_y}{|\\vec{A}|} \\\\ \\cos\\gamma = \\frac{a_z}{|\\vec{A}|},\\quad \\sum\\cos^2\\alpha = 1 \\end{gathered}}',
        note: 'অক্ষের কোণ চাইলে সেই উপাংশ $\\div$ মোট মান!',
      },
    ],
    speedShortcut:
      '$\\vec{B}=k\\vec{A}\\;(k>0)\\Rightarrow 0^\\circ$; $|\\vec{p}|=|\\vec{q}|\\Rightarrow (\\vec{p}\\pm\\vec{q})$ কোণ $90^\\circ$; ডট চিহ্ন দেখেই অপশন কাটো!',
    smartLabel: 'কোণ ও মান স্মার্ট',
    mustKnowSummary: [
      '**১-সেকেন্ড অনুপাত চেক:** $\\frac{b_1}{a_1}=\\frac{b_2}{a_2}=\\frac{b_3}{a_3}=k$ হলে $k>0 \\Rightarrow 0^\\circ$ এবং $k<0 \\Rightarrow 180^\\circ$।',
      '**সমান মান হ্যাক:** $|\\vec{p}|=|\\vec{q}|$ হলে $(\\vec{p}+\\vec{q})\\cdot(\\vec{p}-\\vec{q}) = |\\vec{p}|^2-|\\vec{q}|^2 = 0 \\Rightarrow$ কোণ সরাসরি $90^\\circ$।',
      '**চিহ্ন দিয়ে অপশন বাদ:** $\\vec{A}\\cdot\\vec{B} < 0$ হলে $\\cos^{-1}$-এর ভেতর অবশ্যই ঋণাত্মক (স্থূলকোণ) থাকবে — ধনাত্মক অপশন বাদ দাও।',
      '**লুপ্ত উপাংশ = ০:** $2\\hat{i}-3\\hat{k}$-এ $\\hat{j}$-এর সহগ $0$, মান $\\sqrt{2^2+(-3)^2}=\\sqrt{13}$ (বর্গে মাইনাস প্লাস হয়)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১: আগে দেখো একটি ভেক্টর অন্যটির গুণিতক কি না ($0^\\circ/180^\\circ$) বা মান সমান কি না ($90^\\circ$)।',
      'ধাপ ২: না হলে শুধু লবে ডট গুণফল বের করে চিহ্ন ($+$, $-$, $0$) মিলিয়ে অর্ধেক অপশন বাদ দাও।',
      'ধাপ ৩: হরে $\\sqrt{\\sum a_i^2}\\sqrt{\\sum b_i^2}$ বসালেই $\\cos^{-1}(\\dots)$ রেডি।',
    ],
    whenAndUnits: [
      'একই অক্ষের ধনাত্মক ভেক্টর ($6\\hat{i}, 7\\hat{i}$) $\\Rightarrow 0^\\circ$; বিপরীত চিহ্ন ($6\\hat{i}, -7\\hat{i}$) $\\Rightarrow 180^\\circ$।',
      'পিথাগোরাস ত্রয়ী মনে রাখো: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$, $(15,20,25)$।',
    ],
    backgroundConcept:
      '$\\vec{A}\\cdot\\vec{B} = |\\vec{A}||\\vec{B}|\\cos\\theta$ থেকেই কোণ ও দিক-কোসাইনের সব শর্টকাট আসে।',
    referenceTable: {
      title: 'কোণ নির্ণয়ের ৪টি তাৎক্ষণিক কেস',
      headers: ['শর্ত / প্যাটার্ন', 'মধ্যবর্তী কোণ $\\theta$', 'দ্রুত উদাহরণ'],
      rows: [
        { cells: ['$\\vec{B} = k\\vec{A}\\;(k>0)$', '$0^\\circ$', '$(2,-1,3)$ ও $(4,-2,6)$'] },
        { cells: ['$\\vec{B} = k\\vec{A}\\;(k<0)$', '$180^\\circ$', '$6\\hat{i}$ ও $-7\\hat{i}$'] },
        { cells: ['$|\\vec{p}|=|\\vec{q}|$ হলে $\\vec{p}\\pm\\vec{q}$', '$90^\\circ$', '$(24,7)$ ও $(20,15)$'] },
        { cells: ['$\\hat{i}+\\hat{j}$ ও $\\hat{j}+\\hat{k}$', '$\\cos^{-1}(\\frac{1}{2}) = 60^\\circ$', 'শুধু ১টি অক্ষ কমন'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 18-19',
        problem: '$\\vec{p}=24\\hat{i}+7\\hat{j}$ এবং $\\vec{q}=20\\hat{i}+15\\hat{j}$ হলে $(\\vec{p}+\\vec{q})$ ও $(\\vec{p}-\\vec{q})$-এর মধ্যবর্তী কোণ কত?',
        steps: [
          { label: 'মান চেক', content: '$|\\vec{p}|=\\sqrt{576+49}=25$, $|\\vec{q}|=\\sqrt{400+225}=25$' },
          { label: 'শর্টকাট', content: '$|\\vec{p}|=|\\vec{q}| \\Rightarrow (\\vec{p}+\\vec{q})\\cdot(\\vec{p}-\\vec{q})=0 \\Rightarrow 90^\\circ$' },
        ],
        answer: '$90^\\circ$',
      },
      {
        source: 'RU C 19-20',
        problem: '$2\\hat{i}-3\\hat{k}$ এবং $\\hat{i}+\\hat{j}+\\hat{k}$ ভেক্টরদ্বয়ের অন্তর্ভুক্ত কোণ কত?',
        steps: [
          { label: 'ডট ও মান', content: 'ডট $= 2(1)+0(1)+(-3)(1) = -1$; মান $= \\sqrt{13}\\cdot\\sqrt{3} = \\sqrt{39}$' },
          { label: 'উত্তর', content: '$\\theta = \\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$' },
        ],
        answer: '$\\cos^{-1}\\left(\\frac{-1}{\\sqrt{39}}\\right)$',
      },
    ],
    varsityTrap:
      '$2\\hat{i}-3\\hat{k}$-এ অনুপস্থিত $\\hat{j}$-এর সহগ $0$ না ধরে $1$ ধরলেই ডট ও মান দুটোই ভুল হয়!',
  },

  // =========================================================================
  // TYPE 83: লম্ব ও সমান্তরাল ভেক্টর শর্টকাট
  // =========================================================================
  {
    id: 83,
    chapterId: 'ch02-vector',
    title: 'লম্ব ($\\vec{A}\\cdot\\vec{B}=0$), সমান্তরাল ও তলে লম্ব একক ভেক্টর',
    tier: 'high',
    varsityTags: ['JnU', 'RU', 'CU', 'JU', 'GST'],
    examTags: ['JnU A 25-26', 'RU C 20-21', 'CU A 18-19', 'KhU A 18-19', 'RU C 18-19'],
    solvingCards: [
      {
        id: 'm02-t83-f1',
        label: 'লম্ব শর্ত (সবচেয়ে কমন)',
        latex:
          '{\\footnotesize \\begin{gathered} \\vec{A}\\perp\\vec{B} \\Rightarrow a_1b_1+a_2b_2+a_3b_3 = 0 \\\\ ax^2+bx+c=0 \\Rightarrow x_1+x_2 = -\\tfrac{b}{a} \\end{gathered}}',
        note: 'দ্বিঘাত এলে উৎপাদক নয় — মূল যোগফল দেখেই অপশন দাগাও!',
      },
      {
        id: 'm02-t83-f2',
        label: 'সমান্তরাল (সহগ অনুপাত)',
        latex:
          '{\\footnotesize \\begin{gathered} \\vec{A} \\parallel \\vec{B} \\iff \\frac{a_1}{b_1} = \\frac{a_2}{b_2} = \\frac{a_3}{b_3} \\\\ \\text{(অথবা } \\vec{A} \\times \\vec{B} = \\vec{0}\\text{)} \\end{gathered}}',
        note: 'ক্রস গুণ নয় — সরাসরি সহগের অনুপাত সমান করো!',
      },
      {
        id: 'm02-t83-f3',
        label: '$xy$ তলে লম্ব একক ভেক্টর',
        latex:
          '{\\footnotesize \\begin{gathered} xy\\text{-তল} \\Rightarrow \\hat{k}=0 \\\\ a\\hat{i}+b\\hat{j}+c\\hat{k}\\text{-এর লম্ব} \\Rightarrow \\pm\\frac{b\\hat{i} - a\\hat{j}}{\\sqrt{a^2+b^2}} \\end{gathered}}',
        note: '$\\hat{k}$ বাদ দিয়ে $(a,b)$ উল্টে এক চিহ্ন বদলাও, মান দিয়ে ভাগ!',
      },
    ],
    speedShortcut:
      'লম্ব $\\iff a_1b_1+a_2b_2+a_3b_3=0$; $xy$-তলে লম্ব একক ভেক্টর $= \\pm\\frac{b\\hat{i}-a\\hat{j}}{\\sqrt{a^2+b^2}}$ (৫ সেকেন্ড)!',
    smartLabel: 'লম্ব ও সমান্তরাল স্মার্ট',
    mustKnowSummary: [
      '**লম্ব বনাম সমান্তরাল:** লম্ব হলে **ডট $= 0$** ($a_1b_1+a_2b_2+a_3b_3=0$); সমান্তরাল হলে **অনুপাত সমান** ($\\frac{a_1}{b_1}=\\frac{a_2}{b_2}=\\frac{a_3}{b_3}$)।',
      '**দ্বিঘাত রিপিট প্যাটার্ন:** $(a,-2,1)\\perp(2a,-a,-4) \\Rightarrow 2a^2+2a-4=0 \\Rightarrow a=-2, 1$ (JnU, KhU, RU-তে হুবহু এসেছে!)।',
      '**অপশন ব্যাক-টেস্ট:** দ্বিঘাতে প্রথমে $1$ বা $-1$ বসিয়ে দেখো ডট $0$ হয় কি না — ২ সেকেন্ডে সঠিক জোড়া মেলে।',
      '**তলের সমান্তরাল শর্ত:** $xy$-তলের সমান্তরাল মানে $\\hat{k}$ নেই; $yz$-তলে $\\hat{i}$ নেই; $zx$-তলে $\\hat{j}$ নেই।',
    ],
    shortcutBreakdown: [
      'ধাপ ১: লম্ব বললেই $\\hat{i},\\hat{j},\\hat{k}$-এর সহগ গুণ করে যোগ $=0$ লেখো।',
      'ধাপ ২: রৈখিক হলে এক লাইনে অজানা মান; দ্বিঘাত হলে মূল যোগফল $-\\frac{b}{a}$ মিলিয়ে অপশন নাও।',
      'ধাপ ৩: $xy$-তলে লম্ব একক ভেক্টরে $c\\hat{k}$ বাদ দিয়ে $(a,b)\\to(b,-a)$ লিখে $\\sqrt{a^2+b^2}$ দিয়ে ভাগ করো।',
    ],
    whenAndUnits: [
      'সমান্তরাল ভেক্টরের একক ভেক্টর চাইলে $\\pm\\frac{\\vec{A}}{|\\vec{A}|}$ (দিক নির্দিষ্ট না থাকলে $\\pm$ থাকবে)।',
      'লম্ব শর্তে চিহ্ন $(-)(-)=+$ খুব সাবধানে গুণ করো, যেমন $(-2)(-a)=+2a$।',
    ],
    backgroundConcept:
      '$\\cos 90^\\circ = 0$ হওয়ায় লম্ব শর্তে ডট শূন্য এবং $\\sin 0^\\circ = 0$ হওয়ায় সমান্তরাল শর্তে উপাংশের অনুপাত সমান হয়।',
    solvedExamples: [
      {
        source: 'JnU A 25-26, RU C 20-21',
        problem: '$\\alpha$-এর কোন মানের জন্য $\\alpha\\hat{i}-2\\hat{j}+\\hat{k}$ এবং $2\\alpha\\hat{i}-\\alpha\\hat{j}-4\\hat{k}$ পরস্পর লম্ব হবে?',
        steps: [
          { label: 'ডট = ০', content: '$2\\alpha^2 + 2\\alpha - 4 = 0 \\Rightarrow \\alpha^2 + \\alpha - 2 = 0$' },
          { label: 'মূল হ্যাক', content: 'যোগফল $= -1$, গুণফল $= -2 \\Rightarrow \\alpha = -2, 1$' },
        ],
        answer: '$-2, 1$',
      },
      {
        source: 'RU C 18-19',
        problem: '$xy$ তলের সমান্তরাল এবং $2\\hat{i}-2\\hat{j}+6\\hat{k}$-এর সাথে সমকোণে অবস্থিত একক ভেক্টর কোনটি?',
        steps: [
          { label: 'শর্টকাট', content: '$\\hat{k}$ বাদ; $(2, -2)$-এর লম্ব $= (-2, -2) \\parallel (1, 1)$' },
          { label: 'একক ভেক্টর', content: '$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{1^2+1^2}} = \\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$' },
        ],
        answer: '$\\pm\\frac{\\hat{i}+\\hat{j}}{\\sqrt{2}}$',
      },
    ],
    varsityTrap:
      '$(-2)(-a) = +2a$ না লিখে $-2a$ লিখলেই উত্তর $(-2, 1)$-এর বদলে ভুল অপশন $(2, -1)$ চলে আসে!',
  },

  // =========================================================================
  // TYPE 84: ডট ও ক্রস গুণন শর্টকাট (tanθ, |A×B|, স্কেলার বনাম ভেক্টর)
  // =========================================================================
  {
    id: 84,
    chapterId: 'ch02-vector',
    title: 'ডট ও ক্রস গুণন ($\\tan\\theta$, $|\\vec{A}\\times\\vec{B}|$ ও লম্ব শর্ত)',
    tier: 'high',
    varsityTags: ['JU', 'GST', 'CU', 'RU', 'JnU'],
    examTags: ['BUP FST 24-25', 'JU A 20-21', 'GST A 20-21', 'JU A 17-18', 'DU A 13-14'],
    solvingCards: [
      {
        id: 'm02-t84-f1',
        label: 'ডট + ক্রস থেকে কোণ ($\\tan\\theta$)',
        latex:
          '{\\footnotesize \\begin{gathered} \\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}} \\\\ |\\vec{u}\\times\\vec{v}| = \\vec{u}\\cdot\\vec{v} \\Rightarrow \\theta = 45^\\circ \\;(\\tfrac{\\pi}{4}) \\end{gathered}}',
        note: 'ক্রস মান $\\div$ ডট মান করলেই ৩ সেকেন্ডে $\\tan\\theta$!',
      },
      {
        id: 'm02-t84-f2',
        label: 'ক্রস গুণন ও মান (ফাস্ট চেক)',
        latex:
          '{\\footnotesize \\begin{gathered} \\vec{A}\\times\\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix} \\\\ |\\vec{A}\\times\\vec{B}| \\ge |c_x|,\\; |c_y|,\\; |c_z| \\end{gathered}}',
        note: 'একটি উপাংশ বড় হলেই ছোট অপশনগুলো কাটা → None যাচাই করো!',
      },
      {
        id: 'm02-t84-f3',
        label: 'ল্যাগ্রাঞ্জ ও স্কেলার নিয়ম',
        latex:
          '{\\footnotesize \\begin{gathered} |\\vec{A}\\times\\vec{B}|^2 + (\\vec{A}\\cdot\\vec{B})^2 = |\\vec{A}|^2|\\vec{B}|^2 \\\\ a \\neq 0,\\; b \\neq 0 \\text{ (স্কেলার)} \\implies ab \\neq 0 \\end{gathered}}',
        note: 'ভেক্টরের গুণ ০ হতে পারে, কিন্তু অশূন্য স্কেলারের গুণ কখনো ০ নয়!',
      },
    ],
    speedShortcut:
      '$\\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}}$; আর $|\\vec{A}\\times\\vec{B}|$-এ শুধু $\\hat{i}$ উপাংশ দেখেই ছোট অপশন এলিমিনেট!',
    smartLabel: 'ডট-ক্রস স্মার্ট',
    mustKnowSummary: [
      '**৫-সেকেন্ড $\\tan\\theta$ ট্রিক:** ক্রস মান ও ডট মান উভয়ই দিলে $\\tan\\theta = \\frac{|\\vec{u}\\times\\vec{v}|}{\\vec{u}\\cdot\\vec{v}}$ ($\\frac{1}{\\sqrt{3}}\\to\\frac{\\pi}{6}$, $1\\to\\frac{\\pi}{4}$, $\\sqrt{3}\\to\\frac{\\pi}{3}$)।',
      '**None অপশন ধরা (JU ট্রিক):** $|\\vec{A}\\times\\vec{B}|$ চাইলে আগে $\\hat{i}$-উপাংশ বের করো — সেটাই সব সংখ্যার অপশনের চেয়ে বড় হলে পুরো বর্গমূল না করেই উত্তর **None**!',
      '**অশূন্য স্কেলার বনাম ভেক্টর:** দুটি অশূন্য ভেক্টরের ডট বা ক্রস $0$ হতে পারে, কিন্তু দুটি অশূন্য স্কেলারের গুণফল **কখনোই $0$ হয় না**।',
      '**সামান্তরিক ও ত্রিভুজ ক্ষেত্রফল:** সন্নিহিত বাহু হলে সামান্তরিক $= |\\vec{A}\\times\\vec{B}|$, ত্রিভুজ $= \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$।',
    ],
    shortcutBreakdown: [
      'ধাপ ১: $\\vec{u}\\cdot\\vec{v}$ ও $|\\vec{u}\\times\\vec{v}|$ দিলে সরাসরি ভাগ করে $\\tan\\theta$ থেকে রেডিয়ান কোণ নাও।',
      'ধাপ ২: ক্রস গুণনে $\\hat{i} = a_2b_3 - a_3b_2$, $\\hat{j} = -(a_1b_3 - a_3b_1)$, $\\hat{k} = a_1b_2 - a_2b_1$ (মাঝের $\\hat{j}$-এ মাইনাস ভুলো না)।',
      'ধাপ ৩: লম্ব শর্তে $a_1b_1+a_2b_2+a_3b_3=0$ বসিয়ে এক লাইনে অজানা $m$ বা $\\beta$ বের করো।',
    ],
    whenAndUnits: [
      'চক্রাকার নিয়ম: $\\hat{i}\\times\\hat{j}=\\hat{k}$, $\\hat{j}\\times\\hat{k}=\\hat{i}$, $\\hat{k}\\times\\hat{i}=\\hat{j}$; উল্টো হলে মাইনাস।',
      'ভেক্টরের ক্রস গুণফল বিনিময়যোগ্য নয়: $\\vec{A}\\times\\vec{B} = -(\\vec{B}\\times\\vec{A})$, তবে মান সমান।',
    ],
    backgroundConcept:
      '$|\\vec{u}\\times\\vec{v}| = uv\\sin\\theta$ কে $\\vec{u}\\cdot\\vec{v} = uv\\cos\\theta$ দিয়ে ভাগ করলেই $\\tan\\theta$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'GST A 20-21',
        problem: 'দুটি ভেক্টরের $\\vec{u}\\cdot\\vec{v}=9$ এবং $|\\vec{u}\\times\\vec{v}|=3\\sqrt{3}$ হলে মধ্যবর্তী কোণ কত?',
        steps: [
          { label: '$\\tan\\theta$ শর্টকাট', content: '$\\tan\\theta = \\frac{3\\sqrt{3}}{9} = \\frac{1}{\\sqrt{3}}$' },
          { label: 'কোণ', content: '$\\theta = 30^\\circ = \\frac{\\pi}{6}$' },
        ],
        answer: '$\\frac{\\pi}{6}$',
      },
      {
        source: 'JU A 20-21 SET C',
        problem: '$\\vec{A}=2\\hat{i}+4\\hat{j}-5\\hat{k}$ ও $\\vec{B}=\\hat{i}+2\\hat{j}+3\\hat{k}$ হলে $|\\vec{A}\\times\\vec{B}|$ কত? (অপশন: $5, 9, 7,$ None)',
        steps: [
          { label: 'ফাস্ট $\\hat{i}$ চেক', content: '$(\\vec{A}\\times\\vec{B})_x = 4(3) - (-5)(2) = 22$' },
          { label: 'সিদ্ধান্ত', content: 'মান $\\ge 22$ ($11\\sqrt{5}\\approx 24.6$), তাই উত্তর None' },
        ],
        answer: 'None',
      },
    ],
    varsityTrap:
      '$\\tan\\theta = \\frac{\\text{ক্রস}}{\\text{ডট}}$ উল্টে $\\frac{\\text{ডট}}{\\text{ক্রস}}$ বসালেই $\\frac{\\pi}{6}$-এর বদলে $\\frac{\\pi}{3}$ ভুল দাগানো হয়!',
  },

  // =========================================================================
  // TYPE 85: অভিক্ষেপ ও উপাংশ (Projection & Component)
  // =========================================================================
  {
    id: 85,
    chapterId: 'ch02-vector',
    title: 'অভিক্ষেপ (Projection) ও উপাংশ (Component) শর্টকাট',
    tier: 'high',
    varsityTags: ['CU', 'JU', 'RU', 'GST', 'JnU'],
    examTags: ['CU A 25-26', 'KhU A 19-20', 'JU A 19-20', 'KhU A 17-18'],
    solvingCards: [
      {
        id: 'm02-t85-f1',
        label: 'স্কেলার (লম্ব) অভিক্ষেপ',
        latex:
          '{\\footnotesize \\begin{gathered} \\vec{B}\\text{-এর উপর }\\vec{A}\\text{-এর অভিক্ষেপ} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} \\\\ \\text{মনে রাখো: } \\frac{\\text{ডট গুণফল}}{|\\text{যার উপর}|} \\end{gathered}}',
        note: '"যার উপর" বলা থাকবে, নিচে শুধু তার মান (রুটসহ)!',
      },
      {
        id: 'm02-t85-f2',
        label: 'ভেক্টর উপাংশ (Component)',
        latex:
          '{\\footnotesize \\begin{gathered} \\vec{B}\\text{ বরাবর }\\vec{A}\\text{-এর উপাংশ} = \\left(\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|^2}\\right)\\vec{B} \\\\ \\text{লম্ব অক্ষ বরাবর উপাংশ} = F\\cos 90^\\circ = 0 \\end{gathered}}',
        note: 'ভেক্টর উপাংশ চাইলে নিচে $|\\vec{B}|^2$ (রুট নেই) এবং পাশে $\\vec{B}$!',
      },
    ],
    speedShortcut:
      '"যার উপর" তার মান $|\\text{নিচে}|$! স্কেলার অভিক্ষেপে নিচে $|\\vec{B}|$, ভেক্টর উপাংশে নিচে $|\\vec{B}|^2$ ও পাশে $\\vec{B}$!',
    smartLabel: 'অভিক্ষেপ ও উপাংশ স্মার্ট',
    mustKnowSummary: [
      '**নিচে কার মান বসবে?** বাংলায় **"যার উপর"** বা **"বরাবর"** (যেমন $\\vec{y}$-এর উপর $\\vec{x}$) — নিচে সবসময় **সেই ভেক্টরের মান** ($|\\vec{y}|$) বসে!',
      '**অভিক্ষেপ বনাম ভেক্টর উপাংশ:** স্কেলার/লম্ব অভিক্ষেপ $= \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$ (সংখ্যা); ভেক্টর উপাংশ $= \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|^2}\\vec{B}$ (ভেক্টর)।',
      '**রুট থাকা-না-থাকা ফাঁদ:** স্কেলার অভিক্ষেপের অপশনে $\\frac{68}{\\sqrt{83}}$ এবং $\\frac{68}{83}$ দুটোই থাকে — স্কেলার অভিক্ষেপে হরে **বর্গমূল ($\\sqrt{\\phantom{x}}$)** থাকবে!',
      '**লম্ব অক্ষে উপাংশ = ০:** $X$-অক্ষ বরাবর বলের $Y$ বা $Z$-অক্ষ বরাবর উপাংশ সরাসরি $0$ ($\\cos 90^\\circ = 0$)।',
    ],
    shortcutBreakdown: [
      'ধাপ ১: প্রশ্নে "কার উপর" বলা আছে সেটি চিহ্নিত করে আগে তার মান $|\\text{ভিত্তি}|$ বের করো।',
      'ধাপ ২: উপরে দুটি ভেক্টরের ডট গুণফল বসাও (চিহ্নসহ — ঋণাত্মক হতে পারে!)।',
      'ধাপ ৩: স্কেলার অভিক্ষেপ হলে $\\frac{\\text{ডট}}{|\\text{ভিত্তি}|}$ই উত্তর; ভেক্টর উপাংশ হলে $\\frac{\\text{ডট}}{|\\text{ভিত্তি}|^2}\\times$ভিত্তি ভেক্টর।',
    ],
    whenAndUnits: [
      'অভিক্ষেপ ঋণাত্মক হতে পারে — ডট গুণফল মাইনাস এলে মাইনাস চিহ্ন রাখবে (যেমন $-\\frac{8}{11}$)।',
      'বর্গ সংখ্যা চেনো: $6^2+7^2+6^2 = 36+49+36 = 121 \\Rightarrow \\sqrt{121} = 11$।',
    ],
    backgroundConcept:
      '$\\vec{B}$-এর দিকে একক ভেক্টর $\\hat{b} = \\frac{\\vec{B}}{|\\vec{B}|}$-এর সাথে $\\vec{A}$-এর ডট গুণফলই স্কেলার অভিক্ষেপ $A\\cos\\theta$।',
    referenceTable: {
      title: 'অভিক্ষেপ বনাম উপাংশ — ১ নজরে পার্থক্য',
      headers: ['প্রশ্নের ভাষা', 'সূত্র', 'উত্তরের ধরন'],
      rows: [
        { cells: ['$\\vec{B}$-এর উপর $\\vec{A}$-এর স্কেলার/লম্ব অভিক্ষেপ', '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$', 'সংখ্যা (হরে রুট)'] },
        { cells: ['$\\vec{A}$-এর উপর $\\vec{B}$-এর অভিক্ষেপ', '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$', 'সংখ্যা (হরে $|\\vec{A}|$)'] },
        { cells: ['$\\vec{B}$ বরাবর $\\vec{A}$-এর ভেক্টর উপাংশ', '$\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|^2}\\vec{B}$', 'ভেক্টর (হরে বর্গ)'] },
        { cells: ['$X$-অক্ষের বলের $Y$-অক্ষে উপাংশ', '$F\\cos 90^\\circ = 0$', 'সর্বদা $0$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'CU A 25-26',
        problem: '$\\vec{x}=2\\hat{i}+4\\hat{j}-6\\hat{k}$ ও $\\vec{y}=3\\hat{i}+5\\hat{j}-7\\hat{k}$ হলে $\\vec{y}$-এর উপর $\\vec{x}$-এর স্কেলার অভিক্ষেপ কত?',
        steps: [
          { label: 'ভিত্তি $|\\vec{y}|$', content: '$|\\vec{y}| = \\sqrt{3^2+5^2+(-7)^2} = \\sqrt{83}$' },
          { label: 'ডট ও ভাগ', content: '$\\vec{x}\\cdot\\vec{y} = 6+20+42 = 68 \\Rightarrow \\frac{68}{\\sqrt{83}}$' },
        ],
        answer: '$\\frac{68}{\\sqrt{83}}$',
      },
      {
        source: 'KhU A 17-18',
        problem: '$\\vec{A}=2\\hat{i}-2\\hat{j}+\\hat{k}$ এবং $\\vec{B}=6\\hat{i}+7\\hat{j}-6\\hat{k}$ হলে $\\vec{B}$-এর উপর $\\vec{A}$-এর লম্ব অভিক্ষেপ কত?',
        steps: [
          { label: 'ডট ও $|\\vec{B}|$', content: '$\\vec{A}\\cdot\\vec{B}=12-14-6=-8$, $|\\vec{B}|=\\sqrt{121}=11$' },
          { label: 'উত্তর', content: '$-\\frac{8}{11}$' },
        ],
        answer: '$-\\frac{8}{11}$',
      },
    ],
    varsityTrap:
      'CU 25-26-এ $\\frac{68}{\\sqrt{83}}$ ও $\\frac{68}{83}$ দুটোই অপশনে আছে — স্কেলার অভিক্ষেপে কখনোই রুট বাদ দেবে না!',
  },

  // =========================================================================
  // TYPE 86: ভেক্টর যোগ-বিয়োগ, জ্যামিতি ও সমতলীয় শর্ত (Coplanar)
  // =========================================================================
  {
    id: 86,
    chapterId: 'ch02-vector',
    title: 'ভেক্টর যোগ-বিয়োগ, জ্যামিতি ও সমতলীয় শর্ত (Coplanar)',
    tier: 'medium',
    varsityTags: ['JnU', 'JU', 'CU', 'RU', 'GST'],
    examTags: ['KhU A 25-26', 'KhU B 24-25', 'JnU A 15-16', 'JU A 14-15', 'DU A 13-14'],
    solvingCards: [
      {
        id: 'm02-t86-f1',
        label: 'সমতলীয় শর্ত (৩-সেকেন্ড হ্যাক)',
        latex:
          '{\\footnotesize \\begin{gathered} \\text{আগে চেক: } \\vec{v}_3 = \\vec{v}_2 \\pm \\vec{v}_1 \\text{ কি না!} \\\\ \\text{সাধারণ শর্ত: } \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = 0 \\end{gathered}}',
        note: 'দুই সারি যোগ-বিয়োগে ৩য় সারি মিললেই নির্ণায়ক ছাড়া উত্তর!',
      },
      {
        id: 'm02-t86-f2',
        label: 'জ্যামিতি রেডি-রেজাল্ট (ষড়ভুজ ও মধ্যমা)',
        latex:
          '{\\footnotesize \\begin{gathered} \\text{ষড়ভুজ: } \\overrightarrow{AB}+\\dots+\\overrightarrow{AF} = 3\\overrightarrow{AD} \\\\ \\text{মধ্যমা: } \\overrightarrow{AD} = \\overrightarrow{AF} + \\overrightarrow{AE} \\end{gathered}}',
        note: 'ষড়ভুজের ৫ ভেক্টর ($AB\\dots AF$) $=3AD$ ও ত্রিভুজে মধ্যমা $AD=AF+AE$!',
      },
      {
        id: 'm02-t86-f3',
        label: 'রৈখিক সমন্বয়ের মান $|m\\vec{a}\\pm n\\vec{b}|$',
        latex:
          '{\\footnotesize \\begin{gathered} |m\\vec{a} - n\\vec{b}| = \\sqrt{\\sum (ma_i - nb_i)^2} \\\\ \\text{আয়তন} = |\\vec{A}\\cdot(\\vec{B}\\times\\vec{C})| \\end{gathered}}',
        note: 'আগে $(x,y,z)$ ট্রিপলেট বের করে তারপর বর্গের যোগফলের রুট!',
      },
    ],
    speedShortcut:
      'সমতলীয়ে আগে $\\vec{v}_2\\pm\\vec{v}_1$ মেলাও (নির্ণায়ক লাগবে না!); সুষম ষড়ভুজে ৫ ভেক্টরের যোগফল $= 3\\overrightarrow{AD}$!',
    smartLabel: 'যোগ-জ্যামিতি ও সমতলীয় স্মার্ট',
    mustKnowSummary: [
      '**সমতলীয় (Coplanar) ৩-সেকেন্ড হ্যাক:** $3\\times 3$ নির্ণায়ক কষার আগে দেখো $\\vec{v}_2 - \\vec{v}_1$ বা $\\vec{v}_1 + \\vec{v}_2$ করলে ৩য় ভেক্টরের প্রথম দুটি সহগ মেলে কি না — মিললেই ৩য় সহগ সরাসরি উত্তর!',
      '**সুষম ষড়ভুজ ($ABCDEF$):** $\\overrightarrow{AB}+\\overrightarrow{AE}=\\overrightarrow{AD}$ এবং $\\overrightarrow{AC}+\\overrightarrow{AF}=\\overrightarrow{AD}$, তাই ৫টি ভেক্টরের মোট যোগফল $= 3\\overrightarrow{AD}$।',
      '**ত্রিভুজের মধ্যমা শর্টকাট:** $BC, CA, AB$-এর মধ্যবিন্দু $D, E, F$ হলে মধ্যমা $\\overrightarrow{AD} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) = \\overrightarrow{AF}+\\overrightarrow{AE}$।',
      '**$|2\\vec{a}-\\vec{b}|$-এ চিহ্ন সাবধানতা:** বিয়োগের সময় মাইনাস-মাইনাস প্লাস হয়, যেমন $2(1)-(-4) = +6$।',
    ],
    shortcutBreakdown: [
      'ধাপ ১ (সমতলীয়): আগে $\\vec{v}_2 \\pm \\vec{v}_1$ চেক করো; না মিললে ৩×৩ নির্ণায়ক $= 0$ বিস্তার করো।',
      'ধাপ ২ ($|m\\vec{a}-n\\vec{b}|$): $\\hat{i},\\hat{j},\\hat{k}$ না লিখে শুধু সংখ্যা $(x, y, z)$ বের করে $\\sqrt{x^2+y^2+z^2}$ নাও।',
      'ধাপ ৩ (জ্যামিতি): সুষম ষড়ভুজে জোড়া মিলিয়ে $3\\overrightarrow{AD}$, আর ত্রিভুজে মধ্যমা $= \\overrightarrow{AF}+\\overrightarrow{AE}$।',
    ],
    whenAndUnits: [
      'তিনটি ভেক্টর দ্বারা গঠিত সামান্তরিক ঘনবস্তুর (parallelepiped) আয়তন $= |[\\vec{A}\\;\\vec{B}\\;\\vec{C}]|$; আয়তন $0$ মানেই সমতলীয়।',
      'ভেক্টর বিয়োগে মান চাইলে $|2\\vec{a}-\\vec{b}| \\neq 2|\\vec{a}|-|\\vec{b}|$ — আগে উপাংশ বিয়োগ করে তারপর মান বের করবে!',
    ],
    backgroundConcept:
      'তিনটি ভেক্টর একই সমতলে থাকলে তাদের স্কেলার ত্রিগুণন $\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = 0$ হয়, অর্থাৎ একটিকে অন্য দুটির যোগফলে প্রকাশ করা যায়।',
    solvedExamples: [
      {
        source: 'KhU A 25-26, JnU A 15-16',
        problem: '$2\\hat{i}+\\hat{j}-\\hat{k}$, $3\\hat{i}-2\\hat{j}+4\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+\\lambda\\hat{k}$ সমতলীয় হলে $\\lambda$ কত?',
        steps: [
          { label: '৩-সেকেন্ড হ্যাক', content: '$\\vec{v}_2 - \\vec{v}_1 = (3-2, -2-1, 4-(-1)) = (1, -3, 5)$' },
          { label: 'তুলনা', content: '$(1, -3, \\lambda) = (1, -3, 5) \\Rightarrow \\lambda = 5$' },
        ],
        answer: '$5$',
      },
      {
        source: 'JU A 14-15',
        problem: '$\\vec{a}=\\hat{i}+2\\hat{j}+\\hat{k}$ ও $\\vec{b}=3\\hat{i}+\\hat{j}-4\\hat{k}$ হলে $|2\\vec{a}-\\vec{b}|$ কত?',
        steps: [
          { label: 'ট্রিপলেট', content: '$2\\vec{a}-\\vec{b} = (2-3,\\; 4-1,\\; 2+4) = (-1, 3, 6)$' },
          { label: 'মান', content: '$\\sqrt{(-1)^2 + 3^2 + 6^2} = \\sqrt{1+9+36} = \\sqrt{46}$' },
        ],
        answer: '$\\sqrt{46}$',
      },
    ],
    varsityTrap:
      '$|2\\vec{a}-\\vec{b}|$ বের করতে গিয়ে $2|\\vec{a}| - |\\vec{b}|$ কোরো না — আগে উপাংশ বিয়োগ করে তারপর $\\sqrt{x^2+y^2+z^2}$ নাও!',
  },
];
