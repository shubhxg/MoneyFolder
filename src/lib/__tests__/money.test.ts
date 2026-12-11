import { describe, expect, it } from 'vitest';
import {
  formatCompact,
  formatEntryAmount,
  formatMoney,
  formatTypedAmount,
  parseAmountToPaise,
} from '../money';

describe('formatMoney', () => {
  it('uses Indian digit grouping and rounds totals', () => {
    expect(formatMoney(10266869, '₹')).toBe('₹1,02,669');
  });
  it('adds a minus for negative amounts and respects an explicit sign', () => {
    expect(formatMoney(-50000, '₹')).toBe('−₹500');
    expect(formatMoney(50000, '₹', { sign: '+' })).toBe('+₹500');
    expect(formatMoney(-50000, '₹', { sign: '' })).toBe('₹500');
  });
  it('keeps paise when exact', () => {
    expect(formatMoney(117882, '₹', { exact: true })).toBe('₹1,178.82');
    expect(formatMoney(42000, '₹', { exact: true })).toBe('₹420');
  });
});

describe('formatEntryAmount', () => {
  it('signs by direction', () => {
    expect(formatEntryAmount({ amount: 38500, type: 'in' }, '₹')).toBe('+₹385');
    expect(formatEntryAmount({ amount: 9000, type: 'out' }, '₹')).toBe('−₹90');
  });
});

describe('formatCompact', () => {
  it('shortens', () => {
    expect(formatCompact(95000, '₹')).toBe('₹950');
    expect(formatCompact(450000, '₹')).toBe('₹4.5k');
    expect(formatCompact(4620000, '₹')).toBe('₹46k');
    expect(formatCompact(12690000, '₹')).toBe('₹1.27L');
  });
});

describe('parseAmountToPaise', () => {
  it('reads user input', () => {
    expect(parseAmountToPaise('25,000')).toBe(2500000);
    expect(parseAmountToPaise('₹ 1,178.50')).toBe(117850);
    expect(parseAmountToPaise('')).toBe(0);
    expect(parseAmountToPaise('abc')).toBe(0);
  });
});

describe('formatTypedAmount', () => {
  it('groups while typing and keeps a trailing decimal', () => {
    expect(formatTypedAmount('102668')).toBe('1,02,668');
    expect(formatTypedAmount('12.')).toBe('12.');
    expect(formatTypedAmount('12.5')).toBe('12.5');
  });
});
