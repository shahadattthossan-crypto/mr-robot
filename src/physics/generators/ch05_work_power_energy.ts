import type { SmartPatternDef, TypeGenerator } from '../types';
import { buildSmartMcq, buildStaticDeck, pickOne, type StaticMcqSpec } from './helpers';

const T34_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaLabel: 'ধনাত্মক কাজের কোণ শর্ত',
    sourceTag: 'GST A 25-26',
    prompt: 'ধনাত্মক কাজের ক্ষেত্রে বল ও সরণের মধ্যবর্তী কোণ $\\theta$-এর মান—',
    options: [
      '$0^\\circ \\le \\theta < 90^\\circ$',
      '$0^\\circ < \\theta \\le 180^\\circ$',
      '$0^\\circ \\le \\theta < 180^\\circ$',
      '$90^\\circ < \\theta \\le 180^\\circ$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = Fs\\cos\\theta > 0 \\iff 0^\\circ \\le \\theta < 90^\\circ$',
      whyThisValue: '$0^\\circ$-এ $\\cos 0^\\circ = 1 > 0$, কিন্তু $90^\\circ$-এ $\\cos 90^\\circ = 0$ হয়।',
      steps: ['তাই শর্তটি $0^\\circ \\le \\theta < 90^\\circ$।'],
    },
  },
  {
    id: 'q3',
    formulaLabel: 'সর্বোচ্চ কাজের কোণ',
    sourceTag: 'JnU A 25-26',
    prompt: 'কাজের পরিমাণ সবচেয়ে বেশি হয় যখন প্রযুক্ত বল ও সরণের মধ্যে কোণের মান হয়—',
    options: ['$0^\\circ$', '$45^\\circ$', '$90^\\circ$', '$30^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W_{\\max} = Fs\\cos 0^\\circ = Fs$',
      whyThisValue: '$\\cos\\theta$-এর সর্বোচ্চ মান $1$, যা $\\theta = 0^\\circ$-এ পাওয়া যায়।',
      steps: ['বল ও সরণ একই দিকে হলে কাজ সর্বাধিক।'],
    },
  },
  {
    id: 'q4',
    formulaLabel: 'শূন্য কাজের কোণ',
    sourceTag: 'KhU B 25-26',
    prompt: 'বল ও সরণের মধ্যবর্তী কোণ কত হলে কাজ শূন্য হবে?',
    options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$180^\\circ$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = Fs\\cos 90^\\circ = 0$',
      whyThisValue: 'বল ও সরণ পরস্পর লম্ব ($90^\\circ$) হলে কাজ শূন্য হয়।',
      steps: ['$\\cos 90^\\circ = 0$।'],
    },
  },
  {
    id: 'q5',
    formulaLabel: 'কোণে কৃতকাজ হিসাব',
    sourceTag: 'CU A 25-26',
    prompt: '$500\\text{ g}$ ভরের একটি বস্তু $1\\text{ N}$ বলের ক্রিয়ায় বলের সাথে $60^\\circ$ কোণে $50\\text{ cm}$ সরণ হলে কৃতকাজ কত?',
    options: ['$25\\text{ J}$', '$0.25\\text{ J}$', '$0.50\\text{ J}$', '$12.50\\text{ J}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = Fs\\cos\\theta$',
      whyThisValue: '$W = 1 \\times 0.5 \\times \\cos 60^\\circ = 0.5 \\times 0.5 = 0.25\\text{ J}$ (ভর অপ্রয়োজনীয়)।',
      steps: ['$50\\text{ cm} = 0.5\\text{ m}$ এবং $\\cos 60^\\circ = 0.5$।'],
    },
  },
  {
    id: 'q8',
    formulaLabel: 'কেন্দ্রমুখী বলের কাজ',
    sourceTag: 'CU A 25-26',
    prompt: 'কেন্দ্রমুখী বল দ্বারা কৃত কাজ—',
    options: ['ধনাত্মক', 'অসীম', 'শূন্য', 'ঋণাত্মক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$W = F_c s \\cos 90^\\circ = 0$',
      whyThisValue: 'কেন্দ্রমুখী বল ব্যাসার্ধ বরাবর ও সরণ স্পর্শক বরাবর ($90^\\circ$), তাই কাজ সর্বদা শূন্য।',
      steps: ['বৃত্তপথে সমদ্রুতিতে ঘূর্ণনে কোনো কাজ হয় না।'],
    },
  },
  {
    id: 'q9',
    formulaLabel: 'বৃত্তপথে মার্বেল ঘোরানো',
    sourceTag: 'KhU B 24-25',
    prompt: 'একটি মার্বেলকে সুতায় বেঁধে বৃত্তাকার পথে ঘোরালে কাজের পরিমাণ হবে—',
    options: ['ঋণাত্মক', 'ধনাত্মক', 'সর্বোচ্চ', 'শূন্য'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = Ts\\cos 90^\\circ = 0$',
      whyThisValue: 'সুতার টান ও তাৎক্ষণিক সরণের মধ্যবর্তী কোণ $90^\\circ$, ফলে কৃতকাজ শূন্য।',
      steps: ['কেন্দ্রমুখী বল কখনোই কাজ করে না।'],
    },
  },
  {
    id: 'q10',
    formulaLabel: 'সমবেগে কোণে টানায় কাজ',
    sourceTag: 'JU 25-26',
    prompt: 'একটি গাড়ি ভূমির সাথে $30^\\circ$ কোণে $120\\text{ N}$ বল প্রয়োগ করে $2\\text{ ms}^{-1}$ সমবেগে $1\\text{ min}$ টানলে কত কাজ করবে?',
    options: ['$1.24 \\times 10^4\\text{ J}$', '$1.5 \\times 10^4\\text{ J}$', '$2.24 \\times 10^4\\text{ J}$', '$2.2 \\times 10^4\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = F(vt)\\cos 30^\\circ$',
      whyThisValue: '$s = 2 \\times 60 = 120\\text{ m} \\implies W = 120 \\times 120 \\times 0.866 \\approx 1.24 \\times 10^4\\text{ J}$।',
      steps: ['$14400 \\times 0.866 \\approx 12470\\text{ J}$।'],
    },
  },
  {
    id: 'q12',
    formulaLabel: 'সরাসরি $W = Fs$',
    sourceTag: 'CU A 24-25',
    prompt: '$500\\text{ g}$ ভরের বস্তুকে স্থির অবস্থা থেকে $2\\text{ N}$ বল প্রয়োগে $1\\text{ m}$ দূরত্বে সরানো হলো। কৃতকাজ কত?',
    options: ['$9.8\\text{ J}$', '$2.0\\text{ J}$', '$4.9\\text{ J}$', '$0.5\\text{ J}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = F \\times s$',
      whyThisValue: '$W = 2 \\times 1 = 2.0\\text{ J}$ (ভরের মানের প্রয়োজন নেই)।',
      steps: ['সরাসরি বল ও সরণের গুণফল।'],
    },
  },
  {
    id: 'q41',
    formulaLabel: 'সংরক্ষণশীল বলে পূর্ণ চক্র',
    sourceTag: 'GST A 21-22',
    prompt: 'সংরক্ষণশীল বল দ্বারা $1\\text{ kg}$ ভরের বস্তুকে $A$ থেকে $B$ বিন্দুতে নিয়ে পুনরায় $A$-তে ফিরিয়ে আনা হলো। মোট কৃতকাজ কত জুল?',
    options: ['$1$', '$0$', '$0.5$', '$2$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W_{\\text{closed}} = W_{A\\to B} + W_{B\\to A} = 0$',
      whyThisValue: 'সংরক্ষণশীল বলের ক্ষেত্রে বদ্ধ পথে মোট কৃতকাজ সর্বদা শূন্য।',
      steps: ['আদি ও শেষ অবস্থান একই হওয়ায় নিট কাজ $0\\text{ J}$।'],
    },
  },
  {
    id: 'q46',
    formulaLabel: '$60^\\circ$ কোণে কৃতকাজ',
    sourceTag: 'JU A 24-25',
    prompt: '$15\\text{ N}$ বল প্রয়োগে একটি গাড়িকে বলের সাথে $60^\\circ$ কোণে $50\\text{ m}$ সরালে কৃতকাজের মান কত?',
    options: ['$500\\text{ J}$', '$350\\text{ J}$', '$750\\text{ J}$', '$375\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = Fs\\cos 60^\\circ$',
      whyThisValue: '$W = 15 \\times 50 \\times 0.5 = 375\\text{ J}$।',
      steps: ['$750 / 2 = 375\\text{ J}$।'],
    },
  },
  {
    id: 'q65',
    formulaLabel: 'অভিকর্ষ বলের কাজ চিহ্ন',
    sourceTag: 'RU H 14-15',
    prompt: 'বস্তুকে (i) $a$ থেকে উলম্ব উপরে $b$, (ii) অনুভূমিকভাবে $c$, (iii) খাড়া নিচে $d$-তে নেওয়া হলো। অভিকর্ষ বলের সাপেক্ষে কোনটি সঠিক?',
    options: ['(i)-এ কৃতকাজ ঋণাত্মক', '(ii)-এ কৃতকাজ ধনাত্মক', '(iii)-এ কৃতকাজ ঋণাত্মক', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W_g = mgh\\cos\\theta$',
      whyThisValue: 'অভিকর্ষ নিচে, কিন্তু (i)-এ সরণ উপরে ($180^\\circ$), তাই অভিকর্ষ বলের কাজ ঋণাত্মক।',
      steps: ['(ii)-এ $90^\\circ \\implies 0$, (iii)-এ $0^\\circ \\implies$ ধনাত্মক।'],
    },
  },
  {
    id: 'q171',
    formulaLabel: 'অসংরক্ষণশীল বল শনাক্তকরণ',
    sourceTag: 'JU A 12-13',
    prompt: 'নিচের কোনটি অসংরক্ষণশীল বল?',
    options: ['সান্দ্র বল', 'মাধ্যাকর্ষণ বল', 'তড়িৎ বল', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{অসংরক্ষণশীল: সান্দ্র বল, ঘর্ষণ বল}$',
      whyThisValue: 'সান্দ্র বল ও ঘর্ষণ বল অসংরক্ষণশীল; মহাকর্ষ ও তড়িৎ বল সংরক্ষণশীল।',
      steps: ['অসংরক্ষণশীল বলের কাজ পথের ওপর নির্ভর করে।'],
    },
  },
];

const T35_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q23',
    formulaLabel: 'ভেক্টর ডট গুণে কাজ',
    sourceTag: 'CU A 23-24',
    prompt: 'যদি বল $\\vec{F} = 8\\hat{i} - 2\\hat{j}$ এবং সরণ $\\vec{r} = 6\\hat{i} + 8\\hat{k}$ হয়, তবে কৃতকাজের মান কত?',
    options: ['$48$', '$32$', '$8$', '$6$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot\\vec{r}$',
      whyThisValue: '$W = (8)(6) + (-2)(0) + (0)(8) = 48$।',
      steps: ['শুধু $\\hat{i}$ উপাংশ দুটির গুণফল অশূন্য: $8 \\times 6 = 48$।'],
    },
  },
  {
    id: 'q24',
    formulaLabel: 'কোণে কৃতকাজ',
    sourceTag: 'CU A 12-13',
    prompt: '$2\\text{ N}$ বল কোনো বস্তুর ওপর ক্রিয়া করায় বস্তুটি বলের সাথে $60^\\circ$ কোণে $5\\text{ m}$ সরে গেল। কাজের পরিমাণ কত?',
    options: ['$2.5\\text{ J}$', '$10\\text{ J}$', '$5\\text{ J}$', '$20\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$W = Fs\\cos 60^\\circ$',
      whyThisValue: '$W = 2 \\times 5 \\times 0.5 = 5\\text{ J}$।',
      steps: ['$2 \\times 0.5 = 1 \\implies 1 \\times 5 = 5\\text{ J}$।'],
    },
  },
  {
    id: 'q25',
    formulaLabel: 'দুই বিন্দুর সরণে কাজ',
    sourceTag: 'RU C 24-25',
    prompt: '$\\vec{F} = (-2\\hat{i} + 3\\hat{j} + 3\\hat{k})\\text{ N}$ বলে কণা $(3,-4,-2)$ থেকে $(-2,3,5)$ বিন্দুতে গেলে কাজ কত?',
    options: ['$52\\text{ J}$', '$59\\text{ J}$', '$48\\text{ J}$', '$54\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot(\\vec{r}_2 - \\vec{r}_1)$',
      whyThisValue: '$\\vec{s} = -5\\hat{i} + 7\\hat{j} + 7\\hat{k} \\implies W = 10 + 21 + 21 = 52\\text{ J}$।',
      steps: ['আগে শেষ বিন্দু থেকে আদি বিন্দু বিয়োগ করে তারপর ডট গুণ।'],
    },
  },
  {
    id: 'q32',
    formulaLabel: 'ত্রিমাত্রিক ডট গুণ',
    sourceTag: 'RU C 24-25',
    prompt: '$\\vec{F} = (6\\hat{i} - 3\\hat{j} + 3\\hat{k})\\text{ N}$ বল প্রয়োগে সরণ $\\vec{r} = (2\\hat{i} + 2\\hat{j} + \\hat{k})\\text{ m}$ হলে কৃতকাজ কত?',
    options: ['$12\\text{ J}$', '$5\\text{ J}$', '$20\\text{ J}$', '$9\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot\\vec{r}$',
      whyThisValue: '$W = (6)(2) + (-3)(2) + (3)(1) = 12 - 6 + 3 = 9\\text{ J}$।',
      steps: ['$12 - 6 + 3 = 9\\text{ J}$।'],
    },
  },
  {
    id: 'q35',
    formulaLabel: 'পরিবর্তনশীল বলের সমাকলন',
    sourceTag: 'GST A 22-23',
    prompt: '$(6x^2 - 4x)\\text{ N}$ বলের ক্রিয়ায় কণাটি $x = 0$ হতে $x = 2$ অবস্থানে সরে গেলে কৃতকাজ কত $\\text{J}$?',
    options: ['$8$', '$6$', '$4$', '$2$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\int_0^2 (6x^2 - 4x)\\,dx$',
      whyThisValue: '$W = [2x^3 - 2x^2]_0^2 = (16 - 8) - 0 = 8\\text{ J}$।',
      steps: ['$\\int 6x^2\\,dx = 2x^3$ এবং $\\int 4x\\,dx = 2x^2$।'],
    },
  },
  {
    id: 'q38',
    formulaLabel: 'ঋণাত্মক ভেক্টর কাজ',
    sourceTag: 'RU C 23-24',
    prompt: '$(4\\hat{j} + 3\\hat{k})\\text{ N}$ বল প্রয়োগে বস্তু $(-2\\hat{i} + 5\\hat{j})$ থেকে $(4\\hat{i} + 3\\hat{j})$ অবস্থানে গেলে কাজ কত?',
    options: ['$-8\\text{ J}$', '$11\\text{ J}$', '$5\\text{ J}$', '$2\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot(\\vec{r}_2 - \\vec{r}_1)$',
      whyThisValue: '$\\Delta\\vec{r} = 6\\hat{i} - 2\\hat{j} \\implies W = (0)(6) + (4)(-2) + (3)(0) = -8\\text{ J}$।',
      steps: ['শুধু $\\hat{j}$ উপাংশের গুণফল $4 \\times (-2) = -8\\text{ J}$।'],
    },
  },
  {
    id: 'q39',
    formulaLabel: 'রাবার ব্যান্ডের পরিবর্তনশীল কাজ',
    sourceTag: 'DU A 21-22',
    prompt: 'রাবার ব্যান্ডে প্রত্যয়নী বল $F = ax + bx^2$। একে $x = 0$ থেকে $x = L$ পর্যন্ত প্রসারিত করতে কৃতকাজ কত?',
    options: [
      '$aL^2 + bLx^3$',
      '$\\frac{aL^2}{2} + 2bL^2$',
      '$a + 2bL$',
      '$\\frac{aL^2}{2} + \\frac{bL^3}{3}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = \\int_0^L (ax + bx^2)\\,dx$',
      whyThisValue: '$W = \\left[\\frac{ax^2}{2} + \\frac{bx^3}{3}\\right]_0^L = \\frac{aL^2}{2} + \\frac{bL^3}{3}$।',
      steps: ['বহুপদীর সরাসরি নির্দিষ্ট সমাকলন।'],
    },
  },
  {
    id: 'q43',
    formulaLabel: 'বিন্দু থেকে বিন্দুতে কাজ',
    sourceTag: 'RU C 22-23',
    prompt: '$\\vec{F} = (-2\\hat{i} + 3\\hat{j} + 4\\hat{k})\\text{ N}$ বল প্রয়োগে $Q(3,-4,-2)$ থেকে $P(-2,3,5)$-এ গেলে কৃতকাজ কত?',
    options: ['$50\\text{ J}$', '$55\\text{ J}$', '$59\\text{ J}$', '$60\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot(\\vec{P} - \\vec{Q})$',
      whyThisValue: '$\\vec{s} = -5\\hat{i} + 7\\hat{j} + 7\\hat{k} \\implies W = 10 + 21 + 28 = 59\\text{ J}$।',
      steps: ['$(-2)(-5) + (3)(7) + (4)(7) = 59\\text{ J}$।'],
    },
  },
  {
    id: 'q44',
    formulaLabel: 'ঘনাকৃতির পাথরের স্তম্ভ তৈরি',
    sourceTag: 'RU C 22-23',
    prompt: '$5$টি ঘনাকৃতির পাথরের প্রতিটির আয়তন $0.216\\text{ m}^3$ ও ভর $300\\text{ kg}$। একটির ওপর আরেকটি রেখে স্তম্ভ গড়তে কাজ কত?',
    options: ['$17600\\text{ J}$', '$17650\\text{ J}$', '$17640\\text{ J}$', '$17000\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$h = \\sqrt[3]{V},\\quad W = \\frac{n(n-1)}{2}mgh$',
      whyThisValue: '$h = 0.6\\text{ m}$, $W = \\frac{5 \\times 4}{2} \\times 300 \\times 9.8 \\times 0.6 = 17640\\text{ J}$।',
      steps: ['$10 \\times 180 \\times 9.8 = 17640\\text{ J}$।'],
    },
  },
  {
    id: 'q50',
    formulaLabel: 'শূন্য কাজের অজানা মান',
    sourceTag: 'RU C 21-22',
    prompt: '$\\vec{F} = (\\hat{i} - 2\\hat{j} + 4\\hat{k})\\text{ N}$ বল প্রয়োগে সরণ $\\vec{d} = (2\\hat{i} + n\\hat{j} + \\hat{k})\\text{ m}$। $n$-এর কোন মানে কাজ শূন্য হবে?',
    options: ['$2$', '$5$', '$3$', '$6$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{F}\\cdot\\vec{d} = 0$',
      whyThisValue: '$1(2) - 2(n) + 4(1) = 0 \\implies 2n = 6 \\implies n = 3$।',
      steps: ['$2 + 4 = 6 = 2n \\implies n = 3$।'],
    },
  },
  {
    id: 'q53',
    formulaLabel: 'সমান উপাংশের ডট গুণ',
    sourceTag: 'DU A 17-18',
    prompt: '$\\vec{F} = (10\\hat{i} + 10\\hat{j} + 10\\hat{k})\\text{ N}$ বলে সরণ $\\vec{r} = (2\\hat{i} + 2\\hat{j} - 2\\hat{k})\\text{ m}$ হলে কৃতকাজ কত?',
    options: ['$20\\text{ J}$', '$30\\text{ J}$', '$10\\text{ J}$', '$40\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot\\vec{r}$',
      whyThisValue: '$W = 20 + 20 - 20 = 20\\text{ J}$।',
      steps: ['তিনটির মধ্যে $+20$ ও $-20$ কেটে গিয়ে $20\\text{ J}$ থাকে।'],
    },
  },
  {
    id: 'q60',
    formulaLabel: 'মসৃণ আনত তলে কৃতকাজ',
    sourceTag: 'DU A 14-15',
    prompt: 'কোনো ব্যক্তি $30^\\circ$ ঢালের $5\\text{ m}$ উঁচু ঘর্ষণবিহীন তল বরাবর $100\\text{ N}$ ওজনের ব্লক সমদ্রুতিতে তুললে কাজ কত?',
    options: ['$250\\text{ J}$', '$500\\text{ J}$', '$200\\sqrt{3}\\text{ J}$', '$1000\\text{ J}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = mgh = \\text{ওজন} \\times h$',
      whyThisValue: 'ঘর্ষণ না থাকায় ঢালের কোণ $30^\\circ$ লাগে না — সরাসরি $W = 100 \\times 5 = 500\\text{ J}$।',
      steps: ['সংরক্ষণশীল অভিকর্ষ বলের বিরুদ্ধে কাজ কেবল উল্লম্ব উচ্চতার ওপর নির্ভর করে।'],
    },
  },
];

const T36_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q26',
    formulaLabel: 'বেগ দ্বিগুণে গতিশক্তি',
    sourceTag: 'CU A 23-24',
    prompt: 'একটি রাইফেলের গুলির বেগ দ্বিগুণ করা হলে এর গতিশক্তি কত গুণ হবে?',
    options: ['দ্বিগুণ', 'আটগুণ', 'চারগুণ', 'ষোলগুণ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k \\propto v^2$',
      whyThisValue: 'বেগ $2$ গুণ হলে গতিশক্তি $2^2 = 4$ গুণ হয়।',
      steps: ['$E_2 / E_1 = (2v/v)^2 = 4$।'],
    },
  },
  {
    id: 'q80',
    formulaLabel: 'ইলেকট্রন ভোল্টের রাশি',
    sourceTag: 'CU A 24-25',
    prompt: 'ইলেকট্রন ভোল্ট ($\\text{eV}$) কিসের একক?',
    options: ['তড়িৎ প্রবাহের একক', 'বিভব পার্থক্যের একক', 'চার্জের একক', 'শক্তির একক'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}$',
      whyThisValue: 'ইলেকট্রন ভোল্ট ক্ষুদ্র পর্যায়ের শক্তির একক।',
      steps: ['পারমাণবিক ও নিউক্লীয় পদার্থবিজ্ঞানে শক্তির একক হিসেবে ব্যবহৃত হয়।'],
    },
  },
  {
    id: 'q86',
    formulaLabel: 'CGS এককে গতিশক্তি',
    sourceTag: 'JU 25-26',
    prompt: '$10\\text{ g}$ ভরের গাড়ির ওপর বল ক্রিয়া করায় $2\\text{ s}$ পর $16\\text{ cm s}^{-1}$ বেগ লাভ করে। গাড়িটির গতিশক্তি কত?',
    options: ['$1280\\text{ J}$', '$1050\\text{ erg}$', '$1280\\text{ erg}$', '$658\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k = \\frac{1}{2}mv^2$',
      whyThisValue: 'CGS-এ $E_k = \\frac{1}{2} \\times 10 \\times 16^2 = 5 \\times 256 = 1280\\text{ erg}$।',
      steps: ['সতর্কতা: $1280\\text{ J}$ নয়, একক হবে $\\text{erg}$!'],
    },
  },
  {
    id: 'q87',
    formulaLabel: 'কাজ-শক্তি উপপাদ্য',
    sourceTag: 'JnU A 24-25',
    prompt: 'গতিশক্তি পরিবর্তনের সমান হলো—',
    options: ['বল', 'ভর', 'ক্ষমতা', 'সম্পন্ন কাজ'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = \\Delta E_k$',
      whyThisValue: 'কাজ-শক্তি উপপাদ্য অনুসারে সম্পন্ন কাজ গতিশক্তির পরিবর্তনের সমান।',
      steps: ['নিট বলের কাজ $= E_{k2} - E_{k1}$।'],
    },
  },
  {
    id: 'q92',
    formulaLabel: 'গতিশক্তি-ভরবেগ লেখচিত্র',
    sourceTag: 'RU C 24-25',
    prompt: 'গতিশক্তি ও ভরবেগের সমীকরণ একটি—',
    options: ['বৃত্ত', 'উপবৃত্ত', 'পরাবৃত্ত', 'অধিবৃত্ত'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k = \\frac{P^2}{2m} \\implies y = kx^2$',
      whyThisValue: '$E_k$ ও $P^2$ সম্পর্কিত হওয়ায় এর লেখচিত্র একটি পরাবৃত্ত (Parabola)।',
      steps: ['একটি চলকের ঘাত ১ এবং অন্যটির ঘাত ২ হলে তা পরাবৃত্ত।'],
    },
  },
  {
    id: 'q94',
    formulaLabel: 'ভরবেগ থেকে গতিশক্তি',
    sourceTag: 'DU A 08-09',
    prompt: '$100\\text{ kg}$ ভরের একটি বস্তুর ভরবেগ $200\\text{ kg m/s}$ হলে এর গতিশক্তি কত?',
    options: ['$400\\text{ J}$', '$300\\text{ J}$', '$200\\text{ J}$', '$100\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k = \\frac{P^2}{2m}$',
      whyThisValue: '$E_k = \\frac{200^2}{2 \\times 100} = \\frac{40000}{200} = 200\\text{ J}$।',
      steps: ['$200 \\times 200 / 200 = 200\\text{ J}$।'],
    },
  },
  {
    id: 'q97',
    formulaLabel: 'ভরবেগ থেকে গতিশক্তি',
    sourceTag: 'JU A 24-25',
    prompt: '$2\\text{ kg}$ ভরের একটি বস্তুর ভরবেগ $2\\text{ kg ms}^{-1}$ হলে গতিশক্তি কত হবে?',
    options: ['$2\\text{ J}$', '$4\\text{ J}$', '$1\\text{ J}$', '$2.5\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$E_k = \\frac{P^2}{2m}$',
      whyThisValue: '$E_k = \\frac{2^2}{2 \\times 2} = \\frac{4}{4} = 1\\text{ J}$।',
      steps: ['সরাসরি $4/4 = 1\\text{ J}$।'],
    },
  },
  {
    id: 'q98',
    formulaLabel: 'বল ও সময় থেকে গতিশক্তি',
    sourceTag: 'RU C 23-24',
    prompt: '$5\\text{ kg}$ ভরের স্থির বস্তুতে $20\\text{ N}$ বল প্রয়োগ করায় $5\\text{ s}$ পর এর গতিশক্তি কত হবে?',
    options: ['$4.2\\text{ kJ}$', '$2\\text{ kJ}$', '$1\\text{ kJ}$', '$20\\text{ kJ}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = Ft,\\quad E_k = \\frac{P^2}{2m}$',
      whyThisValue: '$P = 20 \\times 5 = 100\\text{ Ns} \\implies E_k = \\frac{100^2}{2 \\times 5} = 1000\\text{ J} = 1\\text{ kJ}$।',
      steps: ['বেগ $v = 20\\text{ ms}^{-1} \\implies \\frac{1}{2} \\times 5 \\times 400 = 1\\text{ kJ}$।'],
    },
  },
  {
    id: 'q101',
    formulaLabel: 'সর্বোচ্চ গতিশক্তি তুলনা',
    sourceTag: 'JU A 24-25',
    prompt: 'নিচের বস্তুসমূহের মধ্যে কোনটির গতিশক্তি সবচেয়ে বেশি?',
    options: ['ভর $2M$ ও বেগ $3V$', 'ভর $3M$ ও বেগ $2V$', 'ভর $3M$ ও বেগ $V$', 'ভর $2M$ ও বেগ $5V$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$E_k \\propto m v^2$',
      whyThisValue: 'চারটির মান যথাক্রমে $9, 6, 1.5, 25\\;MV^2$ — তাই $2M$ ও $5V$ সর্বোচ্চ।',
      steps: ['বেগের বর্গ থাকায় $5V$-এর মান অনেক বেশি ($25MV^2$)।'],
    },
  },
  {
    id: 'q102',
    formulaLabel: 'ভরবেগ = গতিশক্তি শর্ত',
    sourceTag: 'RU C 22-23',
    prompt: 'একটি গাড়ির ভরবেগের মান তার গতিশক্তির সমান হলে গাড়িটির বেগ কত?',
    options: ['$5\\text{ ms}^{-1}$', '$0.5\\text{ ms}^{-1}$', '$2\\text{ ms}^{-1}$', '$4\\text{ ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$mv = \\frac{1}{2}mv^2 \\implies v = 2\\text{ ms}^{-1}$',
      whyThisValue: 'উভয় পক্ষ থেকে $mv$ বাদ দিলে $\\frac{1}{2}v = 1 \\implies v = 2\\text{ ms}^{-1}$।',
      steps: ['বেগ $2\\text{ ms}^{-1}$ হলেই $P = E_k$।'],
    },
  },
  {
    id: 'q106',
    formulaLabel: 'গতিশক্তি থেকে ভরবেগ সূত্র',
    sourceTag: 'RU C 22-23',
    prompt: '$M$ ভরের একটি বস্তুর গতিশক্তি $E$ হলে এর ভরবেগ কত?',
    options: ['$\\sqrt{\\frac{1}{2}ME}$', '$\\sqrt{2ME}$', '$(\\sqrt{2M})E$', '$M\\sqrt{2E}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E = \\frac{P^2}{2M} \\implies P = \\sqrt{2ME}$',
      whyThisValue: 'সূত্র রূপান্তর করলে $P = \\sqrt{2ME}$ পাওয়া যায়।',
      steps: ['বর্গমূল পুরো $2ME$-এর ওপর থাকবে।'],
    },
  },
  {
    id: 'q130',
    formulaLabel: 'ভরবেগ শতকরা বৃদ্ধি ও $E_k$',
    sourceTag: 'RU H 16-17',
    prompt: 'কোনো বস্তুর রৈখিক ভরবেগ $60\\%$ বাড়লে গতিশক্তি শতকরা কত বৃদ্ধি পায়?',
    options: ['$60\\%$', '$125\\%$', '$156\\%$', '$160\\%$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\Delta E_k\\% = 2x + \\frac{x^2}{100}$',
      whyThisValue: '$2(60) + \\frac{3600}{100} = 120 + 36 = 156\\%$।',
      steps: ['$1.6^2 = 2.56 \\implies (2.56 - 1)\\times 100\\% = 156\\%$।'],
    },
  },
];

const T37_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q75',
    formulaLabel: 'প্রতিঘাতে শক্তি ক্ষয়',
    sourceTag: 'GST A 25-26',
    prompt: '$80\\text{ m}$ উচ্চতা থেকে বল মেঝেতে পড়ে $20\\%$ শক্তি হারালে বাড়ি খেয়ে কত উচ্চতায় উঠবে?',
    options: ['$60\\text{ m}$', '$64\\text{ m}$', '$68\\text{ m}$', '$72\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$h_2 = 0.8 \\times h_1$',
      whyThisValue: '$20\\%$ নষ্ট হওয়ায় অবশিষ্ট $80\\% \\implies h_2 = 80 \\times 0.8 = 64\\text{ m}$।',
      steps: ['বিভবশক্তি উচ্চতার সমানুপাতিক।'],
    },
  },
  {
    id: 'q77',
    formulaLabel: 'ঝরনার পানির বেগ',
    sourceTag: 'BUP 25-26',
    prompt: '$250\\text{ m}$ উঁচু ঝরনা থেকে পানি পড়ে অনুভূমিকভাবে গড়িয়ে যাচ্ছে। শক্তির অপচয় না থাকলে পানির বেগ কত?',
    options: ['$80\\text{ ms}^{-1}$', '$70\\text{ ms}^{-1}$', '$25\\text{ ms}^{-1}$', '$150\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = \\sqrt{2gh}$',
      whyThisValue: '$v = \\sqrt{2 \\times 9.8 \\times 250} = \\sqrt{4900} = 70\\text{ ms}^{-1}$।',
      steps: ['$2 \\times 250 = 500$; $500 \\times 9.8 = 4900$; $\\sqrt{4900} = 70$।'],
    },
  },
  {
    id: 'q81',
    formulaLabel: 'খাড়া নিক্ষেপে শক্তির নিত্যতা',
    sourceTag: 'CU A 24-25',
    prompt: 'ভূ-পৃষ্ঠ থেকে $m$ ভরের পাথর $v$ বেগে খাড়া উপরে নিক্ষেপ করা হলো। নিচের কোন বিবৃতিটি সঠিক নয়?',
    options: [
      'সর্বোচ্চ বিন্দুতে গতিশক্তি শূন্য',
      'নিক্ষেপণ হতে সর্বোচ্চ বিন্দু পর্যন্ত সকল অবস্থানে মোট শক্তি সমান',
      'নিক্ষেপণ বিন্দুতে গতিশক্তি সর্বোচ্চ',
      'সর্বোচ্চ বিন্দুতে বিভবশক্তি শূন্য',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$E_p = mgh_{\\max}\\;(\\text{সর্বোচ্চ})$',
      whyThisValue: 'সর্বোচ্চ বিন্দুতে উচ্চতা সর্বাধিক হওয়ায় বিভবশক্তি সর্বোচ্চ হয়, শূন্য নয়।',
      steps: ['বাকি তিনটি বিবৃতিই শক্তির নিত্যতা অনুসারে সত্য।'],
    },
  },
  {
    id: 'q84',
    formulaLabel: 'গতিশক্তি থেকে সর্বোচ্চ উচ্চতা',
    sourceTag: 'JU 25-26',
    prompt: '$5\\text{ kg}$ ভরের বস্তুকে $980\\text{ J}$ গতিশক্তি দিয়ে কত উচ্চতায় উঠানো যাবে?',
    options: ['$10\\text{ m}$', '$19.6\\text{ m}$', '$20\\text{ m}$', '$16.5\\text{ m}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$h = \\frac{E_k}{mg}$',
      whyThisValue: '$h = \\frac{980}{5 \\times 9.8} = \\frac{980}{49} = 20\\text{ m}$।',
      steps: ['$5 \\times 9.8 = 49$, $980 / 49 = 20\\text{ m}$।'],
    },
  },
  {
    id: 'q90',
    formulaLabel: 'ভূমি স্পর্শে গতিশক্তি',
    sourceTag: 'GST A 23-24',
    prompt: '$200\\text{ g}$ ভরের একটি বস্তু $20\\text{ m}$ ওপর থেকে পড়লে ভূমি স্পর্শের পূর্ব মুহূর্তে গতিশক্তি কত?',
    options: ['$3.92\\text{ J}$', '$39.2\\text{ J}$', '$9.8\\text{ J}$', '$98\\text{ J}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E_k = mgh$',
      whyThisValue: '$E_k = 0.2 \\times 9.8 \\times 20 = 39.2\\text{ J}$।',
      steps: ['$0.2 \\times 20 = 4 \\implies 4 \\times 9.8 = 39.2\\text{ J}$।'],
    },
  },
  {
    id: 'q104',
    formulaLabel: '$E_k = 2E_p$ উচ্চতা শর্টকাট',
    sourceTag: 'JU A 24-25',
    prompt: '$45\\text{ m}$ উচ্চতা থেকে বল বিনা বাধায় পড়তে দিলে ভূমি হতে কোন উচ্চতায় গতিশক্তি বিভবশক্তির দ্বিগুণ হবে?',
    options: ['$15\\text{ m}$', '$10\\text{ m}$', '$45\\text{ m}$', '$28\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{H}{n + 1}$',
      whyThisValue: '$n = 2$ হওয়ায় $x = \\frac{45}{2 + 1} = 15\\text{ m}$।',
      steps: ['দ্বিগুণ হলে $H/3$।'],
    },
  },
  {
    id: 'q108',
    formulaLabel: '$E_k = 3E_p$ উচ্চতা শর্টকাট',
    sourceTag: 'RU C 21-22',
    prompt: 'কোনো বস্তু $20\\text{ m}$ উচ্চতা থেকে বিনা বাধায় পড়লে ভূমি হতে কত উচ্চতায় গতিশক্তি বিভবশক্তির তিনগুণ হবে?',
    options: ['$5\\text{ m}$', '$10\\text{ m}$', '$15\\text{ m}$', '$20\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{H}{n + 1}$',
      whyThisValue: '$n = 3$ হওয়ায় $x = \\frac{20}{3 + 1} = 5\\text{ m}$।',
      steps: ['তিনগুণ হলে $H/4 = 5\\text{ m}$।'],
    },
  },
  {
    id: 'q117',
    formulaLabel: '$E_k = 5E_p$ উচ্চতা শর্টকাট',
    sourceTag: 'RU C 20-21',
    prompt: '$60\\text{ m}$ উচ্চতা থেকে বস্তু বিনা বাধায় পড়লে ভূমি হতে কোন উচ্চতায় গতিশক্তি বিভবশক্তির পাঁচগুণ হবে?',
    options: ['$10\\text{ m}$', '$15\\text{ m}$', '$12\\text{ m}$', '$5\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{H}{n + 1}$',
      whyThisValue: '$n = 5$ হওয়ায় $x = \\frac{60}{5 + 1} = 10\\text{ m}$।',
      steps: ['পাঁচগুণ হলে $H/6 = 10\\text{ m}$।'],
    },
  },
  {
    id: 'q127',
    formulaLabel: 'গতিশক্তি থেকে পতনের উচ্চতা',
    sourceTag: 'RU C 13-14',
    prompt: '$5\\text{ kg}$ ভরের বল ওপর থেকে ছাড়া হলো। মাটি স্পর্শের মুহূর্তে গতিশক্তি $980\\text{ J}$ হলে কত উচ্চতা থেকে ছাড়া হয়েছিল?',
    options: ['$20\\text{ m}$', '$2\\text{ m}$', '$20\\text{ km}$', '$2\\text{ cm}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$mgh = E_k \\implies h = \\frac{E_k}{mg}$',
      whyThisValue: '$h = \\frac{980}{5 \\times 9.8} = 20\\text{ m}$।',
      steps: ['সর্বোচ্চ উচ্চতার বিভবশক্তি ভূমিতে গতিশক্তির সমান।'],
    },
  },
  {
    id: 'q140',
    formulaLabel: 'বাউন্সে শক্তি ক্ষয় হিসাব',
    sourceTag: 'DU A 01-02',
    prompt: '$10\\text{ m}$ উঁচু স্থান হতে $100\\text{ g}$ বল ফেলে দিলে যদি তা $8\\text{ m}$ উঁচুতে ওঠে, তবে কত শক্তি ক্ষয় হবে?',
    options: ['$1\\text{ J}$', '$100\\text{ J}$', '$2.6\\text{ J}$', '$1.96\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Delta E = mg(h_1 - h_2)$',
      whyThisValue: '$\\Delta E = 0.1 \\times 9.8 \\times (10 - 8) = 0.98 \\times 2 = 1.96\\text{ J}$।',
      steps: ['$100\\text{ g} = 0.1\\text{ kg}$।'],
    },
  },
  {
    id: 'q145',
    formulaLabel: '$30\\text{ m}$ পতনে $E_k = 2E_p$',
    sourceTag: 'CU A 25-26',
    prompt: '$30\\text{ m}$ উচ্চতা থেকে বস্তু বিনা বাধায় পড়তে দিলে কোথায় গতিশক্তি বিভবশক্তির দ্বিগুণ হবে?',
    options: ['ভূমি হতে $10\\text{ m}$ উচ্চতায়', 'ভূমি হতে $20\\text{ m}$ উচ্চতায়', 'ভূমি হতে $15\\text{ m}$ উচ্চতায়', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{H}{n + 1}$',
      whyThisValue: '$x = \\frac{30}{2 + 1} = 10\\text{ m}$ (ভূমি হতে)।',
      steps: ['দ্বিগুণ হলে মোট উচ্চতার এক-তৃতীয়াংশ।'],
    },
  },
  {
    id: 'q147',
    formulaLabel: 'উচ্চতা অনুপাত থেকে মোট শক্তি',
    sourceTag: 'RU C 25-26',
    prompt: '$m$ ভরের বস্তু নির্দিষ্ট উচ্চতা হতে পড়ছে। ভূমি থেকে $15\\text{ m}$ উচ্চতায় গতিশক্তি বিভবশক্তির $5$ গুণ হলে ভূমি স্পর্শে গতিশক্তি কত?',
    options: ['$15mg\\text{ J}$', '$45mg\\text{ J}$', '$75mg\\text{ J}$', '$90mg\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$E_{\\text{total}} = E_p + 5E_p = 6mgh$',
      whyThisValue: '$E = 6 \\times 15mg = 90mg\\text{ J}$, যা ভূমি স্পর্শে সম্পূর্ণ গতিশক্তি হয়।',
      steps: ['মোট শক্তি $= (5 + 1) \\times 15mg = 90mg\\text{ J}$।'],
    },
  },
];

const T38_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q149',
    formulaLabel: 'গতি থেকে স্প্রিং সংকোচন',
    sourceTag: 'DU A 23-24',
    prompt: '$10\\text{ g}$ ভর মসৃণ তলে $6\\text{ ms}^{-1}$ বেগে $400\\text{ Nm}^{-1}$ স্প্রিংকে আঘাত করলে সর্বোচ্চ সংকোচন কত?',
    options: ['$0.3\\text{ cm}$', '$\\frac{3}{\\sqrt{10}}\\text{ cm}$', '$3\\text{ cm}$', '$0.9\\text{ cm}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$x = v\\sqrt{\\frac{m}{k}}$',
      whyThisValue: '$x = 6\\sqrt{\\frac{0.01}{400}} = 6 \\times \\frac{0.1}{20} = 0.03\\text{ m} = 3\\text{ cm}$।',
      steps: ['$\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2$ থেকে।'],
    },
  },
  {
    id: 'q157',
    formulaLabel: 'স্প্রিং সংকোচনে কৃতকাজ',
    sourceTag: 'JU 25-26',
    prompt: '$2.5\\text{ Nm}^{-1}$ ধ্রুবকের স্প্রিংকে $10\\text{ m}$ দৈর্ঘ্য থেকে $6\\text{ m}$ দৈর্ঘ্যে সংকুচিত করলে কৃতকাজ কত?',
    options: ['$25\\text{ J}$', '$20\\text{ Nm}$', '$24\\text{ J}$', '$16\\text{ Nm}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = \\frac{1}{2}k(\\Delta x)^2$',
      whyThisValue: '$\\Delta x = 10 - 6 = 4\\text{ m} \\implies W = \\frac{1}{2} \\times 2.5 \\times 16 = 20\\text{ Nm}$।',
      steps: ['$\\text{Nm}$ ও জুল ($\\text{J}$) একই একক।'],
    },
  },
  {
    id: 'q158',
    formulaLabel: 'স্প্রিং কাটার ধ্রুবক অনুপাত',
    sourceTag: 'JU 25-26',
    prompt: 'একটি স্প্রিংকে এমনভাবে কাটা হলো যেন $l_1 : l_2 = 2 : 1$। এদের স্প্রিং ধ্রুবকের অনুপাত কত?',
    options: ['$2 : 1$', '$4 : 1$', '$1 : 4$', '$1 : 2$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$k \\propto \\frac{1}{l} \\implies k_1 : k_2 = l_2 : l_1$',
      whyThisValue: 'দৈর্ঘ্য ও স্প্রিং ধ্রুবক ব্যস্তানুপাতিক হওয়ায় অনুপাত উল্টে $1 : 2$ হবে।',
      steps: ['ছোট স্প্রিং বেশি শক্ত হয় (ধ্রুবক বেশি)।'],
    },
  },
  {
    id: 'q160',
    formulaLabel: 'স্প্রিংয়ের পর্যায়কাল',
    sourceTag: 'GST A 23-24',
    prompt: 'কোনো স্প্রিংয়ের এক প্রান্তে $m$ ভর ঝোলালে এটি $8\\text{ cm}$ প্রসারিত হয়। একটু টেনে ছাড়লে পর্যায়কাল কত?',
    options: ['$0.59\\text{ s}$', '$0.57\\text{ s}$', '$0.65\\text{ s}$', '$0.75\\text{ s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T = 2\\pi\\sqrt{\\frac{e}{g}}$',
      whyThisValue: '$T = 2\\pi\\sqrt{\\frac{0.08}{9.8}} \\approx 2\\pi \\times 0.0903 \\approx 0.57\\text{ s}$।',
      steps: ['$e = 0.08\\text{ m}$ বসালেই ভর $m$ ছাড়াই উত্তর আসে।'],
    },
  },
  {
    id: 'q161',
    formulaLabel: 'প্রসারণ দ্বিগুণে বিভবশক্তি',
    sourceTag: 'RU C 24-25',
    prompt: 'একটি স্প্রিংকে দ্বিগুণ সংকুচিত বা প্রসারিত করলে এর বিভবশক্তি কীভাবে পরিবর্তিত হবে?',
    options: ['দ্বিগুণ হবে', 'চারগুণ হবে', 'অর্ধেক হবে', 'অপরিবর্তিত থাকবে'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$U = \\frac{1}{2}kx^2 \\implies U \\propto x^2$',
      whyThisValue: 'সরণ $2$ গুণ হলে বিভবশক্তি $2^2 = 4$ গুণ হয়।',
      steps: ['বিভবশক্তি সরণের বর্গের সমানুপাতিক।'],
    },
  },
  {
    id: 'q163',
    formulaLabel: 'সংকোচনের প্রতীকী সূত্র',
    sourceTag: 'DU A 20-21',
    prompt: '$m$ ভরের বস্তু মসৃণ তলে $v$ বেগে চলার সময় $k$ বল-ধ্রুবকের স্প্রিংকে ধাক্কা দিলে সংকোচন কত হবে?',
    options: ['$\\sqrt{\\frac{m}{k}}\\,v$', '$\\sqrt{\\frac{k}{m}}\\,v$', '$\\sqrt{kv}$', '$\\sqrt{mv}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{1}{2}mv^2 = \\frac{1}{2}kx^2 \\implies x = \\sqrt{\\frac{m}{k}}\\,v$',
      whyThisValue: 'গতিশক্তি সম্পূর্ণ স্প্রিংয়ের বিভবশক্তিতে রূপান্তরিত হয়।',
      steps: ['$x^2 = \\frac{m}{k}v^2 \\implies x = \\sqrt{\\frac{m}{k}}\\,v$।'],
    },
  },
  {
    id: 'q164',
    formulaLabel: 'ঝুলন স্প্রিংয়ে মোট শক্তি',
    sourceTag: 'RU C 22-23',
    prompt: 'স্প্রিংয়ে $100\\text{ g}$ ভর ঝোলালে $0.1\\text{ m}$ বাড়ে। এখান থেকে আরও $2\\times 10^{-2}\\text{ m}$ টেনে ছাড়লে মোট শক্তি কত?',
    options: ['$1.96 \\times 10^{-3}\\text{ J}$', '$100\\text{ J}$', '$5 \\times 10^{-3}\\text{ J}$', '$6 \\times 10^{-3}\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$k = \\frac{mg}{e},\\quad E = \\frac{1}{2}kA^2$',
      whyThisValue: '$k = \\frac{0.1 \\times 9.8}{0.1} = 9.8\\text{ Nm}^{-1} \\implies E = \\frac{1}{2} \\times 9.8 \\times (0.02)^2 = 1.96\\times 10^{-3}\\text{ J}$।',
      steps: ['$4.9 \\times 4\\times 10^{-4} = 1.96\\times 10^{-3}\\text{ J}$।'],
    },
  },
  {
    id: 'q165',
    formulaLabel: 'প্রসারণে কৃতকাজ',
    sourceTag: 'RU C 21-22',
    prompt: 'একটি স্প্রিংকে $20\\text{ N}$ বল দ্বারা টানলে $5\\text{ cm}$ প্রসারিত হয়। $10\\text{ cm}$ প্রসারণে কৃতকাজ কত?',
    options: ['$5\\text{ J}$', '$4\\text{ J}$', '$3\\text{ J}$', '$2\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$k = \\frac{F}{x_0},\\quad W = \\frac{1}{2}kx^2$',
      whyThisValue: '$k = 20 / 0.05 = 400\\text{ Nm}^{-1} \\implies W = \\frac{1}{2} \\times 400 \\times (0.1)^2 = 2\\text{ J}$।',
      steps: ['$200 \\times 0.01 = 2\\text{ J}$।'],
    },
  },
  {
    id: 'q166',
    formulaLabel: 'কাজ থেকে সংকোচন নির্ণয়',
    sourceTag: 'JU A 22-23',
    prompt: '$300\\text{ Nm}^{-1}$ বল ধ্রুবক সম্পন্ন স্প্রিংকে কতটুকু সংকুচিত করলে $1.5\\text{ J}$ কাজ হবে?',
    options: ['$0.1\\text{ m}$', '$1.0\\text{ m}$', '$1.5\\text{ m}$', '$3.0\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\sqrt{\\frac{2W}{k}}$',
      whyThisValue: '$x = \\sqrt{\\frac{2 \\times 1.5}{300}} = \\sqrt{0.01} = 0.1\\text{ m}$।',
      steps: ['$3 / 300 = 0.01 \\implies \\sqrt{0.01} = 0.1\\text{ m}$।'],
    },
  },
  {
    id: 'q167',
    formulaLabel: 'স্প্রিং ধ্রুবক নির্ণয়',
    sourceTag: 'CU A 12-13',
    prompt: '$25\\text{ N}$ বল দ্বারা কোনো স্প্রিংকে টেনে $10\\text{ cm}$ বৃদ্ধি করা হলো। এর স্প্রিং ধ্রুবক কত?',
    options: ['$4.25\\text{ Ncm}$', '$2.5\\text{ Nm}$', '$250\\text{ Nm}^{-1}$', '$25\\text{ Nm}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$k = \\frac{F}{x}$',
      whyThisValue: '$k = \\frac{25}{0.1} = 250\\text{ Nm}^{-1}$।',
      steps: ['$10\\text{ cm} = 0.1\\text{ m}$ এবং একক $\\text{Nm}^{-1}$।'],
    },
  },
  {
    id: 'q169',
    formulaLabel: 'ভর ঝুলিয়ে স্প্রিং ধ্রুবক',
    sourceTag: 'DU A 05-06',
    prompt: 'একটি স্প্রিংয়ে $5\\text{ kg}$ ভর ঝোলালে দৈর্ঘ্য $2\\text{ cm}$ বৃদ্ধি পায়। স্প্রিং ধ্রুবকের মান কত?',
    options: ['$24.5\\text{ N/m}$', '$245\\text{ N/m}$', '$250\\text{ N/m}$', '$2450\\text{ N/m}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$k = \\frac{mg}{x}$',
      whyThisValue: '$k = \\frac{5 \\times 9.8}{0.02} = \\frac{49}{0.02} = 2450\\text{ N/m}$।',
      steps: ['$49 \\times 50 = 2450\\text{ N/m}$।'],
    },
  },
];

const T39_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q40',
    formulaLabel: 'ক্ষমতা ও সময় থেকে কাজ',
    sourceTag: 'BUP FST 19-20',
    prompt: 'একটি মোটরের ক্ষমতা $16\\text{ W}$। $4$ মিনিটে এর দ্বারা কৃতকাজ কত হবে?',
    options: ['$3400\\text{ J}$', '$3440\\text{ J}$', '$3700\\text{ J}$', '$3840\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = Pt$',
      whyThisValue: '$W = 16 \\times (4 \\times 60) = 16 \\times 240 = 3840\\text{ J}$।',
      steps: ['$4\\text{ min} = 240\\text{ s}$।'],
    },
  },
  {
    id: 'q49',
    formulaLabel: 'একক সময়ে কৃতকাজ ($P = Fv$)',
    sourceTag: 'JU A 23-24',
    prompt: 'চলন্ত বস্তুর ওপর $50\\text{ N}$ বল প্রয়োগে বেগ $10\\text{ m/s}$-এ পৌঁছালে বস্তুটি দ্বারা একক সময়ে কৃতকাজ কত?',
    options: ['$500\\text{ J/s}$', '$200\\text{ J/s}$', '$350\\text{ J/s}$', '$800\\text{ J/s}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = Fv$',
      whyThisValue: 'একক সময়ে কৃতকাজই ক্ষমতা: $P = 50 \\times 10 = 500\\text{ J/s}$।',
      steps: ['সরাসরি $50 \\times 10 = 500\\text{ W}$।'],
    },
  },
  {
    id: 'q152',
    formulaLabel: 'গাড়ির ক্ষমতা ($P = Fv$)',
    sourceTag: 'JU A 23-24',
    prompt: 'চলন্ত গাড়ির ওপর $100\\text{ N}$ বল প্রয়োগে বেগ $10\\text{ ms}^{-1}$ হলে একক সময়ে কৃতকাজের পরিমাণ কত?',
    options: ['$1000\\text{ J/s}$', '$100\\text{ J/s}$', '$1\\text{ J/s}$', '$10\\text{ J/s}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = Fv$',
      whyThisValue: '$P = 100 \\times 10 = 1000\\text{ J/s}$।',
      steps: ['একক সময়ের কাজ $=$ ক্ষমতা।'],
    },
  },
  {
    id: 'q175',
    formulaLabel: 'ভেক্টর ডট গুণে ক্ষমতা',
    sourceTag: 'GST A 25-26',
    prompt: '$(5\\hat{i} - 3\\hat{j} - 2\\hat{k})\\text{ N}$ বল প্রয়োগে $7\\text{ s}$ পর বেগ $(3\\hat{i} + 2\\hat{j} + \\hat{k})\\text{ ms}^{-1}$ হলে ক্ষমতা কত?',
    options: ['$1\\text{ W}$', '$3.3\\text{ W}$', '$7.0\\text{ W}$', '$23.19\\text{ W}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = \\vec{F}\\cdot\\vec{v}$',
      whyThisValue: '$P = (5)(3) + (-3)(2) + (-2)(1) = 15 - 6 - 2 = 7.0\\text{ W}$।',
      steps: ['সময় $7\\text{ s}$ অপ্রয়োজনীয় — সরাসরি ডট গুণ।'],
    },
  },
  {
    id: 'q178',
    formulaLabel: 'ক্রেনের ক্ষমতা ($P = mgv$)',
    sourceTag: 'KhU B 25-26',
    prompt: '$270\\text{ kg}$ ভরের বোঝা ক্রেনের সাহায্যে $0.1\\text{ ms}^{-1}$ বেগে ওঠালে ক্রেনটির ক্ষমতা কত?',
    options: ['$260.8\\text{ W}$', '$264.6\\text{ W}$', '$246.1\\text{ W}$', '$206.3\\text{ W}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P = mgv$',
      whyThisValue: '$P = 270 \\times 9.8 \\times 0.1 = 27 \\times 9.8 = 264.6\\text{ W}$।',
      steps: ['$27 \\times 10 - 27 \\times 0.2 = 270 - 5.4 = 264.6\\text{ W}$।'],
    },
  },
  {
    id: 'q183',
    formulaLabel: 'ক্রেন বেগ cm/s-এ',
    sourceTag: 'KhU A 19-20',
    prompt: '$100\\text{ kg}$ ভরের বস্তুকে ক্রেনে $10\\text{ cm s}^{-1}$ বেগে ছাদে ওঠালে ক্রেনের ক্ষমতা কত ওয়াট?',
    options: ['$0.98$', '$10$', '$98$', '$9800$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = mgv$',
      whyThisValue: '$v = 0.1\\text{ ms}^{-1} \\implies P = 100 \\times 9.8 \\times 0.1 = 98\\text{ W}$।',
      steps: ['$10\\text{ cm/s} = 0.1\\text{ m/s}$।'],
    },
  },
  {
    id: 'q188',
    formulaLabel: 'সিঁড়ি বেয়ে ওঠার ক্ষমতা',
    sourceTag: 'JU A 24-25',
    prompt: '$50\\text{ kg}$ ভরের ব্যক্তি $3\\text{ s}$-এ $6\\text{ m}$ উঁচু সিঁড়ি বেয়ে উঠলে তার ক্ষমতা কত?',
    options: ['$980\\text{ W}$', '$740\\text{ W}$', '$490\\text{ W}$', '$830\\text{ W}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{mgh}{t}$',
      whyThisValue: '$P = \\frac{50 \\times 9.8 \\times 6}{3} = 100 \\times 9.8 = 980\\text{ W}$।',
      steps: ['$6 / 3 = 2$, $50 \\times 2 = 100$, গুণ $9.8 = 980\\text{ W}$।'],
    },
  },
  {
    id: 'q192',
    formulaLabel: 'কিলোওয়াট-ঘণ্টা থেকে জুল',
    sourceTag: 'CU A 22-23',
    prompt: 'এক কিলোওয়াট-ঘণ্টা ($1\\text{ kWh}$) সমান কত জুল?',
    options: ['$6.3 \\times 10^6\\text{ J}$', '$3.6 \\times 10^5\\text{ J}$', '$6 \\times 10^5\\text{ J}$', '$3.6 \\times 10^6\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s}$',
      whyThisValue: '$1000 \\times 3600 = 3.6 \\times 10^6\\text{ J}$।',
      steps: ['তড়িৎ শক্তির বাণিজ্যিক একক $1\\text{ unit} = 1\\text{ kWh}$।'],
    },
  },
  {
    id: 'q199',
    formulaLabel: 'আনত মই বেয়ে ওঠার ক্ষমতা',
    sourceTag: 'GST A 20-21',
    prompt: 'ভূমির সাথে $30^\\circ$ আনত $10\\text{ m}$ মই বেয়ে $68\\text{ kg}$ ব্যক্তি $12\\text{ kg}$ জিনিসসহ $19.6\\text{ s}$-এ উঠলে ক্ষমতা কত ওয়াট?',
    options: ['$200$', '$300$', '$400$', '$600$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{mgL\\sin\\theta}{t}$',
      whyThisValue: '$m = 80\\text{ kg}$, $P = \\frac{80 \\times 9.8 \\times 10 \\times 0.5}{19.6} = 200\\text{ W}$।',
      steps: ['$9.8 / 19.6 = 0.5$ হওয়ায় $80 \\times 0.5 \\times 5 = 200\\text{ W}$।'],
    },
  },
  {
    id: 'q201',
    formulaLabel: 'ক্ষমতার মাত্রা সমীকরণ',
    sourceTag: 'JU A 23-24',
    prompt: 'নিচের কোনটি ক্ষমতার মাত্রা সমীকরণ?',
    options: ['$[ML^2T^{-2}]$', '$[MLT^{-1}]$', '$[ML^2T^{-3}]$', '$[ML^2T^0]$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$[P] = \\frac{[W]}{[t]} = [ML^2T^{-3}]$',
      whyThisValue: 'কাজের মাত্রা $[ML^2T^{-2}]$-কে সময় $T$ দিয়ে ভাগ করলে $[ML^2T^{-3}]$ পাওয়া যায়।',
      steps: ['কাজে $T^{-2}$, ক্ষমতায় $T^{-3}$।'],
    },
  },
  {
    id: 'q204',
    formulaLabel: 'অশ্বক্ষমতা রূপান্তর',
    sourceTag: 'CU A 14-15',
    prompt: 'এক অশ্বশক্তি ($1\\text{ HP}$) সমান কত ওয়াট?',
    options: ['$746$', '$846$', '$546$', '$446$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$1\\text{ HP} = 746\\text{ W}$',
      whyThisValue: 'আন্তর্জাতিক মান অনুযায়ী $1\\text{ HP} = 746\\text{ W}$।',
      steps: ['সরাসরি মান $746\\text{ W}$ মুখস্থ রাখবে।'],
    },
  },
  {
    id: 'q208',
    formulaLabel: 'কাজ-সময় লেখচিত্রের ঢাল',
    sourceTag: 'JU A 19-20',
    prompt: 'কাজ বনাম সময় ($W$-$t$) লেখচিত্রের ঢাল কী নির্দেশ করে?',
    options: ['সরণ', 'ত্বরণ', 'শক্তি', 'ক্ষমতা'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\text{ঢাল} = \\frac{dW}{dt} = P$',
      whyThisValue: '$W = Pt$ সমীকরণের ঢাল সরাসরি ক্ষমতা $P$ নির্দেশ করে।',
      steps: ['$y = mx$ রেখার সাথে তুলনায় $m = P$।'],
    },
  },
];

const T40_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q177',
    formulaLabel: 'পাম্পের ন্যূনতম ক্ষমতা',
    sourceTag: 'JnU A 25-26',
    prompt: 'প্রতি সেকেন্ডে $10\\text{ L}$ পানি $10\\text{ m}$ উপরে তোলার জন্য অন্তত কত ক্ষমতার পাম্প দরকার?',
    options: ['$9.8\\text{ W}$', '$98\\text{ W}$', '$980\\text{ W}$', '$0.98\\text{ W}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = \\frac{mgh}{t}$',
      whyThisValue: '$10\\text{ L} = 10\\text{ kg}$, $P = 10 \\times 9.8 \\times 10 / 1 = 980\\text{ W}$।',
      steps: ['$100 \\times 9.8 = 980\\text{ W}$।'],
    },
  },
  {
    id: 'q187',
    formulaLabel: '১ HP ইঞ্জিনে কুয়া থেকে পানি',
    sourceTag: 'BUP FST 21-22',
    prompt: '$1\\text{ HP}$ ইঞ্জিন দিয়ে $20\\text{ m}$ গভীর পানিপূর্ণ কুয়া খালি করতে প্রতি মিনিটে কত $\\text{kg}$ পানি ওঠানো যাবে?',
    options: ['$456.73\\text{ kg}$', '$452.11\\text{ kg}$', '$450.81\\text{ kg}$', '$356.73\\text{ kg}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$h_{\\text{eff}} = \\frac{20}{2} = 10\\text{ m},\\quad m = \\frac{Pt}{g h_{\\text{eff}}}$',
      whyThisValue: '$m = \\frac{746 \\times 60}{9.8 \\times 10} = \\frac{44760}{98} \\approx 456.73\\text{ kg}$।',
      steps: ['পূর্ণ কুয়া খালিতে গড় উচ্চতা $h/2 = 10\\text{ m}$।'],
    },
  },
  {
    id: 'q194',
    formulaLabel: 'কর্মদক্ষতা ও বর্জিত তাপ',
    sourceTag: 'BUP FST 19-20',
    prompt: 'একটি ইঞ্জিনের কর্মদক্ষতা $30\\%$ হলে ইঞ্জিনটি গৃহীত তাপের কত অংশ বর্জন করে?',
    options: ['$60\\%$', '$50\\%$', '$70\\%$', '$80\\%$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{বর্জিত অংশ} = 100\\% - \\eta$',
      whyThisValue: '$30\\%$ কাজে রূপান্তরিত হলে বাকি $100\\% - 30\\% = 70\\%$ বর্জিত হয়।',
      steps: ['সরাসরি $100 - 30 = 70\\%$।'],
    },
  },
  {
    id: 'q197',
    formulaLabel: 'গ্যালন-ফুট ও দক্ষতা থেকে HP',
    sourceTag: 'RU C 22-23',
    prompt: 'একটি পাম্প মিনিটে $650$ গ্যালন পানি $40\\text{ ft}$ উচ্চতায় তোলে। দক্ষতা $80\\%$ হলে পাম্পের ক্ষমতা কত $\\text{HP}$?',
    options: ['$9.848$', '$8.225$', '$7.748$', '$10.548$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P_{\\text{in}} = \\frac{mgh}{t \\cdot \\eta \\cdot 746}$',
      whyThisValue: '$m \\approx 2463.5\\text{ kg}, h \\approx 12.2\\text{ m} \\implies P_{\\text{in}} \\approx 8.225\\text{ HP}$।',
      steps: ['$1\\text{ US gal} \\approx 3.79\\text{ kg}$ এবং $40\\text{ ft} \\approx 12.2\\text{ m}$।'],
    },
  },
  {
    id: 'q203',
    formulaLabel: 'কর্মদক্ষতার সংজ্ঞা',
    sourceTag: 'CU A 15-16',
    prompt: 'একটি যন্ত্রের কর্মদক্ষতা সমান কোনটি?',
    options: [
      '(নিবেশ কাজ / উৎপাদিত কাজ) $\\times 100\\%$',
      '(উৎপাদিত কাজ / নিবেশ কাজ) $\\times 100\\%$',
      'নিবেশ কাজ / (নিবেশ + উৎপাদিত) $\\times 100\\%$',
      'উৎপাদিত কাজ / (নিবেশ + উৎপাদিত) $\\times 100\\%$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta = \\frac{W_{\\text{out}}}{W_{\\text{in}}} \\times 100\\%$',
      whyThisValue: 'লভ্য কার্যকর বা উৎপাদিত কাজকে মোট প্রদত্ত বা নিবেশ কাজ দিয়ে ভাগ করলে কর্মদক্ষতা পাওয়া যায়।',
      steps: ['সবসময় উপরে আউটপুট, নিচে ইনপুট।'],
    },
  },
  {
    id: 'q205',
    formulaLabel: 'পানিপূর্ণ কুয়া খালি করার HP',
    sourceTag: 'DU A 16-17',
    prompt: 'পানিপূর্ণ কুয়ার গভীরতা $12\\text{ m}$ ও ব্যাস $1.8\\text{ m}$। পাম্প $24$ মিনিটে খালি করলে ক্ষমতা কত $\\text{HP}$?',
    options: ['$1.67\\text{ HP}$', '$3.34\\text{ HP}$', '$6.68\\text{ HP}$', '$26.72\\text{ HP}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{\\rho \\pi r^2 h \\cdot g \\cdot (h/2)}{t}$',
      whyThisValue: '$r = 0.9\\text{ m}, h/2 = 6\\text{ m} \\implies P \\approx 1247\\text{ W} \\approx 1.67\\text{ HP}$।',
      steps: ['ব্যাসার্ধ $0.9\\text{ m}$ ও গড় উচ্চতা $6\\text{ m}$ বসিয়ে $746$ দিয়ে ভাগ।'],
    },
  },
  {
    id: 'q216',
    formulaLabel: 'দক্ষতাসহ পাম্পে পানির পরিমাণ',
    sourceTag: 'JU A 13-14',
    prompt: 'কুয়া থেকে $20\\text{ m}$ উপরে পানি তুলতে $6\\text{ kW}$ পাম্প ($\\eta = 88.2\\%$) প্রতি মিনিটে কত লিটার পানি তুলবে?',
    options: ['$1620\\text{ L}$', '$2016\\text{ L}$', '$1602\\text{ L}$', '$2061\\text{ L}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$m = \\frac{\\eta P t}{gh}$',
      whyThisValue: '$m = \\frac{0.882 \\times 6000 \\times 60}{9.8 \\times 20} = 1620\\text{ kg} = 1620\\text{ L}$।',
      steps: ['$0.882 / 9.8 = 0.09$; $0.09 \\times 6000 \\times 3 = 1620\\text{ L}$!'],
    },
  },
  {
    id: 'q217',
    formulaLabel: '২০ মি. কুয়া খালির HP',
    sourceTag: 'RU H 12-13',
    prompt: 'পানিপূর্ণ কুয়ার গভীরতা $20\\text{ m}$ ও ব্যাস $2\\text{ m}$। একটি পাম্প $24$ মিনিটে খালি করলে অশ্বক্ষমতা কত?',
    options: ['$6.53\\text{ HP}$', '$5.73\\text{ HP}$', '$4.63\\text{ HP}$', '$1.67\\text{ HP}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P = \\frac{\\rho \\pi r^2 h \\cdot g(h/2)}{t}$',
      whyThisValue: '$r = 1\\text{ m}$, $h/2 = 10\\text{ m} \\implies P \\approx 4276\\text{ W} \\approx 5.73\\text{ HP}$।',
      steps: ['$\\pi \\times 20 \\times 1000 \\times 9.8 \\times 10 / (1440 \\times 746) \\approx 5.73\\text{ HP}$।'],
    },
  },
  {
    id: 'q220',
    formulaLabel: 'ক্ষমতা নষ্ট হওয়ার পর HP',
    sourceTag: 'JU A 10-11',
    prompt: '$100\\text{ m}$ গভীর কুয়া থেকে মিনিটে $1000\\text{ kg}$ পানি ওঠে। ইঞ্জিনের $42\\%$ ক্ষমতা নষ্ট হলে অশ্বক্ষমতা কত?',
    options: ['$80.0\\text{ HP}$', '$7.3\\text{ HP}$', '$7.5\\text{ HP}$', '$37.7\\text{ HP}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\eta = 58\\%,\\quad P_{\\text{in}} = \\frac{mgh}{t \\cdot 0.58 \\cdot 746}$',
      whyThisValue: '$P_{\\text{out}} = 16333\\text{ W} \\implies P_{\\text{in}} = 28160\\text{ W} \\approx 37.7\\text{ HP}$।',
      steps: ['$42\\%$ নষ্ট মানে কার্যকর দক্ষতা $100 - 42 = 58\\%$।'],
    },
  },
  {
    id: 'q222',
    formulaLabel: 'ওভারহেড ট্যাঙ্কে পাম্পের ক্ষমতা',
    sourceTag: 'DU A 02-03',
    prompt: 'পাম্পের সাহায্যে $100\\text{ s}$-এ $1000\\text{ kg}$ পানি $20\\text{ m}$ গড় উচ্চতার ট্যাঙ্কে তুললে ক্ষমতা কত $\\text{kW}$?',
    options: ['$1.96$', '$2.96$', '$1.02$', '$1.01$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P = \\frac{mgh}{t}$',
      whyThisValue: '$P = \\frac{1000 \\times 9.8 \\times 20}{100} = 1960\\text{ W} = 1.96\\text{ kW}$।',
      steps: ['$10 \\times 9.8 \\times 20 = 1960\\text{ W} = 1.96\\text{ kW}$।'],
    },
  },
];

export const CH05_WORK_POWER_ENERGY_GENERATORS: Record<number, TypeGenerator> = {
  34: () => buildStaticDeck(34, 'phy-wpe', T34_SPECS),
  35: () => buildStaticDeck(35, 'phy-wpe', T35_SPECS),
  36: () => buildStaticDeck(36, 'phy-wpe', T36_SPECS),
  37: () => buildStaticDeck(37, 'phy-wpe', T37_SPECS),
  38: () => buildStaticDeck(38, 'phy-wpe', T38_SPECS),
  39: () => buildStaticDeck(39, 'phy-wpe', T39_SPECS),
  40: () => buildStaticDeck(40, 'phy-wpe', T40_SPECS),
};

/* ============================================================================
 * 3-Stage Smart Practice Parametric Generators (7 types × 6 = 42 patterns)
 * Strictly calculator-free mental math for Varsity 'A' Unit
 * ============================================================================ */

export const CH05_WORK_POWER_ENERGY_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  34: [
    {
      id: 'wpe34-p1',
      label: '৬০° কোণে কৃতকাজ',
      generate: (stage, rng = Math.random) => {
        const F = pickOne([4, 10, 12, 20], rng);
        const s = pickOne([5, 10, 15, 25], rng);
        const W = (F * s) / 2;
        return buildSmartMcq({
          signature: 'wpe34-p1',
          typeId: 34,
          formulaIndex: 0,
          formulaLabel: 'কোণে কৃতকাজ',
          prompt: `$${F}\\text{ N}$ বল প্রয়োগে বস্তু বলের সাথে $60^\\circ$ কোণে $${s}\\text{ m}$ সরে গেলে কৃতকাজ কত?`,
          correct: `$${W}\\text{ J}$`,
          distractors: [`$${F * s}\\text{ J}$`, `$${W / 2}\\text{ J}$`, `$${W + 10}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = Fs\\cos 60^\\circ$',
            whyThisValue: `$W = ${F} \\times ${s} \\times 0.5 = ${W}\\text{ J}$।`,
            steps: ['$\\cos 60^\\circ = 0.5$ হওয়ায় $Fs$-এর অর্ধেক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe34-p2',
      label: 'ধনাত্মক-শূন্য-ঋণাত্মক কোণ শর্ত',
      generate: (stage, rng = Math.random) => {
        const items = [
          { kind: 'ধনাত্মক কাজের', ans: '$0^\\circ \\le \\theta < 90^\\circ$', wrong: ['$0^\\circ < \\theta \\le 90^\\circ$', '$90^\\circ < \\theta \\le 180^\\circ$', '$\\theta = 90^\\circ$'] },
          { kind: 'ঋণাত্মক কাজের', ans: '$90^\\circ < \\theta \\le 180^\\circ$', wrong: ['$0^\\circ \\le \\theta < 90^\\circ$', '$\\theta = 90^\\circ$', '$0^\\circ < \\theta < 180^\\circ$'] },
          { kind: 'শূন্য কাজের', ans: '$\\theta = 90^\\circ$', wrong: ['$\\theta = 0^\\circ$', '$\\theta = 180^\\circ$', '$\\theta = 45^\\circ$'] },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'wpe34-p2',
          typeId: 34,
          formulaIndex: 0,
          formulaLabel: 'কাজের কোণ শর্ত',
          prompt: `${it.kind} ক্ষেত্রে বল ও সরণের মধ্যবর্তী কোণ $\\theta$-এর সঠিক শর্ত কোনটি?`,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$W = Fs\\cos\\theta$',
            whyThisValue: `$\\cos\\theta$-এর চিহ্ন অনুসারে ${it.kind} শর্ত ${it.ans}।`,
            steps: ['$\\cos 0^\\circ = +1, \\cos 90^\\circ = 0, \\cos 180^\\circ = -1$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe34-p3',
      label: 'কেন্দ্রমুখী ও বদ্ধ পথের কাজ',
      generate: (stage, rng = Math.random) => {
        const v = pickOne([4, 6, 10], rng);
        const r = pickOne([2, 5], rng);
        return buildSmartMcq({
          signature: 'wpe34-p3',
          typeId: 34,
          formulaIndex: 1,
          formulaLabel: 'বৃত্তপথে কাজ',
          prompt: `$2\\text{ kg}$ বস্তু $${r}\\text{ m}$ ব্যাসার্ধের বৃত্তপথে $${v}\\text{ ms}^{-1}$ সমদ্রুতিতে এক পূর্ণ পাক ঘুরলে কেন্দ্রমুখী বলের কাজ কত?`,
          correct: '$0\\text{ J}$',
          distractors: [`$${2 * v * v}\\text{ J}$`, `$${v * r}\\text{ J}$`, `$${2 * v}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = F_c s\\cos 90^\\circ = 0$',
            whyThisValue: 'বল ও সরণের মধ্যবর্তী কোণ $90^\\circ$ হওয়ায় কৃতকাজ সর্বদা $0\\text{ J}$।',
            steps: ['সংখ্যা যাই থাকুক, সমদ্রুতির বৃত্তগতিতে কেন্দ্রমুখী বলের কাজ $0$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe34-p4',
      label: 'সংরক্ষণশীল বনাম অসংরক্ষণশীল বল',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'নিচের কোনটি অসংরক্ষণশীল বল?', ans: 'ঘর্ষণ বল', wrong: ['মহাকর্ষ বল', 'তড়িৎ বল', 'আদর্শ স্প্রিং বল'], why: 'ঘর্ষণ ও সান্দ্র বল অসংরক্ষণশীল।' },
          { q: 'নিচের কোন বলের ক্ষেত্রে বদ্ধ পথে মোট কৃতকাজ শূন্য হয়?', ans: 'অভিকর্ষ বল', wrong: ['ঘর্ষণ বল', 'সান্দ্র বল', 'বাতাসের বাধা বল'], why: 'সংরক্ষণশীল বলে বদ্ধ পথে কাজ সর্বদা শূন্য।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'wpe34-p4',
          typeId: 34,
          formulaIndex: 1,
          formulaLabel: 'সংরক্ষণশীল বল',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$W_{\\text{closed}} = 0\\;(\\text{সংরক্ষণশীল বল})$',
            whyThisValue: it.why,
            steps: ['অভিকর্ষ, তড়িৎ, চৌম্বক ও স্প্রিং বল সংরক্ষণশীল।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe34-p5',
      label: 'cm সরণে ও ভরের ফাঁদে কাজ',
      generate: (stage, rng = Math.random) => {
        const F = pickOne([4, 6, 8], rng);
        const cm = pickOne([50, 25], rng);
        const W = Number(((F * (cm / 100)) / 2).toFixed(2));
        return buildSmartMcq({
          signature: 'wpe34-p5',
          typeId: 34,
          formulaIndex: 0,
          formulaLabel: 'একক রূপান্তর',
          prompt: `$500\\text{ g}$ বস্তু $${F}\\text{ N}$ বলের ক্রিয়ায় বলের সাথে $60^\\circ$ কোণে $${cm}\\text{ cm}$ সরলে কৃতকাজ কত?`,
          correct: `$${W}\\text{ J}$`,
          distractors: [`$${Number((W * 2).toFixed(2))}\\text{ J}$`, `$${Number((W * 100).toFixed(0))}\\text{ J}$`, `$${Number((W / 2).toFixed(2))}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = Fs\\cos 60^\\circ$',
            whyThisValue: `$s = ${cm / 100}\\text{ m} \\implies W = ${F} \\times ${cm / 100} \\times 0.5 = ${W}\\text{ J}$।`,
            steps: ['ভর লাগবে না; $\\text{cm}$-কে মিটারে নিতে ভুলবে না।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe34-p6',
      label: 'কাজের মাত্রা ও একক',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'নিচের কোন জোড়ার মাত্রা সমান?', ans: 'কাজ ও টর্ক', wrong: ['কাজ ও ক্ষমতা', 'কাজ ও বল', 'বল ও শক্তি'], why: 'কাজ, শক্তি ও টর্ক — সবার মাত্রা $[ML^2T^{-2}]$।' },
          { q: '$1\\text{ J}$ সমান কত $\\text{erg}$?', ans: '$10^7\\text{ erg}$', wrong: ['$10^5\\text{ erg}$', '$10^{-7}\\text{ erg}$', '$10^3\\text{ erg}$'], why: '$1\\text{ N} = 10^5\\text{ dyne}$ এবং $1\\text{ m} = 10^2\\text{ cm}$, তাই $10^7\\text{ erg}$।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'wpe34-p6',
          typeId: 34,
          formulaIndex: 0,
          formulaLabel: 'মাত্রা ও একক',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$[W] = [ML^2T^{-2}],\\quad 1\\text{ J} = 10^7\\text{ erg}$',
            whyThisValue: it.why,
            steps: ['মাত্রা ও CGS রূপান্তর মনে রাখো।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  35: [
    {
      id: 'wpe35-p1',
      label: 'ভেক্টর ডট গুণনে কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: '4\\hat{i} + 3\\hat{j} - 2\\hat{k}', r: '2\\hat{i} + 2\\hat{j} + \\hat{k}', W: 12 },
          { F: '6\\hat{i} - 2\\hat{j} + 3\\hat{k}', r: '3\\hat{i} + \\hat{j} + 2\\hat{k}', W: 22 },
          { F: '5\\hat{i} + 2\\hat{j} - \\hat{k}', r: '2\\hat{i} - 3\\hat{j} + 4\\hat{k}', W: 0 },
          { F: '8\\hat{i} - 3\\hat{j}', r: '5\\hat{i} + 4\\hat{k}', W: 40 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe35-p1',
          typeId: 35,
          formulaIndex: 0,
          formulaLabel: 'ভেক্টর কাজ',
          prompt: `$\\vec{F} = (${c.F})\\text{ N}$ বল প্রয়োগে সরণ $\\vec{r} = (${c.r})\\text{ m}$ হলে কৃতকাজ কত?`,
          correct: `$${c.W}\\text{ J}$`,
          distractors: [`$${c.W + 6}\\text{ J}$`, `$${c.W + 10}\\text{ J}$`, `$${c.W - 4}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = F_x r_x + F_y r_y + F_z r_z$',
            whyThisValue: `অনুরূপ উপাংশ গুণ করে যোগ করলে $W = ${c.W}\\text{ J}$।`,
            steps: ['অনুপস্থিত উপাংশের সহগ $0$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe35-p2',
      label: 'দুই বিন্দুর সরণে কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: '2\\hat{i} + 3\\hat{j}', p1: '(1, 2)', p2: '(4, 6)', W: 18 },
          { F: '3\\hat{i} - 2\\hat{j}', p1: '(2, 5)', p2: '(6, 3)', W: 16 },
          { F: '4\\hat{i} + \\hat{j}', p1: '(0, 1)', p2: '(3, 5)', W: 16 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe35-p2',
          typeId: 35,
          formulaIndex: 0,
          formulaLabel: 'বিন্দু থেকে বিন্দুতে কাজ',
          prompt: `$\\vec{F} = (${c.F})\\text{ N}$ বলের ক্রিয়ায় কণা $${c.p1}$ থেকে $${c.p2}$ বিন্দুতে গেলে কাজ কত?`,
          correct: `$${c.W}\\text{ J}$`,
          distractors: [`$${c.W + 4}\\text{ J}$`, `$${c.W - 6}\\text{ J}$`, `$${c.W * 2}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\vec{F}\\cdot(\\vec{r}_2 - \\vec{r}_1)$',
            whyThisValue: `সরণ $(\\text{শেষ} - \\text{আদি})$ বের করে ডট গুণ করলে $W = ${c.W}\\text{ J}$।`,
            steps: ['আগে $\\Delta x, \\Delta y$ বের করো, তারপর ডট গুণ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe35-p3',
      label: 'শূন্য কাজের অজানা সহগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { fx: 2, fy: -3, fz: 4, sx: 3, sz: 3, n: 6 },
          { fx: 1, fy: -2, fz: 4, sx: 2, sz: 1, n: 3 },
          { fx: 4, fy: -2, fz: 2, sx: 2, sz: 1, n: 5 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe35-p3',
          typeId: 35,
          formulaIndex: 0,
          formulaLabel: 'শূন্য কাজ ও অজানা মান',
          prompt: `$\\vec{F} = (${c.fx}\\hat{i} ${c.fy}\\hat{j} + ${c.fz}\\hat{k})\\text{ N}$ বলে সরণ $\\vec{s} = (${c.sx}\\hat{i} + n\\hat{j} + ${c.sz}\\hat{k})\\text{ m}$। $n$ কত হলে কাজ শূন্য হবে?`,
          correct: `$${c.n}$`,
          distractors: [`$${c.n + 2}$`, `$${c.n - 2}$`, `$-${c.n}$`],
          explanation: {
            formulaUsed: '$F_x s_x + F_y n + F_z s_z = 0$',
            whyThisValue: `$${c.fx * c.sx} ${c.fy}n + ${c.fz * c.sz} = 0 \\implies n = ${c.n}$।`,
            steps: [`$n = \\frac{${c.fx * c.sx + c.fz * c.sz}}{${-c.fy}} = ${c.n}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe35-p4',
      label: 'পরিবর্তনশীল বলের সমাকলন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '3x^2', lim: 2, W: 8 },
          { expr: '6x^2 - 4x', lim: 2, W: 8 },
          { expr: '4x', lim: 3, W: 18 },
          { expr: '3x^2 + 2x', lim: 2, W: 12 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe35-p4',
          typeId: 35,
          formulaIndex: 0,
          formulaLabel: 'পরিবর্তনশীল বল',
          prompt: `$F = (${c.expr})\\text{ N}$ বলের ক্রিয়ায় বস্তু $x = 0$ থেকে $x = ${c.lim}\\text{ m}$ সরে গেলে কৃতকাজ কত?`,
          correct: `$${c.W}\\text{ J}$`,
          distractors: [`$${c.W * 2}\\text{ J}$`, `$${c.W / 2}\\text{ J}$`, `$${c.W + 4}\\text{ J}$`],
          explanation: {
            formulaUsed: `$W = \\int_0^{${c.lim}} (${c.expr})\\,dx$`,
            whyThisValue: `নির্দিষ্ট সমাকলনের মান বসালে $W = ${c.W}\\text{ J}$।`,
            steps: ['$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ সূত্র প্রয়োগ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe35-p5',
      label: 'মসৃণ আনত তলে কৃতকাজ',
      generate: (stage, rng = Math.random) => {
        const weight = pickOne([50, 100, 200], rng);
        const h = pickOne([4, 5, 6], rng);
        const W = weight * h;
        return buildSmartMcq({
          signature: 'wpe35-p5',
          typeId: 35,
          formulaIndex: 1,
          formulaLabel: 'আনত তলে কাজ',
          prompt: `$30^\\circ$ ঢালের $${h}\\text{ m}$ উঁচু ঘর্ষণবিহীন তল বরাবর $${weight}\\text{ N}$ ওজনের ব্লক সমদ্রুতিতে তুলতে কাজ কত?`,
          correct: `$${W}\\text{ J}$`,
          distractors: [`$${W / 2}\\text{ J}$`, `$${W * 2}\\text{ J}$`, `$${W + 100}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\text{ওজন} \\times h$',
            whyThisValue: `মসৃণ তলে কোণ লাগে না — $W = ${weight} \\times ${h} = ${W}\\text{ J}$।`,
            steps: ['অভিকর্ষের বিরুদ্ধে কাজ কেবল উল্লম্ব উচ্চতা $h$-এর ওপর নির্ভর করে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe35-p6',
      label: '$n$টি পাথর স্তূপের কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 4, m: 10, h: 0.5, W: 300 },
          { n: 5, m: 10, h: 0.5, W: 500 },
          { n: 3, m: 20, h: 0.5, W: 300 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe35-p6',
          typeId: 35,
          formulaIndex: 1,
          formulaLabel: 'স্তম্ভ তৈরির কাজ',
          prompt: `$${c.m}\\text{ kg}$ ভর ও $${c.h}\\text{ m}$ পুরুত্বের $${c.n}$টি পাথর একটির ওপর আরেকটি রেখে স্তম্ভ গড়তে কাজ কত? ($g = 10\\text{ ms}^{-2}$)`,
          correct: `$${c.W}\\text{ J}$`,
          distractors: [`$${c.W * 2}\\text{ J}$`, `$${c.W + 100}\\text{ J}$`, `$${Math.round(c.W / 2)}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\frac{n(n-1)}{2}mgh$',
            whyThisValue: `$W = \\frac{${c.n} \\times ${c.n - 1}}{2} \\times ${c.m} \\times 10 \\times ${c.h} = ${c.W}\\text{ J}$।`,
            steps: ['১ম পাথর তুলতে $0$ কাজ, বাকি $(n-1)$টি ক্রমান্বয়ে $h, 2h, \\dots$।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  36: [
    {
      id: 'wpe36-p1',
      label: 'ভরবেগ থেকে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 5, P: 20, Ek: 40 },
          { m: 10, P: 40, Ek: 80 },
          { m: 4, P: 12, Ek: 18 },
          { m: 50, P: 100, Ek: 100 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe36-p1',
          typeId: 36,
          formulaIndex: 0,
          formulaLabel: '$E_k = P^2/(2m)$',
          prompt: `$${c.m}\\text{ kg}$ ভরের বস্তুর ভরবেগ $${c.P}\\text{ kg ms}^{-1}$ হলে গতিশক্তি কত?`,
          correct: `$${c.Ek}\\text{ J}$`,
          distractors: [`$${c.Ek * 2}\\text{ J}$`, `$${c.Ek / 2}\\text{ J}$`, `$${c.P}\\text{ J}$`],
          explanation: {
            formulaUsed: '$E_k = \\frac{P^2}{2m}$',
            whyThisValue: `$E_k = \\frac{${c.P}^2}{2 \\times ${c.m}} = ${c.Ek}\\text{ J}$।`,
            steps: [`$P^2 = ${c.P * c.P}$ ভাগ $2m = ${2 * c.m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe36-p2',
      label: 'ভরবেগ শতকরা বৃদ্ধিতে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { x: 10, ans: '$21\\%$', wrong: ['$20\\%$', '$10\\%$', '$100\\%$'] },
          { x: 20, ans: '$44\\%$', wrong: ['$40\\%$', '$20\\%$', '$48\\%$'] },
          { x: 50, ans: '$125\\%$', wrong: ['$100\\%$', '$150\\%$', '$75\\%$'] },
          { x: 60, ans: '$156\\%$', wrong: ['$120\\%$', '$160\\%$', '$136\\%$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe36-p2',
          typeId: 36,
          formulaIndex: 0,
          formulaLabel: 'শতকরা বৃদ্ধি শর্টকাট',
          prompt: `কোনো বস্তুর রৈখিক ভরবেগ $${c.x}\\%$ বৃদ্ধি করলে গতিশক্তি কত শতাংশ বাড়বে?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\Delta E_k\\% = 2x + \\frac{x^2}{100}$',
            whyThisValue: `$2(${c.x}) + \\frac{${c.x}^2}{100} = ${2 * c.x + (c.x * c.x) / 100}\\%$।`,
            steps: ['সহজ সূত্র: $2x + x^2/100$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe36-p3',
      label: 'ভেক্টর বেগ থেকে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 4, v: '3\\hat{i} + 4\\hat{j}', Ek: 50 },
          { m: 2, v: '2\\hat{i} + 3\\hat{j} + 6\\hat{k}', Ek: 49 },
          { m: 10, v: '1\\hat{i} + 2\\hat{j} + 2\\hat{k}', Ek: 45 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe36-p3',
          typeId: 36,
          formulaIndex: 0,
          formulaLabel: 'ভেক্টর বেগে গতিশক্তি',
          prompt: `$${c.m}\\text{ kg}$ ভরের কণার বেগ $(${c.v})\\text{ ms}^{-1}$ হলে এর গতিশক্তি কত?`,
          correct: `$${c.Ek}\\text{ J}$`,
          distractors: [`$${c.Ek * 2}\\text{ J}$`, `$${Math.round(c.Ek / 2)}\\text{ J}$`, `$${c.Ek + 15}\\text{ J}$`],
          explanation: {
            formulaUsed: '$E_k = \\frac{1}{2}m(v_x^2 + v_y^2 + v_z^2)$',
            whyThisValue: `$v^2$-এর মান বসিয়ে $\\frac{1}{2} \\times ${c.m} \\times v^2 = ${c.Ek}\\text{ J}$।`,
            steps: ['বর্গমূল নেওয়ার দরকার নেই — সরাসরি $v^2$ বসাও।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe36-p4',
      label: 'বল ও সময় থেকে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 5, F: 20, t: 5, Ek: 1000 },
          { m: 4, F: 12, t: 4, Ek: 288 },
          { m: 2, F: 10, t: 4, Ek: 400 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe36-p4',
          typeId: 36,
          formulaIndex: 0,
          formulaLabel: '$E_k = (Ft)^2/(2m)$',
          prompt: `$${c.m}\\text{ kg}$ ভরের স্থির বস্তুতে $${c.F}\\text{ N}$ বল $${c.t}\\text{ s}$ কাজ করলে গতিশক্তি কত হবে?`,
          correct: `$${c.Ek}\\text{ J}$`,
          distractors: [`$${c.Ek / 2}\\text{ J}$`, `$${c.Ek * 2}\\text{ J}$`, `$${c.F * c.t}\\text{ J}$`],
          explanation: {
            formulaUsed: '$P = Ft,\\quad E_k = \\frac{P^2}{2m}$',
            whyThisValue: `$P = ${c.F * c.t}\\text{ Ns} \\implies E_k = \\frac{${c.F * c.t}^2}{2 \\times ${c.m}} = ${c.Ek}\\text{ J}$।`,
            steps: ['আগে $P = Ft$, তারপর $P^2/(2m)$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe36-p5',
      label: 'ভর ও বেগ পরিবর্তনে $E_k$ অনুপাত',
      generate: (stage, rng = Math.random) => {
        const mMult = pickOne([2, 3], rng);
        const vMult = pickOne([2, 3], rng);
        const mult = mMult * vMult * vMult;
        return buildSmartMcq({
          signature: 'wpe36-p5',
          typeId: 36,
          formulaIndex: 0,
          formulaLabel: 'তুলনামূলক গতিশক্তি',
          prompt: `একটি ট্রাকের ভর কারের $${mMult}$ গুণ এবং বেগ কারের $${vMult}$ গুণ হলে ট্রাকের গতিশক্তি কারের কত গুণ?`,
          correct: `$${mult}$ গুণ`,
          distractors: [`$${mMult * vMult}$ গুণ`, `$${vMult * vMult}$ গুণ`, `$${mult * 2}$ গুণ`],
          explanation: {
            formulaUsed: '$E_k \\propto m v^2$',
            whyThisValue: `অনুপাত $= ${mMult} \\times ${vMult}^2 = ${mult}$ গুণ।`,
            steps: ['ভরের ১ম ঘাত ও বেগের বর্গ গুণ করতে হবে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe36-p6',
      label: 'শক্তির একক ও লেখচিত্র',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: '$1\\text{ kWh}$ সমান কত জুল?', ans: '$3.6 \\times 10^6\\text{ J}$', wrong: ['$3.6 \\times 10^5\\text{ J}$', '$3.6 \\times 10^3\\text{ J}$', '$746\\text{ J}$'], why: '$1000\\text{ W} \\times 3600\\text{ s} = 3.6 \\times 10^6\\text{ J}$।' },
          { q: 'স্থির ভরের বস্তুর গতিশক্তি বনাম ভরবেগ ($E_k$-$P$) লেখচিত্রের আকৃতি কেমন?', ans: 'পরাবৃত্ত', wrong: ['সরলরেখা', 'বৃত্ত', 'অধিবৃত্ত'], why: '$E_k = \\frac{P^2}{2m}$ সমীকরণটি পরাবৃত্ত নির্দেশ করে।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'wpe36-p6',
          typeId: 36,
          formulaIndex: 1,
          formulaLabel: 'একক ও লেখচিত্র',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$E_k = \\frac{P^2}{2m},\\quad 1\\text{ kWh} = 3.6\\times 10^6\\text{ J}$',
            whyThisValue: it.why,
            steps: ['একক ও লেখচিত্রের আকৃতি খুব কমন প্রশ্ন।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  37: [
    {
      id: 'wpe37-p1',
      label: '$E_k = nE_p$ ভূমি থেকে উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { H: 30, n: 2, x: 10 },
          { H: 40, n: 3, x: 10 },
          { H: 60, n: 5, x: 10 },
          { H: 45, n: 2, x: 15 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe37-p1',
          typeId: 37,
          formulaIndex: 0,
          formulaLabel: 'উচ্চতা শর্টকাট',
          prompt: `$${c.H}\\text{ m}$ উচ্চতা থেকে বস্তু বিনা বাধায় পড়লে ভূমি হতে কত উচ্চতায় গতিশক্তি বিভবশক্তির $${c.n}$ গুণ হবে?`,
          correct: `$${c.x}\\text{ m}$`,
          distractors: [`$${c.H - c.x}\\text{ m}$`, `$${c.H / 2}\\text{ m}$`, `$${c.x * 2}\\text{ m}$`],
          explanation: {
            formulaUsed: '$x = \\frac{H}{n + 1}$',
            whyThisValue: `$x = \\frac{${c.H}}{${c.n} + 1} = ${c.x}\\text{ m}$।`,
            steps: ['ভূমি হতে উচ্চতার শর্টকাট $H/(n+1)$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe37-p2',
      label: 'প্রতিঘাতে শক্তি ক্ষয়ে নতুন উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { H: 80, loss: 20, h2: 64 },
          { H: 50, loss: 20, h2: 40 },
          { H: 100, loss: 25, h2: 75 },
          { H: 60, loss: 30, h2: 42 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe37-p2',
          typeId: 37,
          formulaIndex: 1,
          formulaLabel: 'প্রতিঘাতে শক্তি ক্ষয়',
          prompt: `$${c.H}\\text{ m}$ উচ্চতা থেকে বল মেঝেতে পড়ে $${c.loss}\\%$ শক্তি হারালে বাড়ি খেয়ে কত উচ্চতায় উঠবে?`,
          correct: `$${c.h2}\\text{ m}$`,
          distractors: [`$${c.H - c.h2}\\text{ m}$`, `$${c.H - c.loss}\\text{ m}$`, `$${c.h2 + 6}\\text{ m}$`],
          explanation: {
            formulaUsed: '$h_2 = H \\times \\frac{100 - \\text{ক্ষয়}\\%}{100}$',
            whyThisValue: `অবশিষ্ট $${100 - c.loss}\\% \\implies h_2 = ${c.H} \\times ${(100 - c.loss) / 100} = ${c.h2}\\text{ m}$।`,
            steps: ['উচ্চতা শক্তির সরাসরি সমানুপাতিক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe37-p3',
      label: 'ভূমি স্পর্শের মুহূর্তে গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([0.2, 0.5, 2, 5], rng);
        const h = pickOne([10, 20, 50], rng);
        const Ek = Number((m * 9.8 * h).toFixed(1));
        return buildSmartMcq({
          signature: 'wpe37-p3',
          typeId: 37,
          formulaIndex: 1,
          formulaLabel: 'ভূমি স্পর্শে গতিশক্তি',
          prompt: `$${m}\\text{ kg}$ ভরের বস্তু $${h}\\text{ m}$ ওপর থেকে মুক্তভাবে পড়লে ভূমি স্পর্শের মুহূর্তে গতিশক্তি কত?`,
          correct: `$${Ek}\\text{ J}$`,
          distractors: [`$${Number((Ek / 2).toFixed(1))}\\text{ J}$`, `$${Number((Ek * 2).toFixed(1))}\\text{ J}$`, `$${Number((m * h).toFixed(1))}\\text{ J}$`],
          explanation: {
            formulaUsed: '$E_k = mgh$',
            whyThisValue: `$E_k = ${m} \\times 9.8 \\times ${h} = ${Ek}\\text{ J}$।`,
            steps: ['সম্পূর্ণ বিভবশক্তি গতিশক্তিতে রূপান্তরিত হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe37-p4',
      label: 'ঝরনার পানির বেগ $v = \\sqrt{2gh}$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { h: 20, v: 20, g: 10 },
          { h: 45, v: 30, g: 10 },
          { h: 80, v: 40, g: 10 },
          { h: 250, v: 70, g: 9.8 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe37-p4',
          typeId: 37,
          formulaIndex: 1,
          formulaLabel: 'পতনের বেগ',
          prompt: `$${c.h}\\text{ m}$ উঁচু ঝরনা থেকে পানি পড়লে শক্তির অপচয় ছাড়া নিচে পানির বেগ কত? ($g = ${c.g}\\text{ ms}^{-2}$)`,
          correct: `$${c.v}\\text{ ms}^{-1}$`,
          distractors: [`$${c.v + 10}\\text{ ms}^{-1}$`, `$${c.v / 2}\\text{ ms}^{-1}$`, `$${c.v * 2}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$v = \\sqrt{2gh}$',
            whyThisValue: `$v = \\sqrt{2 \\times ${c.g} \\times ${c.h}} = ${c.v}\\text{ ms}^{-1}$।`,
            steps: ['$\\frac{1}{2}mv^2 = mgh$ থেকে সরাসরি $v = \\sqrt{2gh}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe37-p5',
      label: 'উচ্চতা অনুপাত থেকে মোট শক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { h: 10, n: 4, tot: 50 },
          { h: 15, n: 5, tot: 90 },
          { h: 12, n: 3, tot: 48 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe37-p5',
          typeId: 37,
          formulaIndex: 0,
          formulaLabel: 'মোট যান্ত্রিক শক্তি',
          prompt: `ভূমি থেকে $${c.h}\\text{ m}$ উচ্চতায় পড়ন্ত $m$ ভরের বস্তুর গতিশক্তি বিভবশক্তির $${c.n}$ গুণ হলে ভূমি স্পর্শে গতিশক্তি কত?`,
          correct: `$${c.tot}mg\\text{ J}$`,
          distractors: [`$${c.n * c.h}mg\\text{ J}$`, `$${c.h}mg\\text{ J}$`, `$${c.tot + 15}mg\\text{ J}$`],
          explanation: {
            formulaUsed: '$E_{\\text{total}} = (n + 1)mgh$',
            whyThisValue: `$E = (${c.n} + 1) \\times ${c.h}mg = ${c.tot}mg\\text{ J}$।`,
            steps: ['বিভবশক্তি + গতিশক্তি $= (1 + n)E_p$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe37-p6',
      label: 'গতিশক্তি থেকে সর্বোচ্চ উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 5, Ek: 980, h: 20 },
          { m: 2, Ek: 196, h: 10 },
          { m: 4, Ek: 392, h: 10 },
          { m: 10, Ek: 1960, h: 20 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe37-p6',
          typeId: 37,
          formulaIndex: 0,
          formulaLabel: 'সর্বোচ্চ উচ্চতা',
          prompt: `$${c.m}\\text{ kg}$ ভরের বস্তুকে $${c.Ek}\\text{ J}$ গতিশক্তি দিয়ে সর্বোচ্চ কত উচ্চতায় উঠানো যাবে?`,
          correct: `$${c.h}\\text{ m}$`,
          distractors: [`$${c.h / 2}\\text{ m}$`, `$${c.h * 2}\\text{ m}$`, `$${c.h + 5}\\text{ m}$`],
          explanation: {
            formulaUsed: '$h = \\frac{E_k}{mg}$',
            whyThisValue: `$h = \\frac{${c.Ek}}{${c.m} \\times 9.8} = ${c.h}\\text{ m}$।`,
            steps: ['সমস্ত গতিশক্তি বিভবশক্তিতে রূপান্তরিত হয়।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  38: [
    {
      id: 'wpe38-p1',
      label: 'স্প্রিংয়ের বিভবশক্তি $U = \\frac{1}{2}kx^2$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 200, x: 0.1, W: 1 },
          { k: 400, x: 0.1, W: 2 },
          { k: 100, x: 0.2, W: 2 },
          { k: 500, x: 0.2, W: 10 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe38-p1',
          typeId: 38,
          formulaIndex: 0,
          formulaLabel: 'স্প্রিংয়ে কৃতকাজ',
          prompt: `$${c.k}\\text{ Nm}^{-1}$ বল ধ্রুবকের স্প্রিংকে $${c.x}\\text{ m}$ সংকুচিত করতে কত কাজ করতে হবে?`,
          correct: `$${c.W}\\text{ J}$`,
          distractors: [`$${c.W * 2}\\text{ J}$`, `$${c.W * 10}\\text{ J}$`, `$${c.W / 2}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = \\frac{1}{2}kx^2$',
            whyThisValue: `$W = \\frac{1}{2} \\times ${c.k} \\times (${c.x})^2 = ${c.W}\\text{ J}$।`,
            steps: [`$x^2 = ${(c.x * c.x).toFixed(2)}$ বসিয়ে গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe38-p2',
      label: 'স্প্রিং কাটার অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: '2 : 1', ans: '$1 : 2$', wrong: ['$2 : 1$', '$4 : 1$', '$1 : 4$'] },
          { r: '3 : 1', ans: '$1 : 3$', wrong: ['$3 : 1$', '$9 : 1$', '$1 : 9$'] },
          { r: '2 : 3', ans: '$3 : 2$', wrong: ['$2 : 3$', '$4 : 9$', '$9 : 4$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe38-p2',
          typeId: 38,
          formulaIndex: 1,
          formulaLabel: 'স্প্রিং কাটা',
          prompt: `একটি স্প্রিংকে $${c.r}$ দৈর্ঘ্য অনুপাতে কাটলে টুকরা দুটির স্প্রিং ধ্রুবকের অনুপাত কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$k_1 : k_2 = l_2 : l_1$',
            whyThisValue: `স্প্রিং ধ্রুবক দৈর্ঘ্যের ব্যস্তানুপাতিক, তাই অনুপাত ${c.ans}।`,
            steps: ['দৈর্ঘ্যের অনুপাত উল্টে দিলেই $k$-এর অনুপাত।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe38-p3',
      label: 'গতিশক্তি থেকে স্প্রিং সংকোচন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 0.01, v: 6, k: 400, cm: 3 },
          { m: 0.04, v: 5, k: 100, cm: 10 },
          { m: 1, v: 4, k: 100, cm: 40 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe38-p3',
          typeId: 38,
          formulaIndex: 1,
          formulaLabel: 'সর্বোচ্চ সংকোচন',
          prompt: `$${c.m}\\text{ kg}$ ভর $${c.v}\\text{ ms}^{-1}$ বেগে $${c.k}\\text{ Nm}^{-1}$ স্প্রিংকে ধাক্কা দিলে সর্বোচ্চ সংকোচন কত?`,
          correct: `$${c.cm}\\text{ cm}$`,
          distractors: [`$${c.cm * 2}\\text{ cm}$`, `$${c.cm / 2}\\text{ cm}$`, `$${c.cm * 10}\\text{ cm}$`],
          explanation: {
            formulaUsed: '$x = v\\sqrt{\\frac{m}{k}}$',
            whyThisValue: `$x = ${c.v}\\sqrt{\\frac{${c.m}}{${c.k}}} = ${c.cm / 100}\\text{ m} = ${c.cm}\\text{ cm}$।`,
            steps: ['মিটার থেকে $\\text{cm}$-এ নিতে $100$ দিয়ে গুণ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe38-p4',
      label: 'বল ও প্রসারণ থেকে $k$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: 20, cm: 5, k: 400 },
          { F: 25, cm: 10, k: 250 },
          { F: 30, cm: 6, k: 500 },
          { F: 15, cm: 5, k: 300 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe38-p4',
          typeId: 38,
          formulaIndex: 0,
          formulaLabel: 'স্প্রিং ধ্রুবক',
          prompt: `$${c.F}\\text{ N}$ বল দ্বারা স্প্রিংকে $${c.cm}\\text{ cm}$ প্রসারিত করলে স্প্রিং ধ্রুবক কত?`,
          correct: `$${c.k}\\text{ Nm}^{-1}$`,
          distractors: [`$${c.k / 10}\\text{ Nm}^{-1}$`, `$${c.k / 100}\\text{ Nm}^{-1}$`, `$${c.k * 2}\\text{ Nm}^{-1}$`],
          explanation: {
            formulaUsed: '$k = \\frac{F}{x}$',
            whyThisValue: `$x = ${c.cm / 100}\\text{ m} \\implies k = \\frac{${c.F}}{${c.cm / 100}} = ${c.k}\\text{ Nm}^{-1}$।`,
            steps: ['$\\text{cm}$-কে মিটারে নিতে $100$ দিয়ে ভাগ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe38-p5',
      label: 'সরণ $n$ গুণে বিভবশক্তি',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4], rng);
        return buildSmartMcq({
          signature: 'wpe38-p5',
          typeId: 38,
          formulaIndex: 0,
          formulaLabel: 'অনুপাত $U \\propto x^2$',
          prompt: `একটি স্প্রিংয়ের প্রসারণ $${n}$ গুণ করা হলে এর সঞ্চিত বিভবশক্তি কত গুণ হবে?`,
          correct: `$${n * n}$ গুণ`,
          distractors: [`$${n}$ গুণ`, `$${n * 2}$ গুণ`, `$\\frac{1}{${n}}$ গুণ`],
          explanation: {
            formulaUsed: '$U = \\frac{1}{2}kx^2 \\implies U \\propto x^2$',
            whyThisValue: `প্রসারণ $${n}$ গুণ হলে বিভবশক্তি $${n}^2 = ${n * n}$ গুণ হবে।`,
            steps: ['সরণের বর্গের সমানুপাতিক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe38-p6',
      label: 'কাজ থেকে সংকোচন নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 300, W: 1.5, x: 0.1 },
          { k: 200, W: 4, x: 0.2 },
          { k: 800, W: 4, x: 0.1 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe38-p6',
          typeId: 38,
          formulaIndex: 0,
          formulaLabel: 'সংকোচন নির্ণয়',
          prompt: `$${c.k}\\text{ Nm}^{-1}$ ধ্রুবকের স্প্রিংকে কতটুকু সংকুচিত করলে $${c.W}\\text{ J}$ কাজ সম্পন্ন হবে?`,
          correct: `$${c.x}\\text{ m}$`,
          distractors: [`$${Number((c.x * 10).toFixed(1))}\\text{ m}$`, `$${Number((c.x * 2).toFixed(2))}\\text{ m}$`, `$${Number((c.x / 2).toFixed(2))}\\text{ m}$`],
          explanation: {
            formulaUsed: '$x = \\sqrt{\\frac{2W}{k}}$',
            whyThisValue: `$x = \\sqrt{\\frac{2 \\times ${c.W}}{${c.k}}} = ${c.x}\\text{ m}$।`,
            steps: [`$2W/k = ${(2 * c.W) / c.k}$, এর বর্গমূল $${c.x}\\text{ m}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  39: [
    {
      id: 'wpe39-p1',
      label: 'ভেক্টর ডট গুণে ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: '5\\hat{i} - 3\\hat{j} - 2\\hat{k}', v: '3\\hat{i} + 2\\hat{j} + \\hat{k}', P: 7 },
          { F: '4\\hat{i} + 2\\hat{j} + \\hat{k}', v: '2\\hat{i} + 3\\hat{j} - 2\\hat{k}', P: 12 },
          { F: '6\\hat{i} - \\hat{j} + 2\\hat{k}', v: '2\\hat{i} + 4\\hat{j} + 3\\hat{k}', P: 14 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe39-p1',
          typeId: 39,
          formulaIndex: 0,
          formulaLabel: 'ভেক্টর ক্ষমতা',
          prompt: `$\\vec{F} = (${c.F})\\text{ N}$ বল প্রয়োগে বেগ $\\vec{v} = (${c.v})\\text{ ms}^{-1}$ হলে ক্ষমতা কত?`,
          correct: `$${c.P}\\text{ W}$`,
          distractors: [`$${c.P + 4}\\text{ W}$`, `$${c.P + 8}\\text{ W}$`, `$${Math.max(1, c.P - 3)}\\text{ W}$`],
          explanation: {
            formulaUsed: '$P = \\vec{F}\\cdot\\vec{v}$',
            whyThisValue: `ডট গুণ করলে সরাসরি $P = ${c.P}\\text{ W}$।`,
            steps: ['উপাংশ অনুযায়ী গুণ করে যোগ করো।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe39-p2',
      label: 'ক্রেনের ক্ষমতা $P = mgv$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 100, v: 0.1, P: 98 },
          { m: 200, v: 0.1, P: 196 },
          { m: 50, v: 0.2, P: 98 },
          { m: 250, v: 0.2, P: 490 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe39-p2',
          typeId: 39,
          formulaIndex: 1,
          formulaLabel: 'ক্রেনের ক্ষমতা',
          prompt: `$${c.m}\\text{ kg}$ ভরের বোঝা ক্রেনের সাহায্যে $${c.v}\\text{ ms}^{-1}$ সমবেগে তুললে ক্রেনের ক্ষমতা কত?`,
          correct: `$${c.P}\\text{ W}$`,
          distractors: [`$${c.P * 2}\\text{ W}$`, `$${c.P / 2}\\text{ W}$`, `$${c.P * 10}\\text{ W}$`],
          explanation: {
            formulaUsed: '$P = mgv$',
            whyThisValue: `$P = ${c.m} \\times 9.8 \\times ${c.v} = ${c.P}\\text{ W}$।`,
            steps: ['আগে $m \\times v$ গুণ করে তারপর $9.8$ দিয়ে গুণ করো।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe39-p3',
      label: 'সিঁড়ি বেয়ে ওঠার ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 50, h: 6, t: 3, P: 980 },
          { m: 60, h: 5, t: 3, P: 980 },
          { m: 40, h: 5, t: 4, P: 490 },
          { m: 50, h: 4, t: 2, P: 980 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe39-p3',
          typeId: 39,
          formulaIndex: 0,
          formulaLabel: 'সিঁড়িতে ক্ষমতা',
          prompt: `$${c.m}\\text{ kg}$ ভরের ব্যক্তি $${c.t}\\text{ s}$-এ $${c.h}\\text{ m}$ উঁচু সিঁড়ি বেয়ে উঠলে তার ক্ষমতা কত?`,
          correct: `$${c.P}\\text{ W}$`,
          distractors: [`$${c.P / 2}\\text{ W}$`, `$${c.P * 2}\\text{ W}$`, `$${c.P - 100}\\text{ W}$`],
          explanation: {
            formulaUsed: '$P = \\frac{mgh}{t}$',
            whyThisValue: `$P = \\frac{${c.m} \\times 9.8 \\times ${c.h}}{${c.t}} = ${c.P}\\text{ W}$।`,
            steps: ['আগে $mh/t$ কাটাকাটি করে তারপর $9.8$ গুণ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe39-p4',
      label: 'আনত মইয়ে ওঠার ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 80, L: 10, t: 19.6, P: 200 },
          { m: 60, L: 8, t: 9.8, P: 240 },
          { m: 40, L: 10, t: 9.8, P: 200 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe39-p4',
          typeId: 39,
          formulaIndex: 1,
          formulaLabel: 'আনত মই ও ক্ষমতা',
          prompt: `ভূমির সাথে $30^\\circ$ আনত $${c.L}\\text{ m}$ মই বেয়ে $${c.m}\\text{ kg}$ মোট ভরের ব্যক্তি $${c.t}\\text{ s}$-এ ছাদে উঠলে ক্ষমতা কত?`,
          correct: `$${c.P}\\text{ W}$`,
          distractors: [`$${c.P * 2}\\text{ W}$`, `$${c.P / 2}\\text{ W}$`, `$${c.P + 100}\\text{ W}$`],
          explanation: {
            formulaUsed: '$P = \\frac{mgL\\sin 30^\\circ}{t}$',
            whyThisValue: `$P = \\frac{${c.m} \\times 9.8 \\times ${c.L} \\times 0.5}{${c.t}} = ${c.P}\\text{ W}$।`,
            steps: ['$9.8$ আর $t$ সহজেই কাটাকাটি হয়!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe39-p5',
      label: 'মোটরের ক্ষমতা ও কাজ $W = Pt$',
      generate: (stage, rng = Math.random) => {
        const P = pickOne([10, 15, 20, 25], rng);
        const min = pickOne([2, 3, 4], rng);
        const W = P * min * 60;
        return buildSmartMcq({
          signature: 'wpe39-p5',
          typeId: 39,
          formulaIndex: 0,
          formulaLabel: 'মোটরের কৃতকাজ',
          prompt: `$${P}\\text{ W}$ ক্ষমতার একটি মোটর $${min}$ মিনিটে কত জুল কাজ করবে?`,
          correct: `$${W}\\text{ J}$`,
          distractors: [`$${P * min}\\text{ J}$`, `$${W / 2}\\text{ J}$`, `$${W * 2}\\text{ J}$`],
          explanation: {
            formulaUsed: '$W = Pt$',
            whyThisValue: `$t = ${min * 60}\\text{ s} \\implies W = ${P} \\times ${min * 60} = ${W}\\text{ J}$।`,
            steps: ['মিনিটকে সেকেন্ডে ($\\times 60$) নিতে হবে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe39-p6',
      label: 'ক্ষমতার মাত্রা, একক ও ঢাল',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'ক্ষমতার মাত্রা সমীকরণ কোনটি?', ans: '$[ML^2T^{-3}]$', wrong: ['$[ML^2T^{-2}]$', '$[MLT^{-3}]$', '$[ML^2T^{-1}]$'], why: '$[W]/[T] = [ML^2T^{-3}]$।' },
          { q: 'এক অশ্বক্ষমতা ($1\\text{ HP}$) সমান কত ওয়াট?', ans: '$746\\text{ W}$', wrong: ['$764\\text{ W}$', '$647\\text{ W}$', '$750\\text{ W}$'], why: '$1\\text{ HP} = 746\\text{ W}$।' },
          { q: 'কাজ–সময় ($W$-$t$) লেখচিত্রের ঢাল কী নির্দেশ করে?', ans: 'ক্ষমতা', wrong: ['বল', 'শক্তি', 'ত্বরণ'], why: '$dW/dt = P$।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'wpe39-p6',
          typeId: 39,
          formulaIndex: 0,
          formulaLabel: 'ধারণাগত যাচাই',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$P = \\frac{dW}{dt},\\quad 1\\text{ HP} = 746\\text{ W}$',
            whyThisValue: it.why,
            steps: ['ক্ষমতার মৌলিক একক-মাত্রা যাচাই।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  40: [
    {
      id: 'wpe40-p1',
      label: 'পাম্পের ন্যূনতম ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { L: 10, h: 10, P: 980 },
          { L: 5, h: 20, P: 980 },
          { L: 20, h: 10, P: 1960 },
          { L: 5, h: 10, P: 490 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe40-p1',
          typeId: 40,
          formulaIndex: 1,
          formulaLabel: 'পাম্পের ক্ষমতা',
          prompt: `প্রতি সেকেন্ডে $${c.L}\\text{ L}$ পানি $${c.h}\\text{ m}$ উপরে তুলতে ন্যূনতম কত ক্ষমতার পাম্প লাগবে?`,
          correct: `$${c.P}\\text{ W}$`,
          distractors: [`$${c.P / 10}\\text{ W}$`, `$${c.P * 2}\\text{ W}$`, `$${c.P / 2}\\text{ W}$`],
          explanation: {
            formulaUsed: '$P = \\frac{mgh}{t}$',
            whyThisValue: `$P = ${c.L} \\times 9.8 \\times ${c.h} = ${c.P}\\text{ W}$।`,
            steps: ['$1\\text{ L}$ পানি $= 1\\text{ kg}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe40-p2',
      label: 'দক্ষতা থেকে ইনপুট ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { Pout: 40, eff: 80, Pin: 50 },
          { Pout: 50, eff: 80, Pin: 62.5 },
          { Pout: 30, eff: 60, Pin: 50 },
          { Pout: 75, eff: 75, Pin: 100 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe40-p2',
          typeId: 40,
          formulaIndex: 1,
          formulaLabel: 'দক্ষতা ও ইনপুট ক্ষমতা',
          prompt: `একটি পাম্পের কার্যকর আউটপুট ক্ষমতা $${c.Pout}\\text{ kW}$ এবং কর্মদক্ষতা $${c.eff}\\%$ হলে এর মোট ক্ষমতা কত?`,
          correct: `$${c.Pin}\\text{ kW}$`,
          distractors: [`$${Number((c.Pout * (c.eff / 100)).toFixed(1))}\\text{ kW}$`, `$${c.Pin + 10}\\text{ kW}$`, `$${c.Pout}\\text{ kW}$`],
          explanation: {
            formulaUsed: '$P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta}$',
            whyThisValue: `$P_{\\text{in}} = \\frac{${c.Pout}}{${c.eff / 100}} = ${c.Pin}\\text{ kW}$।`,
            steps: ['মোট (ইনপুট) ক্ষমতা সর্বদা আউটপুটের চেয়ে বড় হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe40-p3',
      label: 'দক্ষতা থেকে প্রতি সেকেন্ডে কাজ',
      generate: (stage, rng = Math.random) => {
        const Pin = pickOne([200, 400, 500], rng);
        const eff = pickOne([60, 75, 80], rng);
        const out = (Pin * eff) / 100;
        return buildSmartMcq({
          signature: 'wpe40-p3',
          typeId: 40,
          formulaIndex: 1,
          formulaLabel: 'কার্যকর আউটপুট',
          prompt: `$${eff}\\%$ দক্ষতাসম্পন্ন $${Pin}\\text{ W}$ মোটর প্রতি সেকেন্ডে কত জুল কার্যকর কাজ করে?`,
          correct: `$${out}\\text{ J}$`,
          distractors: [`$${Pin - out}\\text{ J}$`, `$${Pin}\\text{ J}$`, `$${out + 40}\\text{ J}$`],
          explanation: {
            formulaUsed: '$P_{\\text{out}} = \\eta \\times P_{\\text{in}}$',
            whyThisValue: `$P_{\\text{out}} = ${eff / 100} \\times ${Pin} = ${out}\\text{ J/s}$।`,
            steps: ['দক্ষতার শতকরা মান দিয়ে ইনপুট ক্ষমতাকে গুণ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe40-p4',
      label: 'বর্জিত শক্তির শতকরা হার',
      generate: (stage, rng = Math.random) => {
        const eff = pickOne([25, 30, 35, 40], rng);
        const waste = 100 - eff;
        return buildSmartMcq({
          signature: 'wpe40-p4',
          typeId: 40,
          formulaIndex: 1,
          formulaLabel: 'বর্জিত শক্তি',
          prompt: `একটি ইঞ্জিনের কর্মদক্ষতা $${eff}\\%$ হলে এটি গৃহীত শক্তির কত শতাংশ অপচয়/বর্জন করে?`,
          correct: `$${waste}\\%$`,
          distractors: [`$${eff}\\%$`, `$${waste - 10}\\%$`, `$${Math.min(95, waste + 10)}\\%$`],
          explanation: {
            formulaUsed: '$\\text{বর্জিত}\\% = 100\\% - \\eta$',
            whyThisValue: `$100\\% - ${eff}\\% = ${waste}\\%$।`,
            steps: ['কার্যকর অংশ বাদে বাকিটাই বর্জিত হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe40-p5',
      label: 'পানিপূর্ণ কুয়ার কার্যকর গড় উচ্চতা',
      generate: (stage, rng = Math.random) => {
        const h = pickOne([12, 16, 20, 24], rng);
        const half = h / 2;
        return buildSmartMcq({
          signature: 'wpe40-p5',
          typeId: 40,
          formulaIndex: 0,
          formulaLabel: 'ভরকেন্দ্রের সরণ',
          prompt: `$${h}\\text{ m}$ গভীর একটি পানিপূর্ণ কুয়া সম্পূর্ণ পানিশূন্য করতে পানির ভরকেন্দ্রের গড় সরণ কত হবে?`,
          correct: `$${half}\\text{ m}$`,
          distractors: [`$${h}\\text{ m}$`, `$${half / 2}\\text{ m}$`, `$${h * 2}\\text{ m}$`],
          explanation: {
            formulaUsed: '$h_{\\text{eff}} = \\frac{0 + h}{2} = \\frac{h}{2}$',
            whyThisValue: `পূর্ণ কুয়ার ভরকেন্দ্র মাঝখানে থাকায় গড় সরণ $= ${h}/2 = ${half}\\text{ m}$।`,
            steps: ['কুয়া অর্ধেক খালি করতে বললে হতো $h/4$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'wpe40-p6',
      label: 'ট্যাঙ্কে পানি তোলার kW ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 1000, h: 20, t: 100, kw: 1.96 },
          { m: 2000, h: 15, t: 100, kw: 2.94 },
          { m: 1000, h: 10, t: 50, kw: 1.96 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'wpe40-p6',
          typeId: 40,
          formulaIndex: 1,
          formulaLabel: 'পাম্পের kW হিসাব',
          prompt: `$${c.t}\\text{ s}$-এ $${c.m}\\text{ kg}$ পানি $${c.h}\\text{ m}$ গড় উচ্চতার ট্যাঙ্কে তুললে পাম্পের ক্ষমতা কত $\\text{kW}$?`,
          correct: `$${c.kw}\\text{ kW}$`,
          distractors: [`$${Number((c.kw * 2).toFixed(2))}\\text{ kW}$`, `$${Number((c.kw / 2).toFixed(2))}\\text{ kW}$`, `$${Number((c.kw + 1).toFixed(2))}\\text{ kW}$`],
          explanation: {
            formulaUsed: '$P = \\frac{mgh}{t}$',
            whyThisValue: `$P = \\frac{${c.m} \\times 9.8 \\times ${c.h}}{${c.t}} = ${c.kw * 1000}\\text{ W} = ${c.kw}\\text{ kW}$।`,
            steps: ['ওয়াটকে $1000$ দিয়ে ভাগ করে কিলোওয়াট ($\\text{kW}$)।'],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
