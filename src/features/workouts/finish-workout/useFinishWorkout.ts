import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert } from 'react-native';

import { useActiveWorkoutStore, useRestTimerStore } from '@/entities/workout';
import { useHaptics } from '@/shared/hooks/useHaptics';
import { useWorkoutRepository } from '@/shared/storage';

export function useFinishWorkout() {
  const router = useRouter();
  const repo = useWorkoutRepository();
  const finish = useActiveWorkoutStore((s) => s.finish);
  const stopTimer = useRestTimerStore((s) => s.stop);
  const haptics = useHaptics();

  return useCallback(() => {
    const state = useActiveWorkoutStore.getState();
    const totalSets = Object.values(state.setsByExercise).flat().length;
    const completedSets = Object.values(state.setsByExercise)
      .flat()
      .filter((s) => s.isCompleted).length;

    const proceed = () => {
      finish(repo);
      stopTimer();
      void haptics('success');
      router.replace('/(tabs)/workouts');
    };

    if (totalSets === 0) {
      Alert.alert(
        'Finish empty workout?',
        'You have not added any sets yet.',
        [
          { text: 'Keep going', style: 'cancel' },
          { text: 'Finish anyway', style: 'destructive', onPress: proceed },
        ],
      );
      return;
    }

    if (completedSets < totalSets) {
      Alert.alert(
        'Finish workout?',
        `${completedSets} of ${totalSets} sets are completed. The rest will be discarded from volume totals.`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Finish', onPress: proceed },
        ],
      );
      return;
    }

    proceed();
  }, [repo, finish, stopTimer, haptics, router]);
}
