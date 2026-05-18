import { z } from 'zod';

export const logBodyWeightSchema = z.object({
  weight: z
    .string()
    .trim()
    .min(1, 'Enter your weight')
    .refine((s) => {
      const n = Number(s.replace(',', '.'));
      return !Number.isNaN(n) && n > 0 && n < 500;
    }, 'Enter a realistic value (1–500 kg)'),
});

export type LogBodyWeightFormValues = z.infer<typeof logBodyWeightSchema>;
