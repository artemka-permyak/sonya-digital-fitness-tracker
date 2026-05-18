import { Text, View } from 'react-native';

import { useTranslation } from '@/shared/i18n';
import { kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { AppCard } from '@/shared/ui/app-card';

type WeekStatsCardProps = {
  workouts: number;
  completedSets: number;
  volume: number;
};

type Stat = {
  label: string;
  value: string;
  unit?: string;
};

function formatVolumeForUnit(
  volumeKg: number,
  unit: 'kg' | 'lb',
  unitLabel: string,
  tonLabel: string,
): { value: string; unit: string } {
  if (unit === 'kg' && volumeKg >= 1000) {
    return { value: (volumeKg / 1000).toFixed(1), unit: tonLabel };
  }
  const value = kgToDisplay(volumeKg, unit);
  return { value: String(Math.round(value)), unit: unitLabel };
}

export function WeekStatsCard({ workouts, completedSets, volume }: WeekStatsCardProps) {
  const { t } = useTranslation();
  const unit = useSettingsStore((s) => s.unit);
  const v = formatVolumeForUnit(volume, unit, t(`common.units.${unit}`), t('common.units.ton'));

  const stats: Stat[] = [
    { label: t('dashboard.workouts'), value: String(workouts) },
    { label: t('dashboard.sets'), value: String(completedSets) },
    { label: t('dashboard.volume'), value: v.value, unit: v.unit },
  ];

  return (
    <AppCard>
      <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
        {t('dashboard.weekTitle')}
      </Text>
      <View className="mt-3 flex-row">
        {stats.map((stat, idx) => (
          <View
            key={stat.label}
            className={
              idx > 0
                ? 'flex-1 border-l border-border pl-3 dark:border-border-dark'
                : 'flex-1'
            }
          >
            <Text className="text-3xl font-bold tabular-nums text-foreground dark:text-foreground-dark">
              {stat.value}
              {stat.unit ? (
                <Text className="text-base font-medium text-muted dark:text-muted-dark">
                  {' '}
                  {stat.unit}
                </Text>
              ) : null}
            </Text>
            <Text className="mt-0.5 text-xs text-muted dark:text-muted-dark">
              {stat.label}
            </Text>
          </View>
        ))}
      </View>
    </AppCard>
  );
}
