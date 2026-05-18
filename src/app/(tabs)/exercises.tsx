import { useFocusEffect, useRouter } from 'expo-router';
import { Dumbbell, Plus } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

import { type Exercise, type Equipment, type MuscleGroup } from '@/entities/exercise';
import { ExerciseFilters } from '@/features/exercises/exercise-filters';
import { ExerciseSearch } from '@/features/exercises/exercise-search';
import { useExerciseRepository } from '@/shared/storage';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useThemeStore } from '@/shared/theme';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';
import { ExerciseCard } from '@/widgets/exercise-card';

export default function ExercisesScreen() {
  const router = useRouter();
  const colors = useThemeStore((s) => s.colors);
  const repo = useExerciseRepository();

  const [query, setQuery] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup | null>(null);
  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const debouncedQuery = useDebouncedValue(query, 200);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, []),
  );

  const exercises = useMemo(
    () =>
      repo.list({
        query: debouncedQuery,
        muscleGroup: muscleGroup ?? undefined,
        equipment: equipment ?? undefined,
      }),
    [repo, debouncedQuery, muscleGroup, equipment, refreshKey],
  );

  const openExercise = (exercise: Exercise) => {
    router.push({ pathname: '/exercise/[id]', params: { id: exercise.id } });
  };

  return (
    <AppScreen padded={false}>
      <View className="gap-4 px-5 pb-3 pt-4">
        <View className="flex-row items-end justify-between">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
              Exercises
            </Text>
            <Text className="mt-1 text-base text-muted dark:text-muted-dark">
              {exercises.length} {exercises.length === 1 ? 'result' : 'results'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/exercise/create')}
            accessibilityRole="button"
            accessibilityLabel="Create exercise"
            className="h-11 w-11 items-center justify-center rounded-full bg-primary active:opacity-90 dark:bg-primary-dark"
          >
            <Plus color={colors.primaryForeground} size={22} strokeWidth={2.5} />
          </Pressable>
        </View>

        <ExerciseSearch value={query} onChange={setQuery} />
        <ExerciseFilters
          muscleGroup={muscleGroup}
          equipment={equipment}
          onMuscleGroupChange={setMuscleGroup}
          onEquipmentChange={setEquipment}
        />
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseCard exercise={item} onPress={openExercise} />
        )}
        contentContainerClassName="px-5 pb-8 gap-2"
        ItemSeparatorComponent={() => <View className="h-2" />}
        ListEmptyComponent={
          <EmptyState
            icon={Dumbbell}
            title="No exercises found"
            description="Try adjusting filters or create a custom one."
          />
        }
      />
    </AppScreen>
  );
}
