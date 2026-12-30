import { useCallback } from 'react';

import { getErrorMessage } from '@/core/errors/AppError';
import type { Id } from '@/core/types/common';
import { useConfirm } from '@/shared/hooks/useConfirm';
import { useSnackbar } from '@/shared/hooks/useSnackbar';

import { useTransactionStore } from '../store/transactionStore';

/** Confirms, then deletes. Resolves to `true` when the transaction was deleted. */
export const useDeleteTransaction = () => {
  const remove = useTransactionStore((state) => state.remove);
  const confirm = useConfirm();
  const showSnackbar = useSnackbar();

  return useCallback(
    async (id: Id): Promise<boolean> => {
      const confirmed = await confirm({
        title: 'Delete transaction?',
        message: 'This transaction will be permanently deleted.',
        confirmLabel: 'Delete',
        destructive: true,
      });
      if (!confirmed) return false;
      try {
        await remove(id);
        showSnackbar('Transaction deleted');
        return true;
      } catch (error) {
        showSnackbar(getErrorMessage(error));
        return false;
      }
    },
    [confirm, remove, showSnackbar],
  );
};
