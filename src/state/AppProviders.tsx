'use client';

import type { ReactNode } from 'react';
import { DataProvider } from './data/DataProvider';
import { LockProvider } from './lock/LockProvider';
import { ThemeSync } from './theme/ThemeSync';
import { ToastProvider } from './toast/ToastProvider';

/** Every client-side provider, in dependency order. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <DataProvider>
      <ThemeSync />
      <LockProvider>
        <ToastProvider>{children}</ToastProvider>
      </LockProvider>
    </DataProvider>
  );
}
