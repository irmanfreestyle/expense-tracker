import { initialMigration } from './001_initial';
import type { Migration } from './types';

/** Ordered by version. Append new migrations; never edit shipped ones. */
export const migrations: readonly Migration[] = [initialMigration];
