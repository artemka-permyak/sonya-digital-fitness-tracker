import { type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  Text,
  View,
} from 'react-native';

import { cn } from '@/shared/lib/cn';

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type AppButtonSize = 'sm' | 'md' | 'lg';

type AppButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
};

const containerByVariant: Record<AppButtonVariant, string> = {
  primary: 'bg-primary dark:bg-primary-dark active:opacity-90',
  secondary:
    'bg-surface dark:bg-surface-dark border border-border dark:border-border-dark active:opacity-80',
  ghost: 'bg-transparent active:opacity-70',
  destructive: 'bg-danger dark:bg-danger-dark active:opacity-90',
};

const labelByVariant: Record<AppButtonVariant, string> = {
  primary: 'text-primary-foreground',
  secondary: 'text-foreground dark:text-foreground-dark',
  ghost: 'text-foreground dark:text-foreground-dark',
  destructive: 'text-primary-foreground',
};

const containerBySize: Record<AppButtonSize, string> = {
  sm: 'h-9 px-3 rounded-lg',
  md: 'h-11 px-4 rounded-xl',
  lg: 'h-14 px-5 rounded-2xl',
};

const labelBySize: Record<AppButtonSize, string> = {
  sm: 'text-sm font-medium',
  md: 'text-base font-semibold',
  lg: 'text-lg font-semibold',
};

export function AppButton({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  ...rest
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      className={cn(
        'flex-row items-center justify-center gap-2',
        containerByVariant[variant],
        containerBySize[size],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" />
      ) : (
        <>
          {leftIcon ? <View>{leftIcon}</View> : null}
          <Text className={cn(labelByVariant[variant], labelBySize[size])}>{label}</Text>
          {rightIcon ? <View>{rightIcon}</View> : null}
        </>
      )}
    </Pressable>
  );
}
