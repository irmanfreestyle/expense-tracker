import type { Id, Timestamp } from '@/core/types/common';

export const TRANSACTION_TYPES = ['expense', 'income'] as const;

export type TransactionType = (typeof TRANSACTION_TYPES)[number];

export type TransactionFilter = 'all' | TransactionType;

export interface Transaction {
  id: Id;
  type: TransactionType;
  /** Whole Rupiah, always positive; `type` carries the direction. */
  amount: number;
  note: string | null;
  labelId: Id | null;
  /** Transaction date & time chosen by the user. */
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface MoneySummary {
  income: number;
  expense: number;
  balance: number;
}

export interface TransactionSection {
  key: string;
  title: string;
  data: Transaction[];
}
