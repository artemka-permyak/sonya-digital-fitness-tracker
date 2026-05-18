import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';

import { LogBodyWeightForm } from '@/features/progress/body-weight-tracker/log-body-weight';
import { AppScreen } from '@/shared/ui/app-screen';

export default function LogBodyWeightScreen() {
  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="gap-1 pb-4">
          <Text className="text-2xl font-bold text-foreground dark:text-foreground-dark">
            Log body weight
          </Text>
          <Text className="text-sm text-muted dark:text-muted-dark">
            Quick check-in. You can review history on the Progress tab.
          </Text>
        </View>
        <LogBodyWeightForm />
      </KeyboardAvoidingView>
    </AppScreen>
  );
}
