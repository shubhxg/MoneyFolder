import { describe, expect, it } from 'vitest';
import { budgetProgress } from '../budgets';

describe('budgetProgress', () => {
  it('reports what is left while under the limit', () => {
    expect(budgetProgress(6000, 10000)).toEqual({
      spent: 6000,
      limit: 10000,
      over: false,
      remaining: 4000,
      ratio: 0.6,
    });
  });

  it('reports the overshoot and caps the bar when over', () => {
    expect(budgetProgress(15000, 10000)).toMatchObject({ over: true, remaining: 5000, ratio: 1 });
  });

  it('counts exactly on the limit as not over', () => {
    expect(budgetProgress(10000, 10000).over).toBe(false);
  });
});
