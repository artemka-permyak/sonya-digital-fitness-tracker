import { Redirect } from 'expo-router';
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { useUserStore } from '@/entities/user';
import { LoginForm } from '@/features/auth/login-form';
import { useTranslation } from '@/shared/i18n';
import { AppScreen } from '@/shared/ui/app-screen';

export default function LoginScreen() {
  const { t } = useTranslation();
  const user = useUserStore((s) => s.user);

  if (user) {
    return <Redirect href="/(tabs)/dashboard" />;
  }

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="flex-1 justify-between py-8">
          <View className="gap-3">
            <Text className="text-4xl font-bold text-foreground dark:text-foreground-dark">
              {t('auth.appName')}
            </Text>
            <Text className="text-base text-muted dark:text-muted-dark">
              {t('auth.tagline')}
            </Text>
          </View>

          <LoginForm />
        </View>
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
