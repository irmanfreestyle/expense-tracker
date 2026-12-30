import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { PieChart } from 'react-native-gifted-charts';

import { useAppTheme } from '@/core/theme/useAppTheme';

import { ChartLegend } from './ChartLegend';
import type { ChartDatum, ValueFormatter } from './types';

interface PieChartViewProps {
  data: ChartDatum[];
  formatValue: ValueFormatter;
  centerTitle?: string;
}

const RADIUS = 96;
const INNER_RADIUS = 64;

const toPercent = (value: number, total: number) => (total > 0 ? Math.round((value / total) * 100) : 0);

export const PieChartView = ({ data, formatValue, centerTitle = 'Total' }: PieChartViewProps) => {
  const theme = useAppTheme();
  const total = data.reduce((sum, datum) => sum + datum.value, 0);

  return (
    <View style={styles.container}>
      <PieChart
        donut
        radius={RADIUS}
        innerRadius={INNER_RADIUS}
        innerCircleColor={theme.custom.surface}
        data={data.map((datum) => ({ value: datum.value, color: datum.color }))}
        centerLabelComponent={() => (
          <View style={styles.center}>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {centerTitle}
            </Text>
            <Text variant="titleSmall">{formatValue(total)}</Text>
          </View>
        )}
      />
      <View style={styles.legend}>
        <ChartLegend
          items={data.map((datum) => ({
            key: datum.key,
            label: datum.label,
            color: datum.color,
            detail: `${toPercent(datum.value, total)}%`,
            value: formatValue(datum.value),
          }))}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  center: { alignItems: 'center' },
  legend: { alignSelf: 'stretch' },
});
