import type { Label } from '../domain/label.types';

export interface LabelRow {
  id: string;
  name: string;
  color: string;
  created_at: number;
  updated_at: number;
}

export const toLabel = (row: LabelRow): Label => ({
  id: row.id,
  name: row.name,
  color: row.color,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
