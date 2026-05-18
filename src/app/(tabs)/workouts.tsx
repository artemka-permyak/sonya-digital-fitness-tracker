import { Text, View } from 'react-native';

import { AppScreen } from '@/shared/ui/app-screen';

export default function WorkoutsScreen() {
  return (
    <AppScreen>
      <View className="gap-2">
        <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
          Workouts
        </Text>
        <Text className="text-base text-muted dark:text-muted-dark">
          History and filters arrive in Stage 5.
        </Text>
      </View>
    </AppScreen>
  );
}
