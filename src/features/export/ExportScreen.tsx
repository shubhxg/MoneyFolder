'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { GroupTitle, ListRow } from '@/components/ui/ListRow';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { ROUTES } from '@/config/routes';
import { todayKey } from '@/lib/dates';
import { plural } from '@/lib/plural';
import { useData } from '@/state/data/DataProvider';
import { exportRanges, type ExportRangeId } from './ranges';
import { useExportCsv } from './useExportCsv';
import styles from './Export.module.css';

export function ExportScreen() {
  const { entries } = useData();
  const exportCsv = useExportCsv();
  const [selected, setSelected] = useState<ExportRangeId>('six');

  const ranges = useMemo(
    () => exportRanges().map((range) => ({ ...range, entries: entries.filter(range.includes) })),
    [entries],
  );
  const current = ranges.find((r) => r.id === selected) ?? ranges[0];
  const count = current?.entries.length ?? 0;

  return (
    <Screen full>
      <PageHeader title="Export entries" backHref={ROUTES.settings} />
      <GroupTitle>Range</GroupTitle>
      <Card padding="rows" role="radiogroup" aria-label="Range">
        {ranges.map((range) => {
          const on = range.id === selected;
          return (
            <ListRow
              key={range.id}
              role="radio"
              checked={on}
              tall
              label={range.label}
              description={`${range.description} · ${plural(range.entries.length, 'entry', 'entries')}`}
              trailing={
                <span
                  className={[styles.radio, on && styles.radioOn].filter(Boolean).join(' ')}
                  aria-hidden="true"
                />
              }
              onClick={() => setSelected(range.id)}
            />
          );
        })}
      </Card>
      <p className={styles.note}>
        A CSV opens in Excel, Numbers or Google Sheets. Keep one as a backup: you can import it again from
        Settings.
      </p>
      <div className={styles.bottom}>
        <Button
          disabled={!count}
          onClick={() =>
            current && exportCsv(current.entries, `money-folders-${current.id}-${todayKey()}.csv`)
          }
        >
          {count ? `Export ${plural(count, 'entry', 'entries')}` : 'No entries in this range'}
        </Button>
      </div>
    </Screen>
  );
}
