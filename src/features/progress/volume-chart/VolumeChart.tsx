import { TrendingUp } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

import { useTranslation } from '@/shared/i18n';
import { kgToDisplay } from '@/shared/lib/format-weight';
import { useSettingsStore } from '@/shared/settings';
import { AppCard } from '@/shared/ui/app-card';
import { EmptyState } from '@/shared/ui/empty-state';
import { useThemeStore } from '@/shared/theme';

import { type WeeklyVolumePoint } from './useWeeklyVolume';

type VolumeChartProps = {
  points: WeeklyVolumePoint[];
};

const Y_AXIS_LABEL_WIDTH = 44;
const INITIAL_SPACING = 16;
const END_SPACING = 16;
const BAR_WIDTH = 18;

function formatBarLabel(volumeKg: number, unit: 'kg' | 'lb', tonLabel: string): string {
  if (unit === 'kg' && volumeKg >= 1000) {
    return `${(volumeKg / 1000).toFixed(1)}${tonLabel}`;
  }
  return `${Math.round(kgToDisplay(volumeKg, unit))}`;
}

export function VolumeChart({ points }: VolumeChartProps) {
  const colors = useThemeStore((s) => s.colors);
  const { t } = useTranslation();
  const unit = useSettingsStore((s) => s.unit);
  const unitLabel = t(`common.units.${unit}`);
  const [containerWidth, setContainerWidth] = useState(0);

  const hasData = points.some((p) => p.volume > 0);

  if (!hasData) {
    return (
      <AppCard>
        <Text className="mb-1 text-sm font-semibold text-foreground dark:text-foreground-dark">
          {t('progress.weeklyVolumeTitle')}
        </Text>
        <EmptyState
          icon={TrendingUp}
          title={t('progress.weeklyVolumeEmptyTitle')}
          description={t('progress.weeklyVolumeEmptyDescription')}
        />
      </AppCard>
    );
  }

  const maxValueDisplay = Math.max(...points.map((p) => kgToDisplay(p.volume, unit)));
  const data = points.map((p) => ({
    value: kgToDisplay(p.volume, unit),
    label: p.label,
    frontColor: colors.primary,
    topLabelComponent: () =>
      p.volume > 0 ? (
        <View
          style={{
            width: 50,
            marginBottom: 2,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: colors.muted, fontSize: 10, fontWeight: '600' }}>
            {formatBarLabel(p.volume, unit, t('common.units.ton'))}
          </Text>
        </View>
      ) : null,
  }));

  const plotWidth = Math.max(0, containerWidth - Y_AXIS_LABEL_WIDTH);
  const numBars = points.length;
  const spacing =
    numBars > 1
      ? Math.max(
          6,
          (plotWidth - numBars * BAR_WIDTH - INITIAL_SPACING - END_SPACING) /
            (numBars - 1),
        )
      : BAR_WIDTH;

  return (
    <AppCard className="pb-6">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-foreground dark:text-foreground-dark">
          {t('progress.weeklyVolumeTitle')}
        </Text>
        <Text className="text-xs text-muted dark:text-muted-dark">
          {t('progress.weeklyVolumeRange')}
        </Text>
      </View>
      <View
        onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        className="self-stretch"
      >
        {containerWidth > 0 ? (
          <BarChart
            data={data}
            barWidth={BAR_WIDTH}
            spacing={spacing}
            width={plotWidth}
            yAxisLabelWidth={Y_AXIS_LABEL_WIDTH}
            roundedTop
            rulesType="dashed"
            rulesColor={colors.border}
            rulesThickness={1}
            dashWidth={4}
            dashGap={3}
            showVerticalLines
            verticalLinesColor={colors.border}
            verticalLinesThickness={1}
            verticalLinesStrokeDashArray={[4, 3]}
            xAxisLabelsHeight={20}
            xAxisColor={colors.border}
            yAxisColor={colors.border}
            xAxisLabelTextStyle={{ color: colors.muted, fontSize: 9 }}
            yAxisTextStyle={{ color: colors.muted, fontSize: 10 }}
            yAxisLabelSuffix={` ${unitLabel}`}
            formatYLabel={(v) => String(Math.round(Number(v)))}
            noOfSections={3}
            maxValue={Math.ceil(maxValueDisplay * 1.2)}
            initialSpacing={INITIAL_SPACING}
            endSpacing={END_SPACING}
            height={180}
          />
        ) : (
          <View style={{ height: 180 }} />
        )}
      </View>
    </AppCard>
  );
}
