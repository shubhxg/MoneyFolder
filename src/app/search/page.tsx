import { Suspense } from 'react';
import { SearchScreen } from '@/features/search/SearchScreen';

// useSearchParams needs a Suspense boundary in a static export.
export default function SearchPage() {
  return (
    <Suspense>
      <SearchScreen />
    </Suspense>
  );
}
