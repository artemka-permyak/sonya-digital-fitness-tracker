import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useUserRepository, useUserStore } from '@/entities/user';
import { useTranslation } from '@/shared/i18n';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { loginSchema, type LoginFormValues } from './schema';

export function LoginForm() {
  const { t } = useTranslation();
  const router = useRouter();
  const repo = useUserRepository();
  const signIn = useUserStore((s) => s.signIn);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { name: '' },
    mode: 'onSubmit',
  });

  const onSubmit = handleSubmit((values) => {
    signIn(repo, { name: values.name });
    router.replace('/(tabs)/dashboard');
  });

  return (
    <View className="gap-4">
      <Controller
        control={control}
        name="name"
        render={({ field: { value, onChange, onBlur } }) => (
          <AppInput
            label={t('auth.nameLabel')}
            placeholder={t('auth.namePlaceholder')}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="words"
            autoCorrect={false}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.name?.message ? t(errors.name.message as never) : undefined}
            hint={t('auth.nameHint')}
          />
        )}
      />

      <AppButton
        label={t('auth.submit')}
        size="lg"
        loading={isSubmitting}
        onPress={onSubmit}
        fullWidth
      />
    </View>
  );
}
