import { useMemo } from 'react';

import { type WorkoutSet } from '@/entities/workout-set';
import { calculateEpley1RM } from '@/shared/lib/calculate-volume';
import { useWorkoutRepository } from '@/shared/storage';

export type StrengthPoint = {
  workoutId: string;
  startedAt: string;
  estimated1rm: number;
};

export type StrengthSeriesResult = {
  points: StrengthPoint[];
  bestSets: ReadonlyMap<string, readonly WorkoutSet[]>;
};

export function useStrengthSeries(
  exerciseId: string | null,
  refreshKey: number,
): StrengthSeriesResult {
  const repo = useWorkoutRepository();

  return useMemo(() => {
    if (!exerciseId) return { points: [], bestSets: new Map() };

    const completed = repo.list({ status: 'completed' });
    const setsByWorkoutId = new Map<string, WorkoutSet[]>();
    const points: StrengthPoint[] = [];

    for (const workout of completed) {
      const exercises = repo
        .listExercises(workout.id)
        .filter((we) => we.exerciseId === exerciseId);
      if (exercises.length === 0) continue;

      const sets = exercises.flatMap((we) => repo.listSets(we.id));
      const completedSets = sets.filter((s) => s.isCompleted);
      if (completedSets.length === 0) continue;

      setsByWorkoutId.set(workout.id, completedSets);

      const best = completedSets.reduce(
        (acc, s) => {
          const value = calculateEpley1RM(s.weight, s.reps);
          return value > acc ? value : acc;
        },
        0,
      );

      if (best <= 0) continue;

      points.push({
        workoutId: workout.id,
        startedAt: workout.startedAt,
        estimated1rm: best,
      });
    }

    points.sort((a, b) => a.startedAt.localeCompare(b.startedAt));

    return { points, bestSets: setsByWorkoutId };
  }, [repo, exerciseId, refreshKey]);
}
