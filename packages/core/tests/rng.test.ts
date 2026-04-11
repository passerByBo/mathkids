import { describe, it, expect } from 'vitest';
import { createRng, randInt, shuffle } from '../src/rng';

describe('createRng', () => {
  it('同一个 seed 产出同一序列（可复现）', () => {
    const r1 = createRng(42);
    const r2 = createRng(42);
    const s1 = [r1(), r1(), r1()];
    const s2 = [r2(), r2(), r2()];
    expect(s1).toEqual(s2);
  });

  it('输出落在 [0, 1) 区间', () => {
    const r = createRng(1);
    for (let i = 0; i < 200; i++) {
      const v = r();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});

describe('randInt', () => {
  it('始终落在 [min, max] 闭区间', () => {
    const r = createRng(7);
    for (let i = 0; i < 500; i++) {
      const v = randInt(r, 3, 9);
      expect(v).toBeGreaterThanOrEqual(3);
      expect(v).toBeLessThanOrEqual(9);
      expect(Number.isInteger(v)).toBe(true);
    }
  });
});

describe('shuffle', () => {
  it('不改变原数组，返回新数组', () => {
    const r = createRng(5);
    const arr = [1, 2, 3, 4];
    const out = shuffle(r, arr);
    expect(arr).toEqual([1, 2, 3, 4]);
    expect(out).toHaveLength(4);
    expect([...out].sort()).toEqual([1, 2, 3, 4]);
  });
});
