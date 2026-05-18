import { useFocusEffect, useRouter } from 'expo-router';
import { ListChecks, Plus } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, Text, View } from 'react-native';

import { type Workout, type WorkoutStatus } from '@/entities/workout';
import { calculateTotalVolume } from '@/shared/lib/calculate-volume';
import { useWorkoutRepository } from '@/shared/storage';
import { AppChip } from '@/shared/ui/app-chip';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';
import { useThemeStore } from '@/shared/theme';
import { WorkoutCard } from '@/widgets/workout-card';

type StatusFilter = 'all' | WorkoutStatus;

const STATUS_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
];

type WorkoutSummary = {
  workout: Workout;
  setsCount: number;
  volume: number;
};

export default function WorkoutsScreen() {
  const router = useRouter();
  const repo = useWorkoutRepository();
  const colors = useThemeStore((s) => s.colors);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, []),
  );

  const summaries: WorkoutSummary[] = useMemo(() => {
    const workouts = repo.list({
      status: statusFilter === 'all' ? undefined : statusFilter,
    });
    return workouts.map((workout) => {
      const exercises = repo.listExercises(workout.id);
      const allSets = exercises.flatMap((we) => repo.listSets(we.id));
      return {
        workout,
        setsCount: allSets.length,
        volume: calculateTotalVolume(allSets),
      };
    });
  }, [repo, statusFilter, refreshKey]);

  return (
    <AppScreen padded={false}>
      <View className="gap-3 px-5 pb-3 pt-4">
        <View className="flex-row items-end justify-between">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
              Workouts
            </Text>
            <Text className="mt-1 text-base text-muted dark:text-muted-dark">
              {summaries.length} {summaries.length === 1 ? 'workout' : 'workouts'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/workout/create')}
            accessibilityRole="button"
            accessibilityLabel="New workout"
            className="h-11 w-11 items-center justify-center rounded-full bg-primary active:opacity-90 dark:bg-primary-dark"
          >
            <Plus color={colors.primaryForeground} size={22} strokeWidth={2.5} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pr-2"
        >
          {STATUS_OPTIONS.map((opt) => (
            <AppChip
              key={opt.value}
              label={opt.label}
              selected={statusFilter === opt.value}
              onPress={() => setStatusFilter(opt.value)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={summaries}
        keyExtractor={(item) => item.workout.id}
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item.workout}
            setsCount={item.setsCount}
            volume={item.volume}
            onPress={(w) =>
              router.push({ pathname: '/workout/[id]', params: { id: w.id } })
            }
          />
        )}
        contentContainerClassName="px-5 pb-8 gap-2"
        ItemSeparatorComponent={() => <View className="h-2" />}
        ListEmptyComponent={
          <EmptyState
            icon={ListChecks}
            title="No workouts yet"
            description="Tap + to start your first workout."
          />
        }
      />
    </AppScreen>
  );
}
