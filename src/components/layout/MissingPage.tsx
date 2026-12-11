import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Screen } from '@/components/ui/Screen';
import { ROUTES } from '@/config/routes';

/** Shown when a link points at something that doesn't exist (any more). */
export function MissingPage({ title, body }: { title: string; body?: string }) {
  return (
    <Screen full>
      <EmptyState
        grow
        icon="warn"
        title={title}
        body={body}
        action={
          <Button href={ROUTES.home} block={false}>
            Back to Home
          </Button>
        }
      />
    </Screen>
  );
}
