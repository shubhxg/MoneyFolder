import type { Category, Deposit, Entry, Settings, StickerMap } from '@/types';
import { getAll, STORES, write } from './database';

const KV_SETTINGS = 'settings';
const KV_STICKERS = 'stickers';

interface KvRecord<T> {
  k: string;
  v: T;
}

export interface StoredData {
  entries: Entry[];
  categories: Category[];
  settings: Partial<Settings> | null;
  stickers: StickerMap;
  deposits: Deposit[];
}

/** Loads everything the app needs in one go. */
export async function loadAll(): Promise<StoredData> {
  const [entries, categories, kv, deposits] = await Promise.all([
    getAll<Entry>(STORES.entries),
    getAll<Category>(STORES.categories),
    getAll<KvRecord<unknown>>(STORES.kv),
    getAll<Deposit>(STORES.deposits),
  ]);
  const find = <T>(key: string): T | undefined => kv.find((r) => r.k === key)?.v as T | undefined;
  return {
    entries,
    categories,
    settings: find<Partial<Settings>>(KV_SETTINGS) ?? null,
    stickers: find<StickerMap>(KV_STICKERS) ?? {},
    deposits,
  };
}

export const entriesRepo = {
  put: (entry: Entry) => write(STORES.entries, (s) => s.put(entry)),
  putMany: (entries: readonly Entry[]) => write(STORES.entries, (s) => entries.forEach((e) => s.put(e))),
  remove: (id: string) => write(STORES.entries, (s) => s.delete(id)),
};

export const categoriesRepo = {
  put: (category: Category) => write(STORES.categories, (s) => s.put(category)),
  putMany: (categories: readonly Category[]) =>
    write(STORES.categories, (s) => categories.forEach((c) => s.put(c))),
  remove: (id: string) => write(STORES.categories, (s) => s.delete(id)),
};

export const depositsRepo = {
  put: (deposit: Deposit) => write(STORES.deposits, (s) => s.put(deposit)),
  putMany: (deposits: readonly Deposit[]) => write(STORES.deposits, (s) => deposits.forEach((d) => s.put(d))),
  remove: (id: string) => write(STORES.deposits, (s) => s.delete(id)),
};

export const saveSettings = (settings: Settings) =>
  write(STORES.kv, (s) => s.put({ k: KV_SETTINGS, v: settings } satisfies KvRecord<Settings>));

export const saveStickers = (stickers: StickerMap) =>
  write(STORES.kv, (s) => s.put({ k: KV_STICKERS, v: stickers } satisfies KvRecord<StickerMap>));

export async function clearAll(): Promise<void> {
  await Promise.all([
    write(STORES.entries, (s) => s.clear()),
    write(STORES.categories, (s) => s.clear()),
    write(STORES.kv, (s) => s.clear()),
    write(STORES.deposits, (s) => s.clear()),
  ]);
}
