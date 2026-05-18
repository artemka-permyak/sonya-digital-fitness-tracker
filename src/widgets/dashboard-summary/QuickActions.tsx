import { Play, Scale } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import { useTranslation } from '@/shared/i18n';
import { useThemeStore } from '@/shared/theme';

type QuickActionsProps = {
  primaryLabel: string;
  primaryHint?: string;
  onPrimary: () => void;
  onLogBodyWeight: () => void;
};

export function QuickActions({
  primaryLabel,
  primaryHint,
  onPrimary,
  onLogBodyWeight,
}: QuickActionsProps) {
  const { t } = useTranslation();
  const colors = useThemeStore((s) => s.colors);

  return (
    <View className="flex-row gap-3">
      <Pressable
        onPress={onPrimary}
        accessibilityRole="button"
        className="flex-1 gap-2 rounded-2xl bg-primary p-4 active:opacity-90 dark:bg-primary-dark"
      >
        <Play color={colors.primaryForeground} size={22} strokeWidth={2.5} />
        <View>
          <Text className="text-base font-bold text-primary-foreground">
            {primaryLabel}
          </Text>
          {primaryHint ? (
            <Text className="text-xs text-primary-foreground/80" numberOfLines={1}>
              {primaryHint}
            </Text>
          ) : null}
        </View>
      </Pressable>

      <Pressable
        onPress={onLogBodyWeight}
        accessibilityRole="button"
        className="flex-1 gap-2 rounded-2xl border border-border bg-card p-4 active:opacity-80 dark:border-border-dark dark:bg-card-dark"
      >
        <Scale color={colors.foreground} size={22} strokeWidth={2} />
        <View>
          <Text className="text-base font-bold text-foreground dark:text-foreground-dark">
            {t('dashboard.logWeight')}
          </Text>
          <Text className="text-xs text-muted dark:text-muted-dark">
            {t('dashboard.bodyWeight')}
          </Text>
        </View>
      </Pressable>
    </View>
  );
}
