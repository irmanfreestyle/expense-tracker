import type { YearMonth } from '@/core/types/common';
import { lastMonths } from '@/core/utils/date';

import type { FlowType, LabelAmount, MonthTotals } from './analytics.types';

export interface MonthlyTotalRow {
  month: YearMonth;
  type: FlowType;
  total: number;
}

export const sumAmounts = (items: readonly LabelAmount[]): number =>
  items.reduce((sum, item) => sum + item.amount, 0);

/** Items are sorted by amount descending, so the first one is the highest. */
export const pickTop = (items: readonly LabelAmount[]): LabelAmount | null => items[0] ?? null;

/** One entry per month in the window, zero-filled where there was no activity. */
export const buildTrend = (rows: readonly MonthlyTotalRow[], endMonth: YearMonth, monthCount: number): MonthTotals[] => {
  const byMonth = new Map<YearMonth, MonthTotals>(
    lastMonths(endMonth, monthCount).map((month) => [month, { month, income: 0, expense: 0 }]),
  );
  for (const row of rows) {
    const entry = byMonth.get(row.month);
    if (entry) entry[row.type] += row.total;
  }
  return [...byMonth.values()];
};
