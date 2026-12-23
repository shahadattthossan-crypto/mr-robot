import type { StaticMcqSpec } from './helpers';

/**
 * Physics 2nd Paper — Chapter 1: তাপগতিবিদ্যা (Thermodynamics)
 * Verified Varsity 'A' Unit Real Past MCQs — Part A (Types 80–83)
 * ZERO Agri tags/questions.
 */

// =============================================================================
// TYPE 80: তাপমাত্রার স্কেল, ত্রুটিপূর্ণ ও রোধ থার্মোমিটার এবং ত্রৈধবিন্দু (20 MCQs)
// =============================================================================
export const T80_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 1,
    formulaLabel: 'ত্রুটিপূর্ণ থার্মোমিটার',
    sourceTag: 'KhU A 24-25',
    prompt: 'একটি ত্রুটিপূর্ণ থার্মোমিটার সাধারণ বায়ু চাপে গলিত বরফে $4^\\circ\\text{C}$ এবং শুষ্ক বাষ্পে $98^\\circ\\text{C}$ পাঠ দেয়। থার্মোমিটারটি $51^\\circ\\text{C}$ পাঠ দিলে এর প্রকৃত পাঠ কত $^\\circ\\text{C}$?',
    options: ['$50$', '$55$', '$5.0$', '$0.5$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{C}{100} = \\frac{X - L}{U - L}$',
      whyThisValue: 'লব $47$ ও হর $94$-এর অনুপাত ঠিক $\\frac{1}{2}$ হওয়ায় $C = 50^\\circ\\text{C}$।',
      steps: [
        '$\\frac{C}{100} = \\frac{51 - 4}{98 - 4} = \\frac{47}{94} = \\frac{1}{2}$',
        '$C = 100 \\times \\frac{1}{2} = 50^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: 'সেলসিয়াস-ফারেনহাইট সমান পাঠ',
    sourceTag: 'BUP FST 24-25, DU A 17-18',
    prompt: 'কোন তাপমাত্রা সেন্টিগ্রেড স্কেল ও ফারেনহাইট স্কেলে সমান?',
    options: ['$-40^\\circ$', '$40^\\circ$', '$0^\\circ$', '$100^\\circ$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{C}{5} = \\frac{F - 32}{9}$',
      whyThisValue: '$C = F = x$ বসালে $4x = -160 \\Rightarrow x = -40^\\circ$।',
      steps: [
        '$\\frac{x}{5} = \\frac{x - 32}{9} \\Rightarrow 9x = 5x - 160$',
        '$4x = -160 \\Rightarrow x = -40^\\circ$',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 0,
    formulaLabel: 'ফারেনহাইট-সেলসিয়াস ব্যবধান শর্ত',
    sourceTag: 'GST A 24-25',
    prompt: 'কোন তাপমাত্রায় ফারেনহাইট স্কেলের মান সেলসিয়াস স্কেলের মান থেকে $10^\\circ$ বেশি হবে?',
    options: ['$-27.5^\\circ\\text{C}$', '$-27.5^\\circ\\text{F}$', '$27.5^\\circ\\text{C}$', '$27.5^\\circ\\text{F}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{C}{5} = \\frac{F - 32}{9}$',
      whyThisValue: '$F = C + 10$ বসিয়ে সমাধান করলে $C = -27.5^\\circ\\text{C}$ পাওয়া যায়।',
      steps: [
        '$\\frac{x}{5} = \\frac{x + 10 - 32}{9} = \\frac{x - 22}{9}$',
        '$9x = 5x - 110 \\Rightarrow 4x = -110 \\Rightarrow x = -27.5^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 1,
    formulaLabel: 'রোধ থার্মোমিটার',
    sourceTag: 'JU A 24-25',
    prompt: 'বরফ ও স্টিম বিন্দুতে একটি রোধ থার্মোমিটারের রোধ যথাক্রমে $2.5\\,\\Omega$ এবং $3\\,\\Omega$। যে তাপমাত্রায় রোধ $10\\,\\Omega$ পাওয়া যায় তার মান হবে—',
    options: ['$25^\\circ\\text{C}$', '$100^\\circ\\text{C}$', '$1500^\\circ\\text{C}$', '$3000^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{\\theta}{100} = \\frac{R_\\theta - R_0}{R_{100} - R_0}$',
      whyThisValue: 'রোধের অনুপাত $\\frac{7.5}{0.5} = 15$, তাই $\\theta = 1500^\\circ\\text{C}$।',
      steps: [
        '$\\frac{\\theta}{100} = \\frac{10 - 2.5}{3 - 2.5} = \\frac{7.5}{0.5} = 15$',
        '$\\theta = 15 \\times 100 = 1500^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 0,
    formulaLabel: 'ফারেনহাইট-কেলভিন সমান পাঠ',
    sourceTag: 'GST A 23-24',
    prompt: 'কোন তাপমাত্রায় কেলভিন ও ফারেনহাইট স্কেলে একই পাঠ পাওয়া যায়?',
    options: ['$574.25\\text{ K}$', '$754.25\\text{ K}$', '$457.25\\text{ K}$', '$575.54\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{F - 32}{9} = \\frac{K - 273}{5}$',
      whyThisValue: '$F = K = x$ বসালে $4x = 2297 \\Rightarrow x = 574.25$।',
      steps: [
        '$5(x - 32) = 9(x - 273) \\Rightarrow 5x - 160 = 9x - 2457$',
        '$4x = 2297 \\Rightarrow x = 574.25\\text{ K}$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 2,
    formulaLabel: 'উচ্চ তাপমাত্রা পরিমাপক যন্ত্র',
    sourceTag: 'FET 23-24',
    prompt: '$1000^\\circ\\text{C}$ তাপমাত্রার অধিক তাপমাত্রা পরিমাপক যন্ত্রের নাম কী?',
    options: ['ক্যালরিমিটার', 'পারদ থার্মোমিটার', 'পাইরোমিটার', 'অ্যালকোহল থার্মোমিটার'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'উচ্চ তাপমাত্রা ($>1000^\\circ\\text{C}$) $\\to$ পাইরোমিটার',
      whyThisValue: 'পাইরোমিটার বিকিরণের সাহায্যে $1000^\\circ\\text{C}$-এর বেশি তাপমাত্রা মাপে।',
      steps: [
        'পারদ $357^\\circ\\text{C}$-এ ফুটে যায়, তাই অতি উচ্চ তাপমাত্রায় কাজ করে না।',
        'বিকিরণভিত্তিক পাইরোমিটার $1000^\\circ\\text{C}$-এর অধিক তাপমাত্রা মাপে।',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 1,
    formulaLabel: 'ত্রুটিপূর্ণ থার্মোমিটার (প্রকৃত মান)',
    sourceTag: 'BUP FST 17-18',
    prompt: 'একটি ত্রুটিপূর্ণ থার্মোমিটার প্রমাণ চাপে গলিত বরফে $2^\\circ\\text{C}$ এবং শুষ্ক বাষ্পে $98^\\circ\\text{C}$ পাঠ দেয়। থার্মোমিটারটি $30^\\circ\\text{C}$ পাঠ দিলে প্রকৃত তাপমাত্রা কত?',
    options: ['$8.17^\\circ\\text{C}$', '$29.16^\\circ\\text{C}$', '$18.16^\\circ\\text{C}$', '$0^\\circ\\text{C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{C}{100} = \\frac{X - L}{U - L}$',
      whyThisValue: '$\\frac{30-2}{98-2} = \\frac{28}{96} = \\frac{7}{24}$, তাই $C = \\frac{700}{24} \\approx 29.16^\\circ\\text{C}$।',
      steps: [
        '$\\frac{C}{100} = \\frac{30 - 2}{98 - 2} = \\frac{28}{96} = \\frac{7}{24}$',
        '$C = \\frac{700}{24} = 29.17^\\circ\\text{C} \\approx 29.16^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'তাপমাত্রার পার্থক্য রূপান্তর',
    sourceTag: 'CU A 16-17',
    prompt: 'তাপমাত্রা সেলসিয়াস স্কেলে $5^\\circ$ পরিবর্তন হলে ফারেনহাইট স্কেলে পরিবর্তন হবে—',
    options: ['$41^\\circ$', '$5^\\circ$', '$37^\\circ$', '$9^\\circ$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{\\Delta C}{5} = \\frac{\\Delta F}{9}$',
      whyThisValue: 'তাপমাত্রার পার্থক্যে $32$ যোগ হয় না—সরাসরি $\\Delta F = 1.8\\Delta C = 9^\\circ$।',
      steps: [
        '$\\Delta F = \\frac{9}{5} \\times \\Delta C = \\frac{9}{5} \\times 5 = 9^\\circ$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'পানির হিমাঙ্ক (ফারেনহাইট)',
    sourceTag: 'CU A 15-16',
    prompt: 'ফারেনহাইট স্কেলে পানির হিমাঙ্ক কত?',
    options: ['$0^\\circ\\text{F}$', '$32^\\circ\\text{F}$', '$212^\\circ\\text{F}$', '$100^\\circ\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'হিমাঙ্ক $= 0^\\circ\\text{C} = 32^\\circ\\text{F} = 273\\text{ K}$',
      whyThisValue: 'ফারেনহাইট স্কেলে নিম্ন স্থির বিন্দু (হিমাঙ্ক) $32^\\circ\\text{F}$ এবং ঊর্ধ্ব স্থির বিন্দু $212^\\circ\\text{F}$।',
      steps: [
        'সেলসিয়াসে $0^\\circ\\text{C} \\Rightarrow F = 1.8(0) + 32 = 32^\\circ\\text{F}$।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 2,
    formulaLabel: 'নিউটনের শীতলীকরণ',
    sourceTag: 'CU A 15-16',
    prompt: 'একটি কক্ষে গরম পানি $80^\\circ\\text{C}$ থেকে $75^\\circ\\text{C}$-এ শীতল হতে $T_1$, $75^\\circ\\text{C}$ থেকে $70^\\circ\\text{C}$-এ $T_2$ এবং $70^\\circ\\text{C}$ থেকে $65^\\circ\\text{C}$-এ $T_3$ সেকেন্ড লাগলে কোনটি সঠিক?',
    options: ['$T_1 < T_2 < T_3$', '$T_1 > T_2 > T_3$', '$T_1 > T_3$', '$T_1 = T_3$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{dT}{dt} \\propto (T - T_{\\text{room}})$',
      whyThisValue: 'কক্ষের সাথে তাপমাত্রা পার্থক্য যত কমে, শীতলীকরণ তত ধীর হয়—তাই সময় ক্রমে বাড়ে ($T_1 < T_2 < T_3$)।',
      steps: [
        'প্রথম ধাপে পার্থক্য সবচেয়ে বেশি $\\Rightarrow$ সবচেয়ে দ্রুত ঠান্ডা ($T_1$ ক্ষুদ্রতম)।',
        'শেষ ধাপে পার্থক্য সবচেয়ে কম $\\Rightarrow$ সবচেয়ে বেশি সময় ($T_3$ বৃহত্তম)।',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: 'রোধ থার্মোমিটার (চুল্লি)',
    sourceTag: 'RU C 19-20',
    prompt: 'একটি রোধ থার্মোমিটারের রোধ $0^\\circ\\text{C}$-এ $8\\,\\Omega$ এবং $100^\\circ\\text{C}$-এ $20\\,\\Omega$। চুল্লিতে এর রোধ $32\\,\\Omega$ হলে চুল্লির তাপমাত্রা কত?',
    options: ['$150^\\circ\\text{C}$', '$200^\\circ\\text{C}$', '$250^\\circ\\text{C}$', '$300^\\circ\\text{C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{\\theta}{100} = \\frac{R - R_0}{R_{100} - R_0}$',
      whyThisValue: '$\\frac{32-8}{20-8} = \\frac{24}{12} = 2$, তাই $\\theta = 200^\\circ\\text{C}$।',
      steps: [
        '$\\frac{\\theta}{100} = \\frac{32 - 8}{20 - 8} = \\frac{24}{12} = 2$',
        '$\\theta = 2 \\times 100 = 200^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'তিনগুণ শর্ত ($F = 3C$)',
    sourceTag: 'DU A 14-15',
    prompt: 'ফারেনহাইট স্কেলের কোন তাপমাত্রা সেন্টিগ্রেড স্কেলের পাঠের তিনগুণ হবে?',
    options: ['$20$', '$40$', '$60$', '$80$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\frac{C}{5} = \\frac{F - 32}{9}$',
      whyThisValue: '$F = 3C \\Rightarrow C = F/3$ বসিয়ে সমাধান করলে $F = 80^\\circ\\text{F}$ হয়।',
      steps: [
        '$\\frac{F/3}{5} = \\frac{F - 32}{9} \\Rightarrow \\frac{F}{5} = \\frac{F - 32}{3}$',
        '$3F = 5F - 160 \\Rightarrow 2F = 160 \\Rightarrow F = 80$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 1,
    formulaLabel: 'ত্রুটিপূর্ণ থার্মোমিটার $\\to$ কেলভিন',
    sourceTag: 'RU C 15-16',
    prompt: 'একটি ত্রুটিপূর্ণ থার্মোমিটার গলিত বরফে $2^\\circ\\text{C}$ ও শুষ্ক বাষ্পে $96^\\circ\\text{C}$ পাঠ দেয়। এটি $49^\\circ\\text{C}$ পাঠ দিলে কেলভিন স্কেলে তাপমাত্রা কত?',
    options: ['$323\\text{ K}$', '$273\\text{ K}$', '$223\\text{ K}$', '$332\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{C}{100} = \\frac{X - L}{U - L}$ এবং $K = C + 273$',
      whyThisValue: '$\\frac{49-2}{96-2} = \\frac{47}{94} = \\frac{1}{2} \\Rightarrow C = 50^\\circ\\text{C} = 323\\text{ K}$।',
      steps: [
        '$\\frac{C}{100} = \\frac{49 - 2}{96 - 2} = \\frac{47}{94} = \\frac{1}{2} \\Rightarrow C = 50^\\circ\\text{C}$',
        '$K = 50 + 273 = 323\\text{ K}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 2,
    formulaLabel: 'পানির ত্রৈধবিন্দু (ফারেনহাইট)',
    sourceTag: 'JU A 18-19',
    prompt: 'ফারেনহাইট স্কেলে পানির ত্রৈধবিন্দুর তাপমাত্রা হলো—',
    options: ['$0^\\circ\\text{F}$', '$32^\\circ\\text{F}$', '$273^\\circ\\text{F}$', '$273.16^\\circ\\text{F}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$T_{\\text{tr}} = 273.16\\text{ K} = 0.01^\\circ\\text{C} \\approx 32^\\circ\\text{F}$',
      whyThisValue: 'পানির ত্রৈধবিন্দু $0.01^\\circ\\text{C}$ যা ফারেনহাইট স্কেলে প্রায় $32^\\circ\\text{F}$।',
      steps: [
        '$F = 1.8 \\times 0.01 + 32 = 32.018^\\circ\\text{F} \\approx 32^\\circ\\text{F}$।',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: 'উষ্ণতামিতি ধর্ম',
    sourceTag: 'JU A 17-18',
    prompt: 'উষ্ণতামিতি ধর্মসম্পন্ন বস্তু দিয়ে প্রধানত তৈরি হয়—',
    options: ['ক্যালরিমিটার', 'থার্মোমিটার', 'বাষ্পইঞ্জিন', 'কোনোটিই নয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'উষ্ণতামিতি ধর্ম $\\to$ তাপমাত্রা পরিমাপ (থার্মোমিটার)',
      whyThisValue: 'তাপমাত্রার পরিবর্তনে যে ধর্ম নিয়মিত বদলায় (উষ্ণতামিতি ধর্ম), তা ব্যবহার করে থার্মোমিটার বানানো হয়।',
      steps: [
        'থার্মোমিটার তাপমাত্রা মাপে; ক্যালরিমিটার তাপের পরিমাণ মাপে।',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 0,
    formulaLabel: 'সেলসিয়াস ও কেলভিন সমান মান',
    sourceTag: 'RU H 14-15',
    prompt: 'কোন তাপমাত্রায় সেলসিয়াস ও কেলভিন স্কেলে একই মান পাওয়া যায়?',
    options: ['$-273^\\circ$', '$275^\\circ$', '$0^\\circ$', 'কোনোটিই নয়'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$K = C + 273$',
      whyThisValue: '$x = x + 273 \\Rightarrow 0 = 273$ অসম্ভব, তাই কোনো তাপমাত্রাতেই $C = K$ হয় না।',
      steps: [
        'সেলসিয়াস ও কেলভিন স্কেলের ধাপ সমান ($100$ ভাগ) ও পার্থক্য সর্বদা ধ্রুব $273$।',
        'তাই দুটি স্কেলের রেখা সমান্তরাল—কখনো ছেদ করে না।',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 2,
    formulaLabel: '১ কেলভিনের সংজ্ঞা',
    sourceTag: 'JU A 13-14',
    prompt: 'পানির ত্রৈধবিন্দুর তাপমাত্রার $\\frac{1}{273.16}$ অংশকে কী বলে?',
    options: ['$1^\\circ\\text{C}$', 'পরম শূন্য', '$1^\\circ\\text{K}$', '$1\\text{ K}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$1\\text{ K} = \\frac{1}{273.16} T_{\\text{tr}}$',
      whyThisValue: 'SI পদ্ধতিতে কেলভিনের চিহ্নে ডিগ্রি ($^\\circ$) বসে না—সঠিক রূপ $1\\text{ K}$।',
      steps: [
        'পানির ত্রৈধবিন্দু $= 273.16\\text{ K}$, এর $\\frac{1}{273.16}$ অংশ $= 1\\text{ K}$।',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 0,
    formulaLabel: 'ফারেনহাইট $\\to$ কেলভিন',
    sourceTag: 'DU A 05-06, RU F 12-13',
    prompt: 'ফারেনহাইট স্কেলে কোনো বস্তুর তাপমাত্রা $50^\\circ\\text{F}$ হলে কেলভিন স্কেলে তাপমাত্রা কত?',
    options: ['$276\\text{ K}$', '$283\\text{ K}$', '$293\\text{ K}$', '$298\\text{ K}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{K - 273}{5} = \\frac{F - 32}{9}$',
      whyThisValue: '$50 - 32 = 18$, $18/9 = 2 \\Rightarrow C = 10^\\circ\\text{C} \\Rightarrow K = 283\\text{ K}$।',
      steps: [
        '$C = \\frac{5}{9}(50 - 32) = \\frac{5}{9} \\times 18 = 10^\\circ\\text{C}$',
        '$K = 10 + 273 = 283\\text{ K}$',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 2,
    formulaLabel: 'শূন্যতম সূত্র ও থার্মোমিটার',
    sourceTag: 'KhU A 24-25',
    prompt: 'তাপগতিবিদ্যার কোন সূত্রকে ভিত্তি করে থার্মোমিটার তৈরি করা হয়?',
    options: ['শূন্যতম সূত্র', 'প্রথম সূত্র', 'দ্বিতীয় সূত্র', 'তৃতীয় সূত্র'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'শূন্যতম সূত্র $\\to$ তাপীয় সাম্য ও তাপমাত্রার সংজ্ঞা',
      whyThisValue: 'শূন্যতম সূত্র থেকে তাপমাত্রা চলরাশির পরিচয় পাওয়া যায়, যা থার্মোমিটারের মূল ভিত্তি।',
      steps: [
        'শূন্যতম সূত্র: তাপমাত্রা ও থার্মোমিটার।',
        '১ম সূত্র: শক্তির সংরক্ষণ; ২য় সূত্র: এনট্রপি ও তাপ প্রবাহের দিক।',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 2,
    formulaLabel: 'ত্রৈধবিন্দুর তাপমাত্রা ও চাপ',
    sourceTag: 'KhU B 24-25',
    prompt: 'কোন তাপমাত্রায় এবং পারদস্তম্ভ চাপে বিশুদ্ধ বরফ, পানি ও জলীয় বাষ্প তাপীয় সাম্যাবস্থায় থাকে?',
    options: [
      '$4^\\circ\\text{C},\\;4.58\\text{ mmHg}$',
      '$0^\\circ\\text{C},\\;4.58\\text{ mmHg}$',
      '$23.16\\text{ K},\\;4.85\\text{ mmHg}$',
      '$273.16\\text{ K},\\;4.58\\text{ mmHg}$',
    ],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'পানির ত্রৈধবিন্দু: $T_{\\text{tr}} = 273.16\\text{ K},\\;P_{\\text{tr}} = 4.58\\text{ mmHg}$',
      whyThisValue: 'বিশুদ্ধ পানির তিন দশা সহাবস্থান করে $273.16\\text{ K}$ এবং $4.58\\text{ mmHg}$ চাপে।',
      steps: [
        'তাপমাত্রা $273.16\\text{ K}$ ($0.01^\\circ\\text{C}$, $0^\\circ\\text{C}$ নয়!) ও চাপ $4.58\\text{ mmHg}$।',
      ],
    },
  },
];

// =============================================================================
// TYPE 81: তাপগতিবিদ্যার ১ম সূত্র (dQ=dU+dW), অভ্যন্তরীণ শক্তি ও PΔV কাজ (16 MCQs)
// =============================================================================
export const T81_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: '১ম সূত্র ($dQ = dU + dW$)',
    sourceTag: 'BUP FST 24-25',
    prompt: 'কোনো সিস্টেম পরিবেশ থেকে $50\\text{ J}$ তাপ শোষণ করে $20\\text{ J}$ কাজ করলে অভ্যন্তরীণ শক্তির পরিবর্তন কত?',
    options: ['$20\\text{ J}$', '$30\\text{ J}$', '$50\\text{ J}$', '$70\\text{ J}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta Q = \\Delta U + \\Delta W$',
      whyThisValue: '$\\Delta U = 50 - 20 = 30\\text{ J}$।',
      steps: [
        '$\\Delta U = \\Delta Q - \\Delta W = 50 - 20 = 30\\text{ J}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 2,
    formulaLabel: 'অভ্যন্তরীণ শক্তির নির্ভরতা',
    sourceTag: 'KhU B 24-25, RU G 17-18',
    prompt: 'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি কিসের ওপর নির্ভর করে?',
    options: ['চাপের ওপর', 'তাপমাত্রার ওপর', 'আয়তনের ওপর', 'সবগুলোর ওপর'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$U = f(T)$ (মেয়ারের প্রকল্প)',
      whyThisValue: 'আদর্শ গ্যাসে আন্তঃআণবিক আকর্ষণ শূন্য বলে অভ্যন্তরীণ শক্তি কেবল পরম তাপমাত্রার উপর নির্ভর করে।',
      steps: [
        'তাপমাত্রা স্থির থাকলে চাপ বা আয়তন বদলালেও আদর্শ গ্যাসের $U$ অপরিবর্তিত থাকে।',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 1,
    formulaLabel: 'সমচাপে ১ম সূত্র ($P\\Delta V$)',
    sourceTag: 'JU 25-26',
    prompt: 'সিলিন্ডারে আবদ্ধ গ্যাসের চাপ $500\\text{ Pa}$ স্থির রেখে $1000\\text{ J}$ তাপশক্তি সরবরাহ করায় আয়তন $2\\text{ m}^3$ বৃদ্ধি পেল। অভ্যন্তরীণ শক্তির পরিবর্তন কত?',
    options: ['$200\\text{ J}$', '$100\\text{ J}$', '$-100\\text{ J}$', '$0\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Delta U = Q - P\\Delta V$',
      whyThisValue: 'কৃতকাজ $W = 500 \\times 2 = 1000\\text{ J}$, তাই $\\Delta U = 1000 - 1000 = 0\\text{ J}$।',
      steps: [
        '$W = P\\Delta V = 500 \\times 2 = 1000\\text{ J}$',
        '$\\Delta U = 1000 - 1000 = 0\\text{ J}$',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 0,
    formulaLabel: 'পথ-নিরপেক্ষ অভ্যন্তরীণ শক্তি',
    sourceTag: 'DU A 24-25',
    prompt: 'একটি তাপগতীয় সিস্টেমকে দুটি ভিন্ন পথে $A$ থেকে $B$ অবস্থায় নেওয়া হয়। পথ দুটিতে তাপ শোষণ $Q_1, Q_2$ এবং কৃতকাজ $W_1, W_2$ হলে কোনটি সঠিক?',
    options: ['$Q_1 = Q_2$', '$W_1 = W_2$', '$Q_1 + W_1 = Q_2 + W_2$', '$Q_1 - W_1 = Q_2 - W_2$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\Delta U = Q_1 - W_1 = Q_2 - W_2$',
      whyThisValue: 'অভ্যন্তরীণ শক্তি $U$ অবস্থা-অপেক্ষক (পথ-নিরপেক্ষ) হওয়ায় উভয় পথে $\\Delta U = Q - W$ সমান।',
      steps: [
        'ভিন্ন পথে $Q$ ও $W$ আলাদা হলেও আদি $A$ ও শেষ $B$ একই হওয়ায় $\\Delta U_1 = \\Delta U_2$।',
        'সুতরাং $Q_1 - W_1 = Q_2 - W_2$।',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 2,
    formulaLabel: '$dQ = dW$ (সমোষ্ণ শনাক্ত)',
    sourceTag: 'DU A 24-25',
    prompt: 'একটি প্রক্রিয়ায় আদর্শ গ্যাসের চাপ দ্বিগুণ করা হয়, যেখানে গ্যাস কর্তৃক ত্যাগকৃত তাপ এর উপর কৃতকাজের সমান। গ্যাসের আয়তনের কী হবে?',
    options: ['দ্বিগুণ হবে', 'অর্ধেক হবে', 'অপরিবর্তিত থাকবে', 'আরো তথ্য প্রয়োজন'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dQ = dW \\Rightarrow dU = 0 \\Rightarrow P_1V_1 = P_2V_2$',
      whyThisValue: '$dQ = dW$ মানে প্রক্রিয়াটি সমোষ্ণ; তাই চাপ দ্বিগুণ হলে আয়তন অর্ধেক হবে।',
      steps: [
        '$dQ = dW \\Rightarrow dU = 0$ (তাপমাত্রা স্থির)।',
        '$V_2 = \\frac{P_1}{P_2}V_1 = \\frac{1}{2}V_1$ (অর্ধেক)।',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 0,
    formulaLabel: '১ম সূত্রের সম্পর্ক',
    sourceTag: 'KhU A 17-18, RU G 16-17',
    prompt: 'তাপগতিবিদ্যার প্রথম সূত্র নিচের কোন দুটির মধ্যে সম্পর্ক স্থাপন করে?',
    options: ['বল ও শক্তি', 'কাজ ও বল', 'তাপ ও কাজ', 'তাপ ও বল'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$dQ = dU + dW$ এবং $W = JH$',
      whyThisValue: 'তাপগতিবিদ্যার ১ম সূত্র সরাসরি তাপ ও কাজের পারস্পরিক রূপান্তর সম্পর্ক স্থাপন করে।',
      steps: [
        'জুলের ১ম সূত্র মতে কাজ ও তাপ পরস্পর সমানুপাতিক ($W = JH$)।',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'শক্তির সংরক্ষণশীলতা',
    sourceTag: 'RU C 23-24, RU C 20-21',
    prompt: 'শক্তির সংরক্ষণ সূত্রটি তাপগতিবিদ্যার কোন সূত্রের সাহায্যে ব্যাখ্যা করা যায়?',
    options: ['শূন্যতম সূত্র', 'প্রথম সূত্র', 'দ্বিতীয় সূত্র', 'তৃতীয় সূত্র'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\Delta Q = \\Delta U + \\Delta W$',
      whyThisValue: 'তাপগতিবিদ্যার প্রথম সূত্রই হলো তাপীয় সিস্টেমের ক্ষেত্রে শক্তির নিত্যতা সূত্রের বিশেষ রূপ।',
      steps: [
        'শক্তি সৃষ্টি বা ধ্বংস হয় না—কেবল তাপ, অভ্যন্তরীণ শক্তি ও কাজে রূপান্তরিত হয়।',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'স্থির চাপে ১ম সূত্র রূপ',
    sourceTag: 'JU D 11-12',
    prompt: 'স্থির চাপে তাপগতিবিদ্যার ১ম সূত্রের কোন সমীকরণটি সঠিক?',
    options: ['$Q_p = \\Delta E + P\\Delta V$', '$\\Delta E = Q_p + P\\Delta V$', '$P\\Delta V = \\Delta E + Q_p$', 'কোনোটিই নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$Q_p = \\Delta E + P\\Delta V$',
      whyThisValue: 'স্থির চাপে গৃহীত তাপ $Q_p$, অভ্যন্তরীণ শক্তি বৃদ্ধি $\\Delta E$ ও কৃতকাজ $P\\Delta V$-এর যোগফলের সমান।',
      steps: [
        '$dQ = dU + dW$-তে $dU = \\Delta E$ এবং $dW = P\\Delta V$ বসিয়ে পাওয়া যায়।',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 2,
    formulaLabel: 'মুক্ত সম্প্রসারণ (Free Expansion)',
    sourceTag: 'DU A 18-19',
    prompt: 'একটি আদর্শ গ্যাস তাপ অন্তরক আবরণযুক্ত দৃঢ় পাত্রে শূন্য মাধ্যমে প্রসারিত হলো (মুক্ত সম্প্রসারণ)। ফলে নিচের কোনটি ঘটে?',
    options: [
      'অভ্যন্তরীণ শক্তির কোনো পরিবর্তন হয় না',
      'তাপমাত্রা হ্রাস পায়',
      'চাপের কোনো পরিবর্তন হয় না',
      'দশার পরিবর্তন হয়',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$dQ = 0,\\;dW = 0 \\Rightarrow dU = 0$',
      whyThisValue: 'অন্তরক পাত্রে $dQ=0$ এবং শূন্য মাধ্যমে $P_{\\text{ext}}=0$ বলে $dW=0$, ফলে $dU=0$।',
      steps: [
        'তাপ অন্তরক $\\Rightarrow dQ = 0$; শূন্য মাধ্যমে প্রসারণ $\\Rightarrow dW = 0$।',
        '১ম সূত্র থেকে $dU = dQ - dW = 0$ (অভ্যন্তরীণ শক্তি ও তাপমাত্রা স্থির থাকে)।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'কৃতকাজ নির্ণয় ($dW = dQ - dU$)',
    sourceTag: 'JU A 24-25',
    prompt: 'কোনো সংস্থা পরিবেশ থেকে $800\\text{ J}$ তাপশক্তি শোষণ করায় এর অন্তঃস্থ শক্তি $500\\text{ J}$ বৃদ্ধি পেল। সংস্থা কর্তৃক পরিবেশের উপর সম্পাদিত কাজ কত?',
    options: ['$100\\text{ J}$', '$200\\text{ J}$', '$300\\text{ J}$', '$800\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$dW = dQ - dU$',
      whyThisValue: '$dW = 800 - 500 = 300\\text{ J}$।',
      steps: [
        '$dW = 800 - 500 = 300\\text{ J}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 1,
    formulaLabel: 'বাষ্পীভবনে অভ্যন্তরীণ শক্তি পরিবর্তন',
    sourceTag: 'FET 21-22',
    prompt: '$10^5\\text{ Pa}$ বায়ুমণ্ডলীয় চাপে $1\\text{ kg}$ পানিকে $1.67\\text{ m}^3$ বাষ্পে রূপান্তর করতে অভ্যন্তরীণ শক্তির পরিবর্তন প্রায় কত?',
    options: ['$2\\text{ kJ}$', '$2\\text{ MJ}$', '$22.6\\text{ kJ}$', '$22.6\\text{ MJ}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dU = mL_v - P\\Delta V$',
      whyThisValue: '$2.26\\times 10^6 - 1.67\\times 10^5 = 2.09\\times 10^6\\text{ J} \\approx 2\\text{ MJ}$।',
      steps: [
        '$dQ = 1 \\times 2.26\\times 10^6 = 2.26\\text{ MJ}$',
        '$W = 10^5 \\times 1.67 = 0.167\\text{ MJ} \\Rightarrow dU \\approx 2.09\\text{ MJ} \\approx 2\\text{ MJ}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 1,
    formulaLabel: 'সমোষ্ণ কৃতকাজ (ক্যালরি)',
    sourceTag: 'CU A 18-19',
    prompt: 'সমোষ্ণ প্রক্রিয়ায় $1\\text{ mol}$ গ্যাস $127^\\circ\\text{C}$-এ আয়তন দ্বিগুণ হওয়া পর্যন্ত প্রসারিত হলে মোট কৃতকাজ কত?',
    options: ['$239\\text{ cal}$', '$239\\text{ J}$', '$549\\text{ J}$', '$548\\text{ cal}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = nRT\\ln\\frac{V_2}{V_1}$',
      whyThisValue: '$1\\times 8.31\\times 400\\times 0.693 \\approx 2304\\text{ J} \\approx 548.6\\text{ cal}$।',
      steps: [
        '$W = 1 \\times 8.31 \\times 400 \\times \\ln 2 \\approx 2304\\text{ J}$',
        '$\\text{ক্যালরিতে } W = \\frac{2304}{4.2} \\approx 548.6\\text{ cal} \\approx 548\\text{ cal}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 1,
    formulaLabel: '১ বায়ুমণ্ডলীয় চাপে কৃতকাজ',
    sourceTag: 'DU A 08-09',
    prompt: 'এক বায়ুমণ্ডলীয় চাপে একটি আদর্শ গ্যাসকে উত্তপ্ত করে $0.01\\text{ m}^3$ আয়তন বৃদ্ধি করা হলো। এতে সম্পাদিত কাজের পরিমাণ কত?',
    options: ['$7.6\\times 10^{-3}\\text{ J}$', '$76\\text{ J}$', '$1\\times 10^2\\text{ J}$', '$1.013\\times 10^3\\text{ J}$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$W = P\\Delta V$',
      whyThisValue: '$1.013\\times 10^5 \\times 0.01 = 1.013\\times 10^3\\text{ J}$।',
      steps: [
        '$1\\text{ atm} = 1.013\\times 10^5\\text{ Pa}$',
        '$W = 1.013\\times 10^5 \\times 10^{-2} = 1.013\\times 10^3\\text{ J}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 0,
    formulaLabel: '১ম সূত্র ($1500\\text{ J} - 82\\text{ J}$)',
    sourceTag: 'DU A 06-07',
    prompt: 'কোনো সিস্টেম $1500\\text{ J}$ তাপ শোষণ করে এবং $82\\text{ J}$ কাজ সম্পাদন করে। সিস্টেমের অন্তঃস্থ শক্তির পরিবর্তন কত?',
    options: ['$1418\\text{ J}$', '$1232\\text{ J}$', '$1582\\text{ J}$', '$1237\\text{ J}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\Delta U = \\Delta Q - \\Delta W$',
      whyThisValue: '$\\Delta U = 1500 - 82 = 1418\\text{ J}$।',
      steps: [
        '$\\Delta U = 1500 - 82 = 1418\\text{ J}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: 'পূর্ণ চক্রে অশূন্য রাশি',
    sourceTag: 'DU A 21-22',
    prompt: 'একটি প্রত্যাবর্তী চক্রাকার প্রক্রিয়ার এক চক্রের পরে নিচের কোনটি শূন্য নাও হতে পারে?',
    options: ['$\\Delta U$', '$W$', '$\\Delta P$', '$\\Delta S$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'পূর্ণ চক্রে অবস্থা-ফাংশন ($\\Delta U, \\Delta P, \\Delta S$) $= 0$, কিন্তু $W = \\oint P\\,dV \\neq 0$',
      whyThisValue: 'কৃতকাজ $W$ পথ-নির্ভর রাশি এবং $P$-$V$ লুপের ক্ষেত্রফলের সমান, তাই এটি অশূন্য হয়।',
      steps: [
        'আদি অবস্থায় ফিরে আসায় $\\Delta U = 0$, $\\Delta P = 0$ ও প্রত্যাবর্তী চক্রে $\\Delta S = 0$।',
        'কেবল কৃতকাজ $W \\neq 0$।',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 2,
    formulaLabel: 'তাপীয় সাম্যে গরম কফি',
    sourceTag: 'JU A 22-23',
    prompt: 'গরম কফির কাপ টেবিলে রেখে ধীরে ধীরে ঘরের বায়ুর সাথে তাপীয় ভারসাম্যে এলে ঘরের বায়ুর অণুগুলোর জন্য কোনটি সত্য?',
    options: ['$U > 0,\\;Q = 0$', '$U > 0,\\;W < 0$', '$U > 0,\\;Q > 0$', '$\\Delta U = 0,\\;Q > 0$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'ধীর সমোষ্ণ প্রক্রিয়ায় $\\Delta U = 0$ এবং বায়ু তাপ গ্রহণ করে ($Q > 0$)',
      whyThisValue: 'ঘরের তাপমাত্রা প্রায় স্থির থাকায় বায়ুর $\\Delta U = 0$ এবং কফি থেকে তাপ পাওয়ায় $Q > 0$।',
      steps: [
        'ধীরে ধীরে তাপীয় সাম্য $\\Rightarrow$ সমোষ্ণ প্রক্রিয়া ($\\Delta U = 0$) ও বায়ু কর্তৃক তাপ শোষণ ($Q > 0$)।',
      ],
    },
  },
];

// =============================================================================
// TYPE 82: ৪ তাপগতীয় প্রক্রিয়া ও Cp, Cv, γ (22 MCQs)
// =============================================================================
export const T82_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় সম্প্রসারণে শীতলতা',
    sourceTag: 'GST A 25-26',
    prompt: 'রুদ্ধতাপীয় সম্প্রসারণের সময় গ্যাস ঠান্ডা হয়, কারণ—',
    options: [
      'অন্তঃস্থ শক্তি বৃদ্ধি পায়',
      'অন্তঃস্থ শক্তি হ্রাস পায়',
      'অন্তঃস্থ শক্তি অপরিবর্তিত থাকে',
      'তাপমাত্রা বৃদ্ধি পায়',
    ],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dQ = 0 \\Rightarrow dU = -dW$',
      whyThisValue: 'বাইরে থেকে তাপ না আসায় প্রসারণের কাজ গ্যাসের অন্তঃস্থ শক্তি থেকেই ব্যয় হয়, ফলে $U$ ও $T$ কমে।',
      steps: [
        'প্রসারণে $dW > 0 \\Rightarrow dU = -dW < 0$।',
        'অন্তঃস্থ শক্তি হ্রাস পাওয়ায় গ্যাস ঠান্ডা হয়।',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় সমীকরণ',
    sourceTag: 'JnU A 25-26',
    prompt: 'রুদ্ধতাপীয় প্রক্রিয়ায় আদর্শ গ্যাসের সমীকরণ কোনটি?',
    options: ['$PV^\\gamma = \\text{const}$', '$TV^{\\gamma-1} = \\text{const}$', 'ক ও খ উভয়ই', 'কোনোটিই নয়'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$PV^\\gamma = \\text{const}$ এবং $TV^{\\gamma-1} = \\text{const}$',
      whyThisValue: '$PV = nRT$ বসিয়ে $PV^\\gamma = \\text{const}$ থেকেই $TV^{\\gamma-1} = \\text{const}$ পাওয়া যায়—দুটোই সঠিক।',
      steps: [
        '$P = \\frac{nRT}{V}$ বসালে $\\frac{nRT}{V}V^\\gamma = \\text{const} \\Rightarrow TV^{\\gamma-1} = \\text{const}$।',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 2,
    formulaLabel: 'ঘর্ষণে তাপ (অপ্রত্যাবর্তী)',
    sourceTag: 'CU A 24-25, JU A 18-19',
    prompt: 'দুটি বস্তুর ঘর্ষণের ফলে তাপ উৎপন্ন হয়—এটি কোন ধরনের প্রক্রিয়া?',
    options: ['প্রত্যাবর্তী প্রক্রিয়া', 'সমোষ্ণ প্রক্রিয়া', 'রুদ্ধতাপীয় প্রক্রিয়া', 'অপ্রত্যাবর্তী প্রক্রিয়া'],
    correctIndex: 3,
    explanation: {
      formulaUsed: 'ঘর্ষণ / জুল তাপ / বিস্ফোরণ $\\to$ অপ্রত্যাবর্তী',
      whyThisValue: 'ঘর্ষণে উৎপন্ন তাপ পরিবেশে ছড়িয়ে পড়ে এবং সম্পূর্ণরূপে আবার যান্ত্রিক শক্তিতে ফেরানো যায় না।',
      steps: [
        'অপ্রত্যাবর্তী প্রক্রিয়া একমুখী এবং এতে মহাবিশ্বের এনট্রপি বাড়ে।',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 2,
    formulaLabel: 'চলন্ত গাড়ির টায়ার (সুপার ফাঁদ!)',
    sourceTag: 'KhU A 18-19, DU A 07-08',
    prompt: 'চলন্ত গাড়ির টায়ারের ভেতর কোন তাপগতীয় প্রক্রিয়া চলে?',
    options: ['সমোষ্ণ', 'রুদ্ধতাপীয়', 'সমআয়তন', 'সমচাপ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'আয়তন স্থির ($V = \\text{const}$) $\\to$ সমআয়তন প্রক্রিয়া',
      whyThisValue: 'গাড়ি চললে টায়ারের ভেতরের বাতাস গরম হয়ে চাপ বাড়ে কিন্তু টায়ারের আয়তন স্থির থাকে।',
      steps: [
        'চলন্ত টায়ার: সমআয়তন (Isochoric)।',
        'হঠাৎ টায়ার ফেটে যাওয়া: রুদ্ধতাপীয় (Adiabatic)।',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 2,
    formulaLabel: 'সমোষ্ণ প্রক্রিয়ায় চূড়ান্ত $U$',
    sourceTag: 'DU A 23-24',
    prompt: 'STP-তে আদর্শ গ্যাসকে স্থির তাপমাত্রায় প্রথমে সংকুচিত ও পরে প্রসারিত করা হলো। প্রাথমিক অভ্যন্তরীণ শক্তি $U$ হলে চূড়ান্ত অভ্যন্তরীণ শক্তি কত?',
    options: ['$\\frac{U}{3}$', '$\\frac{U}{2}$', '$U$', '$\\frac{2U}{3}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T = \\text{const} \\Rightarrow \\Delta U = 0$',
      whyThisValue: 'আদর্শ গ্যাসের $U$ কেবল তাপমাত্রার ফাংশন; পুরো প্রক্রিয়ায় $T$ স্থির থাকায় চূড়ান্ত শক্তি $U$-ই থাকবে।',
      steps: [
        'তাপমাত্রা স্থির $\\Rightarrow U_{\\text{final}} = U_{\\text{initial}} = U$।',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 1,
    formulaLabel: 'দ্বি-পারমাণবিক গ্যাসের $\\gamma$',
    sourceTag: 'CU A 22-23, DU A 10-11, JnU A 15-16',
    prompt: 'একটি দ্বি-পারমাণবিক গ্যাসের আপেক্ষিক তাপদ্বয়ের অনুপাত ($C_p/C_v$) বা $\\gamma$ হলো—',
    options: ['$1.29$', '$1.67$', '$1.40$', '$2.00$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\gamma = 1 + \\frac{2}{f} = 1 + \\frac{2}{5} = 1.40$',
      whyThisValue: 'দ্বি-পারমাণবিক গ্যাসের স্বাধীনতার মাত্রা $f = 5$, তাই $\\gamma = 7/5 = 1.40$।',
      steps: [
        'এক-পারমাণবিক: $1.67$, দ্বি-পারমাণবিক: $1.40$, বহু-পারমাণবিক: $1.33$।',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 1,
    formulaLabel: '$C_p/C_v = x$ থেকে $C_v$',
    sourceTag: 'DU A 15-16',
    prompt: 'একটি আদর্শ গ্যাসের ক্ষেত্রে $\\frac{C_p}{C_v} = x$ হলে এক মোলের জন্য নিচের কোনটি সঠিক?',
    options: ['$C_v = (x - 1)R$', '$C_v = \\frac{R}{x - 1}$', '$C_v = \\frac{R}{1 - x}$', '$C_v = \\frac{R}{1 + x}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_p - C_v = R$ এবং $C_p = xC_v$',
      whyThisValue: '$xC_v - C_v = R \\Rightarrow C_v = \\frac{R}{x - 1}$।',
      steps: [
        '$(x - 1)C_v = R \\Rightarrow C_v = \\frac{R}{x - 1}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় সংকোচনে $\\Delta T$',
    sourceTag: 'JU A 24-25',
    prompt: '$127^\\circ\\text{C}$ তাপমাত্রার গ্যাস হঠাৎ সংকুচিত হয়ে এক-তৃতীয়াংশ আয়তন লাভ করলে তাপমাত্রার পরিবর্তন কত? ($\\gamma = 1.40$)',
    options: ['$620.74^\\circ\\text{C}$', '$347.74^\\circ\\text{C}$', '$220.74^\\circ\\text{C}$', '$127^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma-1}$',
      whyThisValue: '$T_2 = 400\\times 3^{0.4} \\approx 620.7\\text{ K}$, ফলে $\\Delta T = 620.7 - 400 = 220.7^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 127 + 273 = 400\\text{ K}$, $T_2 = 400 \\times 3^{0.4} \\approx 620.74\\text{ K}$',
        '$\\Delta T = 620.74 - 400 = 220.74\\text{ K} = 220.74^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় সংকোচনে $U$',
    sourceTag: 'RU C 21-22',
    prompt: 'রুদ্ধতাপীয় সংকোচনের সময় গ্যাসের অভ্যন্তরীণ শক্তি—',
    options: ['অপরিবর্তিত থাকে', 'বৃদ্ধি পায়', 'হ্রাস পায়', 'শূন্য হয়'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$dQ = 0 \\Rightarrow dU = -dW$',
      whyThisValue: 'সংকোচনে গ্যাসের উপর কাজ হয় ($dW < 0$), তাই $dU > 0$ অর্থাৎ অভ্যন্তরীণ শক্তি বৃদ্ধি পায়।',
      steps: [
        'রুদ্ধতাপীয় প্রসারণ $\\to U$ কমে (ঠান্ডা); সংকোচন $\\to U$ বাড়ে (গরম)।',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় প্রক্রিয়ায় স্থির রাশি',
    sourceTag: 'DU A 17-18, BUP FST 24-25',
    prompt: 'রুদ্ধতাপীয় প্রক্রিয়ায় নিচের কোন ভৌত রাশি স্থির থাকে?',
    options: ['তাপমাত্রা', 'চাপ', 'এনট্রপি', 'অভ্যন্তরীণ শক্তি'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$dQ = 0 \\Rightarrow dS = \\frac{dQ}{T} = 0$',
      whyThisValue: 'তাপের আদান-প্রদান না হওয়ায় রুদ্ধতাপীয় প্রক্রিয়ায় এনট্রপি স্থির থাকে ($dS = 0$)।',
      steps: [
        'রুদ্ধতাপীয় প্রক্রিয়ায় $P, V, T, U$ সবই বদলায়—স্থির থাকে কেবল এনট্রপি $S$।',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় মিথ্যা উক্তি',
    sourceTag: 'RU C 20-21',
    prompt: 'রুদ্ধতাপীয় পরিবর্তনের ক্ষেত্রে কোনটি সত্য নয়?',
    options: [
      'গ্যাসের অন্তর্নিহিত শক্তি স্থির থাকে',
      'তাপের আদান-প্রদান হয় না',
      'তাপমাত্রার পরিবর্তন হয়',
      '$PV^\\gamma = \\text{ধ্রুবক}$',
    ],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$dQ = 0 \\Rightarrow dU = -dW \\neq 0$',
      whyThisValue: 'রুদ্ধতাপীয় প্রক্রিয়ায় তাপমাত্রা বদলায় বলে অন্তর্নিহিত শক্তি $U$ স্থির থাকে না (এটি সমোষ্ণ প্রক্রিয়ার বৈশিষ্ট্য)।',
      steps: [
        'রুদ্ধতাপীয়: $dQ=0$, $\\Delta T \\neq 0$, $\\Delta U \\neq 0$, $PV^\\gamma = \\text{ধ্রুবক}$।',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 1,
    formulaLabel: 'এক-পারমাণবিক গ্যাসের $C_v$',
    sourceTag: 'JU A 19-20',
    prompt: 'এক-পারমাণবিক গ্যাসের ক্ষেত্রে স্থির আয়তনে মোলার আপেক্ষিক তাপ $C_v$-এর মান—',
    options: ['$\\frac{3}{2R}$', '$\\frac{3R}{2}$', '$\\frac{2R}{3}$', '$R$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$C_v = \\frac{f}{2}R$',
      whyThisValue: 'এক-পারমাণবিক গ্যাসের স্বাধীনতার মাত্রা $f = 3$, তাই $C_v = \\frac{3R}{2}$।',
      steps: [
        '$C_v = \\frac{3}{2}R$ এবং $C_p = C_v + R = \\frac{5}{2}R$।',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 0,
    formulaLabel: 'রুদ্ধতাপীয় প্রসারণে $dU$',
    sourceTag: 'RU C 13-14',
    prompt: '$10\\text{ mol}$ গ্যাসের রুদ্ধতাপীয় প্রসারণের সময় $100\\text{ J}$ কাজ সম্পাদিত হয়। উক্ত ব্যবস্থার অন্তঃস্থ শক্তির পরিবর্তন কত?',
    options: ['$1000\\text{ J}$', '$100\\text{ J}$', '$-100\\text{ J}$', '$0\\text{ J}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$dU = -dW$ (যেহেতু $dQ = 0$)',
      whyThisValue: 'মোল সংখ্যা বিভ্রান্তির জন্য দেওয়া—সরাসরি $dU = -100\\text{ J}$।',
      steps: [
        '$dQ = 0 \\Rightarrow dU = -dW = -100\\text{ J}$',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 2,
    formulaLabel: 'সমোষ্ণ প্রক্রিয়ার সংজ্ঞা',
    sourceTag: 'JU A 14-15',
    prompt: 'তাপগতীয় কোন প্রক্রিয়ায় গ্যাসের তাপমাত্রা স্থির থাকে কিন্তু চাপ ও আয়তনের পরিবর্তন হয়?',
    options: ['রুদ্ধতাপীয়', 'সমোষ্ণ', 'সমআয়তন', 'সমচাপ'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'সমোষ্ণ (Isothermal): $T = \\text{const},\\;PV = \\text{const}$',
      whyThisValue: 'তাপমাত্রা স্থির রেখে চাপ ও আয়তনের পরিবর্তনই সমোষ্ণ প্রক্রিয়া।',
      steps: [
        'তাপমাত্রা স্থির $\\to$ সমোষ্ণ; মোট তাপ স্থির ($dQ=0$) $\\to$ রুদ্ধতাপীয়।',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: 'রুদ্ধতাপীয় প্রক্রিয়ার সংজ্ঞা',
    sourceTag: 'JU A 14-15',
    prompt: 'তাপগতীয় কোন প্রক্রিয়ায় গ্যাসের মোট তাপের পরিমাণ স্থির থাকে কিন্তু চাপ ও আয়তনের পরিবর্তন হয়?',
    options: ['রুদ্ধতাপীয়', 'সমোষ্ণ', 'সমআয়তন', 'সমচাপ'],
    correctIndex: 0,
    explanation: {
      formulaUsed: 'রুদ্ধতাপীয়: $dQ = 0$',
      whyThisValue: 'রুদ্ধতাপীয় প্রক্রিয়ায় সিস্টেমে তাপ প্রবেশ বা নির্গত হয় না ($dQ = 0$)।',
      steps: [
        'তাপ নিরোধক পরিবেশে দ্রুত পরিবর্তন হলে $dQ = 0$ থাকে।',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 2,
    formulaLabel: 'সমোষ্ণ পরিবর্তনের শর্ত',
    sourceTag: 'JU A 11-12',
    prompt: 'সমোষ্ণ পরিবর্তনের জন্য কোনো সিস্টেমের চাপ পরিবর্তন করতে হবে—',
    options: ['খুব দ্রুত', 'খুব ধীরে', 'মাঝারিভাবে', 'যেকোনোভাবে'],
    correctIndex: 1,
    explanation: {
      formulaUsed: 'সমোষ্ণ $\\to$ খুব ধীরে · রুদ্ধতাপীয় $\\to$ খুব দ্রুত',
      whyThisValue: 'তাপমাত্রা স্থির রাখতে পরিবেশের সাথে তাপ বিনিময়ের পর্যাপ্ত সময় লাগে, তাই পরিবর্তন খুব ধীরে করতে হয়।',
      steps: [
        'সমোষ্ণ: সুপরিবাহী পাত্র + খুব ধীর পরিবর্তন।',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 1,
    formulaLabel: 'মেয়ারের সূত্র ($C_p - C_v = R$)',
    sourceTag: 'JU 25-26',
    prompt: 'স্থির চাপে মোলার আপেক্ষিক তাপ $C_p = \\frac{5R}{2}$ হলে, স্থির আয়তনে মোলার আপেক্ষিক তাপ $C_v$ কত?',
    options: ['$\\frac{R}{2}$', '$\\frac{2}{R}$', '$\\frac{3R}{2}$', '$\\frac{7R}{2}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$C_p - C_v = R$',
      whyThisValue: '$C_v = \\frac{5R}{2} - R = \\frac{3R}{2}$।',
      steps: [
        '$C_v = C_p - R = \\frac{5R}{2} - R = \\frac{3R}{2}$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 1,
    formulaLabel: '$\\gamma = 1.67$ গ্যাস শনাক্ত',
    sourceTag: 'KhU A 17-18',
    prompt: 'কোনো গ্যাসের $\\gamma = 1.67$ হলে গ্যাসটির অণু কত পারমাণবিক হবে?',
    options: ['এক-পারমাণবিক', 'দ্বি-পারমাণবিক', 'ত্রি-পারমাণবিক', 'বহু-পারমাণবিক'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\gamma = 1 + \\frac{2}{3} = 1.67$ (এক-পারমাণবিক)',
      whyThisValue: 'এক-পারমাণবিক গ্যাসের ($He, Ne, Ar$) জন্য $\\gamma = 5/3 \\approx 1.67$।',
      steps: [
        '$1.67 \\to$ এক, $1.40 \\to$ দ্বি, $1.33 \\to$ বহু-পারমাণবিক।',
      ],
    },
  },
  {
    id: 'q19',
    formulaIndex: 2,
    formulaLabel: 'চলন্ত টায়ারের নিরাপদ তাপমাত্রা',
    sourceTag: 'KhU A 24-25',
    prompt: 'গাড়ির টায়ারে $30^\\circ\\text{C}$-এ বায়ু ভর্তি করা হলো। চাপ $6.6\\%$ বাড়লে টায়ার বিস্ফোরিত হতে পারে। কত $^\\circ\\text{C}$ পর্যন্ত নিরাপদে চালানো যাবে?',
    options: ['$50^\\circ\\text{C}$', '$45^\\circ\\text{C}$', '$60^\\circ\\text{C}$', '$40^\\circ\\text{C}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$ (সমআয়তন প্রক্রিয়া)',
      whyThisValue: '$T_2 = 1.066 \\times 303 = 323\\text{ K} = 50^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 30 + 273 = 303\\text{ K}$, $P_2 = 1.066 P_1$',
        '$T_2 = 1.066 \\times 303 \\approx 323\\text{ K} = 50^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q20',
    formulaIndex: 0,
    formulaLabel: 'আদর্শ গ্যাস ($P, V$ দ্বিগুণ)',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি আদর্শ গ্যাসের তাপমাত্রা $30^\\circ\\text{C}$। চাপ এবং আয়তন উভয়ই দ্বিগুণ করা হলে পরিবর্তিত তাপমাত্রা কত?',
    options: ['$840^\\circ\\text{C}$', '$939^\\circ\\text{C}$', '$730^\\circ\\text{C}$', '$850^\\circ\\text{C}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$',
      whyThisValue: '$T_2 = 4 \\times 303 = 1212\\text{ K} = 939^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 30 + 273 = 303\\text{ K}$',
        '$T_2 = 2 \\times 2 \\times 303 = 1212\\text{ K} = 1212 - 273 = 939^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q21',
    formulaIndex: 2,
    formulaLabel: 'সমান তাপমাত্রায় চাপের অনুপাত',
    sourceTag: 'DU A 23-24',
    prompt: 'তাপীয় সাম্যাবস্থায় থাকা দুটি আদর্শ গ্যাসের (সমান মোল) মধ্যে $A$-এর আয়তন $B$-এর দ্বিগুণ হলে চাপের অনুপাত $\\frac{P_A}{P_B}$ কত?',
    options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$1$', '$2$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$P_A V_A = P_B V_B$ ($T$ স্থির)',
      whyThisValue: 'আয়তন দ্বিগুণ হলে চাপ অর্ধেক হয়, অর্থাৎ $P_A/P_B = 1/2$ (অণুর ভর $m, 4m$ এখানে অপ্রয়োজনীয়!)।',
      steps: [
        '$P_A (2V_B) = P_B V_B \\Rightarrow \\frac{P_A}{P_B} = \\frac{1}{2}$',
      ],
    },
  },
  {
    id: 'q22',
    formulaIndex: 0,
    formulaLabel: 'হিলিয়ামের হঠাৎ $8$-গুণ প্রসারণ',
    sourceTag: 'Varsity Archive',
    prompt: '$15^\\circ\\text{C}$ তাপমাত্রায় হিলিয়াম গ্যাসের ($\\gamma = 5/3$) আয়তন হঠাৎ $8$ গুণ বৃদ্ধি করা হলে চূড়ান্ত তাপমাত্রা কত হবে?',
    options: ['$120^\\circ\\text{C}$', '$-12^\\circ\\text{C}$', '$-201^\\circ\\text{C}$', '$201^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma-1}$',
      whyThisValue: '$288 \\times (1/8)^{2/3} = 288 \\times (1/4) = 72\\text{ K} = -201^\\circ\\text{C}$।',
      steps: [
        '$T_1 = 15 + 273 = 288\\text{ K}$, $\\gamma - 1 = \\frac{5}{3} - 1 = \\frac{2}{3}$',
        '$T_2 = 288 \\times \\left(\\frac{1}{8}\\right)^{2/3} = 288 \\times \\frac{1}{4} = 72\\text{ K} = -201^\\circ\\text{C}$',
      ],
    },
  },
];

// =============================================================================
// TYPE 83: কার্নো চক্র, ৪ ধাপ, দক্ষতা (η = 1 - T2/T1) ও দক্ষতা পরিবর্তন (18 MCQs)
// =============================================================================
export const T83_SPECS: readonly StaticMcqSpec[] = [
  {
    id: 'q1',
    formulaIndex: 0,
    formulaLabel: 'দক্ষতা $10\\%$ বৃদ্ধি ($T_2\'$)',
    sourceTag: 'RU C 25-26',
    prompt: 'একটি ইঞ্জিনের উচ্চ তাপমাত্রা $500\\text{ K}$ এবং নিম্ন তাপমাত্রা $400\\text{ K}$। দক্ষতা $10\\%$ বাড়ানোর জন্য নিম্ন তাপমাত্রা কত হতে হবে?',
    options: ['$300\\text{ K}$', '$350\\text{ K}$', '$360\\text{ K}$', '$450\\text{ K}$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta = 1 - \\frac{T_2}{T_1} \\Rightarrow T_2\' = T_1(1 - \\eta_2)$',
      whyThisValue: 'আদি দক্ষতা $20\\%$; নতুন দক্ষতা $30\\%$ হলে $T_2\' = 500 \\times 0.70 = 350\\text{ K}$।',
      steps: [
        '$\\eta_1 = 1 - \\frac{400}{500} = 20\\% \\Rightarrow \\eta_2 = 30\\%$',
        '$T_2\' = 500(1 - 0.30) = 350\\text{ K}$',
      ],
    },
  },
  {
    id: 'q2',
    formulaIndex: 1,
    formulaLabel: 'কার্নো চক্রের ৪র্থ ধাপ',
    sourceTag: 'JnU A 25-26, JU A 24-25',
    prompt: 'কার্নো চক্রের চতুর্থ ধাপে কী ঘটে?',
    options: ['সমোষ্ণ প্রসারণ', 'সমোষ্ণ সংকোচন', 'রুদ্ধতাপীয় সংকোচন', 'রুদ্ধতাপীয় প্রসারণ'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'ধাপ ১–৪: সমোষ্ণ প্রসারণ $\\to$ রুদ্ধতাপীয় প্রসারণ $\\to$ সমোষ্ণ সংকোচন $\\to$ রুদ্ধতাপীয় সংকোচন',
      whyThisValue: 'চতুর্থ ধাপে গ্যাসকে রুদ্ধতাপীয়ভাবে সংকুচিত করে আদি তাপমাত্রা $T_1$-এ ফিরিয়ে আনা হয়।',
      steps: [
        'জোড় ধাপ (২ ও ৪) রুদ্ধতাপীয়; ৪র্থ ধাপ = রুদ্ধতাপীয় সংকোচন।',
      ],
    },
  },
  {
    id: 'q3',
    formulaIndex: 1,
    formulaLabel: 'কার্নো চক্রে প্রক্রিয়ার সংখ্যা',
    sourceTag: 'GST A 21-22',
    prompt: 'একটি কার্নো চক্রে সমতাপীয় ও রুদ্ধতাপীয় প্রক্রিয়ার সংখ্যা যথাক্রমে—',
    options: ['$1,\\;2$', '$3,\\;1$', '$2,\\;2$', '$1,\\;1$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: 'কার্নো চক্র $= 2$টি সমোষ্ণ $+ 2$টি রুদ্ধতাপীয়',
      whyThisValue: 'সমোষ্ণ প্রসারণ ও সংকোচন (২টি) এবং রুদ্ধতাপীয় প্রসারণ ও সংকোচন (২টি)।',
      steps: [
        'মোট ৪টি ধাপ = ২টি সমতাপীয় (সমোষ্ণ) + ২টি রুদ্ধতাপীয়।',
      ],
    },
  },
  {
    id: 'q4',
    formulaIndex: 0,
    formulaLabel: 'কার্নো দক্ষতা ($20^\\circ\\text{C}, 100^\\circ\\text{C}$)',
    sourceTag: 'CU A 24-25',
    prompt: '$20^\\circ\\text{C}$ এবং $100^\\circ\\text{C}$ তাপমাত্রাদ্বয়ের মধ্যে কার্যরত কার্নো ইঞ্জিনের দক্ষতা কত?',
    options: ['$4$', '$0.214$', '$-0.8$', '$0.8$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta = 1 - \\frac{T_2}{T_1} = \\frac{T_1 - T_2}{T_1}$',
      whyThisValue: '$\\frac{80}{373} \\approx 0.214$।',
      steps: [
        '$T_1 = 373\\text{ K},\\;T_2 = 293\\text{ K}$',
        '$\\eta = \\frac{373 - 293}{373} = \\frac{80}{373} \\approx 0.214$',
      ],
    },
  },
  {
    id: 'q5',
    formulaIndex: 2,
    formulaLabel: 'কার্নো দক্ষতা ($127^\\circ\\text{C}, 27^\\circ\\text{C}$)',
    sourceTag: 'RU C 24-25, DU A 16-17',
    prompt: '$127^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কর্মরত একটি কার্নো ইঞ্জিনের কর্মদক্ষতা কত?',
    options: ['$15\\%$', '$25\\%$', '$35\\%$', '$50\\%$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta = \\frac{T_1 - T_2}{T_1}\\times 100\\%$',
      whyThisValue: '$T_1 = 400\\text{ K}, T_2 = 300\\text{ K} \\Rightarrow \\eta = \\frac{100}{400} = 25\\%$।',
      steps: [
        '$\\eta = \\left(1 - \\frac{300}{400}\\right)\\times 100\\% = 25\\%$',
      ],
    },
  },
  {
    id: 'q6',
    formulaIndex: 2,
    formulaLabel: 'বরফ ও বাষ্প বিন্দুতে দক্ষতা',
    sourceTag: 'CU A 22-23, DU A 06-07',
    prompt: 'বরফ বিন্দু ও বাষ্প বিন্দুর মধ্যে কর্মক্ষম একটি কার্নো ইঞ্জিনের দক্ষতা কত?',
    options: ['$100\\%$', '$0\\%$', '$26.81\\%$', '$16.81\\%$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\eta = \\left(1 - \\frac{273}{373}\\right)\\times 100\\%$',
      whyThisValue: '$\\frac{100}{373}\\times 100\\% = 26.81\\%$।',
      steps: [
        '$T_1 = 373\\text{ K},\\;T_2 = 273\\text{ K}$',
        '$\\eta = \\frac{100}{373}\\times 100\\% = 26.81\\%$',
      ],
    },
  },
  {
    id: 'q7',
    formulaIndex: 0,
    formulaLabel: 'উৎসের তাপমাত্রা ($T_1$ নির্ণয়)',
    sourceTag: 'JU A 24-25',
    prompt: 'কোনো কার্নো ইঞ্জিনের দক্ষতা $75\\%$ এবং তাপ গ্রাহকের তাপমাত্রা $67^\\circ\\text{C}$। তাপ উৎসের তাপমাত্রা কত?',
    options: ['$227^\\circ\\text{C}$', '$577^\\circ\\text{C}$', '$1087^\\circ\\text{C}$', '$837^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_1 = \\frac{T_2}{1 - \\eta}$',
      whyThisValue: '$T_2 = 340\\text{ K} \\Rightarrow T_1 = \\frac{340}{0.25} = 1360\\text{ K} = 1087^\\circ\\text{C}$।',
      steps: [
        '$T_2 = 67 + 273 = 340\\text{ K}$, $1 - \\eta = 0.25 = \\frac{1}{4}$',
        '$T_1 = 340 \\times 4 = 1360\\text{ K} = 1360 - 273 = 1087^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q8',
    formulaIndex: 0,
    formulaLabel: 'উৎসের তাপমাত্রা ($\\eta = 80\\%$)',
    sourceTag: 'JU A 24-25',
    prompt: 'একটি ইঞ্জিনের দক্ষতা $80\\%$ এবং সিঙ্কের তাপমাত্রা $40\\text{ K}$ হলে উচ্চ তাপাধারের তাপমাত্রা হবে—',
    options: ['$100\\text{ K}$', '$40\\text{ K}$', '$200\\text{ K}$', '$140\\text{ K}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_1 = \\frac{T_2}{1 - \\eta}$',
      whyThisValue: '$T_1 = \\frac{40}{1 - 0.8} = \\frac{40}{0.2} = 200\\text{ K}$।',
      steps: [
        '$T_1 = \\frac{40}{0.2} = 200\\text{ K}$',
      ],
    },
  },
  {
    id: 'q9',
    formulaIndex: 0,
    formulaLabel: 'উৎসের তাপমাত্রা ($\\eta = 40\\%$)',
    sourceTag: 'BUP FST 21-22',
    prompt: 'একটি ইঞ্জিনের দক্ষতা $40\\%$। গ্রাহকের তাপমাত্রা $30^\\circ\\text{C}$ হলে উৎসের তাপমাত্রা কত?',
    options: ['$505^\\circ\\text{C}$', '$37^\\circ\\text{C}$', '$232^\\circ\\text{C}$', '$0^\\circ\\text{C}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_1 = \\frac{T_2}{1 - \\eta}$',
      whyThisValue: '$T_1 = \\frac{303}{0.6} = 505\\text{ K} = 232^\\circ\\text{C}$ (কেলভিন থেকে $273$ বিয়োগ করতে ভুলো না!)।',
      steps: [
        '$T_2 = 30 + 273 = 303\\text{ K}$',
        '$T_1 = \\frac{303}{0.6} = 505\\text{ K} = 505 - 273 = 232^\\circ\\text{C}$',
      ],
    },
  },
  {
    id: 'q10',
    formulaIndex: 0,
    formulaLabel: 'দক্ষতা দ্বিগুণ করতে $T_1\'$',
    sourceTag: 'JU A 23-24',
    prompt: 'কোনো তাপ ইঞ্জিনের তাপগ্রাহকের তাপমাত্রা $420\\text{ K}$ এবং দক্ষতা $30\\%$। দক্ষতা দ্বিগুণ করতে উৎসের তাপমাত্রা কত হতে হবে?',
    options: ['$168\\text{ K}$', '$432\\text{ K}$', '$1050\\text{ K}$', '$252\\text{ K}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$T_1\' = \\frac{T_2}{1 - 2\\eta}$',
      whyThisValue: 'নতুন দক্ষতা $60\\%$, তাই $T_1\' = \\frac{420}{1 - 0.6} = 1050\\text{ K}$।',
      steps: [
        '$\\eta\' = 2 \\times 30\\% = 60\\% = 0.6$',
        '$T_1\' = \\frac{420}{0.4} = 1050\\text{ K}$',
      ],
    },
  },
  {
    id: 'q11',
    formulaIndex: 0,
    formulaLabel: 'গ্রাহকের তাপমাত্রা ($T_2$ নির্ণয়)',
    sourceTag: 'RU C 21-22',
    prompt: 'একটি কার্নো ইঞ্জিনের কর্মদক্ষতা $70\\%$। তাপ উৎসের তাপমাত্রা $400\\text{ K}$ হলে তাপ গ্রাহকের তাপমাত্রা কত?',
    options: ['$120\\text{ K}$', '$420\\text{ K}$', '$180\\text{ K}$', '$220\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$T_2 = T_1(1 - \\eta)$',
      whyThisValue: '$T_2 = 400 \\times (1 - 0.70) = 400 \\times 0.30 = 120\\text{ K}$।',
      steps: [
        '$T_2 = 400 \\times 0.3 = 120\\text{ K}$',
      ],
    },
  },
  {
    id: 'q12',
    formulaIndex: 0,
    formulaLabel: 'গ্রাহকের তাপমাত্রা ($450\\text{ K}$)',
    sourceTag: 'JU A 11-12',
    prompt: 'একটি কার্নো ইঞ্জিনের দক্ষতা $70\\%$। তাপ উৎসের তাপমাত্রা $450\\text{ K}$ হলে তাপ গ্রাহকের তাপমাত্রা কত হবে?',
    options: ['$135\\text{ K}$', '$130\\text{ K}$', '$153\\text{ K}$', '$150\\text{ K}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$T_2 = T_1(1 - \\eta)$',
      whyThisValue: '$T_2 = 450 \\times 0.3 = 135\\text{ K}$।',
      steps: [
        '$T_2 = 450 \\times (1 - 0.7) = 450 \\times 0.3 = 135\\text{ K}$',
      ],
    },
  },
  {
    id: 'q13',
    formulaIndex: 2,
    formulaLabel: '$100\\%$ দক্ষতার শর্ত',
    sourceTag: 'RU C 17-18',
    prompt: 'কার্নো ইঞ্জিনের দক্ষতা শতভাগ ($100\\%$) পেতে হলে গ্রাহকের উষ্ণতা কত হতে হবে?',
    options: ['$0\\text{ K}$', '$273.16\\text{ K}$', '$0^\\circ\\text{C}$', '$100^\\circ\\text{C}$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\eta = 1 - \\frac{T_2}{T_1} = 1 \\Rightarrow T_2 = 0\\text{ K}$',
      whyThisValue: 'কেবল পরম শূন্য ($0\\text{ K}$) তাপমাত্রার গ্রাহক থাকলেই দক্ষতা $100\\%$ হয়।',
      steps: [
        '$1 - \\frac{T_2}{T_1} = 1 \\Rightarrow T_2 = 0\\text{ K}$ ($0^\\circ\\text{C}$ নয়!)।',
      ],
    },
  },
  {
    id: 'q14',
    formulaIndex: 2,
    formulaLabel: 'সমদক্ষ ইঞ্জিন তুলনা',
    sourceTag: 'DU A 11-12',
    prompt: 'একটি কার্নো ইঞ্জিন $800\\text{ K}$ ও $400\\text{ K}$ তাপমাত্রায় যে দক্ষতায় কাজ করে, ঠিক সমদক্ষতায় কাজ করে $T$ ও $900\\text{ K}$ তাপমাত্রায়। $T$-এর মান কত?',
    options: ['$900\\text{ K}$', '$450\\text{ K}$', '$1800\\text{ K}$', '$500\\text{ K}$'],
    correctIndex: 2,
    explanation: {
      formulaUsed: '$\\frac{T_2}{T_1} = \\frac{T_2\'}{T_1\'}$',
      whyThisValue: 'প্রথম ইঞ্জিনে $T_1 = 2T_2$, তাই দ্বিতীয়টিতেও $T = 2 \\times 900 = 1800\\text{ K}$।',
      steps: [
        '$\\frac{400}{800} = \\frac{900}{T} \\Rightarrow \\frac{1}{2} = \\frac{900}{T} \\Rightarrow T = 1800\\text{ K}$',
      ],
    },
  },
  {
    id: 'q15',
    formulaIndex: 2,
    formulaLabel: 'স্টিমবিন্দু ও $27^\\circ\\text{C}$',
    sourceTag: 'DU A 10-11',
    prompt: 'একটি তাপ ইঞ্জিন স্টিমবিন্দু ও $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কার্যরত। ইঞ্জিনের সর্বাধিক দক্ষতা কত?',
    options: ['$29.5\\%$', '$21.75\\%$', '$15.52\\%$', '$19.57\\%$'],
    correctIndex: 3,
    explanation: {
      formulaUsed: '$\\eta = \\frac{373 - 300}{373}\\times 100\\%$',
      whyThisValue: '$\\frac{73}{373}\\times 100\\% = 19.57\\%$।',
      steps: [
        '$T_1 = 373\\text{ K},\\;T_2 = 300\\text{ K}$',
        '$\\eta = \\frac{73}{373}\\times 100\\% \\approx 19.57\\%$',
      ],
    },
  },
  {
    id: 'q16',
    formulaIndex: 2,
    formulaLabel: '$227^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ দক্ষতা',
    sourceTag: 'JU A 23-24',
    prompt: 'একটি কার্নো ইঞ্জিন $227^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ তাপমাত্রার পরিসরে কাজ করে। ইঞ্জিনটির দক্ষতা কত?',
    options: ['$25\\%$', '$40\\%$', '$50\\%$', '$60\\%$'],
    correctIndex: 1,
    explanation: {
      formulaUsed: '$\\eta = \\frac{T_1 - T_2}{T_1}\\times 100\\%$',
      whyThisValue: '$T_1 = 500\\text{ K}, T_2 = 300\\text{ K} \\Rightarrow \\eta = \\frac{200}{500} = 40\\%$।',
      steps: [
        '$\\eta = \\left(1 - \\frac{300}{500}\\right)\\times 100\\% = 40\\%$',
      ],
    },
  },
  {
    id: 'q17',
    formulaIndex: 0,
    formulaLabel: 'দুটি কার্নো ইঞ্জিনের তুলনা',
    sourceTag: 'DU A 07-08',
    prompt: 'একটি কার্নো ইঞ্জিন $300^\\circ\\text{C}$ ও $100^\\circ\\text{C}$ এবং আরেকটি $500^\\circ\\text{C}$ ও $300^\\circ\\text{C}$-এর মধ্যে কাজ করছে। প্রথমটির তুলনায় দ্বিতীয়টির দক্ষতা—',
    options: ['$74\\%$', '$75\\%$', '$135\\%$', '$167\\%$'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\frac{\\eta_2}{\\eta_1} = \\frac{\\Delta T / T_{1b}}{\\Delta T / T_{1a}} = \\frac{T_{1a}}{T_{1b}}$',
      whyThisValue: 'উভয়ের $\\Delta T = 200\\text{ K}$ সমান, তাই অনুপাত শুধু $\\frac{573}{773} \\approx 74.1\\%$!',
      steps: [
        '$T_{1a} = 573\\text{ K},\\;T_{1b} = 773\\text{ K}$ (দুটিতেই $\\Delta T = 200\\text{ K}$)',
        '$\\frac{\\eta_2}{\\eta_1} = \\frac{573}{773}\\times 100\\% \\approx 74\\%$',
      ],
    },
  },
  {
    id: 'q18',
    formulaIndex: 2,
    formulaLabel: 'গ্রাহকের তাপমাত্রা কমালে দক্ষতা',
    sourceTag: 'DU A 15-16',
    prompt: 'কার্নো ইঞ্জিনে তাপ উৎসের তাপমাত্রা অপরিবর্তিত রেখে তাপ গ্রাহকের তাপমাত্রা ধীরে ধীরে কমানো হলে কর্মদক্ষতা—',
    options: ['বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'কমতে থাকে', 'বলা সম্ভব নয়'],
    correctIndex: 0,
    explanation: {
      formulaUsed: '$\\eta = 1 - \\frac{T_2}{T_1}$',
      whyThisValue: '$T_2$ কমলে $\\frac{T_2}{T_1}$ কমে, ফলে দক্ষতা $\\eta$ বৃদ্ধি পায়।',
      steps: [
        'তাপমাত্রা পার্থক্য $(T_1 - T_2)$ বাড়লেই দক্ষতা বাড়ে।',
      ],
    },
  },
];
