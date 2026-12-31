export const lightPalette = {
  primary: '#1E90FF', // dodgerblue
  primaryContainer: '#D6EAFF', // secondary blue
  background: '#FFFFFF',
  surface: '#F2F3F5', // light gray
  surfaceVariant: '#E7E9ED',
  outline: '#D0D4DA',
  expense: '#E53935',
  expenseContainer: '#FDECEA',
  income: '#2E7D32',
  incomeContainer: '#E8F5E9',
  textPrimary: '#111111',
  textSecondary: '#6B7280',
  white: '#FFFFFF',
  unlabeled: '#9E9E9E',
};

export type Palette = typeof lightPalette;

export const darkPalette: Palette = {
  primary: '#1E90FF',
  primaryContainer: '#16324F',
  background: '#121417',
  surface: '#1E2125',
  surfaceVariant: '#2A2E33',
  outline: '#3C4148',
  expense: '#EF5350',
  expenseContainer: '#3A1C1C',
  income: '#66BB6A',
  incomeContainer: '#1A3320',
  textPrimary: '#F1F3F5',
  textSecondary: '#A0A7B1',
  white: '#FFFFFF',
  unlabeled: '#9E9E9E',
};

/** Theme-independent colors (identical in light and dark). */
export const palette = {
  unlabeled: lightPalette.unlabeled,
} as const;
