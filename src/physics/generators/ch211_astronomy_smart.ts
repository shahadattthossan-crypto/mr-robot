import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * Physics 2nd Paper — Chapter 11: জ্যোতির্বিজ্ঞান (Astronomy)
 * 18 Parametric 3-Stage Smart Practice Patterns (Types 125..127 × 6 patterns).
 * ZERO Agri mentions anywhere.
 */

export const CH211_ASTRONOMY_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 125: মহাবিশ্বের গঠন, হাবলের সূত্র, রেড শিফট ও মহাবিশ্বের পরিণতি (6 patterns)
  // =========================================================================
  125: [
    {
      id: 'as125-hubble-d',
      label: 'হাবলের সূত্র দিয়ে গ্যালাক্সির দূরত্ব ($d = v/H_0$)',
      generate: (stage, rng = Math.random) => {
        const H0 = pickOne([55, 60, 70, 72], rng);
        const d = pickOne([10, 12, 14, 15, 20], rng);
        const v = H0 * d;
        return buildSmartMcq({
          signature: 'as125-p1',
          typeId: 125,
          formulaIndex: 0,
          formulaLabel: 'হাবলের সূত্র ($d = v/H_0$)',
          prompt: `একটি গ্যালাক্সি $${v}\\text{ km/s}$ বেগে দূরে সরে যাচ্ছে এবং হাবল ধ্রুবক $H_0 = ${H0}\\text{ (km/s)/Mpc}$ হলে এর দূরত্ব কত?`,
          correct: `$${d}\\text{ Mpc}$`,
          distractors: [`$${d * 2}\\text{ Mpc}$`, `$${Math.max(2, d - 4)}\\text{ Mpc}$`, `$${H0}\\text{ Mpc}$`],
          explanation: {
            formulaUsed: '$v = H_0 d \\Rightarrow d = \\frac{v}{H_0}$',
            whyThisValue: 'অপসারণ বেগকে হাবল ধ্রুবক দিয়ে ভাগ করলেই দূরত্ব $\\text{Mpc}$-এ পাওয়া যায়।',
            steps: [`$d = \\frac{${v}}{${H0}} = ${d}\\text{ Mpc}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as125-univ-shape',
      label: 'সংকট ঘনত্ব ($\\rho_c$) বনাম মহাবিশ্বের আকৃতি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            cond: 'সংকট ঘনত্বের চেয়ে কম ($\\rho < \\rho_c$)',
            ans: 'উন্মুক্ত (Open)',
            w: ['সমতল (Flat)', 'রুদ্ধ (Closed)', 'গোলকীয়'],
            why: 'কম ঘনত্বে মহাকর্ষীয় আকর্ষণ প্রসারণ থামাতে পারে না, তাই মহাবিশ্ব উন্মুক্ত।',
          },
          {
            cond: 'সংকট ঘনত্বের সমান ($\\rho = \\rho_c$)',
            ans: 'সমতল (Flat)',
            w: ['উন্মুক্ত (Open)', 'রুদ্ধ (Closed)', 'বক্রাকার'],
            why: 'গড় ঘনত্ব সংকট ঘনত্বের ঠিক সমান হলে মহাবিশ্ব সমতল আকৃতির হয়।',
          },
          {
            cond: 'সংকট ঘনত্বের চেয়ে বেশি ($\\rho > \\rho_c$)',
            ans: 'রুদ্ধ / বদ্ধ (Closed)',
            w: ['উন্মুক্ত (Open)', 'সমতল (Flat)', 'অসীম'],
            why: 'অধিক ঘনত্বে মহাকর্ষ প্রসারণ থামিয়ে মহাবিশ্বকে বদ্ধ বা রুদ্ধ করে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as125-p2',
          typeId: 125,
          formulaIndex: 1,
          formulaLabel: 'সংকট ঘনত্ব ও মহাবিশ্বের জ্যামিতি',
          prompt: `মহাবিশ্বের গড় ঘনত্ব ${c.cond} হলে মহাবিশ্বের আকৃতি কেমন হবে?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\rho < \\rho_c \\to \\text{উন্মুক্ত};\\; \\rho = \\rho_c \\to \\text{সমতল};\\; \\rho > \\rho_c \\to \\text{রুদ্ধ}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as125-redshift-sci',
      label: 'প্রসারণ প্রমাণ ও বিজ্ঞানী ম্যাচিং',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'মহাবিশ্ব যে প্রতিনিয়ত সম্প্রসারিত হচ্ছে তা কোন পর্যবেক্ষণ থেকে প্রমাণিত হয়?',
            ans: 'লোহিত অপসারণ (Red Shift)',
            w: ['নীল অপসারণ (Blue Shift)', 'কৃষ্ণবস্তুর বিকিরণ', 'অভিকর্ষজ ত্বরণ'],
            why: 'গ্যালাক্সি দূরে সরে গেলে আলোর তরঙ্গদৈর্ঘ্য বেড়ে লাল প্রান্তের দিকে সরে যায়।',
          },
          {
            q: '"মহাবিশ্ব প্রতিনিয়ত প্রসারিত হচ্ছে"—এই তত্ত্বটি কে উপস্থাপন করেন?',
            ans: 'এডুইন হাবল',
            w: ['আইনস্টাইন', 'নিউটন', 'ফ্রিডম্যান'],
            why: 'এডুইন হাবল গ্যালাক্সির রেড শিফট মেপে মহাবিশ্বের প্রসারণ প্রতিষ্ঠা করেন।',
          },
          {
            q: 'বিগ ব্যাং তত্ত্বের আধুনিক ব্যাখ্যা উপস্থাপন করেন কোন বিজ্ঞানী?',
            ans: 'স্টিফেন হকিং',
            w: ['এডুইন হাবল', 'গ্যালিলিও', 'কেপলার'],
            why: 'স্টিফেন হকিং আধুনিক পদার্থবিজ্ঞানের দৃষ্টিতে বিগ ব্যাং-এর ব্যাখ্যা উপস্থাপন করেন।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as125-p3',
          typeId: 125,
          formulaIndex: 2,
          formulaLabel: 'প্রসারণ প্রমাণ ও সৃষ্টিতত্ত্ব',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{হাবল} \\to \\text{প্রসারণ (Red Shift)},\\; \\text{হকিং} \\to \\text{আধুনিক বিগ ব্যাং ব্যাখ্যা}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as125-dark-matter',
      label: 'ডার্ক এনার্জি, ডার্ক ম্যাটার ও মহাবিশ্বের বয়স',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'মহাবিশ্বে নিচের কোন উপাদানটির পরিমাণ সবচেয়ে বেশি?',
            ans: 'ডার্ক এনার্জি ও ডার্ক ম্যাটার',
            w: ['কৃষ্ণ গহ্বরসমূহ', 'দৃশ্যমান গ্যালাক্সিসমূহ', 'নীহারিকাসমূহ'],
            why: 'মহাবিশ্বের প্রায় ৯৫–৯৬% জুড়েই রয়েছে ডার্ক এনার্জি ও ডার্ক ম্যাটার।',
          },
          {
            q: 'প্রচলিত HSC পাঠ্যবই অনুযায়ী গ্যালাক্সিতে ডার্ক ম্যাটারের ভর দৃশ্যমান ভরের প্রায় কত গুণ?',
            ans: 'দশ গুণ ($10$ গুণ)',
            w: ['অর্ধেক', 'সমান', 'এক সহস্রাংশ'],
            why: 'পাঠ্যবই অনুযায়ী অদৃশ্য ভর দৃশ্যমান ভরের প্রায় দশ গুণ।',
          },
          {
            q: 'বর্তমান জ্যোতির্বিজ্ঞান অনুযায়ী মহাবিশ্বের বয়স প্রায় কত বিলিয়ন বছর?',
            ans: '$13.7$ বিলিয়ন বছর',
            w: ['$4.6$ বিলিয়ন বছর', '$18.5$ বিলিয়ন বছর', '$8.2$ বিলিয়ন বছর'],
            why: 'বিগ ব্যাং-এর মাধ্যমে প্রায় $13.7\\text{–}13.8$ বিলিয়ন বছর পূর্বে মহাবিশ্বের সৃষ্টি।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as125-p4',
          typeId: 125,
          formulaIndex: 3,
          formulaLabel: 'মহাবিশ্বের উপাদান ও বয়স',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{অদৃশ্য ভর-শক্তি} \\approx 95\\text{–}96\\%,\\; t_0 \\approx 13.7\\text{ Gyr}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as125-hubble-v',
      label: 'হাবলের সূত্র দিয়ে অপসারণ বেগ ($v = H_0 d$)',
      generate: (stage, rng = Math.random) => {
        const H0 = pickOne([55, 65, 70, 75], rng);
        const d = pickOne([4, 6, 8, 10], rng);
        const v = H0 * d;
        return buildSmartMcq({
          signature: 'as125-p5',
          typeId: 125,
          formulaIndex: 4,
          formulaLabel: 'গ্যালাক্সির অপসারণ বেগ',
          prompt: `কোনো গ্যালাক্সি $${d}\\text{ Mpc}$ দূরে অবস্থিত এবং $H_0 = ${H0}\\text{ (km/s)/Mpc}$ হলে এর অপসারণ বেগ কত?`,
          correct: `$${v}\\text{ km/s}$`,
          distractors: [`$${v / 2}\\text{ km/s}$`, `$${v * 2}\\text{ km/s}$`, `$${H0 + d}\\text{ km/s}$`],
          explanation: {
            formulaUsed: '$v = H_0 d$',
            whyThisValue: 'হাবলের সূত্রানুসারে অপসারণ বেগ দূরত্বের সমানুপাতিক।',
            steps: [`$v = ${H0} \\times ${d} = ${v}\\text{ km/s}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as125-galaxy-ly',
      label: 'মিল্কিওয়ে, মঙ্গল ও আলোকবর্ষ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পৃথিবী কোন গ্যালাক্সিতে অবস্থিত এবং মঙ্গল গ্রহের উপগ্রহ কয়টি?',
            ans: 'মিল্কিওয়ে ও $2$টি',
            w: ['অ্যান্ড্রোমিডা ও $2$টি', 'মিল্কিওয়ে ও $1$টি', 'মিল্কিওয়ে ও $4$টি'],
            why: 'পৃথিবী মিল্কিওয়ে (আকাশগঙ্গা) গ্যালাক্সিতে অবস্থিত এবং মঙ্গলের ২টি উপগ্রহ (ফোবোস ও ডিমোস)।',
          },
          {
            q: 'আলোকবর্ষ কিসের একক এবং এর মান কিলোমিটারে প্রায় কত?',
            ans: 'দূরত্বের ও $9.46\\times 10^{12}\\text{ km}$',
            w: [
              'সময়ের ও $9.46\\times 10^{15}\\text{ km}$',
              'দ্রুতির ও $3\\times 10^8\\text{ km}$',
              'দূরত্বের ও $9.46\\times 10^{15}\\text{ km}$',
            ],
            why: '$1\\text{ ly} = 9.46\\times 10^{15}\\text{ m} = 9.46\\times 10^{12}\\text{ km}$।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as125-p6',
          typeId: 125,
          formulaIndex: 5,
          formulaLabel: 'গ্যালাক্সি ও আলোকবর্ষ',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$1\\text{ ly} \\approx 9.46\\times 10^{12}\\text{ km}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 126: নক্ষত্রের জীবনচক্র, চন্দ্রশেখর সীমা ও শোয়ার্জশিল্ড ব্যাসার্ধ (6 patterns)
  // =========================================================================
  126: [
    {
      id: 'as126-chandrasekhar-fate',
      label: 'ভর অনুযায়ী নক্ষত্রের চূড়ান্ত পরিণতি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            mass: '$1.1\\,M_\\odot$',
            ans: 'শ্বেত বামন (White Dwarf)',
            w: ['নিউট্রন তারকা', 'কৃষ্ণ বিবর', 'সুপারনোভা'],
            why: 'ভর চন্দ্রশেখর সীমা ($1.4\\,M_\\odot$)-এর কম হলে শ্বেত বামন হয়।',
          },
          {
            mass: '$2.2\\,M_\\odot$',
            ans: 'নিউট্রন তারকা (Neutron Star)',
            w: ['শ্বেত বামন', 'কৃষ্ণ বিবর', 'লোহিত দানব'],
            why: 'অবশিষ্ট ভর $1.4\\,M_\\odot$ থেকে $3\\,M_\\odot$-এর মধ্যে হলে নিউট্রন তারকা গঠিত হয়।',
          },
          {
            mass: '$5\\,M_\\odot$',
            ans: 'কৃষ্ণ বিবর (Black Hole)',
            w: ['শ্বেত বামন', 'নিউট্রন তারকা', 'কালো বামন'],
            why: 'অবশিষ্ট ভর $3\\,M_\\odot$-এর বেশি হলে কৃষ্ণ বিবরে পরিণত হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as126-p1',
          typeId: 126,
          formulaIndex: 0,
          formulaLabel: 'চন্দ্রশেখর সীমা ও পরিণতি',
          prompt: `কোনো নক্ষত্রের অবশিষ্ট ভর ${c.mass} হলে এর চূড়ান্ত পরিণতি কী হবে?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\le 1.4M_\\odot\\to\\text{শ্বেত বামন};\\; 1.4\\text{–}3M_\\odot\\to\\text{নিউট্রন};\\; >3M_\\odot\\to\\text{কৃষ্ণবিবর}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as126-rs-from-solar',
      label: 'সৌরভর থেকে শোয়ার্জশিল্ড ব্যাসার্ধ ($R_s$)',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([3, 4, 5, 8, 10], rng);
        const rs = (k * 2.95).toFixed(2);
        return buildSmartMcq({
          signature: 'as126-p2',
          typeId: 126,
          formulaIndex: 1,
          formulaLabel: 'শোয়ার্জশিল্ড ব্যাসার্ধ শর্টকাট',
          prompt: `একটি নক্ষত্রের ভর সূর্যের ভরের $${k}$ গুণ ($R_{s,\\odot} = 2.95\\text{ km}$)। এটি কৃষ্ণ বিবরে পরিণত হলে শোয়ার্জশিল্ড ব্যাসার্ধ $R_s$ কত হবে?`,
          correct: `$${rs}\\text{ km}$`,
          distractors: [
            `$${(k * 2.95 * 2).toFixed(2)}\\text{ km}$`,
            `$${(k * 2.95 / 2).toFixed(2)}\\text{ km}$`,
            `$${(k * 1.95).toFixed(2)}\\text{ km}$`,
          ],
          explanation: {
            formulaUsed: '$R_s = k \\times R_{s,\\odot} = k \\times 2.95\\text{ km}$',
            whyThisValue: 'শোয়ার্জশিল্ড ব্যাসার্ধ নক্ষত্রের ভরের সরাসরি সমানুপাতিক।',
            steps: [`$R_s = ${k} \\times 2.95 = ${rs}\\text{ km}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as126-solar-from-rs',
      label: '$R_s$ থেকে সৌরভর গুণিতক ($M/M_\\odot$)',
      generate: (stage, rng = Math.random) => {
        const k = pickOne([4, 6, 8, 10], rng);
        const rs = (k * 2.95).toFixed(2);
        return buildSmartMcq({
          signature: 'as126-p3',
          typeId: 126,
          formulaIndex: 2,
          formulaLabel: 'ঘটনা দিগন্ত থেকে সৌরভর',
          prompt: `একটি কৃষ্ণ বিবরের ঘটনা দিগন্তের ব্যাসার্ধ $${rs}\\text{ km}$ ($R_{s,\\odot} = 2.95\\text{ km}$)। নক্ষত্রটির ভর সূর্যের ভরের কত গুণ?`,
          correct: `$${k}$`,
          distractors: [`$${k / 2}$`, `$${k * 2}$`, `$${k + 2}$`],
          explanation: {
            formulaUsed: '$\\frac{M}{M_\\odot} = \\frac{R_s}{2.95\\text{ km}}$',
            whyThisValue: 'প্রদত্ত $R_s$-কে সূর্যের শোয়ার্জশিল্ড ব্যাসার্ধ $2.95\\text{ km}$ দিয়ে ভাগ করতে হবে।',
            steps: [`$\\frac{M}{M_\\odot} = \\frac{${rs}}{2.95} = ${k}$ গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as126-bh-diameter-trap',
      label: 'কৃষ্ণগহ্বরের ব্যাস ($D = 2R_s$ ফাঁদ!)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mExp: '4.5', rs: '6.67', d: '13.34' },
          { mExp: '9.0', rs: '13.34', d: '26.68' },
          { mExp: '3.0', rs: '4.45', d: '8.90' },
          { mExp: '6.0', rs: '8.89', d: '17.78' },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as126-p4',
          typeId: 126,
          formulaIndex: 3,
          formulaLabel: 'কৃষ্ণগহ্বরের ব্যাস ($2R_s$)',
          prompt: `একটি নক্ষত্রের ভর $${c.mExp}\\times 10^{30}\\text{ kg}$। এটি কৃষ্ণগহ্বরে পরিণত হলে এর **ব্যাস** কত হবে? ($G = 6.67\\times 10^{-11}$)`,
          correct: `$${c.d}\\text{ km}$`,
          distractors: [
            `$${c.rs}\\text{ km}$`,
            `$${(Number(c.rs) / 2).toFixed(2)}\\text{ km}$`,
            `$${(Number(c.d) * 2).toFixed(2)}\\text{ km}$`,
          ],
          explanation: {
            formulaUsed: '$R_s = \\frac{2GM}{c^2}, \\quad D = 2R_s$',
            whyThisValue: 'প্রশ্নে ব্যাসার্ধ নয়, ব্যাস চেয়েছে—তাই $R_s$-কে ২ দিয়ে গুণ করতে হবে।',
            steps: [`$R_s \\approx ${c.rs}\\text{ km} \\Rightarrow D = 2R_s \\approx ${c.d}\\text{ km}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as126-star-facts',
      label: 'নক্ষত্রের জ্বালানি, বিস্ফোরণ ও ধাপ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নক্ষত্রের শক্তির মূল জ্বালানি কোনটি?',
            ans: 'হাইড্রোজেন',
            w: ['হিলিয়াম', 'কার্বন', 'অক্সিজেন'],
            why: 'নক্ষত্রের কেন্দ্রে হাইড্রোজেন ফিউশন বিক্রিয়ায় হিলিয়াম ও বিপুল শক্তি তৈরি হয়।',
          },
          {
            q: 'ভারী নক্ষত্রের মৃত্যুর সময় প্রচণ্ড বিস্ফোরণকে কী বলে?',
            ans: 'সুপারনোভা (Supernova)',
            w: ['শ্বেত বামন', 'নেবুলা', 'প্রোটোস্টার'],
            why: 'জ্বালানি ফুরিয়ে গেলে ভারী নক্ষত্রের প্রচণ্ড বিস্ফোরণকে সুপারনোভা বলে।',
          },
          {
            q: 'পৃথিবীর নিকটতম নক্ষত্র কোনটি এবং বামন নক্ষত্র নক্ষত্রের কোন ধাপ?',
            ans: 'সূর্য ও শেষ ধাপ',
            w: ['প্রক্সিমা সেন্টারাই ও শেষ ধাপ', 'সূর্য ও প্রাথমিক ধাপ', 'শুক্র ও মধ্য ধাপ'],
            why: 'সূর্য পৃথিবীর নিকটতম নক্ষত্র এবং শ্বেত বামন হলো নক্ষত্রের জীবনচক্রের শেষ ধাপ।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as126-p5',
          typeId: 126,
          formulaIndex: 4,
          formulaLabel: 'নক্ষত্রের মূল তথ্য',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{জ্বালানি: H} \\;\\;|\\;\\; \\text{বিস্ফোরণ: সুপারনোভা} \\;\\;|\\;\\; \\text{বামন: শেষ ধাপ}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as126-rs-scale-ratio',
      label: 'দুটি কৃষ্ণগহ্বরের $R_s$ অনুপাত',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4, 5], rng);
        return buildSmartMcq({
          signature: 'as126-p6',
          typeId: 126,
          formulaIndex: 5,
          formulaLabel: 'শোয়ার্জশিল্ড ব্যাসার্ধের অনুপাত',
          prompt: `একটি কৃষ্ণগহ্বরের ভর অপরটির $${n}$ গুণ হলে তাদের শোয়ার্জশিল্ড ব্যাসার্ধের অনুপাত কত হবে?`,
          correct: `$${n} : 1$`,
          distractors: [`$${n * n} : 1$`, `$1 : ${n}$`, `$\\sqrt{${n}} : 1$`],
          explanation: {
            formulaUsed: '$R_s = \\frac{2GM}{c^2} \\Rightarrow R_s \\propto M$',
            whyThisValue: 'শোয়ার্জশিল্ড ব্যাসার্ধ ভরের সরাসরি প্রথম ঘাতের সমানুপাতিক।',
            steps: [`$\\frac{R_{s1}}{R_{s2}} = \\frac{M_1}{M_2} = ${n} : 1$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 127: হকিং বিকিরণ, পালসার, হিগস বোসন, বিটা ক্ষয় ও কৃত্রিম উপগ্রহ (6 patterns)
  // =========================================================================
  127: [
    {
      id: 'as127-stefan-t4',
      label: 'কৃষ্ণবস্তুর বিকিরণ হার ($P \\propto T^4$)',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([2, 3, 4], rng);
        const factor = Math.pow(n, 4);
        return buildSmartMcq({
          signature: 'as127-p1',
          typeId: 127,
          formulaIndex: 0,
          formulaLabel: 'স্টিফান-বোল্টজমান সূত্র',
          prompt: `একটি কৃষ্ণ বস্তুর পরম তাপমাত্রা $${n}$ গুণ বৃদ্ধি করলে এর বিকিরণ হার কত গুণ বৃদ্ধি পাবে?`,
          correct: `$${factor}$ গুণ`,
          distractors: [`$${n * n}$ গুণ`, `$${n * n * n}$ গুণ`, `$${n * 4}$ গুণ`],
          explanation: {
            formulaUsed: '$P = \\sigma T^4 \\Rightarrow \\frac{P_2}{P_1} = \\left(\\frac{T_2}{T_1}\\right)^4$',
            whyThisValue: 'বিকিরণ হার কেলভিন তাপমাত্রার চতুর্থ ঘাতের সমানুপাতিক।',
            steps: [`$\\frac{P_2}{P_1} = ${n}^4 = ${factor}$ গুণ।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as127-beta-decay',
      label: 'বিটা ($\\beta^-$) ক্ষয়ে $Z$ ও $A$-এর পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোনো পরমাণুর নিউক্লিয়াস থেকে একটি ঋণাত্মক বিটা ($\\beta^-$) কণা নির্গত হলে কী পরিবর্তন হয়?',
            ans: 'পারমাণবিক সংখ্যা $1$ বাড়ে, ভরসংখ্যা অপরিবর্তিত থাকে',
            w: [
              'পারমাণবিক সংখ্যা $1$ কমে, ভরসংখ্যা অপরিবর্তিত থাকে',
              'ভরসংখ্যা $1$ কমে, পারমাণবিক সংখ্যা স্থির থাকে',
              'পারমাণবিক সংখ্যা ও ভরসংখ্যা উভয়ই $1$ বাড়ে',
            ],
            why: '$n \\to p + e^- + \\bar{\\nu}_e$ প্রক্রিয়ায় প্রোটন ১ বাড়ে কিন্তু মোট নিউক্লিয়ন ($A$) স্থির থাকে।',
          },
          {
            q: 'চৌম্বক ক্ষেত্র দ্বারা বিচ্যুত হয় না কোন রশ্মি?',
            ans: 'গামা ($\\gamma$) রশ্মি',
            w: ['আলফা ($\\alpha$) কণা', 'বিটা ($\\beta$) কণা', 'প্রোটন স্রোত'],
            why: 'গামা রশ্মি আধানহীন তড়িৎ-চৌম্বক তরঙ্গ, তাই চৌম্বক ক্ষেত্রে বিচ্যুত হয় না।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as127-p2',
          typeId: 127,
          formulaIndex: 1,
          formulaLabel: 'তেজস্ক্রিয় কণা ও বিকিরণ',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\beta^-: Z \\to Z+1,\\; A \\text{ স্থির} \\;\\;|\\;\\; q_\\gamma = 0$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as127-hawking-wheeler',
      label: 'হকিং বিকিরণ ও ব্ল্যাক হোল নামকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কোয়ান্টাম ব্ল্যাক হোলের ঘটনা দিগন্ত থেকে নির্গত ক্ষীণ বিকিরণকে কী বলে?',
            ans: 'হকিং বিকিরণ',
            w: ['নিউট্রিনো বিকিরণ', 'কসমিক বিকিরণ', 'TOV লিমিট'],
            why: 'স্টিফেন হকিং-এর নামানুসারে এই কোয়ান্টাম বিকিরণকে হকিং বিকিরণ বলে।',
          },
          {
            q: '১৯৬৭ সালে "Black Hole" (কৃষ্ণ গহ্বর) নামকরণ/আবিষ্কারক হিসেবে পরিচিত কোন বিজ্ঞানী?',
            ans: 'জন হুইলার',
            w: ['এডুইন হাবল', 'আইজাক নিউটন', 'আর্নেস্ট রাদারফোর্ড'],
            why: 'আমেরিকান পদার্থবিজ্ঞানী জন হুইলার ১৯৬৭ সালে ব্ল্যাক হোল নামটি প্রচলন করেন।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as127-p3',
          typeId: 127,
          formulaIndex: 2,
          formulaLabel: 'কৃষ্ণগহ্বরের বিকিরণ ও ইতিহাস',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{হকিং বিকিরণ (স্টিফেন হকিং)} \\;\\;|\\;\\; \\text{নামকরণ: জন হুইলার}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as127-higgs',
      label: 'হিগস বোসন (ঈশ্বর কণা) ও হিগস প্রক্রিয়া',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'কণা পদার্থবিজ্ঞানে কোন কণাটি "ঈশ্বর কণা" (God Particle) নামে পরিচিত?',
            ans: 'হিগস বোসন',
            w: ['ফোটন', 'গ্লুওন', 'লেপ্টন'],
            why: 'হিগস বোসন কণাটি জনপ্রিয়ভাবে ঈশ্বর কণা নামে পরিচিত।',
          },
          {
            q: 'Higgs প্রক্রিয়া মূলত কোন ধরনের প্রক্রিয়া?',
            ans: 'ভর তৈরির প্রক্রিয়া',
            w: ['শক্তি তৈরির প্রক্রিয়া', 'বল তৈরির প্রক্রিয়া', 'ইলেকট্রন তৈরির প্রক্রিয়া'],
            why: 'হিগস ক্ষেত্রের সাথে মিথস্ক্রিয়ার মাধ্যমে মৌলিক কণাগুলো ভর লাভ করে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as127-p4',
          typeId: 127,
          formulaIndex: 3,
          formulaLabel: 'হিগস বোসন ও প্রক্রিয়া',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{হিগস বোসন (ঈশ্বর কণা)} \\to \\text{ভর তৈরির প্রক্রিয়া}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as127-pulsar',
      label: 'পালসার (রেডিও নিউট্রন তারকা)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'যেসব দ্রুত ঘূর্ণায়মান নিউট্রন তারকা রেডিও তরঙ্গ বিকিরণ করে তাদেরকে কী বলে?',
            ans: 'পালসার (Pulsar)',
            w: ['শ্বেত বামন', 'কৃষ্ণ গহ্বর', 'সুপারনোভা'],
            why: 'পালসার হলো চৌম্বক ও ঘূর্ণায়মান নিউট্রন তারকা যা স্পন্দিত রেডিও তরঙ্গ বিকিরণ করে।',
          },
          {
            q: 'পালসার মূলত কোন শ্রেণির নক্ষত্রের অবশিষ্টাংশ?',
            ans: 'নিউট্রন তারকা',
            w: ['শ্বেত বামন', 'লোহিত দানব', 'কৃষ্ণ বিবর'],
            why: 'পালসার এক ধরনের দ্রুত আবর্তনশীল নিউট্রন তারকা।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as127-p5',
          typeId: 127,
          formulaIndex: 4,
          formulaLabel: 'পালসার ও নিউট্রন তারকা',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{পালসার} = \\text{রেডিও তরঙ্গ বিকিরণকারী নিউট্রন তারকা}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'as127-satellite',
      label: 'কৃত্রিম উপগ্রহের ধরন ও কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'পৃথিবীর দুর্যোগ ব্যবস্থাপনা ও ঘূর্ণিঝড় পূর্বাভাসের জন্য কোন কৃত্রিম উপগ্রহ স্থাপন করা হয়?',
            ans: 'আবহাওয়া উপগ্রহ',
            w: ['সামরিক উপগ্রহ', 'মহাকাশ কেন্দ্র', 'পর্যবেক্ষক উপগ্রহ'],
            why: 'আবহাওয়া উপগ্রহ প্রাকৃতিক দুর্যোগ ও আবহাওয়ার পূর্বাভাসে ব্যবহৃত হয়।',
          },
          {
            q: 'প্রতিরক্ষামূলক পাহারা ও গোয়েন্দা পর্যবেক্ষণে কোন ধরনের কৃত্রিম উপগ্রহ ব্যবহৃত হয়?',
            ans: 'সামরিক উপগ্রহ',
            w: ['আবহাওয়া উপগ্রহ', 'যোগাযোগ উপগ্রহ', 'মহাকাশ কেন্দ্র'],
            why: 'প্রতিরক্ষা ও সামরিক পর্যবেক্ষণের জন্য সামরিক উপগ্রহ ব্যবহৃত হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'as127-p6',
          typeId: 127,
          formulaIndex: 5,
          formulaLabel: 'কৃত্রিম উপগ্রহের ব্যবহার',
          prompt: c.q,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\text{দুর্যোগ পূর্বাভাস} \\to \\text{আবহাওয়া উপগ্রহ}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
