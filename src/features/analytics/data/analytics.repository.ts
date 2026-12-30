import type { DateRange } from '@/core/types/common';

import type { MonthlyTotalRow } from '../domain/analytics.calculations';
import type { FlowType, LabelAmount } from '../domain/analytics.types';

/** Read-only aggregate queries. */
export interface AnalyticsRepository {
  /** Totals per label (null label = unlabeled), highest first. */
  sumByLabel(range: DateRange, type: FlowType, unlabeled: { name: string; color: string }): Promise<LabelAmount[]>;
  monthlyTotals(range: DateRange): Promise<MonthlyTotalRow[]>;
}
