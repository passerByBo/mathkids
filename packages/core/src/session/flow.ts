import {
  generateAdd10,
  generateSub10,
  generateCompare,
  generateCount
} from '../generators';
import type { Question, Topic } from '../types';

export function generateQuestion(topic: Topic, seed: number): Question {
  switch (topic) {
    case 'add10':
      return generateAdd10(seed);
    case 'sub10':
      return generateSub10(seed);
    case 'compare':
      return generateCompare(seed);
    case 'count':
      return generateCount(seed);
  }
}

/** 客户端用：基于 history 长度 + 当前时间戳造 seed，避免连续相同 */
export function nextQuestion(topic: Topic, history: readonly Question[]): Question {
  const seed = Date.now() + history.length * 1_000_003;
  return generateQuestion(topic, seed);
}
