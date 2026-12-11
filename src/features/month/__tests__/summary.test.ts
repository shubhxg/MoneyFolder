import { describe, expect, it } from 'vitest';
import { summarizeMonth } from '../summary';

const stats = (inn: number, out: number, count = 1) => ({ in: inn, out, count, net: inn - out });

describe('summarizeMonth', () => {
  it('labels an empty current month and an empty past month differently', () => {
    expect(summarizeMonth(stats(0, 0, 0), true)).toEqual({ label: 'This month', amount: 0, tone: 'neutral' });
    expect(summarizeMonth(stats(0, 0, 0), false).label).toBe('Empty');
  });

  it('treats break-even as saved', () => {
    expect(summarizeMonth(stats(500, 500), false)).toEqual({ label: 'Saved', amount: 0, tone: 'saved' });
  });

  it('reports overspending as a positive amount', () => {
    expect(summarizeMonth(stats(100, 900), false)).toEqual({ label: 'Overspent', amount: 800, tone: 'over' });
  });
});
