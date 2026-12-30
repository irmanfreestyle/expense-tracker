import type { DatabaseGetter } from '@/core/database/client';

import { toTransaction, type TransactionRow } from './transaction.mapper';
import type { TransactionRepository } from './transaction.repository';

export const createSqliteTransactionRepository = (getDatabase: DatabaseGetter): TransactionRepository => ({
  async findByRange({ start, end }) {
    const db = await getDatabase();
    const rows = await db.getAllAsync<TransactionRow>(
      'SELECT * FROM transactions WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC',
      start,
      end,
    );
    return rows.map(toTransaction);
  },

  async findById(id) {
    const db = await getDatabase();
    const row = await db.getFirstAsync<TransactionRow>('SELECT * FROM transactions WHERE id = ?', id);
    return row ? toTransaction(row) : null;
  },

  async insert(transaction) {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO transactions (id, type, amount, note, label_id, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      transaction.id,
      transaction.type,
      transaction.amount,
      transaction.note,
      transaction.labelId,
      transaction.createdAt,
      transaction.updatedAt,
    );
  },

  async update(transaction) {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE transactions
       SET type = ?, amount = ?, note = ?, label_id = ?, created_at = ?, updated_at = ?
       WHERE id = ?`,
      transaction.type,
      transaction.amount,
      transaction.note,
      transaction.labelId,
      transaction.createdAt,
      transaction.updatedAt,
      transaction.id,
    );
  },

  async delete(id) {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM transactions WHERE id = ?', id);
  },
});
