import { beforeEach, describe, expect, it } from 'vitest';
import { DB_NAME, resetDatabaseConnection } from '../db/database';
import {
  categoriesRepo,
  clearAll,
  depositsRepo,
  entriesRepo,
  loadAll,
  saveSettings,
  saveStickers,
} from '../db/repository';
import { DEFAULT_SETTINGS } from '@/config/settings';

beforeEach(async () => {
  await resetDatabaseConnection();
  await new Promise((r) => {
    const req = indexedDB.deleteDatabase(DB_NAME);
    req.onsuccess = req.onerror = req.onblocked = () => r(null);
  });
});

describe('repository', () => {
  it('starts empty', async () => {
    expect(await loadAll()).toEqual({
      entries: [],
      categories: [],
      settings: null,
      stickers: {},
      deposits: [],
    });
  });

  it('saves and loads everything', async () => {
    await entriesRepo.put({
      id: 'e1',
      date: '2026-11-22',
      type: 'out',
      amount: 9000,
      catId: 'c2',
      note: '',
      createdAt: '',
    });
    await categoriesRepo.put({ id: 'c2', name: 'Café', icon: 'cafe', type: 'out', order: 2, budget: 0 });
    await saveSettings({ ...DEFAULT_SETTINGS, name: 'Shubh' });
    await saveStickers({ '2026-11': [{ id: 's', kind: 'cat', x: 50, y: 50, r: 0 }] });
    const data = await loadAll();
    expect(data.entries).toHaveLength(1);
    expect(data.categories[0]?.name).toBe('Café');
    expect(data.settings?.name).toBe('Shubh');
    expect(data.stickers['2026-11']?.[0]?.kind).toBe('cat');
    await entriesRepo.remove('e1');
    expect((await loadAll()).entries).toHaveLength(0);
  });

  it('reads data written by the original app (same database, same shapes)', async () => {
    // Simulate the legacy app writing directly with its own schema.
    await new Promise<void>((resolve) => {
      const req = indexedDB.open('money-folders', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        db.createObjectStore('entries', { keyPath: 'id' });
        db.createObjectStore('categories', { keyPath: 'id' });
        db.createObjectStore('kv', { keyPath: 'k' });
      };
      req.onsuccess = () => {
        const tx = req.result.transaction(['entries', 'kv'], 'readwrite');
        tx.objectStore('entries').put({
          id: 'old',
          type: 'in',
          amount: 100,
          catId: 'c13',
          note: 'Salary',
          date: '2026-06-22',
          createdAt: 'x',
        });
        tx.objectStore('kv').put({ k: 'settings', v: { name: 'Shubh', theme: 'dark', setupDone: true } });
        tx.oncomplete = () => {
          req.result.close();
          resolve();
        };
      };
    });
    await resetDatabaseConnection();
    const data = await loadAll();
    expect(data.entries[0]?.note).toBe('Salary');
    expect(data.settings).toMatchObject({ name: 'Shubh', theme: 'dark', setupDone: true });
    // Opening it upgraded the database to v2 and added the deposits store.
    expect(data.deposits).toEqual([]);
  });

  it('saves, loads and removes fixed deposits', async () => {
    const deposit = { id: 'd1', amount: 8_500_000, date: '2026-11-10', note: 'SBI', createdAt: 'x' };
    await depositsRepo.put(deposit);
    expect((await loadAll()).deposits).toEqual([deposit]);
    await depositsRepo.remove('d1');
    expect((await loadAll()).deposits).toEqual([]);
  });

  it('clears everything', async () => {
    await saveSettings(DEFAULT_SETTINGS);
    await depositsRepo.put({ id: 'd1', amount: 100, date: '2026-11-10', note: '', createdAt: 'x' });
    await clearAll();
    const data = await loadAll();
    expect(data.settings).toBeNull();
    expect(data.deposits).toEqual([]);
  });
});
