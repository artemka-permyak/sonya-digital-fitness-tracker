import { useCallback } from 'react';
import { Alert } from 'react-native';

import { useActiveWorkoutStore, useRestTimerStore } from '@/entities/workout';
import { useProgressUIStore } from '@/features/progress/ui-store';
import { useDatabase } from '@/shared/storage';
import {
  useBodyWeightRepository,
  useExerciseRepository,
  useWorkoutRepository,
} from '@/shared/storage';
import { useTranslation } from '@/shared/i18n';
import { seedDefaultExercises } from '@/shared/storage/seed';

export function useResetWorkoutData() {
  const { t } = useTranslation();
  const db = useDatabase();
  const exerciseRepo = useExerciseRepository();
  const workoutRepo = useWorkoutRepository();
  const bodyWeightRepo = useBodyWeightRepository();

  return useCallback(() => {
    Alert.alert(
      t('settings.resetDataTitle'),
      t('settings.resetDataDescription'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('settings.resetDataAction'),
          style: 'destructive',
          onPress: () => {
            workoutRepo.clearAll();
            bodyWeightRepo.clearAll();
            exerciseRepo.clearAll();
            seedDefaultExercises(db);
            useActiveWorkoutStore.getState().reset();
            useRestTimerStore.getState().stop();
            useProgressUIStore.getState().setSelectedExerciseId(null);
          },
        },
      ],
    );
  }, [t, db, exerciseRepo, workoutRepo, bodyWeightRepo]);
}
