import type { GeneratedQuestion, QuizExplanation, SmartPatternDef } from '../types';
import { buildSmartMcq as buildSmartMcqBase, pickOne as pickFrom } from './helpers';

interface NuclearSmartInput {
  signature: string;
  typeId: number;
  patternId: string;
  patternLabel: string;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  correct: string;
  distractors: readonly string[];
  explanation: QuizExplanation;
  rng: () => number;
}

function buildSmartMcq(input: NuclearSmartInput): GeneratedQuestion {
  const stageMatch = input.signature.match(/-(core|mistakes|infinite)$/);
  const stage = (stageMatch ? stageMatch[1] : 'core') as 'core' | 'mistakes' | 'infinite';
  return {
    ...buildSmartMcqBase({
      signature: input.signature,
      typeId: input.typeId,
      formulaIndex: input.formulaIndex,
      formulaLabel: input.formulaLabel,
      prompt: input.prompt,
      correct: input.correct,
      distractors: input.distractors,
      explanation: input.explanation,
      rng: input.rng,
      stage,
    }),
    patternId: input.patternId,
    patternLabel: input.patternLabel,
  };
}

/**
 * Physics 2nd Paper — Chapter 9: পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান
 * 36 Parametric 3-Stage Smart Practice Patterns (Types 101–106 × 6 patterns each).
 */
export const CH29_NUCLEAR_PHYSICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 101: পরমাণু মডেল, নিউক্লিয়াসের গঠন ও আইসোটোপ-আইসোবার
  // =========================================================================
  101: [
    {
      id: 'np101-p1-neutron',
      label: 'নিউট্রন সংখ্যা (A - Z) নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const nuclei = [
          { sym: '\\text{Al}', a: 27, z: 13 },
          { sym: '\\text{U}', a: 235, z: 92 },
          { sym: '\\text{Na}', a: 23, z: 11 },
          { sym: '\\text{Fe}', a: 56, z: 26 },
          { sym: '\\text{Th}', a: 234, z: 90 },
          { sym: '\\text{K}', a: 39, z: 19 },
        ];
        const c = pickFrom(nuclei, rng);
        const n = c.a - c.z;
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p1-neutron',
          patternLabel: 'নিউট্রন সংখ্যা (A - Z) নির্ণয়',
          formulaIndex: 0,
          formulaLabel: '$N = A - Z$',
          signature: `np101-p1-${c.a}-${c.z}-${stage}`,
          prompt: `একটি নিউক্লিয়াসের সংকেত $^{${c.a}}_{${c.z}}${c.sym}$ হলে এর নিউট্রন সংখ্যা কত?`,
          correct: `$${n}$`,
          distractors: [`$${c.z}$`, `$${c.a}$`, `$${c.a + c.z}$`],
          explanation: {
            formulaUsed: '$N = A - Z$',
            whyThisValue: `উপরের ভরসংখ্যা $${c.a}$ থেকে নিচের প্রোটন সংখ্যা $${c.z}$ বিয়োগ করলে নিউট্রন সংখ্যা $${n}$ পাওয়া যায়।`,
            steps: [`$N = ${c.a} - ${c.z} = ${n}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np101-p2-iso',
      label: 'আইসোটোপ, আইসোবার ও আইসোটোন শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            pair: '$^{40}_{18}\\text{Ar}$ ও $^{40}_{20}\\text{Ca}$',
            ans: 'আইসোবার',
            why: 'উভয়ের ভরসংখ্যা $A=40$ সমান কিন্তু প্রোটন সংখ্যা ভিন্ন।',
          },
          {
            pair: '$^{1}_{1}\\text{H}$ ও $^{3}_{1}\\text{H}$',
            ans: 'আইসোটোপ',
            why: 'উভয়ের পারমাণবিক (প্রোটন) সংখ্যা $Z=1$ সমান কিন্তু ভরসংখ্যা ভিন্ন।',
          },
          {
            pair: '$^{14}_{6}\\text{C}$ ও $^{16}_{8}\\text{O}$',
            ans: 'আইসোটোন',
            why: 'উভয়ের নিউট্রন সংখ্যা $N = 14-6 = 16-8 = 8$ সমান।',
          },
          {
            pair: '$^{14}_{6}\\text{C}$ ও $^{14}_{7}\\text{N}$',
            ans: 'আইসোবার',
            why: 'উভয়ের ভরসংখ্যা $A=14$ সমান, তাই এরা আইসোবার।',
          },
          {
            pair: '$^{30}_{14}\\text{Si}$ ও $^{31}_{15}\\text{P}$',
            ans: 'আইসোটোন',
            why: 'উভয়ের নিউট্রন সংখ্যা $N = 16$ সমান।',
          },
        ];
        const c = pickFrom(cases, rng);
        const all = ['আইসোটোপ', 'আইসোবার', 'আইসোটোন', 'আইসোমার'];
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p2-iso',
          patternLabel: 'আইসোটোপ, আইসোবার ও আইসোটোন শনাক্তকরণ',
          formulaIndex: 1,
          formulaLabel: 'টোপ=$Z$, বার=$A$, টোন=$N$',
          signature: `np101-p2-${c.ans}-${c.pair.slice(0, 10)}-${stage}`,
          prompt: `${c.pair} পরস্পরের কী?`,
          correct: c.ans,
          distractors: all.filter((x) => x !== c.ans),
          explanation: {
            formulaUsed: 'আইসোটোপ ($Z$ সমান) · আইসোবার ($A$ সমান) · আইসোটোন ($A-Z$ সমান)',
            whyThisValue: c.why,
            steps: [`সঠিক সম্পর্ক: ${c.ans}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np101-p3-nuc-radius',
      label: 'নিউক্লিয়াসের ব্যাসার্ধ অনুপাত (R ∝ A^(1/3))',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { a1: 8, a2: 27, r: '$2 : 3$', w: ['$8 : 27$', '$4 : 9$', '$3 : 2$'] },
          { a1: 27, a2: 64, r: '$3 : 4$', w: ['$27 : 64$', '$9 : 16$', '$4 : 3$'] },
          { a1: 8, a2: 64, r: '$1 : 2$', w: ['$1 : 8$', '$1 : 4$', '$2 : 1$'] },
          { a1: 27, a2: 125, r: '$3 : 5$', w: ['$9 : 25$', '$27 : 125$', '$5 : 3$'] },
        ];
        const c = pickFrom(pairs, rng);
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p3-nuc-radius',
          patternLabel: 'নিউক্লিয়াসের ব্যাসার্ধ অনুপাত (R ∝ A^(1/3))',
          formulaIndex: 1,
          formulaLabel: '$R \\propto A^{1/3}$',
          signature: `np101-p3-${c.a1}-${c.a2}-${stage}`,
          prompt: `দুটি নিউক্লিয়াসের ভরসংখ্যা যথাক্রমে $${c.a1}$ ও $${c.a2}$ হলে তাদের ব্যাসার্ধের অনুপাত $R_1 : R_2$ কত?`,
          correct: c.r,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}$',
            whyThisValue: `ঘনমূল নিলে $(${c.a1}/${c.a2})^{1/3} = ${c.r.replace(/\$/g, '')}$ পাওয়া যায়।`,
            steps: [`$R_1 : R_2 = \\sqrt[3]{${c.a1}} : \\sqrt[3]{${c.a2}} = ${c.r.replace(/\$/g, '')}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np101-p4-nuc-electron',
      label: 'নিউক্লিয়াসে ইলেকট্রন ফাঁদ ও নিউক্লিয়ন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$^{238}_{92}\\text{U}$ নিউক্লিয়াসে ইলেকট্রনের সংখ্যা কত?',
            a: '$0$',
            w: ['$92$', '$146$', '$238$'],
            why: 'ইলেকট্রন নিউক্লিয়াসের ভেতরে কখনোই থাকে না; নিউক্লিয়াসে শুধু প্রোটন ও নিউট্রন থাকে।',
          },
          {
            q: '$^{35}_{17}\\text{Cl}$ পরমাণুতে মোট নিউক্লিয়ন সংখ্যা কত?',
            a: '$35$',
            w: ['$17$', '$18$', '$52$'],
            why: 'নিউক্লিয়ন সংখ্যা = প্রোটন + নিউট্রন = ভরসংখ্যা $A = 35$।',
          },
          {
            q: '$^{232}_{90}\\text{Th}$ নিউক্লিয়াসে ইলেকট্রনের সংখ্যা কত?',
            a: '$0$',
            w: ['$90$', '$142$', '$232$'],
            why: 'যেকোনো নিউক্লিয়াসে ইলেকট্রনের সংখ্যা সর্বদা $0$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p4-nuc-electron',
          patternLabel: 'নিউক্লিয়াসে ইলেকট্রন ফাঁদ ও নিউক্লিয়ন',
          formulaIndex: 0,
          formulaLabel: 'নিউক্লিয়াসে $e^- = 0$; নিউক্লিয়ন $= A$',
          signature: `np101-p4-${c.a}-${c.q.slice(0, 12)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'নিউক্লিয়ন $= A$, নিউক্লিয়াসে $e^- = 0$',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np101-p5-transition-freq',
      label: 'শক্তিস্তর পার্থক্য থেকে ফোটন কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { e2: -1.5, e1: -3.4, diff: '1.9', w: ['4.9', '-1.9', '1.5'] },
          { e2: -3.4, e1: -13.6, diff: '10.2', w: ['17.0', '-10.2', '3.4'] },
          { e2: -1.5, e1: -13.6, diff: '12.1', w: ['15.1', '-12.1', '1.5'] },
          { e2: -0.85, e1: -3.4, diff: '2.55', w: ['4.25', '-2.55', '0.85'] },
        ];
        const c = pickFrom(pairs, rng);
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p5-transition-freq',
          patternLabel: 'শক্তিস্তর পার্থক্য থেকে ফোটন কম্পাঙ্ক',
          formulaIndex: 0,
          formulaLabel: '$f = \\frac{E_2 - E_1}{h}$',
          signature: `np101-p5-${c.diff}-${stage}`,
          prompt: `একটি হাইড্রোজেন পরমাণু $${c.e2}\\text{ eV}$ শক্তিস্তর থেকে $${c.e1}\\text{ eV}$ স্তরে নামলে নিঃসৃত ফোটনের কম্পাঙ্ক কত?`,
          correct: `$\\frac{${c.diff}}{h}$`,
          distractors: c.w.map((x) => `$\\frac{${x}}{h}$`),
          explanation: {
            formulaUsed: '$hf = E_2 - E_1 \\Rightarrow f = \\frac{E_2 - E_1}{h}$',
            whyThisValue: `$${c.e2} - (${c.e1}) = ${c.diff}\\text{ eV}$, তাই $f = \\frac{${c.diff}}{h}$ ($h$ $\\text{eV}\\cdot\\text{s}$ এককে)।`,
            steps: [`$f = \\frac{${c.diff}}{h}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np101-p6-carriers',
      label: 'আবিষ্কারক, বাহক কণা ও বর্ণালি ক্রম',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'তড়িৎচৌম্বক বলের ক্ষেত্র-বাহক কণা কোনটি?',
            a: 'ফোটন',
            w: ['গ্রাভিটন', 'মেসন', 'নিউট্রিনো'],
            why: 'তড়িৎচৌম্বক বল ফোটন কণার বিনিময়ের মাধ্যমে ক্রিয়া করে।',
          },
          {
            q: 'ইলেকট্রনের অ্যান্টিপার্টিকেল কোনটি?',
            a: 'পজিট্রন',
            w: ['প্রোটন', 'নিউট্রন', 'মেসন'],
            why: 'পজিট্রন ($e^+$) হলো ইলেকট্রনের সমান ভর ও বিপরীত চার্জযুক্ত প্রতিকণা।',
          },
          {
            q: 'নিউট্রন কে আবিষ্কার করেন?',
            a: 'জে. চ্যাডউইক',
            w: ['ই. রাদারফোর্ড', 'জে. জে. থমসন', 'নীলস বোর'],
            why: '১৯৩২ সালে জেমস চ্যাডউইক নিউট্রন আবিষ্কার করেন।',
          },
          {
            q: 'তড়িৎচৌম্বকীয় বর্ণালির কোন অঞ্চলের ফোটন শক্তি সর্বাধিক?',
            a: 'গামা রশ্মি',
            w: ['এক্স-রশ্মি', 'অতিবেগুনি রশ্মি', 'অবলোহিত রশ্মি'],
            why: 'গামা রশ্মির কম্পাঙ্ক সর্বোচ্চ হওয়ায় এর ফোটন শক্তি সর্বাধিক।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 101,
          patternId: 'np101-p6-carriers',
          patternLabel: 'আবিষ্কারক, বাহক কণা ও বর্ণালি ক্রম',
          formulaIndex: 2,
          formulaLabel: 'মৌলিক কণা ও বর্ণালি',
          signature: `np101-p6-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'মৌলিক কণা ও বর্ণালির শক্তিক্রম',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 102: বোর কক্ষপথের ব্যাসার্ধ, বেগ, শক্তিস্তর ও ফোটন বিকিরণ
  // =========================================================================
  102: [
    {
      id: 'np102-p1-h-energy',
      label: 'হাইড্রোজেনের n-তম কক্ষের শক্তি',
      generate: (stage, rng = Math.random) => {
        const levels = [
          { n: 2, e: '-3.4', w: ['-6.8', '-1.51', '-27.2'] },
          { n: 3, e: '-1.51', w: ['-3.4', '-4.53', '-0.85'] },
          { n: 4, e: '-0.85', w: ['-3.4', '-1.51', '-1.70'] },
        ];
        const c = pickFrom(levels, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p1-h-energy',
          patternLabel: 'হাইড্রোজেনের n-তম কক্ষের শক্তি',
          formulaIndex: 0,
          formulaLabel: '$E_n = -\\frac{13.6}{n^2}\\text{ eV}$',
          signature: `np102-p1-n${c.n}-${stage}`,
          prompt: `হাইড্রোজেন পরমাণুর ১ম বোর কক্ষের শক্তি $-13.6\\text{ eV}$ হলে $n = ${c.n}$ কক্ষপথের শক্তি কত?`,
          correct: `$${c.e}\\text{ eV}$`,
          distractors: c.w.map((x) => `$${x}\\text{ eV}$`),
          explanation: {
            formulaUsed: '$E_n = -\\frac{13.6}{n^2}\\text{ eV}$',
            whyThisValue: `$E_${c.n} = \\frac{-13.6}{${c.n}^2} = \\frac{-13.6}{${c.n * c.n}} = ${c.e}\\text{ eV}$।`,
            steps: [`$E_${c.n} = ${c.e}\\text{ eV}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np102-p2-custom-e1',
      label: 'অজানা পরমাণুর E1 থেকে En নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { e1: -16, n: 2, ans: -4, w: [-8, -2, -32] },
          { e1: -36, n: 3, ans: -4, w: [-12, -9, -18] },
          { e1: -20, n: 2, ans: -5, w: [-10, -4, -40] },
          { e1: -64, n: 4, ans: -4, w: [-16, -8, -32] },
          { e1: -54, n: 3, ans: -6, w: [-18, -9, -27] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p2-custom-e1',
          patternLabel: 'অজানা পরমাণুর E1 থেকে En নির্ণয়',
          formulaIndex: 0,
          formulaLabel: '$E_n = \\frac{E_1}{n^2}$',
          signature: `np102-p2-${c.e1}-${c.n}-${stage}`,
          prompt: `কোনো পরমাণুর প্রথম কক্ষপথের শক্তি $${c.e1}\\text{ eV}$ হলে তার $n = ${c.n}$ কক্ষপথের শক্তি কত?`,
          correct: `$${c.ans}\\text{ eV}$`,
          distractors: c.w.map((x) => `$${x}\\text{ eV}$`),
          explanation: {
            formulaUsed: '$E_n = \\frac{E_1}{n^2}$',
            whyThisValue: `$${c.e1}$-কে $${c.n}^2 = ${c.n * c.n}$ দিয়ে ভাগ করলে $${c.ans}\\text{ eV}$ হয়।`,
            steps: [`$E_${c.n} = \\frac{${c.e1}}{${c.n * c.n}} = ${c.ans}\\text{ eV}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np102-p3-radius',
      label: 'বোর কক্ষপথের ব্যাসার্ধ ও অনুপাত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n: 2, r: '2.12', w: ['1.06', '4.77', '0.265'] },
          { n: 3, r: '4.77', w: ['1.59', '2.12', '8.48'] },
          { n: 4, r: '8.48', w: ['2.12', '4.77', '6.36'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p3-radius',
          patternLabel: 'বোর কক্ষপথের ব্যাসার্ধ ও অনুপাত',
          formulaIndex: 1,
          formulaLabel: '$r_n = 0.53\\,n^2\\text{ \\AA}$',
          signature: `np102-p3-n${c.n}-${stage}`,
          prompt: `হাইড্রোজেনের ১ম বোর কক্ষপথের ব্যাসার্ধ $0.53\\text{ \\AA}$ হলে $n = ${c.n}$ কক্ষপথের ব্যাসার্ধ কত?`,
          correct: `$${c.r}\\text{ \\AA}$`,
          distractors: c.w.map((x) => `$${x}\\text{ \\AA}$`),
          explanation: {
            formulaUsed: '$r_n = n^2 \\times 0.53\\text{ \\AA}$',
            whyThisValue: `$r_${c.n} = ${c.n}^2 \\times 0.53 = ${c.n * c.n} \\times 0.53 = ${c.r}\\text{ \\AA}$।`,
            steps: [`$r_${c.n} = ${c.r}\\text{ \\AA}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np102-p4-period',
      label: 'পর্যায়কালের অনুপাত (T ∝ n^3)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { n1: 4, ratio: '8', n2: 2, w: [1, 3, 8] },
          { n1: 6, ratio: '27', n2: 2, w: [3, 4, 1] },
          { n1: 2, ratio: '8', n2: 1, w: [4, 3, 2] },
          { n1: 3, ratio: '27', n2: 1, w: [2, 6, 9] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p4-period',
          patternLabel: 'পর্যায়কালের অনুপাত (T ∝ n^3)',
          formulaIndex: 1,
          formulaLabel: '$T_n \\propto n^3$',
          signature: `np102-p4-${c.n1}-${c.n2}-${stage}`,
          prompt: `হাইড্রোজেন পরমাণুর ইলেকট্রন $n_1 = ${c.n1}$ থেকে $n_2$ কক্ষে নামায় পূর্বের পর্যায়কাল নতুনের $${c.ratio}$ গুণ হলো। $n_2$-এর মান কত?`,
          correct: `$${c.n2}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\frac{T_2}{T_1} = \\left(\\frac{n_2}{n_1}\\right)^3$',
            whyThisValue: `$\\frac{n_2}{${c.n1}} = \\sqrt[3]{\\frac{1}{${c.ratio}}} \\Rightarrow n_2 = ${c.n2}$।`,
            steps: [`$n_2 = ${c.n1} \\times \\sqrt[3]{1/${c.ratio}} = ${c.n2}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np102-p5-photon-e',
      label: 'ফোটন শক্তি ও তরঙ্গদৈর্ঘ্য (E = hc/λ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: '6630\\text{ \\AA}', ans: '$3 \\times 10^{-19}\\text{ J}$', w: ['$6 \\times 10^{-19}\\text{ J}$', '$4 \\times 10^{-19}\\text{ J}$', '$1.5 \\times 10^{-19}\\text{ J}$'] },
          { lam: '3315\\text{ \\AA}', ans: '$6 \\times 10^{-19}\\text{ J}$', w: ['$3 \\times 10^{-19}\\text{ J}$', '$4 \\times 10^{-19}\\text{ J}$', '$9 \\times 10^{-19}\\text{ J}$'] },
          { lam: '6630\\text{ \\AA}', ans: '$1.875\\text{ eV}$', w: ['$3.75\\text{ eV}$', '$2.50\\text{ eV}$', '$1.25\\text{ eV}$'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p5-photon-e',
          patternLabel: 'ফোটন শক্তি ও তরঙ্গদৈর্ঘ্য (E = hc/λ)',
          formulaIndex: 2,
          formulaLabel: '$E = \\frac{hc}{\\lambda}$',
          signature: `np102-p5-${c.ans}-${stage}`,
          prompt: `$${c.lam}$ তরঙ্গদৈর্ঘ্যের একটি ফোটনের শক্তি কত?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$E = \\frac{hc}{\\lambda}$ ($h = 6.63\\times 10^{-34}\\text{ J}\\cdot\\text{s}$)',
            whyThisValue: `মান বসিয়ে সহজ কাটাকাটি করলে উত্তর আসে ${c.ans}।`,
            steps: [`$E = \\frac{6.63\\times 10^{-34} \\times 3\\times 10^8}{\\lambda} = ${c.ans.replace(/\$/g, '')}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np102-p6-rules',
      label: 'বোর অনুপাত ও বিভব-বেগ সূত্র',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$V$ বিভব পার্থক্যে ত্বরিত ইলেকট্রনের বেগ $v$ ও বিভবের সম্পর্ক কোনটি?',
            a: '$v = \\sqrt{\\frac{2eV}{m}}$',
            w: ['$v = \\sqrt{\\frac{eV}{m}}$', '$v = \\frac{2eV}{m}$', '$v = \\sqrt{\\frac{eV}{2m}}$'],
            why: '$\\frac{1}{2}mv^2 = eV$ থেকে $v = \\sqrt{\\frac{2eV}{m}}$।',
          },
          {
            q: 'হাইড্রোজেন পরমাণুতে কোন স্থানান্তরে সর্বাধিক শক্তির ফোটন নিঃসৃত হয়?',
            a: '$n = 2 \\to n = 1$',
            w: ['$n = \\infty \\to n = 2$', '$n = 1 \\to n = 2$', '$n = 3 \\to n = 2$'],
            why: '$n=2 \\to 1$ ধাপে $10.2\\text{ eV}$ নির্গত হয়, যা অন্য যেকোনো উচ্চতর ঝাঁপের চেয়ে বড়।',
          },
          {
            q: 'প্রথম তিনটি বোর কক্ষপথের ব্যাসার্ধের অনুপাত $r_1 : r_2 : r_3$ কত?',
            a: '$1 : 4 : 9$',
            w: ['$1 : 2 : 3$', '$1 : 8 : 27$', '$1 : \\frac{1}{4} : \\frac{1}{9}$'],
            why: '$r_n \\propto n^2$ হওয়ায় $1^2 : 2^2 : 3^2 = 1 : 4 : 9$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 102,
          patternId: 'np102-p6-rules',
          patternLabel: 'বোর অনুপাত ও বিভব-বেগ সূত্র',
          formulaIndex: 1,
          formulaLabel: 'বোর কক্ষপথের সূত্রসমূহ',
          signature: `np102-p6-${c.a.slice(0, 14)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'বোর মডেল ও শক্তি সংরক্ষণ',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 103: তেজস্ক্রিয়তা, α-β-γ রশ্মির ধর্ম ও একক (Bq, Ci)
  // =========================================================================
  103: [
    {
      id: 'np103-p1-order',
      label: 'ভেদনক্ষমতা ও আয়নন ক্ষমতার ক্রম',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'বেশি থেকে কম ভেদনক্ষমতার সঠিক ক্রম কোনটি?',
            a: '$\\gamma > \\beta > \\alpha$',
            w: ['$\\alpha > \\beta > \\gamma$', '$\\gamma > \\alpha > \\beta$', '$\\beta > \\gamma > \\alpha$'],
            why: 'গামা রশ্মির ভেদনক্ষমতা সর্বাধিক এবং আলফা কণার সর্বনিম্ন।',
          },
          {
            q: 'বেশি থেকে কম আয়নন ক্ষমতার (ionizing power) সঠিক ক্রম কোনটি?',
            a: '$\\alpha > \\beta > \\gamma$',
            w: ['$\\gamma > \\beta > \\alpha$', '$\\beta > \\alpha > \\gamma$', '$\\gamma > \\alpha > \\beta$'],
            why: 'ভারী ও $+2$ চার্জযুক্ত হওয়ায় আলফা কণার আয়নন ক্ষমতা সর্বাধিক।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p1-order',
          patternLabel: 'ভেদনক্ষমতা ও আয়নন ক্ষমতার ক্রম',
          formulaIndex: 0,
          formulaLabel: 'ভেদন: $\\gamma>\\beta>\\alpha$; আয়নন: $\\alpha>\\beta>\\gamma$',
          signature: `np103-p1-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'ভেদনক্ষমতা ও আয়নন ক্ষমতা পরস্পর বিপরীত ক্রমে',
            whyThisValue: c.why,
            steps: [`সঠিক ক্রম: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np103-p2-charge',
      label: 'α, β, γ-এর চার্জ ও গঠন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$\\alpha$, $\\beta^-$ এবং $\\gamma$ রশ্মির আপেক্ষিক চার্জ যথাক্রমে কত?',
            a: '$+2, -1$ এবং $0$',
            w: ['$-2, +1$ এবং $0$', '$+1, -1$ এবং $0$', '$+4, -1$ এবং $0$'],
            why: '$\\alpha = \\text{He}^{2+}$ ($+2$), $\\beta^- = e^-$ ($-1$), $\\gamma$ নিরপেক্ষ ($0$)।',
          },
          {
            q: 'একটি আলফা কণায় ($^4_2\\text{He}^{2+}$) প্রোটন, নিউট্রন ও ইলেকট্রন সংখ্যা যথাক্রমে কত?',
            a: '$2, 2, 0$',
            w: ['$2, 2, 2$', '$4, 2, 0$', '$2, 4, 2$'],
            why: 'আলফা কণা হিলিয়াম নিউক্লিয়াস—এতে ২ প্রোটন, ২ নিউট্রন এবং ০টি ইলেকট্রন থাকে।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p2-charge',
          patternLabel: 'α, β, γ-এর চার্জ ও গঠন',
          formulaIndex: 0,
          formulaLabel: '$\\alpha(+2), \\beta^-(-1), \\gamma(0)$',
          signature: `np103-p2-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\alpha = {}^4_2\\text{He}^{2+},\\; \\beta^- = {}^0_{-1}e,\\; \\gamma = {}^0_0\\gamma$',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np103-p3-beta-decay',
      label: 'বিটা ক্ষয়, বল ও নিউট্রিনো',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'বিটা ক্ষয় কোন মৌলিক বলের প্রভাবে ঘটে?',
            a: 'দুর্বল নিউক্লীয় বল',
            w: ['সবল নিউক্লীয় বল', 'তড়িৎচৌম্বকীয় বল', 'মহাকর্ষ বল'],
            why: 'নিউট্রন থেকে প্রোটন রূপান্তর দুর্বল নিউক্লীয় বল দ্বারা পরিচালিত হয়।',
          },
          {
            q: 'নিউক্লিয়াস থেকে $\\beta^-$ কণা নিঃসরণের ফলে কোন কণার সংখ্যা $1$ বৃদ্ধি পায়?',
            a: 'প্রোটন',
            w: ['নিউট্রন', 'নিউক্লিয়ন', 'আলফা কণা'],
            why: '$n \\to p + e^- + \\bar{\\nu}_e$ হওয়ায় প্রোটন সংখ্যা $1$ বাড়ে এবং ভরসংখ্যা স্থির থাকে।',
          },
          {
            q: '$\\beta^-$ ক্ষয়ের সময় ইলেকট্রনের সাথে কোন চার্জহীন কণা নির্গত হয়?',
            a: 'অ্যান্টিনিউট্রিনো',
            w: ['পজিট্রন', 'প্রোটন', 'মেসন'],
            why: '$\\beta^-$ ক্ষয়ে চার্জহীন অ্যান্টিনিউট্রিনো ($\\bar{\\nu}_e$) নির্গত হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p3-beta-decay',
          patternLabel: 'বিটা ক্ষয়, বল ও নিউট্রিনো',
          formulaIndex: 1,
          formulaLabel: '$n \\to p + e^- + \\bar{\\nu}_e$',
          signature: `np103-p3-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'দুর্বল নিউক্লীয় বল: $n \\to p + e^- + \\bar{\\nu}_e$',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np103-p4-units',
      label: 'তেজস্ক্রিয়তার একক রূপান্তর (Ci ও Bq)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'তেজস্ক্রিয়তার একক কুরি (Ci) ও বেকেরেল (Bq)-এর মধ্যে সঠিক সম্পর্ক কোনটি?',
            a: '$1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$',
            w: [
              '$1\\text{ Ci} = 3.7 \\times 10^{11}\\text{ Bq}$',
              '$1\\text{ Ci} = 3.7 \\times 10^{9}\\text{ Bq}$',
              '$1\\text{ Ci} = 2.7 \\times 10^{10}\\text{ Bq}$',
            ],
            why: '$1\\text{ Ci}$ হলো $1\\text{ g}$ রেডিয়ামের সক্রিয়তা $= 3.7 \\times 10^{10}\\text{ decay/s (Bq)}$।',
          },
          {
            q: '$1\\text{ Bq}$ সমান কত কুরি (Ci)?',
            a: '$2.7 \\times 10^{-11}\\text{ Ci}$',
            w: [
              '$3.7 \\times 10^{-11}\\text{ Ci}$',
              '$3.7 \\times 10^{10}\\text{ Ci}$',
              '$2.7 \\times 10^{-10}\\text{ Ci}$',
            ],
            why: '$1\\text{ Bq} = \\frac{1}{3.7 \\times 10^{10}}\\text{ Ci} \\approx 2.7 \\times 10^{-11}\\text{ Ci}$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p4-units',
          patternLabel: 'তেজস্ক্রিয়তার একক রূপান্তর (Ci ও Bq)',
          formulaIndex: 2,
          formulaLabel: '$1\\text{ Ci} = 3.7\\times 10^{10}\\text{ Bq}$',
          signature: `np103-p4-${c.a.slice(0, 12)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$1\\text{ Ci} = 3.7\\times 10^{10}\\text{ Bq}$',
            whyThisValue: c.why,
            steps: [`সঠিক সম্পর্ক: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np103-p5-gamma-photon',
      label: 'গামা রশ্মি ও ফোটন ধর্ম যাচাই',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'গামা রশ্মি সম্পর্কে নিচের কোন উক্তিটি ভুল?',
            a: 'এটি চৌম্বকক্ষেত্র দ্বারা বিক্ষিপ্ত হয়',
            w: ['এর কোনো স্থির ভর নেই', 'এটি আধান নিরপেক্ষ', 'এটি আলোর বেগে চলে'],
            why: 'চার্জহীন হওয়ায় গামা রশ্মি তড়িৎ বা চৌম্বকক্ষেত্র দ্বারা বিক্ষিপ্ত হয় না।',
          },
          {
            q: 'ফোটন কণা সম্পর্কে নিচের কোন তথ্যটি অসত্য?',
            a: 'এর ভরবেগ শূন্য',
            w: ['এর স্থির ভর শূন্য', 'এটি চার্জ নিরপেক্ষ', 'এটি আলোর বেগে চলে'],
            why: 'ফোটনের স্থির ভর শূন্য হলেও এর ভরবেগ $p = h/\\lambda \\neq 0$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p5-gamma-photon',
          patternLabel: 'গামা রশ্মি ও ফোটন ধর্ম যাচাই',
          formulaIndex: 0,
          formulaLabel: 'গামা রশ্মি ও ফোটন',
          signature: `np103-p5-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\gamma$ = নিরপেক্ষ তড়িৎচুম্বকীয় তরঙ্গ; $p = h/\\lambda \\neq 0$',
            whyThisValue: c.why,
            steps: [`ভুল উক্তি: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np103-p6-nuclear-event',
      label: 'নিউক্লীয় ঘটনা ও চিকিৎসা প্রয়োগ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোন বিকিরণটি নিউক্লীয় ঘটনা নয়?',
            a: 'এক্স-রশ্মি (X-ray)',
            w: ['আলফা রশ্মি', 'বিটা রশ্মি', 'গামা রশ্মি'],
            why: 'X-রশ্মি কক্ষপথের/দ্রুত ইলেকট্রনের অবমন্দন থেকে তৈরি হয়, নিউক্লিয়াস থেকে নয়।',
          },
          {
            q: 'ক্যান্সার ও চর্মরোগ চিকিৎসায় কোনটি ব্যবহৃত হয়?',
            a: 'রেডিওআইসোটোপ',
            w: ['মাইক্রোওয়েভ', 'বেতার তরঙ্গ', 'অবলোহিত রশ্মি'],
            why: 'কোবাল্ট-৬০ বা আয়োডিন-১৩১-এর মতো রেডিওআইসোটোপ ক্যান্সার চিকিৎসায় ব্যবহৃত হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 103,
          patternId: 'np103-p6-nuclear-event',
          patternLabel: 'নিউক্লীয় ঘটনা ও চিকিৎসা প্রয়োগ',
          formulaIndex: 2,
          formulaLabel: 'নিউক্লীয় বিকিরণ বনাম X-ray',
          signature: `np103-p6-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\alpha, \\beta, \\gamma$ = নিউক্লীয়; X-ray = ইলেকট্রনজনিত',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 104: তেজস্ক্রিয় ক্ষয় সূত্র, অর্ধায়ু (T1/2), গড় আয়ু (τ) ও ক্ষয় ধ্রুবক
  // =========================================================================
  104: [
    {
      id: 'np104-p1-lambda-t',
      label: 'অর্ধায়ু ↔ ক্ষয় ধ্রুবক (T1/2 = 0.693/λ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: '0.01\\text{ s}^{-1}', t: '69.3\\text{ s}', w: ['6.93\\text{ s}', '0.693\\text{ s}', '693\\text{ s}'] },
          { lam: '0.001\\text{ s}^{-1}', t: '693\\text{ s}', w: ['69.3\\text{ s}', '6.93\\text{ s}', '6930\\text{ s}'] },
          { lam: '0.0231\\text{ min}^{-1}', t: '30\\text{ min}', w: ['15\\text{ min}', '60\\text{ min}', '3\\text{ min}'] },
          { lam: '0.0693\\text{ d}^{-1}', t: '10\\text{ d}', w: ['1\\text{ d}', '100\\text{ d}', '5\\text{ d}'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p1-lambda-t',
          patternLabel: 'অর্ধায়ু ↔ ক্ষয় ধ্রুবক (T1/2 = 0.693/λ)',
          formulaIndex: 0,
          formulaLabel: '$T_{1/2} = \\frac{0.693}{\\lambda}$',
          signature: `np104-p1-${c.t}-${stage}`,
          prompt: `কোনো তেজস্ক্রিয় মৌলের ক্ষয় ধ্রুবক $\\lambda = ${c.lam}$ হলে এর অর্ধায়ু কত?`,
          correct: `$${c.t}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$T_{1/2} = \\frac{0.693}{\\lambda}$',
            whyThisValue: `$0.693$-কে $${c.lam}$ দিয়ে ভাগ করলে $${c.t}$ পাওয়া যায়।`,
            steps: [`$T_{1/2} = ${c.t}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np104-p2-mean-life',
      label: 'অর্ধায়ু ↔ গড় আয়ু (τ = T1/2 / 0.693)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t: '693 দিন', tau: '1000 দিন', w: ['693 দিন', '1386 দিন', '500 দিন'] },
          { t: '4 দিন', tau: '5.77 দিন', w: ['2.77 দিন', '4.77 দিন', '6.77 দিন'] },
          { t: '69.3 বছর', tau: '100 বছর', w: ['48 বছর', '200 বছর', '50 বছর'] },
          { t: '1590 বছর', tau: '2294 বছর', w: ['1102 বছর', '2394 বছর', '3180 বছর'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p2-mean-life',
          patternLabel: 'অর্ধায়ু ↔ গড় আয়ু (τ = T1/2 / 0.693)',
          formulaIndex: 0,
          formulaLabel: '$\\tau = \\frac{T_{1/2}}{0.693} \\approx 1.443\\,T_{1/2}$',
          signature: `np104-p2-${c.tau}-${stage}`,
          prompt: `কোনো তেজস্ক্রিয় পদার্থের অর্ধায়ু ${c.t} হলে এর গড় আয়ু কত?`,
          correct: c.tau,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\tau = \\frac{T_{1/2}}{0.693}$',
            whyThisValue: `গড় আয়ু সবসময় অর্ধায়ুর $1.443$ গুণ, তাই উত্তর ${c.tau}।`,
            steps: [`$\\tau = \\frac{${c.t}}{0.693} \\approx ${c.tau}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np104-p3-remaining-frac',
      label: 'সময় t পর অবশিষ্ট ভগ্নাংশ (1/2)^n',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { th: 12.5, t: 25, n: 2, ans: '\\frac{1}{4}', w: ['\\frac{1}{2}', '\\frac{1}{8}', '\\frac{1}{16}'] },
          { th: 12.5, t: 50, n: 4, ans: '\\frac{1}{16}', w: ['\\frac{1}{4}', '\\frac{1}{8}', '\\frac{1}{32}'] },
          { th: 20, t: 60, n: 3, ans: '\\frac{1}{8}', w: ['\\frac{1}{4}', '\\frac{1}{16}', '\\frac{1}{6}'] },
          { th: 5, t: 25, n: 5, ans: '\\frac{1}{32}', w: ['\\frac{1}{16}', '\\frac{1}{10}', '\\frac{1}{64}'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p3-remaining-frac',
          patternLabel: 'সময় t পর অবশিষ্ট ভগ্নাংশ (1/2)^n',
          formulaIndex: 1,
          formulaLabel: '$\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^{t/T_{1/2}}$',
          signature: `np104-p3-${c.th}-${c.t}-${stage}`,
          prompt: `কোনো তেজস্ক্রিয় পদার্থের অর্ধায়ু $${c.th}$ বছর। $${c.t}$ বছর পর এর কত অংশ অবশিষ্ট থাকবে?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$n = \\frac{t}{T_{1/2}}$, $\\frac{N}{N_0} = \\left(\\frac{1}{2}\\right)^n$',
            whyThisValue: `$n = \\frac{${c.t}}{${c.th}} = ${c.n}$, তাই অবশিষ্ট $= (\\frac{1}{2})^{${c.n}} = ${c.ans}$।`,
            steps: [`$\\frac{N}{N_0} = ${c.ans}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np104-p4-decay-pct',
      label: '৭৫% বা ১৫/১৬ ক্ষয় হতে প্রয়োজনীয় সময়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { th: 10, label: '$75\\%$', n: 2, rem: '\\frac{1}{4}', unit: 'দিন' },
          { th: 15, label: '$75\\%$', n: 2, rem: '\\frac{1}{4}', unit: 'দিন' },
          { th: 8, label: '$87.5\\%$', n: 3, rem: '\\frac{1}{8}', unit: 'দিন' },
          { th: 1600, label: '$\\frac{15}{16}$ অংশ', n: 4, rem: '\\frac{1}{16}', unit: 'বছর' },
          { th: 20, label: '$87.5\\%$', n: 3, rem: '\\frac{1}{8}', unit: 'বছর' },
        ];
        const c = pickFrom(cases, rng);
        const ans = c.th * c.n;
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p4-decay-pct',
          patternLabel: '৭৫% বা ১৫/১৬ ক্ষয় হতে প্রয়োজনীয় সময়',
          formulaIndex: 2,
          formulaLabel: 'অবশিষ্ট $= 1 -$ ক্ষয়প্রাপ্ত $= (1/2)^n$',
          signature: `np104-p4-${c.th}-${c.n}-${stage}`,
          prompt: `একটি তেজস্ক্রিয় পদার্থের অর্ধায়ু $${c.th}$ ${c.unit}। কত সময়ে পদার্থটির ${c.label} ক্ষয়প্রাপ্ত হবে?`,
          correct: `$${ans}$ ${c.unit}`,
          distractors: [
            `$${c.th * (c.n + 1)}$ ${c.unit}`,
            `$${c.th * (c.n - 1)}$ ${c.unit}`,
            `$${c.th * (c.n + 2)}$ ${c.unit}`,
          ],
          explanation: {
            formulaUsed: '$t = n \\times T_{1/2}$',
            whyThisValue: `অবশিষ্ট অংশ $= ${c.rem} = (\\frac{1}{2})^{${c.n}} \\Rightarrow n = ${c.n}$, তাই $t = ${c.n}\\times ${c.th} = ${ans}$ ${c.unit}।`,
            steps: [`$t = ${c.n} \\times ${c.th} = ${ans}$ ${c.unit}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np104-p5-find-halflife',
      label: 'অবশিষ্ট অংশ ও সময় থেকে অর্ধায়ু নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { t: '2 ঘণ্টা', tMin: 120, rem: '\\frac{1}{16}', n: 4, ans: '$30\\text{ min}$', w: ['$15\\text{ min}$', '$45\\text{ min}$', '$60\\text{ min}$'] },
          { t: '15 দিন', tMin: 15, rem: '\\frac{1}{8}', n: 3, ans: '$5$ দিন', w: ['$7.5$ দিন', '$3$ দিন', '$10$ দিন'] },
          { t: '24 দিন', tMin: 24, rem: '\\frac{1}{8}', n: 3, ans: '$8$ দিন', w: ['$6$ দিন', '$12$ দিন', '$4$ দিন'] },
          { t: '14 মিনিট', tMin: 14, rem: '\\frac{1}{16}', n: 4, ans: '$3.5\\text{ min}$', w: ['$7\\text{ min}$', '$1.75\\text{ min}$', '$4.5\\text{ min}$'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p5-find-halflife',
          patternLabel: 'অবশিষ্ট অংশ ও সময় থেকে অর্ধায়ু নির্ণয়',
          formulaIndex: 1,
          formulaLabel: '$T_{1/2} = \\frac{t}{n}$',
          signature: `np104-p5-${c.t}-${stage}`,
          prompt: `${c.t} পর কোনো তেজস্ক্রিয় মৌলের $${c.rem}$ অংশ অবশিষ্ট থাকলে মৌলটির অর্ধায়ু কত?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: `$${c.rem} = \\left(\\frac{1}{2}\\right)^{${c.n}} \\Rightarrow n = ${c.n}$`,
            whyThisValue: `মোট সময়কে $n = ${c.n}$ দিয়ে ভাগ করলে অর্ধায়ু ${c.ans} পাওয়া যায়।`,
            steps: [`$T_{1/2} = \\frac{${c.t}}{${c.n}} = ${c.ans}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np104-p6-mass-decay',
      label: 'ভর বা পরমাণু সংখ্যা হ্রাসের হিসাব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m0: 200, m: 25, th: 10, n: 3, unit: 'দিন' },
          { m0: 160, m: 10, th: 5, n: 4, unit: 'ঘণ্টা' },
          { m0: 80, m: 20, th: 12, n: 2, unit: 'বছর' },
          { m0: 64, m: 4, th: 6, n: 4, unit: 'দিন' },
        ];
        const c = pickFrom(cases, rng);
        const ans = c.n * c.th;
        return buildSmartMcq({
          typeId: 104,
          patternId: 'np104-p6-mass-decay',
          patternLabel: 'ভর বা পরমাণু সংখ্যা হ্রাসের হিসাব',
          formulaIndex: 1,
          formulaLabel: '$M = M_0 (1/2)^n$',
          signature: `np104-p6-${c.m0}-${c.m}-${stage}`,
          prompt: `একটি আইসোটোপের অর্ধায়ু $${c.th}$ ${c.unit}। $${c.m0}\\text{ mg}$ নমুনা কমে $${c.m}\\text{ mg}$ হতে কত সময় লাগবে?`,
          correct: `$${ans}$ ${c.unit}`,
          distractors: [
            `$${(c.n - 1) * c.th}$ ${c.unit}`,
            `$${(c.n + 1) * c.th}$ ${c.unit}`,
            `$${(c.n + 2) * c.th}$ ${c.unit}`,
          ],
          explanation: {
            formulaUsed: '$\\frac{M}{M_0} = \\left(\\frac{1}{2}\\right)^n$',
            whyThisValue: `$\\frac{${c.m}}{${c.m0}} = \\frac{1}{${Math.pow(2, c.n)}} \\Rightarrow n = ${c.n}$, তাই সময় $= ${c.n}\\times ${c.th} = ${ans}$ ${c.unit}।`,
            steps: [`$t = ${c.n} \\times ${c.th} = ${ans}$ ${c.unit}।`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 105: ভরত্রুটি, বন্ধন শক্তি (1 amu = 931.5 MeV), ফিশন ও ফিউশন
  // =========================================================================
  105: [
    {
      id: 'np105-p1-amu-mev',
      label: 'ভরত্রুটি (amu) → বন্ধন শক্তি (MeV)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { dm: '0.01', e: '9.315', w: ['93.15', '0.931', '18.63'] },
          { dm: '0.02', e: '18.63', w: ['9.315', '37.26', '1.863'] },
          { dm: '0.05', e: '46.58', w: ['23.29', '93.15', '4.66'] },
          { dm: '0.10', e: '93.15', w: ['9.315', '931.5', '46.58'] },
          { dm: '0.0377', e: '35.1', w: ['31.2', '32.5', '33.1'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p1-amu-mev',
          patternLabel: 'ভরত্রুটি (amu) → বন্ধন শক্তি (MeV)',
          formulaIndex: 0,
          formulaLabel: '$E_B = \\Delta m \\times 931.5\\text{ MeV}$',
          signature: `np105-p1-${c.dm}-${stage}`,
          prompt: `কোনো নিউক্লিয়াসের ভরত্রুটি $${c.dm}\\text{ amu}$ হলে এর বন্ধন শক্তি প্রায় কত?`,
          correct: `$${c.e}\\text{ MeV}$`,
          distractors: c.w.map((x) => `$${x}\\text{ MeV}$`),
          explanation: {
            formulaUsed: '$E_B = \\Delta m(\\text{amu}) \\times 931.5\\text{ MeV}$',
            whyThisValue: `$${c.dm} \\times 931.5 \\approx ${c.e}\\text{ MeV}$।`,
            steps: [`$E_B = ${c.dm} \\times 931.5 \\approx ${c.e}\\text{ MeV}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np105-p2-amu-unit',
      label: '১ amu-এর সমতুল্য শক্তি ও একক ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$1\\text{ amu}$ ভরের সমতুল্য শক্তি কোনটি?',
            a: '$931.5\\text{ MeV}$',
            w: ['$931.5\\text{ eV}$', '$931.5\\text{ keV}$', '$931.5\\text{ J}$'],
            why: '$1\\text{ amu} = 1.66\\times 10^{-27}\\text{ kg} \\equiv 931.5\\text{ MeV}$।',
          },
          {
            q: '$2\\text{ amu}$ ভর সম্পূর্ণরূপে শক্তিতে রূপান্তরিত হলে কত শক্তি উৎপন্ন হবে?',
            a: '$1863\\text{ MeV}$',
            w: ['$931.5\\text{ MeV}$', '$1863\\text{ keV}$', '$465.75\\text{ MeV}$'],
            why: '$2 \\times 931.5 = 1863\\text{ MeV}$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p2-amu-unit',
          patternLabel: '১ amu-এর সমতুল্য শক্তি ও একক ফাঁদ',
          formulaIndex: 0,
          formulaLabel: '$1\\text{ amu} = 931.5\\text{ MeV}$',
          signature: `np105-p2-${c.a}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$1\\text{ amu} \\equiv 931.5\\text{ MeV}$',
            whyThisValue: c.why,
            steps: [`সঠিক মান: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np105-p3-fission-vs-fusion',
      label: 'ফিশন বনাম ফিউশন শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'সূর্য ও নক্ষত্রে নিরবচ্ছিন্ন শক্তি উৎপন্ন হয় কোন প্রক্রিয়ায়?',
            a: 'নিউক্লীয় ফিউশন',
            w: ['নিউক্লীয় ফিশন', 'রাসায়নিক দহন', 'আলফা ক্ষয়'],
            why: 'সূর্যের কেন্দ্রে হাইড্রোজেন নিউক্লিয়াস যুক্ত হয়ে হিলিয়াম গঠন (ফিউশন) ঘটে।',
          },
          {
            q: 'পারমাণবিক বিদ্যুৎ চুল্লিতে কোন বিক্রিয়া দ্বারা তাপশক্তি উৎপন্ন করা হয়?',
            a: 'নিউক্লীয় ফিশন',
            w: ['নিউক্লীয় ফিউশন', 'বিটা ক্ষয়', 'জোড় উৎপাদন'],
            why: 'পারমাণবিক চুল্লিতে ${}^{235}\\text{U}$-এর নিয়ন্ত্রিত ফিশন চেইন বিক্রিয়া ঘটে।',
          },
          {
            q: 'একাধিক হালকা নিউক্লিয়াস একত্রিত হয়ে ভারী নিউক্লিয়াস গঠনের প্রক্রিয়াকে কী বলে?',
            a: 'নিউক্লীয় ফিউশন',
            w: ['নিউক্লীয় ফিশন', 'তেজস্ক্রিয় ক্ষয়', 'অবক্ষয়'],
            why: 'হালকা $\\to$ ভারী সংযোজনই হলো নিউক্লীয় ফিউশন।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p3-fission-vs-fusion',
          patternLabel: 'ফিশন বনাম ফিউশন শনাক্তকরণ',
          formulaIndex: 1,
          formulaLabel: 'চুল্লি=ফিশন; সূর্য/নক্ষত্র=ফিউশন',
          signature: `np105-p3-${c.a}-${c.q.slice(0, 12)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'ফিশন = বিভাজন (ভাঙ্গা), ফিউশন = সংযোজন (জোড়া)',
            whyThisValue: c.why,
            steps: [`সঠিক প্রক্রিয়া: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np105-p4-u235-energy',
      label: 'U-235 ফিশনে মোট শক্তি হিসাব',
      generate: (stage, rng = Math.random) => {
        const counts = [1, 2, 3, 5];
        const k = pickFrom(counts, rng);
        const e = k * 200;
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p4-u235-energy',
          patternLabel: 'U-235 ফিশনে মোট শক্তি হিসাব',
          formulaIndex: 1,
          formulaLabel: '১টি ${}^{235}\\text{U}$ ফিশন $= 200\\text{ MeV}$',
          signature: `np105-p4-${k}-${stage}`,
          prompt: `$${k}$টি $ {}^{235}_{92}\\text{U}$ নিউক্লিয়াসের ধীর নিউট্রন দ্বারা ফিশনে মোট কত শক্তি নির্গত হয়?`,
          correct: `$${e}\\text{ MeV}$`,
          distractors: [`$${k * 100}\\text{ MeV}$`, `$${k * 235}\\text{ MeV}$`, `$${k * 50}\\text{ MeV}$`],
          explanation: {
            formulaUsed: 'প্রতিটি ${}^{235}\\text{U}$ ফিশনে নির্গত শক্তি $\\approx 200\\text{ MeV}$',
            whyThisValue: `$${k} \\times 200 = ${e}\\text{ MeV}$।`,
            steps: [`মোট শক্তি $= ${k} \\times 200 = ${e}\\text{ MeV}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np105-p5-be-concept',
      label: 'বন্ধন শক্তি ও ফিশন শক্তির রূপ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিউক্লীয় বন্ধন শক্তি কাদের একত্রে বেঁধে রাখে?',
            a: 'প্রোটন ও নিউট্রনসমূহকে',
            w: ['ইলেকট্রন ও প্রোটনকে', 'শুধু প্রোটনসমূহকে', 'শুধু নিউট্রনসমূহকে'],
            why: 'বন্ধন শক্তি নিউক্লিয়াসের ভেতরের প্রোটন ও নিউট্রনসমূহকে আবদ্ধ রাখে।',
          },
          {
            q: 'নিউক্লীয় ফিশন বিক্রিয়ায় নির্গত শক্তির সিংহভাগ কোন রূপে থাকে?',
            a: 'ফিশন ভগ্নাংশ ও নিউট্রনের গতিশক্তি',
            w: ['নিউট্রনের বিভবশক্তি', 'ইলেকট্রনের স্থির শক্তি', 'কেবল তাপীয় বিভব'],
            why: 'ফিশনে মুক্ত শক্তি মূলত উৎপন্ন ভগ্নাংশ ও নির্গত নিউট্রনের গতিশক্তি হিসেবে থাকে।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p5-be-concept',
          patternLabel: 'বন্ধন শক্তি ও ফিশন শক্তির রূপ',
          formulaIndex: 2,
          formulaLabel: 'বন্ধন শক্তি ও ফিশন গতিশক্তি',
          signature: `np105-p5-${c.a.slice(0, 12)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'নিউক্লীয় শক্তির ধারণা',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np105-p6-recoil-ke',
      label: 'আলফা ক্ষয়ে পশ্চাৎ নিউক্লিয়াসের গতিশক্তি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { parent: 220, daughter: 216, frac: '\\frac{E_0}{54}', w: ['\\frac{E_0}{55}', '\\frac{E_0}{216}', '\\frac{E_0}{4}'] },
          { parent: 204, daughter: 200, frac: '\\frac{E_0}{50}', w: ['\\frac{E_0}{51}', '\\frac{E_0}{200}', '\\frac{E_0}{4}'] },
          { parent: 224, daughter: 220, frac: '\\frac{E_0}{55}', w: ['\\frac{E_0}{56}', '\\frac{E_0}{220}', '\\frac{E_0}{4}'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 105,
          patternId: 'np105-p6-recoil-ke',
          patternLabel: 'আলফা ক্ষয়ে পশ্চাৎ নিউক্লিয়াসের গতিশক্তি',
          formulaIndex: 2,
          formulaLabel: '$E_D = \\frac{m_\\alpha}{m_D} E_0$',
          signature: `np105-p6-${c.parent}-${stage}`,
          prompt: `স্থির নিউক্লিয়াস ($A=${c.parent}$) থেকে $E_0$ গতিশক্তির একটি $\\alpha$-কণা নির্গত হলে কন্যা নিউক্লিয়াসের ($A=${c.daughter}$) গতিশক্তি কত?`,
          correct: `$${c.frac}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: 'ভরবেগ সংরক্ষণ: $E_D = \\frac{4}{A_D} E_0$',
            whyThisValue: `$E_D = \\frac{4}{${c.daughter}} E_0 = ${c.frac}$।`,
            steps: [`$E_D = \\frac{4}{${c.daughter}} E_0 = ${c.frac}$।`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 106: নিউক্লিয় বিক্রিয়া সমতাকরণ ও α-β ক্ষয় সমীকরণ
  // =========================================================================
  106: [
    {
      id: 'np106-p1-unknown-x',
      label: 'অজানা কণা X শনাক্তকরণ (A ও Z ব্যালেন্স)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            eq: '${}^{27}_{13}\\text{Al} + {}^{4}_{2}\\text{He} \\to {}^{30}_{15}\\text{P} + X$',
            ans: 'নিউট্রন (${}^{1}_{0}\\text{n}$)',
            w: ['প্রোটন (${}^{1}_{1}\\text{H}$)', '$\\alpha$-কণা (${}^{4}_{2}\\text{He}$)', '$\\beta$-কণা (${}^{0}_{-1}e$)'],
            why: '$A_x = 31-30 = 1$, $Z_x = 15-15 = 0 \\Rightarrow$ নিউট্রন।',
          },
          {
            eq: '${}^{27}_{13}\\text{Al} + {}^{4}_{2}\\text{He} \\to {}^{30}_{14}\\text{Si} + X$',
            ans: 'প্রোটন (${}^{1}_{1}\\text{H}$)',
            w: ['নিউট্রন (${}^{1}_{0}\\text{n}$)', '$\\alpha$-কণা (${}^{4}_{2}\\text{He}$)', '$\\beta$-কণা (${}^{0}_{-1}e$)'],
            why: '$A_x = 31-30 = 1$, $Z_x = 15-14 = 1 \\Rightarrow$ প্রোটন।',
          },
          {
            eq: '${}^{9}_{4}\\text{Be} + X \\to {}^{12}_{6}\\text{C} + {}^{1}_{0}\\text{n}$',
            ans: '$\\alpha$-কণা (${}^{4}_{2}\\text{He}$)',
            w: ['প্রোটন (${}^{1}_{1}\\text{H}$)', 'নিউট্রন (${}^{1}_{0}\\text{n}$)', '$\\beta$-কণা (${}^{0}_{-1}e$)'],
            why: '$A_x = 13-9 = 4$, $Z_x = 6-4 = 2 \\Rightarrow \\alpha$-কণা।',
          },
          {
            eq: '${}^{14}_{7}\\text{N} + {}^{4}_{2}\\text{He} \\to {}^{17}_{8}\\text{O} + X$',
            ans: 'প্রোটন (${}^{1}_{1}\\text{H}$)',
            w: ['নিউট্রন (${}^{1}_{0}\\text{n}$)', '$\\alpha$-কণা (${}^{4}_{2}\\text{He}$)', '$\\beta$-কণা (${}^{0}_{-1}e$)'],
            why: '$A_x = 18-17 = 1$, $Z_x = 9-8 = 1 \\Rightarrow$ প্রোটন।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p1-unknown-x',
          patternLabel: 'অজানা কণা X শনাক্তকরণ (A ও Z ব্যালেন্স)',
          formulaIndex: 0,
          formulaLabel: '$\\sum A_{\\text{বাম}} = \\sum A_{\\text{ডান}},\\; \\sum Z_{\\text{বাম}} = \\sum Z_{\\text{ডান}}$',
          signature: `np106-p1-${c.eq.slice(0, 18)}-${stage}`,
          prompt: `${c.eq} নিউক্লীয় বিক্রিয়ায় অজানা $X$ কণাটি কোনটি?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: 'ভরসংখ্যা ও প্রোটন সংখ্যা সংরক্ষণ নীতি',
            whyThisValue: c.why,
            steps: [`সঠিক কণা: ${c.ans}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np106-p2-alpha-product',
      label: 'α-ক্ষয়ে উৎপন্ন কন্যা নিউক্লিয়াস',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 214, z: 84, sym: '\\text{Po}', da: 210, dz: 82, dsym: '\\text{Pb}' },
          { a: 214, z: 83, sym: '\\text{Bi}', da: 210, dz: 81, dsym: '\\text{Tl}' },
          { a: 226, z: 88, sym: '\\text{Ra}', da: 222, dz: 86, dsym: '\\text{Rn}' },
          { a: 238, z: 92, sym: '\\text{U}', da: 234, dz: 90, dsym: '\\text{Th}' },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p2-alpha-product',
          patternLabel: 'α-ক্ষয়ে উৎপন্ন কন্যা নিউক্লিয়াস',
          formulaIndex: 1,
          formulaLabel: '$\\alpha$-ক্ষয়: $A-4,\\; Z-2$',
          signature: `np106-p2-${c.a}-${c.z}-${stage}`,
          prompt: `$^{${c.a}}_{${c.z}}${c.sym}$ নিউক্লিয়াস থেকে ১টি $\\alpha$-কণা নিঃসরণের ফলে প্রাপ্ত নতুন নিউক্লিয়াস কোনটি?`,
          correct: `$^{${c.da}}_{${c.dz}}${c.dsym}$`,
          distractors: [
            `$^{${c.da}}_{${c.z}}${c.sym}$`,
            `$^{${c.a}}_{${c.dz}}${c.dsym}$`,
            `$^{${c.a - 2}}_{${c.z - 4}}${c.dsym}$`,
          ],
          explanation: {
            formulaUsed: '${}^{A}_{Z}X \\to {}^{A-4}_{Z-2}Y + {}^{4}_{2}\\text{He}$',
            whyThisValue: `ভরসংখ্যা $${c.a}-4=${c.da}$ এবং প্রোটন সংখ্যা $${c.z}-2=${c.dz}$ হয়।`,
            steps: [`উৎপন্ন নিউক্লিয়াস: $^{${c.da}}_{${c.dz}}${c.dsym}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np106-p3-beta-product',
      label: 'β⁻-ক্ষয় সমীকরণ ও নতুন মৌল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$^{234}_{90}\\text{Th} \\to {}^{234}_{91}\\text{Pa} + X$ বিক্রিয়ায় $X$ কোন কণা?',
            a: '$\\beta^-$-কণা',
            w: ['$\\alpha$-কণা', '$\\gamma$-রশ্মি', 'নিউট্রন'],
            why: '$A$ স্থির এবং $Z$ বেড়েছে $+1$ ($90 \\to 91$), তাই এটি $\\beta^-$ নিঃসরণ।',
          },
          {
            q: '$^{14}_{6}\\text{C} \\to {}^{14}_{7}\\text{N} + X$ বিক্রিয়ায় $X$ কোন কণা?',
            a: '$\\beta^-$-কণা',
            w: ['$\\alpha$-কণা', 'পজিট্রন', 'প্রোটন'],
            why: '$A=0, Z=6-7=-1 \\Rightarrow {}^{0}_{-1}e$ ($\\beta^-$ কণা)।',
          },
          {
            q: '$^{234}_{89}\\text{Ac}$ থেকে ১টি $\\beta^-$ কণা নির্গত হলে কোন মৌল উৎপন্ন হয়?',
            a: '$^{234}_{90}\\text{Th}$',
            w: ['$^{230}_{87}\\text{Fr}$', '$^{234}_{88}\\text{Ra}$', '$^{233}_{90}\\text{Th}$'],
            why: '$\\beta^-$ ক্ষয়ে $A=234$ স্থির থাকে এবং $Z = 89+1 = 90$ ($\\text{Th}$) হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p3-beta-product',
          patternLabel: 'β⁻-ক্ষয় সমীকরণ ও নতুন মৌল',
          formulaIndex: 1,
          formulaLabel: '$\\beta^-$-ক্ষয়: $A$ স্থির, $Z+1$',
          signature: `np106-p3-${c.q.slice(0, 14)}-${stage}`,
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '${}^{A}_{Z}X \\to {}^{A}_{Z+1}Y + {}^{0}_{-1}e$',
            whyThisValue: c.why,
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np106-p4-multi-decay',
      label: 'বহু-ধাপ ক্ষয়ে α ও β সংখ্যা গণনা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a1: 238, z1: 92, a2: 234, z2: 91, na: 1, nb: 1 },
          { a1: 238, z1: 92, a2: 230, z2: 90, na: 2, nb: 2 },
          { a1: 232, z1: 90, a2: 224, z2: 88, na: 2, nb: 2 },
          { a1: 226, z1: 88, a2: 214, z2: 83, na: 3, nb: 1 },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p4-multi-decay',
          patternLabel: 'বহু-ধাপ ক্ষয়ে α ও β সংখ্যা গণনা',
          formulaIndex: 2,
          formulaLabel: '$n_\\alpha = \\frac{\\Delta A}{4},\\; n_\\beta = 2n_\\alpha - \\Delta Z$',
          signature: `np106-p4-${c.a1}-${c.a2}-${stage}`,
          prompt: `একটি $^{${c.a1}}_{${c.z1}}\\text{X}$ নিউক্লিয়াস ক্ষয় হয়ে $^{${c.a2}}_{${c.z2}}\\text{Y}$ নিউক্লিয়াসে পরিণত হলে মোট কতটি $\\alpha$ ও $\\beta^-$ কণা নির্গত হবে?`,
          correct: `$${c.na}$টি $\\alpha$ ও $${c.nb}$টি $\\beta^-$`,
          distractors: [
            `$${c.na + 1}$টি $\\alpha$ ও $${c.nb}$টি $\\beta^-$`,
            `$${c.na}$টি $\\alpha$ ও $${c.nb + 1}$টি $\\beta^-$`,
            `$${c.nb}$টি $\\alpha$ ও $${c.na + 2}$টি $\\beta^-$`,
          ],
          explanation: {
            formulaUsed: '$n_\\alpha = \\frac{A_1-A_2}{4}$, $n_\\beta = 2n_\\alpha - (Z_1-Z_2)$',
            whyThisValue: `$n_\\alpha = \\frac{${c.a1 - c.a2}}{4} = ${c.na}$ এবং $n_\\beta = 2(${c.na}) - ${c.z1 - c.z2} = ${c.nb}$।`,
            steps: [`নির্গত কণা: $${c.na}$টি $\\alpha$ ও $${c.nb}$টি $\\beta^-$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np106-p5-fission-box',
      label: 'ফিশন সমীকরণের খালি বক্স পূরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { kr: 92, nOut: 3, ba: 141 },
          { kr: 91, nOut: 3, ba: 142 },
          { kr: 90, nOut: 2, ba: 144 },
          { kr: 94, nOut: 2, ba: 140 },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p5-fission-box',
          patternLabel: 'ফিশন সমীকরণের খালি বক্স পূরণ',
          formulaIndex: 0,
          formulaLabel: '$235 + 1 = \\square + A_{\\text{Kr}} + k$',
          signature: `np106-p5-${c.ba}-${stage}`,
          prompt: `$^{235}_{92}\\text{U} + {}^{1}_{0}\\text{n} \\to {}^{\\square}_{56}\\text{Ba} + {}^{${c.kr}}_{36}\\text{Kr} + ${c.nOut}\\,{}^{1}_{0}\\text{n}$ সমীকরণে খালি বক্সে কোন সংখ্যা বসবে?`,
          correct: `$${c.ba}$`,
          distractors: [`$${c.ba + 1}$`, `$${c.ba - 1}$`, `$${c.ba + 2}$`],
          explanation: {
            formulaUsed: '$235 + 1 = \\square + A_{\\text{Kr}} + n_{\\text{out}}$',
            whyThisValue: `$\\square = 236 - (${c.kr} + ${c.nOut}) = ${c.ba}$।`,
            steps: [`$\\square = 236 - ${c.kr + c.nOut} = ${c.ba}$।`],
          },
          rng,
        });
      },
    },
    {
      id: 'np106-p6-alpha-with-n',
      label: 'নিউট্রনসহ বিক্রিয়ায় α-কণা সংখ্যা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a1: 222, z1: 86, a2: 206, z2: 82, n: 8, x: 2 },
          { a1: 226, z1: 88, a2: 210, z2: 82, n: 4, x: 3 },
          { a1: 238, z1: 92, a2: 220, z2: 84, n: 2, x: 4 },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 106,
          patternId: 'np106-p6-alpha-with-n',
          patternLabel: 'নিউট্রনসহ বিক্রিয়ায় α-কণা সংখ্যা',
          formulaIndex: 2,
          formulaLabel: '$Z_1 = Z_2 + 2x$',
          signature: `np106-p6-${c.a1}-${c.x}-${stage}`,
          prompt: `$^{${c.a1}}_{${c.z1}}\\text{A} \\to {}^{${c.a2}}_{${c.z2}}\\text{B} + ${c.n}\\,{}^{1}_{0}\\text{n} + x\\alpha$ বিক্রিয়ায় কতটি $\\alpha$ কণা বের হবে?`,
          correct: `$${c.x}$ টি`,
          distractors: [`$${c.x + 1}$ টি`, `$${c.x + 2}$ টি`, `$${c.x * 2}$ টি`],
          explanation: {
            formulaUsed: 'প্রোটন সংখ্যা সংরক্ষণ: $Z_1 = Z_2 + 2x$',
            whyThisValue: `$2x = ${c.z1} - ${c.z2} = ${c.z1 - c.z2} \\Rightarrow x = ${c.x}$ টি।`,
            steps: [`$x = \\frac{${c.z1 - c.z2}}{2} = ${c.x}$ টি।`],
          },
          rng,
        });
      },
    },
  ],
};
