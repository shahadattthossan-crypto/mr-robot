import type { PhysicsChapterMeta, PhysicsTypeItem } from '../types';

export const CH05_WORK_POWER_ENERGY_META: PhysicsChapterMeta = {
  id: 'ch05-work-power-energy',
  nameBn: 'কাজ, শক্তি ও ক্ষমতা',
  nameEn: 'Work, Energy & Power',
  paperInfo: 'পদার্থবিজ্ঞান ১ম পত্র · অধ্যায় ০৫',
  examHighlight: 'JnU · JU · RU · GST · CU · প্রতি বছর ২–৪টি প্রশ্ন',
  typeCount: 7,
  shortDesc: 'কাজের ধরন, ভেক্টর ও পরিবর্তনশীল বলের কাজ, গতিশক্তি-ভরবেগ, শক্তির নিত্যতা, স্প্রিং, ক্ষমতা, কুয়া ও কর্মদক্ষতা।',
};

export const CH05_WORK_POWER_ENERGY_TYPES: readonly PhysicsTypeItem[] = [
  {
    id: 34,
    chapterId: 'ch05-work-power-energy',
    title: 'কাজের ধরন ($W = Fs\\cos\\theta$), শূন্য কাজ, মাত্রা ও সংরক্ষণশীল বল',
    tier: 'high',
    varsityTags: ['GST', 'JnU', 'CU', 'JU', 'RU'],
    examTags: ['GST A 25-26', 'JnU A 25-26', 'CU A 25-26'],
    solvingCards: [
      {
        id: 'wpe34-f1',
        label: 'কাজের মূল সূত্র ও শর্ত',
        latex: 'W = Fs\\cos\\theta,\\quad [W] = [ML^2T^{-2}]',
        note: 'ধনাত্মক: $0^\\circ \\le \\theta < 90^\\circ$; শূন্য: $\\theta = 90^\\circ$।',
      },
      {
        id: 'wpe34-f2',
        label: 'কেন্দ্রমুখী ও সংরক্ষণশীল বল',
        latex: 'W_{\\text{centripetal}} = 0,\\quad W_{\\text{closed}} = 0',
        note: 'পূর্ণ চক্রে সংরক্ষণশীল বলের মোট কাজ সর্বদা $0$।',
      },
    ],
    speedShortcut: '$0^\\circ$ কোণে কাজ সর্বাধিক, $90^\\circ$ ও বৃত্তগতিতে $0$, $90^\\circ < \\theta \\le 180^\\circ$-এ ঋণাত্মক!',
    shortcutBreakdown: [
      'ধনাত্মক কাজের শর্তে $0^\\circ \\le \\theta < 90^\\circ$ — খেয়াল রাখবে $0^\\circ$-এ $\\le$ কিন্তু $90^\\circ$-এ $<$!',
      'বৃত্তপথে কেন্দ্রমুখী বা কেন্দ্রবিমুখী বল সর্বদা সরণের লম্ব ($90^\\circ$), তাই কৃতকাজ শূন্য।',
      'অভিকর্ষ, তড়িৎ ও স্প্রিং বল সংরক্ষণশীল; ঘর্ষণ ও সান্দ্র বল অসংরক্ষণশীল।',
    ],
    whenAndUnits: [
      'SI একক জুল ($\\text{J} = \\text{Nm}$), CGS একক আর্গ ($1\\text{ J} = 10^7\\text{ erg}$)।',
      'অভিকর্ষের বিপরীতে উপরে তুললে অভিকর্ষ বলের কাজ ঋণাত্মক ($-mgh$), নিচে নামালে ধনাত্মক।',
      'কাজ, শক্তি ও টর্ক — তিনটিরই মাত্রা $[ML^2T^{-2}]$।',
    ],
    backgroundConcept:
      'বল ও বলের দিকে সরণের উপাংশের গুণফলই কাজ ($W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta$)।\nসংরক্ষণশীল বলের কাজ কেবল আদি ও শেষ অবস্থানের ওপর নির্ভর করে, পথের ওপর নয়।',
    solvedExamples: [
      {
        source: 'CU A 25-26 · কোণে প্রযুক্ত বলের কাজ',
        problem: '$500\\text{ g}$ ভরের বস্তু $1\\text{ N}$ বলের ক্রিয়ায় বলের সাথে $60^\\circ$ কোণে $50\\text{ cm}$ সরলে কৃতকাজ কত?',
        steps: [
          { label: 'সূত্র', content: '$W = Fs\\cos 60^\\circ$ (ভর লাগবে না)' },
          { label: 'হিসাব', content: '$W = 1 \\times 0.5 \\times 0.5 = 0.25\\text{ J}$' },
        ],
        answer: '$0.25\\text{ J}$',
      },
      {
        source: 'JU 25-26 · সমবেগে টানায় কৃতকাজ',
        problem: 'একটি গাড়ি $30^\\circ$ কোণে $120\\text{ N}$ বলে $2\\text{ ms}^{-1}$ সমবেগে $1\\text{ min}$ টানলে কাজ কত?',
        steps: [
          { label: 'সরণ', content: '$s = vt = 2 \\times 60 = 120\\text{ m}$' },
          { label: 'কাজ', content: '$W = 120 \\times 120 \\times \\frac{\\sqrt{3}}{2} \\approx 1.24 \\times 10^4\\text{ J}$' },
        ],
        answer: '$1.24 \\times 10^4\\text{ J}$',
      },
    ],
    varsityTrap: 'প্রশ্নে $500\\text{ g}$ ভর দিয়ে বিভ্রান্ত করে — $F$ দেওয়া থাকলে $W = Fs\\cos\\theta$-তে ভর লাগে না!',
  },
  {
    id: 35,
    chapterId: 'ch05-work-power-energy',
    title: 'ভেক্টর বলের কাজ ($W = \\vec{F}\\cdot\\vec{r}$), পরিবর্তনশীল বল ($\\int F\\,dx$) ও স্তম্ভ-আনত তল',
    tier: 'high',
    varsityTags: ['RU', 'GST', 'CU', 'JU'],
    examTags: ['RU C 24-25', 'GST A 22-23', 'DU A 21-22'],
    solvingCards: [
      {
        id: 'wpe35-f1',
        label: 'ভেক্টর ডট গুণন ও পরিবর্তনশীল বল',
        latex: 'W = \\vec{F}\\cdot(\\vec{r}_2 - \\vec{r}_1),\\quad W = \\int_{x_1}^{x_2} F\\,dx',
        note: 'কাজ $0$ হওয়ার শর্ত: $F_x s_x + F_y s_y + F_z s_z = 0$।',
      },
      {
        id: 'wpe35-f2',
        label: '$n$টি পাথরের স্তম্ভ ও আনত তল',
        latex: 'W_{\\text{stack}} = \\frac{n(n-1)}{2}mgh,\\quad W_{\\text{incline}} = mgh',
        note: 'ঘর্ষণহীন আনত তলে কাজ কেবল উল্লম্ব উচ্চতা $h$-এর ওপর নির্ভরশীল।',
      },
    ],
    speedShortcut: 'দুটি বিন্দু দিলে আগে $\\vec{r}_2 - \\vec{r}_1$ বিয়োগ করে ডট গুণ করো; $n$টি ব্লক স্তূপে $\\frac{n(n-1)}{2}mgh$!',
    shortcutBreakdown: [
      'আদি বিন্দু $A$ থেকে শেষ বিন্দু $B$-তে গেলে সরণ $\\vec{s} = \\vec{B} - \\vec{A}$, তারপর $i, j, k$ সহগ গুণ করে যোগ।',
      'পরিবর্তনশীল বল $F(x) = ax^n$ দিলে সরাসরি সমাকলন $\\left[\\frac{ax^{n+1}}{n+1}\\right]_{x_1}^{x_2}$ বসাও।',
      'মসৃণ ঢালে সমদ্রুতিতে তুলতে ঢালের কোণ যা-ই হোক কাজ $= \\text{ওজন} \\times \\text{উচ্চতা } h$।',
    ],
    whenAndUnits: [
      'কোনো উপাংশ অনুপস্থিত থাকলে (যেমন $\\hat{j}$ নেই) তার সহগ $0$ ধরে ডট গুণ করো।',
      'ঘনকের আয়তন $V$ দিলে প্রতিটি বাহু বা উচ্চতা $h = \\sqrt[3]{V}$।',
      'কাজ স্কেলার রাশি, তাই উত্তর সংখ্যায় আসে ($\\hat{i}, \\hat{j}, \\hat{k}$ থাকে না)।',
    ],
    backgroundConcept:
      'ত্রিমাত্রিক স্থানে ধ্রুব বলের কাজ ভেক্টর ডট গুণন $W = \\vec{F}\\cdot\\Delta\\vec{r}$ দিয়ে নির্ণয় করা হয়।\nবল অবস্থানের সাথে বদলালে $F$-$x$ লেখচিত্রের নিচের ক্ষেত্রফল বা নির্দিষ্ট সমাকলন $\\int F\\,dx$ মোট কাজ দেয়।',
    solvedExamples: [
      {
        source: 'RU C 24-25 · দুই বিন্দুর সরণে কাজ',
        problem: '$\\vec{F} = (-2\\hat{i} + 3\\hat{j} + 3\\hat{k})\\text{ N}$ বলে কণা $(3,-4,-2)$ থেকে $(-2,3,5)$-এ গেলে কাজ কত?',
        steps: [
          { label: 'সরণ ভেক্টর', content: '$\\vec{s} = (-5\\hat{i} + 7\\hat{j} + 7\\hat{k})\\text{ m}$' },
          { label: 'ডট গুণন', content: '$W = (-2)(-5) + (3)(7) + (3)(7) = 10 + 21 + 21 = 52\\text{ J}$' },
        ],
        answer: '$52\\text{ J}$',
      },
      {
        source: 'GST A 22-23 · পরিবর্তনশীল বলের কাজ',
        problem: '$(6x^2 - 4x)\\text{ N}$ বলের ক্রিয়ায় বস্তু $x = 0$ থেকে $x = 2$-এ সরে গেলে কাজ কত?',
        steps: [
          { label: 'সমাকলন', content: '$W = \\int_0^2 (6x^2 - 4x)\\,dx = [2x^3 - 2x^2]_0^2$' },
          { label: 'মান', content: '$W = 2(8) - 2(4) = 16 - 8 = 8\\text{ J}$' },
        ],
        answer: '$8\\text{ J}$',
      },
    ],
    varsityTrap: 'সরণ বের করতে গিয়ে আদি থেকে শেষ বিয়োগ করলে চিহ্ন উল্টে যাবে — সর্বদা $(\\text{শেষ} - \\text{আদি})$ করো!',
  },
  {
    id: 36,
    chapterId: 'ch05-work-power-energy',
    title: 'গতিশক্তি ($E_k = \\frac{1}{2}mv^2 = \\frac{P^2}{2m}$), একক ও কাজ-শক্তি উপপাদ্য',
    tier: 'high',
    varsityTags: ['CU', 'RU', 'JU', 'JnU', 'GST'],
    examTags: ['JU 25-26', 'JnU A 24-25', 'RU C 24-25'],
    solvingCards: [
      {
        id: 'wpe36-f1',
        label: 'গতিশক্তি ও ভরবেগ',
        latex: 'E_k = \\frac{1}{2}mv^2 = \\frac{P^2}{2m},\\quad W = \\Delta E_k',
        note: '$E_k$ বনাম $P$ লেখচিত্র একটি পরাবৃত্ত (Parabola)।',
      },
      {
        id: 'wpe36-f2',
        label: 'শক্তির প্রধান একক',
        latex: '1\\text{ kWh} = 3.6\\times 10^6\\text{ J},\\quad 1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}',
        note: 'গতিশক্তি $= $ ভরবেগ ($E_k = P$) হলে $v = 2\\text{ ms}^{-1}$।',
      },
    ],
    speedShortcut: 'বেগ $n$ গুণ $\\implies E_k$ $n^2$ গুণ; ভরবেগ $x\\%$ বাড়লে $E_k$ বাড়ে $\\left(2x + \\frac{x^2}{100}\\right)\\%$!',
    shortcutBreakdown: [
      'ভরবেগ $60\\%$ বাড়লে $E_k$ বাড়ে $2(60) + 36 = 156\\%$; $100\\%$ বাড়লে $300\\%$!',
      'ভেক্টর বেগ $\\vec{v} = a\\hat{i} + b\\hat{j} + c\\hat{k}$ দিলে $v^2 = a^2 + b^2 + c^2$ বসিয়ে $\\frac{1}{2}mv^2$।',
      'CGS এককে ভর গ্রাম ও বেগ $\\text{cm s}^{-1}$ বসালে উত্তর সরাসরি আর্গ ($\\text{erg}$)-এ আসে।',
    ],
    whenAndUnits: [
      'ইলেকট্রন ভোল্ট ($\\text{eV}$) ও কিলোওয়াট-ঘণ্টা ($\\text{kWh}$) উভয়ই শক্তির একক (ক্ষমতার নয়!)।',
      'কাজ-শক্তি উপপাদ্য: প্রযুক্ত নিট বলের কাজ $=$ গতিশক্তির পরিবর্তন ($W = \\Delta E_k$)।',
      'গতিশক্তি $E$ ও ভর $M$ দিলে ভরবেগ $P = \\sqrt{2ME}$।',
    ],
    backgroundConcept:
      'গতির কারণে বস্তু যে কাজ করার সামর্থ্য অর্জন করে তা গতিশক্তি $E_k = \\frac{1}{2}mv^2 = \\frac{P^2}{2m}$।\nকাজ-শক্তি উপপাদ্য অনুযায়ী কোনো বস্তুর ওপর প্রযুক্ত লব্ধি বলের কাজ তার গতিশক্তির পরিবর্তনের সমান।',
    solvedExamples: [
      {
        source: 'RU H 16-17 · ভরবেগ ৬০% বৃদ্ধিতে গতিশক্তি',
        problem: 'রৈখিক ভরবেগ $60\\%$ বাড়লে গতিশক্তি শতকরা কত বৃদ্ধি পায়?',
        steps: [
          { label: 'শর্টকাট সূত্র', content: '$\\Delta E_k\\% = 2x + \\frac{x^2}{100}$' },
          { label: 'হিসাব', content: '$2(60) + \\frac{60^2}{100} = 120 + 36 = 156\\%$' },
        ],
        answer: '$156\\%$',
      },
      {
        source: 'JU 25-26 · CGS এককে গতিশক্তি',
        problem: '$10\\text{ g}$ ভরের গাড়ি $16\\text{ cm s}^{-1}$ বেগ লাভ করলে গতিশক্তি কত?',
        steps: [
          { label: 'সূত্র', content: '$E_k = \\frac{1}{2}mv^2$ (CGS-এ সরাসরি আর্গ)' },
          { label: 'হিসাব', content: '$E_k = \\frac{1}{2} \\times 10 \\times 16^2 = 5 \\times 256 = 1280\\text{ erg}$' },
        ],
        answer: '$1280\\text{ erg}$',
      },
    ],
    varsityTrap: 'কিলোওয়াট-ঘণ্টা ($\\text{kWh}$) দেখে ক্ষমতা ভাববে না — এটি শক্তির বাণিজ্যিক একক ($3.6\\times 10^6\\text{ J}$)!',
  },
  {
    id: 37,
    chapterId: 'ch05-work-power-energy',
    title: 'শক্তির নিত্যতা, মুক্ত পতন ($E_k = nE_p$) ও প্রতিঘাতে শক্তি ক্ষয়',
    tier: 'high',
    varsityTags: ['GST', 'CU', 'RU', 'JU'],
    examTags: ['GST A 25-26', 'RU C 25-26', 'CU A 25-26'],
    solvingCards: [
      {
        id: 'wpe37-f1',
        label: 'ভূমি হতে উচ্চতা শর্টকাট',
        latex: 'E_k = nE_p \\implies x = \\frac{H}{n + 1}',
        note: 'পতনকালে $E_p = mgh$ ও $E_k = mg(H - h)$।',
      },
      {
        id: 'wpe37-f2',
        label: 'পতনে বেগ ও শক্তি ক্ষয়',
        latex: 'v = \\sqrt{2gh},\\quad h_2 = h_1\\left(1 - \\frac{\\text{ক্ষয়}\\%}{100}\\right)',
        note: 'ভূমি স্পর্শের মুহূর্তে $E_k = mgH$ (সম্পূর্ণ বিভবশক্তি)।',
      },
    ],
    speedShortcut: '$E_k = nE_p$ হলে ভূমি থেকে উচ্চতা $x = \\frac{H}{n+1}$; $p\\%$ শক্তি নষ্ট হলে উঠবে $(100-p)\\%$ উচ্চতায়!',
    shortcutBreakdown: [
      'গতিশক্তি বিভবশক্তির দ্বিগুণ ($n=2$) হলে $x = H/3$; তিনগুণ ($n=3$) হলে $x = H/4$; পাঁচগুণ ($n=5$) হলে $x = H/6$।',
      'বিভবশক্তি গতিশক্তির দ্বিগুণ হলে $n = 1/2 \\implies x = \\frac{H}{1.5} = \\frac{2H}{3}$।',
      'ভূমি থেকে $h$ উচ্চতায় $E_k = nE_p$ দেওয়া থাকলে মোট শক্তি $E = (n+1)mgh$।',
    ],
    whenAndUnits: [
      'মুক্ত পতনে সর্বোচ্চ বিন্দুতে $E_k = 0$ ও $E_p$ সর্বোচ্চ; ভূমিতে $E_p = 0$ ও $E_k$ সর্বোচ্চ।',
      'ঝরনা থেকে $H$ উচ্চতায় পড়া পানির বেগ $v = \\sqrt{2gH}$ ($250\\text{ m} \\implies 70\\text{ ms}^{-1}$)।',
      'বল পড়ে $h_1$ থেকে $h_2$ উচ্চতায় উঠলে শক্তি ক্ষয় $= mg(h_1 - h_2)$।',
    ],
    backgroundConcept:
      'বাতাসের বাধা না থাকলে মুক্তভাবে পড়ন্ত বা নিক্ষিপ্ত বস্তুর প্রতিটি বিন্দুতে মোট যান্ত্রিক শক্তি $E_k + E_p = \\text{ধ্রুবক}$।\nতাই উচ্চতা কমার সাথে সাথে বিভবশক্তি সমপরিমাণ গতিশক্তিতে রূপান্তরিত হয়।',
    solvedExamples: [
      {
        source: 'GST A 25-26 · প্রতিঘাতে ২০% শক্তি ক্ষয়',
        problem: '$80\\text{ m}$ উচ্চতা থেকে বল মেঝেতে পড়ে $20\\%$ শক্তি হারালে কত উচ্চতায় উঠবে?',
        steps: [
          { label: 'অবশিষ্ট শক্তি', content: '$100\\% - 20\\% = 80\\%$' },
          { label: 'উচ্চতা', content: '$h_2 = 80 \\times 0.8 = 64\\text{ m}$' },
        ],
        answer: '$64\\text{ m}$',
      },
      {
        source: 'RU C 25-26 · উচ্চতা থেকে মোট শক্তি',
        problem: 'ভূমি থেকে $15\\text{ m}$ উচ্চতায় গতিশক্তি বিভবশক্তির $5$ গুণ। ভূমি স্পর্শে গতিশক্তি কত?',
        steps: [
          { label: 'মোট শক্তি', content: '$E = E_p + 5E_p = 6E_p = 6 \\times 15mg$' },
          { label: 'ভূমিতে গতিশক্তি', content: '$E_k = 90mg\\text{ J}$' },
        ],
        answer: '$90mg\\text{ J}$',
      },
    ],
    varsityTrap: 'প্রশ্নে "ভূমি হতে" নাকি "উপর হতে" উচ্চতা চেয়েছে খেয়াল রাখো — $x = H/(n+1)$ হলো ভূমি হতে উচ্চতা!',
  },
  {
    id: 38,
    chapterId: 'ch05-work-power-energy',
    title: 'স্প্রিংয়ের বল ($F = kx$), বিভবশক্তি ($U = \\frac{1}{2}kx^2$), স্প্রিং কাটা ও সংকোচন',
    tier: 'medium',
    varsityTags: ['JU', 'RU', 'GST', 'CU'],
    examTags: ['JU 25-26', 'RU C 24-25', 'DU A 23-24'],
    solvingCards: [
      {
        id: 'wpe38-f1',
        label: 'স্প্রিং বল ও বিভবশক্তি',
        latex: 'F = kx,\\quad W = U = \\frac{1}{2}kx^2',
        note: 'সরণ দ্বিগুণ হলে বিভবশক্তি $2^2 = 4$ গুণ হয়।',
      },
      {
        id: 'wpe38-f2',
        label: 'স্প্রিং কাটা ও গতির সংকোচন',
        latex: 'k \\propto \\frac{1}{l},\\quad x_{\\max} = v\\sqrt{\\frac{m}{k}}',
        note: 'বস্তুর ঝুলন প্রসারণ $e$ হলে $T = 2\\pi\\sqrt{e/g}$।',
      },
    ],
    speedShortcut: 'স্প্রিং কাটলে $k_1 : k_2 = l_2 : l_1$ (ব্যস্তানুপাত); $v$ বেগে ধাক্কায় সংকোচন $x = v\\sqrt{m/k}$!',
    shortcutBreakdown: [
      'স্প্রিংকে $l_1 : l_2 = 2 : 1$ অনুপাতে কাটলে ধ্রুবকের অনুপাত উল্টে $k_1 : k_2 = 1 : 2$ হয়।',
      'আদি দৈর্ঘ্য $L_1$ থেকে $L_2$-তে গেলে সংকোচন $\\Delta x = |L_1 - L_2|$ বসিয়ে $W = \\frac{1}{2}k(\\Delta x)^2$।',
      'ভর ঝোলালে $k = mg/x_0$; আর $\\text{cm}$-কে অবশ্যই মিটারে ($\\div 100$) নিতে হবে।',
    ],
    whenAndUnits: [
      'স্প্রিং ধ্রুবকের SI একক $\\text{N m}^{-1}$ এবং মাত্রা $[MT^{-2}]$।',
      'আদর্শ স্প্রিংয়ের বল সংরক্ষণশীল, এর সঞ্চিত শক্তি সর্বদা ধনাত্মক ($\\frac{1}{2}kx^2$)।',
      'সংকুচিত বা প্রসারিত উভয় অবস্থাতেই স্প্রিংয়ের স্থিতিশক্তি বাড়ে।',
    ],
    backgroundConcept:
      'হুকের সূত্র অনুযায়ী স্প্রিংয়ের প্রত্যয়নী বল সরণের সমানুপাতিক ($F = -kx$)।\nতাই $x$ প্রসারণ বা সংকোচনে গড় বল $\\frac{1}{2}kx$ দিয়ে কৃতকাজ ও বিভবশক্তি $U = \\frac{1}{2}kx^2$ হয়।',
    solvedExamples: [
      {
        source: 'DU A 23-24 · ধাক্কায় স্প্রিংয়ের সর্বোচ্চ সংকোচন',
        problem: '$10\\text{ g}$ ভর $6\\text{ ms}^{-1}$ বেগে $400\\text{ Nm}^{-1}$ স্প্রিংকে ধাক্কা দিলে সর্বোচ্চ সংকোচন কত?',
        steps: [
          { label: 'সূত্র', content: '$x = v\\sqrt{\\frac{m}{k}} = 6\\sqrt{\\frac{0.01}{400}}$' },
          { label: 'মান', content: '$x = 6 \\times \\frac{0.1}{20} = 0.03\\text{ m} = 3\\text{ cm}$' },
        ],
        answer: '$3\\text{ cm}$',
      },
      {
        source: 'JU 25-26 · স্প্রিং কাটার অনুপাত',
        problem: 'একটি স্প্রিংকে $l_1 : l_2 = 2 : 1$ অনুপাতে কাটলে স্প্রিং ধ্রুবকের অনুপাত কত?',
        steps: [
          { label: 'সম্পর্ক', content: '$k \\propto \\frac{1}{l} \\implies k_1 : k_2 = l_2 : l_1$' },
          { label: 'মান', content: '$k_1 : k_2 = 1 : 2$' },
        ],
        answer: '$1 : 2$',
      },
    ],
    varsityTrap: 'স্প্রিংয়ের সংকোচন $x$ বের করার আগে দৈর্ঘ্য $\\text{cm}$ থেকে মিটারে না নিলে উত্তর $10^4$ গুণ ভুল হবে!',
  },
  {
    id: 39,
    chapterId: 'ch05-work-power-energy',
    title: 'ক্ষমতা ($P = \\frac{W}{t} = \\vec{F}\\cdot\\vec{v}$), মাত্রা, অশ্বক্ষমতা ও সিঁড়ি-ক্রেন',
    tier: 'high',
    varsityTags: ['GST', 'JU', 'CU', 'RU', 'JnU'],
    examTags: ['GST A 25-26', 'KhU B 25-26', 'JU A 24-25'],
    solvingCards: [
      {
        id: 'wpe39-f1',
        label: 'ক্ষমতার সূত্র ও ভেক্টর রূপ',
        latex: 'P = \\frac{W}{t} = \\frac{mgh}{t} = \\vec{F}\\cdot\\vec{v}',
        note: 'মাত্রা $[ML^2T^{-3}]$; কাজ–সময় লেখের ঢাল $= P$।',
      },
      {
        id: 'wpe39-f2',
        label: 'অশ্বক্ষমতা ও মই/সিঁড়ি',
        latex: '1\\text{ HP} = 746\\text{ W},\\quad P_{\\text{ladder}} = \\frac{mgL\\sin\\theta}{t}',
        note: 'ক্রেনে সমবেগে তুললে $P = mgv$।',
      },
    ],
    speedShortcut: '$\\vec{F}$ ও $\\vec{v}$ দিলে সরাসরি ডট গুণ $P = \\vec{F}\\cdot\\vec{v}$ (সময় $t$ অপ্রয়োজনীয়!); $1\\text{ HP} = 746\\text{ W}$!',
    shortcutBreakdown: [
      'একক সময়ে কৃতকাজ বললেই বুঝবে ক্ষমতা ($P = Fv$) চাওয়া হয়েছে।',
      'মই ভূমির সাথে $\\theta$ কোণে থাকলে উল্লম্ব উচ্চতা $h = L\\sin\\theta$; দেয়ালের সাথে হলে $L\\cos\\theta$।',
      'সিঁড়ির $n$টি ধাপ ও প্রতি ধাপের উচ্চতা $d$ হলে মোট উচ্চতা $H = n \\times d$।',
    ],
    whenAndUnits: [
      'ক্ষমতার SI একক ওয়াট ($\\text{W} = \\text{J s}^{-1} = \\text{N ms}^{-1}$)।',
      'কাজ $W = Pt$; মিনিট দেওয়া থাকলে $60$ দিয়ে গুণ করে সেকেন্ড বানাও।',
      'একই কাজের জন্য সময় অর্ধেক লাগলে ক্ষমতা দ্বিগুণ হয়।',
    ],
    backgroundConcept:
      'একক সময়ে কাজ সম্পাদনের হারকে ক্ষমতা বলে ($P = dW/dt = \\vec{F}\\cdot\\vec{v}$)।\nতাই কাজ বনাম সময় ($W$-$t$) লেখচিত্রের ঢাল সর্বদা তাৎক্ষণিক ক্ষমতা নির্দেশ করে।',
    solvedExamples: [
      {
        source: 'GST A 25-26 · ভেক্টর ডট গুণে ক্ষমতা',
        problem: '$(5\\hat{i} - 3\\hat{j} - 2\\hat{k})\\text{ N}$ বলে বেগ $(3\\hat{i} + 2\\hat{j} + \\hat{k})\\text{ ms}^{-1}$ হলে ক্ষমতা কত?',
        steps: [
          { label: 'সূত্র', content: '$P = \\vec{F} \\cdot \\vec{v}$ ($7\\text{ s}$ সময়টি লাগবে না)' },
          { label: 'হিসাব', content: '$P = (5)(3) + (-3)(2) + (-2)(1) = 15 - 6 - 2 = 7\\text{ W}$' },
        ],
        answer: '$7.0\\text{ W}$',
      },
      {
        source: 'GST A 20-21 · আনত মই বেয়ে ওঠার ক্ষমতা',
        problem: '$30^\\circ$ আনত $10\\text{ m}$ মই বেয়ে $68\\text{ kg}$ ব্যক্তি $12\\text{ kg}$ বোঝাসহ $19.6\\text{ s}$-এ উঠলে ক্ষমতা কত?',
        steps: [
          { label: 'মোট ভর ও উচ্চতা', content: '$m = 80\\text{ kg}$, $h = 10\\sin 30^\\circ = 5\\text{ m}$' },
          { label: 'ক্ষমতা', content: '$P = \\frac{80 \\times 9.8 \\times 5}{19.6} = 200\\text{ W}$' },
        ],
        answer: '$200\\text{ W}$',
      },
    ],
    varsityTrap: 'ভেক্টর ক্ষমতার প্রশ্নে $t = 7\\text{ s}$ অতিরিক্ত তথ্য হিসেবে দেওয়া থাকে — সরাসরি $\\vec{F}\\cdot\\vec{v}$ করো!',
  },
  {
    id: 40,
    chapterId: 'ch05-work-power-energy',
    title: 'কুয়া খালি করা (ভরকেন্দ্র $h/2$), পাম্প ও যন্ত্রের কর্মদক্ষতা ($\\eta$)',
    tier: 'medium',
    varsityTags: ['JnU', 'GST', 'JU', 'RU', 'CU'],
    examTags: ['JnU A 25-26', 'RU C 22-23', 'JU A 13-14'],
    solvingCards: [
      {
        id: 'wpe40-f1',
        label: 'পানিপূর্ণ কুয়া খালি করা',
        latex: 'h_{\\text{eff}} = \\frac{h}{2},\\quad m = \\rho\\pi r^2 h',
        note: 'পানিপূর্ণ কুয়া অর্ধেক খালি করতে $h_{\\text{eff}} = h/4$।',
      },
      {
        id: 'wpe40-f2',
        label: 'কর্মদক্ষতা ও কার্যকর ক্ষমতা',
        latex: '\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\%,\\quad P_{\\text{out}} = \\frac{mgh}{t}',
        note: 'দক্ষতা $p\\%$ নষ্ট হলে কার্যকর $\\eta = (100 - p)\\%$।',
      },
    ],
    speedShortcut: '$1\\text{ L}$ পানি $= 1\\text{ kg}$; পূর্ণ কুয়া খালিতে গড় উচ্চতা $h/2$; পাম্পের মোট ক্ষমতা $P_{\\text{in}} = \\frac{P_{\\text{out}}}{\\eta}$!',
    shortcutBreakdown: [
      'প্রতি সেকেন্ডে $10\\text{ L}$ পানি $10\\text{ m}$ তুলতে $P = 10 \\times 9.8 \\times 10 = 980\\text{ W}$।',
      'পূর্ণ কুয়ার গভীরতা $h$ হলে সব পানির ভরকেন্দ্র মাঝখানে ($h/2$), তাই গড় উচ্চতা $h/2$ বসাতে হয়।',
      'দক্ষতা $\\eta$ দেওয়া থাকলে আউটপুট $= \\eta P_{\\text{in}}$ এবং ইনপুট $= P_{\\text{out}}/\\eta$।',
    ],
    whenAndUnits: [
      'কুয়ার ব্যাস $D$ দেওয়া থাকলে ব্যাসার্ধ $r = D/2$ নিতে ভুলো না।',
      'ওয়াটকে অশ্বক্ষমতা ($\\text{HP}$) বানাতে $746$ দিয়ে ভাগ করো।',
      'পানির ঘনত্ব $\\rho = 1000\\text{ kg m}^{-3}$ এবং $1\\text{ L} = 1\\text{ kg}$।',
    ],
    backgroundConcept:
      'পানিপূর্ণ কুয়া খালি করার সময় উপরের পানিকে $0$ এবং নিচের পানিকে $h$ উচ্চতায় তুলতে হয়, তাই গড় সরণ $h/2$।\nঘর্ষণ ও তাপ অপচয়ের কারণে বাস্তব যন্ত্রের আউটপুট ক্ষমতা সর্বদা ইনপুট ক্ষমতার চেয়ে কম ($\\eta < 100\\%$)।',
    solvedExamples: [
      {
        source: 'JnU A 25-26 · পাম্পের ন্যূনতম ক্ষমতা',
        problem: 'প্রতি সেকেন্ডে $10\\text{ L}$ পানি $10\\text{ m}$ উপরে তোলার জন্য অন্তত কত ক্ষমতার পাম্প দরকার?',
        steps: [
          { label: 'ভর', content: '$10\\text{ L}$ পানি $= 10\\text{ kg}$, $t = 1\\text{ s}$' },
          { label: 'ক্ষমতা', content: '$P = \\frac{mgh}{t} = 10 \\times 9.8 \\times 10 = 980\\text{ W}$' },
        ],
        answer: '$980\\text{ W}$',
      },
      {
        source: 'JU A 13-14 · দক্ষতাসহ পাম্পে পানির পরিমাণ',
        problem: '$20\\text{ m}$ উপরে পানি তুলতে $6\\text{ kW}$ পাম্প ($\\eta = 88.2\\%$) মিনিটে কত লিটার পানি তুলবে?',
        steps: [
          { label: 'কার্যকর ক্ষমতা', content: '$P_{\\text{out}} = 6000 \\times 0.882 = 5292\\text{ W}$' },
          { label: 'পানির ভর', content: '$m = \\frac{5292 \\times 60}{9.8 \\times 20} = 1620\\text{ kg} = 1620\\text{ L}$' },
        ],
        answer: '$1620\\text{ L}$',
      },
    ],
    varsityTrap: 'পানিপূর্ণ কুয়া খালি করতে গিয়ে ভুলে $h$ বসাবে না — ভরকেন্দ্রের গড় উচ্চতা $h/2$ বসাতে হবে!',
  },
];
