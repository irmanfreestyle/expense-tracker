import { createId } from '@/core/utils/id';

import type { Migration } from './types';

const DEFAULT_LABELS: readonly { name: string; color: string }[] = [
  { name: 'Food', color: '#FF7043' },
  { name: 'Transport', color: '#42A5F5' },
  { name: 'Shopping', color: '#AB47BC' },
  { name: 'Bills', color: '#FFA726' },
  { name: 'Entertainment', color: '#EC407A' },
  { name: 'Health', color: '#26A69A' },
  { name: 'Salary', color: '#66BB6A' },
  { name: 'Bonus', color: '#9CCC65' },
];

export const initialMigration: Migration = {
  version: 1,
  name: 'initial',
  up: async (db) => {
    await db.execAsync(`
      CREATE TABLE labels (
        id          TEXT PRIMARY KEY NOT NULL,
        name        TEXT NOT NULL COLLATE NOCASE UNIQUE,
        color       TEXT NOT NULL CHECK (length(color) = 7),
        created_at  INTEGER NOT NULL,
        updated_at  INTEGER NOT NULL
      );

      CREATE TABLE transactions (
        id          TEXT PRIMARY KEY NOT NULL,
        type        TEXT NOT NULL CHECK (type IN ('expense', 'income')),
        amount      INTEGER NOT NULL CHECK (amount > 0),
        note        TEXT,
        label_id    TEXT REFERENCES labels(id) ON DELETE SET NULL,
        created_at  INTEGER NOT NULL,
        updated_at  INTEGER NOT NULL
      );

      CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);
      CREATE INDEX idx_transactions_type_created_at ON transactions(type, created_at);
      CREATE INDEX idx_transactions_label_id ON transactions(label_id);
    `);

    const now = Date.now();
    for (const label of DEFAULT_LABELS) {
      await db.runAsync(
        'INSERT INTO labels (id, name, color, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
        createId(),
        label.name,
        label.color,
        now,
        now,
      );
    }
  },
};
