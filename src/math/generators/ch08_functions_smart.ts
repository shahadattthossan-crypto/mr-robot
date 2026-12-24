import type {
  GeneratedQuestion,
  SmartPatternDef,
  SmartStage,
} from '../types';

type Rng = () => number;

function pick<T>(arr: readonly T[], rng: Rng = Math.random): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function shuffle<T>(arr: readonly T[], rng: Rng = Math.random): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildSmartQuestion(
  typeId: number,
  patternId: string,
  patternLabel: string,
  formulaIndex: number,
  formulaLabel: string,
  stage: SmartStage,
  prompt: string,
  correct: string,
  distractors: readonly string[],
  formulaUsed: string,
  whyThisValue: string,
  steps: string[],
  rng: Rng = Math.random
): GeneratedQuestion {
  const uniqueWrong: string[] = [];
  const seen = new Set<string>([correct.trim()]);
  for (const d of distractors) {
    const t = d.trim();
    if (t && !seen.has(t)) {
      seen.add(t);
      uniqueWrong.push(d);
      if (uniqueWrong.length === 3) break;
    }
  }
  let pad = 17;
  while (uniqueWrong.length < 3) {
    const cand = `$${pad}$`;
    if (!seen.has(cand)) {
      seen.add(cand);
      uniqueWrong.push(cand);
    }
    pad += 3;
  }

  const all = shuffle([correct, ...uniqueWrong], rng);
  const correctIndex = all.indexOf(correct) as 0 | 1 | 2 | 3;

  return {
    signature: `smart-${patternId}-${stage}-${Math.floor(rng() * 1e6)}`,
    typeId,
    patternId,
    patternLabel,
    formulaIndex,
    formulaLabel,
    prompt,
    options: [all[0], all[1], all[2], all[3]],
    correctIndex,
    explanation: {
      formulaUsed,
      whyThisValue,
      steps,
    },
  };
}

/**
 * Higher Math 1st Paper — Chapter 8: ফাংশন ও ফাংশনের লেখচিত্র
 * 42 Parametric 3-Stage Smart Practice Patterns (Types 87..93 × 6 patterns).
 * ZERO Agri mentions anywhere.
 */
export const CH08_FUNCTIONS_SMART_GENERATORS: Record<number, readonly SmartPatternDef[]> = {
  // =========================================================================
  // TYPE 87: ডোমেন নির্ণয় শর্টকাট (6 patterns)
  // =========================================================================
  87: [
    {
      id: 'm08-87-p1',
      label: '√(a²-x²) বনাম 1/√(a²-x²) ডোমেন',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4, 5, 6], rng);
        const inDenom = pick([true, false], rng);
        const a2 = a * a;
        const prompt = inDenom
          ? `$f(x) = \\frac{1}{\\sqrt{${a2} - x^2}}$ ফাংশনটির ডোমেন কোনটি?`
          : `$f(x) = \\sqrt{${a2} - x^2}$ ফাংশনটির ডোমেন কোনটি?`;
        const correct = inDenom ? `$(-${a}, ${a})$` : `$[-${a}, ${a}]$`;
        const distractors = inDenom
          ? [`$[-${a}, ${a}]$`, `$[0, ${a}]$`, `$(-${a}, ${a}]$`]
          : [`$(-${a}, ${a})$`, `$[0, ${a}]$`, `$(-${a}, ${a}]$`];
        return buildSmartQuestion(
          87, 'm08-87-p1', '√(a²-x²) বনাম 1/√(a²-x²) ডোমেন', 1,
          inDenom ? 'হরে বর্গমূল ⇒ খোলা ব্যবধি' : 'লবে বর্গমূল ⇒ বদ্ধ ব্যবধি',
          stage, prompt, correct, distractors,
          inDenom ? `$${a2} - x^2 > 0 \\Rightarrow (-${a}, ${a})$` : `$${a2} - x^2 \\ge 0 \\Rightarrow [-${a}, ${a}]$`,
          inDenom
            ? 'বর্গমূল হরে থাকায় $x=\\pm a$ হলে হর $0$ হয়, তাই খোলা ব্যবধি!'
            : 'বর্গমূল লবে থাকায় $x=\\pm a$ বৈধ ($\\sqrt{0}=0$), তাই বদ্ধ ব্যবধি!',
          [inDenom ? `$${a2}-x^2 > 0 \\Rightarrow -${a} < x < ${a}$` : `$${a2}-x^2 \\ge 0 \\Rightarrow -${a} \\le x \\le ${a}$`],
          rng
        );
      },
    },
    {
      id: 'm08-87-p2',
      label: 'ডাবল রুট √(a - √(x - b)) ডোমেন',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4], rng);
        const b = pick([1, 2, 3, 5], rng);
        const upper = b + a * a;
        return buildSmartQuestion(
          87, 'm08-87-p2', 'ডাবল রুট √(a - √(x - b)) ডোমেন', 2,
          'ডাবল রুট শর্টকাট [b, b+a²]',
          stage,
          `$f(x) = \\sqrt{${a} - \\sqrt{x - ${b}}}$ ফাংশনটির ডোমেন কত?`,
          `$[${b}, ${upper}]$`,
          [`$[${b}, ${b + a}]$`, `$[${a}, ${upper}]$`, `$(${b}, ${upper})$`],
          `$\\sqrt{a - \\sqrt{x-b}} \\Rightarrow [b, b + a^2]$`,
          `ভেতরের রুট দেয় $x\\ge ${b}$ এবং বাইরের রুট বর্গ করে দেয় $x \\le ${b}+${a}^2 = ${upper}$!`,
          [`$x - ${b} \\ge 0 \\Rightarrow x \\ge ${b}$`, `$\\sqrt{x-${b}} \\le ${a} \\Rightarrow x - ${b} \\le ${a * a} \\Rightarrow x \\le ${upper}$`],
          rng
        );
      },
    },
    {
      id: 'm08-87-p3',
      label: 'ভগ্নাংশ ও হরে-রৈখিক-রুট ডোমেন',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 5, 7], rng);
        const b = pick([1, 4, 6], rng);
        const rootMode = pick([true, false], rng);
        const prompt = rootMode
          ? `$f(x) = \\frac{1}{\\sqrt{${a}x - ${b}}}$ এর ডোমেন কোনটি?`
          : `$f(x) = \\frac{x + 2}{${a}x - ${b}}$ এর ডোমেন কোনটি?`;
        const correct = rootMode
          ? `$\\left(\\frac{${b}}{${a}}, \\infty\\right)$`
          : `$\\mathbb{R} - \\left\\{\\frac{${b}}{${a}}\\right\\}$`;
        const distractors = rootMode
          ? [
              `$\\left[\\frac{${b}}{${a}}, \\infty\\right)$`,
              `$\\left(-\\infty, \\frac{${b}}{${a}}\\right)$`,
              `$\\left(\\frac{${a}}{${b}}, \\infty\\right)$`,
            ]
          : [
              `$\\mathbb{R} - \\left\\{-\\frac{${b}}{${a}}\\right\\}$`,
              `$\\mathbb{R} - \\left\\{\\frac{${a}}{${b}}\\right\\}$`,
              `$\\mathbb{R}$`,
            ];
        return buildSmartQuestion(
          87, 'm08-87-p3', 'ভগ্নাংশ ও হরে-রৈখিক-রুট ডোমেন', 0,
          rootMode ? 'হরে রুট > 0' : 'ভগ্নাংশে হর ≠ 0',
          stage, prompt, correct, distractors,
          rootMode ? `$${a}x - ${b} > 0 \\Rightarrow x > \\frac{${b}}{${a}}$` : `$${a}x - ${b} \\neq 0 \\Rightarrow x \\neq \\frac{${b}}{${a}}$`,
          rootMode ? 'হরে বর্গমূল থাকায় কঠোরভাবে ধনাত্মক ($>0$) হতে হবে!' : 'শুধু হর শূন্য হওয়ার মানটি $\\mathbb{R}$ থেকে বাদ দাও!',
          [rootMode ? `$${a}x > ${b} \\Rightarrow x \\in \\left(\\frac{${b}}{${a}}, \\infty\\right)$` : `$${a}x \\neq ${b} \\Rightarrow x \\neq \\frac{${b}}{${a}}$`],
          rng
        );
      },
    },
    {
      id: 'm08-87-p4',
      label: 'ভগ্নাংশের ভেতর রুট √((a-x)/x)',
      generate: (stage, rng = Math.random) => {
        const a = pick([1, 2, 3, 4, 5], rng);
        return buildSmartQuestion(
          87, 'm08-87-p4', 'ভগ্নাংশের ভেতর রুট √((a-x)/x)', 0,
          'ভগ্নাংশ-রুট (0, a]',
          stage,
          `$f(x) = \\sqrt{\\frac{${a} - x}{x}}$ ফাংশনটির ডোমেন কোনটি?`,
          `$(0, ${a}]$`,
          [`$[0, ${a}]$`, `$(0, ${a})$`, `$[0, ${a})$`],
          `$\\sqrt{\\frac{a-x}{x}} \\Rightarrow (0, a]$`,
          `$x=${a}$ বসালে $\\sqrt{0}=0$ (বৈধ $\\to ${a}]$), কিন্তু $x=0$ বসালে হর $0$ (বাদ $\\to (0$)!`,
          [`হর $x \\neq 0$ এবং $\\frac{${a}-x}{x} \\ge 0 \\Rightarrow 0 < x \\le ${a}$`],
          rng
        );
      },
    },
    {
      id: 'm08-87-p5',
      label: 'লগ-বর্গমূল ডোমেন',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 5, 7], rng);
        const a2 = a * a;
        const posOnly = pick([true, false], rng);
        const prompt = posOnly
          ? `$f(x) = \\log\\sqrt{x^2 - ${a2}}$ এর ডোমেন কোনটি, যেখানে $x > 0$?`
          : `$f(x) = \\log\\left(x - \\sqrt{x^2 - ${a2}}\\right)$ এর ডোমেন কোনটি?`;
        const correct = posOnly ? `$(${a}, \\infty)$` : `$[${a}, \\infty)$`;
        const distractors = posOnly
          ? [`$[${a}, \\infty)$`, `$(-${a}, ${a})$`, `$(0, ${a})$`]
          : [`$(${a}, \\infty)$`, `$[-${a}, ${a}]$`, `$(-\\infty, -${a}]$`];
        return buildSmartQuestion(
          87, 'm08-87-p5', 'লগ-বর্গমূল ডোমেন', 0,
          'লগ-বর্গমূল শর্ত',
          stage, prompt, correct, distractors,
          posOnly ? `$x^2 - ${a2} > 0,\\; x > 0 \\Rightarrow (${a}, \\infty)$` : `$x^2 - ${a2} \\ge 0,\\; x > \\sqrt{x^2-${a2}} \\Rightarrow [${a}, \\infty)$`,
          posOnly
            ? '$x=a$ বসালে $\\log 0$ অসংজ্ঞায়িত, তাই খোলা ব্যবধি $(a, \\infty)$!'
            : '$x=a$ বসালে $\\log a$ বৈধ, কিন্তু ঋণাত্মক $x$ হলে লগের ভেতর ঋণাত্মক হয়!',
          [posOnly ? `$x^2 > ${a2}$ এবং $x > 0 \\Rightarrow x > ${a}$` : `$x \\ge ${a}$ হলেই $x - \\sqrt{x^2-${a2}} > 0$ সত্য`],
          rng
        );
      },
    },
    {
      id: 'm08-87-p6',
      label: 'সংযোজিত ও সদা-ধনাত্মক হর ডোমেন',
      generate: (stage, rng = Math.random) => {
        const mode = pick(['comp', 'alwaysPos'], rng);
        if (mode === 'alwaysPos') {
          const k = pick([2, 3, 5, 7], rng);
          return buildSmartQuestion(
            87, 'm08-87-p6', 'সংযোজিত ও সদা-ধনাত্মক হর ডোমেন', 0,
            'সদা-ধনাত্মক হর ⇒ ℝ',
            stage,
            `$f(x) = \\frac{1}{\\sqrt{${k} + |x|}}$ ফাংশনটির ডোমেন কোনটি?`,
            `$(-\\infty, \\infty)$`,
            [`$(-\\infty, -${k}) \\cup (-${k}, \\infty)$`, `$[${k}, \\infty)$`, `$(0, \\infty)$`],
            `$|x| \\ge 0 \\Rightarrow ${k} + |x| \\ge ${k} > 0$`,
            `যেহেতু ${k}+|x| কখনো শূন্য বা ঋণাত্মক হয় না, তাই সব বাস্তব মানই ডোমেন!`,
            [`সকল $x \\in \\mathbb{R}$-এর জন্য $${k} + |x| > 0 \\Rightarrow (-\\infty, \\infty)$`],
            rng
          );
        }
        const a = pick([1, 2, 3], rng);
        const a2 = a * a;
        return buildSmartQuestion(
          87, 'm08-87-p6', 'সংযোজিত ও সদা-ধনাত্মক হর ডোমেন', 1,
          'সংযোজিত √(x²-a²) ডোমেন',
          stage,
          `$f(x) = x^2 - ${a2}$ এবং $g(x) = \\sqrt{x}$ হলে $(g\\circ f)(x)$ এর ডোমেন কোনটি?`,
          `$(-\\infty, -${a}] \\cup [${a}, \\infty)$`,
          [`$[-${a}, ${a}]$`, `$(-${a}, ${a})$`, `$[0, \\infty)$`],
          `$(g\\circ f)(x) = \\sqrt{x^2 - ${a2}} \\Rightarrow |x| \\ge ${a}$`,
          `$x^2 - ${a2} \\ge 0$ মানে দুই বাইরের অংশ $(-\\infty, -${a}] \\cup [${a}, \\infty)$!`,
          [`$g(f(x)) = \\sqrt{x^2 - ${a2}}$`, `$x^2 \\ge ${a2} \\Rightarrow x \\le -${a}$ বা $x \\ge ${a}$`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 88: রেঞ্জ (বিস্তার) নির্ণয় শর্টকাট (6 patterns)
  // =========================================================================
  88: [
    {
      id: 'm08-88-p1',
      label: '√(a² - k²x²) রেঞ্জ [0, a]',
      generate: (stage, rng = Math.random) => {
        const a = pick([4, 6, 10, 12, 14], rng);
        const k = pick([1, 2, 3], rng);
        return buildSmartQuestion(
          88, 'm08-88-p1', '√(a² - k²x²) রেঞ্জ [0, a]', 1,
          'বর্গমূল রেঞ্জ [0, a]',
          stage,
          `$f(x) = \\sqrt{${a * a} - ${k * k === 1 ? '' : k * k}x^2}$ ফাংশনটির রেঞ্জ কোনটি?`,
          `$[0, ${a}]$`,
          [`$(0, ${a})$`, `$[-${a}, ${a}]$`, `$[0, \\infty)$`],
          `$\\sqrt{a^2 - k^2x^2} \\Rightarrow [0, a]$`,
          `সর্বনিম্ন মান $0$ এবং $x=0$-এ সর্বোচ্চ মান $\\sqrt{${a * a}} = ${a}$, তাই $[0, ${a}]$!`,
          [`সর্বোচ্চ: $f(0) = \\sqrt{${a * a}} = ${a}$; সর্বনিম্ন: $0 \\Rightarrow [0, ${a}]$`],
          rng
        );
      },
    },
    {
      id: 'm08-88-p2',
      label: 'পরমমান |ax-b| ও দ্বিঘাত x²+c রেঞ্জ',
      generate: (stage, rng = Math.random) => {
        const isMod = pick([true, false], rng);
        if (isMod) {
          const a = pick([2, 3, 4], rng);
          const b = pick([3, 5, 7], rng);
          return buildSmartQuestion(
            88, 'm08-88-p2', 'পরমমান |ax-b| ও দ্বিঘাত x²+c রেঞ্জ', 0,
            'পরমমান রেঞ্জ [0, ∞)',
            stage,
            `$f(x) = |${a}x - ${b}|$ ফাংশনটির রেঞ্জ কোনটি?`,
            `$[0, \\infty)$`,
            [`$(0, \\infty)$`, `$[${b}, \\infty)$`, `$\\mathbb{R}$`],
            `$|ax - b| \\ge 0 \\Rightarrow [0, \\infty)$`,
            `পরমমান কখনো ঋণাত্মক নয় এবং $x=\\frac{${b}}{${a}}$-এ মান $0$ হয়, তাই $[0, \\infty)$!`,
            [`$|${a}x - ${b}| \\ge 0$ এবং সর্বনিম্ন মান $0 \\Rightarrow [0, \\infty)$`],
            rng
          );
        }
        const c = pick([1, 2, 3, 5], rng);
        return buildSmartQuestion(
          88, 'm08-88-p2', 'পরমমান |ax-b| ও দ্বিঘাত x²+c রেঞ্জ', 0,
          'দ্বিঘাত x²+c রেঞ্জ [c, ∞)',
          stage,
          `$f(x) = x^2 + ${c}$ ফাংশনটির রেঞ্জ কোনটি?`,
          `$[${c}, \\infty)$`,
          [`$(${c}, \\infty)$`, `$[0, \\infty)$`, `$[-${c}, \\infty)$`],
          `$x^2 + c \\ge c \\Rightarrow [c, \\infty)$`,
          `$x=0$ বসালে সর্বনিম্ন মান $${c}$, তাই রেঞ্জ $[${c}, \\infty)$!`,
          [`$x^2 \\ge 0 \\Rightarrow x^2 + ${c} \\ge ${c} \\Rightarrow [${c}, \\infty)$`],
          rng
        );
      },
    },
    {
      id: 'm08-88-p3',
      label: 'সিগনাম |x-a|/(x-a) রেঞ্জ {-1, 1}',
      generate: (stage, rng = Math.random) => {
        const a = pick([0, 2, 3, 5], rng);
        const expr = a === 0 ? '\\frac{|x|}{x}' : `\\frac{|x-${a}|}{x-${a}}`;
        return buildSmartQuestion(
          88, 'm08-88-p3', 'সিগনাম |x-a|/(x-a) রেঞ্জ {-1, 1}', 1,
          'সিগনাম রেঞ্জ {-1, 1}',
          stage,
          `$f(x) = ${expr}$ ফাংশনটির রেঞ্জ কোনটি?`,
          `$\\{-1, 1\\}$`,
          [`$[-1, 1]$`, `$(-1, 1)$`, `$\\{0, 1\\}$`],
          `$\\frac{|u|}{u} = \\pm 1 \\Rightarrow \\{-1, 1\\}$`,
          `আউটপুট কেবল $+1$ অথবা $-1$ হয় — মাঝের কোনো মান নেই, তাই সেট $\\{-1, 1\\}$!`,
          [`$x > ${a} \\Rightarrow +1$ এবং $x < ${a} \\Rightarrow -1 \\Rightarrow \\{-1, 1\\}$`],
          rng
        );
      },
    },
    {
      id: 'm08-88-p4',
      label: 'ভগ্নাংশ 1/(x-a)² ও -1/|x-a| রেঞ্জ',
      generate: (stage, rng = Math.random) => {
        const a = pick([1, 2, 3, 4], rng);
        const neg = pick([true, false], rng);
        const prompt = neg
          ? `$f(x) = \\frac{-1}{|x - ${a}|}$ ফাংশনটির রেঞ্জ কোনটি?`
          : `$f(x) = \\frac{1}{(x - ${a})^2}$ ফাংশনটির রেঞ্জ কোনটি?`;
        const correct = neg ? `$(-\\infty, 0)$` : `$(0, \\infty)$`;
        const distractors = neg
          ? [`$(-\\infty, 0]$`, `$\\mathbb{R} - \\{${a}\\}$`, `$(0, \\infty)$`]
          : [`$[0, \\infty)$`, `$\\mathbb{R} - \\{${a}\\}$`, `$(-\\infty, 0)$`];
        return buildSmartQuestion(
          88, 'm08-88-p4', 'ভগ্নাংশ 1/(x-a)² ও -1/|x-a| রেঞ্জ', 0,
          neg ? 'ঋণাত্মক ভগ্নাংশ রেঞ্জ (-∞, 0)' : 'ধনাত্মক বর্গ-হর রেঞ্জ (0, ∞)',
          stage, prompt, correct, distractors,
          neg ? `$\\frac{-1}{|x-a|} < 0 \\Rightarrow (-\\infty, 0)$` : `$\\frac{1}{(x-a)^2} > 0 \\Rightarrow (0, \\infty)$`,
          'লব অশূন্য হওয়ায় $y$ কখনো $0$ হতে পারে না — তাই $0$-এর পাশে প্রথম বন্ধনী $(\\;)$!',
          [neg ? 'হর $>0$, লব $-1 < 0 \\Rightarrow (-\\infty, 0)$' : 'হর $>0$, লব $+1 > 0 \\Rightarrow (0, \\infty)$'],
          rng
        );
      },
    },
    {
      id: 'm08-88-p5',
      label: '√(x² - a²) রেঞ্জ [0, ∞)',
      generate: (stage, rng = Math.random) => {
        const a = pick([3, 4, 5, 6], rng);
        return buildSmartQuestion(
          88, 'm08-88-p5', '√(x² - a²) রেঞ্জ [0, ∞)', 1,
          '√(x²-a²) রেঞ্জ [0, ∞)',
          stage,
          `$f(x) = \\sqrt{x^2 - ${a * a}}$ ফাংশনটির রেঞ্জ কত?`,
          `$[0, \\infty)$`,
          [`$(0, \\infty)$`, `$[${a}, \\infty)$`, `$[0, ${a}]$`],
          `$\\sqrt{x^2 - a^2} \\Rightarrow [0, \\infty)$`,
          `$x = \\pm ${a}$ বসালে সর্বনিম্ন মান $0$ এবং $|x| \\to \\infty$-এ মান অসীম, তাই $[0, \\infty)$!`,
          [`$f(\\pm ${a}) = 0$ (সর্বনিম্ন) এবং $|x| \\to \\infty \\Rightarrow f(x) \\to \\infty$`],
          rng
        );
      },
    },
    {
      id: 'm08-88-p6',
      label: 'ত্রিকোণমিতিক ও বিপরীত বৃত্তীয় রেঞ্জ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$f(x) = \\tan^{-1} x$ ফাংশনের রেঞ্জ কোনটি?',
            ans: '$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$',
            w: ['$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$', '$[0, \\pi]$', '$(0, \\pi)$'],
            why: '$\\tan(\\pm\\frac{\\pi}{2})$ অসংজ্ঞায়িত বলে খোলা ব্যবধি $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$!',
          },
          {
            q: '$f(\\theta) = \\sec\\theta$ ফাংশনটির বিস্তার (রেঞ্জ) কোনটি?',
            ans: '$(-\\infty, -1] \\cup [1, \\infty)$',
            w: ['$[-1, 1]$', '$(-1, 1)$', '$\\mathbb{R}$'],
            why: '$|\\sec\\theta| \\ge 1$, তাই $-1$ থেকে $+1$-এর বাইরের সব মান!',
          },
          {
            q: '$f(x) = \\sin^{-1} x$ ফাংশনটির মুখ্য রেঞ্জ কোনটি?',
            ans: '$\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$',
            w: ['$\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$', '$[0, \\pi]$', '$[-1, 1]$'],
            why: '$\\sin(\\pm\\frac{\\pi}{2}) = \\pm 1$ বৈধ, তাই বদ্ধ ব্যবধি $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$!',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          88, 'm08-88-p6', 'ত্রিকোণমিতিক ও বিপরীত বৃত্তীয় রেঞ্জ', 2,
          'ত্রিকোণমিতিক রেঞ্জ চার্ট',
          stage, c.q, c.ans, c.w,
          '$\\tan^{-1}\\to(-\\frac{\\pi}{2},\\frac{\\pi}{2}),\\; \\sin^{-1}\\to[-\\frac{\\pi}{2},\\frac{\\pi}{2}],\\; \\sec\\to\\mathbb{R}-(-1,1)$',
          c.why, [c.why], rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 89: ফাংশনের মান নির্ণয় (6 patterns)
  // =========================================================================
  89: [
    {
      id: 'm08-89-p1',
      label: 'সূচক f(x+p) / f(x-q) = f(p+q)',
      generate: (stage, rng = Math.random) => {
        const base = pick([2, 3, 5], rng);
        const p = pick([2, 3, 4], rng);
        const qVal = pick([1, 2, 3], rng);
        const sum = p + qVal;
        return buildSmartQuestion(
          89, 'm08-89-p1', 'সূচক f(x+p) / f(x-q) = f(p+q)', 0,
          'সূচক ভাগফল f(p+q)',
          stage,
          `$f(x) = ${base}^x$ হলে, $\\frac{f(x+${p})}{f(x-${qVal})}$ এর মান কোনটি?`,
          `$f(${sum})$`,
          [`$f(${p - qVal})$`, `$f(${p * qVal})$`, `$f(0)$`],
          `$\\frac{a^{x+p}}{a^{x-q}} = a^{p+q} = f(p+q)$`,
          `পাওয়ার বিয়োগে $(x+${p})-(x-${qVal}) = ${sum} \\Rightarrow f(${sum})$!`,
          [`$\\frac{${base}^{x+${p}}}{${base}^{x-${qVal}}} = ${base}^{${sum}} = f(${sum})$`],
          rng
        );
      },
    },
    {
      id: 'm08-89-p2',
      label: 'সূচক f(x+1) - f(x) = (a-1)f(x)',
      generate: (stage, rng = Math.random) => {
        const a = pick([3, 4, 5, 6, 7], rng);
        return buildSmartQuestion(
          89, 'm08-89-p2', 'সূচক f(x+1) - f(x) = (a-1)f(x)', 0,
          'সূচক অন্তর (a-1)f(x)',
          stage,
          `$f(x) = ${a}^x$ হলে, $f(x+1) - f(x)$ এর মান কত?`,
          `$${a - 1}f(x)$`,
          [`$${a}f(x)$`, `$${a + 1}f(x)$`, `$${a - 1}$`],
          `$a^{x+1} - a^x = (a - 1)a^x = (a - 1)f(x)$`,
          `$a = ${a}$ হওয়ায় সহগ সরাসরি $(${a}-1) = ${a - 1}$!`,
          [`$${a}^{x+1} - ${a}^x = (${a} - 1)\\cdot ${a}^x = ${a - 1}f(x)$`],
          rng
        );
      },
    },
    {
      id: 'm08-89-p3',
      label: 'যোজন-বিয়োজন (f+1)/(f-1)',
      generate: (stage, rng = Math.random) => {
        const k = pick([2, 3, 4, 5], rng);
        return buildSmartQuestion(
          89, 'm08-89-p3', 'যোজন-বিয়োজন (f+1)/(f-1)', 2,
          'যোজন-বিয়োজন হ্যাক',
          stage,
          `$f(x) = \\frac{${k}x + 1}{${k}x - 1}$ হলে $\\frac{f(x) + 1}{f(x) - 1}$ এর মান কত?`,
          `$${k}x$`,
          [`$x$`, `$${k}$`, `$\\frac{1}{${k}x}$`],
          `$f = \\frac{u+1}{u-1} \\Rightarrow \\frac{f+1}{f-1} = u$`,
          `এখানে $u = ${k}x$, তাই যোজন-বিয়োজনে ১ সেকেন্ডেই $${k}x$!`,
          [`$f(x)+1 = \\frac{${2 * k}x}{${k}x-1}$ এবং $f(x)-1 = \\frac{2}{${k}x-1}$`, `অনুপাত $= ${k}x$`],
          rng
        );
      },
    },
    {
      id: 'm08-89-p4',
      label: 'f(x)=x/(1+x) এ f(a/b) ÷ f(b/a)',
      generate: (stage, rng = Math.random) => {
        const pairs = [
          { a: 2, b: 3 },
          { a: 3, b: 4 },
          { a: 2, b: 5 },
          { a: 4, b: 5 },
        ] as const;
        const { a, b } = pick(pairs, rng);
        return buildSmartQuestion(
          89, 'm08-89-p4', 'f(x)=x/(1+x) এ f(a/b) ÷ f(b/a)', 1,
          'f(a/b) = a/(a+b) শর্টকাট',
          stage,
          `$f(x) = \\frac{x}{1+x}$ হলে $f\\left(\\frac{${a}}{${b}}\\right) \\div f\\left(\\frac{${b}}{${a}}\\right)$ এর মান কত?`,
          `$\\frac{${a}}{${b}}$`,
          [`$\\frac{${b}}{${a}}$`, `$1$`, `$\\frac{${a}}{${a + b}}$`],
          `$f(a/b) = \\frac{a}{a+b},\\; f(b/a) = \\frac{b}{a+b}$`,
          `উভয়ের হর $(${a}+${b}) = ${a + b}$ কেটে গিয়ে সরাসরি $\\frac{${a}}{${b}}$!`,
          [`$f(${a}/${b}) = \\frac{${a}}{${a + b}}$, $f(${b}/${a}) = \\frac{${b}}{${a + b}}$`, `ভাগফল $= \\frac{${a}}{${b}}$`],
          rng
        );
      },
    },
    {
      id: 'm08-89-p5',
      label: 'খণ্ডিত ফাংশন (Piecewise) মান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cut = pick([2, 3], rng);
        const k = pick([0, 1], rng);
        const c = pick([2, 4, 5], rng);
        const ans = k + c;
        return buildSmartQuestion(
          89, 'm08-89-p5', 'খণ্ডিত ফাংশন (Piecewise) মান নির্ণয়', 0,
          'খণ্ডিত ফাংশন ব্রাঞ্চ চেক',
          stage,
          `$f(x) = \\begin{cases} x^2 - 3x & \\text{যখন } x \\ge ${cut} \\\\ x + ${c} & \\text{যখন } x < ${cut} \\end{cases}$ হলে $f(${k})$ এর মান কত?`,
          `$${ans}$`,
          [`$${k * k - 3 * k}$`, `$${cut + c}$`, `$${ans + 2}$`],
          `যেহেতু $${k} < ${cut}$, ২য় শাখা $x + ${c}$ নিতে হবে`,
          `আগে শর্ত চেক করো: $${k} < ${cut}$ হওয়ায় ২য় শাখায় $${k} + ${c} = ${ans}$!`,
          [`$${k} < ${cut} \\Rightarrow f(${k}) = ${k} + ${c} = ${ans}$`],
          rng
        );
      },
    },
    {
      id: 'm08-89-p6',
      label: 'ত্রিকোণমিতিক ও লগ মান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$f(x) = \\frac{1-x}{1+x}$ হলে $f(\\cos 2\\theta)$ এর মান কোনটি?',
            ans: '$\\tan^2\\theta$',
            w: ['$\\cot^2\\theta$', '$\\sin^2\\theta$', '$\\cos^2\\theta$'],
            f: '$\\frac{1-\\cos 2\\theta}{1+\\cos 2\\theta} = \\tan^2\\theta$',
            s: '$\\frac{2\\sin^2\\theta}{2\\cos^2\\theta} = \\tan^2\\theta$',
          },
          {
            q: '$f(x) = x + \\frac{1}{x}$ হলে $f(x) - f\\left(\\frac{1}{x}\\right)$ এর মান কত?',
            ans: '$0$',
            w: ['$1$', '$\\frac{2}{x}$', '$2x$'],
            f: '$f(1/x) = \\frac{1}{x} + x = f(x)$',
            s: 'প্রতিসম হওয়ায় $f(x) - f(1/x) = 0$',
          },
          {
            q: '$\\ln(x^5) = -1$ সমীকরণের ধনাত্মক সমাধান কোনটি?',
            ans: '$x = e^{-\\frac{1}{5}}$',
            w: ['$x = e^{\\frac{1}{5}}$', '$x = 5e$', '$x = -5e$'],
            f: '$\\ln(x^n) = -1 \\Rightarrow x = e^{-1/n}$',
            s: '$x^5 = e^{-1} \\Rightarrow x = e^{-1/5}$',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          89, 'm08-89-p6', 'ত্রিকোণমিতিক ও লগ মান নির্ণয়', 1,
          'অভেদ ও লগ সমাধান',
          stage, c.q, c.ans, c.w, c.f, c.s, [c.s], rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 90: সংযোজিত ফাংশন (6 patterns)
  // =========================================================================
  90: [
    {
      id: 'm08-90-p1',
      label: 'রৈখিক f(f(x)) = a²x + b(a+1)',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3, 4, 5, 6], rng);
        const b = pick([-3, -2, 2, 3], rng);
        const a2 = a * a;
        const c = b * (a + 1);
        const fmt = (m: number, k: number) => `${m}x ${k >= 0 ? '+' : '-'} ${Math.abs(k)}`;
        return buildSmartQuestion(
          90, 'm08-90-p1', 'রৈখিক f(f(x)) = a²x + b(a+1)', 1,
          'রৈখিক f(f(x)) শর্টকাট',
          stage,
          `$f(x) = ${fmt(a, b)}$ হলে $f(f(x))$ এর মান কত?`,
          `$${fmt(a2, c)}$`,
          [`$${fmt(a2, b)}$`, `$${fmt(a2, a * b)}$`, `$${fmt(2 * a, c)}$`],
          `$f(f(x)) = a^2x + b(a+1)$`,
          `$a=${a}, b=${b} \\Rightarrow ${a2}x + (${b})(${a + 1}) = ${fmt(a2, c)}$!`,
          [`$f(f(x)) = ${a}(${fmt(a, b)}) ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${fmt(a2, c)}$`],
          rng
        );
      },
    },
    {
      id: 'm08-90-p2',
      label: 'সংখ্যায় (f∘g)(k) ও (g∘f)(k)',
      generate: (stage, rng = Math.random) => {
        const k = pick([-2, 2, 3], rng);
        const a = pick([2, 3], rng);
        const b = pick([1, 4], rng);
        const askGoF = pick([true, false], rng);
        // f(x) = a x - 1, g(x) = x^2 + b
        const fk = a * k - 1;
        const gk = k * k + b;
        const ans = askGoF ? fk * fk + b : a * gk - 1;
        const swapped = askGoF ? a * gk - 1 : fk * fk + b;
        return buildSmartQuestion(
          90, 'm08-90-p2', 'সংখ্যায় (f∘g)(k) ও (g∘f)(k)', 0,
          'ডান-থেকে-বাম মান নির্ণয়',
          stage,
          `$f(x) = ${a}x - 1$ এবং $g(x) = x^2 + ${b}$ হলে ${askGoF ? `$(g\\circ f)(${k})$` : `$(f\\circ g)(${k})$`} এর মান কত?`,
          `$${ans}$`,
          [`$${swapped}$`, `$${ans + 2}$`, `$${ans - 2}$`],
          askGoF ? '$(g\\circ f)(k) = g(f(k))$' : '$(f\\circ g)(k) = f(g(k))$',
          askGoF
            ? `আগে $f(${k}) = ${fk}$, তারপর $g(${fk}) = (${fk})^2 + ${b} = ${ans}$!`
            : `আগে $g(${k}) = ${gk}$, তারপর $f(${gk}) = ${a}(${gk}) - 1 = ${ans}$!`,
          [
            askGoF ? `$f(${k}) = ${fk} \\Rightarrow g(${fk}) = ${ans}$` : `$g(${k}) = ${gk} \\Rightarrow f(${gk}) = ${ans}$`,
          ],
          rng
        );
      },
    },
    {
      id: 'm08-90-p3',
      label: 'ভগ্নাংশ g(g(x)) শর্টকাট',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { g: '\\frac{2x-1}{x+3}', num: '3x - 5', den: '5x + 8', w: ['\\frac{3x+5}{5x+8}', '\\frac{4x-1}{x+9}', '\\frac{5x-3}{3x+8}'] },
          { g: '\\frac{3x-1}{2x+5}', num: '7x - 8', den: '16x + 23', w: ['\\frac{7x+8}{16x+23}', '\\frac{9x-1}{4x+25}', '\\frac{5x-8}{16x+23}'] },
          { g: '\\frac{x+2}{2x+1}', num: '5x + 4', den: '4x + 5', w: ['\\frac{4x+5}{5x+4}', '\\frac{3x+4}{4x+5}', '\\frac{5x-4}{4x+5}'] },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          90, 'm08-90-p3', 'ভগ্নাংশ g(g(x)) শর্টকাট', 1,
          'ভগ্নাংশ g(g(x)) লব-হর শর্টকাট',
          stage,
          `$g(x) = ${c.g}$ হলে $g(g(x)) = ?$`,
          `$\\frac{${c.num}}{${c.den}}$`,
          c.w.map((x) => `$${x}$`),
          `$g(g(x)) = \\frac{aN + bD}{cN + dD}$`,
          `লব-হরের সাধারণ হর মনে মনে কেটে $aN+bD$ ও $cN+dD$ বসালেই দ্রুত উত্তর!`,
          [`লব $= ${c.num}$, হর $= ${c.den} \\Rightarrow \\frac{${c.num}}{${c.den}}$`],
          rng
        );
      },
    },
    {
      id: 'm08-90-p4',
      label: 'বীজগাণিতিক (g∘f)(x)',
      generate: (stage, rng = Math.random) => {
        const a = pick([2, 3], rng);
        const b = pick([1, 2], rng);
        const c = pick([1, 3], rng);
        // f(x) = x^2 + b, g(x) = a x - c -> g(f(x)) = a x^2 + (a*b - c)
        const constTerm = a * b - c;
        const signStr = constTerm >= 0 ? `+ ${constTerm}` : `- ${Math.abs(constTerm)}`;
        const wrongSign = constTerm >= 0 ? `- ${constTerm}` : `+ ${Math.abs(constTerm)}`;
        return buildSmartQuestion(
          90, 'm08-90-p4', 'বীজগাণিতিক (g∘f)(x)', 0,
          'বীজগাণিতিক সংযোজন',
          stage,
          `$f(x) = x^2 + ${b}$ এবং $g(x) = ${a}x - ${c}$ হলে $(g\\circ f)(x) = ?$`,
          `$${a}x^2 ${signStr}$`,
          [`$${a}x^2 ${wrongSign}$`, `$${a}x^2 + ${b - c}$`, `$${a * a}x^2 ${signStr}$`],
          `$(g\\circ f)(x) = g(f(x)) = ${a}(x^2 + ${b}) - ${c}$`,
          `$x=0$ বসালে $f(0)=${b} \\Rightarrow g(${b}) = ${constTerm}$, যা সরাসরি ধ্রুবক পদ দেয়!`,
          [`$g(x^2 + ${b}) = ${a}x^2 + ${a * b} - ${c} = ${a}x^2 ${signStr}$`],
          rng
        );
      },
    },
    {
      id: 'm08-90-p5',
      label: 'মিশ্র সংযোজন (f∘g⁻¹)(k)',
      generate: (stage, rng = Math.random) => {
        const m = pick([2, 3], rng);
        const t = pick([2, 3, 4], rng);
        const c = pick([1, 2], rng);
        const k = m * t + c;
        const shift = pick([3, 4, 5], rng);
        const ans = t + shift;
        return buildSmartQuestion(
          90, 'm08-90-p5', 'মিশ্র সংযোজন (f∘g⁻¹)(k)', 2,
          '(f∘g⁻¹)(k) ২-ধাপ ট্রিক',
          stage,
          `$f(x) = x + ${shift}$ এবং $g(x) = ${m}x + ${c}$ হলে $(f\\circ g^{-1})(${k})$ এর মান কত?`,
          `$${ans}$`,
          [`$${k + shift}$`, `$${t}$`, `$${ans + 2}$`],
          `ধাপ ১: $g(t) = ${k} \\Rightarrow t$; ধাপ ২: $f(t)$`,
          `$${m}t + ${c} = ${k} \\Rightarrow t = ${t}$, এরপর $f(${t}) = ${t} + ${shift} = ${ans}$!`,
          [`$g(t) = ${k} \\Rightarrow ${m}t = ${k - c} \\Rightarrow t = ${t}$`, `$f(${t}) = ${t} + ${shift} = ${ans}$`],
          rng
        );
      },
    },
    {
      id: 'm08-90-p6',
      label: 'পরমমানসহ f(g(k)) মান নির্ণয়',
      generate: (stage, rng = Math.random) => {
        const p = pick([2, 3, 4], rng);
        // g(x) = 1 - x^2, x = -sqrt(2) => g = -1; f(x) = x^2 + p|x| => f(-1) = 1 + p
        const ans = 1 + p;
        return buildSmartQuestion(
          90, 'm08-90-p6', 'পরমমানসহ f(g(k)) মান নির্ণয়', 0,
          'পরমমানসহ ডান-থেকে-বাম',
          stage,
          `$f(x) = x^2 + ${p}|x|$ এবং $g(x) = 1 - x^2$ হলে $f(g(-\\sqrt{2}))$ এর মান কত?`,
          `$${ans}$`,
          [`$${1 - p}$`, `$${p}$`, `$0$`],
          `আগে $g(-\\sqrt{2}) = -1$, পরে $f(-1) = (-1)^2 + ${p}|-1|$`,
          `$|-1| = +1$ (মাইনাস নয়!), তাই $1 + ${p} = ${ans}$!`,
          [`$g(-\\sqrt{2}) = 1 - 2 = -1$`, `$f(-1) = 1 + ${p}(1) = ${ans}$`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 91: বিপরীত ফাংশন (6 patterns)
  // =========================================================================
  91: [
    {
      id: 'm08-91-p1',
      label: 'ভগ্নাংশে ২-সেকেন্ডে f⁻¹(k)',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { f: '\\frac{3x-5}{x-2}', k: 2, ans: '$1$', w: ['$2$', '$4$', '$-1$'], s: '$3x-5=2x-4 \\Rightarrow x=1$' },
          { f: '\\frac{x-3}{2x+1}', k: 2, ans: '$-\\frac{5}{3}$', w: ['$\\frac{5}{3}$', '$-\\frac{1}{5}$', '$\\frac{1}{3}$'], s: '$x-3=4x+2 \\Rightarrow 3x=-5 \\Rightarrow x=-\\frac{5}{3}$' },
          { f: '\\frac{2x+1}{x-3}', k: 3, ans: '$10$', w: ['$8$', '$-10$', '$5$'], s: '$2x+1=3x-9 \\Rightarrow x=10$' },
          { f: '\\frac{4x-1}{x+2}', k: 3, ans: '$7$', w: ['$5$', '$-7$', '$3$'], s: '$4x-1=3x+6 \\Rightarrow x=7$' },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          91, 'm08-91-p1', 'ভগ্নাংশে ২-সেকেন্ডে f⁻¹(k)', 0,
          'f(x) = k সরাসরি সমাধান',
          stage,
          `$f(x) = ${c.f}$ হলে $f^{-1}(${c.k})$ এর মান কত?`,
          c.ans, c.w,
          `$f^{-1}(k) = x \\iff f(x) = k$`,
          `$f^{-1}(x)$ না বের করে সরাসরি $f(x) = ${c.k}$ সমাধান করো!`,
          [c.s], rng
        );
      },
    },
    {
      id: 'm08-91-p2',
      label: 'স্ব-বিপরীত ভগ্নাংশ (a + d = 0)',
      generate: (stage, rng = Math.random) => {
        const a = pick([1, 2, 3, 4, 5], rng);
        const b = pick([3, 5, 7], rng);
        const c = pick([2, 3], rng);
        const dAns = -a;
        return buildSmartQuestion(
          91, 'm08-91-p2', 'স্ব-বিপরীত ভগ্নাংশ (a + d = 0)', 1,
          'স্ব-বিপরীত শর্ত a + d = 0',
          stage,
          `$f(x) = \\frac{${a === 1 ? '' : a}x + ${b}}{${c}x + k}$ এবং $f(x) = f^{-1}(x)$ হলে $k$ এর মান কত?`,
          `$${dAns}$`,
          [`$${a}$`, `$${c}$`, `$${-c}$`],
          `$\\frac{ax+b}{cx+d} = f^{-1}(x) \\iff a + d = 0$`,
          `প্রধান কর্ণের যোগফল $${a} + k = 0 \\Rightarrow k = ${dAns}$ — ১ সেকেন্ডে!`,
          [`স্ব-বিপরীত শর্ত: $${a} + k = 0 \\Rightarrow k = ${dAns}$`],
          rng
        );
      },
    },
    {
      id: 'm08-91-p3',
      label: 'রৈখিক ও ঘন বিপরীত f⁻¹(x)',
      generate: (stage, rng = Math.random) => {
        const mode = pick(['lin', 'cube'], rng);
        if (mode === 'lin') {
          const a = pick([2, 3, 4], rng);
          const b = pick([3, 5, 7], rng);
          return buildSmartQuestion(
            91, 'm08-91-p3', 'রৈখিক ও ঘন বিপরীত f⁻¹(x)', 2,
            'রৈখিক অপারেটর উল্টানো',
            stage,
            `$f(x) = \\frac{x + ${b}}{${a}}$ হলে $f^{-1}(x)$ নিচের কোনটি?`,
            `$${a}x - ${b}$`,
            [`$${a}x + ${b}$`, `$${b}x - ${a}$`, `$\\frac{x - ${b}}{${a}}$`],
            `$\\frac{x+b}{a} \\leftrightarrow ax - b$`,
            `ভাগ $${a}$ উল্টে গুণ $${a}$, আর যোগ $${b}$ উল্টে বিয়োগ $${b}$!`,
            [`$y = \\frac{x+${b}}{${a}} \\Rightarrow x = ${a}y - ${b} \\Rightarrow f^{-1}(x) = ${a}x - ${b}$`],
            rng
          );
        }
        const c = pick([2, 4, 5, 7], rng);
        return buildSmartQuestion(
          91, 'm08-91-p3', 'রৈখিক ও ঘন বিপরীত f⁻¹(x)', 2,
          'ঘন ফাংশনের বিপরীত',
          stage,
          `$f(x) = x^3 + ${c}$ এর বিপরীত ফাংশন কোনটি?`,
          `$\\sqrt[3]{x - ${c}}$`,
          [`$\\sqrt[3]{x + ${c}}$`, `$\\sqrt{x - ${c}}$`, `$x^3 - ${c}$`],
          `$x^3 + c \\leftrightarrow \\sqrt[3]{x - c}$`,
          `যোগ উল্টে বিয়োগ এবং ঘন উল্টে ঘনমূল $\\Rightarrow \\sqrt[3]{x - ${c}}$!`,
          [`$y = x^3 + ${c} \\Rightarrow x = \\sqrt[3]{y - ${c}}$`],
          rng
        );
      },
    },
    {
      id: 'm08-91-p4',
      label: 'দ্বিঘাতের প্রাক-প্রতিবিম্ব f⁻¹(k)',
      generate: (stage, rng = Math.random) => {
        const r = pick([3, 4, 5, 6], rng);
        const c = pick([2, 3, 5, 7], rng);
        const k = r * r - c;
        return buildSmartQuestion(
          91, 'm08-91-p4', 'দ্বিঘাতের প্রাক-প্রতিবিম্ব f⁻¹(k)', 0,
          'দ্বিঘাত প্রাক-প্রতিবিম্ব {-r, r}',
          stage,
          `$f(x) = x^2 - ${c}$ হলে $f^{-1}(${k})$ এর মান কোনটি?`,
          `$\\{-${r}, ${r}\\}$`,
          [`$${r}$`, `$-${r}$`, `$\\{0, ${r}\\}$`],
          `$x^2 - ${c} = ${k} \\Rightarrow x^2 = ${r * r} \\Rightarrow x = \\pm ${r}$`,
          `দ্বিঘাতে ধনাত্মক ও ঋণাত্মক উভয় মানই প্রাক-প্রতিবিম্ব: $\\{-${r}, ${r}\\}$!`,
          [`$x^2 = ${k} + ${c} = ${r * r} \\Rightarrow x = \\pm ${r}$`],
          rng
        );
      },
    },
    {
      id: 'm08-91-p5',
      label: 'সূচক ও বর্গমূল বিপরীত মান',
      generate: (stage, rng = Math.random) => {
        const isExp = pick([true, false], rng);
        if (isExp) {
          const a = pick([2, 3, 4, 5], rng);
          return buildSmartQuestion(
            91, 'm08-91-p5', 'সূচক ও বর্গমূল বিপরীত মান', 2,
            'সূচকীয় বিপরীত f⁻¹(e)',
            stage,
            `$f(x) = e^{x - ${a}}$ হলে $f^{-1}(e)$ এর মান কত?`,
            `$${a + 1}$`,
            [`$${a}$`, `$${a - 1}$`, `$1$`],
            `$e^{x-${a}} = e^1 \\Rightarrow x - ${a} = 1$`,
            `ঘাতের তুলনায় $x = ${a} + 1 = ${a + 1}$!`,
            [`$e^{x-${a}} = e^1 \\Rightarrow x = ${a + 1}$`],
            rng
          );
        }
        const b = pick([2, 3, 5], rng);
        const k = pick([2, 3, 4], rng);
        const ans = k * k + b;
        return buildSmartQuestion(
          91, 'm08-91-p5', 'সূচক ও বর্গমূল বিপরীত মান', 0,
          'বর্গমূলে f(x) = k',
          stage,
          `$f(x) = \\sqrt{x - ${b}}$ হলে $f^{-1}(${k})$ এর মান কত?`,
          `$${ans}$`,
          [`$${k * k - b}$`, `$${k + b}$`, `$${ans + 2}$`],
          `$\\sqrt{x - ${b}} = ${k} \\Rightarrow x = ${k}^2 + ${b}$`,
          `উভয় পাশে বর্গ করলেই $x = ${k * k} + ${b} = ${ans}$!`,
          [`$x - ${b} = ${k * k} \\Rightarrow x = ${ans}$`],
          rng
        );
      },
    },
    {
      id: 'm08-91-p6',
      label: 'অভ্যন্তরীণ রাশি f(x³-c) = x-b থেকে f⁻¹(0)',
      generate: (stage, rng = Math.random) => {
        const b = pick([2, 3], rng);
        const c = pick([1, 2, 3, 5], rng);
        const ans = b * b * b - c;
        return buildSmartQuestion(
          91, 'm08-91-p6', 'অভ্যন্তরীণ রাশি f(x³-c) = x-b থেকে f⁻¹(0)', 0,
          'f(A(x))=B(x) শর্টকাট',
          stage,
          `$f(x^3 - ${c}) = x - ${b}$ হলে $f^{-1}(0)$ এর মান কত?`,
          `$${ans}$`,
          [`$${b * b * b + c}$`, `$${b * b - c}$`, `$${b}$`],
          `$x - ${b} = 0 \\Rightarrow x = ${b} \\Rightarrow f^{-1}(0) = ${b}^3 - ${c}$`,
          `ডানপক্ষ $= 0$ ধরে $x=${b}$ পাও, তারপর ভেতরের রাশিতে $${b}^3 - ${c} = ${ans}$!`,
          [`$x - ${b} = 0 \\Rightarrow x = ${b}$`, `$f^{-1}(0) = ${b}^3 - ${c} = ${ans}$`],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 92: এক-এক ও সার্বিক ফাংশন, অন্বয়-লেখচিত্র ও পর্যায়কাল (6 patterns)
  // =========================================================================
  92: [
    {
      id: 'm08-92-p1',
      label: 'sin/cos(x/k + b) পর্যায়কাল',
      generate: (stage, rng = Math.random) => {
        const fn = pick(['\\sin', '\\cos'], rng);
        const k = pick([2, 3, 4, 5], rng);
        return buildSmartQuestion(
          92, 'm08-92-p1', 'sin/cos(x/k + b) পর্যায়কাল', 1,
          'পর্যায়কাল T = 2π/|a|',
          stage,
          `$${fn}\\left(\\frac{x}{${k}} + \\frac{\\pi}{4}\\right)$ ফাংশনটির মৌলিক পর্যায় কত?`,
          `$${2 * k}\\pi$`,
          [`$${k}\\pi$`, `$\\frac{2\\pi}{${k}}$`, `$\\frac{\\pi}{${k}}$`],
          `$T = \\frac{2\\pi}{|a|} = \\frac{2\\pi}{1/${k}} = ${2 * k}\\pi$`,
          `ভেতরের $+\\frac{\\pi}{4}$ কোনো প্রভাব ফেলে না; $x$-এর সহগ $\\frac{1}{${k}}$ দিয়ে $2\\pi$-কে ভাগ করলে $${2 * k}\\pi$!`,
          [`$a = \\frac{1}{${k}} \\Rightarrow T = \\frac{2\\pi}{1/${k}} = ${2 * k}\\pi$`],
          rng
        );
      },
    },
    {
      id: 'm08-92-p2',
      label: 'tan/cot(ax + b) পর্যায়কাল',
      generate: (stage, rng = Math.random) => {
        const fn = pick(['\\tan', '\\cot'], rng);
        const a = pick([2, 3, 4, 5], rng);
        return buildSmartQuestion(
          92, 'm08-92-p2', 'tan/cot(ax + b) পর্যায়কাল', 1,
          'ট্যান/কট পর্যায় T = π/|a|',
          stage,
          `$${fn}(${a}x - \\pi)$ ফাংশনটির মৌলিক পর্যায় কোনটি?`,
          `$\\frac{\\pi}{${a}}$`,
          [`$\\frac{2\\pi}{${a}}$`, `$${a}\\pi$`, `$\\pi$`],
          `$T = \\frac{\\pi}{|a|}$`,
          `$\\tan/\\cot$-এর মূল পর্যায় $\\pi$ (সাইন/কসের মতো $2\\pi$ নয়!), তাই $\\frac{\\pi}{${a}}$!`,
          [`$T = \\frac{\\pi}{${a}}$`],
          rng
        );
      },
    },
    {
      id: 'm08-92-p3',
      label: 'এক-এক ও সার্বিক ফাংশন শনাক্তকরণ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$f: \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = x^4 + 3$ দ্বারা সংজ্ঞায়িত করলে ফাংশনটি কেমন?',
            ans: 'এক-এক নয়',
            w: ['এক-এক', 'এক-এক ও সার্বিক', 'ধ্রুবক'],
            why: '$f(-1) = 4 = f(1)$ হওয়ায় জোড় ঘাতের ফাংশন কখনো এক-এক নয়!',
          },
          {
            q: '$f: \\mathbb{R} \\to \\mathbb{R}$ কে $f(x) = 3x + \\cos x$ দ্বারা সংজ্ঞায়িত করলে কোনটি সত্য?',
            ans: 'এক-এক এবং সার্বিক',
            w: ['এক-এক কিন্তু সার্বিক নয়', 'সার্বিক কিন্তু এক-এক নয়', 'কোনোটিই নয়'],
            why: '$f\'(x) = 3 - \\sin x \\ge 2 > 0$ (সর্বদা ক্রমবর্ধমান $\\Rightarrow$ এক-এক) এবং রেঞ্জ $\\mathbb{R}$ (সার্বিক)!',
          },
          {
            q: '$f: [0,\\infty) \\to \\mathbb{R}$ কে $f(x) = \\sqrt{x}$ দ্বারা সংজ্ঞায়িত করলে ফাংশনটি কেমন?',
            ans: 'এক-এক কিন্তু সার্বিক নয়',
            w: ['এক-এক এবং সার্বিক', 'সার্বিক কিন্তু এক-এক নয়', 'ধ্রুবক'],
            why: 'প্রতিটি মান অনন্য (এক-এক), কিন্তু রেঞ্জ $[0,\\infty) \\neq \\mathbb{R}$ হওয়ায় সার্বিক নয়!',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          92, 'm08-92-p3', 'এক-এক ও সার্বিক ফাংশন শনাক্তকরণ', 0,
          'এক-এক ও সার্বিক টেস্ট',
          stage, c.q, c.ans, c.w,
          '$f(-1)=f(1)\\Rightarrow$ এক-এক নয়; $f\'(x)>0\\Rightarrow$ এক-এক',
          c.why, [c.why], rng
        );
      },
    },
    {
      id: 'm08-92-p4',
      label: 'অন্বয় বনাম ফাংশন চেনা',
      generate: (stage, rng = Math.random) => {
        const c = pick([2, 3, 5, 7], rng);
        return buildSmartQuestion(
          92, 'm08-92-p4', 'অন্বয় বনাম ফাংশন চেনা', 0,
          'y² থাকা মানেই অন্বয়',
          stage,
          `$X = \\{(x, y) : x = y^2 + ${c}\\}$ হলে $X$ নিচের কোনটি নির্দেশ করে?`,
          'অন্বয় (ফাংশন নয়)',
          ['এক-এক ফাংশন', 'সার্বিক ফাংশন', 'অভেদক ফাংশন'],
          `$y = \\pm\\sqrt{x - ${c}}$ (একই $x$-এর দুটি $y$-মান)`,
          `$y$-এর জোড় ঘাত থাকায় $x > ${c}$-এর প্রতিটি মানের জন্য $y$-এর $+\\;$ ও $-\\;$ দুটি মান আসে!`,
          [`$y = \\pm\\sqrt{x - ${c}} \\Rightarrow$ ফাংশন নয়, শুধু অন্বয়`],
          rng
        );
      },
    },
    {
      id: 'm08-92-p5',
      label: 'ক্রমবর্ধমান ব্যবধি f\'(x) > 0',
      generate: (stage, rng = Math.random) => {
        const a = pick([1, 2, 3], rng);
        const a2 = a * a;
        return buildSmartQuestion(
          92, 'm08-92-p5', 'ক্রমবর্ধমান ব্যবধি f\'(x) > 0', 2,
          'ক্রমবর্ধমান শর্ত f\'(x) > 0',
          stage,
          `কোন ব্যবধিতে $f(x) = \\frac{x}{x^2 + ${a2}}$ ফাংশনটি ক্রমবর্ধমান?`,
          `$(-${a}, ${a})$`,
          [`$(-\\infty, -${a})$`, `$(${a}, \\infty)$`, `$(0, \\infty)$`],
          `$f'(x) = \\frac{${a2} - x^2}{(x^2+${a2})^2} > 0 \\Rightarrow (-${a}, ${a})$`,
          `$f'(x) > 0$ হলে $${a2} - x^2 > 0 \\Rightarrow -${a} < x < ${a}$!`,
          [`$f'(x) = \\frac{${a2}-x^2}{(x^2+${a2})^2} > 0 \\Rightarrow x^2 < ${a2} \\Rightarrow (-${a}, ${a})$`],
          rng
        );
      },
    },
    {
      id: 'm08-92-p6',
      label: 'অবিচ্ছিন্ন ফাংশনের বাস্তব মূল সংখ্যা',
      generate: (stage, rng = Math.random) => {
        const sameSign = pick([true, false], rng);
        return buildSmartQuestion(
          92, 'm08-92-p6', 'অবিচ্ছিন্ন ফাংশনের বাস্তব মূল সংখ্যা', 2,
          'প্রান্তবিন্দু চিহ্ন ও মূল সংখ্যা',
          stage,
          `$[a, b]$ ব্যবধিতে অবিচ্ছিন্ন ফাংশন $f(x)$-এর জন্য ${sameSign ? '$f(a)f(b) > 0$' : '$f(a)f(b) < 0$'} হলে $f(x) = 0$ সমীকরণের সরল বাস্তব মূল থাকবে—`,
          sameSign ? 'জোড় সংখ্যক' : 'বিজোড় সংখ্যক',
          sameSign ? ['বিজোড় সংখ্যক', 'মাত্র ১টি', 'অসংখ্য'] : ['জোড় সংখ্যক', 'একটিও নয়', 'মাত্র ২টি'],
          sameSign ? '$f(a)f(b) > 0 \\Rightarrow$ জোড় সংখ্যক মূল' : '$f(a)f(b) < 0 \\Rightarrow$ বিজোড় সংখ্যক মূল',
          sameSign
            ? 'উভয় প্রান্ত $x$-অক্ষের একই পাশে থাকায় রেখাটি জোড় সংখ্যক বার অক্ষ কাটে!'
            : 'উভয় প্রান্ত বিপরীত পাশে থাকায় অবিচ্ছিন্ন রেখাটি অবশ্যই বিজোড় সংখ্যক বার অক্ষ কাটে!',
          [sameSign ? '$f(a)f(b) > 0 \\Rightarrow 0, 2, 4,\\dots$ (জোড় সংখ্যক)' : '$f(a)f(b) < 0 \\Rightarrow 1, 3, 5,\\dots$ (বিজোড় সংখ্যক)'],
          rng
        );
      },
    },
  ],

  // =========================================================================
  // TYPE 93: সেট অপারেশন, কার্তেসীয় গুণজ ও সুপ্রিমাম–ইনফিমাম (6 patterns)
  // =========================================================================
  93: [
    {
      id: 'm08-93-p1',
      label: 'দ্বিঘাত অসমতায় sup S ও inf S',
      generate: (stage, rng = Math.random) => {
        const cases = [
          { eq: '5x^2 - 16x + 3 < 0', sup: '3', inf: '\\frac{1}{5}', w: ['$\\frac{1}{5},\\; 3$', '$5,\\; 3$', '$3,\\; -\\frac{1}{5}$'] },
          { eq: '3x^2 - 7x + 2 < 0', sup: '2', inf: '\\frac{1}{3}', w: ['$\\frac{1}{3},\\; 2$', '$3,\\; 2$', '$2,\\; -\\frac{1}{3}$'] },
          { eq: '2x^2 - 9x + 4 < 0', sup: '4', inf: '\\frac{1}{2}', w: ['$\\frac{1}{2},\\; 4$', '$4,\\; 2$', '$4,\\; -\\frac{1}{2}$'] },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          93, 'm08-93-p1', 'দ্বিঘাত অসমতায় sup S ও inf S', 0,
          'ব্যবধি (α, β) ⇒ sup=β, inf=α',
          stage,
          `$S = \\{x : ${c.eq}\\}$ হলে $\\sup S$ এবং $\\inf S$ যথাক্রমে কত?`,
          `$${c.sup},\\; ${c.inf}$`,
          c.w,
          `$(x-\\alpha)(x-\\beta)<0 \\Rightarrow \\sup = \\beta,\\; \\inf = \\alpha$`,
          `আগে বড় মূল ($\\sup = ${c.sup}$), পরে ছোট মূল ($\\inf = ${c.inf}$)!`,
          [`মূলদ্বয় $${c.inf}$ ও $${c.sup} \\Rightarrow \\sup S = ${c.sup},\\; \\inf S = ${c.inf}$`],
          rng
        );
      },
    },
    {
      id: 'm08-93-p2',
      label: 'অনুক্রম ও ব্যবধির sup / inf',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$S = \\left\\{\\frac{1}{n} : n \\in \\mathbb{N}\\right\\}$ এর বৃহত্তম নিম্নসীমা ($\\inf S$) কত?',
            ans: '$0$',
            w: ['$1$', '$-1$', '$\\infty$'],
            why: '$n\\to\\infty$ হলে $\\frac{1}{n}\\to 0$, তাই বৃহত্তম নিম্নসীমা $0$!',
          },
          {
            q: '$B = \\{x \\in \\mathbb{R} : x < 0\\}$ সেটটির লঘিষ্ঠ ঊর্ধ্বসীমা ($\\sup B$) কত?',
            ans: '$0$',
            w: ['$-1$', '$\\infty$', '$-\\infty$'],
            why: '$B = (-\\infty, 0)$, যার ডান প্রান্ত বা লঘিষ্ঠ ঊর্ধ্বসীমা $0$ ($-1$ নয়)!',
          },
          {
            q: '$S = \\left\\{\\frac{1}{n} : n \\in \\mathbb{N}\\right\\}$ এর লঘিষ্ঠ ঊর্ধ্বসীমা ($\\sup S$) কত?',
            ans: '$1$',
            w: ['$0$', '$\\frac{1}{2}$', '$\\infty$'],
            why: '$n=1$ বসালে সর্বোচ্চ উপাদান $1$, তাই $\\sup S = 1$!',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          93, 'm08-93-p2', 'অনুক্রম ও ব্যবধির sup / inf', 0,
          'sup ও inf মৌলিক সীমা',
          stage, c.q, c.ans, c.w,
          '$\\inf\\{1/n\\}=0,\\; \\sup\\{1/n\\}=1,\\; \\sup(-\\infty,0)=0$',
          c.why, [c.why], rng
        );
      },
    },
    {
      id: 'm08-93-p3',
      label: 'সেট গণনা n(A ∪ B)',
      generate: (stage, rng = Math.random) => {
        const na = pick([15, 17, 20, 24], rng);
        const nb = pick([22, 25, 28, 30], rng);
        const inter = pick([8, 10, 12, 14], rng);
        const ans = na + nb - inter;
        return buildSmartQuestion(
          93, 'm08-93-p3', 'সেট গণনা n(A ∪ B)', 1,
          'n(A∪B) = n(A)+n(B)-n(A∩B)',
          stage,
          `$n(A) = ${na},\\; n(B) = ${nb}$ এবং $n(A \\cap B) = ${inter}$ হলে $n(A \\cup B) = ?$`,
          `$${ans}$`,
          [`$${na + nb}$`, `$${na + nb + inter}$`, `$${Math.abs(nb - na) + inter}$`],
          `$n(A\\cup B) = n(A) + n(B) - n(A\\cap B)$`,
          `যোগফল থেকে কমন অংশ বিয়োগ: $${na} + ${nb} - ${inter} = ${ans}$!`,
          [`$n(A \\cup B) = ${na} + ${nb} - ${inter} = ${ans}$`],
          rng
        );
      },
    },
    {
      id: 'm08-93-p4',
      label: 'কার্তেসীয় গুণজ n(A × B)',
      generate: (stage, rng = Math.random) => {
        const na = pick([3, 4, 5], rng);
        const nb = pick([2, 3, 4, 6], rng);
        const ans = na * nb;
        return buildSmartQuestion(
          93, 'm08-93-p4', 'কার্তেসীয় গুণজ n(A × B)', 1,
          'n(A×B) = n(A)·n(B)',
          stage,
          `যদি $n(A) = ${na}$ এবং $n(B) = ${nb}$ হয়, তবে $n(A \\times B)$ এর মান কত?`,
          `$${ans}$`,
          [`$${na + nb}$`, `$${na * na}$`, `$${ans + 2}$`],
          `$n(A \\times B) = n(A) \\times n(B)$`,
          `সরাসরি গুণফল: $${na} \\times ${nb} = ${ans}$!`,
          [`$n(A \\times B) = ${na} \\times ${nb} = ${ans}$`],
          rng
        );
      },
    },
    {
      id: 'm08-93-p5',
      label: 'সেট বিয়োগ ও পূরক অভেদ',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$A$ ও $B$ দুটি সেট হলে $B - A\'$ নিচের কোনটির সমান?',
            ans: '$A \\cap B$',
            w: ['$A \\cup B\'$', '$A\' - B$', '$B$'],
            why: '$B - A\' = B \\cap (A\')\' = A \\cap B$!',
          },
          {
            q: '$A$ ও $B$ দুটি সেট হলে $A \\setminus B$ এর সমতুল্য রূপ কোনটি?',
            ans: '$A \\cap B\'$',
            w: ['$A \\cup B\'$', '$A\' \\cap B$', '$A\' \\cup B$'],
            why: '$A$-তে আছে কিন্তু $B$-তে নেই $\\iff A \\cap B\'$!',
          },
          {
            q: 'উপাদানবিহীন ফাঁকা সেটকে নিচের কোন প্রতীকে প্রকাশ করা হয়?',
            ans: '$\\phi$',
            w: ['$\\{\\phi\\}$', '$\\{0\\}$', '$0$'],
            why: '$\\{\\phi\\}$ ও $\\{0\\}$-তে ১টি উপাদান আছে; ফাঁকা সেট শুধু $\\phi$!',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          93, 'm08-93-p5', 'সেট বিয়োগ ও পূরক অভেদ', 2,
          'সেট বিয়োগ ও পূরক সূত্র',
          stage, c.q, c.ans, c.w,
          '$A\\setminus B = A\\cap B\',\\; B-A\' = A\\cap B$',
          c.why, [c.why], rng
        );
      },
    },
    {
      id: 'm08-93-p6',
      label: 'প্রতিসম অন্তর ও A\' ∩ C\'',
      generate: (stage, rng = Math.random) => {
        const cases = [
          {
            q: '$A = \\{1, 2, 3, 5\\}$ এবং $B = \\{2, 3, 7\\}$ হলে $(A\\setminus B)\\cup(B\\setminus A) = ?$',
            ans: '$\\{1, 5, 7\\}$',
            w: ['$\\{2, 3\\}$', '$\\{1, 5\\}$', '$\\{1, 2, 3, 5, 7\\}$'],
            why: 'কমন $\\{2, 3\\}$ বাদ দিয়ে বাকি সব উপাদান $\\{1, 5, 7\\}$!',
          },
          {
            q: '$U = \\{1,2,3,4,5,6\\},\\; A = \\{2,4,6\\},\\; C = \\{3,4,5\\}$ হলে $A\' \\cap C\' = ?$',
            ans: '$\\{1\\}$',
            w: ['$\\{4\\}$', '$\\{1, 3\\}$', '$\\phi$'],
            why: '$A\\cup C = \\{2,3,4,5,6\\}$, তাই $U - (A\\cup C) = \\{1\\}$!',
          },
          {
            q: '$A = \\{x : x + 5 = 5\\}$ এবং $B = \\{x : x^2 = 4,\\; 3x = 9\\}$ হলে $A - B = ?$',
            ans: '$\\{0\\}$',
            w: ['$\\phi$', '$\\{\\phi\\}$', '$\\{-2, 2, 3\\}$'],
            why: '$A = \\{0\\}$ এবং $B = \\phi$ (একসাথে সত্য নয়), তাই $A - B = \\{0\\}$!',
          },
        ] as const;
        const c = pick(cases, rng);
        return buildSmartQuestion(
          93, 'm08-93-p6', 'প্রতিসম অন্তর ও A\' ∩ C\'', 2,
          'প্রতিসম অন্তর ও ডি-মরগান',
          stage, c.q, c.ans, c.w,
          '$A\'\\cap C\' = U - (A\\cup C)$',
          c.why, [c.why], rng
        );
      },
    },
  ],
};
