import { describe, expect, it } from 'vitest';
import type { GardenDay } from '@/lib/garden';
import { dayTitle, nextBloomName, plotDescription } from '../describe';

const day = (state: GardenDay['state'], streak = 0): GardenDay => ({ state, streak, spent: 0, limit: 1000 });

describe('garden descriptions', () => {
  it('names blooms by streak', () => {
    expect(plotDescription(day('bloom', 1))).toBe('Daisy, 1-day streak');
    expect(dayTitle(day('bloom', 5))).toBe('Golden bloom bloomed');
  });

  it('describes the other states', () => {
    expect(plotDescription(undefined)).toBe('not yet');
    expect(plotDescription(day('seed'))).toBe('seed, nothing logged');
    expect(dayTitle(day('wilt'))).toBe('This one wilted');
    expect(dayTitle(day('today'))).toBe('Growing today');
  });

  it('predicts tonight’s flower from the running streak', () => {
    expect(nextBloomName(day('today', 0))).toBe('daisy');
    expect(nextBloomName(day('today', 2))).toBe('sunflower');
  });
});
