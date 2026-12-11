import { Suspense } from 'react';
import { AddEntryRoute } from '@/features/add/AddEntryRoute';

// useSearchParams needs a Suspense boundary in a static export.
export default function AddEntryPage() {
  return (
    <Suspense>
      <AddEntryRoute />
    </Suspense>
  );
}
