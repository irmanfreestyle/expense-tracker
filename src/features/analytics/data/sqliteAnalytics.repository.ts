import type { DatabaseGetter } from '@/core/database/client';

import type { AnalyticsRepository } from './analytics.repository';
import type { MonthlyTotalRow } from '../domain/analytics.calculations';

interface LabelSumRow {
  label_id: string | null;
  name: string | null;
  color: string | null;
  total: number;
}

export const createSqliteAnalyticsRepository = (getDatabase: DatabaseGetter): AnalyticsRepository => ({
  async sumByLabel({ start, end }, type, unlabeled) {
    const db = await getDatabase();
    const rows = await db.getAllAsync<LabelSumRow>(
      `SELECT t.label_id AS label_id, l.name AS name, l.color AS color, SUM(t.amount) AS total
       FROM transactions t
       LEFT JOIN labels l ON l.id = t.label_id
       WHERE t.type = ? AND t.created_at >= ? AND t.created_at < ?
       GROUP BY t.label_id
       ORDER BY total DESC`,
      type,
      start,
      end,
    );
    return rows.map((row) => ({
      labelId: row.label_id,
      name: row.name ?? unlabeled.name,
      color: row.color ?? unlabeled.color,
      amount: row.total,
    }));
  },

  async monthlyTotals({ start, end }) {
    const db = await getDatabase();
    return db.getAllAsync<MonthlyTotalRow>(
      `SELECT strftime('%Y-%m', created_at / 1000, 'unixepoch', 'localtime') AS month,
              type,
              SUM(amount) AS total
       FROM transactions
       WHERE created_at >= ? AND created_at < ?
       GROUP BY month, type`,
      start,
      end,
    );
  },
});
