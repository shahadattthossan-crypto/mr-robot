import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * Physics 2nd Paper — Chapter 7: ভৌত আলোকবিজ্ঞান (Physical Optics)
 * 36 Parametric 3-Stage Smart Practice Patterns (Types 128..133 × 6 patterns).
 * Deterministic with `rng`, calculator-free mental math, ZERO Agri mentions anywhere.
 */

export const CH27_PHYSICAL_OPTICS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 128: তড়িৎচুম্বকীয় তরঙ্গ, পয়েন্টিং ভেক্টর ও বর্ণালি ক্রম (6 patterns)
  // =========================================================================
  128: [
    {
      id: 'po128-freq-calc',
      label: 'তরঙ্গদৈর্ঘ্য থেকে কম্পাঙ্ক ($f = c/\\lambda$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lamTxt: '0.1\\text{ km}', lamM: '100', ans: '3\\times 10^6\\text{ Hz}', w: ['3\\times 10^8\\text{ Hz}', '3\\times 10^5\\text{ Hz}', '3\\times 10^7\\text{ Hz}'] },
          { lamTxt: '0.3\\text{ km}', lamM: '300', ans: '1\\times 10^6\\text{ Hz}', w: ['9\\times 10^6\\text{ Hz}', '1\\times 10^8\\text{ Hz}', '3\\times 10^5\\text{ Hz}'] },
          { lamTxt: '500\\text{ nm}', lamM: '5\\times 10^{-7}', ans: '6\\times 10^{14}\\text{ Hz}', w: ['6\\times 10^{13}\\text{ Hz}', '1.5\\times 10^{15}\\text{ Hz}', '5\\times 10^{14}\\text{ Hz}'] },
          { lamTxt: '600\\text{ nm}', lamM: '6\\times 10^{-7}', ans: '5\\times 10^{14}\\text{ Hz}', w: ['5\\times 10^{15}\\text{ Hz}', '1.8\\times 10^{14}\\text{ Hz}', '6\\times 10^{14}\\text{ Hz}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po128-p1',
          typeId: 128,
          formulaIndex: 0,
          formulaLabel: 'কম্পাঙ্ক নির্ণয় ($f = c/\\lambda$)',
          prompt: `একটি তড়িৎচুম্বকীয় তরঙ্গের তরঙ্গদৈর্ঘ্য $${c.lamTxt}$ হলে শূন্যস্থানে এর কম্পাঙ্ক কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$f = \\frac{c}{\\lambda}$ (যেখানে $c = 3\\times 10^8\\text{ m/s}$)',
            whyThisValue: 'শূন্যস্থানে আলোর বেগকে মিটার এককের তরঙ্গদৈর্ঘ্য দিয়ে ভাগ করলেই কম্পাঙ্ক পাওয়া যায়।',
            steps: [`$f = \\frac{3\\times 10^8}{${c.lamM}} = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po128-units-vectors',
      label: 'একক ও ভেক্টর ট্রিক ($\\mu_0, \\varepsilon_0, \\vec{S}, \\vec{B}, \\vec{H}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোন রাশির একক $\\frac{\\mu_0}{\\varepsilon_0}$-এর এককের সমান?',
            ans: '$(\\text{রোধ})^2$',
            w: ['$(\\text{বেগ})^2$', '$\\text{m}^{-2}\\text{s}^2$', 'চৌম্বক ক্ষেত্র'],
            f: '$Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\sim \\Omega \\Rightarrow \\left[\\frac{\\mu_0}{\\varepsilon_0}\\right] = \\Omega^2$',
            why: 'শূন্যস্থানের প্রতিবন্ধকতা $\\sqrt{\\mu_0/\\varepsilon_0}$-এর একক ওহম ($\\Omega$), তাই বর্গ করলে $(\\text{রোধ})^2$ হয়।',
          },
          {
            q: 'নিচের কোনটি $\\mu_0\\varepsilon_0$-এর একক?',
            ans: '$\\text{m}^{-2}\\text{s}^2$',
            w: ['$\\text{m}^2\\text{s}^{-2}$', '$\\text{m}^{-1}\\text{s}$', '$\\Omega^2$'],
            f: '$\\mu_0\\varepsilon_0 = \\frac{1}{c^2} \\Rightarrow [\\mu_0\\varepsilon_0] = \\text{m}^{-2}\\text{s}^2$',
            why: 'যেহেতু $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$, তাই $\\mu_0\\varepsilon_0 = 1/c^2$-এর একক $\\text{m}^{-2}\\text{s}^2$।',
          },
          {
            q: 'তড়িৎচুম্বকীয় তরঙ্গে পয়েন্টিং ভেক্টর কোনটি?',
            ans: '$\\vec{E}\\times\\vec{H}$',
            w: ['$\\vec{H}\\times\\vec{E}$', '$\\vec{E}\\cdot\\vec{H}$', '$\\vec{E}\\times\\vec{D}$'],
            f: '$\\vec{S} = \\vec{E}\\times\\vec{H}$',
            why: 'শক্তি প্রবাহের দিক $\\vec{E}$ থেকে $\\vec{H}$-এর ডানহাতি ক্রস গুণন দ্বারা পাওয়া যায়।',
          },
          {
            q: 'সমসত্ত্ব মাধ্যমে চৌম্বক আবেশ $\\vec{B}$ ও চৌম্বক প্রাবল্য $\\vec{H}$-এর অভিমুখ কীরূপ?',
            ans: 'একই দিকে',
            w: ['পরস্পর লম্ব', 'বিপরীত দিকে', '$45^\\circ$ কোণে'],
            f: '$\\vec{B} = \\mu\\vec{H}$',
            why: 'পরস্পর লম্ব থাকে $\\vec{E}$ ও $\\vec{B}$; কিন্তু $\\vec{B} = \\mu\\vec{H}$ হওয়ায় $\\vec{B}$ ও $\\vec{H}$ একই দিকে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po128-p2',
          typeId: 128,
          formulaIndex: 0,
          formulaLabel: 'EM একক ও ভেক্টর সম্পর্ক',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: c.f,
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po128-spectrum-order',
      label: 'বর্ণালির $\\lambda$, $f$ ও শক্তি $E$ তুলনা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোন বিকিরণের তরঙ্গদৈর্ঘ্য সবচেয়ে ছোট?',
            ans: 'গামা রশ্মি',
            w: ['এক্স-রশ্মি', 'অতিবেগুনি রশ্মি', 'অবলোহিত রশ্মি'],
            why: 'বর্ণালির ক্রম $\\gamma < X < \\text{UV} < \\text{Vis} < \\text{IR} < \\text{Micro} < \\text{Radio}$ অনুযায়ী গামার $\\lambda$ সর্বনিম্ন।',
          },
          {
            q: 'নিচের কোন তড়িৎচুম্বকীয় তরঙ্গের ফোটন শক্তি সবচেয়ে কম?',
            ans: 'রেডিও ওয়েভ',
            w: ['মাইক্রোওয়েভ', 'অবলোহিত রশ্মি', 'দৃশ্যমান আলো'],
            why: 'রেডিও ওয়েভের $\\lambda$ সর্বাধিক হওয়ায় $E = hc/\\lambda$ সর্বনিম্ন।',
          },
          {
            q: 'নিচের কোন তরঙ্গদৈর্ঘ্যটি মানুষের চোখে দৃশ্যমান আলোর পাল্লায় পড়ে?',
            ans: '$550\\text{ nm}$',
            w: ['$150\\text{ nm}$', '$1200\\text{ nm}$', '$5000\\text{ nm}$'],
            why: 'দৃশ্যমান আলোর পাল্লা $380\\text{–}780\\text{ nm}$, যার ভেতরে কেবল $550\\text{ nm}$ পড়ে।',
          },
          {
            q: 'নিচের কোনটি তড়িৎচুম্বকীয় তরঙ্গ নয়?',
            ans: 'আলফা রশ্মি',
            w: ['গামা রশ্মি', 'এক্স-রশ্মি', 'অবলোহিত রশ্মি'],
            why: 'আলফা রশ্মি ধনাত্মক আধানযুক্ত হিলিয়াম নিউক্লিয়াসের স্রোত (কণা), EM তরঙ্গ নয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po128-p3',
          typeId: 128,
          formulaIndex: 1,
          formulaLabel: 'তড়িৎচুম্বকীয় বর্ণালি বিশ্লেষণ',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: '$\\lambda: \\gamma < X < \\text{UV} < \\text{Vis} < \\text{IR} < \\text{Micro} < \\text{Radio}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po128-e-b-ratio',
      label: '$E_0 = c B_0$ তড়িৎ ও চৌম্বক ক্ষেত্রের বিস্তার',
      generate: (stage, rng = Math.random) => {
        const bCoef = pickOne([2, 3, 4, 5], rng);
        const eVal = bCoef * 30;
        return buildSmartMcq({
          signature: 'po128-p4',
          typeId: 128,
          formulaIndex: 0,
          formulaLabel: '$E_0 = c B_0$ সম্পর্ক',
          prompt: `শূন্যস্থানে একটি তড়িৎচুম্বকীয় তরঙ্গের চৌম্বক ক্ষেত্রের বিস্তার $B_0 = ${bCoef}\\times 10^{-7}\\text{ T}$ হলে তড়িৎক্ষেত্রের বিস্তার $E_0$ কত?`,
          correct: `$${eVal}\\text{ N/C}$`,
          distractors: [`$${bCoef * 3}\\text{ N/C}$`, `$${eVal * 10}\\text{ N/C}$`, `$${bCoef * 15}\\text{ N/C}$`],
          explanation: {
            formulaUsed: '$\\frac{E_0}{B_0} = c \\Rightarrow E_0 = c B_0$',
            whyThisValue: 'শূন্যস্থানে $E_0$-কে $c = 3\\times 10^8\\text{ m/s}$ ও $B_0$-এর গুণফল দিয়ে সরাসরি বের করা যায়।',
            steps: [`$E_0 = (3\\times 10^8)\\times (${bCoef}\\times 10^{-7}) = ${eVal}\\text{ N/C}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po128-photon-ev-freq',
      label: 'ফোটন শক্তি ($\\text{eV}$) থেকে কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const mult = pickOne([1, 2, 3, 4], rng);
        const eEv = (6.63 * mult).toFixed(2).replace(/\.00$/, '');
        const fCoef = (1.6 * mult).toFixed(1);
        return buildSmartMcq({
          signature: 'po128-p5',
          typeId: 128,
          formulaIndex: 1,
          formulaLabel: 'ফোটনের কম্পাঙ্ক ($f = E/h$)',
          prompt: `$${eEv}\\text{ eV}$ শক্তিবিশিষ্ট একটি ফোটনের কম্পাঙ্ক কত?`,
          correct: `$${fCoef}\\times 10^{15}\\text{ Hz}$`,
          distractors: [
            `$${fCoef}\\times 10^{14}\\text{ Hz}$`,
            `$${(1.6 * mult * 2).toFixed(1)}\\times 10^{15}\\text{ Hz}$`,
            `$${(6.63 * mult).toFixed(2)}\\times 10^{15}\\text{ Hz}$`,
          ],
          explanation: {
            formulaUsed: '$f = \\frac{E\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}}$',
            whyThisValue: `$6.63$ লব ও হর থেকে সরাসরি কেটে যায়, ফলে $f = ${mult}\\times 1.6\\times 10^{15}\\text{ Hz}$।`,
            steps: [`$f = \\frac{${eEv}\\times 1.6\\times 10^{-19}}{6.63\\times 10^{-34}} = ${fCoef}\\times 10^{15}\\text{ Hz}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po128-medium-speed-ly',
      label: 'মাধ্যমে আলোর বেগ ও আলোকবর্ষ ($v = c/\\mu$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { med: 'কাঁচ', mu: '1.5', v: '2.0\\times 10^8\\text{ m/s}', w: ['4.5\\times 10^8\\text{ m/s}', '1.5\\times 10^8\\text{ m/s}', '2.25\\times 10^8\\text{ m/s}'] },
          { med: 'পানি', mu: '1.33', v: '2.25\\times 10^8\\text{ m/s}', w: ['2.0\\times 10^8\\text{ m/s}', '4.0\\times 10^8\\text{ m/s}', '1.5\\times 10^8\\text{ m/s}'] },
          { med: 'হীরক', mu: '2.4', v: '1.25\\times 10^8\\text{ m/s}', w: ['2.4\\times 10^8\\text{ m/s}', '1.5\\times 10^8\\text{ m/s}', '7.2\\times 10^8\\text{ m/s}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po128-p6',
          typeId: 128,
          formulaIndex: 2,
          formulaLabel: 'মাধ্যমে আলোর বেগ ($v = c/\\mu$)',
          prompt: `${c.med} মাধ্যমের প্রতিসরাঙ্ক $${c.mu}$ হলে ঐ মাধ্যমে আলোর বেগ কত?`,
          correct: `$${c.v}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$v = \\frac{c}{\\mu}$',
            whyThisValue: 'ঘন মাধ্যমে আলোর বেগ প্রতিসরাঙ্ক $\\mu$ গুণ কমে যায়।',
            steps: [`$v = \\frac{3\\times 10^8}{${c.mu}} \\approx ${c.v}$।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 129: তরঙ্গমুখ, হাইগেন্সের নীতি ও আলোর তত্ত্বের সীমাবদ্ধতা (6 patterns)
  // =========================================================================
  129: [
    {
      id: 'po129-huygens-vs-maxwell',
      label: 'হাইগেন্স বনাম ম্যাক্সওয়েল সীমাবদ্ধতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'হাইগেন্সের তরঙ্গ তত্ত্ব দ্বারা নিচের কোন ধর্মটি ব্যাখ্যা করা যায় না?',
            ans: 'সমবর্তন',
            w: ['প্রতিফলন', 'প্রতিসরণ', 'অপবর্তন'],
            why: 'হাইগেন্স আলোকে অনুদৈর্ঘ্য ভেবেছিলেন, তাই অনুপ্রস্থ তরঙ্গের ধর্ম সমবর্তন তাঁর নীতিতে ব্যাখ্যা হয় না।',
          },
          {
            q: 'ম্যাক্সওয়েলের তড়িৎচুম্বকীয় তত্ত্ব দ্বারা নিচের কোনটি ব্যাখ্যা করা যায় না?',
            ans: 'আলোক তড়িৎক্রিয়া',
            w: ['সমবর্তন', 'ব্যতিচার', 'অপবর্তন'],
            why: 'ম্যাক্সওয়েলের তত্ত্ব অনুপ্রস্থ তরঙ্গ হওয়ায় সমবর্তন ব্যাখ্যা করে, কিন্তু কণা ধর্মের আলোক তড়িৎক্রিয়া ব্যাখ্যা করতে পারে না।',
          },
          {
            q: 'আলোক তড়িৎক্রিয়া ও কম্পটন ক্রিয়া ব্যাখ্যা করতে কোন তত্ত্ব প্রয়োজন?',
            ans: 'কোয়ান্টাম তত্ত্ব',
            w: ['হাইগেন্সের তরঙ্গ তত্ত্ব', 'ম্যাক্সওয়েলের তড়িৎচুম্বকীয় তত্ত্ব', 'নিউটনের কণাতত্ত্ব'],
            why: 'শক্তির প্যাকেট বা ফোটন ধারণা (প্ল্যাঙ্ক-আইনস্টাইনের কোয়ান্টাম তত্ত্ব) দিয়েই ফটোতড়িৎ ও কম্পটন ক্রিয়া ব্যাখ্যা হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po129-p1',
          typeId: 129,
          formulaIndex: 1,
          formulaLabel: 'আলোর তত্ত্বের সীমাবদ্ধতা',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'হাইগেন্স ফেল $\\to$ সমবর্তন; ম্যাক্সওয়েল ফেল $\\to$ আলোক তড়িৎক্রিয়া',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po129-wavefront-shape',
      label: 'উৎস অনুযায়ী তরঙ্গমুখের আকৃতি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { src: 'সূর্য বা অসীম দূরত্বে অবস্থিত উৎস', ans: 'সমতল তরঙ্গমুখ', w: ['গোলীয় তরঙ্গমুখ', 'বেলনাকার তরঙ্গমুখ', 'বৃত্তাকার তরঙ্গমুখ'] },
          { src: 'সসীম দূরত্বে অবস্থিত একটি বিন্দু উৎস', ans: 'গোলীয় তরঙ্গমুখ', w: ['সমতল তরঙ্গমুখ', 'বেলনাকার তরঙ্গমুখ', 'অধিবৃত্তাকার তরঙ্গমুখ'] },
          { src: 'একটি সরু রৈখিক চিড় (রেখা উৎস)', ans: 'বেলনাকার তরঙ্গমুখ', w: ['গোলীয় তরঙ্গমুখ', 'সমতল তরঙ্গমুখ', 'বর্গাকার তরঙ্গমুখ'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po129-p2',
          typeId: 129,
          formulaIndex: 0,
          formulaLabel: 'তরঙ্গমুখের আকৃতি',
          prompt: `${c.src} থেকে আগত আলোর তরঙ্গমুখের আকৃতি কেমন হয়?`,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'বিন্দু $\\to$ গোলীয় | রেখা $\\to$ বেলনাকার | সূর্য/অসীম $\\to$ সমতল',
            whyThisValue: `${c.src} থেকে নির্গত সমদশা তল ${c.ans} গঠন করে।`,
            steps: [`উত্তর: ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po129-huygens-speed-check',
      label: 'হাইগেন্সের নীতির গৌণ অণুতরঙ্গের বেগ',
      generate: (stage, rng = Math.random) => {
        const mode = pickOne(['true', 'false'] as const, rng);
        if (mode === 'true') {
          return buildSmartMcq({
            signature: 'po129-p3',
            typeId: 129,
            formulaIndex: 0,
            formulaLabel: 'গৌণ অণুতরঙ্গের বেগ',
            prompt: 'হাইগেন্সের নীতি অনুযায়ী তরঙ্গমুখের গৌণ উৎস থেকে সৃষ্ট অণুতরঙ্গগুলো কত বেগে সামনের দিকে অগ্রসর হয়?',
            correct: 'মূল তরঙ্গের সমান বেগে',
            distractors: ['মূল তরঙ্গের অর্ধেক বেগে', 'মূল তরঙ্গের দ্বিগুণ বেগে', 'শূন্য বেগে'],
            explanation: {
              formulaUsed: '$v_{\\text{গৌণ}} = v_{\\text{মূল}}$',
              whyThisValue: 'একই সমসত্ত্ব মাধ্যমে গৌণ অণুতরঙ্গগুলো মূল তরঙ্গের ঠিক সমান বেগে অগ্রসর হয়।',
              steps: ['অর্ধেক বা দ্বিগুণ বেগ—দুটোই ভুল ধারণা!'],
            },
            rng,
            stage,
          });
        }
        return buildSmartMcq({
          signature: 'po129-p3',
          typeId: 129,
          formulaIndex: 0,
          formulaLabel: 'হাইগেন্সের নীতির মিথ্যা বিবৃতি',
          prompt: 'হাইগেন্সের নীতির ক্ষেত্রে নিচের কোন বিবৃতিটি ভুল?',
          correct: 'অণুতরঙ্গগুলো মূল তরঙ্গের অর্ধেক বেগে অগ্রসর হয়',
          distractors: [
            'তরঙ্গমুখের প্রতিটি বিন্দু গৌণ তরঙ্গের উৎস',
            'এর সাহায্যে প্রতিফলন ও প্রতিসরণের সূত্র প্রমাণ করা যায়',
            'নির্দিষ্ট সময় পর নতুন তরঙ্গমুখের অবস্থান নির্ণয় করা যায়',
          ],
          explanation: {
            formulaUsed: '$v_{\\text{গৌণ}} = v_{\\text{মূল}}$ (অর্ধেক নয়!)',
            whyThisValue: 'গৌণ অণুতরঙ্গের বেগ মূল তরঙ্গের সমান, অর্ধেক নয়—তাই এটিই ভুল বিবৃতি।',
            steps: ['RU C 21-22-এর হুবহু কমন ফাঁদ!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po129-scientist-match',
      label: '৪ আলোর তত্ত্বের প্রবক্তা ম্যাচিং',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { theory: 'আলোর কণাতত্ত্ব', sci: 'স্যার আইজ্যাক নিউটন', w: ['ক্রিশ্চিয়ান হাইগেন্স', 'জেমস ক্লার্ক ম্যাক্সওয়েল', 'ম্যাক্স প্ল্যাঙ্ক'] },
          { theory: 'সর্বপ্রথম আলোর তরঙ্গ তত্ত্ব ও তরঙ্গমুখ নীতি', sci: 'ক্রিশ্চিয়ান হাইগেন্স', w: ['স্যার আইজ্যাক নিউটন', 'টমাস ইয়ং', 'ম্যাক্স প্ল্যাঙ্ক'] },
          { theory: 'আলোর তড়িৎচুম্বকীয় তরঙ্গ তত্ত্ব', sci: 'জেমস ক্লার্ক ম্যাক্সওয়েল', w: ['ক্রিশ্চিয়ান হাইগেন্স', 'স্যার আইজ্যাক নিউটন', 'হেনরিখ হার্জ'] },
          { theory: 'আলোর কোয়ান্টাম তত্ত্ব', sci: 'ম্যাক্স প্ল্যাঙ্ক', w: ['ক্রিশ্চিয়ান হাইগেন্স', 'জেমস ক্লার্ক ম্যাক্সওয়েল', 'টমাস ইয়ং'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po129-p4',
          typeId: 129,
          formulaIndex: 2,
          formulaLabel: 'আলোর তত্ত্ব ও বিজ্ঞানী',
          prompt: `${c.theory}-এর প্রবক্তা কে?`,
          correct: c.sci,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'কণা: নিউটন | তরঙ্গ: হাইগেন্স | EM: ম্যাক্সওয়েল | কোয়ান্টাম: প্ল্যাঙ্ক',
            whyThisValue: `${c.theory} প্রবর্তন করেন ${c.sci}।`,
            steps: [`উত্তর: ${c.sci}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po129-ray-wavefront-angle',
      label: 'তরঙ্গমুখ ও আলোক রশ্মির মধ্যবর্তী কোণ',
      generate: (stage, rng = Math.random) => {
        return buildSmartMcq({
          signature: 'po129-p5',
          typeId: 129,
          formulaIndex: 0,
          formulaLabel: 'তরঙ্গমুখ ও রশ্মির সম্পর্ক',
          prompt: 'সমসত্ত্ব মাধ্যমে আলোক রশ্মি ও তরঙ্গমুখের মধ্যবর্তী কোণ কত এবং তরঙ্গমুখের সকল কণার দশা কেমন?',
          correct: '$90^\\circ$ এবং সমদশাসম্পন্ন',
          distractors: ['$0^\\circ$ এবং সমদশাসম্পন্ন', '$90^\\circ$ এবং বিপরীত দশাসম্পন্ন', '$45^\\circ$ এবং সমদশাসম্পন্ন'],
          explanation: {
            formulaUsed: 'তরঙ্গমুখ = সমদশা তল; রশ্মি $\\perp$ তরঙ্গমুখ ($90^\\circ$)',
            whyThisValue: 'তরঙ্গমুখের প্রতিটি বিন্দু সমদশায় কম্পিত হয় এবং শক্তির সঞ্চালন দিক (রশ্মি) সর্বদা তরঙ্গমুখের ওপর লম্ব।',
            steps: ['কোণ $= 90^\\circ$, দশা = সমান (সমদশা)।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po129-young-facts',
      label: 'টমাস ইয়ং ও তরঙ্গ তত্ত্বের প্রমাণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ইয়ং-এর দ্বি-চিড় পরীক্ষা ও একক চিড় অপবর্তন মূলত আলোর কোন তত্ত্বকে প্রমাণ করে?',
            ans: 'তরঙ্গ তত্ত্ব',
            w: ['কণাতত্ত্ব', 'কোয়ান্টাম তত্ত্ব', 'আপেক্ষিকতা তত্ত্ব'],
            why: 'ব্যতিচার ও অপবর্তন তরঙ্গের উপরিপাতনের ফল, যা আলোর তরঙ্গ তত্ত্বকে প্রতিষ্ঠিত করে।',
          },
          {
            q: '১৮০১ সালে আলোকের ব্যতিচার আবিষ্কারক বিজ্ঞানী টমাস ইয়ং পেশায় কী ছিলেন?',
            ans: 'চিকিৎসক',
            w: ['রসায়নবিদ', 'প্রকৌশলী', 'জ্যোতির্বিদ'],
            why: 'টমাস ইয়ং পেশায় ছিলেন একজন চিকিৎসক।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po129-p6',
          typeId: 129,
          formulaIndex: 2,
          formulaLabel: 'টমাস ইয়ং ও ব্যতিচার',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'টমাস ইয়ং (১৮০১, চিকিৎসক) $\\to$ ব্যতিচার $\\to$ তরঙ্গ তত্ত্ব',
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
  // TYPE 130: পথ পার্থক্য বনাম দশা পার্থক্য, ব্যতিচারের শর্ত ও প্রাবল্য (6 patterns)
  // =========================================================================
  130: [
    {
      id: 'po130-phase-to-path',
      label: 'দশা পার্থক্য থেকে পথ পার্থক্য ($\\Delta x = \\frac{\\lambda}{2\\pi}\\delta$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { delta: '\\frac{\\pi}{4}', dx: '\\frac{\\lambda}{8}', w: ['\\frac{\\lambda}{4}', '\\frac{\\lambda}{2}', '\\frac{3\\lambda}{8}'] },
          { delta: '\\frac{\\pi}{2}', dx: '\\frac{\\lambda}{4}', w: ['\\frac{\\lambda}{2}', '\\frac{\\lambda}{8}', '\\lambda'] },
          { delta: '\\pi', dx: '\\frac{\\lambda}{2}', w: ['\\frac{\\lambda}{4}', '\\lambda', '2\\lambda'] },
          { delta: '\\frac{3\\pi}{2}', dx: '\\frac{3\\lambda}{4}', w: ['\\frac{\\lambda}{2}', '\\frac{3\\lambda}{2}', '\\frac{\\lambda}{4}'] },
          { delta: '\\frac{\\pi}{3}', dx: '\\frac{\\lambda}{6}', w: ['\\frac{\\lambda}{3}', '\\frac{\\lambda}{4}', '\\frac{2\\lambda}{3}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po130-p1',
          typeId: 130,
          formulaIndex: 0,
          formulaLabel: 'দশা $\\to$ পথ রূপান্তর',
          prompt: `একটি তরঙ্গের দুটি বিন্দুর মধ্যে দশা পার্থক্য $${c.delta}$ হলে বিন্দুদ্বয়ের পথ পার্থক্য কত?`,
          correct: `$${c.dx}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\Delta x = \\frac{\\lambda}{2\\pi}\\delta$',
            whyThisValue: 'দশা পার্থক্যকে $2\\pi$ দিয়ে ভাগ করে $\\lambda$ গুণ করলেই পথ পার্থক্য পাওয়া যায়।',
            steps: [`$\\Delta x = \\frac{\\lambda}{2\\pi} \\times ${c.delta} = ${c.dx}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po130-num-path-to-phase',
      label: 'সাংখ্যিক পথ পার্থক্য থেকে দশা পার্থক্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lam: '6000', dx: '1500', ans: '\\frac{\\pi}{2}', w: ['\\pi', '\\frac{\\pi}{4}', '2\\pi'] },
          { lam: '6000', dx: '3000', ans: '\\pi', w: ['\\frac{\\pi}{2}', '2\\pi', '3\\pi'] },
          { lam: '6000', dx: '9000', ans: '3\\pi', w: ['2\\pi', '\\frac{3\\pi}{2}', '6\\pi'] },
          { lam: '5000', dx: '2500', ans: '\\pi', w: ['2\\pi', '\\frac{\\pi}{2}', '\\frac{3\\pi}{2}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po130-p2',
          typeId: 130,
          formulaIndex: 0,
          formulaLabel: 'সাংখ্যিক দশা পার্থক্য',
          prompt: `$${c.lam}\\text{ Å}$ তরঙ্গদৈর্ঘ্যের দুটি সমবর্ণ আলোক তরঙ্গের মধ্যে $${c.dx}\\text{ Å}$ পথ পার্থক্য থাকলে দশা পার্থক্য কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\delta = \\frac{2\\pi}{\\lambda}\\Delta x$',
            whyThisValue: 'উভয়ই $\\text{Å}$ এককে থাকায় সরাসরি অনুপাত নিয়ে $2\\pi$ দিয়ে গুণ করলেই উত্তর আসে।',
            steps: [`$\\delta = 2\\pi \\times \\frac{${c.dx}}{${c.lam}} = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po130-const-vs-dest-cond',
      label: 'গঠনমূলক বনাম ধ্বংসাত্মক ব্যতিচারের শর্ত',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'গঠনমূলক ব্যতিচারের (উজ্জ্বল ডোরা) জন্য দশা পার্থক্য কত হতে হবে?',
            ans: '$2n\\pi$',
            w: ['$(2n+1)\\pi$', '$n\\pi$', '$(2n-1)\\frac{\\pi}{2}$'],
            why: 'গঠনমূলক ব্যতিচারে সমদশা ($0, 2\\pi, 4\\pi\\dots = 2n\\pi$) প্রয়োজন।',
          },
          {
            q: 'ধ্বংসাত্মক ব্যতিচারের (অন্ধকার ডোরা) জন্য পথ পার্থক্য ($n = 0,1,2\\dots$) কত?',
            ans: '$(2n+1)\\frac{\\lambda}{2}$',
            w: ['$n\\lambda$', '$(2n)\\frac{\\lambda}{2}$', '$(n+1)\\lambda$'],
            why: 'অন্ধকার ডোরার জন্য পথ পার্থক্য $\\frac{\\lambda}{2}$-এর বিজোড় গুণিতক হতে হয়।',
          },
          {
            q: 'দ্বি-চিড় ব্যতিচারে উজ্জ্বল ঝালরের কৌণিক শর্ত কোনটি?',
            ans: '$a\\sin\\theta = n\\lambda$',
            w: ['$a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$', '$a\\sin\\theta = n\\frac{\\lambda}{2}$', '$a\\sin\\theta = (2n+1)\\lambda$'],
            why: 'দ্বি-চিড় ব্যতিচারে পথ পার্থক্য $a\\sin\\theta = n\\lambda$ হলে উজ্জ্বল ডোরা গঠিত হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po130-p3',
          typeId: 130,
          formulaIndex: 1,
          formulaLabel: 'ব্যতিচারের শর্ত',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'উজ্জ্বল: $n\\lambda \\leftrightarrow 2n\\pi$; অন্ধকার: $(2n\\pm 1)\\frac{\\lambda}{2} \\leftrightarrow (2n\\pm 1)\\pi$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po130-intensity-ratio',
      label: 'প্রাবল্য অনুপাত $I_1:I_2 \\to I_{\\max}:I_{\\min}$',
      generate: (stage, rng = Math.random) => {
        const pair = pickOne(
          [
            { a1: 3, a2: 2 },
            { a1: 4, a2: 1 },
            { a1: 4, a2: 3 },
            { a1: 5, a2: 3 },
            { a1: 2, a2: 1 },
          ],
          rng
        );
        const i1 = pair.a1 * pair.a1;
        const i2 = pair.a2 * pair.a2;
        const num = (pair.a1 + pair.a2) * (pair.a1 + pair.a2);
        const den = (pair.a1 - pair.a2) * (pair.a1 - pair.a2);
        const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
        const g = gcd(num, den);
        const rNum = num / g;
        const rDen = den / g;
        return buildSmartMcq({
          signature: 'po130-p4',
          typeId: 130,
          formulaIndex: 2,
          formulaLabel: 'চরম ও অবম প্রাবল্যের অনুপাত',
          prompt: `দুটি সুসংগত আলোক উৎসের প্রাবল্যের অনুপাত $${i1}:${i2}$ হলে ব্যতিচারে চরম ও অবম বিন্দুর প্রাবল্যের অনুপাত $I_{\\max}:I_{\\min}$ কত?`,
          correct: `$${rNum}:${rDen}$`,
          distractors: [
            `$${pair.a1 + pair.a2}:${pair.a1 - pair.a2}$`,
            `$${i1 + i2}:${i1 - i2}$`,
            `$${pair.a1}:${pair.a2}$`,
          ],
          explanation: {
            formulaUsed: '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$',
            whyThisValue: 'প্রথমে বর্গমূল করে বিস্তার অনুপাত বের করে তারপর যোগ ও বিয়োগের বর্গ অনুপাত নিতে হয়।',
            steps: [
              `$A_1:A_2 = \\sqrt{${i1}}:\\sqrt{${i2}} = ${pair.a1}:${pair.a2}$।`,
              `$I_{\\max}:I_{\\min} = (${pair.a1}+${pair.a2})^2 : (${pair.a1}-${pair.a2})^2 = ${num}:${den} = ${rNum}:${rDen}$।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po130-thin-film',
      label: 'পাতলা ফিল্মে প্রতিফলিত আলোর সর্বনিম্ন পুরুত্ব',
      generate: (stage, rng = Math.random) => {
        const lam = pickOne([400, 480, 520, 600], rng);
        const tMin = lam / 4;
        return buildSmartMcq({
          signature: 'po130-p5',
          typeId: 130,
          formulaIndex: 2,
          formulaLabel: 'পাতলা ফিল্ম ($t_{\\min} = \\lambda/4$)',
          prompt: `একটি পাতলা ফিল্মের ভেতর আলোর তরঙ্গদৈর্ঘ্য $${lam}\\text{ nm}$। উলম্ব আপতনে প্রতিফলিত আলো সবচেয়ে বেশি উজ্জ্বল হতে ফিল্মটির সর্বনিম্ন পুরুত্ব কত হতে হবে?`,
          correct: `$${tMin}\\text{ nm}$`,
          distractors: [`$${lam / 2}\\text{ nm}$`, `$${lam / 8}\\text{ nm}$`, `$${(3 * lam) / 4}\\text{ nm}$`],
          explanation: {
            formulaUsed: '$2t = \\left(n+\\frac{1}{2}\\right)\\lambda \\xrightarrow{n=0} t_{\\min} = \\frac{\\lambda}{4}$',
            whyThisValue: 'প্রতিফলনে $\\frac{\\lambda}{2}$ দশা-পাল্টানোর কারণে সর্বনিম্ন উজ্জ্বল পুরুত্ব $t_{\\min} = \\frac{\\lambda}{4}$।',
            steps: [`$t_{\\min} = \\frac{${lam}}{4} = ${tMin}\\text{ nm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po130-coherence-check',
      label: 'সুসংগত উৎস ও শক্তির সংরক্ষণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'দুটি সাধারণ বৈদ্যুতিক বাতি পাশাপাশি রাখলে স্থায়ী ব্যতিচার সজ্জা দেখা যায় না কেন?',
            ans: 'তাদের মধ্যে ধ্রুব (স্থির) দশা পার্থক্য বজায় থাকে না',
            w: ['তাদের প্রাবল্য সমান হয় না', 'তারা অনুদৈর্ঘ্য তরঙ্গ নিঃসরণ করে', 'ব্যতিচারে শক্তি ধ্বংস হয়ে যায়'],
            why: 'স্থায়ী ব্যতিচারের জন্য উৎস দুটি সুসংগত (ধ্রুব দশা পার্থক্য) হওয়া আবশ্যক।',
          },
          {
            q: 'আলোর ব্যতিচারে শক্তির সংরক্ষণশীলতা নীতির কী ঘটে?',
            ans: 'শক্তি সংরক্ষিত থাকে—শুধু অন্ধকার থেকে উজ্জ্বল বিন্দুতে পুনর্বণ্টিত হয়',
            w: ['অন্ধকার বিন্দুতে শক্তি ধ্বংস হয়', 'উজ্জ্বল বিন্দুতে নতুন শক্তি সৃষ্টি হয়', 'মোট শক্তি অর্ধেক হয়ে যায়'],
            why: 'ব্যতিচার হলো তরঙ্গের উপরিপাতনে শক্তির পুনর্বণ্টন; মোট শক্তি সর্বদা সংরক্ষিত থাকে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po130-p6',
          typeId: 130,
          formulaIndex: 1,
          formulaLabel: 'সুসংগততা ও শক্তি সংরক্ষণ',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'সুসংগত উৎস = ধ্রুব দশা পার্থক্য ও সমকম্পাঙ্ক',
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
  // TYPE 131: ইয়ং-এর দ্বি-চিড় পরীক্ষা — ডোরা ব্যবধান, প্রস্থ ও স্কেলিং (6 patterns)
  // =========================================================================
  131: [
    {
      id: 'po131-calc-dx',
      label: 'ডোরা ব্যবধান নির্ণয় ($\\Delta x = \\frac{\\lambda D}{a}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 0.4, D: 1, lamA: 5000, ans: '1.25\\text{ mm}', w: ['0.625\\text{ mm}', '2.5\\text{ mm}', '1.25\\text{ cm}'] },
          { a: 0.5, D: 1, lamA: 6000, ans: '1.2\\text{ mm}', w: ['0.6\\text{ mm}', '2.4\\text{ mm}', '3.0\\text{ mm}'] },
          { a: 0.2, D: 1, lamA: 5000, ans: '2.5\\text{ mm}', w: ['1.25\\text{ mm}', '5.0\\text{ mm}', '0.5\\text{ mm}'] },
          { a: 0.4, D: 2, lamA: 6000, ans: '3.0\\text{ mm}', w: ['1.5\\text{ mm}', '6.0\\text{ mm}', '0.75\\text{ mm}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po131-p1',
          typeId: 131,
          formulaIndex: 0,
          formulaLabel: 'ডোরা ব্যবধান ($\\Delta x = \\frac{\\lambda D}{a}$)',
          prompt: `ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড়দ্বয়ের দূরত্ব $${c.a}\\text{ mm}$, পর্দার দূরত্ব $${c.D}\\text{ m}$ এবং আলোর তরঙ্গদৈর্ঘ্য $${c.lamA}\\text{ Å}$ হলে পরপর দুটি উজ্জ্বল ডোরার ব্যবধান কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\Delta x = \\frac{\\lambda D}{a}$',
            whyThisValue: 'পরপর দুটি উজ্জ্বল ডোরার দূরত্ব (ব্যবধান) বের করতে হরে শুধু $a$ বসবে ($2a$ নয়!)।',
            steps: [`$\\Delta x = \\frac{${c.lamA}\\times 10^{-10}\\times ${c.D}}{${c.a}\\times 10^{-3}} = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po131-single-width-vs-sep',
      label: 'একক ডোরার প্রস্থ ($\\frac{\\lambda D}{2a}$) বনাম ব্যবধান ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { a: 0.2, D: 1, beta: 0.5, ans: '2\\times 10^{-7}\\text{ m}', w: ['1\\times 10^{-7}\\text{ m}', '4\\times 10^{-7}\\text{ m}', '5\\times 10^{-7}\\text{ m}'] },
          { a: 0.4, D: 1, beta: 0.5, ans: '4\\times 10^{-7}\\text{ m}', w: ['2\\times 10^{-7}\\text{ m}', '8\\times 10^{-7}\\text{ m}', '1\\times 10^{-7}\\text{ m}'] },
          { a: 0.3, D: 1, beta: 1.0, ans: '6\\times 10^{-7}\\text{ m}', w: ['3\\times 10^{-7}\\text{ m}', '1.2\\times 10^{-6}\\text{ m}', '1.5\\times 10^{-7}\\text{ m}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po131-p2',
          typeId: 131,
          formulaIndex: 0,
          formulaLabel: 'একক ডোরা প্রস্থ থেকে $\\lambda$ ($\\beta = \\frac{\\lambda D}{2a}$)',
          prompt: `ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় থেকে $${c.D}\\text{ m}$ দূরে **একটি উজ্জ্বল ডোরার প্রস্থ** $${c.beta}\\text{ mm}$ এবং চিড়দ্বয়ের দূরত্ব $${c.a}\\text{ mm}$ হলে আলোর তরঙ্গদৈর্ঘ্য কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: 'একক ডোরার প্রস্থ $\\beta = \\frac{\\lambda D}{2a} \\Rightarrow \\lambda = \\frac{2a\\beta}{D}$',
            whyThisValue: 'প্রশ্নে "একটি উজ্জ্বল ডোরার প্রস্থ" বলায় $\\frac{\\lambda D}{2a}$ সূত্র বসাতে হবে!',
            steps: [`$\\lambda = \\frac{2\\times ${c.a}\\times 10^{-3}\\times ${c.beta}\\times 10^{-3}}{${c.D}} = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po131-scaling-tricks',
      label: '$a, D, f$ পরিবর্তনে ডোরা ব্যবধান স্কেলিং',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড়দ্বয়ের দূরত্ব অর্ধেক এবং পর্দার দূরত্ব দ্বিগুণ করলে ডোরার প্রস্থ কত গুণ হবে?',
            ans: '$4$ গুণ',
            w: ['$2$ গুণ', 'অর্ধেক', 'অপরিবর্তিত'],
            steps: '$\\frac{\\beta\'}{\\beta} = \\frac{2D / (a/2)}{D/a} = 4$ গুণ।',
          },
          {
            q: 'ইয়ং-এর দ্বি-চিড় পরীক্ষায় অন্যান্য অবস্থা স্থির রেখে আলোর কম্পাঙ্ক দ্বিগুণ করলে ডোরার প্রস্থ কী হবে?',
            ans: 'অর্ধেক হয়ে যাবে',
            w: ['দ্বিগুণ হয়ে যাবে', 'চারগুণ হয়ে যাবে', 'অপরিবর্তিত থাকবে'],
            steps: '$f \\to 2f \\Rightarrow \\lambda \\to \\frac{\\lambda}{2} \\Rightarrow \\beta \\to \\frac{\\beta}{2}$।',
          },
          {
            q: 'ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় ব্যবধান $a$ ও পর্দার দূরত্ব $D$ উভয়ই দ্বিগুণ করলে ডোরার প্রস্থ কী হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            w: ['দ্বিগুণ হবে', 'চারগুণ হবে', 'অর্ধেক হবে'],
            steps: '$\\frac{\\beta\'}{\\beta} = \\frac{2D / 2a}{D/a} = 1$ (অপরিবর্তিত)।',
          },
          {
            q: 'ইয়ং-এর পরীক্ষায় চিড়দ্বয়ের দূরত্ব দ্বিগুণ করে প্রতি একক দৈর্ঘ্যে ডোরার সংখ্যা স্থির রাখতে $D$-কে কী করতে হবে?',
            ans: '$2D$ করতে হবে',
            w: ['$D/2$ করতে হবে', '$4D$ করতে হবে', '$\\sqrt{2}D$ করতে হবে'],
            steps: '$N = \\frac{a}{\\lambda D}$ স্থির রাখতে $a$ দ্বিগুণ করলে $D$-কেও $2D$ করতে হয়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po131-p3',
          typeId: 131,
          formulaIndex: 1,
          formulaLabel: 'ডোরা প্রস্থ স্কেলিং',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: '$\\Delta x \\propto \\frac{\\lambda D}{a} = \\frac{cD}{fa}$',
            whyThisValue: 'অনুপাতের অঙ্কে সরাসরি $\\frac{\\lambda D}{a}$ অনুপাত বসালেই ২ সেকেন্ডে উত্তর আসে।',
            steps: [c.steps],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po131-nth-bright',
      label: '$n$-তম উজ্জ্বল ডোরার দূরত্ব ($x_n = n\\frac{\\lambda D}{a}$)',
      generate: (stage, rng = Math.random) => {
        const n = pickOne([4, 8, 10, 12], rng);
        const lam = pickOne([3000, 4000, 5000], rng);
        // a = 0.4 mm, D = 1 m -> dx = lam(A)*1e-10 / 4e-4 = (lam/4000) mm
        const xMm = ((n * lam) / 4000).toFixed(1).replace(/\.0$/, '');
        const xHalf = ((n * lam) / 8000).toFixed(1).replace(/\.0$/, '');
        const xDouble = ((n * lam) / 2000).toFixed(1).replace(/\.0$/, '');
        const xOther = (((n + 2) * lam) / 4000).toFixed(1).replace(/\.0$/, '');
        return buildSmartMcq({
          signature: 'po131-p4',
          typeId: 131,
          formulaIndex: 0,
          formulaLabel: '$n$-তম উজ্জ্বল ডোরার অবস্থান',
          prompt: `ইয়ং-এর পরীক্ষায় $a = 0.4\\text{ mm}$, $D = 1\\text{ m}$ এবং $\\lambda = ${lam}\\text{ Å}$ হলে কেন্দ্রীয় উজ্জ্বল ডোরা থেকে $${n}$-তম উজ্জ্বল ডোরার দূরত্ব কত?`,
          correct: `$${xMm}\\text{ mm}$`,
          distractors: [`$${xHalf}\\text{ mm}$`, `$${xDouble}\\text{ mm}$`, `$${xOther}\\text{ mm}$`],
          explanation: {
            formulaUsed: '$x_n = \\frac{n\\lambda D}{a}$',
            whyThisValue: '$n$-তম উজ্জ্বল ডোরার দূরত্ব একক ডোরা ব্যবধানের $n$ গুণ।',
            steps: [`$x_{${n}} = \\frac{${n}\\times ${lam}\\times 10^{-10}\\times 1}{0.4\\times 10^{-3}} = ${xMm}\\text{ mm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po131-find-slit-fast',
      label: 'দ্রুত কাটাকাটি: চিড়ের দূরত্ব $a = \\frac{\\lambda D}{\\Delta x}$',
      generate: (stage, rng = Math.random) => {
        const coef = pickOne(['5.25', '6.25', '4.80'], rng);
        const dVal = pickOne([0.6, 0.8, 0.9, 1.2], rng);
        const aMm = Math.round(dVal * 10);
        return buildSmartMcq({
          signature: 'po131-p5',
          typeId: 131,
          formulaIndex: 0,
          formulaLabel: 'চিড়ের ব্যবধান ($a = \\lambda D / \\Delta x$)',
          prompt: `ইয়ং-এর দ্বি-চিড় পরীক্ষায় ডোরা ব্যবধান $${coef}\\times 10^{-5}\\text{ m}$, পর্দার দূরত্ব $${dVal}\\text{ m}$ এবং $\\lambda = ${coef}\\times 10^{-7}\\text{ m}$ হলে চিড়দ্বয়ের দূরত্ব কত?`,
          correct: `$${aMm}\\text{ mm}$`,
          distractors: [`$${aMm}\\text{ cm}$`, `$${aMm / 2}\\text{ mm}$`, `$${aMm * 2}\\text{ mm}$`],
          explanation: {
            formulaUsed: '$a = \\frac{\\lambda D}{\\Delta x}$',
            whyThisValue: `লব ও হরের $${coef}$ কেটে গিয়ে $a = ${dVal}\\times 10^{-2}\\text{ m} = ${aMm}\\text{ mm}$ হয়।`,
            steps: [`$a = \\frac{${coef}\\times 10^{-7}\\times ${dVal}}{${coef}\\times 10^{-5}} = ${aMm}\\times 10^{-3}\\text{ m} = ${aMm}\\text{ mm}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po131-color-liquid',
      label: 'রঙ পরিবর্তন ও তরলে নিমজ্জন ($\\Delta x\' = \\Delta x / \\mu$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ইয়ং-এর দ্বি-চিড় পরীক্ষায় সম্পূর্ণ ব্যবস্থা পানিতে ($\\mu = 1.33$) নিমজ্জিত করলে ডোরার ব্যবধান কী হবে?',
            ans: 'কমে যাবে (ডোরাগুলো কাছাকাছি আসবে)',
            w: ['বেড়ে যাবে (ডোরাগুলো ছড়িয়ে যাবে)', 'অপরিবর্তিত থাকবে', 'ব্যতিচার সম্পূর্ণ বিলুপ্ত হবে'],
            why: 'পানিতে $\\lambda\' = \\lambda/\\mu$ কমে যায়, তাই $\\Delta x\' = \\Delta x/\\mu$ কমে ডোরাগুলো কাছাকাছি আসে।',
          },
          {
            q: 'একই সেটআপে লাল, সবুজ ও নীল লেজার আলাদাভাবে ব্যবহার করলে কোন রঙের জন্য ডোরা ব্যবধান সবচেয়ে বড় হবে?',
            ans: 'লাল আলো',
            w: ['সবুজ আলো', 'নীল আলো', 'সব রঙের জন্য সমান'],
            why: '$\\Delta x \\propto \\lambda$ এবং $\\lambda_{\\text{লাল}}$ সর্বাধিক, তাই লাল আলোয় ডোরা ব্যবধান সবচেয়ে বড়।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po131-p6',
          typeId: 131,
          formulaIndex: 2,
          formulaLabel: 'রঙ ও মাধ্যমের প্রভাব',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: '$\\Delta x \\propto \\lambda$ এবং তরলে $\\Delta x\' = \\frac{\\Delta x}{\\mu}$',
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
  // TYPE 132: একক চিড় অপবর্তন, অপবর্তন গ্রেটিং ও ব্যতিচার বনাম অপবর্তন (6 patterns)
  // =========================================================================
  132: [
    {
      id: 'po132-single-slit-cond-reversal',
      label: 'একক চিড় বনাম ব্যতিচার (শর্ত উল্টে যাওয়া!)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'একক চিড় অপবর্তনে গৌণ চরম (উজ্জ্বল) ডোরার শর্ত কোনটি?',
            ans: '$a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$',
            w: ['$a\\sin\\theta = n\\lambda$', '$a\\sin\\theta = (2n)\\frac{\\lambda}{2}$', '$a\\sin\\theta = n\\frac{\\lambda}{4}$'],
            why: 'একক চিড়ে ব্যতিচারের ঠিক উল্টো শর্ত: $n\\lambda$ হলো অবম (অন্ধকার) এবং $(2n+1)\\frac{\\lambda}{2}$ হলো গৌণ চরম (উজ্জ্বল)!',
          },
          {
            q: 'একক চিড় অপবর্তনে অবম (অন্ধকার) বিন্দুর শর্ত কোনটি?',
            ans: '$a\\sin\\theta = n\\lambda$',
            w: ['$a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$', '$a\\sin\\theta = (2n-1)\\frac{\\lambda}{2}$', '$a\\sin\\theta = \\frac{\\lambda}{2}$'],
            why: 'একক চিড় অপবর্তনে পথ পার্থক্য $n\\lambda$ হলে চিড়ের দুই অর্ধেক পরস্পরকে বাতিল করে অন্ধকার (অবম) সৃষ্টি করে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po132-p1',
          typeId: 132,
          formulaIndex: 0,
          formulaLabel: 'একক চিড় অপবর্তন শর্ত',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'একক চিড়: অবম $a\\sin\\theta = n\\lambda$, চরম $a\\sin\\theta = (2n+1)\\frac{\\lambda}{2}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po132-both-sides-angular',
      label: 'উভয় পাশে ১ম অবম / ১ম চরমের কৌণিক দূরত্ব ($2\\theta$)',
      generate: (stage, rng = Math.random) => {
        const mode = pickOne(['min', 'max'] as const, rng);
        if (mode === 'min') {
          const val = pickOne(
            [
              { aCm: '3\\times 10^{-4}', lamA: '6000', ratio: '0.2' },
              { aCm: '2\\times 10^{-4}', lamA: '6000', ratio: '0.3' },
              { aCm: '1.2\\times 10^{-4}', lamA: '6000', ratio: '0.5' },
            ],
            rng
          );
          return buildSmartMcq({
            signature: 'po132-p2',
            typeId: 132,
            formulaIndex: 0,
            formulaLabel: 'উভয় পাশে ১ম অবমের কৌণিক ব্যবধান',
            prompt: `একটি একক চিড়ের প্রস্থ $${val.aCm}\\text{ cm}$ এবং আলোর তরঙ্গদৈর্ঘ্য $${val.lamA}\\text{ Å}$ হলে কেন্দ্রীয় চরমের **উভয় পাশে** ১ম ক্রম অবমগুলোর মধ্যবর্তী কৌণিক দূরত্ব কত?`,
            correct: `$2\\sin^{-1}(${val.ratio})$`,
            distractors: [
              `$\\sin^{-1}(${val.ratio})$`,
              `$2\\sin^{-1}(${(Number(val.ratio) / 2).toFixed(2).replace(/0$/, '')})$`,
              `$\\sin^{-1}(${(Number(val.ratio) * 2).toFixed(1)})$`,
            ],
            explanation: {
              formulaUsed: '$2\\theta = 2\\sin^{-1}\\left(\\frac{\\lambda}{a}\\right)$',
              whyThisValue: 'এক পাশে $\\theta = \\sin^{-1}(\\lambda/a)$, তাই কেন্দ্রীয় চরমের উভয় পাশে মোট কৌণিক দূরত্ব $2\\theta$।',
              steps: [`$\\sin\\theta = \\frac{\\lambda}{a} = ${val.ratio} \\Rightarrow 2\\theta = 2\\sin^{-1}(${val.ratio})$।`],
            },
            rng,
            stage,
          });
        }
        return buildSmartMcq({
          signature: 'po132-p2',
          typeId: 132,
          formulaIndex: 0,
          formulaLabel: 'উভয় পাশে ১ম চরমের কৌণিক ব্যবধান',
          prompt: '$a$ প্রস্থের একক চিড়ে $\\lambda$ তরঙ্গদৈর্ঘ্যের আলো পড়লে কেন্দ্রীয় চরমের **উভয় পাশে** ১ম ক্রমের গৌণ চরমগুলোর মধ্যবর্তী কৌণিক ব্যবধান কত?',
          correct: '$2\\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$',
          distractors: [
            '$\\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$',
            '$2\\sin^{-1}\\left(\\frac{\\lambda}{2a}\\right)$',
            '$2\\sin^{-1}\\left(\\frac{\\lambda}{a}\\right)$',
          ],
          explanation: {
            formulaUsed: '১ম গৌণ চরম ($n=1$): $a\\sin\\theta = \\frac{3\\lambda}{2} \\Rightarrow 2\\theta = 2\\sin^{-1}\\left(\\frac{3\\lambda}{2a}\\right)$',
            whyThisValue: '১ম গৌণ চরমে $n=1$ বসিয়ে $\\frac{3\\lambda}{2a}$ এবং উভয় পাশের জন্য $2$ গুণ করতে হয়।',
            steps: ['সতর্কতা: $n=0$ হলো কেন্দ্রীয় চরম, তাই ১ম গৌণ চরমে $2n+1 = 3$!'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po132-grating-angle',
      label: 'গ্রেটিং অপবর্তন কোণ ($\\sin\\theta = nN\\lambda$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { nCm: 5000, n: 1, lamNm: 1000, deg: '30^\\circ', w: ['45^\\circ', '60^\\circ', '15^\\circ'] },
          { nCm: 2500, n: 2, lamNm: 1000, deg: '30^\\circ', w: ['60^\\circ', '45^\\circ', '20^\\circ'] },
          { nCm: 3000, n: 3, lamNm: 555.6, deg: '30^\\circ', w: ['20^\\circ', '40^\\circ', '60^\\circ'] },
          { nCm: 5000, n: 2, lamNm: 500, deg: '30^\\circ', w: ['60^\\circ', '45^\\circ', '90^\\circ'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po132-p3',
          typeId: 132,
          formulaIndex: 1,
          formulaLabel: 'গ্রেটিং অপবর্তন কোণ',
          prompt: `একটি সমতল অপবর্তন গ্রেটিং-এ প্রতি সেন্টিমিটারে $${c.nCm}$টি রেখা আছে। $${c.lamNm}\\text{ nm}$ তরঙ্গদৈর্ঘ্যের আলো লম্বভাবে পড়লে $${c.n}$-তম ক্রমের অপবর্তন কোণ কত?`,
          correct: `$${c.deg}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\sin\\theta = nN\\lambda$ (যেখানে $N = \\text{প্রতি cm রেখা}\\times 100$)',
            whyThisValue: 'প্রতি সেন্টিমিটারকে $100$ দিয়ে গুণ করে প্রতি মিটারে নিলে $\\sin\\theta = 0.50 \\Rightarrow \\theta = 30^\\circ$ আসে।',
            steps: [`$N = ${c.nCm}\\times 100\\text{ m}^{-1} \\Rightarrow \\sin\\theta = ${c.n}\\times N\\times ${c.lamNm}\\times 10^{-9} \\approx 0.5 \\Rightarrow \\theta = 30^\\circ$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po132-grating-N',
      label: 'গ্রেটিং-এ প্রতি মিটারে রেখা ($N = \\frac{\\sin\\theta}{n\\lambda}$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { lamNm: 500, n: 1, ans: '1.0\\times 10^6\\text{ m}^{-1}', w: ['5.0\\times 10^5\\text{ m}^{-1}', '2.0\\times 10^6\\text{ m}^{-1}', '8.33\\times 10^5\\text{ m}^{-1}'] },
          { lamNm: 600, n: 1, ans: '8.33\\times 10^5\\text{ m}^{-1}', w: ['6.25\\times 10^5\\text{ m}^{-1}', '1.2\\times 10^6\\text{ m}^{-1}', '4.17\\times 10^5\\text{ m}^{-1}'] },
          { lamNm: 800, n: 1, ans: '6.25\\times 10^5\\text{ m}^{-1}', w: ['8.33\\times 10^5\\text{ m}^{-1}', '1.25\\times 10^6\\text{ m}^{-1}', '5.0\\times 10^5\\text{ m}^{-1}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po132-p4',
          typeId: 132,
          formulaIndex: 1,
          formulaLabel: 'গ্রেটিং-এ রেখার সংখ্যা ($N$)',
          prompt: `একটি সমতল গ্রেটিং-এ $${c.lamNm}\\text{ nm}$ তরঙ্গদৈর্ঘ্যের আলো ১ম ক্রমে $30^\\circ$ কোণে অপবর্তিত হলে গ্রেটিং-এর প্রতি মিটারে রেখার সংখ্যা কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$N = \\frac{\\sin\\theta}{n\\lambda}$',
            whyThisValue: '$\\sin 30^\\circ = 0.5$-কে $\\lambda$ দিয়ে ভাগ করলেই প্রতি মিটারে রেখার সংখ্যা পাওয়া যায়।',
            steps: [`$N = \\frac{0.5}{1\\times ${c.lamNm}\\times 10^{-9}} = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po132-grating-vs-prism-color',
      label: 'গ্রেটিং বনাম প্রিজম রঙের বিচ্যুতি',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'সমান্তরাল সাদা আলো অপবর্তন গ্রেটিং-এর উপর লম্বভাবে পড়লে কোন রঙটি সবচেয়ে বেশি বেঁকে যায়?',
            ans: 'লাল',
            w: ['বেগুনি', 'সবুজ', 'হলুদ'],
            why: 'গ্রেটিং-এ $\\sin\\theta \\propto \\lambda$ হওয়ায় সর্বাধিক তরঙ্গদৈর্ঘ্যের **লাল** আলো সবচেয়ে বেশি বাঁকে (প্রিজমের ঠিক উল্টো!)।',
          },
          {
            q: 'একক চিড় অপবর্তনে লাল আলোর বদলে নীল আলো ব্যবহার করলে অপবর্তন প্যাটার্নের কী পরিবর্তন হয়?',
            ans: 'সংকুচিত হবে',
            w: ['প্রসারিত হবে', 'অপরিবর্তিত থাকবে', 'উল্টে যাবে'],
            why: 'নীল আলোর $\\lambda$ কম হওয়ায় $\\sin\\theta \\propto \\lambda$ কমে প্যাটার্ন সংকুচিত হয়।',
          },
          {
            q: 'অপবর্তন গ্রেটিং ও সম্পূর্ণ ব্যবস্থা পানিতে ($\\mu = 1.33$) ডুবালে পর্দার ডোরাগুলোর কী হয়?',
            ans: 'কাছাকাছি আসে',
            w: ['ছড়িয়ে যায়', 'অপরিবর্তিত থাকে', 'অদৃশ্য হয়ে যায়'],
            why: 'পানিতে $\\lambda\' = \\lambda/\\mu$ কমে যায়, ফলে অপবর্তন কোণ কমে ডোরা কাছাকাছি আসে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po132-p5',
          typeId: 132,
          formulaIndex: 1,
          formulaLabel: 'গ্রেটিং-এ রঙ ও মাধ্যম',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: '$\\sin\\theta \\propto \\lambda \\propto \\frac{1}{\\mu}$',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po132-fresnel-fraunhofer-crystal',
      label: 'ফ্রেনেল, ফ্রনহফার ও X-ray কেলাস গঠন',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'ফ্রনহফার শ্রেণির অপবর্তনে রশ্মিসমূহ ও তরঙ্গমুখ যথাক্রমে কেমন হয়?',
            ans: 'সমান্তরাল ও সমতল',
            w: ['অপসারী ও গোলীয়', 'অভিসারী ও গোলীয়', 'সমান্তরাল ও বেলনাকার'],
            why: 'ফ্রনহফার অপবর্তনে উৎস ও পর্দা অসীম দূরত্বে থাকে, তাই রশ্মি সমান্তরাল ও তরঙ্গমুখ সমতল।',
          },
          {
            q: 'কেলাসের (Crystal) অভ্যন্তরীণ গঠন নির্ণয়ে এক্স-রের কোন ধর্ম ব্যবহৃত হয়?',
            ans: 'অপবর্তন (Diffraction)',
            w: ['সমবর্তন (Polarization)', 'প্রতিফলন', 'প্রতিসরণ'],
            why: 'এক্স-রে অপবর্তন (ব্র্যাগের সূত্র) দিয়ে কেলাসের পারমাণবিক স্তরের গঠন নির্ণয় করা হয়।',
          },
          {
            q: 'আলোর অপবর্তন মূলত কোন ভৌত প্রক্রিয়ার ফলে ঘটে?',
            ans: 'একই তরঙ্গমুখের গৌণ তরঙ্গসমূহের ব্যতিচার',
            w: ['মাধ্যমের প্রতিসরাঙ্কের পরিবর্তন', 'আলোর অনুপ্রস্থ সমবর্তন', 'প্রতিফলনের সূত্র'],
            why: 'একই তরঙ্গমুখের অসংখ্য গৌণ উৎসের ব্যতিচারই অপবর্তন নকশা তৈরি করে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po132-p6',
          typeId: 132,
          formulaIndex: 2,
          formulaLabel: 'অপবর্তনের শ্রেণিবিভাগ ও প্রয়োগ',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'ফ্রেনেল = সসীম | ফ্রনহফার = অসীম (সমতল) | কেলাস = অপবর্তন',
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
  // TYPE 133: সমবর্তন (Polarization), ব্রুস্টার কোণ ও ম্যালাসের সূত্র (6 patterns)
  // =========================================================================
  133: [
    {
      id: 'po133-transverse-test',
      label: 'সমবর্তন: অনুপ্রস্থ বনাম অনুদৈর্ঘ্য তরঙ্গ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোন তরঙ্গটিকে সমবর্তিত (Polarize) করা সম্ভব নয়?',
            ans: 'শব্দ তরঙ্গ',
            w: ['আলোক তরঙ্গ', 'এক্স-রশ্মি', 'বেতার তরঙ্গ'],
            why: 'শব্দ তরঙ্গ অনুদৈর্ঘ্য হওয়ায় এর সমবর্তন অসম্ভব; বাকিগুলো অনুপ্রস্থ।',
          },
          {
            q: 'কোন ঘটনাটি কেবল অনুপ্রস্থ তরঙ্গেই ঘটে, অনুদৈর্ঘ্য তরঙ্গে ঘটে না?',
            ans: 'সমবর্তন',
            w: ['ব্যতিচার', 'অপবর্তন', 'প্রতিসরণ'],
            why: 'প্রতিফলন, প্রতিসরণ, ব্যতিচার ও অপবর্তন উভয় তরঙ্গে ঘটলেও সমবর্তন কেবল অনুপ্রস্থ তরঙ্গের ধর্ম।',
          },
          {
            q: 'নিচের কোন আলোকীয় ঘটনাটি মাধ্যমের পরিবর্তনে প্রভাবিত হয় না?',
            ans: 'সমবর্তন',
            w: ['প্রতিসরণ', 'ব্যতিচার', 'অপবর্তন'],
            why: 'মাধ্যম বদলালে বেগ ও $\\lambda$ বদলায়, কিন্তু সমবর্তন কম্পনের তল-সংক্রান্ত ধর্ম হওয়ায় প্রভাবিত হয় না।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po133-p1',
          typeId: 133,
          formulaIndex: 0,
          formulaLabel: 'সমবর্তনের মৌলিক ধর্ম',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'সমবর্তন $\\iff$ অনুপ্রস্থ তরঙ্গ (শব্দে অসম্ভব!)',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po133-brewster-mu-to-angle',
      label: 'ব্রুস্টারের সূত্র ($\\mu = \\tan\\theta_p$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { mu: '\\sqrt{3}', ans: '60^\\circ', w: ['30^\\circ', '45^\\circ', '56.3^\\circ'] },
          { mu: '1', ans: '45^\\circ', w: ['30^\\circ', '60^\\circ', '90^\\circ'] },
          { mu: '\\frac{1}{\\sqrt{3}}', ans: '30^\\circ', w: ['60^\\circ', '45^\\circ', '75^\\circ'] },
          { mu: '1.5', ans: '56.3^\\circ', w: ['45^\\circ', '60^\\circ', '33.7^\\circ'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po133-p2',
          typeId: 133,
          formulaIndex: 1,
          formulaLabel: 'ব্রুস্টার কোণ ($\\theta_p = \\tan^{-1}\\mu$)',
          prompt: `কোনো স্বচ্ছ মাধ্যমের প্রতিসরাঙ্ক $\\mu = ${c.mu}$ হলে ঐ মাধ্যমের সমবর্তন কোণ (ব্রুস্টার কোণ) কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\mu = \\tan\\theta_p \\Rightarrow \\theta_p = \\tan^{-1}(\\mu)$',
            whyThisValue: `ব্রুস্টারের সূত্র অনুযায়ী $\\tan\\theta_p = ${c.mu} \\Rightarrow \\theta_p = ${c.ans}$।`,
            steps: [`$\\theta_p = \\tan^{-1}(${c.mu}) = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po133-brewster-refraction-angle',
      label: 'ব্রুস্টার কোণে প্রতিসরণ কোণ ($\\theta_p + r = 90^\\circ$)',
      generate: (stage, rng = Math.random) => {
        const tp = pickOne([53, 56, 60, 65], rng);
        const r = 90 - tp;
        return buildSmartMcq({
          signature: 'po133-p3',
          typeId: 133,
          formulaIndex: 1,
          formulaLabel: 'ব্রুস্টার শর্ত ($\\theta_p + r = 90^\\circ$)',
          prompt: `একটি কাঁচ ফলকের সমবর্তন কোণ $${tp}^\\circ$ হলে ঐ আপতন কোণে প্রতিসরণ কোণ $r$ কত হবে?`,
          correct: `$${r}^\\circ$`,
          distractors: [`$${tp}^\\circ$`, `$${90 - r / 2}^\\circ$`, `$90^\\circ$`],
          explanation: {
            formulaUsed: '$\\theta_p + r = 90^\\circ \\Rightarrow r = 90^\\circ - \\theta_p$',
            whyThisValue: 'ব্রুস্টার কোণে প্রতিফলিত ও প্রতিসৃত রশ্মি পরস্পর $90^\\circ$ কোণে থাকে, তাই $\\theta_p + r = 90^\\circ$।',
            steps: [`$r = 90^\\circ - ${tp}^\\circ = ${r}^\\circ$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po133-malus-law',
      label: 'ম্যালাসের সূত্র ($I = I_0\\cos^2\\theta$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { deg: '90^\\circ', ans: '0', w: ['I_0', '\\frac{I_0}{2}', '\\frac{I_0}{4}'] },
          { deg: '60^\\circ', ans: '\\frac{I_0}{4}', w: ['\\frac{I_0}{2}', '\\frac{3I_0}{4}', '0'] },
          { deg: '45^\\circ', ans: '\\frac{I_0}{2}', w: ['\\frac{I_0}{4}', '\\frac{I_0}{\\sqrt{2}}', '\\frac{3I_0}{4}'] },
          { deg: '30^\\circ', ans: '\\frac{3I_0}{4}', w: ['\\frac{I_0}{4}', '\\frac{\\sqrt{3}I_0}{2}', '\\frac{I_0}{2}'] },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po133-p4',
          typeId: 133,
          formulaIndex: 2,
          formulaLabel: 'ম্যালাসের সূত্র ($I = I_0\\cos^2\\theta$)',
          prompt: `$I_0$ প্রাবল্যের সমবর্তিত আলো একটি বিশ্লেষকের (টুরমালিন কেলাস) আলোক অক্ষের সাথে $${c.deg}$ কোণে আপতিত হলে নির্গত আলোর প্রাবল্য কত হবে?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$I = I_0\\cos^2\\theta$',
            whyThisValue: 'ম্যালাসের সূত্রে $\\cos\\theta$-এর বর্গ করতে হয় ($\\cos\\theta$ নয়!)।',
            steps: [`$I = I_0\\cos^2(${c.deg}) = ${c.ans}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po133-double-refraction',
      label: 'দ্বৈত প্রতিসারক কেলাস (O-ray ও E-ray)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'নিচের কোন কেলাসটি দ্বৈত প্রতিসারক (Double Refracting) কেলাস?',
            ans: 'কোয়ার্টজ ও ক্যালসাইট',
            w: ['সোডিয়াম ও পটাশিয়াম', 'লোহা ও তামা', 'সোনা ও রূপা'],
            why: 'কোয়ার্টজ, ক্যালসাইট ও টুরমালিন দ্বৈত প্রতিসারক কেলাস—এগুলো আলোকে O-ray ও E-ray দুটি রশ্মিতে ভাগ করে।',
          },
          {
            q: 'দ্বৈত প্রতিসারক কেলাস (যেমন ক্যালসাইট) দিয়ে আলো গেলে যে দুটি প্রতিসৃত রশ্মি তৈরি হয় তাদের কী বলে?',
            ans: 'সাধারণ রশ্মি (O-ray) ও অসাধারণ রশ্মি (E-ray)',
            w: ['অ্যালফা ও বিটা রশ্মি', 'গামা ও এক্স রশ্মি', 'অভিসারী ও অপসারী রশ্মি'],
            why: 'দ্বৈত প্রতিসরণে তৈরি দুটি সমবর্তিত রশ্মিকে Ordinary ray (O-ray) ও Extraordinary ray (E-ray) বলে।',
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po133-p5',
          typeId: 133,
          formulaIndex: 2,
          formulaLabel: 'দ্বৈত প্রতিসরণ',
          prompt: c.q,
          correct: c.ans,
          distractors: [...c.w],
          explanation: {
            formulaUsed: 'দ্বৈত প্রতিসারক কেলাস: কোয়ার্টজ, ক্যালসাইট, টুরমালিন $\\to$ O-ray ও E-ray',
            whyThisValue: c.why,
            steps: [c.why],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'po133-snell-brewster',
      label: 'স্নেলের সূত্র + ব্রুস্টার কোণ সংযুক্ত অঙ্ক',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            iDeg: '60^\\circ',
            rDeg: '30^\\circ',
            muTxt: '\\sqrt{3}',
            ans: '60^\\circ',
            w: ['30^\\circ', '45^\\circ', '75^\\circ'],
          },
          {
            iDeg: '45^\\circ',
            rDeg: '30^\\circ',
            muTxt: '\\sqrt{2}',
            ans: '\\tan^{-1}(\\sqrt{2})',
            w: ['45^\\circ', '30^\\circ', '\\tan^{-1}(2)'],
          },
        ] as const;
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: 'po133-p6',
          typeId: 133,
          formulaIndex: 1,
          formulaLabel: 'স্নেল + ব্রুস্টার ২-ধাপ',
          prompt: `কোনো স্বচ্ছ মাধ্যমের পৃষ্ঠে আলো $${c.iDeg}$ কোণে আপতিত হয়ে $${c.rDeg}$ কোণে প্রতিসৃত হলে ঐ মাধ্যমের সমবর্তন কোণ কত?`,
          correct: `$${c.ans}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\mu = \\frac{\\sin i}{\\sin r}$ এবং $\\theta_p = \\tan^{-1}(\\mu)$',
            whyThisValue: 'প্রথমে স্নেলের সূত্র দিয়ে প্রতিসরাঙ্ক $\\mu$ বের করে, তারপর $\\tan\\theta_p = \\mu$ বসাতে হয়।',
            steps: [
              `$\\mu = \\frac{\\sin ${c.iDeg}}{\\sin ${c.rDeg}} = ${c.muTxt}$।`,
              `$\\theta_p = \\tan^{-1}(${c.muTxt}) = ${c.ans}$।`,
            ],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
