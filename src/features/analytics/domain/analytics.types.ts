import type { Id, YearMonth } from '@/core/types/common';

export type FlowType = 'expense' | 'income';

export interface LabelAmount {
  labelId: Id | null;
  name: string;
  color: string;
  amount: number;
}

export interface MonthTotals {
  month: YearMonth;
  income: number;
  expense: number;
}

export interface AnalyticsReport {
  month: YearMonth;
  expenseByLabel: LabelAmount[];
  incomeByLabel: LabelAmount[];
  totals: { income: number; expense: number };
  trend: MonthTotals[];
  topExpenseLabel: LabelAmount | null;
  topIncomeLabel: LabelAmount | null;
}
