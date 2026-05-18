import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { CreateWorkoutForm } from '@/features/workouts/create-workout';
import { useTranslation } from '@/shared/i18n';
import { AppScreen } from '@/shared/ui/app-screen';

export default function CreateWorkoutScreen() {
  const { t } = useTranslation();
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            {t('workouts.create.title')}
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            {t('workouts.create.subtitle')}
          </Text>
        </View>
        <CreateWorkoutForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
