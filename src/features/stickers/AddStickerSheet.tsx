'use client';

import { Sheet } from '@/components/ui/Sheet';
import { MAX_STICKERS_PER_FOLDER } from '@/config/folders';
import { STICKER_KINDS, stickerName } from '@/config/stickers';
import { monthName } from '@/lib/dates';
import { createId } from '@/lib/id';
import { createSticker } from '@/lib/stickers';
import { useData, useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { MonthKey, StickerKind } from '@/types';
import { StickerArt } from './StickerArt';
import styles from './Stickers.module.css';

interface AddStickerSheetProps {
  month: MonthKey | null;
  onClose(): void;
  /** Runs after a sticker is added, e.g. to go to Home where it can be moved. */
  onAdded?(): void;
}

/** Picker for a month's next sticker. Open it by passing a month. */
export function AddStickerSheet({ month, onClose, onAdded }: AddStickerSheetProps) {
  const { stickers } = useData();
  const { updateMonthStickers } = useDataActions();
  const toast = useToast();
  const used = month ? (stickers[month]?.length ?? 0) : 0;
  const full = used >= MAX_STICKERS_PER_FOLDER;

  const add = async (kind: StickerKind) => {
    if (!month || full) return;
    await updateMonthStickers(month, (list) => [...list, createSticker(kind, createId())]);
    onClose();
    onAdded?.();
    toast({
      title: `${stickerName(kind)} added`,
      subtitle: 'Drag it anywhere on the folder. Tap it to remove',
    });
  };

  return (
    <Sheet open={month !== null} onClose={onClose} title="Add a sticker">
      {month && (
        <>
          <p className={styles.hint}>
            For your {monthName(month)} folder{used ? ` · ${used} of ${MAX_STICKERS_PER_FOLDER} used` : ''}.
            Drag it anywhere once it’s on.
          </p>
          <div className={styles.pickerGrid}>
            {STICKER_KINDS.map(({ kind, name }) => (
              <button
                key={kind}
                type="button"
                className={styles.pick}
                disabled={full}
                onClick={() => add(kind)}
              >
                <span className={styles.pickArt}>
                  <StickerArt kind={kind} size={54} outlined />
                </span>
                {name}
              </button>
            ))}
          </div>
          {full && <p className={styles.full}>This folder is full. Remove a sticker to add another.</p>}
        </>
      )}
    </Sheet>
  );
}
