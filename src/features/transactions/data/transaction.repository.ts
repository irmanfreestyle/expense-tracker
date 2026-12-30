import type { DateRange, Id } from '@/core/types/common';

import type { Transaction } from '../domain/transaction.types';

export interface TransactionRepository {
  /** Transactions within the range, newest first. */
  findByRange(range: DateRange): Promise<Transaction[]>;
  findById(id: Id): Promise<Transaction | null>;
  insert(transaction: Transaction): Promise<void>;
  update(transaction: Transaction): Promise<void>;
  delete(id: Id): Promise<void>;
}
