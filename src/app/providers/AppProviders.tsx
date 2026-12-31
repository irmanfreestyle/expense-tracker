import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import type { PropsWithChildren } from 'react';
import { PaperProvider } from 'react-native-paper';
import { en, registerTranslation } from 'react-native-paper-dates';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import type { RootStackParamList } from '@/core/navigation/types';
import { appThemes, navigationThemes } from '@/core/theme/theme';
import { ConfirmDialogHost } from '@/shared/components/feedback/ConfirmDialogHost';
import { SnackbarHost } from '@/shared/components/feedback/SnackbarHost';
import { useColorSchemePreference } from '@/shared/stores/themeStore';

import { DatabaseProvider } from './DatabaseProvider';

registerTranslation('en', en);

/** Deep links, e.g. the widget's "Add transaction" button opens expensetracker://transactions/new. */
const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['expensetracker://'],
  config: {
    initialRouteName: 'MainTabs',
    screens: {
      TransactionForm: 'transactions/new',
    },
  },
};

export const AppProviders = ({ children }: PropsWithChildren) => {
  const scheme = useColorSchemePreference();

  return (
    <SafeAreaProvider>
      <PaperProvider theme={appThemes[scheme]}>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        <DatabaseProvider>
          <NavigationContainer theme={navigationThemes[scheme]} linking={linking}>
            {children}
          </NavigationContainer>
        </DatabaseProvider>
        <ConfirmDialogHost />
        <SnackbarHost />
      </PaperProvider>
    </SafeAreaProvider>
  );
};
