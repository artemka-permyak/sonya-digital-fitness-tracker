import { ScrollView, Text, View } from 'react-native';

import {
  EQUIPMENT_TYPES,
  MUSCLE_GROUPS,
  type Equipment,
  type MuscleGroup,
} from '@/entities/exercise';
import { equipmentLabel, muscleGroupLabel } from '@/shared/lib/labels/exercise';
import { AppChip } from '@/shared/ui/app-chip';

type ExerciseFiltersProps = {
  muscleGroup: MuscleGroup | null;
  equipment: Equipment | null;
  onMuscleGroupChange: (next: MuscleGroup | null) => void;
  onEquipmentChange: (next: Equipment | null) => void;
};

export function ExerciseFilters({
  muscleGroup,
  equipment,
  onMuscleGroupChange,
  onEquipmentChange,
}: ExerciseFiltersProps) {
  return (
    <View className="gap-3">
      <View className="gap-1.5">
        <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          Muscle group
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pr-2"
        >
          <AppChip
            label="All"
            selected={muscleGroup === null}
            onPress={() => onMuscleGroupChange(null)}
          />
          {MUSCLE_GROUPS.map((g) => (
            <AppChip
              key={g}
              label={muscleGroupLabel(g)}
              selected={muscleGroup === g}
              onPress={() => onMuscleGroupChange(muscleGroup === g ? null : g)}
            />
          ))}
        </ScrollView>
      </View>

      <View className="gap-1.5">
        <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
          Equipment
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2 pr-2"
        >
          <AppChip
            label="All"
            selected={equipment === null}
            onPress={() => onEquipmentChange(null)}
          />
          {EQUIPMENT_TYPES.map((e) => (
            <AppChip
              key={e}
              label={equipmentLabel(e)}
              selected={equipment === e}
              onPress={() => onEquipmentChange(equipment === e ? null : e)}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
