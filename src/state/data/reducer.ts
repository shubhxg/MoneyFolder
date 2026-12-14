import { DEFAULT_SETTINGS } from '@/config/settings';
import type { Category, Deposit, Entry, MonthKey, Settings, Sticker, StickerMap } from '@/types';

/** In-memory copy of everything persisted in IndexedDB. */
export interface DataState {
  entries: Entry[];
  categories: Category[];
  settings: Settings;
  stickers: StickerMap;
  deposits: Deposit[];
}

export const EMPTY_DATA: DataState = {
  entries: [],
  categories: [],
  settings: DEFAULT_SETTINGS,
  stickers: {},
  deposits: [],
};

export type DataAction =
  | { type: 'loaded'; data: DataState }
  | { type: 'entry/upsert'; entry: Entry }
  | { type: 'entries/add'; entries: Entry[] }
  | { type: 'entry/remove'; id: string }
  | { type: 'category/upsert'; category: Category }
  | { type: 'categories/add'; categories: Category[] }
  | { type: 'category/remove'; id: string }
  | { type: 'settings/update'; patch: Partial<Settings> }
  | { type: 'stickers/set'; month: MonthKey; stickers: Sticker[] }
  | { type: 'deposit/upsert'; deposit: Deposit }
  | { type: 'deposits/add'; deposits: Deposit[] }
  | { type: 'deposit/remove'; id: string };

const upsert = <T extends { id: string }>(list: readonly T[], item: T): T[] => {
  const index = list.findIndex((x) => x.id === item.id);
  if (index < 0) return [...list, item];
  const next = list.slice();
  next[index] = item;
  return next;
};

/** Pure state transitions. Persistence happens in the provider, never here. */
export function dataReducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'loaded':
      return action.data;
    case 'entry/upsert':
      return { ...state, entries: upsert(state.entries, action.entry) };
    case 'entries/add':
      return { ...state, entries: [...state.entries, ...action.entries] };
    case 'entry/remove':
      return { ...state, entries: state.entries.filter((e) => e.id !== action.id) };
    case 'category/upsert':
      return { ...state, categories: upsert(state.categories, action.category) };
    case 'categories/add':
      return { ...state, categories: [...state.categories, ...action.categories] };
    case 'category/remove':
      return { ...state, categories: state.categories.filter((c) => c.id !== action.id) };
    case 'settings/update':
      return { ...state, settings: { ...state.settings, ...action.patch } };
    case 'deposit/upsert':
      return { ...state, deposits: upsert(state.deposits, action.deposit) };
    case 'deposits/add':
      return { ...state, deposits: [...state.deposits, ...action.deposits] };
    case 'deposit/remove':
      return { ...state, deposits: state.deposits.filter((d) => d.id !== action.id) };
    case 'stickers/set': {
      const stickers = { ...state.stickers };
      if (action.stickers.length) stickers[action.month] = action.stickers;
      else delete stickers[action.month];
      return { ...state, stickers };
    }
  }
}
