import { describe, it, expect } from 'vitest';
import { generateCompare } from '../src/generators/compare';

describe('generateCompare', () => {
  it('同 seed 可复现', () => {
    expect(generateCompare(42)).toEqual(generateCompare(42));
  });

  it('答案必须是 >、<、= 之一', () => {
    for (let i = 0; i < 200; i++) {
      const q = generateCompare(i);
      expect(['>', '<', '=']).toContain(q.answer);
    }
  });

  it('答案与题干数字关系一致', () => {
    for (let i = 0; i < 200; i++) {
      const q = generateCompare(i);
      const m = /^(\d+) \? (\d+)$/.exec(q.prompt);
      expect(m).not.toBeNull();
      const a = Number(m![1]);
      const b = Number(m![2]);
      const expected = a > b ? '>' : a < b ? '<' : '=';
      expect(q.answer).toBe(expected);
    }
  });

  it('选项固定为 [>, <, =]（任意顺序）', () => {
    const q = generateCompare(5);
    expect([...q.choices].sort()).toEqual(['<', '=', '>']);
  });
});
