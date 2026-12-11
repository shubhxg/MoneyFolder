import { describe, expect, it } from 'vitest';
import type { Entry } from '@/types';
import { exportRanges } from '../ranges';

const at = (date: string) => ({ date }) as Entry;
const NOW = new Date(2026, 11, 12);

describe('exportRanges', () => {
  const ranges = Object.fromEntries(exportRanges(NOW).map((r) => [r.id, r]));

  it('describes each range', () => {
    expect(ranges.six?.description).toBe('Jul–Dec');
    expect(ranges.last?.description).toBe('November');
  });

  it('selects the right months', () => {
    expect(ranges.this?.includes(at('2026-12-01'))).toBe(true);
    expect(ranges.this?.includes(at('2026-11-30'))).toBe(false);
    expect(ranges.last?.includes(at('2026-11-30'))).toBe(true);
    expect(ranges.six?.includes(at('2026-07-01'))).toBe(true);
    expect(ranges.six?.includes(at('2026-06-30'))).toBe(false);
    expect(ranges.all?.includes(at('2001-01-01'))).toBe(true);
  });
});
