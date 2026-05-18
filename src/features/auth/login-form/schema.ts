import { z } from 'zod';

export const loginSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'auth.validation.nameRequired')
    .max(40, 'auth.validation.nameMaxLength'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
