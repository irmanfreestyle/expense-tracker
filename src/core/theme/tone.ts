import type { AppTheme } from './theme';

export type Tone = 'income' | 'expense' | 'neutral';

/** Single source of truth for income / expense / neutral coloring. */
export const getToneColor = (theme: AppTheme, tone: Tone): string => {
  switch (tone) {
    case 'income':
      return theme.custom.income;
    case 'expense':
      return theme.custom.expense;
    case 'neutral':
      return theme.colors.onSurface;
  }
};

export const getToneContainerColor = (theme: AppTheme, tone: Tone): string => {
  switch (tone) {
    case 'income':
      return theme.custom.incomeContainer;
    case 'expense':
      return theme.custom.expenseContainer;
    case 'neutral':
      return theme.custom.surface;
  }
};
