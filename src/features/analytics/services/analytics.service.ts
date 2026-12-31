import { palette } from '@/core/theme/colors';
import type { YearMonth } from '@/core/types/common';
import { monthRange, monthsRange } from '@/core/utils/date';

import type { AnalyticsRepository } from '../data/analytics.repository';
import { buildTrend, pickTop, sumAmounts } from '../domain/analytics.calculations';
import type { AnalyticsReport, MonthTotals } from '../domain/analytics.types';

export const TREND_MONTH_COUNT = 6;

const UNLABELED = { name: 'Unlabeled', color: palette.unlabeled };

export interface AnalyticsService {
  getMonthlyReport(month: YearMonth): Promise<AnalyticsReport>;
  /** Income and expense per month for `count` months ending with `endMonth`, oldest first. */
  getMonthlyTotals(endMonth: YearMonth, count: number): Promise<MonthTotals[]>;
}

export const createAnalyticsService = (repository: AnalyticsRepository): AnalyticsService => ({
  async getMonthlyReport(month) {
    const range = monthRange(month);
    const [expenseByLabel, incomeByLabel, trendRows] = await Promise.all([
      repository.sumByLabel(range, 'expense', UNLABELED),
      repository.sumByLabel(range, 'income', UNLABELED),
      repository.monthlyTotals(monthsRange(month, TREND_MONTH_COUNT)),
    ]);

    return {
      month,
      expenseByLabel,
      incomeByLabel,
      totals: { income: sumAmounts(incomeByLabel), expense: sumAmounts(expenseByLabel) },
      trend: buildTrend(trendRows, month, TREND_MONTH_COUNT),
      topExpenseLabel: pickTop(expenseByLabel),
      topIncomeLabel: pickTop(incomeByLabel),
    };
  },

  async getMonthlyTotals(endMonth, count) {
    const rows = await repository.monthlyTotals(monthsRange(endMonth, count));
    return buildTrend(rows, endMonth, count);
  },
});
