import { Text, View } from 'react-native';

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

function formatVolume(volume: number): { value: string; unit: string } {
  if (volume >= 1000) {
    return { value: (volume / 1000).toFixed(1), unit: 't' };
  }
  return { value: String(Math.round(volume)), unit: 'kg' };
}

export function WeekStatsCard({ workouts, completedSets, volume }: WeekStatsCardProps) {
  const v = formatVolume(volume);
  const stats: Stat[] = [
    { label: 'Workouts', value: String(workouts) },
    { label: 'Sets', value: String(completedSets) },
    { label: 'Volume', value: v.value, unit: v.unit },
  ];

  return (
    <AppCard>
      <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
        This week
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
