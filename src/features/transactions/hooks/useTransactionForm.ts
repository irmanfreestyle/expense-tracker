import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';

import { getErrorMessage } from '@/core/errors/AppError';
import { useSnackbar } from '@/shared/hooks/useSnackbar';

import { transactionSchema, type TransactionInput } from '../domain/transaction.schema';
import type { Transaction } from '../domain/transaction.types';
import { useTransactionStore } from '../store/transactionStore';
import { useCalculator } from './useCalculator';

interface UseTransactionFormOptions {
  /** Present when editing. */
  initial?: Transaction;
  onSaved: () => void;
}

const toFormValues = (initial?: Transaction): TransactionInput => ({
  type: initial?.type ?? 'expense',
  amount: initial?.amount ?? 0,
  note: initial?.note ?? '',
  labelId: initial?.labelId ?? null,
  createdAt: initial ? new Date(initial.createdAt) : new Date(),
});

export const useTransactionForm = ({ initial, onSaved }: UseTransactionFormOptions) => {
  const createTransaction = useTransactionStore((state) => state.create);
  const updateTransaction = useTransactionStore((state) => state.update);
  const showSnackbar = useSnackbar();

  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: toFormValues(initial),
  });
  const { setValue, formState } = form;

  const handleResultChange = useCallback(
    (amount: number) => setValue('amount', amount, { shouldValidate: formState.isSubmitted }),
    [setValue, formState],
  );

  const calculator = useCalculator({
    initialExpression: initial ? String(initial.amount) : '',
    onResultChange: handleResultChange,
  });

  const handleValidSubmit = form.handleSubmit(async (values) => {
    try {
      if (initial) {
        await updateTransaction(initial.id, values);
      } else {
        await createTransaction(values);
      }
      onSaved();
    } catch (error) {
      showSnackbar(getErrorMessage(error));
    }
  });

  /** Event-agnostic submit for buttons and keyboard actions. */
  const submit = () => void handleValidSubmit();

  return { form, calculator, isEditing: Boolean(initial), submit };
};
