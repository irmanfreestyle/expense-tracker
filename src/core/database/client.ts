import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { DatabaseError } from '@/core/errors/AppError';

import { runMigrations } from './migrations/runMigrations';

const DATABASE_NAME = 'expense-tracker.db';

/** Lazily opens the database. Repositories depend on this abstraction, not on a connection. */
export type DatabaseGetter = () => Promise<SQLiteDatabase>;

let databasePromise: Promise<SQLiteDatabase> | null = null;

const openAndMigrate = async (): Promise<SQLiteDatabase> => {
  const db = await openDatabaseAsync(DATABASE_NAME);
  // Connection settings must be applied outside the migration transaction.
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  await runMigrations(db);
  return db;
};

export const getDatabase: DatabaseGetter = () => {
  if (!databasePromise) {
    databasePromise = openAndMigrate().catch((error: unknown) => {
      databasePromise = null; // allow a retry
      throw new DatabaseError('Could not open the database', error);
    });
  }
  return databasePromise;
};
