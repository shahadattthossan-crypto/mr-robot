import type { SmartPatternDef, TypeGenerator } from '../types';
import { buildSmartMcq, buildStaticDeck, pickOne, type StaticMcqSpec } from './helpers';

const T24_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q2',
    formulaLabel: 'সবল নিউক্লীয় বল',
    sourceTag: 'KhU B 24-25',
    prompt: 'নিচের কোনটি নিউক্লিয়াসে নিউক্লীয় উপাদানসমূহকে একত্রে আবদ্ধ করে রাখে?',
    options: ['মহাকর্ষ বল', 'তড়িৎ চৌম্বক বল', 'সবল নিউক্লীয় বল', 'দুর্বল নিউক্লীয় বল'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{নিউক্লিয়ন (প্রোটন + নিউট্রন)} \\leftrightarrow \\text{সবল নিউক্লীয় বল}$',
      whyThisValue: 'প্রোটন ও নিউট্রনকে নিউক্লিয়াসে একত্রে আবদ্ধ রাখে সবল নিউক্লীয় বল।',
      steps: ['এর পাল্লা মাত্র $10^{-15}\\text{ m}$ এবং বাহক কণা গ্লুওন/মেসন।'],
    },
  },
  {
    id: 'q3',
    formulaLabel: 'মৌলিক বলের পাল্লা',
    sourceTag: 'RU C 25-26',
    prompt: 'মৌলিক বল সম্পর্কে কোন বাক্যটি সত্য নয়?',
    options: [
      'প্রকৃতিতে চার ধরনের মৌলিক বল রয়েছে',
      'মহাকর্ষ বল এবং তড়িৎচৌম্বক বল হচ্ছে বিপরীত বর্গীয় বল',
      'সবল নিউক্লীয় বলের পাল্লা খুবই বেশি',
      'দুর্বল নিউক্লীয় বলের বাহক কণা বোসন',
    ],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\text{সবল নিউক্লীয় বলের পাল্লা} \\approx 10^{-15}\\text{ m}$',
      whyThisValue: 'সবল নিউক্লীয় বল সবচেয়ে শক্তিশালী হলেও এর পাল্লা খুবই ক্ষুদ্র ($10^{-15}\\text{ m}$)।',
      steps: ['বাকি তিনটি উক্তিই সঠিক; অসীম পাল্লার বল কেবল মহাকর্ষ ও তড়িৎচৌম্বক।'],
    },
  },
  {
    id: 'q4',
    formulaLabel: 'বাহক কণা',
    sourceTag: 'KhU A 18-19',
    prompt: 'তড়িৎ চৌম্বক বলের ক্ষেত্রে বাহক কণা কোনটি?',
    options: ['গ্লুওন', 'ফোটন', 'বোসন', 'গ্র্যাভিটন'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{EM বল} \\leftrightarrow \\text{ফোটন}$',
      whyThisValue: 'তড়িৎ চৌম্বক বল ফোটন বিনিময়ের মাধ্যমে কাজ করে।',
      steps: ['সবল নিউক্লীয় $\\to$ গ্লুওন, দুর্বল $\\to$ বোসন, মহাকর্ষ $\\to$ গ্র্যাভিটন।'],
    },
  },
  {
    id: 'q8',
    formulaLabel: 'আপেক্ষিক সবলতা',
    sourceTag: 'KhU A 16-17',
    prompt: 'তড়িৎ চৌম্বক বলের আপেক্ষিক সবলতা কত (মহাকর্ষ $= 1$ ধরলে)?',
    options: ['$10^{30}$', '$10^{35}$', '$10^{39}$', '$10^{41}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$S : E : W : G = 10^{41} : 10^{39} : 10^{30} : 1$',
      whyThisValue: 'মহাকর্ষ বলের সাপেক্ষে তড়িৎ চৌম্বক বলের আপেক্ষিক সবলতা $10^{39}$।',
      steps: ['ক্রম: সবল ($10^{41}$) $>$ তড়িৎচৌম্বক ($10^{39}$) $>$ দুর্বল ($10^{30}$) $>$ মহাকর্ষ ($1$)।'],
    },
  },
  {
    id: 'q9',
    formulaLabel: 'মৌলিক ভৌত রাশি',
    sourceTag: 'DU A 12-13',
    prompt: 'বলবিদ্যার বিভিন্ন মৌলিক ভৌত রাশিসমূহ হলো—',
    options: ['ভর, বল এবং সময়', 'ভর, দৈর্ঘ্য এবং সময়', 'বল, শক্তি এবং সময়', 'বল, ভর এবং সময়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{মৌলিক রাশি} = M \\text{ (ভর)},\\; L \\text{ (দৈর্ঘ্য)},\\; T \\text{ (সময়)}$',
      whyThisValue: 'নিউটনীয় বলবিদ্যার তিনটি মৌলিক রাশি হলো ভর, দৈর্ঘ্য ও সময়।',
      steps: ['বল ও শক্তি লব্ধ রাশি, মৌলিক নয়।'],
    },
  },
  {
    id: 'q10',
    formulaLabel: 'মৌলিক বল শনাক্তকরণ',
    sourceTag: 'RU H 16-17',
    prompt: 'নিচের কোনটি মৌলিক বল নয়?',
    options: ['শক্তিশালী নিউক্লীয় বল', 'মহাকর্ষ বল', 'তড়িৎ চৌম্বক বল', 'তড়িৎচালক বল'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\text{EMF} = \\frac{W}{q}\\;(\\text{একক: ভোল্ট})$',
      whyThisValue: 'তড়িৎচালক বল কোনো বল নয়, এটি একক চার্জের জন্য কৃতকাজ বা বিভব পার্থক্য।',
      steps: ['চারটি মৌলিক বল: মহাকর্ষ, তড়িৎচৌম্বক, সবল নিউক্লীয় ও দুর্বল নিউক্লীয়।'],
    },
  },
  {
    id: 'q11',
    formulaLabel: 'মৌলিক বলের সংখ্যা',
    sourceTag: 'RU F 15-16',
    prompt: 'প্রকৃতিতে মৌলিক বলের সংখ্যা কত?',
    options: ['$3$', '$4$', '$5$', '$2$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$N_{\\text{fundamental}} = 4$',
      whyThisValue: 'প্রকৃতিতে মৌলিক বল মোট ৪টি।',
      steps: ['মহাকর্ষ, তড়িৎচৌম্বক, সবল নিউক্লীয় ও দুর্বল নিউক্লীয় বল।'],
    },
  },
  {
    id: 'q12',
    formulaLabel: 'পরমাণুর গঠন বল',
    sourceTag: 'RU F 14-15',
    prompt: 'প্রোটন ও ইলেকট্রনের মধ্যে আকর্ষণের জন্য নিচের কোন বলটি দায়ী?',
    options: ['শক্তিশালী নিউক্লীয় বল', 'দুর্বল বল', 'মাধ্যাকর্ষণ বল', 'তড়িৎ চুম্বকীয় বল'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$F = \\frac{1}{4\\pi\\epsilon_0}\\frac{q_1 q_2}{r^2}$',
      whyThisValue: 'ধনাত্মক প্রোটন ও ঋণাত্মক ইলেকট্রনকে আবদ্ধ রাখে তড়িৎ চুম্বকীয় বল।',
      steps: ['এই বল পরমাণু ও অণুর স্থায়িত্বের জন্য দায়ী।'],
    },
  },
  {
    id: 'q14',
    formulaLabel: 'সবলতার অনুপাত',
    sourceTag: 'DU A 04-05',
    prompt: 'মহাকর্ষ বল সবল নিউক্লীয় বলের তুলনায় কত গুণ তীব্র?',
    options: ['$10^{-30}$', '$10^{-41}$', '$10^{40}$', '$10^{42}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{F_G}{F_S} = \\frac{1}{10^{41}} = 10^{-41}$',
      whyThisValue: 'সবল নিউক্লীয় বলের সাপেক্ষে মহাকর্ষ বলের তীব্রতা $10^{-41}$ গুণ।',
      steps: ['সবল নিউক্লীয় $= 1$ ধরলে মহাকর্ষ $= 10^{-41}$।'],
    },
  },
  {
    id: 'q17',
    formulaLabel: 'সবল বলের বাহক',
    sourceTag: 'RU G 16-17',
    prompt: 'নিউক্লিয়নের মধ্যে কোন কণার পারস্পরিক বিনিময়ের দ্বারা সবল নিউক্লিয়ার বলের উৎপত্তি হয়?',
    options: ['গ্র্যাভিটন', 'গ্লুয়ন', 'নিউট্রিনো', 'ইলেকট্রন'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\text{সবল নিউক্লীয় বল} \\leftrightarrow \\text{গ্লুয়ন}$',
      whyThisValue: 'কোয়ার্ক ও নিউক্লিয়নের মধ্যে গ্লুয়ন কণা বিনিময়ে সবল নিউক্লীয় বল সৃষ্টি হয়।',
      steps: ['গ্র্যাভিটন মহাকর্ষ বলের বাহক, আর গ্লুয়ন সবল নিউক্লীয় বলের।'],
    },
  },
];

const T25_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q18',
    formulaLabel: 'নিউটনের ২য় সূত্র',
    sourceTag: 'JnU A 25-26',
    prompt: 'বস্তুর ওপর প্রযুক্ত বাহ্যিক বলের লব্ধি যখন শূন্য হয়, তখন—',
    options: ['$\\vec{a} = 0$', '$\\vec{v} = 0$', '$\\vec{a} = \\text{অশূন্য ধ্রুবক}$', 'সবগুলো'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{F}_{\\text{net}} = m\\vec{a}$',
      whyThisValue: 'লব্ধি বল শূন্য হলে ভর অশূন্য হওয়ায় ত্বরণ $\\vec{a} = 0$ হয়।',
      steps: ['বেগ শূন্য না হয়ে ধ্রুবক সমবেগও থাকতে পারে, তাই সর্বদা $\\vec{a} = 0$।'],
    },
  },
  {
    id: 'q22',
    formulaLabel: 'লব্ধি বল থেকে ত্বরণ',
    sourceTag: 'BUP FST 24-25',
    prompt: '$10\\text{ kg}$ ভরের বস্তুতে $100\\text{ N}$ বল প্রয়োগ করলে তার ত্বরণ হবে—',
    options: ['$1\\text{ ms}^{-2}$', '$10\\text{ ms}^{-2}$', '$110\\text{ ms}^{-2}$', '$1000\\text{ ms}^{-2}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a = \\frac{F}{m}$',
      whyThisValue: '$a = 100 / 10 = 10\\text{ ms}^{-2}$।',
      steps: ['সরাসরি $F = ma$ থেকে $a = \\frac{100}{10} = 10\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q23',
    formulaLabel: 'একই বল, ভর পার্থক্য',
    sourceTag: 'DU A 25-26',
    prompt: '$m_1$ ও $m_2$ ভরের দুটি বস্তুতে একই বল $F$ প্রয়োগে যথাক্রমে $12\\text{ ms}^{-2}$ ও $3.30\\text{ ms}^{-2}$ ত্বরণ হয়। $(m_2 - m_1)$ ভরে একই বল $F$ দিলে ত্বরণ কত?',
    options: [
      '$\\frac{m_2 \\times 3.30}{m_1 - m_2}$',
      '$\\frac{m_1 \\times 3.30}{m_2 - m_1}$',
      '$\\frac{m_2 \\times 12}{m_2 - m_1}$',
      '$\\frac{m_1 \\times 12}{m_2 - m_1}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$F = m_1 a_1 = (m_2 - m_1) a_3$',
      whyThisValue: 'বল একই থাকায় $F = 12 m_1$, ফলে $a_3 = \\frac{12 m_1}{m_2 - m_1}$।',
      steps: ['$a_3 = \\frac{F}{m_2 - m_1} = \\frac{m_1 \\times 12}{m_2 - m_1}$।'],
    },
  },
  {
    id: 'q24',
    formulaLabel: 'বল সরানোর পর সমবেগ',
    sourceTag: 'JU 25-26',
    prompt: '$15\\text{ N}$ বল কোনো বস্তুর ওপর $4\\text{ s}$ কাজ করে বন্ধ হয়। পরবর্তী $9\\text{ s}$-এ বস্তুটি $54\\text{ m}$ গেলে ভর কত?',
    options: ['$5\\text{ kg}$', '$2.5\\text{ kg}$', '$10\\text{ kg}$', '$1\\text{ kg}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\frac{s}{t},\\quad m = \\frac{Ft}{v}$',
      whyThisValue: 'সমবেগ $v = 54/9 = 6\\text{ ms}^{-1}$, তাই $m = (15 \\times 4)/6 = 10\\text{ kg}$।',
      steps: ['বল বন্ধ হলে সমবেগে চলে: $v = 6\\text{ ms}^{-1}$।', '$a = 6/4 = 1.5\\text{ ms}^{-2} \\implies m = 15/1.5 = 10\\text{ kg}$।'],
    },
  },
  {
    id: 'q25',
    formulaLabel: 'ক্রিয়া-প্রতিক্রিয়া কোণ',
    sourceTag: 'KhU A 19-20',
    prompt: 'নিউটনের গতির তৃতীয় সূত্রানুসারে ক্রিয়া-প্রতিক্রিয়ার মধ্যবর্তী কোণ কত ডিগ্রি?',
    options: ['$0^\\circ$', '$90^\\circ$', '$180^\\circ$', '$360^\\circ$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\vec{F}_{12} = -\\vec{F}_{21}$',
      whyThisValue: 'ক্রিয়া ও প্রতিক্রিয়া সমান ও ঠিক বিপরীতমুখী, তাই মধ্যবর্তী কোণ $180^\\circ$।',
      steps: ['দুটি বিপরীতমুখী ভেক্টরের মধ্যবর্তী কোণ সর্বদা $180^\\circ$।'],
    },
  },
  {
    id: 'q28',
    formulaLabel: 'বাতাসের বাধায় পড়ন্ত বস্তু',
    sourceTag: 'GST A 23-24',
    prompt: 'গাছ থেকে $2\\text{ kg}$ ভরের একটি নারিকেল সোজা নিচে পড়ছে। বাতাসের বাধা $8.6\\text{ N}$ হলে নারিকেলটির ত্বরণ কত?',
    options: ['$5.5\\text{ ms}^{-2}$', '$4.5\\text{ ms}^{-2}$', '$14.5\\text{ ms}^{-2}$', '$-14.5\\text{ ms}^{-2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a = g - \\frac{f}{m}$',
      whyThisValue: 'নিট বল $2 \\times 9.8 - 8.6 = 11\\text{ N}$, তাই $a = 11/2 = 5.5\\text{ ms}^{-2}$।',
      steps: ['$a = 9.8 - \\frac{8.6}{2} = 9.8 - 4.3 = 5.5\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q30',
    formulaLabel: 'km/h থেকে বল নির্ণয়',
    sourceTag: 'JU A 24-25',
    prompt: '$30\\text{ kg}$ ভরের স্থির বস্তুতে নির্দিষ্ট বল প্রয়োগ করায় $2$ মিনিটে বেগ $36\\text{ km/h}$ হলো। প্রযুক্ত বল কত?',
    options: ['$2\\text{ N}$', '$2.5\\text{ N}$', '$5\\text{ N}$', '$5.5\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F = m\\frac{v - u}{t}$',
      whyThisValue: '$v = 36/3.6 = 10\\text{ ms}^{-1}$, $t = 120\\text{ s} \\implies F = 30 \\times 10 / 120 = 2.5\\text{ N}$।',
      steps: ['মিনিটকে সেকেন্ডে ($120\\text{ s}$) ও $\\text{km/h}$-কে $\\text{ms}^{-1}$ ($10$) নিতে হবে।'],
    },
  },
  {
    id: 'q38',
    formulaLabel: 'লব্ধি বল শূন্যের শর্ত',
    sourceTag: 'RU C 23-24',
    prompt: 'নিউটনের ২য় সূত্র $F = ma$ অনুযায়ী $v$ বেগে চলমান কোনো বস্তুর ভর শূন্য না হয়েও কখন বল শূন্য হয়?',
    options: ['$v$ ধ্রুবক হলে', '$v$-এর মান কম হলে', '$v$-এর মান খুব বেশি হলে', 'সবগুলোই সঠিক'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F = m\\frac{dv}{dt} = 0 \\iff v = \\text{ধ্রুবক}$',
      whyThisValue: 'বেগ $v$ ধ্রুবক হলে ত্বরণ $a = 0$, ফলে প্রযুক্ত লব্ধি বল $F = 0$ হয়।',
      steps: ['বেগের মান কম বা বেশি যা-ই হোক, পরিবর্তন শূন্য হলেই $F = 0$।'],
    },
  },
  {
    id: 'q39',
    formulaLabel: 'পড়ন্ত আমের ত্বরণ',
    sourceTag: 'GST A 21-22',
    prompt: 'গাছ থেকে $0.5\\text{ kg}$ ভরের একটি আম খাড়া নিচে পড়ছে। বাতাসের বাধা $2.4\\text{ N}$ হলে আমটির ত্বরণ কত $\\text{ms}^{-2}$?',
    options: ['$5.0$', '$5.5$', '$6.0$', '$6.5$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a = g - \\frac{f}{m}$',
      whyThisValue: '$a = 9.8 - \\frac{2.4}{0.5} = 9.8 - 4.8 = 5.0\\text{ ms}^{-2}$।',
      steps: ['ওজন $mg = 4.9\\text{ N}$, নিট বল $= 4.9 - 2.4 = 2.5\\text{ N} \\implies a = 2.5/0.5 = 5.0$।'],
    },
  },
  {
    id: 'q44',
    formulaLabel: 'বলের অনুপাত ও ভর',
    sourceTag: 'DU A 18-19',
    prompt: '$10\\text{ kg}$ বস্তুতে $2F$ বলে ত্বরণ $60\\text{ ms}^{-2}$ হয়। $M$ ভরের বস্তুতে $5F$ বলে ত্বরণ $50\\text{ ms}^{-2}$ হলে $M$ কত?',
    options: ['$3.3\\text{ kg}$', '$4.8\\text{ kg}$', '$21\\text{ kg}$', '$30\\text{ kg}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{M a_2}{m_1 a_1} = \\frac{F_2}{F_1}$',
      whyThisValue: '$2F = 600 \\implies F = 300\\text{ N}$, ফলে $5F = 1500\\text{ N}$ এবং $M = 1500/50 = 30\\text{ kg}$।',
      steps: ['$M = \\frac{5 \\times 300}{50} = 30\\text{ kg}$।'],
    },
  },
  {
    id: 'q47',
    formulaLabel: 'ত্বরণের অনুপাত',
    sourceTag: 'RU C 20-21',
    prompt: '$1\\text{ N}$ বল $2\\text{ kg}$ ভরে এবং $2\\text{ N}$ বল $4\\text{ kg}$ ভরে প্রয়োগ করা হলো। ১ম ও ২য় ক্ষেত্রের ত্বরণের অনুপাত কত?',
    options: ['$1 : 1$', '$2 : 1$', '$4 : 1$', '$1 : 2$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a_1 = \\frac{1}{2},\\quad a_2 = \\frac{2}{4} = \\frac{1}{2}$',
      whyThisValue: 'উভয় ক্ষেত্রেই ত্বরণ $0.5\\text{ ms}^{-2}$, তাই অনুপাত $1 : 1$।',
      steps: ['$a_1 : a_2 = 0.5 : 0.5 = 1 : 1$।'],
    },
  },
  {
    id: 'q54',
    formulaLabel: 'ব্রেক কষে থামার বল',
    sourceTag: 'CU A 10-11',
    prompt: '$200\\text{ kg}$ ভরের মোটরগাড়ি $30\\text{ ms}^{-1}$ বেগে চলছে। ব্রেক কষে $20\\text{ m}$ দূরত্বে থামাতে বাধাদানকারী বল কত?',
    options: ['$4500\\text{ N}$', '$3000\\text{ N}$', '$2500\\text{ N}$', '$3500\\text{ N}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F = \\frac{mu^2}{2s}$',
      whyThisValue: '$F = \\frac{200 \\times 900}{2 \\times 20} = 5 \\times 900 = 4500\\text{ N}$।',
      steps: ['মন্দন $a = 900/40 = 22.5\\text{ ms}^{-2} \\implies F = 200 \\times 22.5 = 4500\\text{ N}$।'],
    },
  },
];

const T26_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q70',
    formulaLabel: 'গতিশক্তি-ভরবেগ সম্পর্ক',
    sourceTag: 'JnU A 25-26',
    prompt: 'একটি বস্তুর ভরবেগ $P$। যদি বস্তুটির গতিশক্তি দ্বিগুণ করা হয়, তবে তার ভরবেগ কত হবে?',
    options: ['$2P$', '$8P$', '$\\sqrt{2}P$', '$4P$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P = \\sqrt{2mE_k} \\implies P \\propto \\sqrt{E_k}$',
      whyThisValue: 'গতিশক্তি $2$ গুণ হলে ভরবেগ $\\sqrt{2}$ গুণ হয়।',
      steps: ['$P_2 = \\sqrt{2} P_1 = \\sqrt{2}P$।'],
    },
  },
  {
    id: 'q73',
    formulaLabel: 'হাতুড়ি-পেরেক মোট বল',
    sourceTag: 'KhU A 25-26',
    prompt: '$5\\text{ kg}$ ভরের হাতুড়ি $5\\text{ m}$ উঁচু থেকে পেরেকের ওপর পড়ে $\\frac{1}{20}\\text{ s}$-এ স্থির হলো। পেরেকের ওপর মোট বল কত? [$g = 10\\text{ ms}^{-2}$]',
    options: ['$100\\text{ N}$', '$1050\\text{ N}$', '$500\\text{ N}$', '$1000\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = \\sqrt{2gh},\\quad F_{\\text{total}} = \\frac{mv}{t} + mg$',
      whyThisValue: '$v = \\sqrt{100} = 10\\text{ ms}^{-1}$, ঘাত বল $= 5 \\times 10 \\times 20 = 1000\\text{ N}$, ওজন $= 50\\text{ N}$, মোট $= 1050\\text{ N}$।',
      steps: ['$F_{\\text{total}} = 1000 + 50 = 1050\\text{ N}$।'],
    },
  },
  {
    id: 'q74',
    formulaLabel: 'ঘাত বলের সংজ্ঞা',
    sourceTag: 'CU A 24-25',
    prompt: 'খুব অল্প সময়ের মধ্যে খুব বড় মানের বল প্রযুক্ত হলে তাকে কী বলে?',
    options: ['সংশক্তি বল', 'ঘাতবল', 'পারমাণবিক বল', 'ঘূর্ণন বল'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F_{\\text{impulsive}} = \\frac{\\Delta p}{\\Delta t}\\;(\\Delta t \\to 0)$',
      whyThisValue: 'ক্ষণস্থায়ী অতি বৃহৎ মানের বলকে ঘাত বল (Impulsive force) বলে।',
      steps: ['আর ঘাত বল ও সময়ের গুণফল হলো বলের ঘাত (Impulse)।'],
    },
  },
  {
    id: 'q75',
    formulaLabel: 'বলের ঘাত থেকে বেগ পরিবর্তন',
    sourceTag: 'CU A 24-25',
    prompt: '$6\\text{ kg}$ ভরের স্থির বস্তুর ওপর $6\\text{ s}$ ধরে $2\\text{ N}$ বল প্রযুক্ত হলে বেগের পরিবর্তন কত?',
    options: ['$4\\text{ ms}^{-1}$', '$0.5\\text{ ms}^{-1}$', '$2.0\\text{ ms}^{-1}$', '$8.0\\text{ ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\Delta v = \\frac{Ft}{m}$',
      whyThisValue: '$\\Delta v = \\frac{2 \\times 6}{6} = 2.0\\text{ ms}^{-1}$।',
      steps: ['$6$ আর $6$ কেটে সরাসরি $2.0\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q78',
    formulaLabel: 'সমান বলের ঘাত',
    sourceTag: 'RU C 25-26',
    prompt: 'দ্রুত ছুটে আসা দুটি গোলককে একই বল প্রয়োগে সমান সময়ে থামানো হলো। ১মটির ভর ২য়টির দ্বিগুণ হলে ১মটির বেগ ২য়টির—',
    options: ['অর্ধেক', 'দ্বিগুণ', 'এক চতুর্থাংশ', 'তথ্য অসম্পূর্ণ'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$m_1 v_1 = m_2 v_2 = Ft$',
      whyThisValue: 'ভরবেগ সমান হওয়ায় $v \\propto 1/m$; ভর দ্বিগুণ হলে বেগ অর্ধেক।',
      steps: ['$2m \\cdot v_1 = m \\cdot v_2 \\implies v_1 = \\frac{1}{2} v_2$।'],
    },
  },
  {
    id: 'q84',
    formulaLabel: 'বলের ঘাত ও বেগ',
    sourceTag: 'RU C 24-25',
    prompt: '$50\\text{ kg}$ ভরের স্থির বস্তুর ওপর $5\\text{ s}$ ব্যাপী $10\\text{ N}$ বল প্রযুক্ত হলে বেগের পরিবর্তন কত হবে?',
    options: ['$1\\text{ ms}^{-1}$', '$10\\text{ ms}^{-1}$', '$50\\text{ ms}^{-1}$', '$0.5\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta v = \\frac{Ft}{m}$',
      whyThisValue: '$\\Delta v = \\frac{10 \\times 5}{50} = 1\\text{ ms}^{-1}$।',
      steps: ['বলের ঘাত $50\\text{ Ns}$ ভাগ ভর $50\\text{ kg} = 1\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q88',
    formulaLabel: 'ক্রিকেট বল ক্যাচ ধরার বল',
    sourceTag: 'JU A 24-25',
    prompt: '$30\\text{ m/s}$ বেগে আগত $220\\text{ g}$ ভরের ক্রিকেট বলকে খেলোয়াড় $0.2\\text{ s}$-এ থামালে প্রযুক্ত গড় বল কত?',
    options: ['$50\\text{ N}$', '$44\\text{ N}$', '$33\\text{ N}$', '$55\\text{ N}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F = \\frac{mv}{t}$',
      whyThisValue: '$F = \\frac{0.22 \\times 30}{0.2} = 1.1 \\times 30 = 33\\text{ N}$।',
      steps: ['$220\\text{ g} = 0.22\\text{ kg}$, $0.22 / 0.2 = 1.1 \\implies 1.1 \\times 30 = 33\\text{ N}$।'],
    },
  },
  {
    id: 'q89',
    formulaLabel: 'ভরবেগের পরিবর্তন',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি বস্তুর ওপর $6\\text{ N}$ বল $11\\text{ s}$ ক্রিয়া করে। ভরবেগের পরিবর্তন কত?',
    options: ['$40\\text{ kg ms}^{-1}$', '$56\\text{ kg ms}^{-1}$', '$66\\text{ kg ms}^{-1}$', '$60\\text{ kg ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\Delta p = F \\times t$',
      whyThisValue: '$\\Delta p = 6 \\times 11 = 66\\text{ kg ms}^{-1}$।',
      steps: ['ভরবেগের পরিবর্তনই বলের ঘাত $Ft$।'],
    },
  },
  {
    id: 'q91',
    formulaLabel: 'ঘাত বলের মাত্রা',
    sourceTag: 'CU A 21-22',
    prompt: 'ঘাতবলের মাত্রা সূত্র কোনটি?',
    options: ['$[MLT^{-2}]$', '$[MLT^2]$', '$[ML^2T^{-2}]$', '$[MLT^{-1}]$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$[\\text{ঘাত বল}] = [F] = [MLT^{-2}]$',
      whyThisValue: 'ঘাত বল মূলত এক ধরনের বল, তাই এর মাত্রা $[MLT^{-2}]$ (বলের ঘাত নয়!)।',
      steps: ['সতর্কতা: বলের ঘাত $[MLT^{-1}]$, কিন্তু ঘাত বল $[MLT^{-2}]$।'],
    },
  },
  {
    id: 'q93',
    formulaLabel: 'বিপরীত দিকে ফিরে যাওয়া',
    sourceTag: 'GST A 22-23',
    prompt: '$0.4\\text{ kg}$ ভরের বল $12\\text{ ms}^{-1}$ বেগে এসে কিক খেয়ে বিপরীত দিকে $5\\text{ ms}^{-1}$ বেগ পেল ($t = 0.02\\text{ s}$)। প্রযুক্ত বল কত $\\text{N}$?',
    options: ['$340$', '$300$', '$240$', '$140$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$F = \\frac{m(v_1 + v_2)}{t}$',
      whyThisValue: 'বিপরীত দিকে ফেরায় $\\Delta v = 12 + 5 = 17\\text{ ms}^{-1}$, $F = \\frac{0.4 \\times 17}{0.02} = 340\\text{ N}$।',
      steps: ['$0.4 / 0.02 = 20 \\implies 20 \\times 17 = 340\\text{ N}$।'],
    },
  },
  {
    id: 'q94',
    formulaLabel: 'সমান গতিশক্তিতে ভরবেগ অনুপাত',
    sourceTag: 'JU A 24-25',
    prompt: '$4m$ এবং $16m$ ভরের দুটি গতিশীল বস্তুর গতিশক্তি একই হলে তাদের রৈখিক ভরবেগের অনুপাত কত?',
    options: ['$1 : 4$', '$2 : 4$', '$1 : 2$', '$4 : 1$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$P_1 : P_2 = \\sqrt{m_1} : \\sqrt{m_2}$',
      whyThisValue: '$P_1 : P_2 = \\sqrt{4m} : \\sqrt{16m} = 2 : 4 = 1 : 2$।',
      steps: ['সরলতম অনুপাত $1 : 2$।'],
    },
  },
  {
    id: 'q98',
    formulaLabel: 'দেয়ালে ধাক্কা ও বলের ঘাত',
    sourceTag: 'GST A 20-21',
    prompt: '$5\\text{ kg}$ ভরের বস্তু $1.2\\text{ ms}^{-1}$ বেগে দেয়ালে লম্বভাবে ধাক্কা খেয়ে $0.8\\text{ ms}^{-1}$ বেগে বিপরীত দিকে ফিরলে বলের ঘাত কত $\\text{Ns}$?',
    options: ['$4$', '$5$', '$6$', '$10$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$J = m(v_1 + v_2)$',
      whyThisValue: '$J = 5 \\times (1.2 + 0.8) = 5 \\times 2.0 = 10\\text{ Ns}$।',
      steps: ['বিপরীত দিকে ফেরায় বেগ দুটি যোগ হয়।'],
    },
  },
];

const T27_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q72',
    formulaLabel: 'পাখি-বুলেট অস্থিতিস্থাপক সংঘর্ষ',
    sourceTag: 'BUP 25-26',
    prompt: '$4\\text{ kg}$ ভরের স্থির পাখিতে $20\\text{ g}$ ভরের বুলেট $200\\text{ ms}^{-1}$ বেগে ঢুকে রয়ে গেলে পাখিটির অনুভূমিক বেগ প্রায় কত?',
    options: ['$1\\text{ ms}^{-1}$', '$4\\text{ ms}^{-1}$', '$10\\text{ ms}^{-1}$', '$7\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V = \\frac{mv}{M + m} \\approx \\frac{mv}{M}$',
      whyThisValue: '$V = \\frac{0.02 \\times 200}{4.02} = \\frac{4}{4.02} \\approx 1\\text{ ms}^{-1}$।',
      steps: ['$20\\text{ g} = 0.02\\text{ kg}$, $0.02 \\times 200 = 4\\text{ kgms}^{-1}$।'],
    },
  },
  {
    id: 'q82',
    formulaLabel: 'বন্দুকের পশ্চাৎ বেগ',
    sourceTag: 'JnU A 17-18',
    prompt: '$5\\text{ g}$ ভরের বুলেট $6\\text{ kg}$ ভরের বন্দুক থেকে $300\\text{ ms}^{-1}$ বেগে নিক্ষিপ্ত হলে বন্দুকের পশ্চাৎ বেগ কত?',
    options: ['$0.25\\text{ ms}^{-1}$', '$0.5\\text{ ms}^{-1}$', '$1.0\\text{ ms}^{-1}$', '$2.0\\text{ ms}^{-1}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V = \\frac{mv}{M}$',
      whyThisValue: '$V = \\frac{0.005 \\times 300}{6} = \\frac{1.5}{6} = 0.25\\text{ ms}^{-1}$।',
      steps: ['$5\\text{ g} = 5 \\times 10^{-3}\\text{ kg}$; $5 \\times 300 / 1000 = 1.5$।'],
    },
  },
  {
    id: 'q97',
    formulaLabel: 'বিস্ফোরণে বেগের অনুপাত',
    sourceTag: 'DU A 19-20',
    prompt: 'স্থির বস্তু বিস্ফোরিত হয়ে $m_1$ ও $m_2$ ভরের দুটি খণ্ডে পরিণত হয়ে বিপরীত দিকে $v_1$ ও $v_2$ বেগে চললে $\\frac{v_1}{v_2}$-এর মান কত?',
    options: ['$\\frac{m_1}{m_2}$', '$-\\frac{m_2}{m_1}$', '$\\frac{m_2}{m_1}$', '$\\sqrt{\\frac{m_2}{m_1}}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$m_1 v_1 = m_2 v_2 \\implies \\frac{v_1}{v_2} = \\frac{m_2}{m_1}$',
      whyThisValue: 'ভরবেগের সংরক্ষণ থেকে দুই খণ্ডের দ্রুতির অনুপাত ভরের ব্যস্তানুপাতিক।',
      steps: ['আদি ভরবেগ শূন্য হওয়ায় $m_1 v_1 = m_2 v_2$।'],
    },
  },
  {
    id: 'q107',
    formulaLabel: 'বালু ঝরা ট্রাকের বেগ',
    sourceTag: 'RU C 19-20',
    prompt: '$5$ মেট্রিক টন বালুবোঝাই ট্রাক $20\\text{ m/s}$ বেগে চলার সময় মিনিটে $20\\text{ kg}$ বালু ঝরলে ভরবেগ সংরক্ষিত অবস্থায় $50$ মিনিট পর বেগ কত?',
    options: ['$19.98\\text{ m/s}$', '$25\\text{ m/s}$', '$25.5\\text{ m/s}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$M_1 v_1 = M_2 v_2$',
      whyThisValue: 'ঝরা বালু $= 20 \\times 50 = 1000\\text{ kg}$, বাকি ভর $= 4000\\text{ kg} \\implies v_2 = \\frac{5000 \\times 20}{4000} = 25\\text{ m/s}$।',
      steps: ['$5\\text{ ton} = 5000\\text{ kg}$; $5000 - 1000 = 4000\\text{ kg}$।'],
    },
  },
  {
    id: 'q108',
    formulaLabel: 'একই দিকে মিলিত সংঘর্ষ',
    sourceTag: 'DU A 13-14',
    prompt: '$4\\text{ kg}$ ও $6\\text{ kg}$ ভরের দুটি বস্তু যথাক্রমে $10\\text{ ms}^{-1}$ ও $5\\text{ ms}^{-1}$ বেগে একই দিকে চলে ধাক্কা খেয়ে যুক্ত হলে বেগ কত?',
    options: ['$10\\text{ ms}^{-1}$', '$7\\text{ ms}^{-1}$', '$6\\text{ ms}^{-1}$', '$4\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$',
      whyThisValue: '$V = \\frac{4 \\times 10 + 6 \\times 5}{4 + 6} = \\frac{70}{10} = 7\\text{ ms}^{-1}$।',
      steps: ['একই দিক হওয়ায় দুটি ভরবেগ যোগ হয়েছে।'],
    },
  },
  {
    id: 'q126',
    formulaLabel: 'বিপরীতমুখী মিলিত সংঘর্ষ',
    sourceTag: 'JU 25-26',
    prompt: '$10\\text{ kg}$ ও $20\\text{ kg}$ ভরের দুটি বস্তু $10\\text{ ms}^{-1}$ ও $5\\text{ ms}^{-1}$ বেগে বিপরীত দিকে এসে যুক্ত হলে মিলিত বেগ কত?',
    options: ['$6.66\\text{ ms}^{-1}$', '$4.50\\text{ ms}^{-1}$', '$0\\text{ ms}^{-1}$', '$7.50\\text{ ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$V = \\frac{m_1 u_1 - m_2 u_2}{m_1 + m_2}$',
      whyThisValue: '$P_{\\text{net}} = 10 \\times 10 - 20 \\times 5 = 100 - 100 = 0 \\implies V = 0\\text{ ms}^{-1}$।',
      steps: ['দুটির ভরবেগ সমান ও বিপরীত হওয়ায় যুক্ত বস্তুটি থেমে যায়।'],
    },
  },
  {
    id: 'q131',
    formulaLabel: 'বন্দুকের পশ্চাৎ বেগ',
    sourceTag: 'KhU B 24-25',
    prompt: '$5\\text{ kg}$ ভরের বন্দুক হতে $20\\text{ g}$ ভরের গুলি $1000\\text{ m/s}$ বেগে ছোড়া হলে বন্দুকের পশ্চাৎ বেগ কত?',
    options: ['$4\\text{ m/s}$', '$4000\\text{ m/s}$', '$40\\text{ m/s}$', '$400\\text{ m/s}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$V = \\frac{mv}{M}$',
      whyThisValue: '$V = \\frac{0.02 \\times 1000}{5} = \\frac{20}{5} = 4\\text{ m/s}$।',
      steps: ['$20\\text{ g} \\times 1000\\text{ m/s} = 20\\text{ kg m/s}$ ভাগ $5\\text{ kg} = 4\\text{ m/s}$।'],
    },
  },
  {
    id: 'q133',
    formulaLabel: 'অর্ধেক বেগ হারানো বুলেট',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি বুলেট কোনো লক্ষ্যবস্তুতে $3\\text{ cm}$ ভেদ করে অর্ধেক বেগ হারায়। বুলেটটি আরও কত $\\text{cm}$ পথ ভেদ করবে?',
    options: ['$1$', '$1.5$', '$2$', '$3$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$x = \\frac{s}{3}$',
      whyThisValue: 'অর্ধেক বেগ হারালে বাকি পথ $x = \\frac{s}{3} = \\frac{3}{3} = 1\\text{ cm}$।',
      steps: ['$(u/2)^2 = u^2 - 2as \\implies 2as = \\frac{3}{4}u^2$ এবং $2ax = \\frac{1}{4}u^2 \\implies x = s/3$।'],
    },
  },
  {
    id: 'q135',
    formulaLabel: 'বন্দুকের পশ্চাৎ বেগ',
    sourceTag: 'RU C 24-25',
    prompt: '$3\\text{ kg}$ ভরের বন্দুক থেকে $210\\text{ g}$ ভরের গুলি $100\\text{ ms}^{-1}$ বেগে বের হলে বন্দুকের পশ্চাৎ বেগ কত $\\text{ms}^{-1}$?',
    options: ['$0.70$', '$7.0$', '$0.63$', '$6.3$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$V = \\frac{mv}{M}$',
      whyThisValue: '$V = \\frac{0.21 \\times 100}{3} = \\frac{21}{3} = 7.0\\text{ ms}^{-1}$।',
      steps: ['$210\\text{ g} = 0.21\\text{ kg}$, $0.21 \\times 100 = 21$।'],
    },
  },
  {
    id: 'q138',
    formulaLabel: 'দেওয়ালে বুলেট ভেদ',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি বুলেট দেওয়ালের ভেতর $2$ ইঞ্চি ঢোকার পর অর্ধেক বেগ হারায়। বুলেটটি আরও কত ইঞ্চি ঢুকবে?',
    options: ['$2$', '$\\frac{2}{3}$', '$1$', '$\\frac{1}{2}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$x = \\frac{s}{3}$',
      whyThisValue: 'শর্টকাট $x = \\frac{s}{3} = \\frac{2}{3}$ ইঞ্চি।',
      steps: ['অর্ধেক বেগ হারালে অতিরিক্ত ভেদ সর্বদা প্রাথমিক ভেদের এক-তৃতীয়াংশ।'],
    },
  },
  {
    id: 'q140',
    formulaLabel: 'তক্তা ভেদ বনাম বেগ',
    sourceTag: 'DU A 13-14',
    prompt: 'একটি বুলেট একটি কাঠের তক্তা ভেদ করতে পারে। বুলেটটির গতি $4$ গুণ করলে একই মাপের কয়টি তক্তা ভেদ করবে?',
    options: ['$12$', '$9$', '$8$', '$16$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$N \\propto v^2$',
      whyThisValue: 'বেগ $4$ গুণ হলে $N = 4^2 = 16$টি তক্তা ভেদ করবে।',
      steps: ['গতিশক্তি $v^2$-এর সমানুপাতিক হওয়ায় ভেদ ক্ষমতা $16$ গুণ হয়।'],
    },
  },
  {
    id: 'q148',
    formulaLabel: 'তক্তা ভেদে প্রয়োজনীয় বেগ',
    sourceTag: 'RU F 12-13',
    prompt: 'একটি রাইফেলের গুলি একটি তক্তা ভেদ করতে পারে। ঐরূপ $25$টি তক্তা ভেদ করতে বেগ কতগুণ করতে হবে?',
    options: ['$3$ গুণ', '$4$ গুণ', '$5$ গুণ', '$6$ গুণ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v \\propto \\sqrt{N}$',
      whyThisValue: '$25$টি তক্তা ভেদ করতে বেগ $\\sqrt{25} = 5$ গুণ করতে হবে।',
      steps: ['$N = n^2 \\implies n = \\sqrt{25} = 5$।'],
    },
  },
];

const T28_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q85',
    formulaLabel: 'জেট ও রকেটের নীতি',
    sourceTag: 'BUP FST 21-22',
    prompt: 'আধুনিক জেট বিমান কোন সূত্র ব্যবহার করে চালানো হয়?',
    options: ['নিউটনের গতির প্রথম সূত্র', 'মহাকর্ষ সূত্র', 'ভরবেগের নিত্যতা সূত্র', 'সবগুলো'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{d}{dt}(P_{\\text{total}}) = 0$',
      whyThisValue: 'জেট বিমান ও রকেট রৈখিক ভরবেগের নিত্যতা সূত্র মেনে চলে।',
      steps: ['পেছনে গ্যাস নির্গত হলে বিপরীত প্রতিক্রিয়ায় বিমান সামনে ধাক্কা পায়।'],
    },
  },
  {
    id: 'q151',
    formulaLabel: 'নিম্নগামী লিফটে বল',
    sourceTag: 'GST A 25-26',
    prompt: 'একটি লিফট $1\\text{ ms}^{-2}$ ত্বরণে নিচে নামছে। লিফটে দাঁড়ানো $65\\text{ kg}$ ভরের ব্যক্তি কত বল অনুভব করবেন?',
    options: ['$350\\text{ N}$', '$572\\text{ N}$', '$250\\text{ N}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = m(g - a)$',
      whyThisValue: '$R = 65 \\times (9.8 - 1) = 65 \\times 8.8 = 572\\text{ N}$।',
      steps: ['নিচে নামায় আপাত ওজন কমে $(g - a)$।'],
    },
  },
  {
    id: 'q153',
    formulaLabel: 'ঊর্ধ্বগামী লিফটে বল',
    sourceTag: 'JU A 24-25',
    prompt: '$100\\text{ kg}$ ভরের ব্যক্তি লিফটে দাঁড়িয়ে আছে। লিফট $2.5\\text{ ms}^{-2}$ ত্বরণে উপরে উঠলে ঊর্ধ্বমুখী প্রতিক্রিয়া বল কত?',
    options: ['$1000\\text{ N}$', '$1280\\text{ N}$', '$1300\\text{ N}$', '$1230\\text{ N}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$R = m(g + a)$',
      whyThisValue: '$R = 100 \\times (9.8 + 2.5) = 100 \\times 12.3 = 1230\\text{ N}$।',
      steps: ['উপরে উঠায় $g + a = 12.3\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q154',
    formulaLabel: 'লিফটে ঊর্ধ্বমুখী প্রতিক্রিয়া',
    sourceTag: 'JU A 15-16',
    prompt: '$100\\text{ kg}$ ভরের এক ব্যক্তি লিফটে দাঁড়িয়ে আছে। লিফট $2\\text{ ms}^{-2}$ ত্বরণে উপরে উঠলে প্রতিক্রিয়া বল কত?',
    options: ['$1000\\text{ N}$', '$1280\\text{ N}$', '$1180\\text{ N}$', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$R = m(g + a)$',
      whyThisValue: '$R = 100 \\times (9.8 + 2) = 1180\\text{ N}$।',
      steps: ['$9.8 + 2 = 11.8 \\implies 100 \\times 11.8 = 1180\\text{ N}$।'],
    },
  },
  {
    id: 'q155',
    formulaLabel: 'লিফটের বল থেকে ভর',
    sourceTag: 'JU A 15-16',
    prompt: '$2\\text{ ms}^{-2}$ সমত্বরণে উপরে ওঠা লিফটে দাঁড়ানো লোকের ওপর ঊর্ধ্বমুখী বল $1180\\text{ N}$ হলে লোকটির ভর কত?',
    options: ['$50\\text{ kg}$', '$100\\text{ kg}$', '$80\\text{ kg}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$m = \\frac{R}{g + a}$',
      whyThisValue: '$m = \\frac{1180}{9.8 + 2} = \\frac{1180}{11.8} = 100\\text{ kg}$।',
      steps: ['সরাসরি $1180 / 11.8 = 100\\text{ kg}$।'],
    },
  },
  {
    id: 'q157',
    formulaLabel: 'নিম্নগামী লিফটে পড়ন্ত বল',
    sourceTag: 'DU A 02-03',
    prompt: 'একটি লিফট $2\\text{ ms}^{-2}$ ত্বরণে নিচে নামছে। মেঝের $1\\text{ m}$ ওপর থেকে স্থির বল ছাড়লে মেঝেতে পৌঁছাতে সময় কত? [$g = 10\\text{ ms}^{-2}$]',
    options: ['$0.5\\text{ s}$', '$0.6\\text{ s}$', '$0.7\\text{ s}$', '$1.1\\text{ s}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$t = \\sqrt{\\frac{2h}{g - a}}$',
      whyThisValue: 'আপেক্ষিক ত্বরণ $g - a = 8\\text{ ms}^{-2}$, ফলে $t = \\sqrt{\\frac{2 \\times 1}{8}} = \\sqrt{0.25} = 0.5\\text{ s}$।',
      steps: ['লিফটের সাপেক্ষে বলের ত্বরণ $10 - 2 = 8\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q159',
    formulaLabel: 'রকেটের ঊর্ধ্বমুখী ত্বরণ',
    sourceTag: 'RU C 25-26',
    prompt: 'একটি রকেট ১ম সেকেন্ডে প্রাথমিক ভরের $\\frac{1}{60}$ ভাগ $2400\\text{ m/s}$ বেগে ছাড়ে। রকেটটির ত্বরণ কত?',
    options: ['$20.2\\text{ ms}^{-2}$', '$10.2\\text{ ms}^{-2}$', '$30.2\\text{ ms}^{-2}$', '$40.2\\text{ ms}^{-2}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$a = \\frac{v_r}{M}\\frac{dm}{dt} - g$',
      whyThisValue: '$a = \\frac{2400}{60} - 9.8 = 40 - 9.8 = 30.2\\text{ ms}^{-2}$।',
      steps: ['ধাক্কাজনিত ত্বরণ $40$ থেকে অভিকর্ষজ ত্বরণ $9.8$ বিয়োগ করতে হবে।'],
    },
  },
  {
    id: 'q160',
    formulaLabel: 'রকেট ওঠার ন্যূনতম দহন হার',
    sourceTag: 'BUP 25-26',
    prompt: '$4000\\text{ kg}$ ভরের রকেট থেকে গ্যাস $200\\text{ ms}^{-1}$ বেগে বের হলে উলম্বভাবে উঠতে ন্যূনতম গ্যাস নির্গমন হার কত?',
    options: ['$200\\text{ kgs}^{-1}$', '$210\\text{ kgs}^{-1}$', '$196\\text{ kgs}^{-1}$', '$198\\text{ kgs}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{dm}{dt} = \\frac{Mg}{v_r}$',
      whyThisValue: '$\\frac{dm}{dt} = \\frac{4000 \\times 9.8}{200} = 20 \\times 9.8 = 196\\text{ kgs}^{-1}$।',
      steps: ['ধাক্কা বল $v_r \\frac{dm}{dt} = Mg$ শর্ত থেকে।'],
    },
  },
  {
    id: 'q162',
    formulaLabel: 'রকেটের নিট ত্বরণ',
    sourceTag: 'JU 25-26',
    prompt: 'একটি রকেট ১ম সেকেন্ডে ভরের $\\frac{1}{100}$ অংশ হারায়। নির্গত গ্যাসের বেগ $2500\\text{ ms}^{-1}$ হলে রকেটের ত্বরণ কত?',
    options: ['$20\\text{ ms}^{-2}$', '$15.2\\text{ ms}^{-2}$', '$9.8\\text{ ms}^{-2}$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a = \\frac{v_r}{k} - g$',
      whyThisValue: '$a = \\frac{2500}{100} - 9.8 = 25 - 9.8 = 15.2\\text{ ms}^{-2}$।',
      steps: ['$25 - 9.8 = 15.2\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q165',
    formulaLabel: 'শাটলের ওপর ধাক্কা',
    sourceTag: 'JU A 22-23',
    prompt: '$1000\\text{ kg}$ ভরের শাটলে জ্বালানি $5\\text{ kg/s}$ হারে $150\\text{ m/s}$ দ্রুতিতে নির্গত হলে শাটলের ওপর ধাক্কা কত?',
    options: ['$250\\text{ N}$', '$500\\text{ N}$', '$750\\text{ N}$', '$1000\\text{ N}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F = v_r \\frac{dm}{dt}$',
      whyThisValue: '$F = 150 \\times 5 = 750\\text{ N}$ (শাটলের ভর লাগবে না)।',
      steps: ['ধাক্কা শুধু নির্গত বেগ ও ভর হ্রাসের হারের গুণফল।'],
    },
  },
];

const T29_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q40',
    formulaLabel: 'সুতায় ঝুলিয়ে ত্বরণ',
    sourceTag: 'JU A 24-25',
    prompt: '$2\\text{ kg}$ ভরের বস্তুকে সুতায় ঝুলিয়ে নির্দিষ্ট ত্বরণে উপরে উঠানো হচ্ছে। সুতার টান $27.6\\text{ N}$ হলে ত্বরণ কত?',
    options: ['$4\\text{ ms}^{-2}$', '$6\\text{ ms}^{-2}$', '$3\\text{ ms}^{-2}$', '$5\\text{ ms}^{-2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$T = m(g + a) \\implies a = \\frac{T}{m} - g$',
      whyThisValue: '$a = \\frac{27.6}{2} - 9.8 = 13.8 - 9.8 = 4\\text{ ms}^{-2}$।',
      steps: ['সুতার টান ওজনের চেয়ে $8\\text{ N}$ বেশি, তাই $a = 8/2 = 4\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q52',
    formulaLabel: 'মসৃণ আনত তলে ত্বরণ',
    sourceTag: 'CU A 11-12',
    prompt: 'ভূমির সঙ্গে $\\theta$ কোণে আনত মসৃণ তল হতে কোনো বস্তু পড়তে থাকলে তার ত্বরণের মান কত?',
    options: ['$g$', '$g\\cos\\theta$', '$g\\sin\\theta$', '$g\\tan\\theta$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$a = g\\sin\\theta$',
      whyThisValue: 'আনত তল বরাবর অভিকর্ষের উপাংশ $mg\\sin\\theta$, তাই ত্বরণ $g\\sin\\theta$।',
      steps: ['লম্ব প্রতিক্রিয়া $R = mg\\cos\\theta$, আর নামার বল $mg\\sin\\theta$।'],
    },
  },
  {
    id: 'q119',
    formulaLabel: 'হাঁটার সময় ঘর্ষণের দিক',
    sourceTag: 'RU C 25-26',
    prompt: 'আমরা যখন সামনের দিকে হাঁটি, তখন মাটি কর্তৃক আমাদের পায়ের ওপর প্রযুক্ত ঘর্ষণ বল কোন দিকে কাজ করে?',
    options: ['সামনে', 'পেছনে', 'উপরে', 'নিচে'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{f}_{\\text{ground on foot}} \\rightarrow \\text{সামনে}$',
      whyThisValue: 'পা মাটিকে পেছনে ঠেলে, তাই প্রতিক্রিয়া হিসেবে মাটি পায়ে সামনের দিকে ঘর্ষণ বল দেয়।',
      steps: ['এই সামনের ঘর্ষণ বলই আমাদের এগিয়ে নিয়ে যায়।'],
    },
  },
  {
    id: 'q120',
    formulaLabel: 'ঘর্ষণ বলের কাজ',
    sourceTag: 'RU C 25-26',
    prompt: 'ঘর্ষণ বলের কাজ সাধারণত—',
    options: ['ধনাত্মক', 'ঋণাত্মক', 'শূন্য', 'পরিবর্তনশীল'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$W = f s \\cos 180^\\circ = -fs$',
      whyThisValue: 'ঘর্ষণ বল গতির বিপরীত দিকে ক্রিয়া করায় কৃতকাজ সাধারণত ঋণাত্মক।',
      steps: ['সরণ ও ঘর্ষণ বলের মধ্যবর্তী কোণ $180^\\circ$।'],
    },
  },
  {
    id: 'q124',
    formulaLabel: 'সংযুক্ত দুই ব্লকে সুতার টান',
    sourceTag: 'DU A 23-24',
    prompt: 'মসৃণ অনুভূমিক পৃষ্ঠে $m$ ও $2m$ ভরের দুটি বাক্স দড়ি দিয়ে যুক্ত। $2m$ বাক্সটিকে $F$ বলে টানলে দড়ির টান কত?',
    options: ['$F$', '$\\frac{F}{6}$', '$\\frac{F}{3}$', '$\\frac{F}{2}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T = \\frac{m_{\\text{পেছনের}}}{M_{\\text{মোট}}} F$',
      whyThisValue: '$T = \\frac{m}{m + 2m} F = \\frac{F}{3}$।',
      steps: ['সাধারণ ত্বরণ $a = F/(3m) \\implies T = ma = F/3$।'],
    },
  },
  {
    id: 'q125',
    formulaLabel: 'উলম্ব বৃত্তে সুতার টানের অনুপাত',
    sourceTag: 'DU A 21-22',
    prompt: 'উলম্ব বৃত্তাকার পথে সর্বোচ্চ বিন্দুতে বেগ $\\sqrt{3gr}$ হলে সর্বোচ্চ ও সর্বনিম্ন বিন্দুতে সুতার টানের অনুপাত কত?',
    options: ['$1 : 2$', '$1 : 8$', '$1 : 4$', '$1 : 7$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_{\\text{top}} = \\frac{mv_t^2}{r} - mg,\\; v_b^2 = v_t^2 + 4gr$',
      whyThisValue: '$T_{\\text{top}} = 3mg - mg = 2mg$; নিচে $v_b^2 = 7gr$, তাই $T_{\\text{bot}} = 7mg + mg = 8mg \\implies 2:8 = 1:4$।',
      steps: ['শক্তি সংরক্ষণে নিচে $v_b^2 = 3gr + 4gr = 7gr$।'],
    },
  },
  {
    id: 'q170',
    formulaLabel: 'স্থিতি ঘর্ষণ অতিক্রম বল',
    sourceTag: 'JU A 24-25',
    prompt: 'স্থিতি ঘর্ষণ গুণাঙ্ক $0.5$ হলে $10\\text{ kg}$ ভরের কোনো বস্তুকে কত বল প্রয়োগ করলে চলবার উপক্রম হবে?',
    options: ['$9.8\\text{ N}$', '$7.8\\text{ N}$', '$6.9\\text{ N}$', '$49\\text{ N}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$f_s = \\mu_s mg$',
      whyThisValue: '$f_s = 0.5 \\times 10 \\times 9.8 = 49\\text{ N}$।',
      steps: ['$5 \\times 9.8 = 49\\text{ N}$।'],
    },
  },
  {
    id: 'q171',
    formulaLabel: 'সমবেগে টানার বল',
    sourceTag: 'RU C 24-25',
    prompt: '$2\\text{ kg}$ ভরের ব্লককে অনুভূমিক তলে কত বলে টানলে সমবেগে চলবে? (গতীয় ঘর্ষণ গুণাঙ্ক $= 0.1$)',
    options: ['$2.96\\text{ N}$', '$0.296\\text{ N}$', '$1.96\\text{ N}$', '$0.196\\text{ N}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$F = f_k = \\mu_k mg$',
      whyThisValue: 'সমবেগে $F = 0.1 \\times 2 \\times 9.8 = 1.96\\text{ N}$।',
      steps: ['$0.2 \\times 9.8 = 1.96\\text{ N}$।'],
    },
  },
  {
    id: 'q174',
    formulaLabel: 'আনত পথে ত্বরণে তোলার বল',
    sourceTag: 'GST A 20-21',
    prompt: 'ভূ-সমতলের সাথে $30^\\circ$ আনত পথে $2\\text{ kg}$ বস্তুকে $3\\text{ ms}^{-2}$ ত্বরণে উঠাতে কত $\\text{N}$ বল লাগবে?',
    options: ['$6.8$', '$11.8$', '$12.8$', '$15.8$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$F = mg\\sin\\theta + ma$',
      whyThisValue: '$F = 2 \\times 9.8 \\times 0.5 + 2 \\times 3 = 9.8 + 6 = 15.8\\text{ N}$।',
      steps: ['$\\sin 30^\\circ = 0.5$ হওয়ায় $mg\\sin 30^\\circ = 9.8\\text{ N}$।'],
    },
  },
  {
    id: 'q175',
    formulaLabel: 'উল্লম্ব দেওয়ালে চেপে ধরা ব্লক',
    sourceTag: 'DU A 18-19',
    prompt: '$5.0\\text{ N}$ অনুভূমিক বল $0.50\\text{ kg}$ বস্তুকে উল্লম্ব দেওয়ালে চেপে ধরেছে ($\\mu_s = 0.6, \\mu_k = 0.8, g = 10\\text{ ms}^{-2}$)। বস্তুটির ত্বরণ কত $\\text{ms}^{-2}$?',
    options: ['$1.8$', '$2.0$', '$6.0$', '$8.0$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$R = F = 5\\text{ N},\\quad a = \\frac{mg - \\mu_k R}{m}$',
      whyThisValue: 'ওজন $5\\text{ N} > f_s (3\\text{ N})$ হওয়ায় বস্তু নামবে; গতি অবস্থায় $f_k = 0.8 \\times 5 = 4\\text{ N} \\implies a = (5-4)/0.5 = 2.0\\text{ ms}^{-2}$।',
      steps: ['উল্লম্ব দেওয়ালে $R = F_{\\text{horizontal}} = 5\\text{ N}$।'],
    },
  },
];

const T30_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q161',
    formulaLabel: 'ভেক্টর রূপে রৈখিক-কৌণিক বেগ',
    sourceTag: 'BUP 25-26',
    prompt: 'রৈখিক বেগ ও কৌণিক বেগের মধ্যে সঠিক ভেক্টর সম্পর্ক কোনটি?',
    options: [
      '$\\vec{\\omega} = \\vec{v} \\times \\vec{r}$',
      '$\\vec{\\omega} = \\vec{\\tau} \\cdot \\vec{r}$',
      '$\\vec{v} = \\vec{\\omega} \\cdot \\vec{r}$',
      '$\\vec{v} = \\vec{\\omega} \\times \\vec{r}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\vec{v} = \\vec{\\omega} \\times \\vec{r}$',
      whyThisValue: 'রৈখিক বেগ হলো কৌণিক বেগ ও অবস্থান ভেক্টরের ক্রস গুণফল ($\\vec{\\omega} \\times \\vec{r}$)।',
      steps: ['ক্রম মনে রাখো: আগে $\\vec{\\omega}$, পরে $\\vec{r}$।'],
    },
  },
  {
    id: 'q186',
    formulaLabel: 'সেকেন্ডের কাঁটার কৌণিক বেগ',
    sourceTag: 'CU A 24-25',
    prompt: 'একটি ঘড়ির সেকেন্ডের কাঁটার কৌণিক গতিবেগ কত $\\text{rad s}^{-1}$?',
    options: ['$\\frac{\\pi}{30}$', '$30\\pi$', '$60\\pi$', '$\\frac{\\pi}{60}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi}{T}$',
      whyThisValue: 'সেকেন্ডের কাঁটার পর্যায়কাল $T = 60\\text{ s}$, তাই $\\omega = \\frac{2\\pi}{60} = \\frac{\\pi}{30}\\text{ rad s}^{-1}$।',
      steps: ['এক পূর্ণ ঘূর্ণনে $2\\pi$ কোণ ঘোরে $60\\text{ s}$-এ।'],
    },
  },
  {
    id: 'q189',
    formulaLabel: 'কৌণিক বেগের মাত্রা',
    sourceTag: 'CU A 23-24',
    prompt: 'কৌণিক বেগের মাত্রা কোনটি?',
    options: ['$[M^0L^0T^{-1}]$', '$[ML^{-1}T]$', '$[M^{-1}L^{-1}T^{-1}]$', '$[ML^{-2}T^{-1}]$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$[\\omega] = \\frac{[\\theta]}{[t]} = [T^{-1}]$',
      whyThisValue: 'কোণ মাত্রাহীন রাশি হওয়ায় কৌণিক বেগের মাত্রা $[M^0L^0T^{-1}]$।',
      steps: ['কম্পাঙ্ক ও কৌণিক বেগের মাত্রা একই: $[T^{-1}]$।'],
    },
  },
  {
    id: 'q193',
    formulaLabel: 'রৈখিক ও কৌণিক ত্বরণ',
    sourceTag: 'CU A 22-23',
    prompt: 'রৈখিক ত্বরণ ও কৌণিক ত্বরণের ক্ষেত্রে নিচের কোনটি সঠিক?',
    options: [
      'রৈখিক ত্বরণ $=$ কৌণিক ত্বরণ $\\times$ ব্যাসার্ধ',
      'রৈখিক ত্বরণ $\\times$ ব্যাসার্ধ $=$ কৌণিক ত্বরণ',
      'কৌণিক ত্বরণ $\\times$ রৈখিক ত্বরণ $=$ ব্যাসার্ধ',
      'কোনোটিই নয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a_t = \\alpha r$',
      whyThisValue: 'স্পর্শকীয় বা রৈখিক ত্বরণ $a = \\alpha r$ (কৌণিক ত্বরণ $\\times$ ব্যাসার্ধ)।',
      steps: ['$v = \\omega r$-কে সময়ের সাপেক্ষে অন্তরীকরণ করলে $a = \\alpha r$ পাওয়া যায়।'],
    },
  },
  {
    id: 'q198',
    formulaLabel: 'rpm থেকে কৌণিক বেগ',
    sourceTag: 'BUP FST 19-20',
    prompt: 'একটি পাখা প্রতি মিনিটে $60$ বার ঘোরে। এর কৌণিক বেগ কত $\\text{rad/s}$?',
    options: ['$\\pi$', '$\\frac{\\pi}{2}$', '$4\\pi$', '$2\\pi$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\omega = \\frac{2\\pi N}{t}$',
      whyThisValue: '$\\omega = \\frac{2\\pi \\times 60}{60} = 2\\pi\\text{ rad/s}$।',
      steps: ['মিনিটে $60$ বার মানে সেকেন্ডে $1$ বার, তাই $\\omega = 2\\pi$।'],
    },
  },
  {
    id: 'q201',
    formulaLabel: 'বৃত্তাকার পথে লব্ধি ত্বরণ',
    sourceTag: 'DU A 20-21',
    prompt: '$12\\text{ m}$ ব্যাসার্ধের বৃত্তপথে একটি মুহূর্তে দ্রুতি $6\\text{ ms}^{-1}$ এবং তা $4\\text{ ms}^{-2}$ হারে বাড়ছে। লব্ধি ত্বরণ কত?',
    options: ['$2\\text{ ms}^{-2}$', '$3\\text{ ms}^{-2}$', '$4\\text{ ms}^{-2}$', '$5\\text{ ms}^{-2}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$a = \\sqrt{a_c^2 + a_t^2}$',
      whyThisValue: '$a_c = 6^2/12 = 3\\text{ ms}^{-2}$, $a_t = 4\\text{ ms}^{-2} \\implies a = \\sqrt{3^2 + 4^2} = 5\\text{ ms}^{-2}$।',
      steps: ['$3$-$4$-$5$ পিথাগোরীয় ত্রয়ী!'],
    },
  },
  {
    id: 'q205',
    formulaLabel: 'বৃত্তপথে পর্যায়কাল',
    sourceTag: 'DU A 19-20',
    prompt: 'একটি বস্তু $\\pi\\text{ m}$ ব্যাসার্ধের বৃত্তপথে $4.0\\text{ m/s}$ সমদ্রুতিতে ঘুরছে। একবার ঘুরে আসতে কত সময় লাগবে?',
    options: ['$\\frac{2}{\\pi^2}\\text{ s}$', '$\\frac{\\pi^2}{2}\\text{ s}$', '$\\frac{\\pi}{2}\\text{ s}$', '$\\frac{\\pi^2}{4}\\text{ s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T = \\frac{2\\pi r}{v}$',
      whyThisValue: '$T = \\frac{2\\pi \\cdot \\pi}{4} = \\frac{\\pi^2}{2}\\text{ s}$।',
      steps: ['পরিধি $2\\pi^2\\text{ m}$ ভাগ দ্রুতি $4\\text{ m/s} = \\pi^2/2\\text{ s}$।'],
    },
  },
  {
    id: 'q208',
    formulaLabel: 'মিনিটের কাঁটার কৌণিক বেগ',
    sourceTag: 'DU A 15-16',
    prompt: 'ঘড়ির মিনিটের কাঁটার কৌণিক বেগের মান কত?',
    options: ['$\\frac{60}{\\pi}\\text{ rad/s}$', '$\\frac{1800}{\\pi}\\text{ rad/s}$', '$\\pi\\text{ rad/s}$', '$\\frac{\\pi}{1800}\\text{ rad/s}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\omega_m = \\frac{2\\pi}{3600}$',
      whyThisValue: 'মিনিটের কাঁটা $1$ ঘণ্টা ($3600\\text{ s}$)-এ $2\\pi$ ঘোরে, তাই $\\omega_m = \\frac{\\pi}{1800}\\text{ rad/s}$।',
      steps: ['$2\\pi / 3600 = \\pi / 1800\\text{ rad/s}$।'],
    },
  },
  {
    id: 'q211',
    formulaLabel: 'চাকার ঘূর্ণন থেকে পরিধি',
    sourceTag: 'JU A 20-21',
    prompt: 'একটি গাড়ির চাকা $30\\text{ min}$-এ $2000$ বার ঘুরে $10\\text{ km}$ পথ অতিক্রম করে। চাকার পরিধি কত?',
    options: ['$20\\text{ m}$', '$15\\text{ m}$', '$10\\text{ m}$', '$5\\text{ m}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\text{পরিধি} = \\frac{S}{N}$',
      whyThisValue: '$S = 10000\\text{ m}$, $N = 2000 \\implies \\text{পরিধি} = 10000/2000 = 5\\text{ m}$।',
      steps: ['সময়ের তথ্যটি এখানে অপ্রয়োজনীয় — সরাসরি মোট দূরত্ব $\\div$ ঘূর্ণন সংখ্যা।'],
    },
  },
  {
    id: 'q214',
    formulaLabel: 'ব্যাস থেকে রৈখিক বেগ',
    sourceTag: 'RU C 15-16',
    prompt: 'একটি চাকার ব্যাস $1\\text{ m}$। চাকাটি মিনিটে $30$ বার ঘুরলে এর প্রান্তের রৈখিক বেগ কত?',
    options: ['$\\pi\\text{ ms}^{-1}$', '$\\frac{\\pi}{2}\\text{ ms}^{-1}$', '$30\\pi\\text{ ms}^{-1}$', '$60\\pi\\text{ ms}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$v = \\omega r = \\frac{2\\pi N}{t} \\cdot \\frac{D}{2}$',
      whyThisValue: '$r = 0.5\\text{ m}$, $\\omega = \\frac{2\\pi \\times 30}{60} = \\pi \\implies v = \\pi \\times 0.5 = \\frac{\\pi}{2}\\text{ ms}^{-1}$।',
      steps: ['সতর্কতা: ব্যাস $1\\text{ m}$ দেওয়া আছে, তাই ব্যাসার্ধ $r = 0.5\\text{ m}$।'],
    },
  },
  {
    id: 'q219',
    formulaLabel: 'পাখা থামার আগে ঘূর্ণন সংখ্যা',
    sourceTag: 'RU H 16-17',
    prompt: 'একটি পাখা মিনিটে $3000$ বার ঘোরে। সুইচ বন্ধ করার $4$ মিনিট পর থেমে গেলে তার আগে কতবার ঘুরবে?',
    options: ['$1500$', '$3000$', '$4500$', '$6000$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$n = \\frac{N_0 + 0}{2} \\times t$',
      whyThisValue: 'গড় কম্পাঙ্ক $1500\\text{ rpm}$, তাই $4$ মিনিটে মোট ঘূর্ণন $= 1500 \\times 4 = 6000$ বার।',
      steps: ['সুষম কৌণিক মন্দনে গড় ঘূর্ণন হার $= N_0 / 2$।'],
    },
  },
];

const T31_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q224',
    formulaLabel: 'সমান্তরাল অক্ষ উপপাদ্য',
    sourceTag: 'JnU A 25-26',
    prompt: 'জড়তার ভ্রামক সংক্রান্ত সমান্তরাল অক্ষ উপপাদ্যের সঠিক সমীকরণ কোনটি?',
    options: ['$I_G = I + Mh^2$', '$I = I_G + Mh^2$', '$I = I_G + M^2h$', '$I_G = I + M^2h$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$I = I_G + Mh^2$',
      whyThisValue: 'ভরকেন্দ্রগামী অক্ষ $I_G$-এর সাথে $Mh^2$ যোগ করলে সমান্তরাল অক্ষে জড়তার ভ্রামক $I$ পাওয়া যায়।',
      steps: ['ভরকেন্দ্রের অক্ষে জড়তার ভ্রামক সর্বদা ন্যূনতম হয়, তাই $I > I_G$।'],
    },
  },
  {
    id: 'q225',
    formulaLabel: 'সমঘনত্বের গোলকের $I$ অনুপাত',
    sourceTag: 'RU C 25-26',
    prompt: 'একই ঘনত্বের দুটি কঠিন গোলকের একটির ব্যাসার্ধ অপরটির দ্বিগুণ হলে জড়তার ভ্রামকের অনুপাত কত?',
    options: ['$1 : 2$', '$1 : 4$', '$1 : 8$', '$1 : 32$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$I = \\frac{2}{5}MR^2 \\propto R^5\\;(\\text{যেহেতু } M \\propto R^3)$',
      whyThisValue: 'ব্যাসার্ধ দ্বিগুণ হলে $I_1 : I_2 = 1^5 : 2^5 = 1 : 32$।',
      steps: ['ঘনত্ব একই হলে $M \\propto R^3$ গুণ $R^2 = R^5$!'],
    },
  },
  {
    id: 'q231',
    formulaLabel: 'জড়তার ভ্রামকের ভূমিকা',
    sourceTag: 'RU C 25-26',
    prompt: 'রৈখিক গতির ক্ষেত্রে ভর যে ভূমিকা পালন করে, ঘূর্ণন গতির ক্ষেত্রে সেই ভূমিকা পালন করে কোনটি?',
    options: ['টর্ক', 'কৌণিক ভরবেগ', 'কৌণিক বেগ', 'জড়তার ভ্রামক'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$m \\leftrightarrow I$',
      whyThisValue: 'রৈখিক জড়তার পরিমাপ ভর $m$, আর ঘূর্ণন জড়তার পরিমাপ জড়তার ভ্রামক $I$।',
      steps: ['$F = ma \\leftrightarrow \\tau = I\\alpha$।'],
    },
  },
  {
    id: 'q234',
    formulaLabel: 'নিরেট সিলিন্ডারের চক্রগতির ব্যাসার্ধ',
    sourceTag: 'JnU A 17-18',
    prompt: '$M$ ভর ও $r$ ব্যাসার্ধের নিরেট সিলিন্ডারের নিজ অক্ষের সাপেক্ষে চক্রগতির ব্যাসার্ধ কত?',
    options: ['$\\frac{r}{\\sqrt{12}}$', '$\\frac{r}{\\sqrt{2}}$', '$r^2$', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$I = \\frac{1}{2}Mr^2 = MK^2 \\implies K = \\frac{r}{\\sqrt{2}}$',
      whyThisValue: 'নিরেট সিলিন্ডার ও চাকতির নিজ অক্ষে $K = \\frac{r}{\\sqrt{2}}$।',
      steps: ['$K^2 = r^2 / 2 \\implies K = r / \\sqrt{2}$।'],
    },
  },
  {
    id: 'q236',
    formulaLabel: 'জড়তার ভ্রামকের মাত্রা',
    sourceTag: 'RU C 22-23',
    prompt: 'জড়তার ভ্রামকের মাত্রা কোনটি?',
    options: ['$[ML^2]$', '$[ML^2T^{-2}]$', '$[M^2LT^{-1}]$', '$[ML^2T^{-3}]$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$I = MK^2 \\implies [I] = [ML^2]$',
      whyThisValue: 'জড়তার ভ্রামকে সময়ের কোনো ঘাত নেই; এর মাত্রা $[ML^2]$।',
      steps: ['SI একক $\\text{kg}\\cdot\\text{m}^2$।'],
    },
  },
  {
    id: 'q241',
    formulaLabel: '$I = MK^2$ সরাসরি হিসাব',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি চাকার ভর $5\\text{ kg}$ এবং চক্রগতির ব্যাসার্ধ $0.3\\text{ m}$ হলে জড়তার ভ্রামক কত?',
    options: ['$4.5\\text{ kg m}^2$', '$45\\text{ kg m}$', '$0.45\\text{ kg m}^2$', '$0.045\\text{ kg m}^2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$I = MK^2$',
      whyThisValue: '$I = 5 \\times (0.3)^2 = 5 \\times 0.09 = 0.45\\text{ kg m}^2$।',
      steps: ['$0.3^2 = 0.09 \\implies 5 \\times 0.09 = 0.45$।'],
    },
  },
  {
    id: 'q243',
    formulaLabel: 'একই $I$-তে ভর ও $K$',
    sourceTag: 'RU C 22-23',
    prompt: 'দ্বিগুণ চক্রগতির ব্যাসার্ধের একটি বস্তুর জড়তার ভ্রামক একই রাখতে হলে এর ভর ১ম বস্তুর কত গুণ হতে হবে?',
    options: ['$\\sqrt{2}$', '$\\frac{1}{\\sqrt{2}}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$M_1 K_1^2 = M_2 K_2^2 \\implies M_2 = \\frac{M_1}{4}$',
      whyThisValue: '$K$ দ্বিগুণ হলে $K^2$ চারগুণ হয়, তাই $I$ ধ্রুব রাখতে ভর $\\frac{1}{4}$ গুণ করতে হবে।',
      steps: ['$M_2 (2K)^2 = M_1 K^2 \\implies M_2 = \\frac{1}{4} M_1$।'],
    },
  },
  {
    id: 'q246',
    formulaLabel: 'বর্গাকার চাকতির কর্ণ অক্ষ',
    sourceTag: 'CU A 18-19',
    prompt: '$M$ ভর ও $a$ বাহুবিশিষ্ট সুষম বর্গাকৃতির চাকতির একটি কর্ণের সাপেক্ষে জড়তার ভ্রামক কত?',
    options: ['$\\frac{Ma^2}{3}$', '$\\frac{Ma^2}{6}$', '$\\frac{Ma^2}{9}$', '$\\frac{Ma^2}{12}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$I_z = I_{d1} + I_{d2} = 2I_d = \\frac{Ma^2}{6} \\implies I_d = \\frac{Ma^2}{12}$',
      whyThisValue: 'লম্ব অক্ষ উপপাদ্যে দুটি কর্ণ সমতুল্য ও পরস্পর লম্ব, তাই প্রতিটি কর্ণে $I = \\frac{Ma^2}{12}$।',
      steps: ['কেন্দ্রগামী লম্ব অক্ষে $I_z = \\frac{M}{12}(a^2 + a^2) = \\frac{Ma^2}{6}$, এর অর্ধেক $\\frac{Ma^2}{12}$।'],
    },
  },
  {
    id: 'q248',
    formulaLabel: 'চক্রগতির ব্যাস ফাঁদ',
    sourceTag: 'JU A 23-24',
    prompt: 'একটি চাকার ভর $10\\text{ kg}$ এবং চক্রগতির ব্যাস $10\\text{ m}$ হলে চাকাটির জড়তার ভ্রামক কত?',
    options: ['$2.50\\text{ kg m}^2$', '$250\\text{ kg cm}^2$', '$250\\text{ kg m}^2$', '$2.50\\text{ g cm}^2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$K = \\frac{D}{2} = 5\\text{ m},\\quad I = MK^2$',
      whyThisValue: 'চক্রগতির ব্যাস $10\\text{ m}$ মানে ব্যাসার্ধ $K = 5\\text{ m}$, ফলে $I = 10 \\times 5^2 = 250\\text{ kg m}^2$।',
      steps: ['সতর্কতা: ব্যাসকে অর্ধেক না করলে $1000$ এসে ভুল হতো।'],
    },
  },
  {
    id: 'q249',
    formulaLabel: 'অক্ষের ওপর বিন্দু ভর',
    sourceTag: 'RU C 16-17',
    prompt: 'ঘূর্ণন অক্ষের ওপর অবস্থিত $1, 2, 3, 4\\text{ kg}$ ভরের চারটি বিন্দু-ভরের ওই অক্ষের সাপেক্ষে জড়তার ভ্রামক কত?',
    options: ['$10\\text{ kg m}^2$', '$30\\text{ kg m}^2$', '$0\\text{ kg m}^2$', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$I = \\sum m_i r_i^2\\;(r_i = 0)$',
      whyThisValue: 'সব কণাই অক্ষের ওপর অবস্থিত হওয়ায় লম্ব দূরত্ব $r_i = 0$, তাই $I = 0\\text{ kg m}^2$।',
      steps: ['দূরত্ব শূন্য হলে ভর যতই হোক জড়তার ভ্রামক শূন্য।'],
    },
  },
  {
    id: 'q251',
    formulaLabel: 'সুষম চাকতির $I$',
    sourceTag: 'JU A 18-19',
    prompt: '$M$ ভর ও $R$ ব্যাসার্ধের চাকতি তার কেন্দ্রগামী লম্ব অক্ষের সাপেক্ষে ঘুরলে জড়তার ভ্রামক কত?',
    options: ['$MR^2$', '$2MR^2$', '$\\frac{1}{2}MR^2$', '$\\frac{3}{2}MR^2$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$I_{\\text{disc}} = \\frac{1}{2}MR^2$',
      whyThisValue: 'সুষম চাকতির কেন্দ্রগামী লম্ব অক্ষে জড়তার ভ্রামক $\\frac{1}{2}MR^2$।',
      steps: ['সরু রিং হলে $MR^2$, আর ভরাট চাকতি হলে $\\frac{1}{2}MR^2$।'],
    },
  },
];

const T32_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q209',
    formulaLabel: 'ঘূর্ণন গতিশক্তি',
    sourceTag: 'JU A 21-22',
    prompt: '$2\\text{ kg}$ ভরের বস্তু ঘূর্ণন অক্ষ হতে $1\\text{ m}$ দূরত্বে $5\\text{ rad s}^{-1}$ কৌণিক বেগে ঘুরলে গতিশক্তি কত?',
    options: ['$25\\text{ J}$', '$12.5\\text{ J}$', '$50\\text{ J}$', '$100\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$E_k = \\frac{1}{2}I\\omega^2 = \\frac{1}{2}mr^2\\omega^2$',
      whyThisValue: '$E_k = \\frac{1}{2} \\times 2 \\times 1^2 \\times 5^2 = 25\\text{ J}$।',
      steps: ['$I = 2 \\times 1^2 = 2\\text{ kg m}^2 \\implies E_k = 5^2 = 25\\text{ J}$।'],
    },
  },
  {
    id: 'q215',
    formulaLabel: 'টর্ক থেকে কৌণিক ত্বরণ',
    sourceTag: 'RU C 13-14',
    prompt: '$5\\text{ kg}$ ভর ও $20\\text{ cm}$ চক্রগতির ব্যাসার্ধের চাকায় $0.4\\text{ Nm}$ টর্ক প্রযুক্ত হলে কৌণিক ত্বরণ কত?',
    options: ['$2\\text{ rad s}^{-2}$', '$0.5\\text{ rad s}^{-2}$', '$2\\text{ deg s}^{-2}$', '$0.5\\text{ deg s}^{-2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\alpha = \\frac{\\tau}{MK^2}$',
      whyThisValue: '$I = 5 \\times (0.2)^2 = 0.2\\text{ kg m}^2 \\implies \\alpha = 0.4 / 0.2 = 2\\text{ rad s}^{-2}$।',
      steps: ['$20\\text{ cm} = 0.2\\text{ m}$ করতে ভুলবে না।'],
    },
  },
  {
    id: 'q232',
    formulaLabel: 'কৌণিক ভরবেগের অনুপাত',
    sourceTag: 'RU C 25-26',
    prompt: 'দুটি বস্তুর জড়তার ভ্রামক $2$ ও $1\\text{ kgm}^2$। ১মটির ঘূর্ণন গতিশক্তি ২য়টির দ্বিগুণ হলে কৌণিক ভরবেগের অনুপাত কত?',
    options: ['$1 : 2$', '$1 : \\sqrt{2}$', '$\\sqrt{2} : 1$', '$2 : 1$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$L = \\sqrt{2IE_k}$',
      whyThisValue: '$\\frac{L_1}{L_2} = \\sqrt{\\frac{2 \\times 2}{1 \\times 1}} = \\sqrt{4} = 2 : 1$।',
      steps: ['অনুপাতে $2$ ধ্রুবক কেটে গিয়ে $\\sqrt{I_1 E_1 / (I_2 E_2)}$ থাকে।'],
    },
  },
  {
    id: 'q260',
    formulaLabel: 'গতিশক্তি ৩০০% বৃদ্ধি',
    sourceTag: 'GST A 24-25',
    prompt: 'কোনো বস্তুর গতিশক্তি $300\\%$ বৃদ্ধি করা হলে উক্ত বস্তুর ভরবেগ বাড়বে—',
    options: ['$100\\%$', '$150\\%$', '$200\\%$', '$400\\%$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$P \\propto \\sqrt{E_k}$',
      whyThisValue: '$300\\%$ বাড়ায় $E_2 = 4E_1 \\implies P_2 = 2P_1$, অর্থাৎ ভরবেগ $100\\%$ বাড়বে।',
      steps: ['শতকরা বৃদ্ধি $= (2 - 1) \\times 100\\% = 100\\%$।'],
    },
  },
  {
    id: 'q263',
    formulaLabel: 'গতিশক্তি থেকে কৌণিক বেগ',
    sourceTag: 'RU C 25-26',
    prompt: '$2\\text{ kg}$ ভরের ঘূর্ণায়মান বস্তু অক্ষ হতে $2\\text{ m}$ দূরত্বে $25\\text{ J}$ গতিশক্তিতে ঘুরছে। এর কৌণিক বেগ কত?',
    options: ['$5\\text{ rad/s}$', '$\\frac{5}{2}\\text{ rad/s}$', '$\\frac{2}{5}\\text{ rad/s}$', '$\\frac{5}{\\sqrt{2}}\\text{ rad/s}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$E_k = \\frac{1}{2}mr^2\\omega^2$',
      whyThisValue: '$I = 2 \\times 2^2 = 8\\text{ kg m}^2$, $25 = 4\\omega^2 \\implies \\omega = \\frac{5}{2}\\text{ rad/s}$।',
      steps: ['$\\omega = \\sqrt{25/4} = 5/2\\text{ rad/s}$।'],
    },
  },
  {
    id: 'q267',
    formulaLabel: 'ভেক্টর রূপে কৌণিক ভরবেগ',
    sourceTag: 'JnU A 15-16',
    prompt: 'কৌণিক ভরবেগের ক্ষেত্রে নিচের কোনটি সঠিক?',
    options: [
      '$\\vec{L} = \\vec{r} \\times \\vec{p}$',
      '$\\vec{L} = \\vec{p} \\times \\vec{r}$',
      '$\\vec{L} = \\vec{r} \\cdot \\vec{p}$',
      '$\\vec{L} = \\vec{p} \\cdot \\vec{r}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\vec{L} = \\vec{r} \\times \\vec{p}$',
      whyThisValue: 'অবস্থান ভেক্টর $\\vec{r}$ ও রৈখিক ভরবেগ $\\vec{p}$-এর ক্রস গুণফলই কৌণিক ভরবেগ।',
      steps: ['ক্রম: আগে $\\vec{r}$, পরে $\\vec{p}$ (টর্কেও আগে $\\vec{r}$, পরে $\\vec{F}$)।'],
    },
  },
  {
    id: 'q269',
    formulaLabel: 'বৃত্তাকার গতিতে কৌণিক ভরবেগ',
    sourceTag: 'RU C 23-24',
    prompt: '$4\\text{ kg}$ ভরের বস্তুকে $0.2\\text{ m}$ সুতায় বেঁধে $2\\text{ rad s}^{-1}$ কৌণিক বেগে ঘোরালে কৌণিক ভরবেগ কত?',
    options: ['$0.64\\text{ kgm}^2\\text{s}^{-1}$', '$0.32\\text{ kgm}^2\\text{s}^{-1}$', '$0.323\\text{ kgm}^{-2}\\text{s}^{-1}$', '$0.16\\text{ kgm}^2\\text{s}^{-1}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$L = mr^2\\omega$',
      whyThisValue: '$L = 4 \\times (0.2)^2 \\times 2 = 8 \\times 0.04 = 0.32\\text{ kgm}^2\\text{s}^{-1}$।',
      steps: ['$0.2^2 = 0.04$, তারপর $4 \\times 2 \\times 0.04 = 0.32$।'],
    },
  },
  {
    id: 'q274',
    formulaLabel: 'কৌণিক ভরবেগের একক',
    sourceTag: 'CU A 22-23',
    prompt: 'কৌণিক ভরবেগের SI একক কোনটি?',
    options: ['$\\text{kg m}^2\\text{/s}$', '$\\text{kg m/s}^2$', '$\\text{kg m/s}$', '$\\text{kg ms}^2$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$L = I\\omega \\implies \\text{kg m}^2 \\cdot \\text{s}^{-1}$',
      whyThisValue: 'কৌণিক ভরবেগের SI একক $\\text{kg m}^2\\text{/s}$ (বা $\\text{J}\\cdot\\text{s}$)।',
      steps: ['মাত্রা $[ML^2T^{-1}]$ থেকে সরাসরি একক $\\text{kg m}^2\\text{/s}$।'],
    },
  },
  {
    id: 'q286',
    formulaLabel: 'টর্ক থেকে রৈখিক মন্দন',
    sourceTag: 'JU 25-26',
    prompt: '$10\\text{ kg}$ ভর ও $500\\text{ cm}$ ব্যাসার্ধের চাকায় $250\\text{ Nm}$ বাধাদানকারী টর্ক প্রয়োগ করলে চাকাটি কত মন্দনে থামবে?',
    options: ['$500\\text{ cms}^{-2}$', '$250\\text{ cms}^{-2}$', '$200\\text{ rads}^{-2}$', '$300\\text{ cms}^{-2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\alpha = \\frac{\\tau}{MR^2},\\quad a = \\alpha R$',
      whyThisValue: '$R = 5\\text{ m}$, $I = 10 \\times 25 = 250\\text{ kgm}^2 \\implies \\alpha = 1\\text{ rads}^{-2}$, ফলে $a = 1 \\times 5 = 5\\text{ ms}^{-2} = 500\\text{ cms}^{-2}$।',
      steps: ['SI-তে $5\\text{ ms}^{-2}$, যা সেন্টিমিটারে $500\\text{ cms}^{-2}$।'],
    },
  },
  {
    id: 'q287',
    formulaLabel: 'টর্ক নির্ণয় ($\\tau = I\\alpha$)',
    sourceTag: 'GST A 24-25',
    prompt: 'একটি চাকার জড়তার ভ্রামক $10\\text{ kg m}^2$। চাকাটিতে $10\\text{ rad s}^{-2}$ কৌণিক ত্বরণ সৃষ্টি করতে কত টর্ক লাগবে?',
    options: ['$10\\text{ Nm}$', '$100\\text{ Nm}$', '$150\\text{ Nm}$', '$200\\text{ Nm}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\tau = I\\alpha$',
      whyThisValue: '$\\tau = 10 \\times 10 = 100\\text{ Nm}$।',
      steps: ['সরাসরি গুণফল $10 \\times 10 = 100\\text{ Nm}$।'],
    },
  },
  {
    id: 'q288',
    formulaLabel: 'টর্কের মাত্রা',
    sourceTag: 'JnU A 24-25',
    prompt: 'টর্কের মাত্রা কোনটি?',
    options: ['$[MLT^{-2}]$', '$[MLT^{-1}]$', '$[ML^2T^{-1}]$', '$[ML^2T^{-2}]$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$[\\tau] = [r][F] = [ML^2T^{-2}]$',
      whyThisValue: 'টর্ক ও কাজের মাত্রা একই: $[ML^2T^{-2}]$।',
      steps: ['কৌণিক ভরবেগে $T^{-1}$, আর টর্কে $T^{-2}$।'],
    },
  },
  {
    id: 'q290',
    formulaLabel: 'কেন্দ্রীয় বলের টর্ক',
    sourceTag: 'GST A 21-22',
    prompt: 'কেন্দ্রীয় বল $F$-এর প্রভাবে $r$ ব্যাসার্ধের বৃত্তাকার পথে ঘূর্ণনরত কণার ওপর ক্রিয়াশীল টর্কের মান কত?',
    options: ['$rF$', '$-rF$', '$0$', '$\\infty$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\tau = rF\\sin 180^\\circ = 0$',
      whyThisValue: 'কেন্দ্রীয় বল সর্বদা ব্যাসার্ধ বরাবর কেন্দ্রমুখী হওয়ায় $\\vec{r}$ ও $\\vec{F}$-এর কোণ $180^\\circ$, তাই টর্ক $0$।',
      steps: ['এ কারণেই কেন্দ্রীয় বলে কৌণিক ভরবেগ সংরক্ষিত থাকে।'],
    },
  },
];

const T33_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q220',
    formulaLabel: 'সমদ্রুতির বৃত্তগতিতে ধ্রুব রাশি',
    sourceTag: 'RU H 14-15',
    prompt: 'অনুভূমিক তলে সমদ্রুতিতে বৃত্তাকার পথে ঘূর্ণায়মান কোনো বস্তুর কোনটি ধ্রুবক?',
    options: ['বেগ', 'ত্বরণ', 'সরণ', 'গতিশক্তি'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$E_k = \\frac{1}{2}mv^2 = \\text{ধ্রুবক}$',
      whyThisValue: 'দিক বদলানোয় বেগ, ত্বরণ ও সরণ পরিবর্তনশীল; স্কেলার রাশি গতিশক্তি ধ্রুবক।',
      steps: ['দ্রুতি ধ্রুবক হওয়ায় গতিশক্তিও ধ্রুবক থাকে।'],
    },
  },
  {
    id: 'q305',
    formulaLabel: 'কেন্দ্রমুখী ত্বরণের রাশিমালা',
    sourceTag: 'JnU A 24-25',
    prompt: 'কেন্দ্রমুখী ত্বরণের রাশিমালা নিচের কোনটি?',
    options: ['$\\frac{v^2}{r}$', '$\\frac{v}{r^2}$', '$\\frac{v}{r}$', '$\\frac{r^2}{v}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a_c = \\frac{v^2}{r} = \\omega^2 r$',
      whyThisValue: 'বৃত্তপথে ঘূর্ণায়মান কণার কেন্দ্রমুখী ত্বরণ $a_c = \\frac{v^2}{r}$।',
      steps: ['কেন্দ্রমুখী বল $F_c = ma_c = \\frac{mv^2}{r}$।'],
    },
  },
  {
    id: 'q306',
    formulaLabel: 'কেন্দ্রমুখী ত্বরণ থেকে ব্যাসার্ধ',
    sourceTag: 'GST A 24-25',
    prompt: 'বৃত্তাকার পথে $72\\text{ km/h}$ সমদ্রুতিতে চলমান গাড়ির কেন্দ্রমুখী ত্বরণ $1\\text{ ms}^{-2}$ হলে পথের ব্যাসার্ধ কত?',
    options: ['$400\\text{ m}$', '$150\\text{ m}$', '$300\\text{ m}$', '$200\\text{ m}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$r = \\frac{v^2}{a_c}$',
      whyThisValue: '$v = 72 / 3.6 = 20\\text{ ms}^{-1} \\implies r = 20^2 / 1 = 400\\text{ m}$।',
      steps: ['$72\\text{ km/h} = 20\\text{ ms}^{-1}$।'],
    },
  },
  {
    id: 'q308',
    formulaLabel: 'কেন্দ্রমুখী ত্বরণ হিসাব',
    sourceTag: 'JU A 17-18',
    prompt: '$100\\text{ g}$ ভরের বস্তুকে $40\\text{ cm}$ সুতায় বেঁধে $20\\text{ m/s}$ সমদ্রুতিতে ঘোরালে কেন্দ্রমুখী ত্বরণ কত?',
    options: ['$1200\\text{ ms}^{-2}$', '$1000\\text{ ms}^{-2}$', '$1800\\text{ ms}^{-2}$', '$800\\text{ ms}^{-2}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$a_c = \\frac{v^2}{r}$',
      whyThisValue: '$a_c = \\frac{20^2}{0.4} = \\frac{400}{0.4} = 1000\\text{ ms}^{-2}$ (ভর লাগবে না)।',
      steps: ['$40\\text{ cm} = 0.4\\text{ m}$।'],
    },
  },
  {
    id: 'q309',
    formulaLabel: 'সাইকেল আরোহীর হেলার কারণ',
    sourceTag: 'RU F 15-16',
    prompt: 'সাইকেল আরোহীকে বাঁকের কেন্দ্রের দিকে হেলতে হয় কেন?',
    options: ['কেন্দ্রবিমুখিতার জন্য', 'কৌণিক বেগের জন্য', 'রৈখিক বেগের জন্য', 'কেন্দ্রমুখী বলের জন্য'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$R\\sin\\theta = \\frac{mv^2}{r}$',
      whyThisValue: 'প্রয়োজনীয় কেন্দ্রমুখী বলের যোগান দিতেই আরোহীকে বাঁকের কেন্দ্রের দিকে হেলতে হয়।',
      steps: ['অভিলম্ব প্রতিক্রিয়ার অনুভূমিক উপাংশ $R\\sin\\theta$ কেন্দ্রমুখী বল জোগায়।'],
    },
  },
  {
    id: 'q310',
    formulaLabel: 'কেন্দ্রমুখী বল হিসাব',
    sourceTag: 'RU F 12-13',
    prompt: '$100\\text{ g}$ ভরের বস্তুকে $40\\text{ cm}$ সুতায় বেঁধে $20\\text{ ms}^{-1}$ সমদ্রুতিতে ঘোরালে কেন্দ্রমুখী বল কত?',
    options: ['$158\\text{ N}$', '$100\\text{ N}$', '$200\\text{ N}$', '$385\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F_c = \\frac{mv^2}{r}$',
      whyThisValue: '$F_c = \\frac{0.1 \\times 400}{0.4} = \\frac{40}{0.4} = 100\\text{ N}$।',
      steps: ['$m = 0.1\\text{ kg}, r = 0.4\\text{ m}$।'],
    },
  },
  {
    id: 'q311',
    formulaLabel: 'আবর্তন হার থেকে কেন্দ্রমুখী ত্বরণ',
    sourceTag: 'DU A 04-05',
    prompt: 'একটি কণা $40\\text{ cm}$ ব্যাসার্ধের বৃত্তপথে প্রতি মিনিটে $45$ বার আবর্তন করলে কেন্দ্রমুখী ত্বরণ কত?',
    options: ['$8.88\\text{ ms}^{-2}$', '$1.41\\text{ ms}^{-2}$', '$35.55\\text{ ms}^{-2}$', '$2.82\\text{ ms}^{-2}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$a_c = \\omega^2 r = \\left(\\frac{2\\pi N}{60}\\right)^2 r$',
      whyThisValue: '$\\omega = \\frac{90\\pi}{60} = 1.5\\pi \\implies a_c = 2.25 \\times \\pi^2 \\times 0.4 = 0.9\\pi^2 \\approx 8.88\\text{ ms}^{-2}$।',
      steps: ['$\\pi^2 \\approx 9.87$, তাই $0.9 \\times 9.87 \\approx 8.88\\text{ ms}^{-2}$।'],
    },
  },
  {
    id: 'q312',
    formulaLabel: 'প্রতি সেকেন্ডে ঘূর্ণন ও কেন্দ্রমুখী বল',
    sourceTag: 'DU A 01-02',
    prompt: '$3.0\\text{ g}$ ভরের বস্তু $2.0\\text{ m}$ ব্যাসার্ধের বৃত্তপথে প্রতি সেকেন্ডে $4$ বার ঘুরলে প্রয়োজনীয় কেন্দ্রমুখী বল কত?',
    options: ['$7.6\\text{ N}$', '$3.8\\text{ N}$', '$8.4\\text{ N}$', '$4.6\\text{ N}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$F_c = m(2\\pi f)^2 r$',
      whyThisValue: '$F_c = 0.003 \\times (8\\pi)^2 \\times 2 = 0.384 \\pi^2 \\approx 3.8\\text{ N}$।',
      steps: ['$3\\text{ g} = 0.003\\text{ kg}$, $64 \\times 0.006 \\times 9.87 \\approx 3.8\\text{ N}$।'],
    },
  },
  {
    id: 'q315',
    formulaLabel: '৪৫° নতি কোণে সাইকেলের বেগ',
    sourceTag: 'JU 25-26',
    prompt: '$25\\text{ m}$ ব্যাসার্ধের বৃত্তপথে কত বেগে ছুটলে সাইকেল আরোহী উলম্ব তলের সাথে $45^\\circ$ কোণে থাকবেন?',
    options: ['$11.89\\text{ ms}^{-1}$', '$12.4\\text{ ms}^{-1}$', '$15.6\\text{ ms}^{-1}$', '$16.5\\text{ ms}^{-1}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$v = \\sqrt{rg\\tan 45^\\circ} = \\sqrt{rg}$',
      whyThisValue: '$v = \\sqrt{25 \\times 9.8} = \\sqrt{245} \\approx 15.6\\text{ ms}^{-1}$।',
      steps: ['$15^2 = 225$ এবং $16^2 = 256$, তাই $\\sqrt{245} \\approx 15.6$।'],
    },
  },
  {
    id: 'q316',
    formulaLabel: 'রাস্তার ব্যাংকিং কোণ',
    sourceTag: 'KhU A 17-18',
    prompt: 'একটি গাড়ি $50\\text{ km/h}$ বেগে $60\\text{ m}$ ব্যাসার্ধের মোড় নিতে হলে রাস্তার ব্যাংকিং কোণ কত ডিগ্রি হতে হবে?',
    options: ['$1.34^\\circ$', '$4.05^\\circ$', '$15.82^\\circ$', '$18.17^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$',
      whyThisValue: '$v = 13.89\\text{ ms}^{-1}$, $\\tan\\theta = \\frac{192.9}{588} \\approx 0.328 \\implies \\theta \\approx 18.17^\\circ$।',
      steps: ['$\\tan 18.17^\\circ \\approx 0.328$।'],
    },
  },
];

export const CH04_NEWTONIAN_GENERATORS: Record<number, TypeGenerator> = {
  24: () => buildStaticDeck(24, 'phy-new', T24_SPECS),
  25: () => buildStaticDeck(25, 'phy-new', T25_SPECS),
  26: () => buildStaticDeck(26, 'phy-new', T26_SPECS),
  27: () => buildStaticDeck(27, 'phy-new', T27_SPECS),
  28: () => buildStaticDeck(28, 'phy-new', T28_SPECS),
  29: () => buildStaticDeck(29, 'phy-new', T29_SPECS),
  30: () => buildStaticDeck(30, 'phy-new', T30_SPECS),
  31: () => buildStaticDeck(31, 'phy-new', T31_SPECS),
  32: () => buildStaticDeck(32, 'phy-new', T32_SPECS),
  33: () => buildStaticDeck(33, 'phy-new', T33_SPECS),
};

/* ============================================================================
 * 3-Stage Smart Practice Parametric Generators (10 types × 6 = 60 patterns)
 * Strictly calculator-free mental math for Varsity 'A' Unit (JnU/JU/RU/GST/SUST/CU)
 * ============================================================================ */

export const CH04_NEWTONIAN_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  24: [
    {
      id: 'new24-p1',
      label: 'বাহক কণা শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const items = [
          { force: 'সবল নিউক্লীয় বল', carrier: 'গ্লুওন', wrong: ['ফোটন', '$W, Z$ বোসন', 'গ্র্যাভিটন'] },
          { force: 'তড়িৎচৌম্বক বল', carrier: 'ফোটন', wrong: ['গ্লুওন', '$W, Z$ বোসন', 'গ্র্যাভিটন'] },
          { force: 'দুর্বল নিউক্লীয় বল', carrier: '$W, Z$ বোসন', wrong: ['ফোটন', 'গ্লুওন', 'গ্র্যাভিটন'] },
          { force: 'মহাকর্ষ বল', carrier: 'গ্র্যাভিটন', wrong: ['ফোটন', 'গ্লুওন', '$W, Z$ বোসন'] },
        ];
        const chosen = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new24-p1',
          typeId: 24,
          formulaIndex: 0,
          formulaLabel: 'বাহক কণা',
          prompt: `${chosen.force}-এর বাহক কণা কোনটি?`,
          correct: chosen.carrier,
          distractors: chosen.wrong,
          explanation: {
            formulaUsed: '$\\text{সবল} \\to \\text{গ্লুওন},\\; \\text{EM} \\to \\text{ফোটন},\\; \\text{দুর্বল} \\to \\text{বোসন},\\; \\text{মহাকর্ষ} \\to \\text{গ্র্যাভিটন}$',
            whyThisValue: `${chosen.force}-এর বিনিময়/বাহক কণা হলো ${chosen.carrier}।`,
            steps: ['চারটি মৌলিক বলের বাহক কণা মুখস্থ রাখলে ৩ সেকেন্ডে উত্তর আসে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new24-p2',
      label: 'আপেক্ষিক সবলতা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { force: 'সবল নিউক্লীয় বল', val: '$10^{41}$', wrong: ['$10^{39}$', '$10^{30}$', '$1$'] },
          { force: 'তড়িৎচৌম্বক বল', val: '$10^{39}$', wrong: ['$10^{41}$', '$10^{30}$', '$10^{25}$'] },
          { force: 'দুর্বল নিউক্লীয় বল', val: '$10^{30}$', wrong: ['$10^{39}$', '$10^{41}$', '$10^{15}$'] },
        ];
        const chosen = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new24-p2',
          typeId: 24,
          formulaIndex: 0,
          formulaLabel: 'আপেক্ষিক সবলতা',
          prompt: `মহাকর্ষ বলকে $1$ ধরলে ${chosen.force}-এর আপেক্ষিক সবলতা কত?`,
          correct: chosen.val,
          distractors: chosen.wrong,
          explanation: {
            formulaUsed: '$S : E : W : G = 10^{41} : 10^{39} : 10^{30} : 1$',
            whyThisValue: `মহাকর্ষের সাপেক্ষে ${chosen.force}-এর আপেক্ষিক সবলতা ${chosen.val}।`,
            steps: ['ক্রম: $10^{41} > 10^{39} > 10^{30} > 1$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new24-p3',
      label: 'মৌলিক বলের পাল্লা',
      generate: (stage, rng = Math.random) => {
        const items = [
          { force: 'সবল নিউক্লীয় বলের', ans: '$10^{-15}\\text{ m}$', wrong: ['$10^{-16}\\text{ m}$', 'অসীম', '$10^{-10}\\text{ m}$'] },
          { force: 'দুর্বল নিউক্লীয় বলের', ans: '$10^{-16}\\text{ m}$', wrong: ['$10^{-15}\\text{ m}$', 'অসীম', '$10^{-12}\\text{ m}$'] },
          { force: 'তড়িৎচৌম্বক বলের', ans: 'অসীম', wrong: ['$10^{-15}\\text{ m}$', '$10^{-16}\\text{ m}$', '$10^{-10}\\text{ m}$'] },
        ];
        const chosen = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new24-p3',
          typeId: 24,
          formulaIndex: 1,
          formulaLabel: 'পাল্লা',
          prompt: `${chosen.force} কার্যকর পাল্লা কত?`,
          correct: chosen.ans,
          distractors: chosen.wrong,
          explanation: {
            formulaUsed: '$\\text{Strong}: 10^{-15}\\text{ m},\\; \\text{Weak}: 10^{-16}\\text{ m},\\; \\text{EM/Gravity}: \\infty$',
            whyThisValue: `${chosen.force} পাল্লা ${chosen.ans}।`,
            steps: ['কেবল মহাকর্ষ ও তড়িৎচৌম্বক বল অসীম পাল্লার।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new24-p4',
      label: 'কোন ঘটনায় কোন বল',
      generate: (stage, rng = Math.random) => {
        const items = [
          { phen: 'নিউক্লিয়াসে প্রোটন-নিউট্রন আবদ্ধ রাখা', ans: 'সবল নিউক্লীয় বল', wrong: ['দুর্বল নিউক্লীয় বল', 'তড়িৎচৌম্বক বল', 'মহাকর্ষ বল'] },
          { phen: 'তেজস্ক্রিয় বিটা ক্ষয় সংঘটন', ans: 'দুর্বল নিউক্লীয় বল', wrong: ['সবল নিউক্লীয় বল', 'তড়িৎচৌম্বক বল', 'মহাকর্ষ বল'] },
          { phen: 'পরমাণু ও অণুর রাসায়নিক বন্ধন গঠন', ans: 'তড়িৎচৌম্বক বল', wrong: ['সবল নিউক্লীয় বল', 'দুর্বল নিউক্লীয় বল', 'মহাকর্ষ বল'] },
          { phen: 'নক্ষত্র ও গ্যালাক্সি একত্রে ধরে রাখা', ans: 'মহাকর্ষ বল', wrong: ['তড়িৎচৌম্বক বল', 'সবল নিউক্লীয় বল', 'দুর্বল নিউক্লীয় বল'] },
        ];
        const chosen = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new24-p4',
          typeId: 24,
          formulaIndex: 1,
          formulaLabel: 'ভৌত ভূমিকা',
          prompt: `${chosen.phen}-এর জন্য কোন মৌলিক বল দায়ী?`,
          correct: chosen.ans,
          distractors: chosen.wrong,
          explanation: {
            formulaUsed: '$\\text{নিউক্লিয়াস} \\to S,\\; \\beta\\text{-ক্ষয়} \\to W,\\; \\text{অণু} \\to E,\\; \\text{গ্যালাক্সি} \\to G$',
            whyThisValue: `${chosen.phen} ঘটে ${chosen.ans}-এর কারণে।`,
            steps: ['প্রতিটি মৌলিক বলের স্বতন্ত্র কার্যকর ক্ষেত্র রয়েছে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new24-p5',
      label: 'দুই বলের সবলতার অনুপাত',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'সবল নিউক্লীয় ও তড়িৎচৌম্বক বলের সবলতার অনুপাত কত?', ans: '$10^2 : 1$', wrong: ['$10^{11} : 1$', '$10^{41} : 1$', '$10^9 : 1$'], step: '$10^{41} / 10^{39} = 10^2$' },
          { q: 'সবল নিউক্লীয় ও দুর্বল নিউক্লীয় বলের সবলতার অনুপাত কত?', ans: '$10^{11} : 1$', wrong: ['$10^2 : 1$', '$10^9 : 1$', '$10^{30} : 1$'], step: '$10^{41} / 10^{30} = 10^{11}$' },
          { q: 'তড়িৎচৌম্বক ও দুর্বল নিউক্লীয় বলের সবলতার অনুপাত কত?', ans: '$10^9 : 1$', wrong: ['$10^{11} : 1$', '$10^2 : 1$', '$10^{39} : 1$'], step: '$10^{39} / 10^{30} = 10^9$' },
        ];
        const chosen = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new24-p5',
          typeId: 24,
          formulaIndex: 0,
          formulaLabel: 'তীব্রতার অনুপাত',
          prompt: chosen.q,
          correct: chosen.ans,
          distractors: chosen.wrong,
          explanation: {
            formulaUsed: '$S : E : W : G = 10^{41} : 10^{39} : 10^{30} : 1$',
            whyThisValue: `সূচক বিয়োগ করলে অনুপাত আসে ${chosen.ans}।`,
            steps: [chosen.step],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new24-p6',
      label: 'বলের মাত্রা ও মৌলিক নয়',
      generate: (stage, rng = Math.random) => {
        const variants = [
          { q: 'নিচের কোনটি মৌলিক বল নয়?', ans: 'তড়িৎচালক বল (EMF)', wrong: ['সবল নিউক্লীয় বল', 'দুর্বল নিউক্লীয় বল', 'মহাকর্ষ বল'], why: 'EMF হলো বিভব পার্থক্য, কোনো বল নয়।' },
          { q: 'নিচের কোন দুটি বল বিপরীত বর্গীয় সূত্র মেনে চলে?', ans: 'মহাকর্ষ ও তড়িৎচৌম্বক বল', wrong: ['সবল ও দুর্বল নিউক্লীয় বল', 'মহাকর্ষ ও সবল নিউক্লীয় বল', 'তড়িৎচৌম্বক ও দুর্বল বল'], why: 'কেবল মহাকর্ষ ও তড়িৎচৌম্বক বল $1/r^2$ সূত্র মানে।' },
        ];
        const v = pickOne(variants, rng);
        return buildSmartMcq({
          signature: 'new24-p6',
          typeId: 24,
          formulaIndex: 1,
          formulaLabel: 'ধারণাগত যাচাই',
          prompt: v.q,
          correct: v.ans,
          distractors: v.wrong,
          explanation: {
            formulaUsed: '$F \\propto \\frac{1}{r^2}\\;(\\text{মহাকর্ষ ও EM})$',
            whyThisValue: v.why,
            steps: ['মৌলিক বলের মৌলিক বৈশিষ্ট্য থেকে সরাসরি উত্তর।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  25: [
    {
      id: 'new25-p1',
      label: 'সরাসরি $F = ma$ হিসাব',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([4, 5, 8, 10, 12], rng);
        const a = pickOne([3, 4, 5, 6, 8], rng);
        const F = m * a;
        return buildSmartMcq({
          signature: 'new25-p1',
          typeId: 25,
          formulaIndex: 0,
          formulaLabel: 'লব্ধি বল',
          prompt: `$${m}\\text{ kg}$ ভরের স্থির বস্তুতে $${F}\\text{ N}$ বল প্রয়োগ করলে এর ত্বরণ কত?`,
          correct: `$${a}\\text{ ms}^{-2}$`,
          distractors: [`$${a * 2}\\text{ ms}^{-2}$`, `$${Math.max(1, a - 1)}\\text{ ms}^{-2}$`, `$${F}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = \\frac{F}{m}$',
            whyThisValue: `$a = ${F} / ${m} = ${a}\\text{ ms}^{-2}$।`,
            steps: [`$a = \\frac{${F}}{${m}} = ${a}\\text{ ms}^{-2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new25-p2',
      label: 'বাতাসের বাধায় পড়ন্ত বস্তু',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 2, f: 7.6, a: 6.0 },
          { m: 2, f: 8.6, a: 5.5 },
          { m: 1, f: 4.8, a: 5.0 },
          { m: 5, f: 14, a: 7.0 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new25-p2',
          typeId: 25,
          formulaIndex: 1,
          formulaLabel: 'বাতাসের বাধা',
          prompt: `$${c.m}\\text{ kg}$ ভরের বস্তু খাড়া নিচে পড়ার সময় বাতাসের বাধা $${c.f}\\text{ N}$ হলে ত্বরণ কত? ($g = 9.8\\text{ ms}^{-2}$)`,
          correct: `$${c.a.toFixed(1)}\\text{ ms}^{-2}$`,
          distractors: [`$${(c.a + 1.5).toFixed(1)}\\text{ ms}^{-2}$`, `$${(c.a - 1.5).toFixed(1)}\\text{ ms}^{-2}$`, `$${(9.8 + c.f / c.m).toFixed(1)}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = g - \\frac{f}{m}$',
            whyThisValue: `$a = 9.8 - \\frac{${c.f}}{${c.m}} = ${c.a.toFixed(1)}\\text{ ms}^{-2}$।`,
            steps: [`$f/m = ${(c.f / c.m).toFixed(1)}$, তাই $a = 9.8 - ${(c.f / c.m).toFixed(1)} = ${c.a.toFixed(1)}\\text{ ms}^{-2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new25-p3',
      label: 'বল সরানোর পর সমবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { F: 15, t1: 4, t2: 9, s: 54, m: 10 },
          { F: 20, t1: 3, t2: 5, s: 30, m: 10 },
          { F: 12, t1: 5, t2: 4, s: 40, m: 6 },
          { F: 18, t1: 4, t2: 6, s: 54, m: 8 },
        ];
        const c = pickOne(cases, rng);
        const v = c.s / c.t2;
        return buildSmartMcq({
          signature: 'new25-p3',
          typeId: 25,
          formulaIndex: 0,
          formulaLabel: 'বল বন্ধের পর সমবেগ',
          prompt: `$${c.F}\\text{ N}$ বল স্থির বস্তুতে $${c.t1}\\text{ s}$ কাজ করে বন্ধ হয়। পরের $${c.t2}\\text{ s}$-এ $${c.s}\\text{ m}$ গেলে বস্তুটির ভর কত?`,
          correct: `$${c.m}\\text{ kg}$`,
          distractors: [`$${c.m / 2}\\text{ kg}$`, `$${c.m * 2}\\text{ kg}$`, `$${c.m + 4}\\text{ kg}$`],
          explanation: {
            formulaUsed: '$v = \\frac{s}{t_2},\\quad m = \\frac{F t_1}{v}$',
            whyThisValue: `অর্জিত বেগ $v = ${c.s}/${c.t2} = ${v}\\text{ ms}^{-1}$, ফলে $m = \\frac{${c.F}\\times${c.t1}}{${v}} = ${c.m}\\text{ kg}$।`,
            steps: [`$m = \\frac{${c.F * c.t1}}{${v}} = ${c.m}\\text{ kg}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new25-p4',
      label: 'ব্রেক কষে থামার বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 200, u: 20, s: 20, F: 2000 },
          { m: 200, u: 30, s: 20, F: 4500 },
          { m: 100, u: 20, s: 10, F: 2000 },
          { m: 400, u: 10, s: 5, F: 4000 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new25-p4',
          typeId: 25,
          formulaIndex: 0,
          formulaLabel: 'বাধাদানকারী বল',
          prompt: `$${c.m}\\text{ kg}$ ভরের গাড়ি $${c.u}\\text{ ms}^{-1}$ বেগে চলছে। ব্রেক কষে $${c.s}\\text{ m}$ দূরত্বে থামাতে বাধাদানকারী বল কত?`,
          correct: `$${c.F}\\text{ N}$`,
          distractors: [`$${c.F / 2}\\text{ N}$`, `$${c.F * 2}\\text{ N}$`, `$${c.F + 500}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F = \\frac{mu^2}{2s}$',
            whyThisValue: `$F = \\frac{${c.m} \\times ${c.u}^2}{2 \\times ${c.s}} = ${c.F}\\text{ N}$।`,
            steps: [`$u^2 = ${c.u * c.u}$, ভাগ $2s = ${2 * c.s}$ করে $${c.m}$ দিয়ে গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new25-p5',
      label: 'km/h থেকে বল নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 30, kmh: 36, t: 60, F: 5 },
          { m: 40, kmh: 72, t: 20, F: 40 },
          { m: 20, kmh: 54, t: 10, F: 30 },
          { m: 50, kmh: 36, t: 25, F: 20 },
        ];
        const c = pickOne(cases, rng);
        const v = c.kmh / 3.6;
        return buildSmartMcq({
          signature: 'new25-p5',
          typeId: 25,
          formulaIndex: 0,
          formulaLabel: 'বেগ রূপান্তর ও বল',
          prompt: `$${c.m}\\text{ kg}$ স্থির বস্তুতে $${c.t}\\text{ s}$ বল প্রয়োগে বেগ $${c.kmh}\\text{ km/h}$ হলে প্রযুক্ত বল কত?`,
          correct: `$${c.F}\\text{ N}$`,
          distractors: [`$${c.F * 2}\\text{ N}$`, `$${c.F / 2}\\text{ N}$`, `$${c.F + 10}\\text{ N}$`],
          explanation: {
            formulaUsed: '$v = \\frac{\\text{km/h}}{3.6},\\quad F = \\frac{mv}{t}$',
            whyThisValue: `$v = ${v}\\text{ ms}^{-1}$, ফলে $F = \\frac{${c.m} \\times ${v}}{${c.t}} = ${c.F}\\text{ N}$।`,
            steps: [`$${c.kmh}\\text{ km/h} = ${v}\\text{ ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new25-p6',
      label: 'একই বল দুই ভরে ত্বরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 4, a1: 12, m2: 6, a2: 8 },
          { m1: 5, a1: 10, m2: 2, a2: 25 },
          { m1: 3, a1: 16, m2: 8, a2: 6 },
          { m1: 6, a1: 5, m2: 10, a2: 3 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new25-p6',
          typeId: 25,
          formulaIndex: 0,
          formulaLabel: 'অনুপাত $m_1 a_1 = m_2 a_2$',
          prompt: `একটি নির্দিষ্ট বল $${c.m1}\\text{ kg}$ ভরে $${c.a1}\\text{ ms}^{-2}$ ত্বরণ সৃষ্টি করে। একই বল $${c.m2}\\text{ kg}$ ভরে কত ত্বরণ সৃষ্টি করবে?`,
          correct: `$${c.a2}\\text{ ms}^{-2}$`,
          distractors: [`$${c.a2 * 2}\\text{ ms}^{-2}$`, `$${c.a2 + 2}\\text{ ms}^{-2}$`, `$${Math.max(1, c.a2 - 2)}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$m_1 a_1 = m_2 a_2$',
            whyThisValue: `$F = ${c.m1} \\times ${c.a1} = ${c.m1 * c.a1}\\text{ N}$, তাই $a_2 = ${c.m1 * c.a1}/${c.m2} = ${c.a2}\\text{ ms}^{-2}$।`,
            steps: [`$a_2 = \\frac{${c.m1}\\times${c.a1}}{${c.m2}} = ${c.a2}\\text{ ms}^{-2}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  26: [
    {
      id: 'new26-p1',
      label: 'দেয়ালে ধাক্কা খেয়ে ফেরা',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([2, 4, 5], rng);
        const v1 = pickOne([3, 4, 6], rng);
        const v2 = pickOne([2, 4], rng);
        const J = m * (v1 + v2);
        return buildSmartMcq({
          signature: 'new26-p1',
          typeId: 26,
          formulaIndex: 0,
          formulaLabel: 'বলের ঘাত (প্রত্যাবর্তন)',
          prompt: `$${m}\\text{ kg}$ ভরের বল $${v1}\\text{ ms}^{-1}$ বেগে দেয়ালে লম্বভাবে ধাক্কা খেয়ে $${v2}\\text{ ms}^{-1}$ বেগে বিপরীত দিকে ফিরলে বলের ঘাত কত?`,
          correct: `$${J}\\text{ Ns}$`,
          distractors: [`$${Math.abs(m * (v1 - v2)) + (v1 === v2 ? 2 : 0)}\\text{ Ns}$`, `$${J * 2}\\text{ Ns}$`, `$${m * v1}\\text{ Ns}$`],
          explanation: {
            formulaUsed: '$J = m(v_1 + v_2)$',
            whyThisValue: `বিপরীত দিকে ফেরায় $J = ${m} \\times (${v1} + ${v2}) = ${J}\\text{ Ns}$।`,
            steps: [`বেগের পরিবর্তন $\\Delta v = ${v1} - (-${v2}) = ${v1 + v2}\\text{ ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new26-p2',
      label: 'বলের ঘাত থেকে বেগের পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 5, F: 20, t: 4, dv: 16 },
          { m: 10, F: 25, t: 6, dv: 15 },
          { m: 8, F: 16, t: 5, dv: 10 },
          { m: 6, F: 18, t: 4, dv: 12 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new26-p2',
          typeId: 26,
          formulaIndex: 0,
          formulaLabel: 'বেগের পরিবর্তন',
          prompt: `$${c.m}\\text{ kg}$ ভরের স্থির বস্তুতে $${c.F}\\text{ N}$ বল $${c.t}\\text{ s}$ ক্রিয়া করলে বেগের পরিবর্তন কত?`,
          correct: `$${c.dv}\\text{ ms}^{-1}$`,
          distractors: [`$${c.dv / 2}\\text{ ms}^{-1}$`, `$${c.dv * 2}\\text{ ms}^{-1}$`, `$${c.dv + 4}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$\\Delta v = \\frac{Ft}{m}$',
            whyThisValue: `$\\Delta v = \\frac{${c.F} \\times ${c.t}}{${c.m}} = ${c.dv}\\text{ ms}^{-1}$।`,
            steps: [`বলের ঘাত $${c.F * c.t}\\text{ Ns}$ ভাগ ভর $${c.m}\\text{ kg} = ${c.dv}\\text{ ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new26-p3',
      label: 'গতিশক্তি বৃদ্ধি বনাম ভরবেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { pct: 300, ans: '$100\\%$', mult: 2, wrong: ['$150\\%$', '$200\\%$', '$300\\%$'] },
          { pct: 800, ans: '$200\\%$', mult: 3, wrong: ['$300\\%$', '$400\\%$', '$100\\%$'] },
          { pct: 1500, ans: '$300\\%$', mult: 4, wrong: ['$400\\%$', '$200\\%$', '$500\\%$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new26-p3',
          typeId: 26,
          formulaIndex: 1,
          formulaLabel: 'শতকরা পরিবর্তন',
          prompt: `কোনো বস্তুর গতিশক্তি $${c.pct}\\%$ বৃদ্ধি করলে তার ভরবেগ কত শতাংশ বৃদ্ধি পাবে?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$P \\propto \\sqrt{E_k}$',
            whyThisValue: `নতুন গতিশক্তি $${c.mult * c.mult}$ গুণ, তাই ভরবেগ $${c.mult}$ গুণ হবে (বৃদ্ধি ${c.ans})।`,
            steps: [`$(${c.mult} - 1) \\times 100\\% = ${(c.mult - 1) * 100}\\%$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new26-p4',
      label: 'সমান গতিশক্তিতে ভরবেগ অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 1, m2: 9, ans: '$1 : 3$', wrong: ['$1 : 9$', '$3 : 1$', '$1 : 6$'] },
          { m1: 4, m2: 25, ans: '$2 : 5$', wrong: ['$4 : 25$', '$5 : 2$', '$1 : 5$'] },
          { m1: 9, m2: 16, ans: '$3 : 4$', wrong: ['$9 : 16$', '$4 : 3$', '$3 : 8$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new26-p4',
          typeId: 26,
          formulaIndex: 1,
          formulaLabel: 'ভরবেগের অনুপাত',
          prompt: `$${c.m1}\\text{ kg}$ ও $${c.m2}\\text{ kg}$ ভরের দুটি বস্তুর গতিশক্তি সমান হলে তাদের ভরবেগের অনুপাত কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$P_1 : P_2 = \\sqrt{m_1} : \\sqrt{m_2}$',
            whyThisValue: `বর্গমূল নিলে $\\sqrt{${c.m1}} : \\sqrt{${c.m2}} = ${c.ans.replace(/\$/g, '')}$।`,
            steps: [`$P = \\sqrt{2mE_k}$, সমান $E_k$-এ $P \\propto \\sqrt{m}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new26-p5',
      label: 'ক্যাচ ধরা বা কিক বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 0.2, v1: 15, v2: 5, t: 0.04, F: 100 },
          { m: 0.5, v1: 12, v2: 8, t: 0.05, F: 200 },
          { m: 0.4, v1: 10, v2: 5, t: 0.02, F: 300 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new26-p5',
          typeId: 26,
          formulaIndex: 0,
          formulaLabel: 'কিক প্রযুক্ত বল',
          prompt: `$${c.m}\\text{ kg}$ বল $${c.v1}\\text{ ms}^{-1}$ বেগে এসে কিক খেয়ে বিপরীত দিকে $${c.v2}\\text{ ms}^{-1}$ বেগ পেল ($t = ${c.t}\\text{ s}$)। প্রযুক্ত বল কত?`,
          correct: `$${c.F}\\text{ N}$`,
          distractors: [`$${c.F / 2}\\text{ N}$`, `$${c.F * 2}\\text{ N}$`, `$${Math.round((c.m * (c.v1 - c.v2)) / c.t)}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F = \\frac{m(v_1 + v_2)}{t}$',
            whyThisValue: `$F = \\frac{${c.m} \\times (${c.v1} + ${c.v2})}{${c.t}} = ${c.F}\\text{ N}$।`,
            steps: [`$\\Delta v = ${c.v1 + c.v2}\\text{ ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new26-p6',
      label: 'মাত্রা ও একক পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'বলের ঘাত (Impulse)-এর মাত্রা কোনটি?', ans: '$[MLT^{-1}]$', wrong: ['$[MLT^{-2}]$', '$[ML^2T^{-1}]$', '$[ML^2T^{-2}]$'], why: 'বলের ঘাত $=$ ভরবেগের পরিবর্তন, তাই $[MLT^{-1}]$।' },
          { q: 'ঘাত বল (Impulsive Force)-এর মাত্রা কোনটি?', ans: '$[MLT^{-2}]$', wrong: ['$[MLT^{-1}]$', '$[ML^2T^{-2}]$', '$[ML^2T^{-1}]$'], why: 'ঘাত বল একটি বল, তাই মাত্রা $[MLT^{-2}]$।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new26-p6',
          typeId: 26,
          formulaIndex: 0,
          formulaLabel: 'মাত্রা যাচাই',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$[J] = [MLT^{-1}],\\quad [F] = [MLT^{-2}]$',
            whyThisValue: it.why,
            steps: ['বলের ঘাত ও ঘাত বলের মাত্রার পার্থক্য খুবই কমন ভার্সিটি প্রশ্ন।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  27: [
    {
      id: 'new27-p1',
      label: 'বন্দুকের পশ্চাৎ বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { M: 5, mg: 20, v: 500, V: 2 },
          { M: 4, mg: 20, v: 600, V: 3 },
          { M: 6, mg: 30, v: 400, V: 2 },
          { M: 5, mg: 25, v: 800, V: 4 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new27-p1',
          typeId: 27,
          formulaIndex: 0,
          formulaLabel: 'পশ্চাৎ বেগ',
          prompt: `$${c.M}\\text{ kg}$ বন্দুক থেকে $${c.mg}\\text{ g}$ গুলি $${c.v}\\text{ ms}^{-1}$ বেগে ছুড়লে বন্দুকের পশ্চাৎ বেগ কত?`,
          correct: `$${c.V}\\text{ ms}^{-1}$`,
          distractors: [`$${c.V * 10}\\text{ ms}^{-1}$`, `$${c.V / 2}\\text{ ms}^{-1}$`, `$${c.V * 2}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$V = \\frac{mv}{M}$',
            whyThisValue: `$V = \\frac{(${c.mg}/1000) \\times ${c.v}}{${c.M}} = ${c.V}\\text{ ms}^{-1}$।`,
            steps: [`গুলিকে $\\text{kg}$-এ নিয়ে $mv = ${(c.mg * c.v) / 1000}\\text{ kgms}^{-1}$ ভাগ $${c.M}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new27-p2',
      label: 'অর্ধেক বেগ হারানো বুলেট',
      generate: (stage, rng = Math.random) => {
        const s = pickOne([3, 6, 9, 12, 15], rng);
        const x = s / 3;
        return buildSmartMcq({
          signature: 'new27-p2',
          typeId: 27,
          formulaIndex: 1,
          formulaLabel: 'বুলেট ভেদ শর্টকাট',
          prompt: `একটি বুলেট কাঠের ব্লকে $${s}\\text{ cm}$ ঢুকে অর্ধেক বেগ হারায়। বুলেটটি আরও কত $\\text{cm}$ ঢুকবে?`,
          correct: `$${x}\\text{ cm}$`,
          distractors: [`$${s / 2}\\text{ cm}$`, `$${s}\\text{ cm}$`, `$${x * 2}\\text{ cm}$`],
          explanation: {
            formulaUsed: '$x = \\frac{s}{3}$',
            whyThisValue: `অর্ধেক বেগ হারালে অতিরিক্ত ভেদ $x = \\frac{${s}}{3} = ${x}\\text{ cm}$।`,
            steps: ['৩/৪ গতিশক্তি শেষ হওয়ায় বাকি ১/৪ দিয়ে $s/3$ পথ যায়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new27-p3',
      label: 'তক্তা ভেদ বনাম বেগ',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([3, 4, 5, 6], rng);
        const N = n * n;
        return buildSmartMcq({
          signature: 'new27-p3',
          typeId: 27,
          formulaIndex: 1,
          formulaLabel: 'তক্তার সংখ্যা',
          prompt: `একটি বুলেট একটি তক্তা ভেদ করে। বেগ $${n}$ গুণ করলে ঐরূপ কয়টি তক্তা ভেদ করতে পারবে?`,
          correct: `$${N}$টি`,
          distractors: [`$${n}$টি`, `$${n * 2}$টি`, `$${N - n}$টি`],
          explanation: {
            formulaUsed: '$N = n^2$',
            whyThisValue: `তক্তা সংখ্যা বেগের বর্গের সমানুপাতিক: $N = ${n}^2 = ${N}$টি।`,
            steps: [`$E_k \\propto v^2$ হওয়ায় ভেদ সংখ্যা $${N}$ গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new27-p4',
      label: 'একই দিকে মিলিত সংঘর্ষ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 4, u1: 10, m2: 6, u2: 5, V: 7 },
          { m1: 3, u1: 12, m2: 5, u2: 4, V: 7 },
          { m1: 2, u1: 15, m2: 3, u2: 5, V: 9 },
          { m1: 5, u1: 10, m2: 5, u2: 4, V: 7 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new27-p4',
          typeId: 27,
          formulaIndex: 0,
          formulaLabel: 'মিলিত বেগ (একই দিক)',
          prompt: `$${c.m1}\\text{ kg}$ ($${c.u1}\\text{ ms}^{-1}$) ও $${c.m2}\\text{ kg}$ ($${c.u2}\\text{ ms}^{-1}$) একই দিকে ধাক্কা খেয়ে যুক্ত হলে মিলিত বেগ কত?`,
          correct: `$${c.V}\\text{ ms}^{-1}$`,
          distractors: [`$${c.V + 2}\\text{ ms}^{-1}$`, `$${c.V - 2}\\text{ ms}^{-1}$`, `$${c.u1 - c.u2}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$V = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$',
            whyThisValue: `$V = \\frac{${c.m1 * c.u1} + ${c.m2 * c.u2}}{${c.m1 + c.m2}} = ${c.V}\\text{ ms}^{-1}$।`,
            steps: [`মোট ভরবেগ $${c.m1 * c.u1 + c.m2 * c.u2}$ ভাগ মোট ভর $${c.m1 + c.m2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new27-p5',
      label: 'বিপরীতমুখী মিলিত সংঘর্ষ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 6, u1: 10, m2: 4, u2: 5, V: 4 },
          { m1: 5, u1: 12, m2: 5, u2: 4, V: 4 },
          { m1: 8, u1: 6, m2: 4, u2: 6, V: 2 },
          { m1: 10, u1: 6, m2: 20, u2: 3, V: 0 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new27-p5',
          typeId: 27,
          formulaIndex: 0,
          formulaLabel: 'মিলিত বেগ (বিপরীত দিক)',
          prompt: `$${c.m1}\\text{ kg}$ ($${c.u1}\\text{ ms}^{-1}$) ও $${c.m2}\\text{ kg}$ ($${c.u2}\\text{ ms}^{-1}$) বিপরীত দিকে এসে যুক্ত হলে মিলিত বেগের মান কত?`,
          correct: `$${c.V}\\text{ ms}^{-1}$`,
          distractors: [`$${c.V + 3}\\text{ ms}^{-1}$`, `$${c.V + 5}\\text{ ms}^{-1}$`, `$${Math.round((c.m1 * c.u1 + c.m2 * c.u2) / (c.m1 + c.m2))}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$V = \\frac{|m_1 u_1 - m_2 u_2|}{m_1 + m_2}$',
            whyThisValue: `$V = \\frac{|${c.m1 * c.u1} - ${c.m2 * c.u2}|}{${c.m1 + c.m2}} = ${c.V}\\text{ ms}^{-1}$।`,
            steps: ['বিপরীতমুখী হওয়ায় ভরবেগ বিয়োগ হয়েছে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new27-p6',
      label: 'বিস্ফোরণে খণ্ডের বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 2, m2: 6, v1: 12, v2: 4 },
          { m1: 3, m2: 9, v1: 15, v2: 5 },
          { m1: 4, m2: 8, v1: 10, v2: 5 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new27-p6',
          typeId: 27,
          formulaIndex: 0,
          formulaLabel: 'বিস্ফোরণ ও ভরবেগ',
          prompt: `একটি স্থির বোমা বিস্ফোরিত হয়ে $${c.m1}\\text{ kg}$ ও $${c.m2}\\text{ kg}$ ভরের দুই খণ্ডে বিভক্ত হলো। হালকা খণ্ডের বেগ $${c.v1}\\text{ ms}^{-1}$ হলে ভারী খণ্ডের বেগ কত?`,
          correct: `$${c.v2}\\text{ ms}^{-1}$`,
          distractors: [`$${c.v2 * 2}\\text{ ms}^{-1}$`, `$${c.v1}\\text{ ms}^{-1}$`, `$${c.v2 + 2}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$m_1 v_1 = m_2 v_2$',
            whyThisValue: `$v_2 = \\frac{${c.m1} \\times ${c.v1}}{${c.m2}} = ${c.v2}\\text{ ms}^{-1}$।`,
            steps: ['আদি ভরবেগ শূন্য হওয়ায় দুই খণ্ডের ভরবেগের মান সমান।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  28: [
    {
      id: 'new28-p1',
      label: 'ঊর্ধ্বগামী লিফটে প্রতিক্রিয়া বল',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([50, 60, 80, 100], rng);
        const a = pickOne([2.2, 3.2, 0.2], rng);
        const R = Math.round(m * (9.8 + a));
        return buildSmartMcq({
          signature: 'new28-p1',
          typeId: 28,
          formulaIndex: 0,
          formulaLabel: 'ঊর্ধ্বগামী লিফট',
          prompt: `$${m}\\text{ kg}$ ভরের ব্যক্তি $${a}\\text{ ms}^{-2}$ ত্বরণে উপরে ওঠা লিফটে দাঁড়িয়ে থাকলে ঊর্ধ্বমুখী প্রতিক্রিয়া বল কত?`,
          correct: `$${R}\\text{ N}$`,
          distractors: [`$${Math.round(m * (9.8 - a))}\\text{ N}$`, `$${Math.round(m * 9.8)}\\text{ N}$`, `$${R + 100}\\text{ N}$`],
          explanation: {
            formulaUsed: '$R = m(g + a)$',
            whyThisValue: `$R = ${m} \\times (9.8 + ${a}) = ${R}\\text{ N}$।`,
            steps: [`$g + a = ${(9.8 + a).toFixed(1)}\\text{ ms}^{-2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new28-p2',
      label: 'নিম্নগামী লিফটে অনুভূত বল',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([50, 60, 70, 100], rng);
        const a = pickOne([1.8, 2.8, 3.8], rng);
        const R = Math.round(m * (9.8 - a));
        return buildSmartMcq({
          signature: 'new28-p2',
          typeId: 28,
          formulaIndex: 0,
          formulaLabel: 'নিম্নগামী লিফট',
          prompt: `$${m}\\text{ kg}$ ভরের ব্যক্তি $${a}\\text{ ms}^{-2}$ ত্বরণে নিচে নামা লিফটে কত বল অনুভব করবেন?`,
          correct: `$${R}\\text{ N}$`,
          distractors: [`$${Math.round(m * (9.8 + a))}\\text{ N}$`, `$${Math.round(m * 9.8)}\\text{ N}$`, `$${R - 50}\\text{ N}$`],
          explanation: {
            formulaUsed: '$R = m(g - a)$',
            whyThisValue: `$R = ${m} \\times (9.8 - ${a}) = ${R}\\text{ N}$।`,
            steps: [`$g - a = ${(9.8 - a).toFixed(1)}\\text{ ms}^{-2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new28-p3',
      label: 'লিফটে সমবেগ ও মুক্ত পতন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: '$60\\text{ kg}$ ভরের ব্যক্তি লিফটে $5\\text{ ms}^{-1}$ সমবেগে উপরে উঠলে প্রতিক্রিয়া বল কত? ($g = 10\\text{ ms}^{-2}$)', ans: '$600\\text{ N}$', wrong: ['$900\\text{ N}$', '$300\\text{ N}$', '$0\\text{ N}$'], why: 'সমবেগে $a = 0$, তাই $R = mg = 600\\text{ N}$।' },
          { q: 'লিফটের দড়ি ছিঁড়ে মুক্তভাবে নিচে পড়লে ভেতরে দাঁড়ানো ব্যক্তির আপাত ওজন কত?', ans: '$0\\text{ N}$', wrong: ['$mg$', '$2mg$', '$\\frac{mg}{2}$'], why: 'মুক্ত পতনে $a = g$, তাই $R = m(g - g) = 0$।' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new28-p3',
          typeId: 28,
          formulaIndex: 0,
          formulaLabel: 'বিশেষ ক্ষেত্র',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$R = m(g \\pm a)$',
            whyThisValue: c.why,
            steps: ['সমবেগে $a = 0$, আর দড়ি ছিঁড়লে $a = g$ (নিচে)।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new28-p4',
      label: 'রকেটের ধাক্কা বল',
      generate: (stage, rng = Math.random) => {
        const rate = pickOne([4, 5, 8, 10], rng);
        const vr = pickOne([150, 200, 300], rng);
        const F = rate * vr;
        return buildSmartMcq({
          signature: 'new28-p4',
          typeId: 28,
          formulaIndex: 1,
          formulaLabel: 'রকেটের ধাক্কা',
          prompt: `একটি রকেট থেকে গ্যাস $${vr}\\text{ ms}^{-1}$ বেগে এবং $${rate}\\text{ kg s}^{-1}$ হারে নির্গত হলে রকেটের ওপর ধাক্কা কত?`,
          correct: `$${F}\\text{ N}$`,
          distractors: [`$${F / 2}\\text{ N}$`, `$${F * 2}\\text{ N}$`, `$${vr + rate}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F = v_r \\frac{dm}{dt}$',
            whyThisValue: `$F = ${vr} \\times ${rate} = ${F}\\text{ N}$।`,
            steps: ['ধাক্কা বের করতে রকেটের মোট ভর লাগে না।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new28-p5',
      label: 'ভরের ভগ্নাংশ থেকে রকেটের ত্বরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 50, vr: 2000, a: 30.2 },
          { k: 60, vr: 2400, a: 30.2 },
          { k: 100, vr: 2500, a: 15.2 },
          { k: 80, vr: 2400, a: 20.2 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new28-p5',
          typeId: 28,
          formulaIndex: 1,
          formulaLabel: 'রকেটের ত্বরণ',
          prompt: `একটি রকেট ১ম সেকেন্ডে ভরের $\\frac{1}{${c.k}}$ অংশ $${c.vr}\\text{ ms}^{-1}$ বেগে নির্গত করলে রকেটের ঊর্ধ্বমুখী ত্বরণ কত?`,
          correct: `$${c.a}\\text{ ms}^{-2}$`,
          distractors: [`$${(c.a + 9.8).toFixed(1)}\\text{ ms}^{-2}$`, `$${(c.a - 5).toFixed(1)}\\text{ ms}^{-2}$`, `$${(c.a + 5).toFixed(1)}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = \\frac{v_r}{k} - g$',
            whyThisValue: `$a = \\frac{${c.vr}}{${c.k}} - 9.8 = ${c.vr / c.k} - 9.8 = ${c.a}\\text{ ms}^{-2}$।`,
            steps: ['ধাক্কাজনিত ত্বরণ থেকে $9.8$ বিয়োগ করতে ভুলবে না!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new28-p6',
      label: 'উৎক্ষেপণের ন্যূনতম দহন হার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { M: 2000, vr: 200, r: 98 },
          { M: 4000, vr: 200, r: 196 },
          { M: 5000, vr: 500, r: 98 },
          { M: 6000, vr: 300, r: 196 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new28-p6',
          typeId: 28,
          formulaIndex: 1,
          formulaLabel: 'ন্যূনতম দহন হার',
          prompt: `$${c.M}\\text{ kg}$ ভরের রকেট থেকে গ্যাস $${c.vr}\\text{ ms}^{-1}$ বেগে বের হলে মাটি ছাড়তে ন্যূনতম গ্যাস দহন হার কত?`,
          correct: `$${c.r}\\text{ kg s}^{-1}$`,
          distractors: [`$${c.r * 2}\\text{ kg s}^{-1}$`, `$${c.r / 2}\\text{ kg s}^{-1}$`, `$${Math.round(c.M / c.vr)}\\text{ kg s}^{-1}$`],
          explanation: {
            formulaUsed: '$\\frac{dm}{dt} = \\frac{Mg}{v_r}$',
            whyThisValue: `$\\frac{dm}{dt} = \\frac{${c.M} \\times 9.8}{${c.vr}} = ${c.r}\\text{ kg s}^{-1}$।`,
            steps: [`$M/v_r = ${c.M / c.vr}$, একে $9.8$ দিয়ে গুণ করলে $${c.r}\\text{ kg s}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  29: [
    {
      id: 'new29-p1',
      label: 'অনুভূমিক ঘর্ষণ বল',
      generate: (stage, rng = Math.random) => {
        const m = pickOne([5, 10, 20], rng);
        const mu = pickOne([0.2, 0.4, 0.5], rng);
        const f = Number((mu * m * 9.8).toFixed(2));
        return buildSmartMcq({
          signature: 'new29-p1',
          typeId: 29,
          formulaIndex: 0,
          formulaLabel: 'ঘর্ষণ বল',
          prompt: `$${m}\\text{ kg}$ ভরের বস্তু অনুভূমিক তলে আছে ($\\mu = ${mu}$)। বস্তুটিকে সমবেগে টানতে কত বল লাগবে?`,
          correct: `$${f}\\text{ N}$`,
          distractors: [`$${Number((f * 2).toFixed(2))}\\text{ N}$`, `$${Number((f / 2).toFixed(2))}\\text{ N}$`, `$${Number((m * 9.8).toFixed(1))}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F = \\mu mg$',
            whyThisValue: `$F = ${mu} \\times ${m} \\times 9.8 = ${f}\\text{ N}$।`,
            steps: ['সমবেগে চলতে প্রযুক্ত বল ঘর্ষণ বলের সমান হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new29-p2',
      label: 'ঘর্ষণ কোণ থেকে $\\mu_s$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { deg: 30, ans: '$\\frac{1}{\\sqrt{3}}$', wrong: ['$\\sqrt{3}$', '$\\frac{1}{2}$', '$1$'] },
          { deg: 45, ans: '$1$', wrong: ['$\\frac{1}{\\sqrt{2}}$', '$\\sqrt{2}$', '$0.5$'] },
          { deg: 60, ans: '$\\sqrt{3}$', wrong: ['$\\frac{1}{\\sqrt{3}}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new29-p2',
          typeId: 29,
          formulaIndex: 0,
          formulaLabel: 'ঘর্ষণ কোণ',
          prompt: `একটি আনত তল ভূমির সাথে $${c.deg}^\\circ$ কোণ করলে বস্তু ঠিক গড়াতে শুরু করে। স্থিতি ঘর্ষণ গুণাঙ্ক কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\mu_s = \\tan\\theta$',
            whyThisValue: `$\\mu_s = \\tan ${c.deg}^\\circ = ${c.ans.replace(/\$/g, '')}$।`,
            steps: ['নিশ্চল কোণের ট্যানজেন্টই স্থিতি ঘর্ষণ গুণাঙ্ক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new29-p3',
      label: 'দুই ব্লকের সুতার টান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 2, m2: 4, F: 30, T: 10 },
          { m1: 3, m2: 7, F: 50, T: 15 },
          { m1: 1, m2: 3, F: 40, T: 10 },
          { m1: 2, m2: 3, F: 25, T: 10 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new29-p3',
          typeId: 29,
          formulaIndex: 1,
          formulaLabel: 'দড়ির টান',
          prompt: `মসৃণ তলে $${c.m1}\\text{ kg}$ ও $${c.m2}\\text{ kg}$ ব্লক দড়ি দিয়ে যুক্ত। $${c.m2}\\text{ kg}$ ব্লককে $${c.F}\\text{ N}$ বলে টানলে দড়ির টান কত?`,
          correct: `$${c.T}\\text{ N}$`,
          distractors: [`$${c.F - c.T}\\text{ N}$`, `$${c.F}\\text{ N}$`, `$${c.T * 2}\\text{ N}$`],
          explanation: {
            formulaUsed: '$T = \\frac{m_{\\text{পেছনের}}}{M_{\\text{মোট}}} F$',
            whyThisValue: `$T = \\frac{${c.m1}}{${c.m1 + c.m2}} \\times ${c.F} = ${c.T}\\text{ N}$।`,
            steps: [`ত্বরণ $a = ${c.F}/${c.m1 + c.m2} = ${c.F / (c.m1 + c.m2)}\\text{ ms}^{-2} \\implies T = ${c.m1}a = ${c.T}\\text{ N}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new29-p4',
      label: 'আনত পথে তোলার বল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 2, a: 3, F: 15.8 },
          { m: 4, a: 2, F: 27.6 },
          { m: 2, a: 5, F: 19.8 },
          { m: 6, a: 1, F: 35.4 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new29-p4',
          typeId: 29,
          formulaIndex: 1,
          formulaLabel: 'আনত তলে বল',
          prompt: `$30^\\circ$ মসৃণ আনত পথে $${c.m}\\text{ kg}$ বস্তুকে $${c.a}\\text{ ms}^{-2}$ ত্বরণে উঠাতে কত বল প্রয়োগ করতে হবে?`,
          correct: `$${c.F}\\text{ N}$`,
          distractors: [`$${Number((c.F - c.m * c.a).toFixed(1))}\\text{ N}$`, `$${Number((c.F + 4).toFixed(1))}\\text{ N}$`, `$${Number((c.m * c.a).toFixed(1))}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F = mg\\sin 30^\\circ + ma$',
            whyThisValue: `$F = ${c.m} \\times 4.9 + ${c.m * c.a} = ${c.F}\\text{ N}$।`,
            steps: ['$\\sin 30^\\circ = 0.5$, তাই $g\\sin 30^\\circ = 4.9\\text{ ms}^{-2}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new29-p5',
      label: 'কপিকলে ঝোলানো ভরের ত্বরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: 6, m2: 4, a: 2 },
          { m1: 7, m2: 3, a: 4 },
          { m1: 8, m2: 2, a: 6 },
          { m1: 3, m2: 2, a: 2 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new29-p5',
          typeId: 29,
          formulaIndex: 1,
          formulaLabel: 'কপিকলের ত্বরণ',
          prompt: `মসৃণ কপিকলের দুই প্রান্তে $${c.m1}\\text{ kg}$ ও $${c.m2}\\text{ kg}$ ভর ঝোলানো আছে। সিস্টেমের ত্বরণ কত? ($g = 10\\text{ ms}^{-2}$)`,
          correct: `$${c.a}\\text{ ms}^{-2}$`,
          distractors: [`$${c.a + 2}\\text{ ms}^{-2}$`, `$${c.a / 2}\\text{ ms}^{-2}$`, `$10\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = \\frac{m_1 - m_2}{m_1 + m_2}g$',
            whyThisValue: `$a = \\frac{${c.m1} - ${c.m2}}{${c.m1} + ${c.m2}} \\times 10 = ${c.a}\\text{ ms}^{-2}$।`,
            steps: [`নিট বল $(${c.m1}-${c.m2})g$ ভাগ মোট ভর $${c.m1 + c.m2}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new29-p6',
      label: 'সুতায় ঝুলিয়ে তোলার ত্বরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 2, T: 27.6, a: 4 },
          { m: 5, T: 69, a: 4 },
          { m: 4, T: 51.2, a: 3 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new29-p6',
          typeId: 29,
          formulaIndex: 1,
          formulaLabel: 'সুতার টান থেকে ত্বরণ',
          prompt: `$${c.m}\\text{ kg}$ বস্তুকে সুতায় ঝুলিয়ে উপরে তোলার সময় টান $${c.T}\\text{ N}$ হলে ত্বরণ কত?`,
          correct: `$${c.a}\\text{ ms}^{-2}$`,
          distractors: [`$${c.a + 2}\\text{ ms}^{-2}$`, `$${c.a - 1}\\text{ ms}^{-2}$`, `$${c.a * 2}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = \\frac{T}{m} - g$',
            whyThisValue: `$a = \\frac{${c.T}}{${c.m}} - 9.8 = ${c.a}\\text{ ms}^{-2}$।`,
            steps: [`$T/m = ${(c.T / c.m).toFixed(1)}$, তা থেকে $9.8$ বিয়োগ।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  30: [
    {
      id: 'new30-p1',
      label: 'ঘড়ির কাঁটার কৌণিক বেগ',
      generate: (stage, rng = Math.random) => {
        const items = [
          { hand: 'সেকেন্ডের কাঁটার', ans: '$\\frac{\\pi}{30}\\text{ rad s}^{-1}$', wrong: ['$\\frac{\\pi}{60}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{1800}\\text{ rad s}^{-1}$', '$30\\pi\\text{ rad s}^{-1}$'], T: '60\\text{ s}' },
          { hand: 'মিনিটের কাঁটার', ans: '$\\frac{\\pi}{1800}\\text{ rad s}^{-1}$', wrong: ['$\\frac{\\pi}{30}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{3600}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{21600}\\text{ rad s}^{-1}$'], T: '3600\\text{ s}' },
          { hand: 'ঘণ্টার কাঁটার', ans: '$\\frac{\\pi}{21600}\\text{ rad s}^{-1}$', wrong: ['$\\frac{\\pi}{1800}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{43200}\\text{ rad s}^{-1}$', '$\\frac{\\pi}{30}\\text{ rad s}^{-1}$'], T: '43200\\text{ s}' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new30-p1',
          typeId: 30,
          formulaIndex: 1,
          formulaLabel: 'ঘড়ির কাঁটা',
          prompt: `একটি ঘড়ির ${it.hand} কৌণিক বেগ কত?`,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: `$\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{${it.T}}$`,
            whyThisValue: `পর্যায়কাল $T = ${it.T}$ বসালে উত্তর ${it.ans}।`,
            steps: ['সেকেন্ড $\\pi/30$, মিনিট $\\pi/1800$, ঘণ্টা $\\pi/21600$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new30-p2',
      label: 'rpm থেকে কৌণিক বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { N: 60, ans: '$2\\pi\\text{ rad/s}$', wrong: ['$\\pi\\text{ rad/s}$', '$4\\pi\\text{ rad/s}$', '$60\\pi\\text{ rad/s}$'] },
          { N: 120, ans: '$4\\pi\\text{ rad/s}$', wrong: ['$2\\pi\\text{ rad/s}$', '$8\\pi\\text{ rad/s}$', '$\\pi\\text{ rad/s}$'] },
          { N: 30, ans: '$\\pi\\text{ rad/s}$', wrong: ['$2\\pi\\text{ rad/s}$', '$\\frac{\\pi}{2}\\text{ rad/s}$', '$30\\pi\\text{ rad/s}$'] },
          { N: 180, ans: '$6\\pi\\text{ rad/s}$', wrong: ['$3\\pi\\text{ rad/s}$', '$12\\pi\\text{ rad/s}$', '$2\\pi\\text{ rad/s}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new30-p2',
          typeId: 30,
          formulaIndex: 0,
          formulaLabel: 'কৌণিক বেগ',
          prompt: `একটি পাখা প্রতি মিনিটে $${c.N}$ বার ঘুরলে এর কৌণিক বেগ কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\omega = \\frac{2\\pi N}{60}$',
            whyThisValue: `$\\omega = \\frac{2\\pi \\times ${c.N}}{60} = ${c.ans.replace(/\$/g, '')}$।`,
            steps: ['rpm-কে $30$ দিয়ে ভাগ করে $\\pi$ গুণ করলেই $\\omega$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new30-p3',
      label: 'লব্ধি ত্বরণ ($a_c$ ও $a_t$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 12, v: 6, at: 4, a: 5 },
          { r: 16, v: 8, at: 3, a: 5 },
          { r: 6, v: 6, at: 8, a: 10 },
          { r: 10, v: 10, at: 0, a: 10 },
        ];
        const c = pickOne(cases, rng);
        const ac = (c.v * c.v) / c.r;
        return buildSmartMcq({
          signature: 'new30-p3',
          typeId: 30,
          formulaIndex: 1,
          formulaLabel: 'লব্ধি ত্বরণ',
          prompt: `$${c.r}\\text{ m}$ ব্যাসার্ধের বৃত্তপথে দ্রুতি $${c.v}\\text{ ms}^{-1}$ এবং তা $${c.at}\\text{ ms}^{-2}$ হারে বাড়ছে। লব্ধি ত্বরণ কত?`,
          correct: `$${c.a}\\text{ ms}^{-2}$`,
          distractors: [`$${ac + c.at}\\text{ ms}^{-2}$`, `$${Math.max(1, c.a - 2)}\\text{ ms}^{-2}$`, `$${c.a + 3}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a = \\sqrt{a_c^2 + a_t^2}$',
            whyThisValue: `$a_c = ${c.v}^2/${c.r} = ${ac}$, ফলে $a = \\sqrt{${ac}^2 + ${c.at}^2} = ${c.a}\\text{ ms}^{-2}$।`,
            steps: ['$a_c$ ও $a_t$ পরস্পর লম্ব।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new30-p4',
      label: 'পাখা বন্ধ হওয়ার আগে ঘূর্ণন',
      generate: (stage, rng = Math.random) => {
        const rpm = pickOne([1200, 2000, 3000, 4000], rng);
        const min = pickOne([2, 3, 4], rng);
        const n = (rpm / 2) * min;
        return buildSmartMcq({
          signature: 'new30-p4',
          typeId: 30,
          formulaIndex: 0,
          formulaLabel: 'থামার আগে ঘূর্ণন',
          prompt: `একটি পাখা মিনিটে $${rpm}$ বার ঘোরে। সুইচ বন্ধ করার $${min}$ মিনিট পর থামলে এর আগে কতবার ঘুরবে?`,
          correct: `$${n}$ বার`,
          distractors: [`$${n * 2}$ বার`, `$${n / 2}$ বার`, `$${rpm}$ বার`],
          explanation: {
            formulaUsed: '$n = \\frac{N_0}{2} \\times t$',
            whyThisValue: `গড় হার $${rpm / 2}\\text{ rpm} \\times ${min}\\text{ min} = ${n}$ বার।`,
            steps: ['সুষম কৌণিক মন্দনে গড় কম্পাঙ্ক আদি কম্পাঙ্কের অর্ধেক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new30-p5',
      label: 'চাকার ঘূর্ণন থেকে পরিধি',
      generate: (stage, rng = Math.random) => {
        const km = pickOne([4, 6, 10, 12], rng);
        const N = pickOne([1000, 2000], rng);
        const circ = (km * 1000) / N;
        return buildSmartMcq({
          signature: 'new30-p5',
          typeId: 30,
          formulaIndex: 0,
          formulaLabel: 'চাকার পরিধি',
          prompt: `একটি গাড়ির চাকা $${N}$ বার ঘুরে $${km}\\text{ km}$ পথ অতিক্রম করলে চাকার পরিধি কত?`,
          correct: `$${circ}\\text{ m}$`,
          distractors: [`$${circ * 2}\\text{ m}$`, `$${circ / 2}\\text{ m}$`, `$${circ + 3}\\text{ m}$`],
          explanation: {
            formulaUsed: '$\\text{পরিধি} = \\frac{S}{N}$',
            whyThisValue: `$\\text{পরিধি} = \\frac{${km * 1000}}{${N}} = ${circ}\\text{ m}$।`,
            steps: ['কিলোমিটারকে মিটারে ($\\times 1000$) নিয়ে ঘূর্ণন সংখ্যা দিয়ে ভাগ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new30-p6',
      label: 'ব্যাস থেকে প্রান্তের বেগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { D: 1, N: 60, ans: '$\\pi\\text{ ms}^{-1}$', wrong: ['$2\\pi\\text{ ms}^{-1}$', '$\\frac{\\pi}{2}\\text{ ms}^{-1}$', '$4\\pi\\text{ ms}^{-1}$'] },
          { D: 2, N: 30, ans: '$\\pi\\text{ ms}^{-1}$', wrong: ['$2\\pi\\text{ ms}^{-1}$', '$\\frac{\\pi}{2}\\text{ ms}^{-1}$', '$3\\pi\\text{ ms}^{-1}$'] },
          { D: 4, N: 60, ans: '$4\\pi\\text{ ms}^{-1}$', wrong: ['$8\\pi\\text{ ms}^{-1}$', '$2\\pi\\text{ ms}^{-1}$', '$\\pi\\text{ ms}^{-1}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new30-p6',
          typeId: 30,
          formulaIndex: 0,
          formulaLabel: 'ব্যাস ও রৈখিক বেগ',
          prompt: `$${c.D}\\text{ m}$ ব্যাসের একটি চাকা মিনিটে $${c.N}$ বার ঘুরলে প্রান্তের রৈখিক বেগ কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$v = \\omega r = \\frac{2\\pi N}{60} \\cdot \\frac{D}{2}$',
            whyThisValue: `ব্যাসার্ধ $r = ${c.D / 2}\\text{ m}$ এবং $\\omega = \\frac{${c.N}\\pi}{30}$ গুণ করলে উত্তর ${c.ans}।`,
            steps: ['ব্যাসকে অর্ধেক করে $r$ বসাতে ভুলবে না!'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  31: [
    {
      id: 'new31-p1',
      label: 'চক্রগতির ব্যাস থেকে $I$',
      generate: (stage, rng = Math.random) => {
        const M = pickOne([4, 5, 10, 20], rng);
        const D = pickOne([4, 6, 10], rng);
        const K = D / 2;
        const I = M * K * K;
        return buildSmartMcq({
          signature: 'new31-p1',
          typeId: 31,
          formulaIndex: 0,
          formulaLabel: 'চক্রগতির ব্যাস ফাঁদ',
          prompt: `$${M}\\text{ kg}$ ভরের চাকার চক্রগতির ব্যাস $${D}\\text{ m}$ হলে জড়তার ভ্রামক কত?`,
          correct: `$${I}\\text{ kg m}^2$`,
          distractors: [`$${M * D * D}\\text{ kg m}^2$`, `$${M * K}\\text{ kg m}^2$`, `$${I / 2}\\text{ kg m}^2$`],
          explanation: {
            formulaUsed: '$K = \\frac{D}{2},\\quad I = MK^2$',
            whyThisValue: `$K = ${K}\\text{ m}$, তাই $I = ${M} \\times ${K}^2 = ${I}\\text{ kg m}^2$।`,
            steps: ['ব্যাস দেওয়া থাকলে অর্ধেক করে $K$ নিতে হবে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new31-p2',
      label: 'সমঘনত্বের গোলকে $I \\propto R^5$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 2, ans: '$1 : 32$', wrong: ['$1 : 4$', '$1 : 8$', '$1 : 16$'] },
          { r: 3, ans: '$1 : 243$', wrong: ['$1 : 9$', '$1 : 27$', '$1 : 81$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new31-p2',
          typeId: 31,
          formulaIndex: 1,
          formulaLabel: 'সমঘনত্ব গোলক অনুপাত',
          prompt: `একই ঘনত্বের দুটি কঠিন গোলকের ব্যাসার্ধের অনুপাত $1 : ${c.r}$ হলে জড়তার ভ্রামকের অনুপাত কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$I = \\frac{2}{5}MR^2 \\propto R^5$',
            whyThisValue: `$I_1 : I_2 = 1^5 : ${c.r}^5 = ${c.ans.replace(/\$/g, '')}$।`,
            steps: ['সমঘনত্বে $M \\propto R^3$, তাই $I \\propto R^5$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new31-p3',
      label: 'আদর্শ আকৃতির $I$ ও $K$',
      generate: (stage, rng = Math.random) => {
        const items = [
          { shape: 'সুষম চাকতির কেন্দ্রগামী লম্ব অক্ষে জড়তার ভ্রামক', ans: '$\\frac{1}{2}MR^2$', wrong: ['$MR^2$', '$\\frac{2}{5}MR^2$', '$\\frac{1}{12}MR^2$'] },
          { shape: 'নিরেট গোলকের ব্যাসের সাপেক্ষে জড়তার ভ্রামক', ans: '$\\frac{2}{5}MR^2$', wrong: ['$\\frac{2}{3}MR^2$', '$\\frac{1}{2}MR^2$', '$MR^2$'] },
          { shape: 'নিরেট সিলিন্ডারের নিজ অক্ষে চক্রগতির ব্যাসার্ধ', ans: '$\\frac{R}{\\sqrt{2}}$', wrong: ['$R$', '$\\frac{R}{2}$', '$\\frac{R}{\\sqrt{3}}$'] },
          { shape: 'সরু দণ্ডের প্রান্তবিন্দুগামী লম্ব অক্ষে জড়তার ভ্রামক', ans: '$\\frac{1}{3}ML^2$', wrong: ['$\\frac{1}{12}ML^2$', '$\\frac{1}{2}ML^2$', '$ML^2$'] },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new31-p3',
          typeId: 31,
          formulaIndex: 1,
          formulaLabel: 'আদর্শ জড়তার ভ্রামক',
          prompt: `${it.shape} কত?`,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$I = MK^2$',
            whyThisValue: `প্রমাণ সূত্র অনুযায়ী উত্তর ${it.ans}।`,
            steps: ['রিং $MR^2$, চাকতি $\\frac{1}{2}MR^2$, নিরেট গোলক $\\frac{2}{5}MR^2$, দণ্ড প্রান্তে $\\frac{1}{3}ML^2$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new31-p4',
      label: 'সমান্তরাল অক্ষ উপপাদ্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { IG: 10, M: 4, h: 2, I: 26 },
          { IG: 12, M: 5, h: 2, I: 32 },
          { IG: 8, M: 3, h: 3, I: 35 },
          { IG: 15, M: 2, h: 5, I: 65 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new31-p4',
          typeId: 31,
          formulaIndex: 0,
          formulaLabel: 'সমান্তরাল অক্ষ',
          prompt: `$${c.M}\\text{ kg}$ বস্তুর ভরকেন্দ্রগামী অক্ষে জড়তার ভ্রামক $${c.IG}\\text{ kgm}^2$। এ থেকে $${c.h}\\text{ m}$ দূরের সমান্তরাল অক্ষে জড়তার ভ্রামক কত?`,
          correct: `$${c.I}\\text{ kgm}^2$`,
          distractors: [`$${c.IG + c.M * c.h}\\text{ kgm}^2$`, `$${c.I + 10}\\text{ kgm}^2$`, `$${c.M * c.h * c.h}\\text{ kgm}^2$`],
          explanation: {
            formulaUsed: '$I = I_G + Mh^2$',
            whyThisValue: `$I = ${c.IG} + ${c.M} \\times ${c.h}^2 = ${c.I}\\text{ kgm}^2$।`,
            steps: [`$Mh^2 = ${c.M * c.h * c.h}$, যোগ $${c.IG} = ${c.I}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new31-p5',
      label: 'একই $I$-তে ভর ও $K$ পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4], rng);
        return buildSmartMcq({
          signature: 'new31-p5',
          typeId: 31,
          formulaIndex: 0,
          formulaLabel: 'স্থির $I$ শর্ত',
          prompt: `চক্রগতির ব্যাসার্ধ $${n}$ গুণ হলে জড়তার ভ্রামক অপরিবর্তিত রাখতে ভর কত গুণ করতে হবে?`,
          correct: `$\\frac{1}{${n * n}}$ গুণ`,
          distractors: [`$\\frac{1}{${n}}$ গুণ`, `$${n}$ গুণ`, `$${n * n}$ গুণ`],
          explanation: {
            formulaUsed: '$I = MK^2 = \\text{ধ্রুবক} \\implies M \\propto \\frac{1}{K^2}$',
            whyThisValue: `$K$ $${n}$ গুণ হলে ভর $\\frac{1}{${n}^2} = \\frac{1}{${n * n}}$ গুণ করতে হবে।`,
            steps: ['ব্যাসার্ধের বর্গের ব্যস্তানুপাতিক।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new31-p6',
      label: 'নির্দিষ্ট ভরে ব্যাসার্ধ পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'নির্দিষ্ট ভরের চাকতির ব্যাসার্ধ অর্ধেক করলে জড়তার ভ্রামক কত গুণ হবে?', ans: '$\\frac{1}{4}$ গুণ', wrong: ['$\\frac{1}{2}$ গুণ', '$2$ গুণ', '$4$ গুণ'], why: 'নির্দিষ্ট ভরে $I \\propto R^2$, তাই $(1/2)^2 = 1/4$ গুণ।' },
          { q: 'ঘূর্ণন অক্ষের ওপর অবস্থিত তিনটি বিন্দু-ভরের জড়তার ভ্রামক কত?', ans: '$0$', wrong: ['$\\sum m_i$', '$\\sum m_i^2$', 'অসীম'], why: 'অক্ষ থেকে দূরত্ব $r = 0$, তাই $I = 0$।' },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new31-p6',
          typeId: 31,
          formulaIndex: 0,
          formulaLabel: 'ধারণাগত ফাঁদ',
          prompt: c.q,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$I = \\sum m_i r_i^2$',
            whyThisValue: c.why,
            steps: ['ভর ধ্রুবক থাকলে $I \\propto R^2$ এবং অক্ষের ওপর কণার $r = 0$।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  32: [
    {
      id: 'new32-p1',
      label: 'টর্ক ও কৌণিক ত্বরণ ($\\tau = I\\alpha$)',
      generate: (stage, rng = Math.random) => {
        const I = pickOne([4, 5, 8, 10], rng);
        const alpha = pickOne([3, 5, 6, 10], rng);
        const tau = I * alpha;
        return buildSmartMcq({
          signature: 'new32-p1',
          typeId: 32,
          formulaIndex: 1,
          formulaLabel: 'টর্ক নির্ণয়',
          prompt: `$${I}\\text{ kgm}^2$ জড়তার ভ্রামকের চাকায় $${alpha}\\text{ rad s}^{-2}$ কৌণিক ত্বরণ সৃষ্টি করতে কত টর্ক লাগবে?`,
          correct: `$${tau}\\text{ Nm}$`,
          distractors: [`$${tau / 2}\\text{ Nm}$`, `$${tau * 2}\\text{ Nm}$`, `$${I + alpha}\\text{ Nm}$`],
          explanation: {
            formulaUsed: '$\\tau = I\\alpha$',
            whyThisValue: `$\\tau = ${I} \\times ${alpha} = ${tau}\\text{ Nm}$।`,
            steps: ['সরাসরি $I$ ও $\\alpha$ গুণ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new32-p2',
      label: 'ঘূর্ণন গতিশক্তি থেকে $\\omega$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 2, r: 2, Ek: 25, ans: '$\\frac{5}{2}\\text{ rad/s}$', wrong: ['$5\\text{ rad/s}$', '$\\frac{2}{5}\\text{ rad/s}$', '$25\\text{ rad/s}$'] },
          { m: 2, r: 1, Ek: 16, ans: '$4\\text{ rad/s}$', wrong: ['$2\\text{ rad/s}$', '$8\\text{ rad/s}$', '$16\\text{ rad/s}$'] },
          { m: 4, r: 1, Ek: 50, ans: '$5\\text{ rad/s}$', wrong: ['$10\\text{ rad/s}$', '$\\frac{5}{2}\\text{ rad/s}$', '$25\\text{ rad/s}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new32-p2',
          typeId: 32,
          formulaIndex: 0,
          formulaLabel: 'ঘূর্ণন গতিশক্তি',
          prompt: `$${c.m}\\text{ kg}$ ভরের বস্তু অক্ষ হতে $${c.r}\\text{ m}$ দূরত্বে $${c.Ek}\\text{ J}$ গতিশক্তিতে ঘুরলে কৌণিক বেগ কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\omega = \\sqrt{\\frac{2E_k}{mr^2}}$',
            whyThisValue: `$I = ${c.m * c.r * c.r}\\text{ kgm}^2$, ফলে $\\omega = \\sqrt{${2 * c.Ek}/${c.m * c.r * c.r}} = ${c.ans.replace(/\$/g, '')}$।`,
            steps: ['আগে $I = mr^2$, তারপর $\\frac{1}{2}I\\omega^2 = E_k$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new32-p3',
      label: '$L = \\sqrt{2IE_k}$ অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { I1: 2, I2: 1, E1: 2, E2: 1, ans: '$2 : 1$', wrong: ['$1 : 2$', '$\\sqrt{2} : 1$', '$4 : 1$'] },
          { I1: 4, I2: 1, E1: 1, E2: 1, ans: '$2 : 1$', wrong: ['$4 : 1$', '$1 : 2$', '$1 : 4$'] },
          { I1: 9, I2: 1, E1: 1, E2: 1, ans: '$3 : 1$', wrong: ['$9 : 1$', '$1 : 3$', '$3 : 2$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new32-p3',
          typeId: 32,
          formulaIndex: 0,
          formulaLabel: 'কৌণিক ভরবেগ অনুপাত',
          prompt: `দুটি বস্তুর জড়তার ভ্রামকের অনুপাত $${c.I1}:${c.I2}$ এবং ঘূর্ণন গতিশক্তির অনুপাত $${c.E1}:${c.E2}$ হলে কৌণিক ভরবেগের অনুপাত কত?`,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\frac{L_1}{L_2} = \\sqrt{\\frac{I_1 E_1}{I_2 E_2}}$',
            whyThisValue: `$\\sqrt{\\frac{${c.I1}\\times${c.E1}}{${c.I2}\\times${c.E2}}} = ${c.ans.replace(/\$/g, '')}$।`,
            steps: ['$L = \\sqrt{2IE_k}$ থেকে সরাসরি বর্গমূল।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new32-p4',
      label: 'বৃত্তগতিতে কৌণিক ভরবেগ $L = mr^2\\omega$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 2, r: 0.5, w: 4, L: 2 },
          { m: 4, r: 0.5, w: 3, L: 3 },
          { m: 5, r: 0.2, w: 5, L: 1 },
          { m: 4, r: 0.2, w: 2, L: 0.32 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new32-p4',
          typeId: 32,
          formulaIndex: 0,
          formulaLabel: 'কৌণিক ভরবেগ',
          prompt: `$${c.m}\\text{ kg}$ বস্তুকে $${c.r}\\text{ m}$ সুতায় বেঁধে $${c.w}\\text{ rad s}^{-1}$ কৌণিক বেগে ঘোরালে কৌণিক ভরবেগ কত?`,
          correct: `$${c.L}\\text{ kgm}^2\\text{s}^{-1}$`,
          distractors: [`$${Number((c.L * 2).toFixed(2))}\\text{ kgm}^2\\text{s}^{-1}$`, `$${Number((c.L / 2).toFixed(2))}\\text{ kgm}^2\\text{s}^{-1}$`, `$${Number((c.m * c.r * c.w).toFixed(2))}\\text{ kgm}^2\\text{s}^{-1}$`],
          explanation: {
            formulaUsed: '$L = mr^2\\omega$',
            whyThisValue: `$L = ${c.m} \\times (${c.r})^2 \\times ${c.w} = ${c.L}\\text{ kgm}^2\\text{s}^{-1}$।`,
            steps: ['ব্যাসার্ধের বর্গ ($r^2$) করতে ভুলবে না!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new32-p5',
      label: 'টর্ক ও $L$-এর মাত্রা-একক',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'টর্কের মাত্রা সমীকরণ কোনটি?', ans: '$[ML^2T^{-2}]$', wrong: ['$[ML^2T^{-1}]$', '$[MLT^{-2}]$', '$[MLT^{-1}]$'], why: 'টর্ক $=$ বল $\\times$ দূরত্ব, তাই $[ML^2T^{-2}]$।' },
          { q: 'কৌণিক ভরবেগের মাত্রা সমীকরণ কোনটি?', ans: '$[ML^2T^{-1}]$', wrong: ['$[ML^2T^{-2}]$', '$[MLT^{-1}]$', '$[MLT^{-2}]$'], why: '$L = I\\omega \\implies [ML^2T^{-1}]$ (প্ল্যাঙ্ক ধ্রুবকের মতো)।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new32-p5',
          typeId: 32,
          formulaIndex: 1,
          formulaLabel: 'মাত্রা যাচাই',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$[\\tau] = [ML^2T^{-2}],\\quad [L] = [ML^2T^{-1}]$',
            whyThisValue: it.why,
            steps: ['টর্কে $T^{-2}$, কৌণিক ভরবেগে $T^{-1}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new32-p6',
      label: 'টর্ক থেকে রৈখিক মন্দন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { M: 10, R: 5, tau: 250, a: 5 },
          { M: 4, R: 2, tau: 32, a: 4 },
          { M: 5, R: 2, tau: 40, a: 4 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new32-p6',
          typeId: 32,
          formulaIndex: 1,
          formulaLabel: 'টর্ক থেকে রৈখিক মন্দন',
          prompt: `$${c.M}\\text{ kg}$ ভর ও $${c.R}\\text{ m}$ ব্যাসার্ধের রিং আকৃতির চাকায় $${c.tau}\\text{ Nm}$ বাধাদানকারী টর্ক দিলে রৈখিক মন্দন কত?`,
          correct: `$${c.a}\\text{ ms}^{-2}$`,
          distractors: [`$${c.a / c.R}\\text{ ms}^{-2}$`, `$${c.a * 2}\\text{ ms}^{-2}$`, `$${c.a + 3}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$\\alpha = \\frac{\\tau}{MR^2},\\quad a = \\alpha R = \\frac{\\tau}{MR}$',
            whyThisValue: `শর্টকাট $a = \\frac{\\tau}{MR} = \\frac{${c.tau}}{${c.M}\\times${c.R}} = ${c.a}\\text{ ms}^{-2}$।`,
            steps: ['রিং-এ $I = MR^2$ হওয়ায় $a = \\frac{\\tau}{MR}$!'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  33: [
    {
      id: 'new33-p1',
      label: 'কেন্দ্রমুখী ত্বরণ থেকে ব্যাসার্ধ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { kmh: 72, ac: 1, r: 400 },
          { kmh: 36, ac: 2, r: 50 },
          { kmh: 72, ac: 4, r: 100 },
          { kmh: 54, ac: 5, r: 45 },
        ];
        const c = pickOne(cases, rng);
        const v = c.kmh / 3.6;
        return buildSmartMcq({
          signature: 'new33-p1',
          typeId: 33,
          formulaIndex: 0,
          formulaLabel: 'বৃত্তপথের ব্যাসার্ধ',
          prompt: `বৃত্তাকার পথে $${c.kmh}\\text{ km/h}$ সমদ্রুতিতে চলমান গাড়ির কেন্দ্রমুখী ত্বরণ $${c.ac}\\text{ ms}^{-2}$ হলে ব্যাসার্ধ কত?`,
          correct: `$${c.r}\\text{ m}$`,
          distractors: [`$${c.r / 2}\\text{ m}$`, `$${c.r * 2}\\text{ m}$`, `$${v}\\text{ m}$`],
          explanation: {
            formulaUsed: '$r = \\frac{v^2}{a_c}$',
            whyThisValue: `$v = ${v}\\text{ ms}^{-1}$, ফলে $r = \\frac{${v}^2}{${c.ac}} = ${c.r}\\text{ m}$।`,
            steps: [`$${c.kmh}\\text{ km/h} = ${v}\\text{ ms}^{-1}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new33-p2',
      label: 'কেন্দ্রমুখী ত্বরণ $a_c = v^2/r$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 0.4, v: 20, ac: 1000 },
          { r: 0.5, v: 10, ac: 200 },
          { r: 25, v: 20, ac: 16 },
          { r: 10, v: 30, ac: 90 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new33-p2',
          typeId: 33,
          formulaIndex: 0,
          formulaLabel: 'কেন্দ্রমুখী ত্বরণ',
          prompt: `$${c.r}\\text{ m}$ ব্যাসার্ধের বৃত্তাকার পথে $${c.v}\\text{ ms}^{-1}$ সমদ্রুতিতে ঘূর্ণায়মান বস্তুর কেন্দ্রমুখী ত্বরণ কত?`,
          correct: `$${c.ac}\\text{ ms}^{-2}$`,
          distractors: [`$${c.ac / 2}\\text{ ms}^{-2}$`, `$${c.ac * 2}\\text{ ms}^{-2}$`, `$${c.v / c.r}\\text{ ms}^{-2}$`],
          explanation: {
            formulaUsed: '$a_c = \\frac{v^2}{r}$',
            whyThisValue: `$a_c = \\frac{${c.v}^2}{${c.r}} = ${c.ac}\\text{ ms}^{-2}$।`,
            steps: [`$v^2 = ${c.v * c.v}$ ভাগ $${c.r} = ${c.ac}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new33-p3',
      label: 'কেন্দ্রমুখী বল $F_c = mv^2/r$',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m: 0.1, r: 0.4, v: 20, Fc: 100 },
          { m: 2, r: 4, v: 10, Fc: 50 },
          { m: 0.5, r: 2, v: 12, Fc: 36 },
          { m: 4, r: 5, v: 10, Fc: 80 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new33-p3',
          typeId: 33,
          formulaIndex: 0,
          formulaLabel: 'কেন্দ্রমুখী বল',
          prompt: `$${c.m}\\text{ kg}$ ভরের বস্তু $${c.r}\\text{ m}$ ব্যাসার্ধের বৃত্তপথে $${c.v}\\text{ ms}^{-1}$ দ্রুতিতে ঘুরলে কেন্দ্রমুখী বল কত?`,
          correct: `$${c.Fc}\\text{ N}$`,
          distractors: [`$${c.Fc / 2}\\text{ N}$`, `$${c.Fc * 2}\\text{ N}$`, `$${c.Fc + 20}\\text{ N}$`],
          explanation: {
            formulaUsed: '$F_c = \\frac{mv^2}{r}$',
            whyThisValue: `$F_c = \\frac{${c.m} \\times ${c.v}^2}{${c.r}} = ${c.Fc}\\text{ N}$।`,
            steps: [`$a_c = ${(c.v * c.v) / c.r}\\text{ ms}^{-2}$, গুণ $${c.m}\\text{ kg} = ${c.Fc}\\text{ N}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new33-p4',
      label: '$45^\\circ$ ব্যাংকিং শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 9.8, v: 9.8 },
          { r: 40, v: 20, g: 10 },
          { r: 10, v: 10, g: 10 },
          { r: 90, v: 30, g: 10 },
        ];
        const c = pickOne(cases, rng);
        const gNote = c.g ? ' ($g = 10\\text{ ms}^{-2}$)' : ' ($g = 9.8\\text{ ms}^{-2}$)';
        return buildSmartMcq({
          signature: 'new33-p4',
          typeId: 33,
          formulaIndex: 1,
          formulaLabel: '৪৫° নতি কোণ',
          prompt: `$${c.r}\\text{ m}$ ব্যাসার্ধের বাঁকে উলম্বের সাথে $45^\\circ$ কোণে হেলতে সাইকেল আরোহীর বেগ কত?${gNote}`,
          correct: `$${c.v}\\text{ ms}^{-1}$`,
          distractors: [`$${c.v * 2}\\text{ ms}^{-1}$`, `$${Number((c.v / 2).toFixed(1))}\\text{ ms}^{-1}$`, `$${c.v + 5}\\text{ ms}^{-1}$`],
          explanation: {
            formulaUsed: '$v = \\sqrt{rg\\tan 45^\\circ} = \\sqrt{rg}$',
            whyThisValue: `$\\tan 45^\\circ = 1$ হওয়ায় $v = \\sqrt{${c.r} \\times ${c.g ?? 9.8}} = ${c.v}\\text{ ms}^{-1}$।`,
            steps: ['৪৫° কোণে সরাসরি $v = \\sqrt{rg}$!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new33-p5',
      label: 'সমতল বাঁকে ন্যূনতম ব্যাসার্ধ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { v: 10, mu: 0.5, r: 20 },
          { v: 20, mu: 0.4, r: 100 },
          { v: 15, mu: 0.5, r: 45 },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'new33-p5',
          typeId: 33,
          formulaIndex: 1,
          formulaLabel: 'নিরাপদ বাঁক (ঘর্ষণ)',
          prompt: `সমতল বক্রপথে স্থিতি ঘর্ষণ গুণাঙ্ক $${c.mu}$। $${c.v}\\text{ ms}^{-1}$ বেগে নিরাপদে ঘুরতে ন্যূনতম ব্যাসার্ধ কত? ($g = 10\\text{ ms}^{-2}$)`,
          correct: `$${c.r}\\text{ m}$`,
          distractors: [`$${c.r / 2}\\text{ m}$`, `$${c.r * 2}\\text{ m}$`, `$${c.v}\\text{ m}$`],
          explanation: {
            formulaUsed: '$r_{\\min} = \\frac{v^2}{\\mu_s g}$',
            whyThisValue: `$r_{\\min} = \\frac{${c.v}^2}{${c.mu} \\times 10} = ${c.r}\\text{ m}$।`,
            steps: ['$\\frac{mv^2}{r} \\le \\mu_s mg \\implies r \\ge \\frac{v^2}{\\mu_s g}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'new33-p6',
      label: 'ব্যাংকিং ধারণাগত প্রশ্ন',
      generate: (stage, rng = Math.random) => {
        const items = [
          { q: 'রাস্তার বাঁকে সাইকেল আরোহীর নতি কোণ কিসের ওপর নির্ভর করে না?', ans: 'আরোহীর ভর', wrong: ['আরোহীর বেগ', 'বাঁকের ব্যাসার্ধ', 'অভিকর্ষজ ত্বরণ'], why: '$\\tan\\theta = \\frac{v^2}{rg}$ সূত্রে ভর $m$ অনুপস্থিত!' },
          { q: 'সমদ্রুতিতে বৃত্তাকার পথে ঘূর্ণায়মান বস্তুর কোন রাশিটি ধ্রুব থাকে?', ans: 'গতিশক্তি', wrong: ['বেগ', 'কেন্দ্রমুখী ত্বরণ', 'রৈখিক ভরবেগ'], why: 'বেগ, ত্বরণ ও ভরবেগের দিক বদলায়; স্কেলার গতিশক্তি ধ্রুবক।' },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: 'new33-p6',
          typeId: 33,
          formulaIndex: 1,
          formulaLabel: 'ধারণাগত যাচাই',
          prompt: it.q,
          correct: it.ans,
          distractors: it.wrong,
          explanation: {
            formulaUsed: '$\\tan\\theta = \\frac{v^2}{rg},\\quad E_k = \\frac{1}{2}mv^2$',
            whyThisValue: it.why,
            steps: ['ভরের ওপর ব্যাংকিং কোণ অনির্ভরশীল — ভার্সিটির অত্যন্ত জনপ্রিয় প্রশ্ন।'],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
