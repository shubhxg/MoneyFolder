'use client';

import { useState, type CSSProperties } from 'react';
import { Folder, FolderLabel, FolderValue } from '@/components/folder/Folder';
import { Card } from '@/components/ui/Card';
import { folderColorFor } from '@/config/folders';
import { useMoney } from '@/hooks/useMoney';
import { currentMonthKey, monthName } from '@/lib/dates';
import { AddStickerButton } from '@/features/stickers/AddStickerButton';
import { StickerArt } from '@/features/stickers/StickerArt';
import { useStickerDrag } from '@/features/stickers/useStickerDrag';
import stickerStyles from '@/features/stickers/Stickers.module.css';
import type { StickerKind } from '@/types';
import styles from './StickerDemo.module.css';

interface DemoSticker {
  kind: StickerKind;
  x: number;
  y: number;
  r: number;
  size: number;
  animated?: boolean;
}

const INITIAL: DemoSticker[] = [
  { kind: 'cat', x: 30, y: 62, r: -6, size: 56, animated: true },
  { kind: 'tomato', x: 78, y: 70, r: 8, size: 48 },
  { kind: 'pineapple', x: 66, y: 44, r: -4, size: 40 },
];

function DemoItem({ sticker, onTouch }: { sticker: DemoSticker; onTouch(): void }) {
  const [position, setPosition] = useState({ x: sticker.x, y: sticker.y });
  const [moved, setMoved] = useState(false);
  const { dragging, livePosition, handlers } = useStickerDrag({
    onMove: (p) => {
      setPosition(p);
      setMoved(true);
    },
    onTap: () => setMoved(true),
  });
  const { x, y } = livePosition ?? position;
  const animate = sticker.animated && !moved && !dragging && !livePosition;
  return (
    <span
      className={[
        stickerStyles.sticker,
        stickerStyles.outlined,
        dragging && stickerStyles.dragging,
        animate && styles.animated,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ left: `${x}%`, top: `${y}%`, '--rot': `${sticker.r}deg` } as CSSProperties}
      aria-hidden="true"
      {...handlers}
      onPointerDown={(event) => {
        onTouch();
        handlers.onPointerDown(event);
      }}
    >
      <StickerArt kind={sticker.kind} size={sticker.size} />
    </span>
  );
}

/** A practice folder: the cat demonstrates dragging, and every sticker can be moved. Nothing is saved. */
export function StickerDemo() {
  const money = useMoney();
  const month = currentMonthKey();
  const [touched, setTouched] = useState(false);
  return (
    <div className={styles.wrap}>
      <Card padding="none" className={styles.card}>
        <div className={styles.head}>
          <div>
            <div className={styles.name}>{monthName(month)}</div>
            <div className={styles.meta}>Your first folder</div>
          </div>
          <AddStickerButton label="Add a sticker" pulse />
        </div>
        <Folder color={folderColorFor(month)} height={150}>
          <FolderLabel>This month</FolderLabel>
          <FolderValue color="var(--folder-label)">{money.format(0)}</FolderValue>
        </Folder>
        <div className={stickerStyles.layer} data-sticker-area>
          {INITIAL.map((s) => (
            <DemoItem key={s.kind} sticker={s} onTouch={() => setTouched(true)} />
          ))}
        </div>
        {!touched && <span className={styles.finger} aria-hidden="true" />}
      </Card>
    </div>
  );
}
