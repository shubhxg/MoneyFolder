/**
 * Minimal promise wrapper around IndexedDB.
 *
 * The database name and the first three stores are shared with the original
 * (pre-Next.js) app. Do not rename them: users' existing data lives here.
 *
 * Versions:
 * 1. entries, categories, kv (v1 app)
 * 2. adds deposits (fixed deposits)
 *
 * The upgrade only ever adds missing stores, so it works from any older version.
 */
export const DB_NAME = 'money-folders';
export const DB_VERSION = 2;

export const STORES = {
  entries: 'entries',
  categories: 'categories',
  kv: 'kv',
  deposits: 'deposits',
} as const;

export type StoreName = (typeof STORES)[keyof typeof STORES];

let dbPromise: Promise<IDBDatabase> | null = null;

export function openDatabase(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.entries))
        db.createObjectStore(STORES.entries, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.categories))
        db.createObjectStore(STORES.categories, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(STORES.kv)) db.createObjectStore(STORES.kv, { keyPath: 'k' });
      if (!db.objectStoreNames.contains(STORES.deposits))
        db.createObjectStore(STORES.deposits, { keyPath: 'id' });
    };
    request.onsuccess = () => {
      const db = request.result;
      // Let another tab (or a future app version) upgrade the database instead of being blocked by us.
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('The database is open in another tab with an older version.'));
  }).catch((error: unknown) => {
    dbPromise = null; // allow a retry later
    throw error;
  });
  return dbPromise;
}

const requestToPromise = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

export async function getAll<T>(store: StoreName): Promise<T[]> {
  const db = await openDatabase();
  return requestToPromise(db.transaction(store).objectStore(store).getAll() as IDBRequest<T[]>);
}

/** Runs writes in one transaction and resolves once it has committed. */
export async function write(store: StoreName, run: (objectStore: IDBObjectStore) => void): Promise<void> {
  const db = await openDatabase();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    run(tx.objectStore(store));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error ?? new Error('Transaction aborted'));
  });
}

/** Closes and forgets the cached connection (used by tests and before deleting the database). */
export async function resetDatabaseConnection(): Promise<void> {
  const pending = dbPromise;
  dbPromise = null;
  if (pending) (await pending.catch(() => null))?.close();
}
