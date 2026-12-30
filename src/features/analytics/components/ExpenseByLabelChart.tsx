import { formatRupiah } from '@/core/utils/money';
import { ChartCard } from '@/shared/components/charts/ChartCard';
import { PieChartView } from '@/shared/components/charts/PieChartView';

import type { LabelAmount } from '../domain/analytics.types';

interface ExpenseByLabelChartProps {
  data: LabelAmount[];
}

export const ExpenseByLabelChart = ({ data }: ExpenseByLabelChartProps) => (
  <ChartCard title="Expenses by label" isEmpty={data.length === 0} emptyMessage="No expenses this month">
    <PieChartView
      centerTitle="Spent"
      formatValue={(value) => formatRupiah(value)}
      data={data.map((item) => ({
        key: item.labelId ?? 'unlabeled',
        label: item.name,
        value: item.amount,
        color: item.color,
      }))}
    />
  </ChartCard>
);
