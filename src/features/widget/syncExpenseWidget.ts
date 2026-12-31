import { Platform } from 'react-native';

import { currentYearMonth, formatMonthLabel } from '@/core/utils/date';
import { formatRupiah } from '@/core/utils/money';
import { analyticsService } from '@/features/analytics';

import ExpenseSummaryWidget from './ExpenseSummaryWidget';

/** How many months the widget's arrows can step through, ending with the current month. */
const WIDGET_MONTH_COUNT = 12;

/** Sends fresh monthly totals to the home screen widget. The widget cannot read the database itself. */
export const syncExpenseWidget = async (): Promise<void> => {
  if (Platform.OS !== 'android') return;
  try {
    const totals = await analyticsService.getMonthlyTotals(currentYearMonth(), WIDGET_MONTH_COUNT);
    ExpenseSummaryWidget.updateSnapshot({
      months: totals.map(({ month, income, expense }) => ({
        label: formatMonthLabel(month),
        income: formatRupiah(income),
        expense: formatRupiah(expense),
      })),
      index: totals.length - 1,
    });
  } catch {
    // Non-fatal: the widget keeps its last snapshot (and is unavailable in Expo Go).
  }
};
