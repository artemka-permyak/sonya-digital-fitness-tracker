import { colorScheme } from 'nativewind';
import { Appearance } from 'react-native';
import { create } from 'zustand';

import { darkColors, lightColors, type ThemeColors } from './colors';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

type ThemeState = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  colors: ThemeColors;
  setPreference: (next: ThemePreference) => void;
};

function resolve(pref: ThemePreference): ResolvedTheme {
  if (pref === 'system') {
    return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
  }
  return pref;
}

function apply(pref: ThemePreference): ResolvedTheme {
  const resolved = resolve(pref);
  colorScheme.set(pref);
  return resolved;
}

export const useThemeStore = create<ThemeState>((set) => {
  const initialPref: ThemePreference = 'system';
  const initialResolved = apply(initialPref);

  return {
    preference: initialPref,
    resolved: initialResolved,
    colors: initialResolved === 'dark' ? darkColors : lightColors,
    setPreference: (next) => {
      const resolved = apply(next);
      set({
        preference: next,
        resolved,
        colors: resolved === 'dark' ? darkColors : lightColors,
      });
    },
  };
});

Appearance.addChangeListener(({ colorScheme: sys }) => {
  const state = useThemeStore.getState();
  if (state.preference !== 'system') return;
  const resolved: ResolvedTheme = sys === 'dark' ? 'dark' : 'light';
  useThemeStore.setState({
    resolved,
    colors: resolved === 'dark' ? darkColors : lightColors,
  });
});
