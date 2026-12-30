import type { DatabaseGetter } from '@/core/database/client';
import { ValidationError } from '@/core/errors/AppError';

import { toLabel, type LabelRow } from './label.mapper';
import type { LabelRepository } from './label.repository';

const isUniqueViolation = (error: unknown) => error instanceof Error && error.message.includes('UNIQUE constraint failed');

const rethrowDuplicate = (error: unknown): never => {
  if (isUniqueViolation(error)) throw new ValidationError('A label with this name already exists');
  throw error;
};

export const createSqliteLabelRepository = (getDatabase: DatabaseGetter): LabelRepository => ({
  async findAll() {
    const db = await getDatabase();
    const rows = await db.getAllAsync<LabelRow>('SELECT * FROM labels ORDER BY name COLLATE NOCASE ASC');
    return rows.map(toLabel);
  },

  async findById(id) {
    const db = await getDatabase();
    const row = await db.getFirstAsync<LabelRow>('SELECT * FROM labels WHERE id = ?', id);
    return row ? toLabel(row) : null;
  },

  async insert(label) {
    const db = await getDatabase();
    await db
      .runAsync(
        'INSERT INTO labels (id, name, color, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
        label.id,
        label.name,
        label.color,
        label.createdAt,
        label.updatedAt,
      )
      .catch(rethrowDuplicate);
  },

  async update(label) {
    const db = await getDatabase();
    await db
      .runAsync(
        'UPDATE labels SET name = ?, color = ?, updated_at = ? WHERE id = ?',
        label.name,
        label.color,
        label.updatedAt,
        label.id,
      )
      .catch(rethrowDuplicate);
  },

  async delete(id) {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM labels WHERE id = ?', id);
  },

  async countTransactions(id) {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) AS total FROM transactions WHERE label_id = ?',
      id,
    );
    return row?.total ?? 0;
  },
});
