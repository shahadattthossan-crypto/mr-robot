import type { GeneratedQuestion } from '../types';

export interface PracticeDeckState {
  round: number;
  deck: GeneratedQuestion[];
  currentIndex: number;
  wrongQueue: GeneratedQuestion[];
  roundCorrect: number;
  roundWrong: number;
  completed: boolean;
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleQuestionOptions(
  q: GeneratedQuestion,
  rng: () => number = Math.random
): GeneratedQuestion {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
  const shuffled = shuffleArray(indexed, rng);
  const nextCorrect = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...q,
    options: shuffled.map((item) => item.text),
    correctIndex: nextCorrect >= 0 ? nextCorrect : 0,
  };
}

export function createInitialPracticeDeck(
  fullDeck: readonly GeneratedQuestion[],
  masteredSignatures: readonly string[],
  rng: () => number = Math.random
): PracticeDeckState {
  if (fullDeck.length === 0) {
    return {
      round: 1,
      deck: [],
      currentIndex: 0,
      wrongQueue: [],
      roundCorrect: 0,
      roundWrong: 0,
      completed: true,
    };
  }

  const masteredSet = new Set(masteredSignatures);
  const unmastered = fullDeck.filter((q) => !masteredSet.has(q.signature));
  const targetPool = unmastered.length > 0 ? unmastered : [...fullDeck];
  const preparedDeck = shuffleArray(targetPool, rng).map((q) => shuffleQuestionOptions(q, rng));

  return {
    round: 1,
    deck: preparedDeck,
    currentIndex: 0,
    wrongQueue: [],
    roundCorrect: 0,
    roundWrong: 0,
    completed: false,
  };
}

export function enqueueWrongQuestion(
  wrongQueue: readonly GeneratedQuestion[],
  question: GeneratedQuestion
): GeneratedQuestion[] {
  if (wrongQueue.some((item) => item.signature === question.signature)) {
    return [...wrongQueue];
  }
  return [...wrongQueue, question];
}

export function advancePracticeDeck(
  state: PracticeDeckState,
  rng: () => number = Math.random
): PracticeDeckState {
  const nextIndex = state.currentIndex + 1;
  if (nextIndex < state.deck.length) {
    return {
      ...state,
      currentIndex: nextIndex,
    };
  }

  if (state.wrongQueue.length > 0) {
    const revisionDeck = shuffleArray(state.wrongQueue, rng).map((q) =>
      shuffleQuestionOptions(q, rng)
    );
    return {
      round: state.round + 1,
      deck: revisionDeck,
      currentIndex: 0,
      wrongQueue: [],
      roundCorrect: 0,
      roundWrong: 0,
      completed: false,
    };
  }

  return {
    ...state,
    completed: true,
  };
}
