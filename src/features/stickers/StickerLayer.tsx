'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { Icon } from '@/components/icons/Icon';
import { stickerName } from '@/config/stickers';
import { heroPosition } from '@/lib/stickers';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { MonthKey, Sticker } from '@/types';
import { StickerArt } from './StickerArt';
import { useStickerDrag } from './useStickerDrag';
import styles from './Stickers.module.css';

const placement = (left: number, top: number, rotation: number): CSSProperties =>
  ({ left: `${left}%`, top: `${top}%`, '--rot': `${rotation}deg` }) as CSSProperties;

interface EditableItemProps {
  sticker: Sticker;
  size: number;
  selected: boolean;
  onSelect(selected: boolean): void;
  onMove(x: number, y: number): void;
  onRemove(): void;
}

function EditableSticker({ sticker, size, selected, onSelect, onMove, onRemove }: EditableItemProps) {
  const { dragging, livePosition, handlers } = useStickerDrag({
    onMove: ({ x, y }) => onMove(x, y),
    onTap: () => onSelect(!selected),
  });
  const { x, y } = livePosition ?? sticker;
  const name = stickerName(sticker.kind);
  return (
    <span
      data-sticker
      className={[styles.sticker, styles.outlined, dragging && styles.dragging, selected && styles.selected]
        .filter(Boolean)
        .join(' ')}
      style={placement(x, y, sticker.r)}
    >
      <button
        type="button"
        className={styles.hit}
        aria-label={`${name} sticker`}
        aria-pressed={selected}
        // Pointer taps are handled by the drag hook; this only catches keyboard activation.
        onClick={(event) => event.detail === 0 && onSelect(!selected)}
        {...handlers}
      >
        <StickerArt kind={sticker.kind} size={size} />
      </button>
      {selected && (
        <button
          type="button"
          className={styles.remove}
          aria-label={`Remove ${name} sticker`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
        >
          <Icon name="close" size={12} strokeWidth={2.4} />
        </button>
      )}
    </span>
  );
}

/** Draggable, removable stickers over a month card. Must sit inside a positioned card. */
export function StickerLayer({
  month,
  stickers,
  size = 40,
}: {
  month: MonthKey;
  stickers: readonly Sticker[];
  size?: number;
}) {
  const { updateMonthStickers } = useDataActions();
  const toast = useToast();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Tapping anywhere else clears the selection.
  useEffect(() => {
    if (!selectedId) return;
    const onDown = (event: PointerEvent) => {
      if (!(event.target as Element | null)?.closest('[data-sticker]')) setSelectedId(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [selectedId]);

  const move = (id: string, x: number, y: number) =>
    updateMonthStickers(month, (list) => list.map((s) => (s.id === id ? { ...s, x, y } : s)));

  const remove = async (sticker: Sticker) => {
    setSelectedId(null);
    const index = stickers.findIndex((s) => s.id === sticker.id);
    await updateMonthStickers(month, (list) => list.filter((s) => s.id !== sticker.id));
    toast({
      title: 'Sticker removed',
      subtitle: stickerName(sticker.kind),
      undo: () =>
        updateMonthStickers(month, (list) => {
          const next = list.slice();
          next.splice(Math.min(index, next.length), 0, sticker);
          return next;
        }),
    });
  };

  return (
    <div className={styles.layer} data-sticker-area>
      {stickers.map((sticker) => (
        <EditableSticker
          key={sticker.id}
          sticker={sticker}
          size={size}
          selected={selectedId === sticker.id}
          onSelect={(on) => setSelectedId(on ? sticker.id : null)}
          onMove={(x, y) => move(sticker.id, x, y)}
          onRemove={() => remove(sticker)}
        />
      ))}
    </div>
  );
}

/** Non-interactive stickers on the large folder at the top of a month page. */
export function HeroStickers({ stickers }: { stickers: readonly Sticker[] }) {
  return (
    <div className={styles.layer} aria-hidden="true">
      {stickers.map((sticker) => {
        const { left, top } = heroPosition(sticker);
        return (
          <span
            key={sticker.id}
            className={[styles.sticker, styles.outlined, styles.static].join(' ')}
            style={placement(left, top, sticker.r)}
          >
            <StickerArt kind={sticker.kind} size={44} />
          </span>
        );
      })}
    </div>
  );
}
