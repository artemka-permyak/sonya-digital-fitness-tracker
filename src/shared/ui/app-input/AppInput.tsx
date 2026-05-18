import { forwardRef, useState } from 'react';
import { Text, TextInput, type TextInputProps, View } from 'react-native';

import { cn } from '@/shared/lib/cn';
import { useThemeStore } from '@/shared/theme';

type AppInputProps = Omit<TextInputProps, 'style'> & {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
};

export const AppInput = forwardRef<TextInput, AppInputProps>(function AppInput(
  { label, error, hint, className, onFocus, onBlur, ...rest },
  ref,
) {
  const colors = useThemeStore((s) => s.colors);
  const [isFocused, setFocused] = useState(false);

  const borderClass = error
    ? 'border-danger dark:border-danger-dark'
    : isFocused
      ? 'border-primary dark:border-primary-dark'
      : 'border-border dark:border-border-dark';

  return (
    <View className={cn('gap-1.5', className)}>
      {label ? (
        <Text className="text-sm font-medium text-foreground dark:text-foreground-dark">
          {label}
        </Text>
      ) : null}
      <TextInput
        ref={ref}
        placeholderTextColor={colors.muted}
        selectionColor={colors.primary}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        className={cn(
          'h-12 rounded-xl border bg-surface px-4 text-base text-foreground',
          'dark:bg-surface-dark dark:text-foreground-dark',
          borderClass,
        )}
        {...rest}
      />
      {error ? (
        <Text className="text-xs text-danger dark:text-danger-dark">{error}</Text>
      ) : hint ? (
        <Text className="text-xs text-muted dark:text-muted-dark">{hint}</Text>
      ) : null}
    </View>
  );
});
