export type WorkoutStatus = 'draft' | 'completed';

export type Workout = {
  id: string;
  title: string;
  startedAt: string;
  finishedAt: string | null;
  notes: string | null;
  status: WorkoutStatus;
  createdAt: string;
  updatedAt: string;
};
