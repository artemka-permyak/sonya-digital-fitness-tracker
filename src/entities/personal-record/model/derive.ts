import { type WorkoutSet } from '@/entities/workout-set';
import { calculateEpley1RM } from '@/shared/lib/calculate-volume';
import { createId } from '@/shared/lib/create-id';

import {
  type PersonalRecord,
  type PersonalRecordType,
} from '../types';

export type DeriveContext = {
  exerciseId: string;
  setsByWorkoutId: ReadonlyMap<string, readonly WorkoutSet[]>;
};

type BestSet = {
  value: number;
  set: WorkoutSet;
  workoutId: string;
};

function maybeUpdate(
  current: BestSet | null,
  candidate: BestSet,
): BestSet {
  if (!current) return candidate;
  if (candidate.value > current.value) return candidate;
  if (candidate.value === current.value) {
    return candidate.set.createdAt < current.set.createdAt ? candidate : current;
  }
  return current;
}

export function derivePersonalRecords(ctx: DeriveContext): PersonalRecord[] {
  let maxWeight: BestSet | null = null;
  let maxReps: BestSet | null = null;
  let maxVolume: BestSet | null = null;
  let max1rm: BestSet | null = null;

  for (const [workoutId, sets] of ctx.setsByWorkoutId.entries()) {
    for (const set of sets) {
      if (!set.isCompleted) continue;
      maxWeight = maybeUpdate(maxWeight, { value: set.weight, set, workoutId });
      maxReps = maybeUpdate(maxReps, { value: set.reps, set, workoutId });
      maxVolume = maybeUpdate(maxVolume, {
        value: set.weight * set.reps,
        set,
        workoutId,
      });
      max1rm = maybeUpdate(max1rm, {
        value: calculateEpley1RM(set.weight, set.reps),
        set,
        workoutId,
      });
    }
  }

  const records: PersonalRecord[] = [];
  const push = (best: BestSet | null, type: PersonalRecordType, value: number) => {
    if (!best || value <= 0) return;
    records.push({
      id: createId(),
      exerciseId: ctx.exerciseId,
      type,
      value,
      workoutId: best.workoutId,
      achievedAt: best.set.createdAt,
    });
  };

  push(maxWeight, 'max_weight', maxWeight?.value ?? 0);
  push(maxReps, 'max_reps', maxReps?.value ?? 0);
  push(maxVolume, 'max_volume', maxVolume?.value ?? 0);
  push(max1rm, 'estimated_1rm', max1rm?.value ?? 0);

  return records;
}
