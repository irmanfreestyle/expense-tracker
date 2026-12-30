import { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';

import type { MainTabScreenProps } from '@/core/navigation/types';
import { ADD_FAB_CLEARANCE, AddFab } from '@/shared/components/actions/AddFab';
import { EmptyState } from '@/shared/components/feedback/EmptyState';
import { ErrorView } from '@/shared/components/feedback/ErrorView';
import { LoadingView } from '@/shared/components/feedback/LoadingView';
import { Screen } from '@/shared/components/layout/Screen';

import { LabelListItem } from '../components/LabelListItem';
import type { Label } from '../domain/label.types';
import { useDeleteLabel } from '../hooks/useDeleteLabel';
import { useLabels } from '../hooks/useLabels';

export const LabelListScreen = ({ navigation }: MainTabScreenProps<'Labels'>) => {
  const { labels, isInitialLoading, isError, error, reload } = useLabels();
  const deleteLabel = useDeleteLabel();

  const openCreate = useCallback(() => navigation.navigate('LabelForm'), [navigation]);
  const openEdit = useCallback((label: Label) => navigation.navigate('LabelForm', { labelId: label.id }), [navigation]);
  const handleDelete = useCallback((label: Label) => void deleteLabel(label), [deleteLabel]);

  if (isInitialLoading) return <LoadingView />;
  if (isError && labels.length === 0) return <ErrorView error={error} onRetry={reload} />;

  return (
    <Screen>
      <FlatList
        data={labels}
        keyExtractor={(label) => label.id}
        ItemSeparatorComponent={Divider}
        contentContainerStyle={styles.content}
        renderItem={({ item }) => <LabelListItem label={item} onPress={openEdit} onDelete={handleDelete} />}
        ListEmptyComponent={
          <EmptyState
            icon="tag-multiple-outline"
            title="No labels yet"
            description="Labels help you group and analyze transactions."
            action={{ label: 'Create label', onPress: openCreate }}
          />
        }
      />
      <AddFab onPress={openCreate} accessibilityLabel="Create label" />
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: { paddingBottom: ADD_FAB_CLEARANCE, flexGrow: 1 },
});
