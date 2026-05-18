import { Redirect } from 'expo-router';

import { useUserStore } from '@/entities/user';

export default function Index() {
  const user = useUserStore((s) => s.user);
  return <Redirect href={user ? '/(tabs)/dashboard' : '/login'} />;
}
