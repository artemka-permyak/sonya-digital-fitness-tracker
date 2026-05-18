import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useWorkoutRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { createWorkoutSchema, type CreateWorkoutFormValues } from './schema';

function defaultTitle(): string {
  const now = new Date();
  const hour = now.getHours();
  if (hour < 11) return 'Morning workout';
  if (hour < 17) return 'Afternoon workout';
  return 'Evening workout';
}

export function CreateWorkoutForm() {
  const router = useRouter();
  const repo = useWorkoutRepository();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateWorkoutFormValues>({
    resolver: zodResolver(createWorkoutSchema),
    defaultValues: { title: defaultTitle() },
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
            label="Title"
            placeholder="Morning workout"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="sentences"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.title?.message}
            hint="You can rename it later from the workout screen."
          />
        )}
      />

      <View className="mt-auto gap-2">
        <AppButton
          label="Start workout"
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
