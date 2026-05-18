import { z } from 'zod';

export const createWorkoutSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'workouts.create.validation.titleRequired')
    .max(60, 'workouts.create.validation.titleMaxLength'),
});

export type CreateWorkoutFormValues = z.infer<typeof createWorkoutSchema>;
