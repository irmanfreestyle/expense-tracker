import type { z } from 'zod';

import { ValidationError } from '@/core/errors/AppError';

/** Validates at the service boundary; throws a ValidationError with the first issue's message. */
export const parseOrThrow = <TSchema extends z.ZodType>(schema: TSchema, input: unknown): z.output<TSchema> => {
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ValidationError(result.error.issues[0]?.message ?? 'Invalid input');
  }
  return result.data;
};
