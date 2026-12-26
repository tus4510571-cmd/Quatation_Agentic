import crypto from 'node:crypto';
import type {
  CurrencyCode,
  SafeUser,
  TaxMode,
  VoiceConfirmMode,
  VoiceInputMode,
  VoiceProcessResponse,
  VoiceQuotationProposal,
  VoiceTranscribeResult,
} from '@shared-types/index';
import { loadDb, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog } from '../audit/audit.service.ts';
import { listCustomers } from '../customer/customer.service.ts';
import { listProducts } from '../product/product.service.ts';
import {
  calculateQuotationTotals,
  numberToThaiBahtText,
  type PricedItemInput,
} from '../quotation/pricing.ts';
import { createQuotation } from '../quotation/quotation.service.ts';
import { transcribeVoiceAudio } from './voice-quotation.transcription.ts';
import { matchTranscriptToCatalog } from './voice-quotation.matcher.ts';

function addDaysIso(isoDate: string, days: number): string {
  const dt = new Date(`${isoDate}T00:00:00.000Z`);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

/**
 * Step 1: Standalone transcription service for Audio Blob -> Gemini 3.5 Transcribe.
 */
export async function transcribeVoiceInput(
  actor: SafeUser,
  params: { audioBase64: string; mimeType: string; fileName?: string },
): Promise<VoiceTranscribeResult> {
  const result = await transcribeVoiceAudio({
    audioBase64: params.audioBase64,
    mimeType: params.mimeType,
  });

  await withDbTransaction((db) => {
    appendAuditLog(db, {
      actor,
      action: 'VOICE_AUDIO_TRANSCRIBED',
      entityType: 'VOICE_AI',
      entityId: crypto.randomUUID(),
      entityLabel: params.fileName ?? 'voice-recording',
      statusAfter: `${result.model} (${result.sizeBytes} bytes)`,
    });
  });

  return result;
}

/**
 * Step 2: Domain orchestrator for Voice-to-Quotation.
 * Supports:
 * - Dual Input Modes: WEB_SPEECH (client transcript) | GEMINI_AUDIO (server transcription)
 * - Dual Confirmation Modes: DRAFT_PROPOSAL (review first) | AUTO_CREATE_DRAFT (insert DRAFT immediately if unambiguous)
 *
 * Security & Blueprint invariant:
 * Even in AUTO_CREATE_DRAFT mode, the created document status is strictly DRAFT (never APPROVED or GENERATED).
 */
export async function processVoiceQuotation(
  actor: SafeUser,
  params: {
    inputMode: VoiceInputMode;
    confirmMode: VoiceConfirmMode;
    transcript?: string;
    audioBase64?: string;
    mimeType?: string;
    customerIdHint?: string | null;
    currency?: CurrencyCode;
    taxMode?: TaxMode;
  },
): Promise<VoiceProcessResponse> {
  let finalTranscript = (params.transcript ?? '').trim();
  let transcriptionModel: string | null = null;

  if (!finalTranscript && params.audioBase64 && params.mimeType) {
    const transcribed = await transcribeVoiceAudio({
      audioBase64: params.audioBase64,
      mimeType: params.mimeType,
    });
    finalTranscript = transcribed.transcript;
    transcriptionModel = transcribed.model;
  }

  if (finalTranscript.length < 2) {
    throw { status: 400, message: 'ไม่พบข้อความสำหรับวิเคราะห์ กรุณาพูดหรือพิมพ์คำสั่งอีกครั้ง' };
  }

  const db = loadDb();
  const commercial = db.settings.commercial;
  const currency: CurrencyCode = params.currency ?? commercial.defaultCurrency;
  const taxMode: TaxMode = params.taxMode ?? commercial.defaultTaxMode;
  const taxRate = commercial.defaultTaxRate;
  const issueDate = new Date().toISOString().slice(0, 10);
  const validUntil = addDaysIso(issueDate, commercial.defaultValidityDays);

  const customers = listCustomers('');
  const products = listProducts('');

  const match = await matchTranscriptToCatalog({
    transcript: finalTranscript,
    products,
    customers,
    customerIdHint: params.customerIdHint,
  });

  // Server-side Decimal.js preview calculation for matched items only
  const matchedPricedInputs: PricedItemInput[] = match.items
    .filter((item) => item.productId !== null && item.matchStatus === 'MATCHED')
    .map((item) => ({
      productId: item.productId,
      skuSnapshot: item.skuSnapshot,
      nameSnapshot: item.nameSnapshot,
      descriptionSnapshot: item.descriptionSnapshot,
      unitSnapshot: item.unitSnapshot,
      qty: item.qty,
      unitPrice: item.unitPrice,
      discountPercent: item.discountPercent,
      imageId: item.imageId,
    }));

  const totals =
    matchedPricedInputs.length > 0
      ? calculateQuotationTotals({
          items: matchedPricedInputs,
          taxMode,
          taxRate,
          billDiscountPercent: '0',
          billDiscountAmount: '0',
          currency,
          roundingPrecision: commercial.roundingPrecision,
          generateId: () => crypto.randomUUID(),
        })
      : {
          subtotal: '0.00',
          itemDiscountTotal: '0.00',
          totalBeforeTax: '0.00',
          taxAmount: '0.00',
          grandTotal: '0.00',
        };

  const proposal: VoiceQuotationProposal = {
    transcript: finalTranscript,
    inputMode: params.inputMode,
    confirmMode: params.confirmMode,
    currency,
    taxMode,
    taxRate,
    issueDate,
    validUntil,
    remarks: match.remarks || commercial.defaultRemarks,
    referencePo: match.referencePo,
    customerMatch: match.customerMatch,
    items: match.items,
    subtotal: totals.subtotal,
    itemDiscountTotal: totals.itemDiscountTotal,
    totalBeforeTax: totals.totalBeforeTax,
    taxAmount: totals.taxAmount,
    grandTotal: totals.grandTotal,
    grandTotalThaiText: currency === 'THB' ? numberToThaiBahtText(totals.grandTotal) : '',
    warnings: match.warnings,
    transcriptionModel,
    extractionModel: match.extractionModel,
    processedAt: new Date().toISOString(),
  };

  // Mode B: AUTO_CREATE_DRAFT — only create automatically if customer & all items are unambiguously matched
  if (params.confirmMode === 'AUTO_CREATE_DRAFT') {
    const hasCustomer = Boolean(match.customerMatch.customerId);
    const hasItems = match.items.length > 0;
    const hasUnresolvedItems = match.items.some(
      (i) => !i.productId || i.matchStatus !== 'MATCHED',
    );

    if (hasCustomer && hasItems && !hasUnresolvedItems) {
      const created = await createQuotation(actor, {
        customerId: match.customerMatch.customerId!,
        currency,
        taxMode,
        taxRate,
        billDiscountPercent: 0,
        billDiscountAmount: 0,
        issueDate,
        validUntil,
        paymentTerms: commercial.defaultPaymentTerms,
        deliveryTerms: commercial.defaultDeliveryTerms,
        remarks: proposal.remarks,
        referencePo: proposal.referencePo,
        items: matchedPricedInputs,
      });

      await withDbTransaction((txDb) => {
        appendAuditLog(txDb, {
          actor,
          action: 'VOICE_QUOTATION_AUTO_CREATED',
          entityType: 'QUOTATION',
          entityId: created.id,
          entityLabel: `${created.number} (Draft จากเสียง AI)`,
          statusAfter: created.status,
          reason: `โหมด ${params.inputMode}: "${finalTranscript.slice(0, 120)}"`,
        });
      });

      return {
        resultType: 'CREATED_DRAFT',
        proposal,
        fallbackReason: null,
        createdQuotation: {
          id: created.id,
          number: created.number,
          status: created.status,
          grandTotal: created.grandTotal,
        },
      };
    }

    const fallbackReason = !hasCustomer
      ? 'ยังไม่สามารถระบุลูกค้าได้แน่ชัด จึงแสดงเป็น Draft Proposal เพื่อให้คุณเลือกลูกค้าก่อนสร้างเอกสาร'
      : !hasItems
        ? 'ยังไม่พบรายการสินค้าที่ชัดเจน จึงแสดงเป็น Draft Proposal ให้ตรวจสอบก่อน'
        : 'มีรายการสินค้าที่ยังไม่ตรงกับคลังหรือมีความกำกวม จึงสลับเป็น Draft Proposal เพื่อให้คุณยืนยันก่อนสร้างใบเสนอราคาจริง';

    return {
      resultType: 'PROPOSAL',
      proposal,
      fallbackReason,
      createdQuotation: null,
    };
  }

  return {
    resultType: 'PROPOSAL',
    proposal,
    fallbackReason: null,
    createdQuotation: null,
  };
}

/**
 * Step 3: Human-in-the-Loop confirmation for Draft Proposal -> real DRAFT Quotation in DB.
 * Prices are re-resolved server-side from catalog/input and recalculated with Decimal.js inside createQuotation().
 */
export async function confirmVoiceQuotation(
  actor: SafeUser,
  params: {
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
    transcript: string;
    inputMode: VoiceInputMode;
    items: PricedItemInput[];
  },
) {
  const db = loadDb();
  const productById = new Map(db.products.map((p) => [p.id, p]));

  // Re-bind unit prices strictly from authoritative catalog when productId matches
  const authoritativeItems: PricedItemInput[] = params.items.map((item) => {
    const product = item.productId ? productById.get(item.productId) : undefined;
    if (!product) return item;
    return {
      ...item,
      skuSnapshot: product.sku,
      nameSnapshot: product.name,
      unitSnapshot: product.unit,
      unitPrice: product.unitPrice,
      imageId: item.imageId ?? product.imageId,
    };
  });

  const created = await createQuotation(actor, {
    customerId: params.customerId,
    currency: params.currency,
    taxMode: params.taxMode,
    taxRate: params.taxRate,
    billDiscountPercent: params.billDiscountPercent,
    billDiscountAmount: params.billDiscountAmount,
    issueDate: params.issueDate,
    validUntil: params.validUntil,
    paymentTerms: params.paymentTerms || db.settings.commercial.defaultPaymentTerms,
    deliveryTerms: params.deliveryTerms || db.settings.commercial.defaultDeliveryTerms,
    remarks: params.remarks,
    referencePo: params.referencePo,
    items: authoritativeItems,
  });

  await withDbTransaction((txDb) => {
    appendAuditLog(txDb, {
      actor,
      action: 'VOICE_QUOTATION_CONFIRMED',
      entityType: 'QUOTATION',
      entityId: created.id,
      entityLabel: `${created.number} (ยืนยันจาก Draft Proposal)`,
      statusAfter: created.status,
      reason: `โหมด ${params.inputMode}: "${params.transcript.slice(0, 120)}"`,
    });
  });

  return created;
}
