import { type ComponentType } from 'react';
import { Text, View } from 'react-native';

import { cn } from '@/shared/lib/cn';
import { useThemeStore } from '@/shared/theme';

type LucideIcon = ComponentType<{ color?: string; size?: number; strokeWidth?: number }>;

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  className?: string;
};

export function EmptyState({ icon: Icon, title, description, className }: EmptyStateProps) {
  const colors = useThemeStore((s) => s.colors);

  return (
    <View className={cn('items-center justify-center gap-2 px-6 py-10', className)}>
      {Icon ? <Icon color={colors.muted} size={36} strokeWidth={1.5} /> : null}
      <Text className="text-center text-lg font-semibold text-foreground dark:text-foreground-dark">
        {title}
      </Text>
      {description ? (
        <Text className="text-center text-sm text-muted dark:text-muted-dark">
          {description}
        </Text>
      ) : null}
    </View>
  );
}
