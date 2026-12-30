import { z } from 'zod';

import { MAX_AMOUNT } from '@/core/config/currency';

import { TRANSACTION_TYPES } from './transaction.types';

export const NOTE_MAX_LENGTH = 200;

export const transactionSchema = z.object({
  type: z.enum(TRANSACTION_TYPES),
  amount: z
    .number()
    .int()
    .positive('Amount must be greater than 0')
    .max(MAX_AMOUNT, 'Amount is too large'),
  note: z.string().trim().max(NOTE_MAX_LENGTH, `Note must be at most ${NOTE_MAX_LENGTH} characters`),
  labelId: z.string().nullable(),
  createdAt: z.date(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
