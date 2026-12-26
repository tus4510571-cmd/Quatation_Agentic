import type { CurrencyCode, QuotationStatus, TaxMode, UserRole } from '../types/index.ts';

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  THB: '฿',
  USD: '$',
  EUR: '€',
  JPY: '¥',
};

export const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  THB: 'บาท (THB)',
  USD: 'ดอลลาร์สหรัฐ (USD)',
  EUR: 'ยูโร (EUR)',
  JPY: 'เยน (JPY)',
};

export const TAX_MODE_LABELS: Record<TaxMode, string> = {
  EXCLUDED: 'แยกภาษีมูลค่าเพิ่ม (VAT Excluded)',
  INCLUDED: 'รวมภาษีมูลค่าเพิ่ม (VAT Included)',
  EXEMPT: 'ยกเว้นภาษี (VAT Exempt)',
};

export const ROLE_LABELS: Record<UserRole, string> = {
  OWNER: 'เจ้าของระบบ (Owner)',
  ADMIN: 'ผู้ดูแลระบบ (Admin)',
  STAFF: 'เจ้าหน้าที่ฝ่ายขาย (Staff)',
};

export const STATUS_META: Record<
  QuotationStatus,
  { labelTh: string; labelEn: string; textClass: string; bgSubtle: string }
> = {
  DRAFT: {
    labelTh: 'ฉบับร่าง',
    labelEn: 'Draft',
    textClass: 'text-slate-600',
    bgSubtle: 'bg-slate-100',
  },
  PENDING_REVIEW: {
    labelTh: 'รอตรวจสอบ',
    labelEn: 'Pending Review',
    textClass: 'text-amber-700',
    bgSubtle: 'bg-amber-50',
  },
  APPROVED: {
    labelTh: 'อนุมัติแล้ว',
    labelEn: 'Approved',
    textClass: 'text-blue-700',
    bgSubtle: 'bg-blue-50',
  },
  GENERATING: {
    labelTh: 'กำลังสร้าง PDF',
    labelEn: 'Generating',
    textClass: 'text-indigo-700',
    bgSubtle: 'bg-indigo-50',
  },
  GENERATED: {
    labelTh: 'สร้าง PDF แล้ว',
    labelEn: 'Generated',
    textClass: 'text-emerald-700',
    bgSubtle: 'bg-emerald-50',
  },
  FAILED: {
    labelTh: 'สร้างไม่สำเร็จ',
    labelEn: 'Failed',
    textClass: 'text-red-700',
    bgSubtle: 'bg-red-50',
  },
  ACCEPTED: {
    labelTh: 'ลูกค้ายอมรับแล้ว',
    labelEn: 'Accepted',
    textClass: 'text-teal-800',
    bgSubtle: 'bg-teal-50',
  },
  SUPERSEDED: {
    labelTh: 'ถูกแทนที่แล้ว',
    labelEn: 'Superseded',
    textClass: 'text-slate-500',
    bgSubtle: 'bg-slate-100',
  },
};

export function formatMoney(value: string | number, currency: CurrencyCode = 'THB'): string {
  const num = typeof value === 'string' ? Number.parseFloat(value) : value;
  if (!Number.isFinite(num)) return '0.00';
  return num.toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatCurrency(value: string | number, currency: CurrencyCode = 'THB'): string {
  const sym = CURRENCY_SYMBOLS[currency] ?? '';
  return `${sym}${formatMoney(value, currency)}`;
}

export function formatThaiDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '-';
  const d = new Date(dateStr.length === 10 ? `${dateStr}T00:00:00` : dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatThaiDateTime(dateStr: string | null | undefined): string {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleString('th-TH', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysIso(baseDate: string, days: number): string {
  const d = new Date(`${baseDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return baseDate;
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const ACTION_LABELS_TH: Record<string, string> = {
  SYSTEM_SEEDED: 'ตั้งค่าข้อมูลเริ่มต้น',
  OWNER_ACCOUNT_CLAIMED: 'สร้างบัญชีเจ้าของระบบ',
  USER_LOGIN: 'เข้าสู่ระบบ',
  USER_LOGOUT: 'ออกจากระบบ',
  USER_CREATED: 'เพิ่มผู้ใช้งานใหม่',
  USER_UPDATED: 'แก้ไขข้อมูล/สิทธิ์ผู้ใช้',
  CUSTOMER_CREATED: 'เพิ่มข้อมูลลูกค้า',
  CUSTOMER_UPDATED: 'แก้ไขข้อมูลลูกค้า',
  CUSTOMER_DELETED: 'ลบข้อมูลลูกค้า',
  PRODUCT_CREATED: 'เพิ่มสินค้าใหม่',
  PRODUCT_UPDATED: 'แก้ไขข้อมูลสินค้า',
  PRODUCT_DELETED: 'ลบข้อมูลสินค้า',
  PRIVATE_IMAGE_UPLOADED: 'อัปโหลดรูปภาพเข้า Private Storage',
  QUOTATION_CREATED: 'สร้างใบเสนอราคา',
  QUOTATION_UPDATED: 'แก้ไขใบเสนอราคา',
  QUOTATION_SUBMITTED_FOR_REVIEW: 'ส่งใบเสนอราคาเพื่อตรวจสอบ',
  QUOTATION_RETURNED_TO_DRAFT: 'ส่งกลับเป็นฉบับร่าง',
  QUOTATION_APPROVED_SNAPSHOT: 'อนุมัติและสร้าง Immutable Snapshot',
  DOCUMENT_GENERATED: 'สร้างไฟล์ PDF จาก Snapshot',
  CUSTOMER_ACCEPTED_REVISION: 'บันทึกลูกค้ายอมรับใบเสนอราคา',
  QUOTATION_REVISION_CREATED: 'สร้าง Revision ใหม่',
  SELLER_SETTINGS_UPDATED: 'อัปเดตข้อมูลบริษัทผู้ขาย',
  COMMERCIAL_SETTINGS_UPDATED: 'อัปเดตตั้งค่าภาษี/สกุลเงิน',
  GOOGLE_DRIVE_FOLDER_UPDATED: 'อัปเดตโฟลเดอร์ Google Drive Private',
  VOICE_AUDIO_TRANSCRIBED: 'ถอดความไฟล์เสียงผ่าน AI',
  VOICE_QUOTATION_AUTO_CREATED: 'สร้างใบเสนอราคา Draft อัตโนมัติจากเสียง AI',
  VOICE_QUOTATION_CONFIRMED: 'ยืนยันสร้างใบเสนอราคาจาก Draft Proposal',
  AI_PROVIDER_SETTINGS_UPDATED: 'อัปเดตผู้ให้บริการและโมเดล AI',
};

export const AI_PROVIDER_LABELS = {
  GEMINI: 'Google Gemini',
  OPENAI: 'OpenAI',
  ANTHROPIC: 'Anthropic (Claude)',
  OPENAI_COMPATIBLE: 'OpenAI-Compatible (OpenRouter / Groq / Ollama)',
} as const;

