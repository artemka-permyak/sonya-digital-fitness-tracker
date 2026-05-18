export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'legs'
  | 'shoulders'
  | 'arms'
  | 'core'
  | 'full_body';

export type Equipment = 'barbell' | 'dumbbell' | 'machine' | 'bodyweight' | 'cable';

export type Exercise = {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment: Equipment;
  isCustom: boolean;
  createdAt: string;
  updatedAt: string;
};

export const MUSCLE_GROUPS: readonly MuscleGroup[] = [
  'chest',
  'back',
  'legs',
  'shoulders',
  'arms',
  'core',
  'full_body',
];

export const EQUIPMENT_TYPES: readonly Equipment[] = [
  'barbell',
  'dumbbell',
  'machine',
  'bodyweight',
  'cable',
];
