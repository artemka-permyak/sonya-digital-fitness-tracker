import { type ReactNode, useEffect } from 'react';

import { useUserRepository } from './user.repository';
import { useUserStore } from './store';

type UserHydratorProps = {
  children: ReactNode;
};

export function UserHydrator({ children }: UserHydratorProps) {
  const repo = useUserRepository();
  const isHydrated = useUserStore((s) => s.isHydrated);

  useEffect(() => {
    if (isHydrated) return;
    useUserStore.getState().hydrate(repo);
  }, [repo, isHydrated]);

  if (!isHydrated) return null;
  return <>{children}</>;
}
