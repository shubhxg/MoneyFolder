import { describe, expect, it } from 'vitest';
import { createDefaultCategories } from '@/config/categories';
import { categoriesOfType } from '../categories';

describe('categoriesOfType', () => {
  it('keeps only the given type, ordered', () => {
    const shuffled = createDefaultCategories().reverse();
    const out = categoriesOfType(shuffled, 'out');
    expect(out.every((c) => c.type === 'out')).toBe(true);
    expect(out.map((c) => c.order)).toEqual([...out.map((c) => c.order)].sort((a, b) => a - b));
  });
});
