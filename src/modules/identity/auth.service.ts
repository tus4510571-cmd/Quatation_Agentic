import crypto from 'node:crypto';
import type { SafeUser, UserEntity, UserRole } from '@shared-types/index';
import { serverEnv } from '../config/env.ts';
import { ensurePgHydrated, loadDb, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog } from '../audit/audit.service.ts';
import { getBearerTokenFromHeaders } from '../shared/http.ts';

interface SessionRecord {
  userId: string;
  tokenHash: string;
  expiresAt: number;
}

// Keep sessions on globalThis so Next.js dev route reloads never drop active logins
declare global {
  var _autoQuoteSessions: Map<string, SessionRecord> | undefined;
}

const getSessions = (): Map<string, SessionRecord> => {
  if (!globalThis._autoQuoteSessions) {
    globalThis._autoQuoteSessions = new Map<string, SessionRecord>();
  }
  return globalThis._autoQuoteSessions;
};

const hashToken = (token: string): string =>
  crypto.createHash('sha256').update(token).digest('hex');

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  try {
    const expected = Buffer.from(keyHex, 'hex');
    const actual = crypto.scryptSync(password, salt, expected.length);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function sanitizeUser(user: UserEntity): SafeUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    title: user.title,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function createSession(userId: string): { token: string; expiresAt: string } {
  const token = crypto.randomBytes(32).toString('base64url');
  const tokenHash = hashToken(token);
  const expiresAt = Date.now() + serverEnv.sessionTtlMs;
  getSessions().set(tokenHash, { userId, tokenHash, expiresAt });
  return { token, expiresAt: new Date(expiresAt).toISOString() };
}

export function revokeSession(token: string): void {
  getSessions().delete(hashToken(token));
}

export function revokeUserSessions(userId: string): void {
  const sessions = getSessions();
  for (const [key, sess] of sessions.entries()) {
    if (sess.userId === userId) sessions.delete(key);
  }
}

export function authenticateToken(rawToken: string | null): SafeUser | null {
  if (!rawToken) return null;
  const sessions = getSessions();
  const tokenHash = hashToken(rawToken);
  const session = sessions.get(tokenHash);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(tokenHash);
    return null;
  }
  const db = loadDb();
  const user = db.users.find((u) => u.id === session.userId && u.isActive);
  if (!user) {
    sessions.delete(tokenHash);
    return null;
  }
  return sanitizeUser(user);
}

export function requireAuthUser(headers: Headers): SafeUser {
  const user = authenticateToken(getBearerTokenFromHeaders(headers));
  if (!user) {
    throw { status: 401, message: 'กรุณาเข้าสู่ระบบก่อนใช้งาน (Unauthorized)' };
  }
  return user;
}

export function requireRoleUser(headers: Headers, ...allowedRoles: UserRole[]): SafeUser {
  const user = requireAuthUser(headers);
  if (!allowedRoles.includes(user.role)) {
    throw { status: 403, message: 'คุณไม่มีสิทธิ์ดำเนินการนี้ (Forbidden)' };
  }
  return user;
}

export async function getAuthStatus() {
  await ensurePgHydrated();
  const db = loadDb();
  return {
    needsSetup: db.users.length === 0,
    companyNameTh: db.settings.seller.companyNameTh,
    companyNameEn: db.settings.seller.companyNameEn,
  };
}

export async function setupFirstOwner(data: {
  name: string;
  email: string;
  title: string;
  password: string;
}) {
  return withDbTransaction((db) => {
    if (db.users.length > 0) {
      throw { status: 409, message: 'ระบบตั้งค่าบัญชีผู้ดูแลหลักเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ' };
    }
    const now = new Date().toISOString();
    const user: UserEntity = {
      id: crypto.randomUUID(),
      email: data.email.toLowerCase(),
      name: data.name,
      role: 'OWNER',
      title: data.title,
      passwordHash: hashPassword(data.password),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(user);

    appendAuditLog(db, {
      actor: { id: user.id, name: user.name, role: user.role },
      action: 'OWNER_ACCOUNT_CLAIMED',
      entityType: 'USER',
      entityId: user.id,
      entityLabel: user.email,
      statusAfter: 'ACTIVE',
      reason: 'ลงทะเบียนผู้ดูแลหลักคนแรกของระบบ',
    });

    const session = createSession(user.id);
    return {
      user: sanitizeUser(user),
      token: session.token,
      expiresAt: session.expiresAt,
    };
  });
}

export async function loginWithPassword(emailInput: string, password: string) {
  await ensurePgHydrated();
  const db = loadDb();
  const email = emailInput.toLowerCase();
  const user = db.users.find((u) => u.email === email);
  if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
    throw { status: 401, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง หรือบัญชีถูกระงับการใช้งาน' };
  }
  const session = createSession(user.id);
  await withDbTransaction((mutableDb) => {
    appendAuditLog(mutableDb, {
      actor: { id: user.id, name: user.name, role: user.role },
      action: 'USER_LOGIN',
      entityType: 'SESSION',
      entityId: user.id,
      entityLabel: user.email,
      statusAfter: 'AUTHENTICATED',
    });
  });
  return {
    user: sanitizeUser(user),
    token: session.token,
    expiresAt: session.expiresAt,
  };
}

export async function logoutToken(token: string | null, actor: SafeUser) {
  if (token) revokeSession(token);
  await withDbTransaction((db) => {
    appendAuditLog(db, {
      actor,
      action: 'USER_LOGOUT',
      entityType: 'SESSION',
      entityId: actor.id,
      entityLabel: actor.email,
    });
  });
}

export function listUsers(): SafeUser[] {
  return loadDb().users.map(sanitizeUser);
}

export async function createTeamUser(
  actor: SafeUser,
  data: { name: string; email: string; role: UserRole; title: string; password: string },
): Promise<SafeUser> {
  if (data.role === 'OWNER' && actor.role !== 'OWNER') {
    throw { status: 403, message: 'เฉพาะ OWNER เท่านั้นที่สามารถเพิ่มบัญชี OWNER ได้' };
  }
  return withDbTransaction((db) => {
    const email = data.email.toLowerCase();
    if (db.users.some((u) => u.email === email)) {
      throw { status: 409, message: 'อีเมลนี้มีอยู่ในระบบแล้ว' };
    }
    const now = new Date().toISOString();
    const user: UserEntity = {
      id: crypto.randomUUID(),
      email,
      name: data.name,
      role: data.role,
      title: data.title,
      passwordHash: hashPassword(data.password),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(user);
    appendAuditLog(db, {
      actor,
      action: 'USER_CREATED',
      entityType: 'USER',
      entityId: user.id,
      entityLabel: `${user.name} (${user.email})`,
      statusAfter: user.role,
    });
    return sanitizeUser(user);
  });
}

export async function updateTeamUser(
  actor: SafeUser,
  targetId: string,
  data: { name?: string; role?: UserRole; title?: string; isActive?: boolean; newPassword?: string },
): Promise<SafeUser> {
  return withDbTransaction((db) => {
    const target = db.users.find((u) => u.id === targetId);
    if (!target) throw { status: 404, message: 'ไม่พบผู้ใช้งานที่ระบุ' };
    if (target.role === 'OWNER' && actor.role !== 'OWNER') {
      throw { status: 403, message: 'เฉพาะ OWNER เท่านั้นที่แก้ไขสิทธิ์ OWNER ได้' };
    }
    if (data.role === 'OWNER' && actor.role !== 'OWNER') {
      throw { status: 403, message: 'เฉพาะ OWNER เท่านั้นที่แต่งตั้ง OWNER ได้' };
    }
    if (target.id === actor.id && data.isActive === false) {
      throw { status: 400, message: 'ไม่สามารถระงับบัญชีของตัวเองได้' };
    }

    const beforeRole = target.role;
    if (data.name !== undefined) target.name = data.name;
    if (data.role !== undefined) target.role = data.role;
    if (data.title !== undefined) target.title = data.title;
    if (data.isActive !== undefined) {
      target.isActive = data.isActive;
      if (!data.isActive) revokeUserSessions(target.id);
    }
    if (data.newPassword) {
      target.passwordHash = hashPassword(data.newPassword);
      revokeUserSessions(target.id);
    }
    target.updatedAt = new Date().toISOString();

    appendAuditLog(db, {
      actor,
      action: 'USER_UPDATED',
      entityType: 'USER',
      entityId: target.id,
      entityLabel: `${target.name} (${target.email})`,
      statusBefore: beforeRole,
      statusAfter: `${target.role}${target.isActive ? '' : ' (DISABLED)'}`,
    });
    return sanitizeUser(target);
  });
}
