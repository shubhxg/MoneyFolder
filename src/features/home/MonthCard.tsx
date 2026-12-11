import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { Folder, FolderLabel, FolderValue } from '@/components/folder/Folder';
import { Card } from '@/components/ui/Card';
import { folderColorFor } from '@/config/folders';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { monthName } from '@/lib/dates';
import { plural } from '@/lib/plural';
import { AddStickerButton } from '@/features/stickers/AddStickerButton';
import { StickerArt } from '@/features/stickers/StickerArt';
import { StickerLayer } from '@/features/stickers/StickerLayer';
import { TONE_COLOR, TONE_SIGN, type MonthSummary } from '@/features/month/summary';
import type { MonthKey, Sticker } from '@/types';
import styles from './Home.module.css';

interface MonthCardProps {
  month: MonthKey;
  count: number;
  summary: MonthSummary;
  stickers: readonly Sticker[];
}

const entriesLabel = (count: number) => (count ? plural(count, 'entry', 'entries') : 'No entries yet');

function useSummaryText(summary: MonthSummary) {
  const money = useMoney();
  return money.format(summary.amount, { sign: TONE_SIGN[summary.tone] });
}

/** Grid view: a folder card with movable stickers. */
export function MonthGridCard({
  month,
  count,
  summary,
  stickers,
  onAddSticker,
}: MonthCardProps & { onAddSticker(): void }) {
  const value = useSummaryText(summary);
  const name = monthName(month);
  return (
    <Card padding="none" className={styles.card}>
      <Link
        href={ROUTES.month(month)}
        className={styles.cardLink}
        aria-label={`${name}, ${entriesLabel(count)}, ${summary.label} ${value}`}
      />
      <div className={styles.cardBody}>
        <div className={styles.cardHead}>
          <div>
            <div className={styles.monthName}>{name}</div>
            <div className={styles.meta}>{entriesLabel(count)}</div>
          </div>
          <AddStickerButton label={`Add a sticker to ${name}`} onClick={onAddSticker} />
        </div>
        <Folder color={folderColorFor(month)} height={100}>
          <FolderLabel>{summary.label}</FolderLabel>
          <FolderValue color={TONE_COLOR[summary.tone]}>{value}</FolderValue>
        </Folder>
      </div>
      <StickerLayer month={month} stickers={stickers} />
    </Card>
  );
}

/** List view: a compact row with a mini folder and up to four sticker previews. */
export function MonthListRow({ month, count, summary, stickers }: MonthCardProps) {
  const value = useSummaryText(summary);
  const color = folderColorFor(month);
  const back = { background: `var(--folder-${color}-back)` };
  return (
    <Link href={ROUTES.month(month)} className={styles.listRow}>
      <span className={styles.miniFolder} aria-hidden="true">
        <span className={styles.miniTab} style={back} />
        <span className={styles.miniBack} style={back} />
        <span className={styles.miniFront} style={{ background: `var(--folder-${color}-front)` }} />
      </span>
      <span className={styles.listText}>
        <span className={styles.listTitle}>
          <span className={styles.monthName}>{monthName(month)}</span>
          <span className={styles.miniStickers} aria-hidden="true">
            {stickers.slice(0, 4).map((s) => (
              <StickerArt key={s.id} kind={s.kind} size={16} />
            ))}
          </span>
        </span>
        <span className={styles.listMeta}>{entriesLabel(count)}</span>
      </span>
      <span className={styles.listAmount}>
        <span className={styles.amount} style={{ color: TONE_COLOR[summary.tone] }}>
          {value}
        </span>
        <span className={styles.listCaption}>{summary.label}</span>
      </span>
      <Icon name="right" size={16} color="var(--faint)" />
    </Link>
  );
}
