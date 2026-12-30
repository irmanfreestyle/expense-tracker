import { NotFoundError } from '@/core/errors/AppError';
import type { Id } from '@/core/types/common';
import { createId } from '@/core/utils/id';
import { parseOrThrow } from '@/core/utils/validation';

import type { LabelRepository } from '../data/label.repository';
import { labelSchema, type LabelInput } from '../domain/label.schema';
import type { Label } from '../domain/label.types';

export interface LabelService {
  list(): Promise<Label[]>;
  create(input: LabelInput): Promise<Label>;
  update(id: Id, input: LabelInput): Promise<Label>;
  remove(id: Id): Promise<void>;
  getUsageCount(id: Id): Promise<number>;
}

export const createLabelService = (repository: LabelRepository): LabelService => {
  const getOrThrow = async (id: Id): Promise<Label> => {
    const label = await repository.findById(id);
    if (!label) throw new NotFoundError('Label');
    return label;
  };

  return {
    list: () => repository.findAll(),

    async create(input) {
      const values = parseOrThrow(labelSchema, input);
      const now = Date.now();
      const label: Label = { id: createId(), ...values, createdAt: now, updatedAt: now };
      await repository.insert(label);
      return label;
    },

    async update(id, input) {
      const values = parseOrThrow(labelSchema, input);
      const existing = await getOrThrow(id);
      const label: Label = { ...existing, ...values, updatedAt: Date.now() };
      await repository.update(label);
      return label;
    },

    async remove(id) {
      await getOrThrow(id);
      await repository.delete(id);
    },

    getUsageCount: (id) => repository.countTransactions(id),
  };
};
