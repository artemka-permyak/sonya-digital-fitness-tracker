import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Trash2 } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

import { derivePersonalRecords } from '@/entities/personal-record';
import { useStrengthSeries } from '@/features/progress/strength-chart';
import { useTranslation } from '@/shared/i18n';
import { useEquipmentLabel, useMuscleGroupLabel } from '@/shared/lib/labels/exercise';
import { useExerciseRepository } from '@/shared/storage';
import { useThemeStore } from '@/shared/theme';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppScreen } from '@/shared/ui/app-screen';
import { EmptyState } from '@/shared/ui/empty-state';
import { PersonalRecordsCard } from '@/widgets/personal-records';

export default function ExerciseDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const colors = useThemeStore((s) => s.colors);
  const repo = useExerciseRepository();
  const { t } = useTranslation();
  const muscleLabel = useMuscleGroupLabel();
  const equipLabel = useEquipmentLabel();
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, []),
  );

  const exercise = useMemo(() => {
    if (!params.id) return null;
    return repo.findById(params.id);
  }, [repo, params.id, refreshKey]);

  const strength = useStrengthSeries(params.id ?? null, refreshKey);

  const records = useMemo(() => {
    if (!params.id) return [];
    return derivePersonalRecords({
      exerciseId: params.id,
      setsByWorkoutId: strength.bestSets,
    });
  }, [params.id, strength.bestSets]);

  const handleDelete = () => {
    if (!exercise?.isCustom) return;
    Alert.alert(
      t('exercises.detail.deleteTitle'),
      t('exercises.detail.deleteDescription', { name: exercise.name }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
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
    <AppScreen padded={false}>
      <Stack.Screen options={{ headerShown: false }} />

      <View className="flex-row items-center justify-between px-5 pt-2">
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
          className="-ml-2 h-10 w-10 items-center justify-center rounded-full active:opacity-70"
        >
          <ChevronLeft color={colors.foreground} size={24} strokeWidth={2} />
        </Pressable>

        {exercise?.isCustom ? (
          <Pressable
            onPress={handleDelete}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={t('exercises.detail.a11yDelete')}
            className="h-10 w-10 items-center justify-center rounded-full active:opacity-70"
          >
            <Trash2 color={colors.danger} size={20} strokeWidth={2} />
          </Pressable>
        ) : null}
      </View>

      {!exercise ? (
        <View className="flex-1 px-5">
          <EmptyState
            title={t('exercises.detail.notFound')}
            description={t('exercises.detail.notFoundDescription')}
          />
        </View>
      ) : (
        <ScrollView contentContainerClassName="px-5 pb-8 gap-4">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
              {exercise.name}
            </Text>
            <View className="flex-row flex-wrap gap-1.5">
              <AppBadge label={muscleLabel(exercise.muscleGroup)} variant="primary" />
              <AppBadge label={equipLabel(exercise.equipment)} variant="outline" />
              {exercise.isCustom ? (
                <AppBadge label={t('exercises.customBadge')} variant="success" />
              ) : null}
            </View>
          </View>

          <PersonalRecordsCard records={records} />

          <View className="rounded-2xl border border-dashed border-border p-4 dark:border-border-dark">
            <Text className="text-sm font-semibold text-muted dark:text-muted-dark">
              {t('exercises.detail.sessionsTitle')}
            </Text>
            <Text className="mt-1 text-foreground dark:text-foreground-dark">
              {strength.points.length === 0
                ? t('exercises.detail.sessionsEmpty')
                : t('exercises.detail.sessionsCount', { count: strength.points.length })}
            </Text>
          </View>
        </ScrollView>
      )}
    </AppScreen>
  );
}
