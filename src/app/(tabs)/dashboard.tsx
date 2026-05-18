import { Text, View } from 'react-native';

import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';

export default function DashboardScreen() {
  return (
    <AppScreen scroll>
      <View className="gap-4">
        <View>
          <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
            Dashboard
          </Text>
          <Text className="mt-1 text-base text-muted dark:text-muted-dark">
            Start your workout, track your progress.
          </Text>
        </View>

        <AppCard>
          <Text className="text-sm font-medium text-muted dark:text-muted-dark">
            Stage 1 placeholder
          </Text>
          <Text className="mt-1 text-foreground dark:text-foreground-dark">
            Recent workouts, weekly volume and quick actions will land in Stage 6.
          </Text>
        </AppCard>
      </View>
    </AppScreen>
  );
}
