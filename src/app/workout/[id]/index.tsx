import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react-native';
import { useEffect, useMemo } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

import { useExerciseRepository, useWorkoutRepository } from '@/shared/storage';
import { useActiveWorkoutStore, useRestTimerStore } from '@/entities/workout';
import { type Exercise } from '@/entities/exercise';
import { useFinishWorkout } from '@/features/workouts/finish-workout';
import { useElapsedSeconds } from '@/shared/hooks/useElapsedSeconds';
import { useHaptics } from '@/shared/hooks/useHaptics';
import { calculateTotalVolume } from '@/shared/lib/calculate-volume';
import { formatStopwatch } from '@/shared/lib/format-duration';
import { useThemeStore } from '@/shared/theme';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppButton } from '@/shared/ui/app-button';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';
import { RestTimerBanner } from '@/widgets/rest-timer';
import { WorkoutExerciseBlock } from '@/widgets/workout-exercise-block';

export default function WorkoutDetailsScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useThemeStore((s) => s.colors);
  const haptics = useHaptics();

  const workoutRepo = useWorkoutRepository();
  const exerciseRepo = useExerciseRepository();

  const load = useActiveWorkoutStore((s) => s.load);
  const reset = useActiveWorkoutStore((s) => s.reset);
  const workout = useActiveWorkoutStore((s) => s.workout);
  const exercises = useActiveWorkoutStore((s) => s.exercises);
  const setsByExercise = useActiveWorkoutStore((s) => s.setsByExercise);
  const addSet = useActiveWorkoutStore((s) => s.addSet);
  const updateSet = useActiveWorkoutStore((s) => s.updateSet);
  const toggleSetCompleted = useActiveWorkoutStore((s) => s.toggleSetCompleted);
  const removeSet = useActiveWorkoutStore((s) => s.removeSet);
  const removeExercise = useActiveWorkoutStore((s) => s.removeExercise);

  const startRest = useRestTimerStore((s) => s.start);
  const stopRest = useRestTimerStore((s) => s.stop);

  const finish = useFinishWorkout();
  const elapsed = useElapsedSeconds(workout?.status === 'draft' ? workout.startedAt : null);

  useEffect(() => {
    if (params.id) load(workoutRepo, params.id);
  }, [load, workoutRepo, params.id]);

  useEffect(() => {
    return () => {
      stopRest();
      reset();
    };
  }, [reset, stopRest]);

  const exercisesById = useMemo(() => {
    const map = new Map<string, Exercise>();
    for (const we of exercises) {
      const ex = exerciseRepo.findById(we.exerciseId);
      if (ex) map.set(we.exerciseId, ex);
    }
    return map;
  }, [exerciseRepo, exercises]);

  const allSets = useMemo(
    () => exercises.flatMap((we) => setsByExercise[we.id] ?? []),
    [exercises, setsByExercise],
  );
  const completedCount = allSets.filter((s) => s.isCompleted).length;
  const totalVolume = calculateTotalVolume(allSets);

  if (!workout) {
    return (
      <AppScreen>
        <Stack.Screen options={{ headerShown: false }} />
        <EmptyState
          title="Workout not found"
          description="It may have been deleted or never created."
        />
      </AppScreen>
    );
  }

  const isReadOnly = workout.status === 'completed';

  const handleAddSet = (workoutExerciseId: string) => {
    const previous = setsByExercise[workoutExerciseId] ?? [];
    const last = previous[previous.length - 1];
    addSet(workoutRepo, workoutExerciseId, {
      weight: last?.weight ?? 0,
      reps: last?.reps ?? 0,
      rpe: null,
      isWarmup: false,
      isCompleted: false,
    });
  };

  const handleToggleSet = (workoutExerciseId: string, setId: string) => {
    const nextState = toggleSetCompleted(workoutRepo, workoutExerciseId, setId);
    if (nextState) {
      void haptics('success');
      startRest(90);
    }
  };

  const handleRemoveExercise = (workoutExerciseId: string) => {
    removeExercise(workoutRepo, workoutExerciseId);
  };

  const handleDeleteWorkout = () => {
    Alert.alert(
      'Delete workout?',
      'This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            workoutRepo.delete(workout.id);
            router.replace('/(tabs)/workouts');
          },
        },
      ],
    );
  };

  return (
    <AppScreen padded={false}>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-row items-center justify-between px-5 pb-2 pt-2">
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="-ml-2 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
        >
          <ChevronLeft color={colors.foreground} size={24} strokeWidth={2} />
        </Pressable>
        <Pressable
          onPress={handleDeleteWorkout}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Delete workout"
          className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
        >
          <Trash2 color={colors.danger} size={20} strokeWidth={2} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerClassName="px-5 pb-32 gap-4"
        keyboardShouldPersistTaps="handled"
      >
        <View className="gap-2">
          <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
            {workout.title}
          </Text>
          <View className="flex-row items-center gap-2">
            <AppBadge
              label={workout.status === 'draft' ? 'In progress' : 'Completed'}
              variant={workout.status === 'draft' ? 'primary' : 'success'}
            />
            {workout.status === 'draft' ? (
              <Text className="text-sm font-medium tabular-nums text-muted dark:text-muted-dark">
                {formatStopwatch(elapsed)}
              </Text>
            ) : null}
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-card p-3 dark:bg-card-dark">
            <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
              Sets done
            </Text>
            <Text className="mt-1 text-2xl font-bold text-foreground dark:text-foreground-dark">
              {completedCount}
              <Text className="text-base font-medium text-muted dark:text-muted-dark">
                {' / '}
                {allSets.length}
              </Text>
            </Text>
          </View>
          <View className="flex-1 rounded-2xl bg-card p-3 dark:bg-card-dark">
            <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
              Volume
            </Text>
            <Text className="mt-1 text-2xl font-bold text-foreground dark:text-foreground-dark">
              {Math.round(totalVolume)}
              <Text className="text-base font-medium text-muted dark:text-muted-dark"> kg</Text>
            </Text>
          </View>
        </View>

        {exercises.length === 0 ? (
          <EmptyState
            title="No exercises yet"
            description={isReadOnly ? 'This workout has no exercises.' : 'Tap + to add the first one.'}
          />
        ) : (
          exercises.map((we) => (
            <WorkoutExerciseBlock
              key={we.id}
              workoutExercise={we}
              exercise={exercisesById.get(we.exerciseId) ?? null}
              sets={setsByExercise[we.id] ?? []}
              readOnly={isReadOnly}
              onAddSet={() => handleAddSet(we.id)}
              onRemoveExercise={() => handleRemoveExercise(we.id)}
              onChangeSet={(setId, patch) => updateSet(workoutRepo, we.id, setId, patch)}
              onToggleSet={(setId) => handleToggleSet(we.id, setId)}
              onRemoveSet={(setId) => removeSet(workoutRepo, we.id, setId)}
            />
          ))
        )}

        {isReadOnly ? null : (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/workout/[id]/exercise-picker',
                params: { id: workout.id },
              })
            }
            accessibilityRole="button"
            className="h-12 flex-row items-center justify-center gap-1.5 rounded-2xl border border-dashed border-border bg-surface/40 active:opacity-70 dark:border-border-dark dark:bg-surface-dark/40"
          >
            <Plus color={colors.foreground} size={18} strokeWidth={2} />
            <Text className="text-base font-semibold text-foreground dark:text-foreground-dark">
              Add exercise
            </Text>
          </Pressable>
        )}

        {isReadOnly ? null : (
          <AppButton label="Finish workout" size="lg" fullWidth onPress={finish} />
        )}
      </ScrollView>

      <RestTimerBanner />
    </AppScreen>
  );
}
