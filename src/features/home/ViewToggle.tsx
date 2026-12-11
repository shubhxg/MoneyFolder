import { Icon } from '@/components/icons/Icon';
import { Row } from '@/components/ui/Stack';
import type { HomeView } from '@/types';
import styles from './Home.module.css';

const VIEWS: ReadonlyArray<{ value: HomeView; label: string }> = [
  { value: 'list', label: 'List view' },
  { value: 'grid', label: 'Grid view' },
];

export function ViewToggle({ value, onChange }: { value: HomeView; onChange(view: HomeView): void }) {
  return (
    <Row gap={4}>
      {VIEWS.map((view) => {
        const on = view.value === value;
        return (
          <button
            key={view.value}
            type="button"
            aria-label={view.label}
            aria-pressed={on}
            className={[styles.toggle, on && styles.toggleOn].filter(Boolean).join(' ')}
            onClick={() => onChange(view.value)}
          >
            <Icon name={view.value} size={18} />
          </button>
        );
      })}
    </Row>
  );
}
