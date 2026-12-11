'use client';

import { Folder } from '@/components/folder/Folder';
import { folderColorFor } from '@/config/folders';
import { HeroStickers } from '@/features/stickers/StickerLayer';
import { TONE_COLOR, TONE_SIGN, type MonthSummary } from './summary';
import { useMoney } from '@/hooks/useMoney';
import type { MonthKey, Sticker } from '@/types';
import styles from './Month.module.css';

const HERO_LABELS: Record<string, string> = { Saved: 'Saved this month', Overspent: 'Overspent this month' };

/** The big folder at the top of a month, showing the month's net. */
export function MonthHero({
  month,
  summary,
  isEmpty,
  stickers,
}: {
  month: MonthKey;
  summary: MonthSummary;
  isEmpty: boolean;
  stickers: readonly Sticker[];
}) {
  const money = useMoney();
  return (
    <div className={styles.hero}>
      <Folder color={folderColorFor(month)} height={150} tabWidth="34%" radius={20}>
        <span className={styles.heroLabel}>
          {isEmpty ? 'Nothing yet this month' : (HERO_LABELS[summary.label] ?? summary.label)}
        </span>
        <span className={styles.heroValue} style={{ color: TONE_COLOR[summary.tone] }}>
          {money.format(summary.amount, { sign: TONE_SIGN[summary.tone] })}
        </span>
      </Folder>
      <HeroStickers stickers={stickers} />
    </div>
  );
}
