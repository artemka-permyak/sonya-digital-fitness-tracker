import { Text, View } from 'react-native';

import { AppScreen } from '@/shared/ui/app-screen';

export default function ProgressScreen() {
  return (
    <AppScreen>
      <View className="gap-2">
        <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
          Progress
        </Text>
        <Text className="text-base text-muted dark:text-muted-dark">
          Charts, body weight and personal records arrive in Stage 7.
        </Text>
      </View>
    </AppScreen>
  );
}
