'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { EmptyState } from '@/components/ui/EmptyState';
import { Screen } from '@/components/ui/Screen';
import { ONBOARDING_PATHS, ROUTES } from '@/config/routes';
import { LockScreen } from '@/features/lock/LockScreen';
import { useData } from '@/state/data/DataProvider';
import { useLock } from '@/state/lock/LockProvider';

const isOnboardingPath = (pathname: string) =>
  ONBOARDING_PATHS.some((p) => pathname === p || pathname === p.replace(/\/$/, ''));

/**
 * Decides what the user may see: nothing while data loads, onboarding until setup is done,
 * the PIN screen while locked, otherwise the requested page.
 */
export function AppGate({ children }: { children: ReactNode }) {
  const { status, settings } = useData();
  const { unlocked } = useLock();
  const pathname = usePathname();
  const router = useRouter();

  const onboarding = isOnboardingPath(pathname);
  const needsWelcome = status === 'ready' && !settings.setupDone && !onboarding;

  useEffect(() => {
    if (needsWelcome) router.replace(ROUTES.welcome);
  }, [needsWelcome, router]);

  if (status === 'loading' || needsWelcome) return null;

  if (status === 'unavailable') {
    return (
      <Screen full>
        <EmptyState
          grow
          icon="warn"
          title="Storage isn’t available"
          body="This browser blocked local storage (for example in Private mode). Open the app in normal Safari and add it to your home screen."
        />
      </Screen>
    );
  }

  if (settings.setupDone && settings.lockHash && !unlocked)
    return <LockScreen lockHash={settings.lockHash} />;

  return <>{children}</>;
}
