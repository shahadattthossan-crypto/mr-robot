import type { SmartPatternDef, TypeGenerator } from '../types';
import { buildSmartMcq, buildStaticDeck, pickOne, type StaticMcqSpec } from './helpers';

// ============================================================================
// REAL VARSITY QUESTION DECKS (STRICTLY FROM USER'S CH02 VECTOR QUESTION BANK)
// ZERO Agri GST / BAU / SAU / CVASU / BSMRAU tags or questions.
// ============================================================================

const T1_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q3',
    formulaLabel: 'সংযোগকারী ভেক্টর',
    sourceTag: 'JU 25-26 A',
    prompt: 'কোনো দুইটি বিন্দুর স্থানাঙ্ক $(-2, 3, 5)$ ও $(1, -3, 4)$ হলে, বিন্দু দুইটির সংযোগকারী ভেক্টর কোনটি?',
    options: [
      '$-3\\hat{i} - 6\\hat{j} + \\hat{k}$',
      '$3\\hat{i} - 6\\hat{j} - \\hat{k}$',
      '$-3\\hat{i} + 6\\hat{j} + 7\\hat{k}$',
      'কোনোটিই সঠিক নয়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\overrightarrow{AB} = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}$',
      whyThisValue: 'দ্বিতীয় বিন্দু থেকে প্রথম বিন্দুর স্থানাঙ্ক বিয়োগ করলে $3\\hat{i}-6\\hat{j}-\\hat{k}$ পাওয়া যায়।',
      steps: [
        '$x_2-x_1 = 1 - (-2) = 3$',
        '$y_2-y_1 = -3 - 3 = -6,\\; z_2-z_1 = 4 - 5 = -1$',
        '$\\therefore \\overrightarrow{AB} = 3\\hat{i} - 6\\hat{j} - \\hat{k}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaLabel: 'বিপরীতমুখী সমান্তরাল ভেক্টর',
    sourceTag: 'JU 25-26 A',
    prompt: '$\\vec{A}$ এবং $\\vec{B}$ দুটি ভেক্টর পরস্পর সমান্তরাল কিন্তু বিপরীতমুখী। এদের মধ্যবর্তী কোণ কত?',
    options: ['$0^\\circ$', '$90^\\circ$', '$180^\\circ$', '$270^\\circ$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'বিপরীতমুখী সমান্তরাল $\\Rightarrow \\theta = 180^\\circ$',
      whyThisValue: 'একই সরলরেখায় বিপরীত দিকে ক্রিয়া করলে মধ্যবর্তী কোণ $180^\\circ$ হয়।',
      steps: [
        'একই দিকে সমান্তরাল হলে $\\theta = 0^\\circ$',
        'বিপরীত দিকে সমান্তরাল হলে $\\theta = 180^\\circ$',
      ],
    },
  },
  {
    id: 'q14',
    formulaLabel: 'লম্ব লব্ধির ভেক্টর মান',
    sourceTag: 'BUP 25-26 FST',
    prompt: 'দুটি ভেক্টরের লব্ধির মান $R$ তাদের একটি ভেক্টরের মানের সমান এবং তার উপর লম্ব। অন্যটির মান কত?',
    options: ['$\\sqrt{R}$', '$\\sqrt{2}R$', '$R^2$', '$2R$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{B} = \\vec{R} - \\vec{A},\\; \\vec{R}\\perp\\vec{A} \\Rightarrow B = \\sqrt{R^2 + A^2}$',
      whyThisValue: '$R$ ও $A$ পরস্পর লম্ব এবং উভয়ের মান $R$ হওয়ায় $B = \\sqrt{R^2+R^2} = \\sqrt{2}R$।',
      steps: [
        '$|\\vec{R}| = |\\vec{A}| = R$ এবং $\\vec{R}\\perp\\vec{A}$',
        '$B = \\sqrt{R^2 + R^2} = \\sqrt{2}R$',
      ],
    },
  },
  {
    id: 'q15',
    formulaLabel: 'যোগফল ও বিয়োগফল সমান',
    sourceTag: 'DU A 25-26; CU A 18-19',
    prompt: 'যদি $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ হয়, তবে $\\vec{A}$ এবং $\\vec{B}$ এর মধ্যবর্তী কোণ কত?',
    options: ['$90^\\circ$', '$180^\\circ$', '$0^\\circ$', '$45^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$|\\vec{A}+\\vec{B}|^2 = |\\vec{A}-\\vec{B}|^2 \\Rightarrow 4AB\\cos\\theta = 0$',
      whyThisValue: '$\\cos\\theta = 0$ হওয়ায় ভেক্টরদ্বয়ের মধ্যবর্তী কোণ $90^\\circ$।',
      steps: [
        '$A^2+B^2+2AB\\cos\\theta = A^2+B^2-2AB\\cos\\theta$',
        '$4AB\\cos\\theta = 0 \\Rightarrow \\theta = 90^\\circ$',
      ],
    },
  },
  {
    id: 'q19',
    formulaLabel: 'একক ভেক্টরের অজানা উপাংশ',
    sourceTag: 'CU A 22-23',
    prompt: '$\\frac{1}{2}\\hat{i}+\\frac{1}{3}\\hat{j}+a\\hat{k}$ ভেক্টরটি একটি একক ভেক্টর হলে, $a$-এর মান হবে—',
    options: [
      '$\\pm\\frac{2}{3}$',
      '$\\pm\\frac{\\sqrt{15}}{6}$',
      '$\\pm\\frac{7}{6}$',
      '$\\pm\\frac{\\sqrt{23}}{6}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\sqrt{a_x^2 + a_y^2 + a_z^2} = 1$',
      whyThisValue: 'একক ভেক্টরের উপাংশগুলোর বর্গের যোগফল $1$ হওয়ায় $a = \\pm\\frac{\\sqrt{23}}{6}$।',
      steps: [
        '$\\frac{1}{4} + \\frac{1}{9} + a^2 = 1$',
        '$a^2 = 1 - \\frac{13}{36} = \\frac{23}{36} \\Rightarrow a = \\pm\\frac{\\sqrt{23}}{6}$',
      ],
    },
  },
  {
    id: 'q22',
    formulaLabel: 'লব্ধির সম্ভাব্য সীমা',
    sourceTag: 'DU A 21-22',
    prompt: 'একটি $3$ মানের ভেক্টরকে একটি $4$ মানের ভেক্টরের সাথে যোগ করলে লব্ধি ভেক্টরের মান নিচের কোনটি হবে না?',
    options: ['$0$', '$1$', '$3$', '$5$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$|P-Q| \\le R \\le P+Q$',
      whyThisValue: 'লব্ধির সীমা $1 \\le R \\le 7$, তাই $0$ কখনো সম্ভব নয়।',
      steps: [
        '$R_{\\min} = 4 - 3 = 1,\\; R_{\\max} = 4 + 3 = 7$',
        '$0 < 1$, সুতরাং $0$ লব্ধি হতে পারে না।',
      ],
    },
  },
  {
    id: 'q24',
    formulaLabel: 'ক্ষুদ্রতর বলের ওপর লম্ব লব্ধি',
    sourceTag: 'RU C 22-23',
    prompt: 'একটি বিন্দুতে $120^\\circ$ কোণে ক্রিয়াশীল দুইটি বলের বৃহত্তম বলটির মান $10\\text{ N}$ এবং এদের লব্ধি ক্ষুদ্রতম বলটির উপর লম্ব। লব্ধির মান কত?',
    options: ['$5\\sqrt{3}\\text{ N}$', '$5\\sqrt{2}\\text{ N}$', '$5\\text{ N}$', '$10\\text{ N}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P + Q\\cos\\alpha = 0,\\quad R = \\sqrt{Q^2 - P^2}$',
      whyThisValue: 'ক্ষুদ্রতর বল $P=5\\text{ N}$, ফলে লব্ধি $R = \\sqrt{10^2-5^2} = 5\\sqrt{3}\\text{ N}$।',
      steps: [
        '$P + 10\\cos 120^\\circ = 0 \\Rightarrow P = 5\\text{ N}$',
        '$R = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}\\text{ N}$',
      ],
    },
  },
  {
    id: 'q27',
    formulaLabel: '৬০° কোণে সমান বলের লব্ধি',
    sourceTag: 'JU A 21-22',
    prompt: '$60^\\circ$ কোণে ক্রিয়ারত $\\sqrt{5}$ একক মানের দুইটি সমান বলের লব্ধি কত?',
    options: ['$2\\sqrt{5}$', '$\\sqrt{15}$', '$\\sqrt{10+5\\sqrt{3}}$', '$10 + 5\\sqrt{3}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = 2P\\cos\\left(\\frac{\\alpha}{2}\\right) = \\sqrt{3}P$ ($\\alpha=60^\\circ$)',
      whyThisValue: 'সমান বল $60^\\circ$ কোণে ক্রিয়া করলে লব্ধি $\\sqrt{3}P = \\sqrt{15}$ হয়।',
      steps: [
        '$R = 2\\sqrt{5}\\cos 30^\\circ = 2\\sqrt{5} \\times \\frac{\\sqrt{3}}{2}$',
        '$R = \\sqrt{15}$',
      ],
    },
  },
  {
    id: 'q29',
    formulaLabel: 'সমবাহু ত্রিভুজে P ও 2P লব্ধি',
    sourceTag: 'RU C 13-14',
    prompt: 'কোনো সমবাহু ত্রিভুজের এক কৌণিক বিন্দুতে দুই বাহু বরাবর $P$ ও $2P$ মানের দুইটি বল ক্রিয়া করে। লব্ধির মান কত?',
    options: ['$7P$', '$\\sqrt{7}P$', '$3P$', '$\\frac{\\sqrt{3}}{2}P$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos 60^\\circ}$',
      whyThisValue: 'সমবাহু ত্রিভুজের অন্তর্গত কোণ $60^\\circ$, ফলে $R = \\sqrt{P^2+4P^2+2P^2} = \\sqrt{7}P$।',
      steps: [
        '$R = \\sqrt{P^2 + (2P)^2 + 2\\cdot P\\cdot 2P\\cdot\\frac{1}{2}}$',
        '$R = \\sqrt{7P^2} = \\sqrt{7}P$',
      ],
    },
  },
  {
    id: 'q32',
    formulaLabel: 'বৃহত্তম ও সমকোণে লব্ধি',
    sourceTag: 'RU C 11-12',
    prompt: 'কোনো বিন্দুতে ক্রিয়ারত দুইটি বলের বৃহত্তম লব্ধি $17\\text{ N}$ এবং অন্তর্গত কোণ এক সমকোণ হলে লব্ধি $13\\text{ N}$ হয়। বলদ্বয় কত?',
    options: ['$11\\text{ N},\\; 6\\text{ N}$', '$10\\text{ N},\\; 7\\text{ N}$', '$12\\text{ N},\\; 5\\text{ N}$', '$9\\text{ N},\\; 8\\text{ N}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P+Q=17,\\quad \\sqrt{P^2+Q^2}=13$',
      whyThisValue: 'পিথাগোরাস ত্রয়ী $(5, 12, 13)$ সরাসরি $5+12=17$ ও $5^2+12^2=13^2$ সিদ্ধ করে।',
      steps: [
        'অপশন থেকে $12+5=17$',
        '$\\sqrt{12^2+5^2} = \\sqrt{169} = 13\\text{ N}$',
      ],
    },
  },
  {
    id: 'q42',
    formulaLabel: 'সর্বোচ্চ–সর্বনিম্ন থেকে ৯০° লব্ধি',
    sourceTag: 'RU G 15-16',
    prompt: 'দুটি বলের লব্ধির সর্বোচ্চ মান $14\\text{ N}$ ও সর্বনিম্ন মান $2\\text{ N}$। বল দুটো পরস্পরের সাথে $90^\\circ$ কোণে ক্রিয়া করলে লব্ধি হবে—',
    options: ['$16\\text{ N}$', '$12\\text{ N}$', '$100\\text{ N}$', '$10\\text{ N}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P=\\frac{R_{\\max}+R_{\\min}}{2},\\; Q=\\frac{R_{\\max}-R_{\\min}}{2},\\; R_{90^\\circ}=\\sqrt{P^2+Q^2}$',
      whyThisValue: '$P=8\\text{ N}, Q=6\\text{ N}$ হওয়ায় $90^\\circ$ লব্ধি $\\sqrt{8^2+6^2}=10\\text{ N}$।',
      steps: [
        '$P = \\frac{14+2}{2} = 8\\text{ N},\\; Q = \\frac{14-2}{2} = 6\\text{ N}$',
        '$R = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ N}$',
      ],
    },
  },
];

const T2_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q45',
    formulaLabel: 'লম্ব লব্ধির অন্তর্গত কোণ',
    sourceTag: 'JU 25-26 A',
    prompt: 'কোনো বিন্দুতে ক্রিয়ারত $P$ ও $\\sqrt{2}P$ বলদ্বয়ের লব্ধি $R$। লব্ধিটি $P$ বলের উপর লম্ব হলে বলদ্বয়ের অন্তর্গত কোণ কত হবে?',
    options: ['$45^\\circ$', '$60^\\circ$', '$120^\\circ$', '$135^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P + Q\\cos\\alpha = 0 \\Rightarrow \\cos\\alpha = -\\frac{P}{Q}$',
      whyThisValue: '$\\cos\\alpha = -\\frac{1}{\\sqrt{2}}$ হওয়ায় অন্তর্গত কোণ $135^\\circ$।',
      steps: [
        '$P + \\sqrt{2}P\\cos\\alpha = 0$',
        '$\\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$',
      ],
    },
  },
  {
    id: 'q52',
    formulaLabel: 'P = Q = R কোণ শর্ত',
    sourceTag: 'JU 25-26 A; RU C 16-17',
    prompt: 'কোনো বিন্দুতে ক্রিয়াশীল $P$ এবং $Q$ বলের লব্ধি $R$। যদি $P = Q = R$ হয়, তবে $P$ ও $Q$ বলের মধ্যবর্তী কোণ কত?',
    options: ['$120^\\circ$', '$90^\\circ$', '$0^\\circ$', '$45^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$R^2 = P^2 + Q^2 + 2PQ\\cos\\alpha$',
      whyThisValue: 'সমান দুটি ভেক্টরের লব্ধি তাদের সমান হলে মধ্যবর্তী কোণ সর্বদা $120^\\circ$।',
      steps: [
        '$P^2 = P^2 + P^2 + 2P^2\\cos\\alpha$',
        '$\\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$',
      ],
    },
  },
  {
    id: 'q57',
    formulaLabel: 'তিন বলের ভারসাম্য কোণ',
    sourceTag: 'RU C 24-25',
    prompt: '$5\\text{ N}, 7\\text{ N}$ এবং $8\\text{ N}$ বলত্রয় একটি বস্তুর উপর ক্রিয়া করে ভারসাম্য সৃষ্টি করলে $8\\text{ N}$ এবং $5\\text{ N}$ বলদ্বয়ের মধ্যবর্তী কোণ হবে—',
    options: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$C^2 = A^2 + B^2 + 2AB\\cos\\theta$',
      whyThisValue: '$7^2 = 8^2 + 5^2 + 80\\cos\\theta$ থেকে $\\cos\\theta = -\\frac{1}{2} \\Rightarrow \\theta = 120^\\circ$।',
      steps: [
        '$49 = 64 + 25 + 2(8)(5)\\cos\\theta$',
        '$80\\cos\\theta = -40 \\Rightarrow \\cos\\theta = -\\frac{1}{2} \\Rightarrow \\theta = 120^\\circ$',
      ],
    },
  },
  {
    id: 'q65',
    formulaLabel: 'বল দ্বিগুণে লব্ধি দ্বিগুণ',
    sourceTag: 'DU A 20-21; RU C 15-16',
    prompt: '$3\\text{ N}$ ও $2\\text{ N}$ মানের দুইটি বলের লব্ধি $R$। প্রথম বলের মান দ্বিগুণ করলে লব্ধির মানও দ্বিগুণ হয়। বলদ্বয়ের মধ্যবর্তী কোণ কত?',
    options: ['$30^\\circ$', '$45^\\circ$', '$65^\\circ$', '$120^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$R^2=13+12\\cos\\alpha,\\; 4R^2=40+24\\cos\\alpha$',
      whyThisValue: 'দুটি সমীকরণ ভাগ করে সমাধান করলে $\\cos\\alpha = -\\frac{1}{2} \\Rightarrow 120^\\circ$ পাওয়া যায়।',
      steps: [
        '$4(13 + 12\\cos\\alpha) = 40 + 24\\cos\\alpha$',
        '$24\\cos\\alpha = -12 \\Rightarrow \\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$',
      ],
    },
  },
  {
    id: 'q72',
    formulaLabel: 'পিথাগোরাস ত্রয়ী মধ্যবর্তী কোণ',
    sourceTag: 'DU A 17-18; JU A 24-25',
    prompt: 'ভেক্টর $\\vec{A}, \\vec{B}$ ও $\\vec{C}$ এর মান যথাক্রমে $12, 5$ ও $13$ এবং $\\vec{A}+\\vec{B}=\\vec{C}$। $\\vec{A}$ ও $\\vec{B}$ এর মধ্যবর্তী কোণ কত?',
    options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$C^2 = A^2 + B^2 + 2AB\\cos\\alpha$',
      whyThisValue: '$12^2 + 5^2 = 169 = 13^2$ হওয়ায় $\\cos\\alpha = 0 \\Rightarrow \\alpha = \\frac{\\pi}{2}$।',
      steps: [
        '$13^2 = 12^2 + 5^2 + 2(12)(5)\\cos\\alpha$',
        '$169 = 169 + 120\\cos\\alpha \\Rightarrow \\alpha = \\frac{\\pi}{2}$',
      ],
    },
  },
  {
    id: 'q73',
    formulaLabel: 'P ও 2P লম্ব লব্ধি',
    sourceTag: 'RU C 20-21',
    prompt: '$P$ ও $2P$ মানের দুইটি বলের লব্ধি $R$, $P$ বলের ক্রিয়ারেখার সাথে লম্বভাবে ক্রিয়া করে। বলদ্বয়ের মধ্যবর্তী কোণ কত?',
    options: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$P + 2P\\cos\\alpha = 0$',
      whyThisValue: '$\\cos\\alpha = -\\frac{1}{2}$ হওয়ায় বলদ্বয়ের মধ্যবর্তী কোণ $120^\\circ$।',
      steps: [
        '$\\cos\\alpha = -\\frac{P}{2P} = -\\frac{1}{2}$',
        '$\\therefore \\alpha = 120^\\circ$',
      ],
    },
  },
  {
    id: 'q76',
    formulaLabel: 'P, P, √3P সাম্যাবস্থা',
    sourceTag: 'RU C 19-20',
    prompt: 'তিনটি বল $P, P, \\sqrt{3}P$ সাম্যাবস্থায় থাকলে প্রথম দুইটি বলের মধ্যবর্তী কোণ কত?',
    options: ['$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$150^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$(\\sqrt{3}P)^2 = P^2 + P^2 + 2P^2\\cos\\alpha$',
      whyThisValue: 'সমান দুটি বলের লব্ধি $\\sqrt{3}P$ হলে তাদের মধ্যবর্তী কোণ $60^\\circ$ হয়।',
      steps: [
        '$3P^2 = 2P^2 + 2P^2\\cos\\alpha$',
        '$\\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$',
      ],
    },
  },
  {
    id: 'q77',
    formulaLabel: 'লব্ধির বর্গ = ৩ × গুণফল',
    sourceTag: 'JU A 21-22',
    prompt: 'সমমানের দুইটি বলের লব্ধির বর্গ বলদ্বয়ের গুণফলের $3$ গুণ। এদের মধ্যবর্তী কোণ কত?',
    options: ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R^2 = 3P^2 = 2P^2(1 + \\cos\\alpha)$',
      whyThisValue: '$2\\cos\\alpha = 1 \\Rightarrow \\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$।',
      steps: [
        '$3P^2 = P^2 + P^2 + 2P^2\\cos\\alpha$',
        '$\\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$',
      ],
    },
  },
  {
    id: 'q82',
    formulaLabel: 'সর্বনিম্ন লব্ধির কোণ',
    sourceTag: 'RU C 14-15',
    prompt: '$7$ ও $5$ মানের দুটি সদিক রাশির যোগফলের মান $2$ হলে তাদের অন্তর্বর্তী কোণের মান কত?',
    options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$', '$\\pi$', '$2\\pi$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R_{\\min} = |P - Q| \\iff \\theta = 180^\\circ = \\pi$',
      whyThisValue: '$7 - 5 = 2$, যা সর্বনিম্ন লব্ধি; তাই মধ্যবর্তী কোণ $\\pi$।',
      steps: [
        '$R = 2 = 7 - 5 = R_{\\min}$',
        '$\\cos\\theta = -1 \\Rightarrow \\theta = \\pi$',
      ],
    },
  },
  {
    id: 'q86',
    formulaLabel: '1, 1, √2 সাম্যাবস্থা',
    sourceTag: 'RU H 12-13',
    prompt: '$S, T, U$ বল তিনটি $O$ বিন্দুতে সাম্যাবস্থায় রয়েছে। তাদের মান যথাক্রমে $1, 1$ ও $\\sqrt{2}$ হলে $T$ ও $U$ এর অন্তর্ভুক্ত কোণ কত?',
    options: ['$135^\\circ$', '$90^\\circ$', '$150^\\circ$', '$60^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$S^2 = T^2 + U^2 + 2TU\\cos\\alpha$',
      whyThisValue: '$1 = 1 + 2 + 2\\sqrt{2}\\cos\\alpha$ থেকে $\\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow 135^\\circ$।',
      steps: [
        '$1^2 = 1^2 + (\\sqrt{2})^2 + 2(1)(\\sqrt{2})\\cos\\alpha$',
        '$2\\sqrt{2}\\cos\\alpha = -2 \\Rightarrow \\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$',
      ],
    },
  },
];

const T3_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q91',
    formulaLabel: 'ভেক্টর ও একক ভেক্টরের ডট গুণন',
    sourceTag: 'JnU A 25-26',
    prompt: 'একটি ভেক্টর $\\vec{r} = 5\\hat{i} + 2\\hat{j} + 3\\hat{k}$ এবং এর একক ভেক্টর $\\hat{r}$ এর স্কেলার গুণফল হবে—',
    options: ['$\\sqrt{10}$', '$\\frac{1}{\\sqrt{10}}$', '$\\sqrt{38}$', '$\\frac{1}{\\sqrt{38}}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|\\cdot 1\\cdot\\cos 0^\\circ = |\\vec{r}|$',
      whyThisValue: 'নিজের একক ভেক্টরের সাথে ডট গুণফল ভেক্টরটির মানের সমান: $\\sqrt{25+4+9}=\\sqrt{38}$।',
      steps: [
        '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|$',
        '$|\\vec{r}| = \\sqrt{5^2 + 2^2 + 3^2} = \\sqrt{38}$',
      ],
    },
  },
  {
    id: 'q106',
    formulaLabel: 'লম্ব শর্ত থেকে m নির্ণয়',
    sourceTag: 'JnU A 17-18',
    prompt: '$m$-এর মান কত হলে $\\vec{A} = 2\\hat{i} + m\\hat{j} - 5\\hat{k}$ এবং $\\vec{B} = 3\\hat{i} + 3\\hat{j} - 3\\hat{k}$ পরস্পরের উপর লম্ব হবে?',
    options: ['$3$', '$-7$', '$5$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot\\vec{B} = 0$',
      whyThisValue: '$6 + 3m + 15 = 0$ সমাধান করলে $m = -7$ হয়।',
      steps: [
        '$(2)(3) + (m)(3) + (-5)(-3) = 0$',
        '$21 + 3m = 0 \\Rightarrow m = -7$',
      ],
    },
  },
  {
    id: 'q113',
    formulaLabel: 'অনুপস্থিত k সহগে লম্ব শর্ত',
    sourceTag: 'CU A 21-22',
    prompt: '$m$-এর মান কত হলে $\\vec{P} = 4\\hat{i} + m\\hat{j}$ এবং $\\vec{Q} = 8\\hat{i} - 4\\hat{j} + 9\\hat{k}$ পরস্পর লম্ব হবে?',
    options: ['$32$', '$8$', '$2$', '$4$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P_xQ_x + P_yQ_y + P_zQ_z = 0$',
      whyThisValue: '$\\vec{P}$-এ $\\hat{k}$ উপাংশ $0$, তাই $32 - 4m + 0 = 0 \\Rightarrow m = 8$।',
      steps: [
        '$(4)(8) + (m)(-4) + (0)(9) = 0$',
        '$4m = 32 \\Rightarrow m = 8$',
      ],
    },
  },
  {
    id: 'q118',
    formulaLabel: 'সরাসরি স্কেলার গুণফল',
    sourceTag: 'JU A 24-25',
    prompt: '$\\vec{A} = 2\\hat{i} + \\hat{j} - \\hat{k}$ এবং $\\vec{B} = 3\\hat{j} - 5\\hat{k}$ ভেক্টরদ্বয়ের স্কেলার গুণফল কত?',
    options: ['$7$', '$3$', '$5$', '$8$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot\\vec{B} = A_xB_x + A_yB_y + A_zB_z$',
      whyThisValue: '$\\vec{B}$-এ $\\hat{i}$ সহগ $0$, ফলে $0 + 3 + 5 = 8$।',
      steps: [
        '$(2)(0) + (1)(3) + (-1)(-5)$',
        '$= 0 + 3 + 5 = 8$',
      ],
    },
  },
  {
    id: 'q120',
    formulaLabel: 'স্কেলার গুণন (অনুপস্থিত i)',
    sourceTag: 'CU A 20-21',
    prompt: 'যদি $\\vec{P} = 2\\hat{i} + \\hat{j} - 3\\hat{k}$ এবং $\\vec{Q} = 4\\hat{j} - \\hat{k}$ হয়, তবে তাদের স্কেলার গুণফল কত?',
    options: ['$7$', '$3$', '$9$', '$11$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{P}\\cdot\\vec{Q} = P_xQ_x + P_yQ_y + P_zQ_z$',
      whyThisValue: '$\\hat{i}$ গুণফল $0$; অবশিষ্ট $1\\times 4 + (-3)(-1) = 7$।',
      steps: [
        '$(2)(0) + (1)(4) + (-3)(-1)$',
        '$= 4 + 3 = 7$',
      ],
    },
  },
  {
    id: 'q125',
    formulaLabel: 'দুই ভেক্টরের মধ্যবর্তী কোণ',
    sourceTag: 'DU A 19-20',
    prompt: 'দুইটি ভেক্টর $\\vec{A} = 3\\hat{i} - 3\\hat{j}$ এবং $\\vec{B} = 5\\hat{i} + 5\\hat{k}$ এর মধ্যবর্তী কোণ কত?',
    options: ['$60^\\circ$', '$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}||\\vec{B}|}$',
      whyThisValue: '$\\cos\\theta = \\frac{15}{3\\sqrt{2}\\cdot 5\\sqrt{2}} = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$।',
      steps: [
        '$\\vec{A}\\cdot\\vec{B} = 15,\\; |\\vec{A}| = 3\\sqrt{2},\\; |\\vec{B}| = 5\\sqrt{2}$',
        '$\\cos\\theta = \\frac{15}{30} = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$',
      ],
    },
  },
  {
    id: 'q127',
    formulaLabel: 'লম্ব শর্ত থেকে α নির্ণয়',
    sourceTag: 'RU C 22-23',
    prompt: 'যদি $\\vec{A} = 2\\hat{i} + \\alpha\\hat{j} + \\hat{k}$ এবং $\\vec{B} = 2\\hat{i} + \\hat{j} + 2\\hat{k}$ পরস্পর লম্ব হয়, তবে $\\alpha$-এর মান কত?',
    options: ['$-4$', '$6$', '$-6$', '$-2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot\\vec{B} = 0$',
      whyThisValue: '$4 + \\alpha + 2 = 0$ থেকে $\\alpha = -6$ পাওয়া যায়।',
      steps: [
        '$(2)(2) + (\\alpha)(1) + (1)(2) = 0$',
        '$6 + \\alpha = 0 \\Rightarrow \\alpha = -6$',
      ],
    },
  },
  {
    id: 'q134',
    formulaLabel: 'ত্রিমাত্রিক ভেক্টরের মধ্যবর্তী কোণ',
    sourceTag: 'DU A 17-18',
    prompt: 'ভেক্টর $\\vec{u} = 2\\hat{i} + \\hat{j} - 3\\hat{k}$ ও $\\vec{v} = 3\\hat{i} - 2\\hat{j} - \\hat{k}$ এর অন্তর্ভুক্ত কোণ—',
    options: ['$60^\\circ$', '$45^\\circ$', '$30^\\circ$', '$120^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\cos\\theta = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$',
      whyThisValue: 'ডট গুণফল $7$ এবং উভয়ের মান $\\sqrt{14}$ হওয়ায় $\\cos\\theta = \\frac{7}{14} = \\frac{1}{2}$।',
      steps: [
        '$\\vec{u}\\cdot\\vec{v} = 6 - 2 + 3 = 7$',
        '$|\\vec{u}| = |\\vec{v}| = \\sqrt{14} \\Rightarrow \\cos\\theta = \\frac{7}{14} = \\frac{1}{2} \\Rightarrow 60^\\circ$',
      ],
    },
  },
  {
    id: 'q136',
    formulaLabel: 'দ্বিঘাত লম্ব শর্ত',
    sourceTag: 'CU A 15-16',
    prompt: '$a$-এর মান কত হলে $a\\hat{i} - 2\\hat{j} + \\hat{k}$ ও $2a\\hat{i} - a\\hat{j} - 4\\hat{k}$ ভেক্টর দুটি পরস্পর লম্ব হবে?',
    options: ['$2, 1$', '$-2, -1$', '$-2, 1$', '$2, -1$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot\\vec{B} = 0$',
      whyThisValue: '$2a^2 + 2a - 4 = 0$ সমাধান করলে $a = -2, 1$ পাওয়া যায়।',
      steps: [
        '$2a^2 + 2a - 4 = 0 \\Rightarrow a^2 + a - 2 = 0$',
        '$(a + 2)(a - 1) = 0 \\Rightarrow a = -2, 1$',
      ],
    },
  },
  {
    id: 'q149',
    formulaLabel: 'লম্ব শর্ত (JU)',
    sourceTag: 'JU A 20-21',
    prompt: '$m$-এর মান কত হলে $\\vec{A} = 3\\hat{i} + 2\\hat{j} + 6\\hat{k}$ ও $\\vec{B} = m\\hat{i} + 3\\hat{j} - 7\\hat{k}$ পরস্পর লম্ব হবে?',
    options: ['$18$', '$12$', '$20$', '$24$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot\\vec{B} = 0$',
      whyThisValue: '$3m + 6 - 42 = 0$ থেকে $3m = 36 \\Rightarrow m = 12$।',
      steps: [
        '$3m + (2)(3) + (6)(-7) = 0$',
        '$3m = 36 \\Rightarrow m = 12$',
      ],
    },
  },
  {
    id: 'q170',
    formulaLabel: 'বল ও সরণের ডট গুণন (কাজ)',
    sourceTag: 'JU A 15-16',
    prompt: 'একটি বস্তু সরলপথে $(3, 0, 0)$ থেকে $(3, 3, 0)$ বিন্দুতে গেল। ক্রিয়াশীল বল $\\vec{F} = 4\\hat{i} - 3\\hat{j} + \\hat{k}$ হলে কৃতকাজ হবে—',
    options: ['$-9\\text{ J}$', '$-10\\text{ J}$', '$0\\text{ J}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$W = \\vec{F}\\cdot\\vec{s},\\quad \\vec{s} = \\vec{r}_2 - \\vec{r}_1$',
      whyThisValue: 'সরণ $\\vec{s} = 3\\hat{j}$, ফলে $W = (-3)(3) = -9\\text{ J}$।',
      steps: [
        '$\\vec{s} = (3-3)\\hat{i} + (3-0)\\hat{j} + (0-0)\\hat{k} = 3\\hat{j}$',
        '$W = (4\\hat{i}-3\\hat{j}+\\hat{k})\\cdot(3\\hat{j}) = -9\\text{ J}$',
      ],
    },
  },
];

const T4_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q58',
    formulaLabel: 'ডট ও ক্রস মান সমান',
    sourceTag: 'JnU A 16-17',
    prompt: '$|\\vec{A}\\cdot\\vec{B}| = |\\vec{A}\\times\\vec{B}|$ হলে $\\vec{A}$ ও $\\vec{B}$ এর মধ্যকার কোণ কত?',
    options: ['$\\pi$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$', '$2\\pi$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\tan\\theta = \\frac{|\\vec{A}\\times\\vec{B}|}{\\vec{A}\\cdot\\vec{B}} = 1$',
      whyThisValue: '$\\tan\\theta = 1$ হওয়ায় $\\theta = 45^\\circ = \\frac{\\pi}{4}$।',
      steps: [
        '$AB\\sin\\theta = AB\\cos\\theta$',
        '$\\tan\\theta = 1 \\Rightarrow \\theta = \\frac{\\pi}{4}$',
      ],
    },
  },
  {
    id: 'q87',
    formulaLabel: 'ডট ও ক্রস থেকে কোণ',
    sourceTag: 'JU A 24-25; JU A 12-13',
    prompt: 'দুইটি ভেক্টর রাশির ডট গুণফল $6$ এবং ক্রস গুণফলের মান $2\\sqrt{3}$ হলে ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?',
    options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$30^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\tan\\theta = \\frac{|\\vec{A}\\times\\vec{B}|}{\\vec{A}\\cdot\\vec{B}}$',
      whyThisValue: '$\\tan\\theta = \\frac{2\\sqrt{3}}{6} = \\frac{1}{\\sqrt{3}}$ হওয়ায় $\\theta = 30^\\circ$।',
      steps: [
        '$\\tan\\theta = \\frac{2\\sqrt{3}}{6} = \\frac{1}{\\sqrt{3}}$',
        '$\\therefore \\theta = 30^\\circ$',
      ],
    },
  },
  {
    id: 'q94',
    formulaLabel: 'সমান্তরাল শর্ত (CU)',
    sourceTag: 'CU A 25-26',
    prompt: '$\\vec{A} = \\hat{i} - 3\\hat{j} + 5\\hat{k}$ এবং $\\vec{B} = m\\hat{i} + 6\\hat{j} - 10\\hat{k}$। $m$-এর মান কত হলে ভেক্টরদ্বয় পরস্পর সমান্তরাল হবে?',
    options: ['$2$', '$-2$', '$-3$', '$1$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{A_x}{B_x} = \\frac{A_y}{B_y} = \\frac{A_z}{B_z}$',
      whyThisValue: 'সহগের অনুপাত $-\\frac{1}{2}$ হওয়ায় $\\frac{1}{m} = -\\frac{1}{2} \\Rightarrow m = -2$।',
      steps: [
        '$\\frac{1}{m} = \\frac{-3}{6} = \\frac{5}{-10} = -\\frac{1}{2}$',
        '$\\therefore m = -2$',
      ],
    },
  },
  {
    id: 'q97',
    formulaLabel: 'একক ভেক্টর ট্রিপল ক্রস',
    sourceTag: 'JnU A 24-25',
    prompt: '$\\hat{i} \\times (\\hat{i} \\times \\hat{j}) =$ কত?',
    options: ['$0$', '$\\hat{j}$', '$-\\hat{j}$', '$\\hat{k}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\hat{i}\\times\\hat{j}=\\hat{k},\\quad \\hat{i}\\times\\hat{k}=-\\hat{j}$',
      whyThisValue: 'প্রথমে $\\hat{i}\\times\\hat{j}=\\hat{k}$, এরপর $\\hat{i}\\times\\hat{k}=-\\hat{j}$।',
      steps: [
        '$\\hat{i}\\times\\hat{j} = \\hat{k}$',
        '$\\hat{i}\\times\\hat{k} = -\\hat{j}$',
      ],
    },
  },
  {
    id: 'q105',
    formulaLabel: 'অভিলম্ব ভেক্টর (Cross Product)',
    sourceTag: 'GST A 23-24',
    prompt: '$\\vec{A} = 3\\hat{i} + \\hat{j} + 2\\hat{k}$ এবং $\\vec{B} = 2\\hat{i} - 2\\hat{j} + 4\\hat{k}$। উভয় ভেক্টরের উপর অভিলম্ব ভেক্টর হলো—',
    options: [
      '$-8\\hat{i} - 8\\hat{j} + 8\\hat{k}$',
      '$8\\hat{i} - 8\\hat{j} - 8\\hat{k}$',
      '$8\\hat{i} - 8\\hat{j} + 8\\hat{k}$',
      '$8\\hat{i} + 8\\hat{j} + 8\\hat{k}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{A}\\times\\vec{B} = (A_yB_z-A_zB_y)\\hat{i} - (A_xB_z-A_zB_x)\\hat{j} + (A_xB_y-A_yB_x)\\hat{k}$',
      whyThisValue: 'নির্ণায়ক বিস্তার করলে $8\\hat{i}-8\\hat{j}-8\\hat{k}$ পাওয়া যায়।',
      steps: [
        '$\\hat{i}(4-(-4)) - \\hat{j}(12-4) + \\hat{k}(-6-2)$',
        '$= 8\\hat{i} - 8\\hat{j} - 8\\hat{k}$',
      ],
    },
  },
  {
    id: 'q111',
    formulaLabel: 'একক ভেক্টর ক্রস চক্র',
    sourceTag: 'CU A 22-23',
    prompt: 'নিচের কোনটি সঠিক?',
    options: [
      '$\\hat{i}\\times\\hat{k} = \\hat{j}$',
      '$\\hat{i}\\times\\hat{k} = 1$',
      '$\\hat{i}\\times\\hat{k} = 0$',
      '$\\hat{i}\\times\\hat{k} = -\\hat{j}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\hat{k}\\times\\hat{i} = \\hat{j} \\Rightarrow \\hat{i}\\times\\hat{k} = -\\hat{j}$',
      whyThisValue: 'চক্রীয় ক্রমের বিপরীত দিকে গুণ করলে ঋণাত্মক চিহ্ন আসে।',
      steps: [
        'ঘড়ির কাঁটার ক্রম: $\\hat{i}\\to\\hat{j}\\to\\hat{k}\\to\\hat{i}$',
        'বিপরীত ক্রমে $\\hat{i}\\times\\hat{k} = -\\hat{j}$',
      ],
    },
  },
  {
    id: 'q112',
    formulaLabel: 'সমান্তরাল শর্ত (JU)',
    sourceTag: 'JU A 24-25',
    prompt: 'দুইটি সমান্তরাল ভেক্টর $\\vec{A} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ এবং $\\vec{B} = 12\\hat{i} - m\\hat{j} + 16\\hat{k}$ হলে, $m = ?$',
    options: ['$4$', '$-4$', '$8$', '$-8$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{3}{12} = \\frac{-2}{-m} = \\frac{4}{16}$',
      whyThisValue: 'দ্বিতীয় ভেক্টর প্রথমটির $4$ গুণ, তাই $m = 2\\times 4 = 8$।',
      steps: [
        '$\\frac{3}{12} = \\frac{2}{m} \\Rightarrow \\frac{1}{4} = \\frac{2}{m}$',
        '$\\therefore m = 8$',
      ],
    },
  },
  {
    id: 'q123',
    formulaLabel: 'ক্রস গুণফলের মান',
    sourceTag: 'JU A 24-25',
    prompt: 'দুইটি ভেক্টর $\\vec{A}$ ও $\\vec{B}$ এর মান যথাক্রমে $5$ ও $6$ একক এবং $60^\\circ$ কোণে ক্রিয়াশীল। $|\\vec{A}\\times\\vec{B}|$ এর মান কত?',
    options: ['$15\\sqrt{2}$', '$10\\sqrt{3}$', '$15\\sqrt{3}$', '$10\\sqrt{2}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$',
      whyThisValue: '$5\\times 6\\times\\sin 60^\\circ = 30\\times\\frac{\\sqrt{3}}{2} = 15\\sqrt{3}$।',
      steps: [
        '$|\\vec{A}\\times\\vec{B}| = 5 \\times 6 \\times \\frac{\\sqrt{3}}{2}$',
        '$= 15\\sqrt{3}$',
      ],
    },
  },
  {
    id: 'q126',
    formulaLabel: 'লব্ধির সমান্তরাল একক ভেক্টর',
    sourceTag: 'RU C 22-23',
    prompt: '$\\vec{F}_1 = 2\\hat{i}+4\\hat{j}-5\\hat{k}$ এবং $\\vec{F}_2 = \\hat{i}+2\\hat{j}+3\\hat{k}$ এর লব্ধি ভেক্টরের সমান্তরাল একক ভেক্টর কোনটি?',
    options: [
      '$\\frac{2}{7}\\hat{i}+\\frac{4}{7}\\hat{j}+\\frac{5}{7}\\hat{k}$',
      '$\\frac{1}{7}\\hat{i}+\\frac{2}{7}\\hat{j}+\\frac{3}{7}\\hat{k}$',
      '$\\frac{3}{7}\\hat{i}+\\frac{6}{7}\\hat{j}-\\frac{2}{7}\\hat{k}$',
      '$\\frac{3}{5}\\hat{i}+\\frac{6}{5}\\hat{j}+\\frac{2}{5}\\hat{k}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\hat{F}_R = \\frac{\\vec{F}_1 + \\vec{F}_2}{|\\vec{F}_1 + \\vec{F}_2|}$',
      whyThisValue: 'লব্ধি $3\\hat{i}+6\\hat{j}-2\\hat{k}$ এবং এর মান $\\sqrt{9+36+4}=7$।',
      steps: [
        '$\\vec{F}_R = 3\\hat{i} + 6\\hat{j} - 2\\hat{k}$',
        '$|\\vec{F}_R| = \\sqrt{3^2+6^2+(-2)^2} = 7 \\Rightarrow \\hat{F}_R = \\frac{3}{7}\\hat{i}+\\frac{6}{7}\\hat{j}-\\frac{2}{7}\\hat{k}$',
      ],
    },
  },
  {
    id: 'q168',
    formulaLabel: 'দ্বিমাত্রিক ক্রস গুণফলের মান',
    sourceTag: 'JU A 16-17',
    prompt: '$\\vec{A} = 8\\hat{i} - 4\\hat{j}$ এবং $\\vec{B} = \\hat{j} - 4\\hat{i}$ হলে $|\\vec{A}\\times\\vec{B}| = ?$',
    options: ['$16$', '$14$', '$10$', '$8$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$|\\vec{A}\\times\\vec{B}| = |A_xB_y - A_yB_x|$',
      whyThisValue: '$\\vec{B}=-4\\hat{i}+\\hat{j}$ সাজিয়ে বসাই: $|(8)(1)-(-4)(-4)| = |8-16| = 8$।',
      steps: [
        '$\\vec{B} = -4\\hat{i} + \\hat{j}$',
        '$|\\vec{A}\\times\\vec{B}| = |8\\times 1 - (-4)(-4)| = |-8| = 8$',
      ],
    },
  },
];

const T5_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q202',
    formulaLabel: 'যোগফল ও বিয়োগফল লম্ব',
    sourceTag: 'DU A 23-24',
    prompt: 'দুটি ভেক্টর $\\vec{A}$ এবং $\\vec{B}$-এর যোগফল তাদের পার্থক্যের ওপর লম্ব। নিচের কোন বিবৃতিটি অবশ্যই সত্য?',
    options: ['$|\\vec{A}| = |\\vec{B}|$', '$\\vec{A}\\cdot\\vec{B} = 0$', '$\\vec{A}\\times\\vec{B} = 0$', '$\\vec{A} = -2\\vec{B}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$(\\vec{A}+\\vec{B})\\cdot(\\vec{A}-\\vec{B}) = A^2 - B^2 = 0$',
      whyThisValue: '$A^2 = B^2$ হওয়ায় অবশ্যই $|\\vec{A}| = |\\vec{B}|$ হবে।',
      steps: [
        '$(\\vec{A}+\\vec{B})\\cdot(\\vec{A}-\\vec{B}) = 0$',
        '$A^2 - B^2 = 0 \\Rightarrow |\\vec{A}| = |\\vec{B}|$',
      ],
    },
  },
  {
    id: 'q204',
    formulaLabel: 'লম্ব অভিক্ষেপ (RU)',
    sourceTag: 'RU C 23-24',
    prompt: '$\\vec{A} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$ এবং $\\vec{B} = 3\\hat{i} + 2\\hat{j} - \\hat{k}$ হলে $\\vec{A}$ এর ওপর $\\vec{B}$ এর অভিক্ষেপ কত?',
    options: ['$\\frac{3}{5}$', '$\\frac{5}{3}$', '$\\frac{2}{3}$', '$\\frac{3}{2}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{অভিক্ষেপ} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$',
      whyThisValue: 'ডট গুণফল $5$ এবং $|\\vec{A}| = 3$ হওয়ায় অভিক্ষেপ $\\frac{5}{3}$।',
      steps: [
        '$\\vec{A}\\cdot\\vec{B} = 3 + 4 - 2 = 5$',
        '$|\\vec{A}| = \\sqrt{1+4+4} = 3 \\Rightarrow \\frac{5}{3}$',
      ],
    },
  },
  {
    id: 'q206',
    formulaLabel: 'XY সমতলে দৈর্ঘ্য',
    sourceTag: 'GST A 21-22',
    prompt: '$XY$ সমতলে $6\\hat{i} + 8\\hat{j} - 5\\hat{k}$ ভেক্টরটির দৈর্ঘ্য কত একক?',
    options: ['$6$', '$10$', '$8$', '$5\\sqrt{5}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$A_{xy} = \\sqrt{A_x^2 + A_y^2}$',
      whyThisValue: '$XY$ সমতলে $z$-উপাংশ বাদ দিয়ে $\\sqrt{6^2+8^2} = 10$ একক।',
      steps: [
        '$XY$ তলের উপাংশ $= 6\\hat{i} + 8\\hat{j}$',
        'দৈর্ঘ্য $= \\sqrt{6^2 + 8^2} = 10$ একক',
      ],
    },
  },
  {
    id: 'q209',
    formulaLabel: 'ভেক্টর উপাংশ নির্ণয়',
    sourceTag: 'DU A 19-20',
    prompt: '$\\vec{b} = 6\\hat{i} + 7\\hat{j} - 6\\hat{k}$ ভেক্টর বরাবর $\\vec{a} = 2\\hat{i} - 2\\hat{j} + \\hat{k}$ ভেক্টরের উপাংশ হলো—',
    options: ['$\\frac{8}{121}\\vec{b}$', '$-\\frac{8}{121}\\vec{b}$', '$\\frac{8}{121}\\vec{a}$', '$-\\frac{8}{121}\\vec{a}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{ভেক্টর উপাংশ} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$',
      whyThisValue: '$\\vec{a}\\cdot\\vec{b} = -8$ ও $|\\vec{b}|^2 = 121$ হওয়ায় উপাংশ $-\\frac{8}{121}\\vec{b}$।',
      steps: [
        '$\\vec{a}\\cdot\\vec{b} = 12 - 14 - 6 = -8$',
        '$|\\vec{b}|^2 = 36 + 49 + 36 = 121 \\Rightarrow -\\frac{8}{121}\\vec{b}$',
      ],
    },
  },
  {
    id: 'q210',
    formulaLabel: 'লম্ব অভিক্ষেপ (CU)',
    sourceTag: 'CU A 19-20',
    prompt: '$\\vec{A} = -\\hat{i} + 7\\hat{j} + 2\\hat{k}$ এর উপর $\\vec{B} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$ এর অভিক্ষেপ কত?',
    options: ['$\\frac{2}{3}$', '$\\cos\\frac{\\pi}{4}$', '$\\frac{4}{5}$', '$-\\frac{5}{3\\sqrt{6}}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$B\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$',
      whyThisValue: '$\\vec{A}\\cdot\\vec{B} = -5$ ও $|\\vec{A}| = \\sqrt{54} = 3\\sqrt{6}$।',
      steps: [
        '$\\vec{A}\\cdot\\vec{B} = -2 - 7 + 4 = -5$',
        '$|\\vec{A}| = \\sqrt{1+49+4} = 3\\sqrt{6} \\Rightarrow -\\frac{5}{3\\sqrt{6}}$',
      ],
    },
  },
  {
    id: 'q213',
    formulaLabel: 'লম্ব অভিক্ষেপ (DU)',
    sourceTag: 'DU A 16-17',
    prompt: '$\\vec{P} = 5\\hat{i} - 3\\hat{j} + 2\\hat{k}$ ভেক্টরের উপর $\\vec{Q} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ ভেক্টরের অভিক্ষেপ—',
    options: ['$\\frac{5}{\\sqrt{38}}$', '$\\frac{3}{\\sqrt{38}}$', '$\\frac{2}{\\sqrt{38}}$', '$\\frac{1}{\\sqrt{38}}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{P}|}$',
      whyThisValue: '$\\vec{P}\\cdot\\vec{Q} = 3$ এবং $|\\vec{P}| = \\sqrt{38}$।',
      steps: [
        '$\\vec{P}\\cdot\\vec{Q} = 10 - 3 - 4 = 3$',
        '$|\\vec{P}| = \\sqrt{25+9+4} = \\sqrt{38} \\Rightarrow \\frac{3}{\\sqrt{38}}$',
      ],
    },
  },
  {
    id: 'q214',
    formulaLabel: 'লগি ও নৌকার গতি',
    sourceTag: 'RU C 16-17; RU H 17-18',
    prompt: 'লগি দিয়ে নদীর তলদেশে ধাক্কা দিয়ে যখন নৌকা চালানো হয়, তখন কোন বলের কারণে নৌকা এগিয়ে চলে?',
    options: [
      'প্রযুক্ত বলের উল্লম্ব উপাংশ',
      'প্রযুক্ত বলের আনুভূমিক উপাংশ',
      'প্রতিক্রিয়া বলের উল্লম্ব উপাংশ',
      'প্রতিক্রিয়া বলের আনুভূমিক উপাংশ',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'নিউটনের ৩য় সূত্র + উপাংশ বিভাজন ($R\\cos\\theta$)',
      whyThisValue: 'নদীর তলদেশের প্রতিক্রিয়া বলের আনুভূমিক উপাংশ নৌকাকে সামনে এগিয়ে নেয়।',
      steps: [
        'লগি দিয়ে পেছনে তির্যক ধাক্কা দিলে তলদেশ বিপরীত প্রতিক্রিয়া বল দেয়।',
        'এই প্রতিক্রিয়া বলের আনুভূমিক উপাংশ নৌকাকে সামনে চালায়।',
      ],
    },
  },
  {
    id: 'q215',
    formulaLabel: 'উপাংশের সাংখ্যিক মান',
    sourceTag: 'RU C 14-15',
    prompt: '$\\vec{a} = 2\\hat{i} + \\hat{j} - 2\\hat{k}$ ভেক্টর বরাবর $\\vec{b} = 5\\hat{i} - 3\\hat{j} + 2\\hat{k}$ ভেক্টরের উপাংশের সাংখ্যিক মান কত?',
    options: ['$2$', '$3$', '$1$', '$0$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|}$',
      whyThisValue: '$\\vec{a}\\cdot\\vec{b} = 3$ এবং $|\\vec{a}| = 3$ হওয়ায় মান $1$।',
      steps: [
        '$\\vec{a}\\cdot\\vec{b} = 10 - 3 - 4 = 3$',
        '$|\\vec{a}| = \\sqrt{4+1+4} = 3 \\Rightarrow \\frac{3}{3} = 1$',
      ],
    },
  },
  {
    id: 'q217',
    formulaLabel: 'লনরোলার টানা ও ঠেলার ওজন পার্থক্য',
    sourceTag: 'JU A 15-16',
    prompt: 'একটি লনরোলার টানা ও ঠেলার জন্য অনুভূমিকের সাথে $30^\\circ$ কোণে $20\\text{ N}$ বল প্রয়োগ করা হলো। টানার সময় ওজন ঠেলা অপেক্ষা কত কম হবে?',
    options: ['$20\\text{ N}$', '$10\\text{ N}$', '$15\\text{ N}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta W = (mg+F\\sin\\theta) - (mg-F\\sin\\theta) = 2F\\sin\\theta$',
      whyThisValue: '$2\\times 20\\times\\sin 30^\\circ = 20\\text{ N}$।',
      steps: [
        '$\\Delta W = 2 \\times 20 \\times \\frac{1}{2}$',
        '$= 20\\text{ N}$',
      ],
    },
  },
  {
    id: 'q224',
    formulaLabel: 'লম্ব উপাংশ বিভাজন',
    sourceTag: 'RU F 12-13',
    prompt: '$10$ একক মানের একটি ভেক্টরকে দুটি লম্ব উপাংশে বিভক্ত করায় একটির মান $8$ একক পাওয়া গেল। অপরটির মান কত?',
    options: ['$4$ একক', '$5$ একক', '$6$ একক', '$7$ একক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$A^2 = A_x^2 + A_y^2$',
      whyThisValue: '$(6, 8, 10)$ পিথাগোরাস ত্রয়ী থেকে অপর উপাংশ $6$ একক।',
      steps: [
        '$A_y = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6$ একক',
      ],
    },
  },
];

const T6_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q99',
    formulaLabel: 'সমকোণী ত্রিভুজ শর্ত',
    sourceTag: 'GST A 24-25',
    prompt: '$m$-এর মান কত হলে $\\vec{A}=m\\hat{i}-2\\hat{j}+\\hat{k},\\; \\vec{B}=\\hat{i}-3\\hat{j}+5\\hat{k}$ এবং $\\vec{C}=2\\hat{i}+\\hat{j}-4\\hat{k}$ একটি সমকোণী ত্রিভুজ তৈরি করবে?',
    options: ['$2$', '$3$', '$4$', '$5$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$|\\vec{A}|^2 + |\\vec{C}|^2 = |\\vec{B}|^2$',
      whyThisValue: '$|\\vec{B}|^2=35,\\; |\\vec{C}|^2=21$ হওয়ায় $m^2+5+21=35 \\Rightarrow m=3$।',
      steps: [
        '$|\\vec{A}|^2 = m^2+5,\\; |\\vec{B}|^2 = 35,\\; |\\vec{C}|^2 = 21$',
        '$m^2 + 26 = 35 \\Rightarrow m^2 = 9 \\Rightarrow m = 3$',
      ],
    },
  },
  {
    id: 'q175',
    formulaLabel: 'বর্গের ক্ষেত্রফল ও ক্রস গুণন',
    sourceTag: 'JU A 14-15',
    prompt: 'দুইটি ভেক্টর $\\overrightarrow{AB}$ ও $\\overrightarrow{AC}$-কে সন্নিহিত বাহু ধরে অঙ্কিত বর্গের ক্ষেত্রফল $16$ বর্গ একক। এদের ক্রস গুণফলের মান কত?',
    options: ['$16$ একক', '$15$ একক', '$12$ একক', '$10$ একক'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = \\text{সামান্তরিক/বর্গের ক্ষেত্রফল}$',
      whyThisValue: 'সন্নিহিত বাহু হলে ক্রস গুণফলের মানই ক্ষেত্রফলের সমান ($16$)।',
      steps: [
        'বর্গ একটি বিশেষ সামান্তরিক।',
        '$|\\overrightarrow{AB}\\times\\overrightarrow{AC}| = 16$ একক',
      ],
    },
  },
  {
    id: 'q233',
    formulaLabel: 'ত্রিভুজের ক্ষেত্রফল',
    sourceTag: 'CU A 19-20',
    prompt: '$\\vec{A} = 4\\hat{i} + 4\\hat{j} + 4\\hat{k}$ ও $\\vec{B} = 3\\hat{i} + 2\\hat{j} + 2\\hat{k}$ একটি ত্রিভুজের সন্নিহিত বাহু হলে ত্রিভুজটির ক্ষেত্রফল কত?',
    options: ['$6\\sqrt{2}$', '$4\\sqrt{2}$', '$8\\sqrt{2}$', '$2\\sqrt{2}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Delta = \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$',
      whyThisValue: '$\\vec{A}\\times\\vec{B} = 4\\hat{j}-4\\hat{k}$, মান $4\\sqrt{2}$, অর্ধেক করলে $2\\sqrt{2}$।',
      steps: [
        '$\\vec{A}\\times\\vec{B} = 0\\hat{i} + 4\\hat{j} - 4\\hat{k}$',
        '$\\Delta = \\frac{1}{2}\\sqrt{16+16} = \\frac{4\\sqrt{2}}{2} = 2\\sqrt{2}$',
      ],
    },
  },
  {
    id: 'q234',
    formulaLabel: 'সামান্তরিকের ক্ষেত্রফল (বাহু)',
    sourceTag: 'DU A 17-18',
    prompt: '$\\vec{a} = 4\\hat{i} - 3\\hat{j} + 2\\hat{k}$ ও $\\vec{b} = 2\\hat{i} - 3\\hat{j} + 4\\hat{k}$ যে সামান্তরিকের সন্নিহিত বাহু, তার ক্ষেত্রফল কত?',
    options: ['$3\\sqrt{3}$ বর্গ একক', '$6\\sqrt{3}$ বর্গ একক', '$6\\sqrt{6}$ বর্গ একক', '$3\\sqrt{6}$ বর্গ একক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{ক্ষেত্রফল} = |\\vec{a}\\times\\vec{b}|$',
      whyThisValue: '$\\vec{a}\\times\\vec{b} = -6\\hat{i}-12\\hat{j}-6\\hat{k}$, মান $6\\sqrt{1+4+1}=6\\sqrt{6}$।',
      steps: [
        '$\\vec{a}\\times\\vec{b} = -6\\hat{i} - 12\\hat{j} - 6\\hat{k}$',
        '$|\\vec{a}\\times\\vec{b}| = 6\\sqrt{1^2+2^2+1^2} = 6\\sqrt{6}$ বর্গ একক',
      ],
    },
  },
  {
    id: 'q235',
    formulaLabel: 'একক স্কেলার ট্রিপল গুণন',
    sourceTag: 'CU A 14-15',
    prompt: 'যদি $\\vec{A} = \\hat{i},\\; \\vec{B} = \\hat{j},\\; \\vec{C} = \\hat{k}$ হয়, তবে $\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = ?$',
    options: ['$0$', '$1$', '$2$', '$-1$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\hat{i}\\cdot(\\hat{j}\\times\\hat{k}) = \\hat{i}\\cdot\\hat{i} = 1$',
      whyThisValue: '$\\hat{j}\\times\\hat{k}=\\hat{i}$ এবং $\\hat{i}\\cdot\\hat{i}=1$।',
      steps: [
        '$\\hat{j}\\times\\hat{k} = \\hat{i}$',
        '$\\hat{i}\\cdot\\hat{i} = 1$',
      ],
    },
  },
  {
    id: 'q236',
    formulaLabel: 'সামান্তরিকের ক্ষেত্রফল (DU)',
    sourceTag: 'DU A 15-16',
    prompt: 'যদি $\\vec{P} = \\hat{i} - \\hat{j} + \\hat{k}$ এবং $\\vec{Q} = \\hat{i} + \\hat{j} - \\hat{k}$ সামান্তরিকের দুটি সন্নিহিত বাহু নির্দেশ করে, তবে ক্ষেত্রফল কত?',
    options: ['$2\\sqrt{2}$', '$2$', '$1$', '$\\sqrt{2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{ক্ষেত্রফল} = |\\vec{P}\\times\\vec{Q}|$',
      whyThisValue: '$\\vec{P}\\times\\vec{Q} = 2\\hat{j}+2\\hat{k}$, মান $\\sqrt{4+4} = 2\\sqrt{2}$।',
      steps: [
        '$\\vec{P}\\times\\vec{Q} = 0\\hat{i} + 2\\hat{j} + 2\\hat{k}$',
        '$|\\vec{P}\\times\\vec{Q}| = \\sqrt{4+4} = 2\\sqrt{2}$',
      ],
    },
  },
  {
    id: 'q237',
    formulaLabel: 'সমতলীয় শর্ত নির্ণায়ক',
    sourceTag: 'RU C 17-18; DU A 12-13',
    prompt: '$a$-এর কোন মানের জন্য $2\\hat{i}+\\hat{j}-\\hat{k},\\; 3\\hat{i}-2\\hat{j}+4\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+a\\hat{k}$ ভেক্টরত্রয় সমতলীয়?',
    options: ['$5$', '$4$', '$3$', '$2$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = 0$',
      whyThisValue: 'নির্ণায়ক শূন্য বসালে $-7a + 35 = 0 \\Rightarrow a = 5$।',
      steps: [
        '$2(-2a+12) - 1(3a-4) - 1(-9+2) = 0$',
        '$-7a + 35 = 0 \\Rightarrow a = 5$',
      ],
    },
  },
  {
    id: 'q240',
    formulaLabel: 'সন্নিহিত বাহু সামান্তরিক (JU)',
    sourceTag: 'JU A 13-14',
    prompt: 'যে সামান্তরিকের সন্নিহিত বাহু দুটি $3\\hat{i}+\\hat{j}-2\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+4\\hat{k}$, তার ক্ষেত্রফল কত?',
    options: ['$2\\sqrt{3}$ বর্গ একক', '$3\\sqrt{10}$ বর্গ একক', '$10\\sqrt{3}$ বর্গ একক', '$20\\sqrt{4}$ বর্গ একক'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$|\\vec{a}\\times\\vec{b}|$',
      whyThisValue: '$\\vec{a}\\times\\vec{b} = -2\\hat{i}-14\\hat{j}-10\\hat{k}$, মান $\\sqrt{300} = 10\\sqrt{3}$।',
      steps: [
        '$\\vec{a}\\times\\vec{b} = -2\\hat{i} - 14\\hat{j} - 10\\hat{k}$',
        '$|\\vec{a}\\times\\vec{b}| = \\sqrt{4+196+100} = 10\\sqrt{3}$ বর্গ একক',
      ],
    },
  },
  {
    id: 'q241',
    formulaLabel: 'কর্ণদ্বয় থেকে সামান্তরিক ক্ষেত্রফল',
    sourceTag: 'RU H 16-17',
    prompt: 'কোনো সামান্তরিকের কর্ণদ্বয় $3\\hat{i}+\\hat{j}-2\\hat{k}$ এবং $\\hat{i}-3\\hat{j}+4\\hat{k}$ দ্বারা সূচিত হলে ক্ষেত্রফল কত বর্গ একক?',
    options: ['$5\\sqrt{3}$', '$4\\sqrt{3}$', '$3\\sqrt{3}$', '$2\\sqrt{3}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\text{ক্ষেত্রফল} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$',
      whyThisValue: 'কর্ণ দেওয়ায় $|\\vec{d}_1\\times\\vec{d}_2| = 10\\sqrt{3}$-কে অর্ধেক করলে $5\\sqrt{3}$ হয়।',
      steps: [
        '$|\\vec{d}_1\\times\\vec{d}_2| = 10\\sqrt{3}$',
        'ক্ষেত্রফল $= \\frac{1}{2} \\times 10\\sqrt{3} = 5\\sqrt{3}$ বর্গ একক',
      ],
    },
  },
];

const T7_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q243',
    formulaLabel: 'বিপরীতমুখী আপেক্ষিক বেগ',
    sourceTag: 'JU 25-26 A',
    prompt: 'দুইটি নৌকা $3$ একক এবং $4$ একক বেগে পরস্পর বিপরীত দিকে চলছে। প্রথম নৌকার সাপেক্ষে দ্বিতীয় নৌকার আপেক্ষিক বেগ কত?',
    options: ['$7$', '$5$', '$3$', '$1$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v_{\\text{rel}} = v_1 + v_2$ (বিপরীত দিকে)',
      whyThisValue: 'বিপরীত দিকে চললে আপেক্ষিক বেগ যোগ হয়: $3 + 4 = 7$ একক।',
      steps: [
        'বিপরীত দিক: $v_{21} = 4 - (-3) = 7$ একক',
      ],
    },
  },
  {
    id: 'q244',
    formulaLabel: 'বৃষ্টি ও সাইকেল আরোহী',
    sourceTag: 'RU C 24-25',
    prompt: 'একজন সাইকেল আরোহী সমতল রাস্তার উপর দিয়ে কত $\\text{m s}^{-1}$ বেগে চললে $6\\text{ m s}^{-1}$ বেগের বৃষ্টির ফোঁটা তার গায়ে উল্লম্বের সাথে $60^\\circ$ কোণে পড়বে?',
    options: ['$\\frac{6}{\\sqrt{3}}$', '$6\\sqrt{3}$', '$\\frac{\\sqrt{3}}{6}$', '$6$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\tan\\theta = \\frac{v_{\\text{man}}}{v_{\\text{rain}}}$',
      whyThisValue: '$v_{\\text{man}} = v_{\\text{rain}}\\tan 60^\\circ = 6\\sqrt{3}\\text{ m s}^{-1}$।',
      steps: [
        '$\\tan 60^\\circ = \\frac{v}{6} \\Rightarrow \\sqrt{3} = \\frac{v}{6}$',
        '$v = 6\\sqrt{3}\\text{ m s}^{-1}$',
      ],
    },
  },
  {
    id: 'q245',
    formulaLabel: 'একই দিকে আপেক্ষিক বেগ',
    sourceTag: 'CU A 22-23',
    prompt: 'রেলগাড়িটি $80\\text{ km/h}$ বেগে চলছে, এর সমান্তরাল একই দিকে একটি বাস $120\\text{ km/h}$ বেগে চলছে। রেলগাড়ির সাপেক্ষে বাসের আপেক্ষিক বেগ কত?',
    options: ['$180\\text{ km/h}$', '$90\\text{ km/h}$', '$10\\text{ km/h}$', '$40\\text{ km/h}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$v_{BR} = v_B - v_R$ (একই দিকে)',
      whyThisValue: 'একই দিকে চললে আপেক্ষিক বেগ বিয়োগ হয়: $120 - 80 = 40\\text{ km/h}$।',
      steps: [
        '$v_{BR} = 120 - 80 = 40\\text{ km/h}$',
      ],
    },
  },
  {
    id: 'q246',
    formulaLabel: 'লম্ব দিকের প্রকৃত বেগ',
    sourceTag: 'RU C 21-22',
    prompt: 'ঘণ্টায় $40\\text{ km}$ বেগে পূর্বদিকে চলমান গাড়ির চালক ঘণ্টায় $40\\sqrt{3}\\text{ km}$ বেগে একটি ট্রাককে উত্তর দিকে চলতে দেখল। ট্রাকটির প্রকৃত বেগ কত?',
    options: ['$60\\text{ km/h}$', '$40\\text{ km/h}$', '$80\\text{ km/h}$', '$40\\sqrt{3}\\text{ km/h}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v_T = \\sqrt{v_{TC}^2 + v_C^2}$',
      whyThisValue: 'পূর্ব ও উত্তর পরস্পর লম্ব, তাই $v_T = \\sqrt{40^2 + (40\\sqrt{3})^2} = 80\\text{ km/h}$।',
      steps: [
        '$v_T = 40\\sqrt{1 + 3} = 40 \\times 2 = 80\\text{ km/h}$',
      ],
    },
  },
  {
    id: 'q248',
    formulaLabel: 'বৃষ্টি ও বাতাসের ছাতা কোণ',
    sourceTag: 'JU 25-26 A',
    prompt: 'বৃষ্টি উল্লম্বভাবে নিচে $3\\text{ m s}^{-1}$ বেগে পড়ছে। বাতাস উত্তর থেকে দক্ষিণে $\\sqrt{3}\\text{ m s}^{-1}$ বেগে বইছে। ছাতা উল্লম্ব দিকের সাথে কত কোণে ধরতে হবে?',
    options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\tan\\theta = \\frac{v_{\\text{wind}}}{v_{\\text{rain}}}$',
      whyThisValue: '$\\tan\\theta = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\theta = 30^\\circ$।',
      steps: [
        '$\\tan\\theta = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}}$',
        '$\\therefore \\theta = 30^\\circ$',
      ],
    },
  },
  {
    id: 'q254',
    formulaLabel: 'সমান বেগে বৃষ্টি–মানুষ',
    sourceTag: 'RU C 16-17',
    prompt: 'একজন লোক $15\\text{ m s}^{-1}$ বেগে চলছে এবং বৃষ্টি $15\\text{ m s}^{-1}$ বেগে খাড়া নিচে পড়ছে। বৃষ্টি থেকে বাঁচতে আনুভূমিকের সাথে কত কোণে ছাতা ধরতে হবে?',
    options: ['$90^\\circ$', '$60^\\circ$', '$45^\\circ$', '$30^\\circ$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\tan\\theta = \\frac{15}{15} = 1 \\Rightarrow \\theta = 45^\\circ$',
      whyThisValue: 'মানুষ ও বৃষ্টির বেগ সমান হলে উল্লম্ব ও আনুভূমিক উভয়ের সাথেই কোণ $45^\\circ$।',
      steps: [
        '$\\tan\\theta = \\frac{15}{15} = 1 \\Rightarrow \\theta = 45^\\circ$',
      ],
    },
  },
  {
    id: 'q256',
    formulaLabel: 'সর্বনিম্ন সময়ে নদী পার',
    sourceTag: 'BUP FST 24-25',
    prompt: 'স্রোতযুক্ত নদীতে সর্বনিম্ন সময়ে ওপারে যেতে স্রোতের সাথে কত কোণে নৌকা চালনা করতে হবে?',
    options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$t = \\frac{d}{v\\sin\\alpha} \\Rightarrow t_{\\min} \\text{ যখন } \\sin\\alpha = 1$',
      whyThisValue: '$\\sin\\alpha = 1$ হলে $\\alpha = 90^\\circ$ কোণে সময় সর্বনিম্ন হয়।',
      steps: [
        'স্রোতের সাথে $90^\\circ$ কোণে চালালে $v\\sin 90^\\circ = v$ সর্বোচ্চ হয়।',
      ],
    },
  },
  {
    id: 'q259',
    formulaLabel: 'সোজাসুজি নদী পার (২:১)',
    sourceTag: 'JU 25-26 A',
    prompt: 'সাঁতারুর বেগ $2\\text{ km h}^{-1}$ ও স্রোতের বেগ $1\\text{ km h}^{-1}$। নদীর এপার থেকে ওপারে লম্ব বরাবর যেতে স্রোতের সাথে কত কোণে সাঁতার কাটতে হবে?',
    options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$120^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\cos\\alpha = -\\frac{u}{v}$',
      whyThisValue: '$\\cos\\alpha = -\\frac{1}{2}$ হওয়ায় স্রোতের সাথে $120^\\circ$ কোণে সাঁতার কাটতে হবে।',
      steps: [
        '$\\cos\\alpha = -\\frac{1}{2} \\Rightarrow \\alpha = 120^\\circ$',
      ],
    },
  },
  {
    id: 'q260',
    formulaLabel: 'ন্যূনতম দূরত্বে পারাপারের সময়',
    sourceTag: 'RU C 25-26',
    prompt: 'একটি নদীর প্রস্থ $d$, স্রোতের বেগ $a$ এবং নৌকার বেগ $b\\; (b>a)$। ন্যূনতম দূরত্বে নদী পার হতে নৌকার কত সময় লাগবে?',
    options: [
      '$\\frac{d}{\\sqrt{b^2 - a^2}}$',
      '$\\frac{d}{\\sqrt{b^2 + a^2}}$',
      '$d\\sqrt{b^2 - a^2}$',
      '$d\\sqrt{b^2 + a^2}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$w = \\sqrt{b^2 - a^2},\\quad t = \\frac{d}{w}$',
      whyThisValue: 'লম্ব লব্ধি বেগ $\\sqrt{b^2-a^2}$ হওয়ায় সময় $t = \\frac{d}{\\sqrt{b^2-a^2}}$।',
      steps: [
        'ন্যূনতম দূরত্ব = প্রস্থ $d$, লম্ব বেগ $= \\sqrt{b^2 - a^2}$',
        '$t = \\frac{d}{\\sqrt{b^2 - a^2}}$',
      ],
    },
  },
  {
    id: 'q263',
    formulaLabel: 'স্রোতের √2 গুণ বেগে সোজাসুজি পার',
    sourceTag: 'CU A 20-21; RU C 17-18',
    prompt: 'এক ব্যক্তি স্রোতের $\\sqrt{2}$ গুণ বেগে সাঁতার কাটতে পারে। ঠিক বিপরীত পাড়ে পৌঁছাতে স্রোতের সাথে কত কোণে সাঁতার দিতে হবে?',
    options: ['$120^\\circ$', '$135^\\circ$', '$90^\\circ$', '$45^\\circ$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\cos\\alpha = -\\frac{u}{v} = -\\frac{u}{\\sqrt{2}u} = -\\frac{1}{\\sqrt{2}}$',
      whyThisValue: '$\\cos\\alpha = -\\frac{1}{\\sqrt{2}}$ হওয়ায় কোণ $135^\\circ$।',
      steps: [
        '$\\cos\\alpha = -\\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$',
      ],
    },
  },
  {
    id: 'q264',
    formulaLabel: 'ন্যূনতম সময়ের অঙ্ক',
    sourceTag: 'CU A 19-20',
    prompt: '$1500\\text{ m}$ প্রশস্ত একটি নদী ঘণ্টায় $5\\text{ km/h}$ বেগে প্রবাহিত হচ্ছে। একজন সাঁতারু $6\\text{ km/h}$ বেগে ন্যূনতম কত সময়ে নদীটি পার হতে পারবে?',
    options: ['$10\\text{ min}$', '$15\\text{ min}$', '$45\\text{ s}$', '$27\\text{ min}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$t_{\\min} = \\frac{d}{v}$ (স্রোত $u$ লাগে না)',
      whyThisValue: '$\\frac{1.5\\text{ km}}{6\\text{ km/h}} = 0.25\\text{ h} = 15\\text{ min}$।',
      steps: [
        '$d = 1500\\text{ m} = 1.5\\text{ km}$',
        '$t_{\\min} = \\frac{1.5}{6}\\text{ h} = \\frac{1}{4}\\times 60 = 15\\text{ min}$',
      ],
    },
  },
  {
    id: 'q267',
    formulaLabel: 'পার্শ্ব-সরণ থেকে নদীর প্রস্থ',
    sourceTag: 'RU C 16-17',
    prompt: 'একজন সাঁতারু স্রোতের সাথে সমকোণে যাত্রা শুরু করে অপর তীরে $500\\text{ m}$ দূরে পৌঁছে। সাঁতারুর বেগ স্রোতের দ্বিগুণ হলে নদীর প্রস্থ কত?',
    options: ['$0.5\\text{ km}$', '$1\\text{ km}$', '$2\\text{ km}$', '$4\\text{ km}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{d}{v} = \\frac{x}{u}$',
      whyThisValue: '$v=2u$ হওয়ায় $d = 2x = 2\\times 500\\text{ m} = 1\\text{ km}$।',
      steps: [
        'সময় সমান: $\\frac{d}{2u} = \\frac{500}{u}$',
        '$d = 1000\\text{ m} = 1\\text{ km}$',
      ],
    },
  },
];

const T8_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q270',
    formulaLabel: 'ভেক্টর ক্ষেত্রের ডাইভারজেন্স',
    sourceTag: 'GST A 25-26',
    prompt: 'যদি $\\vec{F} = (2x+y)\\hat{i} + (x-3y)\\hat{j} + 4z\\hat{k}$ হয়, তবে তার ডাইভারজেন্স কত?',
    options: ['$3$', '$6$', '$-5$', '$-1$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{F} = \\frac{\\partial F_x}{\\partial x}+\\frac{\\partial F_y}{\\partial y}+\\frac{\\partial F_z}{\\partial z}$',
      whyThisValue: 'আংশিক অন্তরীকরণ করে যোগ করলে $2 - 3 + 4 = 3$।',
      steps: [
        '$\\frac{\\partial}{\\partial x}(2x+y)=2,\\; \\frac{\\partial}{\\partial y}(x-3y)=-3,\\; \\frac{\\partial}{\\partial z}(4z)=4$',
        '$\\vec{\\nabla}\\cdot\\vec{F} = 2 - 3 + 4 = 3$',
      ],
    },
  },
  {
    id: 'q272',
    formulaLabel: 'অবস্থান ভেক্টরের ডাইভারজেন্স',
    sourceTag: 'BUP FST 24-25',
    prompt: 'অবস্থান ভেক্টর $\\vec{r} = 3x\\hat{i} + 2y\\hat{j} + 4z\\hat{k}$ এর ডাইভারজেন্স কত?',
    options: ['$9$', '$24$', '$5$', '$9xyz$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot(ax\\hat{i}+by\\hat{j}+cz\\hat{k}) = a + b + c$',
      whyThisValue: 'সরাসরি সহগগুলোর যোগফল $3 + 2 + 4 = 9$।',
      steps: [
        '$\\vec{\\nabla}\\cdot\\vec{r} = 3 + 2 + 4 = 9$',
      ],
    },
  },
  {
    id: 'q273',
    formulaLabel: 'সংরক্ষণশীল বলের শর্ত',
    sourceTag: 'JnU A 24-25',
    prompt: 'একটি সংরক্ষণশীল ভেক্টর ক্ষেত্র $\\vec{F}$ এর জন্য কোন সম্পর্কটি সঠিক?',
    options: ['$\\vec{\\nabla}\\cdot\\vec{F}$', '$\\vec{\\nabla}\\times\\vec{F} = 0$', '$\\vec{\\nabla}\\cdot\\vec{F} \\neq 0$', '$\\vec{\\nabla}\\times\\vec{F} \\neq 0$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'সংরক্ষণশীল (Conservative) $\\iff \\vec{\\nabla}\\times\\vec{F} = 0$',
      whyThisValue: 'সংরক্ষণশীল বল ক্ষেত্রের কার্ল সর্বদা শূন্য হয়।',
      steps: [
        'সংরক্ষণশীল বল ক্ষেত্র অঘূর্ণনশীল হয়, তাই $\\vec{\\nabla}\\times\\vec{F} = 0$।',
      ],
    },
  },
  {
    id: 'q274',
    formulaLabel: 'অবস্থান ভেক্টরের কার্ল',
    sourceTag: 'RU C 25-26',
    prompt: 'অবস্থান ভেক্টর $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ এর কার্ল ($\\vec{\\nabla}\\times\\vec{r}$) কত?',
    options: ['$3$', '$\\hat{i}+\\hat{j}+\\hat{k}$', '$0$', '$x+y+z$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\times\\vec{r} = 0$',
      whyThisValue: 'প্রতিটি মিশ্র আংশিক অন্তরক শূন্য হওয়ায় অবস্থান ভেক্টরের কার্ল $0$।',
      steps: [
        '$\\frac{\\partial z}{\\partial y} - \\frac{\\partial y}{\\partial z} = 0$ (একইভাবে সব উপাংশ শূন্য)',
        '$\\therefore \\vec{\\nabla}\\times\\vec{r} = 0$',
      ],
    },
  },
  {
    id: 'q275',
    formulaLabel: 'সময়ের সাপেক্ষে বেগ নির্ণয়',
    sourceTag: 'DU A 24-25',
    prompt: '$x = e^{-2t},\\; y = 2\\cos 3t$ এবং $z = 2\\sin 2t$ দ্বারা বর্ণিত বক্রপথে একটি কণা ভ্রমণ করে। $t = 0\\text{ s}$ সময়ে কণাটির বেগ কত হবে?',
    options: [
      '$-2\\hat{i} + 4\\hat{k}$',
      '$-2\\hat{i} - 6\\hat{j} + 4\\hat{k}$',
      '$-\\hat{i} + 2\\hat{j}$',
      '$2\\hat{i} + 6\\hat{j} + 4\\hat{k}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{v} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j} + \\frac{dz}{dt}\\hat{k}$',
      whyThisValue: '$t=0$ বসালে $v_x=-2, v_y=0, v_z=4 \\Rightarrow -2\\hat{i}+4\\hat{k}$।',
      steps: [
        '$\\vec{v}(t) = -2e^{-2t}\\hat{i} - 6\\sin 3t\\,\\hat{j} + 4\\cos 2t\\,\\hat{k}$',
        '$t=0 \\Rightarrow \\vec{v} = -2\\hat{i} + 0\\hat{j} + 4\\hat{k} = -2\\hat{i} + 4\\hat{k}$',
      ],
    },
  },
  {
    id: 'q280',
    formulaLabel: 'ডাইভারজেন্সের ভৌত তাৎপর্য',
    sourceTag: 'RU C 23-24',
    prompt: 'কোনো গ্যাসীয় পদার্থের আয়তন $V$। $\\vec{\\nabla}\\cdot\\vec{V}$ ধনাত্মক হলে—',
    options: [
      'ঘনত্ব ও আয়তন উভয়ই বৃদ্ধি পায়',
      'ঘনত্ব কমে, আয়তন বৃদ্ধি পায়',
      'ঘনত্ব ও আয়তন উভয়ই কমে যায়',
      'আয়তন কমে কিন্তু ঘনত্ব বৃদ্ধি পায়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{V} > 0 \\Rightarrow$ প্রসারণ (উৎস)',
      whyThisValue: 'ডাইভারজেন্স ধনাত্মক হলে প্রবাহী প্রসারিত হয় — অর্থাৎ আয়তন বাড়ে ও ঘনত্ব কমে।',
      steps: [
        'ধনাত্মক ডাইভারজেন্স মানে ফ্লাক্স বাইরে বের হচ্ছে।',
        'তাই আয়তন বৃদ্ধি পায় ও ঘনত্ব হ্রাস পায়।',
      ],
    },
  },
  {
    id: 'q282',
    formulaLabel: 'ডাইভারজেন্স শর্টকাট (CU)',
    sourceTag: 'CU A 18-19',
    prompt: 'অবস্থান ভেক্টর $\\vec{r} = 3x\\hat{i} - 2y\\hat{j} + 4z\\hat{k}$ হলে, $\\vec{\\nabla}\\cdot\\vec{r} = ?$',
    options: ['$9$', '$5$', '$10$', '$12$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{r} = \\frac{\\partial(3x)}{\\partial x} + \\frac{\\partial(-2y)}{\\partial y} + \\frac{\\partial(4z)}{\\partial z}$',
      whyThisValue: '$3 - 2 + 4 = 5$।',
      steps: [
        '$\\vec{\\nabla}\\cdot\\vec{r} = 3 - 2 + 4 = 5$',
      ],
    },
  },
  {
    id: 'q283',
    formulaLabel: 'আদর্শ অবস্থান ভেক্টরের ডাইভারজেন্স',
    sourceTag: 'JU A 21-22',
    prompt: 'যদি $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ হয়, তবে $\\vec{\\nabla}\\cdot\\vec{r}$ কত?',
    options: ['$3$', '$0$', '$1$', '$2$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{r} = 1 + 1 + 1 = 3$',
      whyThisValue: 'ত্রিমাত্রিক অবস্থান ভেক্টরের ডাইভারজেন্স সর্বদা $3$।',
      steps: [
        '$\\frac{\\partial x}{\\partial x} + \\frac{\\partial y}{\\partial y} + \\frac{\\partial z}{\\partial z} = 1 + 1 + 1 = 3$',
      ],
    },
  },
  {
    id: 'q284',
    formulaLabel: 'অঘূর্ণনশীল ভেক্টর (Irrotational)',
    sourceTag: 'RU H 17-18',
    prompt: 'যদি $\\vec{\\nabla}\\times\\vec{A} = 0$ হয়, তবে $\\vec{A}$ হলো—',
    options: ['Solenoidal', 'Irrotational', 'Curl', 'Laplacian'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\times\\vec{A} = 0 \\iff \\text{Irrotational}$',
      whyThisValue: 'কার্ল শূন্য হলে ভেক্টর ক্ষেত্রটি অঘূর্ণনশীল (Irrotational)।',
      steps: [
        '$\\vec{\\nabla}\\cdot\\vec{A}=0 \\to \\text{Solenoidal}$, $\\vec{\\nabla}\\times\\vec{A}=0 \\to \\text{Irrotational}$।',
      ],
    },
  },
  {
    id: 'q285',
    formulaLabel: 'অবস্থান থেকে ত্বরণ নির্ণয়',
    sourceTag: 'RU H 14-15',
    prompt: 'একটি বিন্দু বস্তুর অবস্থান $\\vec{r} = 4t\\hat{i} + 6t^2\\hat{j}$ (যেখানে $t$ সময়)। $t = 0$ সময়ে বস্তুটির ত্বরণের মান কত?',
    options: ['$4$', '$6$', '$8$', '$12$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\vec{a} = \\frac{d^2\\vec{r}}{dt^2}$',
      whyThisValue: 'দুবার অন্তরীকরণ করলে $\\vec{a} = 12\\hat{j}$, যার মান $12$।',
      steps: [
        '$\\vec{v} = \\frac{d\\vec{r}}{dt} = 4\\hat{i} + 12t\\hat{j}$',
        '$\\vec{a} = \\frac{d\\vec{v}}{dt} = 12\\hat{j} \\Rightarrow |\\vec{a}| = 12$',
      ],
    },
  },
  {
    id: 'q286',
    formulaLabel: 'কার্ল-এর ডাইভারজেন্স',
    sourceTag: 'RU G 15-16',
    prompt: 'কোনো ভেক্টর ক্ষেত্রের কার্ল-এর ডাইভারজেন্স (অপসারিতা) কত?',
    options: ['শূন্য', 'অসীম', 'সসীম', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{\\nabla}\\cdot(\\vec{\\nabla}\\times\\vec{A}) = 0$',
      whyThisValue: 'ভেক্টর ক্যালকুলাসের অভেদ অনুযায়ী কার্লের ডাইভারজেন্স সর্বদা শূন্য।',
      steps: [
        'যেকোনো ভেক্টর ক্ষেত্র $\\vec{A}$-এর জন্য $\\vec{\\nabla}\\cdot(\\vec{\\nabla}\\times\\vec{A}) \\equiv 0$।',
      ],
    },
  },
];

export const CH02_VECTOR_GENERATORS: Record<number, TypeGenerator> = {
  1: () => buildStaticDeck(1, 'phy-vec', T1_SPECS),
  2: () => buildStaticDeck(2, 'phy-vec', T2_SPECS),
  3: () => buildStaticDeck(3, 'phy-vec', T3_SPECS),
  4: () => buildStaticDeck(4, 'phy-vec', T4_SPECS),
  5: () => buildStaticDeck(5, 'phy-vec', T5_SPECS),
  6: () => buildStaticDeck(6, 'phy-vec', T6_SPECS),
  7: () => buildStaticDeck(7, 'phy-vec', T7_SPECS),
  8: () => buildStaticDeck(8, 'phy-vec', T8_SPECS),
};

// ============================================================================
// 3-STAGE SMART PRACTICE PARAMETRIC GENERATORS (6–7 PATTERNS PER TYPE)
// Calculator-free Varsity 'A' Unit numbers, 4 unique options, zero NaN.
// ============================================================================

const PYTH_TRIPLES = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
  [12, 16, 20],
] as const;

const SMART_T1: readonly SmartPatternDef[] = [
  {
    id: 'v1-max-min-90',
    label: 'সর্বোচ্চ–সর্বনিম্ন থেকে ৯০° লব্ধি',
    generate: (stage, rng = Math.random) => {
      const [q, p, r] = pickOne(PYTH_TRIPLES, rng);
      const rmax = p + q;
      const rmin = p - q;
      return buildSmartMcq({
        signature: `sv1-mm90-${p}-${q}`,
        typeId: 1,
        formulaIndex: 0,
        formulaLabel: 'সর্বোচ্চ–সর্বনিম্ন থেকে ৯০° লব্ধি',
        prompt: `দুটি বলের লব্ধির সর্বোচ্চ মান $${rmax}\\text{ N}$ ও সর্বনিম্ন মান $${rmin}\\text{ N}$। বলদ্বয় $90^\\circ$ কোণে ক্রিয়া করলে লব্ধি কত?`,
        correct: `$${r}\\text{ N}$`,
        distractors: [`$${r + 2}\\text{ N}$`, `$${Math.max(2, r - 2)}\\text{ N}$`, `$${rmax}\\text{ N}$`],
        explanation: {
          formulaUsed: '$P=\\frac{R_{\\max}+R_{\\min}}{2},\\; Q=\\frac{R_{\\max}-R_{\\min}}{2},\\; R=\\sqrt{P^2+Q^2}$',
          whyThisValue: `$P=${p}\\text{ N}, Q=${q}\\text{ N}$ হওয়ায় পিথাগোরাস ত্রয়ী থেকে লব্ধি $${r}\\text{ N}$।`,
          steps: [
            `$P=\\frac{${rmax}+${rmin}}{2}=${p}\\text{ N},\\; Q=\\frac{${rmax}-${rmin}}{2}=${q}\\text{ N}$`,
            `$R=\\sqrt{${p}^2+${q}^2}=${r}\\text{ N}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v1-equal-special',
    label: 'সমান ভেক্টরের বিশেষ কোণ',
    generate: (stage, rng = Math.random) => {
      const p = pickOne([4, 5, 6, 7, 8, 10], rng);
      const mode = pickOne(['60', '90', '120'] as const, rng);
      const correct = mode === '60' ? `$${p}\\sqrt{3}$` : mode === '90' ? `$${p}\\sqrt{2}$` : `$${p}$`;
      const distractors = [
        `$${p}\\sqrt{3}$`,
        `$${p}\\sqrt{2}$`,
        `$${p}$`,
        `$${2 * p}$`,
      ].filter((x) => x !== correct);
      return buildSmartMcq({
        signature: `sv1-eq-${p}-${mode}`,
        typeId: 1,
        formulaIndex: 1,
        formulaLabel: 'সমান ভেক্টর লব্ধি',
        prompt: `প্রত্যেকটি $${p}$ একক মানের দুটি সমান ভেক্টর পরস্পর $${mode}^\\circ$ কোণে ক্রিয়া করলে লব্ধির মান কত একক?`,
        correct,
        distractors,
        explanation: {
          formulaUsed: '$R = 2P\\cos\\left(\\frac{\\alpha}{2}\\right)$',
          whyThisValue: `সমান ভেক্টরে $60^\\circ\\to\\sqrt{3}P$, $90^\\circ\\to\\sqrt{2}P$, $120^\\circ\\to P$।`,
          steps: [
            `$P=Q=${p},\\; \\alpha=${mode}^\\circ$`,
            `$R = 2(${p})\\cos(${Number(mode) / 2}^\\circ) = ${correct.replaceAll('$', '')}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v1-range-impossible',
    label: 'লব্ধির অসম্ভব মান যাচাই',
    generate: (stage, rng = Math.random) => {
      const pairs = [
        [3, 5],
        [4, 7],
        [5, 9],
        [6, 10],
        [4, 9],
      ] as const;
      const [a, b] = pickOne(pairs, rng);
      const minR = b - a;
      const maxR = a + b;
      const bad = pickOne([minR - 1, maxR + 2], rng);
      return buildSmartMcq({
        signature: `sv1-rng-${a}-${b}-${bad}`,
        typeId: 1,
        formulaIndex: 0,
        formulaLabel: 'লব্ধি সীমা',
        prompt: `$${a}\\text{ N}$ ও $${b}\\text{ N}$ মানের দুটি বলের লব্ধি নিচের কোনটি হতে পারবে না?`,
        correct: `$${bad}\\text{ N}$`,
        distractors: [`$${minR}\\text{ N}$`, `$${a + 2}\\text{ N}$`, `$${maxR}\\text{ N}$`],
        explanation: {
          formulaUsed: '$|P-Q| \\le R \\le P+Q$',
          whyThisValue: `লব্ধি $${minR}\\text{ N}$ থেকে $${maxR}\\text{ N}$ এর মধ্যে থাকতে হবে; $${bad}\\text{ N}$ এই সীমার বাইরে।`,
          steps: [
            `$R_{\\min}=${b}-${a}=${minR}\\text{ N},\\; R_{\\max}=${a}+${b}=${maxR}\\text{ N}$`,
            `সুতরাং $${bad}\\text{ N}$ অসম্ভব।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v1-60-general',
    label: '৬০° বা ১২০° কোণে সাধারণ লব্ধি',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p: 3, q: 5, deg: 60, r: 7 },
        { p: 5, q: 3, deg: 120, r: Math.sqrt(19) },
        { p: 8, q: 3, deg: 120, r: 7 },
        { p: 7, q: 8, deg: 60, r: 13 },
        { p: 10, q: 6, deg: 60, r: 14 },
        { p: 8, q: 5, deg: 120, r: 7 },
      ] as const;
      const c = pickOne(cases.filter((x) => Number.isInteger(x.r)), rng);
      const sign = c.deg === 60 ? '+' : '-';
      return buildSmartMcq({
        signature: `sv1-gen-${c.p}-${c.q}-${c.deg}`,
        typeId: 1,
        formulaIndex: 0,
        formulaLabel: 'সামান্তরিক লব্ধি',
        prompt: `$${c.p}\\text{ N}$ ও $${c.q}\\text{ N}$ মানের দুটি বল পরস্পর $${c.deg}^\\circ$ কোণে ক্রিয়া করলে লব্ধির মান কত?`,
        correct: `$${c.r}\\text{ N}$`,
        distractors: [`$${c.r + 2}\\text{ N}$`, `$${Math.max(1, c.r - 2)}\\text{ N}$`, `$${c.p + c.q}\\text{ N}$`],
        explanation: {
          formulaUsed: '$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\alpha}$',
          whyThisValue: `$\\cos ${c.deg}^\\circ = ${sign}\\frac{1}{2}$ বসালে $R = \\sqrt{${c.r * c.r}} = ${c.r}\\text{ N}$।`,
          steps: [
            `$R = \\sqrt{${c.p}^2 + ${c.q}^2 ${sign} ${c.p}\\times ${c.q}}$`,
            `$R = \\sqrt{${c.r * c.r}} = ${c.r}\\text{ N}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v1-pos-vec',
    label: 'দুই বিন্দুর সংযোগকারী ভেক্টর',
    generate: (stage, rng = Math.random) => {
      const x1 = pickOne([-2, -1, 1, 2], rng);
      const y1 = pickOne([1, 2, 3], rng);
      const z1 = pickOne([2, 4, 5], rng);
      const dx = pickOne([2, 3, 4], rng);
      const dy = pickOne([-4, -3, -2], rng);
      const dz = pickOne([-2, -1, 3], rng);
      const x2 = x1 + dx;
      const y2 = y1 + dy;
      const z2 = z1 + dz;
      const fmt = (a: number, b: number, c: number) =>
        `${a}\\hat{i} ${b >= 0 ? '+' : '-'} ${Math.abs(b)}\\hat{j} ${c >= 0 ? '+' : '-'} ${Math.abs(c)}\\hat{k}`;
      return buildSmartMcq({
        signature: `sv1-ab-${x1}-${y1}-${z1}-${dx}`,
        typeId: 1,
        formulaIndex: 2,
        formulaLabel: 'সংযোগকারী ভেক্টর',
        prompt: `$A(${x1}, ${y1}, ${z1})$ ও $B(${x2}, ${y2}, ${z2})$ বিন্দুদ্বয়ের সংযোগকারী ভেক্টর $\\overrightarrow{AB}$ কোনটি?`,
        correct: `$${fmt(dx, dy, dz)}$`,
        distractors: [
          `$${fmt(-dx, -dy, -dz)}$`,
          `$${fmt(x1 + x2, y1 + y2, z1 + z2)}$`,
          `$${fmt(dx, -dy, dz)}$`,
        ],
        explanation: {
          formulaUsed: '$\\overrightarrow{AB} = (x_2-x_1)\\hat{i} + (y_2-y_1)\\hat{j} + (z_2-z_1)\\hat{k}$',
          whyThisValue: `শেষ বিন্দু $B$ থেকে আদি বিন্দু $A$ বিয়োগ করলে $${fmt(dx, dy, dz)}$।`,
          steps: [
            `$(${x2}-(${x1}))\\hat{i} + (${y2}-${y1})\\hat{j} + (${z2}-${z1})\\hat{k}$`,
            `$= ${fmt(dx, dy, dz)}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v1-unit-missing',
    label: 'একক ভেক্টরের অজানা সহগ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: '0.6', b: '0.8', ans: '0.8', a2: '0.36', ans2: '0.64' },
        { a: '0.8', b: '0.6', ans: '0.6', a2: '0.64', ans2: '0.36' },
        { a: '0.4', b: '\\sqrt{0.84}', ans: '\\sqrt{0.84}', a2: '0.16', ans2: '0.84' },
        { a: '0.5', b: '\\sqrt{0.75}', ans: '\\sqrt{0.75}', a2: '0.25', ans2: '0.75' },
        { a: '0.3', b: '\\sqrt{0.91}', ans: '\\sqrt{0.91}', a2: '0.09', ans2: '0.91' },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv1-unit-${c.a}`,
        typeId: 1,
        formulaIndex: 2,
        formulaLabel: 'একক ভেক্টর',
        prompt: `$m\\hat{i} + ${c.a}\\hat{j}$ একটি একক ভেক্টর হলে $m$-এর ধনাত্মক মান কত?`,
        correct: `$${c.ans}$`,
        distractors: [`$${c.ans2}$`, `$${c.a}$`, `$\\sqrt{${c.a}}$`],
        explanation: {
          formulaUsed: '$m^2 + a_y^2 = 1$',
          whyThisValue: `একক ভেক্টরের মান $1$, তাই $m = \\sqrt{1 - ${c.a2}} = ${c.ans}$।`,
          steps: [
            `$m^2 + (${c.a})^2 = 1 \\Rightarrow m^2 = 1 - ${c.a2} = ${c.ans2}$`,
            `$m = ${c.ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T2: readonly SmartPatternDef[] = [
  {
    id: 'v2-perp-angle',
    label: 'ক্ষুদ্রতর বলের ওপর লম্ব কোণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { p: 'P', q: '2P', ratio: '-\\frac{1}{2}', deg: 120 },
        { p: 'P', q: '\\sqrt{2}P', ratio: '-\\frac{1}{\\sqrt{2}}', deg: 135 },
        { p: '\\sqrt{3}P', q: '2P', ratio: '-\\frac{\\sqrt{3}}{2}', deg: 150 },
        { p: '5\\text{ N}', q: '10\\text{ N}', ratio: '-\\frac{1}{2}', deg: 120 },
      ] as const;
      const c = pickOne(cases, rng);
      const distractors = [90, 120, 135, 150, 60]
        .filter((d) => d !== c.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv2-pa-${c.deg}-${c.p}`,
        typeId: 2,
        formulaIndex: 1,
        formulaLabel: 'লম্ব লব্ধি কোণ',
        prompt: `$${c.p}$ ও $${c.q}$ মানের দুটি বলের লব্ধি প্রথম বলটির ওপর লম্ব হলে বলদ্বয়ের অন্তর্গত কোণ কত?`,
        correct: `$${c.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$\\cos\\alpha = -\\frac{P}{Q}$',
          whyThisValue: `$\\cos\\alpha = ${c.ratio}$ হওয়ায় $\\alpha = ${c.deg}^\\circ$।`,
          steps: [
            `$${c.p} + ${c.q}\\cos\\alpha = 0$`,
            `$\\cos\\alpha = ${c.ratio} \\Rightarrow \\alpha = ${c.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v2-perp-mag',
    label: 'লম্ব লব্ধির মান নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const [p, r, q] = pickOne(PYTH_TRIPLES, rng);
      return buildSmartMcq({
        signature: `sv2-pm-${p}-${q}`,
        typeId: 2,
        formulaIndex: 1,
        formulaLabel: 'লম্ব লব্ধির মান',
        prompt: `$${p}\\text{ N}$ ও $${q}\\text{ N}$ মানের দুটি বলের লব্ধি ছোট বলটির ওপর লম্ব হলে লব্ধির মান কত?`,
        correct: `$${r}\\text{ N}$`,
        distractors: [`$${q - p}\\text{ N}$`, `$${r + 2}\\text{ N}$`, `$${p + q}\\text{ N}$`],
        explanation: {
          formulaUsed: '$R = \\sqrt{Q^2 - P^2}$',
          whyThisValue: `লব্ধি ছোট বলের ওপর লম্ব হলে বড় বলটি অতিভুজ, তাই $R=\\sqrt{${q}^2-${p}^2}=${r}\\text{ N}$।`,
          steps: [
            `$R = \\sqrt{${q}^2 - ${p}^2} = \\sqrt{${q * q - p * p}} = ${r}\\text{ N}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v2-perp-big',
    label: 'লব্ধি ও ছোট বল থেকে বড় বল',
    generate: (stage, rng = Math.random) => {
      const [p, r, q] = pickOne(PYTH_TRIPLES, rng);
      return buildSmartMcq({
        signature: `sv2-pb-${p}-${r}`,
        typeId: 2,
        formulaIndex: 1,
        formulaLabel: 'বড় বল নির্ণয়',
        prompt: `দুটি বলের লব্ধি $${r}\\text{ N}$। ছোট বলটির মান $${p}\\text{ N}$ এবং এটি লব্ধির ওপর লম্ব হলে বড় বলটির মান কত?`,
        correct: `$${q}\\text{ N}$`,
        distractors: [`$${r + p}\\text{ N}$`, `$${q + 3}\\text{ N}$`, `$${Math.max(2, q - 2)}\\text{ N}$`],
        explanation: {
          formulaUsed: '$Q = \\sqrt{R^2 + P^2}$',
          whyThisValue: `পিথাগোরাস অনুযায়ী বড় বল $Q = \\sqrt{${r}^2 + ${p}^2} = ${q}\\text{ N}$।`,
          steps: [
            `$Q = \\sqrt{${r}^2 + ${p}^2} = \\sqrt{${q * q}} = ${q}\\text{ N}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v2-eq-tri',
    label: 'তিন বলের সাম্যাবস্থায় কোণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: 5, b: 8, c: 7, deg: 120 },
        { a: 3, b: 5, c: 7, deg: 60 },
        { a: 5, b: 12, c: 13, deg: 90 },
        { a: 6, b: 8, c: 10, deg: 90 },
        { a: 7, b: 8, c: 13, deg: 60 },
      ] as const;
      const item = pickOne(cases, rng);
      const distractors = [30, 60, 90, 120, 150]
        .filter((d) => d !== item.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv2-eq-${item.a}-${item.b}-${item.c}`,
        typeId: 2,
        formulaIndex: 2,
        formulaLabel: 'তিন বলের সাম্যাবস্থা',
        prompt: `$${item.a}\\text{ N}, ${item.b}\\text{ N}$ ও $${item.c}\\text{ N}$ মানের তিনটি বল সাম্যাবস্থায় থাকলে প্রথম দুটি বলের মধ্যবর্তী কোণ কত?`,
        correct: `$${item.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$C^2 = A^2 + B^2 + 2AB\\cos\\theta$',
          whyThisValue: `মান বসিয়ে $\\cos\\theta$ নির্ণয় করলে $\\theta = ${item.deg}^\\circ$।`,
          steps: [
            `$${item.c}^2 = ${item.a}^2 + ${item.b}^2 + 2(${item.a})(${item.b})\\cos\\theta$`,
            `$\\cos\\theta = \\frac{${item.c * item.c - item.a * item.a - item.b * item.b}}{${2 * item.a * item.b}} \\Rightarrow \\theta = ${item.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v2-tan-90',
    label: 'সমকোণে ক্রিয়ারত লব্ধির দিক',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3, 4], rng);
      return buildSmartMcq({
        signature: `sv2-tan-${k}`,
        typeId: 2,
        formulaIndex: 0,
        formulaLabel: 'লব্ধির দিক',
        prompt: `সমকোণে ক্রিয়ারত $P$ ও $${k}P$ মানের দুইটি বলের লব্ধি $${k}P$ বলের সাথে কত কোণ উৎপন্ন করে?`,
        correct: `$\\tan^{-1}\\left(\\frac{1}{${k}}\\right)$`,
        distractors: [
          `$\\tan^{-1}(${k})$`,
          `$\\sin^{-1}\\left(\\frac{1}{${k}}\\right)$`,
          `$\\tan^{-1}\\left(\\frac{1}{${k + 1}}\\right)$`,
        ],
        explanation: {
          formulaUsed: '$\\tan\\theta = \\frac{Q\\sin 90^\\circ}{P_{\\text{base}} + Q\\cos 90^\\circ} = \\frac{Q}{P_{\\text{base}}}$',
          whyThisValue: `যার সাথে কোণ সে নিচে ($${k}P$), তাই $\\tan\\theta = \\frac{P}{${k}P} = \\frac{1}{${k}}$।`,
          steps: [
            `$\\tan\\theta = \\frac{P\\sin 90^\\circ}{${k}P + P\\cos 90^\\circ} = \\frac{1}{${k}}$`,
            `$\\theta = \\tan^{-1}\\left(\\frac{1}{${k}}\\right)$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v2-equal-sq',
    label: 'সমমানের লব্ধির বর্গ শর্ত',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { k: 3, deg: 60 },
        { k: 2, deg: 90 },
        { k: 1, deg: 120 },
        { k: 4, deg: 0 },
      ] as const;
      const c = pickOne(cases, rng);
      const distractors = [0, 60, 90, 120, 180]
        .filter((d) => d !== c.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv2-sq-${c.k}`,
        typeId: 2,
        formulaIndex: 2,
        formulaLabel: 'সমমানের বলের কোণ',
        prompt: `সমমানের দুটি বলের লব্ধির বর্গ ($R^2$) বলদ্বয়ের গুণফলের ($P^2$) $${c.k}$ গুণ হলে মধ্যবর্তী কোণ কত?`,
        correct: `$${c.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$R^2 = 2P^2(1 + \\cos\\alpha)$',
          whyThisValue: `$${c.k} = 2(1+\\cos\\alpha)$ সমাধান করলে $\\alpha = ${c.deg}^\\circ$।`,
          steps: [
            `$${c.k}P^2 = 2P^2 + 2P^2\\cos\\alpha$`,
            `$\\cos\\alpha = \\frac{${c.k - 2}}{2} \\Rightarrow \\alpha = ${c.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T3: readonly SmartPatternDef[] = [
  {
    id: 'v3-dot-val',
    label: 'সরাসরি ডট গুণফল',
    generate: (stage, rng = Math.random) => {
      const a1 = pickOne([2, 3, 4], rng);
      const a2 = pickOne([-2, 1, 3], rng);
      const a3 = pickOne([-3, 2, -1], rng);
      const b1 = pickOne([1, 2, 3], rng);
      const b2 = pickOne([2, -1, 4], rng);
      const b3 = pickOne([-2, 1, 3], rng);
      const dot = a1 * b1 + a2 * b2 + a3 * b3;
      const fmt = (x: number, y: number, z: number) =>
        `${x}\\hat{i} ${y >= 0 ? '+' : '-'} ${Math.abs(y)}\\hat{j} ${z >= 0 ? '+' : '-'} ${Math.abs(z)}\\hat{k}`;
      return buildSmartMcq({
        signature: `sv3-dot-${a1}-${a2}-${b1}-${b2}`,
        typeId: 3,
        formulaIndex: 0,
        formulaLabel: 'ডট গুণন',
        prompt: `$\\vec{A} = ${fmt(a1, a2, a3)}$ এবং $\\vec{B} = ${fmt(b1, b2, b3)}$ হলে $\\vec{A}\\cdot\\vec{B}$ কত?`,
        correct: `$${dot}$`,
        distractors: [`$${dot + 4}$`, `$${dot - 3}$`, `$${-dot === dot ? dot + 6 : -dot}$`],
        explanation: {
          formulaUsed: '$\\vec{A}\\cdot\\vec{B} = A_xB_x + A_yB_y + A_zB_z$',
          whyThisValue: `সংশ্লিষ্ট সহগ গুণ করে যোগ করলে $${dot}$ পাওয়া যায়।`,
          steps: [
            `$(${a1})(${b1}) + (${a2})(${b2}) + (${a3})(${b3})$`,
            `$= ${a1 * b1} + (${a2 * b2}) + (${a3 * b3}) = ${dot}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v3-perp-linear',
    label: 'লম্ব শর্ত থেকে m নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const m = pickOne([-5, -3, 2, 3, 4, 6], rng);
      const b2 = pickOne([2, 3, -2], rng);
      const a1 = pickOne([2, 3, 4], rng);
      const b1 = pickOne([1, 2, 3], rng);
      const a3 = pickOne([1, -2, 2], rng);
      // a1*b1 + m*b2 + a3*b3 = 0 => need divisible by a3
      const rem = -(a1 * b1 + m * b2);
      const b3 = rem % a3 === 0 ? rem / a3 : 0;
      const fixedA3 = rem % a3 === 0 ? a3 : 1;
      const finalB3 = rem % a3 === 0 ? b3 : rem;
      const fmtA = `${a1}\\hat{i} + m\\hat{j} ${fixedA3 >= 0 ? '+' : '-'} ${Math.abs(fixedA3)}\\hat{k}`;
      const fmtB = `${b1}\\hat{i} ${b2 >= 0 ? '+' : '-'} ${Math.abs(b2)}\\hat{j} ${finalB3 >= 0 ? '+' : '-'} ${Math.abs(finalB3)}\\hat{k}`;
      return buildSmartMcq({
        signature: `sv3-perp-${m}-${b2}-${a1}`,
        typeId: 3,
        formulaIndex: 1,
        formulaLabel: 'লম্ব শর্ত',
        prompt: `$m$-এর মান কত হলে $\\vec{A} = ${fmtA}$ এবং $\\vec{B} = ${fmtB}$ পরস্পর লম্ব হবে?`,
        correct: `$${m}$`,
        distractors: [`$${-m}$`, `$${m + 2}$`, `$${m - 3}$`],
        explanation: {
          formulaUsed: '$\\vec{A}\\cdot\\vec{B} = 0$',
          whyThisValue: `$${a1 * b1} + (${b2})m + (${fixedA3 * finalB3}) = 0$ সমাধান করলে $m = ${m}$।`,
          steps: [
            `$${a1 * b1} + (${b2})m + (${fixedA3 * finalB3}) = 0$`,
            `$${b2}m = ${m * b2} \\Rightarrow m = ${m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v3-work',
    label: 'কৃতকাজ (W = F·s)',
    generate: (stage, rng = Math.random) => {
      const fx = pickOne([2, 4, 5], rng);
      const fy = pickOne([-3, 2, -4], rng);
      const fz = pickOne([1, -2, 3], rng);
      const dx = pickOne([2, 3], rng);
      const dy = pickOne([1, 2, -1], rng);
      const w = fx * dx + fy * dy;
      return buildSmartMcq({
        signature: `sv3-work-${fx}-${fy}-${dx}-${dy}`,
        typeId: 3,
        formulaIndex: 0,
        formulaLabel: 'কৃতকাজ (ডট গুণন)',
        prompt: `একটি বস্তু $(1, 0, 2)$ থেকে $(${1 + dx}, ${dy}, 2)$ বিন্দুতে সরলপথে সরে গেল। বল $\\vec{F} = ${fx}\\hat{i} ${fy >= 0 ? '+' : '-'} ${Math.abs(fy)}\\hat{j} ${fz >= 0 ? '+' : '-'} ${Math.abs(fz)}\\hat{k}\\text{ N}$ হলে কৃতকাজ কত?`,
        correct: `$${w}\\text{ J}$`,
        distractors: [`$${w + 4}\\text{ J}$`, `$${w - 2}\\text{ J}$`, `$${fx * dx - fy * dy}\\text{ J}$`],
        explanation: {
          formulaUsed: '$W = \\vec{F}\\cdot\\vec{s},\\; \\vec{s}=\\vec{r}_2-\\vec{r}_1$',
          whyThisValue: `সরণ $\\vec{s} = ${dx}\\hat{i} ${dy >= 0 ? '+' : '-'} ${Math.abs(dy)}\\hat{j}$, তাই $W = ${w}\\text{ J}$।`,
          steps: [
            `$\\vec{s} = ${dx}\\hat{i} ${dy >= 0 ? '+' : '-'} ${Math.abs(dy)}\\hat{j}$`,
            `$W = (${fx})(${dx}) + (${fy})(${dy}) = ${w}\\text{ J}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v3-r-dot-rhat',
    label: 'ভেক্টর ও একক ভেক্টরের ডট গুণন',
    generate: (stage, rng = Math.random) => {
      const triples = [
        [2, 3, 6, '7'],
        [1, 2, 2, '3'],
        [2, 3, 4, '\\sqrt{29}'],
        [3, 4, 0, '5'],
        [4, 2, 4, '6'],
      ] as const;
      const [x, y, z, mag] = pickOne(triples, rng);
      const sumSq = x * x + y * y + z * z;
      return buildSmartMcq({
        signature: `sv3-rhat-${x}-${y}-${z}`,
        typeId: 3,
        formulaIndex: 2,
        formulaLabel: 'একক ভেক্টরের সাথে ডট',
        prompt: `$\\vec{r} = ${x}\\hat{i} + ${y}\\hat{j} ${z > 0 ? `+ ${z}\\hat{k}` : ''}$ এবং এর একক ভেক্টর $\\hat{r}$-এর স্কেলার গুণফল কত?`,
        correct: `$${mag}$`,
        distractors: [`$${sumSq}$`, `$\\frac{1}{${mag}}$`, `$${x + y + z}$`],
        explanation: {
          formulaUsed: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|$',
          whyThisValue: `যেকোনো ভেক্টর ও তার একক ভেক্টরের ডট গুণফল ভেক্টরটির মানের সমান।`,
          steps: [
            `$|\\vec{r}| = \\sqrt{${x}^2+${y}^2+${z}^2} = \\sqrt{${sumSq}} = ${mag}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v3-angle-60',
    label: 'ডট গুণন দিয়ে মধ্যবর্তী কোণ',
    generate: (stage, rng = Math.random) => {
      const k1 = pickOne([2, 3, 4], rng);
      const k2 = pickOne([3, 5, 6], rng);
      return buildSmartMcq({
        signature: `sv3-ang60-${k1}-${k2}`,
        typeId: 3,
        formulaIndex: 2,
        formulaLabel: 'মধ্যবর্তী কোণ',
        prompt: `$\\vec{A} = ${k1}\\hat{i} - ${k1}\\hat{j}$ এবং $\\vec{B} = ${k2}\\hat{i} + ${k2}\\hat{k}$ ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?`,
        correct: '$60^\\circ$',
        distractors: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
        explanation: {
          formulaUsed: '$\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}||\\vec{B}|}$',
          whyThisValue: `$\\cos\\theta = \\frac{${k1 * k2}}{${k1}\\sqrt{2}\\cdot ${k2}\\sqrt{2}} = \\frac{1}{2} \\Rightarrow 60^\\circ$।`,
          steps: [
            `$\\vec{A}\\cdot\\vec{B} = ${k1 * k2},\\; |\\vec{A}||\\vec{B}| = 2(${k1 * k2})$`,
            `$\\cos\\theta = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v3-axis-angle',
    label: 'অক্ষের সাথে কোণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { vec: '2\\hat{i} - 3\\hat{j} + 6\\hat{k}', axis: 'Y', num: '-3', den: '7' },
        { vec: '3\\hat{i} + 4\\hat{j}', axis: 'X', num: '3', den: '5' },
        { vec: '2\\hat{i} + 2\\hat{j} + \\hat{k}', axis: 'Z', num: '1', den: '3' },
        { vec: '6\\hat{i} + 2\\hat{j} - 3\\hat{k}', axis: 'Z', num: '-3', den: '7' },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv3-ax-${c.axis}-${c.num}`,
        typeId: 3,
        formulaIndex: 2,
        formulaLabel: 'অক্ষের সাথে কোণ',
        prompt: `$\\vec{A} = ${c.vec}$ ভেক্টরটি ধনাত্মক $${c.axis}$-অক্ষের সাথে কত কোণ উৎপন্ন করে?`,
        correct: `$\\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
        distractors: [
          `$\\sin^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
          `$\\cos^{-1}\\left(\\frac{${Number(c.num) * -1}}{${c.den}}\\right)$`,
          `$\\tan^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
        ],
        explanation: {
          formulaUsed: '$\\cos\\theta_{\\text{axis}} = \\frac{\\text{ঐ অক্ষের উপাংশ}}{|\\vec{A}|}$',
          whyThisValue: `ভেক্টরের মান $${c.den}$ এবং $${c.axis}$-উপাংশ $${c.num}$ হওয়ায় $\\cos^{-1}(${c.num}/${c.den})$।`,
          steps: [
            `$|\\vec{A}| = ${c.den}$`,
            `$\\theta = \\cos^{-1}\\left(\\frac{${c.num}}{${c.den}}\\right)$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T4: readonly SmartPatternDef[] = [
  {
    id: 'v4-parallel-m',
    label: 'সমান্তরাল শর্তে অজানা m',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3, -2, -3, 4], rng);
      const ax = pickOne([1, 2, 3], rng);
      const ay = pickOne([-2, 3, -4], rng);
      const az = pickOne([2, -3, 5], rng);
      const m = ay * k;
      return buildSmartMcq({
        signature: `sv4-par-${k}-${ax}-${ay}`,
        typeId: 4,
        formulaIndex: 1,
        formulaLabel: 'সমান্তরাল শর্ত',
        prompt: `$\\vec{A} = ${ax}\\hat{i} ${ay >= 0 ? '+' : '-'} ${Math.abs(ay)}\\hat{j} ${az >= 0 ? '+' : '-'} ${Math.abs(az)}\\hat{k}$ এবং $\\vec{B} = ${ax * k}\\hat{i} + m\\hat{j} ${az * k >= 0 ? '+' : '-'} ${Math.abs(az * k)}\\hat{k}$ পরস্পর সমান্তরাল হলে $m = ?$`,
        correct: `$${m}$`,
        distractors: [`$${-m}$`, `$${m + 2}$`, `$${ay}$`],
        explanation: {
          formulaUsed: '$\\frac{A_x}{B_x} = \\frac{A_y}{B_y} = \\frac{A_z}{B_z}$',
          whyThisValue: `দ্বিতীয় ভেক্টর প্রথমটির $${k}$ গুণ, তাই $m = (${ay})(${k}) = ${m}$।`,
          steps: [
            `$\\frac{${ax}}{${ax * k}} = \\frac{${ay}}{m} \\Rightarrow m = ${m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v4-tan-ratio',
    label: 'ডট ও ক্রস অনুপাত থেকে কোণ',
    generate: (stage, rng = Math.random) => {
      const m = pickOne([2, 3, 4, 5], rng);
      const cases = [
        { dot: `${3 * m}`, cross: `${m}\\sqrt{3}`, deg: 30, ratio: '\\frac{1}{\\sqrt{3}}' },
        { dot: `${2 * m}`, cross: `${2 * m}`, deg: 45, ratio: '1' },
        { dot: `${m}`, cross: `${m}\\sqrt{3}`, deg: 60, ratio: '\\sqrt{3}' },
      ] as const;
      const c = pickOne(cases, rng);
      const distractors = [30, 45, 60, 90]
        .filter((d) => d !== c.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv4-tan-${m}-${c.deg}`,
        typeId: 4,
        formulaIndex: 0,
        formulaLabel: 'ডট–ক্রস কোণ',
        prompt: `দুটি ভেক্টরের স্কেলার গুণফল $${c.dot}$ এবং ভেক্টর গুণফলের মান $${c.cross}$ হলে মধ্যবর্তী কোণ কত?`,
        correct: `$${c.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$\\tan\\theta = \\frac{|\\vec{A}\\times\\vec{B}|}{\\vec{A}\\cdot\\vec{B}}$',
          whyThisValue: `$\\tan\\theta = ${c.ratio}$ হওয়ায় মধ্যবর্তী কোণ $${c.deg}^\\circ$।`,
          steps: [
            `$\\tan\\theta = \\frac{${c.cross}}{${c.dot}} = ${c.ratio} \\Rightarrow \\theta = ${c.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v4-unit-cycle',
    label: 'একক ভেক্টর ক্রস চক্র',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { expr: '\\hat{i}\\times(\\hat{i}\\times\\hat{j})', ans: '-\\hat{j}' },
        { expr: '\\hat{j}\\times(\\hat{j}\\times\\hat{k})', ans: '-\\hat{k}' },
        { expr: '\\hat{k}\\times(\\hat{k}\\times\\hat{i})', ans: '-\\hat{i}' },
        { expr: '(\\hat{i}\\times\\hat{j})\\times\\hat{i}', ans: '\\hat{j}' },
        { expr: '(\\hat{j}\\times\\hat{k})\\times\\hat{j}', ans: '\\hat{k}' },
        { expr: '(\\hat{i}\\times\\hat{k})\\times\\hat{k}', ans: '-\\hat{i}' },
      ] as const;
      const c = pickOne(cases, rng);
      const pool = ['\\hat{i}', '-\\hat{i}', '\\hat{j}', '-\\hat{j}', '\\hat{k}', '-\\hat{k}', '0'];
      const distractors = pool.filter((x) => x !== c.ans).slice(0, 3).map((x) => `$${x}$`);
      return buildSmartMcq({
        signature: `sv4-cyc-${c.expr}`,
        typeId: 4,
        formulaIndex: 2,
        formulaLabel: 'একক ভেক্টর চক্র',
        prompt: `$${c.expr}$ এর মান কোনটি?`,
        correct: `$${c.ans}$`,
        distractors,
        explanation: {
          formulaUsed: '$\\hat{i}\\times\\hat{j}=\\hat{k},\\; \\hat{j}\\times\\hat{k}=\\hat{i},\\; \\hat{k}\\times\\hat{i}=\\hat{j}$',
          whyThisValue: `প্রথমে বন্ধনীর ভিতরের ক্রস করে দ্বিতীয় ক্রস করলে $${c.ans}$ পাওয়া যায়।`,
          steps: [
            `চক্রীয় নিয়ম প্রয়োগ করে $${c.expr} = ${c.ans}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v4-cross-mag',
    label: 'ক্রস গুণফলের মান (AB sinθ)',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([4, 5, 6, 8], rng);
      const b = pickOne([4, 6, 10], rng);
      const deg = pickOne([30, 60, 90] as const, rng);
      const correct =
        deg === 30 ? `$${(a * b) / 2}$` : deg === 60 ? `$${(a * b) / 2}\\sqrt{3}$` : `$${a * b}$`;
      return buildSmartMcq({
        signature: `sv4-cm-${a}-${b}-${deg}`,
        typeId: 4,
        formulaIndex: 0,
        formulaLabel: 'ক্রস গুণনের মান',
        prompt: `$|\\vec{A}| = ${a}$ ও $|\\vec{B}| = ${b}$ এবং এদের মধ্যবর্তী কোণ $${deg}^\\circ$ হলে $|\\vec{A}\\times\\vec{B}|$ কত?`,
        correct,
        distractors: [`$${a * b}$`, `$${(a * b) / 2}$`, `$${(a * b) / 2}\\sqrt{3}$`, `$${(a * b) / 2}\\sqrt{2}$`].filter(
          (x) => x !== correct
        ),
        explanation: {
          formulaUsed: '$|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$',
          whyThisValue: `$${a}\\times ${b}\\times\\sin ${deg}^\\circ = ${correct.replaceAll('$', '')}$।`,
          steps: [
            `$|\\vec{A}\\times\\vec{B}| = ${a}\\times ${b}\\times\\sin ${deg}^\\circ = ${correct.replaceAll('$', '')}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v4-2d-cross',
    label: 'দ্বিমাত্রিক ক্রস গুণন',
    generate: (stage, rng = Math.random) => {
      const ax = pickOne([3, 4, 5, 6], rng);
      const ay = pickOne([-2, 2, -3], rng);
      const bx = pickOne([2, -2, 3], rng);
      const by = pickOne([4, 5, -1], rng);
      const kVal = Math.abs(ax * by - ay * bx) || 6;
      const fixedBy = ax * by - ay * bx === 0 ? by + 1 : by;
      const ans = Math.abs(ax * fixedBy - ay * bx);
      return buildSmartMcq({
        signature: `sv4-2d-${ax}-${ay}-${bx}-${fixedBy}`,
        typeId: 4,
        formulaIndex: 0,
        formulaLabel: '2D ক্রস গুণন',
        prompt: `$\\vec{A} = ${ax}\\hat{i} ${ay >= 0 ? '+' : '-'} ${Math.abs(ay)}\\hat{j}$ এবং $\\vec{B} = ${bx}\\hat{i} ${fixedBy >= 0 ? '+' : '-'} ${Math.abs(fixedBy)}\\hat{j}$ হলে $|\\vec{A}\\times\\vec{B}|$ কত?`,
        correct: `$${ans}$`,
        distractors: [`$${ans + 4}$`, `$${Math.max(1, ans - 3)}$`, `$${Math.abs(ax * bx + ay * fixedBy) === ans ? ans + 6 : Math.abs(ax * bx + ay * fixedBy)}$`],
        explanation: {
          formulaUsed: '$|\\vec{A}\\times\\vec{B}| = |A_xB_y - A_yB_x|$',
          whyThisValue: `$|(${ax})(${fixedBy}) - (${ay})(${bx})| = ${ans}$ (kVal=${kVal})।`.replace(` (kVal=${kVal})`, ''),
          steps: [
            `$|\\vec{A}\\times\\vec{B}| = |${ax * fixedBy} - (${ay * bx})| = ${ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v4-unit-res',
    label: 'লব্ধির সমান্তরাল একক ভেক্টর',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { f1: '2\\hat{i}+4\\hat{j}-5\\hat{k}', f2: '\\hat{i}+2\\hat{j}+3\\hat{k}', res: '3\\hat{i}+6\\hat{j}-2\\hat{k}', mag: 7 },
        { f1: '\\hat{i}+\\hat{j}+\\hat{k}', f2: '2\\hat{i}+3\\hat{j}-\\hat{k}', res: '3\\hat{i}+4\\hat{j}', mag: 5 },
        { f1: '4\\hat{i}+2\\hat{j}-2\\hat{k}', f2: '-2\\hat{i}+\\hat{j}+8\\hat{k}', res: '2\\hat{i}+3\\hat{j}+6\\hat{k}', mag: 7 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv4-ur-${c.mag}-${c.res}`,
        typeId: 4,
        formulaIndex: 2,
        formulaLabel: 'লব্ধির একক ভেক্টর',
        prompt: `$\\vec{F}_1 = ${c.f1}$ ও $\\vec{F}_2 = ${c.f2}$ এর লব্ধির সমান্তরাল একক ভেক্টর কোনটি?`,
        correct: `$\\frac{1}{${c.mag}}(${c.res})$`,
        distractors: [
          `$\\frac{1}{${c.mag + 2}}(${c.res})$`,
          `$\\frac{1}{${c.mag - 1}}(${c.res})$`,
          `$${c.res}$`,
        ],
        explanation: {
          formulaUsed: '$\\hat{R} = \\frac{\\vec{F}_1+\\vec{F}_2}{|\\vec{F}_1+\\vec{F}_2|}$',
          whyThisValue: `লব্ধি $${c.res}$ এবং এর মান $${c.mag}$।`,
          steps: [
            `$\\vec{R} = ${c.res},\\; |\\vec{R}| = ${c.mag}$`,
            `$\\hat{R} = \\frac{1}{${c.mag}}(${c.res})$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T5: readonly SmartPatternDef[] = [
  {
    id: 'v5-proj-scalar',
    label: 'লম্ব অভিক্ষেপ নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: '\\hat{i}+2\\hat{j}+2\\hat{k}', b: '3\\hat{i}+2\\hat{j}-\\hat{k}', dot: 5, magA: 3, ans: '\\frac{5}{3}' },
        { a: '2\\hat{i}+\\hat{j}-2\\hat{k}', b: '5\\hat{i}-3\\hat{j}+2\\hat{k}', dot: 3, magA: 3, ans: '1' },
        { a: '6\\hat{i}-3\\hat{j}+2\\hat{k}', b: '2\\hat{i}-2\\hat{j}+\\hat{k}', dot: 20, magA: 7, ans: '\\frac{20}{7}' },
        { a: '3\\hat{i}+4\\hat{j}', b: '2\\hat{i}+\\hat{j}+5\\hat{k}', dot: 10, magA: 5, ans: '2' },
        { a: '2\\hat{i}+3\\hat{j}+6\\hat{k}', b: '3\\hat{i}+2\\hat{j}+\\hat{k}', dot: 18, magA: 7, ans: '\\frac{18}{7}' },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv5-proj-${c.dot}-${c.magA}`,
        typeId: 5,
        formulaIndex: 0,
        formulaLabel: 'লম্ব অভিক্ষেপ',
        prompt: `$\\vec{A} = ${c.a}$ এর ওপর $\\vec{B} = ${c.b}$ এর লম্ব অভিক্ষেপ কত?`,
        correct: `$${c.ans}$`,
        distractors: [
          `$\\frac{${c.magA}}{${c.dot}}$`,
          `$\\frac{${c.dot + 2}}{${c.magA}}$`,
          `$${c.dot}$`,
        ],
        explanation: {
          formulaUsed: '$\\text{অভিক্ষেপ} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$',
          whyThisValue: `ডট গুণফল $${c.dot}$ ও $|\\vec{A}| = ${c.magA}$ হওয়ায় অভিক্ষেপ $${c.ans}$।`,
          steps: [
            `$\\vec{A}\\cdot\\vec{B} = ${c.dot},\\; |\\vec{A}| = ${c.magA}$`,
            `অভিক্ষেপ $= \\frac{${c.dot}}{${c.magA}} = ${c.ans}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v5-plane-len',
    label: 'সমতলে ভেক্টরের দৈর্ঘ্য',
    generate: (stage, rng = Math.random) => {
      const [a, b, c] = pickOne(PYTH_TRIPLES, rng);
      const extra = pickOne([5, 7, 9], rng);
      const plane = pickOne(['XY', 'YZ', 'XZ'] as const, rng);
      const vec =
        plane === 'XY'
          ? `${a}\\hat{i} + ${b}\\hat{j} - ${extra}\\hat{k}`
          : plane === 'YZ'
            ? `${extra}\\hat{i} + ${a}\\hat{j} + ${b}\\hat{k}`
            : `${a}\\hat{i} - ${extra}\\hat{j} + ${b}\\hat{k}`;
      return buildSmartMcq({
        signature: `sv5-pl-${plane}-${a}-${b}`,
        typeId: 5,
        formulaIndex: 1,
        formulaLabel: 'সমতলে দৈর্ঘ্য',
        prompt: `$${plane}$ সমতলে $\\vec{A} = ${vec}$ ভেক্টরটির দৈর্ঘ্য কত একক?`,
        correct: `$${c}$`,
        distractors: [`$${a + b}$`, `$${extra}$`, `$${c + 2}$`],
        explanation: {
          formulaUsed: `$A_{${plane.toLowerCase()}} = \\sqrt{${a}^2 + ${b}^2}$`,
          whyThisValue: `$${plane}$ সমতলের বাইরের উপাংশ বাদ দিয়ে $\\sqrt{${a}^2+${b}^2}=${c}$।`,
          steps: [
            `$${plane}$ সমতলে উপাংশদ্বয় $${a}$ ও $${b}$`,
            `দৈর্ঘ্য $= \\sqrt{${a}^2 + ${b}^2} = ${c}$ একক`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v5-lawn-diff',
    label: 'লনরোলার টানা-ঠেলা ওজন পার্থক্য',
    generate: (stage, rng = Math.random) => {
      const f = pickOne([10, 20, 30, 40, 50], rng);
      const mode = pickOne(['diff', 'push'] as const, rng);
      const ans = mode === 'diff' ? f : f / 2;
      return buildSmartMcq({
        signature: `sv5-lawn-${f}-${mode}`,
        typeId: 5,
        formulaIndex: 2,
        formulaLabel: 'লনরোলার ওজন পার্থক্য',
        prompt:
          mode === 'diff'
            ? `একটি লনরোলারে অনুভূমিকের সাথে $30^\\circ$ কোণে $${f}\\text{ N}$ বল প্রয়োগে টানার ওজন ঠেলা অপেক্ষা কত কম হবে?`
            : `একটি লনরোলারে অনুভূমিকের সাথে $30^\\circ$ কোণে $${f}\\text{ N}$ বল দিয়ে ঠেললে আপাত ওজন প্রকৃত ওজন অপেক্ষা কত বেশি হবে?`,
        correct: `$${ans}\\text{ N}$`,
        distractors: [
          `$${mode === 'diff' ? f / 2 : f}\\text{ N}$`,
          `$${f * 2}\\text{ N}$`,
          `$${Math.round(f * 0.866)}\\text{ N}$`,
        ],
        explanation: {
          formulaUsed: mode === 'diff' ? '$\\Delta W = 2F\\sin\\theta$' : '$\\Delta W = F\\sin\\theta$',
          whyThisValue:
            mode === 'diff'
              ? `টানা ও ঠেলার পার্থক্য $2F\\sin 30^\\circ = F = ${f}\\text{ N}$।`
              : `প্রকৃত ওজন থেকে বৃদ্ধি $F\\sin 30^\\circ = \\frac{F}{2} = ${ans}\\text{ N}$।`,
          steps: [
            mode === 'diff'
              ? `$\\Delta W = 2 \\times ${f} \\times \\frac{1}{2} = ${ans}\\text{ N}$`
              : `$\\Delta W = ${f} \\times \\frac{1}{2} = ${ans}\\text{ N}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v5-orth-comp',
    label: 'লম্ব উপাংশের অপরটি নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const [a, b, c] = pickOne(PYTH_TRIPLES, rng);
      return buildSmartMcq({
        signature: `sv5-oc-${a}-${b}-${c}`,
        typeId: 5,
        formulaIndex: 1,
        formulaLabel: 'লম্ব উপাংশ',
        prompt: `$${c}$ একক মানের একটি ভেক্টরকে দুটি লম্ব উপাংশে বিভক্ত করলে একটির মান $${b}$ একক হয়। অপরটির মান কত?`,
        correct: `$${a}$ একক`,
        distractors: [`$${c - b}$ একক`, `$${a + 2}$ একক`, `$${Math.max(1, a - 1)}$ একক`],
        explanation: {
          formulaUsed: '$A_x = \\sqrt{A^2 - A_y^2}$',
          whyThisValue: `পিথাগোরাস ত্রয়ী $(${a}, ${b}, ${c})$ থেকে অপর উপাংশ $${a}$ একক।`,
          steps: [
            `$A_x = \\sqrt{${c}^2 - ${b}^2} = \\sqrt{${a * a}} = ${a}$ একক`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v5-angle-comp',
    label: 'নির্দিষ্ট কোণে উপাংশ',
    generate: (stage, rng = Math.random) => {
      const f = pickOne([10, 12, 16, 20, 24], rng);
      const deg = pickOne([30, 60] as const, rng);
      const ans = deg === 60 ? `$${f / 2}\\text{ N}$` : `$${f / 2}\\sqrt{3}\\text{ N}$`;
      return buildSmartMcq({
        signature: `sv5-ac-${f}-${deg}`,
        typeId: 5,
        formulaIndex: 1,
        formulaLabel: 'আনুভূমিক উপাংশ',
        prompt: `একটি নৌকায় অনুভূমিকের সাথে $${deg}^\\circ$ কোণে $${f}\\text{ N}$ বল দ্বারা গুণ টানা হলে আনুভূমিক উপাংশ কত?`,
        correct: ans,
        distractors: [
          deg === 60 ? `$${f / 2}\\sqrt{3}\\text{ N}$` : `$${f / 2}\\text{ N}$`,
          `$${f}\\text{ N}$`,
          `$${f / 2}\\sqrt{2}\\text{ N}$`,
        ],
        explanation: {
          formulaUsed: '$F_x = F\\cos\\theta$',
          whyThisValue: `$${f}\\cos ${deg}^\\circ = ${ans.replaceAll('$', '')}$।`,
          steps: [
            `$F_x = ${f} \\times \\cos ${deg}^\\circ = ${ans.replaceAll('$', '')}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v5-vec-comp',
    label: 'ভেক্টর উপাংশ নির্ণয়',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { a: '2\\hat{i}+\\hat{j}-2\\hat{k}', b: '5\\hat{i}-3\\hat{j}+2\\hat{k}', coeff: '\\frac{1}{3}', dot: 3, a2: 9 },
        { a: '\\hat{i}+2\\hat{j}+2\\hat{k}', b: '3\\hat{i}+2\\hat{j}-\\hat{k}', coeff: '\\frac{5}{9}', dot: 5, a2: 9 },
        { a: '3\\hat{i}+4\\hat{j}', b: '5\\hat{i}+5\\hat{j}', coeff: '\\frac{7}{5}', dot: 35, a2: 25 },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv5-vc-${c.dot}-${c.a2}`,
        typeId: 5,
        formulaIndex: 0,
        formulaLabel: 'ভেক্টর উপাংশ',
        prompt: `$\\vec{a} = ${c.a}$ বরাবর $\\vec{b} = ${c.b}$ ভেক্টরের উপাংশ কোনটি?`,
        correct: `$${c.coeff}\\vec{a}$`,
        distractors: [
          `$-${c.coeff}\\vec{a}$`,
          `$\\frac{${c.dot}}{${Math.sqrt(c.a2)}}\\vec{a}$`,
          `$${c.coeff}\\vec{b}$`,
        ],
        explanation: {
          formulaUsed: '$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|^2}\\vec{a}$',
          whyThisValue: `$\\vec{a}\\cdot\\vec{b}=${c.dot}$ ও $|\\vec{a}|^2=${c.a2}$, ফলে $${c.coeff}\\vec{a}$।`,
          steps: [
            `$\\frac{${c.dot}}{${c.a2}}\\vec{a} = ${c.coeff}\\vec{a}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T6: readonly SmartPatternDef[] = [
  {
    id: 'v6-para-angle',
    label: 'দুই বাহু ও কোণ থেকে ক্ষেত্রফল',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([6, 8, 10, 12], rng);
      const b = pickOne([4, 6, 8], rng);
      const deg = pickOne([30, 60, 90] as const, rng);
      const ans =
        deg === 30 ? `$${(a * b) / 2}$` : deg === 60 ? `$${(a * b) / 2}\\sqrt{3}$` : `$${a * b}$`;
      return buildSmartMcq({
        signature: `sv6-pa-${a}-${b}-${deg}`,
        typeId: 6,
        formulaIndex: 0,
        formulaLabel: 'সামান্তরিকের ক্ষেত্রফল',
        prompt: `একটি সামান্তরিকের দুটি সন্নিহিত বাহু $${a}\\text{ m}$ ও $${b}\\text{ m}$ এবং অন্তর্ভুক্ত কোণ $${deg}^\\circ$ হলে ক্ষেত্রফল কত $\\text{m}^2$?`,
        correct: ans,
        distractors: [`$${a * b}$`, `$${(a * b) / 2}$`, `$${(a * b) / 2}\\sqrt{3}$`, `$${(a * b) / 2}\\sqrt{2}$`].filter(
          (x) => x !== ans
        ),
        explanation: {
          formulaUsed: '$\\text{ক্ষেত্রফল} = ab\\sin\\theta$',
          whyThisValue: `$${a}\\times ${b}\\times\\sin ${deg}^\\circ = ${ans.replaceAll('$', '')}\\text{ m}^2$।`,
          steps: [
            `ক্ষেত্রফল $= ${a}\\times ${b}\\times\\sin ${deg}^\\circ = ${ans.replaceAll('$', '')}\\text{ m}^2$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v6-diag-vs-side',
    label: 'কর্ণ বনাম বাহু সামান্তরিক ক্ষেত্রফল',
    generate: (stage, rng = Math.random) => {
      const isDiag = pickOne([true, false], rng);
      const k = pickOne([1, 2, 3], rng);
      const fullArea = 2 * k;
      const ans = isDiag ? `$${k}\\sqrt{2}$` : `$${fullArea}\\sqrt{2}$`;
      return buildSmartMcq({
        signature: `sv6-ds-${isDiag}-${k}`,
        typeId: 6,
        formulaIndex: 0,
        formulaLabel: isDiag ? 'কর্ণ সামান্তরিক ক্ষেত্রফল' : 'বাহু সামান্তরিক ক্ষেত্রফল',
        prompt: `কোনো সামান্তরিকের দুটি ${isDiag ? 'কর্ণ' : 'সন্নিহিত বাহু'} $${k}\\hat{i} - ${k}\\hat{j} + ${k}\\hat{k}$ এবং $\\hat{i} + \\hat{j} - \\hat{k}$ হলে ক্ষেত্রফল কত বর্গ একক?`,
        correct: ans,
        distractors: [
          isDiag ? `$${fullArea}\\sqrt{2}$` : `$${k}\\sqrt{2}$`,
          `$${fullArea}$`,
          `$${k}\\sqrt{3}$`,
        ],
        explanation: {
          formulaUsed: isDiag ? '$\\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$' : '$|\\vec{A}\\times\\vec{B}|$',
          whyThisValue: `ক্রস গুণফলের মান $${fullArea}\\sqrt{2}$; ${isDiag ? 'কর্ণ হওয়ায় অর্ধেক' : 'বাহু হওয়ায় সরাসরি'} ${ans}।`,
          steps: [
            `$|\\vec{A}\\times\\vec{B}| = ${k}\\sqrt{4+4} = ${fullArea}\\sqrt{2}$`,
            isDiag ? `ক্ষেত্রফল $= \\frac{1}{2}(${fullArea}\\sqrt{2}) = ${k}\\sqrt{2}$` : `ক্ষেত্রফল $= ${fullArea}\\sqrt{2}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v6-tri-area',
    label: 'ত্রিভুজের ক্ষেত্রফল (2D)',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([4, 6, 8], rng);
      const b = pickOne([3, 5, 7], rng);
      const area = (a * b) / 2;
      return buildSmartMcq({
        signature: `sv6-tri-${a}-${b}`,
        typeId: 6,
        formulaIndex: 0,
        formulaLabel: 'ত্রিভুজের ক্ষেত্রফল',
        prompt: `$\\vec{A} = ${a}\\hat{i}$ এবং $\\vec{B} = 2\\hat{i} + ${b}\\hat{j}$ একটি ত্রিভুজের সন্নিহিত বাহু হলে ত্রিভুজটির ক্ষেত্রফল কত বর্গ একক?`,
        correct: `$${area}$`,
        distractors: [`$${a * b}$`, `$${area + 4}$`, `$${Math.max(2, area - 2)}$`],
        explanation: {
          formulaUsed: '$\\Delta = \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$',
          whyThisValue: `$|\\vec{A}\\times\\vec{B}| = ${a * b}$, অর্ধেক করলে $${area}$।`,
          steps: [
            `$\\vec{A}\\times\\vec{B} = ${a * b}\\hat{k}$`,
            `$\\Delta = \\frac{1}{2} \\times ${a * b} = ${area}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v6-coplanar',
    label: 'সমতলীয় শর্তে অজানা a',
    generate: (stage, rng = Math.random) => {
      const aVal = pickOne([2, 3, 4, 5, 6], rng);
      // Rows: [1, 1, 1], [1, 2, 0], [0, 1, aVal-?]: det = 1(2a) - 1(a) + 1(1) = a + 1
      // Better: Rows [1, 0, 1], [2, 1, 0], [0, 1, a] => det = 1(a) - 0 + 1(2) = a + 2
      // Let's make det = a - aVal = 0 using [1, 1, 0], [0, 1, 1], [aVal, 0, a]:
      // det = 1(a) - 1(-aVal) = a + aVal -> pick [1, -1, 0], [0, 1, 1], [aVal, 0, a] => 1(a) + 1(-aVal) = a - aVal = 0!
      return buildSmartMcq({
        signature: `sv6-cop-${aVal}`,
        typeId: 6,
        formulaIndex: 1,
        formulaLabel: 'সমতলীয় শর্ত',
        prompt: `$a$-এর কোন মানের জন্য $\\hat{i}-\\hat{j},\\; \\hat{j}+\\hat{k}$ এবং $${aVal}\\hat{i}+a\\hat{k}$ ভেক্টরত্রয় সমতলীয় হবে?`,
        correct: `$${aVal}$`,
        distractors: [`$${-aVal}$`, `$${aVal + 2}$`, `$${aVal - 1}$`],
        explanation: {
          formulaUsed: '$\\vec{A}\\cdot(\\vec{B}\\times\\vec{C}) = 0$',
          whyThisValue: `নির্ণায়ক $a - ${aVal} = 0$ থেকে $a = ${aVal}$।`,
          steps: [
            `$1(a - 0) - (-1)(0 - ${aVal}) + 0 = 0$`,
            `$a - ${aVal} = 0 \\Rightarrow a = ${aVal}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v6-volume',
    label: 'ঘনসামান্তরিকের আয়তন',
    generate: (stage, rng = Math.random) => {
      const p = pickOne([2, 3, 4], rng);
      const q = pickOne([2, 3, 5], rng);
      const r = pickOne([2, 4, 3], rng);
      const vol = p * q * r;
      return buildSmartMcq({
        signature: `sv6-vol-${p}-${q}-${r}`,
        typeId: 6,
        formulaIndex: 1,
        formulaLabel: 'ঘনসামান্তরিকের আয়তন',
        prompt: `$${p}\\hat{i},\\; ${q}\\hat{j}$ এবং $${r}\\hat{k}$ একটি ঘনবস্তুর তিনটি সন্নিহিত ধার হলে এর আয়তন কত ঘন একক?`,
        correct: `$${vol}$`,
        distractors: [`$${p + q + r}$`, `$${vol / 2}$`, `$${vol + 6}$`],
        explanation: {
          formulaUsed: '$V = |\\vec{A}\\cdot(\\vec{B}\\times\\vec{C})|$',
          whyThisValue: `তিনটি পরস্পর লম্ব ধার হওয়ায় আয়তন $= ${p}\\times ${q}\\times ${r} = ${vol}$।`,
          steps: [
            `$V = |(${p}\\hat{i})\\cdot(${q * r}\\hat{i})| = ${vol}$ ঘন একক`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v6-right-tri',
    label: 'সমকোণী ত্রিভুজের অজানা m',
    generate: (stage, rng = Math.random) => {
      const m = pickOne([2, 3, 4], rng);
      // |A|^2 = m^2 + 4, |C|^2 = 9 + 1 + 4 = 14, |B|^2 = m^2 + 18
      // Simpler: A = m i + 2 j, B = 3 i + 4 j (25), C = ... use A=m i, B=3 j, C=5 k? No, need triangle |A|^2+|B|^2=|C|^2
      // Let A = m i + 2 j + k (m^2+5), B = i + 2 j + 2 k (9), C = hypotenuse with |C|^2 = m^2+14
      const c2 = m * m + 5 + 9;
      return buildSmartMcq({
        signature: `sv6-rt-${m}`,
        typeId: 6,
        formulaIndex: 1,
        formulaLabel: 'সমকোণী ত্রিভুজ শর্ত',
        prompt: `একটি ত্রিভুজের তিনটি বাহুর মান $|\\vec{A}|=\\sqrt{m^2+5},\\; |\\vec{B}|=3$ এবং অতিভুজ $|\\vec{C}|=\\sqrt{${c2}}$ হলে ধনাত্মক $m$ কত?`,
        correct: `$${m}$`,
        distractors: [`$${m + 1}$`, `$${m + 2}$`, `$${Math.max(1, m - 1)}$`],
        explanation: {
          formulaUsed: '$|\\vec{A}|^2 + |\\vec{B}|^2 = |\\vec{C}|^2$',
          whyThisValue: `$m^2 + 5 + 9 = ${c2} \\Rightarrow m^2 = ${m * m} \\Rightarrow m = ${m}$।`,
          steps: [
            `$m^2 + 14 = ${c2} \\Rightarrow m^2 = ${m * m} \\Rightarrow m = ${m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T7: readonly SmartPatternDef[] = [
  {
    id: 'v7-rel-1d',
    label: 'একই ও বিপরীত দিকে আপেক্ষিক বেগ',
    generate: (stage, rng = Math.random) => {
      const v1 = pickOne([40, 50, 60, 80], rng);
      const v2 = pickOne([20, 30, 100, 120], rng);
      const same = pickOne([true, false], rng);
      const ans = same ? Math.abs(v2 - v1) : v1 + v2;
      const other = same ? v1 + v2 : Math.abs(v2 - v1);
      return buildSmartMcq({
        signature: `sv7-1d-${v1}-${v2}-${same}`,
        typeId: 7,
        formulaIndex: 0,
        formulaLabel: 'আপেক্ষিক বেগ',
        prompt: `দুটি গাড়ি $${v1}\\text{ km/h}$ ও $${v2}\\text{ km/h}$ বেগে পরস্পর ${same ? 'একই দিকে' : 'বিপরীত দিকে'} চলছে। একটির সাপেক্ষে অপরটির আপেক্ষিক বেগ কত?`,
        correct: `$${ans}\\text{ km/h}$`,
        distractors: [`$${other === ans ? ans + 10 : other}\\text{ km/h}$`, `$${Math.round((v1 + v2) / 2)}\\text{ km/h}$`, `$${ans + 20}\\text{ km/h}$`],
        explanation: {
          formulaUsed: same ? '$v_{\\text{rel}} = |v_2 - v_1|$' : '$v_{\\text{rel}} = v_1 + v_2$',
          whyThisValue: `${same ? 'একই দিকে বিয়োগ' : 'বিপরীত দিকে যোগ'} করলে $${ans}\\text{ km/h}$।`,
          steps: [
            same ? `$|${v2} - ${v1}| = ${ans}\\text{ km/h}$` : `$${v1} + ${v2} = ${ans}\\text{ km/h}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v7-rain-angle',
    label: 'বৃষ্টি ও ছাতার কোণ',
    generate: (stage, rng = Math.random) => {
      const k = pickOne([2, 3, 4, 5], rng);
      const cases = [
        { vm: `${k}`, vr: `${k}`, deg: 45 },
        { vm: `${k}`, vr: `${k}\\sqrt{3}`, deg: 30 },
        { vm: `${k}\\sqrt{3}`, vr: `${k}`, deg: 60 },
      ] as const;
      const c = pickOne(cases, rng);
      const distractors = [30, 45, 60, 90]
        .filter((d) => d !== c.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv7-rain-${k}-${c.deg}`,
        typeId: 7,
        formulaIndex: 0,
        formulaLabel: 'বৃষ্টি–ছাতা কোণ',
        prompt: `বৃষ্টি খাড়া নিচে $${c.vr}\\text{ m s}^{-1}$ বেগে পড়ছে। একজন লোক $${c.vm}\\text{ m s}^{-1}$ বেগে হাঁটলে উল্লম্বের সাথে কত কোণে ছাতা ধরতে হবে?`,
        correct: `$${c.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$\\tan\\theta = \\frac{v_{\\text{man}}}{v_{\\text{rain}}}$',
          whyThisValue: `$\\tan\\theta = \\frac{${c.vm}}{${c.vr}}$ থেকে $\\theta = ${c.deg}^\\circ$।`,
          steps: [
            `$\\tan\\theta = \\frac{${c.vm}}{${c.vr}} \\Rightarrow \\theta = ${c.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v7-min-time',
    label: 'নদী পারাপারের ন্যূনতম সময়',
    generate: (stage, rng = Math.random) => {
      const d = pickOne([600, 1200, 1500, 1800], rng);
      const v = pickOne([6, 12], rng);
      const u = pickOne([3, 4, 5], rng);
      const mins = Math.round(((d / 1000) / v) * 60);
      return buildSmartMcq({
        signature: `sv7-mt-${d}-${v}`,
        typeId: 7,
        formulaIndex: 1,
        formulaLabel: 'ন্যূনতম সময়',
        prompt: `$${d}\\text{ m}$ প্রশস্ত নদীতে স্রোতের বেগ $${u}\\text{ km/h}$ এবং নৌকার বেগ $${v}\\text{ km/h}$। ন্যূনতম কত সময়ে নদী পার হওয়া যাবে?`,
        correct: `$${mins}\\text{ min}$`,
        distractors: [`$${mins + 5}\\text{ min}$`, `$${Math.max(2, mins - 3)}\\text{ min}$`, `$${mins * 2}\\text{ min}$`],
        explanation: {
          formulaUsed: '$t_{\\min} = \\frac{d}{v}$ (স্রোতের বেগ লাগে না)',
          whyThisValue: `$\\frac{${d / 1000}\\text{ km}}{${v}\\text{ km/h}} \\times 60 = ${mins}\\text{ min}$।`,
          steps: [
            `$d = ${d / 1000}\\text{ km}$`,
            `$t_{\\min} = \\frac{${d / 1000}}{${v}} \\times 60 = ${mins}\\text{ min}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v7-straight-angle',
    label: 'সোজাসুজি নদী পারের কোণ',
    generate: (stage, rng = Math.random) => {
      const cases = [
        { u: '2', v: '4', deg: 120, r: '-\\frac{1}{2}' },
        { u: '3', v: '6', deg: 120, r: '-\\frac{1}{2}' },
        { u: 'u', v: '\\sqrt{2}u', deg: 135, r: '-\\frac{1}{\\sqrt{2}}' },
        { u: '\\sqrt{3}', v: '2', deg: 150, r: '-\\frac{\\sqrt{3}}{2}' },
      ] as const;
      const c = pickOne(cases, rng);
      const distractors = [90, 120, 135, 150]
        .filter((d) => d !== c.deg)
        .map((d) => `$${d}^\\circ$`);
      return buildSmartMcq({
        signature: `sv7-sa-${c.deg}-${c.u}`,
        typeId: 7,
        formulaIndex: 2,
        formulaLabel: 'সোজাসুজি পার কোণ',
        prompt: `নদীতে স্রোতের বেগ $${c.u}$ এবং সাঁতারুর বেগ $${c.v}$ হলে ঠিক বিপরীত পাড়ে পৌঁছাতে স্রোতের সাথে কত কোণে সাঁতার কাটতে হবে?`,
        correct: `$${c.deg}^\\circ$`,
        distractors,
        explanation: {
          formulaUsed: '$\\cos\\alpha = -\\frac{u}{v}$',
          whyThisValue: `$\\cos\\alpha = ${c.r}$ হওয়ায় $\\alpha = ${c.deg}^\\circ$।`,
          steps: [
            `$\\cos\\alpha = -\\frac{${c.u}}{${c.v}} = ${c.r} \\Rightarrow \\alpha = ${c.deg}^\\circ$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v7-straight-time',
    label: 'ন্যূনতম দূরত্বে পারাপারের সময়',
    generate: (stage, rng = Math.random) => {
      const [u, w, v] = pickOne(
        [
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
        ] as const,
        rng
      );
      const t = pickOne([10, 20, 25, 30], rng);
      const d = w * t;
      return buildSmartMcq({
        signature: `sv7-st-${u}-${v}-${t}`,
        typeId: 7,
        formulaIndex: 2,
        formulaLabel: 'সোজাসুজি পারের সময়',
        prompt: `$${d}\\text{ m}$ প্রশস্ত নদীতে স্রোত $${u}\\text{ m s}^{-1}$ ও নৌকা $${v}\\text{ m s}^{-1}$। ন্যূনতম দূরত্বে নদী পার হতে কত সময় লাগবে?`,
        correct: `$${t}\\text{ s}$`,
        distractors: [`$${Math.round(d / v)}\\text{ s}$`, `$${t + 10}\\text{ s}$`, `$${Math.round(d / u)}\\text{ s}$`],
        explanation: {
          formulaUsed: '$t = \\frac{d}{\\sqrt{v^2 - u^2}}$',
          whyThisValue: `লম্ব লব্ধি বেগ $\\sqrt{${v}^2-${u}^2}=${w}\\text{ m s}^{-1}$, তাই সময় $${t}\\text{ s}$।`,
          steps: [
            `$w = \\sqrt{${v}^2 - ${u}^2} = ${w}\\text{ m s}^{-1}$`,
            `$t = \\frac{${d}}{${w}} = ${t}\\text{ s}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v7-drift',
    label: 'ন্যূনতম সময়ে পার্শ্ব-সরণ (Drift)',
    generate: (stage, rng = Math.random) => {
      const u = pickOne([2, 3, 4], rng);
      const v = pickOne([4, 5, 6], rng);
      const t = pickOne([20, 30, 50], rng);
      const d = v * t;
      const x = u * t;
      return buildSmartMcq({
        signature: `sv7-dr-${u}-${v}-${t}`,
        typeId: 7,
        formulaIndex: 1,
        formulaLabel: 'পার্শ্ব-সরণ',
        prompt: `$${d}\\text{ m}$ প্রশস্ত নদীতে স্রোত $${u}\\text{ m s}^{-1}$। একজন সাঁতারু $${v}\\text{ m s}^{-1}$ বেগে স্রোতের লম্ব বরাবর রওনা হলে অপর পাড়ে কত মিটার দূরে পৌঁছাবে?`,
        correct: `$${x}\\text{ m}$`,
        distractors: [`$${d}\\text{ m}$`, `$${x + 40}\\text{ m}$`, `$${Math.max(10, x - 20)}\\text{ m}$`],
        explanation: {
          formulaUsed: '$t = \\frac{d}{v},\\quad x = u\\cdot t$',
          whyThisValue: `পার হতে সময় $${t}\\text{ s}$, এই সময়ে স্রোত তাকে $${u}\\times ${t}=${x}\\text{ m}$ ভাসিয়ে নেয়।`,
          steps: [
            `$t = \\frac{${d}}{${v}} = ${t}\\text{ s}$`,
            `$x = ${u} \\times ${t} = ${x}\\text{ m}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const SMART_T8: readonly SmartPatternDef[] = [
  {
    id: 'v8-div-linear',
    label: 'রৈখিক ভেক্টরের ডাইভারজেন্স',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([2, 3, 4, 5], rng);
      const b = pickOne([-3, -2, 2, 4], rng);
      const c = pickOne([1, 3, -2, 5], rng);
      const div = a + b + c;
      return buildSmartMcq({
        signature: `sv8-dl-${a}-${b}-${c}`,
        typeId: 8,
        formulaIndex: 0,
        formulaLabel: 'ডাইভারজেন্স',
        prompt: `$\\vec{F} = (${a}x + y)\\hat{i} + (x ${b >= 0 ? '+' : '-'} ${Math.abs(b)}y)\\hat{j} ${c >= 0 ? '+' : '-'} ${Math.abs(c)}z\\hat{k}$ এর ডাইভারজেন্স কত?`,
        correct: `$${div}$`,
        distractors: [`$${div + 2}$`, `$${div - 3}$`, `$${a * b * c === div ? div + 5 : a * b * c}$`],
        explanation: {
          formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{F} = \\frac{\\partial F_x}{\\partial x}+\\frac{\\partial F_y}{\\partial y}+\\frac{\\partial F_z}{\\partial z}$',
          whyThisValue: `আংশিক অন্তরীকরণের যোগফল $${a} + (${b}) + (${c}) = ${div}$।`,
          steps: [
            `$\\vec{\\nabla}\\cdot\\vec{F} = ${a} + (${b}) + (${c}) = ${div}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v8-solenoidal',
    label: 'সলিডয়ডাল শর্তে অজানা a',
    generate: (stage, rng = Math.random) => {
      const b = pickOne([2, 3, 4], rng);
      const c = pickOne([-5, -7, 3, 5], rng);
      const a = -(b + c);
      return buildSmartMcq({
        signature: `sv8-sol-${a}-${b}-${c}`,
        typeId: 8,
        formulaIndex: 0,
        formulaLabel: 'সলিডয়ডাল শর্ত',
        prompt: `$a$-এর মান কত হলে $\\vec{F} = ax\\hat{i} + ${b}y\\hat{j} ${c >= 0 ? '+' : '-'} ${Math.abs(c)}z\\hat{k}$ ভেক্টরটি সলিডয়ডাল (Solenoidal) হবে?`,
        correct: `$${a}$`,
        distractors: [`$${-a === a ? a + 2 : -a}$`, `$${a + 3}$`, `$${a - 2}$`],
        explanation: {
          formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{F} = 0$',
          whyThisValue: `$a + ${b} + (${c}) = 0$ সমাধান করলে $a = ${a}$।`,
          steps: [
            `$a + (${b + c}) = 0 \\Rightarrow a = ${a}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v8-div-point',
    label: 'নির্দিষ্ট বিন্দুতে ডাইভারজেন্স',
    generate: (stage, rng = Math.random) => {
      const k1 = pickOne([1, 2, 3], rng);
      const k2 = pickOne([2, 3], rng);
      // F = k1 x^2 i + k2 y^2 j + 2 z k => div = 2*k1*x + 2*k2*y + 2 at (1, 1, 1)
      const val = 2 * k1 + 2 * k2 + 2;
      return buildSmartMcq({
        signature: `sv8-pt-${k1}-${k2}`,
        typeId: 8,
        formulaIndex: 0,
        formulaLabel: 'বিন্দুতে ডাইভারজেন্স',
        prompt: `$(1, 1, 1)$ বিন্দুতে $\\vec{F} = ${k1}x^2\\hat{i} + ${k2}y^2\\hat{j} + 2z\\hat{k}$ ভেক্টরের ডাইভারজেন্স কত?`,
        correct: `$${val}$`,
        distractors: [`$${k1 + k2 + 2}$`, `$${val + 2}$`, `$${val - 4}$`],
        explanation: {
          formulaUsed: '$\\vec{\\nabla}\\cdot\\vec{F} = 2k_1 x + 2k_2 y + 2$',
          whyThisValue: `$(1,1,1)$ বিন্দুতে মান বসালে $${2 * k1} + ${2 * k2} + 2 = ${val}$।`,
          steps: [
            `$\\vec{\\nabla}\\cdot\\vec{F} = ${2 * k1}x + ${2 * k2}y + 2$`,
            `$(1,1,1)$ বিন্দুতে $= ${2 * k1} + ${2 * k2} + 2 = ${val}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v8-accel',
    label: 'অবস্থান ভেক্টর থেকে ত্বরণ',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([2, 3, 4], rng);
      const b = pickOne([3, 4, 6], rng);
      // r = a t^2 i + b t^2 j -> accel = 2a i + 2b j or single axis
      const [x, y, z] = pickOne(
        [
          [3, 4, 5],
          [6, 8, 10],
        ] as const,
        rng
      );
      // r = (x/2)t^2 i + (y/2)t^2 j -> better integer: r = x t^2 i + y t^2 j => a = 2x i + 2y j => |a| = 2z
      const mag = 2 * z;
      return buildSmartMcq({
        signature: `sv8-acc-${x}-${y}-${a}-${b}`,
        typeId: 8,
        formulaIndex: 2,
        formulaLabel: 'অবস্থান থেকে ত্বরণ',
        prompt: `একটি কণার অবস্থান $\\vec{r} = (${x}t^2 + ${a}t)\\hat{i} + ${y}t^2\\hat{j}$। কণাটির ত্বরণের মান কত?`,
        correct: `$${mag}$`,
        distractors: [`$${z}$`, `$${2 * (x + y)}$`, `$${mag + 4}$`],
        explanation: {
          formulaUsed: '$\\vec{a} = \\frac{d^2\\vec{r}}{dt^2}$',
          whyThisValue: `$\\vec{a} = ${2 * x}\\hat{i} + ${2 * y}\\hat{j}$, যার মান $2\\sqrt{${x}^2+${y}^2} = ${mag}$।`,
          steps: [
            `$\\vec{v} = (${2 * x}t+${a})\\hat{i} + ${2 * y}t\\hat{j}$`,
            `$\\vec{a} = ${2 * x}\\hat{i} + ${2 * y}\\hat{j} \\Rightarrow |\\vec{a}| = ${mag}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v8-grad',
    label: 'স্কেলার ক্ষেত্রের গ্র্যাডিয়েন্ট',
    generate: (stage, rng = Math.random) => {
      const a = pickOne([2, 3], rng);
      const b = pickOne([2, 4], rng);
      const c = pickOne([1, 3], rng);
      // phi = a x^2 + b y + c z at (1, 1, 1) => grad = 2a i + b j + c k
      return buildSmartMcq({
        signature: `sv8-gr-${a}-${b}-${c}`,
        typeId: 8,
        formulaIndex: 2,
        formulaLabel: 'গ্র্যাডিয়েন্ট',
        prompt: `$(1, 1, 1)$ বিন্দুতে $\\phi = ${a}x^2 + ${b}y + ${c}z$ স্কেলার ক্ষেত্রটির গ্র্যাডিয়েন্ট ($\\vec{\\nabla}\\phi$) কত?`,
        correct: `$${2 * a}\\hat{i} + ${b}\\hat{j} + ${c}\\hat{k}$`,
        distractors: [
          `$${a}\\hat{i} + ${b}\\hat{j} + ${c}\\hat{k}$`,
          `$${2 * a + b + c}$`,
          `$${2 * a}\\hat{i} - ${b}\\hat{j} + ${c}\\hat{k}$`,
        ],
        explanation: {
          formulaUsed: '$\\vec{\\nabla}\\phi = \\frac{\\partial\\phi}{\\partial x}\\hat{i}+\\frac{\\partial\\phi}{\\partial y}\\hat{j}+\\frac{\\partial\\phi}{\\partial z}\\hat{k}$',
          whyThisValue: `আংশিক অন্তরীকরণ করে $(1,1,1)$ বসালে $${2 * a}\\hat{i}+${b}\\hat{j}+${c}\\hat{k}$।`,
          steps: [
            `$\\vec{\\nabla}\\phi = ${2 * a}x\\hat{i} + ${b}\\hat{j} + ${c}\\hat{k}$`,
            `$(1,1,1)$ বিন্দুতে $= ${2 * a}\\hat{i} + ${b}\\hat{j} + ${c}\\hat{k}$`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'v8-identities',
    label: 'ভেক্টর ক্যালকুলাস অভেদ ও তাৎপর্য',
    generate: (stage, rng = Math.random) => {
      const cases = [
        {
          q: 'সংরক্ষণশীল (Conservative) বল ক্ষেত্র $\\vec{F}$ এর ক্ষেত্রে কোনটি সর্বদা সত্য?',
          ans: '$\\vec{\\nabla}\\times\\vec{F} = 0$',
          wrong: ['$\\vec{\\nabla}\\cdot\\vec{F} = 0$', '$\\vec{\\nabla}\\times\\vec{F} = 1$', '$\\vec{\\nabla}\\cdot\\vec{F} > 0$'],
        },
        {
          q: 'কোনো ভেক্টর ক্ষেত্র সলিডয়ডাল (Solenoidal) হওয়ার শর্ত কোনটি?',
          ans: '$\\vec{\\nabla}\\cdot\\vec{F} = 0$',
          wrong: ['$\\vec{\\nabla}\\times\\vec{F} = 0$', '$\\vec{\\nabla}\\cdot\\vec{F} = 3$', '$\\vec{\\nabla}\\phi = 0$'],
        },
        {
          q: 'যেকোনো ভেক্টর ক্ষেত্র $\\vec{A}$-এর জন্য $\\vec{\\nabla}\\cdot(\\vec{\\nabla}\\times\\vec{A})$ এর মান কত?',
          ans: '$0$',
          wrong: ['$1$', '$3$', '$|\\vec{A}|$'],
        },
      ] as const;
      const c = pickOne(cases, rng);
      return buildSmartMcq({
        signature: `sv8-id-${c.ans}`,
        typeId: 8,
        formulaIndex: 1,
        formulaLabel: 'ভেক্টর ক্যালকুলাস অভেদ',
        prompt: c.q,
        correct: c.ans,
        distractors: c.wrong,
        explanation: {
          formulaUsed: 'সলিডয়ডাল $\\iff \\vec{\\nabla}\\cdot\\vec{F}=0$, সংরক্ষণশীল $\\iff \\vec{\\nabla}\\times\\vec{F}=0$',
          whyThisValue: `সংজ্ঞা ও ভেক্টর অভেদ অনুযায়ী সঠিক উত্তর ${c.ans}।`,
          steps: [
            `কার্লের ডাইভারজেন্স সর্বদা শূন্য এবং সংরক্ষণশীল ক্ষেত্রের কার্ল শূন্য।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

export const CH02_VECTOR_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  1: SMART_T1,
  2: SMART_T2,
  3: SMART_T3,
  4: SMART_T4,
  5: SMART_T5,
  6: SMART_T6,
  7: SMART_T7,
  8: SMART_T8,
};
