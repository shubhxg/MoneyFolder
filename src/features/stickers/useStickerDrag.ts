'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { DRAG_THRESHOLD_PX, pointToPercent } from '@/lib/stickers';

/** Attribute marking the element stickers are positioned against (`<div data-sticker-area>`). */
const STICKER_AREA_ATTR = 'data-sticker-area';

interface Position {
  x: number;
  y: number;
}

interface DragHandlers {
  /** Called once when a drag ends, with the final card-relative position. */
  onMove(position: Position): void;
  /** Called when the press ended without moving: a tap. */
  onTap?(): void;
}

/**
 * Pointer handling for one sticker. The sticker follows the pointer inside the closest
 * element marked with STICKER_AREA_ATTR; a press that barely moves counts as a tap.
 */
export function useStickerDrag({ onMove, onTap }: DragHandlers) {
  const [livePosition, setLivePosition] = useState<Position | null>(null);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number; rect: DOMRect; moved: boolean } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    const container = event.currentTarget.closest(`[${STICKER_AREA_ATTR}]`);
    if (!container) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = {
      x: event.clientX,
      y: event.clientY,
      rect: container.getBoundingClientRect(),
      moved: false,
    };
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const s = start.current;
    if (!s) return;
    if (!s.moved && Math.hypot(event.clientX - s.x, event.clientY - s.y) < DRAG_THRESHOLD_PX) return;
    s.moved = true;
    setLivePosition(pointToPercent(event.clientX, event.clientY, s.rect));
  };

  const finish = () => {
    const s = start.current;
    start.current = null;
    setDragging(false);
    if (!s) return;
    if (s.moved && livePosition) onMove(livePosition);
    else if (!s.moved) onTap?.();
    setLivePosition(null);
  };

  return {
    dragging,
    livePosition,
    handlers: { onPointerDown, onPointerMove, onPointerUp: finish, onPointerCancel: finish },
  };
}
