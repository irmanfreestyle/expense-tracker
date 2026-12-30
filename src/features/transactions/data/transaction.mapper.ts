import type { Transaction, TransactionType } from '../domain/transaction.types';

export interface TransactionRow {
  id: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  label_id: string | null;
  created_at: number;
  updated_at: number;
}

export const toTransaction = (row: TransactionRow): Transaction => ({
  id: row.id,
  type: row.type,
  amount: row.amount,
  note: row.note,
  labelId: row.label_id,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});
