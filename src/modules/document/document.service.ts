import crypto from 'node:crypto';
import type { QuotationDocumentEntity, SafeUser } from '@shared-types/index';
import { withDbTransaction } from '../shared/store.ts';
import { appendAuditLog } from '../audit/audit.service.ts';
import { enrichQuotation } from '../quotation/quotation.service.ts';

declare global {
  var _autoQuoteActiveGenerations: Set<string> | undefined;
}

const getActiveGenerations = () => {
  if (!globalThis._autoQuoteActiveGenerations) {
    globalThis._autoQuoteActiveGenerations = new Set<string>();
  }
  return globalThis._autoQuoteActiveGenerations;
};

/**
 * Idempotent document generation strictly from Immutable Approved Snapshot (Blueprint §11 & AC-08/09/10).
 */
export async function generateQuotationDocument(actor: SafeUser, quotationId: string) {
  const active = getActiveGenerations();
  if (active.has(quotationId)) {
    throw { status: 409, message: 'กำลังสร้างเอกสาร PDF อยู่ กรุณารอสักครู่ (ป้องกันคำขอซ้ำ)' };
  }
  active.add(quotationId);
  try {
    return await withDbTransaction((db) => {
      const target = db.quotations.find((x) => x.id === quotationId);
      if (!target) throw { status: 404, message: 'ไม่พบใบเสนอราคา' };
      if (target.status !== 'APPROVED' && target.status !== 'FAILED' && target.status !== 'GENERATED') {
        throw {
          status: 409,
          message: `ห้ามสร้าง PDF ก่อน Admin ยืนยันอนุมัติ (สถานะปัจจุบัน: ${target.status})`,
        };
      }
      if (!target.latestRevisionId) {
        throw { status: 409, message: 'ไม่พบ Immutable Approved Snapshot สำหรับเอกสารนี้' };
      }
      const revision = db.revisions.find((r) => r.id === target.latestRevisionId);
      if (!revision) {
        throw { status: 409, message: 'ไม่พบ Immutable Approved Snapshot สำหรับเอกสารนี้' };
      }

      const existingDoc = db.documents.find((d) => d.revisionId === revision.id);
      if (existingDoc && target.status === 'GENERATED') {
        return {
          quotation: enrichQuotation(db, target),
          document: existingDoc,
          alreadyExisted: true,
        };
      }

      const now = new Date().toISOString();
      const beforeStatus = target.status;
      target.status = 'GENERATING';

      const doc: QuotationDocumentEntity = {
        id: crypto.randomUUID(),
        quotationId: target.id,
        revisionId: revision.id,
        revisionNo: revision.revisionNo,
        fileName: `${target.number}_Rev${revision.revisionNo}.pdf`,
        mimeType: 'application/pdf',
        checksum: revision.snapshotChecksum,
        storageProvider:
          db.settings.googleDrive.mode === 'GOOGLE_DRIVE_PRIVATE'
            ? 'GOOGLE_DRIVE_PRIVATE'
            : 'PRIVATE_LOCAL',
        storageKey: `snapshot:${revision.id}`,
        generatedById: actor.id,
        generatedByName: actor.name,
        generatedAt: now,
      };
      db.documents.unshift(doc);
      target.latestDocumentId = doc.id;
      target.status = 'GENERATED';
      target.failureReason = null;
      target.updatedAt = now;

      appendAuditLog(db, {
        actor,
        action: 'DOCUMENT_GENERATED',
        entityType: 'QUOTATION_DOCUMENT',
        entityId: doc.id,
        entityLabel: doc.fileName,
        statusBefore: beforeStatus,
        statusAfter: 'GENERATED',
        reason: `สร้างเอกสาร PDF จาก Immutable Snapshot Rev.${revision.revisionNo}`,
      });

      return {
        quotation: enrichQuotation(db, target),
        document: doc,
        alreadyExisted: false,
      };
    });
  } finally {
    active.delete(quotationId);
  }
}
