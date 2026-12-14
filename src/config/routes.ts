import type { DayKey, MonthKey } from '@/types';

/**
 * Every in-app URL, built in one place. The app is a static export, so per-item pages
 * take their id as a query parameter instead of a dynamic path segment.
 */
const withQuery = (path: string, params: Record<string, string | undefined>): string => {
  const query = new URLSearchParams(
    Object.entries(params).filter((e): e is [string, string] => Boolean(e[1])),
  );
  const qs = query.toString();
  return qs ? `${path}?${qs}` : path;
};

export const ROUTES = {
  home: '/',
  welcome: '/welcome/',
  setup: '/setup/',
  setupStickers: '/setup/stickers/',
  setupGarden: '/setup/garden/',
  search: '/search/',
  insights: '/insights/',
  budgets: '/budgets/',
  settings: '/settings/',
  categories: '/categories/',
  export: '/export/',
  fd: '/fd/',
  month: (month: MonthKey) => withQuery('/month/', { key: month }),
  entry: (id: string) => withQuery('/entry/', { id }),
  add: (options: { id?: string; date?: DayKey } = {}) => withQuery('/add/', options),
  garden: (month?: MonthKey) => withQuery('/garden/', { month }),
} as const;

/** Paths that work before setup is finished. */
export const ONBOARDING_PATHS = [ROUTES.welcome, ROUTES.setup, ROUTES.setupStickers, ROUTES.setupGarden];
