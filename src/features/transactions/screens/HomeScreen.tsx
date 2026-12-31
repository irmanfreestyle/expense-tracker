import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';

import type { MainTabScreenProps } from '@/core/navigation/types';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { useLabelsById } from '@/features/labels';
import { ADD_FAB_CLEARANCE, AddFab } from '@/shared/components/actions/AddFab';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { LoadingView } from '@/shared/components/feedback/LoadingView';
import { MonthSelector } from '@/shared/components/inputs/MonthSelector';
import { Screen } from '@/shared/components/layout/Screen';

import { BalanceSummaryCard } from '../components/BalanceSummaryCard';
import { TransactionList } from '../components/TransactionList';
import { TransactionTypeFilter } from '../components/TransactionTypeFilter';
import type { Transaction } from '../domain/transaction.types';
import { useMonthlyTransactions } from '../hooks/useMonthlyTransactions';
import { useSelectedMonth } from '../hooks/useSelectedMonth';

export const HomeScreen = ({ navigation }: MainTabScreenProps<'Home'>) => {
  const theme = useAppTheme();
  const { month, setMonth } = useSelectedMonth();
  const { sections, summary, filter, setFilter, isInitialLoading, isRefreshing, isError, error, reload } =
    useMonthlyTransactions();
  const labelsById = useLabelsById();

  const openCreate = useCallback(() => navigation.navigate('TransactionForm'), [navigation]);
  const openDetail = useCallback(
    (transaction: Transaction) => navigation.navigate('TransactionDetail', { transactionId: transaction.id }),
    [navigation],
  );

  const renderEmpty = () => {
    if (isInitialLoading) return <LoadingView />;
    if (isError) return <ErrorView error={error} onRetry={reload} />;
    return (
      <EmptyState
        icon="cash-remove"
        title="No transactions"
        description="Tap + to record your first transaction this month."
      />
    );
  };

  return (
    <Screen header={<MonthSelector value={month} onChange={setMonth} />}>
      <TransactionList
        sections={sections}
        labelsById={labelsById}
        onPressItem={openDetail}
        refreshing={isRefreshing}
        onRefresh={reload}
        bottomInset={ADD_FAB_CLEARANCE}
        header={
          <View style={[styles.header, { paddingHorizontal: theme.spacing.md }]}>
            <BalanceSummaryCard summary={summary} />
            <TransactionTypeFilter value={filter} onChange={setFilter} />
          </View>
        }
        empty={renderEmpty()}
      />
      <AddFab onPress={openCreate} accessibilityLabel="Add transaction" />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { gap: 12, paddingTop: 4, paddingBottom: 4 },
});
