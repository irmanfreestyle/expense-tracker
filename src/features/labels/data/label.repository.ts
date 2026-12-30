import type { Id } from '@/core/types/common';

import type { Label } from '../domain/label.types';

export interface LabelRepository {
  findAll(): Promise<Label[]>;
  findById(id: Id): Promise<Label | null>;
  insert(label: Label): Promise<void>;
  update(label: Label): Promise<void>;
  delete(id: Id): Promise<void>;
  countTransactions(id: Id): Promise<number>;
}
