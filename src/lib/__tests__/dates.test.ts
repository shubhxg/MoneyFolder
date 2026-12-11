import { describe, expect, it } from 'vitest';
import {
  addMonths,
  daysInMonth,
  defaultDayFor,
  greetingDateLabel,
  longDateLabel,
  monthName,
  mondayOffset,
  parseDayKey,
  relativeDayLabel,
  toDayKey,
} from '../dates';

describe('dates', () => {
  it('round-trips day keys in local time', () => {
    expect(toDayKey(parseDayKey('2026-11-07'))).toBe('2026-11-07');
  });
  it('adds months across years', () => {
    expect(addMonths('2026-12', 1)).toBe('2027-01');
    expect(addMonths('2026-01', -1)).toBe('2025-12');
    expect(addMonths('2026-11', -5)).toBe('2026-06');
  });
  it('knows month lengths', () => {
    expect(daysInMonth('2026-02')).toBe(28);
    expect(daysInMonth('2028-02')).toBe(29);
    expect(daysInMonth('2026-12')).toBe(31);
  });
  it('computes the Monday-first offset', () => {
    expect(mondayOffset('2026-11')).toBe(6); // 1 Nov 2026 is a Sunday
    expect(mondayOffset('2026-12')).toBe(1); // 1 Dec 2026 is a Tuesday
  });
  it('names months, adding the year when not the current one', () => {
    const now = new Date(2026, 11, 11);
    expect(monthName('2026-11', { now })).toBe('November');
    expect(monthName('2025-11', { now })).toBe('November 2025');
    expect(monthName('2026-11', { now, withYear: true })).toBe('November 2026');
  });
  it('labels today and yesterday', () => {
    const now = new Date(2026, 11, 11);
    expect(relativeDayLabel('2026-12-11', now)).toBe('Today');
    expect(relativeDayLabel('2026-12-10', now)).toBe('Yesterday');
    expect(relativeDayLabel('2026-11-07', now)).toBe('Sat, 7 Nov');
  });
  it('formats long and greeting dates identically on every platform', () => {
    expect(longDateLabel('2026-11-07')).toBe('Sat, 7 Nov 2026');
    expect(greetingDateLabel(new Date(2026, 11, 10))).toBe('Thursday, 10 Dec');
  });
});

describe('defaultDayFor', () => {
  it('uses today for the current month and the 1st otherwise', () => {
    const now = new Date(2026, 11, 12);
    expect(defaultDayFor('2026-12', now)).toBe('2026-12-12');
    expect(defaultDayFor('2026-11', now)).toBe('2026-11-01');
  });
});
