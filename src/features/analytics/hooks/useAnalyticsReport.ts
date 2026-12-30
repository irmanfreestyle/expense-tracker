import { useLabelRevision } from '@/features/labels';
import { useSelectedMonth, useTransactionRevision } from '@/features/transactions';
import { useAsync } from '@/shared/hooks/useAsync';

import { analyticsService } from '../services';

/** Report for the shared selected month; refreshes after any transaction or label change. */
export const useAnalyticsReport = () => {
  const { month, setMonth } = useSelectedMonth();
  const transactionRevision = useTransactionRevision();
  const labelRevision = useLabelRevision();

  const report = useAsync(
    () => analyticsService.getMonthlyReport(month),
    [month, transactionRevision, labelRevision],
  );

  return { month, setMonth, ...report };
};
