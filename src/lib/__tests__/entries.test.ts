import { describe, expect, it } from 'vitest';
import type { Entry } from '@/types';
import { groupByDay, monthKeys, monthStats, searchEntries } from '../entries';

const e = (id: string, date: string, type: 'in' | 'out', amount: number, note = '', catId = 'c2'): Entry => ({
  id,
  date,
  type,
  amount,
  note,
  catId,
  createdAt: `${date}T10:00:00.000Z`,
});

const sample = [
  e('1', '2026-11-06', 'in', 10266800, 'Salary', 'c13'),
  e('2', '2026-11-22', 'out', 9000, 'Chai Sutta Bar'),
  e('3', '2026-11-22', 'in', 38500, 'Shilpi Verma', 'c15'),
  e('4', '2026-10-18', 'out', 9700000, 'Pushpa Automotive', 'c12'),
];

describe('entries', () => {
  it('summarises a month', () => {
    expect(monthStats(sample, '2026-11')).toEqual({ in: 10305300, out: 9000, count: 3, net: 10296300 });
  });
  it('lists months newest first and always includes the current one', () => {
    expect(monthKeys(sample, new Date(2026, 11, 11))).toEqual(['2026-12', '2026-11', '2026-10']);
  });
  it('groups by day with a net per day', () => {
    const groups = groupByDay(sample.filter((x) => x.date.startsWith('2026-11')));
    expect(groups.map((g) => g.day)).toEqual(['2026-11-22', '2026-11-06']);
    expect(groups[0]?.net).toBe(29500);
  });
  it('searches notes, category names and amounts', () => {
    const name = (id: string) => (id === 'c2' ? 'Café' : 'Other');
    expect(searchEntries(sample, 'chai', name).map((x) => x.id)).toEqual(['2']);
    expect(searchEntries(sample, 'café', name).map((x) => x.id)).toEqual(['2']);
    expect(searchEntries(sample, '385', name).map((x) => x.id)).toEqual(['3']);
    expect(searchEntries(sample, '   ', name)).toEqual([]);
  });
});
