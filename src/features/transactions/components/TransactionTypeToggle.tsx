import { SegmentedButtons } from 'react-native-paper';

import { getToneColor, getToneContainerColor } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';

import type { TransactionType } from '../domain/transaction.types';

interface TransactionTypeToggleProps {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

const OPTIONS: readonly { value: TransactionType; label: string; icon: string }[] = [
  { value: 'expense', label: 'Expense', icon: 'arrow-up-circle-outline' },
  { value: 'income', label: 'Income', icon: 'arrow-down-circle-outline' },
];

export const TransactionTypeToggle = ({ value, onChange }: TransactionTypeToggleProps) => {
  const theme = useAppTheme();

  return (
    <SegmentedButtons
      value={value}
      onValueChange={(next) => onChange(next as TransactionType)}
      buttons={OPTIONS.map((option) => {
        const selected = option.value === value;
        return {
          ...option,
          checkedColor: getToneColor(theme, option.value),
          style: selected ? { backgroundColor: getToneContainerColor(theme, option.value) } : undefined,
        };
      })}
    />
  );
};
