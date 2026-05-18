import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';

import {
  EQUIPMENT_TYPES,
  MUSCLE_GROUPS,
  type Equipment,
  type MuscleGroup,
} from '@/entities/exercise';
import { useExerciseRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppChip } from '@/shared/ui/app-chip';
import { AppInput } from '@/shared/ui/app-input';
import { equipmentLabel, muscleGroupLabel } from '@/shared/lib/labels/exercise';

import { createExerciseSchema, type CreateExerciseFormValues } from './schema';

export function CreateExerciseForm() {
  const router = useRouter();
  const repo = useExerciseRepository();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateExerciseFormValues>({
    resolver: zodResolver(createExerciseSchema),
    defaultValues: { name: '', muscleGroup: 'chest', equipment: 'barbell' },
    mode: 'onSubmit',
  });

  const onSubmit = handleSubmit((values) => {
    repo.create({
      name: values.name,
      muscleGroup: values.muscleGroup as MuscleGroup,
      equipment: values.equipment as Equipment,
    });
    router.back();
  });

  return (
    <View className="flex-1 gap-5">
      <Controller
        control={control}
        name="name"
        render={({ field: { value, onChange, onBlur } }) => (
          <AppInput
            label="Name"
            placeholder="e.g. Pendlay Row"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="words"
            autoCorrect={false}
            autoFocus
            error={errors.name?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="muscleGroup"
        render={({ field: { value, onChange } }) => (
          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground dark:text-foreground-dark">
              Muscle group
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-2 pr-2"
            >
              {MUSCLE_GROUPS.map((g) => (
                <AppChip
                  key={g}
                  label={muscleGroupLabel(g)}
                  selected={value === g}
                  onPress={() => onChange(g)}
                />
              ))}
            </ScrollView>
          </View>
        )}
      />

      <Controller
        control={control}
        name="equipment"
        render={({ field: { value, onChange } }) => (
          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground dark:text-foreground-dark">
              Equipment
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-2 pr-2"
            >
              {EQUIPMENT_TYPES.map((e) => (
                <AppChip
                  key={e}
                  label={equipmentLabel(e)}
                  selected={value === e}
                  onPress={() => onChange(e)}
                />
              ))}
            </ScrollView>
          </View>
        )}
      />

      <View className="mt-auto gap-2">
        <AppButton
          label="Create exercise"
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
