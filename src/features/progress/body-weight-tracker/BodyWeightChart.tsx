import { format } from 'date-fns';
import { Scale } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { type BodyWeightEntry } from '@/entities/body-weight';
import { AppCard } from '@/shared/ui/app-card';
import { EmptyState } from '@/shared/ui/empty-state';
import { useThemeStore } from '@/shared/theme';

type BodyWeightChartProps = {
  entries: BodyWeightEntry[];
};

const Y_AXIS_LABEL_WIDTH = 44;
const INITIAL_SPACING = 24;
const END_SPACING = 24;

export function BodyWeightChart({ entries }: BodyWeightChartProps) {
  const colors = useThemeStore((s) => s.colors);
  const [containerWidth, setContainerWidth] = useState(0);

  if (entries.length < 2) {
    return (
      <AppCard>
        <Text className="mb-1 text-sm font-semibold text-foreground dark:text-foreground-dark">
          Body weight
        </Text>
        <EmptyState
          icon={Scale}
          title={entries.length === 0 ? 'No entries yet' : 'Need at least 2 entries'}
          description="Log your weight regularly to see a trend."
        />
      </AppCard>
    );
  }

  const chrono = [...entries].sort((a, b) => a.measuredAt.localeCompare(b.measuredAt));
  const data = chrono.map((entry) => ({
    value: entry.weight,
    label: format(new Date(entry.measuredAt), 'd MMM'),
  }));

  const values = chrono.map((e) => e.weight);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max(1, (max - min) * 0.2);
  const yMin = Math.max(0, Math.floor(min - padding));
  const yMax = Math.ceil(max + padding);
  const latest = chrono[chrono.length - 1];

  const plotWidth = Math.max(0, containerWidth - Y_AXIS_LABEL_WIDTH);
  const spacing =
    chrono.length > 1
      ? Math.max(20, (plotWidth - INITIAL_SPACING - END_SPACING) / (chrono.length - 1))
      : 40;

  return (
    <AppCard>
      <View className="mb-3 flex-row items-end justify-between">
        <View>
          <Text className="text-sm font-semibold text-foreground dark:text-foreground-dark">
            Body weight
          </Text>
          <Text className="mt-0.5 text-xs text-muted dark:text-muted-dark">
            {entries.length} entries
          </Text>
        </View>
        {latest ? (
          <Text className="text-xl font-bold tabular-nums text-foreground dark:text-foreground-dark">
            {latest.weight}
            <Text className="text-sm font-medium text-muted dark:text-muted-dark"> kg</Text>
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
            startFillColor={colors.primary}
            endFillColor={colors.primary}
            startOpacity={0.3}
            endOpacity={0}
            areaChart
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
            yAxisLabelSuffix=" kg"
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
