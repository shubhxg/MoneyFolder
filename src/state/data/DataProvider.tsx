'use client';

import {
  createContext,
  type Context,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createDefaultCategories, UNKNOWN_CATEGORY } from '@/config/categories';
import { DEFAULT_SETTINGS } from '@/config/settings';
import { planDepositImport, planImport, type ParsedCsv } from '@/lib/csv';
import { createId } from '@/lib/id';
import {
  categoriesRepo,
  clearAll,
  depositsRepo,
  entriesRepo,
  loadAll,
  saveSettings,
  saveStickers,
} from '@/lib/db/repository';
import type { Category, Deposit, Entry, MonthKey, Settings, Sticker } from '@/types';
import { dataReducer, EMPTY_DATA, type DataAction, type DataState } from './reducer';

export type LoadStatus = 'loading' | 'ready' | 'unavailable';

export interface DataActions {
  saveEntry(entry: Entry): Promise<void>;
  /** Removes an entry and returns a function that puts it back. */
  deleteEntry(id: string): Promise<() => Promise<void>>;
  saveCategory(category: Category): Promise<void>;
  deleteCategory(id: string): Promise<void>;
  updateSettings(patch: Partial<Settings>): Promise<void>;
  /** Replaces a month's stickers with the result of `update`, which receives the current list. */
  updateMonthStickers(month: MonthKey, update: (stickers: readonly Sticker[]) => Sticker[]): Promise<void>;
  saveDeposit(deposit: Deposit): Promise<void>;
  /** Removes a deposit (to fix a mistake) and returns a function that puts it back. */
  deleteDeposit(id: string): Promise<() => Promise<void>>;
  /** Adds rows from a CSV, skipping ones that already exist. Returns how many of each were added. */
  importCsv(rows: ParsedCsv): Promise<{ entries: number; deposits: number }>;
  /** Deletes everything and returns the app to first-run state. */
  wipeAll(): Promise<void>;
}

const DataContext = createContext<(DataState & { status: LoadStatus }) | null>(null);
const ActionsContext = createContext<DataActions | null>(null);

/** Loads the IndexedDB data once and keeps memory and storage in step. */
export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(dataReducer, EMPTY_DATA);
  const [status, setStatus] = useState<LoadStatus>('loading');
  // Actions read the latest state through this ref so their identities stay stable.
  // `apply` advances it synchronously, so back-to-back actions never see stale data.
  const stateRef = useRef(state);
  const apply = useCallback((action: DataAction) => {
    stateRef.current = dataReducer(stateRef.current, action);
    dispatch(action);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = await loadAll();
        let categories = stored.categories;
        if (!categories.length) {
          categories = createDefaultCategories();
          await categoriesRepo.putMany(categories);
        }
        if (cancelled) return;
        apply({
          type: 'loaded',
          data: {
            entries: stored.entries,
            categories,
            settings: { ...DEFAULT_SETTINGS, ...stored.settings },
            stickers: stored.stickers,
            deposits: stored.deposits,
          },
        });
        setStatus('ready');
        navigator.storage?.persist?.().catch(() => undefined);
      } catch (error) {
        console.error('Could not open local storage', error);
        if (!cancelled) setStatus('unavailable');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [apply]);

  const actions = useMemo<DataActions>(
    () => ({
      async saveEntry(entry) {
        await entriesRepo.put(entry);
        apply({ type: 'entry/upsert', entry });
      },
      async deleteEntry(id) {
        const entry = stateRef.current.entries.find((e) => e.id === id);
        await entriesRepo.remove(id);
        apply({ type: 'entry/remove', id });
        return async () => {
          if (!entry) return;
          await entriesRepo.put(entry);
          apply({ type: 'entry/upsert', entry });
        };
      },
      async saveCategory(category) {
        await categoriesRepo.put(category);
        apply({ type: 'category/upsert', category });
      },
      async deleteCategory(id) {
        await categoriesRepo.remove(id);
        apply({ type: 'category/remove', id });
      },
      async updateSettings(patch) {
        await saveSettings({ ...stateRef.current.settings, ...patch });
        apply({ type: 'settings/update', patch });
      },
      async updateMonthStickers(month, update) {
        const action: DataAction = {
          type: 'stickers/set',
          month,
          stickers: update(stateRef.current.stickers[month] ?? []),
        };
        await saveStickers(dataReducer(stateRef.current, action).stickers);
        apply(action);
      },
      async saveDeposit(deposit) {
        await depositsRepo.put(deposit);
        apply({ type: 'deposit/upsert', deposit });
      },
      async deleteDeposit(id) {
        const deposit = stateRef.current.deposits.find((d) => d.id === id);
        await depositsRepo.remove(id);
        apply({ type: 'deposit/remove', id });
        return async () => {
          if (!deposit) return;
          await depositsRepo.put(deposit);
          apply({ type: 'deposit/upsert', deposit });
        };
      },
      async importCsv(rows) {
        const { entries, categories, deposits } = stateRef.current;
        const now = Date.now();
        const plan = planImport(rows.entries, { entries, categories }, createId, now);
        const newDeposits = planDepositImport(rows.deposits, deposits, createId, now);
        if (plan.categories.length) {
          await categoriesRepo.putMany(plan.categories);
          apply({ type: 'categories/add', categories: plan.categories });
        }
        if (plan.entries.length) {
          await entriesRepo.putMany(plan.entries);
          apply({ type: 'entries/add', entries: plan.entries });
        }
        if (newDeposits.length) {
          await depositsRepo.putMany(newDeposits);
          apply({ type: 'deposits/add', deposits: newDeposits });
        }
        return { entries: plan.entries.length, deposits: newDeposits.length };
      },
      async wipeAll() {
        await clearAll();
        const categories = createDefaultCategories();
        await categoriesRepo.putMany(categories);
        await saveSettings(DEFAULT_SETTINGS);
        apply({ type: 'loaded', data: { ...EMPTY_DATA, categories } });
      },
    }),
    [apply],
  );

  const value = useMemo(() => ({ ...state, status }), [state, status]);

  return (
    <DataContext.Provider value={value}>
      <ActionsContext.Provider value={actions}>{children}</ActionsContext.Provider>
    </DataContext.Provider>
  );
}

function useRequired<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (!value) throw new Error(`${name} must be used inside <DataProvider>`);
  return value;
}

/** All stored data plus the load status. */
export const useData = () => useRequired(DataContext, 'useData');

/** Persisting actions. Stable across renders. */
export const useDataActions = () => useRequired(ActionsContext, 'useDataActions');

/** Looks up categories by id, falling back to a neutral placeholder for orphaned entries. */
export function useCategoryLookup() {
  const { categories } = useData();
  return useCallback(
    (id: string): Category => categories.find((c) => c.id === id) ?? { ...UNKNOWN_CATEGORY, id },
    [categories],
  );
}
