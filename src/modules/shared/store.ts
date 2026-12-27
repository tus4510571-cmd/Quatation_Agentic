import fs from 'node:fs';
import path from 'node:path';
import { Pool, type PoolClient } from 'pg';
import type { DatabaseSchema } from '@shared-types/index';
import { serverEnv } from '../config/env.ts';
import { createInitialSeedData, DEFAULT_AI_PROVIDER } from './seed.ts';

const DB_FILE = path.join(serverEnv.dataDir, 'quotation-db.json');

declare global {
  var _autoQuoteDbCache: DatabaseSchema | undefined;
  var _autoQuoteWriteQueue: Promise<void> | undefined;
  var _autoQuotePgPool: Pool | undefined;
  var _autoQuotePgReady: Promise<void> | undefined;
  var _autoQuotePgDisabled: boolean | undefined;
}

const STATE_ID = 'primary';

function createPool(rawUrl: string): Pool {
  let connectionString = rawUrl;
  let useSsl = !/railway\.internal|localhost|127\.0\.0\.1/.test(rawUrl);
  try {
    // An sslmode in the URL would override the ssl option below, and pg treats "require" as
    // "verify-full", which rejects the self-signed certificate of Railway's public proxy.
    const parsed = new URL(rawUrl);
    const mode = parsed.searchParams.get('sslmode');
    if (mode === 'disable') useSsl = false;
    if (mode && !mode.startsWith('verify')) {
      parsed.searchParams.delete('sslmode');
      connectionString = parsed.toString();
    }
  } catch {
    // Leave an unparseable value as it is; connecting reports the error.
  }
  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
    max: 5,
    connectionTimeoutMillis: 8000,
  });
  // Without a listener, a dropped idle connection would crash the whole process.
  pool.on('error', (err) => console.error('PostgreSQL idle connection error:', err));
  return pool;
}

function getPgPool(): Pool | null {
  if (globalThis._autoQuotePgDisabled) return null;
  const url = process.env.DATABASE_URL?.trim().replace(/^["']|["']$/g, '');
  if (!url) return null;
  globalThis._autoQuotePgPool ??= createPool(url);
  return globalThis._autoQuotePgPool;
}

function dbUnavailable(err: unknown) {
  console.error('PostgreSQL error:', err);
  const code = (err as { code?: unknown } | null)?.code;
  return {
    status: 503,
    message: `เชื่อมต่อฐานข้อมูลไม่ได้ กรุณาตรวจสอบค่า DATABASE_URL ของเซิร์ฟเวอร์${
      typeof code === 'string' ? ` (${code})` : ''
    }`,
  };
}

/** Creates the tables, and the first state row only when none exists. Never replaces a row. */
async function preparePg(pool: Pool): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Two hosts can start together, and concurrent CREATE TABLE IF NOT EXISTS can collide.
    await client.query('SELECT pg_advisory_xact_lock(727274)');
    await client.query(`
      CREATE TABLE IF NOT EXISTS autoquote_state (
        id TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )`);
    await client.query(`
      CREATE TABLE IF NOT EXISTS autoquote_sessions (
        token_hash TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        expires_at TIMESTAMPTZ NOT NULL
      )`);
    await client.query(`
      CREATE TABLE IF NOT EXISTS autoquote_files (
        storage_key TEXT PRIMARY KEY,
        data BYTEA NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )`);
    const existing = await client.query('SELECT 1 FROM autoquote_state WHERE id = $1', [STATE_ID]);
    if (existing.rowCount === 0) {
      await client.query(
        'INSERT INTO autoquote_state (id, data) VALUES ($1, $2::jsonb) ON CONFLICT (id) DO NOTHING',
        [STATE_ID, JSON.stringify(loadDb())],
      );
    }
    await client.query('COMMIT');
    client.release();
  } catch (err) {
    client.release(true);
    throw err;
  }
}

/** Returns the ready PostgreSQL pool, or null when this server stores data in the local file. */
export async function getReadyPg(): Promise<Pool | null> {
  const pool = getPgPool();
  if (!pool) return null;
  globalThis._autoQuotePgReady ??= preparePg(pool);
  try {
    await globalThis._autoQuotePgReady;
    return pool;
  } catch (err) {
    globalThis._autoQuotePgReady = undefined;
    // In production, continuing with the local file would split or lose the real data.
    if (serverEnv.isProd) throw dbUnavailable(err);
    console.warn('PostgreSQL is not reachable; using the local JSON file for development:', err);
    globalThis._autoQuotePgDisabled = true;
    return null;
  }
}

export async function pgQuery<T extends object>(
  pool: Pool | PoolClient,
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  try {
    return (await pool.query<T>(sql, params)).rows;
  } catch (err) {
    throw dbUnavailable(err);
  }
}

function normalize(data: DatabaseSchema): DatabaseSchema {
  if (!data.settings.aiProvider) data.settings.aiProvider = { ...DEFAULT_AI_PROVIDER };
  return data;
}

/** Loads the latest shared data. Every request calls this before it reads with loadDb(). */
export async function refreshDb(): Promise<void> {
  const pool = await getReadyPg();
  if (!pool) return;
  const rows = await pgQuery<{ data: DatabaseSchema }>(
    pool,
    'SELECT data FROM autoquote_state WHERE id = $1',
    [STATE_ID],
  );
  if (!rows[0]) throw dbUnavailable(new Error('autoquote_state row is missing'));
  globalThis._autoQuoteDbCache = normalize(rows[0].data);
}

export function loadDb(): DatabaseSchema {
  if (globalThis._autoQuoteDbCache) return globalThis._autoQuoteDbCache;
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as DatabaseSchema;
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.quotations)) {
        globalThis._autoQuoteDbCache = normalize(parsed);
        return parsed;
      }
    } catch (err) {
      console.error('Failed to load DB snapshot, reinitializing:', err);
    }
  }
  const initial = createInitialSeedData();
  globalThis._autoQuoteDbCache = initial;
  return initial;
}

function persistToFile(data: DatabaseSchema): void {
  try {
    fs.mkdirSync(serverEnv.dataDir, { recursive: true });
    const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tmpFile, DB_FILE);
  } catch (err) {
    console.error('Local file persist failed:', err);
    throw {
      status: 503,
      message: 'บันทึกข้อมูลไม่ได้ เซิร์ฟเวอร์นี้ต้องตั้งค่า DATABASE_URL (PostgreSQL) ก่อนใช้งาน',
    };
  }
}

type Mutator<T> = (db: DatabaseSchema) => T | Promise<T>;

/**
 * Locks the shared row, changes the latest version of it, and saves it in one transaction,
 * so servers on different hosts can never overwrite each other's changes.
 */
async function mutateInPg<T>(pool: Pool, mutator: Mutator<T>): Promise<T> {
  let client: PoolClient;
  try {
    client = await pool.connect();
  } catch (err) {
    throw dbUnavailable(err);
  }
  let finished = false;
  try {
    await pgQuery(client, 'BEGIN');
    await pgQuery(client, "SET LOCAL lock_timeout = '15s'");
    // Frees the lock if a serverless host freezes this process halfway.
    await pgQuery(client, "SET LOCAL idle_in_transaction_session_timeout = '30s'");
    const rows = await pgQuery<{ data: DatabaseSchema }>(
      client,
      'SELECT data FROM autoquote_state WHERE id = $1 FOR UPDATE',
      [STATE_ID],
    );
    if (!rows[0]) throw dbUnavailable(new Error('autoquote_state row is missing'));
    const db = normalize(rows[0].data);
    const result = await mutator(db);
    await pgQuery(
      client,
      'UPDATE autoquote_state SET data = $2::jsonb, updated_at = NOW() WHERE id = $1',
      [STATE_ID, JSON.stringify(db)],
    );
    await pgQuery(client, 'COMMIT');
    finished = true;
    globalThis._autoQuoteDbCache = db;
    return result;
  } catch (err) {
    finished = await client.query('ROLLBACK').then(() => true, () => false);
    throw err;
  } finally {
    client.release(!finished);
  }
}

async function mutateInFile<T>(mutator: Mutator<T>): Promise<T> {
  const db = loadDb();
  const before = structuredClone(db);
  try {
    const result = await mutator(db);
    persistToFile(db);
    return result;
  } catch (err) {
    // Never keep serving changes that were not saved.
    globalThis._autoQuoteDbCache = before;
    throw err;
  }
}

/**
 * Serialized atomic mutation helper shared across Next.js Route Handlers and Fastify API.
 */
export async function withDbTransaction<T>(mutator: Mutator<T>): Promise<T> {
  const prev = globalThis._autoQuoteWriteQueue ?? Promise.resolve();
  let release!: () => void;
  globalThis._autoQuoteWriteQueue = new Promise<void>((resolve) => {
    release = resolve;
  });

  await prev;
  try {
    const pool = await getReadyPg();
    return pool ? await mutateInPg(pool, mutator) : await mutateInFile(mutator);
  } finally {
    release();
  }
}

/**
 * Atomic QTYYYYMM#### sequence generator (Blueprint v1.0 Section 7.1).
 */
export function nextQuotationNumber(db: DatabaseSchema, issueDate: string): string {
  const prefix =
    (db.settings.commercial.numberPrefix || 'QT').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'QT';
  const periodMatch = /^(\d{4})-(\d{2})/.exec(issueDate);
  const now = new Date();
  const periodYYYYMM = periodMatch
    ? `${periodMatch[1]}${periodMatch[2]}`
    : `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}`;

  let seq = db.sequences.find((s) => s.periodYYYYMM === periodYYYYMM);
  if (!seq) {
    seq = { periodYYYYMM, lastNumber: 0 };
    db.sequences.push(seq);
  }
  seq.lastNumber += 1;
  return `${prefix}${periodYYYYMM}${String(seq.lastNumber).padStart(4, '0')}`;
}

export function nextCustomerCode(db: DatabaseSchema): string {
  const maxNum = db.customers.reduce((max, c) => {
    const m = /^CUS-(\d+)$/.exec(c.code);
    const val = m ? Number.parseInt(m[1], 10) : 0;
    return val > max ? val : max;
  }, 0);
  return `CUS-${String(maxNum + 1).padStart(4, '0')}`;
}
