import { describe, expect, it } from 'vitest';
import type { Deposit } from '@/types';
import { byNewestDeposit, depositTotal, depositTotalInYear } from '../deposits';

const d = (id: string, amount: number, date: string, createdAt = 'a'): Deposit => ({
  id,
  amount,
  date,
  note: '',
  createdAt,
});

const deposits = [
  d('a', 8_500_000, '2026-06-03'),
  d('b', 9_000_000, '2026-11-10'),
  d('c', 100_000, '2025-12-30'),
];

describe('deposits', () => {
  it('totals all deposits and per year', () => {
    expect(depositTotal(deposits)).toBe(17_600_000);
    expect(depositTotalInYear(deposits, '2026')).toBe(17_500_000);
    expect(depositTotal([])).toBe(0);
  });

  it('sorts newest first, then by when it was added', () => {
    const sameDay = [d('x', 1, '2026-11-20', '1'), d('y', 1, '2026-11-20', '2')];
    expect([...deposits, ...sameDay].sort(byNewestDeposit).map((x) => x.id)).toEqual([
      'y',
      'x',
      'b',
      'a',
      'c',
    ]);
  });
});
