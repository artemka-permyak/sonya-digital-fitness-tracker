import { type ReactNode, useEffect } from 'react';

import { useSettingsRepository } from '@/shared/storage';

import { SETTINGS_KEYS, type LanguagePreference } from './keys';
import { useSettingsStore } from './settings.store';
import { applyLanguage } from '../i18n';
import { useThemeStore, type ThemePreference } from '../theme';

function parseThemePreference(raw: string | null): ThemePreference {
  if (raw === 'light' || raw === 'dark') return raw;
  return 'system';
}

type SettingsHydratorProps = {
  children: ReactNode;
};

export function SettingsHydrator({ children }: SettingsHydratorProps) {
  const repo = useSettingsRepository();
  const isHydrated = useSettingsStore((s) => s.isHydrated);

  useEffect(() => {
    if (isHydrated) return;
    const { language } = useSettingsStore.getState().hydrate(repo);
    applyLanguage(language as LanguagePreference);
    const storedTheme = parseThemePreference(repo.get(SETTINGS_KEYS.themePreference));
    useThemeStore.getState().setPreference(storedTheme);
  }, [repo, isHydrated]);

  if (!isHydrated) return null;
  return <>{children}</>;
}
