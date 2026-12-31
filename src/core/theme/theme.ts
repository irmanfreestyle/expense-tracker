import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

import { darkPalette, lightPalette, type Palette } from './colors';
import { radius, spacing } from './spacing';

export type ColorScheme = 'light' | 'dark';

const buildAppTheme = (scheme: ColorScheme, palette: Palette) => {
  const base = scheme === 'dark' ? MD3DarkTheme : MD3LightTheme;
  return {
    ...base,
    dark: scheme === 'dark',
    roundness: 3,
    colors: {
      ...base.colors,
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
        ...base.colors.elevation,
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
};

const buildNavigationTheme = (scheme: ColorScheme, palette: Palette): NavigationTheme => {
  const base = scheme === 'dark' ? NavigationDarkTheme : NavigationDefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: palette.primary,
      background: palette.background,
      card: palette.background,
      text: palette.textPrimary,
      border: palette.surfaceVariant,
    },
  };
};

export const appThemes = {
  light: buildAppTheme('light', lightPalette),
  dark: buildAppTheme('dark', darkPalette),
};

export const navigationThemes = {
  light: buildNavigationTheme('light', lightPalette),
  dark: buildNavigationTheme('dark', darkPalette),
};

export type AppTheme = (typeof appThemes)['light'];
