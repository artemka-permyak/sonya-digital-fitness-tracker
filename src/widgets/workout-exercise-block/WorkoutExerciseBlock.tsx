import { MoreVertical, Plus } from 'lucide-react-native';
import { Alert, Pressable, Text, View } from 'react-native';

import { type Exercise } from '@/entities/exercise';
import { type WorkoutExercise } from '@/entities/workout-exercise';
import { type WorkoutSet } from '@/entities/workout-set';
import { WorkoutSetRow } from '@/features/workouts/add-set';
import { useTranslation } from '@/shared/i18n';
import { useEquipmentLabel, useMuscleGroupLabel } from '@/shared/lib/labels/exercise';
import { AppCard } from '@/shared/ui/app-card';
import { useThemeStore } from '@/shared/theme';

type WorkoutExerciseBlockProps = {
  workoutExercise: WorkoutExercise;
  exercise: Exercise | null;
  sets: WorkoutSet[];
  readOnly?: boolean;
  onAddSet: () => void;
  onRemoveExercise: () => void;
  onChangeSet: (
    setId: string,
    patch: Partial<Pick<WorkoutSet, 'weight' | 'reps' | 'rpe'>>,
  ) => void;
  onToggleSet: (setId: string) => void;
  onRemoveSet: (setId: string) => void;
};

export function WorkoutExerciseBlock({
  workoutExercise: _we,
  exercise,
  sets,
  readOnly = false,
  onAddSet,
  onRemoveExercise,
  onChangeSet,
  onToggleSet,
  onRemoveSet,
}: WorkoutExerciseBlockProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();
  const muscleLabel = useMuscleGroupLabel();
  const equipLabel = useEquipmentLabel();

  const handleMore = () => {
    if (readOnly) return;
    Alert.alert(exercise?.name ?? t('workouts.exercise.unknown'), undefined, [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('workouts.exercise.removeFromWorkout'),
        style: 'destructive',
        onPress: onRemoveExercise,
      },
    ]);
  };

  return (
    <AppCard className="gap-3">
      <View className="flex-row items-start justify-between gap-2">
        <View className="flex-1">
          <Text
            className="text-lg font-semibold text-foreground dark:text-foreground-dark"
            numberOfLines={1}
          >
            {exercise?.name ?? t('workouts.exercise.unknown')}
          </Text>
          {exercise ? (
            <Text className="text-xs text-muted dark:text-muted-dark">
              {muscleLabel(exercise.muscleGroup)} · {equipLabel(exercise.equipment)}
            </Text>
          ) : null}
        </View>
        {readOnly ? null : (
          <Pressable
            onPress={handleMore}
            hitSlop={8}
            accessibilityRole="button"
            className="h-8 w-8 items-center justify-center rounded-full active:opacity-70"
          >
            <MoreVertical color={colors.muted} size={18} strokeWidth={2} />
          </Pressable>
        )}
      </View>

      <View className="flex-row items-center gap-2 px-2">
        <View className="h-5 w-7" />
        <Text className="flex-1 text-center text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          {t('workouts.exercise.cols.weight')}
        </Text>
        <Text className="flex-1 text-center text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          {t('workouts.exercise.cols.reps')}
        </Text>
        <Text className="flex-1 text-center text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          {t('workouts.exercise.cols.rpe')}
        </Text>
        <View className="h-5 w-9" />
        {readOnly ? null : <View className="h-5 w-9" />}
      </View>

      <View className="gap-1">
        {sets.map((set, idx) => (
          <WorkoutSetRow
            key={set.id}
            set={set}
            index={idx}
            readOnly={readOnly}
            onChange={(patch) => onChangeSet(set.id, patch)}
            onToggleCompleted={() => onToggleSet(set.id)}
            onRemove={() => onRemoveSet(set.id)}
          />
        ))}
      </View>

      {readOnly ? null : (
        <Pressable
          onPress={onAddSet}
          accessibilityRole="button"
          className="h-10 flex-row items-center justify-center gap-1.5 rounded-xl border border-dashed border-border bg-surface/40 active:opacity-70 dark:border-border-dark dark:bg-surface-dark/40"
        >
          <Plus color={colors.muted} size={16} strokeWidth={2} />
          <Text className="text-sm font-medium text-muted dark:text-muted-dark">
            {t('workouts.exercise.addSet')}
          </Text>
        </Pressable>
      )}
    </AppCard>
  );
}
