import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/cn';

type AppCardProps = {
  children: ReactNode;
  onPress?: () => void;
  padded?: boolean;
  className?: string;
};

export function AppCard({ children, onPress, padded = true, className }: AppCardProps) {
  const classes = cn(
    'rounded-2xl bg-card dark:bg-card-dark border border-border dark:border-border-dark',
    padded && 'p-4',
    className,
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        className={cn(classes, 'active:opacity-80')}
        accessibilityRole="button"
      >
        {children}
      </Pressable>
    );
  }

  return <View className={classes}>{children}</View>;
}
