import { describe, it, expect } from 'vitest';
import { generateCount } from '../src/generators/count';

describe('generateCount', () => {
  it('同 seed 可复现', () => {
    expect(generateCount(42)).toEqual(generateCount(42));
  });

  it('visual 含 n 和 emoji，答案等于 n', () => {
    for (let i = 0; i < 100; i++) {
      const q = generateCount(i);
      expect(q.visual?.kind).toBe('count');
      if (q.visual?.kind === 'count') {
        expect(Number(q.answer)).toBe(q.visual.n);
        expect(q.visual.n).toBeGreaterThanOrEqual(1);
        expect(q.visual.n).toBeLessThanOrEqual(10);
        expect(q.visual.emoji.length).toBeGreaterThan(0);
      }
    }
  });

  it('选项 4 个、唯一、含答案', () => {
    const q = generateCount(11);
    expect(q.choices).toHaveLength(4);
    expect(new Set(q.choices).size).toBe(4);
    expect(q.choices).toContain(q.answer);
  });
});
