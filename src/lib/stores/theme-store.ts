import { create } from 'zustand';

import {
  THEME_STORAGE_KEY,
  applyTheme,
  readStoredPreference,
  type ThemePreference,
} from '@/lib/utils/theme';

interface ThemeState {
  preference: ThemePreference;
  initTheme: () => void;
  setPreference: (p: ThemePreference) => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'system',

  initTheme: () => {
    const preference = readStoredPreference();
    set({ preference });
    applyTheme(preference);
  },

  setPreference: (preference) => {
    localStorage.setItem(THEME_STORAGE_KEY, preference);
    set({ preference });
    applyTheme(preference);
  },
}));
