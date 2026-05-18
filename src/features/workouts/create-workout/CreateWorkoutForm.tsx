import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useTranslation } from '@/shared/i18n';
import { useWorkoutRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { createWorkoutSchema, type CreateWorkoutFormValues } from './schema';

export function CreateWorkoutForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const repo = useWorkoutRepository();

  const defaultTitle = (() => {
    const hour = new Date().getHours();
    if (hour < 11) return t('workouts.create.defaultMorning');
    if (hour < 17) return t('workouts.create.defaultAfternoon');
    return t('workouts.create.defaultEvening');
  })();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateWorkoutFormValues>({
    resolver: zodResolver(createWorkoutSchema),
    defaultValues: { title: defaultTitle },
    mode: 'onSubmit',
  });

  const onSubmit = handleSubmit((values) => {
    const workout = repo.create({ title: values.title });
    router.replace({ pathname: '/workout/[id]', params: { id: workout.id } });
  });

  return (
    <View className="flex-1 gap-5">
      <Controller
        control={control}
        name="title"
        render={({ field: { value, onChange, onBlur } }) => (
          <AppInput
            label={t('workouts.create.titleLabel')}
            placeholder={t('workouts.create.titlePlaceholder')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="sentences"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.title?.message ? t(errors.title.message as never) : undefined}
            hint={t('workouts.create.titleHint')}
          />
        )}
      />

      <View className="mt-auto gap-2">
        <AppButton
          label={t('workouts.create.submit')}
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
