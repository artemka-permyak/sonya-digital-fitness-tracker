import { Text, View } from 'react-native';

import { useExerciseRepository } from '@/shared/storage';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';

export default function DashboardScreen() {
  const exerciseRepository = useExerciseRepository();
  const exerciseCount = exerciseRepository.count();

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
            Storage smoke check
          </Text>
          <Text className="mt-1 text-foreground dark:text-foreground-dark">
            {exerciseCount} exercises loaded from local database.
          </Text>
          <Text className="mt-2 text-xs text-muted dark:text-muted-dark">
            Recent workouts, weekly volume and quick actions arrive in Stage 6.
          </Text>
        </AppCard>
      </View>
    </AppScreen>
  );
}
