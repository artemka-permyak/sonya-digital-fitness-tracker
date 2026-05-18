import { Text, View } from 'react-native';

import { AppButton } from '@/shared/ui/app-button';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';
import { useThemeStore, type ThemePreference } from '@/shared/theme';

const OPTIONS: readonly { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export default function SettingsScreen() {
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  return (
    <AppScreen scroll>
      <View className="gap-6">
        <View>
          <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
            Settings
          </Text>
          <Text className="mt-1 text-base text-muted dark:text-muted-dark">
            Tweak appearance and preferences.
          </Text>
        </View>

        <AppCard>
          <Text className="mb-3 text-sm font-semibold text-muted dark:text-muted-dark">
            Appearance
          </Text>
          <View className="flex-row gap-2">
            {OPTIONS.map((opt) => (
              <AppButton
                key={opt.value}
                label={opt.label}
                size="sm"
                variant={preference === opt.value ? 'primary' : 'secondary'}
                onPress={() => setPreference(opt.value)}
              />
            ))}
          </View>
        </AppCard>
      </View>
    </AppScreen>
  );
}
