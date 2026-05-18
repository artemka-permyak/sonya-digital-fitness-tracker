import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { type LanguagePreference } from '@/shared/settings/keys';

import { en, ru, type AppResources } from './resources';

function detectSystemLanguage(): 'en' | 'ru' {
  const locales = getLocales();
  const code = locales[0]?.languageCode ?? 'en';
  return code === 'ru' ? 'ru' : 'en';
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { app: en },
    ru: { app: ru },
  },
  lng: detectSystemLanguage(),
  fallbackLng: 'en',
  defaultNS: 'app',
  interpolation: { escapeValue: false },
  returnNull: false,
});

export function applyLanguage(preference: LanguagePreference): void {
  const resolved = preference === 'system' ? detectSystemLanguage() : preference;
  if (i18n.language !== resolved) {
    void i18n.changeLanguage(resolved);
  }
}

export { useTranslation } from 'react-i18next';
export { useDateLocale } from './date-locale';
export type { AppResources };
