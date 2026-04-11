import type { Question } from '../types';

export interface JudgeResult {
  correct: boolean;
}

export function judge(q: Question, userAnswer: string): JudgeResult {
  return { correct: q.answer === userAnswer };
}
