import { describe, it, expect } from 'vitest';
import { generateSub10 } from '../src/generators/sub10';

describe('generateSub10', () => {
  it('同 seed 结果可复现', () => {
    expect(generateSub10(42)).toEqual(generateSub10(42));
  });

  it('不会出现负数结果（b <= a）', () => {
    for (let i = 0; i < 200; i++) {
      const q = generateSub10(i);
      const m = /^(\d+) - (\d+) = \?$/.exec(q.prompt);
      expect(m).not.toBeNull();
      const a = Number(m![1]);
      const b = Number(m![2]);
      expect(b).toBeLessThanOrEqual(a);
      expect(a - b).toBe(Number(q.answer));
      expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
    }
  });

  it('选项 4 个、唯一、含答案', () => {
    const q = generateSub10(3);
    expect(q.choices).toHaveLength(4);
    expect(new Set(q.choices).size).toBe(4);
    expect(q.choices).toContain(q.answer);
  });
});
