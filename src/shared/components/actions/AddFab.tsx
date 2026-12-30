import { StyleSheet } from 'react-native';
import { FAB } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

interface AddFabProps {
  onPress: () => void;
  accessibilityLabel: string;
}

/** Height of the FAB plus its margin — lists pad their bottom by this so nothing hides behind it. */
export const ADD_FAB_CLEARANCE = 88;

/** Icon-only, dodgerblue floating "add" button. */
export const AddFab = ({ onPress, accessibilityLabel }: AddFabProps) => {
  const theme = useAppTheme();
  return (
    <FAB
      icon="plus"
      color={theme.colors.onPrimary}
      onPress={onPress}
      style={[styles.fab, { backgroundColor: theme.colors.primary }]}
      accessibilityLabel={accessibilityLabel}
    />
  );
};

const styles = StyleSheet.create({
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
