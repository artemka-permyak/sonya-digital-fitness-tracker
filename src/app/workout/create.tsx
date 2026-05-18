import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { CreateWorkoutForm } from '@/features/workouts/create-workout';
import { AppScreen } from '@/shared/ui/app-screen';

export default function CreateWorkoutScreen() {
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            New workout
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            Start a draft and add exercises as you go.
          </Text>
        </View>
        <CreateWorkoutForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
