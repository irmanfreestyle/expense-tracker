import { SegmentedTabs, type SegmentedTabOption } from '@/shared/components/inputs/SegmentedTabs';

import type { TransactionFilter } from '../domain/transaction.types';

interface TransactionTypeFilterProps {
  value: TransactionFilter;
  onChange: (filter: TransactionFilter) => void;
}

const OPTIONS: readonly SegmentedTabOption<TransactionFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'expense', label: 'Expenses' },
  { value: 'income', label: 'Income' },
];

export const TransactionTypeFilter = ({ value, onChange }: TransactionTypeFilterProps) => (
  <SegmentedTabs value={value} options={OPTIONS} onChange={onChange} />
);
