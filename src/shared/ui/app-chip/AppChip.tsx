import { Pressable, Text } from 'react-native';

import { cn } from '@/shared/lib/cn';

type AppChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function AppChip({ label, selected, onPress }: AppChipProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn(
        'h-9 items-center justify-center rounded-full border px-3.5 active:opacity-80',
        selected
          ? 'border-primary bg-primary dark:border-primary-dark dark:bg-primary-dark'
          : 'border-border bg-surface dark:border-border-dark dark:bg-surface-dark',
      )}
    >
      <Text
        className={cn(
          'text-sm font-medium',
          selected
            ? 'text-primary-foreground'
            : 'text-foreground dark:text-foreground-dark',
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
