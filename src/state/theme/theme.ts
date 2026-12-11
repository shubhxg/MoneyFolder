import { APP_ICONS } from '@/config/app';
import { THEME_STORAGE_KEY } from '@/config/settings';
import type { ThemePreference } from '@/types';

export type ResolvedTheme = 'light' | 'dark';

/** Browser chrome colour per theme; matches `--bg`. */
export const THEME_COLORS: Record<ResolvedTheme, string> = { light: '#F4F4F6', dark: '#111114' };

const DARK_QUERY = '(prefers-color-scheme: dark)';

export const systemPrefersDark = (): boolean => window.matchMedia(DARK_QUERY).matches;

export const resolveTheme = (preference: ThemePreference, prefersDark: boolean): ResolvedTheme =>
  preference === 'dark' || (preference === 'system' && prefersDark) ? 'dark' : 'light';

/** Applies a theme to <html> and the status-bar colour, and remembers it for the next first paint. */
export function applyTheme(preference: ThemePreference): void {
  const theme = resolveTheme(preference, systemPrefersDark());
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Storage can be blocked (e.g. private mode); the theme still applies for this session.
  }
}

/**
 * Points the home-screen icon at the version matching the phone's appearance.
 * iOS can't switch a web app's icon later, so it keeps whichever one is current when the
 * user taps "Add to Home Screen". This follows the phone, not the in-app theme setting,
 * because the icon sits on the phone's home screen.
 */
export function applyHomeScreenIcon(): void {
  const href = APP_ICONS.appleTouch[systemPrefersDark() ? 'dark' : 'light'];
  document
    .querySelectorAll('link[rel="apple-touch-icon"]')
    .forEach((link) => link.setAttribute('href', href));
}

export function watchSystemTheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/**
 * Inline script for <head>: sets the theme before first paint so dark-mode users never see a white flash.
 * Kept tiny and dependency-free because it runs before React.
 */
export const THEME_BOOT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})||"system";if(t==="dark"||(t==="system"&&matchMedia(${JSON.stringify(DARK_QUERY)}).matches)){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",${JSON.stringify(THEME_COLORS.dark)})}}catch(e){}`;
