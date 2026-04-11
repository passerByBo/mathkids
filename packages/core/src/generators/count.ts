import { createRng, randInt, shuffle } from '../rng';
import type { Question } from '../types';

const EMOJIS = ['🐻', '🍎', '⭐', '🐟', '🌸', '🚗'];

export function generateCount(seed: number): Question {
  const rng = createRng(seed);
  const n = randInt(rng, 1, 10);
  const emoji = EMOJIS[randInt(rng, 0, EMOJIS.length - 1)]!;

  const distractors = new Set<number>();
  while (distractors.size < 3) {
    const cand = randInt(rng, 1, 10);
    if (cand !== n) distractors.add(cand);
  }
  const choices = shuffle(rng, [n, ...distractors]).map(String);

  return {
    topic: 'count',
    prompt: `数一数有多少个 ${emoji} ？`,
    visual: { kind: 'count', n, emoji },
    choices,
    answer: String(n)
  };
}
