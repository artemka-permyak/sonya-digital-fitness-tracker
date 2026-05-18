import { type PersonalRecordType } from '@/entities/personal-record';
import { useTranslation } from '@/shared/i18n';
import { type WeightUnit } from '@/shared/settings';

export function useRecordLabel(): (type: PersonalRecordType) => string {
  const { t } = useTranslation();
  return (type) => {
    switch (type) {
      case 'max_weight':
        return t('progress.pr.topWeight');
      case 'max_reps':
        return t('progress.pr.topReps');
      case 'max_volume':
        return t('progress.pr.topSetVolume');
      case 'estimated_1rm':
        return t('progress.pr.est1rm');
    }
  };
}

export function useRecordUnit(): (type: PersonalRecordType, unit: WeightUnit) => string {
  const { t } = useTranslation();
  return (type, unit) => {
    if (type === 'max_reps') return t('common.units.reps');
    return t(`common.units.${unit}`);
  };
}

export function formatRecordValue(type: PersonalRecordType, value: number): string {
  if (type === 'max_reps') return String(Math.round(value));
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}
