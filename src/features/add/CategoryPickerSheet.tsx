'use client';

import { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { SearchField } from '@/components/ui/SearchField';
import { Sheet } from '@/components/ui/Sheet';
import { CategoryGrid, CategoryTile } from '@/features/categories/CategoryTile';
import type { Category } from '@/types';

interface CategoryPickerSheetProps {
  open: boolean;
  categories: readonly Category[];
  selectedId: string | null;
  onPick(id: string): void;
  onCreate(): void;
  onClose(): void;
}

/** Every category of one type, searchable, plus a way to make a new one. */
export function CategoryPickerSheet({
  open,
  categories,
  selectedId,
  onPick,
  onCreate,
  onClose,
}: CategoryPickerSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Choose a category">
      {open && <Picker categories={categories} selectedId={selectedId} onPick={onPick} onCreate={onCreate} />}
    </Sheet>
  );
}

function Picker({
  categories,
  selectedId,
  onPick,
  onCreate,
}: Omit<CategoryPickerSheetProps, 'open' | 'onClose'>) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = q ? categories.filter((c) => c.name.toLowerCase().includes(q)) : categories;
  return (
    <>
      <SearchField
        compact
        placeholder="Search categories"
        aria-label="Search categories"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <CategoryGrid>
        {shown.map((c) => (
          <CategoryTile
            key={c.id}
            icon={c.icon}
            name={c.name}
            selected={c.id === selectedId}
            onClick={() => onPick(c.id)}
          />
        ))}
      </CategoryGrid>
      <Button variant="soft" onClick={onCreate}>
        <Icon name="add" size={18} strokeWidth={2} />
        New category
      </Button>
    </>
  );
}
