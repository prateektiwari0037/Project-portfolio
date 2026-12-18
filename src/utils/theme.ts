import type { ThemeMode } from '../types';
import { siteConfig } from '../data/site';

export const THEME_STORAGE_KEY = 'gladiators-theme';

export function getInitialTheme(fallback: ThemeMode = siteConfig.defaultTheme): ThemeMode {
  if (typeof window === 'undefined') return fallback;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') {
      return stored;
    }
  } catch {
    // Ignore storage read failures in restricted environments
  }
  return fallback;
}
