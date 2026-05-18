import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { CreateExerciseForm } from '@/features/exercises/create-exercise';
import { useTranslation } from '@/shared/i18n';
import { AppScreen } from '@/shared/ui/app-screen';

export default function CreateExerciseScreen() {
  const { t } = useTranslation();
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            {t('exercises.create.title')}
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            {t('exercises.create.subtitle')}
          </Text>
        </View>
        <CreateExerciseForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
