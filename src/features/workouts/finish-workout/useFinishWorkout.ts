import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert } from 'react-native';

import { useActiveWorkoutStore, useRestTimerStore } from '@/entities/workout';
import { useHaptics } from '@/shared/hooks/useHaptics';
import { useTranslation } from '@/shared/i18n';
import { useWorkoutRepository } from '@/shared/storage';

export function useFinishWorkout() {
  const router = useRouter();
  const { t } = useTranslation();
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
        t('workouts.detail.finishEmptyTitle'),
        t('workouts.detail.finishEmptyDescription'),
        [
          { text: t('workouts.detail.keepGoing'), style: 'cancel' },
          {
            text: t('workouts.detail.finishEmptyAction'),
            style: 'destructive',
            onPress: proceed,
          },
        ],
      );
      return;
    }

    if (completedSets < totalSets) {
      Alert.alert(
        t('workouts.detail.finishPartialTitle'),
        t('workouts.detail.finishPartialDescription', {
          completed: completedSets,
          total: totalSets,
        }),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('workouts.detail.finish_'), onPress: proceed },
        ],
      );
      return;
    }

    proceed();
  }, [repo, finish, stopTimer, haptics, router, t]);
}
