import type { SQLiteDatabase } from 'expo-sqlite';

export interface Migration {
  /** Sequential schema version this migration produces. Never reuse or edit a shipped migration. */
  version: number;
  name: string;
  up: (db: SQLiteDatabase) => Promise<void>;
}
