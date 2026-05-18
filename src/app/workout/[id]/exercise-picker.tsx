import { Text, View } from 'react-native';

import { AddExerciseList } from '@/features/workouts/add-exercise-to-workout';
import { useTranslation } from '@/shared/i18n';
import { AppScreen } from '@/shared/ui/app-screen';

export default function ExercisePickerScreen() {
  const { t } = useTranslation();
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <View className="gap-1 pb-3">
        <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
          {t('workouts.picker.title')}
        </Text>
        <Text className="text-sm text-muted dark:text-muted-dark">
          {t('workouts.picker.subtitle')}
        </Text>
      </View>
      <AddExerciseList />
    </AppScreen>
  );
}
