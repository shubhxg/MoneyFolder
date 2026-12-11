import type { ReactNode } from 'react';
import { TabBar } from '@/components/layout/TabBar';

/** Top-level screens share the floating tab bar. */
export default function TabsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <TabBar />
    </>
  );
}
