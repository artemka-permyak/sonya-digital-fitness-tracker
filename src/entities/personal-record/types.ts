export type PersonalRecordType =
  | 'max_weight'
  | 'max_reps'
  | 'max_volume'
  | 'estimated_1rm';

export type PersonalRecord = {
  id: string;
  exerciseId: string;
  type: PersonalRecordType;
  value: number;
  workoutId: string;
  achievedAt: string;
};
