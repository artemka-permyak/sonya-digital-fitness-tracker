export type ThemeColors = {
  background: string;
  surface: string;
  card: string;
  border: string;
  foreground: string;
  muted: string;
  primary: string;
  primaryForeground: string;
  success: string;
  danger: string;
};

export const lightColors: ThemeColors = {
  background: '#FAFAFA',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  border: '#E5E7EB',
  foreground: '#0B0B0F',
  muted: '#6B7280',
  primary: '#FF4D2E',
  primaryForeground: '#FFFFFF',
  success: '#16A34A',
  danger: '#DC2626',
};

export const darkColors: ThemeColors = {
  background: '#0B0B0F',
  surface: '#16161D',
  card: '#1C1C26',
  border: '#262633',
  foreground: '#F5F5F7',
  muted: '#8A8A99',
  primary: '#FF6A4D',
  primaryForeground: '#FFFFFF',
  success: '#22C55E',
  danger: '#F87171',
};
