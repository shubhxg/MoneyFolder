import { describe, expect, it } from 'vitest';
import type { Entry } from '@/types';
import { chartMonths, defaultInsightsMonth, distinctDays, monthInsights } from '../insights';

const NOW = new Date(2026, 11, 10); // 10 Dec 2026

const e = (id: string, type: Entry['type'], amount: number, catId: string, date: string): Entry => ({
  id,
  type,
  amount,
  catId,
  note: '',
  date,
  createdAt: `${date}T09:00:00.000Z`,
});

const entries = [
  e('1', 'out', 30000, 'food', '2026-12-01'),
  e('2', 'out', 10000, 'food', '2026-12-02'),
  e('3', 'out', 60000, 'fuel', '2026-12-03'),
  e('4', 'in', 500000, 'salary', '2026-11-01'),
  e('5', 'out', 20000, 'food', '2026-11-05'),
];

describe('insights', () => {
  it('counts distinct days', () => {
    expect(distinctDays(entries)).toBe(5);
  });

  it('charts the six months ending now', () => {
    expect(chartMonths(NOW)).toEqual(['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']);
  });

  it('defaults to this month only when it has spending', () => {
    expect(defaultInsightsMonth(entries, NOW)).toBe('2026-12');
    expect(
      defaultInsightsMonth(
        entries.filter((x) => x.date < '2026-12'),
        NOW,
      ),
    ).toBe('2026-11');
  });

  it('summarises the selected month', () => {
    const result = monthInsights(entries, '2026-12', NOW);
    expect(result.payments).toBe(3);
    expect(result.totalOut).toBe(100000);
    expect(result.perDay).toBe(10000); // ₹1,000 over 10 days so far
    expect(result.habit).toEqual({ catId: 'food', count: 2 });
    expect(result.top).toEqual([
      { catId: 'fuel', amount: 60000 },
      { catId: 'food', amount: 40000 },
    ]);
    expect(result.maxBar).toBe(500000);
  });

  it('uses the whole month for past months and handles no spending', () => {
    expect(monthInsights(entries, '2026-11', NOW).perDay).toBe(Math.round(20000 / 30));
    const empty = monthInsights([], '2026-10', NOW);
    expect(empty).toMatchObject({ payments: 0, perDay: 0, habit: null, top: [], totalOut: 0, maxBar: 1 });
  });
});
