import { describe, it, expect } from 'vitest';
import { generateQuestion, nextQuestion } from '../src/session/flow';

describe('generateQuestion', () => {
  it('可根据 topic 分派到对应生成器', () => {
    expect(generateQuestion('add10', 1).topic).toBe('add10');
    expect(generateQuestion('sub10', 1).topic).toBe('sub10');
    expect(generateQuestion('compare', 1).topic).toBe('compare');
    expect(generateQuestion('count', 1).topic).toBe('count');
  });

  it('同 topic + 同 seed 可复现', () => {
    expect(generateQuestion('add10', 42)).toEqual(generateQuestion('add10', 42));
  });
});

describe('nextQuestion', () => {
  it('返回对应 topic 的题目', () => {
    const q = nextQuestion('compare', []);
    expect(q.topic).toBe('compare');
  });
});
