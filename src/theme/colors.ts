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

export type ThemeColors = typeof lightColors;
