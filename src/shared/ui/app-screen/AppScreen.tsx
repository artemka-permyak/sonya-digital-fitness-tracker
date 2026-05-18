import { type ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/cn';

type AppScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: readonly Edge[];
  className?: string;
  contentClassName?: string;
};

const DEFAULT_EDGES: readonly Edge[] = ['top', 'left', 'right'];

export function AppScreen({
  children,
  scroll = false,
  padded = true,
  edges = DEFAULT_EDGES,
  className,
  contentClassName,
}: AppScreenProps) {
  const contentClasses = cn(padded && 'px-5 py-4', contentClassName);

  return (
    <SafeAreaView
      edges={edges}
      className={cn('flex-1 bg-background dark:bg-background-dark', className)}
    >
      {scroll ? (
        <ScrollView
          contentContainerClassName={contentClasses}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={cn('flex-1', contentClasses)}>{children}</View>
      )}
    </SafeAreaView>
  );
}
