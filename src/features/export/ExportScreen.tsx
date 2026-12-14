'use client';

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { GroupTitle, ListRow } from '@/components/ui/ListRow';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Switch } from '@/components/ui/Switch';
import { ROUTES } from '@/config/routes';
import { todayKey } from '@/lib/dates';
import { plural } from '@/lib/plural';
import { useData } from '@/state/data/DataProvider';
import { exportRanges, type ExportRangeId } from './ranges';
import { useExportCsv } from './useExportCsv';
import styles from './Export.module.css';

const entriesLabel = (count: number) => plural(count, 'entry', 'entries');
const depositsLabel = (count: number) => plural(count, 'FD deposit', 'FD deposits');

export function ExportScreen() {
  const { entries, deposits } = useData();
  const exportCsv = useExportCsv();
  const [selected, setSelected] = useState<ExportRangeId>('six');
  const [includeFd, setIncludeFd] = useState(true);

  const ranges = useMemo(
    () =>
      exportRanges().map((range) => ({
        ...range,
        entries: entries.filter(range.includes),
        deposits: deposits.filter(range.includes),
      })),
    [entries, deposits],
  );
  const current = ranges.find((r) => r.id === selected) ?? ranges[0];
  const entryCount = current?.entries.length ?? 0;
  const depositCount = includeFd ? (current?.deposits.length ?? 0) : 0;
  const summary = [
    entryCount && entriesLabel(entryCount),
    depositCount && depositsLabel(depositCount),
  ].filter(Boolean);

  return (
    <Screen full>
      <PageHeader title="Export entries" backHref={ROUTES.settings} />
      <GroupTitle>Range</GroupTitle>
      <Card padding="rows" role="radiogroup" aria-label="Range">
        {ranges.map((range) => {
          const on = range.id === selected;
          const counts = [entriesLabel(range.entries.length)];
          if (deposits.length) counts.push(depositsLabel(range.deposits.length));
          return (
            <ListRow
              key={range.id}
              role="radio"
              checked={on}
              tall
              label={range.label}
              description={`${range.description} · ${counts.join(' · ')}`}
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
      {deposits.length > 0 && (
        <Card padding="rows">
          <ListRow
            icon="bank"
            label="Include FD deposits"
            description="Saved as rows with type “fd”"
            role="switch"
            checked={includeFd}
            trailing={<Switch checked={includeFd} />}
            onClick={() => setIncludeFd((on) => !on)}
          />
        </Card>
      )}
      <p className={styles.note}>
        A CSV opens in Excel, Numbers or Google Sheets. Keep one as a backup: you can import it again from
        Settings, FD deposits included.
      </p>
      <div className={styles.bottom}>
        <Button
          disabled={!summary.length}
          onClick={() =>
            current &&
            exportCsv(
              current.entries,
              `money-folders-${current.id}-${todayKey()}.csv`,
              includeFd ? current.deposits : [],
            )
          }
        >
          {summary.length ? `Export ${summary.join(' + ')}` : 'Nothing in this range'}
        </Button>
      </div>
    </Screen>
  );
}
