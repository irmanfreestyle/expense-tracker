import { StyleSheet, View } from 'react-native';
import { Card, Icon, Text } from 'react-native-paper';

import { getToneColor, type Tone } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { MoneyText } from '@/shared/components/data-display/MoneyText';

import type { MoneySummary } from '../domain/transaction.types';

interface BalanceSummaryCardProps {
  summary: MoneySummary;
}

interface TotalItemProps {
  title: string;
  amount: number;
  tone: Exclude<Tone, 'neutral'>;
  icon: string;
}

const TotalItem = ({ title, amount, tone, icon }: TotalItemProps) => {
  const theme = useAppTheme();
  return (
    <View style={styles.totalItem}>
      <View style={styles.totalHeader}>
        <Icon source={icon} size={18} color={getToneColor(theme, tone)} />
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {title}
        </Text>
      </View>
      <MoneyText amount={amount} tone={tone} variant="titleMedium" numberOfLines={1} adjustsFontSizeToFit />
    </View>
  );
};

export const BalanceSummaryCard = ({ summary }: BalanceSummaryCardProps) => {
  const theme = useAppTheme();

  return (
    <Card mode="contained" style={[styles.card, { backgroundColor: theme.custom.surface }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text variant="labelLarge" style={[styles.headerLabel, { color: theme.colors.onPrimary }]}>
          Total balance
        </Text>
        <MoneyText
          amount={summary.balance}
          variant="headlineMedium"
          style={[styles.balance, { color: theme.colors.onPrimary }]}
          numberOfLines={1}
          adjustsFontSizeToFit
        />
      </View>
      <View style={styles.totals}>
        <TotalItem title="Income" amount={summary.income} tone="income" icon="arrow-down-circle" />
        <TotalItem title="Expenses" amount={summary.expense} tone="expense" icon="arrow-up-circle" />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 20, overflow: 'hidden' },
  header: { gap: 4, padding: 16 },
  headerLabel: { opacity: 0.85 },
  balance: { fontWeight: '700' },
  totals: { flexDirection: 'row', gap: 16, padding: 16 },
  totalItem: { flex: 1, gap: 4 },
  totalHeader: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});
