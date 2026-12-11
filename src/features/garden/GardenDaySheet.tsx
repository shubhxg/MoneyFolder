'use client';

import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Sheet } from '@/components/ui/Sheet';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { EntryList } from '@/features/entries/EntryList';
import { useMoney } from '@/hooks/useMoney';
import { longDateLabel, monthName, monthOf } from '@/lib/dates';
import { byNewest } from '@/lib/entries';
import { plantForDay, type GardenDay } from '@/lib/garden';
import { useData } from '@/state/data/DataProvider';
import type { DayKey } from '@/types';
import { dayTitle } from './describe';
import { PlantPot } from './Plant';
import styles from './Garden.module.css';

const MAX_LISTED = 6;

interface GardenDaySheetProps {
  day: DayKey | null;
  garden: ReadonlyMap<DayKey, GardenDay>;
  onClose(): void;
}

/** Details for one plot: what grew, spend vs limit, and that day's entries. */
export function GardenDaySheet({ day, garden, onClose }: GardenDaySheetProps) {
  const g = day ? garden.get(day) : undefined;
  return (
    <Sheet open={Boolean(day && g)} onClose={onClose} label={g ? dayTitle(g) : undefined}>
      {day && g && <DayDetails day={day} g={g} onClose={onClose} />}
    </Sheet>
  );
}

function DayDetails({ day, g, onClose }: { day: DayKey; g: GardenDay; onClose(): void }) {
  const { entries } = useData();
  const money = useMoney();
  const list = entries.filter((e) => e.date === day).sort(byNewest);
  const plant = plantForDay(g);
  const wilted = g.state === 'wilt';
  const tone = g.state === 'seed' ? styles.muted : wilted ? styles.red : styles.green;
  const subtitle = {
    bloom: `${g.streak}-day streak`,
    wilt: `${money.format(g.spent - g.limit)} over the limit`,
    seed: 'Nothing was logged this day',
    today: `${money.format(Math.max(0, g.limit - g.spent))} left today`,
  }[g.state];
  const month = monthOf(day);

  return (
    <>
      <div className={styles.dayHead}>
        <PlantPot kind={plant === 'none' ? 'seed' : plant} large />
        <Stack gap={4} grow>
          <span className={styles.dayDate}>{longDateLabel(day).replace(/ \d{4}$/, '')}</span>
          <h2 className={styles.dayTitle}>{dayTitle(g)}</h2>
          <span className={`${styles.daySub} ${tone}`}>{subtitle}</span>
        </Stack>
        <IconButton icon="close" label="Close" size="small" strokeWidth={2} onClick={onClose} />
      </div>
      {g.state !== 'seed' && (
        <Stack gap={8}>
          <div className={styles.spentRow}>
            <span>Spent</span>
            <span>
              {money.format(g.spent)} <span className={styles.of}>of {money.format(g.limit)}</span>
            </span>
          </div>
          <ProgressBar value={g.spent / Math.max(1, g.limit)} tone={wilted ? 'red' : 'green'} thick />
        </Stack>
      )}
      {list.length ? (
        <>
          <EntryList entries={list.slice(0, MAX_LISTED)} inset />
          {list.length > MAX_LISTED && <p className={styles.more}>+{list.length - MAX_LISTED} more</p>}
          <Button variant="soft" href={ROUTES.month(month)}>
            See {monthName(month)}
          </Button>
        </>
      ) : (
        <Button variant="soft" href={ROUTES.add({ date: day })}>
          <Icon name="add" size={18} strokeWidth={2} />
          Add an entry for this day
        </Button>
      )}
    </>
  );
}
