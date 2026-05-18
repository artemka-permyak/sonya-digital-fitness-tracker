import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { useUserRepository, useUserStore } from '@/entities/user';
import { AppButton } from '@/shared/ui/app-button';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';
import { useThemeStore, type ThemePreference } from '@/shared/theme';

const THEME_OPTIONS: readonly { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export default function SettingsScreen() {
  const router = useRouter();

  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  const user = useUserStore((s) => s.user);
  const signOut = useUserStore((s) => s.signOut);
  const userRepo = useUserRepository();

  const handleSignOut = () => {
    Alert.alert(
      'Sign out?',
      'This will remove your local profile. Your workouts stay on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: () => {
            signOut(userRepo);
            router.replace('/login');
          },
        },
      ],
    );
  };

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

        {user ? (
          <AppCard>
            <Text className="text-sm font-semibold text-muted dark:text-muted-dark">
              Profile
            </Text>
            <Text className="mt-2 text-xl font-semibold text-foreground dark:text-foreground-dark">
              {user.name}
            </Text>
            <Text className="text-xs text-muted dark:text-muted-dark">
              Signed in locally · no account, no sync
            </Text>
          </AppCard>
        ) : null}

        <AppCard>
          <Text className="mb-3 text-sm font-semibold text-muted dark:text-muted-dark">
            Appearance
          </Text>
          <View className="flex-row gap-2">
            {THEME_OPTIONS.map((opt) => (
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

        {user ? (
          <AppButton
            label="Sign out"
            variant="secondary"
            size="md"
            fullWidth
            onPress={handleSignOut}
          />
        ) : null}
      </View>
    </AppScreen>
  );
}
