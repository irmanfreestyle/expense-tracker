import { NotFoundError } from '@/core/errors/AppError';
import type { Id, YearMonth } from '@/core/types/common';
import { monthRange } from '@/core/utils/date';
import { createId } from '@/core/utils/id';
import { parseOrThrow } from '@/core/utils/validation';

import type { TransactionRepository } from '../data/transaction.repository';
import { transactionSchema, type TransactionInput } from '../domain/transaction.schema';
import type { Transaction } from '../domain/transaction.types';

export interface TransactionService {
  listByMonth(month: YearMonth): Promise<Transaction[]>;
  getById(id: Id): Promise<Transaction>;
  create(input: TransactionInput): Promise<Transaction>;
  update(id: Id, input: TransactionInput): Promise<Transaction>;
  remove(id: Id): Promise<void>;
}

const toPersistedFields = (input: TransactionInput) => {
  const values = parseOrThrow(transactionSchema, input);
  return {
    type: values.type,
    amount: values.amount,
    note: values.note === '' ? null : values.note,
    labelId: values.labelId,
    createdAt: values.createdAt.getTime(),
  };
};

export const createTransactionService = (repository: TransactionRepository): TransactionService => {
  const getById = async (id: Id): Promise<Transaction> => {
    const transaction = await repository.findById(id);
    if (!transaction) throw new NotFoundError('Transaction');
    return transaction;
  };

  return {
    listByMonth: (month) => repository.findByRange(monthRange(month)),

    getById,

    async create(input) {
      const transaction: Transaction = { id: createId(), ...toPersistedFields(input), updatedAt: Date.now() };
      await repository.insert(transaction);
      return transaction;
    },

    async update(id, input) {
      const existing = await getById(id);
      const transaction: Transaction = { ...existing, ...toPersistedFields(input), updatedAt: Date.now() };
      await repository.update(transaction);
      return transaction;
    },

    async remove(id) {
      await getById(id);
      await repository.delete(id);
    },
  };
};
