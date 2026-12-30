import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Divider, Icon, Text } from 'react-native-paper';

import type { RootStackScreenProps } from '@/core/navigation/types';
import { getToneColor, getToneContainerColor } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { formatDateTime } from '@/core/utils/date';
import { LabelChip, useLabelsById } from '@/features/labels';
import { MoneyText } from '@/shared/components/data-display/MoneyText';
import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { LoadingView } from '@/shared/components/feedback/LoadingView';
import { Screen } from '@/shared/components/layout/Screen';

import type { Transaction } from '../domain/transaction.types';
import { useDeleteTransaction } from '../hooks/useDeleteTransaction';
import { useTransaction } from '../hooks/useTransaction';

interface DetailRowProps {
  icon: string;
  title: string;
  children: ReactNode;
}

const DetailRow = ({ icon, title, children }: DetailRowProps) => {
  const theme = useAppTheme();
  return (
    <View style={styles.detailRow}>
      <Icon source={icon} size={22} color={theme.colors.onSurfaceVariant} />
      <View style={styles.detailBody}>
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {title}
        </Text>
        {children}
      </View>
    </View>
  );
};

const TYPE_LABELS: Record<Transaction['type'], string> = { expense: 'Expense', income: 'Income' };

export const TransactionDetailScreen = ({ navigation, route }: RootStackScreenProps<'TransactionDetail'>) => {
  const theme = useAppTheme();
  const { transactionId } = route.params;
  const { status, data: transaction, error } = useTransaction(transactionId);
  const labelsById = useLabelsById();
  const deleteTransaction = useDeleteTransaction();

  if (status === 'loading' && !transaction) return <LoadingView />;
  if (!transaction) return <ErrorView error={error} />;

  const label = transaction.labelId ? labelsById.get(transaction.labelId) : undefined;

  const handleDelete = async () => {
    if (await deleteTransaction(transaction.id)) navigation.goBack();
  };

  return (
    <Screen scroll padded edges={['bottom']} contentStyle={styles.content}>
      <View style={[styles.hero, { backgroundColor: getToneContainerColor(theme, transaction.type) }]}>
        <Text variant="labelLarge" style={{ color: getToneColor(theme, transaction.type) }}>
          {TYPE_LABELS[transaction.type]}
        </Text>
        <MoneyText
          amount={transaction.amount}
          tone={transaction.type}
          signed
          variant="displaySmall"
          style={styles.amount}
          numberOfLines={1}
          adjustsFontSizeToFit
        />
      </View>

      <View style={styles.details}>
        <DetailRow icon="tag-outline" title="Label">
          <LabelChip label={label} />
        </DetailRow>
        <Divider />
        <DetailRow icon="calendar-clock-outline" title="Date & time">
          <Text variant="bodyLarge">{formatDateTime(transaction.createdAt)}</Text>
        </DetailRow>
        <Divider />
        <DetailRow icon="note-text-outline" title="Note">
          <Text variant="bodyLarge">{transaction.note ?? '—'}</Text>
        </DetailRow>
      </View>

      <View style={styles.actions}>
        <Button
          mode="contained"
          icon="pencil-outline"
          onPress={() => navigation.navigate('TransactionForm', { transactionId: transaction.id })}
        >
          Edit
        </Button>
        <Button mode="outlined" icon="trash-can-outline" textColor={theme.custom.expense} onPress={handleDelete}>
          Delete
        </Button>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { gap: 24 },
  hero: { alignItems: 'center', gap: 4, paddingVertical: 32, paddingHorizontal: 16, borderRadius: 20 },
  amount: { fontWeight: '700' },
  details: { gap: 16 },
  detailRow: { flexDirection: 'row', gap: 16, alignItems: 'flex-start' },
  detailBody: { flex: 1, gap: 6 },
  actions: { gap: 12 },
});
