import { Suspense } from 'react';
import { MonthRoute } from '@/features/month/MonthRoute';

// useSearchParams needs a Suspense boundary in a static export.
export default function MonthPage() {
  return (
    <Suspense>
      <MonthRoute />
    </Suspense>
  );
}
