import { palette } from '@/core/theme/colors';
import type { YearMonth } from '@/core/types/common';
import { monthRange, monthsRange } from '@/core/utils/date';

import type { AnalyticsRepository } from '../data/analytics.repository';
import { buildTrend, pickTop, sumAmounts } from '../domain/analytics.calculations';
import type { AnalyticsReport } from '../domain/analytics.types';

export const TREND_MONTH_COUNT = 6;

const UNLABELED = { name: 'Unlabeled', color: palette.unlabeled };

export interface AnalyticsService {
  getMonthlyReport(month: YearMonth): Promise<AnalyticsReport>;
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
});
