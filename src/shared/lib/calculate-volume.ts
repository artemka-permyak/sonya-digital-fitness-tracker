import { type WorkoutSet } from '@/entities/workout-set';

export function calculateSetVolume(set: WorkoutSet): number {
  if (!set.isCompleted) return 0;
  return set.weight * set.reps;
}

export function calculateTotalVolume(sets: readonly WorkoutSet[]): number {
  return sets.reduce((sum, set) => sum + calculateSetVolume(set), 0);
}

export function calculateEpley1RM(weight: number, reps: number): number {
  if (reps <= 0 || weight <= 0) return 0;
  if (reps === 1) return weight;
  return weight * (1 + reps / 30);
}
