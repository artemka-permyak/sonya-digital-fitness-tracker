import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useBodyWeightRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { logBodyWeightSchema, type LogBodyWeightFormValues } from './schema';

export function LogBodyWeightForm() {
  const router = useRouter();
  const repo = useBodyWeightRepository();
  const latest = repo.latest();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LogBodyWeightFormValues>({
    resolver: zodResolver(logBodyWeightSchema),
    defaultValues: { weight: latest ? String(latest.weight) : '' },
    mode: 'onSubmit',
  });

  const onSubmit = handleSubmit((values) => {
    const numeric = Number(values.weight.replace(',', '.'));
    repo.create({ weight: numeric });
    router.back();
  });

  return (
    <View className="flex-1 gap-5">
      <Controller
        control={control}
        name="weight"
        render={({ field: { value, onChange, onBlur } }) => (
          <AppInput
            label="Weight (kg)"
            placeholder="e.g. 82.5"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="decimal-pad"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.weight?.message}
            hint={latest ? `Last entry: ${latest.weight} kg` : 'Tracked locally.'}
          />
        )}
      />

      <View className="mt-auto gap-2">
        <AppButton
          label="Save"
          size="lg"
          fullWidth
          loading={isSubmitting}
          onPress={onSubmit}
        />
        <AppButton
          label="Cancel"
          variant="ghost"
          size="md"
          fullWidth
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}
