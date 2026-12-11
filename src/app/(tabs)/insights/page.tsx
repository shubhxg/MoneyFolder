import { Suspense } from 'react';
import { InsightsScreen } from '@/features/insights/InsightsScreen';

// useSearchParams needs a Suspense boundary in a static export.
export default function InsightsPage() {
  return (
    <Suspense>
      <InsightsScreen />
    </Suspense>
  );
}
