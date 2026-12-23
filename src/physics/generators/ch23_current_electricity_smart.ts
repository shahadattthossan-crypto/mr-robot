import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

// ============================================================================
// CHAPTER 23 (PHYSICS 2ND PAPER CH 3): CURRENT ELECTRICITY — SMART PRACTICE
// 8 Types (72..79) × 6 calculator-free parametric patterns = 48 patterns.
// ============================================================================

const fmt = (n: number, maxDec = 2): string => {
  if (Number.isInteger(n)) return String(n);
  return Number(n.toFixed(maxDec)).toString();
};

const T72_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce72-s1',
    label: 'ইলেকট্রন প্রবাহের সময় t = ne/I',
    generate(stage, rng = Math.random) {
      const [n, iMa, ansCoeff] = pickOne([
        [20, 2, '1.6'],
        [40, 2, '3.2'],
        [50, 4, '2'],
        [25, 2, '2'],
        [30, 3, '1.6'],
        [60, 4, '2.4'],
      ], rng);
      const ans = `$${ansCoeff}\\times 10^{-15}\\text{ s}$`;
      const alt1 = `$${fmt(Number(ansCoeff) * 2)}\\times 10^{-15}\\text{ s}$`;
      const alt2 = `$${fmt(Number(ansCoeff) / 2)}\\times 10^{-15}\\text{ s}$`;
      const alt3 = `$${ansCoeff}\\times 10^{-16}\\text{ s}$`;
      return buildSmartMcq({
        signature: `ce72-s1-${n}-${iMa}`,
        typeId: 72,
        formulaIndex: 0,
        formulaLabel: 'ইলেকট্রন প্রবাহের সময় $t = \\frac{ne}{I}$',
        stage,
        prompt: `কোনো পরিবাহীর মধ্য দিয়ে $${n}$ টি ইলেকট্রন কত সময়ের জন্য প্রবাহিত হলে $${iMa}\\text{ mA}$ তড়িৎ প্রবাহ পাওয়া যাবে?`,
        correct: ans,
        distractors: [alt1, alt2, alt3],
        explanation: {
          formulaUsed: '$I = \\frac{Q}{t} = \\frac{ne}{t} \\Rightarrow t = \\frac{ne}{I}$',
          whyThisValue: `$t = \\frac{${n}\\times 1.6\\times 10^{-19}}{${iMa}\\times 10^{-3}} = ${ansCoeff}\\times 10^{-15}\\text{ s}$।`,
          steps: [
            `$I = ${iMa}\\text{ mA} = ${iMa}\\times 10^{-3}\\text{ A}$`,
            `$t = \\frac{${n}\\times 1.6\\times 10^{-19}}{${iMa}\\times 10^{-3}} = ${ansCoeff}\\times 10^{-15}\\text{ s}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce72-s2',
    label: 'মোট আধান Q = It',
    generate(stage, rng = Math.random) {
      const [I, mins] = pickOne([
        [2, 5],
        [4, 3],
        [5, 2],
        [3, 4],
        [6, 5],
        [5, 4],
      ], rng);
      const Q = I * mins * 60;
      return buildSmartMcq({
        signature: `ce72-s2-${I}-${mins}`,
        typeId: 72,
        formulaIndex: 0,
        formulaLabel: 'মোট চার্জ $Q = It$',
        stage,
        prompt: `একটি পরিবাহীর মধ্য দিয়ে $${I}\\text{ A}$ তড়িৎ $${mins}\\text{ মিনিট}$ ধরে প্রবাহিত হলে মোট কত কুলম্ব চার্জ প্রবাহিত হবে?`,
        correct: `$${Q}\\text{ C}$`,
        distractors: [`$${I * mins}\\text{ C}$`, `$${Q / 2}\\text{ C}$`, `$${Q * 2}\\text{ C}$`],
        explanation: {
          formulaUsed: '$Q = It$',
          whyThisValue: `$t = ${mins}\\times 60 = ${mins * 60}\\text{ s}$ হওয়ায় $Q = ${I}\\times ${mins * 60} = ${Q}\\text{ C}$।`,
          steps: [
            `$t = ${mins}\\text{ min} = ${mins * 60}\\text{ s}$`,
            `$Q = ${I}\\times ${mins * 60} = ${Q}\\text{ C}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce72-s3',
    label: 'তাড়নবেগ v_d = J/(ne)',
    generate(stage, rng = Math.random) {
      const [nCoeff, jCoeff, vdCoeff] = pickOne([
        [2, '3.2', 1],
        [5, '1.6', 0.2],
        [4, '3.2', 0.5],
        [2, '6.4', 2],
        [1, '4.8', 3],
      ], rng);
      const ans = `$${fmt(vdCoeff)}\\times 10^5\\text{ m s}^{-1}$`;
      return buildSmartMcq({
        signature: `ce72-s3-${nCoeff}-${jCoeff}`,
        typeId: 72,
        formulaIndex: 1,
        formulaLabel: 'তাড়নবেগ $v_d = \\frac{J}{ne}$',
        stage,
        prompt: `কোনো তারে মুক্ত ইলেকট্রনের ঘনত্ব $${nCoeff}\\times 10^{19}\\text{ m}^{-3}$ এবং প্রবাহ ঘনত্ব $${jCoeff}\\times 10^5\\text{ A m}^{-2}$ হলে ইলেকট্রনের তাড়নবেগ কত?`,
        correct: ans,
        distractors: [
          `$${fmt(vdCoeff * 2)}\\times 10^5\\text{ m s}^{-1}$`,
          `$${fmt(vdCoeff)}\\times 10^4\\text{ m s}^{-1}$`,
          `$${fmt(vdCoeff * 5)}\\times 10^5\\text{ m s}^{-1}$`,
        ],
        explanation: {
          formulaUsed: '$v_d = \\frac{J}{ne}$',
          whyThisValue: `$10^{19}\\times 10^{-19}=1$ কাটাকাটি হলে $v_d = \\frac{${jCoeff}\\times 10^5}{${nCoeff}\\times 1.6} = ${fmt(vdCoeff)}\\times 10^5\\text{ m s}^{-1}$।`,
          steps: [
            `$ne = (${nCoeff}\\times 10^{19})(1.6\\times 10^{-19}) = ${fmt(nCoeff * 1.6)}\\text{ C m}^{-3}$`,
            `$v_d = \\frac{${jCoeff}\\times 10^5}{${fmt(nCoeff * 1.6)}} = ${fmt(vdCoeff)}\\times 10^5\\text{ m s}^{-1}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce72-s4',
    label: 'ও’মের সূত্র R = V/I',
    generate(stage, rng = Math.random) {
      const [V, I] = pickOne([
        [6, 5],
        [12, 5],
        [9, 6],
        [15, 6],
        [18, 5],
        [24, 5],
      ], rng);
      const R = V / I;
      return buildSmartMcq({
        signature: `ce72-s4-${V}-${I}`,
        typeId: 72,
        formulaIndex: 2,
        formulaLabel: 'ও’মের সূত্র $R = \\frac{V}{I}$',
        stage,
        prompt: `একটি হেডলাইটের ফিলামেন্ট $${I}\\text{ A}$ তড়িৎ প্রবাহ বহন করে। এর দুই প্রান্তের বিভব পার্থক্য $${V}\\text{ V}$ হলে ফিলামেন্টের রোধ কত?`,
        correct: `$${fmt(R)}\\ \\Omega$`,
        distractors: [
          `$${fmt(V * I)}\\ \\Omega$`,
          `$${fmt(I / V)}\\ \\Omega$`,
          `$${fmt(R * 2)}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R = \\frac{V}{I}$',
          whyThisValue: `$R = \\frac{${V}}{${I}} = ${fmt(R)}\\ \\Omega$।`,
          steps: [`$R = \\frac{${V}\\text{ V}}{${I}\\text{ A}} = ${fmt(R)}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce72-s5',
    label: 'কিলোভোল্ট থেকে রোধ নির্ণয়',
    generate(stage, rng = Math.random) {
      const [kV, I] = pickOne([
        [1, 10],
        [2, 10],
        [1, 20],
        [3, 15],
        [2, 25],
      ], rng);
      const R = (kV * 1000) / I;
      return buildSmartMcq({
        signature: `ce72-s5-${kV}-${I}`,
        typeId: 72,
        formulaIndex: 2,
        formulaLabel: 'একক রূপান্তরসহ $R = \\frac{V}{I}$',
        stage,
        prompt: `একটি বৈদ্যুতিক যন্ত্রের প্রান্তদ্বয়ে $${kV}\\text{ kV}$ বিভব প্রয়োগে $${I}\\text{ A}$ তড়িৎ প্রবাহিত হলে এর রোধ কত?`,
        correct: `$${R}\\ \\Omega$`,
        distractors: [`$${R / 10}\\ \\Omega$`, `$${R * 10}\\ \\Omega$`, `$${kV * I}\\ \\Omega$`],
        explanation: {
          formulaUsed: '$R = \\frac{V}{I}$ ($1\\text{ kV} = 1000\\text{ V}$)',
          whyThisValue: `$V = ${kV * 1000}\\text{ V}$ হওয়ায় $R = \\frac{${kV * 1000}}{${I}} = ${R}\\ \\Omega$।`,
          steps: [
            `$V = ${kV}\\text{ kV} = ${kV * 1000}\\text{ V}$`,
            `$R = \\frac{${kV * 1000}}{${I}} = ${R}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce72-s6',
    label: 'ও’মের সূত্রের সীমাবদ্ধতা ও প্রমিত রূপ',
    generate(stage, rng = Math.random) {
      const [prompt, correct, d1, d2, d3, why] = pickOne([
        [
          'স্থির তাপমাত্রায় ও’মের সূত্রের প্রমিত গাণিতিক বিবৃতি কোনটি?',
          '$I \\propto V$',
          '$V \\propto I$',
          '$R \\propto I$',
          '$I \\propto R$',
          'বিভব পার্থক্য ($V$) কারণ এবং প্রবাহ ($I$) ফল; তাই ও’মের সূত্র হলো $I \\propto V$।',
        ],
        [
          'নিচের কোন উপাদানটির ক্ষেত্রে ও’মের সূত্র প্রযোজ্য নয়?',
          'অর্ধপরিবাহী ও ধারক',
          'তামার তার',
          'নাইক্রোম তার',
          'অ্যালুমিনিয়াম তার',
          'অর্ধপরিবাহী (ডায়োড/ট্রানজিস্টর) ও ধারক নন-ওহমিক উপাদান; এদের $I$-$V$ লেখচিত্র সরলরেখা নয়।',
        ],
        [
          'তাপমাত্রা স্থির রেখে কোনো পরিবাহীর দুই প্রান্তের বিভব পার্থক্য $3$-গুণ করলে প্রবাহমাত্রা ও রোধ যথাক্রমে কী হবে?',
          'প্রবাহ $3$-গুণ হবে, রোধ অপরিবর্তিত থাকবে',
          'প্রবাহ ও রোধ উভয়ই $3$-গুণ হবে',
          'প্রবাহ অপরিবর্তিত, রোধ $3$-গুণ হবে',
          'প্রবাহ এক-তৃতীয়াংশ, রোধ অপরিবর্তিত থাকবে',
          '$I \\propto V$ হওয়ায় প্রবাহ $3$-গুণ হয়, কিন্তু রোধ $R$ বিভবের উপর নির্ভর করে না।',
        ],
      ], rng);
      return buildSmartMcq({
        signature: `ce72-s6-${prompt.length}`,
        typeId: 72,
        formulaIndex: 2,
        formulaLabel: 'ও’মের সূত্রের ধারণাগত ট্র্যাপ',
        stage,
        prompt,
        correct,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: '$I \\propto V$ (স্থির তাপমাত্রায় ধাতব পরিবাহীতে)',
          whyThisValue: why,
          steps: [why],
        },
        rng,
      });
    },
  },
];

const T73_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce73-s1',
    label: 'টেনে n-গুণ করলে R\' = n²R',
    generate(stage, rng = Math.random) {
      const [R, n] = pickOne([
        [5, 3],
        [6, 3],
        [9, 3],
        [4, 2],
        [5, 4],
        [8, 3],
        [10, 2],
        [3, 4],
      ], rng);
      const ans = n * n * R;
      return buildSmartMcq({
        signature: `ce73-s1-${R}-${n}`,
        typeId: 73,
        formulaIndex: 1,
        formulaLabel: 'সম-আয়তনে প্রসারণ $R\' = n^2 R$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের একটি তামার তারকে আয়তন অপরিবর্তিত রেখে টেনে $${n}$-গুণ লম্বা করা হলে নতুন রোধ কত হবে?`,
        correct: `$${ans}\\ \\Omega$`,
        distractors: [`$${n * R}\\ \\Omega$`, `$${R / n === Math.floor(R / n) ? R / n : fmt(R / n)}\\ \\Omega$`, `$${ans + R}\\ \\Omega$`],
        explanation: {
          formulaUsed: '$R\' = n^2 R$',
          whyThisValue: `আয়তন স্থির রেখে দৈর্ঘ্য $${n}$-গুণ করলে $A$ কমে $\\frac{1}{${n}}$-গুণ হয়, তাই $R' = ${n}^2\\times ${R} = ${ans}\\ \\Omega$।`,
          steps: [`$R' = ${n}^2 \\times ${R} = ${n * n}\\times ${R} = ${ans}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce73-s2',
    label: 'দৈর্ঘ্য ও ব্যাস উভয় k-গুণ',
    generate(stage, rng = Math.random) {
      const [R, k] = pickOne([
        [6, 3],
        [8, 2],
        [12, 3],
        [10, 2],
        [16, 4],
        [15, 3],
      ], rng);
      const ans = R / k;
      return buildSmartMcq({
        signature: `ce73-s2-${R}-${k}`,
        typeId: 73,
        formulaIndex: 1,
        formulaLabel: 'দৈর্ঘ্য ও ব্যাস উভয় $k$-গুণ: $R\' = R/k$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধবিশিষ্ট একটি তারের দৈর্ঘ্য এবং ব্যাস উভয়ই $${k}$-গুণ করা হলে নতুন রোধ কত হবে?`,
        correct: `$${ans}\\ \\Omega$`,
        distractors: [`$${R * k}\\ \\Omega$`, `$${R}\\ \\Omega$`, `$${fmt(R / (k * k))}\\ \\Omega$`],
        explanation: {
          formulaUsed: '$R \\propto \\frac{L}{d^2} \\Rightarrow R\' = \\frac{k}{k^2}R = \\frac{R}{k}$',
          whyThisValue: `দৈর্ঘ্য ও ব্যাস উভয়ই $${k}$-গুণ হলে $R' = \\frac{${R}}{${k}} = ${ans}\\ \\Omega$।`,
          steps: [`$R' = \\frac{${k}}{${k}^2}\\times ${R} = \\frac{${R}}{${k}} = ${ans}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce73-s3',
    label: 'সমান রোধে ব্যাসের অনুপাত √(L₁/L₂)',
    generate(stage, rng = Math.random) {
      const [l1, l2, d1, d2] = pickOne([
        [1, 16, 1, 4],
        [4, 9, 2, 3],
        [4, 1, 2, 1],
        [9, 16, 3, 4],
        [1, 25, 1, 5],
        [9, 4, 3, 2],
      ], rng);
      return buildSmartMcq({
        signature: `ce73-s3-${l1}-${l2}`,
        typeId: 73,
        formulaIndex: 1,
        formulaLabel: 'সমান রোধে $\\frac{d_1}{d_2} = \\sqrt{\\frac{L_1}{L_2}}$',
        stage,
        prompt: `একই উপাদানের দুটি তারের রোধ সমান। তার দুটির দৈর্ঘ্যের অনুপাত $${l1}:${l2}$ হলে তাদের ব্যাসের অনুপাত কত?`,
        correct: `$${d1}:${d2}$`,
        distractors: [`$${l1}:${l2}$`, `$${d2}:${d1}$`, `$${l2}:${l1}$`],
        explanation: {
          formulaUsed: '$R_1 = R_2 \\Rightarrow \\frac{d_1}{d_2} = \\sqrt{\\frac{L_1}{L_2}}$',
          whyThisValue: `$\\frac{d_1}{d_2} = \\sqrt{\\frac{${l1}}{${l2}}} = ${d1}:${d2}$।`,
          steps: [
            `$\\frac{L_1}{d_1^2} = \\frac{L_2}{d_2^2} \\Rightarrow \\frac{d_1}{d_2} = \\sqrt{\\frac{L_1}{L_2}}$`,
            `$d_1 : d_2 = \\sqrt{${l1}} : \\sqrt{${l2}} = ${d1}:${d2}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce73-s4',
    label: 'আপেক্ষিক রোধ ρ = RA/L',
    generate(stage, rng = Math.random) {
      const [R, L, aExp] = pickOne([
        [2, 2, -2],
        [4, 2, -3],
        [6, 3, -2],
        [5, 5, -4],
        [8, 4, -3],
      ], rng);
      const coeff = R / L;
      const ans = `$${coeff}\\times 10^{${aExp}}\\ \\Omega\\cdot\\text{m}$`;
      return buildSmartMcq({
        signature: `ce73-s4-${R}-${L}-${aExp}`,
        typeId: 73,
        formulaIndex: 0,
        formulaLabel: 'আপেক্ষিক রোধ $\\rho = \\frac{RA}{L}$',
        stage,
        prompt: `একটি তারের রোধ $${R}\\ \\Omega$, দৈর্ঘ্য $${L}\\text{ m}$ এবং প্রস্থচ্ছেদের ক্ষেত্রফল $1\\times 10^{${aExp}}\\text{ m}^2$ হলে তারটির আপেক্ষিক রোধ কত?`,
        correct: ans,
        distractors: [
          `$${R * L}\\times 10^{${aExp}}\\ \\Omega\\cdot\\text{m}$`,
          `$${coeff}\\times 10^{${aExp - 1}}\\ \\Omega\\cdot\\text{m}$`,
          `$${coeff * 2}\\times 10^{${aExp}}\\ \\Omega\\cdot\\text{m}$`,
        ],
        explanation: {
          formulaUsed: '$\\rho = \\frac{RA}{L}$',
          whyThisValue: `$\\rho = \\frac{${R}\\times 10^{${aExp}}}{${L}} = ${coeff}\\times 10^{${aExp}}\\ \\Omega\\cdot\\text{m}$।`,
          steps: [`$\\rho = \\frac{${R}\\times 1\\times 10^{${aExp}}}{${L}} = ${coeff}\\times 10^{${aExp}}\\ \\Omega\\cdot\\text{m}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce73-s5',
    label: 'পরিবাহিতা G = 1/R',
    generate(stage, rng = Math.random) {
      const [R, G] = pickOne([
        [2, '0.5'],
        [4, '0.25'],
        [5, '0.2'],
        [10, '0.1'],
        [8, '0.125'],
      ], rng);
      return buildSmartMcq({
        signature: `ce73-s5-${R}`,
        typeId: 73,
        formulaIndex: 0,
        formulaLabel: 'পরিবাহিতা $G = \\frac{1}{R}$',
        stage,
        prompt: `কোনো পরিবাহকের রোধ $${R}\\ \\Omega$ হলে এর পরিবাহিতা (Conductance) কত?`,
        correct: `$${G}\\text{ S}$`,
        distractors: [`$${R}\\text{ S}$`, `$${R * 2}\\text{ S}$`, `$${fmt(Number(G) * 2)}\\text{ S}$`],
        explanation: {
          formulaUsed: '$G = \\frac{1}{R}\\text{ (একক: S বা }\\Omega^{-1}\\text{)}$',
          whyThisValue: `$G = \\frac{1}{${R}} = ${G}\\text{ S}$।`,
          steps: [`$G = \\frac{1}{${R}\\ \\Omega} = ${G}\\text{ S}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce73-s6',
    label: 'আপেক্ষিক রোধ (ρ) অপরিবর্তিত ট্র্যাপ',
    generate(stage, rng = Math.random) {
      const [rhoVal, mult] = pickOne([
        ['1.7\\times 10^{-8}', 'দ্বিগুণ'],
        ['10^{-7}', 'তিনগুণ'],
        ['0.105', 'চারগুণ'],
        ['2.5\\times 10^{-8}', 'অর্ধেক'],
      ], rng);
      return buildSmartMcq({
        signature: `ce73-s6-${rhoVal}-${mult}`,
        typeId: 73,
        formulaIndex: 0,
        formulaLabel: 'আপেক্ষিক রোধের অপরিবর্তনীয়তা',
        stage,
        prompt: `একটি তামার তারের আপেক্ষিক রোধ $${rhoVal}\\ \\Omega\\cdot\\text{m}$। স্থির তাপমাত্রায় তারটির দৈর্ঘ্য ${mult} ও ব্যাস অর্ধেক করলে আপেক্ষিক রোধ কত হবে?`,
        correct: `$${rhoVal}\\ \\Omega\\cdot\\text{m}$ (একই থাকবে)`,
        distractors: [
          `পূর্বের $2$-গুণ হবে`,
          `পূর্বের $4$-গুণ হবে`,
          `পূর্বের অর্ধেক হবে`,
        ],
        explanation: {
          formulaUsed: '$\\rho$ কেবল উপাদান ও তাপমাত্রার উপর নির্ভর করে',
          whyThisValue: 'দৈর্ঘ্য, ব্যাস বা ক্ষেত্রফল বদলালেও উপাদান ও তাপমাত্রা স্থির থাকলে আপেক্ষিক রোধ $\\rho$ একই থাকে।',
          steps: ['উপাদান ও তাপমাত্রা অপরিবর্তিত থাকায় $\\rho$ বদলাবে না।'],
        },
        rng,
      });
    },
  },
];

const T74_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce74-s1',
    label: 'কালার কোড (B B ROY)',
    generate(stage, rng = Math.random) {
      const [c1, c2, c3, ans, d1, d2, d3, formulaTxt] = pickOne([
        ['লাল', 'লাল', 'বাদামী', '$220\\ \\Omega$', '$240\\ \\Omega$', '$470\\ \\Omega$', '$22\\ \\Omega$', '$(22)\\times 10^1 = 220\\ \\Omega$'],
        ['বাদামী', 'কালো', 'লাল', '$1000\\ \\Omega$', '$100\\ \\Omega$', '$10\\ \\Omega$', '$10000\\ \\Omega$', '$(10)\\times 10^2 = 1000\\ \\Omega$'],
        ['লাল', 'সবুজ', 'কমলা', '$25\\text{ k}\\Omega$', '$2.5\\text{ k}\\Omega$', '$250\\ \\Omega$', '$25\\ \\Omega$', '$(25)\\times 10^3 = 25\\text{ k}\\Omega$'],
        ['সাদা', 'বাদামী', 'কালো', '$91\\ \\Omega$', '$910\\ \\Omega$', '$90\\ \\Omega$', '$19\\ \\Omega$', '$(91)\\times 10^0 = 91\\ \\Omega$'],
        ['হলুদ', 'বেগুনি', 'লাল', '$4.7\\text{ k}\\Omega$', '$470\\ \\Omega$', '$47\\text{ k}\\Omega$', '$47\\ \\Omega$', '$(47)\\times 10^2 = 4.7\\text{ k}\\Omega$'],
        ['কমলা', 'কমলা', 'বাদামী', '$330\\ \\Omega$', '$33\\ \\Omega$', '$3.3\\text{ k}\\Omega$', '$300\\ \\Omega$', '$(33)\\times 10^1 = 330\\ \\Omega$'],
      ], rng);
      return buildSmartMcq({
        signature: `ce74-s1-${c1}-${c2}-${c3}`,
        typeId: 74,
        formulaIndex: 0,
        formulaLabel: 'কালার কোড $R = (10a+b)\\times 10^c$',
        stage,
        prompt: `একটি কার্বন রোধকের গায়ে যথাক্রমে ${c1}, ${c2} এবং ${c3} রঙের ব্যান্ড আছে। রোধটির মান কত?`,
        correct: ans,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: 'B B ROY G B V G W ($0..9$), $R = (10a+b)\\times 10^c$',
          whyThisValue: `${c1}, ${c2}, ${c3} এর কোড বসালে ${formulaTxt}।`,
          steps: [`$R = ${formulaTxt.replace(/\$/g, '')}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce74-s2',
    label: 'সমবাহু ত্রিভুজের এক বাহুতে তুল্যরোধ (2R/9)',
    generate(stage, rng = Math.random) {
      const [R, ansStr, d1, d2, d3] = pickOne([
        [3, '$\\frac{2}{3}\\ \\Omega$', '$1\\ \\Omega$', '$2\\ \\Omega$', '$\\frac{3}{2}\\ \\Omega$'],
        [9, '$2\\ \\Omega$', '$3\\ \\Omega$', '$6\\ \\Omega$', '$4.5\\ \\Omega$'],
        [18, '$4\\ \\Omega$', '$6\\ \\Omega$', '$12\\ \\Omega$', '$9\\ \\Omega$'],
        [27, '$6\\ \\Omega$', '$9\\ \\Omega$', '$18\\ \\Omega$', '$3\\ \\Omega$'],
        [36, '$8\\ \\Omega$', '$12\\ \\Omega$', '$24\\ \\Omega$', '$6\\ \\Omega$'],
      ], rng);
      return buildSmartMcq({
        signature: `ce74-s2-${R}`,
        typeId: 74,
        formulaIndex: 1,
        formulaLabel: 'সমবাহু ত্রিভুজ শর্টকাট $R_{eq} = \\frac{2R}{9}$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের একটি সুষম তারকে বাঁকিয়ে সমবাহু ত্রিভুজ তৈরি করা হলো। এর যেকোনো একটি বাহুর দুই প্রান্তের তুল্য রোধ কত?`,
        correct: ansStr,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: '$R_{eq} = \\frac{2R}{9}$',
          whyThisValue: `প্রতি বাহু $R/3$; এক বাহু ও বাকি দুই বাহু ($2R/3$) সমান্তরালে থাকায় $R_{eq} = \\frac{2\\times ${R}}{9} = ${ansStr.replace(/\$/g, '')}$।`,
          steps: [
            `প্রতি বাহুর রোধ $= \\frac{${R}}{3}\\ \\Omega$`,
            `$R_{eq} = \\frac{2R}{9} = \\frac{2\\times ${R}}{9} = ${ansStr.replace(/\$/g, '')}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce74-s3',
    label: 'তার n-খণ্ডে কেটে সমান্তরালে R/n²',
    generate(stage, rng = Math.random) {
      const [R, n] = pickOne([
        [12, 2],
        [6, 2],
        [20, 2],
        [18, 3],
        [36, 3],
        [32, 4],
      ], rng);
      const ans = R / (n * n);
      return buildSmartMcq({
        signature: `ce74-s3-${R}-${n}`,
        typeId: 74,
        formulaIndex: 1,
        formulaLabel: 'সমান $n$ খণ্ড সমান্তরালে $R_{eq} = \\frac{R}{n^2}$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের একটি তারকে সমান $${n}$ ভাগে কেটে টুকরাগুলোকে সমান্তরালে যুক্ত করলে তুল্য রোধ কত হবে?`,
        correct: `$${fmt(ans)}\\ \\Omega$`,
        distractors: [
          `$${fmt(R / n)}\\ \\Omega$`,
          `$${R}\\ \\Omega$`,
          `$${R * n}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R_{eq} = \\frac{R}{n^2}$',
          whyThisValue: `প্রতিটি খণ্ডের রোধ $\\frac{R}{${n}}$ এবং $${n}$টি সমান্তরালে হলে $R_{eq} = \\frac{${R}}{${n}^2} = ${fmt(ans)}\\ \\Omega$।`,
          steps: [`$R_{eq} = \\frac{${R}}{${n}^2} = ${fmt(ans)}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce74-s4',
    label: 'শ্রেণি ও সমান্তরাল তুল্যরোধ থেকে রোধদ্বয়',
    generate(stage, rng = Math.random) {
      const [r1, r2] = pickOne([
        [20, 5],
        [12, 4],
        [6, 3],
        [12, 6],
        [15, 10],
        [30, 15],
      ], rng);
      const rs = r1 + r2;
      const rp = (r1 * r2) / (r1 + r2);
      return buildSmartMcq({
        signature: `ce74-s4-${r1}-${r2}`,
        typeId: 74,
        formulaIndex: 2,
        formulaLabel: '$R_s = R_1+R_2$ ও $R_p = \\frac{R_1 R_2}{R_1+R_2}$',
        stage,
        prompt: `দুটি রোধের শ্রেণি ও সমান্তরাল সমবায়ের তুল্য রোধ যথাক্রমে $${rs}\\ \\Omega$ এবং $${rp}\\ \\Omega$ হলে রোধ দুটির মান কত?`,
        correct: `$${r1}\\ \\Omega$ ও $${r2}\\ \\Omega$`,
        distractors: [
          `$${rs - 2}\\ \\Omega$ ও $2\\ \\Omega$`,
          `$${r1 + 2}\\ \\Omega$ ও $${Math.max(1, r2 - 2)}\\ \\Omega$`,
          `$${r1 - 1}\\ \\Omega$ ও $${r2 + 1}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R_1 + R_2 = R_s,\\quad R_1 R_2 = R_s R_p$',
          whyThisValue: `$${r1}+${r2}=${rs}$ এবং $\\frac{${r1}\\times ${r2}}{${rs}}=${rp}\\ \\Omega$।`,
          steps: [
            `অপশন টেস্ট: $${r1}+${r2}=${rs}\\ \\Omega$`,
            `$R_p = \\frac{${r1}\\times ${r2}}{${r1}+${r2}} = ${rp}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce74-s5',
    label: 'টেনে দ্বিগুণ করে কেটে সমান্তরালে',
    generate(stage, rng = Math.random) {
      const [R, nCut] = pickOne([
        [10, 2],
        [30, 4],
        [20, 2],
        [40, 4],
        [12, 2],
      ], rng);
      const stretched = 4 * R;
      const ans = stretched / (nCut * nCut);
      return buildSmartMcq({
        signature: `ce74-s5-${R}-${nCut}`,
        typeId: 74,
        formulaIndex: 1,
        formulaLabel: 'প্রসারণ + খণ্ডন: $R_{eq} = \\frac{n_{\\text{stretch}}^2 R}{n_{\\text{cut}}^2}$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের একটি তারকে টেনে দৈর্ঘ্য দ্বিগুণ (আয়তন স্থির) করে সমান $${nCut}$ অংশে কেটে সমান্তরালে যুক্ত করলে তুল্য রোধ কত হবে?`,
        correct: `$${fmt(ans)}\\ \\Omega$`,
        distractors: [
          `$${fmt(ans * 2)}\\ \\Omega$`,
          `$${fmt(ans / 2)}\\ \\Omega$`,
          `$${stretched}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R\' = 2^2 R = 4R,\\quad R_{eq} = \\frac{R\'}{n^2}$',
          whyThisValue: `টেনে দ্বিগুণ করলে $R'=${stretched}\\ \\Omega$; এরপর $${nCut}$ ভাগে কেটে সমান্তরালে হলে $R_{eq}=\\frac{${stretched}}{${nCut}^2}=${fmt(ans)}\\ \\Omega$।`,
          steps: [
            `টেনে দ্বিগুণ করার পর $R' = 4\\times ${R} = ${stretched}\\ \\Omega$`,
            `$${nCut}$ সমান খণ্ড সমান্তরালে: $R_{eq} = \\frac{${stretched}}{${nCut * nCut}} = ${fmt(ans)}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce74-s6',
    label: 'সমান্তরালে 0 Ω বা ক্ষুদ্রতম রোধের ট্র্যাপ',
    generate(stage, rng = Math.random) {
      const [prompt, correct, d1, d2, d3, why] = pickOne([
        [
          'সমান্তরালে সংযুক্ত $10\\text{ M}\\Omega$, $1\\text{ k}\\Omega$, $100\\ \\Omega$ এবং $0\\ \\Omega$ রোধের তুল্য রোধ কত?',
          '$0\\ \\Omega$',
          '$100\\ \\Omega$',
          '$1\\text{ k}\\Omega$',
          '$10\\text{ M}\\Omega$',
          'সমান্তরালে একটি $0\\ \\Omega$ (শর্ট সার্কিট) শাখা থাকলে সব প্রবাহ ঐ পথে যায়, তাই তুল্য রোধ $0\\ \\Omega$।',
        ],
        [
          '$15\\ \\Omega$ এবং $1000\\ \\Omega$ রোধ দুটি সমান্তরালে সংযুক্ত থাকলে তুল্য রোধ $R_p$-এর জন্য কোনটি সঠিক?',
          '$R_p < 15\\ \\Omega$',
          '$R_p = 15\\ \\Omega$',
          '$15\\ \\Omega < R_p < 1000\\ \\Omega$',
          '$R_p > 1000\\ \\Omega$',
          'সমান্তরাল সমবায়ে তুল্য রোধ সর্বদা সমবায়ের ক্ষুদ্রতম রোধটির ($15\\ \\Omega$) চেয়েও কম হয়।',
        ],
        [
          'একটি কার্বন রোধকের চতুর্থ ব্যান্ড সোনালী (Gold) হলে এর সহনশীলতা (Tolerance) কত?',
          '$\\pm 5\\%$',
          '$\\pm 10\\%$',
          '$\\pm 20\\%$',
          '$\\pm 2\\%$',
          '৪র্থ ব্যান্ডে সোনালী $= \\pm 5\\%$, রূপালী $= \\pm 10\\%$, এবং রঙহীন $= \\pm 20\\%$।',
        ],
      ], rng);
      return buildSmartMcq({
        signature: `ce74-s6-${prompt.length}`,
        typeId: 74,
        formulaIndex: 2,
        formulaLabel: 'সমান্তরাল ও টলারেন্স ট্র্যাপ',
        stage,
        prompt,
        correct,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: '$R_p < R_{\\min}$; Gold $= \\pm 5\\%$, Silver $= \\pm 10\\%$',
          whyThisValue: why,
          steps: [why],
        },
        rng,
      });
    },
  },
];

const T75_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce75-s1',
    label: 'অভ্যন্তরীণ রোধ r = R(E-V)/V',
    generate(stage, rng = Math.random) {
      const [E, V, R, r] = pickOne([
        [2, 1.6, 10, 2.5],
        [12, 6, 5, 5],
        [10, 8, 4, 1],
        [6, 5, 10, 2],
        [15, 12, 8, 2],
        [9, 6, 4, 2],
      ], rng);
      return buildSmartMcq({
        signature: `ce75-s1-${E}-${V}-${R}`,
        typeId: 75,
        formulaIndex: 0,
        formulaLabel: 'অভ্যন্তরীণ রোধ $r = R\\left(\\frac{E-V}{V}\\right)$',
        stage,
        prompt: `একটি কোষের তড়িচ্চালক বল $${E}\\text{ V}$। এর দুই প্রান্তে $${R}\\ \\Omega$ রোধ যুক্ত করলে প্রান্তীয় বিভব $${V}\\text{ V}$ হয়। কোষটির অভ্যন্তরীণ রোধ কত?`,
        correct: `$${fmt(r)}\\ \\Omega$`,
        distractors: [
          `$${fmt(r * 2)}\\ \\Omega$`,
          `$${fmt(r / 2)}\\ \\Omega$`,
          `$${fmt(E - V)}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$r = R\\left(\\frac{E-V}{V}\\right)$',
          whyThisValue: `$r = ${R}\\times\\frac{${E}-${V}}{${V}} = ${fmt(r)}\\ \\Omega$।`,
          steps: [`$r = ${R}\\times\\frac{${fmt(E - V)}}{${V}} = ${fmt(r)}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce75-s2',
    label: 'কোষ থেকে প্রবাহ I = E/(R+r)',
    generate(stage, rng = Math.random) {
      const [E, r, R] = pickOne([
        [1.5, 1.5, 6],
        [1.5, 2, 10],
        [12, 1, 5],
        [6, 0.5, 5.5],
        [9, 1, 8],
        [3, 1, 5],
      ], rng);
      const I = E / (R + r);
      return buildSmartMcq({
        signature: `ce75-s2-${E}-${r}-${R}`,
        typeId: 75,
        formulaIndex: 0,
        formulaLabel: 'কোষের তড়িৎ প্রবাহ $I = \\frac{E}{R+r}$',
        stage,
        prompt: `$${E}\\text{ V}$ তড়িচ্চালক বল এবং $${r}\\ \\Omega$ অভ্যন্তরীণ রোধের একটি কোষের প্রান্তদ্বয়ে $${R}\\ \\Omega$ রোধ যুক্ত করলে প্রবাহ কত হবে?`,
        correct: `$${fmt(I, 3)}\\text{ A}$`,
        distractors: [
          `$${fmt(E / R, 3)}\\text{ A}$`,
          `$${fmt(I * 2, 3)}\\text{ A}$`,
          `$${fmt(I / 2, 3)}\\text{ A}$`,
        ],
        explanation: {
          formulaUsed: '$I = \\frac{E}{R+r}$',
          whyThisValue: `$I = \\frac{${E}}{${R}+${r}} = ${fmt(I, 3)}\\text{ A}$।`,
          steps: [`$I = \\frac{${E}}{${R + r}} = ${fmt(I, 3)}\\text{ A}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce75-s3',
    label: 'প্রান্তীয় বিভব V = E - Ir',
    generate(stage, rng = Math.random) {
      const [E, r, R] = pickOne([
        [1.4, 0.2, 2.6],
        [12, 0.5, 5.5],
        [10, 1, 4],
        [6, 0.5, 2.5],
        [15, 1, 2],
      ], rng);
      const I = E / (R + r);
      const V = I * R;
      return buildSmartMcq({
        signature: `ce75-s3-${E}-${r}-${R}`,
        typeId: 75,
        formulaIndex: 0,
        formulaLabel: 'প্রান্তীয় বিভব $V = \\frac{ER}{R+r}$',
        stage,
        prompt: `$${E}\\text{ V}$ তড়িচ্চালক বল ও $${r}\\ \\Omega$ অভ্যন্তরীণ রোধের কোষকে $${R}\\ \\Omega$ রোধের সাথে যুক্ত করলে প্রান্তীয় বিভব পার্থক্য কত?`,
        correct: `$${fmt(V)}\\text{ V}$`,
        distractors: [
          `$${fmt(E)}\\text{ V}$`,
          `$${fmt(E - V)}\\text{ V}$`,
          `$${fmt(V - 0.5 > 0 ? V - 0.5 : V + 0.5)}\\text{ V}$`,
        ],
        explanation: {
          formulaUsed: '$I = \\frac{E}{R+r},\\quad V = IR = E - Ir$',
          whyThisValue: `$I = \\frac{${E}}{${fmt(R + r)}} = ${fmt(I)}\\text{ A} \\Rightarrow V = ${fmt(I)}\\times ${R} = ${fmt(V)}\\text{ V}$।`,
          steps: [
            `$I = \\frac{${E}}{${R}+${r}} = ${fmt(I)}\\text{ A}$`,
            `$V = IR = ${fmt(I)}\\times ${R} = ${fmt(V)}\\text{ V}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce75-s4',
    label: 'বিভব বিভাজন (Voltage Divider)',
    generate(stage, rng = Math.random) {
      const [Vtot, r1, r2] = pickOne([
        [100, 400, 100],
        [24, 8, 4],
        [30, 6, 4],
        [50, 15, 10],
        [60, 20, 10],
      ], rng);
      const v2 = (Vtot * r2) / (r1 + r2);
      return buildSmartMcq({
        signature: `ce75-s4-${Vtot}-${r1}-${r2}`,
        typeId: 75,
        formulaIndex: 2,
        formulaLabel: 'বিভব বিভাজন $V_2 = \\frac{R_2}{R_1+R_2}V$',
        stage,
        prompt: `$${Vtot}\\text{ V}$ উৎসের সাথে $${r1}\\ \\Omega$ ও $${r2}\\ \\Omega$ দুটি রোধ শ্রেণিতে যুক্ত আছে। $${r2}\\ \\Omega$ রোধের দুই প্রান্তে বিভব পার্থক্য কত?`,
        correct: `$${fmt(v2)}\\text{ V}$`,
        distractors: [
          `$${fmt(Vtot - v2)}\\text{ V}$`,
          `$${fmt(Vtot / 2)}\\text{ V}$`,
          `$${fmt(v2 / 2)}\\text{ V}$`,
        ],
        explanation: {
          formulaUsed: '$V_2 = \\frac{R_2}{R_1 + R_2} V$',
          whyThisValue: `$V_2 = \\frac{${r2}}{${r1}+${r2}}\\times ${Vtot} = ${fmt(v2)}\\text{ V}$।`,
          steps: [`$V_2 = \\frac{${r2}}{${r1 + r2}}\\times ${Vtot} = ${fmt(v2)}\\text{ V}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce75-s5',
    label: 'প্রবাহ বিভাজন (Current Divider)',
    generate(stage, rng = Math.random) {
      const [V, r1, r2, rSer] = pickOne([
        [24, 6, 12, 4],
        [18, 6, 12, 2],
        [20, 3, 6, 3],
        [36, 6, 12, 5],
      ], rng);
      const rp = (r1 * r2) / (r1 + r2);
      const itot = V / (rp + rSer);
      const i1 = (itot * r2) / (r1 + r2);
      return buildSmartMcq({
        signature: `ce75-s5-${V}-${r1}-${r2}-${rSer}`,
        typeId: 75,
        formulaIndex: 2,
        formulaLabel: 'মিশ্র বর্তনীতে শাখা প্রবাহ $I_1 = \\frac{R_2}{R_1+R_2}I$',
        stage,
        prompt: `$${r1}\\ \\Omega$ ও $${r2}\\ \\Omega$ রোধ দুটি সমান্তরালে যুক্ত হয়ে $${rSer}\\ \\Omega$ রোধ ও $${V}\\text{ V}$ ব্যাটারির সাথে শ্রেণিতে যুক্ত আছে। $${r1}\\ \\Omega$ রোধের মধ্য দিয়ে প্রবাহ কত?`,
        correct: `$${fmt(i1)}\\text{ A}$`,
        distractors: [
          `$${fmt(itot)}\\text{ A}$`,
          `$${fmt(itot - i1)}\\text{ A}$`,
          `$${fmt(i1 * 2)}\\text{ A}$`,
        ],
        explanation: {
          formulaUsed: '$R_{eq} = R_p + R_s,\\; I = \\frac{V}{R_{eq}},\\; I_1 = \\frac{R_2}{R_1+R_2}I$',
          whyThisValue: `$R_p=${rp}\\ \\Omega \\Rightarrow R_{eq}=${rp + rSer}\\ \\Omega \\Rightarrow I=${fmt(itot)}\\text{ A} \\Rightarrow I_1=${fmt(i1)}\\text{ A}$।`,
          steps: [
            `$R_p = \\frac{${r1}\\times ${r2}}{${r1}+${r2}} = ${rp}\\ \\Omega$, মোট $R = ${rp}+${rSer}=${rp + rSer}\\ \\Omega$`,
            `$I = \\frac{${V}}{${rp + rSer}} = ${fmt(itot)}\\text{ A}$, $I_1 = \\frac{${r2}}{${r1 + r2}}\\times ${fmt(itot)} = ${fmt(i1)}\\text{ A}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce75-s6',
    label: 'শ্রেণি কোষ সমবায় I_s = nE/(R+nr)',
    generate(stage, rng = Math.random) {
      const [n, E, r, R] = pickOne([
        [3, 3, 1, 27],
        [4, 1.5, 0.5, 10],
        [5, 2, 1, 15],
        [6, 1.5, 0.5, 6],
        [4, 2, 1, 12],
      ], rng);
      const I = (n * E) / (R + n * r);
      return buildSmartMcq({
        signature: `ce75-s6-${n}-${E}-${r}-${R}`,
        typeId: 75,
        formulaIndex: 1,
        formulaLabel: 'শ্রেণি কোষ $I_s = \\frac{nE}{R+nr}$',
        stage,
        prompt: `প্রতিটি $${E}\\text{ V}$ ও $${r}\\ \\Omega$ অভ্যন্তরীণ রোধের $${n}$টি কোষ শ্রেণি সমবায়ে সাজিয়ে $${R}\\ \\Omega$ বহিঃরোধে যুক্ত করলে প্রবাহ কত হবে?`,
        correct: `$${fmt(I)}\\text{ A}$`,
        distractors: [
          `$${fmt(E / (R + r))}\\text{ A}$`,
          `$${fmt((n * E) / R)}\\text{ A}$`,
          `$${fmt(I * 2)}\\text{ A}$`,
        ],
        explanation: {
          formulaUsed: '$I_s = \\frac{nE}{R + nr}$',
          whyThisValue: `$I_s = \\frac{${n}\\times ${E}}{${R} + ${n}\\times ${r}} = \\frac{${n * E}}{${R + n * r}} = ${fmt(I)}\\text{ A}$।`,
          steps: [`$I_s = \\frac{${n * E}}{${R} + ${n * r}} = ${fmt(I)}\\text{ A}$`],
        },
        rng,
      });
    },
  },
];

const T76_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce76-s1',
    label: 'জুলের সূত্র H = I²Rt',
    generate(stage, rng = Math.random) {
      const [R, I, t] = pickOne([
        [10, 2, 5],
        [20, 3, 2],
        [15, 2, 4],
        [5, 4, 3],
        [8, 5, 2],
        [10, 3, 5],
      ], rng);
      const H = I * I * R * t;
      return buildSmartMcq({
        signature: `ce76-s1-${R}-${I}-${t}`,
        typeId: 76,
        formulaIndex: 0,
        formulaLabel: 'উৎপন্ন তাপ $H = I^2 R t$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের মধ্য দিয়ে $${I}\\text{ A}$ তড়িৎ প্রবাহ $${t}\\text{ s}$ ধরে চললে উৎপন্ন তাপের পরিমাণ কত জুল?`,
        correct: `$${H}\\text{ J}$`,
        distractors: [
          `$${I * R * t}\\text{ J}$`,
          `$${H / 2}\\text{ J}$`,
          `$${H * 2}\\text{ J}$`,
        ],
        explanation: {
          formulaUsed: '$H = I^2 R t$',
          whyThisValue: `$H = ${I}^2\\times ${R}\\times ${t} = ${H}\\text{ J}$।`,
          steps: [`$H = ${I * I}\\times ${R}\\times ${t} = ${H}\\text{ J}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce76-s2',
    label: 'হিটারে উৎপন্ন তাপ H = VIt',
    generate(stage, rng = Math.random) {
      const [V, I, mins] = pickOne([
        [110, 5, 1],
        [220, 5, 1],
        [100, 4, 1],
        [200, 3, 1],
        [120, 5, 2],
      ], rng);
      const H = V * I * mins * 60;
      return buildSmartMcq({
        signature: `ce76-s2-${V}-${I}-${mins}`,
        typeId: 76,
        formulaIndex: 0,
        formulaLabel: 'উৎপন্ন তাপ $H = VIt$',
        stage,
        prompt: `কোনো বৈদ্যুতিক হিটার $${V}\\text{ V}$ লাইন থেকে $${I}\\text{ A}$ প্রবাহ গ্রহণ করে। $${mins}\\text{ মিনিটে}$ হিটারটি কত জুল তাপ উৎপন্ন করবে?`,
        correct: `$${H}\\text{ J}$`,
        distractors: [
          `$${V * I * mins}\\text{ J}$`,
          `$${H / 10}\\text{ J}$`,
          `$${H * 2}\\text{ J}$`,
        ],
        explanation: {
          formulaUsed: '$H = VIt$',
          whyThisValue: `$t = ${mins * 60}\\text{ s}$ হওয়ায় $H = ${V}\\times ${I}\\times ${mins * 60} = ${H}\\text{ J}$।`,
          steps: [
            `$t = ${mins}\\times 60 = ${mins * 60}\\text{ s}$`,
            `$H = ${V}\\times ${I}\\times ${mins * 60} = ${H}\\text{ J}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce76-s3',
    label: 'ক্যালরিতে রূপান্তর H = 0.24 I²Rt',
    generate(stage, rng = Math.random) {
      const [R, I, t, cal] = pickOne([
        [100, 2, 5.25, 500],
        [42, 2, 5, 200],
        [21, 2, 5, 100],
        [84, 1, 5, 100],
        [42, 3, 10, 900],
      ], rng);
      const J = I * I * R * t;
      return buildSmartMcq({
        signature: `ce76-s3-${R}-${I}-${t}`,
        typeId: 76,
        formulaIndex: 1,
        formulaLabel: 'ক্যালরি রূপান্তর $H_{\\text{cal}} = \\frac{I^2 R t}{4.2}$',
        stage,
        prompt: `$${R}\\ \\Omega$ রোধের মধ্য দিয়ে $${t}\\text{ s}$ ধরে $${I}\\text{ A}$ তড়িৎ প্রবাহিত হলে কত ক্যালরি তাপ উৎপন্ন হবে?`,
        correct: `$${cal}\\text{ cal}$`,
        distractors: [
          `$${J}\\text{ cal}$`,
          `$${cal * 2}\\text{ cal}$`,
          `$${cal / 2}\\text{ cal}$`,
        ],
        explanation: {
          formulaUsed: '$H_{\\text{cal}} = \\frac{I^2 R t}{4.2}$',
          whyThisValue: `$H = \\frac{${I}^2\\times ${R}\\times ${t}}{4.2} = \\frac{${J}}{4.2} = ${cal}\\text{ cal}$।`,
          steps: [
            `$H_{\\text{J}} = ${I}^2\\times ${R}\\times ${t} = ${J}\\text{ J}$`,
            `$H_{\\text{cal}} = \\frac{${J}}{4.2} = ${cal}\\text{ cal}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce76-s4',
    label: 'সম-ভরের দুই তারে স্থির বিভবে তাপের অনুপাত',
    generate(stage, rng = Math.random) {
      const [n] = pickOne([[2], [3], [4], [5]], rng);
      const n2 = n * n;
      return buildSmartMcq({
        signature: `ce76-s4-${n}`,
        typeId: 76,
        formulaIndex: 2,
        formulaLabel: 'স্থির বিভবে $H \\propto \\frac{1}{R} \\propto \\frac{1}{L^2}$',
        stage,
        prompt: `একই উপাদান ও সমান ভরের দুটি তারের একটির দৈর্ঘ্য অপরটির $${n}$-গুণ। উভয়ের দুই প্রান্তে সমান বিভব পার্থক্য প্রয়োগ করলে দীর্ঘ ও ক্ষুদ্র তারে উৎপন্ন তাপের অনুপাত কত?`,
        correct: `$1:${n2}$`,
        distractors: [`$1:${n}$`, `$${n}:1$`, `$${n2}:1$`],
        explanation: {
          formulaUsed: '$R \\propto L^2$ (সম-ভরে), $H = \\frac{V^2}{R}t \\propto \\frac{1}{R}$',
          whyThisValue: `দীর্ঘ তারের রোধ $${n}^2=${n2}$-গুণ; স্থির বিভবে $H \\propto 1/R$ হওয়ায় $H_1:H_2 = 1:${n2}$।`,
          steps: [
            `সম-ভর ও উপাদানে $R_1:R_2 = L_1^2:L_2^2 = ${n2}:1$`,
            `স্থির বিভবে $H_1:H_2 = R_2:R_1 = 1:${n2}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce76-s5',
    label: 'তাপমাত্রা বৃদ্ধি Δθ = Pt/(ms)',
    generate(stage, rng = Math.random) {
      const [P, m, s, t] = pickOne([
        [200, 2, 400, 40],
        [400, 2, 400, 20],
        [500, 5, 500, 25],
        [100, 1, 400, 40],
        [300, 3, 500, 25],
      ], rng);
      const dT = (P * t) / (m * s);
      return buildSmartMcq({
        signature: `ce76-s5-${P}-${m}-${s}-${t}`,
        typeId: 76,
        formulaIndex: 1,
        formulaLabel: 'তাপমাত্রা বৃদ্ধি $\\Delta\\theta = \\frac{Pt}{ms}$',
        stage,
        prompt: `$${P}\\text{ W}$ ক্ষমতার হিটার দিয়ে $${m}\\text{ kg}$ ভরের ($s = ${s}\\text{ J kg}^{-1}\\text{K}^{-1}$) ধাতব খণ্ডকে $${t}\\text{ s}$ তাপ দিলে তাপমাত্রা কত বৃদ্ধি পাবে?`,
        correct: `$${dT}\\text{ K}$`,
        distractors: [`$${dT * 2}\\text{ K}$`, `$${dT / 2}\\text{ K}$`, `$${dT + 5}\\text{ K}$`],
        explanation: {
          formulaUsed: '$Pt = ms\\Delta\\theta \\Rightarrow \\Delta\\theta = \\frac{Pt}{ms}$',
          whyThisValue: `$\\Delta\\theta = \\frac{${P}\\times ${t}}{${m}\\times ${s}} = ${dT}\\text{ K}$।`,
          steps: [`$\\Delta\\theta = \\frac{${P * t}}{${m * s}} = ${dT}\\text{ K}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce76-s6',
    label: 'প্রবাহ বা রোধ পরিবর্তনে তাপের অনুপাত',
    generate(stage, rng = Math.random) {
      const [factor, mode] = pickOne([
        [2, 'I'],
        [3, 'I'],
        [2, 'R'],
        [4, 'R'],
      ], rng);
      const isI = mode === 'I';
      const ans = isI ? factor * factor : factor;
      return buildSmartMcq({
        signature: `ce76-s6-${factor}-${mode}`,
        typeId: 76,
        formulaIndex: 0,
        formulaLabel: isI ? '$H \\propto I^2$' : '$H \\propto R$',
        stage,
        prompt: isI
          ? `রোধ ও সময় স্থির রেখে কোনো পরিবাহীর তড়িৎ প্রবাহ $${factor}$-গুণ করলে উৎপন্ন তাপ পূর্বের কত গুণ হবে?`
          : `প্রবাহমাত্রা ও প্রবাহকাল স্থির রেখে কোনো পরিবাহীর রোধ $${factor}$-গুণ করলে উৎপন্ন তাপ পূর্বের কত গুণ হবে?`,
        correct: `$${ans}$-গুণ`,
        distractors: [
          `$${isI ? factor : factor * factor}$-গুণ`,
          `$\\frac{1}{${factor}}$-গুণ`,
          `$\\frac{1}{${factor * factor}}$-গুণ`,
        ],
        explanation: {
          formulaUsed: isI ? '$H \\propto I^2$ (স্থির $R, t$)' : '$H \\propto R$ (স্থির $I, t$)',
          whyThisValue: isI
            ? `প্রবাহ $${factor}$-গুণ হলে $H$ বাড়ে $${factor}^2 = ${ans}$-গুণ।`
            : `স্থির প্রবাহে রোধ $${factor}$-গুণ হলে $H$ সরাসরি $${factor}$-গুণ হয়।`,
          steps: [isI ? `$H' = (${factor})^2 H = ${ans}H$` : `$H' = ${factor}H$`],
        },
        rng,
      });
    },
  },
];

const T77_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce77-s1',
    label: 'বাল্বের রোধ R = V²/P',
    generate(stage, rng = Math.random) {
      const [V, P] = pickOne([
        [200, 40],
        [220, 100],
        [220, 1000],
        [200, 100],
        [100, 50],
        [220, 44],
      ], rng);
      const R = (V * V) / P;
      return buildSmartMcq({
        signature: `ce77-s1-${V}-${P}`,
        typeId: 77,
        formulaIndex: 0,
        formulaLabel: 'বাল্বের রোধ $R = \\frac{V^2}{P}$',
        stage,
        prompt: `একটি বৈদ্যুতিক বাল্বের গায়ে "$${V}\\text{ V} - ${P}\\text{ W}$" লেখা আছে। বাল্বটির রোধ কত?`,
        correct: `$${fmt(R)}\\ \\Omega$`,
        distractors: [
          `$${fmt(V / P)}\\ \\Omega$`,
          `$${fmt(R / 2)}\\ \\Omega$`,
          `$${fmt(R * 2)}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R = \\frac{V^2}{P}$',
          whyThisValue: `$R = \\frac{${V}^2}{${P}} = ${fmt(R)}\\ \\Omega$।`,
          steps: [`$R = \\frac{${V}\\times ${V}}{${P}} = ${fmt(R)}\\ \\Omega$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce77-s2',
    label: 'নিরাপদ বাল্বের সংখ্যা N = floor(VI/P)',
    generate(stage, rng = Math.random) {
      const [V, I, P] = pickOne([
        [220, 10, 40],
        [220, 6, 60],
        [220, 15, 100],
        [200, 5, 100],
        [220, 5, 100],
        [230, 5, 100],
      ], rng);
      const N = Math.floor((V * I) / P);
      return buildSmartMcq({
        signature: `ce77-s2-${V}-${I}-${P}`,
        typeId: 77,
        formulaIndex: 1,
        formulaLabel: 'নিরাপদ সংখ্যা $N = \\lfloor\\frac{V I_{\\max}}{P}\\rfloor$',
        stage,
        prompt: `একটি বাড়ির মেইন মিটারে $${I}\\text{ A} - ${V}\\text{ V}$ চিহ্নিত আছে। ঐ বাড়িতে $${P}\\text{ W}$-এর সর্বোচ্চ কয়টি বাতি নিরাপদে জ্বালানো যাবে?`,
        correct: `$${N}$ টি`,
        distractors: [`$${N + 2}$ টি`, `$${N + 5}$ টি`, `$${Math.max(1, N - 3)}$ টি`],
        explanation: {
          formulaUsed: '$N = \\left\\lfloor\\frac{V \\cdot I_{\\max}}{P}\\right\\rfloor$',
          whyThisValue: `মোট ক্ষমতা $= ${V}\\times ${I} = ${V * I}\\text{ W}$; তাই $N = \\lfloor\\frac{${V * I}}{${P}}\\rfloor = ${N}$ টি।`,
          steps: [
            `$P_{\\max} = ${V}\\times ${I} = ${V * I}\\text{ W}$`,
            `$N = \\lfloor ${V * I}/${P} \\rfloor = ${N}$ টি`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce77-s3',
    label: 'বাল্বের তড়িৎ প্রবাহ I = P/V',
    generate(stage, rng = Math.random) {
      const [V, P] = pickOne([
        [220, 44],
        [240, 60],
        [200, 40],
        [220, 2200],
        [120, 1200],
        [220, 110],
      ], rng);
      const I = P / V;
      return buildSmartMcq({
        signature: `ce77-s3-${V}-${P}`,
        typeId: 77,
        formulaIndex: 0,
        formulaLabel: 'তড়িৎ প্রবাহ $I = \\frac{P}{V}$',
        stage,
        prompt: `$${V}\\text{ V} - ${P}\\text{ W}$ চিহ্নিত একটি বৈদ্যুতিক যন্ত্রকে $${V}\\text{ V}$ লাইনে সংযুক্ত করলে এর মধ্য দিয়ে কত তড়িৎ প্রবাহিত হবে?`,
        correct: `$${fmt(I)}\\text{ A}$`,
        distractors: [
          `$${fmt(I * 2)}\\text{ A}$`,
          `$${fmt(I / 2)}\\text{ A}$`,
          `$${fmt(V / P)}\\text{ A}$`,
        ],
        explanation: {
          formulaUsed: '$I = \\frac{P}{V}$',
          whyThisValue: `$I = \\frac{${P}}{${V}} = ${fmt(I)}\\text{ A}$।`,
          steps: [`$I = \\frac{${P}}{${V}} = ${fmt(I)}\\text{ A}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce77-s4',
    label: 'দুটি বাল্বের রোধের অনুপাত',
    generate(stage, rng = Math.random) {
      const [v1, p1, v2, p2, rA, rB] = pickOne([
        [220, 40, 110, 40, 4, 1],
        [220, 60, 110, 60, 4, 1],
        [220, 100, 220, 50, 1, 2],
        [200, 40, 200, 80, 2, 1],
        [110, 60, 220, 60, 1, 4],
      ], rng);
      return buildSmartMcq({
        signature: `ce77-s4-${v1}-${p1}-${v2}-${p2}`,
        typeId: 77,
        formulaIndex: 2,
        formulaLabel: '$\\frac{R_1}{R_2} = \\left(\\frac{V_1}{V_2}\\right)^2\\frac{P_2}{P_1}$',
        stage,
        prompt: `"$${v1}\\text{ V},\\; ${p1}\\text{ W}$" এবং "$${v2}\\text{ V},\\; ${p2}\\text{ W}$" লেখা দুটি বৈদ্যুতিক বাল্বের রোধের অনুপাত কত?`,
        correct: `$${rA}:${rB}$`,
        distractors: [
          `$${rB}:${rA}$`,
          `$${rA === 1 ? 2 : rA / 2}:${rB}$`,
          `$1:1$`,
        ],
        explanation: {
          formulaUsed: '$\\frac{R_1}{R_2} = \\left(\\frac{V_1}{V_2}\\right)^2 \\times \\frac{P_2}{P_1}$',
          whyThisValue: `মান বসিয়ে পাই $\\frac{R_1}{R_2} = \\left(\\frac{${v1}}{${v2}}\\right)^2\\times\\frac{${p2}}{${p1}} = ${rA}:${rB}$।`,
          steps: [`$\\frac{R_1}{R_2} = \\left(\\frac{${v1}}{${v2}}\\right)^2\\times\\frac{${p2}}{${p1}} = ${rA}:${rB}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce77-s5',
    label: 'চার্জ ও সময় থেকে বিভব পার্থক্য',
    generate(stage, rng = Math.random) {
      const [P, t, Q] = pickOne([
        [12, 50, 100],
        [24, 20, 80],
        [30, 10, 50],
        [40, 25, 100],
        [18, 30, 90],
      ], rng);
      const I = Q / t;
      const V = P / I;
      return buildSmartMcq({
        signature: `ce77-s5-${P}-${t}-${Q}`,
        typeId: 77,
        formulaIndex: 0,
        formulaLabel: '$I = Q/t$ এবং $V = P/I$',
        stage,
        prompt: `$${P}\\text{ W}$ চিহ্নিত একটি বৈদ্যুতিক বাল্বের মধ্য দিয়ে $${t}\\text{ s}$-এ মোট $${Q}\\text{ C}$ চার্জ প্রবাহিত হয়। বাল্বের দুই প্রান্তের বিভব পার্থক্য কত?`,
        correct: `$${fmt(V)}\\text{ V}$`,
        distractors: [
          `$${fmt(I)}\\text{ V}$`,
          `$${fmt(V * 2)}\\text{ V}$`,
          `$${fmt(P * I)}\\text{ V}$`,
        ],
        explanation: {
          formulaUsed: '$I = \\frac{Q}{t},\\quad V = \\frac{P}{I}$',
          whyThisValue: `$I = \\frac{${Q}}{${t}} = ${fmt(I)}\\text{ A} \\Rightarrow V = \\frac{${P}}{${fmt(I)}} = ${fmt(V)}\\text{ V}$।`,
          steps: [
            `$I = \\frac{${Q}}{${t}} = ${fmt(I)}\\text{ A}$`,
            `$V = \\frac{${P}}{${fmt(I)}} = ${fmt(V)}\\text{ V}$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce77-s6',
    label: 'কোন যন্ত্রের রোধ সবচেয়ে কম/বেশি',
    generate(stage, rng = Math.random) {
      const askLeast = pickOne([true, false], rng);
      return buildSmartMcq({
        signature: `ce77-s6-${askLeast}`,
        typeId: 77,
        formulaIndex: 2,
        formulaLabel: 'সম-ভোল্টেজে $R \\propto 1/P$',
        stage,
        prompt: askLeast
          ? 'একটি বাতি ($100\\text{ W}-220\\text{ V}$), একটি পাখা ($80\\text{ W}-220\\text{ V}$) ও একটি হিটার ($1\\text{ kW}-220\\text{ V}$)—এর মধ্যে কোনটির রোধ সবচেয়ে কম?'
          : 'একটি বাতি ($100\\text{ W}-220\\text{ V}$), একটি পাখা ($60\\text{ W}-220\\text{ V}$) ও একটি হিটার ($1000\\text{ W}-220\\text{ V}$)—এর মধ্যে কোনটির রোধ সবচেয়ে বেশি?',
        correct: askLeast ? 'হিটার ($1\\text{ kW}$)' : 'পাখা ($60\\text{ W}$)',
        distractors: askLeast
          ? ['পাখা ($80\\text{ W}$)', 'বাতি ($100\\text{ W}$)', 'সবগুলোর রোধ সমান']
          : ['হিটার ($1000\\text{ W}$)', 'বাতি ($100\\text{ W}$)', 'সবগুলোর রোধ সমান'],
        explanation: {
          formulaUsed: '$R = \\frac{V^2}{P} \\propto \\frac{1}{P}$ (ভোল্টেজ সমান হলে)',
          whyThisValue: askLeast
            ? 'ক্ষমতা যত বেশি, রোধ তত কম—তাই $1\\text{ kW}$ হিটারের রোধ সবচেয়ে কম।'
            : 'ক্ষমতা যত কম, রোধ তত বেশি—তাই $60\\text{ W}$ পাখার রোধ সবচেয়ে বেশি।',
          steps: ['একই ভোল্টেজে $R \\propto \\frac{1}{P}$।'],
        },
        rng,
      });
    },
  },
];

const T78_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce78-s1',
    label: 'মাসিক বিদ্যুৎ বিল = (nPt/1000)×দিন×দর',
    generate(stage, rng = Math.random) {
      const [n, P, h, days, rate] = pickOne([
        [1, 100, 5, 30, 2],
        [1, 100, 8, 30, 2],
        [5, 100, 6, 30, 2.5],
        [4, 50, 5, 30, 4],
        [10, 60, 5, 30, 3],
        [2, 100, 5, 30, 5],
      ], rng);
      const units = (n * P * h * days) / 1000;
      const bill = units * rate;
      return buildSmartMcq({
        signature: `ce78-s1-${n}-${P}-${h}-${rate}`,
        typeId: 78,
        formulaIndex: 1,
        formulaLabel: 'মাসিক বিল $= \\frac{nPt}{1000}\\times \\text{দিন}\\times \\text{দর}$',
        stage,
        prompt: `$${P}\\text{ W}$-এর $${n}$টি বাতি প্রতিদিন $${h}$ ঘণ্টা করে $${days}$ দিন জ্বালানো হলে প্রতি ইউনিট $${rate}$ টাকা দরে মোট বিদ্যুৎ বিল কত?`,
        correct: `$${fmt(bill)}$ টাকা`,
        distractors: [
          `$${fmt(bill * 2)}$ টাকা`,
          `$${fmt(bill / 2)}$ টাকা`,
          `$${fmt(units)}$ টাকা`,
        ],
        explanation: {
          formulaUsed: '$\\text{বিল} = \\frac{nPt}{1000}\\times \\text{দিন}\\times \\text{দর}$',
          whyThisValue: `মোট ইউনিট $= \\frac{${n}\\times ${P}\\times ${h}\\times ${days}}{1000} = ${fmt(units)}\\text{ kWh}$, বিল $= ${fmt(units)}\\times ${rate} = ${fmt(bill)}$ টাকা।`,
          steps: [
            `মোট ইউনিট $= \\frac{${n}\\times ${P}\\times ${h}\\times ${days}}{1000} = ${fmt(units)}\\text{ kWh}$`,
            `মোট বিল $= ${fmt(units)}\\times ${rate} = ${fmt(bill)}$ টাকা`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce78-s2',
    label: '৩১ দিনের (মে/জানুয়ারি) মোট kWh',
    generate(stage, rng = Math.random) {
      const [n, P, h, monthName, days] = pickOne([
        [5, 100, 8, 'মে', 31],
        [4, 100, 5, 'জুলাই', 31],
        [5, 60, 10, 'মার্চ', 31],
        [2, 250, 4, 'জানুয়ারি', 31],
      ], rng);
      const units = (n * P * h * days) / 1000;
      const wrong30 = (n * P * h * 30) / 1000;
      return buildSmartMcq({
        signature: `ce78-s2-${n}-${P}-${h}-${days}`,
        typeId: 78,
        formulaIndex: 1,
        formulaLabel: '৩১ দিনের মাসে ব্যয়িত শক্তি (kWh)',
        stage,
        prompt: `$${P}\\text{ W}$-এর $${n}$টি বাতি দৈনিক $${h}$ ঘণ্টা করে জ্বললে ${monthName} মাসে মোট কত $\\text{kWh}$ বিদ্যুৎ ব্যয় হবে?`,
        correct: `$${fmt(units)}\\text{ kWh}$`,
        distractors: [
          `$${fmt(wrong30)}\\text{ kWh}$`,
          `$${fmt(units / 2)}\\text{ kWh}$`,
          `$${fmt(units / 10)}\\text{ kWh}$`,
        ],
        explanation: {
          formulaUsed: '$\\text{kWh} = \\frac{nPt}{1000}\\times 31$',
          whyThisValue: `${monthName} মাস $31$ দিনের; তাই মোট ইউনিট $= \\frac{${n}\\times ${P}\\times ${h}\\times 31}{1000} = ${fmt(units)}\\text{ kWh}$।`,
          steps: [`${monthName} $= 31$ দিন $\\Rightarrow \\frac{${n}\\times ${P}\\times ${h}\\times 31}{1000} = ${fmt(units)}\\text{ kWh}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce78-s3',
    label: 'যন্ত্র চালানোর সরাসরি খরচ',
    generate(stage, rng = Math.random) {
      const [P, h, rate] = pickOne([
        [1200, 2, 2.5],
        [1200, 2, 1],
        [1500, 4, 5],
        [2000, 3, 4],
        [100, 100, 5],
      ], rng);
      const cost = ((P * h) / 1000) * rate;
      return buildSmartMcq({
        signature: `ce78-s3-${P}-${h}-${rate}`,
        typeId: 78,
        formulaIndex: 0,
        formulaLabel: 'বিদ্যুৎ খরচ $= \\frac{Pt}{1000}\\times \\text{দর}$',
        stage,
        prompt: `একটি $${P}\\text{ W}$-এর বৈদ্যুতিক যন্ত্র $${h}$ ঘণ্টা চালালে প্রতি ইউনিট $${rate}$ টাকা হিসেবে কত টাকা খরচ পড়বে?`,
        correct: `$${fmt(cost)}$ টাকা`,
        distractors: [
          `$${fmt(cost * 2)}$ টাকা`,
          `$${fmt(cost / 2)}$ টাকা`,
          `$${fmt(cost + rate)}$ টাকা`,
        ],
        explanation: {
          formulaUsed: '$\\text{খরচ} = \\frac{Pt}{1000}\\times \\text{দর}$',
          whyThisValue: `ব্যয়িত শক্তি $= \\frac{${P}\\times ${h}}{1000} = ${fmt((P * h) / 1000)}\\text{ kWh}$, খরচ $= ${fmt(cost)}$ টাকা।`,
          steps: [`$\\text{খরচ} = \\frac{${P}\\times ${h}}{1000}\\times ${rate} = ${fmt(cost)}$ টাকা`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce78-s4',
    label: 'দুটি যন্ত্রের ব্যয়িত শক্তির অনুপাত',
    generate(stage, rng = Math.random) {
      const [p1, t1Min, p2, t2Min, a, b] = pickOne([
        [200, 60, 1000, 20, 3, 5],
        [250, 60, 2000, 15, 1, 2],
        [300, 60, 900, 30, 2, 3],
        [100, 60, 600, 20, 1, 2],
        [400, 30, 1000, 20, 3, 5],
      ], rng);
      return buildSmartMcq({
        signature: `ce78-s4-${p1}-${t1Min}-${p2}-${t2Min}`,
        typeId: 78,
        formulaIndex: 2,
        formulaLabel: 'শক্তির অনুপাত $\\frac{W_1}{W_2} = \\frac{P_1 t_1}{P_2 t_2}$',
        stage,
        prompt: `$${t1Min}\\text{ মিনিটে}$ একটি $${p1}\\text{ W}$-এর টিভি এবং $${t2Min}\\text{ মিনিটে}$ একটি $${p2}\\text{ W}$-এর ইস্ত্রির ব্যয়িত বিদ্যুৎ শক্তির অনুপাত কত?`,
        correct: `$${a}:${b}$`,
        distractors: [`$${b}:${a}$`, `$1:${b}$`, `$${a * 2}:${b}$`],
        explanation: {
          formulaUsed: '$\\frac{W_1}{W_2} = \\frac{P_1 t_1}{P_2 t_2}$',
          whyThisValue: `$\\frac{W_1}{W_2} = \\frac{${p1}\\times ${t1Min}}{${p2}\\times ${t2Min}} = ${a}:${b}$।`,
          steps: [`$\\frac{W_1}{W_2} = \\frac{${p1 * t1Min}}{${p2 * t2Min}} = ${a}:${b}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce78-s5',
    label: 'বিল থেকে দৈনিক ব্যবহারের সময় নির্ণয়',
    generate(stage, rng = Math.random) {
      const [n, P, rate, h] = pickOne([
        [5, 60, 3, 6],
        [4, 100, 5, 4],
        [5, 100, 2, 8],
        [10, 40, 2.5, 5],
      ], rng);
      const bill = ((n * P * h * 30) / 1000) * rate;
      return buildSmartMcq({
        signature: `ce78-s5-${n}-${P}-${h}`,
        typeId: 78,
        formulaIndex: 1,
        formulaLabel: 'দৈনিক সময় $t = \\frac{\\text{বিল}\\times 1000}{nP \\times 30 \\times \\text{দর}}$',
        stage,
        prompt: `প্রতিটি $${P}\\text{ W}$-এর $${n}$টি বাতি প্রতিদিন সমান সময় ধরে জ্বালানো হয়। প্রতি ইউনিট $${rate}$ টাকা দরে $30$ দিনে বিল $${fmt(bill)}$ টাকা হলে দৈনিক কত ঘণ্টা জ্বালানো হয়?`,
        correct: `$${h}\\text{ h}$`,
        distractors: [`$${h + 2}\\text{ h}$`, `$${h + 4}\\text{ h}$`, `$${Math.max(1, h - 2)}\\text{ h}$`],
        explanation: {
          formulaUsed: '$\\text{বিল} = \\frac{nPt}{1000}\\times 30\\times \\text{দর}$',
          whyThisValue: `মোট ইউনিট $= \\frac{${fmt(bill)}}{${rate}} = ${fmt(bill / rate)}\\text{ kWh}$, দৈনিক $= ${fmt(bill / (rate * 30))}\\text{ kWh}$; মোট ক্ষমতা $= ${fmt((n * P) / 1000)}\\text{ kW}$ হওয়ায় $t = ${h}\\text{ h}$।`,
          steps: [`$t = \\frac{${fmt(bill)}\\times 1000}{${n}\\times ${P}\\times 30\\times ${rate}} = ${h}\\text{ h}$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce78-s6',
    label: '1 kWh / B.O.T ও পাখার রেগুলেটর ট্র্যাপ',
    generate(stage, rng = Math.random) {
      const [prompt, correct, d1, d2, d3, why] = pickOne([
        [
          '$1\\text{ B.O.T}$ ইউনিট বা $1\\text{ kWh}$ সমান কত জুল?',
          '$3.6\\times 10^6\\text{ J}$',
          '$3.6\\times 10^5\\text{ J}$',
          '$3.6\\times 10^7\\text{ J}$',
          '$3.6\\times 10^3\\text{ J}$',
          '$1\\text{ kWh} = 1000\\text{ W}\\times 3600\\text{ s} = 3.6\\times 10^6\\text{ J}$।',
        ],
        [
          'কিলোওয়াট-ঘণ্টা ($\\text{kWh}$) কোন ভৌত রাশির একক?',
          'তড়িৎ শক্তি (কাজ)',
          'বৈদ্যুতিক ক্ষমতা',
          'তড়িৎ প্রবাহ',
          'তড়িৎ আধান',
          'ওয়াট ক্ষমতার একক; ক্ষমতা $\\times$ সময় ($\\text{kW}\\times\\text{h}$) হলো শক্তির একক।',
        ],
        [
          'সাধারণ রোধ-রেগুলেটর দিয়ে বৈদ্যুতিক পাখা ধীরে ঘোরালে বিদ্যুৎ খরচ কী হয়?',
          'প্রায় একই থাকে',
          'অর্ধেক হয়ে যায়',
          'দ্বিগুণ হয়ে যায়',
          'শূন্য হয়ে যায়',
          'রেজিস্টিভ রেগুলেটরে পাখার কম শক্তির অংশটুকু রেগুলেটরের রোধে তাপ হিসেবে ব্যয় হয়, তাই মোট বিদ্যুৎ খরচ প্রায় একই থাকে।',
        ],
      ], rng);
      return buildSmartMcq({
        signature: `ce78-s6-${prompt.length}`,
        typeId: 78,
        formulaIndex: 0,
        formulaLabel: 'B.O.T একক ও শক্তি কনসেপ্ট',
        stage,
        prompt,
        correct,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: '$1\\text{ kWh} = 1\\text{ B.O.T} = 3.6\\times 10^6\\text{ J}$',
          whyThisValue: why,
          steps: [why],
        },
        rng,
      });
    },
  },
];

const T79_SMART: readonly SmartPatternDef[] = [
  {
    id: 'ce79-s1',
    label: 'শান্টের রোধ S = G/(n-1)',
    generate(stage, rng = Math.random) {
      const [G, igLabel, iMax, n] = pickOne([
        [2.7, '1 A', '10 A', 10],
        [9, '1 A', '10 A', 10],
        [18, '0.5 A', '5 A', 10],
        [12, '2 A', '10 A', 5],
        [20, '0.2 A', '1 A', 5],
        [45, '0.5 A', '5 A', 10],
      ], rng);
      const S = G / (n - 1);
      return buildSmartMcq({
        signature: `ce79-s1-${G}-${n}`,
        typeId: 79,
        formulaIndex: 0,
        formulaLabel: 'অ্যামিটার শান্ট $S = \\frac{G}{n-1}$',
        stage,
        prompt: `$${G}\\ \\Omega$ রোধের একটি অ্যামিটার সর্বোচ্চ $${igLabel}$ প্রবাহ মাপতে পারে। এর সাহায্যে $${iMax}$ প্রবাহ মাপতে কত রোধের শান্ট যুক্ত করতে হবে?`,
        correct: `$${fmt(S)}\\ \\Omega$`,
        distractors: [
          `$${fmt(G / n)}\\ \\Omega$`,
          `$${fmt(S * 2)}\\ \\Omega$`,
          `$${fmt(G * (n - 1))}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$S = \\frac{G}{n-1}$ যেখানে $n = \\frac{I}{I_g}$',
          whyThisValue: `পাল্লা $${n}$-গুণ হওয়ায় $S = \\frac{${G}}{${n}-1} = \\frac{${G}}{${n - 1}} = ${fmt(S)}\\ \\Omega$।`,
          steps: [
            `$n = ${n}$`,
            `$S = \\frac{${G}}{${n - 1}} = ${fmt(S)}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce79-s2',
    label: 'মূল প্রবাহের x% গ্যালভানোমিটারে',
    generate(stage, rng = Math.random) {
      const [G, S] = pickOne([
        [95, 5],
        [90, 10],
        [80, 20],
        [75, 25],
        [96, 4],
      ], rng);
      const pct = (S / (G + S)) * 100;
      return buildSmartMcq({
        signature: `ce79-s2-${G}-${S}`,
        typeId: 79,
        formulaIndex: 0,
        formulaLabel: 'গ্যালভানোমিটার প্রবাহ $\\frac{I_g}{I} = \\frac{S}{G+S}$',
        stage,
        prompt: `$${G}\\ \\Omega$ রোধের গ্যালভানোমিটারের সাথে $${S}\\ \\Omega$ রোধের শান্ট সমান্তরালে যুক্ত করলে মূল প্রবাহের শতকরা কত ভাগ গ্যালভানোমিটারের মধ্য দিয়ে যাবে?`,
        correct: `$${pct}\\%$`,
        distractors: [`$${100 - pct}\\%$`, `$${pct * 2}\\%$`, `$${fmt(pct / 2)}\\%$`],
        explanation: {
          formulaUsed: '$\\frac{I_g}{I} = \\frac{S}{G + S}\\times 100\\%$',
          whyThisValue: `$\\frac{${S}}{${G}+${S}}\\times 100\\% = \\frac{${S}}{${G + S}}\\times 100\\% = ${pct}\\%$।`,
          steps: [`$\\frac{I_g}{I} = \\frac{${S}}{${G + S}}\\times 100\\% = ${pct}\\%$`],
        },
        rng,
      });
    },
  },
  {
    id: 'ce79-s3',
    label: 'ভোল্টমিটারের পাল্লা বৃদ্ধি R_s = (n-1)R_v',
    generate(stage, rng = Math.random) {
      const [Rv, v1, v2] = pickOne([
        [1000, 15, 45],
        [100, 100, 10000],
        [500, 10, 50],
        [200, 5, 25],
        [400, 20, 100],
      ], rng);
      const n = v2 / v1;
      const Rs = (n - 1) * Rv;
      return buildSmartMcq({
        signature: `ce79-s3-${Rv}-${v1}-${v2}`,
        typeId: 79,
        formulaIndex: 1,
        formulaLabel: 'ভোল্টমিটার শ্রেণি রোধ $R_s = (n-1)R_v$',
        stage,
        prompt: `$${Rv}\\ \\Omega$ রোধের একটি ভোল্টমিটার সর্বোচ্চ $${v1}\\text{ V}$ মাপতে পারে। এর সাহায্যে $${v2}\\text{ V}$ মাপতে শ্রেণিতে কত রোধ যুক্ত করতে হবে?`,
        correct: `$${Rs}\\ \\Omega$`,
        distractors: [
          `$${n * Rv}\\ \\Omega$`,
          `$${Rs / 2}\\ \\Omega$`,
          `$${Rv}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$R_s = (n - 1) R_v$ যেখানে $n = \\frac{V\'}{V}$',
          whyThisValue: `$n = \\frac{${v2}}{${v1}} = ${n}$ হওয়ায় $R_s = (${n}-1)\\times ${Rv} = ${Rs}\\ \\Omega$ (শ্রেণিতে)।`,
          steps: [
            `$n = \\frac{${v2}}{${v1}} = ${n}$`,
            `$R_s = ${n - 1}\\times ${Rv} = ${Rs}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce79-s4',
    label: 'হুইটস্টোন ব্রিজ সাম্যাবস্থা (৪র্থ বাহুতে শ্রেণি/সমান্তরাল)',
    generate(stage, rng = Math.random) {
      const [P, Q, R, S, req, x, mode] = pickOne([
        [8, 12, 16, 20, 24, 4, 'শ্রেণিতে'],
        [100, 300, 24, 60, 72, 12, 'শ্রেণিতে'],
        [6, 18, 10, 20, 30, 10, 'শ্রেণিতে'],
        [8, 12, 16, 48, 24, 48, 'সমান্তরালে'],
        [6, 3, 4, 6, 2, 3, 'সমান্তরালে'],
        [6, 3, 4, 4, 2, 4, 'সমান্তরালে'],
      ], rng);
      const otherMode = mode === 'শ্রেণিতে' ? 'সমান্তরালে' : 'শ্রেণিতে';
      return buildSmartMcq({
        signature: `ce79-s4-${P}-${Q}-${R}-${S}`,
        typeId: 79,
        formulaIndex: 2,
        formulaLabel: 'হুইটস্টোন ব্রিজ $\\frac{P}{Q} = \\frac{R}{S_{\\text{req}}}$',
        stage,
        prompt: `একটি হুইটস্টোন ব্রিজের চার বাহুতে যথাক্রমে $${P}\\ \\Omega, ${Q}\\ \\Omega, ${R}\\ \\Omega$ ও $${S}\\ \\Omega$ রোধ আছে। ৪র্থ বাহুতে কত রোধ কীভাবে যুক্ত করলে ব্রিজটি সাম্যাবস্থায় আসবে?`,
        correct: `$${x}\\ \\Omega$ ${mode}`,
        distractors: [
          `$${x}\\ \\Omega$ ${otherMode}`,
          `$${req}\\ \\Omega$ ${mode}`,
          `$${x * 2}\\ \\Omega$ ${otherMode}`,
        ],
        explanation: {
          formulaUsed: '$S_{\\text{req}} = \\frac{QR}{P}$',
          whyThisValue: `প্রয়োজনীয় ৪র্থ বাহু $S_{\\text{req}} = \\frac{${Q}\\times ${R}}{${P}} = ${req}\\ \\Omega$; বর্তমানে আছে $${S}\\ \\Omega$, তাই $${x}\\ \\Omega$ ${mode} যুক্ত করতে হবে।`,
          steps: [
            `$S_{\\text{req}} = \\frac{${Q}\\times ${R}}{${P}} = ${req}\\ \\Omega$`,
            mode === 'শ্রেণিতে'
              ? `$S < S_{\\text{req}} \\Rightarrow X = ${req} - ${S} = ${x}\\ \\Omega$ শ্রেণিতে`
              : `$S > S_{\\text{req}} \\Rightarrow X = \\frac{${S}\\times ${req}}{${S}-${req}} = ${x}\\ \\Omega$ সমান্তরালে`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce79-s5',
    label: 'ভোল্টমিটারের শতকরা ত্রুটি থেকে রোধ',
    generate(stage, rng = Math.random) {
      const [r, pct] = pickOne([
        [1, 1],
        [10, 1],
        [2, 2],
        [5, 1],
        [4, 2],
      ], rng);
      const Rv = (r * (100 - pct)) / pct;
      return buildSmartMcq({
        signature: `ce79-s5-${r}-${pct}`,
        typeId: 79,
        formulaIndex: 1,
        formulaLabel: 'ভোল্টমিটার ত্রুটি $R_v = r\\left(\\frac{100-x}{x}\\right)$',
        stage,
        prompt: `একটি ব্যাটারির অভ্যন্তরীণ রোধ $${r}\\ \\Omega$। ভোল্টমিটার দিয়ে এর তড়িচ্চালক বল মাপলে $${pct}\\%$ ত্রুটি হলে ভোল্টমিটারের রোধ কত?`,
        correct: `$${Rv}\\ \\Omega$`,
        distractors: [
          `$${Rv + r}\\ \\Omega$`,
          `$${Rv - r}\\ \\Omega$`,
          `$${r}\\ \\Omega$`,
        ],
        explanation: {
          formulaUsed: '$\\text{ত্রুটি} = \\frac{r}{R_v + r} = \\frac{x}{100} \\Rightarrow R_v = r\\frac{100-x}{x}$',
          whyThisValue: `$R_v = ${r}\\times\\frac{100-${pct}}{${pct}} = ${Rv}\\ \\Omega$।`,
          steps: [
            `$\\frac{${r}}{R_v + ${r}} = \\frac{${pct}}{100}$`,
            `$R_v = ${r}\\times ${fmt((100 - pct) / pct)} = ${Rv}\\ \\Omega$`,
          ],
        },
        rng,
      });
    },
  },
  {
    id: 'ce79-s6',
    label: 'কার্শফ, শান্ট ও যন্ত্রের নীতি',
    generate(stage, rng = Math.random) {
      const [prompt, correct, d1, d2, d3, why] = pickOne([
        [
          'কার্শফের প্রথম সূত্র (KCL) ও দ্বিতীয় সূত্র (KVL) যথাক্রমে কোন দুটি সংরক্ষণ নীতির প্রকাশ?',
          'আধান ও শক্তি সংরক্ষণ',
          'শক্তি ও আধান সংরক্ষণ',
          'ভর ও শক্তি সংরক্ষণ',
          'ভরবেগ ও আধান সংরক্ষণ',
          'KCL ($\\sum I=0$) হলো চার্জ/আধান সংরক্ষণ এবং KVL ($\\sum IR = \\sum E$) হলো শক্তি সংরক্ষণ।',
        ],
        [
          'একটি সংযোগ বিন্দুতে $10\\text{ A}, 5\\text{ A}$ ও $I$ প্রবাহ প্রবেশ করে এবং $20\\text{ A}$ বের হয়। $I$-এর মান কত?',
          '$5\\text{ A}$',
          '$10\\text{ A}$',
          '$15\\text{ A}$',
          '$-5\\text{ A}$',
          'কার্শফের প্রথম সূত্রানুযায়ী $10 + 5 + I = 20 \\Rightarrow I = 5\\text{ A}$।',
        ],
        [
          'মিটার ব্রিজ ও পোস্ট অফিস বক্স কোন নীতির ভিত্তিতে কাজ করে?',
          'হুইটস্টোন ব্রিজ নীতি',
          'বায়োট-স্যাভার্ট সূত্র',
          'অ্যাম্পিয়ারের সূত্র',
          'ফ্যারাডের সূত্র',
          'মিটার ব্রিজ এবং পোস্ট অফিস বক্স উভয়ই হুইটস্টোন ব্রিজের শূন্য বিক্ষেপ নীতিতে ($P/Q = R/S$) কাজ করে।',
        ],
      ], rng);
      return buildSmartMcq({
        signature: `ce79-s6-${prompt.length}`,
        typeId: 79,
        formulaIndex: 0,
        formulaLabel: 'কার্শফ ও যন্ত্রের নীতি ট্র্যাপ',
        stage,
        prompt,
        correct,
        distractors: [d1, d2, d3],
        explanation: {
          formulaUsed: 'KCL $\\to$ আধান; KVL $\\to$ শক্তি; মিটার ব্রিজ $\\to$ হুইটস্টোন নীতি',
          whyThisValue: why,
          steps: [why],
        },
        rng,
      });
    },
  },
];

export const CH23_CURRENT_ELECTRICITY_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  72: T72_SMART,
  73: T73_SMART,
  74: T74_SMART,
  75: T75_SMART,
  76: T76_SMART,
  77: T77_SMART,
  78: T78_SMART,
  79: T79_SMART,
};
