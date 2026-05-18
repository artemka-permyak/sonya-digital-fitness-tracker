import { Trophy } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { type PersonalRecord } from '@/entities/personal-record';
import { useTranslation } from '@/shared/i18n';
import {
  formatRecordValue,
  useRecordLabel,
  useRecordUnit,
} from '@/shared/lib/labels/record';
import { kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { AppCard } from '@/shared/ui/app-card';
import { useThemeStore } from '@/shared/theme';

type PersonalRecordsCardProps = {
  records: PersonalRecord[];
};

export function PersonalRecordsCard({ records }: PersonalRecordsCardProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();
  const recordLabel = useRecordLabel();
  const recordUnit = useRecordUnit();
  const unit = useSettingsStore((s) => s.unit);

  if (records.length === 0) {
    return (
      <AppCard>
        <Text className="text-sm font-semibold text-muted dark:text-muted-dark">
          {t('progress.pr.title')}
        </Text>
        <Text className="mt-1 text-foreground dark:text-foreground-dark">
          {t('progress.pr.empty')}
        </Text>
      </AppCard>
    );
  }

  return (
    <AppCard className="gap-3">
      <View className="flex-row items-center gap-2">
        <Trophy color={colors.primary} size={18} strokeWidth={2.5} />
        <Text className="text-sm font-semibold text-foreground dark:text-foreground-dark">
          {t('progress.pr.title')}
        </Text>
      </View>
      <View className="flex-row flex-wrap gap-2">
        {records.map((rec) => {
          const displayValue =
            rec.type === 'max_reps' ? rec.value : kgToDisplay(rec.value, unit);
          return (
            <View
              key={rec.id}
              className="min-w-[45%] flex-1 rounded-xl bg-surface p-3 dark:bg-surface-dark"
            >
              <Text className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-muted-dark">
                {recordLabel(rec.type)}
              </Text>
              <Text className="mt-1 text-xl font-bold tabular-nums text-foreground dark:text-foreground-dark">
                {formatRecordValue(rec.type, displayValue)}
                <Text className="text-sm font-medium text-muted dark:text-muted-dark">
                  {' '}
                  {recordUnit(rec.type, unit)}
                </Text>
              </Text>
            </View>
          );
        })}
      </View>
    </AppCard>
  );
}
