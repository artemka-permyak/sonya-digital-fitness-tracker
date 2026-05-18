import { enUS, ru, type Locale } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';

export function useDateLocale(): Locale {
  const { i18n } = useTranslation();
  return i18n.language === 'ru' ? ru : enUS;
}
