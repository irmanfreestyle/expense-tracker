import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Icon } from 'react-native-paper';

import type { MainTabParamList } from '@/core/navigation/types';
import { AnalyticsScreen } from '@/features/analytics';
import { LabelListScreen } from '@/features/labels';
import { HomeScreen } from '@/features/transactions';
import { ThemeToggle } from '@/shared/components/actions/ThemeToggle';

import { PaperTabBar } from './PaperTabBar';

const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  focused: boolean;
  color: string;
  size: number;
  icon: string;
  focusedIcon: string;
}

const TabIcon = ({ focused, color, size, icon, focusedIcon }: TabIconProps) => (
  <Icon source={focused ? focusedIcon : icon} color={color} size={size} />
);

export const MainTabNavigator = () => (
  <Tab.Navigator tabBar={(props) => <PaperTabBar {...props} />} screenOptions={{ headerShadowVisible: false }}>
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Transactions', tabBarLabel: 'Home', headerRight: () => <ThemeToggle />, tabBarIcon: (props) => <TabIcon {...props} icon="home-variant-outline" focusedIcon="home-variant" /> }}
    />
    <Tab.Screen
      name="Analytics"
      component={AnalyticsScreen}
      options={{ title: 'Analytics', tabBarIcon: (props) => <TabIcon {...props} icon="chart-box-outline" focusedIcon="chart-box" /> }}
    />
    <Tab.Screen
      name="Labels"
      component={LabelListScreen}
      options={{ title: 'Labels', tabBarIcon: (props) => <TabIcon {...props} icon="tag-multiple-outline" focusedIcon="tag-multiple" /> }}
    />
  </Tab.Navigator>
);
