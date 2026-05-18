import { format } from 'date-fns';
import { TrendingUp } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { useDateLocale, useTranslation } from '@/shared/i18n';
import { kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { AppCard } from '@/shared/ui/app-card';
import { EmptyState } from '@/shared/ui/empty-state';
import { useThemeStore } from '@/shared/theme';

import { type StrengthPoint } from './useStrengthSeries';

type StrengthChartProps = {
  exerciseName: string;
  points: StrengthPoint[];
};

const Y_AXIS_LABEL_WIDTH = 44;
const INITIAL_SPACING = 24;
const END_SPACING = 24;

export function StrengthChart({ exerciseName, points }: StrengthChartProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();
  const locale = useDateLocale();
  const unit = useSettingsStore((s) => s.unit);
  const unitLabel = t(`common.units.${unit}`);
  const [containerWidth, setContainerWidth] = useState(0);

  if (points.length < 2) {
    return (
      <AppCard>
        <Text className="mb-1 text-sm font-semibold text-foreground dark:text-foreground-dark">
          {exerciseName}
        </Text>
        <EmptyState
          icon={TrendingUp}
          title={t('progress.strengthEmptyTitle')}
          description={t('progress.strengthEmptyDescription')}
        />
      </AppCard>
    );
  }

  const data = points.map((p) => ({
    value: Math.round(kgToDisplay(p.estimated1rm, unit) * 10) / 10,
    label: format(new Date(p.startedAt), 'd MMM', { locale }),
  }));

  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max(2, (max - min) * 0.2);
  const yMin = Math.max(0, Math.floor(min - padding));
  const yMax = Math.ceil(max + padding);
  const latest = points[points.length - 1];
  const latestDisplay = latest ? kgToDisplay(latest.estimated1rm, unit) : null;

  const plotWidth = Math.max(0, containerWidth - Y_AXIS_LABEL_WIDTH);
  const spacing =
    points.length > 1
      ? Math.max(20, (plotWidth - INITIAL_SPACING - END_SPACING) / (points.length - 1))
      : 40;

  return (
    <AppCard>
      <View className="mb-3 flex-row items-end justify-between">
        <View className="flex-1">
          <Text
            className="text-sm font-semibold text-foreground dark:text-foreground-dark"
            numberOfLines={1}
          >
            {exerciseName}
          </Text>
          <Text className="mt-0.5 text-xs text-muted dark:text-muted-dark">
            {t('progress.strengthSubtitle')}
          </Text>
        </View>
        {latestDisplay !== null ? (
          <Text className="text-xl font-bold tabular-nums text-foreground dark:text-foreground-dark">
            {Math.round(latestDisplay)}
            <Text className="text-sm font-medium text-muted dark:text-muted-dark">
              {' '}
              {unitLabel}
            </Text>
          </Text>
        ) : null}
      </View>
      <View
        onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        className="self-stretch"
      >
        {containerWidth > 0 ? (
          <LineChart
            data={data}
            thickness={2.5}
            color={colors.primary}
            curved
            dataPointsColor={colors.primary}
            dataPointsRadius={3}
            width={plotWidth}
            yAxisLabelWidth={Y_AXIS_LABEL_WIDTH}
            spacing={spacing}
            rulesType="dashed"
            rulesColor={colors.border}
            rulesThickness={1}
            dashWidth={4}
            dashGap={3}
            showVerticalLines
            verticalLinesColor={colors.border}
            verticalLinesThickness={1}
            verticalLinesStrokeDashArray={[4, 3]}
            xAxisColor={colors.border}
            yAxisColor={colors.border}
            xAxisLabelTextStyle={{ color: colors.muted, fontSize: 10 }}
            yAxisTextStyle={{ color: colors.muted, fontSize: 10 }}
            yAxisLabelSuffix={` ${unitLabel}`}
            noOfSections={3}
            yAxisOffset={yMin}
            maxValue={yMax - yMin}
            formatYLabel={(v) => String(Math.round(Number(v)))}
            initialSpacing={INITIAL_SPACING}
            endSpacing={END_SPACING}
            height={160}
          />
        ) : (
          <View style={{ height: 160 }} />
        )}
      </View>
    </AppCard>
  );
}
