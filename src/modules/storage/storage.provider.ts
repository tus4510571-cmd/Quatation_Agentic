import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { SafeUser, StoredFileEntity } from '@shared-types/index';
import { serverEnv } from '../config/env.ts';
import { getReadyPg, loadDb, pgQuery, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog } from '../audit/audit.service.ts';

export interface ValidatedUpload {
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif';
  extension: string;
}

export interface StorageSaveResult {
  provider: 'PRIVATE_LOCAL' | 'GOOGLE_DRIVE_PRIVATE';
  storageKey: string;
  sha256: string;
  size: number;
}

export interface StorageProvider {
  readonly providerName: 'PRIVATE_LOCAL' | 'GOOGLE_DRIVE_PRIVATE';
  saveFile(buffer: Buffer, extension: string): Promise<StorageSaveResult>;
  readFile(storageKey: string): Promise<Buffer>;
  deleteFile(storageKey: string): Promise<void>;
}

export function detectSafeImageMime(buffer: Buffer): ValidatedUpload | null {
  if (buffer.length < 12) return null;
  if (
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47 &&
    buffer[4] === 0x0d && buffer[5] === 0x0a && buffer[6] === 0x1a && buffer[7] === 0x0a
  ) {
    return { mimeType: 'image/png', extension: '.png' };
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mimeType: 'image/jpeg', extension: '.jpg' };
  }
  if (
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { mimeType: 'image/webp', extension: '.webp' };
  }
  const gifHeader = buffer.subarray(0, 6).toString('ascii');
  if (gifHeader === 'GIF87a' || gifHeader === 'GIF89a') {
    return { mimeType: 'image/gif', extension: '.gif' };
  }
  return null;
}

class PrivateLocalStorageProvider implements StorageProvider {
  readonly providerName = 'PRIVATE_LOCAL' as const;

  private resolveSafePath(storageKey: string): string {
    if (!/^[a-zA-Z0-9._-]+$/.test(storageKey)) {
      throw new Error('Invalid storage key');
    }
    const baseDir = path.resolve(serverEnv.privateStorageDir);
    const resolved = path.resolve(baseDir, storageKey);
    if (!resolved.startsWith(baseDir + path.sep)) {
      throw new Error('Path traversal rejected');
    }
    return resolved;
  }

  async saveFile(buffer: Buffer, extension: string): Promise<StorageSaveResult> {
    if (!fs.existsSync(serverEnv.privateStorageDir)) {
      fs.mkdirSync(serverEnv.privateStorageDir, { recursive: true });
    }
    const safeExt = /^\.[a-z0-9]{1,8}$/i.test(extension) ? extension.toLowerCase() : '.bin';
    const storageKey = `${crypto.randomUUID()}${safeExt}`;
    const fullPath = this.resolveSafePath(storageKey);
    fs.writeFileSync(fullPath, buffer);
    return {
      provider: this.providerName,
      storageKey,
      sha256: crypto.createHash('sha256').update(buffer).digest('hex'),
      size: buffer.length,
    };
  }

  async readFile(storageKey: string): Promise<Buffer> {
    const fullPath = this.resolveSafePath(storageKey);
    if (!fs.existsSync(fullPath)) throw new Error('File not found');
    return fs.readFileSync(fullPath);
  }

  async deleteFile(storageKey: string): Promise<void> {
    const fullPath = this.resolveSafePath(storageKey);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  }
}

/** Keeps images in PostgreSQL when it is configured, so they survive redeploys and every host sees them. */
class PrivateStorageProvider extends PrivateLocalStorageProvider {
  async saveFile(buffer: Buffer, extension: string): Promise<StorageSaveResult> {
    const pg = await getReadyPg();
    if (!pg) return super.saveFile(buffer, extension);
    const storageKey = `${crypto.randomUUID()}${extension}`;
    await pgQuery(pg, 'INSERT INTO autoquote_files (storage_key, data) VALUES ($1, $2)', [
      storageKey,
      buffer,
    ]);
    return {
      provider: this.providerName,
      storageKey,
      sha256: crypto.createHash('sha256').update(buffer).digest('hex'),
      size: buffer.length,
    };
  }

  async readFile(storageKey: string): Promise<Buffer> {
    const pg = await getReadyPg();
    if (pg) {
      const rows = await pgQuery<{ data: Buffer }>(
        pg,
        'SELECT data FROM autoquote_files WHERE storage_key = $1',
        [storageKey],
      );
      if (rows[0]) return rows[0].data;
    }
    // Images uploaded before they were kept in PostgreSQL are still on the local disk.
    return super.readFile(storageKey);
  }

  async deleteFile(storageKey: string): Promise<void> {
    const pg = await getReadyPg();
    if (pg) await pgQuery(pg, 'DELETE FROM autoquote_files WHERE storage_key = $1', [storageKey]);
    await super.deleteFile(storageKey);
  }
}

export const storageProvider: StorageProvider = new PrivateStorageProvider();

declare global {
  var _autoQuoteUploadTimestamps: Map<string, number[]> | undefined;
}

function checkUploadRateLimit(userId: string): boolean {
  if (!globalThis._autoQuoteUploadTimestamps) {
    globalThis._autoQuoteUploadTimestamps = new Map();
  }
  const now = Date.now();
  const recent = (globalThis._autoQuoteUploadTimestamps.get(userId) ?? []).filter(
    (t) => now - t < 60_000,
  );
  if (recent.length >= 25) return false;
  recent.push(now);
  globalThis._autoQuoteUploadTimestamps.set(userId, recent);
  return true;
}

export async function uploadPrivateImage(
  actor: SafeUser,
  input: {
    fileName: string;
    dataBase64: string;
    linkedType: 'PRODUCT' | 'QUOTATION_ITEM' | 'COMPANY_LOGO';
    linkedId: string;
  },
) {
  if (!checkUploadRateLimit(actor.id)) {
    throw { status: 429, message: 'อัปโหลดถี่เกินกำหนด กรุณารอสักครู่แล้วลองใหม่อีกครั้ง' };
  }
  const rawBase64 = input.dataBase64.replace(/^data:[^;]+;base64,/, '');
  const buffer = Buffer.from(rawBase64, 'base64');
  if (buffer.length === 0) {
    throw { status: 400, message: 'ไฟล์ว่างเปล่า' };
  }
  if (buffer.length > serverEnv.maxUploadBytes) {
    throw {
      status: 413,
      message: `ขนาดไฟล์เกินกำหนด (สูงสุด ${Math.round(serverEnv.maxUploadBytes / (1024 * 1024))} MB)`,
    };
  }
  const detected = detectSafeImageMime(buffer);
  if (!detected) {
    throw {
      status: 415,
      message: 'รองรับเฉพาะไฟล์รูปภาพ PNG, JPEG, WEBP หรือ GIF ที่ถูกต้องเท่านั้น',
    };
  }

  const saved = await storageProvider.saveFile(buffer, detected.extension);
  const safeOriginalName =
    input.fileName.replace(/[^\w.\-ก-๙\s]/g, '').slice(0, 120) || `image${detected.extension}`;

  const entity = await withDbTransaction((db) => {
    const fileRecord: StoredFileEntity = {
      id: crypto.randomUUID(),
      provider:
        db.settings.googleDrive.mode === 'GOOGLE_DRIVE_PRIVATE'
          ? 'GOOGLE_DRIVE_PRIVATE'
          : saved.provider,
      storageKey: saved.storageKey,
      originalName: safeOriginalName,
      mimeType: detected.mimeType,
      size: saved.size,
      sha256: saved.sha256,
      linkedType: input.linkedType,
      linkedId: input.linkedId,
      uploadedBy: actor.id,
      createdAt: new Date().toISOString(),
    };
    db.files.unshift(fileRecord);
    appendAuditLog(db, {
      actor,
      action: 'PRIVATE_IMAGE_UPLOADED',
      entityType: 'STORED_FILE',
      entityId: fileRecord.id,
      entityLabel: fileRecord.originalName,
      statusAfter: `${fileRecord.mimeType} (${fileRecord.size} bytes)`,
    });
    return fileRecord;
  });

  return {
    id: entity.id,
    originalName: entity.originalName,
    mimeType: entity.mimeType,
    size: entity.size,
    sha256: entity.sha256,
    proxyUrl: `/api/images/${entity.id}`,
    createdAt: entity.createdAt,
  };
}

export async function readPrivateImageById(imageId: string) {
  const db = loadDb();
  const fileRecord = db.files.find((f) => f.id === imageId);
  if (!fileRecord) throw { status: 404, message: 'ไม่พบไฟล์รูปภาพที่ระบุ' };
  const data = await storageProvider.readFile(fileRecord.storageKey);
  return { fileRecord, data };
}
