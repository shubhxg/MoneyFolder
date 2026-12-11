'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Chip, ChipGroup } from '@/components/ui/Chip';
import { Keypad } from '@/components/ui/Keypad';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Segmented, type SegmentedOption } from '@/components/ui/Segmented';
import { ROUTES } from '@/config/routes';
import { EditCategorySheet } from '@/features/categories/EditCategorySheet';
import { useMoney } from '@/hooks/useMoney';
import { categoriesOfType } from '@/lib/categories';
import { monthOf, relativeDayLabel, todayKey } from '@/lib/dates';
import { createId } from '@/lib/id';
import { formatTypedAmount } from '@/lib/money';
import { useCategoryLookup, useData, useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { DayKey, Entry, EntryType } from '@/types';
import { applyAmountKey, paiseToTyped, typedAmountToPaise } from './amountInput';
import { CategoryPickerSheet } from './CategoryPickerSheet';
import styles from './AddEntry.module.css';

const NOTE_MAX = 60;

const TYPE_OPTIONS: ReadonlyArray<SegmentedOption<EntryType>> = [
  { value: 'out', label: 'Money out', icon: 'up', tone: 'out' },
  { value: 'in', label: 'Money in', icon: 'down', tone: 'in' },
];

interface AddEntryScreenProps {
  /** Entry being edited; omit to add a new one. */
  editing?: Entry;
  /** Starting date for a new entry. */
  initialDate?: DayKey;
}

/** Add or edit an entry with the keypad. */
export function AddEntryScreen({ editing, initialDate }: AddEntryScreenProps) {
  const { categories } = useData();
  const { saveEntry, deleteEntry } = useDataActions();
  const categoryOf = useCategoryLookup();
  const money = useMoney();
  const toast = useToast();
  const router = useRouter();
  const today = todayKey();

  const [type, setType] = useState<EntryType>(editing?.type ?? 'out');
  const [amountText, setAmountText] = useState(editing ? paiseToTyped(editing.amount) : '0');
  const [catId, setCatId] = useState<string | null>(editing?.catId ?? null);
  const [note, setNote] = useState(editing?.note ?? '');
  const [date, setDate] = useState<DayKey>(editing?.date ?? initialDate ?? today);
  const [sheet, setSheet] = useState<'picker' | 'new' | null>(null);

  const amount = typedAmountToPaise(amountText);
  const category = catId ? categories.find((c) => c.id === catId) : undefined;
  const ready = amount > 0 && Boolean(category);
  const sign = type === 'out' ? '−' : '+';
  const amountLabel = amount
    ? `${sign}${money.currency}${formatTypedAmount(amountText)}`
    : `${money.currency}0`;
  const hint = !amount
    ? 'Type an amount'
    : category
      ? `${type === 'out' ? 'Spent on' : 'Received as'} ${category.name.toLowerCase()}`
      : 'Now pick a category';
  const typeCategories = categoriesOfType(categories, type);

  const changeType = (next: EntryType) => {
    if (next === type) return;
    setType(next);
    setCatId(null);
  };

  const save = async () => {
    if (!ready || !catId) return;
    const fields = { type, amount, catId, note: note.trim(), date };
    if (editing) {
      const updated: Entry = { ...editing, ...fields };
      await saveEntry(updated);
      router.push(ROUTES.entry(updated.id));
      toast({
        title: 'Changes saved',
        subtitle: `${money.entry(updated)} · ${categoryOf(updated.catId).name}`,
        undo: () => saveEntry(editing),
      });
      return;
    }
    const entry: Entry = { id: createId(), ...fields, createdAt: new Date().toISOString() };
    await saveEntry(entry);
    router.push(ROUTES.month(monthOf(entry.date)));
    toast({
      title: 'Entry saved',
      subtitle: `${money.entry(entry)} · ${categoryOf(entry.catId).name} · ${relativeDayLabel(entry.date)}`,
      undo: async () => {
        await deleteEntry(entry.id);
      },
    });
  };

  return (
    <Screen full className={styles.screen}>
      <PageHeader
        title={editing ? 'Edit entry' : 'New entry'}
        backHref={editing ? ROUTES.entry(editing.id) : ROUTES.home}
        backIcon="close"
        backLabel="Close"
      />
      <Segmented label="Entry type" options={TYPE_OPTIONS} value={type} onChange={changeType} />
      <div className={styles.amountBlock}>
        <span
          className={[styles.amount, !amount ? styles.empty : type === 'out' ? styles.out : styles.in].join(
            ' ',
          )}
          aria-live="polite"
        >
          {amountLabel}
        </span>
        <span className={styles.hint}>{hint}</span>
      </div>
      <ChipGroup scroll label="Category">
        {typeCategories.map((c) => (
          <Chip key={c.id} icon={c.icon} selected={c.id === catId} onClick={() => setCatId(c.id)}>
            {c.name}
          </Chip>
        ))}
        <Chip icon="grid" onClick={() => setSheet('picker')}>
          All
        </Chip>
      </ChipGroup>
      <div className={styles.details}>
        <label className={`${styles.input} ${styles.note}`}>
          <Icon name="note" size={18} />
          <input
            placeholder="Where or what? (optional)"
            aria-label="Note"
            maxLength={NOTE_MAX}
            enterKeyHint="done"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
        <label className={`${styles.input} ${styles.date}`}>
          <Icon name="calendar" size={18} />
          <span className={styles.dateLabel}>{relativeDayLabel(date).replace(/^\w{3}, /, '')}</span>
          <input
            type="date"
            aria-label="Date"
            max={today}
            value={date}
            onChange={(e) => {
              const value = e.target.value;
              if (value) setDate(value > today ? today : value);
            }}
          />
        </label>
      </div>
      <Keypad className={styles.keypad} onKey={(key) => setAmountText((raw) => applyAmountKey(raw, key))} />
      <Button disabled={!ready} onClick={save}>
        {ready ? (editing ? 'Save changes' : `Save ${amountLabel}`) : 'Save'}
      </Button>
      <CategoryPickerSheet
        open={sheet === 'picker'}
        categories={typeCategories}
        selectedId={catId}
        onPick={(id) => {
          setCatId(id);
          setSheet(null);
        }}
        onCreate={() => setSheet('new')}
        onClose={() => setSheet(null)}
      />
      <EditCategorySheet
        target={sheet === 'new' ? { category: null, type } : null}
        onClose={() => setSheet(null)}
        onSaved={(id) => setCatId(id)}
      />
    </Screen>
  );
}
