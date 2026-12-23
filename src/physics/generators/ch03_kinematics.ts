import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartStage,
  TypeGenerator,
} from '../types';
import {
  buildSmartMcq,
  buildStaticDeck,
  pickOne,
  type StaticMcqSpec,
} from './helpers';

/**
 * Physics 1st Paper — Chapter 03: গতিবিদ্যা (Kinematics)
 * 76 verified real Varsity 'A' Unit MCQs sourced exclusively from 03_গতিবিদ্যা.md
 * (ZERO Agri GST / BAU / SAU / CVASU / BSMRAU, ZERO image-only questions).
 * + 42 calculator-free 3-stage Smart Practice patterns (7 types × 6 patterns).
 */

const T17_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 0,
    formulaLabel: 'প্রসঙ্গ ও স্থানাংক কাঠামো',
    sourceTag: 'JU A 11-12',
    prompt: 'বস্তুর অবস্থান বা গতি বর্ণনার জন্য যে স্থানাংক ব্যবস্থা গ্রহণ করা হয়, তাকে বলে—',
    options: ['নির্দেশ বিন্দু', 'নির্দেশ কাঠামো', 'স্থানাংক কাঠামো', 'রূপান্তর বিধি'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'অবস্থান ও গতি বর্ণনার স্থানাংক ব্যবস্থা = স্থানাংক কাঠামো',
      whyThisValue: 'স্থানাংক ব্যবস্থা ব্যবহার করে কোনো বস্তুর সুনির্দিষ্ট অবস্থান নির্দেশ করা হয়।',
      steps: ['কোনো বস্তুর অবস্থান বা গতি বর্ণনায় গৃহীত অক্ষ ও স্থানাংক ব্যবস্থাকে স্থানাংক কাঠামো বলে।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 2,
    formulaLabel: 'তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$',
    sourceTag: 'GST A 25-26',
    prompt: 'একটি গতিশীল বস্তুর সরণের সমীকরণ $x = (4t^2 + 3t)\\text{ m}$ হলে $2\\text{ s}$ পর বস্তুটির বেগ কত?',
    options: ['$3\\text{ ms}^{-1}$', '$8\\text{ ms}^{-1}$', '$19\\text{ ms}^{-1}$', '$22\\text{ ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\frac{dx}{dt}$',
      whyThisValue: '$t^n$-এর অন্তরীকরণ $nt^{n-1}$ নিয়মে $x$-কে $t$-এর সাপেক্ষে অন্তরীকরণ করে $t=2$ বসাতে হবে।',
      steps: [
        '$v = \\frac{d}{dt}(4t^2 + 3t) = 8t + 3$',
        '$t = 2\\text{ s}$ বসিয়ে পাই, $v = 8(2) + 3 = 19\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q03',
    formulaIndex: 2,
    formulaLabel: 'তাৎক্ষণিক বেগ ও একক রূপান্তর',
    sourceTag: 'CU A 25-26',
    prompt: 'একটি গতিশীল বস্তুর সরণের সমীকরণ $x = (4t^2 + 10t)\\text{ m}$ হলে $0.5\\text{ min}$ পর বস্তুটির বেগ কত?',
    options: ['$14\\text{ ms}^{-1}$', '$250\\text{ ms}^{-1}$', '$240\\text{ ms}^{-1}$', '$4\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = \\frac{dx}{dt}$, $t = 0.5\\text{ min} = 30\\text{ s}$',
      whyThisValue: 'মিনিটকে সেকেন্ডে না নিলে ভুল উত্তর আসে; $t = 30\\text{ s}$ বসাতে হবে।',
      steps: [
        '$v = \\frac{d}{dt}(4t^2 + 10t) = 8t + 10$',
        '$t = 0.5 \\times 60 = 30\\text{ s} \\Rightarrow v = 8(30) + 10 = 250\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q04',
    formulaIndex: 0,
    formulaLabel: 'পূর্ণ বৃত্তে দ্রুতি বনাম সরণ',
    sourceTag: 'JU 25-26',
    prompt: 'একটি বস্তু $t$ সময়ে $r$ ব্যাসার্ধের বৃত্তাকার পথে একবার ঘুরে আসে। বস্তুটির দ্রুতি ও সরণের পার্থক্য কত?',
    options: ['$0$', '$2\\pi r$', '$\\frac{2\\pi r}{t}$', '$2\\pi$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'দ্রুতি $= \\frac{2\\pi r}{t}$, পূর্ণ ঘূর্ণনে সরণ $= 0$',
      whyThisValue: 'আদি ও শেষ বিন্দু একই হওয়ায় সরণ (ও গড় বেগ) শূন্য; তাই পার্থক্য দ্রুতির সমান।',
      steps: [
        'পূর্ণ চক্রে অতিক্রান্ত দূরত্ব $= 2\\pi r \\Rightarrow$ দ্রুতি $= \\frac{2\\pi r}{t}$।',
        'সরণ $= 0$ হওয়ায় পার্থক্য $= \\frac{2\\pi r}{t} - 0 = \\frac{2\\pi r}{t}$।',
      ],
    },
  },
  {
    id: 'q05',
    formulaIndex: 2,
    formulaLabel: 'তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$',
    sourceTag: 'JU 25-26',
    prompt: 'একটি গতিশীল বস্তুর কোনো মুহূর্তের সরণ $x = (4t^2 + 5t + 9)\\text{ m}$। $3\\text{ s}$ পরে বস্তুটির বেগ কত হবে?',
    options: ['$38\\text{ ms}^{-1}$', '$29\\text{ ms}^{-1}$', '$41\\text{ ms}^{-1}$', '$50\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = \\frac{dx}{dt}$',
      whyThisValue: 'ধ্রুবক $9$-এর অন্তরীকরণ $0$ হয়ে যায়।',
      steps: [
        '$v = \\frac{d}{dt}(4t^2 + 5t + 9) = 8t + 5$',
        '$t = 3\\text{ s}$ বসিয়ে পাই, $v = 8(3) + 5 = 29\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q06',
    formulaIndex: 2,
    formulaLabel: 'তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$',
    sourceTag: 'RU C 23-24',
    prompt: 'একটি গতিশীল বস্তুর সরণ $x = (t^2 + 3t)\\text{ m}$ হলে $2\\text{ s}$ পরে বস্তুটির বেগ কত?',
    options: ['$7\\text{ ms}^{-1}$', '$10\\text{ ms}^{-1}$', '$8\\text{ ms}^{-1}$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v = \\frac{dx}{dt}$',
      whyThisValue: 'প্রথম অন্তরীকরণ $2t + 3$-এ $t = 2$ বসালে তাৎক্ষণিক বেগ পাওয়া যায়।',
      steps: [
        '$v = \\frac{d}{dt}(t^2 + 3t) = 2t + 3$',
        '$t = 2\\text{ s}$ বসিয়ে পাই, $v = 2(2) + 3 = 7\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q07',
    formulaIndex: 2,
    formulaLabel: 'তাৎক্ষণিক বেগের সংজ্ঞা',
    sourceTag: 'RU C 21-22',
    prompt: 'কোনটি তাৎক্ষণিক বেগের জন্য সঠিক সূত্র?',
    options: ['$v = \\frac{dx}{dt}$', '$v = \\frac{x}{t}$', '$v = \\frac{t}{x}$', '$v = xt$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}$',
      whyThisValue: 'অতি ক্ষুদ্র সময়ের ব্যবধানে সরণের পরিবর্তনের হারই তাৎক্ষণিক বেগ।',
      steps: ['তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$, যেখানে $\\frac{x}{t}$ হলো গড় বেগ।'],
    },
  },
  {
    id: 'q08',
    formulaIndex: 0,
    formulaLabel: 'বদ্ধ পথে সরণ শূন্য',
    sourceTag: 'CU A 16-17',
    prompt: 'একজন ভর্তি পরীক্ষার্থী ঢাকা থেকে চট্টগ্রাম বিশ্ববিদ্যালয়ে এসে ভর্তি পরীক্ষা দিয়ে আবার ঢাকায় ফিরে গেল। সড়কপথে ঢাকা থেকে চট্টগ্রাম বিশ্ববিদ্যালয়ের দূরত্ব $265\\text{ km}$। উক্ত পরীক্ষার্থীর সরণ কত?',
    options: ['$365\\text{ km}$', '$0\\text{ km}$', '$265\\sqrt{2}\\text{ km}$', '$\\frac{265}{\\sqrt{2}}\\text{ km}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'সরণ = শেষ অবস্থান $-$ আদি অবস্থান',
      whyThisValue: 'আদি ও শেষ অবস্থান একই বিন্দু (ঢাকা) হলে সরণ শূন্য হয়।',
      steps: ['পরীক্ষার্থী ঢাকা থেকে যাত্রা করে পুনরায় ঢাকায় ফিরে আসায় মোট সরণ $= 0\\text{ km}$।'],
    },
  },
  {
    id: 'q09',
    formulaIndex: 1,
    formulaLabel: 'সমান দূরত্বে গড় দ্রুতি',
    sourceTag: 'RU C 20-21',
    prompt: 'একজন ছাত্র $4\\text{ ms}^{-1}$ বেগে স্কুলে গেল এবং $6\\text{ ms}^{-1}$ বেগে স্কুল থেকে ফিরল। গড় দ্রুতি কত?',
    options: ['$10\\text{ ms}^{-1}$', '$4.8\\text{ ms}^{-1}$', '$5.6\\text{ ms}^{-1}$', '$5\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\bar{v} = \\frac{2v_1v_2}{v_1 + v_2}$',
      whyThisValue: 'যাওয়া-আসার দূরত্ব সমান হওয়ায় গাণিতিক গড় $(4+6)/2=5$ নয়, হারমোনিক গড় নিতে হবে।',
      steps: [
        '$\\bar{v} = \\frac{2 \\times 4 \\times 6}{4 + 6} = \\frac{48}{10} = 4.8\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: 'সমান দূরত্বে গড় গতিবেগ',
    sourceTag: 'RU C 16-17',
    prompt: 'এক ব্যক্তি কোনো স্থানে যাওয়ার সময় ঘণ্টায় $4$ মাইল বেগে যায় এবং আসার সময় ঘণ্টায় $3$ মাইল বেগে ফেরত আসে। তার গড় গতিবেগ কত?',
    options: [
      '$\\frac{12}{5}$ মাইল/ঘণ্টা',
      '$\\frac{24}{5}$ মাইল/ঘণ্টা',
      '$\\frac{12}{7}$ মাইল/ঘণ্টা',
      '$\\frac{24}{7}$ মাইল/ঘণ্টা',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\bar{v} = \\frac{2v_1v_2}{v_1 + v_2}$',
      whyThisValue: 'দুই দিকের পথের দৈর্ঘ্য সমান হওয়ায় সরাসরি হারমোনিক গড় সূত্র প্রযোজ্য।',
      steps: [
        '$\\bar{v} = \\frac{2 \\times 4 \\times 3}{4 + 3} = \\frac{24}{7}$ মাইল/ঘণ্টা।',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'বিপরীত দিকের সরণে গড় বেগ',
    sourceTag: 'DU A 12-13',
    prompt: 'একটি গাড়ি সোজা উত্তর দিকে $90\\text{ m}$ পথ $15\\text{ s}$ সময়ে অতিক্রম করে। পরবর্তীতে দ্রুত ঘুরে দক্ষিণ দিকে $40\\text{ m}$ দূরত্ব $5\\text{ s}$ সময়ে অতিক্রম করে। এই $20\\text{ s}$ সময়কালে গাড়িটির গড় বেগের মান কত?',
    options: ['$2.5\\text{ ms}^{-1}$', '$5.0\\text{ ms}^{-1}$', '$6.5\\text{ ms}^{-1}$', '$7.0\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\bar{v} = \\frac{\\text{মোট সরণ}}{\\text{মোট সময়}}$',
      whyThisValue: 'উত্তর ও দক্ষিণ বিপরীত দিক হওয়ায় নিট সরণ $90 - 40 = 50\\text{ m}$ হবে।',
      steps: [
        'মোট সরণ $= 90 - 40 = 50\\text{ m}$, মোট সময় $= 15 + 5 = 20\\text{ s}$।',
        'গড় বেগ $= \\frac{50}{20} = 2.5\\text{ ms}^{-1}$।',
      ],
    },
  },
];

const T18_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 2,
    formulaLabel: '$t$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব',
    sourceTag: 'FET 23-24',
    prompt: 'মুক্তভাবে পড়ন্ত কোনো বস্তু চতুর্থ সেকেন্ডে কত দূরত্ব অতিক্রম করবে?',
    options: ['$78.4\\text{ m}$', '$44.1\\text{ m}$', '$39.2\\text{ m}$', '$34.3\\text{ m}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$s_{th} = u + \\frac{1}{2}g(2t - 1)$',
      whyThisValue: 'মুক্তভাবে পড়ন্ত বস্তুর $u = 0$ ও $t = 4$ বসালে ৪র্থ সেকেন্ডের দূরত্ব পাওয়া যায়।',
      steps: [
        '$s_4 = 0 + \\frac{1}{2} \\times 9.8 \\times (2 \\times 4 - 1) = 4.9 \\times 7 = 34.3\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q02',
    formulaIndex: 0,
    formulaLabel: 'সমত্বরণ ও সমবেগে মোট দূরত্ব',
    sourceTag: 'KhU B 25-26',
    prompt: '$10\\text{ N}$ এর একটি বল $2\\text{ kg}$ ভর বিশিষ্ট একটি স্থির বস্তুর ওপর ক্রিয়া করে। যদি $4\\text{ s}$ পরে বলের ক্রিয়া বন্ধ হয়ে যায়, তবে প্রথম থেকে $8\\text{ s}$ পরে বস্তুটি কত দূরে যাবে?',
    options: ['$120\\text{ m}$', '$119\\text{ m}$', '$121\\text{ m}$', '$112\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a = \\frac{F}{m}$, $s_1 = \\frac{1}{2}at_1^2$, $s_2 = vt_2$',
      whyThisValue: 'প্রথম $4\\text{ s}$ সমত্বরণে এবং পরের $4\\text{ s}$ অর্জিত সমবেগে চলবে।',
      steps: [
        '$a = \\frac{10}{2} = 5\\text{ ms}^{-2}$, $v = at_1 = 5 \\times 4 = 20\\text{ ms}^{-1}$।',
        '$s_1 = \\frac{1}{2}(5)(4^2) = 40\\text{ m}$, $s_2 = 20 \\times 4 = 80\\text{ m}$।',
        'মোট দূরত্ব $s = 40 + 80 = 120\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q03',
    formulaIndex: 0,
    formulaLabel: 'সমত্বরণে গতির সূত্র',
    sourceTag: 'JU 25-26',
    prompt: 'সরলরেখায় সমত্বরণে চলমান বস্তুর গতির সূত্র কোনটি?',
    options: ['$v = u + ft$', '$s = ut - \\frac{1}{2}ft^2$', '$v^2 = u^2 - 2fs$', '$v = u - ft$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v = u + ft$ (এখানে $f$ = ধনাত্মক ত্বরণ)',
      whyThisValue: 'সমত্বরণে বেগ বৃদ্ধি পায় বলে ধনাত্মক চিহ্ন ($+$) থাকে; অন্য তিনটি সমমন্দনের সূত্র।',
      steps: ['সমত্বরণ $f$ হলে সঠিক সমীকরণ $v = u + ft$।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 2,
    formulaLabel: 'দুই $t$-তম সেকেন্ড থেকে ত্বরণ',
    sourceTag: 'FET 22-23',
    prompt: 'একটি কণা $11\\text{th}$ সেকেন্ডে $720\\text{ cm}$ এবং $15\\text{th}$ সেকেন্ডে $960\\text{ cm}$ দূরত্ব অতিক্রম করলে কণাটির ত্বরণ কত?',
    options: ['$30\\text{ cm/s}^2$', '$40\\text{ cm/s}^2$', '$50\\text{ cm/s}^2$', '$60\\text{ cm/s}^2$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$a = \\frac{s_{n_2} - s_{n_1}}{n_2 - n_1}$',
      whyThisValue: 'পরপর দুটি তম-সেকেন্ডের দূরত্বের পার্থক্য প্রতি সেকেন্ডে ত্বরণ $a$ হারে বাড়ে।',
      steps: [
        '$a = \\frac{960 - 720}{15 - 11} = \\frac{240}{4} = 60\\text{ cm/s}^2$।',
      ],
    },
  },
  {
    id: 'q05',
    formulaIndex: 0,
    formulaLabel: 'গড় বেগে থামার দূরত্ব',
    sourceTag: 'FET 21-22',
    prompt: 'একটি গাড়ির বেগ প্রতি ঘণ্টায় $90\\text{ km}$। চালক ব্রেক ধরে গাড়িটিকে $0.5\\text{ min}$-এ থামায়। গাড়িটিকে থামাতে অতিক্রান্ত দূরত্ব কোনটির সবচেয়ে কাছাকাছি?',
    options: ['$780\\text{ m}$', '$390\\text{ m}$', '$1110\\text{ m}$', '$738\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$s = \\frac{u + v}{2}t$',
      whyThisValue: '$u = 90/3.6 = 25\\text{ ms}^{-1}$, $v = 0$, $t = 30\\text{ s}$ বসালে $375\\text{ m}$ আসে যার নিকটতম অপশন $390\\text{ m}$।',
      steps: [
        '$u = \\frac{90}{3.6} = 25\\text{ ms}^{-1}$, $t = 0.5 \\times 60 = 30\\text{ s}$।',
        '$s = \\frac{25 + 0}{2} \\times 30 = 375\\text{ m} \\approx 390\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q06',
    formulaIndex: 1,
    formulaLabel: 'বেগ ও দূরত্বের সমানুপাতিকতা',
    sourceTag: 'RU C 21-22',
    prompt: 'স্থিরাবস্থা থেকে সমত্বরণে গতিশীল কোনো বস্তুর শেষবেগ অতিক্রান্ত দূরত্বের—',
    options: ['সমান', 'বর্গমূলের ব্যস্তানুপাতিক', 'বর্গের বর্গমূলের সমানুপাতিক', 'বর্গমূলের সমানুপাতিক'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$v^2 = 2as \\Rightarrow v \\propto \\sqrt{s}$',
      whyThisValue: '$u = 0$ ও $a$ ধ্রুব হলে $v^2 \\propto s$, অর্থাৎ $v \\propto \\sqrt{s}$।',
      steps: ['$v^2 = 0 + 2as \\Rightarrow v = \\sqrt{2as} \\Rightarrow v \\propto \\sqrt{s}$।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 0,
    formulaLabel: 'সরণ সমীকরণ থেকে ত্বরণ',
    sourceTag: 'JU A 23-24',
    prompt: '$1\\text{ kg}$ ভরের একটি বস্তু $1\\text{ m}$ ব্যাসার্ধের গোলকের কেন্দ্র থেকে $2\\text{ ms}^{-1}$ আদিবেগে যাত্রা শুরু করে $2\\text{ s}$-এ পৃষ্ঠে পৌঁছালো। বস্তুর ত্বরণ কত ছিল?',
    options: ['$50\\text{ ms}^{-2}$', '$-1.5\\text{ ms}^{-2}$', '$10\\text{ ms}^{-2}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$s = ut + \\frac{1}{2}at^2$',
      whyThisValue: '$s = 1\\text{ m}$, $u = 2\\text{ ms}^{-1}$, $t = 2\\text{ s}$ বসিয়ে $a$ নির্ণয় করতে হবে।',
      steps: [
        '$1 = 2(2) + \\frac{1}{2}a(2^2) \\Rightarrow 1 = 4 + 2a$',
        '$2a = -3 \\Rightarrow a = -1.5\\text{ ms}^{-2}$।',
      ],
    },
  },
  {
    id: 'q08',
    formulaIndex: 0,
    formulaLabel: 'সমত্বরণে শেষবেগ $v = u + at$',
    sourceTag: 'JU A 18-19',
    prompt: 'একটি গাড়ি সরলরেখা বরাবর চলে একটি বিন্দুকে $10\\text{ ms}^{-1}$ বেগে অতিক্রম করার পর $2\\text{ ms}^{-2}$ সুষম ত্বরণে চলে। $5\\text{ s}$ পর গাড়ির বেগ কত হবে?',
    options: ['$10\\text{ ms}^{-1}$', '$20\\text{ ms}^{-1}$', '$5\\text{ ms}^{-1}$', '$50\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = u + at$',
      whyThisValue: 'সরাসরি মান বসিয়ে ৫ সেকেন্ড পরের বেগ পাওয়া যায়।',
      steps: ['$v = 10 + 2 \\times 5 = 20\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q09',
    formulaIndex: 0,
    formulaLabel: 'সমত্বরণে সরণ $s = ut + \\frac{1}{2}at^2$',
    sourceTag: 'JU A 18-19',
    prompt: 'একটি গাড়ি সরলরেখা বরাবর চলে একটি বিন্দুকে $5\\text{ ms}^{-1}$ বেগে অতিক্রম করার পর $2\\text{ ms}^{-2}$ সুষম ত্বরণে চলে। $4\\text{ s}$ পর গাড়িটি কত দূরত্ব অতিক্রম করবে?',
    options: ['$41\\text{ m}$', '$50\\text{ m}$', '$36\\text{ m}$', '$70\\text{ m}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$s = ut + \\frac{1}{2}at^2$',
      whyThisValue: '$u = 5$, $a = 2$, $t = 4$ বসিয়ে দূরত্ব নির্ণয় করতে হবে।',
      steps: ['$s = 5(4) + \\frac{1}{2}(2)(4^2) = 20 + 16 = 36\\text{ m}$।'],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'সমত্বরণে সময় $t = \\frac{v-u}{a}$',
    sourceTag: 'RU F 15-16',
    prompt: 'একটি গাড়ি $10\\text{ ms}^{-1}$ বেগে চলতে শুরু করে $2\\text{ ms}^{-2}$ সুষম ত্বরণে চলতে লাগল। কত সময় পর এর বেগ $15\\text{ ms}^{-1}$ হবে?',
    options: ['$2\\text{ s}$', '$2.5\\text{ s}$', '$2.8\\text{ s}$', '$3\\text{ s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$t = \\frac{v - u}{a}$',
      whyThisValue: 'বেগের পরিবর্তন $5\\text{ ms}^{-1}$-কে ত্বরণ $2$ দিয়ে ভাগ করলে সময় পাওয়া যায়।',
      steps: ['$t = \\frac{15 - 10}{2} = \\frac{5}{2} = 2.5\\text{ s}$।'],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: 'থামার দূরত্ব থেকে আদিবেগ',
    sourceTag: 'RU F 13-14',
    prompt: '$22\\text{ ms}^{-2}$ মন্দন সৃষ্টিকারী বল প্রয়োগ করে একটি গাড়িকে $44\\text{ m}$ দূরে থামানো হলে গাড়িটির আদিবেগ কত?',
    options: ['$45\\text{ ms}^{-1}$', '$44\\text{ ms}^{-1}$', '$44.5\\text{ ms}^{-1}$', '$43.5\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$u = \\sqrt{2as}$',
      whyThisValue: 'শেষে থেমে যাওয়ায় $v = 0$; $2 \\times 22 = 44$ হওয়ায় বর্গমূল মুখেই বের হয়।',
      steps: ['$u = \\sqrt{2 \\times 22 \\times 44} = \\sqrt{44 \\times 44} = 44\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q12',
    formulaIndex: 2,
    formulaLabel: '$n$-তম সেকেন্ডে দূরত্ব',
    sourceTag: 'GST A 23-24',
    prompt: '$20\\text{ ms}^{-1}$ বেগে ও $4\\text{ ms}^{-2}$ সমত্বরণে চলমান বস্তুকণার ৫-তম সেকেন্ডে অতিক্রান্ত দূরত্ব কত হবে?',
    options: ['$36\\text{ m}$', '$38\\text{ m}$', '$42\\text{ m}$', '$48\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$s_n = u + \\frac{1}{2}a(2n - 1)$',
      whyThisValue: '$u = 20$, $a = 4$, $n = 5$ বসালে ৫ম সেকেন্ডের দূরত্ব আসে।',
      steps: ['$s_5 = 20 + \\frac{1}{2}(4)(2 \\times 5 - 1) = 20 + 2 \\times 9 = 38\\text{ m}$।'],
    },
  },
];

const T19_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 0,
    formulaLabel: 'পড়ন্ত বস্তুতে $E_k = nE_p$ শর্টকাট',
    sourceTag: 'FET 23-24',
    prompt: '$h$ উচ্চতা থেকে একটি বস্তুকে বিনা বাধায় পড়তে দিলে ভূমি হতে কত উচ্চতায় এর গতিশক্তি বিভবশক্তির দ্বিগুণ হবে?',
    options: ['$\\frac{h}{6}$', '$\\frac{h}{3}$', '$\\frac{2h}{3}$', '$\\frac{5h}{6}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$x = \\frac{h}{n + 1}$ (এখানে $n = 2$)',
      whyThisValue: 'ভূমি হতে $x$ উচ্চতায় $E_p = mgx$ এবং $E_k = mg(h - x) = 2mgx$।',
      steps: ['$2x = h - x \\Rightarrow 3x = h \\Rightarrow x = \\frac{h}{3}$।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 0,
    formulaLabel: 'বায়ুর বাধায় পড়ন্ত বস্তুর ত্বরণ',
    sourceTag: 'KhU A 24-25',
    prompt: '$8.6\\text{ N}$ বাতাসের বাধা অতিক্রম করে $2\\text{ kg}$ ভরের একটি কাঁঠাল গাছ থেকে সোজা নিচের দিকে পড়ছে। কাঁঠালের ত্বরণ কত?',
    options: ['$5.5\\text{ ms}^{-1}$', '$5.5\\text{ ms}^{-2}$', '$6.65\\text{ ms}^{-2}$', '$5.6\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a = \\frac{mg - f}{m}$',
      whyThisValue: 'নিট বল $mg - f$ এবং ত্বরণের সঠিক একক $\\text{ms}^{-2}$।',
      steps: [
        '$mg = 2 \\times 9.8 = 19.6\\text{ N}$।',
        '$a = \\frac{19.6 - 8.6}{2} = \\frac{11}{2} = 5.5\\text{ ms}^{-2}$।',
      ],
    },
  },
  {
    id: 'q03',
    formulaIndex: 2,
    formulaLabel: 'মিলিত হওয়ার সময় $t = \\frac{h}{u}$',
    sourceTag: 'GST A 24-25',
    prompt: '$60\\text{ m}$ উঁচু থেকে একটি বল ফেলা হলো। অন্য একটি বল একই সময়ে $30\\text{ ms}^{-1}$ বেগে উপরে নিক্ষেপ করা হলে কতক্ষণে তারা মিলিত হবে?',
    options: ['$1\\text{ s}$', '$1.5\\text{ s}$', '$2\\text{ s}$', '$0.5\\text{ s}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$t = \\frac{h}{u}$',
      whyThisValue: 'উভয় বলের ত্বরণ $-g$ সমান হওয়ায় আপেক্ষিক ত্বরণ শূন্য হয়।',
      steps: ['$t = \\frac{60}{30} = 2\\text{ s}$।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 0,
    formulaLabel: 'FPS এককে শেষ ২ সেকেন্ডে দূরত্ব',
    sourceTag: 'CU A 20-21',
    prompt: 'একটি বস্তু ছাদ হতে মুক্তভাবে $4\\text{ s}$-এ ভূমিতে পতিত হয়। শেষ $2\\text{ s}$-এ বস্তুটি কত দূরত্ব অতিক্রম করল?',
    options: ['$128$ ফুট', '$16$ ফুট', '$96$ ফুট', '$192$ ফুট'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$h = \\frac{1}{2}gt^2$ ($g = 32\\text{ ft s}^{-2}$)',
      whyThisValue: 'অপশন ফুটে থাকায় $g = 32\\text{ ft s}^{-2}$ বসিয়ে ৪ সেকেন্ড থেকে ২ সেকেন্ডের দূরত্ব বিয়োগ করতে হবে।',
      steps: [
        '$h_4 = \\frac{1}{2}(32)(4^2) = 256\\text{ ft}$, $h_2 = \\frac{1}{2}(32)(2^2) = 64\\text{ ft}$।',
        'শেষ $2\\text{ s}$-এ দূরত্ব $= 256 - 64 = 192$ ফুট।',
      ],
    },
  },
  {
    id: 'q05',
    formulaIndex: 1,
    formulaLabel: 'খাড়া নিক্ষেপে সর্বোচ্চ উচ্চতা',
    sourceTag: 'JU A 23-24',
    prompt: '$1.0\\text{ kg}$ ভরের বস্তুকে $4\\text{ ms}^{-1}$ আদিবেগে খাড়া উপরে নিক্ষেপ করলে সর্বোচ্চ কত মিটার উচ্চতায় উঠবে?',
    options: ['$0.4\\text{ m}$', '$0.12\\text{ m}$', '$0.16\\text{ m}$', '$0.81\\text{ m}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$H = \\frac{u^2}{2g}$',
      whyThisValue: 'সর্বোচ্চ উচ্চতা ভরের ওপর নির্ভর করে না, কেবল $u$ ও $g$-এর ওপর নির্ভর করে।',
      steps: ['$H = \\frac{4^2}{2 \\times 9.8} = \\frac{16}{19.6} \\approx 0.81\\text{ m}$।'],
    },
  },
  {
    id: 'q06',
    formulaIndex: 1,
    formulaLabel: 'খাড়া নিক্ষেপে বিচরণকাল $T = \\frac{2u}{g}$',
    sourceTag: 'DU A 16-17',
    prompt: 'একটি পাথরকে $4.9\\text{ ms}^{-1}$ বেগে সোজা উপরের দিকে নিক্ষেপ করা হলো। কত সময় পর পাথরটি ভূপৃষ্ঠে ফিরে আসবে? ($g = 9.8\\text{ ms}^{-2}$)',
    options: ['$4.9\\text{ s}$', '$9.8\\text{ s}$', '$1\\text{ s}$', '$2\\text{ s}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T = \\frac{2u}{g}$',
      whyThisValue: 'মোট ফিরে আসার সময় উত্থানকালের দ্বিগুণ।',
      steps: ['$T = \\frac{2 \\times 4.9}{9.8} = 1\\text{ s}$।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 0,
    formulaLabel: 'নির্দিষ্ট সময় পর ভূমি হতে উচ্চতা',
    sourceTag: 'RU C 20-21',
    prompt: '$50\\text{ kg}$ ভরের একটি বস্তু $150\\text{ m}$ উচ্চতা থেকে ছেড়ে দেওয়া হলো। $5\\text{ s}$ পর ভূমি থেকে বস্তুটির উচ্চতা কত? ($g = 10\\text{ ms}^{-2}$)',
    options: ['$125\\text{ m}$', '$25\\text{ m}$', '$50\\text{ m}$', '$100\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'ভূমি হতে উচ্চতা $= H - \\frac{1}{2}gt^2$',
      whyThisValue: '$125\\text{ m}$ হলো উপর থেকে নেমে আসা দূরত্ব; ভূমি থেকে উচ্চতা পেতে মোট উচ্চতা থেকে বিয়োগ করতে হবে।',
      steps: [
        'নেমে আসা দূরত্ব $h = \\frac{1}{2}(10)(5^2) = 125\\text{ m}$।',
        'ভূমি থেকে উচ্চতা $= 150 - 125 = 25\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q08',
    formulaIndex: 0,
    formulaLabel: 'উল্লম্ব ও আনুভূমিক গতির স্বাধীনতা',
    sourceTag: 'RU C 17-18',
    prompt: 'একই স্থান হতে দুটি পাথর একযোগে নিচে ফেলা হলো। প্রথমটি স্থির অবস্থা হতে নিচের দিকে এবং দ্বিতীয়টি কিছু আনুভূমিক বেগ নিয়ে যাত্রা শুরু করল। কোন পাথরটি আগে ভূমি স্পর্শ করবে?',
    options: ['প্রথমটি', 'একই সময়ে ভূমি স্পর্শ করবে', 'দ্বিতীয়টি', 'দ্বিতীয়টি ভূমিতে পড়বে না'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$t = \\sqrt{\\frac{2h}{g}}$',
      whyThisValue: 'উভয়ের আদি উল্লম্ব বেগ $u_y = 0$ ও উচ্চতা $h$ সমান; আনুভূমিক বেগ পতনকালে প্রভাব ফেলে না।',
      steps: ['উভয় পাথরের উল্লম্ব গতি অভিন্ন হওয়ায় একই সময়ে ভূমি স্পর্শ করবে।'],
    },
  },
  {
    id: 'q09',
    formulaIndex: 1,
    formulaLabel: 'মোট সময় $t_1 + t_2$ থেকে সর্বোচ্চ উচ্চতা',
    sourceTag: 'DU A 12-13',
    prompt: 'একটি বস্তুকণা খাড়া উপরের দিকে প্রক্ষেপ করলে নির্দিষ্ট বিন্দু $P$-তে পৌঁছাতে $t_1$ সময় লাগে। যদি আরও $t_2$ সময় পর বস্তুটি ভূমিতে পতিত হয়, তবে কণাটির সর্বোচ্চ উচ্চতা হবে—',
    options: [
      '$\\frac{1}{2}g(t_1 + t_2)$',
      '$\\frac{1}{8}g(t_1 + t_2)^2$',
      '$\\frac{1}{8}g(t_1^2 + t_2^2)^2$',
      '$\\frac{1}{2}g(t_1^2 + t_2^2)^2$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$H = \\frac{1}{8}gT^2$, এখানে $T = t_1 + t_2$',
      whyThisValue: 'মোট বিচরণকাল $T = t_1 + t_2 = \\frac{2u}{g} \\Rightarrow u = \\frac{gT}{2}$।',
      steps: [
        '$H = \\frac{u^2}{2g} = \\frac{(gT/2)^2}{2g} = \\frac{1}{8}gT^2 = \\frac{1}{8}g(t_1 + t_2)^2$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: 'খাড়া নিক্ষেপে নির্দিষ্ট সময় পর বেগ',
    sourceTag: 'JU A 17-18',
    prompt: 'একটি বস্তুকে $196\\text{ ms}^{-1}$ বেগে উপরের দিকে নিক্ষেপ করা হলো। $30\\text{ s}$ পর এর বেগের মান কত হবে?',
    options: ['$98\\text{ ms}^{-1}$', '$78\\text{ ms}^{-1}$', '$68\\text{ ms}^{-1}$', '$88\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v = u - gt$',
      whyThisValue: '$20\\text{ s}$-এ সর্বোচ্চ বিন্দুতে পৌঁছে পরের $10\\text{ s}$ নিচের দিকে নামায় বেগ $-98\\text{ ms}^{-1}$ হয়।',
      steps: ['$v = 196 - 9.8 \\times 30 = 196 - 294 = -98\\text{ ms}^{-1} \\Rightarrow |v| = 98\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: 'খাড়া নিক্ষেপে উত্থানকাল $t = \\frac{u}{g}$',
    sourceTag: 'JU A 13-14',
    prompt: 'ভূমি হতে $19.6\\text{ ms}^{-1}$ বেগে খাড়া উপরের দিকে কোনো বস্তু নিক্ষিপ্ত হলো। বস্তুটির উত্থানকাল কত?',
    options: ['$1\\text{ s}$', '$2\\text{ s}$', '$3\\text{ s}$', '$4\\text{ s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$t = \\frac{u}{g}$',
      whyThisValue: 'সর্বোচ্চ বিন্দুতে $v = 0$ হওয়ায় $0 = u - gt$ থেকে $t = u/g$ পাওয়া যায়।',
      steps: ['$t = \\frac{19.6}{9.8} = 2\\text{ s}$।'],
    },
  },
  {
    id: 'q12',
    formulaIndex: 1,
    formulaLabel: 'বিচরণকাল $T$ থেকে সর্বোচ্চ উচ্চতা',
    sourceTag: 'JU A 12-13',
    prompt: '$20\\text{ g}$ ভরের একটি বস্তুকে খাড়া উপরে নিক্ষেপ করা হলো। বস্তুটি $20\\text{ s}$ পর আবার ভূমিতে ফিরে আসে। বস্তুটি সর্বাধিক যে উচ্চতায় ওঠে তা হবে—',
    options: ['$200\\text{ m}$', '$450\\text{ m}$', '$490\\text{ m}$', '$500\\text{ m}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$H = \\frac{1}{8}gT^2$',
      whyThisValue: 'উত্থানকাল $t = 20/2 = 10\\text{ s}$ দিয়েই সরাসরি $H = \\frac{1}{2}gt^2$ করা যায়।',
      steps: ['$t = 10\\text{ s} \\Rightarrow H = \\frac{1}{2} \\times 9.8 \\times 10^2 = 490\\text{ m}$।'],
    },
  },
];

const T20_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 1,
    formulaLabel: 'আদিবেগসহ $v\\text{-}t$ লেখচিত্র',
    sourceTag: 'RU C 25-26',
    prompt: 'আদিবেগবিশিষ্ট বস্তু সমত্বরণে চলমান হলে বেগ-সময় ($v\\text{-}t$) লেখচিত্রের সরলরেখাটি—',
    options: ['মূলবিন্দুগামী', '$x$-অক্ষ ছেদনকারী', '$y$-অক্ষ ছেদনকারী', '$x$-অক্ষের সমান্তরাল'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = u + at$ ($y = mx + c$ আকৃতি)',
      whyThisValue: '$t = 0$-এ $v = u \\neq 0$ হওয়ায় রেখাটি $y$-অক্ষকে $u$ বিন্দুতে ছেদ করে।',
      steps: ['মূলবিন্দুগামী হতো যদি $u = 0$ হতো; এখানে $c = u \\neq 0$ বলে $y$-অক্ষ ছেদনকারী।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 0,
    formulaLabel: 'বিপরীতমুখী আপেক্ষিক বেগ',
    sourceTag: 'DU A 14-15',
    prompt: 'দুটি গাড়ির মধ্যবর্তী দূরত্ব $150\\text{ km}$ এবং একটি অপরটির দিকে যথাক্রমে $60\\text{ km/h}$ এবং $40\\text{ km/h}$ বেগে চলছে। তারা কত ঘণ্টা পর মিলিত হবে?',
    options: ['$2.5\\text{ h}$', '$2.0\\text{ h}$', '$1.75\\text{ h}$', '$1.5\\text{ h}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$t = \\frac{d}{v_1 + v_2}$',
      whyThisValue: 'বিপরীত দিক থেকে এগিয়ে এলে আপেক্ষিক বেগ যোগ হয়।',
      steps: ['$v_{\\text{rel}} = 60 + 40 = 100\\text{ km/h} \\Rightarrow t = \\frac{150}{100} = 1.5\\text{ h}$।'],
    },
  },
  {
    id: 'q03',
    formulaIndex: 1,
    formulaLabel: 'সমবেগ বনাম সমদ্রুতি ও ত্বরণ',
    sourceTag: 'RU H 11-12',
    prompt: 'নিচের কোনটি সঠিক নয়?',
    options: [
      'দ্রুতি সর্বদাই ধনাত্মক',
      'বস্তু সমবেগে চললে তার ত্বরণ থাকতেও পারে',
      'দ্রুতির মানের পরিবর্তনে ত্বরণ পরিবর্তন হয়',
      'বস্তু সমদ্রুতিতে চললে তার ত্বরণ থাকতেও পারে',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'সমবেগ $\\Rightarrow \\vec{v} = \\text{ধ্রুবক} \\Rightarrow \\vec{a} = \\frac{d\\vec{v}}{dt} = 0$',
      whyThisValue: 'সমদ্রুতিতে বৃত্তাকার পথে দিক বদলালে ত্বরণ থাকে, কিন্তু সমবেগে ত্বরণ সর্বদা শূন্য।',
      steps: ['সমবেগে মান ও দিক উভয়ই অপরিবর্তিত থাকে বলে ত্বরণ কখনোই থাকতে পারে না।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 1,
    formulaLabel: 'অসম ত্বরণে গড় বেগের ধারণা',
    sourceTag: 'RU F 13-14',
    prompt: 'অসম ত্বরণে চলমান বস্তুর গড় বেগ আদিবেগের চেয়ে—',
    options: ['বেশি', 'কম', 'সমান', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\bar{v} = \\frac{\\Delta s}{\\Delta t}$',
      whyThisValue: 'অসম ত্বরণের প্রকৃতি অনুযায়ী গড় বেগ আদিবেগের চেয়ে বেশি, কম বা সমান যেকোনোটি হতে পারে।',
      steps: ['নির্দিষ্ট একটি সম্পর্ক সর্বদা সত্য নয় বলে সঠিক উত্তর "কোনোটিই নয়"।'],
    },
  },
  {
    id: 'q05',
    formulaIndex: 0,
    formulaLabel: 'বিপরীতমুখী দুই ট্রেনের বেগের অনুপাত',
    sourceTag: 'FET 22-23',
    prompt: 'বিপরীত দিকে চলমান দুটি ট্রেন প্ল্যাটফর্মে দাঁড়ানো একজন লোককে যথাক্রমে $27\\text{ s}$ ও $17\\text{ s}$-এ এবং পরস্পরকে $23\\text{ s}$-এ অতিক্রম করে। ট্রেন দুটির বেগের অনুপাত কত?',
    options: ['$1:3$', '$3:2$', '$3:4$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{v_1}{v_2} = \\frac{t - t_2}{t_1 - t}$',
      whyThisValue: '$l_1 = 27v_1$, $l_2 = 17v_2$ এবং $\\frac{l_1 + l_2}{v_1 + v_2} = 23$ সমীকরণ থেকে অনুপাত আসে।',
      steps: [
        '$27v_1 + 17v_2 = 23v_1 + 23v_2 \\Rightarrow 4v_1 = 6v_2$',
        '$\\frac{v_1}{v_2} = \\frac{6}{4} = \\frac{3}{2} \\Rightarrow 3:2$।',
      ],
    },
  },
  {
    id: 'q06',
    formulaIndex: 0,
    formulaLabel: 'সমকোণে দূরত্ব ও সরণের পার্থক্য',
    sourceTag: 'GST A 21-22',
    prompt: 'এক ব্যক্তি সূর্যোদয়ের দিকে $4\\text{ m}$ যাওয়ার পর দক্ষিণ দিকে $3\\text{ m}$ যায়। তার অতিক্রান্ত দূরত্ব ও সরণের পার্থক্য কত?',
    options: ['$2\\text{ m}$', '$4\\text{ m}$', '$1\\text{ m}$', '$7\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'সরণ $= \\sqrt{4^2 + 3^2} = 5\\text{ m}$, দূরত্ব $= 4 + 3 = 7\\text{ m}$',
      whyThisValue: 'পূর্ব ও দক্ষিণ পরস্পর লম্ব ($90^\\circ$) হওয়ায় পিথাগোরাস ত্রয়ী $(3,4,5)$ খাটে।',
      steps: ['পার্থক্য $= 7 - 5 = 2\\text{ m}$।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 0,
    formulaLabel: 'স্রোতের বিপরীতে আপেক্ষিক বেগ',
    sourceTag: 'RU H 16-17',
    prompt: 'স্রোতের বেগ $u$ এবং নৌকার বেগ $v$। নৌকাটি স্রোতের বিপরীত দিকে চালালে স্রোতের সাপেক্ষে নৌকাটির আপেক্ষিক বেগের মান হবে—',
    options: ['$v - u$', '$u + v$', '$u^2 - v$', '$u - v$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v_{\\text{rel}} = v - (-u) = u + v$',
      whyThisValue: 'দুটো বেগ পরস্পর বিপরীতমুখী হলে একটির সাপেক্ষে অপরটির আপেক্ষিক বেগের মান যোগ হয়।',
      steps: ['বিপরীত দিকের কারণে আপেক্ষিক বেগের মান $= |v - (-u)| = u + v$।'],
    },
  },
  {
    id: 'q08',
    formulaIndex: 1,
    formulaLabel: 'পড়ন্ত বস্তুর $h\\text{-}t$ লেখচিত্র',
    sourceTag: 'RU C 22-23',
    prompt: 'অভিকর্ষের টানে পড়ন্ত বস্তুর ক্ষেত্রে সময়ের সাপেক্ষে উচ্চতার ($h\\text{-}t$) লেখচিত্র আঁকা হলে এটি—',
    options: ['মূলবিন্দুগামী সরলরেখা', 'উপবৃত্ত', 'পরাবৃত্ত', 'লেখচিত্র আঁকা সম্ভব নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$h = \\frac{1}{2}gt^2 \\Rightarrow h \\propto t^2$',
      whyThisValue: 'একটি রাশি অপরটির বর্গের সমানুপাতিক হলে লেখচিত্রটি পরাবৃত্তাকার হয়।',
      steps: ['$h \\propto t^2$ সমীকরণটি পরাবৃত্ত নির্দেশ করে।'],
    },
  },
  {
    id: 'q09',
    formulaIndex: 2,
    formulaLabel: '$v\\text{-}t$ লেখচিত্রের ক্ষেত্রফল',
    sourceTag: 'DU A 18-19',
    prompt: 'সরণ পাওয়া যায়—',
    options: [
      'বেগ-সময় লেখচিত্রের ঢাল থেকে',
      'ত্বরণ-সময় লেখচিত্রের ঢাল থেকে',
      'বেগ-সময় লেখচিত্রের নিচের ক্ষেত্রফল থেকে',
      'ত্বরণ-সময় লেখচিত্রের নিচের ক্ষেত্রফল থেকে',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$s = \\int v\\,dt = v\\text{-}t$ লেখের নিচের ক্ষেত্রফল',
      whyThisValue: '$v\\text{-}t$ লেখের ঢাল দেয় ত্বরণ, আর নিচের ক্ষেত্রফল দেয় সরণ।',
      steps: ['বেগ $\\times$ সময় = সরণ, তাই $v\\text{-}t$ লেখচিত্রের ক্ষেত্রফল সরণ নির্দেশ করে।'],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: '$s\\text{-}t$ লেখচিত্রের ঢাল',
    sourceTag: 'DU A 16-17',
    prompt: 'বেগ হচ্ছে—',
    options: [
      'সরণ-সময় লেখচিত্রের নিচের ক্ষেত্রফল',
      'বল-সময় লেখচিত্রের নিচের ক্ষেত্রফল',
      'সরণ-সময় লেখচিত্রের ঢাল',
      'ত্বরণ-সময় লেখচিত্রের ঢাল',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\frac{ds}{dt} = s\\text{-}t$ লেখচিত্রের ঢাল',
      whyThisValue: 'সরণ-সময় লেখচিত্রের ঢাল $\\frac{\\Delta s}{\\Delta t}$ সরাসরি বেগ নির্দেশ করে।',
      steps: ['অতএব সঠিক উত্তর: সরণ-সময় লেখচিত্রের ঢাল।'],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: '$v\\text{-}t$ গ্রাফের দুই বিন্দু থেকে ত্বরণ',
    sourceTag: 'JU A 12-13',
    prompt: 'গতির সমীকরণ $v = u + at$-এর $v\\text{-}t$ গ্রাফে সরলরেখাটি $(0, 2)$ ও $(3, 5)$ বিন্দুগামী হলে ত্বরণের মান কত? (SI এককে)',
    options: ['$3\\text{ ms}^{-2}$', '$5\\text{ ms}^{-2}$', '$2\\text{ ms}^{-2}$', '$1\\text{ ms}^{-2}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$a = \\text{ঢাল} = \\frac{v_2 - v_1}{t_2 - t_1}$',
      whyThisValue: '$v\\text{-}t$ সরলরেখার ঢালই বস্তুটির সমত্বরণ।',
      steps: ['$a = \\frac{5 - 2}{3 - 0} = \\frac{3}{3} = 1\\text{ ms}^{-2}$।'],
    },
  },
];

const T21_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 0,
    formulaLabel: 'প্রাসের বিচরণকাল $T = \\frac{2u\\sin\\theta}{g}$',
    sourceTag: 'GST A 25-26',
    prompt: 'একজন ব্যাটসম্যান একটি ক্রিকেট বলকে ব্যাট দ্বারা আঘাত করলে এটি অনুভূমিকের সাথে $30^\\circ$ কোণে $30\\text{ ms}^{-1}$ বেগে শূন্যে বিচরণ শুরু করে। বলটি কতক্ষণ শূন্যে থাকবে?',
    options: ['$5.302\\text{ s}$', '$3.061\\text{ s}$', '$6.122\\text{ s}$', '$10.00\\text{ s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T = \\frac{2u\\sin\\theta}{g}$',
      whyThisValue: '$\\sin 30^\\circ = 0.5$ হওয়ায় $2\\sin 30^\\circ = 1$, ফলে $T = u/g$ হয়ে যায়।',
      steps: ['$T = \\frac{2 \\times 30 \\times 0.5}{9.8} = \\frac{30}{9.8} \\approx 3.061\\text{ s}$।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 2,
    formulaLabel: 'সর্বোচ্চ বিন্দুতে গতিশক্তি $E\\cos^2\\theta$',
    sourceTag: 'DU A 25-26',
    prompt: 'একটি বস্তুকে অনুভূমিকের সাথে $45^\\circ$ কোণে $E$ গতিশক্তিতে নিক্ষেপ করা হলো। সর্বোচ্চ বিন্দুতে বস্তুটির গতিশক্তি কত হবে?',
    options: ['$2E$', '$\\frac{E}{2}$', '$0$', '$E$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E_{\\text{top}} = E\\cos^2\\theta$',
      whyThisValue: 'সর্বোচ্চ বিন্দুতে উল্লম্ব বেগ শূন্য, শুধু অনুভূমিক বেগ $u\\cos 45^\\circ$ থাকে।',
      steps: ['$E_{\\text{top}} = E\\cos^2 45^\\circ = E\\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{E}{2}$।'],
    },
  },
  {
    id: 'q03',
    formulaIndex: 0,
    formulaLabel: 'প্রাসের উত্থানকাল $t = \\frac{u\\sin\\theta}{g}$',
    sourceTag: 'KhU A 18-19',
    prompt: 'একটি বস্তুকে $40\\text{ ms}^{-1}$ বেগে অনুভূমিকের সাথে $60^\\circ$ কোণে নিক্ষেপ করা হলো। বস্তুটির সর্বোচ্চ উচ্চতায় পৌঁছাতে কত সেকেন্ড লাগবে?',
    options: ['$5.33$', '$3.53$', '$3.35$', '$1.5$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$t = \\frac{u\\sin\\theta}{g}$',
      whyThisValue: 'সর্বোচ্চ উচ্চতায় উঠতে বিচরণকালের অর্ধেক সময় লাগে।',
      steps: ['$t = \\frac{40 \\times \\sin 60^\\circ}{9.8} = \\frac{40 \\times 0.866}{9.8} \\approx 3.53\\text{ s}$।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 1,
    formulaLabel: '$H$ ও উত্থানকাল $T$-এর অনুপাত',
    sourceTag: 'DU A 17-18',
    prompt: 'যদি $u$ বেগে অনুভূমিকের সাথে কোনো কোণে প্রক্ষিপ্ত বস্তু $T$ সময়ে তার গতিপথের সর্বোচ্চ উচ্চতা $H$-এ পৌঁছায়, তবে $\\frac{H}{T^2}$ হবে—',
    options: ['$\\frac{2}{g}$', '$\\frac{g}{2}$', '$g$', '$\\frac{1}{g}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$H = \\frac{u^2\\sin^2\\alpha}{2g}$, $T = \\frac{u\\sin\\alpha}{g}$',
      whyThisValue: '$u\\sin\\alpha$ সম্পূর্ণ কাটাকাটি হয়ে শুধু ধ্রুবক $\\frac{g}{2}$ থাকে।',
      steps: ['$\\frac{H}{T^2} = \\frac{(u^2\\sin^2\\alpha)/(2g)}{(u^2\\sin^2\\alpha)/g^2} = \\frac{g}{2}$।'],
    },
  },
  {
    id: 'q05',
    formulaIndex: 2,
    formulaLabel: 'সর্বোচ্চ বিন্দুতে বেগ $u\\cos\\theta$',
    sourceTag: 'DU A 16-17',
    prompt: 'একটি প্রক্ষেপককে আনুভূমিকের সাথে $60^\\circ$ কোণে $3\\text{ ms}^{-1}$ বেগে প্রক্ষেপ করা হলে সর্বোচ্চ উচ্চতায় প্রক্ষেপকটির বেগ কত হবে?',
    options: ['$\\frac{3}{2}\\text{ ms}^{-1}$', '$\\frac{\\sqrt{3}}{2}\\text{ ms}^{-1}$', '$3\\text{ ms}^{-1}$', '$0\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$v_{\\text{top}} = u\\cos\\theta$',
      whyThisValue: 'সর্বোচ্চ উচ্চতায় $v_y = 0$, তাই মোট বেগ $= v_x = u\\cos 60^\\circ$।',
      steps: ['$v_{\\text{top}} = 3 \\times \\cos 60^\\circ = 3 \\times \\frac{1}{2} = \\frac{3}{2}\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q06',
    formulaIndex: 0,
    formulaLabel: 'প্রাসের ভ্রমণকাল $T = \\frac{2u\\sin\\theta}{g}$',
    sourceTag: 'RU C 20-21',
    prompt: 'একটি বস্তু $196\\text{ ms}^{-1}$ বেগে অনুভূমিক তলের সাথে $30^\\circ$ কোণে প্রক্ষেপ করা হলে ভ্রমণকাল কত?',
    options: ['$10\\text{ s}$', '$15\\text{ s}$', '$18\\text{ s}$', '$20\\text{ s}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$T = \\frac{2u\\sin\\theta}{g}$',
      whyThisValue: '$2\\sin 30^\\circ = 1$ এবং $196 / 9.8 = 20$।',
      steps: ['$T = \\frac{2 \\times 196 \\times 0.5}{9.8} = \\frac{196}{9.8} = 20\\text{ s}$।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 2,
    formulaLabel: 'প্রাসে ধ্রুব রাশি',
    sourceTag: 'JU A 19-20',
    prompt: 'একটি প্রাসকে ভূপৃষ্ঠ থেকে উৎক্ষেপণ করা হলে কোন রাশিটি ধ্রুবক থাকে?',
    options: ['গতিশক্তি', 'ভরবেগ', 'বেগের উল্লম্ব উপাংশ', 'বেগের আনুভূমিক উপাংশ'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$v_x = u\\cos\\theta = \\text{ধ্রুবক}$ ($a_x = 0$)',
      whyThisValue: 'অনুভূমিক বরাবর কোনো ত্বরণ ক্রিয়া না করায় বেগের আনুভূমিক উপাংশ সর্বদা অপরিবর্তিত থাকে।',
      steps: ['অভিকর্ষজ ত্বরণ $g$ কেবল উল্লম্ব দিকে কাজ করে; তাই $v_x$ ধ্রুবক।'],
    },
  },
  {
    id: 'q08',
    formulaIndex: 2,
    formulaLabel: 'কোণ বৃদ্ধিতে $v_x, H, T, R$ পরিবর্তন',
    sourceTag: 'DU A 12-13',
    prompt: 'একটি বস্তুকে আনুভূমিকের সাথে $30^\\circ$ কোণে নিক্ষেপ করা হলো। পরবর্তীতে একই আদিদ্রুতিতে $40^\\circ$ কোণে নিক্ষেপ করা হলো। নিচের কোনটি সত্য নয়?',
    options: [
      'আনুভূমিক পাল্লা বৃদ্ধি পেল',
      'বেগের আনুভূমিক উপাংশ বৃদ্ধি পেল',
      'সর্বোচ্চ উচ্চতা বৃদ্ধি পেল',
      'বস্তুটির উড্ডয়নকাল বৃদ্ধি পেল',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$u_x = u\\cos\\theta$, $0^\\circ$ থেকে $90^\\circ$-এ $\\cos\\theta$ কমে',
      whyThisValue: '$\\cos 40^\\circ < \\cos 30^\\circ$ হওয়ায় বেগের আনুভূমিক উপাংশ কমে যায়, বাড়ে না।',
      steps: [
        '$\\sin 40^\\circ > \\sin 30^\\circ$ ও $\\sin 80^\\circ > \\sin 60^\\circ \\Rightarrow H, T, R$ সবই বাড়ে।',
        'কিন্তু $\\cos 40^\\circ < \\cos 30^\\circ \\Rightarrow u_x$ কমে।',
      ],
    },
  },
  {
    id: 'q09',
    formulaIndex: 1,
    formulaLabel: 'প্রাসের সর্বাধিক উচ্চতা $H$',
    sourceTag: 'RU C 13-14',
    prompt: 'ভূমির সাথে $30^\\circ$ কোণে $196.2\\text{ ms}^{-1}$ বেগে নিক্ষিপ্ত একটি বস্তুর সর্বাধিক উচ্চতা কত হবে? ($g = 9.81\\text{ ms}^{-2}$)',
    options: ['$490\\text{ m}$', '$490.5\\text{ m}$', '$494.5\\text{ m}$', '$395\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$H = \\frac{u^2\\sin^2\\theta}{2g}$',
      whyThisValue: '$196.2 / 9.81 = 20$ এবং $\\sin 30^\\circ = 0.5$ হওয়ায় হিসাবটি খুবই সহজ।',
      steps: [
        '$u\\sin 30^\\circ = 98.1\\text{ ms}^{-1}$।',
        '$H = \\frac{98.1^2}{2 \\times 9.81} = \\frac{98.1 \\times 10}{2} = 490.5\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 1,
    formulaLabel: 'সর্বোচ্চ উচ্চতার সূত্র',
    sourceTag: 'DU A 12-13, DU A 09-10',
    prompt: '$u$ বেগে অনুভূমিকের সাথে $\\alpha$ কোণে প্রক্ষিপ্ত বস্তুর সর্বোচ্চ উচ্চতা—',
    options: [
      '$\\frac{u^2\\sin 2\\alpha}{2g}$',
      '$\\frac{u^2\\sin^2\\alpha}{2g}$',
      '$\\frac{u^2\\sin 2\\alpha}{g}$',
      '$\\frac{u^2\\sin^2\\alpha}{g}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$H = \\frac{u^2\\sin^2\\alpha}{2g}$',
      whyThisValue: 'সর্বোচ্চ উচ্চতায় উল্লম্ব বেগ শূন্য হওয়ায় $0 = (u\\sin\\alpha)^2 - 2gH$।',
      steps: ['$H = \\frac{u^2\\sin^2\\alpha}{2g}$ (খেয়াল রাখো $\\sin^2\\alpha$ ও হরে $2g$)।'],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'উত্থানকালের সূত্র',
    sourceTag: 'RU H 16-17',
    prompt: 'প্রক্ষিপ্ত বস্তুর সর্বাধিক উচ্চতায় পৌঁছাতে সময় $t = ?$',
    options: [
      '$\\frac{u^2\\sin^2\\alpha}{2g}$',
      '$\\frac{u^2\\sin\\alpha}{2}$',
      '$\\frac{u\\sin\\alpha}{g}$',
      '$\\frac{u\\sin\\alpha}{2}$',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v_y = u\\sin\\alpha - gt = 0$',
      whyThisValue: 'সর্বোচ্চ বিন্দুতে উল্লম্ব বেগ শূন্য হয়।',
      steps: ['$gt = u\\sin\\alpha \\Rightarrow t = \\frac{u\\sin\\alpha}{g}$।'],
    },
  },
];

const T22_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 1,
    formulaLabel: 'বিমান থেকে ফেলা বোমার পতনকাল',
    sourceTag: 'DU A 09-10',
    prompt: '$2\\text{ km}$ উঁচুতে আনুভূমিক পথে $200\\text{ ms}^{-1}$ সমগতিতে উড্ডয়নশীল একটি বোমারু বিমানের তলদেশ থেকে একটি বোমার বাঁধন আলগা করে ছেড়ে দেওয়া হলো। এটি মাটিতে পড়তে প্রায় কত সময় নেবে? ($g = 10\\text{ ms}^{-2}$)',
    options: ['$20\\text{ s}$', '$15\\text{ s}$', '$10\\text{ s}$', '$5\\text{ s}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$t = \\sqrt{\\frac{2h}{g}}$',
      whyThisValue: 'পতনকাল বিমানের আনুভূমিক বেগের ওপর নির্ভর করে না, শুধু উচ্চতা $h = 2000\\text{ m}$-এর ওপর নির্ভর করে।',
      steps: ['$t = \\sqrt{\\frac{2 \\times 2000}{10}} = \\sqrt{400} = 20\\text{ s}$।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 1,
    formulaLabel: 'অনুভূমিক প্রক্ষেপ $x = u\\sqrt{\\frac{2h}{g}}$',
    sourceTag: 'DU A 07-08',
    prompt: '$490\\text{ m}$ উপরে সমবেগে চলতে থাকা একটি বিমান থেকে বোমা ফেলে দেওয়া হলে তা আনুভূমিক $1500\\text{ m}$ দূরে মাটিতে পড়ে। বিমানের গতি আনুমানিক কত ছিল?',
    options: ['$490\\text{ ms}^{-1}$', '$300\\text{ ms}^{-1}$', '$245\\text{ ms}^{-1}$', '$150\\text{ ms}^{-1}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$t = \\sqrt{\\frac{2h}{g}}$, $v = \\frac{x}{t}$',
      whyThisValue: 'প্রথমে পতনকাল $t$ বের করে আনুভূমিক দূরত্ব $x$-কে $t$ দিয়ে ভাগ করতে হবে।',
      steps: [
        '$t = \\sqrt{\\frac{2 \\times 490}{9.8}} = \\sqrt{100} = 10\\text{ s}$।',
        '$v = \\frac{1500}{10} = 150\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q03',
    formulaIndex: 0,
    formulaLabel: 'আনুভূমিক পাল্লার সূত্র',
    sourceTag: 'JnU A 15-16',
    prompt: 'একটি প্রক্ষেপককে $X$-অক্ষের সাথে $\\theta$ কোণে $V_0$ আদিবেগে শূন্যে নিক্ষেপ করলে এর আনুভূমিক পাল্লা হবে—',
    options: [
      '$R = \\frac{V_0^2\\sin 2\\theta}{g}$',
      '$R = \\frac{V_0^2\\sin\\theta}{g}$',
      '$R = \\frac{V_0\\sin 2\\theta}{g}$',
      '$R = \\frac{V_0^2\\sin 2\\theta}{2}g$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$R = (V_0\\cos\\theta) \\cdot T = \\frac{V_0^2\\sin 2\\theta}{g}$',
      whyThisValue: '$2\\sin\\theta\\cos\\theta = \\sin 2\\theta$।',
      steps: ['সঠিক পাল্লার সূত্র: $R = \\frac{V_0^2\\sin 2\\theta}{g}$।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 0,
    formulaLabel: 'FPS এককে আনুভূমিক পাল্লা',
    sourceTag: 'RU C 20-21',
    prompt: '$32\\text{ ft s}^{-1}$ আদিবেগে ভূমির সাথে $30^\\circ$ কোণে প্রক্ষিপ্ত বস্তুর অনুভূমিক পাল্লা কত হবে?',
    options: ['$8\\sqrt{3}\\text{ ft}$', '$16\\sqrt{3}\\text{ ft}$', '$16\\text{ ft}$', '$\\frac{8}{\\sqrt{3}}\\text{ ft}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = \\frac{u^2\\sin 2\\theta}{g}$ ($g = 32\\text{ ft s}^{-2}$)',
      whyThisValue: 'FPS এককে $g = 32\\text{ ft s}^{-2}$ হওয়ায় একটি $32$ সরাসরি কেটে যায়।',
      steps: ['$R = \\frac{32^2 \\times \\sin 60^\\circ}{32} = 32 \\times \\frac{\\sqrt{3}}{2} = 16\\sqrt{3}\\text{ ft}$।'],
    },
  },
  {
    id: 'q05',
    formulaIndex: 1,
    formulaLabel: 'ছাদ থেকে অনুভূমিক প্রক্ষেপে পতনকাল',
    sourceTag: 'DU A 13-14',
    prompt: 'একটি পাথরকে ভূমি থেকে $45\\text{ m}$ উঁচু দালানের উপর থেকে ভূমির সমান্তরালে $16\\text{ ms}^{-1}$ বেগে নিক্ষেপ করা হলো। পাথরটির ভূমিতে পৌঁছাতে কত সময় লাগবে?',
    options: ['$2.8\\text{ s}$', '$0.4\\text{ s}$', '$3\\text{ s}$', '$1\\text{ s}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$t = \\sqrt{\\frac{2h}{g}}$',
      whyThisValue: '$16\\text{ ms}^{-1}$ অনুভূমিক বেগ কেবল ফাঁদ; পতনকাল শুধু $h = 45\\text{ m}$-এর ওপর নির্ভরশীল।',
      steps: ['$t = \\sqrt{\\frac{2 \\times 45}{10}} = \\sqrt{9} = 3\\text{ s}$ ($g=9.8$ ধরলে $3.03 \\approx 3\\text{ s}$)।'],
    },
  },
  {
    id: 'q06',
    formulaIndex: 2,
    formulaLabel: 'বায়ুযুক্ত স্থানে প্রাসের গতিপথ',
    sourceTag: 'RU H 13-14',
    prompt: 'প্রক্ষেপকের ক্ষেত্রে নিচের কোনটি মিথ্যা নয় (অর্থাৎ সত্য)?',
    options: [
      'বায়ুযুক্ত স্থানে প্রক্ষিপ্ত বস্তুর গতিপথ একটি পরাবৃত্ত নয়',
      '$g$ সর্বদা খাড়া ঊর্ধ্বমুখী ক্রিয়া করে',
      'উল্লম্ব বেগ সর্বদাই $u\\sin\\alpha$ থাকবে',
      'উপরের কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'আদর্শ (বায়ুশূন্য) স্থানে গতিপথ পরাবৃত্ত; বায়ুর বাধায় পরাবৃত্ত নষ্ট হয়',
      whyThisValue: '$g$ খাড়া নিম্নমুখী এবং উল্লম্ব বেগ $v_y = u\\sin\\alpha - gt$ পরিবর্তিত হয়; তাই কেবল (ক) সত্য।',
      steps: ['বায়ুর ঘর্ষণের কারণে বাস্তবে প্রাসের গতিপথ নিখুঁত পরাবৃত্ত থাকে না।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 2,
    formulaLabel: 'প্রাসের গতিপথের সমীকরণ $y(x)$',
    sourceTag: 'RU H 13-14',
    prompt: 'অনুভূমিকের সাথে $30^\\circ$ কোণ করে ভূপৃষ্ঠ থেকে $40\\text{ ms}^{-1}$ বেগে একটি বুলেট ছোঁড়া হলো। বুলেটটি $40\\text{ m}$ দূরে অবস্থিত একটি দেয়ালকে কত উচ্চতায় আঘাত করবে?',
    options: ['$16.56\\text{ m}$', '$13.65\\text{ m}$', '$6.38\\text{ m}$', '$26.49\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$',
      whyThisValue: '$x = 40$ ও $u = 40$ সমান হওয়ায় $\\frac{x^2}{u^2} = 1$ হয়ে হিসাব সহজ হয়।',
      steps: [
        '$y = 40\\tan 30^\\circ - \\frac{9.8 \\times 40^2}{2 \\times 40^2 \\times \\cos^2 30^\\circ} = 23.09 - \\frac{4.9}{0.75}$',
        '$y = 23.09 - 6.53 = 16.56\\text{ m}$।',
      ],
    },
  },
  {
    id: 'q08',
    formulaIndex: 2,
    formulaLabel: 'বিমান থেকে ফেলা বোমার গতিপথ',
    sourceTag: 'DU A 08-09',
    prompt: 'আনুভূমিক পথে সমগতিতে উড্ডয়নশীল একটি বোমারু বিমানের তলদেশ থেকে একটি বোমার বাঁধন আলগা করে ছেড়ে দেওয়া হলো। পৃথিবী পৃষ্ঠকে সমতল ধরলে এটির গতিপথের আকার কী হবে?',
    options: ['Circular', 'Straight', 'Hyperbolic', 'Parabolic'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$y = \\frac{g}{2u^2}x^2 \\Rightarrow$ Parabolic',
      whyThisValue: 'বিমানের আনুভূমিক বেগ ও নিচের দিকে অভিকর্ষজ ত্বরণের যৌথ প্রভাবে গতিপথ পরাবৃত্তাকার হয়।',
      steps: ['অনুভূমিকভাবে প্রক্ষিপ্ত বস্তুর গতিপথ সর্বদা Parabolic (পরাবৃত্তাকার)।'],
    },
  },
  {
    id: 'q09',
    formulaIndex: 2,
    formulaLabel: 'বায়ুশূন্য স্থানে প্রাসের গতিপথ',
    sourceTag: 'RU H 16-17',
    prompt: 'বায়ুশূন্য স্থানে প্রক্ষিপ্ত বস্তুকণার গতিপথ একটি—',
    options: ['বৃত্ত', 'অধিবৃত্ত', 'পরাবৃত্ত', 'সরলরেখা'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$',
      whyThisValue: '$y = ax - bx^2$ দ্বিঘাত সমীকরণটি একটি পরাবৃত্ত (Parabola) নির্দেশ করে।',
      steps: ['বায়ুশূন্য স্থানে প্রাসের গতিপথ পরাবৃত্তাকার।'],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'সর্বাধিক পাল্লা $R_{\\max} = \\frac{u^2}{g}$',
    sourceTag: 'RU G 17-18',
    prompt: 'একটি বল $20\\text{ ms}^{-1}$ বেগে অনুভূমিকের সাথে $45^\\circ$ কোণে নিক্ষেপ করা হলো। বলটি আনুমানিক কত দূরত্বে পড়বে?',
    options: ['$10\\text{ m}$', '$40\\text{ m}$', '$5\\text{ m}$', '$20\\text{ m}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R_{\\max} = \\frac{u^2}{g}$ (যখন $\\theta = 45^\\circ$)',
      whyThisValue: '$\\sin(2 \\times 45^\\circ) = 1$ এবং $g \\approx 10\\text{ ms}^{-2}$ ধরলে সরাসরি $40\\text{ m}$ পাওয়া যায়।',
      steps: ['$R = \\frac{20^2}{10} = 40\\text{ m}$ ($g = 9.8$ ধরলে $40.82 \\approx 40\\text{ m}$)।'],
    },
  },
];

const T23_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q01',
    formulaIndex: 1,
    formulaLabel: 'কেন্দ্রমুখী ত্বরণ $a_c = \\frac{v^2}{r}$',
    sourceTag: 'CU A 14-15',
    prompt: 'একটি গাড়ি $10\\text{ ms}^{-1}$ ধ্রুব গতিতে $100\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথে চললে এর ত্বরণ কত?',
    options: ['$0.1\\text{ ms}^{-2}$', '$1\\text{ ms}^{-2}$', '$10\\text{ ms}^{-2}$', '$100\\text{ ms}^{-2}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a_c = \\frac{v^2}{r}$',
      whyThisValue: 'সমদ্রুতিতে বৃত্তাকার পথে চললে কেন্দ্রমুখী ত্বরণ কাজ করে।',
      steps: ['$a_c = \\frac{10^2}{100} = \\frac{100}{100} = 1\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q02',
    formulaIndex: 0,
    formulaLabel: 'পাখার কৌণিক বেগ $\\omega = \\frac{2\\pi N}{t}$',
    sourceTag: 'JU 25-26',
    prompt: 'একটি বৈদ্যুতিক পাখা প্রতি মিনিটে $30$ বার ঘোরে। পাখাটি $r$ ব্যাসার্ধের বৃত্তাকার জায়গা দখল করলে এর কৌণিক বেগ কত?',
    options: [
      '$\\frac{2\\pi r}{30}\\text{ ms}^{-1}$',
      '$60\\pi\\text{ rad s}^{-1}$',
      '$\\frac{2\\pi}{15}\\text{ ms}^{-1}$',
      '$\\pi\\text{ rad s}^{-1}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi N}{t}$',
      whyThisValue: 'কৌণিক বেগ ব্যাসার্ধ $r$-এর ওপর নির্ভর করে না (এটি প্রশ্নকারীর ফাঁদ)।',
      steps: ['$\\omega = \\frac{2\\pi \\times 30}{60} = \\pi\\text{ rad s}^{-1}$।'],
    },
  },
  {
    id: 'q03',
    formulaIndex: 2,
    formulaLabel: 'মিনিটের কাঁটার কৌণিক বেগ (দশমিক মান)',
    sourceTag: 'GST A 23-24',
    prompt: 'একটি দেওয়াল ঘড়ির মিনিটের কাঁটার দৈর্ঘ্য $18\\text{ cm}$ হলে এর কৌণিক বেগ কত?',
    options: [
      '$1.74 \\times 10^{-3}\\text{ rad/s}$',
      '$2.74 \\times 10^{-3}\\text{ rad/s}$',
      '$1.47 \\times 10^{-3}\\text{ rad/s}$',
      '$2.47 \\times 10^{-3}\\text{ rad/s}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\omega_m = \\frac{2\\pi}{3600} = \\frac{\\pi}{1800}$',
      whyThisValue: 'কাঁটার দৈর্ঘ্য $18\\text{ cm}$ কৌণিক বেগে ব্যবহৃত হয় না; শুধু রৈখিক বেগে লাগে।',
      steps: ['$\\omega_m = \\frac{3.1416}{1800} \\approx 1.745 \\times 10^{-3}\\text{ rad/s}$।'],
    },
  },
  {
    id: 'q04',
    formulaIndex: 2,
    formulaLabel: 'মিনিটের কাঁটার কৌণিক বেগ ($\\pi$ রূপ)',
    sourceTag: 'JnU A 16-17',
    prompt: 'হাত ঘড়ির মিনিটের কাঁটার কৌণিক বেগ কত?',
    options: [
      '$\\frac{\\pi}{1800}\\text{ ms}^{-1}$',
      '$\\frac{\\pi}{1800}\\text{ rad s}^{-1}$',
      '$\\frac{\\pi}{600}\\text{ rad s}^{-1}$',
      '$\\frac{\\pi}{1200}\\text{ rad s}^{-1}$',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi}{T}$, $T = 60 \\times 60 = 3600\\text{ s}$',
      whyThisValue: 'অপশন (ক)-এ ভুল একক $\\text{ms}^{-1}$ দেওয়া আছে; সঠিক একক $\\text{rad s}^{-1}$।',
      steps: ['$\\omega = \\frac{2\\pi}{3600} = \\frac{\\pi}{1800}\\text{ rad s}^{-1}$।'],
    },
  },
  {
    id: 'q05',
    formulaIndex: 0,
    formulaLabel: 'বৃত্তচাপ ও কৌণিক সরণ $s = r\\theta$',
    sourceTag: 'RU C 22-23',
    prompt: 'পৃথিবীর ব্যাসার্ধ $6000\\text{ km}$। ঢাকা এবং রাজশাহী পৃথিবীর কেন্দ্রে $\\frac{\\pi}{60}\\text{ rad}$ কোণ উৎপন্ন করলে ঢাকা ও রাজশাহীর দূরত্ব কত $\\text{km}$?',
    options: ['$314.159$', '$337.5$', '$325.5$', '$347.5$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$s = r\\theta$',
      whyThisValue: '$\\theta$ রেডিয়ানে দেওয়া থাকায় সরাসরি ব্যাসার্ধ দিয়ে গুণ করলেই দূরত্ব পাওয়া যায়।',
      steps: ['$s = 6000 \\times \\frac{\\pi}{60} = 100\\pi \\approx 314.159\\text{ km}$।'],
    },
  },
  {
    id: 'q06',
    formulaIndex: 1,
    formulaLabel: 'টর্ক ও কৌণিক ত্বরণ $\\tau = I\\alpha$',
    sourceTag: 'JU A 23-24',
    prompt: '$1\\text{ kg}$ ভর এবং $1\\text{ m}$ চক্রগতির ব্যাসার্ধ বিশিষ্ট একটি বৃত্তাকার চাকার দ্বন্দ্বের মোমেন্ট $10\\text{ Nm}$ হলে চাকাটির কৌণিক ত্বরণ কত?',
    options: ['$10\\text{ ms}^{-2}$', '$12\\text{ rad s}^{-2}$', '$10\\text{ rad s}^{-2}$', '$15\\text{ rad s}^{-2}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\tau = mK^2\\alpha \\Rightarrow \\alpha = \\frac{\\tau}{mK^2}$',
      whyThisValue: 'অপশন (ক)-এ রৈখিক ত্বরণের একক আছে; কৌণিক ত্বরণের একক $\\text{rad s}^{-2}$।',
      steps: ['$\\alpha = \\frac{10}{1 \\times 1^2} = 10\\text{ rad s}^{-2}$।'],
    },
  },
  {
    id: 'q07',
    formulaIndex: 0,
    formulaLabel: 'কৌণিক দূরত্বের মাত্রা',
    sourceTag: 'JU A 23-24',
    prompt: 'নিচের কোনটি কৌণিক দূরত্বের মাত্রা সমীকরণ?',
    options: ['$[M^1L^1T^1]$', '$[M^2L^0T^0]$', '$[M^1L^1T^{-1}]$', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\theta = \\frac{s}{r} \\Rightarrow [\\theta] = \\frac{[L]}{[L]} = [M^0L^0T^0]$',
      whyThisValue: 'কৌণিক সরণ দুটি দৈর্ঘ্যের অনুপাত হওয়ায় এটি মাত্রাহীন রাশি (যদিও একক $\\text{rad}$)।',
      steps: ['অপশনগুলোতে মাত্রাহীন রূপ নেই বলে সঠিক উত্তর "কোনোটিই নয়"।'],
    },
  },
  {
    id: 'q08',
    formulaIndex: 0,
    formulaLabel: 'রৈখিক বেগ $v = \\omega r$',
    sourceTag: 'DU A 14-15',
    prompt: 'একটি কণা $2.0\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথে প্রতি মিনিটে $30$ বার আবর্তন করে। এর রৈখিক বেগ কত?',
    options: ['$\\pi\\text{ ms}^{-1}$', '$2\\pi\\text{ ms}^{-1}$', '$4\\pi\\text{ ms}^{-1}$', '$0.5\\pi\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi N}{t}$, $v = \\omega r$',
      whyThisValue: 'আগে কৌণিক বেগ $\\omega = \\pi$ বের করে ব্যাসার্ধ $r = 2$ দিয়ে গুণ করতে হবে।',
      steps: [
        '$\\omega = \\frac{2\\pi \\times 30}{60} = \\pi\\text{ rad s}^{-1}$।',
        '$v = \\omega r = \\pi \\times 2 = 2\\pi\\text{ ms}^{-1}$।',
      ],
    },
  },
  {
    id: 'q09',
    formulaIndex: 0,
    formulaLabel: 'পাখার কৌণিক বেগ $\\omega = \\frac{2\\pi N}{t}$',
    sourceTag: 'DU A 08-09',
    prompt: 'একটি পাখা প্রতি মিনিটে $60$ বার ঘোরে। পাখাটির কৌণিক বেগ কত?',
    options: ['$\\pi\\text{ rad/s}$', '$\\frac{\\pi}{2}\\text{ rad/s}$', '$4\\pi\\text{ rad/s}$', '$2\\pi\\text{ rad/s}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi N}{t}$',
      whyThisValue: 'প্রতি মিনিটে $60$ বার মানে প্রতি সেকেন্ডে $1$ বার ($f = 1\\text{ Hz}$)।',
      steps: ['$\\omega = \\frac{2\\pi \\times 60}{60} = 2\\pi\\text{ rad/s}$।'],
    },
  },
];

export const CH03_KINEMATICS_GENERATORS: Record<number, TypeGenerator> = {
  17: () => buildStaticDeck(17, 'phy-kin', T17_SPECS),
  18: () => buildStaticDeck(18, 'phy-kin', T18_SPECS),
  19: () => buildStaticDeck(19, 'phy-kin', T19_SPECS),
  20: () => buildStaticDeck(20, 'phy-kin', T20_SPECS),
  21: () => buildStaticDeck(21, 'phy-kin', T21_SPECS),
  22: () => buildStaticDeck(22, 'phy-kin', T22_SPECS),
  23: () => buildStaticDeck(23, 'phy-kin', T23_SPECS),
};

// ============================================================================
// 3-Stage Smart Practice Generators (Types 17–23, 6 calculator-free patterns each = 42)
// ============================================================================

const T17_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin17-deriv-vel',
    label: 'তাৎক্ষণিক বেগ $v = dx/dt$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const a = pickOne([2, 3, 4, 5], rng);
      const b = pickOne([3, 5, 7, 10], rng);
      const c = pickOne([4, 6, 9], rng);
      const t = pickOne([2, 3, 4], rng);
      const ans = 2 * a * t + b;
      return buildSmartMcq({
        signature: `kin17-deriv-${a}-${b}-${t}`,
        typeId: 17,
        formulaIndex: 2,
        formulaLabel: 'তাৎক্ষণিক বেগ $v = \\frac{dx}{dt}$',
        prompt: `একটি বস্তুর সরণ $x = (${a}t^2 + ${b}t + ${c})\\text{ m}$ হলে $t = ${t}\\text{ s}$ সময়ে তাৎক্ষণিক বেগ কত?`,
        correct: `$${ans}\\text{ ms}^{-1}$`,
        distractors: [
          `$${a * t * t + b * t}\\text{ ms}^{-1}$`,
          `$${2 * a * t}\\text{ ms}^{-1}$`,
          `$${ans + c}\\text{ ms}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$v = \\frac{dx}{dt}$',
          whyThisValue: 'ধ্রুবক পদের অন্তরীকরণ $0$ হয় এবং $at^2 \\to 2at$।',
          steps: [
            `$v = ${2 * a}t + ${b}$`,
            `$t = ${t}$ বসিয়ে পাই, $v = ${2 * a}(${t}) + ${b} = ${ans}\\text{ ms}^{-1}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin17-deriv-acc',
    label: 'তাৎক্ষণিক ত্বরণ $a = d^2x/dt^2$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const a = pickOne([1, 2, 3], rng);
      const b = pickOne([2, 3, 4, 5], rng);
      const t = pickOne([1, 2, 3], rng);
      const ans = 6 * a * t + 2 * b;
      return buildSmartMcq({
        signature: `kin17-acc-${a}-${b}-${t}`,
        typeId: 17,
        formulaIndex: 2,
        formulaLabel: 'তাৎক্ষণিক ত্বরণ $a = \\frac{d^2x}{dt^2}$',
        prompt: `কোনো কণার সরণ $x = (${a}t^3 + ${b}t^2 + 5)\\text{ m}$ হলে $t = ${t}\\text{ s}$ সময়ে ত্বরণ কত?`,
        correct: `$${ans}\\text{ ms}^{-2}$`,
        distractors: [
          `$${3 * a * t * t + 2 * b * t}\\text{ ms}^{-2}$`,
          `$${6 * a * t}\\text{ ms}^{-2}$`,
          `$${ans + 2 * b}\\text{ ms}^{-2}$`,
        ],
        explanation: {
          formulaUsed: '$a = \\frac{d^2x}{dt^2}$',
          whyThisValue: 'সরণকে দুবার অন্তরীকরণ করলে তাৎক্ষণিক ত্বরণ পাওয়া যায়।',
          steps: [
            `$v = ${3 * a}t^2 + ${2 * b}t \\Rightarrow a = ${6 * a}t + ${2 * b}$`,
            `$t = ${t}$ বসিয়ে পাই, $a = ${6 * a}(${t}) + ${2 * b} = ${ans}\\text{ ms}^{-2}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin17-harmonic-avg',
    label: 'সমান দূরত্বে গড় দ্রুতি',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const pair = pickOne(
        [
          { v1: 4, v2: 6, ans: '4.8', wrong: '5' },
          { v1: 20, v2: 30, ans: '24', wrong: '25' },
          { v1: 30, v2: 60, ans: '40', wrong: '45' },
          { v1: 10, v2: 15, ans: '12', wrong: '12.5' },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin17-harm-${pair.v1}-${pair.v2}`,
        typeId: 17,
        formulaIndex: 1,
        formulaLabel: 'গড় দ্রুতি $\\bar{v} = \\frac{2v_1v_2}{v_1+v_2}$',
        prompt: `একটি গাড়ি $A$ থেকে $B$-তে $${pair.v1}\\text{ ms}^{-1}$ বেগে গিয়ে $${pair.v2}\\text{ ms}^{-1}$ বেগে ফিরে এলো। সমগ্র যাত্রায় গড় দ্রুতি কত?`,
        correct: `$${pair.ans}\\text{ ms}^{-1}$`,
        distractors: [
          `$${pair.wrong}\\text{ ms}^{-1}$`,
          `$${pair.v1 + pair.v2}\\text{ ms}^{-1}$`,
          `$0\\text{ ms}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$\\bar{v} = \\frac{2v_1v_2}{v_1 + v_2}$',
          whyThisValue: 'দূরত্ব সমান হলে হারমোনিক গড় নিতে হয়; গড় বেগ শূন্য কিন্তু গড় দ্রুতি শূন্য নয়।',
          steps: [
            `$\\bar{v} = \\frac{2 \\times ${pair.v1} \\times ${pair.v2}}{${pair.v1} + ${pair.v2}} = ${pair.ans}\\text{ ms}^{-1}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin17-opposite-avg-vel',
    label: 'বিপরীত পথে গড় বেগ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          { d1: 100, t1: 15, d2: 40, t2: 5, ans: 3, dist: 7 },
          { d1: 90, t1: 12, d2: 30, t2: 8, ans: 3, dist: 6 },
          { d1: 80, t1: 10, d2: 20, t2: 5, ans: 4, dist: 6.67 },
          { d1: 120, t1: 14, d2: 20, t2: 6, ans: 5, dist: 7 },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin17-opp-${item.d1}-${item.d2}`,
        typeId: 17,
        formulaIndex: 0,
        formulaLabel: 'গড় বেগ $= \\frac{\\text{মোট সরণ}}{\\text{মোট সময়}}$',
        prompt: `একটি সাইকেল পূর্বে $${item.d1}\\text{ m}$ পথ $${item.t1}\\text{ s}$-এ এবং ঘুরে পশ্চিমে $${item.d2}\\text{ m}$ পথ $${item.t2}\\text{ s}$-এ অতিক্রম করল। গড় বেগের মান কত?`,
        correct: `$${item.ans}\\text{ ms}^{-1}$`,
        distractors: [
          `$${item.dist}\\text{ ms}^{-1}$`,
          `$${item.ans + 1.5}\\text{ ms}^{-1}$`,
          `$${item.ans * 2}\\text{ ms}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$\\bar{v} = \\frac{s_1 - s_2}{t_1 + t_2}$',
          whyThisValue: 'বিপরীত দিকে ফেরায় মোট সরণ বিয়োগফল, কিন্তু মোট সময় সর্বদা যোগ হয়।',
          steps: [
            `$\\bar{v} = \\frac{${item.d1} - ${item.d2}}{${item.t1} + ${item.t2}} = \\frac{${item.d1 - item.d2}}{${item.t1 + item.t2}} = ${item.ans}\\text{ ms}^{-1}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin17-circle-half',
    label: 'অর্ধবৃত্তে দূরত্ব ও সরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const r = pickOne([7, 14, 21, 10], rng);
      const ans = 2 * r;
      return buildSmartMcq({
        signature: `kin17-half-${r}`,
        typeId: 17,
        formulaIndex: 0,
        formulaLabel: 'অর্ধবৃত্তাকার পথে সরণ $= 2r$',
        prompt: `একটি বস্তু $${r}\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথের অর্ধেক অতিক্রম করলে এর সরণের মান কত?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [`$${r}\\pi\\text{ m}$`, `$${2 * r}\\pi\\text{ m}$`, `$0\\text{ m}$`],
        explanation: {
          formulaUsed: 'অর্ধবৃত্তে সরণ = ব্যাস $= 2r$',
          whyThisValue: 'অর্ধবৃত্তে অতিক্রান্ত দূরত্ব $\\pi r$, কিন্তু সরণ হলো ব্যাস বরাবর সরলরৈখিক দূরত্ব $2r$।',
          steps: [`সরণ $= 2 \\times ${r} = ${ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin17-stop-time',
    label: 'ক্যালকুলাসে থামার সময় ($v = 0$)',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const tStop = pickOne([2, 3, 4, 5], rng);
      const b = pickOne([2, 3, 4], rng);
      const a = 2 * b * tStop;
      return buildSmartMcq({
        signature: `kin17-stop-${a}-${b}`,
        typeId: 17,
        formulaIndex: 2,
        formulaLabel: 'বস্তু থামলে $v = \\frac{dx}{dt} = 0$',
        prompt: `একটি কণার সরণ $x = (${a}t - ${b}t^2)\\text{ m}$ হলে কত সময় পর কণাটি ক্ষণিকের জন্য থেমে যাবে?`,
        correct: `$${tStop}\\text{ s}$`,
        distractors: [`$${tStop * 2}\\text{ s}$`, `$${tStop + 1}\\text{ s}$`, `$${Math.max(1, tStop - 1)}\\text{ s}$`],
        explanation: {
          formulaUsed: '$v = \\frac{dx}{dt} = 0$',
          whyThisValue: 'থেমে যাওয়ার মুহূর্তে তাৎক্ষণিক বেগ শূন্য হয়।',
          steps: [
            `$v = ${a} - ${2 * b}t = 0 \\Rightarrow t = \\frac{${a}}{${2 * b}} = ${tStop}\\text{ s}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
];

const T18_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin18-nth-sec',
    label: '$n$-তম সেকেন্ডে দূরত্ব',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([4, 6, 10, 12], rng);
      const a = pickOne([2, 4, 6], rng);
      const n = pickOne([3, 4, 5], rng);
      const ans = u + (a / 2) * (2 * n - 1);
      return buildSmartMcq({
        signature: `kin18-nth-${u}-${a}-${n}`,
        typeId: 18,
        formulaIndex: 2,
        formulaLabel: '$s_n = u + \\frac{1}{2}a(2n - 1)$',
        prompt: `$${u}\\text{ ms}^{-1}$ আদিবেগ ও $${a}\\text{ ms}^{-2}$ সমত্বরণে চলমান বস্তুর $${n}$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব কত?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [
          `$${u * n + (a / 2) * n * n}\\text{ m}$`,
          `$${ans + a}\\text{ m}$`,
          `$${ans - a / 2}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$s_n = u + \\frac{1}{2}a(2n - 1)$',
          whyThisValue: 'শুধু $n$-তম এক সেকেন্ডের দূরত্ব বের করতে $(2n-1)$ সূত্র ব্যবহৃত হয়।',
          steps: [
            `$s_${n} = ${u} + \\frac{1}{2}(${a})(2 \\times ${n} - 1) = ${u} + ${(a / 2) * (2 * n - 1)} = ${ans}\\text{ m}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin18-two-nth-acc',
    label: 'দুই $t$-তম সেকেন্ড থেকে ত্বরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const a = pickOne([4, 6, 8, 10], rng);
      const n1 = pickOne([3, 4, 5], rng);
      const dn = pickOne([2, 3, 4], rng);
      const n2 = n1 + dn;
      const s1 = 10 + (a / 2) * (2 * n1 - 1);
      const s2 = s1 + a * dn;
      return buildSmartMcq({
        signature: `kin18-2nth-${a}-${n1}-${n2}`,
        typeId: 18,
        formulaIndex: 2,
        formulaLabel: '$a = \\frac{s_{n_2} - s_{n_1}}{n_2 - n_1}$',
        prompt: `সমত্বরণে চলমান একটি বস্তু $${n1}$-তম সেকেন্ডে $${s1}\\text{ m}$ এবং $${n2}$-তম সেকেন্ডে $${s2}\\text{ m}$ দূরত্ব অতিক্রম করলে ত্বরণ কত?`,
        correct: `$${a}\\text{ ms}^{-2}$`,
        distractors: [
          `$${a / 2}\\text{ ms}^{-2}$`,
          `$${a * 2}\\text{ ms}^{-2}$`,
          `$${a + 2}\\text{ ms}^{-2}$`,
        ],
        explanation: {
          formulaUsed: '$a = \\frac{s_{n_2} - s_{n_1}}{n_2 - n_1}$',
          whyThisValue: 'দুটি তম-সেকেন্ডের দূরত্বের অন্তরকে সময়ের পার্থক্য দিয়ে ভাগ করলেই সরাসরি ত্বরণ আসে।',
          steps: [`$a = \\frac{${s2} - ${s1}}{${n2} - ${n1}} = \\frac{${s2 - s1}}{${dn}} = ${a}\\text{ ms}^{-2}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin18-stop-scale',
    label: 'থামার দূরত্ব $s \\propto u^2$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const k = pickOne([2, 3, 4], rng);
      const s1 = pickOne([5, 8, 10, 12], rng);
      const ans = s1 * k * k;
      return buildSmartMcq({
        signature: `kin18-scale-${k}-${s1}`,
        typeId: 18,
        formulaIndex: 1,
        formulaLabel: 'থামার দূরত্ব $s \\propto u^2$',
        prompt: `ব্রেক কষে একটি গাড়িকে $${s1}\\text{ m}$ দূরে থামানো যায়। একই মন্দনে গাড়িটির আদিবেগ $${k}$ গুণ হলে কত দূরে গিয়ে থামবে?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [
          `$${s1 * k}\\text{ m}$`,
          `$${s1 * 2 * k}\\text{ m}$`,
          `$${ans + s1}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$s_{\\text{stop}} = \\frac{u^2}{2a} \\Rightarrow s \\propto u^2$',
          whyThisValue: 'বেগ $k$ গুণ হলে থামার দূরত্ব $k^2$ গুণ হয়।',
          steps: [`$s_2 = ${k}^2 \\times ${s1} = ${k * k} \\times ${s1} = ${ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin18-stop-u',
    label: 'থামার দূরত্ব থেকে আদিবেগ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const a = pickOne([5, 8, 10, 18], rng);
      const s = 2 * a;
      const u = 2 * a;
      return buildSmartMcq({
        signature: `kin18-stopu-${a}`,
        typeId: 18,
        formulaIndex: 1,
        formulaLabel: '$u = \\sqrt{2as}$',
        prompt: `$${a}\\text{ ms}^{-2}$ সমমন্দনে একটি গাড়ি $${s}\\text{ m}$ দূরে গিয়ে থেমে গেল। গাড়িটির আদিবেগ কত ছিল?`,
        correct: `$${u}\\text{ ms}^{-1}$`,
        distractors: [`$${a}\\text{ ms}^{-1}$`, `$${u / 2 + 4}\\text{ ms}^{-1}$`, `$${u * 2}\\text{ ms}^{-1}$`],
        explanation: {
          formulaUsed: '$u = \\sqrt{2as}$',
          whyThisValue: '$v = 0$ হওয়ায় $u^2 = 2as$।',
          steps: [`$u = \\sqrt{2 \\times ${a} \\times ${s}} = \\sqrt{${u * u}} = ${u}\\text{ ms}^{-1}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin18-v-from-s',
    label: 'সমত্বরণে $v^2 = u^2 + 2as$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          { u: 0, a: 2, s: 25, v: 10 },
          { u: 0, a: 4, s: 18, v: 12 },
          { u: 6, a: 2, s: 16, v: 10 },
          { u: 8, a: 3, s: 6, v: 10 },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin18-v2-${item.u}-${item.a}-${item.s}`,
        typeId: 18,
        formulaIndex: 0,
        formulaLabel: '$v^2 = u^2 + 2as$',
        prompt: `$${item.u}\\text{ ms}^{-1}$ আদিবেগে ও $${item.a}\\text{ ms}^{-2}$ সমত্বরণে চলমান বস্তু $${item.s}\\text{ m}$ পথ অতিক্রম করলে শেষবেগ কত?`,
        correct: `$${item.v}\\text{ ms}^{-1}$`,
        distractors: [
          `$${item.v * 2}\\text{ ms}^{-1}$`,
          `$${item.v + 4}\\text{ ms}^{-1}$`,
          `$${item.v - 2}\\text{ ms}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$v = \\sqrt{u^2 + 2as}$',
          whyThisValue: 'সময় না থাকায় সরাসরি $v^2 = u^2 + 2as$ সূত্র প্রয়োগ করতে হবে।',
          steps: [
            `$v = \\sqrt{${item.u}^2 + 2(${item.a})(${item.s})} = \\sqrt{${item.v * item.v}} = ${item.v}\\text{ ms}^{-1}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin18-avg-dist',
    label: 'গড় বেগে দূরত্ব $s = \\frac{u+v}{2}t$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([4, 6, 10, 12], rng);
      const v = pickOne([16, 20, 24, 30], rng);
      const t = pickOne([4, 5, 6], rng);
      const ans = ((u + v) / 2) * t;
      return buildSmartMcq({
        signature: `kin18-avgd-${u}-${v}-${t}`,
        typeId: 18,
        formulaIndex: 0,
        formulaLabel: '$s = \\frac{u + v}{2}t$',
        prompt: `সমত্বরণে চলমান একটি গাড়ির বেগ $${t}\\text{ s}$-এ $${u}\\text{ ms}^{-1}$ থেকে বৃদ্ধি পেয়ে $${v}\\text{ ms}^{-1}$ হলে অতিক্রান্ত দূরত্ব কত?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [
          `$${v * t}\\text{ m}$`,
          `$${u * t}\\text{ m}$`,
          `$${ans + t * 2}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$s = \\frac{u + v}{2}t$',
          whyThisValue: 'ত্বরণ আলাদা করে না বের করেই গড় বেগ $\\times$ সময় দিয়ে দ্রুত সমাধান করা যায়।',
          steps: [`$s = \\frac{${u} + ${v}}{2} \\times ${t} = ${(u + v) / 2} \\times ${t} = ${ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
];

const T19_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin19-meet-time',
    label: 'মিলিত হওয়ার সময় $t = h/u$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([20, 25, 30, 40], rng);
      const t = pickOne([2, 3, 4], rng);
      const h = u * t;
      return buildSmartMcq({
        signature: `kin19-meet-${h}-${u}`,
        typeId: 19,
        formulaIndex: 2,
        formulaLabel: 'মিলিত হওয়ার সময় $t = \\frac{h}{u}$',
        prompt: `$${h}\\text{ m}$ উঁচু ছাদ থেকে একটি বল ফেলা হলো এবং একই মুহূর্তে নিচ থেকে $${u}\\text{ ms}^{-1}$ বেগে আরেকটি বল খাড়া উপরে ছোঁড়া হলো। কতক্ষণ পর তারা মিলিত হবে?`,
        correct: `$${t}\\text{ s}$`,
        distractors: [`$${t * 2}\\text{ s}$`, `$${t + 1}\\text{ s}$`, `$${t / 2}\\text{ s}$`],
        explanation: {
          formulaUsed: '$t = \\frac{h}{u}$',
          whyThisValue: 'আপেক্ষিক ত্বরণ শূন্য হওয়ায় সরাসরি উচ্চতাকে নিক্ষেপণ বেগ দিয়ে ভাগ করতে হয়।',
          steps: [`$t = \\frac{${h}}{${u}} = ${t}\\text{ s}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin19-ek-ep-height',
    label: 'পড়ন্ত বস্তুতে $E_k = nE_p$ উচ্চতা',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const n = pickOne([2, 3, 4], rng);
      const unit = pickOne([10, 12, 15, 20], rng);
      const h = unit * (n + 1);
      const ans = unit;
      return buildSmartMcq({
        signature: `kin19-ekep-${h}-${n}`,
        typeId: 19,
        formulaIndex: 0,
        formulaLabel: 'উচ্চতা $x = \\frac{h}{n + 1}$',
        prompt: `$${h}\\text{ m}$ উচ্চতা থেকে মুক্তভাবে পড়ন্ত একটি বস্তুর ভূমি হতে কত উচ্চতায় গতিশক্তি বিভবশক্তির $${n}$ গুণ হবে?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [
          `$${h - ans}\\text{ m}$`,
          `$${Math.round(h / n)}\\text{ m}$`,
          `$${ans * 2}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$x = \\frac{h}{n + 1}$',
          whyThisValue: '$mg(h - x) = n \\cdot mgx \\Rightarrow x = \\frac{h}{n+1}$।',
          steps: [`$x = \\frac{${h}}{${n} + 1} = \\frac{${h}}{${n + 1}} = ${ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin19-vertical-h',
    label: 'খাড়া নিক্ষেপে সর্বোচ্চ উচ্চতা ($g=10$)',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([10, 20, 30, 40], rng);
      const h = (u * u) / 20;
      return buildSmartMcq({
        signature: `kin19-maxh-${u}`,
        typeId: 19,
        formulaIndex: 1,
        formulaLabel: '$H = \\frac{u^2}{2g}$',
        prompt: `একটি বস্তুকে $${u}\\text{ ms}^{-1}$ বেগে খাড়া উপরের দিকে নিক্ষেপ করলে সর্বোচ্চ কত উচ্চতায় উঠবে? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${h}\\text{ m}$`,
        distractors: [`$${h * 2}\\text{ m}$`, `$${h / 2}\\text{ m}$`, `$${u}\\text{ m}$`],
        explanation: {
          formulaUsed: '$H = \\frac{u^2}{2g}$',
          whyThisValue: 'সর্বোচ্চ উচ্চতায় শেষবেগ শূন্য হয়।',
          steps: [`$H = \\frac{${u}^2}{2 \\times 10} = \\frac{${u * u}}{20} = ${h}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin19-height-from-ground',
    label: '$t$ সেকেন্ড পর ভূমি থেকে উচ্চতা',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const t = pickOne([2, 3, 4], rng);
      const fall = 5 * t * t;
      const rem = pickOne([20, 25, 35, 50], rng);
      const H = fall + rem;
      return buildSmartMcq({
        signature: `kin19-ground-${H}-${t}`,
        typeId: 19,
        formulaIndex: 0,
        formulaLabel: 'ভূমি থেকে উচ্চতা $= H - \\frac{1}{2}gt^2$',
        prompt: `$${H}\\text{ m}$ উচ্চতা থেকে একটি পাথর ছেড়ে দেওয়া হলো। $${t}\\text{ s}$ পর ভূমি থেকে পাথরটির উচ্চতা কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${rem}\\text{ m}$`,
        distractors: [`$${fall}\\text{ m}$`, `$${rem + 10}\\text{ m}$`, `$${Math.max(5, rem - 10)}\\text{ m}$`],
        explanation: {
          formulaUsed: 'উচ্চতা $= H - \\frac{1}{2}gt^2$',
          whyThisValue: 'প্রশ্নটি ভূমি থেকে উচ্চতা চেয়েছে, উপর থেকে অতিক্রান্ত দূরত্ব নয়।',
          steps: [
            `পতিত দূরত্ব $= \\frac{1}{2}(10)(${t}^2) = ${fall}\\text{ m}$।`,
            `ভূমি থেকে উচ্চতা $= ${H} - ${fall} = ${rem}\\text{ m}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin19-time-to-height',
    label: 'বিচরণকাল $T$ থেকে সর্বোচ্চ উচ্চতা',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const T = pickOne([4, 6, 8, 10], rng);
      const tHalf = T / 2;
      const H = 5 * tHalf * tHalf;
      return buildSmartMcq({
        signature: `kin19-t2h-${T}`,
        typeId: 19,
        formulaIndex: 1,
        formulaLabel: '$H = \\frac{1}{8}gT^2$',
        prompt: `খাড়া উপরে নিক্ষিপ্ত একটি বল $${T}\\text{ s}$ পর ভূমিতে ফিরে আসে। বলটির সর্বাধিক উচ্চতা কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${H}\\text{ m}$`,
        distractors: [`$${H * 2}\\text{ m}$`, `$${H / 2}\\text{ m}$`, `$${10 * T}\\text{ m}$`],
        explanation: {
          formulaUsed: '$H = \\frac{1}{8}gT^2 = \\frac{1}{2}g(T/2)^2$',
          whyThisValue: 'উত্থানকাল $T/2$ দিয়ে সরাসরি মুক্ত পতনের সূত্র ব্যবহার করা যায়।',
          steps: [`$t = ${tHalf}\\text{ s} \\Rightarrow H = \\frac{1}{2}(10)(${tHalf}^2) = ${H}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin19-air-drag',
    label: 'বায়ুর বাধায় পড়ন্ত বস্তুর ত্বরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const m = pickOne([2, 4, 5], rng);
      const a = pickOne([6, 7, 8], rng);
      const drag = m * (10 - a);
      return buildSmartMcq({
        signature: `kin19-drag-${m}-${drag}`,
        typeId: 19,
        formulaIndex: 0,
        formulaLabel: '$a = \\frac{mg - f}{m}$',
        prompt: `$${m}\\text{ kg}$ ভরের একটি বস্তু $${drag}\\text{ N}$ বায়ুর বাধা অতিক্রম করে নিচে পড়ছে। বস্তুটির ত্বরণ কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${a}\\text{ ms}^{-2}$`,
        distractors: [`$${10 - a}\\text{ ms}^{-2}$`, `$${a + 2}\\text{ ms}^{-2}$`, `$10\\text{ ms}^{-2}$`],
        explanation: {
          formulaUsed: '$a = \\frac{mg - f}{m}$',
          whyThisValue: 'বায়ুর বাধা ওজনের বিপরীতে কাজ করায় নিট বল $mg - f$।',
          steps: [`$a = \\frac{${m} \\times 10 - ${drag}}{${m}} = \\frac{${m * 10 - drag}}{${m}} = ${a}\\text{ ms}^{-2}$।`],
        },
        rng,
        stage,
      });
    },
  },
];

const T20_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin20-opp-meet',
    label: 'বিপরীতমুখী দুই গাড়ির মিলনকাল',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const v1 = pickOne([40, 50, 60], rng);
      const v2 = pickOne([20, 30, 40], rng);
      const t = pickOne([2, 3, 4], rng);
      const d = (v1 + v2) * t;
      return buildSmartMcq({
        signature: `kin20-opp-${v1}-${v2}-${t}`,
        typeId: 20,
        formulaIndex: 0,
        formulaLabel: '$t = \\frac{d}{v_1 + v_2}$',
        prompt: `$${d}\\text{ km}$ দূরে অবস্থিত দুটি গাড়ি পরস্পরের দিকে যথাক্রমে $${v1}\\text{ km/h}$ ও $${v2}\\text{ km/h}$ বেগে যাত্রা করলে কত ঘণ্টা পর মিলিত হবে?`,
        correct: `$${t}\\text{ h}$`,
        distractors: [
          `$${t + 1}\\text{ h}$`,
          `$${t * 2}\\text{ h}$`,
          `$${Math.max(1, t - 1)}\\text{ h}$`,
        ],
        explanation: {
          formulaUsed: '$v_{\\text{rel}} = v_1 + v_2$, $t = \\frac{d}{v_{\\text{rel}}}$',
          whyThisValue: 'বিপরীতমুখী গতিতে আপেক্ষিক বেগ যোগ হয়।',
          steps: [`$t = \\frac{${d}}{${v1} + ${v2}} = \\frac{${d}}{${v1 + v2}} = ${t}\\text{ h}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin20-same-overtake',
    label: 'একই দিকে ধাওয়া করে ধরার সময়',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const v2 = pickOne([10, 15, 20], rng);
      const dv = pickOne([5, 10], rng);
      const v1 = v2 + dv;
      const t = pickOne([4, 6, 8], rng);
      const d = dv * t;
      return buildSmartMcq({
        signature: `kin20-same-${v1}-${v2}-${t}`,
        typeId: 20,
        formulaIndex: 0,
        formulaLabel: '$t = \\frac{d}{v_1 - v_2}$',
        prompt: `একই দিকে $${v2}\\text{ ms}^{-1}$ বেগে চলমান একটি গাড়ির $${d}\\text{ m}$ পেছন থেকে আরেকটি গাড়ি $${v1}\\text{ ms}^{-1}$ বেগে ধাওয়া করলে কত সেকেন্ডে ধরবে?`,
        correct: `$${t}\\text{ s}$`,
        distractors: [`$${t * 2}\\text{ s}$`, `$${t / 2}\\text{ s}$`, `$${t + 2}\\text{ s}$`],
        explanation: {
          formulaUsed: '$v_{\\text{rel}} = v_1 - v_2$, $t = \\frac{d}{v_1 - v_2}$',
          whyThisValue: 'একই দিকে চললে আপেক্ষিক বেগ বিয়োগফল হয়।',
          steps: [`$t = \\frac{${d}}{${v1} - ${v2}} = \\frac{${d}}{${dv}} = ${t}\\text{ s}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin20-vt-slope',
    label: '$v\\text{-}t$ গ্রাফের দুই বিন্দু থেকে ত্বরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([2, 4, 5], rng);
      const a = pickOne([2, 3, 4], rng);
      const dt = pickOne([3, 4, 5], rng);
      const v2 = u + a * dt;
      return buildSmartMcq({
        signature: `kin20-slope-${u}-${a}-${dt}`,
        typeId: 20,
        formulaIndex: 1,
        formulaLabel: '$v\\text{-}t$ ঢাল $= \\frac{v_2 - v_1}{t_2 - t_1} = a$',
        prompt: `একটি $v\\text{-}t$ লেখচিত্রের সরলরেখা $(0, ${u})$ ও $(${dt}, ${v2})$ বিন্দুগামী হলে (SI এককে) বস্তুটির ত্বরণ কত?`,
        correct: `$${a}\\text{ ms}^{-2}$`,
        distractors: [`$${a + 1}\\text{ ms}^{-2}$`, `$${u}\\text{ ms}^{-2}$`, `$${dt}\\text{ ms}^{-2}$`],
        explanation: {
          formulaUsed: '$a = \\frac{\\Delta v}{\\Delta t}$',
          whyThisValue: '$v\\text{-}t$ লেখচিত্রের ঢাল সরাসরি ত্বরণ নির্দেশ করে।',
          steps: [`$a = \\frac{${v2} - ${u}}{${dt} - 0} = ${a}\\text{ ms}^{-2}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin20-vt-area-tri',
    label: '$v\\text{-}t$ ত্রিভুজ ক্ষেত্রফল = সরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const vmax = pickOne([10, 12, 16, 20], rng);
      const t = pickOne([4, 6, 8, 10], rng);
      const ans = (vmax * t) / 2;
      return buildSmartMcq({
        signature: `kin20-area-${vmax}-${t}`,
        typeId: 20,
        formulaIndex: 2,
        formulaLabel: 'সরণ $= v\\text{-}t$ ক্ষেত্রফল $= \\frac{1}{2}v_{\\max}t$',
        prompt: `স্থির অবস্থা থেকে সমত্বরণে চলে একটি গাড়ি $${t}\\text{ s}$-এ $${vmax}\\text{ ms}^{-1}$ বেগ অর্জন করলে $v\\text{-}t$ লেখচিত্রের ক্ষেত্রফল (মোট সরণ) কত?`,
        correct: `$${ans}\\text{ m}$`,
        distractors: [`$${vmax * t}\\text{ m}$`, `$${ans / 2}\\text{ m}$`, `$${ans + vmax}\\text{ m}$`],
        explanation: {
          formulaUsed: '$s = \\frac{1}{2} \\times \\text{ভূমি} \\times \\text{উচ্চতা}$',
          whyThisValue: 'মূলবিন্দুগামী $v\\text{-}t$ রেখার নিচের ক্ষেত্র একটি সমকোণী ত্রিভুজ তৈরি করে।',
          steps: [`$s = \\frac{1}{2} \\times ${t} \\times ${vmax} = ${ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin20-train-ratio',
    label: 'দুই ট্রেনের বেগের অনুপাত শর্টকাট',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          { t1: 25, t2: 15, t: 21, ans: '3:2', wrong: '2:3' },
          { t1: 30, t2: 18, t: 22, ans: '1:2', wrong: '2:1' },
          { t1: 28, t2: 16, t: 24, ans: '2:1', wrong: '1:2' },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin20-train-${item.t1}-${item.t2}-${item.t}`,
        typeId: 20,
        formulaIndex: 0,
        formulaLabel: '$\\frac{v_1}{v_2} = \\frac{t - t_2}{t_1 - t}$',
        prompt: `বিপরীতমুখী দুটি ট্রেন স্থির লোককে যথাক্রমে $${item.t1}\\text{ s}$ ও $${item.t2}\\text{ s}$-এ এবং পরস্পরকে $${item.t}\\text{ s}$-এ অতিক্রম করলে তাদের বেগের অনুপাত কত?`,
        correct: `$${item.ans}$`,
        distractors: [`$${item.wrong}$`, `$3:4$`, `$4:3$`],
        explanation: {
          formulaUsed: '$\\frac{v_1}{v_2} = \\frac{t - t_2}{t_1 - t}$',
          whyThisValue: 'বিপরীত দিকে অতিক্রমের শর্ত $t_1v_1 + t_2v_2 = t(v_1 + v_2)$ থেকে এটি আসে।',
          steps: [`$\\frac{v_1}{v_2} = \\frac{${item.t} - ${item.t2}}{${item.t1} - ${item.t}} = ${item.ans}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin20-graph-concept',
    label: 'লেখচিত্রের ঢাল ও ক্ষেত্রফল শনাক্তকরণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          {
            q: 'ত্বরণ-সময় ($a\\text{-}t$) লেখচিত্রের নিচের ক্ষেত্রফল কী নির্দেশ করে?',
            correct: 'বেগের পরিবর্তন ($\\Delta v$)',
            wrongs: ['মোট সরণ', 'তাৎক্ষণিক বল', 'গড় ত্বরণ'],
            rule: '$\\Delta v = \\int a\\,dt$',
          },
          {
            q: 'সমবেগে চলমান বস্তুর $v\\text{-}t$ লেখচিত্র কীরূপ হয়?',
            correct: 'সময় অক্ষের ($x$-অক্ষ) সমান্তরাল সরলরেখা',
            wrongs: ['মূলবিন্দুগামী বক্ররেখা', 'পরাবৃত্ত', 'বেগ অক্ষের সমান্তরাল সরলরেখা'],
            rule: 'সমবেগে $v = \\text{ধ্রুবক}$',
          },
          {
            q: 'সমত্বরণে স্থিরাবস্থা থেকে চলমান বস্তুর $s\\text{-}t$ লেখচিত্র কীরূপ?',
            correct: 'পরাবৃত্ত ($s \\propto t^2$)',
            wrongs: ['মূলবিন্দুগামী সরলরেখা', 'বৃত্ত', 'সময় অক্ষের সমান্তরাল রেখা'],
            rule: '$s = \\frac{1}{2}at^2 \\Rightarrow s \\propto t^2$',
          },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin20-graph-${item.correct.slice(0, 8)}`,
        typeId: 20,
        formulaIndex: 1,
        formulaLabel: 'গতির লেখচিত্রের বৈশিষ্ট্য',
        prompt: item.q,
        correct: item.correct,
        distractors: item.wrongs,
        explanation: {
          formulaUsed: item.rule,
          whyThisValue: 'গতির মৌলিক সমীকরণকে লেখচিত্রে রূপান্তর করলে এই বৈশিষ্ট্য পাওয়া যায়।',
          steps: [`সঠিক উত্তর: ${item.correct}।`],
        },
        rng,
        stage,
      });
    },
  },
];

const T21_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin21-flight-30',
    label: '$30^\\circ$ কোণে প্রাসের বিচরণকাল',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([20, 30, 40, 50], rng);
      const T = u / 10;
      return buildSmartMcq({
        signature: `kin21-t30-${u}`,
        typeId: 21,
        formulaIndex: 0,
        formulaLabel: '$T = \\frac{2u\\sin\\theta}{g}$',
        prompt: `একটি প্রাসকে অনুভূমিকের সাথে $30^\\circ$ কোণে $${u}\\text{ ms}^{-1}$ বেগে নিক্ষেপ করলে বিচরণকাল কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${T}\\text{ s}$`,
        distractors: [`$${T * 2}\\text{ s}$`, `$${T / 2}\\text{ s}$`, `$${T + 1}\\text{ s}$`],
        explanation: {
          formulaUsed: '$T = \\frac{2u\\sin 30^\\circ}{g} = \\frac{u}{g}$',
          whyThisValue: '$2\\sin 30^\\circ = 1$ হওয়ায় সরাসরি $u/g$ দিলেই বিচরণকাল আসে।',
          steps: [`$T = \\frac{${u}}{10} = ${T}\\text{ s}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin21-max-h',
    label: 'প্রাসের সর্বাধিক উচ্চতা ($g=10$)',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          { u: 20, deg: 30, ans: 5 },
          { u: 40, deg: 30, ans: 20 },
          { u: 20, deg: 45, ans: 10 },
          { u: 40, deg: 45, ans: 40 },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin21-h-${item.u}-${item.deg}`,
        typeId: 21,
        formulaIndex: 1,
        formulaLabel: '$H = \\frac{u^2\\sin^2\\theta}{2g}$',
        prompt: `$${item.u}\\text{ ms}^{-1}$ বেগে অনুভূমিকের সাথে $${item.deg}^\\circ$ কোণে নিক্ষিপ্ত প্রাসের সর্বোচ্চ উচ্চতা কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${item.ans}\\text{ m}$`,
        distractors: [
          `$${item.ans * 2}\\text{ m}$`,
          `$${item.ans * 4}\\text{ m}$`,
          `$${item.ans + 10}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$H = \\frac{u^2\\sin^2\\theta}{2g}$',
          whyThisValue: '$\\sin^2 30^\\circ = \\frac{1}{4}$ এবং $\\sin^2 45^\\circ = \\frac{1}{2}$।',
          steps: [`$H = \\frac{${item.u}^2 \\sin^2 ${item.deg}^\\circ}{2 \\times 10} = ${item.ans}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin21-top-ke',
    label: 'সর্বোচ্চ বিন্দুতে গতিশক্তি $E\\cos^2\\theta$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          { deg: 60, ans: '\\frac{E}{4}', w1: '\\frac{E}{2}', w2: '\\frac{3E}{4}' },
          { deg: 45, ans: '\\frac{E}{2}', w1: '\\frac{E}{4}', w2: '\\frac{E}{\\sqrt{2}}' },
          { deg: 30, ans: '\\frac{3E}{4}', w1: '\\frac{E}{4}', w2: '\\frac{E}{2}' },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin21-ke-${item.deg}`,
        typeId: 21,
        formulaIndex: 2,
        formulaLabel: '$E_{\\text{top}} = E\\cos^2\\theta$',
        prompt: `একটি প্রাসকে অনুভূমিকের সাথে $${item.deg}^\\circ$ কোণে $E$ গতিশক্তিতে নিক্ষেপ করলে সর্বোচ্চ উচ্চতায় গতিশক্তি কত হবে?`,
        correct: `$${item.ans}$`,
        distractors: [`$${item.w1}$`, `$${item.w2}$`, `$0$`],
        explanation: {
          formulaUsed: '$E_{\\text{top}} = E\\cos^2\\theta$',
          whyThisValue: 'সর্বোচ্চ বিন্দুতে কেবল অনুভূমিক বেগ $u\\cos\\theta$ অবশিষ্ট থাকে।',
          steps: [`$E_{\\text{top}} = E\\cos^2 ${item.deg}^\\circ = ${item.ans}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin21-top-vel',
    label: 'সর্বোচ্চ বিন্দুতে বেগ $u\\cos\\theta$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([12, 16, 20, 24], rng);
      const ans = u / 2;
      return buildSmartMcq({
        signature: `kin21-vtop-${u}`,
        typeId: 21,
        formulaIndex: 2,
        formulaLabel: '$v_{\\text{top}} = u\\cos\\theta$',
        prompt: `$${u}\\text{ ms}^{-1}$ বেগে অনুভূমিকের সাথে $60^\\circ$ কোণে নিক্ষিপ্ত প্রাসের সর্বোচ্চ বিন্দুতে বেগ কত?`,
        correct: `$${ans}\\text{ ms}^{-1}$`,
        distractors: [`$${ans}\\sqrt{3}\\text{ ms}^{-1}$`, `$${u}\\text{ ms}^{-1}$`, `$0\\text{ ms}^{-1}$`],
        explanation: {
          formulaUsed: '$v_{\\text{top}} = u\\cos 60^\\circ$',
          whyThisValue: 'সর্বোচ্চ বিন্দুতে $v_y = 0$, কেবল $v_x = u\\cos 60^\\circ = \\frac{u}{2}$ থাকে।',
          steps: [`$v_{\\text{top}} = ${u} \\times \\frac{1}{2} = ${ans}\\text{ ms}^{-1}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin21-t-up-from-h',
    label: 'উত্থানকাল থেকে সর্বোচ্চ উচ্চতা',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const tup = pickOne([2, 3, 4, 5], rng);
      const H = 5 * tup * tup;
      return buildSmartMcq({
        signature: `kin21-tuph-${tup}`,
        typeId: 21,
        formulaIndex: 1,
        formulaLabel: '$H = \\frac{1}{2}gt_{\\text{up}}^2$',
        prompt: `একটি প্রাসের সর্বোচ্চ উচ্চতায় পৌঁছাতে $${tup}\\text{ s}$ সময় লাগলে এর সর্বাধিক উচ্চতা কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${H}\\text{ m}$`,
        distractors: [`$${H * 2}\\text{ m}$`, `$${H / 2}\\text{ m}$`, `$${10 * tup}\\text{ m}$`],
        explanation: {
          formulaUsed: '$\\frac{H}{t_{\\text{up}}^2} = \\frac{g}{2} \\Rightarrow H = \\frac{1}{2}gt_{\\text{up}}^2$',
          whyThisValue: 'নিক্ষেপণ কোণ ও আদিবেগ না জেনেই শুধু উত্থানকাল থেকে $H$ বের করা যায়।',
          steps: [`$H = \\frac{1}{2}(10)(${tup}^2) = ${H}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin21-dot-va',
    label: 'সর্বোচ্চ বিন্দুতে বেগ ও ত্বরণের কোণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const deg = pickOne([30, 45, 60], rng);
      return buildSmartMcq({
        signature: `kin21-dot-${deg}`,
        typeId: 21,
        formulaIndex: 2,
        formulaLabel: 'সর্বোচ্চ বিন্দুতে $\\vec{v} \\perp \\vec{g}$',
        prompt: `অনুভূমিকের সাথে $${deg}^\\circ$ কোণে নিক্ষিপ্ত একটি প্রাসের সর্বোচ্চ বিন্দুতে বেগ $\\vec{v}$ ও অভিকর্ষজ ত্বরণ $\\vec{g}$-এর মধ্যবর্তী কোণ কত?`,
        correct: `$90^\\circ$`,
        distractors: [`$${deg}^\\circ$`, `$0^\\circ$`, `$180^\\circ$`],
        explanation: {
          formulaUsed: '$\\vec{v}_{\\text{top}} = (u\\cos\\theta)\\hat{i}$, $\\vec{g} = -g\\hat{j}$',
          whyThisValue: 'সর্বোচ্চ বিন্দুতে বেগ আনুভূমিক এবং ত্বরণ খাড়া নিম্নমুখী হওয়ায় তারা পরস্পর লম্ব ($90^\\circ$)।',
          steps: ['তাই সর্বোচ্চ বিন্দুতে $\\vec{v} \\cdot \\vec{g} = 0$ এবং মধ্যবর্তী কোণ $90^\\circ$।'],
        },
        rng,
        stage,
      });
    },
  },
];

const T22_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin22-rmax',
    label: 'সর্বাধিক পাল্লা $R_{\\max} = u^2/g$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const u = pickOne([10, 20, 30, 40], rng);
      const R = (u * u) / 10;
      return buildSmartMcq({
        signature: `kin22-rmax-${u}`,
        typeId: 22,
        formulaIndex: 0,
        formulaLabel: '$R_{\\max} = \\frac{u^2}{g}$',
        prompt: `$${u}\\text{ ms}^{-1}$ বেগে নিক্ষিপ্ত একটি বলের সর্বাধিক আনুভূমিক পাল্লা কত? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${R}\\text{ m}$`,
        distractors: [`$${R / 2}\\text{ m}$`, `$$${R * 2}\\text{ m}$`.slice(1), `$${u * 2}\\text{ m}$`],
        explanation: {
          formulaUsed: '$R_{\\max} = \\frac{u^2}{g}$ ($\\theta = 45^\\circ$ হলে)',
          whyThisValue: '$\\sin(2 \\times 45^\\circ) = 1$ হওয়ায় পাল্লা সর্বাধিক হয়।',
          steps: [`$R_{\\max} = \\frac{${u}^2}{10} = ${R}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin22-comp-angle',
    label: 'পূরক কোণে সমান পাল্লা ($\\theta$ ও $90^\\circ - \\theta$)',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const deg = pickOne([15, 20, 25, 35, 70], rng);
      const comp = 90 - deg;
      return buildSmartMcq({
        signature: `kin22-comp-${deg}`,
        typeId: 22,
        formulaIndex: 0,
        formulaLabel: 'সমান পাল্লার পূরক কোণ $= 90^\\circ - \\theta$',
        prompt: `একই আদিবেগে $${deg}^\\circ$ কোণে নিক্ষিপ্ত একটি প্রাসের সমান আনুভূমিক পাল্লা পেতে আর কোন কোণে নিক্ষেপ করতে হবে?`,
        correct: `$${comp}^\\circ$`,
        distractors: [`$${180 - deg}^\\circ$`, `$45^\\circ$`, `$${Math.abs(comp - 15)}^\\circ$`],
        explanation: {
          formulaUsed: '$\\sin 2(90^\\circ - \\theta) = \\sin 2\\theta$',
          whyThisValue: 'দুটি কোণের যোগফল $90^\\circ$ হলে আনুভূমিক পাল্লা সমান হয়।',
          steps: [`পূরক কোণ $= 90^\\circ - ${deg}^\\circ = ${comp}^\\circ$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin22-horiz-drop',
    label: 'অনুভূমিক প্রক্ষেপে অনুভূমিক দূরত্ব',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const t = pickOne([2, 3, 4, 5], rng);
      const h = 5 * t * t;
      const u = pickOne([10, 15, 20, 25], rng);
      const x = u * t;
      return buildSmartMcq({
        signature: `kin22-hdrop-${h}-${u}`,
        typeId: 22,
        formulaIndex: 1,
        formulaLabel: '$x = u\\sqrt{\\frac{2h}{g}}$',
        prompt: `$${h}\\text{ m}$ উঁচু ছাদ থেকে একটি বলকে অনুভূমিকভাবে $${u}\\text{ ms}^{-1}$ বেগে নিক্ষেপ করলে ছাদের পাদদেশ থেকে কত দূরে মাটিতে পড়বে? ($g = 10\\text{ ms}^{-2}$)`,
        correct: `$${x}\\text{ m}$`,
        distractors: [`$${x * 2}\\text{ m}$`, `$${x + u}\\text{ m}$`, `$${h}\\text{ m}$`],
        explanation: {
          formulaUsed: '$t = \\sqrt{\\frac{2h}{g}}$, $x = ut$',
          whyThisValue: 'প্রথমে পতনের সময় বের করে অনুভূমিক বেগ দিয়ে গুণ করতে হবে।',
          steps: [
            `$t = \\sqrt{\\frac{2 \\times ${h}}{10}} = ${t}\\text{ s}$।`,
            `$x = ${u} \\times ${t} = ${x}\\text{ m}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin22-r-to-h-45',
    label: '$45^\\circ$ কোণে $R_{\\max} = 4H$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const H = pickOne([10, 15, 20, 25], rng);
      const R = 4 * H;
      return buildSmartMcq({
        signature: `kin22-r4h-${H}`,
        typeId: 22,
        formulaIndex: 0,
        formulaLabel: '$R\\tan\\theta = 4H \\Rightarrow R_{\\max} = 4H$',
        prompt: `একটি প্রাসকে $45^\\circ$ কোণে নিক্ষেপ করলে সর্বাধিক উচ্চতা $${H}\\text{ m}$ হয়। এর আনুভূমিক পাল্লা কত?`,
        correct: `$${R}\\text{ m}$`,
        distractors: [`$${2 * H}\\text{ m}$`, `$${3 * H}\\text{ m}$`, `$${H}\\text{ m}$`],
        explanation: {
          formulaUsed: '$R\\tan\\theta = 4H$',
          whyThisValue: '$\\theta = 45^\\circ$ হলে $\\tan 45^\\circ = 1$, তাই $R = 4H$।',
          steps: [`$R = 4 \\times ${H} = ${R}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin22-r-ratio-angle',
    label: '$75^\\circ$ বা $15^\\circ$ থেকে $45^\\circ$-এ পাল্লা',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const deg = pickOne([15, 75], rng);
      const R1 = pickOne([20, 30, 50, 100], rng);
      const Rmax = R1 * 2;
      return buildSmartMcq({
        signature: `kin22-1575-${deg}-${R1}`,
        typeId: 22,
        formulaIndex: 0,
        formulaLabel: '$R = R_{\\max}\\sin 2\\theta$',
        prompt: `একটি প্রাসকে $${deg}^\\circ$ কোণে নিক্ষেপ করলে পাল্লা $${R1}\\text{ m}$ হয়। একই বেগে $45^\\circ$ কোণে নিক্ষেপ করলে পাল্লা কত হবে?`,
        correct: `$${Rmax}\\text{ m}$`,
        distractors: [`$${R1}\\text{ m}$`, `$${R1 * 4}\\text{ m}$`, `$${Math.round(R1 * 1.5)}\\text{ m}$`],
        explanation: {
          formulaUsed: '$R = R_{\\max}\\sin 2\\theta$',
          whyThisValue: '$\\sin(30^\\circ) = \\sin(150^\\circ) = 0.5$ হওয়ায় $R_{\\max} = 2R_1$।',
          steps: [`$R_{\\max} = \\frac{${R1}}{0.5} = ${Rmax}\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin22-r-equal-nh',
    label: '$R = nH$ হলে নিক্ষেপণ কোণ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const n = pickOne([1, 2, 4], rng);
      const val = 4 / n;
      const ans = val === 1 ? '$45^\\circ$' : `$\\tan^{-1}(${val})$`;
      return buildSmartMcq({
        signature: `kin22-rnh-${n}`,
        typeId: 22,
        formulaIndex: 0,
        formulaLabel: '$\\tan\\theta = \\frac{4H}{R}$',
        prompt: `কোন কোণে নিক্ষেপ করলে একটি প্রাসের আনুভূমিক পাল্লা তার সর্বোচ্চ উচ্চতার ${n === 1 ? 'সমান' : `$${n}$ গুণ`} হবে?`,
        correct: ans,
        distractors: [
          val === 1 ? '$30^\\circ$' : '$45^\\circ$',
          `$\\tan^{-1}(${n + 2})$`,
          `$\\tan^{-1}(${val + 1})$`,
        ],
        explanation: {
          formulaUsed: '$\\tan\\theta = \\frac{4H}{R}$',
          whyThisValue: '$R = nH$ বসালে সরাসরি $\\tan\\theta = \\frac{4}{n}$ পাওয়া যায়।',
          steps: [`$\\tan\\theta = \\frac{4}{${n}} = ${val} \\Rightarrow \\theta = ${val === 1 ? '45^\\circ' : `\\tan^{-1}(${val})`}$।`],
        },
        rng,
        stage,
      });
    },
  },
];

const T23_SMART: readonly SmartPatternDef[] = [
  {
    id: 'kin23-rpm-omega',
    label: 'RPM থেকে কৌণিক বেগ $\\omega$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const mult = pickOne([1, 2, 3, 4, 5], rng);
      const N = mult * 30;
      const ans = mult === 1 ? '\\pi' : `${mult}\\pi`;
      return buildSmartMcq({
        signature: `kin23-rpm-${N}`,
        typeId: 23,
        formulaIndex: 0,
        formulaLabel: '$\\omega = \\frac{2\\pi N}{60}$',
        prompt: `একটি পাখা প্রতি মিনিটে $${N}$ বার ঘোরে। পাখাটির কৌণিক বেগ কত?`,
        correct: `$${ans}\\text{ rad s}^{-1}$`,
        distractors: [
          `$${mult * 2}\\pi\\text{ rad s}^{-1}$`,
          `$${mult * 60}\\pi\\text{ rad s}^{-1}$`,
          `$\\frac{${mult}\\pi}{2}\\text{ rad s}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$\\omega = \\frac{2\\pi N}{t}$ ($t = 60\\text{ s}$)',
          whyThisValue: 'প্রতি মিনিট = $60\\text{ s}$ বসিয়ে ভাগ করতে হবে।',
          steps: [`$\\omega = \\frac{2\\pi \\times ${N}}{60} = ${ans}\\text{ rad s}^{-1}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin23-centripetal-acc',
    label: 'কেন্দ্রমুখী ত্বরণ $a_c = v^2/r$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const v = pickOne([6, 10, 12, 20], rng);
      const r = pickOne([2, 4, 5, 10], rng);
      const ans = (v * v) / r;
      return buildSmartMcq({
        signature: `kin23-ac-${v}-${r}`,
        typeId: 23,
        formulaIndex: 1,
        formulaLabel: '$a_c = \\frac{v^2}{r}$',
        prompt: `$${r}\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথে একটি বস্তু $${v}\\text{ ms}^{-1}$ সমদ্রুতিতে ঘুরলে কেন্দ্রমুখী ত্বরণ কত?`,
        correct: `$${ans}\\text{ ms}^{-2}$`,
        distractors: [
          `$${v / r}\\text{ ms}^{-2}$`,
          `$${ans * 2}\\text{ ms}^{-2}$`,
          `$${ans / 2}\\text{ ms}^{-2}$`,
        ],
        explanation: {
          formulaUsed: '$a_c = \\frac{v^2}{r}$',
          whyThisValue: 'সমদ্রুতিতে বৃত্তীয় গতির কেন্দ্রমুখী ত্বরণ বেগের বর্গের সমানুপাতিক।',
          steps: [`$a_c = \\frac{${v}^2}{${r}} = \\frac{${v * v}}{${r}} = ${ans}\\text{ ms}^{-2}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin23-v-omega-r',
    label: 'রৈখিক বেগ $v = \\omega r$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const N = pickOne([30, 60, 90], rng);
      const r = pickOne([2, 3, 4], rng);
      const wMult = N / 30;
      const vMult = wMult * r;
      return buildSmartMcq({
        signature: `kin23-vor-${N}-${r}`,
        typeId: 23,
        formulaIndex: 0,
        formulaLabel: '$v = \\omega r = \\frac{2\\pi N}{60}r$',
        prompt: `একটি কণা $${r}\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথে প্রতি মিনিটে $${N}$ বার ঘুরলে রৈখিক বেগ কত?`,
        correct: `$${vMult}\\pi\\text{ ms}^{-1}$`,
        distractors: [
          `$${wMult}\\pi\\text{ ms}^{-1}$`,
          `$${vMult * 2}\\pi\\text{ ms}^{-1}$`,
          `$${Math.max(1, vMult - 1)}\\pi\\text{ ms}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$\\omega = \\frac{2\\pi N}{60}$, $v = \\omega r$',
          whyThisValue: 'প্রথমে কৌণিক বেগ বের করে ব্যাসার্ধ $r$ দিয়ে গুণ করতে হবে।',
          steps: [
            `$\\omega = \\frac{2\\pi \\times ${N}}{60} = ${wMult}\\pi\\text{ rad s}^{-1}$।`,
            `$v = ${wMult}\\pi \\times ${r} = ${vMult}\\pi\\text{ ms}^{-1}$।`,
          ],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin23-clock-hands',
    label: 'ঘড়ির কাঁটার কৌণিক বেগ',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const item = pickOne(
        [
          {
            hand: 'সেকেন্ডের কাঁটার',
            T: '60\\text{ s}',
            ans: '\\frac{\\pi}{30}\\text{ rad s}^{-1}',
            w1: '\\frac{\\pi}{60}\\text{ rad s}^{-1}',
            w2: '\\frac{\\pi}{1800}\\text{ rad s}^{-1}',
            w3: '2\\pi\\text{ rad s}^{-1}',
          },
          {
            hand: 'মিনিটের কাঁটার',
            T: '3600\\text{ s}',
            ans: '\\frac{\\pi}{1800}\\text{ rad s}^{-1}',
            w1: '\\frac{\\pi}{30}\\text{ rad s}^{-1}',
            w2: '\\frac{\\pi}{3600}\\text{ rad s}^{-1}',
            w3: '\\frac{\\pi}{1800}\\text{ ms}^{-1}',
          },
          {
            hand: 'ঘণ্টার কাঁটার',
            T: '43200\\text{ s}',
            ans: '\\frac{\\pi}{21600}\\text{ rad s}^{-1}',
            w1: '\\frac{\\pi}{1800}\\text{ rad s}^{-1}',
            w2: '\\frac{\\pi}{43200}\\text{ rad s}^{-1}',
            w3: '\\frac{\\pi}{3600}\\text{ rad s}^{-1}',
          },
        ],
        rng
      );
      return buildSmartMcq({
        signature: `kin23-clock-${item.hand.slice(0, 4)}`,
        typeId: 23,
        formulaIndex: 2,
        formulaLabel: 'ঘড়ির কাঁটার $\\omega = \\frac{2\\pi}{T}$',
        prompt: `একটি দেওয়াল ঘড়ির ${item.hand} কৌণিক বেগ কত?`,
        correct: `$${item.ans}$`,
        distractors: [`$${item.w1}$`, `$${item.w2}$`, `$${item.w3}$`],
        explanation: {
          formulaUsed: '$\\omega = \\frac{2\\pi}{T}$',
          whyThisValue: `এই কাঁটার পর্যায়কাল $T = ${item.T}$।`,
          steps: [`$\\omega = \\frac{2\\pi}{${item.T}} = ${item.ans}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin23-arc-length',
    label: 'বৃত্তচাপ $s = r\\theta$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const k = pickOne([10, 20, 30, 50], rng);
      const denom = pickOne([3, 4, 6], rng);
      const r = k * denom;
      return buildSmartMcq({
        signature: `kin23-arc-${r}-${denom}`,
        typeId: 23,
        formulaIndex: 0,
        formulaLabel: '$s = r\\theta$',
        prompt: `$${r}\\text{ m}$ ব্যাসার্ধের একটি বৃত্তাকার পথে কোনো কণা কেন্দ্রে $\\frac{\\pi}{${denom}}\\text{ rad}$ কোণ উৎপন্ন করলে অতিক্রান্ত বৃত্তচাপের দৈর্ঘ্য কত?`,
        correct: `$${k}\\pi\\text{ m}$`,
        distractors: [
          `$${k * 2}\\pi\\text{ m}$`,
          `$${r}\\pi\\text{ m}$`,
          `$\\frac{${k}\\pi}{2}\\text{ m}$`,
        ],
        explanation: {
          formulaUsed: '$s = r\\theta$',
          whyThisValue: '$\\theta$ রেডিয়ানে থাকলে $r$-এর সাথে সরাসরি গুণ করে বৃত্তচাপ পাওয়া যায়।',
          steps: [`$s = ${r} \\times \\frac{\\pi}{${denom}} = ${k}\\pi\\text{ m}$।`],
        },
        rng,
        stage,
      });
    },
  },
  {
    id: 'kin23-torque-alpha',
    label: 'টর্ক থেকে কৌণিক ত্বরণ $\\alpha = \\frac{\\tau}{mK^2}$',
    generate: (stage: SmartStage, rng = Math.random): GeneratedQuestion => {
      const m = pickOne([1, 2, 3], rng);
      const K = pickOne([1, 2], rng);
      const alpha = pickOne([4, 5, 8, 10], rng);
      const tau = m * K * K * alpha;
      return buildSmartMcq({
        signature: `kin23-tau-${m}-${K}-${alpha}`,
        typeId: 23,
        formulaIndex: 1,
        formulaLabel: '$\\alpha = \\frac{\\tau}{mK^2}$',
        prompt: `$${m}\\text{ kg}$ ভর ও $${K}\\text{ m}$ চক্রগতির ব্যাসার্ধ বিশিষ্ট একটি চাকার ওপর $${tau}\\text{ Nm}$ টর্ক ক্রিয়া করলে কৌণিক ত্বরণ কত?`,
        correct: `$${alpha}\\text{ rad s}^{-2}$`,
        distractors: [
          `$${alpha}\\text{ ms}^{-2}$`,
          `$${alpha * 2}\\text{ rad s}^{-2}$`,
          `$${alpha + 2}\\text{ rad s}^{-2}$`,
        ],
        explanation: {
          formulaUsed: '$\\tau = I\\alpha = mK^2\\alpha$',
          whyThisValue: 'কৌণিক ত্বরণের একক $\\text{rad s}^{-2}$ (রৈখিক $\\text{ms}^{-2}$ নয়)।',
          steps: [`$\\alpha = \\frac{${tau}}{${m} \\times ${K}^2} = ${alpha}\\text{ rad s}^{-2}$।`],
        },
        rng,
        stage,
      });
    },
  },
];

export const CH03_KINEMATICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  17: T17_SMART,
  18: T18_SMART,
  19: T19_SMART,
  20: T20_SMART,
  21: T21_SMART,
  22: T22_SMART,
  23: T23_SMART,
};
