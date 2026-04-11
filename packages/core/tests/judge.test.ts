import { describe, it, expect } from 'vitest';
import { judge } from '../src/scoring/judge';
import type { Question } from '../src/types';

const q: Question = {
  topic: 'add10',
  prompt: '1 + 2 = ?',
  choices: ['2', '3', '4', '5'],
  answer: '3'
};

describe('judge', () => {
  it('答对返回 correct=true', () => {
    expect(judge(q, '3').correct).toBe(true);
  });
  it('答错返回 correct=false', () => {
    expect(judge(q, '4').correct).toBe(false);
  });
  it('空字符串不算对', () => {
    expect(judge(q, '').correct).toBe(false);
  });
});
