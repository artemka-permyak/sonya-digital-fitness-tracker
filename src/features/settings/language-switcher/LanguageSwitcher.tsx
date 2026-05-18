import { View } from 'react-native';

import { applyLanguage, useTranslation } from '@/shared/i18n';
import { useSettingsStore, type LanguagePreference } from '@/shared/settings';
import { useSettingsRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const repo = useSettingsRepository();

  const options: { value: LanguagePreference; label: string }[] = [
    { value: 'system', label: t('settings.langSystem') },
    { value: 'en', label: t('settings.langEn') },
    { value: 'ru', label: t('settings.langRu') },
  ];

  const handleSelect = (next: LanguagePreference) => {
    setLanguage(repo, next);
    applyLanguage(next);
  };

  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((opt) => (
        <AppButton
          key={opt.value}
          label={opt.label}
          size="sm"
          variant={language === opt.value ? 'primary' : 'secondary'}
          onPress={() => handleSelect(opt.value)}
        />
      ))}
    </View>
  );
}
