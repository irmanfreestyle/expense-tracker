import { StyleSheet, View } from 'react-native';

import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { LoadingView } from '@/shared/components/feedback/LoadingView';
import { MonthSelector } from '@/shared/components/inputs/MonthSelector';
import { Screen } from '@/shared/components/layout/Screen';

import { ExpenseByLabelChart } from '../components/ExpenseByLabelChart';
import { IncomeVsExpenseChart } from '../components/IncomeVsExpenseChart';
import { MonthlyTrendChart } from '../components/MonthlyTrendChart';
import { TopLabelCard } from '../components/TopLabelCard';
import { useAnalyticsReport } from '../hooks/useAnalyticsReport';

export const AnalyticsScreen = () => {
  const { month, setMonth, status, data: report, error } = useAnalyticsReport();

  const renderBody = () => {
    if (!report) return status === 'error' ? <ErrorView error={error} /> : <LoadingView />;
    return (
      <>
        <ExpenseByLabelChart data={report.expenseByLabel} />
        <IncomeVsExpenseChart income={report.totals.income} expense={report.totals.expense} />
        <MonthlyTrendChart trend={report.trend} />
        <View style={styles.topRow}>
          <TopLabelCard title="Highest expense" type="expense" item={report.topExpenseLabel} />
          <TopLabelCard title="Highest income" type="income" item={report.topIncomeLabel} />
        </View>
      </>
    );
  };

  return (
    <Screen scroll padded contentStyle={styles.content} header={<MonthSelector value={month} onChange={setMonth} />}>
      {renderBody()}
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { gap: 16 },
  topRow: { flexDirection: 'row', gap: 12 },
});
