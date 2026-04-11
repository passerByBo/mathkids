import { createRng, randInt, shuffle } from '../rng';
import type { Question } from '../types';

export function generateCompare(seed: number): Question {
  const rng = createRng(seed);
  const a = randInt(rng, 0, 20);
  const b = randInt(rng, 0, 20);
  const answer = a > b ? '>' : a < b ? '<' : '=';

  return {
    topic: 'compare',
    prompt: `${a} ? ${b}`,
    visual: { kind: 'compare', a, b },
    choices: shuffle(rng, ['>', '<', '=']),
    answer
  };
}
