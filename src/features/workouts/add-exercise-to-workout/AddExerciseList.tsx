import { useRouter } from 'expo-router';
import { Dumbbell } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';

import { useActiveWorkoutStore } from '@/entities/workout';
import { type Exercise, type Equipment, type MuscleGroup } from '@/entities/exercise';
import { ExerciseFilters } from '@/features/exercises/exercise-filters';
import { ExerciseSearch } from '@/features/exercises/exercise-search';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useTranslation } from '@/shared/i18n';
import {
  useExerciseRepository,
  useWorkoutRepository,
} from '@/shared/storage';
import { EmptyState } from '@/shared/ui/empty-state';
import { ExerciseCard } from '@/widgets/exercise-card';

export function AddExerciseList() {
  const router = useRouter();
  const { t } = useTranslation();
  const exerciseRepo = useExerciseRepository();
  const workoutRepo = useWorkoutRepository();
  const addExercise = useActiveWorkoutStore((s) => s.addExercise);

  const [query, setQuery] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup | null>(null);
  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const debouncedQuery = useDebouncedValue(query, 200);

  const exercises = useMemo(
    () =>
      exerciseRepo.list({
        query: debouncedQuery,
        muscleGroup: muscleGroup ?? undefined,
        equipment: equipment ?? undefined,
      }),
    [exerciseRepo, debouncedQuery, muscleGroup, equipment],
  );

  const handlePick = (exercise: Exercise) => {
    addExercise(workoutRepo, exercise.id);
    router.back();
  };

  return (
    <View className="flex-1 gap-3">
      <ExerciseSearch value={query} onChange={setQuery} />
      <ExerciseFilters
        muscleGroup={muscleGroup}
        equipment={equipment}
        onMuscleGroupChange={setMuscleGroup}
        onEquipmentChange={setEquipment}
      />
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ExerciseCard exercise={item} onPress={handlePick} />}
        ItemSeparatorComponent={() => <View className="h-2" />}
        contentContainerClassName="pb-8"
        ListEmptyComponent={
          <EmptyState
            icon={Dumbbell}
            title={t('workouts.picker.emptyTitle')}
            description={t('workouts.picker.emptyDescription')}
          />
        }
      />
    </View>
  );
}
