import type { Deposit, Paise } from '@/types';

/** Newest first: by date, then by when it was added. */
export const byNewestDeposit = (a: Deposit, b: Deposit): number =>
  b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);

export const depositTotal = (deposits: readonly Deposit[]): Paise =>
  deposits.reduce((sum, d) => sum + d.amount, 0);

/** Total put into FDs during one calendar year (`'2026'`). */
export const depositTotalInYear = (deposits: readonly Deposit[], year: string): Paise =>
  depositTotal(deposits.filter((d) => d.date.startsWith(year)));
