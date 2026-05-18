import { z } from 'zod';

import { EQUIPMENT_TYPES, MUSCLE_GROUPS } from '@/entities/exercise';

const muscleGroupEnum = z.enum(MUSCLE_GROUPS as unknown as [string, ...string[]]);
const equipmentEnum = z.enum(EQUIPMENT_TYPES as unknown as [string, ...string[]]);

export const createExerciseSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(60, 'Keep it under 60 characters'),
  muscleGroup: muscleGroupEnum,
  equipment: equipmentEnum,
});

export type CreateExerciseFormValues = z.infer<typeof createExerciseSchema>;
