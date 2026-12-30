import { StyleSheet, View } from 'react-native';
import { Card, Icon, Text } from 'react-native-paper';

import { getToneColor } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { ColorDot } from '@/shared/components/data-display/ColorDot';
import { MoneyText } from '@/shared/components/data-display/MoneyText';

import type { FlowType, LabelAmount } from '../domain/analytics.types';

interface TopLabelCardProps {
  title: string;
  type: FlowType;
  item: LabelAmount | null;
}

export const TopLabelCard = ({ title, type, item }: TopLabelCardProps) => {
  const theme = useAppTheme();

  return (
    <Card mode="contained" style={[styles.card, { backgroundColor: theme.custom.surface }]}>
      <Card.Content style={styles.content}>
        <View style={styles.header}>
          <Icon source="trophy-outline" size={18} color={getToneColor(theme, type)} />
          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }} numberOfLines={1}>
            {title}
          </Text>
        </View>
        {item ? (
          <>
            <View style={styles.label}>
              <ColorDot color={item.color} />
              <Text variant="titleMedium" numberOfLines={1} style={styles.name}>
                {item.name}
              </Text>
            </View>
            <MoneyText amount={item.amount} tone={type} variant="titleSmall" numberOfLines={1} adjustsFontSizeToFit />
          </>
        ) : (
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            No data
          </Text>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { flex: 1, borderRadius: 16 },
  content: { gap: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  label: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flexShrink: 1 },
});
