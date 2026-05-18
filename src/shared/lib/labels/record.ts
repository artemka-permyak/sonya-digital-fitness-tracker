import { type PersonalRecordType } from '@/entities/personal-record';

const LABELS: Record<PersonalRecordType, string> = {
  max_weight: 'Top weight',
  max_reps: 'Top reps',
  max_volume: 'Top set volume',
  estimated_1rm: 'Est. 1RM',
};

const UNITS: Record<PersonalRecordType, string> = {
  max_weight: 'kg',
  max_reps: 'reps',
  max_volume: 'kg',
  estimated_1rm: 'kg',
};

export function recordLabel(type: PersonalRecordType): string {
  return LABELS[type];
}

export function recordUnit(type: PersonalRecordType): string {
  return UNITS[type];
}

export function formatRecordValue(type: PersonalRecordType, value: number): string {
  if (type === 'max_reps') return String(Math.round(value));
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}
