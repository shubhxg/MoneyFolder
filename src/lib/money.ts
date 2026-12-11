import type { Entry, Paise } from '@/types';

export type Sign = '+' | '−' | '';

export interface FormatOptions {
  /** Explicit sign. When omitted, negative amounts get "−" and others none. */
  sign?: Sign;
  /** Keep paise (2 decimals) instead of rounding to whole units. */
  exact?: boolean;
}

/**
 * Formats paise with Indian digit grouping, e.g. 10266800 → "₹1,02,668".
 * Totals round to whole units; single entries can be shown exactly.
 */
export function formatMoney(amount: Paise, currency: string, opts: FormatOptions = {}): string {
  const units = Math.abs(amount) / 100;
  const value = opts.exact ? units : Math.round(units);
  const text = value.toLocaleString('en-IN', {
    minimumFractionDigits: opts.exact && value % 1 ? 2 : 0,
    maximumFractionDigits: 2,
  });
  const sign = opts.sign ?? (amount < 0 ? '−' : '');
  return `${sign}${currency}${text}`;
}

/** Short form for tight spaces: ₹950, ₹4.5k, ₹45k, ₹1.27L. */
export function formatCompact(amount: Paise, currency: string): string {
  const v = amount / 100;
  if (v >= 100000) return `${currency}${(v / 100000).toFixed(2)}L`;
  if (v >= 1000) return `${currency}${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k`;
  return `${currency}${Math.round(v)}`;
}

/** An entry's amount with its direction: "+₹385" or "−₹1,178.82". */
export const formatEntryAmount = (entry: Pick<Entry, 'amount' | 'type'>, currency: string): string =>
  formatMoney(entry.amount, currency, { sign: entry.type === 'in' ? '+' : '−', exact: true });

/** Parses user text like "25,000" or "₹ 1,178.50" into paise. Returns 0 when not a positive number. */
export function parseAmountToPaise(text: string): Paise {
  const value = parseFloat(String(text).replace(/[^\d.]/g, ''));
  return Number.isFinite(value) && value > 0 ? Math.round(value * 100) : 0;
}

/** Formats a keypad string ("12345.5") with grouping while typing ("12,345.5"). */
export function formatTypedAmount(raw: string): string {
  const [int = '0', dec] = raw.split('.');
  const grouped = Number(int || '0').toLocaleString('en-IN');
  return dec !== undefined ? `${grouped}.${dec}` : grouped;
}
