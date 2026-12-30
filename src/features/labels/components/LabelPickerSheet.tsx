import { FlatList, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Button, Divider, Icon, List, Modal, Portal, Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Id } from '@/core/types/common';
import { useAppTheme } from '@/core/theme/useAppTheme';

import type { Label } from '../domain/label.types';
import { LabelAvatar } from './LabelAvatar';
import { UNLABELED_NAME } from './LabelChip';

interface LabelPickerSheetProps {
  visible: boolean;
  labels: Label[];
  selectedId: Id | null;
  onSelect: (labelId: Id | null) => void;
  onDismiss: () => void;
  onCreateLabel: () => void;
}

export const LabelPickerSheet = ({
  visible,
  labels,
  selectedId,
  onSelect,
  onDismiss,
  onCreateLabel,
}: LabelPickerSheetProps) => {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();

  const renderCheck = (selected: boolean, style: StyleProp<ViewStyle>) =>
    selected ? (
      <View style={style}>
        <Icon source="check" size={22} color={theme.colors.primary} />
      </View>
    ) : null;

  const renderAvatar = (label: Label | null, style: StyleProp<ViewStyle>) => (
    <View style={style}>
      <LabelAvatar label={label} size={32} />
    </View>
  );

  const select = (labelId: Id | null) => {
    onSelect(labelId);
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        style={styles.modal}
        contentContainerStyle={[
          styles.sheet,
          { backgroundColor: theme.colors.background, paddingBottom: insets.bottom + theme.spacing.md },
        ]}
      >
        <Text variant="titleMedium" style={styles.title}>
          Select label
        </Text>
        <FlatList
          data={labels}
          keyExtractor={(label) => label.id}
          ItemSeparatorComponent={Divider}
          ListHeaderComponent={
            <List.Item
              title={UNLABELED_NAME}
              onPress={() => select(null)}
              left={({ style }) => renderAvatar(null, style)}
              right={({ style }) => renderCheck(selectedId === null, style)}
            />
          }
          renderItem={({ item }) => (
            <List.Item
              title={item.name}
              onPress={() => select(item.id)}
              left={({ style }) => renderAvatar(item, style)}
              right={({ style }) => renderCheck(item.id === selectedId, style)}
            />
          )}
        />
        <Button icon="plus" mode="text" onPress={onCreateLabel} style={styles.create}>
          Create new label
        </Button>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modal: { justifyContent: 'flex-end', margin: 0 },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 16, maxHeight: '70%' },
  title: { paddingHorizontal: 24, paddingBottom: 8 },
  create: { marginHorizontal: 16, marginTop: 8 },
});
