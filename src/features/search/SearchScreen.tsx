'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { Screen } from '@/components/ui/Screen';
import { SearchField } from '@/components/ui/SearchField';
import { Row, Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { EntryList } from '@/features/entries/EntryList';
import { useMoney } from '@/hooks/useMoney';
import { useReplaceQuery } from '@/hooks/useReplaceQuery';
import { monthOf } from '@/lib/dates';
import { searchEntries } from '@/lib/entries';
import { plural } from '@/lib/plural';
import { useCategoryLookup, useData } from '@/state/data/DataProvider';
import type { TypeFilter } from '@/types';
import styles from './Search.module.css';

/** Results beyond this are summarised, not listed, to keep the page fast. */
const MAX_RESULTS = 200;

const TYPES: ReadonlyArray<{ value: TypeFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'out', label: 'Out' },
  { value: 'in', label: 'In' },
];

const parseType = (value: string | null): TypeFilter => (value === 'in' || value === 'out' ? value : 'all');

/** Search by note, category or amount. The query lives in the URL so Back returns to the same results. */
export function SearchScreen() {
  const params = useSearchParams();
  const replaceQuery = useReplaceQuery();
  const { entries } = useData();
  const categoryOf = useCategoryLookup();
  const money = useMoney();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [type, setType] = useState<TypeFilter>(parseType(params.get('type')));

  const update = (nextQuery: string, nextType: TypeFilter) => {
    setQuery(nextQuery);
    setType(nextType);
    const next = new URLSearchParams();
    if (nextQuery) next.set('q', nextQuery);
    if (nextType !== 'all') next.set('type', nextType);
    replaceQuery(next);
  };

  const results = useMemo(() => {
    const found = searchEntries(entries, query, (id) => categoryOf(id).name);
    return type === 'all' ? found : found.filter((e) => e.type === type);
  }, [entries, query, type, categoryOf]);

  const trimmed = query.trim();
  let body;
  if (!trimmed) {
    body = (
      <div className={styles.empty}>
        <EmptyState
          icon="search"
          title="Search your entries"
          body="Try a shop name, a category like Fuel or Café, or an amount such as 420."
        />
      </div>
    );
  } else if (!results.length) {
    body = (
      <div className={styles.empty}>
        <EmptyState
          icon="search"
          title={`No results for “${trimmed}”`}
          body="Check the spelling, or search a category or an amount."
        />
      </div>
    );
  } else {
    const total = results.reduce((sum, e) => sum + (e.type === 'in' ? e.amount : -e.amount), 0);
    const months = new Set(results.map((e) => monthOf(e.date))).size;
    body = (
      <div className={styles.results}>
        <Card>
          <Row between>
            <Stack>
              <b className={styles.count}>{plural(results.length, 'result', 'results')}</b>
              <span className={styles.months}>in {plural(months, 'month', 'months')}</span>
            </Stack>
            <span className={`${styles.total} ${total >= 0 ? styles.in : styles.out}`}>
              {money.net(total)}
            </span>
          </Row>
        </Card>
        <EntryList entries={results.slice(0, MAX_RESULTS)} showDate />
        {results.length > MAX_RESULTS && <p className={styles.more}>Showing the newest {MAX_RESULTS}</p>}
      </div>
    );
  }

  return (
    <Screen>
      <Row gap={10}>
        <SearchField
          grow
          placeholder="Note, category or amount"
          aria-label="Search entries"
          autoFocus
          value={query}
          onChange={(e) => update(e.target.value, type)}
        />
        <Link href={ROUTES.home} className={styles.cancel}>
          Cancel
        </Link>
      </Row>
      <Row gap={8}>
        {TYPES.map((t) => (
          <Chip key={t.value} selected={type === t.value} onClick={() => update(query, t.value)}>
            {t.label}
          </Chip>
        ))}
      </Row>
      {body}
    </Screen>
  );
}
