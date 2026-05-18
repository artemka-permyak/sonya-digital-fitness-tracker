import { useMemo } from 'react';

import { useDateLocale } from '@/shared/i18n';
import { calculateTotalVolume } from '@/shared/lib/calculate-volume';
import { getLastNWeeks, type WeekBucket } from '@/shared/lib/date-range';
import { useWorkoutRepository } from '@/shared/storage';

export type WeeklyVolumePoint = WeekBucket & {
  volume: number;
};

export function useWeeklyVolume(weeks: number, refreshKey: number): WeeklyVolumePoint[] {
  const repo = useWorkoutRepository();
  const locale = useDateLocale();

  return useMemo(() => {
    const buckets = getLastNWeeks(weeks, new Date(), locale);
    return buckets.map<WeeklyVolumePoint>((bucket) => {
      const workouts = repo.list({
        status: 'completed',
        from: bucket.startIso,
        to: bucket.endIso,
      });
      let volume = 0;
      for (const workout of workouts) {
        const sets = repo
          .listExercises(workout.id)
          .flatMap((we) => repo.listSets(we.id));
        volume += calculateTotalVolume(sets);
      }
      return { ...bucket, volume };
    });
  }, [repo, weeks, refreshKey, locale]);
}
