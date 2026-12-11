import { describe, expect, it } from 'vitest';
import type { Entry } from '@/types';
import { applyMonthFilter, DEFAULT_FILTER, isFiltered, parseMonthFilter, writeMonthFilter } from '../filter';

const entry = (id: string, type: Entry['type'], amount: number, catId: string, date: string): Entry => ({
  id,
  type,
  amount,
  catId,
  note: '',
  date,
  createdAt: `${date}T10:00:00.000Z`,
});

const entries = [
  entry('a', 'out', 500, 'c1', '2026-11-02'),
  entry('b', 'out', 9000, 'c2', '2026-11-01'),
  entry('c', 'in', 100000, 'c9', '2026-11-03'),
];

describe('month filter', () => {
  it('round-trips through query parameters, leaving defaults out', () => {
    const filter = { type: 'out' as const, categories: ['c1', 'c2'], sort: 'big' as const };
    const params = writeMonthFilter(new URLSearchParams('key=2026-11'), filter);
    expect(params.toString()).toBe('key=2026-11&type=out&sort=big&cats=c1%2Cc2');
    expect(parseMonthFilter(params)).toEqual(filter);
    expect(writeMonthFilter(params, DEFAULT_FILTER).toString()).toBe('key=2026-11');
  });

  it('ignores unknown values', () => {
    expect(parseMonthFilter(new URLSearchParams('type=nope&sort=odd'))).toEqual(DEFAULT_FILTER);
  });

  it('filters by type and category, newest first by default', () => {
    expect(applyMonthFilter(entries, DEFAULT_FILTER).map((e) => e.id)).toEqual(['c', 'a', 'b']);
    expect(applyMonthFilter(entries, { ...DEFAULT_FILTER, type: 'out' }).map((e) => e.id)).toEqual([
      'a',
      'b',
    ]);
    expect(applyMonthFilter(entries, { ...DEFAULT_FILTER, categories: ['c2'] }).map((e) => e.id)).toEqual([
      'b',
    ]);
  });

  it('sorts by amount when asked', () => {
    expect(applyMonthFilter(entries, { ...DEFAULT_FILTER, sort: 'big' }).map((e) => e.id)).toEqual([
      'c',
      'b',
      'a',
    ]);
  });

  it('counts only type and categories as filtering', () => {
    expect(isFiltered({ ...DEFAULT_FILTER, sort: 'big' })).toBe(false);
    expect(isFiltered({ ...DEFAULT_FILTER, type: 'in' })).toBe(true);
  });
});
