import { Text, View } from 'react-native';

import { AppScreen } from '@/shared/ui/app-screen';

export default function ExercisesScreen() {
  return (
    <AppScreen>
      <View className="gap-2">
        <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
          Exercises
        </Text>
        <Text className="text-base text-muted dark:text-muted-dark">
          Library, search, filters and custom exercises arrive in Stage 4.
        </Text>
      </View>
    </AppScreen>
  );
}
