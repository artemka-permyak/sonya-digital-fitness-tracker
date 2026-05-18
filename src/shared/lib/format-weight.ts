import { type WeightUnit } from '@/shared/settings/keys';

const KG_TO_LB = 2.2046226218;

export function kgToDisplay(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg * KG_TO_LB : kg;
}

export function displayToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value / KG_TO_LB : value;
}

function roundForDisplay(value: number): string {
  if (value >= 1000) return (value / 1000).toFixed(1) + 't';
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1);
}

export function formatWeight(kg: number, unit: WeightUnit): string {
  const value = kgToDisplay(kg, unit);
  return `${roundForDisplay(value)} ${unit}`;
}

export function formatWeightValue(kg: number, unit: WeightUnit): string {
  const value = kgToDisplay(kg, unit);
  return roundForDisplay(value);
}
