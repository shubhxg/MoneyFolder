import { describe, expect, it } from 'vitest';
import { clampPercent, createSticker, heroPosition, pointToPercent } from '../stickers';

describe('stickers', () => {
  it('clamps positions to the 4–96% band', () => {
    expect(clampPercent(-20)).toBe(4);
    expect(clampPercent(50)).toBe(50);
    expect(clampPercent(140)).toBe(96);
  });

  it('converts pointer coordinates to card percentages', () => {
    const rect = { left: 100, top: 200, width: 200, height: 100 };
    expect(pointToPercent(200, 250, rect)).toEqual({ x: 50, y: 50 });
    expect(pointToPercent(0, 0, rect)).toEqual({ x: 4, y: 4 });
  });

  it('places new stickers in the lower right with a small tilt', () => {
    expect(createSticker('cat', 'a', () => 0)).toEqual({ id: 'a', kind: 'cat', x: 60, y: 50, r: -12 });
    expect(createSticker('cat', 'b', () => 0.999)).toMatchObject({ r: 12 });
  });

  it('maps card positions onto the month hero folder like v1', () => {
    expect(heroPosition({ x: 50, y: 50 })).toEqual({ left: 77, top: 57.5 });
  });
});
