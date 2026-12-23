import type { GeneratedQuestion, QuizExplanation, SmartStage } from '../types';

export interface StaticMcqSpec {
  id: string;
  formulaIndex?: number;
  formulaLabel: string;
  sourceTag: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: QuizExplanation;
}

export function buildStaticDeck(
  typeId: number,
  prefix: string,
  specs: readonly StaticMcqSpec[]
): GeneratedQuestion[] {
  return specs.map((spec, idx) => ({
    signature: `${prefix}-t${typeId}-${spec.id}`,
    typeId,
    formulaIndex: spec.formulaIndex ?? idx,
    formulaLabel: spec.formulaLabel,
    sourceTag: spec.sourceTag,
    prompt: `${spec.prompt} [${spec.sourceTag}]`,
    options: [...spec.options],
    correctIndex: spec.correctIndex,
    explanation: {
      formulaUsed: spec.explanation.formulaUsed,
      whyThisValue: spec.explanation.whyThisValue,
      steps: [...spec.explanation.steps],
    },
  }));
}

export function pickOne<T>(items: readonly T[], rng: () => number): T {
  const idx = Math.floor(rng() * items.length);
  return items[Math.min(items.length - 1, Math.max(0, idx))];
}

export function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface SmartMcqInput {
  signature: string;
  typeId: number;
  formulaIndex: number;
  formulaLabel: string;
  prompt: string;
  correct: string;
  distractors: readonly string[];
  explanation: QuizExplanation;
  rng: () => number;
  stage: SmartStage;
}

/**
 * Guarantees 4 unique options, shuffles deterministically with `rng`,
 * and returns a clean `GeneratedQuestion` with stage-tagged unique signature.
 */
export function buildSmartMcq(input: SmartMcqInput): GeneratedQuestion {
  const uniqueWrong: string[] = [];
  const seen = new Set<string>([input.correct]);
  for (const d of input.distractors) {
    if (d && !seen.has(d)) {
      seen.add(d);
      uniqueWrong.push(d);
      if (uniqueWrong.length === 3) break;
    }
  }
  // Safety fallback (should never trigger with proper distractors)
  let pad = 1;
  while (uniqueWrong.length < 3) {
    const candidate = `$${pad + 97}$`;
    if (!seen.has(candidate)) {
      seen.add(candidate);
      uniqueWrong.push(candidate);
    }
    pad++;
  }

  const options = shuffleWithRng([input.correct, ...uniqueWrong], input.rng);
  const correctIndex = options.indexOf(input.correct);

  return {
    signature: `${input.signature}-${input.stage}-${Math.floor(input.rng() * 1e6)}`,
    typeId: input.typeId,
    formulaIndex: input.formulaIndex,
    formulaLabel: input.formulaLabel,
    prompt: input.prompt,
    options,
    correctIndex,
    explanation: {
      formulaUsed: input.explanation.formulaUsed,
      whyThisValue: input.explanation.whyThisValue,
      steps: [...input.explanation.steps],
    },
  };
}
