'use client';

import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { SearchLink } from '@/components/ui/SearchField';
import { Row } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { FdHomeCard } from '@/features/fd/FdHomeCard';
import { AddStickerSheet } from '@/features/stickers/AddStickerSheet';
import { summarizeMonth } from '@/features/month/summary';
import { currentMonthKey } from '@/lib/dates';
import { monthKeys, monthStats } from '@/lib/entries';
import { plural } from '@/lib/plural';
import { useData, useDataActions } from '@/state/data/DataProvider';
import type { MonthKey } from '@/types';
import { HomeEmpty } from './HomeEmpty';
import { HomeHeader } from './HomeHeader';
import { MonthGridCard, MonthListRow } from './MonthCard';
import { ViewToggle } from './ViewToggle';
import { YearSummary } from './YearSummary';
import styles from './Home.module.css';

export function HomeScreen() {
  const { entries, settings, stickers, deposits } = useData();
  const { updateSettings } = useDataActions();
  const [stickerMonth, setStickerMonth] = useState<MonthKey | null>(null);

  const year = String(new Date().getFullYear());
  const currentMonth = currentMonthKey();
  const months = useMemo(
    () =>
      monthKeys(entries).map((month) => {
        const stats = monthStats(entries, month);
        return { month, count: stats.count, summary: summarizeMonth(stats, month === currentMonth) };
      }),
    [entries, currentMonth],
  );
  const yearTotals = useMemo(() => {
    let moneyIn = 0;
    let moneyOut = 0;
    for (const e of entries) {
      if (!e.date.startsWith(year)) continue;
      if (e.type === 'in') moneyIn += e.amount;
      else moneyOut += e.amount;
    }
    return { moneyIn, moneyOut };
  }, [entries, year]);

  const search = <SearchLink href={ROUTES.search} label="Search entries" />;

  if (!entries.length) {
    return (
      <Screen className={styles.screen}>
        <HomeHeader name={settings.name} />
        {search}
        {deposits.length > 0 && <FdHomeCard />}
        <HomeEmpty />
      </Screen>
    );
  }

  const grid = settings.view !== 'list';

  return (
    <Screen>
      <HomeHeader name={settings.name} />
      {search}
      <Row between>
        <span className={styles.caption}>{plural(months.length, 'folder', 'folders')} · newest first</span>
        <ViewToggle value={grid ? 'grid' : 'list'} onChange={(view) => updateSettings({ view })} />
      </Row>
      <YearSummary year={year} moneyIn={yearTotals.moneyIn} moneyOut={yearTotals.moneyOut} />
      <FdHomeCard />
      {grid ? (
        <div className={styles.grid}>
          {months.map((m) => (
            <MonthGridCard
              key={m.month}
              {...m}
              stickers={stickers[m.month] ?? []}
              onAddSticker={() => setStickerMonth(m.month)}
            />
          ))}
        </div>
      ) : (
        <Card padding="list">
          {months.map((m) => (
            <MonthListRow key={m.month} {...m} stickers={stickers[m.month] ?? []} />
          ))}
        </Card>
      )}
      <AddStickerSheet month={stickerMonth} onClose={() => setStickerMonth(null)} />
    </Screen>
  );
}
