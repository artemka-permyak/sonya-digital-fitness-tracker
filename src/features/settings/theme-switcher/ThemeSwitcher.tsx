import { View } from 'react-native';

import { useSettingsRepository } from '@/shared/storage';
import { SETTINGS_KEYS } from '@/shared/settings';
import { useThemeStore, type ThemePreference } from '@/shared/theme';
import { AppButton } from '@/shared/ui/app-button';
import { useTranslation } from '@/shared/i18n';

export function ThemeSwitcher() {
  const { t } = useTranslation();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  const repo = useSettingsRepository();

  const options: { value: ThemePreference; label: string }[] = [
    { value: 'system', label: t('settings.themeSystem') },
    { value: 'light', label: t('settings.themeLight') },
    { value: 'dark', label: t('settings.themeDark') },
  ];

  const handleSelect = (next: ThemePreference) => {
    setPreference(next);
    repo.set(SETTINGS_KEYS.themePreference, next);
  };

  return (
    <View className="flex-row gap-2">
      {options.map((opt) => (
        <AppButton
          key={opt.value}
          label={opt.label}
          size="sm"
          variant={preference === opt.value ? 'primary' : 'secondary'}
          onPress={() => handleSelect(opt.value)}
        />
      ))}
    </View>
  );
}
