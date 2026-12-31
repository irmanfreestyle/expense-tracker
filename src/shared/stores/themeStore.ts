import Storage from 'expo-sqlite/kv-store';
import { useColorScheme } from 'react-native';
import { create } from 'zustand';

import type { ColorScheme } from '@/core/theme/theme';

const STORAGE_KEY = 'theme.colorScheme';

const readStored = (): ColorScheme | null => {
  try {
    const value = Storage.getItemSync(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
};

interface ThemeState {
  /** Explicit user choice; `null` follows the system setting. */
  preference: ColorScheme | null;
  setPreference: (scheme: ColorScheme) => void;
}

export const useThemeStore = create<ThemeState>()((set) => ({
  preference: readStored(),
  setPreference: (scheme) => {
    set({ preference: scheme });
    Storage.setItem(STORAGE_KEY, scheme).catch(() => {
      // Non-fatal: the choice still applies for this session.
    });
  },
}));

/** The color scheme in effect: the user's choice, else the system's. */
export const useColorSchemePreference = (): ColorScheme => {
  const preference = useThemeStore((state) => state.preference);
  const system = useColorScheme();
  return preference ?? (system === 'dark' ? 'dark' : 'light');
};
