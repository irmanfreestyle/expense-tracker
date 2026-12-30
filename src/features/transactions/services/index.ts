import { getDatabase } from '@/core/database/client';

import { createSqliteTransactionRepository } from '../data/sqliteTransaction.repository';
import { createTransactionService } from './transaction.service';

/** Wired instance. Tests construct their own with `createTransactionService(fakeRepository)`. */
export const transactionService = createTransactionService(createSqliteTransactionRepository(getDatabase));
