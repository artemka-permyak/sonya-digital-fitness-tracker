import { Text, View } from 'react-native';

import { cn } from '@/shared/lib/cn';

export type AppBadgeVariant = 'neutral' | 'primary' | 'success' | 'danger' | 'outline';

type AppBadgeProps = {
  label: string;
  variant?: AppBadgeVariant;
  className?: string;
};

const containerByVariant: Record<AppBadgeVariant, string> = {
  neutral: 'bg-surface dark:bg-surface-dark',
  primary: 'bg-primary/15 dark:bg-primary-dark/20',
  success: 'bg-success/15 dark:bg-success-dark/20',
  danger: 'bg-danger/15 dark:bg-danger-dark/20',
  outline: 'bg-transparent border border-border dark:border-border-dark',
};

const textByVariant: Record<AppBadgeVariant, string> = {
  neutral: 'text-muted dark:text-muted-dark',
  primary: 'text-primary dark:text-primary-dark',
  success: 'text-success dark:text-success-dark',
  danger: 'text-danger dark:text-danger-dark',
  outline: 'text-muted dark:text-muted-dark',
};

export function AppBadge({ label, variant = 'neutral', className }: AppBadgeProps) {
  return (
    <View
      className={cn(
        'self-start rounded-full px-2.5 py-1',
        containerByVariant[variant],
        className,
      )}
    >
      <Text className={cn('text-xs font-semibold', textByVariant[variant])}>{label}</Text>
    </View>
  );
}
