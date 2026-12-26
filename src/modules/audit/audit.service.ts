import crypto from 'node:crypto';
import type { AuditLogEntity, DatabaseSchema, SafeUser } from '@shared-types/index';
import { loadDb } from '../shared/store.ts';

export function appendAuditLog(
  db: DatabaseSchema,
  params: {
    actor: Pick<SafeUser, 'id' | 'name' | 'role'>;
    action: string;
    entityType: string;
    entityId: string;
    entityLabel: string;
    statusBefore?: string | null;
    statusAfter?: string | null;
    reason?: string | null;
    changes?: Record<string, { before: unknown; after: unknown }> | null;
  },
): AuditLogEntity {
  const entry: AuditLogEntity = {
    id: crypto.randomUUID(),
    actorId: params.actor.id,
    actorName: params.actor.name,
    actorRole: params.actor.role,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId,
    entityLabel: params.entityLabel,
    statusBefore: params.statusBefore ?? null,
    statusAfter: params.statusAfter ?? null,
    reason: params.reason ?? null,
    changes: params.changes ?? null,
    createdAt: new Date().toISOString(),
  };
  db.auditLogs.unshift(entry);
  if (db.auditLogs.length > 1000) {
    db.auditLogs.length = 1000;
  }
  return entry;
}

export function diffFields<T extends Record<string, unknown>>(
  before: T,
  after: T,
  keys: (keyof T)[],
): Record<string, { before: unknown; after: unknown }> | null {
  const changes: Record<string, { before: unknown; after: unknown }> = {};
  for (const key of keys) {
    if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
      changes[String(key)] = { before: before[key], after: after[key] };
    }
  }
  return Object.keys(changes).length > 0 ? changes : null;
}

export function listAuditLogs(params: { limit?: number; entityId?: string }) {
  const db = loadDb();
  const limit = Math.min(Math.max(params.limit ?? 100, 1), 300);
  const logs = params.entityId
    ? db.auditLogs.filter((l) => l.entityId === params.entityId)
    : db.auditLogs;
  return logs.slice(0, limit);
}
