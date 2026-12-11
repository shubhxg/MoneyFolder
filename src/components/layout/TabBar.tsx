'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/icons/Icon';
import { ROUTES } from '@/config/routes';
import styles from './TabBar.module.css';

const TABS = [
  {
    href: ROUTES.home,
    icon: 'folder',
    label: 'Months',
    match: (p: string) => p === '/' || p.startsWith('/month'),
  },
  {
    href: ROUTES.insights,
    icon: 'chart',
    label: 'Insights',
    match: (p: string) => p.startsWith('/insights'),
  },
  {
    href: ROUTES.settings,
    icon: 'setting',
    label: 'Settings',
    match: (p: string) => p.startsWith('/settings'),
  },
] as const;

/** Floating bottom navigation with the add button. */
export function TabBar() {
  const pathname = usePathname();
  return (
    <div className={styles.wrap}>
      <div className={styles.fade} />
      <nav className={styles.bar} aria-label="Main">
        <div className={styles.tabs}>
          {TABS.map((tab) => {
            const active = tab.match(pathname);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                className={[styles.tab, active && styles.active].filter(Boolean).join(' ')}
              >
                <Icon name={tab.icon} size={22} strokeWidth={active ? 1.7 : 1.5} />
                {tab.label}
              </Link>
            );
          })}
        </div>
        <Link href={ROUTES.add()} aria-label="Add entry" className={styles.fab}>
          <Icon name="add" size={24} strokeWidth={2} />
        </Link>
      </nav>
    </div>
  );
}
