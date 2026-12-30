import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

import type { ChartDatum, ValueFormatter } from './types';

interface HorizontalBarViewProps {
  data: ChartDatum[];
  formatValue: ValueFormatter;
}

const BAR_HEIGHT = 20;
const MIN_VISIBLE_RATIO = 0.02;

/** Horizontal bars scaled to the largest value. */
export const HorizontalBarView = ({ data, formatValue }: HorizontalBarViewProps) => {
  const theme = useAppTheme();
  const max = Math.max(...data.map((datum) => datum.value), 0);

  return (
    <View style={styles.container}>
      {data.map((datum) => {
        const ratio = max > 0 ? Math.max(datum.value / max, datum.value > 0 ? MIN_VISIBLE_RATIO : 0) : 0;
        return (
          <View key={datum.key} style={styles.item}>
            <View style={styles.header}>
              <Text variant="bodyMedium">{datum.label}</Text>
              <Text variant="labelLarge" style={{ color: datum.color }}>
                {formatValue(datum.value)}
              </Text>
            </View>
            <View style={[styles.track, { backgroundColor: theme.colors.outlineVariant }]}>
              <View style={[styles.bar, { width: `${ratio * 100}%`, backgroundColor: datum.color }]} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { gap: 16 },
  item: { gap: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: BAR_HEIGHT, borderRadius: BAR_HEIGHT / 2, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: BAR_HEIGHT / 2 },
});
