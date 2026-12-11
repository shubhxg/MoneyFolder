import { Card } from '@/components/ui/Card';
import { Stack } from '@/components/ui/Stack';
import { BloomLadder } from './BloomLadder';
import { PlantArt } from './Plant';
import styles from './Garden.module.css';

export function GardenLegend() {
  return (
    <Card>
      <Stack gap={14}>
        <Stack gap={4}>
          <h2 className={styles.h2}>How your garden grows</h2>
          <p className={styles.legendText}>
            Spend less than your daily limit and a flower blooms. The longer your streak, the rarer the
            flower.
          </p>
        </Stack>
        <BloomLadder size={30} />
        <div className={styles.legendKeys}>
          <span className={styles.legendKey}>
            <PlantArt kind="wilted" size={20} />
            Wilted: over the limit
          </span>
          <span className={styles.legendKey}>
            <PlantArt kind="seed" size={20} />
            Seed: nothing logged
          </span>
        </div>
      </Stack>
    </Card>
  );
}
