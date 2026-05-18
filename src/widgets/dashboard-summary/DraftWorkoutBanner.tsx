import { ChevronRight, Flame } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { type Workout } from '@/entities/workout';
import { useElapsedSeconds } from '@/shared/hooks/useElapsedSeconds';
import { useTranslation } from '@/shared/i18n';
import { formatStopwatch } from '@/shared/lib/format-duration';
import { useThemeStore } from '@/shared/theme';

type DraftWorkoutBannerProps = {
  workout: Workout;
  onPress: () => void;
};

export function DraftWorkoutBanner({ workout, onPress }: DraftWorkoutBannerProps) {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);
  const elapsed = useElapsedSeconds(workout.startedAt);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center gap-3 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 active:opacity-80 dark:border-primary-dark/40 dark:bg-primary-dark/15"
    >
      <View className="h-10 w-10 items-center justify-center rounded-full bg-primary dark:bg-primary-dark">
        <Flame color={colors.primaryForeground} size={20} strokeWidth={2.5} />
      </View>
      <View className="flex-1">
        <Text className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-primary-dark">
          {t('dashboard.workoutInProgress')}
        </Text>
        <Text
          className="text-base font-semibold text-foreground dark:text-foreground-dark"
          numberOfLines={1}
        >
          {workout.title} · {formatStopwatch(elapsed)}
        </Text>
      </View>
      <ChevronRight color={colors.primary} size={20} strokeWidth={2.5} />
    </Pressable>
  );
}
