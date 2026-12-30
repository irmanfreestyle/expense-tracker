import { create } from 'zustand';

import type { AsyncStatus, Id, YearMonth } from '@/core/types/common';
import { currentYearMonth } from '@/core/utils/date';

import type { TransactionInput } from '../domain/transaction.schema';
import type { Transaction, TransactionFilter } from '../domain/transaction.types';
import { transactionService } from '../services';

interface TransactionState {
  /** Month shown on Home and Analytics. */
  selectedMonth: YearMonth;
  filter: TransactionFilter;
  /** Every transaction of `selectedMonth`, newest first (the filter is applied by selectors). */
  items: Transaction[];
  status: AsyncStatus;
  error: unknown;
  /** Increments after every successful mutation so dependents (e.g. analytics) can refresh. */
  revision: number;
  setMonth: (month: YearMonth) => void;
  setFilter: (filter: TransactionFilter) => void;
  load: () => Promise<void>;
  create: (input: TransactionInput) => Promise<Transaction>;
  update: (id: Id, input: TransactionInput) => Promise<Transaction>;
  remove: (id: Id) => Promise<void>;
}

export const useTransactionStore = create<TransactionState>()((set, get) => {
  const refreshAfterMutation = async () => {
    set((state) => ({ revision: state.revision + 1 }));
    await get().load();
  };

  return {
    selectedMonth: currentYearMonth(),
    filter: 'all',
    items: [],
    status: 'idle',
    error: undefined,
    revision: 0,

    setMonth: (month) => {
      if (month === get().selectedMonth) return;
      set({ selectedMonth: month, items: [] });
      void get().load();
    },

    setFilter: (filter) => set({ filter }),

    load: async () => {
      const month = get().selectedMonth;
      set({ status: 'loading', error: undefined });
      try {
        const items = await transactionService.listByMonth(month);
        if (get().selectedMonth === month) set({ items, status: 'ready' }); // ignore stale months
      } catch (error) {
        if (get().selectedMonth === month) set({ status: 'error', error });
      }
    },

    create: async (input) => {
      const transaction = await transactionService.create(input);
      await refreshAfterMutation();
      return transaction;
    },

    update: async (id, input) => {
      const transaction = await transactionService.update(id, input);
      await refreshAfterMutation();
      return transaction;
    },

    remove: async (id) => {
      await transactionService.remove(id);
      await refreshAfterMutation();
    },
  };
});
