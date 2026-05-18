import { z } from 'zod';

export const logBodyWeightSchema = z.object({
  weight: z
    .string()
    .trim()
    .min(1, 'bodyWeight.validation.required')
    .refine((s) => {
      const n = Number(s.replace(',', '.'));
      return !Number.isNaN(n) && n > 0 && n < 800;
    }, 'bodyWeight.validation.range'),
});

export type LogBodyWeightFormValues = z.infer<typeof logBodyWeightSchema>;
