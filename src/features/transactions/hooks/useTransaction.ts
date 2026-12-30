import type { Id } from '@/core/types/common';
import { useAsync } from '@/shared/hooks/useAsync';

import type { Transaction } from '../domain/transaction.types';
import { transactionService } from '../services';
import { useTransactionStore } from '../store/transactionStore';

/** Loads a transaction by id (or resolves `null` without an id) and re-fetches after any mutation. */
export const useTransaction = (id: Id | undefined) => {
  const revision = useTransactionStore((state) => state.revision);
  return useAsync<Transaction | null>(() => (id ? transactionService.getById(id) : Promise.resolve(null)), [id, revision]);
};
