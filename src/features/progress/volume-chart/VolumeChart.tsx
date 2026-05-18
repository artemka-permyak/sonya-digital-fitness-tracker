import { TrendingUp } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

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

function formatVolume(volume: number): string {
  if (volume >= 1000) return `${(volume / 1000).toFixed(1)}t`;
  return `${Math.round(volume)}`;
}

export function VolumeChart({ points }: VolumeChartProps) {
  const colors = useThemeStore((s) => s.colors);
  const [containerWidth, setContainerWidth] = useState(0);

  const hasData = points.some((p) => p.volume > 0);

  if (!hasData) {
    return (
      <AppCard>
        <Text className="mb-1 text-sm font-semibold text-foreground dark:text-foreground-dark">
          Weekly volume
        </Text>
        <EmptyState
          icon={TrendingUp}
          title="No volume yet"
          description="Finish a workout to start tracking weekly load."
        />
      </AppCard>
    );
  }

  const maxValue = Math.max(...points.map((p) => p.volume));
  const data = points.map((p) => ({
    value: p.volume,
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
            {formatVolume(p.volume)}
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
          Weekly volume
        </Text>
        <Text className="text-xs text-muted dark:text-muted-dark">last 8 weeks</Text>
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
            yAxisLabelSuffix=" kg"
            formatYLabel={(v) => String(Math.round(Number(v)))}
            noOfSections={3}
            maxValue={Math.ceil(maxValue * 1.2)}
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
