import { describe, expect, it } from 'vitest';
import type { Entry } from '@/types';
import { bloomForStreak, computeGarden, dailyLimit, monthGardenStats, plantForDay } from '../garden';

const out = (date: string, rupees: number): Entry => ({
  id: date + rupees,
  date,
  type: 'out',
  amount: rupees * 100,
  note: '',
  catId: 'c2',
  createdAt: `${date}T10:00:00Z`,
});

describe('garden', () => {
  it('spreads the budget over the month', () => {
    expect(dailyLimit(2500000, '2026-12')).toBe(80645); // ₹806.45
    expect(dailyLimit(0, '2026-12')).toBe(0);
  });

  it('grows rarer flowers with longer streaks', () => {
    expect([1, 2, 3, 4, 5, 9].map(bloomForStreak)).toEqual([
      'daisy',
      'tulip',
      'sunflower',
      'lavender',
      'golden',
      'golden',
    ]);
  });

  it('blooms under the limit, wilts over it, leaves seeds for unlogged days and resets the streak', () => {
    const now = new Date(2026, 10, 8); // 8 Nov 2026
    const entries = [
      out('2026-11-01', 100),
      out('2026-11-02', 100),
      out('2026-11-03', 5000),
      out('2026-11-05', 50),
      out('2026-11-06', 50),
      out('2026-11-08', 10),
    ];
    const g = computeGarden(entries, 2500000, now); // limit ≈ ₹833/day
    expect(g.get('2026-11-01')).toMatchObject({ state: 'bloom', streak: 1 });
    expect(g.get('2026-11-02')).toMatchObject({ state: 'bloom', streak: 2 });
    expect(g.get('2026-11-03')).toMatchObject({ state: 'wilt', streak: 0 });
    expect(g.get('2026-11-04')).toMatchObject({ state: 'seed' });
    expect(g.get('2026-11-06')).toMatchObject({ state: 'bloom', streak: 2 });
    expect(g.get('2026-11-07')).toMatchObject({ state: 'seed' });
    expect(g.get('2026-11-08')).toMatchObject({ state: 'today', streak: 0 });
    expect(g.has('2026-11-09')).toBe(false);
    expect(plantForDay(g.get('2026-11-02'))).toBe('tulip');
    expect(plantForDay(undefined)).toBe('none');
  });

  it('marks today as wilted once over the limit', () => {
    const g = computeGarden([out('2026-11-08', 900)], 2500000, new Date(2026, 10, 8));
    expect(g.get('2026-11-08')).toMatchObject({ state: 'wilt' });
  });

  it('carries the streak across months', () => {
    const now = new Date(2026, 11, 2);
    const g = computeGarden([out('2026-11-30', 10), out('2026-12-01', 10)], 2500000, now);
    expect(g.get('2026-12-01')).toMatchObject({ state: 'bloom', streak: 2 });
  });

  it('summarises a month', () => {
    const now = new Date(2026, 10, 30);
    const entries = [
      out('2026-11-01', 10),
      out('2026-11-02', 10),
      out('2026-11-03', 10),
      out('2026-11-04', 5000),
    ];
    const stats = monthGardenStats(computeGarden(entries, 2500000, now), '2026-11');
    expect(stats).toMatchObject({ blooms: 3, wilted: 1, bestStreak: 3 });
  });
});
