'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { LargeTitle } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { StatGrid, StatTile } from '@/components/ui/StatTile';
import { useMoney } from '@/hooks/useMoney';
import { useReplaceQuery } from '@/hooks/useReplaceQuery';
import { isMonthKey, shortMonthName } from '@/lib/dates';
import { useCategoryLookup, useData } from '@/state/data/DataProvider';
import type { MonthKey } from '@/types';
import { chartMonths, DAYS_NEEDED, defaultInsightsMonth, distinctDays, monthInsights } from './insights';
import { InsightsLocked } from './InsightsLocked';
import { MonthChart } from './MonthChart';
import { TopCategories } from './TopCategories';

export function InsightsScreen() {
  const { entries } = useData();
  const params = useSearchParams();
  const replaceQuery = useReplaceQuery();
  const categoryOf = useCategoryLookup();
  const money = useMoney();

  const requested = params.get('month');
  const month: MonthKey =
    requested && isMonthKey(requested) && chartMonths().includes(requested)
      ? requested
      : defaultInsightsMonth(entries);
  const days = distinctDays(entries);
  const data = useMemo(() => monthInsights(entries, month), [entries, month]);

  if (days < DAYS_NEEDED) {
    return (
      <Screen>
        <LargeTitle title="Insights" />
        <InsightsLocked days={days} />
      </Screen>
    );
  }

  return (
    <Screen>
      <LargeTitle title="Insights" />
      <MonthChart
        bars={data.bars}
        max={data.maxBar}
        selected={month}
        onSelect={(m) => replaceQuery(new URLSearchParams({ month: m }))}
      />
      <StatGrid>
        <StatTile value={data.payments} label={`Payments in ${shortMonthName(month)}`} />
        <StatTile value={money.compact(data.perDay)} label="Spent per day" />
        <StatTile
          value={data.habit ? `${data.habit.count}×` : '–'}
          label={data.habit ? categoryOf(data.habit.catId).name : 'Most frequent'}
        />
      </StatGrid>
      <TopCategories month={month} top={data.top} total={data.totalOut || 1} />
    </Screen>
  );
}
