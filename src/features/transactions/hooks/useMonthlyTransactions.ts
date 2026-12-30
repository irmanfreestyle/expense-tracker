import { useEffect, useMemo } from 'react';

import { computeSummary, filterByType, groupByDay } from '../domain/transaction.calculations';
import { useTransactionStore } from '../store/transactionStore';

/** View-model for Home: sections for the active filter plus the month's summary. */
export const useMonthlyTransactions = () => {
  const items = useTransactionStore((state) => state.items);
  const filter = useTransactionStore((state) => state.filter);
  const status = useTransactionStore((state) => state.status);
  const error = useTransactionStore((state) => state.error);
  const setFilter = useTransactionStore((state) => state.setFilter);
  const load = useTransactionStore((state) => state.load);

  useEffect(() => {
    if (status === 'idle') void load();
  }, [status, load]);

  const summary = useMemo(() => computeSummary(items), [items]);
  const sections = useMemo(() => groupByDay(filterByType(items, filter)), [items, filter]);

  return {
    sections,
    summary,
    filter,
    setFilter,
    error,
    reload: load,
    isInitialLoading: (status === 'idle' || status === 'loading') && items.length === 0,
    isRefreshing: status === 'loading' && items.length > 0,
    isError: status === 'error',
  };
};
