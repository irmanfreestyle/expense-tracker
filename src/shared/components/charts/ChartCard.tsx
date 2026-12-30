import type { PropsWithChildren } from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { EmptyState } from '@/shared/components/feedback/EmptyState';

interface ChartCardProps extends PropsWithChildren {
  title: string;
  subtitle?: string;
  isEmpty?: boolean;
  emptyMessage?: string;
}

export const ChartCard = ({ title, subtitle, isEmpty = false, emptyMessage = 'No data yet', children }: ChartCardProps) => {
  const theme = useAppTheme();

  return (
    <Card mode="contained" style={[styles.card, { backgroundColor: theme.custom.surface }]}>
      <Card.Content style={styles.content}>
        <Text variant="titleMedium">{title}</Text>
        {subtitle ? (
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {subtitle}
          </Text>
        ) : null}
        {isEmpty ? <EmptyState compact icon="chart-donut" title={emptyMessage} /> : children}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 16 },
  content: { gap: 12 },
});
