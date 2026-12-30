import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { formatRupiah } from '@/core/utils/money';
import { ChartCard } from '@/shared/components/charts/ChartCard';
import { HorizontalBarView } from '@/shared/components/charts/HorizontalBarView';
import { MoneyText } from '@/shared/components/data-display/MoneyText';

interface IncomeVsExpenseChartProps {
  income: number;
  expense: number;
}

export const IncomeVsExpenseChart = ({ income, expense }: IncomeVsExpenseChartProps) => {
  const theme = useAppTheme();
  const net = income - expense;

  return (
    <ChartCard title="Income vs expense" isEmpty={income === 0 && expense === 0} emptyMessage="No transactions this month">
      <HorizontalBarView
        formatValue={(value) => formatRupiah(value)}
        data={[
          { key: 'income', label: 'Income', value: income, color: theme.custom.income },
          { key: 'expense', label: 'Expense', value: expense, color: theme.custom.expense },
        ]}
      />
      <View style={styles.net}>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          Net
        </Text>
        <MoneyText amount={Math.abs(net)} tone={net < 0 ? 'expense' : 'income'} signed variant="titleMedium" />
      </View>
    </ChartCard>
  );
};

const styles = StyleSheet.create({
  net: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
