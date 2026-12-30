import { dayKey, formatDayHeader } from '@/core/utils/date';

import type { MoneySummary, Transaction, TransactionFilter, TransactionSection } from './transaction.types';

export const computeSummary = (transactions: readonly Transaction[]): MoneySummary => {
  const { income, expense } = transactions.reduce(
    (totals, transaction) => {
      totals[transaction.type] += transaction.amount;
      return totals;
    },
    { income: 0, expense: 0 },
  );
  return { income, expense, balance: income - expense };
};

export const filterByType = (transactions: readonly Transaction[], filter: TransactionFilter): Transaction[] =>
  filter === 'all' ? [...transactions] : transactions.filter((transaction) => transaction.type === filter);

/** Groups transactions (already sorted newest first) into one section per calendar day. */
export const groupByDay = (transactions: readonly Transaction[]): TransactionSection[] => {
  const sections: TransactionSection[] = [];
  for (const transaction of transactions) {
    const key = dayKey(transaction.createdAt);
    const last = sections.at(-1);
    if (last?.key === key) {
      last.data.push(transaction);
    } else {
      sections.push({ key, title: formatDayHeader(transaction.createdAt), data: [transaction] });
    }
  }
  return sections;
};
