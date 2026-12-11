import type { Sticker, StickerKind } from '@/types';

const EDGE = 4;

/** Keeps a sticker's centre inside the card, with a small margin. */
export const clampPercent = (value: number): number => Math.min(100 - EDGE, Math.max(EDGE, value));

/** Converts a pointer position to card-relative percentages. */
export function pointToPercent(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
): { x: number; y: number } {
  return {
    x: clampPercent(((clientX - rect.left) / rect.width) * 100),
    y: clampPercent(((clientY - rect.top) / rect.height) * 100),
  };
}

/** A new sticker lands in the lower right of the folder with a slight random tilt. */
export function createSticker(kind: StickerKind, id: string, random: () => number = Math.random): Sticker {
  return {
    id,
    kind,
    x: 60 + random() * 26,
    y: 50 + random() * 30,
    r: Math.round(random() * 24 - 12),
  };
}

/** Where a home-card sticker sits on the larger folder at the top of a month page. */
export const heroPosition = (sticker: Pick<Sticker, 'x' | 'y'>): { left: number; top: number } => ({
  left: Number((62 + sticker.x * 0.3).toFixed(1)),
  top: Number((30 + sticker.y * 0.55).toFixed(1)),
});

/** Pointer travel (px) before a press becomes a drag rather than a tap. */
export const DRAG_THRESHOLD_PX = 5;
