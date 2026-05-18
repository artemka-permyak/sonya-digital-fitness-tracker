import { View } from 'react-native';

import { useSettingsStore, type WeightUnit } from '@/shared/settings';
import { useSettingsRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';

export function UnitSwitcher() {
  const unit = useSettingsStore((s) => s.unit);
  const setUnit = useSettingsStore((s) => s.setUnit);
  const repo = useSettingsRepository();

  const options: { value: WeightUnit; label: string }[] = [
    { value: 'kg', label: 'kg' },
    { value: 'lb', label: 'lb' },
  ];

  return (
    <View className="flex-row gap-2">
      {options.map((opt) => (
        <AppButton
          key={opt.value}
          label={opt.label}
          size="sm"
          variant={unit === opt.value ? 'primary' : 'secondary'}
          onPress={() => setUnit(repo, opt.value)}
        />
      ))}
    </View>
  );
}
