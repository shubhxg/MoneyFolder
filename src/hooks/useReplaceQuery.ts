'use client';

import { usePathname } from 'next/navigation';
import { useCallback } from 'react';

/**
 * Updates the current URL's query string without a navigation or a new history entry.
 * Next.js keeps useSearchParams in sync with history.replaceState.
 */
export function useReplaceQuery() {
  const pathname = usePathname();
  return useCallback(
    (params: URLSearchParams) => {
      const query = params.toString();
      window.history.replaceState(null, '', query ? `${pathname}?${query}` : pathname);
    },
    [pathname],
  );
}
