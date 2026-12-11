'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { Row } from '@/components/ui/Stack';
import { TextField } from '@/components/ui/TextField';
import { CATEGORY_ICON_CHOICES } from '@/config/categories';
import { createId } from '@/lib/id';
import { useData, useDataActions } from '@/state/data/DataProvider';
import type { Category, EntryType } from '@/types';
import { CategoryTile } from './CategoryTile';
import styles from './Categories.module.css';

const NAME_MAX = 24;

export interface EditCategoryTarget {
  /** The category to edit, or null to create one. */
  category: Category | null;
  type: EntryType;
}

interface EditCategorySheetProps {
  target: EditCategoryTarget | null;
  onClose(): void;
  /** Called with the saved category's id. */
  onSaved?(id: string): void;
}

/** Create or edit a category. Deleting is only offered when no entries use it. */
export function EditCategorySheet({ target, onClose, onSaved }: EditCategorySheetProps) {
  return (
    <Sheet
      open={target !== null}
      onClose={onClose}
      title={target?.category ? 'Edit category' : 'New category'}
    >
      {target && (
        <EditCategoryForm
          key={target.category?.id ?? 'new'}
          target={target}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </Sheet>
  );
}

function EditCategoryForm({
  target,
  onClose,
  onSaved,
}: { target: EditCategoryTarget } & Omit<EditCategorySheetProps, 'target'>) {
  const { entries, categories } = useData();
  const { saveCategory, deleteCategory } = useDataActions();
  const existing = target.category;
  const [name, setName] = useState(existing?.name ?? '');
  const [icon, setIcon] = useState(existing?.icon ?? 'tag');
  const [error, setError] = useState(false);
  const inUse = existing ? entries.some((e) => e.catId === existing.id) : false;

  const save = async () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError(true);
      return;
    }
    const category: Category = existing
      ? { ...existing, name: trimmed, icon }
      : { id: createId(), name: trimmed, icon, type: target.type, order: categories.length + 100, budget: 0 };
    await saveCategory(category);
    onClose();
    onSaved?.(category.id);
  };

  const remove = async () => {
    if (!existing || inUse) return;
    await deleteCategory(existing.id);
    onClose();
  };

  return (
    <>
      <TextField
        aria-label="Category name"
        placeholder="Name, e.g. Gym"
        maxLength={NAME_MAX}
        value={name}
        aria-invalid={error || undefined}
        hint={error ? 'Give the category a name' : undefined}
        onChange={(e) => {
          setName(e.target.value);
          setError(false);
        }}
      />
      <div className={styles.grid5} role="group" aria-label="Icon">
        {CATEGORY_ICON_CHOICES.map((choice) => (
          <CategoryTile
            key={choice}
            icon={choice}
            label={choice}
            small
            selected={choice === icon}
            onClick={() => setIcon(choice)}
          />
        ))}
      </div>
      <Row gap={10}>
        {existing && (
          <Button variant="soft" block={false} disabled={inUse} onClick={remove}>
            {inUse ? 'In use' : 'Delete'}
          </Button>
        )}
        <Button onClick={save}>Save</Button>
      </Row>
    </>
  );
}
