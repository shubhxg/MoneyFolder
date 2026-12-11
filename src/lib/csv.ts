import type { Category, Entry, EntryType } from '@/types';
import { isDayKey } from './dates';

export const CSV_HEADER = ['date', 'type', 'amount', 'category', 'note'] as const;

const escapeCell = (value: string): string =>
  /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

/** Serialises entries, oldest first, in the app's import/export format. */
export function entriesToCsv(entries: readonly Entry[], categoryName: (id: string) => string): string {
  const rows = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => [e.date, e.type, (e.amount / 100).toFixed(2), categoryName(e.catId), e.note]);
  return [CSV_HEADER as readonly string[], ...rows].map((r) => r.map(escapeCell).join(',')).join('\n');
}

/** RFC 4180-style parser: quoted cells, escaped quotes, CRLF or LF line endings. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const src = text.replace(/^﻿/, '');

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim()));
}

export interface ParsedRow {
  date: string;
  type: EntryType;
  amount: number;
  category: string;
  note: string;
}

/** Turns CSV text into validated rows. Rows without a valid date or amount are skipped. */
export function parseEntryRows(text: string): ParsedRow[] {
  const [header, ...rows] = parseCsv(text);
  if (!header) return [];
  const cols = header.map((h) => h.trim().toLowerCase());
  const col = (name: string) => cols.indexOf(name);
  const iDate = col('date');
  const iAmount = col('amount');
  if (iDate < 0 || iAmount < 0) return [];
  const iType = col('type');
  const iCat = col('category');
  const iNote = col('note');

  const out: ParsedRow[] = [];
  for (const r of rows) {
    const date = (r[iDate] ?? '').trim();
    if (!isDayKey(date)) continue;
    const raw = Math.round(parseFloat(String(r[iAmount] ?? '').replace(/[^\d.-]/g, '')) * 100);
    if (!raw) continue;
    const typed = (iType >= 0 ? (r[iType] ?? '') : '').trim().toLowerCase();
    const type: EntryType = typed === 'in' || typed === 'out' ? typed : raw < 0 ? 'out' : 'in';
    out.push({
      date,
      type,
      amount: Math.abs(raw),
      category: ((iCat >= 0 ? r[iCat] : '') ?? '').trim() || (type === 'in' ? 'Other income' : 'Other'),
      note: ((iNote >= 0 ? r[iNote] : '') ?? '').trim(),
    });
  }
  return out;
}

const entryKey = (e: Pick<Entry, 'date' | 'type' | 'amount' | 'catId' | 'note'>) =>
  [e.date, e.type, e.amount, e.catId, e.note].join('|');

/**
 * Builds the entries and categories to add for an import.
 * Rows that match existing entries are skipped (so importing a file twice is safe),
 * while genuine repeats inside the file are kept. Each new entry is stamped 1 ms after
 * the previous one, so entries on the same day keep the file's order (later rows newest),
 * as in v1.
 */
export function planImport(
  rows: readonly ParsedRow[],
  existing: { entries: readonly Entry[]; categories: readonly Category[] },
  makeId: () => string,
  nowMs: number,
): { entries: Entry[]; categories: Category[] } {
  const remaining = new Map<string, number>();
  for (const e of existing.entries) remaining.set(entryKey(e), (remaining.get(entryKey(e)) ?? 0) + 1);

  const categories = [...existing.categories];
  const newCategories: Category[] = [];
  const newEntries: Entry[] = [];

  for (const row of rows) {
    let cat = categories.find(
      (c) => c.type === row.type && c.name.toLowerCase() === row.category.toLowerCase(),
    );
    if (!cat) {
      cat = {
        id: makeId(),
        name: row.category,
        icon: 'tag',
        type: row.type,
        order: categories.length + 100,
        budget: 0,
      };
      categories.push(cat);
      newCategories.push(cat);
    }
    const candidate = { date: row.date, type: row.type, amount: row.amount, catId: cat.id, note: row.note };
    const key = entryKey(candidate);
    const left = remaining.get(key) ?? 0;
    if (left > 0) {
      remaining.set(key, left - 1);
      continue;
    }
    newEntries.push({
      id: makeId(),
      ...candidate,
      createdAt: new Date(nowMs + newEntries.length).toISOString(),
    });
  }
  return { entries: newEntries, categories: newCategories };
}
