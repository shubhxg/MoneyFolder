import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './Segmented.module.css';

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  icon?: string;
  /** Colour of the selected option's text. */
  tone?: 'ink' | 'out' | 'in';
}

interface SegmentedProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  label: string;
}

/** Two-or-more-way switch. */
export function Segmented<T extends string>({ options, value, onChange, label }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className={styles.segmented}>
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.value)}
            className={[styles.option, selected && styles.selected, selected && styles[o.tone ?? 'ink']]
              .filter(Boolean)
              .join(' ')}
          >
            {o.icon && <Icon name={o.icon} size={16} strokeWidth={2} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
