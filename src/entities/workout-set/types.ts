export type WorkoutSet = {
  id: string;
  workoutExerciseId: string;
  weight: number;
  reps: number;
  rpe: number | null;
  isWarmup: boolean;
  isCompleted: boolean;
  createdAt: string;
};
