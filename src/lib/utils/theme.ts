export const THEME_STORAGE_KEY = 'vesper_theme';

export type ThemePreference = 'light' | 'dark' | 'system';

export function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  const raw = localStorage.getItem(THEME_STORAGE_KEY);
  if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  return 'system';
}

export function getEffectiveTheme(preference: ThemePreference): 'light' | 'dark' {
  if (preference === 'dark') return 'dark';
  if (preference === 'light') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(preference: ThemePreference) {
  if (typeof document === 'undefined') return;
  const effective = getEffectiveTheme(preference);
  const root = document.documentElement;
  root.classList.toggle('dark', effective === 'dark');
  root.style.colorScheme = effective === 'dark' ? 'dark' : 'light';
  root.dataset.themePreference = preference;
}
