import type { MathChapterMeta, MathTypeItem } from '../types';

export const CH10_INTEGRATION_META: MathChapterMeta = {
  id: 'ch10-integration',
  nameBn: 'যোগজীকরণ',
  nameEn: 'Integration',
  paperInfo: '১ম পত্র · অধ্যায় ১০',
  examHighlight: '৪–৬ প্রশ্ন · e^x হ্যাক, নির্দিষ্ট যোগজ ও ক্ষেত্রফল মাস্টার',
  typeCount: 8,
  shortDesc:
    'e^x[f+f\'], প্রতিস্থাপন, UV শর্টকাট, নির্দিষ্ট যোগজ প্রপার্টি, পরমমান ত্রিভুজ ও পরাবৃত্ত-উপবৃত্ত ক্ষেত্রফল — ৩৭.৫ সেকেন্ডে সলভ সিস্টেম',
};

export const CH10_INTEGRATION_TYPES: readonly MathTypeItem[] = [
  // =========================================================================
  // TYPE 26: মৌলিক সূত্র, রিভার্স অন্তরজ ও e^x[f(x)+f'(x)] হ্যাক
  // =========================================================================
  {
    id: 26,
    chapterId: 'ch10-integration',
    title: 'মৌলিক সূত্র, রিভার্স অন্তরজ ও $e^x[f(x)+f\'(x)]$ হ্যাক',
    tier: 'high',
    varsityTags: ['JU', 'RU', 'CU', 'JnU', 'GST'],
    examTags: ['JU A 24-25', 'JnU A 24-25', 'RU C 23-24', 'GST A 20-21', 'KhU A 25-26'],
    solvingCards: [
      {
        id: 'm10-t26-f1',
        label: '২-সেকেন্ড $e^x[f+f\']$ হ্যাক',
        latex:
          '\\begin{gathered} \\int e^x[f(x)+f\'(x)]\\,dx \\\\ = e^x f(x)+C \\end{gathered}',
        note: 'ব্র্যাকেটের ভেতর $f(x)$ আর তার অন্তরজ $f\'(x)$ খুঁজো—উত্তর সরাসরি $e^x f(x)$!',
      },
      {
        id: 'm10-t26-f2',
        label: 'সূচক, রুট ও ইনভার্স ফর্মুলা',
        latex:
          '\\begin{gathered} \\int a^{bx}\\,dx = \\tfrac{a^{bx}}{b\\ln a}+C \\\\ \\int \\tfrac{dx}{a^2+x^2} = \\tfrac{1}{a}\\tan^{-1}\\tfrac{x}{a} \\\\ \\int \\tfrac{dx}{\\sqrt{a^2-x^2}} = \\sin^{-1}\\tfrac{x}{a} \\end{gathered}',
        note: '$x$-এর সহগ $b$ থাকলে উত্তরকে অবশ্যই $b$ দিয়ে ভাগ দাও!',
      },
      {
        id: 'm10-t26-f3',
        label: 'রিভার্স অপশন টেস্ট হ্যাক',
        latex:
          '\\begin{gathered} \\int f(x)\\,dx = g(x)+C \\\\ \\Rightarrow f(x) = g\'(x) \\\\ \\int \\tfrac{dx}{\\sqrt{x}} = 2\\sqrt{x}+C \\end{gathered}',
        note: 'অনির্দিষ্ট যোগজ আটকে গেলে অপশনকে অন্তরীকরণ করে প্রশ্ন মিলিয়ে নাও!',
      },
    ],
    speedShortcut:
      '$e^x[f+f\']$ দেখলেই $e^x f(x)$; আর $\\int f(x)\\,dx = g(x)$ দিলে ডানপক্ষ অন্তরীকরণ করলেই $f(x)$!',
    smartLabel: 'মৌলিক ও e^x[f+f\'] স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\int e^x(\\tan x+\\sec^2 x)$, $e^x(\\sin x+\\cos x)$, $e^x(\\frac{1}{x}-\\frac{1}{x^2})$ বা $e^x(\\ln x+\\frac{1}{x})$ দেখলেই ২ সেকেন্ডে $e^x f(x)$ দাগাও।',
      'ধাপ ২: $\\int \\frac{xe^x}{(x+1)^2}\\,dx$-এ লবকে $(x+1)-1$ ভাঙলেই $e^x\\left(\\frac{1}{x+1}-\\frac{1}{(x+1)^2}\\right) \\Rightarrow \\frac{e^x}{x+1}+C$!',
      'ধাপ ৩: $\\int \\sqrt{e^x}\\,dx = \\int e^{x/2}\\,dx = 2e^{x/2}+C$ — সহগ $\\frac{1}{2}$ দিয়ে ভাগ মানে $2$ গুণ!',
      'ধাপ ৪: $\\int \\frac{dx}{\\sqrt{a^2-(bx)^2}} = \\frac{1}{b}\\sin^{-1}\\left(\\frac{bx}{a}\\right)+C$ — সামনে $\\frac{1}{b}$ ভুলো না।',
    ],
    whenAndUnits: [
      '$\\int e^x\\cos x(1+\\tan x)\\,dx = \\int e^x(\\cos x+\\sin x)\\,dx = e^x\\sin x + C$।',
      '$\\int \\frac{1}{k\\sqrt{x}}\\,dx = \\frac{2}{k}\\sqrt{x}+C$ (যেমন $k=3$ হলে $\\frac{2}{3}\\sqrt{x}+C$)।',
      'অপশনে ধ্রুবক $+C$ থাকা vs না-থাকা খেয়াল করো—অনির্দিষ্ট যোগজে $+C$ বাধ্যতামূলক।',
    ],
    backgroundConcept:
      'যোগজীকরণ হলো অন্তরীকরণের বিপরীত প্রক্রিয়া ($\\frac{d}{dx}[e^x f(x)] = e^x[f(x)+f\'(x)]$)—তাই যেকোনো অপশন অন্তরীকরণ করেই উত্তর যাচাই করা যায়।',
    referenceTable: {
      title: 'ভার্সিটিতে হুবহু আসা $e^x[f+f\']$ প্যাটার্ন',
      headers: ['সমাকল্য (Integrand)', '$f(x)$', 'সরাসরি উত্তর'],
      rows: [
        { cells: ['$e^x(\\sin x+\\cos x)$', '$\\sin x$', '$e^x\\sin x + C$'] },
        { cells: ['$e^x(\\tan x+\\sec^2 x)$', '$\\tan x$', '$e^x\\tan x + C$'] },
        { cells: ['$e^x(\\frac{1}{x}-\\frac{1}{x^2})$', '$\\frac{1}{x}$', '$\\frac{e^x}{x} + C$'] },
        { cells: ['$\\frac{xe^x}{(x+1)^2}$', '$\\frac{1}{x+1}$', '$\\frac{e^x}{x+1} + C$'] },
        { cells: ['$e^x(\\frac{1}{1-x}+\\frac{1}{(1-x)^2})$', '$\\frac{1}{1-x}$', '$\\frac{e^x}{1-x} + C$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JU A 24-25',
        problem: '$\\int e^x\\left(\\frac{1}{x}-\\frac{1}{x^2}\\right)\\,dx$ এর মান কোনটি?',
        steps: [
          { label: '$f(x)$ শনাক্ত', content: '$f(x)=\\frac{1}{x} \\implies f\'(x)=-\\frac{1}{x^2}$' },
          { label: 'সরাসরি উত্তর', content: '$e^x f(x)+C = \\frac{e^x}{x}+C$' },
        ],
        answer: '$\\frac{e^x}{x}+C$',
      },
      {
        source: 'GST A 20-21',
        problem: 'যদি $\\int \\varphi(x)\\,dx = \\ln(\\ln x)+c$ হয়, তবে $\\varphi(x) = ?$',
        steps: [
          { label: 'রিভার্স অন্তরজ', content: '$\\varphi(x) = \\frac{d}{dx}[\\ln(\\ln x)] = \\frac{1}{\\ln x}\\cdot\\frac{1}{x}$' },
        ],
        answer: '$\\frac{1}{x\\ln x}$',
      },
    ],
    varsityTrap:
      '$\\int \\frac{xe^{-x}}{x+1}\\,dx$-এ তাড়াহুড়োয় $-\\frac{e^{-x}}{x+1}$ দাগিয়ো না—অপশনগুলো অন্তরীকরণ করলেই দেখবে কোনোটিই মেলে না, উত্তর `none`!',
  },

  // =========================================================================
  // TYPE 27: প্রতিস্থাপন হ্যাক (f'/f, f'/√f, e^x+e^-x ও পূর্ণবর্গ)
  // =========================================================================
  {
    id: 27,
    chapterId: 'ch10-integration',
    title: 'প্রতিস্থাপন হ্যাক ($\\frac{f\'}{f}$, $\\frac{f\'}{\\sqrt{f}}$, $e^x+e^{-x}$ ও পূর্ণবর্গ)',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['RU C 25-26', 'DU A 25-26', 'JnU A 25-26', 'CU A 25-26', 'RU C 22-23'],
    solvingCards: [
      {
        id: 'm10-t27-f1',
        label: 'লগ ও রুট সুপার-হ্যাক',
        latex:
          '\\begin{gathered} \\int \\tfrac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)|+C \\\\ \\int \\tfrac{f\'(x)}{\\sqrt{f(x)}}\\,dx = 2\\sqrt{f(x)}+C \\end{gathered}',
        note: 'হরের অন্তরজ লবে থাকলে $\\ln(\\text{হর})$; রুটের ভেতরের অন্তরজ থাকলে $2\\sqrt{\\text{ভেতর}}$!',
      },
      {
        id: 'm10-t27-f2',
        label: '$e^{ax}+e^{-ax}$ ও $e^{x+e^x}$ হ্যাক',
        latex:
          '\\begin{gathered} \\int \\tfrac{dx}{e^{ax}+e^{-ax}} = \\tfrac{1}{a}\\tan^{-1}(e^{ax}) \\\\ \\int e^{x+e^x}\\,dx = e^{e^x}+C \\\\ \\int \\tfrac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx = 2e^{\\sqrt{x}}+C \\end{gathered}',
        note: 'ভগ্নাংশে $e^{-ax}$ দেখলেই লব-হরকে $e^{ax}$ দিয়ে গুণ করো!',
      },
      {
        id: 'm10-t27-f3',
        label: 'পূর্ণবর্গ ও $[f(x)]^n f\'(x)$',
        latex:
          '\\begin{gathered} \\int [f(x)]^n f\'(x)\\,dx = \\tfrac{[f(x)]^{n+1}}{n+1} \\\\ \\int \\tfrac{dx}{(x+p)^2+q^2} = \\tfrac{1}{q}\\tan^{-1}\\tfrac{x+p}{q} \\end{gathered}',
        note: 'দ্বিঘাত $x^2+2px+r$-এ $q = \\sqrt{r-p^2}$ বসিয়ে ৫ সেকেন্ডে দাগাও!',
      },
    ],
    speedShortcut:
      '$\\int\\frac{dx}{e^{ax}+e^{-ax}}=\\frac{1}{a}\\tan^{-1}(e^{ax})$, $\\int\\frac{dx}{x\\ln x}=\\ln(\\ln x)$, আর $\\int e^{x+e^x}\\,dx=e^{e^x}$ — সরাসরি মুখস্থ!',
    smartLabel: 'প্রতিস্থাপন ও e^x+e^-x স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: হরের ডেরিভেটিভ লবে আছে কি না আগে দেখো—$\\frac{e^x-e^{-x}}{e^x+e^{-x}} \\Rightarrow \\ln|e^x+e^{-x}|$, $\\frac{1}{x\\ln x} \\Rightarrow \\ln(\\ln x)$।',
      'ধাপ ২: $\\frac{dx}{\\sqrt{a^2 e^{-2x}-1}}$-এ লব-হরকে $e^x$ গুণ করলে $\\frac{e^x dx}{\\sqrt{a^2-e^{2x}}} \\Rightarrow \\sin^{-1}\\left(\\frac{e^x}{a}\\right)$!',
      'ধাপ ৩: $e^{a\\sin^{-1}x}/\\sqrt{1-x^2}$ বা $\\sec^2(\\cot^{-1}x)/(1+x^2)$-এ ভেতরের ইনভার্সটাই $z$ ধরো—হর সাথে সাথে কেটে যাবে!',
      'ধাপ ৪: $\\int \\frac{dx}{(e^x+e^{-x})^2}$-এ $e^{2x}$ গুণ করে $z=e^{2x}+1$ ধরলেই $-\\frac{1}{2(e^{2x}+1)}+C$ মেলে।',
    ],
    whenAndUnits: [
      '$\\int \\frac{dx}{x(1+\\ln x)^2}$-এ $z=1+\\ln x$ ধরলে $\\int z^{-2}dz = -\\frac{1}{1+\\ln x}+C$।',
      '$\\int \\frac{e^x(1+x)}{\\cos^2(xe^x)}\\,dx$-এ $(xe^x)\'=e^x(1+x)$, তাই উত্তর সোজা $\\tan(xe^x)+C$।',
      '$\\cot^{-1}x$ ও $\\cos^{-1}x$-এর অন্তরজে মাইনাস ($-$) থাকে—চিহ্ন সাবধানে বসাও!',
    ],
    backgroundConcept:
      'চেইন রুলের উল্টো প্রয়োগ $\\int g(f(x))f\'(x)\\,dx = G(f(x))+C$ ব্যবহার করে জটিল রাশি ১ ধাপে স্ট্যান্ডার্ড ফর্মুলায় নামে।',
    referenceTable: {
      title: 'ভার্সিটি হট লিস্ট: ৩-সেকেন্ড প্রতিস্থাপন',
      headers: ['প্রশ্ন', 'ধরে নাও ($z$)', 'সরাসরি উত্তর'],
      rows: [
        { cells: ['$\\int \\frac{dx}{e^x+e^{-x}}$', '$e^x$', '$\\tan^{-1}(e^x)+C$'] },
        { cells: ['$\\int \\frac{dx}{e^{2x}+e^{-2x}}$', '$e^{2x}$', '$\\frac{1}{2}\\tan^{-1}(e^{2x})+C$'] },
        { cells: ['$\\int \\frac{dx}{x\\ln x}$', '$\\ln x$', '$\\ln(\\ln x)+C$'] },
        { cells: ['$\\int \\frac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx$', '$\\sqrt{x}$', '$2e^{\\sqrt{x}}+C$'] },
        { cells: ['$\\int \\frac{x}{\\sqrt{1+x^2}}\\,dx$', '$1+x^2$', '$\\sqrt{1+x^2}+C$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: '$\\int \\frac{dx}{\\sqrt{a^2 e^{-2x}-1}} = ?$',
        steps: [
          { label: '$e^x$ দিয়ে গুণ', content: '$\\int \\frac{e^x dx}{\\sqrt{a^2 - e^{2x}}}$, ধরি $u = e^x$' },
          { label: 'উত্তর', content: '$\\int \\frac{du}{\\sqrt{a^2-u^2}} = \\sin^{-1}\\left(\\frac{e^x}{a}\\right)+C$' },
        ],
        answer: '$\\sin^{-1}(e^x/a)+C$',
      },
      {
        source: 'DU A 25-26',
        problem: '$\\int \\frac{dx}{x^2+6x+25}$ এর মান কত?',
        steps: [
          { label: 'পূর্ণবর্গ হ্যাক', content: '$x^2+6x+25 = (x+3)^2 + 4^2 \\implies p=3, q=4$' },
          { label: 'উত্তর', content: '$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x+3}{4}\\right)+C$' },
        ],
        answer: '$\\frac{1}{4}\\tan^{-1}\\left(\\frac{x+3}{4}\\right)+C$',
      },
    ],
    varsityTrap:
      '$\\int \\frac{\\sec^2(\\cot^{-1}x)}{1+x^2}\\,dx$-এ $\\frac{d}{dx}(\\cot^{-1}x) = -\\frac{1}{1+x^2}$, তাই সামনে মাইনাস এসে উত্তর $-\\tan(\\cot^{-1}x) = -\\frac{1}{x}+C$ হয়!',
  },

  // =========================================================================
  // TYPE 28: ত্রিকোণমিতিক যোগজ ও UV আংশিক সমাকলন (LIATE শর্টকাট)
  // =========================================================================
  {
    id: 28,
    chapterId: 'ch10-integration',
    title: 'ত্রিকোণমিতিক যোগজ ও UV আংশিক সমাকলন (LIATE হ্যাক)',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'CU', 'JnU', 'GST'],
    examTags: ['JU 25-26', 'JU A 24-25', 'CU A 23-24', 'RU C 22-23', 'GST A 23-24'],
    solvingCards: [
      {
        id: 'm10-t28-f1',
        label: '$a+b\\cos^2 x$ ও $\\sin^2 ax$ হ্যাক',
        latex:
          '\\begin{gathered} \\int \\tfrac{dx}{a+b\\cos^2 x}:\\; \\div\\cos^2 x \\\\ \\int \\sin^2 ax\\,dx = \\tfrac{x}{2}-\\tfrac{\\sin 2ax}{4a} \\end{gathered}',
        note: '$\\cos^2 x$ বা $\\sin^2 x$ হরে থাকলেই $\\cos^2 x$ দিয়ে ভাগ করে $\\tan x = z$!',
      },
      {
        id: 'm10-t28-f2',
        label: 'LIATE ও $\\ln x$ ফিক্সড রেজাল্ট',
        latex:
          '\\begin{gathered} \\int u\\,dv = uv - \\int v\\,du \\\\ \\int \\ln x\\,dx = x(\\ln x - 1) \\\\ \\int (\\ln x)^2\\,dx = x(\\ln x)^2 \\\\ - 2x\\ln x + 2x \\end{gathered}',
        note: 'LIATE ক্রমে আগে থাকা ফাংশন $u$: Log, Inverse, Alg, Trig, Exp!',
      },
      {
        id: 'm10-t28-f3',
        label: 'ইনভার্স-UV সুপার-শর্টকাট',
        latex:
          '\\begin{gathered} \\int 2x\\tan^{-1}x\\,dx \\\\ = (1+x^2)\\tan^{-1}x - x \\\\ \\int x\\sec^{-1}x\\,dx \\\\ = \\tfrac{x^2}{2}\\sec^{-1}x - \\tfrac{\\sqrt{x^2-1}}{2} \\end{gathered}',
        note: 'JU 25-26-এ ইনভার্স UV সরাসরি আসে—প্রথম পদ $\\frac{x^{n+1}}{n+1}\\text{inv}(x)$ মেলাও!',
      },
    ],
    speedShortcut:
      '$\\int\\frac{dx}{1+k\\cos^2 x}=\\frac{1}{\\sqrt{1+k}}\\tan^{-1}\\left(\\frac{\\tan x}{\\sqrt{1+k}}\\right)$, আর $\\int\\ln x\\,dx = x\\ln x - x$!',
    smartLabel: 'ত্রিকোণমিতিক ও UV স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\int \\frac{dx}{1+3\\cos^2 x}$ দেখলেই $k=3 \\implies \\sqrt{1+3}=2$, তাই ২ সেকেন্ডে $\\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right)+C$!',
      'ধাপ ২: $\\int \\frac{dx}{\\cos^2 x\\sqrt{1+\\tan x}} = \\int \\frac{\\sec^2 x\\,dx}{\\sqrt{1+\\tan x}} = 2\\sqrt{1+\\tan x}+C$।',
      'ধাপ ৩: DI (Tabular) ট্রিক: $\\int x e^{-x}\\,dx = -xe^{-x} - e^{-x} + C$ (চিহ্ন $+, -$ পর্যায়ক্রমে)।',
      'ধাপ ৪: $\\int_1^2 \\ln x\\,dx = [x\\ln x - x]_1^2 = 2\\ln 2 - 1$ — ভার্সিটির অত্যন্ত প্রিয় নির্দিষ্ট UV!',
    ],
    whenAndUnits: [
      '$\\int \\sin x\\cos x\\,dx$-এর তিনটি সমতুল্য উত্তর: $\\frac{1}{2}\\sin^2 x$, $-\\frac{1}{2}\\cos^2 x$, এবং $-\\frac{1}{4}\\cos 2x$ (পার্থক্য শুধু ধ্রুবক!)।',
      '$\\int x^2\\tan^{-1}x\\,dx$-এ প্রথম পদ $\\frac{x^3}{3}\\tan^{-1}x$, তারপর $-\\frac{x^2}{6}+\\frac{1}{6}\\ln(1+x^2)+C$।',
      '$\\int \\sin^2 4x\\,dx = \\frac{1}{2}(x - \\frac{\\sin 8x}{8}) = \\frac{1}{16}(8x - \\sin 8x)$।',
    ],
    backgroundConcept:
      'গুণফলের অন্তরীকরণ $(uv)\'=u\'v+uv\'$ উল্টে দিলেই আংশিক সমাকলন $\\int u\\,dv = uv-\\int v\\,du$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'RU C 22-23',
        problem: '$\\int \\frac{dx}{1+3\\cos^2 x}$ এর মান কত?',
        steps: [
          { label: '$k=3$ শর্টকাট', content: '$\\sqrt{1+k} = \\sqrt{4} = 2$' },
          { label: 'উত্তর', content: '$\\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right)+C$' },
        ],
        answer: '$\\frac{1}{2}\\tan^{-1}\\left(\\frac{\\tan x}{2}\\right)+C$',
      },
      {
        source: 'JU 25-26',
        problem: '$\\int 2x\\tan^{-1}x\\,dx = ?$',
        steps: [
          { label: 'LIATE ($u=\\tan^{-1}x$)', content: '$x^2\\tan^{-1}x - \\int \\frac{x^2}{1+x^2}\\,dx$' },
          { label: 'সরল করো', content: '$x^2\\tan^{-1}x - (x - \\tan^{-1}x) = (1+x^2)\\tan^{-1}x - x + C$' },
        ],
        answer: '$(1+x^2)\\tan^{-1}x - x + C$',
      },
    ],
    varsityTrap:
      '$\\int (\\ln x)^2\\,dx$-এ শেষের দুটি পদের চিহ্ন খেয়াল রাখো: $x(\\ln x)^2 - 2x\\ln x + 2x + C$ (প্লাস, মাইনাস, প্লাস)!',
  },

  // =========================================================================
  // TYPE 29: নির্দিষ্ট যোগজ ১ — সীমা-শিফট, অযুগ্ম ফাংশন ও প্রপার্টি হ্যাক
  // =========================================================================
  {
    id: 29,
    chapterId: 'ch10-integration',
    title: 'নির্দিষ্ট যোগজ ১: সীমা-শিফট, অযুগ্ম ও প্রপার্টি হ্যাক',
    tier: 'high',
    varsityTags: ['GST', 'RU', 'CU', 'JU', 'JnU'],
    examTags: ['GST A 25-26', 'DU A 25-26', 'RU C 25-26', 'CU A 24-25', 'GST A 23-24'],
    solvingCards: [
      {
        id: 'm10-t29-f1',
        label: 'সীমা শিফট ও স্কেলিং হ্যাক',
        latex:
          '\\begin{gathered} \\int_a^b f(x+k)\\,dx = \\int_{a+k}^{b+k} f(u)\\,du \\\\ \\int_a^b f(px+q)\\,dx \\\\ = \\tfrac{1}{p}\\int_{pa+q}^{pb+q} f(u)\\,du \\end{gathered}',
        note: 'শুধু $x+k$ শিফটে মান অপরিবর্তিত; $px+q$ থাকলে $\\frac{1}{|p|}$ গুণ করো!',
      },
      {
        id: 'm10-t29-f2',
        label: 'অযুগ্ম ও কিং (King) প্রপার্টি',
        latex:
          '\\begin{gathered} f(-x)=-f(x) \\\\ \\Rightarrow \\int_{-a}^a f(x)\\,dx = 0 \\\\ \\int_0^{\\pi/2} \\tfrac{dx}{1+\\tan^n x} = \\tfrac{\\pi}{4} \\end{gathered}',
        note: '$-a$ থেকে $+a$ সীমা দেখলেই আগে অযুগ্ম ($0$) চেক করো!',
      },
      {
        id: 'm10-t29-f3',
        label: 'লাইবনিৎস ও বিটা শর্টকাট',
        latex:
          '\\begin{gathered} \\tfrac{d}{dx}\\int_a^x f(t)\\,dt = f(x) \\\\ \\int_0^1 x^m(1-x)^n\\,dx = \\tfrac{m!\\,n!}{(m+n+1)!} \\end{gathered}',
        note: '$\\int_0^x f(t)\\,dt$-এর চরম মান চাইলে $f(x)=0$ বসিয়ে ৩ সেকেন্ডে উত্তর!',
      },
    ],
    speedShortcut:
      '$\\int_a^b f(px+q)\\,dx$-এ মানকে $|p|$ দিয়ে ভাগ, অযুগ্মে $\\int_{-a}^a = 0$, আর $\\int_0^1 x^m(1-x)^n\\,dx = \\frac{m!n!}{(m+n+1)!}$!',
    smartLabel: 'নির্দিষ্ট যোগজ প্রপার্টি স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\int_0^4 f(x)\\,dx = 6$ দিলে $\\int_{-1}^3 f(x+1)\\,dx$-এর সীমা $+1$ হয়ে $[0,4]$ হয়—মান সরাসরি $6$!',
      'ধাপ ২: $\\int_0^1 f(x)\\,dx = 10$ দিলে $\\int_0^1 xf(x^2)\\,dx$-এ $u=x^2 \\Rightarrow \\frac{1}{2}\\times 10 = 5$।',
      'ধাপ ৩: $\\int_0^1 f=2, \\int_0^5 f=1$ দিলে $\\int_1^5 f = \\int_0^5 - \\int_0^1 = 1 - 2 = -1$।',
      'ধাপ ৪: $F(x) = \\int_0^x g(t)\\,dt$ হলে $F\'(x) = g(x)$ — সমাকলন না করেই চরম বিন্দু বা অন্তরজ বের করো!',
    ],
    whenAndUnits: [
      '$\\int_0^1 f(1-2x)\\,dx$-এ $p=-2$, সীমা উল্টে গিয়ে চিহ্ন কাটাকাটি হয়ে মান হয় $\\frac{1}{2}\\int f(u)\\,du$।',
      '$\\int_0^x f(p)f\'(p)\\,dp = \\frac{1}{2}[\\{f(x)\\}^2 - \\{f(0)\\}^2]$।',
      '$l(\\alpha) = \\int_0^1 (x^2-\\alpha)^2\\,dx$ সর্বনিম্ন হয় যখন $\\alpha = \\int_0^1 x^2\\,dx = \\frac{1}{3}$ (গড় মান হ্যাক!)।',
    ],
    backgroundConcept:
      'নির্দিষ্ট যোগজ সীমা-ভিত্তিক যোগফল হওয়ায় চলকের নাম ও স্থানান্তরে মান অপরিবর্তিত থাকে এবং $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$।',
    referenceTable: {
      title: 'নির্দিষ্ট যোগজের ৫-সেকেন্ড গোল্ডেন প্রপার্টি',
      headers: ['প্যাটার্ন', 'ইনস্ট্যান্ট শর্টকাট', 'উদাহরণ'],
      rows: [
        { cells: ['$\\int_a^b f(x+k)\\,dx$', 'সীমায় $+k$ যোগ (মান সমান)', '$\\int_{-1}^3 f(x+1) = \\int_0^4 f$'] },
        { cells: ['$\\int_a^b f(px+q)\\,dx$', 'মান $\\div |p|$', '$\\int_0^1 f(3x+1) = \\frac{1}{3}\\int_1^4 f$'] },
        { cells: ['$\\int_0^{\\pi/2} \\frac{dx}{1+\\tan^n x}$', '$\\frac{\\pi}{4}$ (সব $n$-এর জন্য)', '$n=1,2,3 \\implies \\frac{\\pi}{4}$'] },
        { cells: ['$\\int_0^1 x^4(1-x)^5\\,dx$', '$\\frac{4!5!}{10!}$', '$\\frac{1}{1260}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'RU C 25-26',
        problem: 'যদি $\\int_0^1 f(x)\\,dx = 10$ হয় তবে $\\int_0^1 xf(x^2)\\,dx$ কত?',
        steps: [
          { label: '$u=x^2$ প্রতিস্থাপন', content: '$x\\,dx = \\frac{1}{2}du$, সীমা $0\\to 1$ একই থাকে' },
          { label: 'উত্তর', content: '$\\frac{1}{2}\\times 10 = 5$' },
        ],
        answer: '$5$',
      },
      {
        source: 'RU C 18-19',
        problem: '$\\int_0^1 x^4(1-x)^5\\,dx =$ কত?',
        steps: [
          { label: 'বিটা শর্টকাট', content: '$\\frac{4!\\,5!}{(4+5+1)!} = \\frac{24\\times 120}{10\\times 9\\times 8\\times 7\\times 6\\times 120}$' },
          { label: 'কাটাকাটি', content: '$\\frac{24}{10\\times 9\\times 8\\times 7\\times 6} = \\frac{1}{1260}$' },
        ],
        answer: '$\\frac{1}{1260}$',
      },
    ],
    varsityTrap:
      '$\\int_0^5 f = 1$ আর $\\int_0^1 f = 2$ দিলে বড় সীমা থেকে ছোট সীমা বিয়োগ করো ($1-2 = -1$); যোগ করে $3$ দাগিয়ো না!',
  },

  // =========================================================================
  // TYPE 30: নির্দিষ্ট যোগজ ২ — প্রতিস্থাপন, লগ-সূচক ও ত্রিকোণমিতিক লিমিট
  // =========================================================================
  {
    id: 30,
    chapterId: 'ch10-integration',
    title: 'নির্দিষ্ট যোগজ ২: প্রতিস্থাপন, লগ-সূচক ও ত্রিকোণমিতিক লিমিট',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['JnU A 25-26', 'RU C 25-26', 'GST A 24-25', 'JU A 23-24', 'GST A 22-23'],
    solvingCards: [
      {
        id: 'm10-t30-f1',
        label: '$\\frac{1}{1\\pm\\sin x}$ ও রুট-ত্রিকোণমিতি',
        latex:
          '\\begin{gathered} \\int \\tfrac{dx}{1\\pm\\sin x} = \\tan x \\mp \\sec x \\\\ \\int_0^{\\pi/2}\\tfrac{dx}{1+\\cos x} = 1 \\\\ \\int_0^{\\pi/2}\\sqrt{1+\\sin x}\\,dx = 2 \\end{gathered}',
        note: '$\\int_0^{\\pi/4}\\frac{dx}{1+\\sin x}=2-\\sqrt{2}$, আর $\\frac{dx}{1-\\sin x}=\\sqrt{2}$ মুখস্থ!',
      },
      {
        id: 'm10-t30-f2',
        label: 'লগ-সূচক ফিক্সড লিমিট',
        latex:
          '\\begin{gathered} \\int_0^{\\ln 2}\\tfrac{e^x}{1+e^x}\\,dx = \\ln\\tfrac{3}{2} \\\\ \\int_0^1 \\tfrac{1-x}{1+x}\\,dx = 2\\ln 2 - 1 = \\ln\\tfrac{4}{e} \\\\ \\int_1^e \\tfrac{dx}{x(1+\\ln x)} = \\ln 2 \\end{gathered}',
        note: 'প্রতিস্থাপনের সাথে সাথেই নতুন লিমিট বসিয়ে দাও—আগের চলকে ফিরো না!',
      },
      {
        id: 'm10-t30-f3',
        label: 'পাওয়ার-সাইন ও $\\sin^2 x$ হ্যাক',
        latex:
          '\\begin{gathered} \\int_0^{\\pi/2} \\cos^n x\\sin x\\,dx = \\tfrac{1}{n+1} \\\\ \\int_0^{\\pi/2} \\sin^2 x\\,dx = \\tfrac{\\pi}{4} \\\\ \\int_0^1 xe^{x^2}\\,dx = \\tfrac{e-1}{2} \\end{gathered}',
        note: '$\\cos^n x\\sin x$ ($0\\to\\frac{\\pi}{2}$) দেখলেই সরাসরি $\\frac{1}{n+1}$ (যেমন $n=5 \\Rightarrow \\frac{1}{6}$)!',
      },
    ],
    speedShortcut:
      '$\\int_0^{\\pi/2}\\cos^n x\\sin x\\,dx=\\frac{1}{n+1}$, $\\int_0^1\\frac{1-x}{1+x}\\,dx=2\\ln 2-1$, আর $\\int\\frac{dx}{1\\pm\\sin x}=\\tan x\\mp\\sec x$!',
    smartLabel: 'নির্দিষ্ট প্রতিস্থাপন ও ত্রিকোণমিতি',
    shortcutBreakdown: [
      'ধাপ ১: $\\int_1^{e^k} \\frac{dx}{x(1+\\ln x)^2}$-এ $u=1+\\ln x$ ধরলে লিমিট $1\\to k+1$, উত্তর সরাসরি $1 - \\frac{1}{k+1} = \\frac{k}{k+1}$!',
      'ধাপ ২: $\\int_0^{\\pi/4} \\frac{\\sin 2\\theta}{\\sin^4\\theta+\\cos^4\\theta}\\,d\\theta$-তে $\\cos^4\\theta$ ভাগ করে $u=\\tan^2\\theta \\Rightarrow [\\tan^{-1}u]_0^1 = \\frac{\\pi}{4}$।',
      'ধাপ ৩: $\\int_0^a \\sqrt{px+q}\\,dx = \\frac{2}{3p}[(pa+q)^{3/2} - q^{3/2}]$ — সরাসরি বসিয়ে দাও।',
      'ধাপ ৪: $\\int_a^b \\frac{dx}{px+q} = \\frac{1}{p}\\ln\\left|\\frac{pb+q}{pa+q}\\right|$ — এক লাইনে উত্তর!',
    ],
    whenAndUnits: [
      '$2\\ln 2 - 1 = \\ln 4 - \\ln e = \\ln\\left(\\frac{4}{e}\\right)$ — অপশনে যেকোনো একটি রূপ থাকতে পারে!',
      '$\\int_0^{\\pi/4}\\frac{\\cos 2x}{\\cos^2 x}\\,dx = \\int_0^{\\pi/4}(2-\\sec^2 x)\\,dx = \\frac{\\pi}{2}-1$।',
      '$\\int_1^{15} \\frac{x+2}{(x+1)(x+3)}\\,dx = \\frac{1}{2}[\\ln(x^2+4x+3)]_1^{15} = \\frac{1}{2}\\ln\\frac{288}{8} = \\ln 6$।',
    ],
    backgroundConcept:
      'নির্দিষ্ট যোগজে $u=g(x)$ প্রতিস্থাপন করে সীমা $g(a)\\to g(b)$ বদলে নিলে মূল চলকে ফেরার ঝামেলা ছাড়াই অর্ধেক সময়ে উত্তর আসে।',
    referenceTable: {
      title: 'ভার্সিটিতে বারবার আসা ফিক্সড লিমিট মান',
      headers: ['নির্দিষ্ট যোগজ', 'সরাসরি মান', 'কুইক ক্লু'],
      rows: [
        { cells: ['$\\int_0^{\\pi/4}\\frac{dx}{1+\\sin x}$', '$2-\\sqrt{2}$', '$[\\tan x-\\sec x]_0^{\\pi/4}$'] },
        { cells: ['$\\int_0^{\\pi/4}\\frac{dx}{1-\\sin x}$', '$\\sqrt{2}$', '$[\\tan x+\\sec x]_0^{\\pi/4}$'] },
        { cells: ['$\\int_0^{\\pi/3}\\frac{dx}{1-\\sin x}$', '$1+\\sqrt{3}$', '$(\\sqrt{3}+2)-1$'] },
        { cells: ['$\\int_1^{e^2}\\frac{dx}{x(1+\\ln x)^2}$', '$\\frac{2}{3}$', '$1 - \\frac{1}{3}$'] },
        { cells: ['$\\int_0^{\\pi/2}\\sqrt{1+\\sin x}\\,dx$', '$2$', '$\\sin\\frac{x}{2}+\\cos\\frac{x}{2}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 24-25',
        problem: '$\\int_1^{e^2}\\frac{dx}{x(1+\\ln x)^2}$ এর মান কত?',
        steps: [
          { label: '$u=1+\\ln x$', content: 'লিমিট $1\\to 1+2=3$' },
          { label: 'শর্টকাট', content: '$\\left[-\\frac{1}{u}\\right]_1^3 = 1 - \\frac{1}{3} = \\frac{2}{3}$' },
        ],
        answer: '$\\frac{2}{3}$',
      },
      {
        source: 'BUP 25-26',
        problem: '$\\int_0^{\\pi/4}\\frac{\\sin 2\\theta\\,d\\theta}{\\sin^4\\theta+\\cos^4\\theta} = ?$',
        steps: [
          { label: '$\\cos^4\\theta$ ভাগ', content: '$u = \\tan^2\\theta \\implies du = 2\\tan\\theta\\sec^2\\theta\\,d\\theta$' },
          { label: 'লিমিট $0\\to 1$', content: '$\\int_0^1 \\frac{du}{1+u^2} = \\tan^{-1}(1) = \\frac{\\pi}{4}$' },
        ],
        answer: '$\\frac{\\pi}{4}$',
      },
    ],
    varsityTrap:
      '$\\int_0^2 \\frac{dx}{\\sqrt{4x+1}}$-এ $x$-এর সহগ $4$ দিয়ে ভাগ করতে ভুলো না: $\\frac{2}{4}[\\sqrt{9}-\\sqrt{1}] = 1$ (তাই অপশনে না থাকলে উত্তর `none`)!',
  },

  // =========================================================================
  // TYPE 31: নির্দিষ্ট যোগজ ৩ — ইনভার্স, রুট (√2ax-x², √a²±x²) ও পরমমান হ্যাক
  // =========================================================================
  {
    id: 31,
    chapterId: 'ch10-integration',
    title: 'নির্দিষ্ট যোগজ ৩: ইনভার্স, রুট ও পরমমান ($|x-a|$) হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'JnU', 'GST', 'SUST'],
    examTags: ['RU C 25-26', 'JnU A 25-26', 'JU 25-26', 'GST A 24-25', 'JU A 22-23'],
    solvingCards: [
      {
        id: 'm10-t31-f1',
        label: 'পরমমান V-ত্রিভুজ ৫-সেকেন্ড হ্যাক',
        latex:
          '\\begin{gathered} \\int_a^b |x-c|\\,dx = \\tfrac{(c-a)^2+(b-c)^2}{2} \\\\ \\int_{-b}^{-a}(x+|x|)\\,dx = 0\\;(a,b>0) \\end{gathered}',
        note: '$a\\le c\\le b$ হলে দুটো সমকোণী ত্রিভুজের ক্ষেত্রফল যোগ করো—৫ সেকেন্ডে উত্তর!',
      },
      {
        id: 'm10-t31-f2',
        label: 'রুট-বৃত্ত ও $\\sqrt{2ax-x^2}$ হ্যাক',
        latex:
          '\\begin{gathered} \\int_0^{2a}\\tfrac{dx}{\\sqrt{2ax-x^2}}=\\pi,\\; \\int_0^a = \\tfrac{\\pi}{2} \\\\ \\int_0^a\\sqrt{a^2-x^2}\\,dx = \\tfrac{\\pi a^2}{4} \\end{gathered}',
        note: 'যেকোনো $a>0$-এর জন্যই $\\int_0^{2a}\\frac{dx}{\\sqrt{2ax-x^2}}=\\pi$ (অর্ধবৃত্ত)!',
      },
      {
        id: 'm10-t31-f3',
        label: 'ইনভার্স ফিক্সড মান ও $\\sqrt{a^2\\pm x^2}$',
        latex:
          '\\begin{gathered} \\int_0^1\\tfrac{x}{1+x^4}\\,dx = \\tfrac{\\pi}{8} \\\\ \\int_0^1\\tfrac{\\tan^{-1}x}{1+x^2}\\,dx = \\tfrac{\\pi^2}{32} \\\\ \\int_0^1\\tfrac{\\sin^{-1}x}{\\sqrt{1-x^2}}\\,dx = \\tfrac{\\pi^2}{8} \\end{gathered}',
        note: 'এই তিনটি ইনভার্স লিমিট ভার্সিটিতে হুবহু আসে—সরাসরি মুখস্থ রাখো!',
      },
    ],
    speedShortcut:
      '$\\int_a^b |x-c|\\,dx = \\frac{(c-a)^2+(b-c)^2}{2}$, $\\int_0^{2a}\\frac{dx}{\\sqrt{2ax-x^2}}=\\pi$, আর $\\int_0^a\\sqrt{a^2-x^2}\\,dx=\\frac{\\pi a^2}{4}$!',
    smartLabel: 'ইনভার্স, রুট ও পরমমান স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $\\int_0^{10} |x-5|\\,dx$: $a=0, c=5, b=10 \\Rightarrow \\frac{5^2+5^2}{2} = 25$ (মাত্র ৩ সেকেন্ডে!)।',
      'ধাপ ২: ঋণাত্মক ব্যবধিতে ($x \\le 0$) সবসময় $|x| = -x$, তাই $\\int_{-3}^{-2}(x+|x|)\\,dx = \\int 0\\,dx = 0$!',
      'ধাপ ৩: $\\int_0^3 \\sqrt{9-x^2}\\,dx$ মানে $r=3$ বৃত্তের $\\frac{1}{4}$ অংশ $= \\frac{9\\pi}{4}$ — সূত্রও লাগবে না!',
      'ধাপ ৪: $\\int_0^k \\sqrt{a^2+x^2}\\,dx = \\frac{k}{2}\\sqrt{a^2+k^2} + \\frac{a^2}{2}\\ln\\left(\\frac{k+\\sqrt{a^2+k^2}}{a}\\right)$ (JU 25-26 প্যাটার্ন)।',
    ],
    whenAndUnits: [
      '$\\int_0^1 |x-1|\\,dx$-এ $c=1$ প্রান্তবিন্দু, তাই একটিই ত্রিভুজ $= \\frac{1^2}{2} = \\frac{1}{2}$।',
      '$\\int_0^a \\frac{dx}{\\sqrt{a^2-b^2x^2}} = \\frac{1}{b}\\sin^{-1}\\left(\\frac{bx}{a}\\right)$ — $x$-এর সহগ $b$ দিয়ে ভাগ দাও!',
      'উর্ধ্বসীমা নিম্নসীমার চেয়ে ছোট হলে ($\\int_1^{1/\\sqrt{2}}$) উত্তর ঋণাত্মক ($-\\frac{\\pi}{4}$) হবে।',
    ],
    backgroundConcept:
      '$y=|x-c|$ গ্রাফ $(c,0)$-এ V-আকৃতির দুটো ত্রিভুজ তৈরি করে, আর $y=\\sqrt{a^2-x^2}$ হলো $a$ ব্যাসার্ধের বৃত্তের প্রথম চতুর্ভাগ।',
    referenceTable: {
      title: 'পরমমান ও ইনভার্স ১-সেকেন্ড মেমোরি কার্ড',
      headers: ['প্রশ্ন', 'সরাসরি উত্তর', 'কারণ / হ্যাক'],
      rows: [
        { cells: ['$\\int_{-1}^1 |x|\\,dx$', '$1$', '$\\frac{1^2+1^2}{2} = 1$'] },
        { cells: ['$\\int_0^{10} |x-5|\\,dx$', '$25$', '$\\frac{5^2+5^2}{2} = 25$'] },
        { cells: ['$\\int_0^2 |x-1|\\,dx$', '$1$', '$\\frac{1^2+1^2}{2} = 1$'] },
        { cells: ['$\\int_0^1 \\frac{dx}{\\sqrt{2x-x^2}}$', '$\\frac{\\pi}{2}$', '$a=1$, অর্ধ-সীমা'] },
        { cells: ['$\\int_0^{2b} \\frac{dx}{\\sqrt{2bx-x^2}}$', '$\\pi$', 'পূর্ণ সীমা $0\\to 2b$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'JnU A 25-26',
        problem: '$\\int_0^{10} |x-5|\\,dx$ এর মান কত?',
        steps: [
          { label: 'V-ত্রিভুজ হ্যাক', content: '$c=5$ বিন্দুতে ভাঙে; বাম ভূমি $=5$, ডান ভূমি $=5$' },
          { label: 'উত্তর', content: '$\\frac{5^2+5^2}{2} = 25$' },
        ],
        answer: '$25$',
      },
      {
        source: 'JU A 24-25',
        problem: '$\\int_0^1 \\frac{\\tan^{-1}x}{1+x^2}\\,dx$ এর মান কোনটি?',
        steps: [
          { label: '$z=\\tan^{-1}x$', content: 'লিমিট $0\\to \\frac{\\pi}{4}$' },
          { label: 'উত্তর', content: '$\\left[\\frac{z^2}{2}\\right]_0^{\\pi/4} = \\frac{\\pi^2}{32}$' },
        ],
        answer: '$\\frac{\\pi^2}{32}$',
      },
    ],
    varsityTrap:
      '$\\int_1^{1/\\sqrt{2}} \\frac{dx}{\\sqrt{1-x^2}}$-এ নিম্নসীমা $1$ বড় ও উর্ধ্বসীমা $\\frac{1}{\\sqrt{2}}$ ছোট—তাই $\\frac{\\pi}{4}-\\frac{\\pi}{2} = -\\frac{\\pi}{4}$, প্লাস দাগিয়ো না!',
  },

  // =========================================================================
  // TYPE 32: ক্ষেত্রফল ১ — পরাবৃত্ত-রেখা (8a²/3m³), উপবৃত্ত (πab) ও বৃত্ত হ্যাক
  // =========================================================================
  {
    id: 32,
    chapterId: 'ch10-integration',
    title: 'ক্ষেত্রফল ১: পরাবৃত্ত-রেখা ($\\frac{8a^2}{3m^3}$), উপবৃত্ত ও বৃত্ত হ্যাক',
    tier: 'high',
    varsityTags: ['RU', 'JU', 'CU', 'JnU', 'GST'],
    examTags: ['GST A 25-26', 'JnU A 25-26', 'RU C 24-25', 'JU A 23-24', 'DU A 24-25'],
    solvingCards: [
      {
        id: 'm10-t32-f1',
        label: 'পরাবৃত্ত ও সরলরেখা সুপার-হ্যাক',
        latex:
          '\\begin{gathered} y^2=4ax,\\; y=mx \\Rightarrow A=\\tfrac{8a^2}{3m^3} \\\\ x^2=4ay,\\; y=mx \\Rightarrow A=\\tfrac{8a^2 m^3}{3} \\end{gathered}',
        note: '$y^2=4ax$-এ $m^3$ নিচে, আর $x^2=4ay$-এ $m^3$ উপরে—৩ সেকেন্ডে উত্তর!',
      },
      {
        id: 'm10-t32-f2',
        label: 'দুই পরাবৃত্ত ও উপকেন্দ্রিক লম্ব',
        latex:
          '\\begin{gathered} y^2=4ax,\\; x^2=4by \\Rightarrow A=\\tfrac{16ab}{3} \\\\ y^2=4ax,\\; x=a \\Rightarrow A=\\tfrac{8a^2}{3} \\\\ y=ax^2+bx+c \\Rightarrow \\tfrac{|\\Delta|^{3/2}}{6a^2} \\end{gathered}',
        note: 'যেকোনো দ্বিঘাত ও রেখার আবদ্ধ ক্ষেত্রফল $= \\frac{|a|}{6}(\\beta-\\alpha)^3$!',
      },
      {
        id: 'm10-t32-f3',
        label: 'উপবৃত্ত ও বৃত্ত ১-সেকেন্ড হ্যাক',
        latex:
          '\\begin{gathered} \\tfrac{x^2}{a^2}+\\tfrac{y^2}{b^2}=1 \\Rightarrow A=\\pi ab \\\\ x^2+y^2=r^2 \\Rightarrow A=\\pi r^2 \\\\ \\text{১ম চতুর্ভাগ } (y=x) \\Rightarrow \\tfrac{\\pi r^2}{8} \\end{gathered}',
        note: '$Px^2+Qy^2=R$ হলে $A = \\frac{\\pi R}{\\sqrt{PQ}}$ — ভাগ করারও দরকার নেই!',
      },
    ],
    speedShortcut:
      '$y^2=4ax, y=mx$ হলে $\\frac{8a^2}{3m^3}$; $x^2=4ay, y=mx$ হলে $\\frac{8a^2m^3}{3}$; আর উপবৃত্তে $\\pi ab$!',
    smartLabel: 'পরাবৃত্ত, উপবৃত্ত ও বৃত্ত ক্ষেত্রফল',
    shortcutBreakdown: [
      'ধাপ ১: $y^2=4x$ ($a=1$) ও $y=2x$ ($m=2$) $\\implies A = \\frac{8(1)^2}{3(2)^3} = \\frac{1}{3}$ (মাত্র ২ সেকেন্ড!)।',
      'ধাপ ২: $x^2=4y$ ($a=1$) ও $y=2x$ ($m=2$) $\\implies A = \\frac{8(1)^2(2)^3}{3} = \\frac{64}{3}$ (GST 25-26)!',
      'ধাপ ৩: মূল $\\alpha, \\beta$ জানলে $\\int_\\alpha^\\beta |a|(x-\\alpha)(\\beta-x)\\,dx = \\frac{|a|}{6}(\\beta-\\alpha)^3$ — যেমন $y=x^2, y=4$-এ $\\alpha=-2, \\beta=2 \\implies \\frac{1}{6}(4)^3 = \\frac{32}{3}$!',
      'ধাপ ৪: $x^2+y^2=1$ ও $4x^2+y^2=4$-এর ১ম চতুর্ভাগে আবদ্ধ ক্ষেত্রফল $= \\frac{1}{4}(\\pi\\cdot 1\\cdot 2 - \\pi\\cdot 1^2) = \\frac{\\pi}{4}$!',
    ],
    whenAndUnits: [
      'অবস্থান অক্ষের সাথে $y=ax^2$ ও $y=h$ আবদ্ধ হলে ক্ষেত্রফল $= \\frac{4}{3}h\\sqrt{\\frac{h}{a}}$ (আয়তক্ষেত্রের $\\frac{2}{3}$ অংশ!)।',
      '$x=y^2$ ও $y=x-2$-এ $y^2-y-2=0 \\implies y=-1,2 \\implies \\frac{1}{6}(2-(-1))^3 = \\frac{27}{6} = \\frac{9}{2}$।',
      'জ্যা $c$ কেন্দ্রে $\\theta$ কোণ করলে ব্যাসার্ধ $r = \\frac{c}{2\\sin(\\theta/2)}$; $\\theta=\\frac{\\pi}{3}$ হলে $r=c$ (সমবাহু ত্রিভুজ!)।',
    ],
    backgroundConcept:
      'আর্কিমিডিসের পরাবৃত্ত সূত্র অনুযায়ী পরাবৃত্তের আবদ্ধ ক্ষেত্রফল সবসময় অন্তর্লিখিত আয়তক্ষেত্রের $\\frac{2}{3}$ গুণ—সেখান থেকেই $\\frac{8a^2}{3m^3}$ ও $\\frac{|a|}{6}(\\beta-\\alpha)^3$ আসে।',
    referenceTable: {
      title: 'ভার্সিটি ক্ষেত্রফলের অল-ইন-ওয়ান চ্যাম্পিয়ন টেবিল',
      headers: ['বক্ররেখা ও রেখা', 'শর্টকাট সূত্র', 'দ্রুত উদাহরণ'],
      rows: [
        { cells: ['$y^2=4ax, y=mx$', '$\\frac{8a^2}{3m^3}$', '$y^2=4x, y=x \\Rightarrow \\frac{8}{3}$'] },
        { cells: ['$x^2=4ay, y=mx$', '$\\frac{8a^2 m^3}{3}$', '$x^2=4y, y=2x \\Rightarrow \\frac{64}{3}$'] },
        { cells: ['$y^2=4ax$, উপকেন্দ্রিক লম্ব', '$\\frac{8a^2}{3}$', '$y^2=2x \\Rightarrow \\frac{2}{3}$'] },
        { cells: ['$Px^2+Qy^2=R$', '$\\frac{\\pi R}{\\sqrt{PQ}}$', '$9x^2+4y^2=36 \\Rightarrow 6\\pi$'] },
        { cells: ['দ্বিঘাত, মূল $\\alpha,\\beta$', '$\\frac{|a|}{6}(\\beta-\\alpha)^3$', '$y=2x-x^2 \\Rightarrow \\frac{4}{3}$'] },
      ],
    },
    solvedExamples: [
      {
        source: 'GST A 25-26',
        problem: 'সরলরেখা $y=2x$ এবং পরাবৃত্ত $x^2=4y$ দ্বারা আবদ্ধ ক্ষেত্রফল কত?',
        steps: [
          { label: '$x^2=4ay$ হ্যাক', content: 'এখানে $4a=4 \\implies a=1$, এবং $m=2$' },
          { label: 'উত্তর', content: '$\\frac{8a^2 m^3}{3} = \\frac{8\\times 1\\times 8}{3} = \\frac{64}{3}$' },
        ],
        answer: '$\\frac{64}{3}$',
      },
      {
        source: 'JU A 23-24',
        problem: '$9x^2+4y^2=36$ উপবৃত্ত দ্বারা আবদ্ধ ক্ষেত্রফল কত?',
        steps: [
          { label: '$\\pi ab$ হ্যাক', content: '$a=\\sqrt{36/9}=2,\\; b=\\sqrt{36/4}=3$' },
          { label: 'উত্তর', content: '$\\pi ab = 6\\pi$' },
        ],
        answer: '$6\\pi$',
      },
    ],
    varsityTrap:
      '$y^2=4x$ ও $x=2y$ দিলে $y=\\frac{1}{2}x$ অর্থাৎ $m=\\frac{1}{2}$ (ভুলেও $m=2$ বসিয়ো না!)—তাতে $A = \\frac{8}{3(1/8)} = \\frac{64}{3}$ হয়!',
  },

  // =========================================================================
  // TYPE 33: ক্ষেত্রফল ২ — বহুপদী (x^n), হাইপারবোলা (k/x), সরলরেখা ও পরমমান ক্ষেত্রফল
  // =========================================================================
  {
    id: 33,
    chapterId: 'ch10-integration',
    title: 'ক্ষেত্রফল ২: বহুপদী ($x^n$), হাইপারবোলা ($\\frac{k}{x}$) ও জ্যামিতিক হ্যাক',
    tier: 'medium',
    varsityTags: ['RU', 'JU', 'JnU', 'GST'],
    examTags: ['RU C 24-25', 'JU A 24-25', 'GST A 23-24', 'DU A 19-20', 'JnU A 17-18'],
    solvingCards: [
      {
        id: 'm10-t33-f1',
        label: 'বহুপদী ও হাইপারবোলা হ্যাক',
        latex:
          '\\begin{gathered} y=kx^n,\\; [a,b]: \\\\ A = \\tfrac{k}{n+1}(b^{n+1}-a^{n+1}) \\\\ xy=k,\\; [1,e] \\Rightarrow A = k \\end{gathered}',
        note: '$xy=k$, $x=1$ ও $x=e$ দেখলেই উত্তর চোখ বুজে $k$!',
      },
      {
        id: 'm10-t33-f2',
        label: 'সরলরেখা ও পরমমান ত্রিভুজ',
        latex:
          '\\begin{gathered} y=mx,\\; x=a \\Rightarrow A = \\tfrac{1}{2}ma^2 \\\\ y=\\pm|x|,\\; y=\\pm c \\Rightarrow A = c^2 \\end{gathered}',
        note: 'সরলরেখা বা $|x|$ দেখলে সমাকলন বাদ—সরাসরি ত্রিভুজ $\\frac{1}{2}\\times\\text{ভূমি}\\times\\text{উচ্চতা}$!',
      },
      {
        id: 'm10-t33-f3',
        label: 'আয়ত, চিহ্ন ও পোলার ত্রিভুজ',
        latex:
          '\\begin{gathered} A_{\\text{মোট}} = \\int_a^b |f(x)|\\,dx \\\\ A_{\\text{আয়ত}} = (x_2-x_1)(y_2-y_1) \\end{gathered}',
        note: 'রেখা $x$-অক্ষের নিচে নামলে মোট ক্ষেত্রফলে অবশ্যই পরমমান $|f(x)|$ নিতে হবে!',
      },
    ],
    speedShortcut:
      '$y=mx$ ও $x=a$ হলে $\\frac{1}{2}ma^2$, $y=\\pm|x|$ ও $y=\\pm c$ হলে $c^2$, আর $xy=k$ ($1\\to e$) হলে সরাসরি $k$!',
    smartLabel: 'বহুপদী ও জ্যামিতিক ক্ষেত্রফল স্মার্ট',
    shortcutBreakdown: [
      'ধাপ ১: $y=3x$, $x$-অক্ষ ও $x=2 \\implies \\frac{1}{2}\\times 2\\times 6 = 6$ (সমাকলন না করেই ২ সেকেন্ডে!)।',
      'ধাপ ২: $y = -|x|$ ও $y = -4$: ভূমি $8$, উচ্চতা $4 \\implies \\frac{1}{2}\\times 8\\times 4 = 16$ (সরাসরি $c^2 = 4^2 = 16$)।',
      'ধাপ ৩: $xy=k$ এবং $x=1, x=e^m$ হলে $A = k\\ln(e^m) = km$।',
      'ধাপ ৪: মূলবিন্দু ও দুটি পোলার বিন্দু $(r_1,\\theta_1), (r_2,\\theta_2)$-এর ত্রিভুজ ক্ষেত্রফল $= \\frac{1}{2}r_1 r_2|\\sin(\\theta_2-\\theta_1)|$!',
    ],
    whenAndUnits: [
      '$y=kx^2$, $x=a$ থেকে $x=b$ হলে ক্ষেত্রফল $= \\frac{k}{3}(b^3-a^3)$।',
      '$y=x^3$, $x=1$ থেকে $x=3$ হলে $\\frac{1}{4}(3^4-1^4) = \\frac{80}{4} = 20$।',
      '$x=0, x=4, y=1, y=5$ মানে $4\\times 4$ বর্গক্ষেত্র $\\implies 16$ বর্গ একক।',
    ],
    backgroundConcept:
      'সরলরেখা, আয়তক্ষেত্র ও $|x|$ রেখার নিচে সমাকলন আসলে প্রাথমিক জ্যামিতির ত্রিভুজ/আয়ত ক্ষেত্রফল—তাই জ্যামিতি দিয়েই ৩ সেকেন্ডে মেলে।',
    solvedExamples: [
      {
        source: 'GST A 23-24',
        problem: '$xy-4=0$ অধিবৃত্ত, $x$-অক্ষ, $x=1$ এবং $x=e$ দ্বারা সীমাবদ্ধ ক্ষেত্রফল কত?',
        steps: [
          { label: '$xy=k$ হ্যাক', content: 'এখানে $k=4$, সীমা $1\\to e$' },
          { label: 'উত্তর', content: '$4\\ln e - 4\\ln 1 = 4$ বর্গ একক' },
        ],
        answer: '$4$',
      },
      {
        source: 'JnU A 17-18',
        problem: '$y=-|x|$, $x$-অক্ষ ও $y=-4$ দ্বারা আবদ্ধ ক্ষেত্রফল কত?',
        steps: [
          { label: '$c^2$ ত্রিভুজ হ্যাক', content: 'শীর্ষ $(0,0)$, প্রান্ত $(-4,-4)$ ও $(4,-4) \\implies c=4$' },
          { label: 'উত্তর', content: '$c^2 = 4^2 = 16$ বর্গ একক' },
        ],
        answer: '$16$ sq. unit',
      },
    ],
    varsityTrap:
      '$[0,2]$ ব্যবধিতে $y=x-1$ এবং $y=0$-এর মোট ক্ষেত্রফল চাইলে $\\int_0^2(x-1)\\,dx = 0$ হয়—সঠিক প্রকাশ হলো $\\int_0^2 |x-1|\\,dx$!',
  },
];
