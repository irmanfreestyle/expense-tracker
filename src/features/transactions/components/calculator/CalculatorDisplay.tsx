import { StyleSheet, View } from 'react-native';
import { HelperText, Text } from 'react-native-paper';

import { getToneColor, type Tone } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { formatRupiah } from '@/core/utils/money';

import { formatExpression } from '../../domain/calculator';

interface CalculatorDisplayProps {
  expression: string;
  result: number;
  hasOperation: boolean;
  tone: Tone;
  error?: string;
}

export const CalculatorDisplay = ({ expression, result, hasOperation, tone, error }: CalculatorDisplayProps) => {
  const theme = useAppTheme();

  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      <Text
        variant="titleMedium"
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[styles.expression, { color: theme.colors.onSurfaceVariant }]}
      >
        {hasOperation ? formatExpression(expression) : ' '}
      </Text>
      <Text
        variant="displaySmall"
        numberOfLines={1}
        adjustsFontSizeToFit
        style={[styles.result, { color: getToneColor(theme, tone) }]}
      >
        {formatRupiah(result)}
      </Text>
      {error ? (
        <HelperText type="error" visible style={styles.error}>
          {error}
        </HelperText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 4 },
  expression: { textAlign: 'right' },
  result: { fontWeight: '700', textAlign: 'right' },
  error: { paddingHorizontal: 0 },
});
