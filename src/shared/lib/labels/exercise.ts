import { type Equipment, type MuscleGroup } from '@/entities/exercise';

const MUSCLE_GROUP_LABELS: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  legs: 'Legs',
  shoulders: 'Shoulders',
  arms: 'Arms',
  core: 'Core',
  full_body: 'Full body',
};

const EQUIPMENT_LABELS: Record<Equipment, string> = {
  barbell: 'Barbell',
  dumbbell: 'Dumbbell',
  machine: 'Machine',
  bodyweight: 'Bodyweight',
  cable: 'Cable',
};

export function muscleGroupLabel(group: MuscleGroup): string {
  return MUSCLE_GROUP_LABELS[group];
}

export function equipmentLabel(equipment: Equipment): string {
  return EQUIPMENT_LABELS[equipment];
}
