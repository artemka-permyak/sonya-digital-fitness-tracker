import { Check, Trash2 } from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import { type WorkoutSet } from '@/entities/workout-set';
import { useTranslation } from '@/shared/i18n';
import { cn } from '@/shared/lib/cn';
import { displayToKg, kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { useThemeStore } from '@/shared/theme';

type Field = 'weight' | 'reps' | 'rpe';

type WorkoutSetRowProps = {
  set: WorkoutSet;
  index: number;
  readOnly?: boolean;
  onChange: (patch: Partial<Pick<WorkoutSet, 'weight' | 'reps' | 'rpe'>>) => void;
  onToggleCompleted: () => void;
  onRemove: () => void;
};

function formatNumber(value: number | null, fallback = '-'): string {
  if (value === null || Number.isNaN(value)) return fallback;
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function WorkoutSetRow({
  set,
  index,
  readOnly = false,
  onChange,
  onToggleCompleted,
  onRemove,
}: WorkoutSetRowProps) {
  const colors = useThemeStore((s) => s.colors);
  const unit = useSettingsStore((s) => s.unit);
  const { t } = useTranslation();
  const [editing, setEditing] = useState<Field | null>(null);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  const displayWeight = kgToDisplay(set.weight, unit);

  const beginEdit = (field: Field) => {
    if (readOnly) return;
    const initial =
      field === 'weight'
        ? formatNumber(displayWeight, '')
        : field === 'reps'
          ? formatNumber(set.reps, '')
          : formatNumber(set.rpe, '');
    setDraft(initial);
    setEditing(field);
  };

  const commitEdit = () => {
    if (!editing) return;
    const trimmed = draft.trim().replace(',', '.');
    const parsed = trimmed === '' ? null : Number(trimmed);

    if (editing === 'rpe') {
      const valid = parsed === null || (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 10);
      if (valid) onChange({ rpe: parsed });
    } else if (editing === 'weight') {
      if (parsed !== null && !Number.isNaN(parsed) && parsed >= 0) {
        onChange({ weight: displayToKg(parsed, unit) });
      }
    } else if (editing === 'reps') {
      if (parsed !== null && !Number.isNaN(parsed) && parsed >= 0) {
        onChange({ reps: Math.floor(parsed) });
      }
    }
    setEditing(null);
  };

  const renderCell = (field: Field, value: string, keyboardType: 'decimal-pad' | 'number-pad') => {
    const isActive = editing === field;
    return (
      <Pressable
        onPress={() => beginEdit(field)}
        disabled={readOnly}
        className={cn(
          'h-10 flex-1 items-center justify-center rounded-lg',
          isActive
            ? 'border border-primary bg-surface dark:border-primary-dark dark:bg-surface-dark'
            : 'bg-surface/60 dark:bg-surface-dark/60',
        )}
      >
        {isActive ? (
          <TextInput
            ref={inputRef}
            value={draft}
            onChangeText={setDraft}
            onBlur={commitEdit}
            onSubmitEditing={commitEdit}
            keyboardType={keyboardType}
            selectionColor={colors.primary}
            className="w-full text-center text-base font-medium text-foreground dark:text-foreground-dark"
            returnKeyType="done"
          />
        ) : (
          <Text className="text-base font-medium text-foreground dark:text-foreground-dark">
            {value}
          </Text>
        )}
      </Pressable>
    );
  };

  return (
    <View
      className={cn(
        'flex-row items-center gap-2 rounded-xl px-2 py-1.5',
        set.isCompleted ? 'bg-success/10 dark:bg-success-dark/10' : 'bg-transparent',
      )}
    >
      <View className="h-10 w-7 items-center justify-center">
        <Text className="text-sm font-semibold text-muted dark:text-muted-dark">
          {index + 1}
        </Text>
      </View>

      {renderCell('weight', formatNumber(displayWeight, '-'), 'decimal-pad')}
      {renderCell('reps', formatNumber(set.reps, '-'), 'number-pad')}
      {renderCell('rpe', formatNumber(set.rpe, '-'), 'decimal-pad')}

      <Pressable
        onPress={onToggleCompleted}
        disabled={readOnly}
        hitSlop={6}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: set.isCompleted }}
        className={cn(
          'h-9 w-9 items-center justify-center rounded-lg',
          set.isCompleted
            ? 'bg-success dark:bg-success-dark'
            : 'border border-border bg-surface dark:border-border-dark dark:bg-surface-dark',
        )}
      >
        {set.isCompleted ? (
          <Check color={colors.primaryForeground} size={18} strokeWidth={3} />
        ) : null}
      </Pressable>

      {readOnly ? null : (
        <Pressable
          onPress={onRemove}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel={t('workouts.setRow.removeSet')}
          className="h-9 w-9 items-center justify-center"
        >
          <Trash2 color={colors.muted} size={16} strokeWidth={2} />
        </Pressable>
      )}
    </View>
  );
}
