import React, { createContext, useContext, type PropsWithChildren } from 'react';

import { lightColors, type ThemeColors } from './colors';
import { radii, type Radii } from './radii';
import { spacing, type Spacing } from './spacing';
import { typography, type Typography } from './typography';

export type ThemeMode = 'light';

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: Spacing;
  typography: Typography;
  radii: Radii;
}

export const lightTheme: AppTheme = {
  mode: 'light',
  colors: lightColors,
  spacing,
  typography,
  radii,
};

const ThemeContext = createContext<AppTheme | undefined>(undefined);

export function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <ThemeContext.Provider value={lightTheme}>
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
