import { BLOOMS } from '@/lib/garden';
import { PlantArt } from './Plant';
import styles from './Garden.module.css';

const streakLabel = (index: number) =>
  index === BLOOMS.length - 1 ? `${index + 1}+ days` : index === 0 ? '1 day' : `${index + 1} days`;

/** The five blooms and the streak each one needs. */
export function BloomLadder({ size }: { size: number }) {
  return (
    <div className={styles.ladder}>
      {BLOOMS.map((kind, i) => (
        <div key={kind} className={styles.rung}>
          <PlantArt kind={kind} size={size} />
          {streakLabel(i)}
        </div>
      ))}
    </div>
  );
}
