import type { SQLiteDatabase } from 'expo-sqlite';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** All possible conversion lifecycle states. */
export type ConversionStatus = 'pending' | 'processing' | 'completed' | 'failed';

/** Mirrors the `conversions` table row 1-to-1. */
export interface Conversion {
  id: number;
  input_name: string;
  input_path: string;
  input_size: number;
  input_format: string;
  output_name: string | null;
  output_path: string | null;
  output_size: number | null;
  output_format: string;
  status: ConversionStatus;
  engine: string | null;
  duration_ms: number | null;
  /** Unix timestamp in milliseconds. */
  created_at: number;
  error_message: string | null;
}

/** Payload required to create a new conversion row. */
export interface NewConversionData {
  input_name: string;
  input_path: string;
  input_size: number;
  input_format: string;
  output_format: string;
  /** Defaults to 'pending' when omitted. */
  status?: ConversionStatus;
  engine?: string;
}

/** Optional fields that can be updated alongside `status`. */
export interface ConversionStatusExtras {
  output_name?: string;
  output_path?: string;
  output_size?: number;
  duration_ms?: number;
  error_message?: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Cast a raw DB row to a typed `Conversion` object. */
function rowToConversion(row: Record<string, unknown>): Conversion {
  return {
    id: row.id as number,
    input_name: row.input_name as string,
    input_path: row.input_path as string,
    input_size: row.input_size as number,
    input_format: row.input_format as string,
    output_name: (row.output_name as string | null) ?? null,
    output_path: (row.output_path as string | null) ?? null,
    output_size: (row.output_size as number | null) ?? null,
    output_format: row.output_format as string,
    status: row.status as ConversionStatus,
    engine: (row.engine as string | null) ?? null,
    duration_ms: (row.duration_ms as number | null) ?? null,
    created_at: row.created_at as number,
    error_message: (row.error_message as string | null) ?? null,
  };
}

// ---------------------------------------------------------------------------
// Conversion repository
// ---------------------------------------------------------------------------

/**
 * Insert a new conversion job into the database.
 *
 * @returns The auto-generated row id of the inserted record.
 */
export async function insertConversion(
  db: SQLiteDatabase,
  data: NewConversionData,
): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO conversions
       (input_name, input_path, input_size, input_format,
        output_format, status, engine, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.input_name,
      data.input_path,
      data.input_size,
      data.input_format,
      data.output_format,
      data.status ?? 'pending',
      data.engine ?? null,
      Date.now(),
    ],
  );

  return result.lastInsertRowId;
}

/**
 * Update the status of an existing conversion, along with any optional
 * output metadata (path, size, duration, error message).
 */
export async function updateConversionStatus(
  db: SQLiteDatabase,
  id: number,
  status: ConversionStatus,
  extras: ConversionStatusExtras = {},
): Promise<void> {
  const setClauses: string[] = ['status = ?'];
  const values: (string | number | null)[] = [status];

  if (extras.output_name !== undefined) {
    setClauses.push('output_name = ?');
    values.push(extras.output_name);
  }
  if (extras.output_path !== undefined) {
    setClauses.push('output_path = ?');
    values.push(extras.output_path);
  }
  if (extras.output_size !== undefined) {
    setClauses.push('output_size = ?');
    values.push(extras.output_size);
  }
  if (extras.duration_ms !== undefined) {
    setClauses.push('duration_ms = ?');
    values.push(extras.duration_ms);
  }
  if (extras.error_message !== undefined) {
    setClauses.push('error_message = ?');
    values.push(extras.error_message);
  }

  values.push(id);

  await db.runAsync(
    `UPDATE conversions SET ${setClauses.join(', ')} WHERE id = ?`,
    values,
  );
}

/**
 * Retrieve the most recent conversion records, newest first.
 *
 * @param limit Maximum number of records to return (default: 50).
 */
export async function getRecentConversions(
  db: SQLiteDatabase,
  limit = 50,
): Promise<Conversion[]> {
  const rows = await db.getAllAsync<Record<string, unknown>>(
    `SELECT * FROM conversions ORDER BY created_at DESC LIMIT ?`,
    [limit],
  );

  return rows.map(rowToConversion);
}

/**
 * Retrieve a single conversion by its primary key.
 *
 * @returns The conversion record, or `null` if not found.
 */
export async function getConversionById(
  db: SQLiteDatabase,
  id: number,
): Promise<Conversion | null> {
  const row = await db.getFirstAsync<Record<string, unknown>>(
    `SELECT * FROM conversions WHERE id = ?`,
    [id],
  );

  return row ? rowToConversion(row) : null;
}

/**
 * Permanently delete a conversion record by id.
 */
export async function deleteConversion(
  db: SQLiteDatabase,
  id: number,
): Promise<void> {
  await db.runAsync(`DELETE FROM conversions WHERE id = ?`, [id]);
}

/**
 * Wipe the entire conversion history table.
 */
export async function clearHistory(db: SQLiteDatabase): Promise<void> {
  await db.runAsync(`DELETE FROM conversions`);
}

// ---------------------------------------------------------------------------
// Settings repository
// ---------------------------------------------------------------------------

/**
 * Read a setting value by key.
 *
 * @returns The stored string value, or `null` if the key does not exist.
 */
export async function getSetting(
  db: SQLiteDatabase,
  key: string,
): Promise<string | null> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM settings WHERE key = ?`,
    [key],
  );

  return row?.value ?? null;
}

/**
 * Upsert a setting key-value pair.
 * Inserts the row if it does not exist, otherwise replaces the value.
 */
export async function setSetting(
  db: SQLiteDatabase,
  key: string,
  value: string,
): Promise<void> {
  await db.runAsync(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    [key, value],
  );
}
