import type { CSSProperties, ReactNode } from 'react';
import type { PlantKind } from '@/types';
import { PlantArt, Soil } from './Plant';
import styles from './Garden.module.css';

interface GardenPlotProps {
  plant: PlantKind;
  label: ReactNode;
  today?: boolean;
  /** Accessible description, e.g. "7: Daisy, 1-day streak". */
  ariaLabel?: string;
  /** Omit to render a disabled plot (a future day). */
  onSelect?: () => void;
  /** Position in a staggered entrance animation. */
  index?: number;
}

/** One day in the garden grid. */
export function GardenPlot({ plant, label, today, ariaLabel, onSelect, index }: GardenPlotProps) {
  return (
    <button
      type="button"
      className={[styles.plot, today && styles.today].filter(Boolean).join(' ')}
      disabled={!onSelect}
      onClick={onSelect}
      aria-label={ariaLabel}
      style={index === undefined ? undefined : ({ '--i': index } as CSSProperties)}
    >
      <span className={styles.plant}>
        <PlantArt kind={plant} size={32} />
      </span>
      <Soil />
      <span className={styles.day}>{label}</span>
    </button>
  );
}
