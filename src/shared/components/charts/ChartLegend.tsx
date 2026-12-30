import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { ColorDot } from '@/shared/components/data-display/ColorDot';

export interface LegendItem {
  key: string;
  label: string;
  color: string;
  value?: string;
  detail?: string;
}

interface ChartLegendProps {
  items: LegendItem[];
  inline?: boolean;
}

export const ChartLegend = ({ items, inline = false }: ChartLegendProps) => {
  const theme = useAppTheme();

  return (
    <View style={inline ? styles.inline : styles.stack}>
      {items.map((item) => (
        <View key={item.key} style={styles.row}>
          <ColorDot color={item.color} size={10} />
          <Text variant="bodyMedium" style={inline ? undefined : styles.label} numberOfLines={1}>
            {item.label}
          </Text>
          {item.detail ? (
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.detail}
            </Text>
          ) : null}
          {item.value ? <Text variant="labelLarge">{item.value}</Text> : null}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  stack: { gap: 8 },
  inline: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { flex: 1 },
});
