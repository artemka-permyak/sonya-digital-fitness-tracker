import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { useUserRepository, useUserStore } from '@/entities/user';
import { useResetWorkoutData } from '@/features/settings/clear-demo-data';
import { LanguageSwitcher } from '@/features/settings/language-switcher';
import { ThemeSwitcher } from '@/features/settings/theme-switcher';
import { UnitSwitcher } from '@/features/settings/unit-switcher';
import { useTranslation } from '@/shared/i18n';
import { AppButton } from '@/shared/ui/app-button';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';

type SectionProps = {
  label: string;
  children: React.ReactNode;
};

function Section({ label, children }: SectionProps) {
  return (
    <View className="gap-2">
      <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
        {label}
      </Text>
      {children}
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const user = useUserStore((s) => s.user);
  const signOut = useUserStore((s) => s.signOut);
  const userRepo = useUserRepository();
  const resetData = useResetWorkoutData();

  const version = Constants.expoConfig?.version ?? '—';

  const handleSignOut = () => {
    Alert.alert(t('settings.signOutTitle'), t('settings.signOutDescription'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.signOut'),
        style: 'destructive',
        onPress: () => {
          signOut(userRepo);
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <AppScreen scroll>
      <View className="gap-6">
        <View>
          <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
            {t('settings.title')}
          </Text>
          <Text className="mt-1 text-base text-muted dark:text-muted-dark">
            {t('settings.subtitle')}
          </Text>
        </View>

        {user ? (
          <Section label={t('settings.profile')}>
            <AppCard>
              <Text className="text-xl font-semibold text-foreground dark:text-foreground-dark">
                {user.name}
              </Text>
              <Text className="mt-0.5 text-xs text-muted dark:text-muted-dark">
                {t('settings.profileHint')}
              </Text>
            </AppCard>
          </Section>
        ) : null}

        <Section label={t('settings.appearance')}>
          <AppCard>
            <ThemeSwitcher />
          </AppCard>
        </Section>

        <Section label={t('settings.units')}>
          <AppCard>
            <UnitSwitcher />
          </AppCard>
        </Section>

        <Section label={t('settings.language')}>
          <AppCard>
            <LanguageSwitcher />
          </AppCard>
        </Section>

        <Section label={t('settings.data')}>
          <AppButton
            label={t('settings.resetData')}
            variant="secondary"
            size="md"
            fullWidth
            onPress={resetData}
          />
        </Section>

        {user ? (
          <AppButton
            label={t('settings.signOut')}
            variant="secondary"
            size="md"
            fullWidth
            onPress={handleSignOut}
          />
        ) : null}

        <Section label={t('settings.about')}>
          <Text className="text-sm text-muted dark:text-muted-dark">
            {t('settings.version')} {version}
          </Text>
        </Section>
      </View>
    </AppScreen>
  );
}
