/**
 * Domain types. These shapes are persisted in IndexedDB and must stay
 * backward compatible with data saved by earlier versions of the app.
 */

/** Money is always stored as an integer number of paise (1/100 of the currency unit). */
export type Paise = number;

/** A calendar day, `YYYY-MM-DD`. */
export type DayKey = string;

/** A calendar month, `YYYY-MM`. */
export type MonthKey = string;

export type EntryType = 'in' | 'out';

export interface Entry {
  id: string;
  type: EntryType;
  amount: Paise;
  catId: string;
  note: string;
  date: DayKey;
  /** ISO timestamp, used to order entries within a day. */
  createdAt: string;
}

export type IconName = string;

export interface Category {
  id: string;
  name: string;
  icon: IconName;
  type: EntryType;
  order: number;
  /** Monthly budget for this category in paise; 0 means none. */
  budget: Paise;
}

export type ThemePreference = 'system' | 'light' | 'dark';
export type HomeView = 'grid' | 'list';

export interface Settings {
  name: string;
  /** Currency symbol, e.g. `₹`. Some symbols carry a trailing space, e.g. `AED `. */
  currency: string;
  /** Total monthly spending budget in paise; 0 means none. */
  budget: Paise;
  /** SHA-256 hash of the PIN, or null when the lock is off. */
  lockHash: string | null;
  setupDone: boolean;
  view: HomeView;
  theme: ThemePreference;
}

export type StickerKind = 'tomato' | 'potato' | 'cat' | 'dog' | 'mango' | 'pineapple';

export interface Sticker {
  id: string;
  kind: StickerKind;
  /** Centre position as a percentage of the folder card's width. */
  x: number;
  /** Centre position as a percentage of the folder card's height. */
  y: number;
  /** Rotation in degrees. */
  r: number;
}

/** Stickers grouped by the month folder they belong to. */
export type StickerMap = Record<MonthKey, Sticker[]>;

export interface MonthStats {
  /** Total money in. */
  in: Paise;
  /** Total money out. */
  out: Paise;
  /** Number of entries. */
  count: number;
  /** in − out. */
  net: Paise;
}

/** Every pixel plant the garden can show. The first five are blooms, from a 1-day to a 5+ day streak. */
export type PlantKind =
  'daisy' | 'tulip' | 'sunflower' | 'lavender' | 'golden' | 'sprout' | 'bud' | 'wilted' | 'seed' | 'none';

/** An entry type, or both. Used by list filters. */
export type TypeFilter = 'all' | EntryType;

/** Money put into a fixed deposit. Kept apart from entries: it never counts as money in or out. */
export interface Deposit {
  id: string;
  amount: Paise;
  date: DayKey;
  /** Bank or FD name, optional. */
  note: string;
  createdAt: string;
}
