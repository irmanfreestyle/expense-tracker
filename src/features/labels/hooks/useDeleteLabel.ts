import { useCallback } from 'react';

import { getErrorMessage } from '@/core/errors/AppError';
import { useConfirm } from '@/shared/hooks/useConfirm';
import { useSnackbar } from '@/shared/hooks/useSnackbar';

import type { Label } from '../domain/label.types';
import { labelService } from '../services';
import { useLabelStore } from '../store/labelStore';

const buildMessage = (label: Label, usageCount: number) =>
  usageCount > 0
    ? `"${label.name}" is used by ${usageCount} transaction${usageCount === 1 ? '' : 's'}. They will become Unlabeled.`
    : `"${label.name}" will be permanently deleted.`;

/** Confirms, then deletes. Resolves to `true` when the label was deleted. */
export const useDeleteLabel = () => {
  const remove = useLabelStore((state) => state.remove);
  const confirm = useConfirm();
  const showSnackbar = useSnackbar();

  return useCallback(
    async (label: Label): Promise<boolean> => {
      try {
        const usageCount = await labelService.getUsageCount(label.id);
        const confirmed = await confirm({
          title: 'Delete label?',
          message: buildMessage(label, usageCount),
          confirmLabel: 'Delete',
          destructive: true,
        });
        if (!confirmed) return false;
        await remove(label.id);
        showSnackbar('Label deleted');
        return true;
      } catch (error) {
        showSnackbar(getErrorMessage(error));
        return false;
      }
    },
    [confirm, remove, showSnackbar],
  );
};
