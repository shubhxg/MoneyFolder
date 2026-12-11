'use client';

import { Card } from '@/components/ui/Card';
import { Stack } from '@/components/ui/Stack';
import { useMoney } from '@/hooks/useMoney';
import { daysInMonth, monthName, mondayOffset } from '@/lib/dates';
import { plantForDay, type GardenDay } from '@/lib/garden';
import type { DayKey, MonthKey, Paise } from '@/types';
import { plotDescription } from './describe';
import { GardenPlot } from './GardenPlot';
import styles from './Garden.module.css';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

interface MonthGardenProps {
  month: MonthKey;
  garden: ReadonlyMap<DayKey, GardenDay>;
  limit: Paise;
  today: DayKey;
  onSelectDay(day: DayKey): void;
}

/** A month as a Monday-first calendar of plots. */
export function MonthGarden({ month, garden, limit, today, onSelectDay }: MonthGardenProps) {
  const money = useMoney();
  const days = Array.from(
    { length: daysInMonth(month) },
    (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`,
  );
  return (
    <Card padding="none" className={`${styles.sky} ${styles.monthCard}`}>
      <Stack gap={12}>
        <div className={styles.headerRow}>
          <h2 className={styles.h2}>{monthName(month)}</h2>
          <span className={styles.small}>Limit {money.format(limit)} a day</span>
        </div>
        <div className={styles.grid}>
          {WEEKDAYS.map((d, i) => (
            <span key={i} className={styles.weekday} aria-hidden="true">
              {d}
            </span>
          ))}
          {Array.from({ length: mondayOffset(month) }, (_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {days.map((day, i) => {
            const g = garden.get(day);
            return (
              <GardenPlot
                key={day}
                plant={plantForDay(g)}
                label={i + 1}
                today={day === today}
                ariaLabel={`${i + 1}: ${plotDescription(g)}`}
                onSelect={g ? () => onSelectDay(day) : undefined}
              />
            );
          })}
        </div>
      </Stack>
    </Card>
  );
}
