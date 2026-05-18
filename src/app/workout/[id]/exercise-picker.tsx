import { Text, View } from 'react-native';

import { AddExerciseList } from '@/features/workouts/add-exercise-to-workout';
import { AppScreen } from '@/shared/ui/app-screen';

export default function ExercisePickerScreen() {
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <View className="gap-1 pb-3">
        <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
          Add exercise
        </Text>
        <Text className="text-sm text-muted dark:text-muted-dark">
          Tap an exercise to add it to your workout.
        </Text>
      </View>
      <AddExerciseList />
    </AppScreen>
  );
}
