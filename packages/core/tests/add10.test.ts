import { describe, it, expect } from 'vitest';
import { generateAdd10 } from '../src/generators/add10';

describe('generateAdd10', () => {
  it('同 seed 结果可复现', () => {
    expect(generateAdd10(42)).toEqual(generateAdd10(42));
  });

  it('topic 为 add10', () => {
    expect(generateAdd10(1).topic).toBe('add10');
  });

  it('答案为两加数之和且在 0..10', () => {
    for (let i = 0; i < 200; i++) {
      const q = generateAdd10(i);
      const m = /^(\d+) \+ (\d+) = \?$/.exec(q.prompt);
      expect(m).not.toBeNull();
      const a = Number(m![1]);
      const b = Number(m![2]);
      expect(a + b).toBe(Number(q.answer));
      expect(Number(q.answer)).toBeLessThanOrEqual(10);
      expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
    }
  });

  it('选项有 4 个、唯一，且包含正确答案', () => {
    for (let i = 0; i < 50; i++) {
      const q = generateAdd10(i);
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      expect(q.choices).toContain(q.answer);
    }
  });

  it('visual 为 apples 类型', () => {
    const q = generateAdd10(9);
    expect(q.visual?.kind).toBe('apples');
  });
});
