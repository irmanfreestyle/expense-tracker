import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { IconButton } from 'react-native-paper';

import type { RootStackParamList } from '@/core/navigation/types';
import { LabelFormScreen } from '@/features/labels';
import { TransactionDetailScreen, TransactionFormScreen } from '@/features/transactions';
import { useExpenseWidgetSync } from '@/features/widget';

import { MainTabNavigator } from './MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  useExpenseWidgetSync();

  return (
    <Stack.Navigator screenOptions={{ headerShadowVisible: false }}>
      <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} options={{ title: 'Transaction' }} />
      <Stack.Group
        screenOptions={({ navigation }) => ({
          presentation: 'modal',
          headerLeft: () => <IconButton icon="close" onPress={navigation.goBack} accessibilityLabel="Close" />,
        })}
      >
        <Stack.Screen name="TransactionForm" component={TransactionFormScreen} />
        <Stack.Screen name="LabelForm" component={LabelFormScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
};
