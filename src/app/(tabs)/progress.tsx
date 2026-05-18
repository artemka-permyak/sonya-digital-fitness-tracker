import { useFocusEffect, useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { derivePersonalRecords } from '@/entities/personal-record';
import { BodyWeightChart } from '@/features/progress/body-weight-tracker';
import { StrengthChart, useStrengthSeries } from '@/features/progress/strength-chart';
import { useProgressUIStore } from '@/features/progress/ui-store';
import { VolumeChart, useWeeklyVolume } from '@/features/progress/volume-chart';
import { useTranslation } from '@/shared/i18n';
import { useBodyWeightRepository, useExerciseRepository } from '@/shared/storage';
import { AppCard } from '@/shared/ui/app-card';
import { AppScreen } from '@/shared/ui/app-screen';
import { useThemeStore } from '@/shared/theme';
import { PersonalRecordsCard } from '@/widgets/personal-records';

export default function ProgressScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);
  const exerciseRepo = useExerciseRepository();
  const bodyWeightRepo = useBodyWeightRepository();

  const selectedExerciseId = useProgressUIStore((s) => s.selectedExerciseId);
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((k) => k + 1);
    }, []),
  );

  const weeklyVolume = useWeeklyVolume(8, refreshKey);
  const strength = useStrengthSeries(selectedExerciseId, refreshKey);

  const bodyWeightEntries = useMemo(
    () => bodyWeightRepo.list(),
    [bodyWeightRepo, refreshKey],
  );

  const selectedExercise = useMemo(
    () => (selectedExerciseId ? exerciseRepo.findById(selectedExerciseId) : null),
    [exerciseRepo, selectedExerciseId, refreshKey],
  );

  const records = useMemo(() => {
    if (!selectedExerciseId) return [];
    return derivePersonalRecords({
      exerciseId: selectedExerciseId,
      setsByWorkoutId: strength.bestSets,
    });
  }, [selectedExerciseId, strength.bestSets]);

  return (
    <AppScreen scroll>
      <View className="gap-5">
        <View>
          <Text className="text-3xl font-bold text-foreground dark:text-foreground-dark">
            {t('progress.title')}
          </Text>
          <Text className="mt-1 text-base text-muted dark:text-muted-dark">
            {t('progress.subtitle')}
          </Text>
        </View>

        <VolumeChart points={weeklyVolume} />

        <View className="gap-2">
          <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
            {t('progress.strengthSection')}
          </Text>
          <Pressable
            onPress={() => router.push('/progress/exercise-picker')}
            accessibilityRole="button"
            className="flex-row items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 active:opacity-80 dark:border-border-dark dark:bg-card-dark"
          >
            <View className="flex-1">
              <Text className="text-xs text-muted dark:text-muted-dark">
                {t('progress.trackedExercise')}
              </Text>
              <Text
                className="text-base font-semibold text-foreground dark:text-foreground-dark"
                numberOfLines={1}
              >
                {selectedExercise ? selectedExercise.name : t('progress.pickAnExercise')}
              </Text>
            </View>
            <ChevronRight color={colors.muted} size={20} strokeWidth={2} />
          </Pressable>

          {selectedExercise ? (
            <>
              <StrengthChart
                exerciseName={selectedExercise.name}
                points={strength.points}
              />
              <PersonalRecordsCard records={records} />
            </>
          ) : (
            <AppCard>
              <Text className="text-foreground dark:text-foreground-dark">
                {t('progress.pickPromptCard')}
              </Text>
            </AppCard>
          )}
        </View>

        <BodyWeightChart entries={bodyWeightEntries} />
      </View>
    </AppScreen>
  );
}
