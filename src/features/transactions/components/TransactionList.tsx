import type { ReactElement } from 'react';
import { RefreshControl, SectionList, StyleSheet } from 'react-native';

import type { Id } from '@/core/types/common';
import type { Label } from '@/features/labels';
import { SectionHeader } from '@/shared/components/data-display/SectionHeader';

import type { Transaction, TransactionSection } from '../domain/transaction.types';
import { TransactionListItem } from './TransactionListItem';

interface TransactionListProps {
  sections: TransactionSection[];
  labelsById: ReadonlyMap<Id, Label>;
  onPressItem: (transaction: Transaction) => void;
  header?: ReactElement;
  empty?: ReactElement;
  refreshing?: boolean;
  onRefresh?: () => void;
  bottomInset?: number;
}

export const TransactionList = ({
  sections,
  labelsById,
  onPressItem,
  header,
  empty,
  refreshing = false,
  onRefresh,
  bottomInset = 0,
}: TransactionListProps) => (
  <SectionList
    sections={sections}
    keyExtractor={(transaction) => transaction.id}
    renderItem={({ item }) => (
      <TransactionListItem
        transaction={item}
        label={item.labelId ? labelsById.get(item.labelId) : undefined}
        onPress={onPressItem}
      />
    )}
    renderSectionHeader={({ section }) => <SectionHeader title={section.title} />}
    ListHeaderComponent={header}
    ListEmptyComponent={empty}
    stickySectionHeadersEnabled={false}
    contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
    refreshControl={onRefresh ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} /> : undefined}
  />
);

const styles = StyleSheet.create({
  content: { flexGrow: 1 },
});
