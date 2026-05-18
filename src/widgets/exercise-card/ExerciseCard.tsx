import { ChevronRight } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { type Exercise } from '@/entities/exercise';
import { equipmentLabel, muscleGroupLabel } from '@/shared/lib/labels/exercise';
import { AppBadge } from '@/shared/ui/app-badge';
import { AppCard } from '@/shared/ui/app-card';
import { useThemeStore } from '@/shared/theme';

type ExerciseCardProps = {
  exercise: Exercise;
  onPress: (exercise: Exercise) => void;
};

export function ExerciseCard({ exercise, onPress }: ExerciseCardProps) {
  const colors = useThemeStore((s) => s.colors);

  return (
    <AppCard onPress={() => onPress(exercise)}>
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 gap-2">
          <Text
            className="text-base font-semibold text-foreground dark:text-foreground-dark"
            numberOfLines={1}
          >
            {exercise.name}
          </Text>
          <View className="flex-row flex-wrap gap-1.5">
            <AppBadge label={muscleGroupLabel(exercise.muscleGroup)} variant="primary" />
            <AppBadge label={equipmentLabel(exercise.equipment)} variant="outline" />
            {exercise.isCustom ? <AppBadge label="Custom" variant="success" /> : null}
          </View>
        </View>
        <ChevronRight color={colors.muted} size={20} strokeWidth={2} />
      </View>
    </AppCard>
  );
}
