import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, TouchableRipple } from 'react-native-paper';

import type { Id } from '@/core/types/common';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { LabelChip, LabelPickerSheet, type Label } from '@/features/labels';

interface TransactionLabelFieldProps {
  value: Id | null;
  labels: Label[];
  onChange: (labelId: Id | null) => void;
  onCreateLabel: () => void;
}

export const TransactionLabelField = ({ value, labels, onChange, onCreateLabel }: TransactionLabelFieldProps) => {
  const theme = useAppTheme();
  const [open, setOpen] = useState(false);
  const selected = labels.find((label) => label.id === value) ?? null;

  const handleCreate = () => {
    setOpen(false);
    onCreateLabel();
  };

  return (
    <>
      <TouchableRipple
        onPress={() => setOpen(true)}
        style={[styles.field, { borderColor: theme.colors.outline }]}
        accessibilityRole="button"
        accessibilityLabel="Select label"
      >
        <View style={styles.row}>
          <LabelChip label={selected} />
          <Icon source="chevron-down" size={22} color={theme.colors.onSurfaceVariant} />
        </View>
      </TouchableRipple>
      <LabelPickerSheet
        visible={open}
        labels={labels}
        selectedId={value}
        onSelect={onChange}
        onDismiss={() => setOpen(false)}
        onCreateLabel={handleCreate}
      />
    </>
  );
};

const styles = StyleSheet.create({
  field: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
