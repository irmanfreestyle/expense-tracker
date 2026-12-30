import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { useAppTheme } from '@/core/theme/useAppTheme';

import { ChartLegend } from './ChartLegend';
import type { ChartSeries, ValueFormatter } from './types';

interface LineChartViewProps {
  labels: string[];
  /** Up to two series are rendered. */
  series: [ChartSeries] | [ChartSeries, ChartSeries];
  formatValue: ValueFormatter;
}

const CHART_HEIGHT = 180;
const Y_AXIS_WIDTH = 48;
const HORIZONTAL_INSET = 24;

export const LineChartView = ({ labels, series, formatValue }: LineChartViewProps) => {
  const theme = useAppTheme();
  const [width, setWidth] = useState(0);
  const [first, second] = series;

  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const plotWidth = Math.max(width - Y_AXIS_WIDTH - HORIZONTAL_INSET, 0);
  const pointSpacing = labels.length > 1 ? plotWidth / (labels.length - 1) : plotWidth;

  const toPoints = (values: number[]) =>
    values.map((value, index) => ({ value, label: labels[index] ?? '' }));

  return (
    <View onLayout={onLayout} style={styles.container}>
      {width > 0 ? (
        <LineChart
          data={toPoints(first.values)}
          data2={second ? toPoints(second.values) : undefined}
          color1={first.color}
          color2={second?.color}
          dataPointsColor1={first.color}
          dataPointsColor2={second?.color}
          thickness={2}
          curved
          height={CHART_HEIGHT}
          width={plotWidth}
          spacing={pointSpacing}
          initialSpacing={8}
          endSpacing={8}
          noOfSections={4}
          yAxisLabelWidth={Y_AXIS_WIDTH}
          formatYLabel={(label) => formatValue(Number(label))}
          yAxisTextStyle={[styles.axisText, { color: theme.colors.onSurfaceVariant }]}
          xAxisLabelTextStyle={[styles.axisText, { color: theme.colors.onSurfaceVariant }]}
          yAxisColor="transparent"
          xAxisColor={theme.colors.outline}
          rulesColor={theme.colors.outlineVariant}
          disableScroll
          isAnimated
        />
      ) : null}
      <ChartLegend inline items={series.map(({ key, label, color }) => ({ key, label, color }))} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 12 },
  axisText: { fontSize: 11 },
});
