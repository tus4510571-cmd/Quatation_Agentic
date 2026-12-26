import crypto from 'node:crypto';
import type { CustomerEntity, SafeUser } from '@shared-types/index';
import { loadDb, nextCustomerCode, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog, diffFields } from '../audit/audit.service.ts';

export function listCustomers(q = ''): CustomerEntity[] {
  const db = loadDb();
  const term = q.trim().toLowerCase();
  if (!term) return db.customers;
  return db.customers.filter(
    (c) =>
      c.name.toLowerCase().includes(term) ||
      c.code.toLowerCase().includes(term) ||
      c.contactName.toLowerCase().includes(term) ||
      c.taxId.toLowerCase().includes(term),
  );
}

export async function createCustomer(
  actor: SafeUser,
  data: Omit<CustomerEntity, 'id' | 'code' | 'createdAt' | 'updatedAt'>,
): Promise<CustomerEntity> {
  return withDbTransaction((db) => {
    const now = new Date().toISOString();
    const entity: CustomerEntity = {
      id: crypto.randomUUID(),
      code: nextCustomerCode(db),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    db.customers.unshift(entity);
    appendAuditLog(db, {
      actor,
      action: 'CUSTOMER_CREATED',
      entityType: 'CUSTOMER',
      entityId: entity.id,
      entityLabel: `${entity.code} ${entity.name}`,
    });
    return entity;
  });
}

export async function updateCustomer(
  actor: SafeUser,
  id: string,
  data: Omit<CustomerEntity, 'id' | 'code' | 'createdAt' | 'updatedAt'>,
): Promise<CustomerEntity> {
  return withDbTransaction((db) => {
    const target = db.customers.find((c) => c.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบข้อมูลลูกค้า' };
    const before = { ...target };
    Object.assign(target, data, { updatedAt: new Date().toISOString() });
    appendAuditLog(db, {
      actor,
      action: 'CUSTOMER_UPDATED',
      entityType: 'CUSTOMER',
      entityId: target.id,
      entityLabel: `${target.code} ${target.name}`,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        target as unknown as Record<string, unknown>,
        ['name', 'contactName', 'email', 'phone', 'address', 'taxId', 'branch'],
      ),
    });
    return target;
  });
}

export async function deleteCustomer(actor: SafeUser, id: string): Promise<string> {
  return withDbTransaction((db) => {
    if (db.quotations.some((q) => q.customerId === id)) {
      throw { status: 409, message: 'ไม่สามารถลบลูกค้าที่มีประวัติใบเสนอราคาแล้วได้' };
    }
    const idx = db.customers.findIndex((c) => c.id === id);
    if (idx === -1) throw { status: 404, message: 'ไม่พบข้อมูลลูกค้า' };
    const [removed] = db.customers.splice(idx, 1);
    appendAuditLog(db, {
      actor,
      action: 'CUSTOMER_DELETED',
      entityType: 'CUSTOMER',
      entityId: removed.id,
      entityLabel: `${removed.code} ${removed.name}`,
    });
    return removed.id;
  });
}
