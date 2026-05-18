import { create } from 'zustand';

import { type SettingsRepository } from '@/shared/storage';

import { SETTINGS_KEYS, type LanguagePreference, type WeightUnit } from './keys';

type SettingsState = {
  unit: WeightUnit;
  language: LanguagePreference;
  isHydrated: boolean;
  hydrate: (repo: SettingsRepository) => {
    unit: WeightUnit;
    language: LanguagePreference;
  };
  setUnit: (repo: SettingsRepository, next: WeightUnit) => void;
  setLanguage: (repo: SettingsRepository, next: LanguagePreference) => void;
};

function parseUnit(raw: string | null): WeightUnit {
  return raw === 'lb' ? 'lb' : 'kg';
}

function parseLanguage(raw: string | null): LanguagePreference {
  if (raw === 'en' || raw === 'ru') return raw;
  return 'system';
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  unit: 'kg',
  language: 'system',
  isHydrated: false,

  hydrate: (repo) => {
    if (get().isHydrated) {
      const s = get();
      return { unit: s.unit, language: s.language };
    }
    const unit = parseUnit(repo.get(SETTINGS_KEYS.unit));
    const language = parseLanguage(repo.get(SETTINGS_KEYS.language));
    set({ unit, language, isHydrated: true });
    return { unit, language };
  },

  setUnit: (repo, next) => {
    repo.set(SETTINGS_KEYS.unit, next);
    set({ unit: next });
  },

  setLanguage: (repo, next) => {
    repo.set(SETTINGS_KEYS.language, next);
    set({ language: next });
  },
}));
