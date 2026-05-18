import { Search, X } from 'lucide-react-native';
import { Pressable, TextInput, View } from 'react-native';

import { useTranslation } from '@/shared/i18n';
import { useThemeStore } from '@/shared/theme';

type ExerciseSearchProps = {
  value: string;
  onChange: (next: string) => void;
};

export function ExerciseSearch({ value, onChange }: ExerciseSearchProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();

  return (
    <View className="h-11 flex-row items-center gap-2 rounded-xl border border-border bg-surface px-3 dark:border-border-dark dark:bg-surface-dark">
      <Search color={colors.muted} size={18} strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={t('exercises.searchPlaceholder')}
        placeholderTextColor={colors.muted}
        selectionColor={colors.primary}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        className="flex-1 text-base text-foreground dark:text-foreground-dark"
      />
      {value.length > 0 ? (
        <Pressable onPress={() => onChange('')} hitSlop={8} accessibilityRole="button">
          <X color={colors.muted} size={18} strokeWidth={2} />
        </Pressable>
      ) : null}
    </View>
  );
}
