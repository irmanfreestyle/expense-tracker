import type { Id, Timestamp } from '@/core/types/common';

export interface Label {
  id: Id;
  name: string;
  color: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
