import type { SQLiteDatabase } from 'expo-sqlite';

// ---------------------------------------------------------------------------
// Version – bump this whenever the schema changes and add migration logic.
// ---------------------------------------------------------------------------
export const DATABASE_VERSION = 1;

// ---------------------------------------------------------------------------
// CREATE TABLE statements
// ---------------------------------------------------------------------------
const CREATE_CONVERSIONS_TABLE = `
  CREATE TABLE IF NOT EXISTS conversions (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    input_name     TEXT    NOT NULL,
    input_path     TEXT    NOT NULL,
    input_size     INTEGER NOT NULL DEFAULT 0,
    input_format   TEXT    NOT NULL,
    output_name    TEXT,
    output_path    TEXT,
    output_size    INTEGER,
    output_format  TEXT    NOT NULL,
    status         TEXT    NOT NULL DEFAULT 'pending'
                   CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    engine         TEXT,
    duration_ms    INTEGER,
    created_at     INTEGER NOT NULL,
    error_message  TEXT
  );
`;

const CREATE_SETTINGS_TABLE = `
  CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
`;

// ---------------------------------------------------------------------------
// Index for fast recency queries
// ---------------------------------------------------------------------------
const CREATE_CONVERSIONS_CREATED_AT_INDEX = `
  CREATE INDEX IF NOT EXISTS idx_conversions_created_at
    ON conversions (created_at DESC);
`;

// ---------------------------------------------------------------------------
// Public initializer
// ---------------------------------------------------------------------------

/**
 * Creates all tables (idempotent – uses IF NOT EXISTS) and seeds the
 * `settings` table with sane defaults when the database is first opened.
 *
 * Call this once during app startup, right after opening the database.
 */
export async function initializeDatabase(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');

  await db.execAsync(CREATE_CONVERSIONS_TABLE);
  await db.execAsync(CREATE_SETTINGS_TABLE);
  await db.execAsync(CREATE_CONVERSIONS_CREATED_AT_INDEX);

  // Store / migrate the schema version
  await db.runAsync(
    `INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)`,
    ['db_version', String(DATABASE_VERSION)],
  );
}
