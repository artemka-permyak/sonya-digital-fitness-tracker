import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { LogBodyWeightForm } from '@/features/progress/body-weight-tracker/log-body-weight';
import { useTranslation } from '@/shared/i18n';
import { AppScreen } from '@/shared/ui/app-screen';

export default function LogBodyWeightScreen() {
  const { t } = useTranslation();
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            {t('bodyWeight.title')}
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            {t('bodyWeight.subtitle')}
          </Text>
        </View>
        <LogBodyWeightForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
