'use client';

import { ListRow } from '@/components/ui/ListRow';
import { Sheet } from '@/components/ui/Sheet';
import { ROUTES } from '@/config/routes';
import { StickerArt } from '@/features/stickers/StickerArt';
import { defaultDayFor, monthName } from '@/lib/dates';
import type { MonthKey, Sticker } from '@/types';
import styles from './Month.module.css';

interface MonthMenuSheetProps {
  open: boolean;
  month: MonthKey;
  stickers: readonly Sticker[];
  onClose(): void;
  onExport(): void;
  onAddSticker(): void;
}

export function MonthMenuSheet({
  open,
  month,
  stickers,
  onClose,
  onExport,
  onAddSticker,
}: MonthMenuSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title={monthName(month, { withYear: true })}>
      <div className={styles.menu}>
        <ListRow
          iconTone="card"
          icon="export"
          label="Export this month (CSV)"
          trailing={null}
          onClick={onExport}
        />
        <ListRow
          iconTone="card"
          icon="add"
          label="Add entry to this month"
          trailing={null}
          href={ROUTES.add({ date: defaultDayFor(month) })}
        />
        <ListRow
          iconTone="card"
          icon="sticker"
          label="Add a sticker to this folder"
          onClick={onAddSticker}
          trailing={
            <span className={styles.menuStickers} aria-hidden="true">
              {stickers.slice(0, 3).map((s) => (
                <StickerArt key={s.id} kind={s.kind} size={18} />
              ))}
            </span>
          }
        />
      </div>
    </Sheet>
  );
}
