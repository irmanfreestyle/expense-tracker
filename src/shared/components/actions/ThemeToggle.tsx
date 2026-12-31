import { StyleSheet, View } from 'react-native';
import { Icon, Switch } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { useColorSchemePreference, useThemeStore } from '@/shared/stores/themeStore';

/** Header switch that flips between light and dark mode. */
export const ThemeToggle = () => {
  const theme = useAppTheme();
  const scheme = useColorSchemePreference();
  const setPreference = useThemeStore((state) => state.setPreference);
  const isDark = scheme === 'dark';

  return (
    <View style={[styles.row, { marginRight: theme.spacing.sm }]}>
      <Icon
        source={isDark ? 'weather-night' : 'white-balance-sunny'}
        size={20}
        color={theme.colors.onSurfaceVariant}
      />
      <Switch
        value={isDark}
        onValueChange={(next) => setPreference(next ? 'dark' : 'light')}
        accessibilityLabel="Dark mode"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
