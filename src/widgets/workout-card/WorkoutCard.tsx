import { format } from 'date-fns';
import { type Locale } from 'date-fns/locale';
import { ChevronRight } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { type Workout } from '@/entities/workout';
import { useDateLocale, useTranslation } from '@/shared/i18n';
import { kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppCard } from '@/shared/ui/app-card';
import { useThemeStore } from '@/shared/theme';

type WorkoutCardProps = {
  workout: Workout;
  setsCount: number;
  volume: number;
  onPress: (workout: Workout) => void;
};

function formatStartedAt(iso: string, locale: Locale): string {
  return format(new Date(iso), 'EEE, d MMM', { locale });
}

function formatVolume(
  volumeKg: number,
  unit: 'kg' | 'lb',
  unitLabel: string,
  tonLabel: string,
): string {
  if (unit === 'kg' && volumeKg >= 1000) return `${(volumeKg / 1000).toFixed(1)}${tonLabel}`;
  return `${Math.round(kgToDisplay(volumeKg, unit))} ${unitLabel}`;
}

export function WorkoutCard({ workout, setsCount, volume, onPress }: WorkoutCardProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();
  const locale = useDateLocale();
  const unit = useSettingsStore((s) => s.unit);
  const unitLabel = t(`common.units.${unit}`);

  return (
    <AppCard onPress={() => onPress(workout)}>
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 gap-2">
          <View className="flex-row items-center gap-2">
            <Text
              className="flex-1 text-base font-semibold text-foreground dark:text-foreground-dark"
              numberOfLines={1}
            >
              {workout.title}
            </Text>
            <AppBadge
              label={
                workout.status === 'draft'
                  ? t('workouts.statusDraft')
                  : t('workouts.statusCompleted')
              }
              variant={workout.status === 'draft' ? 'primary' : 'success'}
            />
          </View>
          <Text className="text-xs text-muted dark:text-muted-dark">
            {formatStartedAt(workout.startedAt, locale)} · {setsCount}{' '}
            {t('dashboard.sets').toLowerCase()} ·{' '}
            {formatVolume(volume, unit, unitLabel, t('common.units.ton'))}
          </Text>
        </View>
        <ChevronRight color={colors.muted} size={20} strokeWidth={2} />
      </View>
    </AppCard>
  );
}
