(()=>{"use strict";module.exports=["[project]/src/lib/api.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "apiFetch",
    ()=>apiFetch,
    "apiFetchPrivateImageBlobUrl",
    ()=>apiFetchPrivateImageBlobUrl,
    "apiUploadImage",
    ()=>apiUploadImage,
    "getAuthToken",
    ()=>getAuthToken,
    "setAuthToken",
    ()=>setAuthToken,
    "setUnauthorizedHandler",
    ()=>setUnauthorizedHandler
]);
// Auth token is held strictly in JS memory (never localStorage or sessionStorage!)
let inMemoryToken = null;
let onUnauthorizedCallback = null;
function setAuthToken(token) {
    inMemoryToken = token;
}
function getAuthToken() {
    return inMemoryToken;
}
function setUnauthorizedHandler(handler) {
    onUnauthorizedCallback = handler;
}
class ApiError extends Error {
    status;
    constructor(status, message){
        super(message);
        this.status = status;
    }
}
async function apiFetch(path, options = {}) {
    const headers = new Headers(options.headers);
    if (inMemoryToken) {
        headers.set('Authorization', `Bearer ${inMemoryToken}`);
    }
    if (typeof options.body === 'string' && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }
    const res = await fetch(path, {
        ...options,
        headers
    });
    if (res.status === 401 && inMemoryToken && !path.startsWith('/api/auth/login')) {
        inMemoryToken = null;
        onUnauthorizedCallback?.();
    }
    let data = null;
    const contentType = res.headers.get('content-type') ?? '';
    if (contentType.includes('application/json')) {
        data = await res.json();
    }
    if (!res.ok) {
        const errMsg = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string' ? data.error : `คำขอล้มเหลว (${res.status})`;
        throw new ApiError(res.status, errMsg);
    }
    return data;
}
async function apiUploadImage(file, linkedType, linkedId = 'unlinked') {
    const dataUrl = await new Promise((resolve, reject)=>{
        const reader = new FileReader();
        reader.onload = ()=>resolve(String(reader.result));
        reader.onerror = ()=>reject(new Error('ไม่สามารถอ่านไฟล์ได้'));
        reader.readAsDataURL(file);
    });
    const res = await apiFetch('/api/images/upload', {
        method: 'POST',
        body: JSON.stringify({
            fileName: file.name,
            dataBase64: dataUrl,
            linkedType,
            linkedId
        })
    });
    return res.image;
}
async function apiFetchPrivateImageBlobUrl(imageId) {
    const headers = new Headers();
    if (inMemoryToken) {
        headers.set('Authorization', `Bearer ${inMemoryToken}`);
    }
    const res = await fetch(`/api/images/${encodeURIComponent(imageId)}`, {
        headers,
        cache: 'no-store'
    });
    if (!res.ok) {
        throw new Error('Image access denied');
    }
    const blob = await res.blob();
    return URL.createObjectURL(blob);
}
}),"[project]/src/lib/format.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ACTION_LABELS_TH",
    ()=>ACTION_LABELS_TH,
    "AI_PROVIDER_LABELS",
    ()=>AI_PROVIDER_LABELS,
    "CURRENCY_LABELS",
    ()=>CURRENCY_LABELS,
    "CURRENCY_SYMBOLS",
    ()=>CURRENCY_SYMBOLS,
    "ROLE_LABELS",
    ()=>ROLE_LABELS,
    "STATUS_META",
    ()=>STATUS_META,
    "TAX_MODE_LABELS",
    ()=>TAX_MODE_LABELS,
    "addDaysIso",
    ()=>addDaysIso,
    "formatCurrency",
    ()=>formatCurrency,
    "formatMoney",
    ()=>formatMoney,
    "formatThaiDate",
    ()=>formatThaiDate,
    "formatThaiDateTime",
    ()=>formatThaiDateTime,
    "todayIso",
    ()=>todayIso
]);
const CURRENCY_SYMBOLS = {
    THB: '฿',
    USD: '$',
    EUR: '€',
    JPY: '¥'
};
const CURRENCY_LABELS = {
    THB: 'บาท (THB)',
    USD: 'ดอลลาร์สหรัฐ (USD)',
    EUR: 'ยูโร (EUR)',
    JPY: 'เยน (JPY)'
};
const TAX_MODE_LABELS = {
    EXCLUDED: 'แยกภาษีมูลค่าเพิ่ม (VAT Excluded)',
    INCLUDED: 'รวมภาษีมูลค่าเพิ่ม (VAT Included)',
    EXEMPT: 'ยกเว้นภาษี (VAT Exempt)'
};
const ROLE_LABELS = {
    OWNER: 'เจ้าของระบบ (Owner)',
    ADMIN: 'ผู้ดูแลระบบ (Admin)',
    STAFF: 'เจ้าหน้าที่ฝ่ายขาย (Staff)'
};
const STATUS_META = {
    DRAFT: {
        labelTh: 'ฉบับร่าง',
        labelEn: 'Draft',
        textClass: 'text-slate-600',
        bgSubtle: 'bg-slate-100'
    },
    PENDING_REVIEW: {
        labelTh: 'รอตรวจสอบ',
        labelEn: 'Pending Review',
        textClass: 'text-amber-700',
        bgSubtle: 'bg-amber-50'
    },
    APPROVED: {
        labelTh: 'อนุมัติแล้ว',
        labelEn: 'Approved',
        textClass: 'text-blue-700',
        bgSubtle: 'bg-blue-50'
    },
    GENERATING: {
        labelTh: 'กำลังสร้าง PDF',
        labelEn: 'Generating',
        textClass: 'text-indigo-700',
        bgSubtle: 'bg-indigo-50'
    },
    GENERATED: {
        labelTh: 'สร้าง PDF แล้ว',
        labelEn: 'Generated',
        textClass: 'text-emerald-700',
        bgSubtle: 'bg-emerald-50'
    },
    FAILED: {
        labelTh: 'สร้างไม่สำเร็จ',
        labelEn: 'Failed',
        textClass: 'text-red-700',
        bgSubtle: 'bg-red-50'
    },
    ACCEPTED: {
        labelTh: 'ลูกค้ายอมรับแล้ว',
        labelEn: 'Accepted',
        textClass: 'text-teal-800',
        bgSubtle: 'bg-teal-50'
    },
    SUPERSEDED: {
        labelTh: 'ถูกแทนที่แล้ว',
        labelEn: 'Superseded',
        textClass: 'text-slate-500',
        bgSubtle: 'bg-slate-100'
    }
};
function formatMoney(value, currency = 'THB') {
    const num = typeof value === 'string' ? Number.parseFloat(value) : value;
    if (!Number.isFinite(num)) return '0.00';
    return num.toLocaleString('th-TH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function formatCurrency(value, currency = 'THB') {
    const sym = CURRENCY_SYMBOLS[currency] ?? '';
    return `${sym}${formatMoney(value, currency)}`;
}
function formatThaiDate(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr.length === 10 ? `${dateStr}T00:00:00` : dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('th-TH', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}
function formatThaiDateTime(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleString('th-TH', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}
function addDaysIso(baseDate, days) {
    const d = new Date(`${baseDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return baseDate;
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}
const ACTION_LABELS_TH = {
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
    AI_PROVIDER_SETTINGS_UPDATED: 'อัปเดตผู้ให้บริการและโมเดล AI'
};
const AI_PROVIDER_LABELS = {
    GEMINI: 'Google Gemini',
    OPENAI: 'OpenAI',
    ANTHROPIC: 'Anthropic (Claude)',
    OPENAI_COMPATIBLE: 'OpenAI-Compatible (OpenRouter / Groq / Ollama)'
};
})];})()

//# sourceMappingURL=src_lib_0zt5caynuv665._.js.map