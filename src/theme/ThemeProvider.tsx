import React, { createContext, useCallback, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import { darkColors, lightColors, type ThemeColors } from './colors';
import { radii, type Radii } from './radii';
import { spacing, type Spacing } from './spacing';
import { typography, type Typography } from './typography';
import { appStorage } from '../services/mmkvStorage';

export type ThemeMode = 'light' | 'dark';
export const THEME_PREFERENCE_KEY = 'readlist.theme.preference';

export function readThemePreference(): ThemeMode {
  try {
    return appStorage.getString(THEME_PREFERENCE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePreference(mode: ThemeMode): void {
  try {
    appStorage.set(THEME_PREFERENCE_KEY, mode);
  } catch {
    // Theme changes remain available in memory when persistence is unavailable.
  }
}

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: Spacing;
  typography: Typography;
  radii: Radii;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

export const lightTheme: Omit<AppTheme, 'setMode' | 'toggleMode'> = {
  mode: 'light',
  colors: lightColors,
  spacing,
  typography,
  radii,
};

export const darkTheme: Omit<AppTheme, 'setMode' | 'toggleMode'> = {
  mode: 'dark', colors: darkColors, spacing, typography, radii,
};

const ThemeContext = createContext<AppTheme | undefined>(undefined);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [mode, setModeState] = useState<ThemeMode>(readThemePreference);
  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    saveThemePreference(nextMode);
  }, []);
  const toggleMode = useCallback(() => setMode(mode === 'light' ? 'dark' : 'light'), [mode, setMode]);
  const theme = useMemo(() => ({ ...(mode === 'dark' ? darkTheme : lightTheme), setMode, toggleMode }), [mode, setMode, toggleMode]);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): AppTheme {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return theme;
}
