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
import { useTranslation } from '@/shared/i18n';
import { useEquipmentLabel, useMuscleGroupLabel } from '@/shared/lib/labels/exercise';
import { useExerciseRepository } from '@/shared/storage';
import { AppButton } from '@/shared/ui/app-button';
import { AppChip } from '@/shared/ui/app-chip';
import { AppInput } from '@/shared/ui/app-input';

import { createExerciseSchema, type CreateExerciseFormValues } from './schema';

export function CreateExerciseForm() {
  const router = useRouter();
  const { t } = useTranslation();
  const repo = useExerciseRepository();
  const muscleLabel = useMuscleGroupLabel();
  const equipLabel = useEquipmentLabel();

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
            label={t('exercises.create.nameLabel')}
            placeholder={t('exercises.create.namePlaceholder')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="words"
            autoCorrect={false}
            autoFocus
            error={errors.name?.message ? t(errors.name.message as never) : undefined}
          />
        )}
      />

      <Controller
        control={control}
        name="muscleGroup"
        render={({ field: { value, onChange } }) => (
          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground dark:text-foreground-dark">
              {t('exercises.create.muscleGroupLabel')}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-2 pr-2"
            >
              {MUSCLE_GROUPS.map((g) => (
                <AppChip
                  key={g}
                  label={muscleLabel(g)}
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
              {t('exercises.create.equipmentLabel')}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerClassName="gap-2 pr-2"
            >
              {EQUIPMENT_TYPES.map((e) => (
                <AppChip
                  key={e}
                  label={equipLabel(e)}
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
          label={t('exercises.create.submit')}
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
