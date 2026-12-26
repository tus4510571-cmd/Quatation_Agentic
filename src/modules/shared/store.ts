import fs from 'node:fs';
import path from 'node:path';
import type { DatabaseSchema } from '@shared-types/index';
import { serverEnv } from '../config/env.ts';
import { createInitialSeedData, DEFAULT_AI_PROVIDER } from './seed.ts';

const DB_FILE = path.join(serverEnv.dataDir, 'quotation-db.json');

declare global {
  var _autoQuoteDbCache: DatabaseSchema | undefined;
  var _autoQuoteWriteQueue: Promise<void> | undefined;
}

function ensureDirs(): void {
  if (!fs.existsSync(serverEnv.dataDir)) {
    fs.mkdirSync(serverEnv.dataDir, { recursive: true });
  }
  if (!fs.existsSync(serverEnv.privateStorageDir)) {
    fs.mkdirSync(serverEnv.privateStorageDir, { recursive: true });
  }
}

export function loadDb(): DatabaseSchema {
  if (globalThis._autoQuoteDbCache) return globalThis._autoQuoteDbCache;
  ensureDirs();
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as DatabaseSchema;
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.quotations)) {
        if (!parsed.settings.aiProvider) {
          parsed.settings.aiProvider = { ...DEFAULT_AI_PROVIDER };
        }
        globalThis._autoQuoteDbCache = parsed;
        return parsed;
      }
    } catch (err) {
      console.error('Failed to load DB snapshot, reinitializing:', err);
    }
  }
  const initial = createInitialSeedData();
  persistSync(initial);
  globalThis._autoQuoteDbCache = initial;
  return initial;
}

function persistSync(data: DatabaseSchema): void {
  ensureDirs();
  const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

/**
 * Serialized atomic mutation helper shared across Next.js Route Handlers and Fastify API.
 */
export async function withDbTransaction<T>(
  mutator: (db: DatabaseSchema) => T | Promise<T>,
): Promise<T> {
  const prev = globalThis._autoQuoteWriteQueue ?? Promise.resolve();
  let release!: () => void;
  globalThis._autoQuoteWriteQueue = new Promise<void>((resolve) => {
    release = resolve;
  });

  await prev;
  try {
    const db = loadDb();
    const result = await mutator(db);
    persistSync(db);
    return result;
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
