import { Suspense } from 'react';
import { EntryRoute } from '@/features/entry/EntryRoute';

// useSearchParams needs a Suspense boundary in a static export.
export default function EntryPage() {
  return (
    <Suspense>
      <EntryRoute />
    </Suspense>
  );
}
