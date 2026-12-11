import type { Settings, ThemePreference } from '@/types';

export const DEFAULT_SETTINGS: Settings = {
  name: '',
  currency: '₹',
  budget: 0,
  lockHash: null,
  setupDone: false,
  view: 'grid',
  theme: 'system',
};

/** Symbols the user can pick. Some carry a trailing space by design (e.g. "AED 25"). */
export const CURRENCIES = ['₹', '$', '€', '£', 'AED '] as const;

export const THEME_OPTIONS: Array<{ value: ThemePreference; label: string; description: string }> = [
  { value: 'light', label: 'Light', description: 'Bright and clean' },
  { value: 'dark', label: 'Dark', description: 'Easy on the eyes at night' },
  { value: 'system', label: 'Match iPhone', description: 'Follows your iPhone’s Light/Dark setting' },
];

/** Mirrors the theme choice in localStorage so the first paint has the right colours. */
export const THEME_STORAGE_KEY = 'mf-theme';
