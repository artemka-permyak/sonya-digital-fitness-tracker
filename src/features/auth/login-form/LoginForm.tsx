import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useUserRepository, useUserStore } from '@/entities/user';
import { AppButton } from '@/shared/ui/app-button';
import { AppInput } from '@/shared/ui/app-input';

import { loginSchema, type LoginFormValues } from './schema';

export function LoginForm() {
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
            label="Your name"
            placeholder="e.g. Artem"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            autoCapitalize="words"
            autoCorrect={false}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSubmit}
            error={errors.name?.message}
            hint="We store this only on your device."
          />
        )}
      />

      <AppButton
        label="Get started"
        size="lg"
        loading={isSubmitting}
        onPress={onSubmit}
        fullWidth
      />
    </View>
  );
}
