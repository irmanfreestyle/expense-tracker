import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import type { PropsWithChildren } from 'react';
import { PaperProvider } from 'react-native-paper';
import { en, registerTranslation } from 'react-native-paper-dates';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { appTheme, navigationTheme } from '@/core/theme/theme';
import { ConfirmDialogHost } from '@/shared/components/feedback/ConfirmDialogHost';
import { SnackbarHost } from '@/shared/components/feedback/SnackbarHost';

import { DatabaseProvider } from './DatabaseProvider';

registerTranslation('en', en);

export const AppProviders = ({ children }: PropsWithChildren) => (
  <SafeAreaProvider>
    <PaperProvider theme={appTheme}>
      <StatusBar style="dark" />
      <DatabaseProvider>
        <NavigationContainer theme={navigationTheme}>{children}</NavigationContainer>
      </DatabaseProvider>
      <ConfirmDialogHost />
      <SnackbarHost />
    </PaperProvider>
  </SafeAreaProvider>
);
