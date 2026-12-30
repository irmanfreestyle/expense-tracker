import type { SQLiteDatabase } from 'expo-sqlite';

import { migrations } from './index';

const readSchemaVersion = async (db: SQLiteDatabase): Promise<number> => {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  if (!row) throw new Error('Could not read the database schema version');
  return row.user_version;
};

export const runMigrations = async (db: SQLiteDatabase): Promise<void> => {
  const currentVersion = await readSchemaVersion(db);
  const latestVersion = migrations.at(-1)?.version ?? 0;

  if (currentVersion > latestVersion) {
    throw new Error('Database schema is newer than this app supports');
  }

  const pending = migrations.filter((migration) => migration.version > currentVersion);
  if (pending.length === 0) return;

  // Schema changes and the version bump commit or roll back together.
  await db.withTransactionAsync(async () => {
    for (const migration of pending) {
      await migration.up(db);
    }
    await db.execAsync(`PRAGMA user_version = ${latestVersion}`);
  });
};
