import { useAppTheme } from '@/core/theme/useAppTheme';
import { formatMonthShort } from '@/core/utils/date';
import { formatRupiahCompact } from '@/core/utils/money';
import { ChartCard } from '@/shared/components/charts/ChartCard';
import { LineChartView } from '@/shared/components/charts/LineChartView';

import type { MonthTotals } from '../domain/analytics.types';

interface MonthlyTrendChartProps {
  trend: MonthTotals[];
}

export const MonthlyTrendChart = ({ trend }: MonthlyTrendChartProps) => {
  const theme = useAppTheme();
  const isEmpty = trend.every((point) => point.income === 0 && point.expense === 0);

  return (
    <ChartCard title="Monthly trend" subtitle={`Last ${trend.length} months`} isEmpty={isEmpty} emptyMessage="No activity yet">
      <LineChartView
        labels={trend.map((point) => formatMonthShort(point.month))}
        formatValue={formatRupiahCompact}
        series={[
          { key: 'income', label: 'Income', color: theme.custom.income, values: trend.map((point) => point.income) },
          { key: 'expense', label: 'Expense', color: theme.custom.expense, values: trend.map((point) => point.expense) },
        ]}
      />
    </ChartCard>
  );
};
