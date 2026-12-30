import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { List } from 'react-native-paper';

import { formatTime } from '@/core/utils/date';
import { LabelAvatar, UNLABELED_NAME, type Label } from '@/features/labels';
import { MoneyText } from '@/shared/components/data-display/MoneyText';

import type { Transaction } from '../domain/transaction.types';

interface TransactionListItemProps {
  transaction: Transaction;
  label: Label | undefined;
  onPress: (transaction: Transaction) => void;
}

export const TransactionListItem = memo(({ transaction, label, onPress }: TransactionListItemProps) => {
  const description = [formatTime(transaction.createdAt), transaction.note].filter(Boolean).join(' · ');

  return (
    <List.Item
      title={label?.name ?? UNLABELED_NAME}
      description={description}
      descriptionNumberOfLines={1}
      onPress={() => onPress(transaction)}
      left={({ style }) => (
        <View style={style}>
          <LabelAvatar label={label} size={40} />
        </View>
      )}
      right={({ style }) => (
        <View style={style}>
          <MoneyText amount={transaction.amount} tone={transaction.type} signed variant="titleSmall" />
        </View>
      )}
      style={styles.item}
    />
  );
});

TransactionListItem.displayName = 'TransactionListItem';

const styles = StyleSheet.create({
  item: { paddingRight: 16 },
});
