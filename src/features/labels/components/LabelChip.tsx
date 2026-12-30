import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { ColorDot } from '@/shared/components/data-display/ColorDot';

import type { Label } from '../domain/label.types';

interface LabelChipProps {
  label: Pick<Label, 'name' | 'color'> | null | undefined;
}

export const UNLABELED_NAME = 'Unlabeled';

export const LabelChip = ({ label }: LabelChipProps) => {
  const theme = useAppTheme();
  return (
    <View style={[styles.chip, { backgroundColor: theme.custom.surface }]}>
      <ColorDot color={label?.color ?? theme.custom.unlabeled} size={10} />
      <Text variant="labelLarge" numberOfLines={1}>
        {label?.name || UNLABELED_NAME}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
});
