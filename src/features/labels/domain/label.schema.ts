import { z } from 'zod';

export const LABEL_NAME_MAX_LENGTH = 30;

export const labelSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(LABEL_NAME_MAX_LENGTH, `Name must be at most ${LABEL_NAME_MAX_LENGTH} characters`),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Pick a color'),
});

export type LabelInput = z.infer<typeof labelSchema>;
