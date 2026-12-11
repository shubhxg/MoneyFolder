'use client';

import Link from 'next/link';
import { IconTile } from '@/components/ui/IconTile';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { relativeDayLabel } from '@/lib/dates';
import { entryTitle } from '@/lib/entries';
import { useCategoryLookup } from '@/state/data/DataProvider';
import type { Entry } from '@/types';
import styles from './Entries.module.css';

/** One entry in a list. Links to its detail page. */
export function EntryRow({ entry, showDate = false }: { entry: Entry; showDate?: boolean }) {
  const category = useCategoryLookup()(entry.catId);
  const money = useMoney();
  const incoming = entry.type === 'in';
  const kind = entry.note ? category.name : incoming ? 'Money in' : 'Money out';
  return (
    <Link href={ROUTES.entry(entry.id)} className={styles.row}>
      <IconTile icon={category.icon} tone={incoming ? 'green' : 'soft'} />
      <span className={styles.text}>
        <span className={styles.title}>{entryTitle(entry, category)}</span>
        <span className={styles.meta}>
          {kind}
          {showDate && ` · ${relativeDayLabel(entry.date)}`}
        </span>
      </span>
      <span className={`${styles.amount} ${incoming ? styles.in : styles.out}`}>{money.entry(entry)}</span>
    </Link>
  );
}
