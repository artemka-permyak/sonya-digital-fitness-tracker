import { ChevronRight } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { type Workout } from '@/entities/workout';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppCard } from '@/shared/ui/app-card';
import { useThemeStore } from '@/shared/theme';

type WorkoutCardProps = {
  workout: Workout;
  setsCount: number;
  volume: number;
  onPress: (workout: Workout) => void;
};

function formatStartedAt(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function formatVolume(volume: number): string {
  if (volume >= 1000) return `${(volume / 1000).toFixed(1)}t`;
  return `${Math.round(volume)} kg`;
}

export function WorkoutCard({ workout, setsCount, volume, onPress }: WorkoutCardProps) {
  const colors = useThemeStore((s) => s.colors);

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
              label={workout.status === 'draft' ? 'In progress' : 'Completed'}
              variant={workout.status === 'draft' ? 'primary' : 'success'}
            />
          </View>
          <Text className="text-xs text-muted dark:text-muted-dark">
            {formatStartedAt(workout.startedAt)} · {setsCount} sets · {formatVolume(volume)}
          </Text>
        </View>
        <ChevronRight color={colors.muted} size={20} strokeWidth={2} />
      </View>
    </AppCard>
  );
}
