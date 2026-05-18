import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { CreateExerciseForm } from '@/features/exercises/create-exercise';
import { AppScreen } from '@/shared/ui/app-screen';

export default function CreateExerciseScreen() {
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            New exercise
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            Add a custom exercise to your library.
          </Text>
        </View>
        <CreateExerciseForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
