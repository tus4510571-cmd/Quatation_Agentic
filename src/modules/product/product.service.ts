import crypto from 'node:crypto';
import Decimal from 'decimal.js';
import type { ProductEntity, SafeUser } from '@shared-types/index';
import { loadDb, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog, diffFields } from '../audit/audit.service.ts';

export function listProducts(q = ''): ProductEntity[] {
  const db = loadDb();
  const term = q.trim().toLowerCase();
  if (!term) return db.products;
  return db.products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) ||
      p.sku.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term),
  );
}

export async function createProduct(
  actor: SafeUser,
  data: {
    sku: string;
    name: string;
    description: string;
    unit: string;
    unitPrice: string | number;
    category: string;
    imageId?: string | null;
    iconKey: string;
    isActive: boolean;
  },
): Promise<ProductEntity> {
  const normalizedPrice = new Decimal(data.unitPrice)
    .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
    .toFixed(2);
  return withDbTransaction((db) => {
    if (db.products.some((p) => p.sku.toLowerCase() === data.sku.toLowerCase())) {
      throw { status: 409, message: 'รหัสสินค้า (SKU) นี้มีอยู่ในระบบแล้ว' };
    }
    const now = new Date().toISOString();
    const entity: ProductEntity = {
      id: crypto.randomUUID(),
      sku: data.sku,
      name: data.name,
      description: data.description,
      unit: data.unit,
      unitPrice: normalizedPrice,
      category: data.category,
      imageId: data.imageId ?? null,
      iconKey: data.iconKey,
      isActive: data.isActive,
      createdAt: now,
      updatedAt: now,
    };
    db.products.unshift(entity);
    appendAuditLog(db, {
      actor,
      action: 'PRODUCT_CREATED',
      entityType: 'PRODUCT',
      entityId: entity.id,
      entityLabel: `${entity.sku} ${entity.name}`,
      statusAfter: `${entity.unitPrice} THB`,
    });
    return entity;
  });
}

export async function updateProduct(
  actor: SafeUser,
  id: string,
  data: {
    sku: string;
    name: string;
    description: string;
    unit: string;
    unitPrice: string | number;
    category: string;
    imageId?: string | null;
    iconKey: string;
    isActive: boolean;
  },
): Promise<ProductEntity> {
  const normalizedPrice = new Decimal(data.unitPrice)
    .toDecimalPlaces(2, Decimal.ROUND_HALF_UP)
    .toFixed(2);
  return withDbTransaction((db) => {
    const target = db.products.find((p) => p.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบสินค้าที่ระบุ' };
    if (db.products.some((p) => p.id !== id && p.sku.toLowerCase() === data.sku.toLowerCase())) {
      throw { status: 409, message: 'รหัสสินค้า (SKU) นี้ถูกใช้งานโดยรายการอื่นแล้ว' };
    }
    const before = { ...target };
    target.sku = data.sku;
    target.name = data.name;
    target.description = data.description;
    target.unit = data.unit;
    target.unitPrice = normalizedPrice;
    target.category = data.category;
    if (data.imageId !== undefined) target.imageId = data.imageId;
    target.iconKey = data.iconKey;
    target.isActive = data.isActive;
    target.updatedAt = new Date().toISOString();

    appendAuditLog(db, {
      actor,
      action: 'PRODUCT_UPDATED',
      entityType: 'PRODUCT',
      entityId: target.id,
      entityLabel: `${target.sku} ${target.name}`,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        target as unknown as Record<string, unknown>,
        ['sku', 'name', 'unit', 'unitPrice', 'category', 'isActive', 'imageId'],
      ),
    });
    return target;
  });
}

export async function deleteProduct(actor: SafeUser, id: string): Promise<string> {
  return withDbTransaction((db) => {
    const idx = db.products.findIndex((p) => p.id === id);
    if (idx === -1) throw { status: 404, message: 'ไม่พบสินค้าที่ระบุ' };
    const [removed] = db.products.splice(idx, 1);
    appendAuditLog(db, {
      actor,
      action: 'PRODUCT_DELETED',
      entityType: 'PRODUCT',
      entityId: removed.id,
      entityLabel: `${removed.sku} ${removed.name}`,
    });
    return removed.id;
  });
}
