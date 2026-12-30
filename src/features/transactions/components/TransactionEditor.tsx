import { StyleSheet, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { useController } from 'react-hook-form';

import { useAppTheme } from '@/core/theme/useAppTheme';
import { useLabels } from '@/features/labels';
import { FormDateTimeField } from '@/shared/components/form/FormDateTimeField';
import { FormTextField } from '@/shared/components/form/FormTextField';
import { useKeyboardVisible } from '@/shared/hooks/useKeyboardVisible';

import { NOTE_MAX_LENGTH } from '../domain/transaction.schema';
import type { Transaction } from '../domain/transaction.types';
import { useTransactionForm } from '../hooks/useTransactionForm';
import { CalculatorDisplay } from './calculator/CalculatorDisplay';
import { CalculatorKeypad } from './calculator/CalculatorKeypad';
import { TransactionLabelField } from './TransactionLabelField';
import { TransactionTypeToggle } from './TransactionTypeToggle';

interface TransactionEditorProps {
  initial?: Transaction;
  onSaved: () => void;
  onCreateLabel: () => void;
}

/**
 * Create / edit form. Layout, top to bottom:
 * type · amount display · label · note · calculator keypad (with Save) · date & time.
 */
export const TransactionEditor = ({ initial, onSaved, onCreateLabel }: TransactionEditorProps) => {
  const theme = useAppTheme();
  const { form, calculator, isEditing, submit } = useTransactionForm({ initial, onSaved });
  const { labels } = useLabels();
  const keyboardVisible = useKeyboardVisible();

  const { field: typeField } = useController({ control: form.control, name: 'type' });
  const { field: labelField } = useController({ control: form.control, name: 'labelId' });
  const amountError = form.formState.errors.amount?.message;

  return (
    <View style={[styles.container, { padding: theme.spacing.md }]}>
      <TransactionTypeToggle value={typeField.value} onChange={typeField.onChange} />

      <View style={styles.display}>
        <CalculatorDisplay
          expression={calculator.expression}
          result={calculator.result}
          hasOperation={calculator.hasOperation}
          tone={typeField.value}
          error={amountError}
        />
      </View>

      <View style={styles.fields}>
        <TransactionLabelField
          value={labelField.value}
          labels={labels}
          onChange={labelField.onChange}
          onCreateLabel={onCreateLabel}
        />
        <FormTextField
          control={form.control}
          name="note"
          placeholder="Add a note"
          dense
          maxLength={NOTE_MAX_LENGTH}
          left={<TextInput.Icon icon="note-text-outline" />}
          returnKeyType="done"
        />
      </View>

      {keyboardVisible ? null : (
        <View style={styles.bottom}>
          <CalculatorKeypad
            onKeyPress={calculator.press}
            onSubmit={submit}
            submitLabel={isEditing ? 'Update' : 'Save'}
            submitting={form.formState.isSubmitting}
          />
          <FormDateTimeField control={form.control} name="createdAt" />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, gap: 12 },
  display: { flex: 1, minHeight: 72, justifyContent: 'center' },
  fields: { gap: 8 },
  bottom: { gap: 12 },
});
