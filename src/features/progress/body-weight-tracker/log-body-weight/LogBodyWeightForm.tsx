import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useTranslation } from '@/shared/i18n';
import { displayToKg, formatWeight, kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { useBodyWeightRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { logBodyWeightSchema, type LogBodyWeightFormValues } from './schema';

export function LogBodyWeightForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const unit = useSettingsStore((s) => s.unit);
  const repo = useBodyWeightRepository();
  const latest = repo.latest();
  const latestDisplay = latest ? kgToDisplay(latest.weight, unit) : null;

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LogBodyWeightFormValues>({
    resolver: zodResolver(logBodyWeightSchema),
    defaultValues: {
      weight: latestDisplay !== null ? String(Math.round(latestDisplay * 10) / 10) : '',
    },
    mode: 'onSubmit',
  });

  const onSubmit = handleSubmit((values) => {
    const numeric = Number(values.weight.replace(',', '.'));
    repo.create({ weight: displayToKg(numeric, unit) });
    router.back();
  });

  return (
    <View className="flex-1 gap-5">
      <Controller
        control={control}
        name="weight"
        render={({ field: { value, onChange, onBlur } }) => (
          <AppInput
            label={`${t('bodyWeight.weightLabel')} (${t(`common.units.${unit}`)})`}
            placeholder={t('bodyWeight.weightPlaceholder')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType="decimal-pad"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.weight?.message ? t(errors.weight.message as never) : undefined}
            hint={
              latest
                ? t('bodyWeight.hintLast', { weight: formatWeight(latest.weight, unit) })
                : t('bodyWeight.hintFirst')
            }
          />
        )}
      />

      <View className="mt-auto gap-2">
        <AppButton
          label={t('common.save')}
          size="lg"
          fullWidth
          loading={isSubmitting}
          onPress={onSubmit}
        />
        <AppButton
          label={t('common.cancel')}
          variant="ghost"
          size="md"
          fullWidth
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}
