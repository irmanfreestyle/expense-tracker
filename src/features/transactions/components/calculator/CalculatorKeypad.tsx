import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';

import type { CalculatorKey as CalculatorKeyValue } from '../../domain/calculator';
import { CalculatorKey, KEY_HEIGHT, type CalculatorKeyProps } from './CalculatorKey';

type KeyDefinition = Omit<CalculatorKeyProps, 'onPress'>;

const digit = (value: CalculatorKeyValue): KeyDefinition => ({ value, variant: 'digit' });

const KEY_ROWS: readonly KeyDefinition[][] = [
  [digit('7'), digit('8'), digit('9'), { value: 'backspace', icon: 'backspace-outline', variant: 'action', accessibilityLabel: 'Backspace' }],
  [digit('4'), digit('5'), digit('6'), { value: 'x', label: '×', variant: 'operator', accessibilityLabel: 'Multiply' }],
  [digit('1'), digit('2'), digit('3'), { value: '-', label: '−', variant: 'operator', accessibilityLabel: 'Minus' }],
  [digit('000'), digit('0'), { value: '%', label: '%', variant: 'operator', accessibilityLabel: 'Percent' }, { value: '+', label: '+', variant: 'operator', accessibilityLabel: 'Plus' }],
];

const CLEAR_KEY: KeyDefinition = { value: 'clear', label: 'C', variant: 'action', accessibilityLabel: 'Clear' };

interface CalculatorKeypadProps {
  onKeyPress: (key: CalculatorKeyValue) => void;
  onSubmit: () => void;
  submitLabel: string;
  submitting?: boolean;
}

export const CalculatorKeypad = ({ onKeyPress, onSubmit, submitLabel, submitting = false }: CalculatorKeypadProps) => (
  <View style={styles.keypad}>
    {KEY_ROWS.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((definition) => (
          <CalculatorKey key={definition.value} {...definition} onPress={onKeyPress} />
        ))}
      </View>
    ))}
    <View style={styles.row}>
      <CalculatorKey {...CLEAR_KEY} onPress={onKeyPress} />
      <Button
        mode="contained"
        icon="check"
        onPress={onSubmit}
        loading={submitting}
        disabled={submitting}
        style={styles.submit}
        contentStyle={styles.submitContent}
        labelStyle={styles.submitLabel}
      >
        {submitLabel}
      </Button>
    </View>
  </View>
);

const styles = StyleSheet.create({
  keypad: { gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  submit: { flex: 3, borderRadius: 14, justifyContent: 'center' },
  submitContent: { height: KEY_HEIGHT },
  submitLabel: { fontSize: 18 },
});
