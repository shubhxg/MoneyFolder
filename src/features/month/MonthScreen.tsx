'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Row } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { EntriesByDay, EntryList } from '@/features/entries/EntryList';
import { useExportCsv } from '@/features/export/useExportCsv';
import { useReplaceQuery } from '@/hooks/useReplaceQuery';
import { summarizeMonth } from './summary';
import { AddStickerSheet } from '@/features/stickers/AddStickerSheet';
import { currentMonthKey, defaultDayFor, monthName } from '@/lib/dates';
import { entriesInMonth, monthStats } from '@/lib/entries';
import { useData } from '@/state/data/DataProvider';
import type { MonthKey } from '@/types';
import { FilterSheet } from './FilterSheet';
import { FlowCards } from './FlowCards';
import {
  applyMonthFilter,
  hasSheetOptions,
  isFiltered,
  parseMonthFilter,
  writeMonthFilter,
  type MonthFilter,
  type TypeFilter,
} from './filter';
import { MonthHero } from './MonthHero';
import { MonthMenuSheet } from './MonthMenuSheet';
import styles from './Month.module.css';

const TYPE_CHIPS: ReadonlyArray<{ value: TypeFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'in', label: 'In' },
  { value: 'out', label: 'Out' },
];

type OpenSheet = 'menu' | 'filter' | 'sticker' | null;

/** One month: summary folder, totals, and its entries with filters kept in the URL. */
export function MonthScreen({ month }: { month: MonthKey }) {
  const { entries, categories, stickers } = useData();
  const params = useSearchParams();
  const replaceQuery = useReplaceQuery();
  const router = useRouter();
  const exportCsv = useExportCsv();
  const [sheet, setSheet] = useState<OpenSheet>(null);

  const filter = useMemo(() => parseMonthFilter(params), [params]);
  const setFilter = (next: MonthFilter) => {
    replaceQuery(writeMonthFilter(params, next));
    setSheet(null);
  };

  const inMonth = useMemo(() => entriesInMonth(entries, month), [entries, month]);
  const stats = useMemo(() => monthStats(entries, month), [entries, month]);
  const visible = useMemo(() => applyMonthFilter(inMonth, filter), [inMonth, filter]);
  const usedCategories = useMemo(() => {
    const used = new Set(inMonth.map((e) => e.catId));
    return categories.filter((c) => used.has(c.id));
  }, [inMonth, categories]);

  const monthStickers = stickers[month] ?? [];
  const summary = summarizeMonth(stats, month === currentMonthKey());
  const addHref = ROUTES.add({ date: defaultDayFor(month) });

  let body;
  if (!stats.count) {
    body = (
      <EmptyState
        icon="note"
        title={`No entries in ${monthName(month)}`}
        body="Add what you spend or receive. It takes about five seconds."
        action={
          <Button href={addHref} block={false}>
            Add entry
          </Button>
        }
      />
    );
  } else if (!visible.length) {
    body = (
      <EmptyState
        icon="filter"
        title="Nothing matches this filter"
        action={
          <Button
            variant="soft"
            block={false}
            onClick={() => setFilter({ ...filter, type: 'all', categories: [] })}
          >
            Clear filter
          </Button>
        }
      />
    );
  } else if (filter.sort === 'big') {
    body = <EntryList entries={visible} showDate />;
  } else {
    body = <EntriesByDay entries={visible} />;
  }

  return (
    <Screen>
      <PageHeader
        title={monthName(month, { withYear: true })}
        backHref={ROUTES.home}
        action={<IconButton icon="more" label="More options" onClick={() => setSheet('menu')} />}
      />
      <MonthHero month={month} summary={summary} isEmpty={!stats.count} stickers={monthStickers} />
      <FlowCards moneyIn={stats.in} moneyOut={stats.out} />
      {stats.count > 0 && (
        <Row gap={8}>
          {TYPE_CHIPS.map((chip) => (
            <Chip
              key={chip.value}
              selected={filter.type === chip.value}
              onClick={() => setFilter({ ...filter, type: chip.value })}
            >
              {chip.label}
            </Chip>
          ))}
          <span className={styles.spacer} />
          <IconButton
            icon="filter"
            label="Filter"
            iconSize={18}
            active={hasSheetOptions(filter)}
            onClick={() => setSheet('filter')}
          />
        </Row>
      )}
      {body}
      {isFiltered(filter) && (
        <span className="visually-hidden" role="status">{`${visible.length} entries shown`}</span>
      )}
      <FilterSheet
        open={sheet === 'filter'}
        filter={filter}
        categories={usedCategories}
        onApply={setFilter}
        onClose={() => setSheet(null)}
      />
      <MonthMenuSheet
        open={sheet === 'menu'}
        month={month}
        stickers={monthStickers}
        onClose={() => setSheet(null)}
        onExport={() => {
          setSheet(null);
          void exportCsv(inMonth, `entries-${month}.csv`);
        }}
        onAddSticker={() => setSheet('sticker')}
      />
      <AddStickerSheet
        month={sheet === 'sticker' ? month : null}
        onClose={() => setSheet(null)}
        onAdded={() => router.push(ROUTES.home)}
      />
    </Screen>
  );
}
