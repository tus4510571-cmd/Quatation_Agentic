import crypto from 'node:crypto';
import type {
  CurrencyCode,
  DatabaseSchema,
  QuotationEntity,
  QuotationRevisionEntity,
  QuotationSnapshot,
  SafeUser,
  TaxMode,
} from '@shared-types/index';
import { loadDb, nextQuotationNumber, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog, diffFields } from '../audit/audit.service.ts';
import { calculateQuotationTotals, numberToThaiBahtText, type PricedItemInput } from './pricing.ts';

const sha256Json = (obj: unknown): string =>
  crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex');

export function enrichQuotation(db: DatabaseSchema, q: QuotationEntity) {
  const customer = db.customers.find((c) => c.id === q.customerId) ?? null;
  const revisions = db.revisions
    .filter((r) => r.quotationId === q.id || (q.parentQuotationId && r.quotationId === q.parentQuotationId))
    .sort((a, b) => b.revisionNo - a.revisionNo);
  const documents = db.documents
    .filter((d) => d.quotationId === q.id)
    .sort((a, b) => b.generatedAt.localeCompare(a.generatedAt));
  return {
    ...q,
    customer,
    grandTotalThaiText: q.currency === 'THB' ? numberToThaiBahtText(q.grandTotal) : '',
    revisions,
    documents,
  };
}

export function listQuotations(params: { status?: string; q?: string }) {
  const db = loadDb();
  const status = (params.status ?? '').trim();
  const q = (params.q ?? '').trim().toLowerCase();

  return db.quotations
    .filter((row) => {
      if (status && status !== 'ALL' && row.status !== status) return false;
      if (q) {
        const cust = db.customers.find((c) => c.id === row.customerId);
        return (
          row.number.toLowerCase().includes(q) ||
          (cust?.name.toLowerCase().includes(q) ?? false) ||
          row.referencePo.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .map((row) => ({
      ...row,
      customerName: db.customers.find((c) => c.id === row.customerId)?.name ?? '-',
      customerCode: db.customers.find((c) => c.id === row.customerId)?.code ?? '-',
      itemCount: row.items.length,
    }));
}

export function getQuotationById(id: string) {
  const db = loadDb();
  const row = db.quotations.find((x) => x.id === id);
  if (!row) throw { status: 404, message: 'ไม่พบใบเสนอราคาที่ระบุ' };
  return enrichQuotation(db, row);
}

export interface QuotationWriteInput {
  customerId: string;
  currency: CurrencyCode;
  taxMode: TaxMode;
  taxRate: string | number;
  billDiscountPercent?: string | number;
  billDiscountAmount?: string | number;
  issueDate: string;
  validUntil: string;
  paymentTerms: string;
  deliveryTerms: string;
  remarks: string;
  referencePo: string;
  items: PricedItemInput[];
}

export async function createQuotation(actor: SafeUser, input: QuotationWriteInput) {
  return withDbTransaction((db) => {
    const customer = db.customers.find((c) => c.id === input.customerId);
    if (!customer) throw { status: 400, message: 'ไม่พบข้อมูลลูกค้าที่เลือก' };

    const priced = calculateQuotationTotals({
      items: input.items,
      taxMode: input.taxMode,
      taxRate: input.taxRate,
      billDiscountPercent: input.billDiscountPercent,
      billDiscountAmount: input.billDiscountAmount,
      currency: input.currency,
      roundingPrecision: db.settings.commercial.roundingPrecision,
      generateId: () => crypto.randomUUID(),
    });

    const number = nextQuotationNumber(db, input.issueDate);
    const now = new Date().toISOString();

    const entity: QuotationEntity = {
      id: crypto.randomUUID(),
      number,
      revisionNo: 1,
      parentQuotationId: null,
      customerId: customer.id,
      status: 'DRAFT',
      currency: input.currency,
      taxMode: input.taxMode,
      taxRate: String(input.taxRate),
      billDiscountPercent: priced.billDiscountPercent,
      billDiscountAmount: priced.billDiscountAmount,
      subtotal: priced.subtotal,
      itemDiscountTotal: priced.itemDiscountTotal,
      totalBeforeTax: priced.totalBeforeTax,
      taxAmount: priced.taxAmount,
      grandTotal: priced.grandTotal,
      issueDate: input.issueDate,
      validUntil: input.validUntil,
      paymentTerms: input.paymentTerms || db.settings.commercial.defaultPaymentTerms,
      deliveryTerms: input.deliveryTerms || db.settings.commercial.defaultDeliveryTerms,
      remarks: input.remarks || db.settings.commercial.defaultRemarks,
      referencePo: input.referencePo,
      items: priced.items,
      latestRevisionId: null,
      latestDocumentId: null,
      acceptedAt: null,
      acceptanceEvidence: null,
      failureReason: null,
      createdById: actor.id,
      createdByName: actor.name,
      submittedAt: null,
      approvedById: null,
      approvedByName: null,
      approvedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    db.quotations.unshift(entity);
    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_CREATED',
      entityType: 'QUOTATION',
      entityId: entity.id,
      entityLabel: `${entity.number} (Rev.${entity.revisionNo})`,
      statusAfter: entity.status,
      reason: `สร้างใบเสนอราคาสำหรับ ${customer.name} ยอดรวม ${entity.grandTotal} ${entity.currency}`,
    });
    return enrichQuotation(db, entity);
  });
}

export async function updateQuotation(actor: SafeUser, id: string, input: QuotationWriteInput) {
  return withDbTransaction((db) => {
    const target = db.quotations.find((x) => x.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคาที่ระบุ' };
    if (target.status !== 'DRAFT' && target.status !== 'PENDING_REVIEW') {
      throw {
        status: 409,
        message: `เอกสารอยู่ในสถานะ ${target.status} ถูกล็อกห้ามแก้ไขทับ กรุณาสร้าง Revision ใหม่แทน`,
      };
    }
    const customer = db.customers.find((c) => c.id === input.customerId);
    if (!customer) throw { status: 400, message: 'ไม่พบข้อมูลลูกค้าที่เลือก' };

    const priced = calculateQuotationTotals({
      items: input.items,
      taxMode: input.taxMode,
      taxRate: input.taxRate,
      billDiscountPercent: input.billDiscountPercent,
      billDiscountAmount: input.billDiscountAmount,
      currency: input.currency,
      roundingPrecision: db.settings.commercial.roundingPrecision,
      generateId: () => crypto.randomUUID(),
    });

    const before = {
      customerId: target.customerId,
      currency: target.currency,
      taxMode: target.taxMode,
      taxRate: target.taxRate,
      grandTotal: target.grandTotal,
      itemCount: target.items.length,
    };

    target.customerId = customer.id;
    target.currency = input.currency;
    target.taxMode = input.taxMode;
    target.taxRate = String(input.taxRate);
    target.billDiscountPercent = priced.billDiscountPercent;
    target.billDiscountAmount = priced.billDiscountAmount;
    target.subtotal = priced.subtotal;
    target.itemDiscountTotal = priced.itemDiscountTotal;
    target.totalBeforeTax = priced.totalBeforeTax;
    target.taxAmount = priced.taxAmount;
    target.grandTotal = priced.grandTotal;
    target.issueDate = input.issueDate;
    target.validUntil = input.validUntil;
    target.paymentTerms = input.paymentTerms;
    target.deliveryTerms = input.deliveryTerms;
    target.remarks = input.remarks;
    target.referencePo = input.referencePo;
    target.items = priced.items;
    target.updatedAt = new Date().toISOString();

    const after = {
      customerId: target.customerId,
      currency: target.currency,
      taxMode: target.taxMode,
      taxRate: target.taxRate,
      grandTotal: target.grandTotal,
      itemCount: target.items.length,
    };

    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_UPDATED',
      entityType: 'QUOTATION',
      entityId: target.id,
      entityLabel: `${target.number} (Rev.${target.revisionNo})`,
      statusBefore: target.status,
      statusAfter: target.status,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        after as unknown as Record<string, unknown>,
        ['customerId', 'currency', 'taxMode', 'taxRate', 'grandTotal', 'itemCount'],
      ),
    });

    return enrichQuotation(db, target);
  });
}

export async function submitQuotation(actor: SafeUser, id: string) {
  return withDbTransaction((db) => {
    const target = db.quotations.find((x) => x.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
    if (target.status !== 'DRAFT') {
      throw { status: 409, message: `ไม่สามารถส่งตรวจสอบได้จากสถานะ ${target.status}` };
    }
    if (target.items.length === 0) {
      throw { status: 400, message: 'ต้องมีรายการสินค้าอย่างน้อย 1 รายการก่อนส่งตรวจสอบ' };
    }
    target.status = 'PENDING_REVIEW';
    target.submittedAt = new Date().toISOString();
    target.updatedAt = target.submittedAt;
    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_SUBMITTED_FOR_REVIEW',
      entityType: 'QUOTATION',
      entityId: target.id,
      entityLabel: `${target.number} (Rev.${target.revisionNo})`,
      statusBefore: 'DRAFT',
      statusAfter: 'PENDING_REVIEW',
      reason: 'ส่งให้ Admin/Owner ตรวจสอบรายละเอียดก่อนอนุมัติ',
    });
    return enrichQuotation(db, target);
  });
}

export async function returnQuotationToDraft(actor: SafeUser, id: string, reason?: string) {
  return withDbTransaction((db) => {
    const target = db.quotations.find((x) => x.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
    if (target.status !== 'PENDING_REVIEW') {
      throw { status: 409, message: `ไม่สามารถส่งกลับเป็น Draft ได้จากสถานะ ${target.status}` };
    }
    target.status = 'DRAFT';
    target.updatedAt = new Date().toISOString();
    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_RETURNED_TO_DRAFT',
      entityType: 'QUOTATION',
      entityId: target.id,
      entityLabel: `${target.number} (Rev.${target.revisionNo})`,
      statusBefore: 'PENDING_REVIEW',
      statusAfter: 'DRAFT',
      reason: (reason ?? '').trim().slice(0, 300) || 'ส่งกลับเพื่อปรับปรุงรายละเอียด',
    });
    return enrichQuotation(db, target);
  });
}

export async function approveQuotationAndSnapshot(actor: SafeUser, id: string, reason?: string) {
  const note = (reason ?? '').trim().slice(0, 300) || 'ตรวจสอบรายการ จำนวน ราคา ส่วนลด และภาษีเรียบร้อยแล้ว';
  return withDbTransaction((db) => {
    const target = db.quotations.find((x) => x.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
    if (target.status !== 'PENDING_REVIEW') {
      throw {
        status: 409,
        message: `ต้องอยู่ในสถานะ PENDING_REVIEW ก่อนอนุมัติ (สถานะปัจจุบัน: ${target.status})`,
      };
    }
    const customer = db.customers.find((c) => c.id === target.customerId);
    if (!customer) throw { status: 400, message: 'ไม่พบข้อมูลลูกค้าสำหรับสร้าง Snapshot' };

    const priced = calculateQuotationTotals({
      items: target.items,
      taxMode: target.taxMode,
      taxRate: target.taxRate,
      billDiscountPercent: target.billDiscountPercent,
      billDiscountAmount: target.billDiscountAmount,
      currency: target.currency,
      roundingPrecision: db.settings.commercial.roundingPrecision,
      generateId: () => crypto.randomUUID(),
    });

    const now = new Date().toISOString();
    const snapshot: QuotationSnapshot = {
      quotationId: target.id,
      quotationNumber: target.number,
      revisionNo: target.revisionNo,
      issueDate: target.issueDate,
      validUntil: target.validUntil,
      currency: target.currency,
      taxMode: target.taxMode,
      taxRate: target.taxRate,
      seller: { ...db.settings.seller },
      customer: {
        id: customer.id,
        code: customer.code,
        name: customer.name,
        contactName: customer.contactName,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        taxId: customer.taxId,
        branch: customer.branch,
      },
      items: priced.items,
      subtotal: priced.subtotal,
      itemDiscountTotal: priced.itemDiscountTotal,
      billDiscountPercent: priced.billDiscountPercent,
      billDiscountAmount: priced.billDiscountAmount,
      totalBeforeTax: priced.totalBeforeTax,
      taxAmount: priced.taxAmount,
      grandTotal: priced.grandTotal,
      grandTotalThaiText: priced.grandTotalThaiText,
      paymentTerms: target.paymentTerms,
      deliveryTerms: target.deliveryTerms,
      remarks: target.remarks,
      approvedById: actor.id,
      approvedByName: actor.name,
      approvedAt: now,
    };

    const checksum = sha256Json(snapshot);
    const revision: QuotationRevisionEntity = {
      id: crypto.randomUUID(),
      quotationId: target.id,
      revisionNo: target.revisionNo,
      status: 'APPROVED',
      snapshot,
      snapshotChecksum: checksum,
      approvedById: actor.id,
      approvedByName: actor.name,
      approvedAt: now,
      acceptedAt: null,
      acceptanceEvidence: null,
      reason: note,
    };
    db.revisions.unshift(revision);

    target.items = priced.items;
    target.subtotal = priced.subtotal;
    target.itemDiscountTotal = priced.itemDiscountTotal;
    target.billDiscountPercent = priced.billDiscountPercent;
    target.billDiscountAmount = priced.billDiscountAmount;
    target.totalBeforeTax = priced.totalBeforeTax;
    target.taxAmount = priced.taxAmount;
    target.grandTotal = priced.grandTotal;
    target.status = 'APPROVED';
    target.latestRevisionId = revision.id;
    target.approvedById = actor.id;
    target.approvedByName = actor.name;
    target.approvedAt = now;
    target.updatedAt = now;
    target.failureReason = null;

    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_APPROVED_SNAPSHOT',
      entityType: 'QUOTATION',
      entityId: target.id,
      entityLabel: `${target.number} (Rev.${target.revisionNo})`,
      statusBefore: 'PENDING_REVIEW',
      statusAfter: 'APPROVED',
      reason: `${note} [SHA-256: ${checksum.slice(0, 12)}...]`,
    });

    return { quotation: enrichQuotation(db, target), revision };
  });
}

export async function acceptQuotation(actor: SafeUser, id: string, evidence: string) {
  return withDbTransaction((db) => {
    const target = db.quotations.find((x) => x.id === id);
    if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
    if (target.status !== 'GENERATED') {
      throw { status: 409, message: 'ต้องสร้างเอกสาร PDF สำเร็จ (GENERATED) ก่อนบันทึกการยอมรับจากลูกค้า' };
    }
    const now = new Date().toISOString();
    target.status = 'ACCEPTED';
    target.acceptedAt = now;
    target.acceptanceEvidence = evidence;
    target.updatedAt = now;
    if (target.latestRevisionId) {
      const rev = db.revisions.find((r) => r.id === target.latestRevisionId);
      if (rev) {
        rev.status = 'ACCEPTED';
        rev.acceptedAt = now;
        rev.acceptanceEvidence = evidence;
      }
    }
    appendAuditLog(db, {
      actor,
      action: 'CUSTOMER_ACCEPTED_REVISION',
      entityType: 'QUOTATION',
      entityId: target.id,
      entityLabel: `${target.number} (Rev.${target.revisionNo})`,
      statusBefore: 'GENERATED',
      statusAfter: 'ACCEPTED',
      reason: `หลักฐานการตอบรับ: ${evidence}`,
    });
    return enrichQuotation(db, target);
  });
}

export async function reviseQuotation(actor: SafeUser, id: string) {
  return withDbTransaction((db) => {
    const original = db.quotations.find((x) => x.id === id);
    if (!original) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
    if (original.status === 'DRAFT' || original.status === 'PENDING_REVIEW') {
      throw { status: 409, message: 'เอกสารฉบับร่างหรือรอตรวจสอบสามารถแก้ไขได้โดยตรง ไม่ต้องสร้าง Revision ใหม่' };
    }
    if (original.status === 'SUPERSEDED') {
      throw { status: 409, message: 'เอกสารนี้ถูกแทนที่ด้วย Revision ใหม่แล้ว กรุณาเปิดดูฉบับล่าสุด' };
    }

    const now = new Date().toISOString();
    const beforeStatus = original.status;
    original.status = 'SUPERSEDED';
    original.updatedAt = now;
    if (original.latestRevisionId) {
      const oldRev = db.revisions.find((r) => r.id === original.latestRevisionId);
      if (oldRev && oldRev.status !== 'ACCEPTED') oldRev.status = 'SUPERSEDED';
    }

    const newRevNo = original.revisionNo + 1;
    const newQuotation: QuotationEntity = {
      ...original,
      id: crypto.randomUUID(),
      revisionNo: newRevNo,
      parentQuotationId: original.parentQuotationId ?? original.id,
      status: 'DRAFT',
      items: original.items.map((item) => ({ ...item, id: crypto.randomUUID() })),
      latestRevisionId: null,
      latestDocumentId: null,
      acceptedAt: null,
      acceptanceEvidence: null,
      failureReason: null,
      createdById: actor.id,
      createdByName: actor.name,
      submittedAt: null,
      approvedById: null,
      approvedByName: null,
      approvedAt: null,
      createdAt: now,
      updatedAt: now,
    };
    db.quotations.unshift(newQuotation);

    appendAuditLog(db, {
      actor,
      action: 'QUOTATION_REVISION_CREATED',
      entityType: 'QUOTATION',
      entityId: newQuotation.id,
      entityLabel: `${newQuotation.number} (Rev.${newRevNo})`,
      statusBefore: beforeStatus,
      statusAfter: 'DRAFT',
      reason: `สร้าง Revision ใหม่จาก Rev.${original.revisionNo} (ฉบับเดิมเปลี่ยนเป็น SUPERSEDED อ่านย้อนหลังได้)`,
    });
    return enrichQuotation(db, newQuotation);
  });
}

export function getDashboardSummary() {
  const db = loadDb();
  const activeQuotations = db.quotations.filter((q) => q.status !== 'SUPERSEDED');
  const countByStatus = {
    DRAFT: 0,
    PENDING_REVIEW: 0,
    APPROVED: 0,
    GENERATED: 0,
    ACCEPTED: 0,
    FAILED: 0,
    SUPERSEDED: db.quotations.filter((q) => q.status === 'SUPERSEDED').length,
  };
  let totalPipelineThb = 0;
  let approvedValueThb = 0;

  for (const q of activeQuotations) {
    if (q.status in countByStatus) {
      countByStatus[q.status as keyof typeof countByStatus] += 1;
    }
    const rate = Number.parseFloat(db.settings.commercial.exchangeRates[q.currency] || '1');
    const thbAmount = Number.parseFloat(q.grandTotal) * (Number.isFinite(rate) ? rate : 1);
    totalPipelineThb += thbAmount;
    if (q.status === 'ACCEPTED' || q.status === 'GENERATED' || q.status === 'APPROVED') {
      approvedValueThb += thbAmount;
    }
  }

  return {
    metrics: {
      totalQuotations: activeQuotations.length,
      pendingReviewCount: countByStatus.PENDING_REVIEW,
      generatedCount: countByStatus.GENERATED + countByStatus.ACCEPTED,
      customerCount: db.customers.length,
      productCount: db.products.length,
      totalPipelineThb: totalPipelineThb.toFixed(2),
      approvedValueThb: approvedValueThb.toFixed(2),
      countByStatus,
    },
    recentQuotations: db.quotations
      .slice()
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, 6)
      .map((q) => ({
        id: q.id,
        number: q.number,
        revisionNo: q.revisionNo,
        customerName: db.customers.find((c) => c.id === q.customerId)?.name ?? '-',
        status: q.status,
        currency: q.currency,
        grandTotal: q.grandTotal,
        updatedAt: q.updatedAt,
      })),
    recentAuditLogs: db.auditLogs.slice(0, 6),
    seller: db.settings.seller,
    commercial: db.settings.commercial,
  };
}
