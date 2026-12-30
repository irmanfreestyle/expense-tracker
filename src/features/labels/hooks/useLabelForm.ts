import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { getErrorMessage } from '@/core/errors/AppError';
import type { Id } from '@/core/types/common';
import { useSnackbar } from '@/shared/hooks/useSnackbar';

import { labelSchema, type LabelInput } from '../domain/label.schema';
import { DEFAULT_LABEL_COLOR } from '../domain/labelPalette';
import { useLabelStore } from '../store/labelStore';

interface UseLabelFormOptions {
  labelId?: Id;
  onSaved: () => void;
}

export const useLabelForm = ({ labelId, onSaved }: UseLabelFormOptions) => {
  const existing = useLabelStore((state) => state.labels.find((label) => label.id === labelId));
  const createLabel = useLabelStore((state) => state.create);
  const updateLabel = useLabelStore((state) => state.update);
  const showSnackbar = useSnackbar();

  const form = useForm<LabelInput>({
    resolver: zodResolver(labelSchema),
    defaultValues: {
      name: existing?.name ?? '',
      color: existing?.color ?? DEFAULT_LABEL_COLOR,
    },
  });

  const handleValidSubmit = form.handleSubmit(async (values) => {
    try {
      if (existing) {
        await updateLabel(existing.id, values);
      } else {
        await createLabel(values);
      }
      onSaved();
    } catch (error) {
      showSnackbar(getErrorMessage(error));
    }
  });

  /** Event-agnostic submit for buttons and keyboard actions. */
  const submit = () => void handleValidSubmit();

  return { form, existing, isEditing: Boolean(existing), submit };
};
