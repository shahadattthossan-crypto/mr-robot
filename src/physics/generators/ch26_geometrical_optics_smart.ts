import type { GeneratedQuestion, QuizExplanation, SmartPatternDef } from '../types';
import { buildSmartMcq as buildSmartMcqBase, pickOne as pickFrom } from './helpers';

interface OpticsSmartInput {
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

function buildSmartMcq(input: OpticsSmartInput): GeneratedQuestion {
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
 * Physics 2nd Paper — Chapter 6: জ্যামিতিক আলোকবিজ্ঞান (Geometrical Optics)
 * 42 Parametric 3-Stage Smart Practice Patterns (Types 107–113 × 6 patterns each).
 */
export const CH26_GEOMETRICAL_OPTICS_SMART_GENERATORS: Record<
  number,
  readonly SmartPatternDef[]
> = {
  // =========================================================================
  // TYPE 107: প্রতিসরাঙ্ক, স্নেলের সূত্র ও আপাত গভীরতা
  // =========================================================================
  107: [
    {
      id: 'go107-p1-speed-c-mu',
      label: 'মাধ্যমে আলোর বেগ (v = c/μ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { med: 'কাঁচের', muTex: '1.5', ans: '2.0', wrong: ['2.25', '1.5', '4.5'] },
          { med: 'একটি তরলের', muTex: '1.2', ans: '2.5', wrong: ['2.0', '3.6', '1.8'] },
          { med: 'একটি ক্রিস্টালের', muTex: '2.0', ans: '1.5', wrong: ['2.0', '6.0', '1.2'] },
          { med: 'হীরার', muTex: '2.4', ans: '1.25', wrong: ['1.5', '2.4', '0.8'] },
          { med: 'একটি স্বচ্ছ মাধ্যমের', muTex: '1.25', ans: '2.4', wrong: ['2.0', '2.5', '1.8'] },
          { med: 'পানির', muTex: '\\frac{4}{3}', ans: '2.25', wrong: ['2.0', '1.5', '4.0'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p1-speed-c-mu',
          patternLabel: 'মাধ্যমে আলোর বেগ (v = c/μ)',
          formulaIndex: 0,
          formulaLabel: '$v = c/\\mu$',
          signature: `go107-p1-${c.ans}-${stage}`,
          prompt: `শূন্যস্থানে আলোর বেগ $3 \\times 10^8\\text{ ms}^{-1}$ হলে ${c.med} ($\\mu = ${c.muTex}$) মধ্যে আলোর বেগ কত?`,
          correct: `$${c.ans} \\times 10^8\\text{ ms}^{-1}$`,
          distractors: c.wrong.map((w) => `$${w} \\times 10^8\\text{ ms}^{-1}$`),
          explanation: {
            formulaUsed: '$v = \\frac{c}{\\mu}$',
            whyThisValue: 'ঘন মাধ্যমে আলোর বেগ কমে যায় — তাই $c$-কে সরাসরি $\\mu$ দিয়ে ভাগ করতে হবে।',
            steps: [`$v = \\frac{3 \\times 10^8}{${c.muTex}} = ${c.ans} \\times 10^8\\text{ ms}^{-1}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go107-p2-two-medium-v',
      label: 'দুই মাধ্যমে আলোর বেগ (μ₁v₁ = μ₂v₂)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { m1: '1.2', m2: '1.8', v1: '2.4', v2: '1.6', wrong: ['3.6', '1.2', '2.0'] },
          { m1: '1.5', m2: '1.25', v1: '2.0', v2: '2.4', wrong: ['1.67', '1.8', '3.0'] },
          { m1: '1.6', m2: '2.0', v1: '2.5', v2: '2.0', wrong: ['3.125', '1.5', '1.6'] },
          { m1: '1.2', m2: '1.6', v1: '2.4', v2: '1.8', wrong: ['3.2', '1.5', '2.0'] },
          { m1: '1.2', m2: '1.5', v1: '2.5', v2: '2.0', wrong: ['3.125', '1.8', '1.5'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p2-two-medium-v',
          patternLabel: 'দুই মাধ্যমে আলোর বেগ (μ₁v₁ = μ₂v₂)',
          formulaIndex: 0,
          formulaLabel: '$\\mu_1 v_1 = \\mu_2 v_2$',
          signature: `go107-p2-${c.m1}-${c.m2}-${stage}`,
          prompt: `A ও B মাধ্যমের প্রতিসরাঙ্ক যথাক্রমে $${c.m1}$ ও $${c.m2}$। A মাধ্যমে আলোর বেগ $${c.v1} \\times 10^8\\text{ ms}^{-1}$ হলে B মাধ্যমে বেগ কত?`,
          correct: `$${c.v2} \\times 10^8\\text{ ms}^{-1}$`,
          distractors: c.wrong.map((w) => `$${w} \\times 10^8\\text{ ms}^{-1}$`),
          explanation: {
            formulaUsed: '$\\mu_1 v_1 = \\mu_2 v_2$',
            whyThisValue: 'যে মাধ্যমে $\\mu$ বেশি সেখানে আলোর বেগ কম — গুণফল $\\mu v$ সর্বদা ধ্রুবক।',
            steps: [`$v_2 = \\frac{${c.m1} \\times ${c.v1}}{${c.m2}} \\times 10^8 = ${c.v2} \\times 10^8\\text{ ms}^{-1}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go107-p3-relative-mu',
      label: 'আপেক্ষিক প্রতিসরাঙ্ক (ₐμᵦ = μᵦ/μₐ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'পানি ($\\mu_w = \\frac{4}{3}$) সাপেক্ষে কাঁচের ($\\mu_g = \\frac{3}{2}$) প্রতিসরাঙ্ক কত?',
            ans: '$1.125$',
            wrong: ['$0.89$', '$2.0$', '$1.25$'],
            step: '${}_w\\mu_g = \\frac{3/2}{4/3} = \\frac{9}{8} = 1.125$',
          },
          {
            prompt: 'কাঁচ ($\\mu_g = \\frac{3}{2}$) সাপেক্ষে পানির ($\\mu_w = \\frac{4}{3}$) প্রতিসরাঙ্ক কত?',
            ans: '$\\frac{8}{9}$',
            wrong: ['$\\frac{9}{8}$', '$2$', '$\\frac{3}{4}$'],
            step: '${}_g\\mu_w = \\frac{4/3}{3/2} = \\frac{8}{9}$',
          },
          {
            prompt: 'পানি ($\\mu_w = \\frac{4}{3}$) সাপেক্ষে হীরার ($\\mu_d = 2.4$) প্রতিসরাঙ্ক কত?',
            ans: '$1.8$',
            wrong: ['$3.2$', '$0.56$', '$1.6$'],
            step: '${}_w\\mu_d = \\frac{2.4}{4/3} = \\frac{2.4 \\times 3}{4} = 1.8$',
          },
          {
            prompt: 'কাঁচ ($\\mu_g = 1.5$) সাপেক্ষে হীরার ($\\mu_d = 2.4$) প্রতিসরাঙ্ক কত?',
            ans: '$1.6$',
            wrong: ['$3.6$', '$0.625$', '$1.8$'],
            step: '${}_g\\mu_d = \\frac{2.4}{1.5} = \\frac{24}{15} = 1.6$',
          },
          {
            prompt: 'মাধ্যম A ($\\mu_A = 1.2$) সাপেক্ষে মাধ্যম B ($\\mu_B = 1.8$)-এর প্রতিসরাঙ্ক কত?',
            ans: '$1.5$',
            wrong: ['$0.67$', '$2.16$', '$1.25$'],
            step: '${}_A\\mu_B = \\frac{1.8}{1.2} = 1.5$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p3-relative-mu',
          patternLabel: 'আপেক্ষিক প্রতিসরাঙ্ক (ₐμᵦ = μᵦ/μₐ)',
          formulaIndex: 1,
          formulaLabel: '${}_a\\mu_b = \\mu_b/\\mu_a$',
          signature: `go107-p3-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '${}_a\\mu_b = \\frac{\\mu_b}{\\mu_a}$',
            whyThisValue: 'যার সাপেক্ষে বলবে তার $\\mu$ নিচে, আর যার প্রতিসরাঙ্ক চাইবে তার $\\mu$ উপরে বসাবে।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go107-p4-wavelength-medium',
      label: 'মাধ্যমে তরঙ্গদৈর্ঘ্য (λₘ = λ₀/μ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { l0: 6000, unit: '\\text{ \\AA}', mu: '1.5', ans: 4000, wrong: [9000, 4500, 3000] },
          { l0: 600, unit: '\\text{ nm}', mu: '1.2', ans: 500, wrong: [720, 400, 480] },
          { l0: 7200, unit: '\\text{ \\AA}', mu: '1.5', ans: 4800, wrong: [10800, 5400, 3600] },
          { l0: 560, unit: '\\text{ nm}', mu: '\\frac{4}{3}', ans: 420, wrong: [747, 480, 350] },
          { l0: 640, unit: '\\text{ nm}', mu: '1.6', ans: 400, wrong: [1024, 480, 320] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p4-wavelength-medium',
          patternLabel: 'মাধ্যমে তরঙ্গদৈর্ঘ্য (λₘ = λ₀/μ)',
          formulaIndex: 0,
          formulaLabel: '$\\lambda_m = \\lambda_0/\\mu$',
          signature: `go107-p4-${c.l0}-${c.ans}-${stage}`,
          prompt: `বায়ুতে একটি আলোর তরঙ্গদৈর্ঘ্য $${c.l0}${c.unit}$। $\\mu = ${c.mu}$ প্রতিসরাঙ্কের মাধ্যমে প্রবেশ করলে এর তরঙ্গদৈর্ঘ্য কত হবে?`,
          correct: `$${c.ans}${c.unit}$`,
          distractors: c.wrong.map((w) => `$${w}${c.unit}$`),
          explanation: {
            formulaUsed: '$\\lambda_m = \\frac{\\lambda_0}{\\mu}$',
            whyThisValue: 'প্রতিসরণে কম্পাঙ্ক অপরিবর্তিত থাকে, কিন্তু তরঙ্গদৈর্ঘ্য $\\mu$ গুণ কমে যায়।',
            steps: [`$\\lambda_m = \\frac{${c.l0}}{${c.mu}} = ${c.ans}${c.unit}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go107-p5-apparent-depth',
      label: 'আপাত গভীরতা (h\' = h/μ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 8, unit: '\\text{ m}', muTex: '4/3', ans: 6, wrong: [2, 10.67, 4] },
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 12, unit: '\\text{ m}', muTex: '4/3', ans: 9, wrong: [3, 16, 8] },
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 16, unit: '\\text{ m}', muTex: '4/3', ans: 12, wrong: [4, 21.3, 10] },
          { med: 'কাঁচের ($\\mu = 1.5$)', h: 9, unit: '\\text{ cm}', muTex: '1.5', ans: 6, wrong: [3, 13.5, 4.5] },
          { med: 'কাঁচের ($\\mu = 1.5$)', h: 15, unit: '\\text{ cm}', muTex: '1.5', ans: 10, wrong: [5, 22.5, 7.5] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p5-apparent-depth',
          patternLabel: "আপাত গভীরতা (h' = h/μ)",
          formulaIndex: 2,
          formulaLabel: "$h' = h/\\mu$",
          signature: `go107-p5-${c.h}-${c.ans}-${stage}`,
          prompt: `${c.med} ভেতরে $${c.h}${c.unit}$ গভীরে একটি কয়েন আছে। লম্বভাবে উপর থেকে দেখলে কয়েনটির আপাত গভীরতা কত মনে হবে?`,
          correct: `$${c.ans}${c.unit}$`,
          distractors: c.wrong.map((w) => `$${w}${c.unit}$`),
          explanation: {
            formulaUsed: "$h' = \\frac{h}{\\mu}$",
            whyThisValue: 'হালকা মাধ্যম থেকে ঘন মাধ্যমের বস্তুকে দেখলে বস্তুটি কাছে (কম গভীরে) দেখায়।',
            steps: [`$h' = \\frac{${c.h}}{${c.muTex}} = ${c.ans}${c.unit}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go107-p6-apparent-shift',
      label: 'আপাত উঁচু সরণ (Δh = h(1 - 1/μ))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 8, unit: '\\text{ m}', frac: '\\frac{1}{4}', ans: 2, wrong: [6, 4, 3] },
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 12, unit: '\\text{ m}', frac: '\\frac{1}{4}', ans: 3, wrong: [9, 6, 4] },
          { med: 'পানির ($\\mu = \\frac{4}{3}$)', h: 20, unit: '\\text{ m}', frac: '\\frac{1}{4}', ans: 5, wrong: [15, 10, 4] },
          { med: 'কাঁচের ($\\mu = 1.5$)', h: 9, unit: '\\text{ cm}', frac: '\\frac{1}{3}', ans: 3, wrong: [6, 4.5, 2] },
          { med: 'কাঁচের ($\\mu = 1.5$)', h: 18, unit: '\\text{ cm}', frac: '\\frac{1}{3}', ans: 6, wrong: [12, 9, 4.5] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 107,
          patternId: 'go107-p6-apparent-shift',
          patternLabel: 'আপাত উঁচু সরণ (Δh = h(1 - 1/μ))',
          formulaIndex: 2,
          formulaLabel: '$\\Delta h = h(1 - 1/\\mu)$',
          signature: `go107-p6-${c.h}-${c.ans}-${stage}`,
          prompt: `${c.med} ভেতরে $${c.h}${c.unit}$ গভীরতার তলদেশ উপর থেকে দেখলে কতটুকু উঁচু হয়ে এসেছে বলে মনে হবে?`,
          correct: `$${c.ans}${c.unit}$`,
          distractors: c.wrong.map((w) => `$${w}${c.unit}$`),
          explanation: {
            formulaUsed: '$\\Delta h = h\\left(1 - \\frac{1}{\\mu}\\right)$',
            whyThisValue: 'কতটুকু উঁচু মনে হবে চাইলে সরণ $\\Delta h$ বের করতে হবে (আপাত গভীরতা $h\'$ নয়)।',
            steps: [`$\\Delta h = ${c.h} \\times ${c.frac} = ${c.ans}${c.unit}$`],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 108: সংকট কোণ, পূর্ণ অভ্যন্তরীণ প্রতিফলন ও ব্রুস্টার-বিক্ষেপণ
  // =========================================================================
  108: [
    {
      id: 'go108-p1-critical-mu',
      label: 'সংকট কোণ ও প্রতিসরাঙ্ক (μ = 1/sin θc)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি মাধ্যমের সংকট কোণ $30^\\circ$ হলে এর প্রতিসরাঙ্ক কত?',
            ans: '$2$',
            wrong: ['$0.5$', '$\\sqrt{2}$', '$\\sqrt{3}$'],
            step: '$\\mu = \\frac{1}{\\sin 30^\\circ} = \\frac{1}{0.5} = 2$',
          },
          {
            prompt: 'কোনো মাধ্যমের সংকট কোণ $45^\\circ$ হলে এর প্রতিসরাঙ্ক কত?',
            ans: '$\\sqrt{2}$',
            wrong: ['$2$', '$\\frac{1}{\\sqrt{2}}$', '$\\sqrt{3}$'],
            step: '$\\mu = \\frac{1}{\\sin 45^\\circ} = \\sqrt{2}$',
          },
          {
            prompt: 'কোনো মাধ্যমের সংকট কোণ $60^\\circ$ হলে এর প্রতিসরাঙ্ক কত?',
            ans: '$\\frac{2}{\\sqrt{3}}$',
            wrong: ['$\\frac{\\sqrt{3}}{2}$', '$\\sqrt{3}$', '$2$'],
            step: '$\\mu = \\frac{1}{\\sin 60^\\circ} = \\frac{2}{\\sqrt{3}}$',
          },
          {
            prompt: 'বায়ুর সাপেক্ষে একটি মাধ্যমের প্রতিসরাঙ্ক $2$ হলে এর সংকট কোণ কত?',
            ans: '$30^\\circ$',
            wrong: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            step: '$\\sin\\theta_c = \\frac{1}{2} \\Rightarrow \\theta_c = 30^\\circ$',
          },
          {
            prompt: 'বায়ুর সাপেক্ষে একটি মাধ্যমের প্রতিসরাঙ্ক $\\sqrt{2}$ হলে এর সংকট কোণ কত?',
            ans: '$45^\\circ$',
            wrong: ['$30^\\circ$', '$60^\\circ$', '$42^\\circ$'],
            step: '$\\sin\\theta_c = \\frac{1}{\\sqrt{2}} \\Rightarrow \\theta_c = 45^\\circ$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p1-critical-mu',
          patternLabel: 'সংকট কোণ ও প্রতিসরাঙ্ক (μ = 1/sin θc)',
          formulaIndex: 0,
          formulaLabel: '$\\sin\\theta_c = 1/\\mu$',
          signature: `go108-p1-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\mu = \\frac{1}{\\sin\\theta_c}$',
            whyThisValue: 'প্রতিসরাঙ্ক কখনো $1$-এর কম হয় না এবং $\\sin\\theta_c$ কখনো $1$-এর বেশি হয় না।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go108-p2-two-medium-tc',
      label: 'দুই মাধ্যমের সংকট কোণ (sin θc = μহালকা/μঘন)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mL: '1.2', mD: '2.4', ratio: '\\frac{1}{2}', ans: '30^\\circ', wrong: ['45^\\circ', '60^\\circ', '90^\\circ'] },
          { mL: '1.5', mD: '3.0', ratio: '\\frac{1}{2}', ans: '30^\\circ', wrong: ['45^\\circ', '60^\\circ', '37^\\circ'] },
          { mL: '\\sqrt{2}', mD: '2', ratio: '\\frac{1}{\\sqrt{2}}', ans: '45^\\circ', wrong: ['30^\\circ', '60^\\circ', '90^\\circ'] },
          { mL: '\\sqrt{3}', mD: '2', ratio: '\\frac{\\sqrt{3}}{2}', ans: '60^\\circ', wrong: ['30^\\circ', '45^\\circ', '90^\\circ'] },
          { mL: '1', mD: '\\sqrt{2}', ratio: '\\frac{1}{\\sqrt{2}}', ans: '45^\\circ', wrong: ['30^\\circ', '60^\\circ', '75^\\circ'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p2-two-medium-tc',
          patternLabel: 'দুই মাধ্যমের সংকট কোণ (sin θc = μহালকা/μঘন)',
          formulaIndex: 0,
          formulaLabel: '$\\sin\\theta_c = \\mu_{\\text{হালকা}}/\\mu_{\\text{ঘন}}$',
          signature: `go108-p2-${c.mL}-${c.mD}-${stage}`,
          prompt: `দুটি মাধ্যমের প্রতিসরাঙ্ক যথাক্রমে $${c.mL}$ ও $${c.mD}$ হলে ঘন মাধ্যম থেকে হালকা মাধ্যমে আলোর সংকট কোণ কত?`,
          correct: `$${c.ans}$`,
          distractors: c.wrong.map((w) => `$${w}$`),
          explanation: {
            formulaUsed: '$\\sin\\theta_c = \\frac{\\mu_{\\text{হালকা}}}{\\mu_{\\text{ঘন}}}$',
            whyThisValue: 'ভগ্নাংশটি যেন $1$-এর ছোট হয় সেজন্য সবসময় ছোট $\\mu$ উপরে ও বড় $\\mu$ নিচে বসাবে।',
            steps: [`$\\sin\\theta_c = \\frac{${c.mL}}{${c.mD}} = ${c.ratio} \\Rightarrow \\theta_c = ${c.ans}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go108-p3-brewster',
      label: 'ব্রুস্টার সূত্র (μ = tan iₚ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি কাঁচের সমবর্তন (ব্রুস্টার) কোণ $60^\\circ$ হলে এর প্রতিসরাঙ্ক কত?',
            ans: '$\\sqrt{3}$',
            wrong: ['$\\frac{1}{\\sqrt{3}}$', '$2$', '$\\sqrt{2}$'],
            step: '$\\mu = \\tan 60^\\circ = \\sqrt{3}$',
          },
          {
            prompt: 'কোনো মাধ্যমের প্রতিসরাঙ্ক $\\sqrt{3}$ হলে এর ব্রুস্টার (সমবর্তন) কোণ কত?',
            ans: '$60^\\circ$',
            wrong: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            step: '$\\tan i_p = \\sqrt{3} \\Rightarrow i_p = 60^\\circ$',
          },
          {
            prompt: 'কোনো তলের ব্রুস্টার কোণ $45^\\circ$ হলে আপেক্ষিক প্রতিসরাঙ্ক কত?',
            ans: '$1$',
            wrong: ['$\\sqrt{2}$', '$0.5$', '$\\sqrt{3}$'],
            step: '$\\mu = \\tan 45^\\circ = 1$',
          },
          {
            prompt: 'কোনো মাধ্যমের প্রতিসরাঙ্ক $\\frac{1}{\\sqrt{3}}$ (আপেক্ষিক) হলে সমবর্তন কোণ কত?',
            ans: '$30^\\circ$',
            wrong: ['$60^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            step: '$\\tan i_p = \\frac{1}{\\sqrt{3}} \\Rightarrow i_p = 30^\\circ$',
          },
          {
            prompt: 'ব্রুস্টার কোণে আপতিত আলোর ক্ষেত্রে প্রতিফলিত ও প্রতিসরিত রশ্মির মধ্যবর্তী কোণ কত?',
            ans: '$90^\\circ$',
            wrong: ['$45^\\circ$', '$60^\\circ$', '$180^\\circ$'],
            step: 'ব্রুস্টার শর্তে $i_p + r = 90^\\circ$ এবং প্রতিফলিত ও প্রতিসরিত রশ্মি পরস্পর লম্ব ($90^\\circ$) হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p3-brewster',
          patternLabel: 'ব্রুস্টার সূত্র (μ = tan iₚ)',
          formulaIndex: 2,
          formulaLabel: '$\\mu = \\tan i_p$',
          signature: `go108-p3-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\mu = \\tan i_p$',
            whyThisValue: 'ব্রুস্টার কোণে $\\tan$ লাগে (সংকট কোণের মতো $\\sin$ নয়!) — এই পার্থক্যটি মনে রাখবে।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go108-p4-max-tir-dev',
      label: 'পূর্ণ অভ্যন্তরীণ প্রতিফলনে সর্বোচ্চ বিচ্যুতি (180° - 2θc)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { tc: 30, ans: 120, wrong: [150, 60, 90] },
          { tc: 45, ans: 90, wrong: [135, 45, 120] },
          { tc: 42, ans: 96, wrong: [138, 84, 48] },
          { tc: 49, ans: 82, wrong: [131, 98, 41] },
          { tc: 35, ans: 110, wrong: [145, 70, 55] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p4-max-tir-dev',
          patternLabel: 'পূর্ণ অভ্যন্তরীণ প্রতিফলনে সর্বোচ্চ বিচ্যুতি',
          formulaIndex: 1,
          formulaLabel: '$\\delta_{\\max} = 180^\\circ - 2\\theta_c$',
          signature: `go108-p4-${c.tc}-${stage}`,
          prompt: `একটি মাধ্যমের সংকট কোণ $${c.tc}^\\circ$ হলে পূর্ণ অভ্যন্তরীণ প্রতিফলনে আলোক রশ্মির সর্বোচ্চ বিচ্যুতি কত হবে?`,
          correct: `$${c.ans}^\\circ$`,
          distractors: c.wrong.map((w) => `$${w}^\\circ$`),
          explanation: {
            formulaUsed: '$\\delta_{\\max} = 180^\\circ - 2\\theta_c$',
            whyThisValue: 'প্রতিফলনে বিচ্যুতি $180^\\circ - 2i$; $i$ ন্যূনতম $\\theta_c$ হলে বিচ্যুতি সর্বোচ্চ হয়।',
            steps: [`$\\delta_{\\max} = 180^\\circ - 2(${c.tc}^\\circ) = ${c.ans}^\\circ$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go108-p5-tir-conditions',
      label: 'সংকট কোণ ও পূর্ণ অভ্যন্তরীণ প্রতিফলনের শর্ত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'কোন বর্ণের আলোর জন্য কাঁচ-বায়ু বিভেদতলের সংকট কোণ সর্বাধিক?',
            ans: 'লাল',
            wrong: ['বেগুনি', 'নীল', 'সবুজ'],
            why: 'লাল আলোর $\\lambda$ সর্বাধিক $\\Rightarrow \\mu$ সর্বনিম্ন $\\Rightarrow \\theta_c$ সর্বাধিক।',
          },
          {
            prompt: 'কোন বর্ণের আলোর জন্য সংকট কোণ সর্বনিম্ন?',
            ans: 'বেগুনি',
            wrong: ['লাল', 'হলুদ', 'কমলা'],
            why: 'বেগুনি আলোর $\\lambda$ সর্বনিম্ন $\\Rightarrow \\mu$ সর্বাধিক $\\Rightarrow \\theta_c$ সর্বনিম্ন।',
          },
          {
            prompt: 'পূর্ণ অভ্যন্তরীণ প্রতিফলনের জন্য আবশ্যিক শর্ত কোনটি?',
            ans: 'ঘন থেকে হালকা মাধ্যমে গমন এবং $i > \\theta_c$',
            wrong: [
              'হালকা থেকে ঘন মাধ্যমে গমন এবং $i > \\theta_c$',
              'ঘন থেকে হালকা মাধ্যমে গমন এবং $i < \\theta_c$',
              'হালকা থেকে ঘন মাধ্যমে গমন এবং $i = 90^\\circ$',
            ],
            why: 'আলো ঘন $\\to$ হালকা মাধ্যমে গিয়ে সংকট কোণের চেয়ে বড় কোণে আপতিত হলেই পূর্ণ অভ্যন্তরীণ প্রতিফলন ঘটে।',
          },
          {
            prompt: 'সংকট কোণে আপতিত রশ্মির প্রতিসরণ কোণ কত হয়?',
            ans: '$90^\\circ$',
            wrong: ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'],
            why: 'সংকট কোণে প্রতিসরিত রশ্মি বিভেদতল ঘেঁষে যায়, তাই অভিলম্বের সাথে কোণ $r = 90^\\circ$।',
          },
          {
            prompt: 'অপটিক্যাল ফাইবারে আলোক সংকেত সঞ্চালনের জন্য কোর ও ক্ল্যাডিং-এর প্রতিসরাঙ্কের সম্পর্ক কী?',
            ans: '$\\mu_{\\text{core}} > \\mu_{\\text{cladding}}$',
            wrong: [
              '$\\mu_{\\text{core}} < \\mu_{\\text{cladding}}$',
              '$\\mu_{\\text{core}} = \\mu_{\\text{cladding}}$',
              '$\\mu_{\\text{core}} = 0$',
            ],
            why: 'কোরের ভেতর পূর্ণ অভ্যন্তরীণ প্রতিফলন ঘটাতে কোরকে অবশ্যই ক্ল্যাডিং-এর চেয়ে ঘনতর হতে হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p5-tir-conditions',
          patternLabel: 'সংকট কোণ ও পূর্ণ অভ্যন্তরীণ প্রতিফলনের শর্ত',
          formulaIndex: 1,
          formulaLabel: 'ঘন $\\to$ হালকা ও $i > \\theta_c$',
          signature: `go108-p5-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\sin\\theta_c = \\frac{1}{\\mu}$, $i > \\theta_c$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
    {
      id: 'go108-p6-optical-phenomena',
      label: 'প্রাকৃতিক আলোকীয় ঘটনা ও কারণ ম্যাচিং',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'অপটিক্যাল ফাইবার ও মরুভূমির মরীচিকা কোন আলোকীয় ঘটনার উপর ভিত্তি করে কাজ করে?',
            ans: 'পূর্ণ অভ্যন্তরীণ প্রতিফলন',
            wrong: ['বিক্ষেপণ', 'ব্যতিচার', 'সমবর্তন'],
            why: 'মরীচিকা, হীরার ঝকঝকে ভাব ও অপটিক্যাল ফাইবার — সবগুলোই পূর্ণ অভ্যন্তরীণ প্রতিফলনের ফল।',
          },
          {
            prompt: 'দিনের বেলা আকাশ নীল এবং সূর্যোদয় ও সূর্যাস্তের সময় লাল দেখানোর মূল কারণ কী?',
            ans: 'আলোর বিক্ষেপণ (র‍্যালে সূত্র)',
            wrong: ['পূর্ণ অভ্যন্তরীণ প্রতিফলন', 'আলোর অপবর্তন', 'আলোর সমবর্তন'],
            why: 'র‍্যালে সূত্র $I \\propto 1/\\lambda^4$ অনুসারে নীল আলো বেশি বিক্ষিপ্ত হয় এবং লাল আলো কম বিক্ষিপ্ত হয়।',
          },
          {
            prompt: 'বিপদসংকেত হিসেবে লাল আলো ব্যবহার করা হয় কেন?',
            ans: 'লাল আলোর তরঙ্গদৈর্ঘ্য সর্বাধিক হওয়ায় বিক্ষেপণ সর্বনিম্ন',
            wrong: [
              'লাল আলোর তরঙ্গদৈর্ঘ্য সর্বনিম্ন হওয়ায় বিক্ষেপণ সর্বাধিক',
              'লাল আলোর কম্পাঙ্ক সবচেয়ে বেশি',
              'লাল আলো কুয়াশায় পূর্ণ অভ্যন্তরীণ প্রতিফলিত হয়',
            ],
            why: 'কম বিক্ষেপণের ফলে লাল আলো কুয়াশা ও ধোঁয়া ভেদ করে অনেক দূর থেকেও স্পষ্ট দেখা যায়।',
          },
          {
            prompt: 'মহাশূন্যচারী মহাকাশ থেকে আকাশের রং কেমন দেখবেন?',
            ans: 'কালো',
            wrong: ['গাঢ় নীল', 'সাদা', 'হালকা বেগুনি'],
            why: 'মহাশূন্যে বায়ুমণ্ডল না থাকায় আলোর বিক্ষেপণ হয় না, ফলে আকাশ কালো দেখায়।',
          },
          {
            prompt: 'আকাশে রংধনু সৃষ্টির মূল আলোকীয় ঘটনা কী?',
            ans: 'আলোর বিচ্ছুরণ ও অভ্যন্তরীণ প্রতিফলন',
            wrong: ['কেবল ব্যতিচার', 'কেবল সমবর্তন', 'কেবল অপবর্তন'],
            why: 'বৃষ্টির ফোঁটায় সূর্যালোকের প্রতিসরণ, বিচ্ছুরণ এবং অভ্যন্তরীণ প্রতিফলনে রংধনু গঠিত হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 108,
          patternId: 'go108-p6-optical-phenomena',
          patternLabel: 'প্রাকৃতিক আলোকীয় ঘটনা ও কারণ ম্যাচিং',
          formulaIndex: 2,
          formulaLabel: '$I \\propto 1/\\lambda^4$ ও TIR',
          signature: `go108-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: 'TIR ও $I \\propto \\frac{1}{\\lambda^4}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 109: গোলীয় দর্পণ, প্রতিবিম্বের অবস্থান-প্রকৃতি ও সমতল দর্পণ
  // =========================================================================
  109: [
    {
      id: 'go109-p1-mirror-v',
      label: 'অবতল দর্পণে প্রতিবিম্বের দূরত্ব (v = uf/(u-f))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { r: 20, f: 10, u: 15, v: 30, wrong: [15, 20, 6] },
          { r: 24, f: 12, u: 20, v: 30, wrong: [15, 24, 7.5] },
          { r: 30, f: 15, u: 30, v: 30, wrong: [15, 45, 10] },
          { r: 20, f: 10, u: 30, v: 15, wrong: [30, 20, 7.5] },
          { r: 40, f: 20, u: 30, v: 60, wrong: [12, 40, 25] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p1-mirror-v',
          patternLabel: 'অবতল দর্পণে প্রতিবিম্বের দূরত্ব (v = uf/(u-f))',
          formulaIndex: 0,
          formulaLabel: '$v = uf/(u-f)$',
          signature: `go109-p1-${c.r}-${c.u}-${stage}`,
          prompt: `$${c.r}\\text{ cm}$ বক্রতার ব্যাসার্ধবিশিষ্ট একটি অবতল দর্পণের সামনে $${c.u}\\text{ cm}$ দূরে বস্তু রাখলে প্রতিবিম্ব কোথায় গঠিত হবে?`,
          correct: `$${c.v}\\text{ cm}$ দূরে`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$ দূরে`),
          explanation: {
            formulaUsed: '$f = \\frac{r}{2},\\quad v = \\frac{uf}{u-f}$',
            whyThisValue: 'প্রথমে বক্রতার ব্যাসার্ধ অর্ধেক করে $f$ বের করবে, তারপর সরাসরি $v = \\frac{uf}{u-f}$ বসাবে।',
            steps: [
              `$f = \\frac{${c.r}}{2} = ${c.f}\\text{ cm}$`,
              `$v = \\frac{${c.u} \\times ${c.f}}{${c.u} - ${c.f}} = ${c.v}\\text{ cm}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'go109-p2-virtual-mirror-f',
      label: 'দর্পণের পেছনে অবাস্তব প্রতিবিম্ব (v = -|v|)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            kind: 'উত্তল',
            u: 20,
            vAbs: 10,
            fAns: 20,
            wrong: [10, 6.67, 15],
            signNote: 'উত্তল দর্পণের $f$ ঋণাত্মক ($-20\\text{ cm}$), মান $20\\text{ cm}$।',
          },
          {
            kind: 'উত্তল',
            u: 30,
            vAbs: 10,
            fAns: 15,
            wrong: [7.5, 20, 30],
            signNote: 'উত্তল দর্পণের $f = -15\\text{ cm}$, মান $15\\text{ cm}$।',
          },
          {
            kind: 'উত্তল',
            u: 60,
            vAbs: 15,
            fAns: 20,
            wrong: [12, 30, 45],
            signNote: 'উত্তল দর্পণের $f = -20\\text{ cm}$, মান $20\\text{ cm}$।',
          },
          {
            kind: 'অবতল',
            u: 10,
            vAbs: 20,
            fAns: 20,
            wrong: [6.67, 15, 30],
            signNote: 'অবতল দর্পণে $u < f$ হলে পেছনে অবাস্তব বিম্ব হয়; $f = +20\\text{ cm}$।',
          },
          {
            kind: 'অবতল',
            u: 12,
            vAbs: 24,
            fAns: 24,
            wrong: [8, 12, 18],
            signNote: 'অবতল দর্পণে $f = \\frac{12(-24)}{12-24} = +24\\text{ cm}$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p2-virtual-mirror-f',
          patternLabel: 'দর্পণের পেছনে অবাস্তব প্রতিবিম্ব (v = -|v|)',
          formulaIndex: 0,
          formulaLabel: '$f = \\frac{u(-|v|)}{u-|v|}$',
          signature: `go109-p2-${c.u}-${c.vAbs}-${stage}`,
          prompt: `একটি ${c.kind} দর্পণের সামনে $${c.u}\\text{ cm}$ দূরে বস্তু রাখলে দর্পণের পেছনে $${c.vAbs}\\text{ cm}$ দূরে অবাস্তব প্রতিবিম্ব গঠিত হয়। দর্পণটির ফোকাস দূরত্বের মান কত?`,
          correct: `$${c.fAns}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: '$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$ (অবাস্তব বিম্বে $v = -|v|$)',
            whyThisValue: 'দর্পণের পেছনে প্রতিবিম্ব মানেই অবাস্তব, তাই $v$-এর আগে অবশ্যই মাইনাস ($-$) চিহ্ন বসবে।',
            steps: [
              `$\\frac{1}{f} = \\frac{1}{${c.u}} - \\frac{1}{${c.vAbs}}$`,
              c.signNote,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'go109-p3-mirror-mag-u',
      label: 'm-গুণ বাস্তব বিম্বে বস্তুর দূরত্ব (u = (m+1)f/m)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 10, m: 2, u: 15, wrong: [5, 20, 30] },
          { f: 12, m: 3, u: 16, wrong: [8, 24, 36] },
          { f: 15, m: 3, u: 20, wrong: [10, 30, 45] },
          { f: 20, m: 4, u: 25, wrong: [15, 40, 80] },
          { f: 18, m: 2, u: 27, wrong: [9, 36, 12] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p3-mirror-mag-u',
          patternLabel: 'm-গুণ বাস্তব বিম্বে বস্তুর দূরত্ব',
          formulaIndex: 1,
          formulaLabel: '$u = \\frac{m+1}{m}f$',
          signature: `go109-p3-${c.f}-${c.m}-${stage}`,
          prompt: `$${c.f}\\text{ cm}$ ফোকাস দূরত্বের অবতল দর্পণের সামনে কত দূরে বস্তু রাখলে $${c.m}$ গুণ বিবর্ধিত বাস্তব প্রতিবিম্ব পাওয়া যাবে?`,
          correct: `$${c.u}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: '$u = \\frac{m+1}{m}f$ (বাস্তব বিম্ব)',
            whyThisValue: 'বাস্তব প্রতিবিম্বের জন্য $(m+1)/m$ আর অবাস্তব প্রতিবিম্বের জন্য $(m-1)/m$ গুণ করতে হয়।',
            steps: [`$u = \\frac{${c.m} + 1}{${c.m}} \\times ${c.f} = ${c.u}\\text{ cm}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go109-p4-mirror-mag-f',
      label: 'm-গুণ বাস্তব বিম্ব থেকে ফোকাস (f = mu/(m+1))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { u: 15, m: 2, f: 10, wrong: [30, 7.5, 5] },
          { u: 20, m: 3, f: 15, wrong: [10, 30, 5] },
          { u: 24, m: 3, f: 18, wrong: [12, 36, 8] },
          { u: 25, m: 4, f: 20, wrong: [10, 30, 15] },
          { u: 30, m: 2, f: 20, wrong: [15, 60, 10] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p4-mirror-mag-f',
          patternLabel: 'm-গুণ বাস্তব বিম্ব থেকে ফোকাস',
          formulaIndex: 1,
          formulaLabel: '$f = \\frac{mu}{m+1}$',
          signature: `go109-p4-${c.u}-${c.m}-${stage}`,
          prompt: `একটি অবতল দর্পণের সামনে $${c.u}\\text{ cm}$ দূরে বস্তু রাখলে $${c.m}$ গুণ বিবর্ধিত বাস্তব প্রতিবিম্ব গঠিত হয়। দর্পণের ফোকাস দূরত্ব কত?`,
          correct: `$${c.f}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: '$f = \\frac{mu}{m+1}$',
            whyThisValue: '$v = mu$ বসিয়ে $\\frac{1}{u} + \\frac{1}{mu} = \\frac{1}{f}$ সমাধান করলে সরাসরি $f = \\frac{mu}{m+1}$ আসে।',
            steps: [`$f = \\frac{${c.m} \\times ${c.u}}{${c.m} + 1} = ${c.f}\\text{ cm}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go109-p5-conjugate-f',
      label: 'অনুবন্ধী ফোকাস (f = u₁u₂/(u₁+u₂))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { u1: 15, u2: 30, f: 10, wrong: [22.5, 45, 7.5] },
          { u1: 20, u2: 30, f: 12, wrong: [25, 50, 10] },
          { u1: 20, u2: 60, f: 15, wrong: [40, 30, 80] },
          { u1: 30, u2: 60, f: 20, wrong: [45, 90, 15] },
          { u1: 24, u2: 40, f: 15, wrong: [32, 64, 12] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p5-conjugate-f',
          patternLabel: 'অনুবন্ধী ফোকাস (f = u₁u₂/(u₁+u₂))',
          formulaIndex: 0,
          formulaLabel: '$f = \\frac{u_1 u_2}{u_1+u_2}$',
          signature: `go109-p5-${c.u1}-${c.u2}-${stage}`,
          prompt: `একটি অবতল দর্পণের দুটি অনুবন্ধী ফোকাসের দূরত্ব যথাক্রমে $${c.u1}\\text{ cm}$ ও $${c.u2}\\text{ cm}$ হলে দর্পণটির ফোকাস দূরত্ব কত?`,
          correct: `$${c.f}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: '$f = \\frac{u_1 u_2}{u_1 + u_2}$',
            whyThisValue: 'অনুবন্ধী ফোকাস মানেই একটিতে বস্তু রাখলে অন্যটিতে বিম্ব গঠিত হয় ($u=u_1, v=u_2$)।',
            steps: [`$f = \\frac{${c.u1} \\times ${c.u2}}{${c.u1} + ${c.u2}} = ${c.f}\\text{ cm}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go109-p6-plane-mirror',
      label: 'সমতল দর্পণের দৈর্ঘ্য, ঘূর্ণন ও ফোকাস',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$1.8\\text{ m}$ উচ্চতার একজন ব্যক্তি সমতল দর্পণে নিজের পূর্ণ প্রতিবিম্ব দেখতে চাইলে দর্পণের ন্যূনতম উচ্চতা কত হতে হবে?',
            ans: '$0.9\\text{ m}$',
            wrong: ['$1.8\\text{ m}$', '$0.45\\text{ m}$', '$3.6\\text{ m}$'],
            why: 'পূর্ণ প্রতিবিম্ব দেখতে সমতল দর্পণের ন্যূনতম উচ্চতা = ব্যক্তির উচ্চতার অর্ধেক ($H/2$)।',
          },
          {
            prompt: '$1.6\\text{ m}$ উচ্চতার ব্যক্তির পূর্ণ প্রতিবিম্বের জন্য সমতল দর্পণের ন্যূনতম দৈর্ঘ্য কত?',
            ans: '$0.8\\text{ m}$',
            wrong: ['$1.6\\text{ m}$', '$0.4\\text{ m}$', '$1.2\\text{ m}$'],
            why: 'ন্যূনতম উচ্চতা $= \\frac{1.6}{2} = 0.8\\text{ m}$।',
          },
          {
            prompt: 'একটি সমতল দর্পণকে $15^\\circ$ কোণে ঘুরালে প্রতিফলিত রশ্মি কত কোণে ঘুরে যাবে?',
            ans: '$30^\\circ$',
            wrong: ['$15^\\circ$', '$7.5^\\circ$', '$45^\\circ$'],
            why: 'দর্পণ $\\theta$ কোণে ঘুরালে প্রতিফলিত রশ্মি $2\\theta = 30^\\circ$ কোণে ঘুরে।',
          },
          {
            prompt: 'একটি সমতল দর্পণকে $20^\\circ$ কোণে ঘুরালে প্রতিফলিত রশ্মির ঘূর্ণন কোণ কত?',
            ans: '$40^\\circ$',
            wrong: ['$20^\\circ$', '$10^\\circ$', '$60^\\circ$'],
            why: 'দর্পণ $\\theta$ কোণে ঘুরালে প্রতিফলিত রশ্মি $2\\theta = 40^\\circ$ কোণে ঘুরে।',
          },
          {
            prompt: 'একটি সমতল দর্পণের ফোকাস দূরত্ব ও ক্ষমতা যথাক্রমে কত?',
            ans: 'অসীম ($\\infty$) এবং শূন্য ($0$)',
            wrong: ['শূন্য ($0$) এবং অসীম ($\\infty$)', '$1\\text{ m}$ এবং $1\\text{ D}$', '$-\\infty$ এবং $1\\text{ D}$'],
            why: 'সমতল দর্পণের বক্রতা নেই ($r = \\infty$), তাই $f = \\infty$ এবং ক্ষমতা $P = 1/\\infty = 0$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 109,
          patternId: 'go109-p6-plane-mirror',
          patternLabel: 'সমতল দর্পণের দৈর্ঘ্য, ঘূর্ণন ও ফোকাস',
          formulaIndex: 2,
          formulaLabel: '$H/2$, $2\\theta$, $f=\\infty$',
          signature: `go109-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$L_{\\min} = \\frac{H}{2},\\; \\Delta\\theta_r = 2\\theta,\\; f = \\infty$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 110: উত্তল ও অবতল লেন্স: প্রতিবিম্ব, বিবর্ধন ও ক্ষেত্রফল বিবর্ধন
  // =========================================================================
  110: [
    {
      id: 'go110-p1-convex-real-u',
      label: 'উত্তল লেন্সে m-গুণ বিম্বে বস্তুর দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: 15, m: 3, nature: 'বাস্তব', u: 20, wrong: [10, 30, 45], sign: '+' },
          { f: 12, m: 3, nature: 'বাস্তব', u: 16, wrong: [8, 24, 36], sign: '+' },
          { f: 20, m: 4, nature: 'বাস্তব', u: 25, wrong: [15, 40, 80], sign: '+' },
          { f: 15, m: 3, nature: 'অবাস্তব', u: 10, wrong: [20, 30, 5], sign: '-' },
          { f: 20, m: 2, nature: 'অবাস্তব', u: 10, wrong: [30, 40, 15], sign: '-' },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p1-convex-real-u',
          patternLabel: 'উত্তল লেন্সে m-গুণ বিম্বে বস্তুর দূরত্ব',
          formulaIndex: 0,
          formulaLabel: '$u = \\frac{m \\pm 1}{m}f$',
          signature: `go110-p1-${c.f}-${c.m}-${c.nature}-${stage}`,
          prompt: `$${c.f}\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্সের সামনে কত দূরে বস্তু রাখলে $${c.m}$ গুণ বিবর্ধিত ${c.nature} প্রতিবিম্ব গঠিত হবে?`,
          correct: `$${c.u}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: `$u = \\frac{m ${c.sign} 1}{m}f$`,
            whyThisValue: 'বাস্তব বিম্বে $(m+1)/m$ (অর্থাৎ $u > f$) এবং অবাস্তব বিম্বে $(m-1)/m$ (অর্থাৎ $u < f$) হয়।',
            steps: [`$u = \\frac{${c.m} ${c.sign} 1}{${c.m}} \\times ${c.f} = ${c.u}\\text{ cm}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go110-p2-lens-v-power',
      label: 'পর্দার দূরত্ব v = (m+1)f ও ক্ষমতা P = (m+1)/v',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$10\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্স দিয়ে পর্দায় $3$ গুণ বিবর্ধিত বাস্তব বিম্ব পেতে পর্দা কত দূরে রাখতে হবে?',
            ans: '$40\\text{ cm}$',
            wrong: ['$30\\text{ cm}$', '$20\\text{ cm}$', '$13.3\\text{ cm}$'],
            step: '$v = (m+1)f = (3+1) \\times 10 = 40\\text{ cm}$',
          },
          {
            prompt: '$15\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্স দিয়ে পর্দায় $2$ গুণ বিবর্ধিত বাস্তব বিম্ব পেতে পর্দার দূরত্ব কত?',
            ans: '$45\\text{ cm}$',
            wrong: ['$30\\text{ cm}$', '$22.5\\text{ cm}$', '$60\\text{ cm}$'],
            step: '$v = (2+1) \\times 15 = 45\\text{ cm}$',
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্সে $3$ গুণ বিবর্ধিত বাস্তব প্রতিবিম্বের দূরত্ব কত?',
            ans: '$80\\text{ cm}$',
            wrong: ['$60\\text{ cm}$', '$40\\text{ cm}$', '$26.7\\text{ cm}$'],
            step: '$v = (3+1) \\times 20 = 80\\text{ cm}$',
          },
          {
            prompt: 'একটি উত্তল লেন্স থেকে $1\\text{ m}$ দূরে পর্দায় $3$ গুণ বিবর্ধিত বাস্তব বিম্ব গঠিত হলে লেন্সের ক্ষমতা কত?',
            ans: '$+4\\text{ D}$',
            wrong: ['$+3\\text{ D}$', '$+2\\text{ D}$', '$+0.25\\text{ D}$'],
            step: '$P = \\frac{m+1}{v(\\text{m})} = \\frac{3+1}{1} = +4\\text{ D}$',
          },
          {
            prompt: 'একটি উত্তল লেন্স থেকে $2\\text{ m}$ দূরে পর্দায় $5$ গুণ বিবর্ধিত বাস্তব বিম্ব পাওয়া গেলে লেন্সের ক্ষমতা কত?',
            ans: '$+3\\text{ D}$',
            wrong: ['$+2.5\\text{ D}$', '$+6\\text{ D}$', '$+2\\text{ D}$'],
            step: '$P = \\frac{5+1}{2} = +3\\text{ D}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p2-lens-v-power',
          patternLabel: 'পর্দার দূরত্ব v = (m+1)f ও ক্ষমতা',
          formulaIndex: 0,
          formulaLabel: '$v = (m+1)f,\\; P = \\frac{m+1}{v}$',
          signature: `go110-p2-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$v = (m+1)f,\\quad P = \\frac{m+1}{v(\\text{m})}$',
            whyThisValue: 'পর্দায় বিম্ব মানেই বাস্তব বিম্ব — সরাসরি $(m+1)$ দিয়ে $f$ গুণ করলেই $v$ পাওয়া যায়।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go110-p3-lens-2f',
      label: 'সমান আকারের বাস্তব বিম্ব (u = v = 2f, D = 4f)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি উত্তল লেন্সের সামনে $30\\text{ cm}$ দূরে বস্তু রাখলে সমান আকারের বাস্তব বিম্ব গঠিত হয়। ফোকাস দূরত্ব কত?',
            ans: '$15\\text{ cm}$',
            wrong: ['$30\\text{ cm}$', '$60\\text{ cm}$', '$10\\text{ cm}$'],
            step: 'সমান আকারের বাস্তব বিম্বে $u = 2f = 30 \\Rightarrow f = 15\\text{ cm}$।',
          },
          {
            prompt: 'একটি উত্তল লেন্সের সামনে $40\\text{ cm}$ দূরে বস্তু রাখলে সমান আকারের বাস্তব বিম্ব গঠিত হলে ফোকাস দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$40\\text{ cm}$', '$80\\text{ cm}$', '$10\\text{ cm}$'],
            step: '$2f = 40 \\Rightarrow f = 20\\text{ cm}$।',
          },
          {
            prompt: 'একটি উত্তল লেন্সের মাধ্যমে বস্তু ও তার বাস্তব প্রতিবিম্বের মধ্যবর্তী ন্যূনতম দূরত্ব $80\\text{ cm}$ হলে লেন্সটির ফোকাস দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$40\\text{ cm}$', '$160\\text{ cm}$', '$16\\text{ cm}$'],
            step: 'বস্তু ও বাস্তব বিম্বের ন্যূনতম দূরত্ব $D_{\\min} = 4f = 80 \\Rightarrow f = 20\\text{ cm}$।',
          },
          {
            prompt: 'বস্তু ও পর্দার মধ্যবর্তী ন্যূনতম দূরত্ব $100\\text{ cm}$ হলে উত্তল লেন্সের ফোকাস দূরত্ব কত?',
            ans: '$25\\text{ cm}$',
            wrong: ['$50\\text{ cm}$', '$20\\text{ cm}$', '$40\\text{ cm}$'],
            step: '$4f = 100 \\Rightarrow f = 25\\text{ cm}$।',
          },
          {
            prompt: '$15\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্সে বস্তু ও বাস্তব প্রতিবিম্বের মধ্যবর্তী ন্যূনতম দূরত্ব কত?',
            ans: '$60\\text{ cm}$',
            wrong: ['$30\\text{ cm}$', '$15\\text{ cm}$', '$45\\text{ cm}$'],
            step: '$D_{\\min} = 4f = 4 \\times 15 = 60\\text{ cm}$।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p3-lens-2f',
          patternLabel: 'সমান আকারের বাস্তব বিম্ব (u = 2f, D = 4f)',
          formulaIndex: 0,
          formulaLabel: '$u = v = 2f,\\; D_{\\min} = 4f$',
          signature: `go110-p3-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$u = v = 2f,\\quad D_{\\min} = 4f$',
            whyThisValue: '$2f$-এ বস্তু রাখলেই সমান আকারের বাস্তব বিম্ব $2f$-এ গঠিত হয় এবং মোট দূরত্ব $4f$ হয়।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go110-p4-area-mag',
      label: 'ক্ষেত্রফল বিবর্ধন (m = √(A\'/A))',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { k: 9, m: 3, f: 15, u: 20, wrong: [16.7, 135, 10] },
          { k: 4, m: 2, f: 10, u: 15, wrong: [12.5, 40, 5] },
          { k: 16, m: 4, f: 20, u: 25, wrong: [21.25, 80, 15] },
          { k: 9, m: 3, f: 12, u: 16, wrong: [13.3, 36, 8] },
          { k: 4, m: 2, f: 20, u: 30, wrong: [25, 40, 10] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p4-area-mag',
          patternLabel: "ক্ষেত্রফল বিবর্ধন (m = √(A'/A))",
          formulaIndex: 1,
          formulaLabel: "$m = \\sqrt{A'/A}$",
          signature: `go110-p4-${c.k}-${c.f}-${stage}`,
          prompt: `$${c.f}\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্সের সামনে কত দূরে একটি বর্গাকার বস্তু রাখলে তার বাস্তব প্রতিবিম্বের ক্ষেত্রফল বস্তুর ক্ষেত্রফলের $${c.k}$ গুণ হবে?`,
          correct: `$${c.u}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: "$m = \\sqrt{\\frac{A'}{A}},\\quad u = \\frac{m+1}{m}f$",
            whyThisValue: 'ক্ষেত্রফল $k$ গুণ হলে রৈখিক বিবর্ধন $m = \\sqrt{k}$ (কখনো সরাসরি $m=k$ বসাবে না!)।',
            steps: [
              `$m = \\sqrt{${c.k}} = ${c.m}$`,
              `$u = \\frac{${c.m} + 1}{${c.m}} \\times ${c.f} = ${c.u}\\text{ cm}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'go110-p5-concave-lens',
      label: 'অবতল লেন্সে প্রতিবিম্বের আকার ও দূরত্ব',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$10\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্সের সামনে $30\\text{ cm}$ দূরে $8\\text{ cm}$ দীর্ঘ বস্তু রাখলে প্রতিবিম্বের দৈর্ঘ্য কত?',
            ans: '$2\\text{ cm}$',
            wrong: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$3\\text{ cm}$'],
            step: "$l' = l \\cdot \\frac{|f|}{u+|f|} = 8 \\times \\frac{10}{30+10} = 2\\text{ cm}$",
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্সের সামনে $60\\text{ cm}$ দূরে $12\\text{ cm}$ দীর্ঘ বস্তু রাখলে প্রতিবিম্বের দৈর্ঘ্য কত?',
            ans: '$3\\text{ cm}$',
            wrong: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$'],
            step: "$l' = 12 \\times \\frac{20}{60+20} = 3\\text{ cm}$",
          },
          {
            prompt: '$15\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্সের সামনে $30\\text{ cm}$ দূরে $9\\text{ cm}$ দীর্ঘ বস্তু রাখলে প্রতিবিম্বের দৈর্ঘ্য কত?',
            ans: '$3\\text{ cm}$',
            wrong: ['$4.5\\text{ cm}$', '$6\\text{ cm}$', '$2\\text{ cm}$'],
            step: "$l' = 9 \\times \\frac{15}{30+15} = 3\\text{ cm}$",
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্সের সামনে $20\\text{ cm}$ দূরে বস্তু রাখলে প্রতিবিম্ব লেন্স থেকে কত দূরে গঠিত হবে?',
            ans: '$10\\text{ cm}$',
            wrong: ['$20\\text{ cm}$', '$40\\text{ cm}$', '$\\infty$'],
            step: '$|v| = \\frac{u|f|}{u+|f|} = \\frac{20 \\times 20}{20+20} = 10\\text{ cm}$',
          },
          {
            prompt: '$30\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্সের সামনে $60\\text{ cm}$ দূরে বস্তু রাখলে প্রতিবিম্বের দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$60\\text{ cm}$', '$30\\text{ cm}$', '$15\\text{ cm}$'],
            step: '$|v| = \\frac{60 \\times 30}{60+30} = 20\\text{ cm}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p5-concave-lens',
          patternLabel: 'অবতল লেন্সে প্রতিবিম্বের আকার ও দূরত্ব',
          formulaIndex: 2,
          formulaLabel: "$|v| = \\frac{u|f|}{u+|f|},\\; l' = l\\frac{|f|}{u+|f|}$",
          signature: `go110-p5-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: "$|v| = \\frac{u|f|}{u+|f|},\\quad l' = l\\frac{|f|}{u+|f|}$",
            whyThisValue: 'অবতল লেন্সে $f$ ঋণাত্মক হওয়ায় নিচে $(u+|f|)$ যোগ হয় এবং বিম্ব সর্বদা খর্বিত ও অবাস্তব হয়।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go110-p6-lens-zone-camera',
      label: 'লেন্সের বিম্বের প্রকৃতি ও ক্যামেরা সরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$10\\text{ cm}$ ফোকাস দূরত্বের ক্যামেরা লেন্স দিয়ে অসীম থেকে $110\\text{ cm}$ দূরের বস্তুর স্পষ্ট ছবি তুলতে লেন্সটিকে কতটুকু সরাতে হবে?',
            ans: '$1\\text{ cm}$',
            wrong: ['$2\\text{ cm}$', '$0.5\\text{ cm}$', '$10\\text{ cm}$'],
            why: '$\\Delta v = \\frac{f^2}{u-f} = \\frac{10^2}{110-10} = 1\\text{ cm}$।',
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের ক্যামেরা লেন্স দিয়ে অসীম থেকে $220\\text{ cm}$ দূরের বস্তু ফোকাস করতে লেন্স কতটুকু সরাতে হবে?',
            ans: '$2\\text{ cm}$',
            wrong: ['$1\\text{ cm}$', '$4\\text{ cm}$', '$0.5\\text{ cm}$'],
            why: '$\\Delta v = \\frac{20^2}{220-20} = \\frac{400}{200} = 2\\text{ cm}$।',
          },
          {
            prompt: 'উত্তল লেন্সের আলোক কেন্দ্র ও প্রধান ফোকাসের মাঝে ($u < f$) বস্তু রাখলে প্রতিবিম্ব কেমন হয়?',
            ans: 'অবাস্তব, সোজা ও বিবর্ধিত',
            wrong: ['বাস্তব, উল্টো ও বিবর্ধিত', 'অবাস্তব, সোজা ও খর্বিত', 'বাস্তব, সোজা ও সমান'],
            why: 'বিবর্ধক কাঁচ (magnifying glass) হিসেবে উত্তল লেন্সে $u < f$ হলে অবাস্তব, সোজা ও বিবর্ধিত বিম্ব হয়।',
          },
          {
            prompt: 'উত্তল লেন্সের $f$ ও $2f$-এর মাঝে বস্তু রাখলে প্রতিবিম্ব কোথায় ও কেমন হয়?',
            ans: '$2f$-এর বাইরে, বাস্তব, উল্টো ও বিবর্ধিত',
            wrong: [
              '$f$ ও $2f$-এর মাঝে, বাস্তব ও খর্বিত',
              '$2f$-এ, বাস্তব ও সমান আকারের',
              'বস্তুর পাশে, অবাস্তব ও সোজা',
            ],
            why: '$f < u < 2f$ হলে বিম্ব $2f$-এর বাইরে যায় এবং বাস্তব, উল্টো ও বিবর্ধিত হয়।',
          },
          {
            prompt: 'অবতল লেন্সের সামনে যেকোনো অবস্থানে বস্তু রাখলে প্রতিবিম্বের প্রকৃতি সর্বদা কেমন হয়?',
            ans: 'অবাস্তব, সোজা ও খর্বিত',
            wrong: ['বাস্তব, উল্টো ও খর্বিত', 'অবাস্তব, সোজা ও বিবর্ধিত', 'বাস্তব, সোজা ও বিবর্ধিত'],
            why: 'অবতল লেন্স অপসারী, তাই এটি সর্বদা অবাস্তব, সোজা ও আকারে ছোট প্রতিবিম্ব তৈরি করে।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 110,
          patternId: 'go110-p6-lens-zone-camera',
          patternLabel: 'লেন্সের বিম্বের প্রকৃতি ও ক্যামেরা সরণ',
          formulaIndex: 2,
          formulaLabel: '$\\Delta v = \\frac{f^2}{u-f}$ ও বিম্বের প্রকৃতি',
          signature: `go110-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\Delta v = \\frac{f^2}{u-f}$ ও উত্তল/অবতল লেন্সের জোনিং',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 111: লেন্স প্রস্তুতকারক, মাধ্যমে ফোকাস দূরত্ব (fw=4fa), ক্ষমতা ও তুল্য লেন্স
  // =========================================================================
  111: [
    {
      id: 'go111-p1-power-focal',
      label: 'লেন্সের ক্ষমতা ও ফোকাস দূরত্ব (P = 100/f)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$25\\text{ cm}$ ফোকাস দূরত্বের একটি উত্তল লেন্সের ক্ষমতা কত?',
            ans: '$+4\\text{ D}$',
            wrong: ['$-4\\text{ D}$', '$+0.04\\text{ D}$', '$+2.5\\text{ D}$'],
            step: '$P = +\\frac{100}{25} = +4\\text{ D}$ (উত্তল লেন্স তাই $+$)',
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের একটি অবতল লেন্সের ক্ষমতা কত?',
            ans: '$-5\\text{ D}$',
            wrong: ['$+5\\text{ D}$', '$-0.05\\text{ D}$', '$-2\\text{ D}$'],
            step: '$P = -\\frac{100}{20} = -5\\text{ D}$ (অবতল লেন্স তাই $-$)',
          },
          {
            prompt: '$+2.5\\text{ D}$ ক্ষমতাসম্পন্ন একটি লেন্সের ফোকাস দূরত্ব কত?',
            ans: '$+40\\text{ cm}$',
            wrong: ['$-40\\text{ cm}$', '$+25\\text{ cm}$', '$+2.5\\text{ cm}$'],
            step: '$f = \\frac{100}{+2.5} = +40\\text{ cm}$',
          },
          {
            prompt: '$-2\\text{ D}$ ক্ষমতাসম্পন্ন লেন্সটির ধরন ও ফোকাস দূরত্ব কত?',
            ans: 'অবতল, $-50\\text{ cm}$',
            wrong: ['উত্তল, $+50\\text{ cm}$', 'অবতল, $-20\\text{ cm}$', 'উত্তল, $+200\\text{ cm}$'],
            step: 'ঋণাত্মক ক্ষমতা মানেই অবতল; $f = \\frac{100}{-2} = -50\\text{ cm}$',
          },
          {
            prompt: '$+5\\text{ D}$ ক্ষমতার একটি লেন্সের ফোকাস দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$50\\text{ cm}$', '$5\\text{ cm}$', '$25\\text{ cm}$'],
            step: '$f = \\frac{100}{5} = 20\\text{ cm}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p1-power-focal',
          patternLabel: 'লেন্সের ক্ষমতা ও ফোকাস দূরত্ব (P = 100/f)',
          formulaIndex: 2,
          formulaLabel: '$P(\\text{D}) = 100/f(\\text{cm})$',
          signature: `go111-p1-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$P(\\text{D}) = \\frac{100}{f(\\text{cm})}$',
            whyThisValue: 'উত্তল লেন্সের $f, P$ ধনাত্মক ($+$) এবং অবতল লেন্সের $f, P$ ঋণাত্মক ($-$)।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go111-p2-contact-lens',
      label: 'সংস্পর্শে থাকা তুল্য লেন্স (P = P₁+P₂)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$+6\\text{ D}$ এবং $-4\\text{ D}$ ক্ষমতার দুটি লেন্স পরস্পরের সংস্পর্শে রাখলে তুল্য ফোকাস দূরত্ব কত?',
            ans: '$+50\\text{ cm}$',
            wrong: ['$-50\\text{ cm}$', '$+10\\text{ cm}$', '$+20\\text{ cm}$'],
            step: '$P = +6 - 4 = +2\\text{ D} \\Rightarrow F = \\frac{100}{2} = +50\\text{ cm}$',
          },
          {
            prompt: '$+5\\text{ D}$ এবং $-3\\text{ D}$ ক্ষমতার দুটি লেন্স একসাথে রাখলে তুল্য ক্ষমতা কত?',
            ans: '$+2\\text{ D}$',
            wrong: ['$+8\\text{ D}$', '$-2\\text{ D}$', '$+1.5\\text{ D}$'],
            step: '$P = P_1 + P_2 = +5 + (-3) = +2\\text{ D}$',
          },
          {
            prompt: '$20\\text{ cm}$ ও $30\\text{ cm}$ ফোকাস দূরত্বের দুটি উত্তল লেন্স সংস্পর্শে রাখলে তুল্য ফোকাস দূরত্ব কত?',
            ans: '$12\\text{ cm}$',
            wrong: ['$50\\text{ cm}$', '$25\\text{ cm}$', '$10\\text{ cm}$'],
            step: '$F = \\frac{f_1 f_2}{f_1 + f_2} = \\frac{20 \\times 30}{20 + 30} = 12\\text{ cm}$',
          },
          {
            prompt: '$20\\text{ cm}$ ফোকাস দূরত্বের উত্তল লেন্সের সাথে $40\\text{ cm}$ ফোকাস দূরত্বের অবতল লেন্স যুক্ত করলে তুল্য ফোকাস দূরত্ব কত?',
            ans: '$+40\\text{ cm}$',
            wrong: ['$-40\\text{ cm}$', '$+13.3\\text{ cm}$', '$+60\\text{ cm}$'],
            step: '$F = \\frac{20 \\times (-40)}{20 - 40} = \\frac{-800}{-20} = +40\\text{ cm}$',
          },
          {
            prompt: '$15\\text{ cm}$ ও $30\\text{ cm}$ ফোকাস দূরত্বের দুটি উত্তল লেন্স সংস্পর্শে রাখলে তুল্য ফোকাস দূরত্ব কত?',
            ans: '$10\\text{ cm}$',
            wrong: ['$45\\text{ cm}$', '$22.5\\text{ cm}$', '$15\\text{ cm}$'],
            step: '$F = \\frac{15 \\times 30}{15 + 30} = 10\\text{ cm}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p2-contact-lens',
          patternLabel: 'সংস্পর্শে থাকা তুল্য লেন্স (P = P₁+P₂)',
          formulaIndex: 2,
          formulaLabel: '$P = P_1 + P_2,\\; F = \\frac{f_1 f_2}{f_1+f_2}$',
          signature: `go111-p2-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$P = P_1 + P_2,\\quad F = \\frac{f_1 f_2}{f_1 + f_2}$',
            whyThisValue: 'অবতল লেন্স থাকলে তার ফোকাস ও ক্ষমতা অবশ্যই ঋণাত্মক ($-$) চিহ্নসহ যোগ করবে।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go111-p3-water-4fa',
      label: 'পানিতে কাঁচ লেন্সের ফোকাস (fw = 4fa)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি কাঁচ লেন্সের ($\\mu_g = 1.5$) বায়ুতে ফোকাস দূরত্ব $15\\text{ cm}$ হলে পানিতে ($\\mu_w = \\frac{4}{3}$) এর ফোকাস দূরত্ব কত?',
            ans: '$60\\text{ cm}$',
            wrong: ['$30\\text{ cm}$', '$45\\text{ cm}$', '$3.75\\text{ cm}$'],
            step: '$f_w = 4 f_a = 4 \\times 15 = 60\\text{ cm}$',
          },
          {
            prompt: 'একটি কাঁচ লেন্সের বায়ুতে ফোকাস দূরত্ব $18\\text{ cm}$ হলে পানিতে এর ফোকাস দূরত্ব কত হবে? ($\\mu_g = \\frac{3}{2},\\; \\mu_w = \\frac{4}{3}$)',
            ans: '$72\\text{ cm}$',
            wrong: ['$36\\text{ cm}$', '$54\\text{ cm}$', '$90\\text{ cm}$'],
            step: '$f_w = 4 \\times 18 = 72\\text{ cm}$',
          },
          {
            prompt: 'একটি কাঁচ লেন্সের বায়ুতে ফোকাস দূরত্ব $20\\text{ cm}$ হলে পানিতে এর ফোকাস দূরত্ব কত?',
            ans: '$80\\text{ cm}$',
            wrong: ['$40\\text{ cm}$', '$60\\text{ cm}$', '$5\\text{ cm}$'],
            step: '$f_w = 4 \\times 20 = 80\\text{ cm}$',
          },
          {
            prompt: 'একটি কাঁচ লেন্সের বায়ুতে ফোকাস দূরত্ব $25\\text{ cm}$ হলে পানিতে এর ফোকাস দূরত্ব কত?',
            ans: '$100\\text{ cm}$',
            wrong: ['$50\\text{ cm}$', '$75\\text{ cm}$', '$125\\text{ cm}$'],
            step: '$f_w = 4 \\times 25 = 100\\text{ cm}$',
          },
          {
            prompt: 'একটি কাঁচ লেন্সের ($\\mu_g = 1.5$) বায়ুতে ক্ষমতা $+8\\text{ D}$ হলে পানিতে ($\\mu_w = 4/3$) এর ক্ষমতা কত হবে?',
            ans: '$+2\\text{ D}$',
            wrong: ['$+32\\text{ D}$', '$+4\\text{ D}$', '$+6\\text{ D}$'],
            step: 'পানিতে $f_w = 4f_a$ হলে ক্ষমতা চার ভাগের এক ভাগ হয়: $P_w = \\frac{8}{4} = +2\\text{ D}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p3-water-4fa',
          patternLabel: 'পানিতে কাঁচ লেন্সের ফোকাস (fw = 4fa)',
          formulaIndex: 1,
          formulaLabel: '$f_w = 4 f_a,\\; P_w = P_a/4$',
          signature: `go111-p3-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$f_w = 4 f_a$',
            whyThisValue: 'কাঁচ ($1.5$) লেন্স পানিতে ($4/3$) ডুবালে ফোকাস দূরত্ব ঠিক $4$ গুণ বাড়ে এবং ক্ষমতা $4$ গুণ কমে!',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go111-p4-equiconvex',
      label: 'সমোত্তল ও সমতলোত্তল লেন্স প্রস্তুতকারক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$\\mu = 1.5$ প্রতিসরাঙ্কের সমোত্তল লেন্সের উভয় তলের বক্রতার ব্যাসার্ধ $20\\text{ cm}$ হলে ফোকাস দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$10\\text{ cm}$', '$40\\text{ cm}$', '$30\\text{ cm}$'],
            step: 'সমোত্তল ও $\\mu=1.5$ হলে সরাসরি $f = R = 20\\text{ cm}$।',
          },
          {
            prompt: '$\\mu = 1.5$ কাঁচের সমোত্তল লেন্সের প্রতিটি তলের বক্রতার ব্যাসার্ধ $30\\text{ cm}$ হলে ফোকাস দূরত্ব কত?',
            ans: '$30\\text{ cm}$',
            wrong: ['$15\\text{ cm}$', '$60\\text{ cm}$', '$20\\text{ cm}$'],
            step: '$f = \\frac{R}{2(1.5 - 1)} = R = 30\\text{ cm}$।',
          },
          {
            prompt: '$\\mu = 1.6$ প্রতিসরাঙ্কের একটি সমোত্তল লেন্সের উভয় তলের ব্যাসার্ধ $24\\text{ cm}$ হলে ফোকাস দূরত্ব কত?',
            ans: '$20\\text{ cm}$',
            wrong: ['$24\\text{ cm}$', '$40\\text{ cm}$', '$15\\text{ cm}$'],
            step: '$f = \\frac{R}{2(\\mu - 1)} = \\frac{24}{2 \\times 0.6} = 20\\text{ cm}$',
          },
          {
            prompt: '$\\mu = 1.25$ প্রতিসরাঙ্কের সমোত্তল লেন্সের প্রতিটি তলের ব্যাসার্ধ $15\\text{ cm}$ হলে ফোকাস দূরত্ব কত?',
            ans: '$30\\text{ cm}$',
            wrong: ['$15\\text{ cm}$', '$7.5\\text{ cm}$', '$60\\text{ cm}$'],
            step: '$f = \\frac{15}{2 \\times 0.25} = 30\\text{ cm}$',
          },
          {
            prompt: '$\\mu = 1.5$ কাঁচের একটি সমতলোত্তল (plano-convex) লেন্সের উত্তল তলের ব্যাসার্ধ $15\\text{ cm}$ হলে ফোকাস দূরত্ব কত?',
            ans: '$30\\text{ cm}$',
            wrong: ['$15\\text{ cm}$', '$7.5\\text{ cm}$', '$45\\text{ cm}$'],
            step: 'সমতল তলের $R_2 = \\infty \\Rightarrow f = \\frac{R}{\\mu - 1} = \\frac{15}{0.5} = 30\\text{ cm}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p4-equiconvex',
          patternLabel: 'সমোত্তল ও সমতলোত্তল লেন্স প্রস্তুতকারক',
          formulaIndex: 0,
          formulaLabel: '$f = \\frac{R}{2(\\mu-1)}$',
          signature: `go111-p4-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$',
            whyThisValue: 'সমোত্তল লেন্সে $f = \\frac{R}{2(\\mu-1)}$ এবং সমতলোত্তল লেন্সে $f = \\frac{R}{\\mu-1}$ (দ্বিগুণ!)।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go111-p5-biconvex-maker',
      label: 'অসমান ব্যাসার্ধের উভোত্তল/উভাবতল লেন্স',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { kind: 'উভোত্তল', mu: '1.5', r1: 20, r2: 30, ans: '+24', wrong: ['+12', '+60', '-24'] },
          { kind: 'উভোত্তল', mu: '1.5', r1: 15, r2: 30, ans: '+20', wrong: ['+10', '+45', '+30'] },
          { kind: 'উভোত্তল', mu: '1.5', r1: 20, r2: 60, ans: '+30', wrong: ['+15', '+40', '+24'] },
          { kind: 'উভাবতল', mu: '1.5', r1: 20, r2: 20, ans: '-20', wrong: ['+20', '-10', '-40'] },
          { kind: 'উভোত্তল', mu: '1.6', r1: 30, r2: 30, ans: '+25', wrong: ['+30', '+50', '+15'] },
        ];
        const c = pickFrom(cases, rng);
        const sign = c.kind === 'উভাবতল' ? '-' : '+';
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p5-biconvex-maker',
          patternLabel: 'অসমান ব্যাসার্ধের উভোত্তল/উভাবতল লেন্স',
          formulaIndex: 0,
          formulaLabel: '$f = \\pm \\frac{R_1 R_2}{(\\mu-1)(R_1+R_2)}$',
          signature: `go111-p5-${c.r1}-${c.r2}-${c.mu}-${stage}`,
          prompt: `$\\mu = ${c.mu}$ প্রতিসরাঙ্কের একটি ${c.kind} লেন্সের দুই তলের বক্রতার ব্যাসার্ধ $${c.r1}\\text{ cm}$ ও $${c.r2}\\text{ cm}$ হলে ফোকাস দূরত্ব কত?`,
          correct: `$${c.ans}\\text{ cm}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ cm}$`),
          explanation: {
            formulaUsed: `$f = ${sign}\\frac{R_1 R_2}{(\\mu - 1)(R_1 + R_2)}$`,
            whyThisValue: 'উভোত্তলে $R_1(+), R_2(-)$ এবং উভাবতলে $R_1(-), R_2(+)$ বসানোয় দুটি ভগ্নাংশ যোগ হয়।',
            steps: [
              `$f = ${sign}\\frac{${c.r1} \\times ${c.r2}}{(${c.mu} - 1)(${c.r1} + ${c.r2})} = ${c.ans}\\text{ cm}$`,
            ],
          },
          rng,
        });
      },
    },
    {
      id: 'go111-p6-spherometer-medium',
      label: 'স্ফেরোমিটার ও মাধ্যমে লেন্সের প্রকৃতি পরিবর্তন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'স্ফেরোমিটারের পায়ের গড় দূরত্ব $l = 6\\text{ cm}$ এবং উচ্চতা $h = 1\\text{ cm}$ হলে বক্রতার ব্যাসার্ধ $R$ কত?',
            ans: '$6.5\\text{ cm}$',
            wrong: ['$6.0\\text{ cm}$', '$3.5\\text{ cm}$', '$7.0\\text{ cm}$'],
            step: '$R = \\frac{l^2}{6h} + \\frac{h}{2} = \\frac{36}{6} + 0.5 = 6.5\\text{ cm}$',
          },
          {
            prompt: 'স্ফেরোমিটারের পায়ের গড় দূরত্ব $l = 6\\text{ cm}$ ও $h = 2\\text{ cm}$ হলে বক্রতার ব্যাসার্ধ কত?',
            ans: '$4\\text{ cm}$',
            wrong: ['$3\\text{ cm}$', '$5\\text{ cm}$', '$7\\text{ cm}$'],
            step: '$R = \\frac{36}{12} + \\frac{2}{2} = 3 + 1 = 4\\text{ cm}$',
          },
          {
            prompt: 'স্ফেরোমিটারের $l = 12\\text{ cm}$ এবং $h = 2\\text{ cm}$ হলে বক্রতার ব্যাসার্ধ কত?',
            ans: '$13\\text{ cm}$',
            wrong: ['$12\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$'],
            step: '$R = \\frac{144}{12} + 1 = 13\\text{ cm}$',
          },
          {
            prompt: '$\\mu = 1.5$ কাঁচের একটি উত্তল লেন্সকে $\\mu = 1.6$ প্রতিসরাঙ্কের তরলে ডুবালে এটি কিসের মতো আচরণ করবে?',
            ans: 'অবতল লেন্সের মতো',
            wrong: ['উত্তল লেন্সের মতো', 'সমতল কাঁচ ফলকের মতো', 'অবতল দর্পণের মতো'],
            step: 'মাধ্যমের $\\mu$ লেন্সের চেয়ে বেশি ($\\mu_m > \\mu_g$) হলে $(\\frac{\\mu_g}{\\mu_m} - 1) < 0$ হয় — তাই উত্তল লেন্স অবতল হয়ে যায়!',
          },
          {
            prompt: '$\\mu = 1.5$ কাঁচের লেন্সকে $\\mu = 1.5$ প্রতিসরাঙ্কের তরলে ডুবালে এর ফোকাস দূরত্ব কত হবে?',
            ans: 'অসীম ($\\infty$)',
            wrong: ['শূন্য ($0$)', 'অপরিবর্তিত থাকবে', 'অর্ধেক হয়ে যাবে'],
            step: '$\\mu_g = \\mu_m$ হলে $\\frac{1}{f} = 0 \\Rightarrow f = \\infty$ (লেন্সটি তরলে অদৃশ্য হয়ে যাবে)।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 111,
          patternId: 'go111-p6-spherometer-medium',
          patternLabel: 'স্ফেরোমিটার ও মাধ্যমে লেন্সের প্রকৃতি',
          formulaIndex: 1,
          formulaLabel: '$R = \\frac{l^2}{6h} + \\frac{h}{2}$ ও $\\mu_m$ প্রভাব',
          signature: `go111-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$R = \\frac{l^2}{6h} + \\frac{h}{2},\\quad \\frac{1}{f} \\propto \\left(\\frac{\\mu_g}{\\mu_m} - 1\\right)$',
            whyThisValue: 'স্ফেরোমিটারে $\\frac{h}{2}$ যোগ করতে ভুলবে না, আর $\\mu_m > \\mu_g$ হলে লেন্সের প্রকৃতি উল্টে যায়।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 112: প্রিজম: ন্যূনতম বিচ্যুতি, সরু প্রিজম ও বর্ণ-বিচ্ছুরণ
  // =========================================================================
  112: [
    {
      id: 'go112-p1-thin-prism-delta',
      label: 'সরু প্রিজমের বিচ্যুতি (δ = (μ-1)A)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mu: '1.5', a: 6, d: '3', wrong: ['9', '2', '4.5'] },
          { mu: '1.6', a: 5, d: '3', wrong: ['8', '2.5', '4'] },
          { mu: '1.5', a: 8, d: '4', wrong: ['12', '2', '6'] },
          { mu: '1.6', a: 10, d: '6', wrong: ['16', '4', '5'] },
          { mu: '1.4', a: 5, d: '2', wrong: ['7', '3', '2.5'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p1-thin-prism-delta',
          patternLabel: 'সরু প্রিজমের বিচ্যুতি (δ = (μ-1)A)',
          formulaIndex: 1,
          formulaLabel: '$\\delta = (\\mu - 1)A$',
          signature: `go112-p1-${c.mu}-${c.a}-${stage}`,
          prompt: `$${c.a}^\\circ$ প্রিজম কোণবিশিষ্ট একটি সরু প্রিজমের উপাদানের প্রতিসরাঙ্ক $${c.mu}$ হলে বিচ্যুতি কোণ কত?`,
          correct: `$${c.d}^\\circ$`,
          distractors: c.wrong.map((w) => `$${w}^\\circ$`),
          explanation: {
            formulaUsed: '$\\delta = (\\mu - 1)A$',
            whyThisValue: 'সরু প্রিজমে ($A \\le 10^\\circ$) সাইন ছাড়াই সরাসরি $(\\mu - 1)$ দিয়ে $A$ গুণ করলেই বিচ্যুতি পাওয়া যায়।',
            steps: [`$\\delta = (${c.mu} - 1) \\times ${c.a}^\\circ = ${c.d}^\\circ$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go112-p2-thin-prism-A-mu',
      label: 'সরু প্রিজম থেকে প্রিজম কোণ বা প্রতিসরাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$\\mu = 1.5$ প্রতিসরাঙ্কের একটি সরু প্রিজমের ন্যূনতম বিচ্যুতি $4^\\circ$ হলে প্রিজম কোণ $A$ কত?',
            ans: '$8^\\circ$',
            wrong: ['$2^\\circ$', '$6^\\circ$', '$12^\\circ$'],
            step: '$A = \\frac{\\delta}{\\mu - 1} = \\frac{4^\\circ}{0.5} = 8^\\circ$',
          },
          {
            prompt: '$\\mu = 1.6$ প্রতিসরাঙ্কের সরু প্রিজমের বিচ্যুতি $3^\\circ$ হলে প্রিজম কোণ কত?',
            ans: '$5^\\circ$',
            wrong: ['$1.8^\\circ$', '$6^\\circ$', '$10^\\circ$'],
            step: '$A = \\frac{3^\\circ}{0.6} = 5^\\circ$',
          },
          {
            prompt: '$\\mu = 1.5$ প্রতিসরাঙ্কের সরু প্রিজমের বিচ্যুতি $6^\\circ$ হলে প্রিজম কোণ কত?',
            ans: '$12^\\circ$',
            wrong: ['$3^\\circ$', '$9^\\circ$', '$6^\\circ$'],
            step: '$A = \\frac{6^\\circ}{0.5} = 12^\\circ$',
          },
          {
            prompt: '$6^\\circ$ কোণের একটি সরু প্রিজমে আলোর বিচ্যুতি $3^\\circ$ হলে এর উপাদানের প্রতিসরাঙ্ক কত?',
            ans: '$1.5$',
            wrong: ['$0.5$', '$2.0$', '$1.33$'],
            step: '$\\mu = 1 + \\frac{\\delta}{A} = 1 + \\frac{3}{6} = 1.5$',
          },
          {
            prompt: '$5^\\circ$ কোণের একটি সরু প্রিজমে বিচ্যুতি $3^\\circ$ হলে উপাদানের প্রতিসরাঙ্ক কত?',
            ans: '$1.6$',
            wrong: ['$0.6$', '$1.5$', '$1.4$'],
            step: '$\\mu = 1 + \\frac{3}{5} = 1.6$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p2-thin-prism-A-mu',
          patternLabel: 'সরু প্রিজম থেকে A বা μ নির্ণয়',
          formulaIndex: 1,
          formulaLabel: '$A = \\frac{\\delta}{\\mu-1},\\; \\mu = 1+\\frac{\\delta}{A}$',
          signature: `go112-p2-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\delta = (\\mu - 1)A$',
            whyThisValue: '$\\mu$ বের করার সময় $\\frac{\\delta}{A}$-এর সাথে অবশ্যই $1$ যোগ করতে হবে!',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go112-p3-angular-dispersion',
      label: 'কৌণিক বিচ্ছুরণ (θ = (μᵥ - μᵣ)A) ও বিচ্ছুরণ ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$6^\\circ$ কোণের প্রিজমের জন্য বেগুনি ও লাল আলোর প্রতিসরাঙ্ক $1.66$ ও $1.56$ হলে কৌণিক বিচ্ছুরণ কত?',
            ans: '$0.6^\\circ$',
            wrong: ['$0.1^\\circ$', '$6.0^\\circ$', '$1.2^\\circ$'],
            step: '$\\theta = (1.66 - 1.56) \\times 6^\\circ = 0.6^\\circ$',
          },
          {
            prompt: '$10^\\circ$ কোণের প্রিজমে বেগুনি ও লাল আলোর প্রতিসরাঙ্ক $1.65$ ও $1.55$ হলে কৌণিক বিচ্ছুরণ কত?',
            ans: '$1.0^\\circ$',
            wrong: ['$0.1^\\circ$', '$0.5^\\circ$', '$2.0^\\circ$'],
            step: '$\\theta = (1.65 - 1.55) \\times 10^\\circ = 1.0^\\circ$',
          },
          {
            prompt: '$8^\\circ$ কোণের প্রিজমে বেগুনি ও লাল আলোর প্রতিসরাঙ্ক $1.62$ ও $1.52$ হলে কৌণিক বিচ্ছুরণ কত?',
            ans: '$0.8^\\circ$',
            wrong: ['$0.4^\\circ$', '$1.6^\\circ$', '$0.1^\\circ$'],
            step: '$\\theta = (1.62 - 1.52) \\times 8^\\circ = 0.8^\\circ$',
          },
          {
            prompt: '$5^\\circ$ কোণের প্রিজমে বেগুনি ও লাল আলোর প্রতিসরাঙ্ক $1.58$ ও $1.50$ হলে কৌণিক বিচ্ছুরণ কত?',
            ans: '$0.4^\\circ$',
            wrong: ['$0.8^\\circ$', '$0.08^\\circ$', '$0.5^\\circ$'],
            step: '$\\theta = (1.58 - 1.50) \\times 5^\\circ = 0.4^\\circ$',
          },
          {
            prompt: 'একটি কাঁচের বেগুনি, হলুদ ও লাল আলোর প্রতিসরাঙ্ক যথাক্রমে $1.65, 1.60$ ও $1.55$ হলে এর বিচ্ছুরণ ক্ষমতা $\\omega$ কত?',
            ans: '$\\frac{1}{6}$',
            wrong: ['$\\frac{1}{16}$', '$\\frac{1}{3}$', '$0.10$'],
            step: '$\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1} = \\frac{1.65 - 1.55}{1.60 - 1} = \\frac{0.10}{0.60} = \\frac{1}{6}$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p3-angular-dispersion',
          patternLabel: 'কৌণিক বিচ্ছুরণ ও বিচ্ছুরণ ক্ষমতা',
          formulaIndex: 2,
          formulaLabel: '$\\theta = (\\mu_v - \\mu_r)A,\\; \\omega = \\frac{\\mu_v-\\mu_r}{\\mu_y-1}$',
          signature: `go112-p3-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\theta = (\\mu_v - \\mu_r)A,\\quad \\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$',
            whyThisValue: 'বিচ্ছুরণ ক্ষমতা $\\omega$ প্রিজম কোণ $A$-এর উপর নির্ভর করে না, শুধু উপাদানের উপর নির্ভর করে।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go112-p4-equilateral-magic',
      label: 'সমবাহু প্রিজমের (A = 60°) ম্যাজিক মান',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি সমবাহু প্রিজমের ($A = 60^\\circ$) উপাদানের প্রতিসরাঙ্ক $\\sqrt{2}$ হলে এর ন্যূনতম বিচ্যুতি কোণ কত?',
            ans: '$30^\\circ$',
            wrong: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            step: '$\\sin\\frac{60^\\circ + \\delta_m}{2} = \\sqrt{2}\\sin 30^\\circ = \\frac{1}{\\sqrt{2}} \\Rightarrow \\delta_m = 30^\\circ$',
          },
          {
            prompt: 'একটি সমবাহু প্রিজমের উপাদানের প্রতিসরাঙ্ক $\\sqrt{3}$ হলে এর ন্যূনতম বিচ্যুতি কোণ কত?',
            ans: '$60^\\circ$',
            wrong: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            step: '$\\sin\\frac{60^\\circ + \\delta_m}{2} = \\sqrt{3} \\times \\frac{1}{2} = \\sin 60^\\circ \\Rightarrow \\delta_m = 60^\\circ$',
          },
          {
            prompt: 'একটি সমবাহু প্রিজমের ন্যূনতম বিচ্যুতি কোণ $30^\\circ$ হলে এর উপাদানের প্রতিসরাঙ্ক কত?',
            ans: '$\\sqrt{2}$',
            wrong: ['$\\sqrt{3}$', '$1.5$', '$2$'],
            step: '$\\mu = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2}$',
          },
          {
            prompt: 'একটি সমবাহু প্রিজমের ন্যূনতম বিচ্যুতি কোণ $60^\\circ$ হলে এর উপাদানের প্রতিসরাঙ্ক কত?',
            ans: '$\\sqrt{3}$',
            wrong: ['$\\sqrt{2}$', '$1.5$', '$2$'],
            step: '$\\mu = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3}$',
          },
          {
            prompt: 'সমবাহু প্রিজমে ($A = 60^\\circ$) ন্যূনতম বিচ্যুতি $120^\\circ$ (সর্বোচ্চ সীমা) হলে প্রতিসরাঙ্ক কত?',
            ans: '$2$',
            wrong: ['$\\sqrt{2}$', '$\\sqrt{3}$', '$1.5$'],
            step: '$\\mu = \\frac{\\sin 90^\\circ}{\\sin 30^\\circ} = \\frac{1}{0.5} = 2$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p4-equilateral-magic',
          patternLabel: 'সমবাহু প্রিজমের ম্যাজিক ট্রিপলেট',
          formulaIndex: 0,
          formulaLabel: '$A=60^\\circ$: $\\sqrt{2}\\leftrightarrow 30^\\circ,\\; \\sqrt{3}\\leftrightarrow 60^\\circ$',
          signature: `go112-p4-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\mu = \\frac{\\sin\\frac{A+\\delta_m}{2}}{\\sin\\frac{A}{2}}$',
            whyThisValue: '$A=60^\\circ$ হলে $\\sin 30^\\circ = \\frac{1}{2}$ — তাই ম্যাজিক জোড়া $(\\sqrt{2}\\leftrightarrow 30^\\circ,\\; \\sqrt{3}\\leftrightarrow 60^\\circ,\\; 2\\leftrightarrow 120^\\circ)$ দেখেই উত্তর বলবে!',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go112-p5-min-dev-angles',
      label: 'ন্যূনতম বিচ্যুতিতে আপতন ও প্রতিসরণ কোণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: '$60^\\circ$ প্রিজম কোণের একটি প্রিজমে ন্যূনতম বিচ্যুতি $30^\\circ$ হলে আপতন কোণ $i$ কত?',
            ans: '$45^\\circ$',
            wrong: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            step: '$i = \\frac{A + \\delta_m}{2} = \\frac{60^\\circ + 30^\\circ}{2} = 45^\\circ$',
          },
          {
            prompt: '$60^\\circ$ কোণের প্রিজমে ন্যূনতম বিচ্যুতি $40^\\circ$ হলে আপতন কোণ কত?',
            ans: '$50^\\circ$',
            wrong: ['$40^\\circ$', '$30^\\circ$', '$60^\\circ$'],
            step: '$i = \\frac{60^\\circ + 40^\\circ}{2} = 50^\\circ$',
          },
          {
            prompt: '$60^\\circ$ কোণের প্রিজমে $48^\\circ$ কোণে আলোক রশ্মি আপতিত হয়ে ন্যূনতম বিচ্যুতি ঘটালে $\\delta_m$ কত?',
            ans: '$36^\\circ$',
            wrong: ['$48^\\circ$', '$24^\\circ$', '$12^\\circ$'],
            step: '$\\delta_m = 2i - A = 2(48^\\circ) - 60^\\circ = 36^\\circ$',
          },
          {
            prompt: '$60^\\circ$ প্রিজম কোণের প্রিজমে ন্যূনতম বিচ্যুতির সময় প্রথম তলে প্রতিসরণ কোণ $r_1$ কত হয়?',
            ans: '$30^\\circ$',
            wrong: ['$60^\\circ$', '$45^\\circ$', '$15^\\circ$'],
            step: 'ন্যূনতম বিচ্যুতিতে $r_1 = r_2 = \\frac{A}{2} = \\frac{60^\\circ}{2} = 30^\\circ$',
          },
          {
            prompt: '$60^\\circ$ কোণের প্রিজমে ন্যূনতম বিচ্যুতি $60^\\circ$ হলে আপতন কোণ কত?',
            ans: '$60^\\circ$',
            wrong: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            step: '$i = \\frac{60^\\circ + 60^\\circ}{2} = 60^\\circ$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p5-min-dev-angles',
          patternLabel: 'ন্যূনতম বিচ্যুতিতে i ও r নির্ণয়',
          formulaIndex: 0,
          formulaLabel: '$i = \\frac{A+\\delta_m}{2},\\; r = \\frac{A}{2}$',
          signature: `go112-p5-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$i = \\frac{A+\\delta_m}{2},\\quad r_1 = r_2 = \\frac{A}{2}$',
            whyThisValue: 'ন্যূনতম বিচ্যুতিতে প্রতিসৃত রশ্মি প্রিজমের ভূমির সমান্তরাল হয় এবং $i_1 = i_2$, $r_1 = r_2 = A/2$ হয়।',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go112-p6-prism-color',
      label: 'প্রিজমের বর্ণ-বিচ্যুতি ক্রম ও কনসেপ্ট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'প্রিজমের মধ্য দিয়ে সাদা আলো গেলে কোন বর্ণের আলোর বিচ্যুতি সবচেয়ে বেশি হয়?',
            ans: 'বেগুনি',
            wrong: ['লাল', 'হলুদ', 'সবুজ'],
            why: 'বেগুনি আলোর $\\lambda$ সর্বনিম্ন $\\Rightarrow \\mu$ সর্বাধিক $\\Rightarrow$ বিচ্যুতি সর্বাধিক।',
          },
          {
            prompt: 'প্রিজমের মধ্য দিয়ে সাদা আলো গেলে কোন বর্ণের আলোর বিচ্যুতি সবচেয়ে কম হয়?',
            ans: 'লাল',
            wrong: ['বেগুনি', 'নীল', 'আসমানি'],
            why: 'লাল আলোর $\\lambda$ সর্বাধিক $\\Rightarrow \\mu$ সর্বনিম্ন $\\Rightarrow$ বিচ্যুতি সর্বনিম্ন।',
          },
          {
            prompt: 'প্রিজমের বর্ণালিতে মধ্যম বর্ণ বা গড় রশ্মি (mean ray) হিসেবে কোন বর্ণকে ধরা হয়?',
            ans: 'হলুদ',
            wrong: ['সবুজ', 'কমলা', 'নীল'],
            why: 'হলুদ আলোর বিচ্যুতি ও প্রতিসরাঙ্ক বেগুনি ও লালের প্রায় গড় মানের সমান।',
          },
          {
            prompt: 'প্রিজমের ন্যূনতম বিচ্যুতির শর্ত কোনটি?',
            ans: '$i_1 = i_2$ এবং $r_1 = r_2 = A/2$',
            wrong: [
              '$i_1 = 90^\\circ$ এবং $r_1 = 0^\\circ$',
              '$i_1 + i_2 = 90^\\circ$ এবং $r_1 = A$',
              '$r_1 = 0^\\circ$ এবং $r_2 = A$',
            ],
            why: 'ন্যূনতম বিচ্যুতিতে আপতন কোণ ও নির্গমন কোণ সমান হয় এবং ভেতরের রশ্মি ভূমির সমান্তরাল থাকে।',
          },
          {
            prompt: 'প্রিজম দিয়ে সাদা আলো সাতটি মূল বর্ণে বিশ্লিষ্ট হওয়ার ঘটনাকে কী বলে?',
            ans: 'আলোর বিচ্ছুরণ',
            wrong: ['আলোর অপবর্তন', 'আলোর ব্যতিচার', 'আলোর সমবর্তন'],
            why: 'বিভিন্ন বর্ণের প্রতিসরাঙ্ক ভিন্ন হওয়ায় সাদা আলো ৭ রঙে ভেঙে যায় — এটাই বিচ্ছুরণ।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 112,
          patternId: 'go112-p6-prism-color',
          patternLabel: 'প্রিজমের বর্ণ-বিচ্যুতি ক্রম ও কনসেপ্ট',
          formulaIndex: 2,
          formulaLabel: '$\\delta_v > \\delta_y > \\delta_r$',
          signature: `go112-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$\\delta = (\\mu - 1)A,\\; \\mu_v > \\mu_r$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 113: চোখের ত্রুটি, অণুবীক্ষণ ও দূরবীক্ষণ যন্ত্র
  // =========================================================================
  113: [
    {
      id: 'go113-p1-myopia-power',
      label: 'ক্ষীণদৃষ্টি (Myopia) চশমার ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { far: 50, p: '-2', wrong: ['+2', '-0.5', '+4'] },
          { far: 40, p: '-2.5', wrong: ['+2.5', '-4', '-0.4'] },
          { far: 25, p: '-4', wrong: ['+4', '-0.25', '-2'] },
          { far: 100, p: '-1', wrong: ['+1', '-2', '-0.5'] },
          { far: 200, p: '-0.5', wrong: ['+0.5', '-2', '-1'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p1-myopia-power',
          patternLabel: 'ক্ষীণদৃষ্টি (Myopia) চশমার ক্ষমতা',
          formulaIndex: 0,
          formulaLabel: '$P = -\\frac{100}{d_{\\text{far}}(\\text{cm})}$',
          signature: `go113-p1-${c.far}-${stage}`,
          prompt: `একজন ক্ষীণদৃষ্টিসম্পন্ন ব্যক্তি $${c.far}\\text{ cm}$-এর বেশি দূরের বস্তু স্পষ্ট দেখতে পান না। অসীমের বস্তু দেখতে তাঁর কত ক্ষমতার চশমা লাগবে?`,
          correct: `$${c.p}\\text{ D}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ D}$`),
          explanation: {
            formulaUsed: '$P = -\\frac{100}{d_{\\text{far}}(\\text{cm})}$',
            whyThisValue: 'ক্ষীণদৃষ্টি (দূরের জিনিস ঝাপসা) সারাতে অবতল ($-$) লেন্স লাগে এবং $f = -d_{\\text{far}}$।',
            steps: [`$P = -\\frac{100}{${c.far}} = ${c.p}\\text{ D}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go113-p2-hypermetropia-power',
      label: 'দীর্ঘদৃষ্টি (Hypermetropia) চশমার ক্ষমতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { near: 50, p: '+2', wrong: ['-2', '+4', '+1'] },
          { near: 100, p: '+3', wrong: ['-3', '+1', '+4'] },
          { near: 40, p: '+1.5', wrong: ['-1.5', '+2.5', '+4'] },
          { near: 200, p: '+3.5', wrong: ['-3.5', '+0.5', '+2.5'] },
          { near: 50, p: '+2.0', wrong: ['-2.0', '+0.5', '+3.0'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p2-hypermetropia-power',
          patternLabel: 'দীর্ঘদৃষ্টি (Hypermetropia) চশমার ক্ষমতা',
          formulaIndex: 0,
          formulaLabel: '$P = 4 - \\frac{100}{d_{\\text{near}}(\\text{cm})}$',
          signature: `go113-p2-${c.near}-${c.p}-${stage}`,
          prompt: `একজন দীর্ঘদৃষ্টিসম্পন্ন ব্যক্তির নিকটবিন্দু $${c.near}\\text{ cm}$। স্বাভাবিক নিকটবিন্দু $25\\text{ cm}$-এ রেখে পড়ার জন্য তাঁর চশমার ক্ষমতা কত হতে হবে?`,
          correct: `$${c.p}\\text{ D}$`,
          distractors: c.wrong.map((w) => `$${w}\\text{ D}$`),
          explanation: {
            formulaUsed: '$P = 4 - \\frac{100}{d_{\\text{near}}(\\text{cm})}$',
            whyThisValue: 'দীর্ঘদৃষ্টিতে (কাছের লেখা ঝাপসা) উত্তল ($+$) লেন্স লাগে; $25\\text{ cm}$ থেকে $4\\text{ D}$ আসে।',
            steps: [`$P = 4 - \\frac{100}{${c.near}} = ${c.p}\\text{ D}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go113-p3-simple-microscope',
      label: 'সরল অণুবীক্ষণ যন্ত্রের বিবর্ধন (M = 1 + 25/f)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: '5', m: '6', wrong: ['5', '4', '26'] },
          { f: '2.5', m: '11', wrong: ['10', '9', '12.5'] },
          { f: '10', m: '3.5', wrong: ['2.5', '1.5', '4.5'] },
          { f: '12.5', m: '3', wrong: ['2', '4', '13.5'] },
          { f: '25', m: '2', wrong: ['1', '3', '26'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p3-simple-microscope',
          patternLabel: 'সরল অণুবীক্ষণ যন্ত্রের বিবর্ধন',
          formulaIndex: 1,
          formulaLabel: '$M = 1 + \\frac{25}{f(\\text{cm})}$',
          signature: `go113-p3-${c.f}-${stage}`,
          prompt: `$${c.f}\\text{ cm}$ ফোকাস দূরত্ববিশিষ্ট একটি সরল অণুবীক্ষণ যন্ত্রের (বিবর্ধক কাঁচ) স্পষ্ট দর্শনের নিকটতম দূরত্বে ($D = 25\\text{ cm}$) বিবর্ধন কত?`,
          correct: `$${c.m}$`,
          distractors: c.wrong.map((w) => `$${w}$`),
          explanation: {
            formulaUsed: '$M = 1 + \\frac{D}{f} = 1 + \\frac{25}{f(\\text{cm})}$',
            whyThisValue: 'স্পষ্ট দর্শনের নিকটতম দূরত্বে $1$ যোগ করতে হয় (অসীম ফোকাসিংয়ে $M = D/f$)।',
            steps: [`$M = 1 + \\frac{25}{${c.f}} = ${c.m}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go113-p4-telescope-L-M',
      label: 'দূরবীক্ষণের নলের দৈর্ঘ্য ও বিবর্ধন (L = fₒ+fₑ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'একটি নভো-দূরবীক্ষণ যন্ত্রের অসীম ফোকাসিংয়ে নলের দৈর্ঘ্য $100\\text{ cm}$ এবং বিবর্ধন $4$ হলে অভিলক্ষ্য ও অভিনেত্রের ফোকাস দূরত্ব কত?',
            ans: '$80\\text{ cm}$ ও $20\\text{ cm}$',
            wrong: ['$20\\text{ cm}$ ও $80\\text{ cm}$', '$75\\text{ cm}$ ও $25\\text{ cm}$', '$90\\text{ cm}$ ও $10\\text{ cm}$'],
            step: '$f_e = \\frac{L}{M+1} = \\frac{100}{5} = 20\\text{ cm}$, $f_o = 4 \\times 20 = 80\\text{ cm}$',
          },
          {
            prompt: 'একটি নভো-দূরবীক্ষণের অসীম ফোকাসিংয়ে নলের দৈর্ঘ্য $60\\text{ cm}$ এবং বিবর্ধন $5$ হলে অভিলক্ষ্যের ফোকাস দূরত্ব কত?',
            ans: '$50\\text{ cm}$',
            wrong: ['$10\\text{ cm}$', '$48\\text{ cm}$', '$12\\text{ cm}$'],
            step: '$f_e = \\frac{60}{5+1} = 10\\text{ cm}$, $f_o = 5 \\times 10 = 50\\text{ cm}$',
          },
          {
            prompt: 'নভো-দূরবীক্ষণের নলের দৈর্ঘ্য $110\\text{ cm}$ এবং বিবর্ধন $10$ হলে অভিনেত্রের ফোকাস দূরত্ব কত?',
            ans: '$10\\text{ cm}$',
            wrong: ['$11\\text{ cm}$', '$100\\text{ cm}$', '$20\\text{ cm}$'],
            step: '$f_e = \\frac{110}{10+1} = 10\\text{ cm}$',
          },
          {
            prompt: 'একটি নভো-দূরবীক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের ফোকাস দূরত্ব $80\\text{ cm}$ ও $4\\text{ cm}$ হলে অসীম ফোকাসিংয়ে নলের দৈর্ঘ্য ও বিবর্ধন কত?',
            ans: '$84\\text{ cm}$ এবং $20$',
            wrong: ['$76\\text{ cm}$ এবং $20$', '$84\\text{ cm}$ এবং $16$', '$80\\text{ cm}$ এবং $21$'],
            step: '$L = 80 + 4 = 84\\text{ cm}$ এবং $M = \\frac{80}{4} = 20$',
          },
          {
            prompt: 'অভিলক্ষ্যের ফোকাস দূরত্ব $60\\text{ cm}$ ও অভিনেত্রের ফোকাস দূরত্ব $5\\text{ cm}$ হলে অসীম ফোকাসিংয়ে দূরবীক্ষণটির বিবর্ধন কত?',
            ans: '$12$',
            wrong: ['$65$', '$15$', '$300$'],
            step: '$M = \\frac{f_o}{f_e} = \\frac{60}{5} = 12$',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p4-telescope-L-M',
          patternLabel: 'দূরবীক্ষণের নলের দৈর্ঘ্য ও বিবর্ধন',
          formulaIndex: 2,
          formulaLabel: '$L = f_o + f_e,\\; M = f_o/f_e$',
          signature: `go113-p4-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: '$L = f_o + f_e,\\quad M = \\frac{f_o}{f_e} \\Rightarrow f_e = \\frac{L}{M+1}$',
            whyThisValue: 'দূরবীক্ষণে অভিলক্ষ্য সবসময় বড় ($f_o > f_e$) — $L$-কে $(M+1)$ দিয়ে ভাগ করলেই মুহূর্তে $f_e$ মেলে!',
            steps: [c.step],
          },
          rng,
        });
      },
    },
    {
      id: 'go113-p5-telescope-power',
      label: 'লেন্সের ক্ষমতা থেকে দূরবীক্ষণের বিবর্ধন (M = Pₑ/Pₒ)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { po: '0.5', pe: '10', m: '20', wrong: ['5', '0.05', '10.5'] },
          { po: '1', pe: '10', m: '10', wrong: ['11', '9', '0.1'] },
          { po: '0.5', pe: '5', m: '10', wrong: ['2.5', '5.5', '20'] },
          { po: '2', pe: '16', m: '8', wrong: ['32', '18', '14'] },
          { po: '1', pe: '25', m: '25', wrong: ['26', '5', '12.5'] },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p5-telescope-power',
          patternLabel: 'লেন্সের ক্ষমতা থেকে দূরবীক্ষণের বিবর্ধন',
          formulaIndex: 2,
          formulaLabel: '$M = \\frac{f_o}{f_e} = \\frac{P_e}{P_o}$',
          signature: `go113-p5-${c.po}-${c.pe}-${stage}`,
          prompt: `একটি নভো-দূরবীক্ষণের অভিলক্ষ্য ও অভিনেত্রের ক্ষমতা যথাক্রমে $+${c.po}\\text{ D}$ এবং $+${c.pe}\\text{ D}$ হলে অসীম ফোকাসিংয়ে বিবর্ধন কত?`,
          correct: `$${c.m}$`,
          distractors: c.wrong.map((w) => `$${w}$`),
          explanation: {
            formulaUsed: '$M = \\frac{f_o}{f_e} = \\frac{P_e}{P_o}$',
            whyThisValue: 'ক্ষমতা $P = 1/f$ হওয়ায় অনুপাত উল্টে গিয়ে $P_e / P_o$ (বড় ক্ষমতা $\\div$ ছোট ক্ষমতা) হয়।',
            steps: [`$M = \\frac{${c.pe}}{${c.po}} = ${c.m}$`],
          },
          rng,
        });
      },
    },
    {
      id: 'go113-p6-instruments-facts',
      label: 'আলোকীয় যন্ত্র ও চোখের ত্রুটির কনসেপ্ট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            prompt: 'জটিল অণুবীক্ষণ যন্ত্রে গঠিত চূড়ান্ত প্রতিবিম্বের প্রকৃতি কেমন হয়?',
            ans: 'অবাস্তব, উল্টো ও অত্যন্ত বিবর্ধিত',
            wrong: [
              'বাস্তব, উল্টো ও বিবর্ধিত',
              'অবাস্তব, সোজা ও বিবর্ধিত',
              'বাস্তব, সোজা ও খর্বিত',
            ],
            why: 'অভিলক্ষ্য বাস্তব-উল্টো বিম্ব গড়ে, যাকে অভিনেত্র বিবর্ধিত করে চূড়ান্ত অবাস্তব ও উল্টো বিম্বে পরিণত করে।',
          },
          {
            prompt: 'চোখের অ্যাস্টিগম্যাটিজম (বিষমদৃষ্টি) ত্রুটি দূর করতে কোন ধরনের লেন্স ব্যবহৃত হয়?',
            ans: 'সিলিন্ড্রিক্যাল (বেলনাকার) লেন্স',
            wrong: ['উত্তল লেন্স', 'অবতল লেন্স', 'বাইফোকাল লেন্স'],
            why: 'বিষমদৃষ্টিতে কর্নিয়ার বক্রতা অসম হয়; এটি ঠিক করতে সিলিন্ড্রিক্যাল লেন্স লাগে।',
          },
          {
            prompt: 'নিচের কোনটি প্রতিফলক (reflecting) দূরবীক্ষণ যন্ত্র?',
            ans: 'নিউটোনিয়ান দূরবীক্ষণ',
            wrong: ['গ্যালিলীয় দূরবীক্ষণ', 'কেপলারীয় দূরবীক্ষণ', 'সাধারণ নভো-দূরবীক্ষণ'],
            why: 'নিউটোনিয়ান, ক্যাসিগ্রেইন ও গ্রেগরীয় হলো প্রতিফলক দূরবীক্ষণ; গ্যালিলীয় ও কেপলারীয় প্রতিসারক।',
          },
          {
            prompt: 'নভো-দূরবীক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের ফোকাস দূরত্বের সম্পর্ক কী?',
            ans: '$f_o \\gg f_e$ (অভিলক্ষ্য বড়, অভিনেত্র ছোট)',
            wrong: [
              '$f_o < f_e$ (অভিলক্ষ্য ছোট, অভিনেত্র বড়)',
              '$f_o = f_e$',
              '$f_o = 0$',
            ],
            why: 'দূরবীক্ষণে বড় বিবর্ধন $M = f_o/f_e$ পেতে অভিলক্ষ্যের ফোকাস দূরত্ব অনেক বড় রাখতে হয়।',
          },
          {
            prompt: 'জটিল অণুবীক্ষণ যন্ত্রের অভিলক্ষ্য ও অভিনেত্রের ফোকাস দূরত্বের সম্পর্ক কী?',
            ans: '$f_o < f_e$ (উভয়ই ছোট, তবে অভিলক্ষ্য আরও ছোট)',
            wrong: [
              '$f_o \\gg f_e$ (অভিলক্ষ্য অনেক বড়)',
              'অভিলক্ষ্য অবতল ও অভিনেত্র উত্তল',
              '$f_o = \\infty$',
            ],
            why: 'অণুবীক্ষণে অতি ক্ষুদ্র বস্তু কাছে রেখে বিবর্ধন বাড়াতে অভিলক্ষ্যের ফোকাস দূরত্ব খুব ছোট রাখা হয়।',
          },
        ];
        const c = pickFrom(cases, rng);
        return buildSmartMcq({
          typeId: 113,
          patternId: 'go113-p6-instruments-facts',
          patternLabel: 'আলোকীয় যন্ত্র ও চোখের ত্রুটির কনসেপ্ট',
          formulaIndex: 1,
          formulaLabel: 'অণুবীক্ষণ ও দূরবীক্ষণ কনসেপ্ট',
          signature: `go113-p6-${c.ans}-${stage}`,
          prompt: c.prompt,
          correct: c.ans,
          distractors: c.wrong,
          explanation: {
            formulaUsed: 'চোখের ত্রুটি, অণুবীক্ষণ ($f_o < f_e$) ও দূরবীক্ষণ ($f_o \\gg f_e$)',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
        });
      },
    },
  ],
};
