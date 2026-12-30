import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import { BottomNavigation } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

/** Bridges React Navigation's tab navigator to Paper's bottom bar: secondary-blue bar, dodgerblue current tab. */
export const PaperTabBar = ({ navigation, state, descriptors, insets }: BottomTabBarProps) => {
  const theme = useAppTheme();

  return (
    <BottomNavigation.Bar
      navigationState={state}
      safeAreaInsets={insets}
      style={{ backgroundColor: theme.colors.primaryContainer }}
      activeColor={theme.colors.primary}
      inactiveColor={theme.colors.onSurfaceVariant}
      activeIndicatorStyle={{ backgroundColor: theme.colors.primary }}
      onTabPress={({ route, preventDefault }) => {
        const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
        if (event.defaultPrevented) {
          preventDefault();
          return;
        }
        navigation.dispatch({ ...CommonActions.navigate(route.name, route.params), target: state.key });
      }}
      renderIcon={({ route, focused, color }) =>
        descriptors[route.key]?.options.tabBarIcon?.({
          focused,
          color: focused ? theme.colors.onPrimary : color,
          size: 24,
        }) ?? null
      }
      getLabelText={({ route }) => {
        const options = descriptors[route.key]?.options;
        if (typeof options?.tabBarLabel === 'string') return options.tabBarLabel;
        return options?.title ?? route.name;
      }}
    />
  );
};
