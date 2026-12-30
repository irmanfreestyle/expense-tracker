import { StyleSheet, View } from 'react-native';
import { Button, Icon, Text } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
  action?: { label: string; onPress: () => void };
  compact?: boolean;
}

export const EmptyState = ({ icon, title, description, action, compact = false }: EmptyStateProps) => {
  const theme = useAppTheme();

  return (
    <View style={[styles.container, { padding: compact ? theme.spacing.md : theme.spacing.xl }]}>
      <Icon source={icon} size={compact ? 32 : 56} color={theme.colors.onSurfaceVariant} />
      <Text variant={compact ? 'titleSmall' : 'titleMedium'} style={styles.title}>
        {title}
      </Text>
      {description ? (
        <Text variant="bodyMedium" style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
          {description}
        </Text>
      ) : null}
      {action ? (
        <Button mode="contained-tonal" onPress={action.onPress} style={styles.action}>
          {action.label}
        </Button>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', gap: 8 },
  title: { textAlign: 'center' },
  description: { textAlign: 'center' },
  action: { marginTop: 8 },
});
