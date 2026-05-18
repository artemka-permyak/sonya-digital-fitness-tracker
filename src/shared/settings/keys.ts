export const SETTINGS_KEYS = {
  themePreference: 'theme_preference',
  unit: 'unit',
  language: 'language',
} as const;

export type WeightUnit = 'kg' | 'lb';
export type LanguagePreference = 'system' | 'en' | 'ru';
