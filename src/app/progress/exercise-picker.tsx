import { useRouter } from 'expo-router';
import { Dumbbell } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { type Exercise, type Equipment, type MuscleGroup } from '@/entities/exercise';
import { ExerciseFilters } from '@/features/exercises/exercise-filters';
import { ExerciseSearch } from '@/features/exercises/exercise-search';
import { useProgressUIStore } from '@/features/progress/ui-store';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { useTranslation } from '@/shared/i18n';
import { useExerciseRepository } from '@/shared/storage';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';
import { ExerciseCard } from '@/widgets/exercise-card';

export default function ProgressExercisePickerScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const repo = useExerciseRepository();
  const setSelected = useProgressUIStore((s) => s.setSelectedExerciseId);

  const [query, setQuery] = useState('');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup | null>(null);
  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const debouncedQuery = useDebouncedValue(query, 200);

  const exercises = useMemo(
    () =>
      repo.list({
        query: debouncedQuery,
        muscleGroup: muscleGroup ?? undefined,
        equipment: equipment ?? undefined,
      }),
    [repo, debouncedQuery, muscleGroup, equipment],
  );

  const handlePick = (exercise: Exercise) => {
    setSelected(exercise.id);
    router.back();
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <View className="gap-1 pb-3">
        <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
          {t('progress.picker.title')}
        </Text>
        <Text className="text-sm text-muted dark:text-muted-dark">
          {t('progress.picker.subtitle')}
        </Text>
      </View>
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
              title={t('progress.picker.emptyTitle')}
              description={t('progress.picker.emptyDescription')}
            />
          }
        />
      </View>
    </AppScreen>
  );
}
