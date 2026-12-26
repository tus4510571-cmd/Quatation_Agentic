import Decimal from 'decimal.js';
import { z } from 'zod';

export const setupSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  title: z.string().trim().max(100).optional().default('เจ้าของระบบ / ผู้ดูแลหลัก'),
  password: z.string().min(8, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร').max(128),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(150),
  password: z.string().min(1).max(128),
});

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(150),
  role: z.enum(['OWNER', 'ADMIN', 'STAFF']),
  title: z.string().trim().max(100).optional().default('เจ้าหน้าที่'),
  password: z.string().min(8, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร').max(128),
});

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(['OWNER', 'ADMIN', 'STAFF']).optional(),
  title: z.string().trim().max(100).optional(),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(8).max(128).optional(),
});

export const customerSchema = z.object({
  name: z.string().trim().min(2, 'กรุณาระบุชื่อบริษัท/ลูกค้า').max(200),
  contactName: z.string().trim().max(120).optional().default(''),
  email: z.string().trim().email('รูปแบบอีเมลไม่ถูกต้อง').or(z.literal('')).optional().default(''),
  phone: z.string().trim().max(60).optional().default(''),
  address: z.string().trim().max(500).optional().default(''),
  taxId: z.string().trim().max(30).optional().default(''),
  branch: z.string().trim().max(100).optional().default('สำนักงานใหญ่'),
  notes: z.string().trim().max(500).optional().default(''),
});

export const productSchema = z.object({
  sku: z.string().trim().min(1, 'กรุณาระบุรหัสสินค้า (SKU)').max(60),
  name: z.string().trim().min(2, 'กรุณาระบุชื่อสินค้า/บริการ').max(200),
  description: z.string().trim().max(1000).optional().default(''),
  unit: z.string().trim().min(1, 'กรุณาระบุหน่วยนับ').max(40),
  unitPrice: z.union([z.string(), z.number()]).refine((val) => {
    try {
      const d = new Decimal(val);
      return d.isFinite() && d.gte(0);
    } catch {
      return false;
    }
  }, 'ราคาต่อหน่วยต้องเป็นตัวเลขที่ไม่ติดลบ'),
  category: z.string().trim().max(80).optional().default('ทั่วไป'),
  imageId: z.string().trim().nullable().optional(),
  iconKey: z.string().trim().max(30).optional().default('package'),
  isActive: z.boolean().optional().default(true),
});

export const quotationItemInputSchema = z.object({
  id: z.string().optional(),
  productId: z.string().nullable().optional(),
  skuSnapshot: z.string().trim().min(1).max(60),
  nameSnapshot: z.string().trim().min(1).max(200),
  descriptionSnapshot: z.string().trim().max(1000).optional().default(''),
  unitSnapshot: z.string().trim().min(1).max(40),
  qty: z.union([z.string(), z.number()]),
  unitPrice: z.union([z.string(), z.number()]),
  discountPercent: z.union([z.string(), z.number()]).optional().default(0),
  imageId: z.string().nullable().optional(),
});

export const quotationInputSchema = z.object({
  customerId: z.string().trim().min(1, 'กรุณาเลือกลูกค้า'),
  currency: z.enum(['THB', 'USD', 'EUR', 'JPY']).default('THB'),
  taxMode: z.enum(['EXCLUDED', 'INCLUDED', 'EXEMPT']).default('EXCLUDED'),
  taxRate: z.union([z.string(), z.number()]).default('7.00'),
  billDiscountPercent: z.union([z.string(), z.number()]).optional().default(0),
  billDiscountAmount: z.union([z.string(), z.number()]).optional().default(0),
  issueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ออกเอกสารไม่ถูกต้อง'),
  validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่สิ้นสุดการยืนราคาไม่ถูกต้อง'),
  paymentTerms: z.string().trim().max(500).optional().default(''),
  deliveryTerms: z.string().trim().max(500).optional().default(''),
  remarks: z.string().trim().max(1000).optional().default(''),
  referencePo: z.string().trim().max(120).optional().default(''),
  items: z.array(quotationItemInputSchema).min(1, 'ต้องมีรายการสินค้าอย่างน้อย 1 รายการ'),
});

export const acceptQuotationSchema = z.object({
  evidence: z.string().trim().min(3, 'กรุณาระบุหลักฐานการตอบรับจากลูกค้า (เช่น เลขที่ PO / อีเมลยืนยัน)').max(500),
});

export const uploadImageSchema = z.object({
  fileName: z.string().trim().min(1).max(200),
  dataBase64: z.string().min(10),
  linkedType: z.enum(['PRODUCT', 'QUOTATION_ITEM', 'COMPANY_LOGO']).default('PRODUCT'),
  linkedId: z.string().trim().max(120).optional().default('unlinked'),
});

export const sellerSettingsSchema = z.object({
  companyNameTh: z.string().trim().min(2).max(200),
  companyNameEn: z.string().trim().max(200).optional().default(''),
  taxId: z.string().trim().max(30).optional().default(''),
  branch: z.string().trim().max(100).optional().default('สำนักงานใหญ่'),
  address: z.string().trim().max(500).optional().default(''),
  phone: z.string().trim().max(60).optional().default(''),
  email: z.string().trim().max(120).optional().default(''),
  website: z.string().trim().max(120).optional().default(''),
  bankName: z.string().trim().max(120).optional().default(''),
  bankBranch: z.string().trim().max(120).optional().default(''),
  bankAccountName: z.string().trim().max(150).optional().default(''),
  bankAccountNumber: z.string().trim().max(60).optional().default(''),
  signatoryName: z.string().trim().max(120).optional().default(''),
  signatoryTitle: z.string().trim().max(120).optional().default(''),
  logoImageId: z.string().trim().nullable().optional(),
});

export const commercialSettingsSchema = z.object({
  defaultCurrency: z.enum(['THB', 'USD', 'EUR', 'JPY']),
  defaultTaxMode: z.enum(['EXCLUDED', 'INCLUDED', 'EXEMPT']),
  defaultTaxRate: z.string().regex(/^\d{1,2}(\.\d{1,2})?$/, 'อัตราภาษีต้องเป็นตัวเลข 0–99.99'),
  defaultValidityDays: z.number().int().min(1).max(365),
  defaultPaymentTerms: z.string().trim().max(500),
  defaultDeliveryTerms: z.string().trim().max(500),
  defaultRemarks: z.string().trim().max(1000),
  numberPrefix: z.string().trim().min(1).max(8).regex(/^[A-Za-z0-9]+$/),
  roundingPrecision: z.number().int().min(0).max(4).default(2),
});

export const googleDriveSettingsSchema = z.object({
  mode: z.enum(['GOOGLE_DRIVE_PRIVATE', 'PRIVATE_LOCAL_ADAPTER']),
  driveType: z.enum(['MY_DRIVE', 'SHARED_DRIVE']),
  folderId: z.string().trim().max(200),
  folderName: z.string().trim().max(200),
  connectedEmail: z.string().trim().max(150),
  pickerConfigured: z.boolean(),
  enforcePrivateOnly: z.boolean(),
});

/* ============================================================================
 * Voice-to-Quotation AI Validation Schemas
 * ============================================================================ */

export const ALLOWED_AUDIO_MIME_TYPES = [
  'audio/webm',
  'audio/wav',
  'audio/x-wav',
  'audio/mp3',
  'audio/mpeg',
  'audio/mp4',
  'audio/m4a',
  'audio/x-m4a',
  'audio/ogg',
  'audio/aac',
  'audio/flac',
] as const;

export const voiceTranscribeSchema = z.object({
  audioBase64: z.string().min(20, 'ไม่พบข้อมูลไฟล์เสียง').max(15_000_000, 'ไฟล์เสียงมีขนาดใหญ่เกินกำหนด (สูงสุดประมาณ 10 MB)'),
  mimeType: z
    .string()
    .trim()
    .transform((v) => v.split(';')[0].trim().toLowerCase())
    .refine(
      (v) => (ALLOWED_AUDIO_MIME_TYPES as readonly string[]).includes(v),
      'รูปแบบไฟล์เสียงไม่รองรับ (รองรับ webm, wav, mp3, m4a, mp4, ogg, aac, flac)',
    ),
  fileName: z.string().trim().max(180).optional().default('voice-recording.webm'),
});

export const voiceProcessSchema = z.object({
  inputMode: z.enum(['WEB_SPEECH', 'GEMINI_AUDIO']).default('WEB_SPEECH'),
  confirmMode: z.enum(['DRAFT_PROPOSAL', 'AUTO_CREATE_DRAFT']).default('DRAFT_PROPOSAL'),
  transcript: z.string().trim().max(4000).optional(),
  audioBase64: z.string().min(20).max(15_000_000).optional(),
  mimeType: z
    .string()
    .trim()
    .transform((v) => v.split(';')[0].trim().toLowerCase())
    .optional(),
  customerIdHint: z.string().trim().max(120).nullable().optional(),
  currency: z.enum(['THB', 'USD', 'EUR', 'JPY']).optional(),
  taxMode: z.enum(['EXCLUDED', 'INCLUDED', 'EXEMPT']).optional(),
}).superRefine((val, ctx) => {
  const hasTranscript = Boolean(val.transcript && val.transcript.trim().length >= 2);
  const hasAudio = Boolean(val.audioBase64 && val.audioBase64.length >= 20);
  if (!hasTranscript && !hasAudio) {
    ctx.addIssue({
      code: 'custom',
      message: 'กรุณาระบุข้อความจากการพูด หรือแนบไฟล์เสียงอย่างน้อยหนึ่งอย่าง',
    });
  }
  if (hasAudio && !hasTranscript) {
    if (!val.mimeType || !(ALLOWED_AUDIO_MIME_TYPES as readonly string[]).includes(val.mimeType)) {
      ctx.addIssue({
        code: 'custom',
        message: 'รูปแบบไฟล์เสียงไม่รองรับ (รองรับ webm, wav, mp3, m4a, mp4, ogg, aac, flac)',
      });
    }
  }
});

export const voiceConfirmQuotationSchema = z.object({
  customerId: z.string().trim().min(1, 'กรุณาเลือกลูกค้าก่อนสร้างใบเสนอราคา'),
  currency: z.enum(['THB', 'USD', 'EUR', 'JPY']).default('THB'),
  taxMode: z.enum(['EXCLUDED', 'INCLUDED', 'EXEMPT']).default('EXCLUDED'),
  taxRate: z.union([z.string(), z.number()]).default('7.00'),
  billDiscountPercent: z.union([z.string(), z.number()]).optional().default(0),
  billDiscountAmount: z.union([z.string(), z.number()]).optional().default(0),
  issueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ออกเอกสารไม่ถูกต้อง'),
  validUntil: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่สิ้นสุดการยืนราคาไม่ถูกต้อง'),
  paymentTerms: z.string().trim().max(500).optional().default(''),
  deliveryTerms: z.string().trim().max(500).optional().default(''),
  remarks: z.string().trim().max(1000).optional().default(''),
  referencePo: z.string().trim().max(120).optional().default(''),
  transcript: z.string().trim().max(4000).optional().default(''),
  inputMode: z.enum(['WEB_SPEECH', 'GEMINI_AUDIO']).optional().default('WEB_SPEECH'),
  items: z.array(quotationItemInputSchema).min(1, 'ต้องมีรายการสินค้าที่ยืนยันอย่างน้อย 1 รายการ'),
});

/* ============================================================================
 * Provider-Agnostic AI Settings Validation Schema (Non-secret config only)
 * API keys are strictly read from server-side environment variables.
 * ============================================================================ */

export const aiProviderSettingsSchema = z.object({
  provider: z.enum(['GEMINI', 'OPENAI', 'ANTHROPIC', 'OPENAI_COMPATIBLE']),
  extractionModel: z
    .string()
    .trim()
    .min(2, 'กรุณาระบุชื่อโมเดลสำหรับวิเคราะห์รายการสินค้า')
    .max(120)
    .regex(/^[a-zA-Z0-9._:/-]+$/, 'ชื่อโมเดลมีอักขระที่ไม่อนุญาต'),
  transcriptionModel: z
    .string()
    .trim()
    .max(120)
    .refine(
      (v) => v === '' || /^[a-zA-Z0-9._:/-]+$/.test(v),
      'ชื่อโมเดลถอดความมีอักขระที่ไม่อนุญาต',
    )
    .optional()
    .default(''),
  baseUrl: z
    .string()
    .trim()
    .max(300)
    .refine((v) => {
      if (!v) return true;
      try {
        const parsed = new URL(v);
        if (parsed.protocol === 'https:') return true;
        if (
          parsed.protocol === 'http:' &&
          (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
        ) {
          return true;
        }
        return false;
      } catch {
        return false;
      }
    }, 'Base URL ต้องขึ้นต้นด้วย https:// (หรือ http://localhost สำหรับเซิร์ฟเวอร์ทดสอบภายใน)')
    .optional()
    .default(''),
});


