import { DefaultTheme as NavigationDefaultTheme, type Theme as NavigationTheme } from '@react-navigation/native';
import { MD3LightTheme } from 'react-native-paper';

import { palette } from './colors';
import { radius, spacing } from './spacing';

export const appTheme = {
  ...MD3LightTheme,
  roundness: 3,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.primary,
    onPrimary: palette.white,
    primaryContainer: palette.primaryContainer,
    onPrimaryContainer: palette.textPrimary,
    secondaryContainer: palette.primaryContainer,
    onSecondaryContainer: palette.textPrimary,
    background: palette.background,
    onBackground: palette.textPrimary,
    surface: palette.background,
    onSurface: palette.textPrimary,
    surfaceVariant: palette.surface,
    onSurfaceVariant: palette.textSecondary,
    outline: palette.outline,
    outlineVariant: palette.surfaceVariant,
    error: palette.expense,
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level1: palette.surface,
      level2: palette.surface,
      level3: palette.surface,
    },
  },
  custom: {
    income: palette.income,
    incomeContainer: palette.incomeContainer,
    expense: palette.expense,
    expenseContainer: palette.expenseContainer,
    surface: palette.surface,
    unlabeled: palette.unlabeled,
  },
  spacing,
  radius,
};

export type AppTheme = typeof appTheme;

export const navigationTheme: NavigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: palette.primary,
    background: palette.background,
    card: palette.background,
    text: palette.textPrimary,
    border: palette.surfaceVariant,
  },
};
