import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Trash2 } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';

import { useExerciseRepository } from '@/shared/storage';
import { useThemeStore } from '@/shared/theme';
import { equipmentLabel, muscleGroupLabel } from '@/shared/lib/labels/exercise';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';

export default function ExerciseDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const colors = useThemeStore((s) => s.colors);
  const repo = useExerciseRepository();
  const [refreshKey] = useState(0);

  const exercise = useMemo(() => {
    if (!params.id) return null;
    return repo.findById(params.id);
  }, [repo, params.id, refreshKey]);

  const handleDelete = () => {
    if (!exercise?.isCustom) return;
    Alert.alert(
      'Delete exercise?',
      `"${exercise.name}" will be removed from your library.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            repo.deleteCustom(exercise.id);
            router.back();
          },
        },
      ],
    );
  };

  return (
    <AppScreen>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-row items-center justify-between pb-4">
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Back"
          className="-ml-2 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
        >
          <ChevronLeft color={colors.foreground} size={24} strokeWidth={2} />
        </Pressable>

        {exercise?.isCustom ? (
          <Pressable
            onPress={handleDelete}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Delete exercise"
            className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          >
            <Trash2 color={colors.danger} size={20} strokeWidth={2} />
          </Pressable>
        ) : null}
      </View>

      {!exercise ? (
        <EmptyState title="Exercise not found" description="It may have been deleted." />
      ) : (
        <View className="gap-4">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
              {exercise.name}
            </Text>
            <View className="flex-row flex-wrap gap-1.5">
              <AppBadge label={muscleGroupLabel(exercise.muscleGroup)} variant="primary" />
              <AppBadge label={equipmentLabel(exercise.equipment)} variant="outline" />
              {exercise.isCustom ? <AppBadge label="Custom" variant="success" /> : null}
            </View>
          </View>

          <AppCard>
            <Text className="text-sm font-semibold text-muted dark:text-muted-dark">
              History
            </Text>
            <Text className="mt-1 text-foreground dark:text-foreground-dark">
              Performance history and personal records arrive in Stage 7.
            </Text>
          </AppCard>
        </View>
      )}
    </AppScreen>
  );
}
