import { createRng, randInt, shuffle } from '../rng';
import type { Question } from '../types';

export function generateSub10(seed: number): Question {
  const rng = createRng(seed);
  const a = randInt(rng, 1, 10);
  const b = randInt(rng, 0, a);
  const answer = a - b;

  const distractors = new Set<number>();
  while (distractors.size < 3) {
    const cand = randInt(rng, 0, 10);
    if (cand !== answer) distractors.add(cand);
  }
  const choices = shuffle(rng, [answer, ...distractors]).map(String);

  return {
    topic: 'sub10',
    prompt: `${a} - ${b} = ?`,
    visual: { kind: 'sub', a, b },
    choices,
    answer: String(answer)
  };
}
