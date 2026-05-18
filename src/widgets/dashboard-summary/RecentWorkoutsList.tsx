import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { type Workout } from '@/entities/workout';
import { useTranslation } from '@/shared/i18n';
import { WorkoutCard } from '@/widgets/workout-card';

type RecentWorkout = {
  workout: Workout;
  setsCount: number;
  volume: number;
};

type RecentWorkoutsListProps = {
  items: RecentWorkout[];
};

export function RecentWorkoutsList({ items }: RecentWorkoutsListProps) {
  const router = useRouter();
  const { t } = useTranslation();

  if (items.length === 0) {
    return (
      <View className="gap-2">
        <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          {t('dashboard.recent')}
        </Text>
        <View className="rounded-2xl border border-dashed border-border p-5 dark:border-border-dark">
          <Text className="text-center text-sm text-muted dark:text-muted-dark">
            {t('dashboard.recentEmpty')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between">
        <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          {t('dashboard.recent')}
        </Text>
        <Pressable
          onPress={() => router.push('/(tabs)/workouts')}
          hitSlop={6}
          accessibilityRole="button"
        >
          <Text className="text-sm font-semibold text-primary dark:text-primary-dark">
            {t('dashboard.seeAll')}
          </Text>
        </Pressable>
      </View>

      {items.map((item) => (
        <WorkoutCard
          key={item.workout.id}
          workout={item.workout}
          setsCount={item.setsCount}
          volume={item.volume}
          onPress={(w) =>
            router.push({ pathname: '/workout/[id]', params: { id: w.id } })
          }
        />
      ))}
    </View>
  );
}
