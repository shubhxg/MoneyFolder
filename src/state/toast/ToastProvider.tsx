'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './Toast.module.css';

const TOAST_DURATION_MS = 4500;

export interface ToastOptions {
  title: string;
  subtitle?: string;
  /** Shows an Undo button that runs this. */
  undo?: () => void | Promise<void>;
}

type ShowToast = (options: ToastOptions) => void;

const ToastContext = createContext<ShowToast | null>(null);

/** One toast at a time; a new toast replaces the current one. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastOptions & { key: number }) | null>(null);

  const show = useCallback<ShowToast>((options) => setToast({ ...options, key: Date.now() }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const onUndo = async () => {
    const undo = toast?.undo;
    setToast(null);
    await undo?.();
  };

  return (
    <ToastContext.Provider value={useMemo(() => show, [show])}>
      {children}
      {toast && (
        <div key={toast.key} role="status" className={styles.toast}>
          <span className={styles.dot}>
            <Icon name="tick" size={18} color="#7FD9A6" />
          </span>
          <span className={styles.text}>
            <span className={styles.title}>{toast.title}</span>
            {toast.subtitle && <span className={styles.subtitle}>{toast.subtitle}</span>}
          </span>
          {toast.undo && (
            <button type="button" className={styles.undo} onClick={onUndo}>
              Undo
            </button>
          )}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside <ToastProvider>');
  return show;
}
