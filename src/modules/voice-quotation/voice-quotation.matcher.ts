import crypto from 'node:crypto';
import Decimal from 'decimal.js';
import type {
  CustomerEntity,
  ProductEntity,
  VoiceCustomerMatch,
  VoiceMatchStatus,
  VoiceProposalItem,
} from '@shared-types/index';
import { getActiveAiSettings, getAiAdapter } from '../ai/ai-provider.registry.ts';

interface AiMatchedItemRaw {
  spokenText: string;
  productId: string | null;
  qty: number;
  discountPercent?: number;
  matchStatus: VoiceMatchStatus;
  confidence: number;
  note?: string;
  candidateProductIds?: string[];
}

interface AiExtractionRaw {
  customerId: string | null;
  spokenCustomerText?: string;
  customerConfidence?: number;
  candidateCustomerIds?: string[];
  remarks?: string;
  referencePo?: string;
  items: AiMatchedItemRaw[];
  warnings?: string[];
}

export interface CatalogMatchResult {
  customerMatch: VoiceCustomerMatch;
  items: VoiceProposalItem[];
  remarks: string;
  referencePo: string;
  warnings: string[];
  extractionModel: string;
}

const EXTRACTION_JSON_SCHEMA = {
  type: 'object',
  properties: {
    customerId: {
      type: 'string',
      nullable: true,
      description: 'Exact customer id from the catalog list, or null if not mentioned or uncertain.',
    },
    spokenCustomerText: {
      type: 'string',
      description: 'Customer name phrase spoken by the user, or empty string.',
    },
    customerConfidence: {
      type: 'number',
      description: 'Confidence score from 0 to 1 for the customer match.',
    },
    candidateCustomerIds: {
      type: 'array',
      items: { type: 'string' },
      description: 'Up to 3 possible customer IDs from the catalog if ambiguous.',
    },
    remarks: {
      type: 'string',
      description: 'Optional quotation remarks/delivery notes extracted from speech.',
    },
    referencePo: {
      type: 'string',
      description: 'Optional reference PO or project code mentioned in speech.',
    },
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          spokenText: {
            type: 'string',
            description: 'Original phrase describing this item from the transcript.',
          },
          productId: {
            type: 'string',
            nullable: true,
            description: 'Exact product id from the catalog, or null if unmatched/ambiguous.',
          },
          qty: {
            type: 'number',
            description: 'Positive numeric quantity. Convert Thai number words (เช่น สิบห้า = 15, สอง = 2). Default to 1 if omitted.',
          },
          discountPercent: {
            type: 'number',
            description: 'Optional item discount percentage (0-100), default 0.',
          },
          matchStatus: {
            type: 'string',
            enum: ['MATCHED', 'AMBIGUOUS', 'UNMATCHED'],
          },
          confidence: {
            type: 'number',
            description: 'Match confidence between 0 and 1.',
          },
          note: {
            type: 'string',
            description: 'Brief Thai explanation if ambiguous, unmatched, or assumed qty=1.',
          },
          candidateProductIds: {
            type: 'array',
            items: { type: 'string' },
            description: 'Up to 3 possible catalog product IDs when ambiguous.',
          },
        },
        required: ['spokenText', 'productId', 'qty', 'matchStatus', 'confidence'],
      },
    },
    warnings: {
      type: 'array',
      items: { type: 'string' },
      description: 'Brief Thai warnings about missing details or assumptions.',
    },
  },
  required: ['customerId', 'items', 'warnings'],
} as const;

export async function matchTranscriptToCatalog(params: {
  transcript: string;
  products: ProductEntity[];
  customers: CustomerEntity[];
  customerIdHint?: string | null;
}): Promise<CatalogMatchResult> {
  const activeProducts = params.products.filter((p) => p.isActive);
  const productById = new Map(activeProducts.map((p) => [p.id, p]));
  const customerById = new Map(params.customers.map((c) => [c.id, c]));

  const compactProducts = activeProducts.map((p) => ({
    id: p.id,
    sku: p.sku,
    name: p.name,
    unit: p.unit,
    category: p.category,
  }));

  const compactCustomers = params.customers.map((c) => ({
    id: c.id,
    code: c.code,
    name: c.name,
    contactName: c.contactName,
  }));

  const hintedCustomer = params.customerIdHint
    ? customerById.get(params.customerIdHint) ?? null
    : null;

  const systemInstruction = [
    'คุณเป็นผู้ช่วยคัดแยกคำสั่งซื้อและจับคู่สินค้าสำหรับระบบใบเสนอราคา B2B ภาษาไทย',
    'หน้าที่ของคุณ:',
    '1. อ่านข้อความที่ถอดจากเสียงพูด (อาจมีภาษาไทยปนอังกฤษ ชื่อสินค้าไม่เต็ม หรือคำเลขภาษาไทย) หากพบคำว่า "collection", "คอเลคชั่น", "ออดิชั่น" หรือ "audition" ให้ตีความว่าเป็นคำว่า "quotation" ทั้งหมด',
    '2. จับคู่ชื่อลูกค้ากับรายการ Customers ที่ให้มา โดยคืนเฉพาะ id ที่มีอยู่จริงเท่านั้น ห้ามสร้าง id ขึ้นเอง',
    '3. จับคู่สินค้าทุกรายการกับรายการ Products ที่ให้มา โดยคืนเฉพาะ id ที่มีอยู่จริงเท่านั้น',
    '   - ถ้ามั่นใจว่าเป็นสินค้ารายการนั้น ให้ matchStatus = "MATCHED"',
    '   - ถ้ามีหลายรายการใกล้เคียงกัน ให้ matchStatus = "AMBIGUOUS", ระบุ productId เป็น null หรือรายการใกล้สุด และใส่ candidateProductIds',
    '   - ถ้าไม่มีในคลังสินค้า ให้ matchStatus = "UNMATCHED" และ productId = null',
    '4. แปลงจำนวนสินค้าเป็นตัวเลขบวกเสมอ (ถ้าไม่ระบุจำนวนให้ใช้ 1 และใส่ note แจ้งผู้ใช้)',
    '5. แยกส่วนลดเปอร์เซ็นต์ต่อรายการ (ถ้ามีพูดถึง เช่น ลด 5%), หมายเหตุ และเลข PO อ้างอิง (ถ้ามี)',
    '6. ห้ามคำนวณหรือแต่งราคาสินค้าเอง ระบบฝั่งเซิร์ฟเวอร์จะดึงราคาจริงจากฐานข้อมูล',
    '7. ตอบกลับเป็น JSON ตาม schema ที่กำหนดเท่านั้น',
  ].join('\n');

  const userPrompt = JSON.stringify({
    transcript: params.transcript,
    customerIdHint: hintedCustomer ? { id: hintedCustomer.id, name: hintedCustomer.name } : null,
    customers: compactCustomers,
    products: compactProducts,
  });

  const activeSettings = getActiveAiSettings();
  const adapter = getAiAdapter(activeSettings);

  let parsed: AiExtractionRaw;
  const jsonText = await adapter.generateStructuredJson({
    model: activeSettings.extractionModel,
    systemInstruction,
    userPrompt,
    jsonSchema: EXTRACTION_JSON_SCHEMA as unknown as Record<string, unknown>,
  });
  if (!jsonText) {
    throw { status: 502, message: 'AI ไม่สามารถแยกข้อมูลรายการสินค้าจากข้อความนี้ได้' };
  }
  try {
    parsed = JSON.parse(jsonText) as AiExtractionRaw;
  } catch {
    throw { status: 502, message: 'รูปแบบผลลัพธ์จาก AI ไม่ถูกต้อง กรุณาลองประมวลผลใหม่อีกครั้ง' };
  }

  // Deterministic server-side verification against real catalog records
  const warnings = Array.isArray(parsed.warnings)
    ? parsed.warnings.filter((w): w is string => typeof w === 'string' && w.trim().length > 0)
    : [];

  let resolvedCustomer =
    (parsed.customerId && customerById.get(parsed.customerId)) || hintedCustomer || null;

  const candidateCustomerIds = Array.isArray(parsed.candidateCustomerIds)
    ? parsed.candidateCustomerIds.filter((id) => customerById.has(id)).slice(0, 3)
    : [];

  const customerMatch: VoiceCustomerMatch = {
    customerId: resolvedCustomer?.id ?? null,
    customerCode: resolvedCustomer?.code ?? null,
    customerName: resolvedCustomer?.name ?? null,
    spokenCustomerText: (parsed.spokenCustomerText ?? '').trim(),
    confidence: resolvedCustomer
      ? Math.max(0, Math.min(1, Number(parsed.customerConfidence ?? (hintedCustomer ? 1 : 0.8))))
      : 0,
    candidateCustomerIds,
  };

  if (!resolvedCustomer) {
    warnings.push('ยังไม่พบข้อมูลลูกค้าที่ตรงกัน กรุณาเลือกลูกค้าก่อนสร้างใบเสนอราคา');
  }

  const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
  const items: VoiceProposalItem[] = rawItems.map((raw) => {
    const product = raw.productId ? productById.get(raw.productId) ?? null : null;
    const validCandidates = Array.isArray(raw.candidateProductIds)
      ? raw.candidateProductIds.filter((id) => productById.has(id)).slice(0, 3)
      : [];

    let qtyDec = new Decimal(1);
    try {
      const candidateQty = new Decimal(raw.qty ?? 1);
      if (candidateQty.isFinite() && candidateQty.gt(0)) {
        qtyDec = candidateQty.toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
      }
    } catch {
      qtyDec = new Decimal(1);
    }

    let discPctDec = new Decimal(0);
    try {
      const candidateDisc = new Decimal(raw.discountPercent ?? 0);
      if (candidateDisc.isFinite()) {
        discPctDec = candidateDisc.clamp(0, 100).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
      }
    } catch {
      discPctDec = new Decimal(0);
    }

    const matchStatus: VoiceMatchStatus = product
      ? raw.matchStatus === 'AMBIGUOUS'
        ? 'AMBIGUOUS'
        : 'MATCHED'
      : validCandidates.length > 0
        ? 'AMBIGUOUS'
        : 'UNMATCHED';

    const unitPriceDec = product ? new Decimal(product.unitPrice) : new Decimal(0);
    const lineSubtotalDec = qtyDec.mul(unitPriceDec).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
    const lineDiscountDec = lineSubtotalDec
      .mul(discPctDec)
      .div(100)
      .toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
    const lineTotalDec = Decimal.max(0, lineSubtotalDec.minus(lineDiscountDec));

    return {
      tempId: crypto.randomUUID(),
      spokenText: String(raw.spokenText ?? '').trim() || (product?.name ?? 'รายการไม่ระบุ'),
      productId: product?.id ?? null,
      skuSnapshot: product?.sku ?? 'UNMATCHED',
      nameSnapshot: product?.name ?? String(raw.spokenText ?? 'ไม่พบสินค้าในคลัง').trim(),
      descriptionSnapshot: product?.description ?? '',
      unitSnapshot: product?.unit ?? 'ชิ้น',
      qty: qtyDec.toString(),
      unitPrice: unitPriceDec.toFixed(2),
      discountPercent: discPctDec.toString(),
      lineSubtotal: lineSubtotalDec.toFixed(2),
      lineTotal: lineTotalDec.toFixed(2),
      imageId: product?.imageId ?? null,
      matchStatus,
      confidence: Math.max(0, Math.min(1, Number(raw.confidence ?? (product ? 0.8 : 0)))),
      note:
        (raw.note ?? '').trim() ||
        (matchStatus === 'UNMATCHED'
          ? 'ไม่พบสินค้านี้ในคลัง กรุณาเลือกรายการที่ต้องการหรือลบออก'
          : matchStatus === 'AMBIGUOUS'
            ? 'พบสินค้าใกล้เคียงหลายรายการ กรุณาตรวจสอบก่อนยืนยัน'
            : ''),
      candidateProductIds: validCandidates,
    };
  });

  if (items.length === 0) {
    warnings.push('ไม่พบรายการสินค้าในคำสั่งเสียง กรุณาพูดชื่อสินค้าและจำนวนให้ชัดเจนขึ้น');
  }

  return {
    customerMatch,
    items,
    remarks: (parsed.remarks ?? '').trim(),
    referencePo: (parsed.referencePo ?? '').trim(),
    warnings,
    extractionModel: `${activeSettings.provider}:${activeSettings.extractionModel}`,
  };
}
