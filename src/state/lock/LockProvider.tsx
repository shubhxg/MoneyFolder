'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface LockState {
  /** True once the PIN was entered (or set) in this session. Never persisted. */
  unlocked: boolean;
  unlock(): void;
}

const LockContext = createContext<LockState | null>(null);

export function LockProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const value = useMemo(() => ({ unlocked, unlock: () => setUnlocked(true) }), [unlocked]);
  return <LockContext.Provider value={value}>{children}</LockContext.Provider>;
}

export function useLock(): LockState {
  const value = useContext(LockContext);
  if (!value) throw new Error('useLock must be used inside <LockProvider>');
  return value;
}
