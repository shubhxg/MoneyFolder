'use client';

import { useEffect } from 'react';
import { useData } from '@/state/data/DataProvider';
import { applyTheme, watchSystemTheme } from './theme';

/** Keeps <html data-theme> in step with the saved preference and, for "system", the OS setting. */
export function ThemeSync() {
  const { status, settings } = useData();
  const preference = settings.theme;

  useEffect(() => {
    // Until data loads, the boot script's choice stands; applying the default here would flash.
    if (status !== 'ready') return;
    applyTheme(preference);
    if (preference !== 'system') return;
    return watchSystemTheme(() => applyTheme(preference));
  }, [status, preference]);

  return null;
}
