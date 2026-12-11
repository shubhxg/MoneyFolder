'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Chip, ChipGroup } from '@/components/ui/Chip';
import { Sheet } from '@/components/ui/Sheet';
import { Row, Stack } from '@/components/ui/Stack';
import type { Category } from '@/types';
import { DEFAULT_FILTER, type MonthFilter, type SortOrder } from './filter';
import styles from './Month.module.css';

const SORTS: ReadonlyArray<{ value: SortOrder; label: string }> = [
  { value: 'new', label: 'Newest' },
  { value: 'big', label: 'Biggest amount' },
];

interface FilterSheetProps {
  open: boolean;
  filter: MonthFilter;
  /** Categories that appear in this month. */
  categories: readonly Category[];
  onApply(filter: MonthFilter): void;
  onClose(): void;
}

/** Category and sort options. Changes apply when the user taps "Show entries". */
export function FilterSheet({ open, filter, categories, onApply, onClose }: FilterSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Filter entries">
      {/* Mounted only while open, so each opening starts from the current filter. */}
      {open && <FilterForm filter={filter} categories={categories} onApply={onApply} />}
    </Sheet>
  );
}

function FilterForm({ filter, categories, onApply }: Omit<FilterSheetProps, 'open' | 'onClose'>) {
  const [draft, setDraft] = useState(filter);
  const toggle = (id: string) =>
    setDraft((d) => ({
      ...d,
      categories: d.categories.includes(id) ? d.categories.filter((c) => c !== id) : [...d.categories, id],
    }));
  return (
    <>
      <Stack gap={10}>
        <span className={styles.sectionLabel}>Categories used this month</span>
        <ChipGroup label="Categories">
          {categories.map((c) => (
            <Chip
              key={c.id}
              icon={c.icon}
              selected={draft.categories.includes(c.id)}
              onClick={() => toggle(c.id)}
            >
              {c.name}
            </Chip>
          ))}
        </ChipGroup>
      </Stack>
      <Stack gap={10}>
        <span className={styles.sectionLabel}>Sort by</span>
        <ChipGroup label="Sort by">
          {SORTS.map((s) => (
            <Chip
              key={s.value}
              selected={draft.sort === s.value}
              onClick={() => setDraft((d) => ({ ...d, sort: s.value }))}
            >
              {s.label}
            </Chip>
          ))}
        </ChipGroup>
      </Stack>
      <Row gap={10}>
        <Button variant="soft" block={false} onClick={() => onApply(DEFAULT_FILTER)}>
          Reset
        </Button>
        <Button onClick={() => onApply(draft)}>Show entries</Button>
      </Row>
    </>
  );
}
