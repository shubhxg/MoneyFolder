import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './Chip.module.css';

interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  icon?: string;
  onClick?: () => void;
  disabled?: boolean;
}

/** Toggleable pill. Reports its state with aria-pressed. */
export function Chip({ children, selected = false, icon, onClick, disabled }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      disabled={disabled}
      className={[styles.chip, selected && styles.selected].filter(Boolean).join(' ')}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  );
}

/** Lays chips out in a wrapping row, or a horizontally scrolling strip. */
export function ChipGroup({
  children,
  scroll = false,
  label,
}: {
  children: ReactNode;
  scroll?: boolean;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} className={scroll ? styles.scroll : styles.row}>
      {children}
    </div>
  );
}
