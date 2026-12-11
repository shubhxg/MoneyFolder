import { Suspense } from 'react';
import { GardenScreen } from '@/features/garden/GardenScreen';

// useSearchParams needs a Suspense boundary in a static export.
export default function GardenPage() {
  return (
    <Suspense>
      <GardenScreen />
    </Suspense>
  );
}
