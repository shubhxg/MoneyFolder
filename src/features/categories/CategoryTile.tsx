import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './Categories.module.css';

interface CategoryTileProps {
  icon: string;
  /** Visible name. Without it, pass `label` for screen readers. */
  name?: string;
  label?: string;
  selected?: boolean;
  small?: boolean;
  onClick(): void;
}

/** Big square icon button with an optional caption. */
export function CategoryTile({
  icon,
  name,
  label,
  selected = false,
  small = false,
  onClick,
}: CategoryTileProps) {
  return (
    <button
      type="button"
      className={[styles.tile, selected && styles.selected, small && styles.small].filter(Boolean).join(' ')}
      aria-label={name ? undefined : label}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className={styles.tileIcon}>
        <Icon name={icon} size={small ? 22 : 24} />
      </span>
      {name && <span className={styles.tileName}>{name}</span>}
    </button>
  );
}

/** Four-column grid of category tiles. */
export function CategoryGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid4}>{children}</div>;
}
