import type { SmartPatternDef } from '../types';
import { buildSmartMcq, pickOne } from './helpers';

/**
 * 3-Stage Smart Practice Parametric Patterns — Semiconductor & Electronics (Types 95–100)
 * 6 Types × 6 distinct calculator-free patterns = 36 Smart Practice patterns.
 */
export const CH210_SEMICONDUCTOR_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 95: ব্যান্ড তত্ত্ব, তাপমাত্রা প্রভাব ও p/n-টাইপ অর্ধপরিবাহী
  // =========================================================================
  95: [
    {
      id: 'sc95-p1',
      label: 'ডোপ্যান্ট থেকে $p$/$n$-টাইপ শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const dopants = [
          { sym: '$\\text{Ga}$ (গ্যালিয়াম)', kind: '$p$-টাইপ', val: 'ত্রিযোজী', wrong: ['$n$-টাইপ', 'অন্তরক', 'সুপরিবাহী'] },
          { sym: '$\\text{B}$ (বোরন)', kind: '$p$-টাইপ', val: 'ত্রিযোজী', wrong: ['$n$-টাইপ', 'অন্তরক', 'অতিপরিবাহী'] },
          { sym: '$\\text{In}$ (ইন্ডিয়াম)', kind: '$p$-টাইপ', val: 'ত্রিযোজী', wrong: ['$n$-টাইপ', 'সহজাত অর্ধপরিবাহী', 'অন্তরক'] },
          { sym: '$\\text{As}$ (আর্সেনিক)', kind: '$n$-টাইপ', val: 'পঞ্চযোজী', wrong: ['$p$-টাইপ', 'অন্তরক', 'অতিপরিবাহী'] },
          { sym: '$\\text{P}$ (ফসফরাস)', kind: '$n$-টাইপ', val: 'পঞ্চযোজী', wrong: ['$p$-টাইপ', 'সহজাত অর্ধপরিবাহী', 'অন্তরক'] },
          { sym: '$\\text{Sb}$ (অ্যান্টিমনি)', kind: '$n$-টাইপ', val: 'পঞ্চযোজী', wrong: ['$p$-টাইপ', 'অন্তরক', 'সুপরিবাহী'] },
        ];
        const d = pickOne(dopants, rng);
        return buildSmartMcq({
          signature: `sc95-p1-${d.sym}`,
          typeId: 95,
          formulaIndex: 2,
          formulaLabel: 'ডোপিং নিয়ম',
          prompt: `বিশুদ্ধ সিলিকন বা জার্মেনিয়ামের সাথে অপদ্রব্য হিসেবে ${d.sym} মেশালে কোন ধরনের অর্ধপরিবাহী তৈরি হবে?`,
          correct: d.kind,
          distractors: d.wrong,
          explanation: {
            formulaUsed: 'ত্রিযোজী ($\\text{B, Al, Ga, In}$) $\\to p$-টাইপ; পঞ্চযোজী ($\\text{P, As, Sb, Bi}$) $\\to n$-টাইপ',
            whyThisValue: `${d.sym} একটি ${d.val} মৌল, তাই এটি ${d.kind} তৈরি করে।`,
            steps: [`${d.val} অপদ্রব্য মেশালে ${d.kind} বহির্জাত অর্ধপরিবাহী গঠিত হয়।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc95-p2',
      label: 'ব্যান্ড শক্তি ব্যবধান ($E_g$) মান',
      generate: (stage, rng = Math.random) => {
        const items = [
          { mat: 'জার্মেনিয়াম ($\\text{Ge}$)', eg: '$0.7\\text{ eV}$', w: ['$1.1\\text{ eV}$', '$0.3\\text{ eV}$', '$7\\text{ eV}$'] },
          { mat: 'সিলিকন ($\\text{Si}$)', eg: '$1.1\\text{ eV}$', w: ['$0.7\\text{ eV}$', '$0.3\\text{ eV}$', '$6\\text{ eV}$'] },
          { mat: 'পরিবাহী ধাতু ($\\text{Cu}$)', eg: '$0\\text{ eV}$', w: ['$0.7\\text{ eV}$', '$1.1\\text{ eV}$', '$7\\text{ eV}$'] },
          { mat: 'অন্তরক হীরক (Diamond)', eg: 'প্রায় $7\\text{ eV}$', w: ['$0\\text{ eV}$', '$0.7\\text{ eV}$', '$1.1\\text{ eV}$'] },
        ];
        const it = pickOne(items, rng);
        return buildSmartMcq({
          signature: `sc95-p2-${it.mat}`,
          typeId: 95,
          formulaIndex: 0,
          formulaLabel: 'নিষিদ্ধ শক্তি ব্যবধান',
          prompt: `${it.mat}-এর ক্ষেত্রে যোজন ব্যান্ড ও পরিবহন ব্যান্ডের মধ্যে নিষিদ্ধ শক্তি ব্যবধান কত?`,
          correct: it.eg,
          distractors: it.w,
          explanation: {
            formulaUsed: 'পরিবাহী $0\\text{ eV}$, $\\text{Ge}=0.7\\text{ eV}$, $\\text{Si}=1.1\\text{ eV}$, হীরক $\\approx 7\\text{ eV}$',
            whyThisValue: `${it.mat}-এর ব্যান্ড গ্যাপ মান ${it.eg}।`,
            steps: ['পরিবাহীতে ব্যান্ড দুটি উপরিপাতিত থাকে, অর্ধপরিবাহীতে $\\approx 1\\text{ eV}$, অন্তরকে $>6\\text{ eV}$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc95-p3',
      label: 'তাপমাত্রায় ধাতু বনাম অর্ধপরিবাহী',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: 'তাপমাত্রা $300\\text{ K}$ থেকে $360\\text{ K}$ বাড়ালে বিশুদ্ধ সিলিকনের রোধ ও পরিবাহিতা কী হবে?',
            a: 'রোধ কমবে ও পরিবাহিতা বাড়বে',
            w: ['রোধ বাড়বে ও পরিবাহিতা কমবে', 'উভয়ই অপরিবর্তিত থাকবে', 'উভয়ই শূন্য হয়ে যাবে'],
          },
          {
            q: 'তামা ($\\text{Cu}$) ও জার্মেনিয়াম ($\\text{Ge}$)-এর দুটি তারকে ঠান্ডা করলে রোধের কী পরিবর্তন হবে?',
            a: 'তামার কমবে ও জার্মেনিয়ামের বাড়বে',
            w: ['তামার বাড়বে ও জার্মেনিয়ামের কমবে', 'উভয়ের রোধ কমবে', 'উভয়ের রোধ বাড়বে'],
          },
          {
            q: 'কত তাপমাত্রায় একটি বিশুদ্ধ অর্ধপরিবাহী সম্পূর্ণ অন্তরক হিসেবে আচরণ করে?',
            a: '$0\\text{ K}$ ($-273^\\circ\\text{C}$)',
            w: ['$0^\\circ\\text{C}$ ($273\\text{ K}$)', '$100\\text{ K}$', '$300\\text{ K}$'],
          },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc95-p3-${c.a}`,
          typeId: 95,
          formulaIndex: 1,
          formulaLabel: 'তাপমাত্রা প্রভাব',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'অর্ধপরিবাহী: $T\\uparrow \\Rightarrow R\\downarrow, \\sigma\\uparrow$; ধাতু: $T\\uparrow \\Rightarrow R\\uparrow$',
            whyThisValue: 'তাপমাত্রার পরিবর্তনে ধাতু ও অর্ধপরিবাহীর রোধ পরস্পর বিপরীতভাবে বদলায়।',
            steps: ['অর্ধপরিবাহীতে $0\\text{ K}$-এ পরিবহন ব্যান্ড খালি থাকে বলে তা অন্তরক হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc95-p4',
      label: 'গরিষ্ঠ বাহক বনাম সামগ্রিক চার্জ ফাঁদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'একটি $p$-টাইপ অর্ধপরিবাহীর সামগ্রিক বৈদ্যুতিক চার্জ কী রূপ?', a: 'নিরপেক্ষ', w: ['ধনাত্মক', 'ঋণাত্মক', 'তাপমাত্রা অনুযায়ী ধনাত্মক'] },
          { q: 'একটি $n$-টাইপ অর্ধপরিবাহীর মোট ইলেকট্রন সংখ্যা প্রোটন সংখ্যার তুলনায় কেমন?', a: 'সমান (তড়িৎ-নিরপেক্ষ)', w: ['অনেক বেশি', 'অনেক কম', 'শূন্য'] },
          { q: '$n$-টাইপ ও $p$-টাইপ অর্ধপরিবাহীর গরিষ্ঠ আধান বাহক যথাক্রমে কী?', a: 'ইলেকট্রন ও হোল', w: ['হোল ও ইলেকট্রন', 'উভয়ই ইলেকট্রন', 'উভয়ই হোল'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc95-p4-${c.a}`,
          typeId: 95,
          formulaIndex: 2,
          formulaLabel: 'চার্জ ও গরিষ্ঠ বাহক',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$p, n$ উভয়ই নিরপেক্ষ; গরিষ্ঠ: $p \\to$ হোল, $n \\to e^-$',
            whyThisValue: 'নিরপেক্ষ পরমাণুতে নিরপেক্ষ অপদ্রব্য যোগ করায় সামগ্রিক চার্জ সর্বদা শূন্য (নিরপেক্ষ)।',
            steps: ['গরিষ্ঠ বাহক ভিন্ন হলেও মোট চার্জ $p$-টাইপ ও $n$-টাইপ উভয়ক্ষেত্রেই নিরপেক্ষ।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc95-p5',
      label: 'সহজাত বনাম বহির্জাত ও অপধাতু',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'অপদ্রব্যবিহীন বিশুদ্ধ সিলিকন বা জার্মেনিয়ামকে কী বলে?', a: 'সহজাত (Intrinsic) অর্ধপরিবাহী', w: ['বহির্জাত অর্ধপরিবাহী', 'অন্তরক', 'সুপারকন্ডাক্টর'] },
          { q: 'পরিবাহিতা বাড়াতে বিশুদ্ধ অর্ধপরিবাহীতে অপদ্রব্য মেশানোর প্রক্রিয়াকে কী বলে?', a: 'ডোপিং (Doping)', w: ['রেক্টিফিকেশন', 'পোলারায়ন', 'মডুলেশন'] },
          { q: 'ব্যান্ড তত্ত্ব মূলত কোন অবস্থার পদার্থের জন্য প্রযোজ্য?', a: 'কঠিন পদার্থ', w: ['তরল পদার্থ', 'গ্যাসীয় পদার্থ', 'প্লাজমা অবস্থা'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc95-p5-${c.a}`,
          typeId: 95,
          formulaIndex: 0,
          formulaLabel: 'মৌলিক সংজ্ঞা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'বিশুদ্ধ = সহজাত; ডোপিং-এর পর = বহির্জাত; ব্যান্ড তত্ত্ব = কঠিন',
            whyThisValue: `সঠিক পদার্থবিজ্ঞান সংজ্ঞা অনুযায়ী উত্তর "${c.a}"।`,
            steps: ['কেলাসিত কঠিন পদার্থেই পরমাণুর শক্তিস্তর মিলে ব্যান্ড গঠন করে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc95-p6',
      label: 'তাপমাত্রা বৃদ্ধিতে হোল ও ইলেকট্রন',
      generate: (stage, rng = Math.random) => {
        const t1 = pickOne([280, 290, 300], rng);
        const t2 = t1 + pickOne([40, 50, 60], rng);
        return buildSmartMcq({
          signature: `sc95-p6-${t1}-${t2}`,
          typeId: 95,
          formulaIndex: 1,
          formulaLabel: 'ইলেকট্রন-হোল জোড়া',
          prompt: `একটি বিশুদ্ধ অর্ধপরিবাহীর তাপমাত্রা $${t1}\\text{ K}$ থেকে $${t2}\\text{ K}$ পর্যন্ত বৃদ্ধি করলে কী ঘটবে?`,
          correct: 'মুক্ত ইলেকট্রন ও হোল উভয়ের সংখ্যাই বাড়বে',
          distractors: [
            'শুধু মুক্ত ইলেকট্রন বাড়বে, হোল কমবে',
            'মুক্ত ইলেকট্রন কমবে ও রোধ বাড়বে',
            'মুক্ত ইলেকট্রন ও হোল উভয়ই স্থির থাকবে',
          ],
          explanation: {
            formulaUsed: '$T\\uparrow \\Rightarrow$ সমযোজী বন্ধন ভেঙে $(e^- + \\text{হোল})$ জোড়া সৃষ্টি',
            whyThisValue: 'প্রতিটি ইলেকট্রন পরিবহন ব্যান্ডে গেলে যোজন ব্যান্ডে একটি হোল তৈরি হয়, তাই দুটোই বাড়ে।',
            steps: [`$${t1}\\text{ K} \\to ${t2}\\text{ K}$ হলে অধিক ইলেকট্রন-হোল জোড়া সৃষ্টি হয়।`],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 96: p-n জাংশন ডায়োড, বায়াসিং, রেক্টিফায়ার ও গতীয় রোধ
  // =========================================================================
  96: [
    {
      id: 'sc96-p1',
      label: 'গতীয় রোধ ($r_d = \\Delta V / \\Delta I$)',
      generate: (stage, rng = Math.random) => {
        const dV = pickOne([0.2, 0.4, 0.5, 0.6], rng);
        const rAns = pickOne([10, 20, 25, 40, 50], rng);
        const dI_mA = Math.round((dV / rAns) * 1000);
        return buildSmartMcq({
          signature: `sc96-p1-${dV}-${rAns}`,
          typeId: 96,
          formulaIndex: 2,
          formulaLabel: 'গতীয় রোধ',
          prompt: `একটি $p$-$n$ জাংশনের বিভব পার্থক্য $${dV}\\text{ V}$ পরিবর্তন করলে তড়িৎ প্রবাহ $${dI_mA}\\text{ mA}$ পরিবর্তিত হয়। জাংশনের গতীয় রোধ কত?`,
          correct: `$${rAns}\\ \\Omega$`,
          distractors: [`$${rAns * 2}\\ \\Omega$`, `$${Math.max(1, rAns / 2)}\\ \\Omega$`, `$${rAns * 10}\\ \\Omega$`],
          explanation: {
            formulaUsed: '$r_d = \\frac{\\Delta V}{\\Delta I}$',
            whyThisValue: `$\\frac{${dV}}{${dI_mA}\\times 10^{-3}} = \\frac{${Math.round(dV * 1000)}}{${dI_mA}} = ${rAns}\\ \\Omega$।`,
            steps: [`$r_d = \\frac{${Math.round(dV * 1000)}\\text{ mV}}{${dI_mA}\\text{ mA}} = ${rAns}\\ \\Omega$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc96-p2',
      label: 'গতীয় রোধ থেকে তড়িৎ পরিবর্তন ($\\Delta I$)',
      generate: (stage, rng = Math.random) => {
        const r = pickOne([20, 25, 40, 50], rng);
        const dI_mA = pickOne([4, 5, 8, 10], rng);
        const dV = +((r * dI_mA) / 1000).toFixed(2);
        return buildSmartMcq({
          signature: `sc96-p2-${r}-${dI_mA}`,
          typeId: 96,
          formulaIndex: 2,
          formulaLabel: 'প্রবাহ পরিবর্তন',
          prompt: `একটি $p$-$n$ জাংশনের গতীয় রোধ $${r}\\ \\Omega$। এর বিভব পার্থক্য $${dV}\\text{ V}$ পরিবর্তন করলে তড়িৎ প্রবাহের পরিবর্তন কত হবে?`,
          correct: `$${dI_mA}\\text{ mA}$`,
          distractors: [`$${dI_mA * 2}\\text{ mA}$`, `$${dI_mA + 3}\\text{ mA}$`, `$${dI_mA * 10}\\text{ mA}$`],
          explanation: {
            formulaUsed: '$\\Delta I = \\frac{\\Delta V}{r_d}$',
            whyThisValue: `$\\frac{${dV}}{${r}} = ${(dI_mA / 1000).toFixed(3)}\\text{ A} = ${dI_mA}\\text{ mA}$।`,
            steps: [`$\\Delta I = \\frac{${Math.round(dV * 1000)}\\text{ mV}}{${r}\\ \\Omega} = ${dI_mA}\\text{ mA}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc96-p3',
      label: 'সিরিজ ডায়োড সার্কিট প্রবাহ',
      generate: (stage, rng = Math.random) => {
        const vin = pickOne([7, 10, 13, 16], rng);
        const rK = pickOne([1, 1.5, 2, 3], rng);
        const vr = vin - 1; // Si (0.7) + Ge (0.3) = 1.0 V
        const iMa = +(vr / rK).toFixed(1);
        return buildSmartMcq({
          signature: `sc96-p3-${vin}-${rK}`,
          typeId: 96,
          formulaIndex: 2,
          formulaLabel: 'সিরিজ Si+Ge সার্কিট',
          prompt: `$${vin}\\text{ V}$ উৎসের সাথে একটি $\\text{Si}$ ($0.7\\text{ V}$) ও একটি $\\text{Ge}$ ($0.3\\text{ V}$) ডায়োড সম্মুখী বায়াসে এবং $${rK}\\text{ k}\\Omega$ রোধ শ্রেণিতে যুক্ত থাকলে তড়িৎ প্রবাহ কত?`,
          correct: `$${iMa}\\text{ mA}$`,
          distractors: [
            `$${+(vin / rK).toFixed(1)}\\text{ mA}$`,
            `$${+(iMa + 2).toFixed(1)}\\text{ mA}$`,
            `$${+(iMa / 2).toFixed(2)}\\text{ mA}$`,
          ],
          explanation: {
            formulaUsed: '$I = \\frac{V_{\\text{in}} - (0.7 + 0.3)}{R}$',
            whyThisValue: `ডায়োড দুটিতে মোট $1\\text{ V}$ পতন $\\Rightarrow V_R = ${vr}\\text{ V}$।`,
            steps: [`$I = \\frac{${vr}\\text{ V}}{${rK}\\text{ k}\\Omega} = ${iMa}\\text{ mA}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc96-p4',
      label: 'ব্রিজ/পূর্ণতরঙ্গ রেক্টিফায়ার কম্পাঙ্ক',
      generate: (stage, rng = Math.random) => {
        const fin = pickOne([50, 60, 100, 120], rng);
        const fout = fin * 2;
        return buildSmartMcq({
          signature: `sc96-p4-${fin}`,
          typeId: 96,
          formulaIndex: 1,
          formulaLabel: 'রেক্টিফায়ার কম্পাঙ্ক',
          prompt: `একটি ব্রিজ (পূর্ণতরঙ্গ) রেক্টিফায়ারের ইনপুট AC সংকেতের কম্পাঙ্ক $${fin}\\text{ Hz}$ হলে আউটপুট সংকেতের কম্পাঙ্ক কত হবে?`,
          correct: `$${fout}\\text{ Hz}$`,
          distractors: [`$${fin}\\text{ Hz}$`, `$${fin / 2}\\text{ Hz}$`, `$${fout * 2}\\text{ Hz}$`],
          explanation: {
            formulaUsed: '$f_{\\text{out}} = 2 f_{\\text{in}}$ (পূর্ণতরঙ্গ / ব্রিজ)',
            whyThisValue: 'পূর্ণতরঙ্গ একমুখীকরণে প্রতি AC চক্রে দুটি পালস পাওয়া যায়, তাই কম্পাঙ্ক দ্বিগুণ হয়।',
            steps: [`$f_{\\text{out}} = 2 \\times ${fin}\\text{ Hz} = ${fout}\\text{ Hz}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc96-p5',
      label: 'সম্মুখী বনাম বিমুখী বায়াস ও জেনার ডায়োড',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: '$p$-$n$ জাংশন ডায়োডকে বিমুখী বায়াসে রাখলে নিঃশেষিত স্তরের বেধ কী হয়?', a: 'বৃদ্ধি পায় ও প্রবাহ প্রায় শূন্য হয়', w: ['হ্রাস পায় ও প্রবাহ বাড়ে', 'অপরিবর্তিত থাকে', 'সম্পূর্ণ বিলুপ্ত হয়'] },
          { q: 'ভোল্টেজ রেগুলেটর হিসেবে জেনার ডায়োডকে সর্বদা কোন ঝোঁকে যুক্ত করা হয়?', a: 'বিপরীত (বিমুখী) ঝোঁকে', w: ['সম্মুখী ঝোঁকে', 'শূন্য বায়াসে', 'শুধু AC উৎসে'] },
          { q: '$p$-$n$ জাংশনে নিঃশেষিত স্তর সৃষ্টির মূল কারণ কোনটি?', a: 'আধান বাহকের ব্যাপন (Diffusion)', w: ['তাপীয় বিকিরণ', 'চৌম্বক আবেশ', 'পরমাণু বিভাজন'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc96-p5-${c.a}`,
          typeId: 96,
          formulaIndex: 0,
          formulaLabel: 'জাংশন বায়াসিং',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'সম্মুখী $\\to$ স্তর কমে; বিমুখী $\\to$ স্তর বাড়ে; জেনার = বিমুখী ঝোঁক',
            whyThisValue: `জাংশন পদার্থবিজ্ঞান অনুযায়ী সঠিক উত্তর "${c.a}"।`,
            steps: ['ব্যাপনের ফলে বিভব প্রাচীর ($0.3\\text{ V}$ Ge / $0.7\\text{ V}$ Si) গড়ে ওঠে।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc96-p6',
      label: 'রেক্টিফায়ার ডায়োড সংখ্যা ও কাজ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'পরিবর্তী প্রবাহের পূর্ণতরঙ্গ একমুখীকরণের জন্য সর্বনিম্ন কয়টি ডায়োড প্রয়োজন?', a: '$2$টি (সেন্টার-ট্যাপ)', w: ['$1$টি', '$3$টি', '$4$টি'] },
          { q: 'ব্রিজ রেক্টিফায়ার বর্তনীতে মোট কয়টি ডায়োড ব্যবহার করা হয়?', a: '$4$টি', w: ['$1$টি', '$2$টি', '$3$টি'] },
          { q: 'অর্ধপরিবাহী ডায়োড মূলত কোন রূপান্তরটি ঘটায়?', a: 'AC থেকে DC (একমুখীকরণ)', w: ['DC থেকে AC', 'কম্পাঙ্ক হ্রাস', 'বিভব বিবর্ধন'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc96-p6-${c.a}`,
          typeId: 96,
          formulaIndex: 1,
          formulaLabel: 'রেক্টিফায়ার গঠন',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'অর্ধতরঙ্গ: $1$; পূর্ণতরঙ্গ (সর্বনিম্ন): $2$; ব্রিজ: $4$ ডায়োড',
            whyThisValue: `ডায়োড রেক্টিফায়ারের মৌলিক নিয়ম অনুযায়ী সঠিক উত্তর ${c.a}।`,
            steps: ['সেন্টার-ট্যাপ পূর্ণতরঙ্গে ২টি এবং ব্রিজ রেক্টিফায়ারে ৪টি ডায়োড লাগে।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 97: ট্রানজিস্টরের গঠন, বায়াসিং, α-β সম্পর্ক ও অ্যামপ্লিফায়ার
  // =========================================================================
  97: [
    {
      id: 'sc97-p1',
      label: '$\\alpha$ থেকে $\\beta$ ৩-সেকেন্ড রূপান্তর',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { a: '0.95', b: '19', w: ['20', '38', '0.05'] },
          { a: '0.96', b: '24', w: ['25', '12', '48'] },
          { a: '0.98', b: '49', w: ['50', '98', '0.02'] },
          { a: '0.99', b: '99', w: ['100', '49', '9.9'] },
        ];
        const p = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: `sc97-p1-${p.a}`,
          typeId: 97,
          formulaIndex: 0,
          formulaLabel: '$\\alpha \\to \\beta$',
          prompt: `একটি ট্রানজিস্টরের কারেন্ট বিবর্ধন গুণাঙ্ক $\\alpha = ${p.a}$ হলে প্রবাহ লাভ $\\beta$-এর মান কত?`,
          correct: `$${p.b}$`,
          distractors: p.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\beta = \\frac{\\alpha}{1 - \\alpha}$',
            whyThisValue: `$\\frac{${p.a}}{1 - ${p.a}} = ${p.b}$।`,
            steps: [`দশমিক তুলে সরাসরি ভাগ করলে $\\beta = ${p.b}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc97-p2',
      label: '$\\beta$ থেকে $\\alpha$ রূপান্তর',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { b: 19, a: '0.95', w: ['0.90', '1.05', '0.85'] },
          { b: 24, a: '0.96', w: ['0.92', '1.04', '0.98'] },
          { b: 49, a: '0.98', w: ['0.96', '1.02', '0.89'] },
          { b: 99, a: '0.99', w: ['0.95', '1.01', '0.90'] },
        ];
        const p = pickOne(pairs, rng);
        return buildSmartMcq({
          signature: `sc97-p2-${p.b}`,
          typeId: 97,
          formulaIndex: 0,
          formulaLabel: '$\\beta \\to \\alpha$',
          prompt: `একটি কমন এমিটার ট্রানজিস্টরের $\\beta = ${p.b}$ হলে এর $\\alpha$-এর মান কত?`,
          correct: `$${p.a}$`,
          distractors: p.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\alpha = \\frac{\\beta}{1 + \\beta}$',
            whyThisValue: `$\\frac{${p.b}}{${p.b + 1}} = ${p.a}$ (মনে রেখো $\\alpha$ সর্বদা $1$-এর কম!)।`,
            steps: [`$\\alpha = \\frac{${p.b}}{1 + ${p.b}} = ${p.a}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc97-p3',
      label: '$I_E = I_B + I_C$ একক মেলানো',
      generate: (stage, rng = Math.random) => {
        const ie = pickOne([1.2, 1.5, 2.0, 2.5], rng);
        const ic = +(ie - pickOne([0.3, 0.4, 0.5], rng)).toFixed(2);
        const ib = +(ie - ic).toFixed(2);
        return buildSmartMcq({
          signature: `sc97-p3-${ie}-${ic}`,
          typeId: 97,
          formulaIndex: 0,
          formulaLabel: 'বেস প্রবাহ',
          prompt: `একটি ট্রানজিস্টরের এমিটার প্রবাহ $${ie}\\text{ mA}$ এবং কালেক্টর প্রবাহ $${(ic * 10).toFixed(1)}\\times 10^{-4}\\text{ A}$ হলে বেস প্রবাহ কত?`,
          correct: `$${ib}\\text{ mA}$`,
          distractors: [
            `$${+(ie + ic).toFixed(2)}\\text{ mA}$`,
            `$${+(ib * 10).toFixed(1)}\\text{ mA}$`,
            `$${+(ib / 2).toFixed(2)}\\text{ mA}$`,
          ],
          explanation: {
            formulaUsed: '$I_B = I_E - I_C$',
            whyThisValue: `$${(ic * 10).toFixed(1)}\\times 10^{-4}\\text{ A} = ${ic}\\text{ mA}$; বিয়োগফল $${ib}\\text{ mA}$।`,
            steps: [`$I_B = ${ie}\\text{ mA} - ${ic}\\text{ mA} = ${ib}\\text{ mA}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc97-p4',
      label: '$I_C$ ও $I_B$ ($\\mu\\text{A}$) থেকে $\\beta$',
      generate: (stage, rng = Math.random) => {
        const ibUa = pickOne([50, 100, 200], rng);
        const beta = pickOne([40, 50, 60, 80], rng);
        const icMa = +((beta * ibUa) / 1000).toFixed(1);
        return buildSmartMcq({
          signature: `sc97-p4-${ibUa}-${beta}`,
          typeId: 97,
          formulaIndex: 0,
          formulaLabel: 'প্রবাহ লাভ $\\beta$',
          prompt: `একটি ট্রানজিস্টরের কালেক্টর প্রবাহ $${icMa}\\text{ mA}$ এবং বেস প্রবাহ $${ibUa}\\ \\mu\\text{A}$ হলে প্রবাহ লাভ $\\beta$ কত?`,
          correct: `$${beta}$`,
          distractors: [`$${beta / 2}$`, `$${beta * 2}$`, `$${beta / 10}$`],
          explanation: {
            formulaUsed: '$\\beta = \\frac{I_C}{I_B}$ ($1\\text{ mA} = 1000\\ \\mu\\text{A}$)',
            whyThisValue: `$${icMa}\\text{ mA} = ${Math.round(icMa * 1000)}\\ \\mu\\text{A}$; ভাগফল $${beta}$।`,
            steps: [`$\\beta = \\frac{${Math.round(icMa * 1000)}\\ \\mu\\text{A}}{${ibUa}\\ \\mu\\text{A}} = ${beta}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc97-p5',
      label: 'CE অ্যামপ্লিফায়ার ভোল্টেজ লাভ ($A_v$)',
      generate: (stage, rng = Math.random) => {
        const beta = pickOne([40, 50, 60, 80], rng);
        const rin = pickOne([100, 200, 250], rng);
        const rlK = pickOne([2, 4, 5], rng);
        const av = Math.round((beta * rlK * 1000) / rin);
        return buildSmartMcq({
          signature: `sc97-p5-${beta}-${rin}-${rlK}`,
          typeId: 97,
          formulaIndex: 1,
          formulaLabel: 'ভোল্টেজ লাভ $A_v$',
          prompt: `একটি CE অ্যামপ্লিফায়ারের প্রবাহ লাভ $\\beta = ${beta}$, ইনপুট রোধ $${rin}\\ \\Omega$ এবং ভার রোধ $${rlK}\\text{ k}\\Omega$ হলে ভোল্টেজ লাভ কত?`,
          correct: `$${av}$`,
          distractors: [`$${av / 2}$`, `$${av * 2}$`, `$${Math.round(av / 10)}$`],
          explanation: {
            formulaUsed: '$A_v = \\beta \\frac{R_L}{R_{\\text{in}}}$',
            whyThisValue: `$${beta} \\times \\frac{${rlK * 1000}}{${rin}} = ${av}$।`,
            steps: [`$\\frac{R_L}{R_{\\text{in}}} = ${Math.round((rlK * 1000) / rin)}$, গুণ করে $A_v = ${av}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc97-p6',
      label: 'বায়াসিং, গঠন ও BJT বনাম FET',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'সক্রিয় মোডে ট্রানজিস্টরের কোন জাংশনে বিমুখী ঝোঁক (Reverse Bias) দেওয়া হয়?', a: 'পীঠ-সংগ্রাহক (Base-Collector)', w: ['পীঠ-নিঃসারক (Base-Emitter)', 'নিঃসারক-সংগ্রাহক', 'উভয় জাংশনে'] },
          { q: 'কমন এমিটার অ্যামপ্লিফায়ারে ইনপুট ও আউটপুট সিগন্যালের দশা পার্থক্য কত?', a: '$180^\\circ$', w: ['$0^\\circ$', '$90^\\circ$', '$360^\\circ$'] },
          { q: 'ট্রানজিস্টরের কোন অঞ্চলটি সবচেয়ে পাতলা ও সবচেয়ে কম ডোপায়িত?', a: 'বেস (পীঠ)', w: ['এমিটার (নিঃসারক)', 'কালেক্টর (সংগ্রাহক)', 'এমিটার ও কালেক্টর'] },
          { q: 'FET এবং BJT যথাক্রমে কোন ধরনের নিয়ন্ত্রিত ডিভাইস?', a: 'ভোল্টেজ ও কারেন্ট নিয়ন্ত্রিত', w: ['কারেন্ট ও ভোল্টেজ নিয়ন্ত্রিত', 'উভয়ই ভোল্টেজ নিয়ন্ত্রিত', 'উভয়ই কারেন্ট নিয়ন্ত্রিত'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc97-p6-${c.a}`,
          typeId: 97,
          formulaIndex: 1,
          formulaLabel: 'ট্রানজিস্টর কনসেপ্ট',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'EB সম্মুখী, CB বিমুখী; CE দশা $180^\\circ$; FET=ভোল্টেজ, BJT=কারেন্ট',
            whyThisValue: `ট্রানজিস্টরের মৌলিক গঠন ও বায়াসিং নিয়ম অনুযায়ী সঠিক উত্তর "${c.a}"।`,
            steps: ['এমিটার সর্বোচ্চ ডোপড, বেস সর্বনিম্ন ডোপড/পাতলা, কালেক্টর আকৃতিতে সবচেয়ে বড়।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 98: সংখ্যা পদ্ধতি রূপান্তর ও বাইনারি গাণিতিক অপারেশন
  // =========================================================================
  98: [
    {
      id: 'sc98-p1',
      label: 'বাইনারি $\\to$ ডেসিমেল (৮-৪-২-১ হ্যাক)',
      generate: (stage, rng = Math.random) => {
        const val = pickOne([21, 27, 37, 43, 45, 53, 59], rng);
        const bin = val.toString(2);
        return buildSmartMcq({
          signature: `sc98-p1-${val}`,
          typeId: 98,
          formulaIndex: 0,
          formulaLabel: 'বাইনারি $\\to$ ডেসিমেল',
          prompt: `বাইনারি সংখ্যা $(${bin})_2$-এর সমতুল্য দশমিক (ডেসিমেল) মান কত?`,
          correct: `$${val}$`,
          distractors: [`$${val + 2}$`, `$${val - 2}$`, `$${val + 4}$`],
          explanation: {
            formulaUsed: 'ওয়েট: $32, 16, 8, 4, 2, 1$',
            whyThisValue: `যেসব বিটে $1$ আছে তাদের ওয়েট যোগ করলে $${val}$ পাওয়া যায়।`,
            steps: [`$(${bin})_2 = (${val})_{10}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc98-p2',
      label: 'ডেসিমেল $\\to$ বাইনারি',
      generate: (stage, rng = Math.random) => {
        const val = pickOne([69, 75, 85, 99, 105, 123], rng);
        const bin = val.toString(2);
        const w1 = (val + 2).toString(2);
        const w2 = (val - 2).toString(2);
        const w3 = (val ^ 8).toString(2);
        return buildSmartMcq({
          signature: `sc98-p2-${val}`,
          typeId: 98,
          formulaIndex: 0,
          formulaLabel: 'ডেসিমেল $\\to$ বাইনারি',
          prompt: `দশমিক সংখ্যা $(${val})_{10}$-কে দ্বিমিক (বাইনারি) পদ্ধতিতে প্রকাশ করলে কোনটি হবে?`,
          correct: `$(${bin})_2$`,
          distractors: [`$(${w1})_2$`, `$(${w2})_2$`, `$(${w3})_2$`],
          explanation: {
            formulaUsed: '$64, 32, 16, 8, 4, 2, 1$ ওয়েট বিভাজন',
            whyThisValue: `ওয়েটগুলোর যোগফল $${val}$ মেলালে বাইনারি রূপ হয় $(${bin})_2$।`,
            steps: [`$(${val})_{10} = (${bin})_2$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc98-p3',
      label: 'বাইনারি ভগ্নাংশ $\\to$ অক্টাল (৩-বিট)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { b: '10110.11', oct: '26.6', w: ['26.3', '54.6', '26.4'] },
          { b: '11001.1', oct: '31.4', w: ['31.1', '31.2', '61.4'] },
          { b: '10011.01', oct: '23.2', w: ['23.1', '23.4', '43.2'] },
          { b: '111010.11', oct: '72.6', w: ['72.3', '35.6', '72.4'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc98-p3-${c.b}`,
          typeId: 98,
          formulaIndex: 1,
          formulaLabel: 'বাইনারি $\\to$ অক্টাল',
          prompt: `বাইনারি সংখ্যা $(${c.b})_2$-এর সমতুল্য অক্টাল সংখ্যা কোনটি?`,
          correct: `$(${c.oct})_8$`,
          distractors: c.w.map((x) => `$(${x})_8$`),
          explanation: {
            formulaUsed: '৩-বিট গ্রুপিং: পূর্ণাংশে বামে $0$, ভগ্নাংশে ডানে $0$',
            whyThisValue: `ভগ্নাংশের ডানে শূন্য বসিয়ে ৩-বিট গ্রুপ করলে মান হয় $(${c.oct})_8$।`,
            steps: [`৩-বিট করে রূপান্তর করলে উত্তর $(${c.oct})_8$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc98-p4',
      label: 'হেক্সাডেসিমেল $\\to$ ডেসিমেল',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { h: '1A', dec: 26, w: [24, 30, 36] },
          { h: '2F', dec: 47, w: [45, 49, 39] },
          { h: '10A', dec: 266, w: [256, 260, 276] },
          { h: '19E', dec: 414, w: [314, 404, 424] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc98-p4-${c.h}`,
          typeId: 98,
          formulaIndex: 1,
          formulaLabel: 'হেক্স $\\to$ ডেসিমেল',
          prompt: `হেক্সাডেসিমেল সংখ্যা $(\\text{${c.h}})_{16}$-এর সমতুল্য ডেসিমেল মান কত?`,
          correct: `$${c.dec}$`,
          distractors: c.w.map((x) => `$${x}$`),
          explanation: {
            formulaUsed: '$\\sum d_k \\cdot 16^k$ ($\\text{A}=10 \\dots \\text{F}=15$)',
            whyThisValue: `$16$-এর ঘাত দিয়ে গুণ করে যোগ করলে মান $${c.dec}$ হয়।`,
            steps: [`$(\\text{${c.h}})_{16} = (${c.dec})_{10}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc98-p5',
      label: 'বাইনারি যোগ ও বিয়োগ',
      generate: (stage, rng = Math.random) => {
        const a = pickOne([25, 29, 35, 43], rng);
        const b = pickOne([10, 12, 14], rng);
        const diff = a - b;
        return buildSmartMcq({
          signature: `sc98-p5-${a}-${b}`,
          typeId: 98,
          formulaIndex: 2,
          formulaLabel: 'বাইনারি বিয়োগ',
          prompt: `বাইনারি বিয়োগফল $(${a.toString(2)})_2 - (${b.toString(2)})_2$ কত হবে?`,
          correct: `$(${diff.toString(2)})_2$`,
          distractors: [
            `$(${(diff + 2).toString(2)})_2$`,
            `$(${(diff - 2).toString(2)})_2$`,
            `$(${(diff + 1).toString(2)})_2$`,
          ],
          explanation: {
            formulaUsed: 'ডেসিমেল চেক হ্যাক',
            whyThisValue: `$${a} - ${b} = ${diff} = (${diff.toString(2)})_2$।`,
            steps: [`$(${a.toString(2)})_2 = ${a}$, $(${b.toString(2)})_2 = ${b}$`, `$${a} - ${b} = ${diff} = (${diff.toString(2)})_2$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc98-p6',
      label: 'পরবর্তী সংখ্যা (অক্টাল/হেক্স) ও বিভাজ্যতা',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'অক্টাল সংখ্যা পদ্ধতিতে $(377)_8$-এর পরবর্তী সংখ্যা কোনটি?', a: '$(400)_8$', w: ['$(378)_8$', '$(380)_8$', '$(401)_8$'] },
          { q: 'হেক্সাডেসিমেল সংখ্যা পদ্ধতিতে $(99)_{16}$-এর পরবর্তী সংখ্যা কোনটি?', a: '$(9\\text{A})_{16}$', w: ['$(100)_{16}$', '$(\\text{A}0)_{16}$', '$(9\\text{F})_{16}$'] },
          { q: '$(101011)_2$ ($=43$)-এর সাথে কোন ন্যূনতম বাইনারি সংখ্যা যোগ করলে যোগফল $16$ দ্বারা বিভাজ্য হবে?', a: '$(101)_2$', w: ['$(11)_2$', '$(110)_2$', '$(100)_2$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc98-p6-${c.a}`,
          typeId: 98,
          formulaIndex: 1,
          formulaLabel: 'ভিত্তি ও বিভাজ্যতা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'অক্টালে সর্বোচ্চ $7$, হেক্সে $9\\to \\text{A}\\dots \\text{F}$; $16$-এর গুণিতক $= 16k$',
            whyThisValue: `সংখ্যা পদ্ধতির ভিত্তি নিয়ম অনুযায়ী সঠিক উত্তর ${c.a}।`,
            steps: ['অক্টালে $7+1=10_8$, হেক্সে $9+1=\\text{A}_{16}$, আর $43+5=48 \\Rightarrow 5=101_2$।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 99: লজিক গেট, সত্যক সারণি, সার্বজনীন গেট ও সমতুল্য বর্তনী
  // =========================================================================
  99: [
    {
      id: 'sc99-p1',
      label: '৭ লজিক গেটের সত্যক সারণি যাচাই',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'কোন ২-ইনপুট গেটে কেবল সব ইনপুট $0$ হলেই আউটপুট $1$ হয় এবং যেকোনো ইনপুট $1$ হলে আউটপুট $0$ হয়?', a: 'NOR গেট', w: ['NAND গেট', 'AND গেট', 'XOR গেট'] },
          { q: 'কোন ২-ইনপুট গেটে কেবল সব ইনপুট $1$ হলেই আউটপুট $0$ হয়, বাকি সবক্ষেত্রে $1$ হয়?', a: 'NAND গেট', w: ['NOR গেট', 'OR গেট', 'XNOR গেট'] },
          { q: 'কোন ২-ইনপুট গেটে ইনপুট দুটি একই হলে ($0,0$ বা $1,1$) আউটপুট $1$ হয়?', a: 'XNOR গেট', w: ['XOR গেট', 'AND গেট', 'OR গেট'] },
          { q: 'কোন ২-ইনপুট গেটে ইনপুট দুটি ভিন্ন হলেই কেবল আউটপুট $1$ হয়?', a: 'XOR গেট', w: ['XNOR গেট', 'NAND গেট', 'NOR গেট'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc99-p1-${c.a}`,
          typeId: 99,
          formulaIndex: 0,
          formulaLabel: 'সত্যক সারণি শনাক্তকরণ',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'NOR: $(0,0)\\to 1$; NAND: $(1,1)\\to 0$; XOR: ভিন্ন$\\to 1$; XNOR: একই$\\to 1$',
            whyThisValue: `সত্যক সারণি মিলিয়ে পাওয়া যায় ${c.a}।`,
            steps: [`সঠিক গেট: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc99-p2',
      label: '৩-ইনপুট XOR আউটপুট (বিজোড় $1$ হ্যাক)',
      generate: (stage, rng = Math.random) => {
        const inputs = [
          { a: 1, b: 1, c: 1, y: 1 },
          { a: 1, b: 1, c: 0, y: 0 },
          { a: 1, b: 0, c: 0, y: 1 },
          { a: 0, b: 1, c: 1, y: 0 },
        ];
        const x = pickOne(inputs, rng);
        return buildSmartMcq({
          signature: `sc99-p2-${x.a}${x.b}${x.c}`,
          typeId: 99,
          formulaIndex: 1,
          formulaLabel: '৩-ইনপুট XOR',
          prompt: `একটি ৩-ইনপুট XOR গেটে $A=${x.a}, B=${x.b}, C=${x.c}$ দিলে আউটপুট $Y = A \\oplus B \\oplus C$ কত হবে?`,
          correct: `$${x.y}$`,
          distractors: [`$${1 - x.y}$`, '$10$', '$11$'],
          explanation: {
            formulaUsed: 'XOR: বিজোড় সংখ্যক $1 \\Rightarrow 1$; জোড় সংখ্যক $1 \\Rightarrow 0$',
            whyThisValue: `মোট $${x.a + x.b + x.c}$টি $1$ আছে, তাই আউটপুট $${x.y}$।`,
            steps: [`$(${x.a} \\oplus ${x.b}) \\oplus ${x.c} = ${x.a ^ x.b} \\oplus ${x.c} = ${x.y}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc99-p3',
      label: 'সার্বজনীন গেট রূপান্তর (ডি-মর্গ্যান)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'ইনপুট $A$ ও $B$ দুটি NOT গেটের মধ্য দিয়ে একটি NOR গেটে প্রবেশ করলে সমতুল্য গেট কোনটি?', a: 'AND গেট', w: ['OR গেট', 'NAND গেট', 'XOR গেট'] },
          { q: 'ইনপুট $A$ ও $B$ দুটি NOT গেটের মধ্য দিয়ে একটি NAND গেটে প্রবেশ করলে সমতুল্য গেট কোনটি?', a: 'OR গেট', w: ['AND গেট', 'NOR গেট', 'XNOR গেট'] },
          { q: 'একটি NAND গেটের দুটি ইনপুট একসাথে শর্ট (যুক্ত) করে দিলে এটি কোন গেটের মতো কাজ করে?', a: 'NOT গেট', w: ['AND গেট', 'OR গেট', 'XOR গেট'] },
          { q: 'একটি OR গেটের আউটপুটকে ইনপুট-শর্ট করা NAND গেটে দিলে সমতুল্য গেট কোনটি?', a: 'NOR গেট', w: ['NAND গেট', 'AND গেট', 'XOR গেট'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc99-p3-${c.a}`,
          typeId: 99,
          formulaIndex: 2,
          formulaLabel: 'সমতুল্য সার্কিট',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\overline{\\overline{A}+\\overline{B}}=AB$; $\\overline{\\overline{A}\\cdot\\overline{B}}=A+B$; শর্ট NAND = NOT',
            whyThisValue: `ডি-মর্গ্যান সূত্র প্রয়োগ করলে সরাসরি ${c.a} পাওয়া যায়।`,
            steps: [`সমতুল্য গেট: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc99-p4',
      label: 'সুইচ বর্তনী $\\to$ লজিক গেট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'ব্যাটারি ও বাল্বের সাথে দুটি সুইচ সমান্তরালে (Parallel) যুক্ত থাকলে বর্তনীটি কোন গেটের সমতুল্য?', a: 'OR গেট', w: ['AND গেট', 'NOR গেট', 'NAND গেট'] },
          { q: 'ব্যাটারি ও বাল্বের সাথে দুটি সুইচ শ্রেণিতে (Series) যুক্ত থাকলে বর্তনীটি কোন গেটের সমতুল্য?', a: 'AND গেট', w: ['OR গেট', 'XOR গেট', 'NOT গেট'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc99-p4-${c.a}`,
          typeId: 99,
          formulaIndex: 0,
          formulaLabel: 'সুইচ সমতুল্যতা',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'সমান্তরাল সুইচ = OR; শ্রেণি সুইচ = AND',
            whyThisValue: 'সমান্তরালে যেকোনো ১টি সুইচে বাল্ব জ্বলে (OR), শ্রেণিতে দুটোই চালু লাগবে (AND)।',
            steps: [`সঠিক গেট: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc99-p5',
      label: 'যৌগিক গেট সমীকরণে মান বসানো',
      generate: (stage, rng = Math.random) => {
        const a = pickOne([0, 1], rng);
        const b = pickOne([0, 1], rng);
        const c = pickOne([0, 1], rng);
        const y = ((a | b) & (1 - c)) ? 1 : 0;
        return buildSmartMcq({
          signature: `sc99-p5-${a}${b}${c}`,
          typeId: 99,
          formulaIndex: 0,
          formulaLabel: 'সার্কিট আউটপুট',
          prompt: `একটি লজিক সার্কিটের আউটপুট $Y = (A + B) \\cdot \\overline{C}$। যদি $A=${a}, B=${b}, C=${c}$ হয়, তবে $Y$ কত?`,
          correct: `$${y}$`,
          distractors: [`$${1 - y}$`, '$2$', 'অসংজ্ঞায়িত'],
          explanation: {
            formulaUsed: '$Y = (A + B) \\cdot \\overline{C}$',
            whyThisValue: `$(${a} + ${b}) \\cdot \\overline{${c}} = ${a | b} \\cdot ${1 - c} = ${y}$।`,
            steps: [`$A+B = ${a | b}$ এবং $\\overline{C} = ${1 - c} \\Rightarrow Y = ${y}$।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc99-p6',
      label: 'মৌলিক ও সার্বজনীন গেট তথ্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'শুধুমাত্র NAND গেট ব্যবহার করে একটি XOR গেট তৈরি করতে ন্যূনতম কয়টি NAND গেট লাগে?', a: '$4$টি', w: ['$2$টি', '$3$টি', '$5$টি'] },
          { q: 'নিচের কোন জোড়াটিকে সার্বজনীন (Universal) লজিক গেট বলা হয়?', a: 'NAND ও NOR', w: ['AND ও OR', 'XOR ও XNOR', 'NOT ও AND'] },
          { q: 'কোন লজিক গেটে সর্বদা মাত্র ১টি ইনপুট ও ১টি আউটপুট থাকে?', a: 'NOT গেট', w: ['OR গেট', 'AND গেট', 'NOR গেট'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc99-p6-${c.a}`,
          typeId: 99,
          formulaIndex: 2,
          formulaLabel: 'গেট শ্রেণিবিভাগ',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'মৌলিক: AND, OR, NOT; সার্বজনীন: NAND, NOR; XOR = ৪টি NAND',
            whyThisValue: `ডিজিটাল লজিকের মৌলিক তথ্য অনুযায়ী সঠিক উত্তর ${c.a}।`,
            steps: ['NAND দিয়ে: NOT(1), AND(2), OR(3), XOR(4)টি গেট লাগে।'],
          },
          rng,
          stage,
        });
      },
    },
  ],

  // =========================================================================
  // TYPE 100: বুলিয়ান বীজগণিত সরলীকরণ, ডি-মর্গ্যান, এনকোডার ও IC
  // =========================================================================
  100: [
    {
      id: 'sc100-p1',
      label: 'শোষণ ও বিভাজন সূত্র সরলীকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '$A + A\\cdot B$', ans: '$A$', w: ['$B$', '$AB$', '$A+B$'] },
          { expr: '$(A + B)(A + C)$', ans: '$A + BC$', w: ['$AB + C$', '$AC + B$', '$ABC$'] },
          { expr: '$(x + y)(\\overline{x} + y)$', ans: '$y$', w: ['$x$', '$\\overline{x}$', '$xy$'] },
          { expr: '$AB + \\overline{A}B$', ans: '$B$', w: ['$A$', '$\\overline{A}$', '$A+B$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p1-${c.ans}`,
          typeId: 100,
          formulaIndex: 0,
          formulaLabel: 'বুলিয়ান সরলীকরণ',
          prompt: `বুলিয়ান বীজগণিত অনুযায়ী ${c.expr}-এর সরলীকৃত মান কোনটি?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$A+AB=A$; $(A+B)(A+C)=A+BC$; $A+\\overline{A}=1$',
            whyThisValue: `বুলিয়ান পরিচয় প্রয়োগ করে সরাসরি পাওয়া যায় ${c.ans}।`,
            steps: [`সরলীকৃত রূপ: ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc100-p2',
      label: 'ডি-মর্গ্যান সূত্র ("বার ভাঙো, চিহ্ন পাল্টাও")',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '$\\overline{A + B}$', ans: '$\\overline{A} \\cdot \\overline{B}$', w: ['$\\overline{A} + \\overline{B}$', '$A \\cdot B$', '$A + B$'] },
          { expr: '$\\overline{A \\cdot B}$', ans: '$\\overline{A} + \\overline{B}$', w: ['$\\overline{A} \\cdot \\overline{B}$', '$A + B$', '$A \\cdot B$'] },
          { expr: '$\\overline{\\overline{A} + B}$', ans: '$A \\cdot \\overline{B}$', w: ['$A + \\overline{B}$', '$\\overline{A} \\cdot B$', '$A \\cdot B$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p2-${c.ans}`,
          typeId: 100,
          formulaIndex: 1,
          formulaLabel: 'ডি-মর্গ্যান সূত্র',
          prompt: `ডি-মর্গ্যানের সূত্র অনুযায়ী ${c.expr}-এর সমতুল্য রাশি কোনটি?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$\\overline{A+B} = \\overline{A}\\cdot\\overline{B}, \\; \\overline{AB} = \\overline{A}+\\overline{B}$',
            whyThisValue: 'বার ভেঙে চিহ্ন পাল্টে ($+ \\leftrightarrow \\cdot$) এবং $\\overline{\\overline{A}}=A$ বসিয়ে পাওয়া যায়।',
            steps: [`${c.expr} = ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc100-p3',
      label: 'আইডেমপোটেন্ট নিয়ম ($A\\cdot A = A$, $A+A=A$)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { expr: '$\\overline{AB \\cdot BC}$', ans: '$\\overline{ABC}$', w: ['$AB\\cdot BC$', '$\\overline{A}BC$', '$A+B+C$'] },
          { expr: '$\\overline{AB} + \\overline{AB}$', ans: '$\\overline{AB}$', w: ['$AB$', '$\\overline{A+B}$', '$2\\overline{AB}$'] },
          { expr: '$A \\cdot (A + B)$', ans: '$A$', w: ['$A^2 + AB$', '$B$', '$A + B$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p3-${c.ans}`,
          typeId: 100,
          formulaIndex: 0,
          formulaLabel: 'আইডেমপোটেন্ট নিয়ম',
          prompt: `বুলিয়ান ফাংশন ${c.expr}-এর সরলীকৃত মান কোনটি?`,
          correct: c.ans,
          distractors: c.w,
          explanation: {
            formulaUsed: '$X \\cdot X = X$ এবং $X + X = X$',
            whyThisValue: 'বুলিয়ান বীজগণিতে একই পদ বারবার গুণ বা যোগ হলে একটিই থাকে।',
            steps: [`সরলীকরণে উত্তর: ${c.ans}।`],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc100-p4',
      label: '০-১ বুলিয়ান মান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: '$Y = \\overline{\\overline{(1+0+1)}\\cdot 1 \\cdot 0}$ হলে $Y$-এর মান কত?', a: '$1$', w: ['$0$', '$10$', '$11$'] },
          { q: '$Y = A\\overline{B} + \\overline{A}B$ রাশিতে $A = 1, B = 0$ হলে $Y$-এর মান কত?', a: '$1$', w: ['$0$', '$2$', '$-1$'] },
          { q: 'বুলিয়ান বীজগণিতে $1 + A + \\overline{B}$-এর মান সর্বদা কত?', a: '$1$', w: ['$0$', '$A$', '$\\overline{B}$'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p4-${c.q.slice(0, 18)}`,
          typeId: 100,
          formulaIndex: 0,
          formulaLabel: 'বুলিয়ান ধ্রুব মান',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: '$1 + X = 1$, $0 \\cdot X = 0$, $\\overline{0} = 1$',
            whyThisValue: 'মৌলিক বুলিয়ান ধ্রুব নিয়ম বসালে সরাসরি $1$ পাওয়া যায়।',
            steps: ['মান বসিয়ে পাই $Y = 1$।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc100-p5',
      label: 'এনকোডার বনাম ডিকোডার',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'যে ডিজিটাল বর্তনী মানুষের বোধগম্য অক্ষর/সংখ্যাকে কম্পিউটারের বাইনারি কোডে রূপান্তর করে, তাকে কী বলে?', a: 'এনকোডার (Encoder)', w: ['ডিকোডার (Decoder)', 'অ্যাডার (Adder)', 'রেজিস্টার (Register)'] },
          { q: 'যে ডিজিটাল বর্তনী বাইনারি কোডকে মানুষের বোধগম্য অক্ষর বা ডিসপ্লে সিগন্যালে রূপান্তর করে, তাকে কী বলে?', a: 'ডিকোডার (Decoder)', w: ['এনকোডার (Encoder)', 'কাউন্টার', 'ফ্লিপ-ফ্লপ'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p5-${c.a}`,
          typeId: 100,
          formulaIndex: 2,
          formulaLabel: 'এনকোডার ও ডিকোডার',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'এনকোডার: অক্ষর $\\to$ বাইনারি ($2^n\\to n$); ডিকোডার: বাইনারি $\\to$ অক্ষর ($n\\to 2^n$)',
            whyThisValue: `কাজের দিক অনুযায়ী সঠিক বর্তনী হলো ${c.a}।`,
            steps: ['কিবোর্ডে এনকোডার এবং মনিটর/ডিসপ্লেতে ডিকোডার ব্যবহৃত হয়।'],
          },
          rng,
          stage,
        });
      },
    },
    {
      id: 'sc100-p6',
      label: 'সমাকলিত বর্তনী (IC) বৈশিষ্ট্য',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { q: 'একটি সমাকলিত বর্তনীতে (IC) নিচের কোন উপাদানটি অনুপস্থিত থাকে?', a: 'ইন্ডাক্টর (Inductor)', w: ['রেজিস্টর (Resistor)', 'ডায়োড (Diode)', 'ট্রানজিস্টর (Transistor)'] },
          { q: 'ইন্টিগ্রেটেড সার্কিট (IC) ব্যবহারের প্রধান সুবিধা কোনটি?', a: 'অত্যন্ত ক্ষুদ্রাকৃতি ও কম বিদ্যুৎ খরচ', w: ['অত্যধিক ওজন ও বড় আকার', 'উচ্চ বিদ্যুৎ খরচ', 'বেশি দাম ও জটিল তার'] },
        ];
        const c = pickOne(cases, rng);
        return buildSmartMcq({
          signature: `sc100-p6-${c.a}`,
          typeId: 100,
          formulaIndex: 2,
          formulaLabel: 'IC বৈশিষ্ট্য',
          prompt: c.q,
          correct: c.a,
          distractors: c.w,
          explanation: {
            formulaUsed: 'IC: ইনডাক্টর নেই; আকার ছোট, ওজন কম, বিদ্যুৎ খরচ কম',
            whyThisValue: 'ইন্ডাক্টর কয়েল চিপে বানানো যায় না, আর IC-এর বিদ্যুৎ খরচ খুব কম।',
            steps: [`সঠিক উত্তর: ${c.a}।`],
          },
          rng,
          stage,
        });
      },
    },
  ],
};
