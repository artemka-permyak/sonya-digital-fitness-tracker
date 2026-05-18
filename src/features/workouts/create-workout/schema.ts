import { z } from 'zod';

export const createWorkoutSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Give your workout a name')
    .max(60, 'Keep it under 60 characters'),
});

export type CreateWorkoutFormValues = z.infer<typeof createWorkoutSchema>;
