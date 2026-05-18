import { type Equipment, type MuscleGroup } from '@/entities/exercise';
import { useTranslation } from '@/shared/i18n';

export function useMuscleGroupLabel(): (group: MuscleGroup) => string {
  const { t } = useTranslation();
  return (group) => t(`exercises.muscleGroup.${group}`);
}

export function useEquipmentLabel(): (equipment: Equipment) => string {
  const { t } = useTranslation();
  return (equipment) => t(`exercises.equipment.${equipment}`);
}
