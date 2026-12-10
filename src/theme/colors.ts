export const lightColors = {
  primary: '#2563EB',
  primaryPressed: '#1D4ED8',
  primaryMuted: '#DBEAFE',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  text: '#0F172A',
  textMuted: '#64748B',
  textOnPrimary: '#FFFFFF',
  border: '#CBD5E1',
  borderStrong: '#94A3B8',
  error: '#B91C1C',
  errorBackground: '#FEF2F2',
  success: '#15803D',
  successBackground: '#F0FDF4',
  overlay: 'rgba(15, 23, 42, 0.45)',
} as const;

export const darkColors = {
  primary: '#60A5FA',
  primaryPressed: '#93C5FD',
  primaryMuted: '#1E3A5F',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceMuted: '#334155',
  text: '#F8FAFC',
  textMuted: '#CBD5E1',
  textOnPrimary: '#0F172A',
  border: '#475569',
  borderStrong: '#64748B',
  error: '#FCA5A5',
  errorBackground: '#451A1A',
  success: '#86EFAC',
  successBackground: '#143522',
  overlay: 'rgba(2, 6, 23, 0.7)',
} as const;

export type ThemeColors = Record<keyof typeof lightColors, string>;
