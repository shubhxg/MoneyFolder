'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chip, ChipGroup } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { StatGrid, StatTile } from '@/components/ui/StatTile';
import { ROUTES } from '@/config/routes';
import { AmountSheet, type AmountSheetTarget } from '@/features/budgets/AmountSheet';
import { useReplaceQuery } from '@/hooks/useReplaceQuery';
import { currentMonthKey, daysInMonth, isMonthKey, monthOf, shortMonthName, todayKey } from '@/lib/dates';
import { computeGarden, dailyLimit, monthGardenStats } from '@/lib/garden';
import { plural } from '@/lib/plural';
import { useData, useDataActions } from '@/state/data/DataProvider';
import type { DayKey, MonthKey } from '@/types';
import { GardenDaySheet } from './GardenDaySheet';
import { GardenLegend } from './GardenLegend';
import { GardenSetup } from './GardenSetup';
import { MonthGarden } from './MonthGarden';
import { TodayCard } from './TodayCard';

const MONTH_CHIPS = 6;

/** The pixel garden: one plant per day, grown by staying under the daily limit. */
export function GardenScreen() {
  const { settings } = useData();
  if (!settings.budget) return <GardenSetup />;
  return <Garden budget={settings.budget} />;
}

function Garden({ budget }: { budget: number }) {
  const { entries } = useData();
  const { updateSettings } = useDataActions();
  const params = useSearchParams();
  const replaceQuery = useReplaceQuery();
  const [openDay, setOpenDay] = useState<DayKey | null>(null);
  const [amountTarget, setAmountTarget] = useState<AmountSheetTarget | null>(null);
  const selectedChip = useRef<HTMLDivElement>(null);

  const today = todayKey();
  const current = currentMonthKey();
  const requested = params.get('month');
  const month: MonthKey = requested && isMonthKey(requested) ? requested : current;

  const garden = useMemo(() => computeGarden(entries, budget), [entries, budget]);
  const chips = useMemo(() => {
    const months = [...new Set([...entries.map((e) => monthOf(e.date)), current])].sort().slice(-MONTH_CHIPS);
    return months.includes(month) ? months : [...months, month];
  }, [entries, current, month]);
  const stats = monthGardenStats(garden, month);
  const todayDay = garden.get(today);
  const isCurrent = month === current;

  // Keep the selected month chip in view.
  useEffect(() => {
    selectedChip.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [month]);

  return (
    <Screen>
      <PageHeader
        title="Your garden"
        backHref={ROUTES.home}
        action={
          <IconButton
            icon="setting"
            label="Daily limit settings"
            onClick={() =>
              setAmountTarget({
                title: 'Monthly budget',
                current: budget,
                onSave: (value) => updateSettings({ budget: value }),
              })
            }
          />
        }
      />
      <div ref={selectedChip}>
        <ChipGroup scroll label="Month">
          {chips.map((m) => (
            <Chip
              key={m}
              selected={m === month}
              onClick={() => replaceQuery(new URLSearchParams({ month: m }))}
            >
              {shortMonthName(m)}
            </Chip>
          ))}
        </ChipGroup>
      </div>
      {isCurrent && todayDay && <TodayCard day={todayDay} onOpen={() => setOpenDay(today)} />}
      <MonthGarden
        month={month}
        garden={garden}
        limit={dailyLimit(budget, month)}
        today={today}
        onSelectDay={setOpenDay}
      />
      <StatGrid>
        {isCurrent ? (
          <>
            <StatTile value={stats.blooms} label={stats.blooms === 1 ? 'Flower so far' : 'Flowers so far'} />
            <StatTile value={todayDay?.streak ?? 0} label="Day streak" />
            <StatTile value={daysInMonth(month) - new Date().getDate()} label="Days to grow" />
          </>
        ) : (
          <>
            <StatTile value={stats.blooms} label="Flowers bloomed" />
            <StatTile value={stats.wilted} label="Days wilted" tone={stats.wilted ? 'red' : undefined} />
            <StatTile value={plural(stats.bestStreak, 'day', 'days')} label="Best streak" />
          </>
        )}
      </StatGrid>
      <GardenLegend />
      <GardenDaySheet day={openDay} garden={garden} onClose={() => setOpenDay(null)} />
      <AmountSheet target={amountTarget} onClose={() => setAmountTarget(null)} />
    </Screen>
  );
}
