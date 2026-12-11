'use client';

import { Icon } from '@/components/icons/Icon';
import { ListRow } from '@/components/ui/ListRow';
import { Sheet } from '@/components/ui/Sheet';
import { THEME_OPTIONS } from '@/config/settings';
import type { ThemePreference } from '@/types';
import styles from './Settings.module.css';

const SWATCH: Record<ThemePreference, string | undefined> = {
  light: styles.swatchLight,
  dark: styles.swatchDark,
  system: styles.swatchSystem,
};

interface ThemeSheetProps {
  open: boolean;
  value: ThemePreference;
  onChange(theme: ThemePreference): void;
  onClose(): void;
}

export function ThemeSheet({ open, value, onChange, onClose }: ThemeSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Theme">
      <div className={styles.themeOptions} role="radiogroup" aria-label="Theme">
        {THEME_OPTIONS.map((option) => (
          <div key={option.value} className={styles.themeOption}>
            <ListRow
              role="radio"
              checked={option.value === value}
              leading={
                <span className={[styles.swatch, SWATCH[option.value]].join(' ')} aria-hidden="true" />
              }
              label={option.label}
              description={option.description}
              trailing={option.value === value ? <Icon name="tick" size={22} color="var(--green)" /> : null}
              onClick={() => onChange(option.value)}
            />
          </div>
        ))}
      </div>
    </Sheet>
  );
}
