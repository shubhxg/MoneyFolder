'use client';

import { Card } from '@/components/ui/Card';
import { useMoney } from '@/hooks/useMoney';
import { relativeDayLabel } from '@/lib/dates';
import { groupByDay } from '@/lib/entries';
import type { Entry } from '@/types';
import { EntryRow } from './EntryRow';
import styles from './Entries.module.css';

/** Entries in a single card, in the order given. */
export function EntryList({
  entries,
  showDate = false,
  inset = false,
}: {
  entries: readonly Entry[];
  showDate?: boolean;
  inset?: boolean;
}) {
  const rows = entries.map((e) => <EntryRow key={e.id} entry={e} showDate={showDate} />);
  if (inset) return <div className={styles.inset}>{rows}</div>;
  return <Card padding="list">{rows}</Card>;
}

/** Entries grouped under day headings, newest day first, each with the day's net. */
export function EntriesByDay({ entries }: { entries: readonly Entry[] }) {
  const money = useMoney();
  return (
    <div className={styles.days}>
      {groupByDay(entries).map((group) => (
        <section key={group.day} className={styles.day}>
          <h2 className={styles.dayHead}>
            <span>{relativeDayLabel(group.day)}</span>
            <span>{money.net(group.net)}</span>
          </h2>
          <EntryList entries={group.entries} />
        </section>
      ))}
    </div>
  );
}
