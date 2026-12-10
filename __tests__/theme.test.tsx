import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

import {
  type AppTheme,
  THEME_PREFERENCE_KEY,
  ThemeProvider,
  readThemePreference,
  saveThemePreference,
  useTheme,
} from '../src/theme/ThemeProvider';
import { appStorage } from '../src/services/mmkvStorage';

const storage = appStorage as unknown as { remove: jest.Mock; set: jest.Mock };

let currentTheme: AppTheme;

function ThemeProbe() {
  currentTheme = useTheme();
  return null;
}

describe('theme preference', () => {
  beforeEach(() => {
    storage.remove(THEME_PREFERENCE_KEY);
    jest.clearAllMocks();
  });

  it('defaults to light when no preference exists', () => {
    expect(readThemePreference()).toBe('light');
  });

  it('defaults safely when a preference is invalid', () => {
    storage.set(THEME_PREFERENCE_KEY, 'sepia');
    expect(readThemePreference()).toBe('light');
  });

  it('persists dark and light preferences', () => {
    saveThemePreference('dark');
    expect(readThemePreference()).toBe('dark');
    saveThemePreference('light');
    expect(readThemePreference()).toBe('light');
  });

  it('restores a dark preference when the provider initializes', () => {
    saveThemePreference('dark');
    ReactTestRenderer.act(() => { ReactTestRenderer.create(<ThemeProvider><ThemeProbe /></ThemeProvider>); });
    expect(currentTheme.mode).toBe('dark');
  });

  it('switches from light to dark immediately and persists the choice', async () => {
    ReactTestRenderer.act(() => { ReactTestRenderer.create(<ThemeProvider><ThemeProbe /></ThemeProvider>); });

    await ReactTestRenderer.act(() => currentTheme.toggleMode());

    expect(currentTheme.mode).toBe('dark');
    expect(readThemePreference()).toBe('dark');
  });

  it('switches from dark back to light immediately', async () => {
    saveThemePreference('dark');
    ReactTestRenderer.act(() => { ReactTestRenderer.create(<ThemeProvider><ThemeProbe /></ThemeProvider>); });

    await ReactTestRenderer.act(() => currentTheme.toggleMode());

    expect(currentTheme.mode).toBe('light');
    expect(readThemePreference()).toBe('light');
  });
});
