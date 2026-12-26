module.exports=[(()=>{"use strict";return["[project]/packages/validation/src/index.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ALLOWED_AUDIO_MIME_TYPES",
    ()=>ALLOWED_AUDIO_MIME_TYPES,
    "acceptQuotationSchema",
    ()=>acceptQuotationSchema,
    "aiProviderSettingsSchema",
    ()=>aiProviderSettingsSchema,
    "commercialSettingsSchema",
    ()=>commercialSettingsSchema,
    "createUserSchema",
    ()=>createUserSchema,
    "customerSchema",
    ()=>customerSchema,
    "googleDriveSettingsSchema",
    ()=>googleDriveSettingsSchema,
    "loginSchema",
    ()=>loginSchema,
    "productSchema",
    ()=>productSchema,
    "quotationInputSchema",
    ()=>quotationInputSchema,
    "quotationItemInputSchema",
    ()=>quotationItemInputSchema,
    "sellerSettingsSchema",
    ()=>sellerSettingsSchema,
    "setupSchema",
    ()=>setupSchema,
    "updateUserSchema",
    ()=>updateUserSchema,
    "uploadImageSchema",
    ()=>uploadImageSchema,
    "voiceConfirmQuotationSchema",
    ()=>voiceConfirmQuotationSchema,
    "voiceProcessSchema",
    ()=>voiceProcessSchema,
    "voiceTranscribeSchema",
    ()=>voiceTranscribeSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/decimal.js/decimal.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .literal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .union>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .number>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .array>");
;
;
const setupSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(100),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email().max(150),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default('เจ้าของระบบ / ผู้ดูแลหลัก'),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(8, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร').max(128)
});
const loginSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email().max(150),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1).max(128)
});
const createUserSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(100),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email().max(150),
    role: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'OWNER',
        'ADMIN',
        'STAFF'
    ]),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default('เจ้าหน้าที่'),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(8, 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร').max(128)
});
const updateUserSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(100).optional(),
    role: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'OWNER',
        'ADMIN',
        'STAFF'
    ]).optional(),
    title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional(),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional(),
    newPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(8).max(128).optional()
});
const customerSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'กรุณาระบุชื่อบริษัท/ลูกค้า').max(200),
    contactName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('รูปแบบอีเมลไม่ถูกต้อง').or(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$literal$3e$__["z"].literal('')).optional().default(''),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).optional().default(''),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    taxId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(30).optional().default(''),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default('สำนักงานใหญ่'),
    notes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default('')
});
const productSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    sku: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'กรุณาระบุรหัสสินค้า (SKU)').max(60),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'กรุณาระบุชื่อสินค้า/บริการ').max(200),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(1000).optional().default(''),
    unit: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'กรุณาระบุหน่วยนับ').max(40),
    unitPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).refine((val)=>{
        try {
            const d = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](val);
            return d.isFinite() && d.gte(0);
        } catch  {
            return false;
        }
    }, 'ราคาต่อหน่วยต้องเป็นตัวเลขที่ไม่ติดลบ'),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(80).optional().default('ทั่วไป'),
    imageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().nullable().optional(),
    iconKey: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(30).optional().default('package'),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true)
});
const quotationItemInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    id: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional(),
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional(),
    skuSnapshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(60),
    nameSnapshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(200),
    descriptionSnapshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(1000).optional().default(''),
    unitSnapshot: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(40),
    qty: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]),
    unitPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]),
    discountPercent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).optional().default(0),
    imageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().nullable().optional()
});
const quotationInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    customerId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'กรุณาเลือกลูกค้า'),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'THB',
        'USD',
        'EUR',
        'JPY'
    ]).default('THB'),
    taxMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'EXCLUDED',
        'INCLUDED',
        'EXEMPT'
    ]).default('EXCLUDED'),
    taxRate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).default('7.00'),
    billDiscountPercent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).optional().default(0),
    billDiscountAmount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).optional().default(0),
    issueDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ออกเอกสารไม่ถูกต้อง'),
    validUntil: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่สิ้นสุดการยืนราคาไม่ถูกต้อง'),
    paymentTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    deliveryTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    remarks: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(1000).optional().default(''),
    referencePo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(quotationItemInputSchema).min(1, 'ต้องมีรายการสินค้าอย่างน้อย 1 รายการ')
});
const acceptQuotationSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    evidence: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3, 'กรุณาระบุหลักฐานการตอบรับจากลูกค้า (เช่น เลขที่ PO / อีเมลยืนยัน)').max(500)
});
const uploadImageSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    fileName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(200),
    dataBase64: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(10),
    linkedType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'PRODUCT',
        'QUOTATION_ITEM',
        'COMPANY_LOGO'
    ]).default('PRODUCT'),
    linkedId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default('unlinked')
});
const sellerSettingsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    companyNameTh: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(200),
    companyNameEn: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200).optional().default(''),
    taxId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(30).optional().default(''),
    branch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default('สำนักงานใหญ่'),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).optional().default(''),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    website: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    bankName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    bankBranch: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    bankAccountName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(150).optional().default(''),
    bankAccountNumber: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).optional().default(''),
    signatoryName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    signatoryTitle: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    logoImageId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().nullable().optional()
});
const commercialSettingsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    defaultCurrency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'THB',
        'USD',
        'EUR',
        'JPY'
    ]),
    defaultTaxMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'EXCLUDED',
        'INCLUDED',
        'EXEMPT'
    ]),
    defaultTaxRate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{1,2}(\.\d{1,2})?$/, 'อัตราภาษีต้องเป็นตัวเลข 0–99.99'),
    defaultValidityDays: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(1).max(365),
    defaultPaymentTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500),
    defaultDeliveryTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500),
    defaultRemarks: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(1000),
    numberPrefix: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(8).regex(/^[A-Za-z0-9]+$/),
    roundingPrecision: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number().int().min(0).max(4).default(2)
});
const googleDriveSettingsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    mode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'GOOGLE_DRIVE_PRIVATE',
        'PRIVATE_LOCAL_ADAPTER'
    ]),
    driveType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'MY_DRIVE',
        'SHARED_DRIVE'
    ]),
    folderId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200),
    folderName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200),
    connectedEmail: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(150),
    pickerConfigured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean(),
    enforcePrivateOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
const ALLOWED_AUDIO_MIME_TYPES = [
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
    'audio/flac'
];
const voiceTranscribeSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    audioBase64: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(20, 'ไม่พบข้อมูลไฟล์เสียง').max(15_000_000, 'ไฟล์เสียงมีขนาดใหญ่เกินกำหนด (สูงสุดประมาณ 10 MB)'),
    mimeType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().transform((v)=>v.split(';')[0].trim().toLowerCase()).refine((v)=>ALLOWED_AUDIO_MIME_TYPES.includes(v), 'รูปแบบไฟล์เสียงไม่รองรับ (รองรับ webm, wav, mp3, m4a, mp4, ogg, aac, flac)'),
    fileName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(180).optional().default('voice-recording.webm')
});
const voiceProcessSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    inputMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'WEB_SPEECH',
        'GEMINI_AUDIO'
    ]).default('WEB_SPEECH'),
    confirmMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'DRAFT_PROPOSAL',
        'AUTO_CREATE_DRAFT'
    ]).default('DRAFT_PROPOSAL'),
    transcript: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(4000).optional(),
    audioBase64: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(20).max(15_000_000).optional(),
    mimeType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().transform((v)=>v.split(';')[0].trim().toLowerCase()).optional(),
    customerIdHint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).nullable().optional(),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'THB',
        'USD',
        'EUR',
        'JPY'
    ]).optional(),
    taxMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'EXCLUDED',
        'INCLUDED',
        'EXEMPT'
    ]).optional()
}).superRefine((val, ctx)=>{
    const hasTranscript = Boolean(val.transcript && val.transcript.trim().length >= 2);
    const hasAudio = Boolean(val.audioBase64 && val.audioBase64.length >= 20);
    if (!hasTranscript && !hasAudio) {
        ctx.addIssue({
            code: 'custom',
            message: 'กรุณาระบุข้อความจากการพูด หรือแนบไฟล์เสียงอย่างน้อยหนึ่งอย่าง'
        });
    }
    if (hasAudio && !hasTranscript) {
        if (!val.mimeType || !ALLOWED_AUDIO_MIME_TYPES.includes(val.mimeType)) {
            ctx.addIssue({
                code: 'custom',
                message: 'รูปแบบไฟล์เสียงไม่รองรับ (รองรับ webm, wav, mp3, m4a, mp4, ogg, aac, flac)'
            });
        }
    }
});
const voiceConfirmQuotationSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    customerId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'กรุณาเลือกลูกค้าก่อนสร้างใบเสนอราคา'),
    currency: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'THB',
        'USD',
        'EUR',
        'JPY'
    ]).default('THB'),
    taxMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'EXCLUDED',
        'INCLUDED',
        'EXEMPT'
    ]).default('EXCLUDED'),
    taxRate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).default('7.00'),
    billDiscountPercent: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).optional().default(0),
    billDiscountAmount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$union$3e$__["z"].union([
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string(),
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$number$3e$__["z"].number()
    ]).optional().default(0),
    issueDate: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่ออกเอกสารไม่ถูกต้อง'),
    validUntil: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().regex(/^\d{4}-\d{2}-\d{2}$/, 'รูปแบบวันที่สิ้นสุดการยืนราคาไม่ถูกต้อง'),
    paymentTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    deliveryTerms: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(500).optional().default(''),
    remarks: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(1000).optional().default(''),
    referencePo: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).optional().default(''),
    transcript: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(4000).optional().default(''),
    inputMode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'WEB_SPEECH',
        'GEMINI_AUDIO'
    ]).optional().default('WEB_SPEECH'),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(quotationItemInputSchema).min(1, 'ต้องมีรายการสินค้าที่ยืนยันอย่างน้อย 1 รายการ')
});
const aiProviderSettingsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    provider: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'GEMINI',
        'OPENAI',
        'ANTHROPIC',
        'OPENAI_COMPATIBLE'
    ]),
    extractionModel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'กรุณาระบุชื่อโมเดลสำหรับวิเคราะห์รายการสินค้า').max(120).regex(/^[a-zA-Z0-9._:/-]+$/, 'ชื่อโมเดลมีอักขระที่ไม่อนุญาต'),
    transcriptionModel: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(120).refine((v)=>v === '' || /^[a-zA-Z0-9._:/-]+$/.test(v), 'ชื่อโมเดลถอดความมีอักขระที่ไม่อนุญาต').optional().default(''),
    baseUrl: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(300).refine((v)=>{
        if (!v) return true;
        try {
            const parsed = new URL(v);
            if (parsed.protocol === 'https:') return true;
            if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
                return true;
            }
            return false;
        } catch  {
            return false;
        }
    }, 'Base URL ต้องขึ้นต้นด้วย https:// (หรือ http://localhost สำหรับเซิร์ฟเวอร์ทดสอบภายใน)').optional().default('')
});
}),"[project]/src/app/api/voice-quotation/process/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$validation$2f$src$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/validation/src/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$identity$2f$auth$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/identity/auth.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/voice-quotation/voice-quotation.service.ts [app-route] (ecmascript)");
;
;
;
;
const runtime = 'nodejs';
async function POST(req) {
    try {
        const actor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$identity$2f$auth$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAuthUser"])(req.headers);
        const body = await req.json();
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$validation$2f$src$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["voiceProcessSchema"].safeParse(body);
        if (!parsed.success) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(parsed.error.issues[0]?.message ?? 'ข้อมูลคำสั่งเสียงไม่ถูกต้อง', 400);
        }
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["processVoiceQuotation"])(actor, parsed.data);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonOk"])(result, result.resultType === 'CREATED_DRAFT' ? 201 : 200);
    } catch (err) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleServiceError"])(err);
    }
}
}),"[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AI_PROVIDER_DEFAULTS",
    ()=>AI_PROVIDER_DEFAULTS,
    "AI_PROVIDER_ENV_VARS",
    ()=>AI_PROVIDER_ENV_VARS,
    "extractJsonText",
    ()=>extractJsonText,
    "getProviderApiKey",
    ()=>getProviderApiKey,
    "normalizeSafeBaseUrl",
    ()=>normalizeSafeBaseUrl
]);
const AI_PROVIDER_ENV_VARS = {
    GEMINI: 'GEMINI_API_KEY',
    OPENAI: 'OPENAI_API_KEY',
    ANTHROPIC: 'ANTHROPIC_API_KEY',
    OPENAI_COMPATIBLE: 'CUSTOM_AI_API_KEY'
};
const AI_PROVIDER_DEFAULTS = {
    GEMINI: {
        extractionModel: 'gemini-helium',
        transcriptionModel: 'gemini-3.5-transcribe',
        baseUrl: '',
        transcriptionSupported: true
    },
    OPENAI: {
        extractionModel: 'gpt-4o-mini',
        transcriptionModel: 'whisper-1',
        baseUrl: 'https://api.openai.com/v1',
        transcriptionSupported: true
    },
    ANTHROPIC: {
        extractionModel: 'claude-sonnet-4-20250514',
        transcriptionModel: '',
        baseUrl: 'https://api.anthropic.com/v1',
        transcriptionSupported: false
    },
    OPENAI_COMPATIBLE: {
        extractionModel: 'llama-3.3-70b-versatile',
        transcriptionModel: 'whisper-large-v3-turbo',
        baseUrl: 'https://api.groq.com/openai/v1',
        transcriptionSupported: true
    }
};
function getProviderApiKey(provider) {
    const envName = AI_PROVIDER_ENV_VARS[provider];
    const val = process.env[envName]?.trim();
    return val ? val : null;
}
function normalizeSafeBaseUrl(rawUrl, fallback) {
    const candidate = (rawUrl ?? '').trim() || fallback;
    if (!candidate) {
        throw {
            status: 400,
            message: 'กรุณาระบุ Base URL สำหรับผู้ให้บริการ OpenAI-Compatible'
        };
    }
    let parsed;
    try {
        parsed = new URL(candidate);
    } catch  {
        throw {
            status: 400,
            message: 'รูปแบบ Base URL ไม่ถูกต้อง'
        };
    }
    const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocal)) {
        throw {
            status: 400,
            message: 'Base URL ต้องขึ้นต้นด้วย https:// (อนุญาต http:// เฉพาะ localhost)'
        };
    }
    return candidate.replace(/\/+$/, '');
}
function extractJsonText(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed) return '';
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenced && fenced[1]) return fenced[1].trim();
    return trimmed;
}
}),"[project]/src/modules/ai/ai-provider.registry.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "clearCachedAiStatus",
    ()=>clearCachedAiStatus,
    "getActiveAiSettings",
    ()=>getActiveAiSettings,
    "getAiAdapter",
    ()=>getAiAdapter,
    "getAiConnectionStatus",
    ()=>getAiConnectionStatus,
    "testAiConnection",
    ()=>testAiConnection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/gemini.client.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/openai-compatible.adapter.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$anthropic$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/anthropic.adapter.ts [app-route] (ecmascript)");
;
;
;
;
;
function createGeminiAdapter() {
    return {
        provider: 'GEMINI',
        transcriptionSupported: true,
        async transcribeAudio (params) {
            try {
                const audioAi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiAudioClient"])();
                const interaction = await audioAi.interactions.create({
                    model: params.model,
                    input: [
                        {
                            type: 'audio',
                            data: params.audioBase64,
                            mime_type: params.mimeType
                        },
                        {
                            type: 'text',
                            text: params.prompt
                        }
                    ],
                    store: false
                });
                return (interaction.output_text ?? '').trim();
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        },
        async generateStructuredJson (params) {
            try {
                const ai = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiClient"])();
                const interaction = await ai.interactions.create({
                    model: params.model,
                    input: params.userPrompt,
                    system_instruction: params.systemInstruction,
                    generation_config: {
                        thinking_level: 'low'
                    },
                    response_format: {
                        type: 'text',
                        mime_type: 'application/json',
                        schema: params.jsonSchema
                    },
                    store: false
                });
                return (interaction.output_text ?? '').trim();
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        },
        async testConnection (params) {
            try {
                const ai = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGeminiClient"])();
                await ai.interactions.create({
                    model: params.extractionModel,
                    input: 'Reply with OK',
                    generation_config: {
                        thinking_level: 'low'
                    },
                    store: false
                });
                return `เชื่อมต่อ Google Gemini (${params.extractionModel}) สำเร็จ`;
            } catch (err) {
                throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$gemini$2e$client$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["mapGeminiError"])(err);
            }
        }
    };
}
function getActiveAiSettings() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const cfg = db.settings.aiProvider;
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][cfg.provider];
    return {
        ...cfg,
        extractionModel: cfg.extractionModel || defaults.extractionModel,
        transcriptionModel: cfg.transcriptionModel ?? defaults.transcriptionModel,
        baseUrl: cfg.baseUrl || defaults.baseUrl
    };
}
function getAiAdapter(settings) {
    const active = settings ?? getActiveAiSettings();
    switch(active.provider){
        case 'OPENAI':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenAiCompatibleAdapter"])('OPENAI', active.baseUrl);
        case 'OPENAI_COMPATIBLE':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$openai$2d$compatible$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createOpenAiCompatibleAdapter"])('OPENAI_COMPATIBLE', active.baseUrl);
        case 'ANTHROPIC':
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$anthropic$2e$adapter$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createAnthropicAdapter"])(active.baseUrl);
        case 'GEMINI':
        default:
            return createGeminiAdapter();
    }
}
/**
 * In-memory cache of last live probe result so UI status badges stay instant without spamming paid APIs.
 */ const globalForAiStatus = globalThis;
function getAiConnectionStatus() {
    const settings = getActiveAiSettings();
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][settings.provider];
    const configured = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(settings.provider));
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][settings.provider];
    const cached = globalForAiStatus.__autoQuoteLastAiStatus;
    if (cached && cached.provider === settings.provider && cached.extractionModel === settings.extractionModel && cached.configured === configured) {
        return cached;
    }
    return {
        connected: configured,
        configured,
        provider: settings.provider,
        extractionModel: settings.extractionModel,
        transcriptionModel: settings.transcriptionModel,
        envVarName,
        transcriptionSupported: defaults.transcriptionSupported,
        checkedAt: new Date().toISOString(),
        message: configured ? `พบ ${envVarName} บนเซิร์ฟเวอร์ (พร้อมใช้งาน)` : `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์`
    };
}
async function testAiConnection() {
    const settings = getActiveAiSettings();
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][settings.provider];
    const configured = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(settings.provider));
    const defaults = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"][settings.provider];
    const checkedAt = new Date().toISOString();
    if (!configured) {
        const status = {
            connected: false,
            configured: false,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message: `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์ กรุณาตั้งค่า Environment Variable`
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    }
    try {
        const adapter = getAiAdapter(settings);
        const msg = await adapter.testConnection({
            extractionModel: settings.extractionModel,
            baseUrl: settings.baseUrl
        });
        const status = {
            connected: true,
            configured: true,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message: msg
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    } catch (err) {
        const message = err && typeof err === 'object' && 'message' in err ? String(err.message) : 'เชื่อมต่อผู้ให้บริการ AI ไม่สำเร็จ';
        const status = {
            connected: false,
            configured: true,
            provider: settings.provider,
            extractionModel: settings.extractionModel,
            transcriptionModel: settings.transcriptionModel,
            envVarName,
            transcriptionSupported: defaults.transcriptionSupported,
            checkedAt,
            message
        };
        globalForAiStatus.__autoQuoteLastAiStatus = status;
        return status;
    }
}
function clearCachedAiStatus() {
    globalForAiStatus.__autoQuoteLastAiStatus = undefined;
}
}),"[project]/src/modules/ai/anthropic.adapter.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createAnthropicAdapter",
    ()=>createAnthropicAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
;
function createAnthropicAdapter(configuredBaseUrl) {
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"].ANTHROPIC;
    const getKeyOrThrow = ()=>{
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])('ANTHROPIC');
        if (!key) {
            throw {
                status: 503,
                message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`
            };
        }
        return key;
    };
    return {
        provider: 'ANTHROPIC',
        transcriptionSupported: false,
        async transcribeAudio () {
            throw {
                status: 400,
                message: 'ผู้ให้บริการ Anthropic ไม่รองรับการถอดความไฟล์เสียงโดยตรง กรุณาใช้โหมด Web Speech API หรือสลับผู้ให้บริการเป็น Google Gemini / OpenAI'
            };
        },
        async generateStructuredJson (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].ANTHROPIC.baseUrl);
            const res = await fetch(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.model,
                    max_tokens: 2048,
                    system: `${params.systemInstruction}\n\nตอบกลับเฉพาะ JSON เท่านั้นตาม Schema นี้:\n${JSON.stringify(params.jsonSchema)}`,
                    messages: [
                        {
                            role: 'user',
                            content: params.userPrompt
                        }
                    ]
                }),
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถวิเคราะห์รายการผ่าน Anthropic (${params.model}) ได้ (${res.status})`
                };
            }
            const data = await res.json();
            const text = (data.content ?? []).filter((part)=>part.type === 'text' && part.text).map((part)=>part.text ?? '').join('');
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractJsonText"])(text);
        },
        async testConnection (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(params.baseUrl || configuredBaseUrl, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].ANTHROPIC.baseUrl);
            const res = await fetch(`${baseUrl}/messages`, {
                method: 'POST',
                headers: {
                    'x-api-key': apiKey,
                    'anthropic-version': '2023-06-01',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.extractionModel,
                    max_tokens: 8,
                    messages: [
                        {
                            role: 'user',
                            content: 'ping'
                        }
                    ]
                }),
                signal: AbortSignal.timeout(12_000)
            });
            if (!res.ok) {
                if (res.status === 401 || res.status === 403) {
                    throw {
                        status: res.status,
                        message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`
                    };
                }
                throw {
                    status: 502,
                    message: `เชื่อมต่อ Anthropic ไม่สำเร็จ (${res.status})`
                };
            }
            return `เชื่อมต่อ Anthropic (${params.extractionModel}) สำเร็จ`;
        }
    };
}
}),"[project]/src/modules/ai/gemini.client.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GEMINI_EXTRACTION_MODEL",
    ()=>GEMINI_EXTRACTION_MODEL,
    "GEMINI_TRANSCRIBE_MODEL",
    ()=>GEMINI_TRANSCRIBE_MODEL,
    "getGeminiAudioClient",
    ()=>getGeminiAudioClient,
    "getGeminiClient",
    ()=>getGeminiClient,
    "mapGeminiError",
    ()=>mapGeminiError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/node/index.mjs [app-route] (ecmascript)");
;
/**
 * Shared server-side Gemini SDK adapter (Modular Monolith shared AI infrastructure).
 * Never import this module from client components.
 */ const globalForGemini = globalThis;
const GEMINI_EXTRACTION_MODEL = 'gemini-helium';
const GEMINI_TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';
function getApiKey() {
    const key = process.env.GEMINI_API_KEY?.trim();
    if (!key) {
        throw {
            status: 503,
            message: 'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตรวจสอบค่าคีย์ใน Settings > Secrets หรือเลือกใช้โหมด Web Speech API บนเบราว์เซอร์'
        };
    }
    return key;
}
function getGeminiClient() {
    const apiKey = getApiKey();
    if (!globalForGemini.__autoQuoteGeminiAi) {
        globalForGemini.__autoQuoteGeminiAi = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey,
            httpOptions: {
                headers: {
                    'User-Agent': 'aistudio-build'
                }
            }
        });
    }
    return globalForGemini.__autoQuoteGeminiAi;
}
function getGeminiAudioClient() {
    const apiKey = getApiKey();
    if (!globalForGemini.__autoQuoteGeminiAudioAi) {
        globalForGemini.__autoQuoteGeminiAudioAi = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            apiKey,
            apiVersion: 'v1beta',
            httpOptions: {
                headers: {
                    'User-Agent': 'aistudio-build'
                }
            }
        });
    }
    return globalForGemini.__autoQuoteGeminiAudioAi;
}
function mapGeminiError(err) {
    if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
        const rawStatus = Number(err.status);
        const rawMsg = String(err.message || '');
        // Preserve structured domain errors thrown by our own guards (e.g., 503 missing key)
        if (rawStatus === 503 || rawStatus === 400 || rawStatus === 413) {
            if (rawMsg.includes('API_KEY_INVALID') || rawMsg.toLowerCase().includes('api key')) {
                return {
                    status: 401,
                    message: 'คีย์ Gemini API ไม่ถูกต้อง กรุณาตรวจสอบค่าใน Settings > Secrets'
                };
            }
            if (/^[\u0E00-\u0E7F]/.test(rawMsg)) {
                return {
                    status: rawStatus,
                    message: rawMsg
                };
            }
        }
        if (rawStatus === 403 || rawMsg.includes('PERMISSION_DENIED')) {
            return {
                status: 403,
                message: 'ไม่สามารถเข้าถึงบริการ Gemini API ได้ กรุณาตรวจสอบสิทธิ์ API Key ใน Settings > Secrets'
            };
        }
        if (rawStatus === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
            return {
                status: 429,
                message: 'เกินขีดจำกัดการใช้งาน Gemini API ชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง'
            };
        }
        if (rawStatus === 404 || rawMsg.includes('NOT_FOUND')) {
            return {
                status: 502,
                message: 'ไม่พบโมเดล AI ที่ระบุบนปลายทาง API กรุณาตรวจสอบเวอร์ชัน SDK หรือการตั้งค่า'
            };
        }
    }
    return {
        status: 502,
        message: 'ไม่สามารถประมวลผลคำสั่งเสียงผ่าน Gemini API ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง'
    };
}
}),"[project]/src/modules/ai/openai-compatible.adapter.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createOpenAiCompatibleAdapter",
    ()=>createOpenAiCompatibleAdapter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.interface.ts [app-route] (ecmascript)");
;
function mimeToExt(mimeType) {
    if (mimeType.includes('wav')) return 'wav';
    if (mimeType.includes('mp3') || mimeType.includes('mpeg')) return 'mp3';
    if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a';
    if (mimeType.includes('ogg')) return 'ogg';
    if (mimeType.includes('flac')) return 'flac';
    return 'webm';
}
function createOpenAiCompatibleAdapter(provider, configuredBaseUrl) {
    const envVarName = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_ENV_VARS"][provider];
    const fallbackBase = provider === 'OPENAI_COMPATIBLE' ? process.env.CUSTOM_AI_BASE_URL?.trim() || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].OPENAI_COMPATIBLE.baseUrl : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AI_PROVIDER_DEFAULTS"].OPENAI.baseUrl;
    const getKeyOrThrow = ()=>{
        const key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProviderApiKey"])(provider);
        if (!key) {
            throw {
                status: 503,
                message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`
            };
        }
        return key;
    };
    return {
        provider,
        transcriptionSupported: true,
        async transcribeAudio (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, fallbackBase);
            const buffer = Buffer.from(params.audioBase64, 'base64');
            const ext = mimeToExt(params.mimeType);
            const formData = new FormData();
            formData.append('file', new Blob([
                buffer
            ], {
                type: params.mimeType
            }), `voice-command.${ext}`);
            formData.append('model', params.model);
            formData.append('language', 'th');
            formData.append('prompt', params.prompt);
            const res = await fetch(`${baseUrl}/audio/transcriptions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`
                },
                body: formData,
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                const errBody = await res.text().catch(()=>'');
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถถอดความเสียงผ่าน ${provider} ได้ (${res.status})${errBody ? '' : ''}`
                };
            }
            const data = await res.json();
            return (data.text ?? '').trim();
        },
        async generateStructuredJson (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(configuredBaseUrl, fallbackBase);
            const res = await fetch(`${baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: params.model,
                    response_format: {
                        type: 'json_object'
                    },
                    messages: [
                        {
                            role: 'system',
                            content: `${params.systemInstruction}\n\nJSON Schema ที่ต้องตอบกลับ:\n${JSON.stringify(params.jsonSchema)}`
                        },
                        {
                            role: 'user',
                            content: params.userPrompt
                        }
                    ]
                }),
                signal: AbortSignal.timeout(45_000)
            });
            if (!res.ok) {
                throw {
                    status: res.status === 401 || res.status === 403 ? res.status : 502,
                    message: `ไม่สามารถวิเคราะห์รายการผ่าน ${provider} (${params.model}) ได้ (${res.status})`
                };
            }
            const data = await res.json();
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractJsonText"])(data.choices?.[0]?.message?.content ?? '');
        },
        async testConnection (params) {
            const apiKey = getKeyOrThrow();
            const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$interface$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeSafeBaseUrl"])(params.baseUrl || configuredBaseUrl, fallbackBase);
            const res = await fetch(`${baseUrl}/models`, {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${apiKey}`
                },
                signal: AbortSignal.timeout(12_000)
            });
            if (!res.ok) {
                if (res.status === 401 || res.status === 403) {
                    throw {
                        status: res.status,
                        message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`
                    };
                }
                // Fallback lightweight probe for endpoints that do not expose GET /models
                const pingRes = await fetch(`${baseUrl}/chat/completions`, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        model: params.extractionModel,
                        messages: [
                            {
                                role: 'user',
                                content: 'ping'
                            }
                        ],
                        max_tokens: 4
                    }),
                    signal: AbortSignal.timeout(12_000)
                });
                if (!pingRes.ok) {
                    throw {
                        status: pingRes.status === 401 || pingRes.status === 403 ? pingRes.status : 502,
                        message: `เชื่อมต่อ ${provider} ไม่สำเร็จ (${pingRes.status})`
                    };
                }
            }
            return `เชื่อมต่อ ${provider} (${params.extractionModel}) สำเร็จ`;
        }
    };
}
}),"[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "appendAuditLog",
    ()=>appendAuditLog,
    "diffFields",
    ()=>diffFields,
    "listAuditLogs",
    ()=>listAuditLogs
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
;
;
function appendAuditLog(db, params) {
    const entry = {
        id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
        actorId: params.actor.id,
        actorName: params.actor.name,
        actorRole: params.actor.role,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId,
        entityLabel: params.entityLabel,
        statusBefore: params.statusBefore ?? null,
        statusAfter: params.statusAfter ?? null,
        reason: params.reason ?? null,
        changes: params.changes ?? null,
        createdAt: new Date().toISOString()
    };
    db.auditLogs.unshift(entry);
    if (db.auditLogs.length > 1000) {
        db.auditLogs.length = 1000;
    }
    return entry;
}
function diffFields(before, after, keys) {
    const changes = {};
    for (const key of keys){
        if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
            changes[String(key)] = {
                before: before[key],
                after: after[key]
            };
        }
    }
    return Object.keys(changes).length > 0 ? changes : null;
}
function listAuditLogs(params) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const limit = Math.min(Math.max(params.limit ?? 100, 1), 300);
    const logs = params.entityId ? db.auditLogs.filter((l)=>l.entityId === params.entityId) : db.auditLogs;
    return logs.slice(0, limit);
}
}),"[project]/src/modules/config/env.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "serverEnv",
    ()=>serverEnv
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
const parsePositiveInt = (raw, fallback)=>{
    if (!raw) return fallback;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};
const serverEnv = {
    port: parsePositiveInt(process.env.PORT, 3000),
    nodeEnv: ("TURBOPACK compile-time value", "development") ?? 'development',
    isProd: ("TURBOPACK compile-time value", "development") === 'production',
    dataDir: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(process.cwd(), 'data'),
    privateStorageDir: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].resolve(process.cwd(), 'storage_private'),
    maxUploadBytes: parsePositiveInt(process.env.MAX_UPLOAD_BYTES, 5 * 1024 * 1024),
    sessionTtlMs: 12 * 60 * 60 * 1000,
    allowedOrigin: (process.env.ALLOWED_ORIGIN ?? process.env.FRONTEND_URL ?? '').trim(),
    googleDrive: {
        hasClientId: Boolean(process.env.GOOGLE_CLIENT_ID),
        hasClientSecret: Boolean(process.env.GOOGLE_CLIENT_SECRET),
        hasRedirectUri: Boolean(process.env.GOOGLE_REDIRECT_URI),
        hasTokenEncryptionKey: Boolean(process.env.GOOGLE_TOKEN_ENCRYPTION_KEY),
        defaultFolderId: (process.env.GOOGLE_DRIVE_FOLDER_ID ?? '').trim()
    }
};
}),"[project]/src/modules/customer/customer.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createCustomer",
    ()=>createCustomer,
    "deleteCustomer",
    ()=>deleteCustomer,
    "listCustomers",
    ()=>listCustomers,
    "updateCustomer",
    ()=>updateCustomer
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
;
;
;
function listCustomers(q = '') {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const term = q.trim().toLowerCase();
    if (!term) return db.customers;
    return db.customers.filter((c)=>c.name.toLowerCase().includes(term) || c.code.toLowerCase().includes(term) || c.contactName.toLowerCase().includes(term) || c.taxId.toLowerCase().includes(term));
}
async function createCustomer(actor, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const now = new Date().toISOString();
        const entity = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            code: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextCustomerCode"])(db),
            ...data,
            createdAt: now,
            updatedAt: now
        };
        db.customers.unshift(entity);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'CUSTOMER_CREATED',
            entityType: 'CUSTOMER',
            entityId: entity.id,
            entityLabel: `${entity.code} ${entity.name}`
        });
        return entity;
    });
}
async function updateCustomer(actor, id, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.customers.find((c)=>c.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบข้อมูลลูกค้า'
        };
        const before = {
            ...target
        };
        Object.assign(target, data, {
            updatedAt: new Date().toISOString()
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'CUSTOMER_UPDATED',
            entityType: 'CUSTOMER',
            entityId: target.id,
            entityLabel: `${target.code} ${target.name}`,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, target, [
                'name',
                'contactName',
                'email',
                'phone',
                'address',
                'taxId',
                'branch'
            ])
        });
        return target;
    });
}
async function deleteCustomer(actor, id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        if (db.quotations.some((q)=>q.customerId === id)) {
            throw {
                status: 409,
                message: 'ไม่สามารถลบลูกค้าที่มีประวัติใบเสนอราคาแล้วได้'
            };
        }
        const idx = db.customers.findIndex((c)=>c.id === id);
        if (idx === -1) throw {
            status: 404,
            message: 'ไม่พบข้อมูลลูกค้า'
        };
        const [removed] = db.customers.splice(idx, 1);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'CUSTOMER_DELETED',
            entityType: 'CUSTOMER',
            entityId: removed.id,
            entityLabel: `${removed.code} ${removed.name}`
        });
        return removed.id;
    });
}
}),"[project]/src/modules/identity/auth.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authenticateToken",
    ()=>authenticateToken,
    "createSession",
    ()=>createSession,
    "createTeamUser",
    ()=>createTeamUser,
    "getAuthStatus",
    ()=>getAuthStatus,
    "hashPassword",
    ()=>hashPassword,
    "listUsers",
    ()=>listUsers,
    "loginWithPassword",
    ()=>loginWithPassword,
    "logoutToken",
    ()=>logoutToken,
    "requireAuthUser",
    ()=>requireAuthUser,
    "requireRoleUser",
    ()=>requireRoleUser,
    "revokeSession",
    ()=>revokeSession,
    "revokeUserSessions",
    ()=>revokeUserSessions,
    "sanitizeUser",
    ()=>sanitizeUser,
    "setupFirstOwner",
    ()=>setupFirstOwner,
    "updateTeamUser",
    ()=>updateTeamUser,
    "verifyPassword",
    ()=>verifyPassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/http.ts [app-route] (ecmascript)");
;
;
;
;
;
const getSessions = ()=>{
    if (!globalThis._autoQuoteSessions) {
        globalThis._autoQuoteSessions = new Map();
    }
    return globalThis._autoQuoteSessions;
};
const hashToken = (token)=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(token).digest('hex');
function hashPassword(password) {
    const salt = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(16).toString('hex');
    const derived = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
    const [salt, keyHex] = storedHash.split(':');
    if (!salt || !keyHex) return false;
    try {
        const expected = Buffer.from(keyHex, 'hex');
        const actual = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].scryptSync(password, salt, expected.length);
        if (expected.length !== actual.length) return false;
        return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].timingSafeEqual(expected, actual);
    } catch  {
        return false;
    }
}
function sanitizeUser(user) {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        title: user.title,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    };
}
function createSession(userId) {
    const token = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomBytes(32).toString('base64url');
    const tokenHash = hashToken(token);
    const expiresAt = Date.now() + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].sessionTtlMs;
    getSessions().set(tokenHash, {
        userId,
        tokenHash,
        expiresAt
    });
    return {
        token,
        expiresAt: new Date(expiresAt).toISOString()
    };
}
function revokeSession(token) {
    getSessions().delete(hashToken(token));
}
function revokeUserSessions(userId) {
    const sessions = getSessions();
    for (const [key, sess] of sessions.entries()){
        if (sess.userId === userId) sessions.delete(key);
    }
}
function authenticateToken(rawToken) {
    if (!rawToken) return null;
    const sessions = getSessions();
    const tokenHash = hashToken(rawToken);
    const session = sessions.get(tokenHash);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
        sessions.delete(tokenHash);
        return null;
    }
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const user = db.users.find((u)=>u.id === session.userId && u.isActive);
    if (!user) {
        sessions.delete(tokenHash);
        return null;
    }
    return sanitizeUser(user);
}
function requireAuthUser(headers) {
    const user = authenticateToken((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBearerTokenFromHeaders"])(headers));
    if (!user) {
        throw {
            status: 401,
            message: 'กรุณาเข้าสู่ระบบก่อนใช้งาน (Unauthorized)'
        };
    }
    return user;
}
function requireRoleUser(headers, ...allowedRoles) {
    const user = requireAuthUser(headers);
    if (!allowedRoles.includes(user.role)) {
        throw {
            status: 403,
            message: 'คุณไม่มีสิทธิ์ดำเนินการนี้ (Forbidden)'
        };
    }
    return user;
}
function getAuthStatus() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    return {
        needsSetup: db.users.length === 0,
        companyNameTh: db.settings.seller.companyNameTh,
        companyNameEn: db.settings.seller.companyNameEn
    };
}
async function setupFirstOwner(data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        if (db.users.length > 0) {
            throw {
                status: 409,
                message: 'ระบบตั้งค่าบัญชีผู้ดูแลหลักเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ'
            };
        }
        const now = new Date().toISOString();
        const user = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            email: data.email.toLowerCase(),
            name: data.name,
            role: 'OWNER',
            title: data.title,
            passwordHash: hashPassword(data.password),
            isActive: true,
            createdAt: now,
            updatedAt: now
        };
        db.users.push(user);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor: {
                id: user.id,
                name: user.name,
                role: user.role
            },
            action: 'OWNER_ACCOUNT_CLAIMED',
            entityType: 'USER',
            entityId: user.id,
            entityLabel: user.email,
            statusAfter: 'ACTIVE',
            reason: 'ลงทะเบียนผู้ดูแลหลักคนแรกของระบบ'
        });
        const session = createSession(user.id);
        return {
            user: sanitizeUser(user),
            token: session.token,
            expiresAt: session.expiresAt
        };
    });
}
async function loginWithPassword(emailInput, password) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const email = emailInput.toLowerCase();
    const user = db.users.find((u)=>u.email === email);
    if (!user || !user.isActive || !verifyPassword(password, user.passwordHash)) {
        throw {
            status: 401,
            message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง หรือบัญชีถูกระงับการใช้งาน'
        };
    }
    const session = createSession(user.id);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((mutableDb)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(mutableDb, {
            actor: {
                id: user.id,
                name: user.name,
                role: user.role
            },
            action: 'USER_LOGIN',
            entityType: 'SESSION',
            entityId: user.id,
            entityLabel: user.email,
            statusAfter: 'AUTHENTICATED'
        });
    });
    return {
        user: sanitizeUser(user),
        token: session.token,
        expiresAt: session.expiresAt
    };
}
async function logoutToken(token, actor) {
    if (token) revokeSession(token);
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_LOGOUT',
            entityType: 'SESSION',
            entityId: actor.id,
            entityLabel: actor.email
        });
    });
}
function listUsers() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])().users.map(sanitizeUser);
}
async function createTeamUser(actor, data) {
    if (data.role === 'OWNER' && actor.role !== 'OWNER') {
        throw {
            status: 403,
            message: 'เฉพาะ OWNER เท่านั้นที่สามารถเพิ่มบัญชี OWNER ได้'
        };
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const email = data.email.toLowerCase();
        if (db.users.some((u)=>u.email === email)) {
            throw {
                status: 409,
                message: 'อีเมลนี้มีอยู่ในระบบแล้ว'
            };
        }
        const now = new Date().toISOString();
        const user = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            email,
            name: data.name,
            role: data.role,
            title: data.title,
            passwordHash: hashPassword(data.password),
            isActive: true,
            createdAt: now,
            updatedAt: now
        };
        db.users.push(user);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_CREATED',
            entityType: 'USER',
            entityId: user.id,
            entityLabel: `${user.name} (${user.email})`,
            statusAfter: user.role
        });
        return sanitizeUser(user);
    });
}
async function updateTeamUser(actor, targetId, data) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.users.find((u)=>u.id === targetId);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบผู้ใช้งานที่ระบุ'
        };
        if (target.role === 'OWNER' && actor.role !== 'OWNER') {
            throw {
                status: 403,
                message: 'เฉพาะ OWNER เท่านั้นที่แก้ไขสิทธิ์ OWNER ได้'
            };
        }
        if (data.role === 'OWNER' && actor.role !== 'OWNER') {
            throw {
                status: 403,
                message: 'เฉพาะ OWNER เท่านั้นที่แต่งตั้ง OWNER ได้'
            };
        }
        if (target.id === actor.id && data.isActive === false) {
            throw {
                status: 400,
                message: 'ไม่สามารถระงับบัญชีของตัวเองได้'
            };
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'USER_UPDATED',
            entityType: 'USER',
            entityId: target.id,
            entityLabel: `${target.name} (${target.email})`,
            statusBefore: beforeRole,
            statusAfter: `${target.role}${target.isActive ? '' : ' (DISABLED)'}`
        });
        return sanitizeUser(target);
    });
}
}),"[project]/src/modules/product/product.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createProduct",
    ()=>createProduct,
    "deleteProduct",
    ()=>deleteProduct,
    "listProducts",
    ()=>listProducts,
    "updateProduct",
    ()=>updateProduct
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/decimal.js/decimal.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
;
;
;
;
function listProducts(q = '') {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const term = q.trim().toLowerCase();
    if (!term) return db.products;
    return db.products.filter((p)=>p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
}
async function createProduct(actor, data) {
    const normalizedPrice = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](data.unitPrice).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toFixed(2);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        if (db.products.some((p)=>p.sku.toLowerCase() === data.sku.toLowerCase())) {
            throw {
                status: 409,
                message: 'รหัสสินค้า (SKU) นี้มีอยู่ในระบบแล้ว'
            };
        }
        const now = new Date().toISOString();
        const entity = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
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
            updatedAt: now
        };
        db.products.unshift(entity);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'PRODUCT_CREATED',
            entityType: 'PRODUCT',
            entityId: entity.id,
            entityLabel: `${entity.sku} ${entity.name}`,
            statusAfter: `${entity.unitPrice} THB`
        });
        return entity;
    });
}
async function updateProduct(actor, id, data) {
    const normalizedPrice = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](data.unitPrice).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toFixed(2);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.products.find((p)=>p.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบสินค้าที่ระบุ'
        };
        if (db.products.some((p)=>p.id !== id && p.sku.toLowerCase() === data.sku.toLowerCase())) {
            throw {
                status: 409,
                message: 'รหัสสินค้า (SKU) นี้ถูกใช้งานโดยรายการอื่นแล้ว'
            };
        }
        const before = {
            ...target
        };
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'PRODUCT_UPDATED',
            entityType: 'PRODUCT',
            entityId: target.id,
            entityLabel: `${target.sku} ${target.name}`,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, target, [
                'sku',
                'name',
                'unit',
                'unitPrice',
                'category',
                'isActive',
                'imageId'
            ])
        });
        return target;
    });
}
async function deleteProduct(actor, id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const idx = db.products.findIndex((p)=>p.id === id);
        if (idx === -1) throw {
            status: 404,
            message: 'ไม่พบสินค้าที่ระบุ'
        };
        const [removed] = db.products.splice(idx, 1);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'PRODUCT_DELETED',
            entityType: 'PRODUCT',
            entityId: removed.id,
            entityLabel: `${removed.sku} ${removed.name}`
        });
        return removed.id;
    });
}
}),"[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "calculateQuotationTotals",
    ()=>calculateQuotationTotals,
    "numberToThaiBahtText",
    ()=>numberToThaiBahtText,
    "toDecimalString",
    ()=>toDecimalString
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/decimal.js/decimal.mjs [app-route] (ecmascript)");
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].set({
    precision: 28,
    rounding: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP
});
const toDecimalString = (val, places = 2)=>val.toDecimalPlaces(places, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toFixed(places);
function numberToThaiBahtText(amountStr) {
    const dec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](amountStr).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    if (dec.isNegative()) return `ลบ${numberToThaiBahtText(dec.abs().toFixed(2))}`;
    if (dec.isZero()) return 'ศูนย์บาทถ้วน';
    const digitText = [
        'ศูนย์',
        'หนึ่ง',
        'สอง',
        'สาม',
        'สี่',
        'ห้า',
        'หก',
        'เจ็ด',
        'แปด',
        'เก้า'
    ];
    const unitText = [
        '',
        'สิบ',
        'ร้อย',
        'พัน',
        'หมื่น',
        'แสน',
        'ล้าน'
    ];
    const readIntegerGroup = (nStr)=>{
        const clean = nStr.replace(/^0+/, '');
        if (!clean) return '';
        let result = '';
        const len = clean.length;
        if (len > 6) {
            const high = clean.slice(0, len - 6);
            const low = clean.slice(len - 6);
            return `${readIntegerGroup(high)}ล้าน${readIntegerGroup(low)}`;
        }
        for(let i = 0; i < len; i += 1){
            const digit = Number.parseInt(clean[i], 10);
            const pos = len - i - 1;
            if (digit === 0) continue;
            if (pos === 0 && digit === 1 && len > 1) {
                result += 'เอ็ด';
            } else if (pos === 1 && digit === 2) {
                result += 'ยี่สิบ';
            } else if (pos === 1 && digit === 1) {
                result += 'สิบ';
            } else {
                result += digitText[digit] + unitText[pos];
            }
        }
        return result;
    };
    const [intPart, fracPart = '00'] = dec.toFixed(2).split('.');
    const bahtText = readIntegerGroup(intPart);
    const satangText = readIntegerGroup(fracPart);
    if (Number.parseInt(fracPart, 10) === 0) {
        return `${bahtText || 'ศูนย์'}บาทถ้วน`;
    }
    return `${bahtText || 'ศูนย์'}บาท${satangText}สตางค์`;
}
function calculateQuotationTotals(params) {
    const precision = params.roundingPrecision ?? 2;
    const taxRateDec = params.taxMode === 'EXEMPT' ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.taxRate).clamp(0, 100);
    let subtotalDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    let itemDiscountTotalDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    const computedItems = params.items.map((raw)=>{
        const qtyDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.qty);
        if (!qtyDec.isFinite() || qtyDec.lte(0)) {
            throw new Error(`จำนวนสินค้า "${raw.nameSnapshot}" ต้องมากกว่า 0`);
        }
        const unitPriceDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.unitPrice);
        if (!unitPriceDec.isFinite() || unitPriceDec.lt(0)) {
            throw new Error(`ราคาต่อหน่วยของ "${raw.nameSnapshot}" ต้องไม่ติดลบ`);
        }
        const discPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.discountPercent ?? 0).clamp(0, 100);
        const lineSubtotal = qtyDec.mul(unitPriceDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineDiscount = lineSubtotal.mul(discPctDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineTotal = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, lineSubtotal.minus(lineDiscount));
        subtotalDec = subtotalDec.plus(lineSubtotal);
        itemDiscountTotalDec = itemDiscountTotalDec.plus(lineDiscount);
        return {
            id: raw.id || params.generateId(),
            productId: raw.productId ?? null,
            skuSnapshot: raw.skuSnapshot.trim(),
            nameSnapshot: raw.nameSnapshot.trim(),
            descriptionSnapshot: (raw.descriptionSnapshot ?? '').trim(),
            unitSnapshot: raw.unitSnapshot.trim(),
            qty: qtyDec.toDecimalPlaces(4, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP).toString(),
            unitPrice: toDecimalString(unitPriceDec, precision),
            discountPercent: toDecimalString(discPctDec, 2),
            discountAmount: toDecimalString(lineDiscount, precision),
            lineSubtotal: toDecimalString(lineSubtotal, precision),
            lineTotal: toDecimalString(lineTotal, precision),
            imageId: raw.imageId ?? null
        };
    });
    const netAfterItemDiscount = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, subtotalDec.minus(itemDiscountTotalDec));
    const billPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.billDiscountPercent ?? 0).clamp(0, 100);
    const fixedBillDiscDec = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](params.billDiscountAmount ?? 0));
    let billDiscountDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
    if (billPctDec.gt(0)) {
        billDiscountDec = netAfterItemDiscount.mul(billPctDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    } else if (fixedBillDiscDec.gt(0)) {
        billDiscountDec = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].min(netAfterItemDiscount, fixedBillDiscDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
    }
    const netAfterAllDiscounts = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, netAfterItemDiscount.minus(billDiscountDec));
    let totalBeforeTaxDec;
    let taxAmountDec;
    let grandTotalDec;
    if (params.taxMode === 'EXEMPT' || taxRateDec.isZero()) {
        totalBeforeTaxDec = netAfterAllDiscounts;
        taxAmountDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
        grandTotalDec = netAfterAllDiscounts;
    } else if (params.taxMode === 'INCLUDED') {
        const divisor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](1).plus(taxRateDec.div(100));
        totalBeforeTaxDec = netAfterAllDiscounts.div(divisor).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        taxAmountDec = netAfterAllDiscounts.minus(totalBeforeTaxDec).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        grandTotalDec = netAfterAllDiscounts;
    } else {
        totalBeforeTaxDec = netAfterAllDiscounts;
        taxAmountDec = totalBeforeTaxDec.mul(taxRateDec).div(100).toDecimalPlaces(precision, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        grandTotalDec = totalBeforeTaxDec.plus(taxAmountDec);
    }
    const grandTotalStr = toDecimalString(grandTotalDec, precision);
    return {
        items: computedItems,
        subtotal: toDecimalString(subtotalDec, precision),
        itemDiscountTotal: toDecimalString(itemDiscountTotalDec, precision),
        billDiscountPercent: toDecimalString(billPctDec, 2),
        billDiscountAmount: toDecimalString(billDiscountDec, precision),
        totalBeforeTax: toDecimalString(totalBeforeTaxDec, precision),
        taxAmount: toDecimalString(taxAmountDec, precision),
        grandTotal: grandTotalStr,
        grandTotalThaiText: params.currency === 'THB' ? numberToThaiBahtText(grandTotalStr) : ''
    };
}
}),"[project]/src/modules/quotation/quotation.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "acceptQuotation",
    ()=>acceptQuotation,
    "approveQuotationAndSnapshot",
    ()=>approveQuotationAndSnapshot,
    "createQuotation",
    ()=>createQuotation,
    "enrichQuotation",
    ()=>enrichQuotation,
    "getDashboardSummary",
    ()=>getDashboardSummary,
    "getQuotationById",
    ()=>getQuotationById,
    "listQuotations",
    ()=>listQuotations,
    "returnQuotationToDraft",
    ()=>returnQuotationToDraft,
    "reviseQuotation",
    ()=>reviseQuotation,
    "submitQuotation",
    ()=>submitQuotation,
    "updateQuotation",
    ()=>updateQuotation
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)");
;
;
;
;
const sha256Json = (obj)=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(JSON.stringify(obj)).digest('hex');
function enrichQuotation(db, q) {
    const customer = db.customers.find((c)=>c.id === q.customerId) ?? null;
    const revisions = db.revisions.filter((r)=>r.quotationId === q.id || q.parentQuotationId && r.quotationId === q.parentQuotationId).sort((a, b)=>b.revisionNo - a.revisionNo);
    const documents = db.documents.filter((d)=>d.quotationId === q.id).sort((a, b)=>b.generatedAt.localeCompare(a.generatedAt));
    return {
        ...q,
        customer,
        grandTotalThaiText: q.currency === 'THB' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["numberToThaiBahtText"])(q.grandTotal) : '',
        revisions,
        documents
    };
}
function listQuotations(params) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const status = (params.status ?? '').trim();
    const q = (params.q ?? '').trim().toLowerCase();
    return db.quotations.filter((row)=>{
        if (status && status !== 'ALL' && row.status !== status) return false;
        if (q) {
            const cust = db.customers.find((c)=>c.id === row.customerId);
            return row.number.toLowerCase().includes(q) || (cust?.name.toLowerCase().includes(q) ?? false) || row.referencePo.toLowerCase().includes(q);
        }
        return true;
    }).sort((a, b)=>b.updatedAt.localeCompare(a.updatedAt)).map((row)=>({
            ...row,
            customerName: db.customers.find((c)=>c.id === row.customerId)?.name ?? '-',
            customerCode: db.customers.find((c)=>c.id === row.customerId)?.code ?? '-',
            itemCount: row.items.length
        }));
}
function getQuotationById(id) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const row = db.quotations.find((x)=>x.id === id);
    if (!row) throw {
        status: 404,
        message: 'ไม่พบใบเสนอราคาที่ระบุ'
    };
    return enrichQuotation(db, row);
}
async function createQuotation(actor, input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const customer = db.customers.find((c)=>c.id === input.customerId);
        if (!customer) throw {
            status: 400,
            message: 'ไม่พบข้อมูลลูกค้าที่เลือก'
        };
        const priced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
            items: input.items,
            taxMode: input.taxMode,
            taxRate: input.taxRate,
            billDiscountPercent: input.billDiscountPercent,
            billDiscountAmount: input.billDiscountAmount,
            currency: input.currency,
            roundingPrecision: db.settings.commercial.roundingPrecision,
            generateId: ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID()
        });
        const number = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["nextQuotationNumber"])(db, input.issueDate);
        const now = new Date().toISOString();
        const entity = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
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
            updatedAt: now
        };
        db.quotations.unshift(entity);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_CREATED',
            entityType: 'QUOTATION',
            entityId: entity.id,
            entityLabel: `${entity.number} (Rev.${entity.revisionNo})`,
            statusAfter: entity.status,
            reason: `สร้างใบเสนอราคาสำหรับ ${customer.name} ยอดรวม ${entity.grandTotal} ${entity.currency}`
        });
        return enrichQuotation(db, entity);
    });
}
async function updateQuotation(actor, id, input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.quotations.find((x)=>x.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคาที่ระบุ'
        };
        if (target.status !== 'DRAFT' && target.status !== 'PENDING_REVIEW') {
            throw {
                status: 409,
                message: `เอกสารอยู่ในสถานะ ${target.status} ถูกล็อกห้ามแก้ไขทับ กรุณาสร้าง Revision ใหม่แทน`
            };
        }
        const customer = db.customers.find((c)=>c.id === input.customerId);
        if (!customer) throw {
            status: 400,
            message: 'ไม่พบข้อมูลลูกค้าที่เลือก'
        };
        const priced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
            items: input.items,
            taxMode: input.taxMode,
            taxRate: input.taxRate,
            billDiscountPercent: input.billDiscountPercent,
            billDiscountAmount: input.billDiscountAmount,
            currency: input.currency,
            roundingPrecision: db.settings.commercial.roundingPrecision,
            generateId: ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID()
        });
        const before = {
            customerId: target.customerId,
            currency: target.currency,
            taxMode: target.taxMode,
            taxRate: target.taxRate,
            grandTotal: target.grandTotal,
            itemCount: target.items.length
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
            itemCount: target.items.length
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_UPDATED',
            entityType: 'QUOTATION',
            entityId: target.id,
            entityLabel: `${target.number} (Rev.${target.revisionNo})`,
            statusBefore: target.status,
            statusAfter: target.status,
            changes: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["diffFields"])(before, after, [
                'customerId',
                'currency',
                'taxMode',
                'taxRate',
                'grandTotal',
                'itemCount'
            ])
        });
        return enrichQuotation(db, target);
    });
}
async function submitQuotation(actor, id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.quotations.find((x)=>x.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคา'
        };
        if (target.status !== 'DRAFT') {
            throw {
                status: 409,
                message: `ไม่สามารถส่งตรวจสอบได้จากสถานะ ${target.status}`
            };
        }
        if (target.items.length === 0) {
            throw {
                status: 400,
                message: 'ต้องมีรายการสินค้าอย่างน้อย 1 รายการก่อนส่งตรวจสอบ'
            };
        }
        target.status = 'PENDING_REVIEW';
        target.submittedAt = new Date().toISOString();
        target.updatedAt = target.submittedAt;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_SUBMITTED_FOR_REVIEW',
            entityType: 'QUOTATION',
            entityId: target.id,
            entityLabel: `${target.number} (Rev.${target.revisionNo})`,
            statusBefore: 'DRAFT',
            statusAfter: 'PENDING_REVIEW',
            reason: 'ส่งให้ Admin/Owner ตรวจสอบรายละเอียดก่อนอนุมัติ'
        });
        return enrichQuotation(db, target);
    });
}
async function returnQuotationToDraft(actor, id, reason) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.quotations.find((x)=>x.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคา'
        };
        if (target.status !== 'PENDING_REVIEW') {
            throw {
                status: 409,
                message: `ไม่สามารถส่งกลับเป็น Draft ได้จากสถานะ ${target.status}`
            };
        }
        target.status = 'DRAFT';
        target.updatedAt = new Date().toISOString();
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_RETURNED_TO_DRAFT',
            entityType: 'QUOTATION',
            entityId: target.id,
            entityLabel: `${target.number} (Rev.${target.revisionNo})`,
            statusBefore: 'PENDING_REVIEW',
            statusAfter: 'DRAFT',
            reason: (reason ?? '').trim().slice(0, 300) || 'ส่งกลับเพื่อปรับปรุงรายละเอียด'
        });
        return enrichQuotation(db, target);
    });
}
async function approveQuotationAndSnapshot(actor, id, reason) {
    const note = (reason ?? '').trim().slice(0, 300) || 'ตรวจสอบรายการ จำนวน ราคา ส่วนลด และภาษีเรียบร้อยแล้ว';
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.quotations.find((x)=>x.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคา'
        };
        if (target.status !== 'PENDING_REVIEW') {
            throw {
                status: 409,
                message: `ต้องอยู่ในสถานะ PENDING_REVIEW ก่อนอนุมัติ (สถานะปัจจุบัน: ${target.status})`
            };
        }
        const customer = db.customers.find((c)=>c.id === target.customerId);
        if (!customer) throw {
            status: 400,
            message: 'ไม่พบข้อมูลลูกค้าสำหรับสร้าง Snapshot'
        };
        const priced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
            items: target.items,
            taxMode: target.taxMode,
            taxRate: target.taxRate,
            billDiscountPercent: target.billDiscountPercent,
            billDiscountAmount: target.billDiscountAmount,
            currency: target.currency,
            roundingPrecision: db.settings.commercial.roundingPrecision,
            generateId: ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID()
        });
        const now = new Date().toISOString();
        const snapshot = {
            quotationId: target.id,
            quotationNumber: target.number,
            revisionNo: target.revisionNo,
            issueDate: target.issueDate,
            validUntil: target.validUntil,
            currency: target.currency,
            taxMode: target.taxMode,
            taxRate: target.taxRate,
            seller: {
                ...db.settings.seller
            },
            customer: {
                id: customer.id,
                code: customer.code,
                name: customer.name,
                contactName: customer.contactName,
                email: customer.email,
                phone: customer.phone,
                address: customer.address,
                taxId: customer.taxId,
                branch: customer.branch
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
            approvedAt: now
        };
        const checksum = sha256Json(snapshot);
        const revision = {
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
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
            reason: note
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_APPROVED_SNAPSHOT',
            entityType: 'QUOTATION',
            entityId: target.id,
            entityLabel: `${target.number} (Rev.${target.revisionNo})`,
            statusBefore: 'PENDING_REVIEW',
            statusAfter: 'APPROVED',
            reason: `${note} [SHA-256: ${checksum.slice(0, 12)}...]`
        });
        return {
            quotation: enrichQuotation(db, target),
            revision
        };
    });
}
async function acceptQuotation(actor, id, evidence) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const target = db.quotations.find((x)=>x.id === id);
        if (!target) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคา'
        };
        if (target.status !== 'GENERATED') {
            throw {
                status: 409,
                message: 'ต้องสร้างเอกสาร PDF สำเร็จ (GENERATED) ก่อนบันทึกการยอมรับจากลูกค้า'
            };
        }
        const now = new Date().toISOString();
        target.status = 'ACCEPTED';
        target.acceptedAt = now;
        target.acceptanceEvidence = evidence;
        target.updatedAt = now;
        if (target.latestRevisionId) {
            const rev = db.revisions.find((r)=>r.id === target.latestRevisionId);
            if (rev) {
                rev.status = 'ACCEPTED';
                rev.acceptedAt = now;
                rev.acceptanceEvidence = evidence;
            }
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'CUSTOMER_ACCEPTED_REVISION',
            entityType: 'QUOTATION',
            entityId: target.id,
            entityLabel: `${target.number} (Rev.${target.revisionNo})`,
            statusBefore: 'GENERATED',
            statusAfter: 'ACCEPTED',
            reason: `หลักฐานการตอบรับ: ${evidence}`
        });
        return enrichQuotation(db, target);
    });
}
async function reviseQuotation(actor, id) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        const original = db.quotations.find((x)=>x.id === id);
        if (!original) throw {
            status: 404,
            message: 'ไม่พบใบเสนอราคา'
        };
        if (original.status === 'DRAFT' || original.status === 'PENDING_REVIEW') {
            throw {
                status: 409,
                message: 'เอกสารฉบับร่างหรือรอตรวจสอบสามารถแก้ไขได้โดยตรง ไม่ต้องสร้าง Revision ใหม่'
            };
        }
        if (original.status === 'SUPERSEDED') {
            throw {
                status: 409,
                message: 'เอกสารนี้ถูกแทนที่ด้วย Revision ใหม่แล้ว กรุณาเปิดดูฉบับล่าสุด'
            };
        }
        const now = new Date().toISOString();
        const beforeStatus = original.status;
        original.status = 'SUPERSEDED';
        original.updatedAt = now;
        if (original.latestRevisionId) {
            const oldRev = db.revisions.find((r)=>r.id === original.latestRevisionId);
            if (oldRev && oldRev.status !== 'ACCEPTED') oldRev.status = 'SUPERSEDED';
        }
        const newRevNo = original.revisionNo + 1;
        const newQuotation = {
            ...original,
            id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            revisionNo: newRevNo,
            parentQuotationId: original.parentQuotationId ?? original.id,
            status: 'DRAFT',
            items: original.items.map((item)=>({
                    ...item,
                    id: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID()
                })),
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
            updatedAt: now
        };
        db.quotations.unshift(newQuotation);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'QUOTATION_REVISION_CREATED',
            entityType: 'QUOTATION',
            entityId: newQuotation.id,
            entityLabel: `${newQuotation.number} (Rev.${newRevNo})`,
            statusBefore: beforeStatus,
            statusAfter: 'DRAFT',
            reason: `สร้าง Revision ใหม่จาก Rev.${original.revisionNo} (ฉบับเดิมเปลี่ยนเป็น SUPERSEDED อ่านย้อนหลังได้)`
        });
        return enrichQuotation(db, newQuotation);
    });
}
function getDashboardSummary() {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const activeQuotations = db.quotations.filter((q)=>q.status !== 'SUPERSEDED');
    const countByStatus = {
        DRAFT: 0,
        PENDING_REVIEW: 0,
        APPROVED: 0,
        GENERATED: 0,
        ACCEPTED: 0,
        FAILED: 0,
        SUPERSEDED: db.quotations.filter((q)=>q.status === 'SUPERSEDED').length
    };
    let totalPipelineThb = 0;
    let approvedValueThb = 0;
    for (const q of activeQuotations){
        if (q.status in countByStatus) {
            countByStatus[q.status] += 1;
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
            countByStatus
        },
        recentQuotations: db.quotations.slice().sort((a, b)=>b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6).map((q)=>({
                id: q.id,
                number: q.number,
                revisionNo: q.revisionNo,
                customerName: db.customers.find((c)=>c.id === q.customerId)?.name ?? '-',
                status: q.status,
                currency: q.currency,
                grandTotal: q.grandTotal,
                updatedAt: q.updatedAt
            })),
        recentAuditLogs: db.auditLogs.slice(0, 6),
        seller: db.settings.seller,
        commercial: db.settings.commercial
    };
}
}),"[project]/src/modules/shared/http.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getBearerTokenFromHeaders",
    ()=>getBearerTokenFromHeaders,
    "handleServiceError",
    ()=>handleServiceError,
    "jsonError",
    ()=>jsonError,
    "jsonOk",
    ()=>jsonOk
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
function jsonOk(data, status = 200) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data, {
        status,
        headers: {
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'no-store'
        }
    });
}
function jsonError(error, status = 400) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error
    }, {
        status,
        headers: {
            'X-Content-Type-Options': 'nosniff',
            'Cache-Control': 'no-store'
        }
    });
}
function getBearerTokenFromHeaders(headers) {
    const authHeader = headers.get('authorization') ?? '';
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice('Bearer '.length).trim();
    return token || null;
}
function handleServiceError(err, fallback = 'เกิดข้อผิดพลาดภายในระบบ') {
    if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
        const status = Number(err.status) || 400;
        const message = String(err.message) || fallback;
        return jsonError(message, status);
    }
    console.error('API route error:', err);
    return jsonError(fallback, 500);
}
}),"[project]/src/modules/shared/seed.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_AI_PROVIDER",
    ()=>DEFAULT_AI_PROVIDER,
    "DEFAULT_COMMERCIAL",
    ()=>DEFAULT_COMMERCIAL,
    "DEFAULT_GOOGLE_DRIVE",
    ()=>DEFAULT_GOOGLE_DRIVE,
    "DEFAULT_SELLER",
    ()=>DEFAULT_SELLER,
    "createInitialSeedData",
    ()=>createInitialSeedData
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)");
;
;
;
const DEFAULT_SELLER = {
    companyNameTh: 'บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด',
    companyNameEn: 'Northtech Solutions Co., Ltd.',
    taxId: '0105568012345',
    branch: 'สำนักงานใหญ่ (00000)',
    address: '88/19 อาคารสาทร สแควร์ ชั้น 14 ถนนสาทรเหนือ แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
    phone: '02-104-8890',
    email: 'sales@northtech-solutions.co.th',
    website: 'www.northtech-solutions.co.th',
    bankName: 'ธนาคารกสิกรไทย (KBANK)',
    bankBranch: 'สาขาสาทร สแควร์',
    bankAccountName: 'บจก. นอร์ธเทค โซลูชั่นส์',
    bankAccountNumber: '084-2-91542-8',
    signatoryName: 'ธนากร วรวัฒนกุล',
    signatoryTitle: 'กรรมการผู้จัดการ / ผู้มีอำนาจลงนาม',
    logoImageId: null
};
const DEFAULT_COMMERCIAL = {
    defaultCurrency: 'THB',
    defaultTaxMode: 'EXCLUDED',
    defaultTaxRate: '7.00',
    defaultValidityDays: 30,
    defaultPaymentTerms: 'มัดจำ 30% เมื่อยืนยันใบสั่งซื้อ และชำระส่วนที่เหลือ 70% เครดิต 30 วันหลังส่งมอบ',
    defaultDeliveryTerms: 'จัดส่งและติดตั้งภายใน 7–14 วันทำการ นับจากวันที่ได้รับใบสั่งซื้อและชำระมัดจำ',
    defaultRemarks: 'ราคานี้ยังไม่รวมค่าขนส่งต่างจังหวัด (หากมี) และการรับประกันสินค้าเป็นไปตามเงื่อนไขผู้ผลิต 1 ปีเต็ม',
    numberPrefix: 'QT',
    roundingPrecision: 2,
    exchangeRates: {
        THB: '1.0000',
        USD: '34.5000',
        EUR: '37.2500',
        JPY: '0.2300'
    }
};
const DEFAULT_GOOGLE_DRIVE = {
    mode: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientId && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.hasClientSecret ? 'GOOGLE_DRIVE_PRIVATE' : 'PRIVATE_LOCAL_ADAPTER',
    driveType: 'SHARED_DRIVE',
    folderId: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].googleDrive.defaultFolderId || '1A_PrivateQuotationAssets_FolderRef',
    folderName: 'AutoQuote-Private-Storage',
    connectedEmail: '',
    pickerConfigured: true,
    enforcePrivateOnly: true,
    updatedAt: new Date().toISOString(),
    updatedBy: 'System Default'
};
const DEFAULT_AI_PROVIDER = {
    provider: 'GEMINI',
    extractionModel: 'gemini-helium',
    transcriptionModel: 'gemini-3.5-transcribe',
    baseUrl: '',
    updatedAt: new Date().toISOString(),
    updatedBy: 'System Default'
};
const sha256Json = (obj)=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].createHash('sha256').update(JSON.stringify(obj)).digest('hex');
function createInitialSeedData() {
    const now = new Date('2026-12-26T02:00:00.000Z').toISOString();
    const makeId = ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID();
    const customers = [
        {
            id: 'cust-siam-mfg',
            code: 'CUS-0001',
            name: 'บริษัท สยาม แมนูแฟคเจอริ่ง จำกัด (มหาชน)',
            contactName: 'คุณพิมพ์ชนก อัครเดช',
            email: 'pimchanok@siam-mfg.co.th',
            phone: '02-689-4100',
            address: '215 นิคมอุตสาหกรรมบางปู ซอย 5 ต.แพรกษา อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10280',
            taxId: '0107542000189',
            branch: 'สำนักงานใหญ่',
            notes: 'ลูกค้ากลุ่มโรงงาน วางบิลทุกวันที่ 25 ของเดือน',
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'cust-bangkok-logistic',
            code: 'CUS-0002',
            name: 'บริษัท บางกอก โลจิสติกส์ แอนด์ แวร์เฮาส์ จำกัด',
            contactName: 'คุณวิชัย ศิริพงษ์',
            email: 'wichai@bkk-logistics.co.th',
            phone: '02-312-9055',
            address: '99/4 ถ.บางนา-ตราด กม.19 ต.บางโฉลง อ.บางพลี จ.สมุทรปราการ 10540',
            taxId: '0115561004521',
            branch: 'สำนักงานใหญ่',
            notes: 'ต้องการใบเสนอราคาแยกหมวดอุปกรณ์และค่าติดตั้ง',
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'cust-andaman-hotel',
            code: 'CUS-0003',
            name: 'บริษัท อันดามัน รีสอร์ท กรุ๊ป จำกัด',
            contactName: 'คุณณัฐธิดา จันทรา',
            email: 'procurement@andamanresort.co.th',
            phone: '076-340-112',
            address: '142 ถ.ทวีวงศ์ ต.ป่าตอง อ.กะทู้ จ.ภูเก็ต 83150',
            taxId: '0835559008712',
            branch: 'สาขาที่ 00001 (ป่าตอง)',
            notes: 'ประสานงานทีมจัดซื้อก่อนส่งเอกสารตัวจริง',
            createdAt: now,
            updatedAt: now
        }
    ];
    const products = [
        {
            id: 'prod-srv-r750',
            sku: 'NT-SRV-201',
            name: 'ชุดเซิร์ฟเวอร์องค์กร Rack 2U Enterprise',
            description: 'Dual Xeon Silver 16-Core, RAM 64GB ECC, NVMe RAID1 1.92TBx2, Redundant PSU 800W',
            unit: 'ชุด',
            unitPrice: '148500.00',
            category: 'โครงสร้างพื้นฐาน IT',
            imageId: null,
            iconKey: 'server',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-sw-48p',
            sku: 'NT-NET-108',
            name: 'Managed Switch L3 48-Port PoE+ (10G Uplink)',
            description: 'พอร์ต Gigabit PoE+ 48 ช่อง พร้อม 4x SFP+ 10Gbps, รับประกันฮาร์ดแวร์ 3 ปี',
            unit: 'เครื่อง',
            unitPrice: '32900.00',
            category: 'ระบบเครือข่าย',
            imageId: null,
            iconKey: 'network',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-ups-6kva',
            sku: 'NT-PWR-305',
            name: 'เครื่องสำรองไฟฟ้า Online UPS 6kVA / 5.4kW',
            description: 'True Online Double Conversion พร้อม SNMP Card สำหรับแจ้งเตือนผ่านเครือข่าย',
            unit: 'เครื่อง',
            unitPrice: '45000.00',
            category: 'ระบบไฟฟ้าสำรอง',
            imageId: null,
            iconKey: 'power',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-ap-wifi6',
            sku: 'NT-WLS-042',
            name: 'Industrial Access Point Wi-Fi 6 AX3000',
            description: 'มาตรฐานกันฝุ่นกันน้ำ IP67 รองรับคลื่น 2.4/5GHz เหมาะสำหรับคลังสินค้าและโรงงาน',
            unit: 'จุด',
            unitPrice: '9800.00',
            category: 'ระบบเครือข่าย',
            imageId: null,
            iconKey: 'wifi',
            isActive: true,
            createdAt: now,
            updatedAt: now
        },
        {
            id: 'prod-svc-install',
            sku: 'NT-SVC-001',
            name: 'บริการติดตั้ง ทดสอบระบบ และอบรมผู้ใช้งาน',
            description: 'ทีมวิศวกรเข้าติดตั้งหน้างาน เดินสาย จัด Rack ตั้งค่า VLAN และส่งมอบคู่มือ',
            unit: 'งาน',
            unitPrice: '28000.00',
            category: 'บริการวิชาชีพ',
            imageId: null,
            iconKey: 'service',
            isActive: true,
            createdAt: now,
            updatedAt: now
        }
    ];
    const calc1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[0].id,
                skuSnapshot: products[0].sku,
                nameSnapshot: products[0].name,
                descriptionSnapshot: products[0].description,
                unitSnapshot: products[0].unit,
                qty: 1,
                unitPrice: products[0].unitPrice,
                discountPercent: 5
            },
            {
                productId: products[2].id,
                skuSnapshot: products[2].sku,
                nameSnapshot: products[2].name,
                descriptionSnapshot: products[2].description,
                unitSnapshot: products[2].unit,
                qty: 1,
                unitPrice: products[2].unitPrice,
                discountPercent: 0
            },
            {
                productId: products[4].id,
                skuSnapshot: products[4].sku,
                nameSnapshot: products[4].name,
                descriptionSnapshot: products[4].description,
                unitSnapshot: products[4].unit,
                qty: 1,
                unitPrice: products[4].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 0,
        currency: 'THB',
        generateId: makeId
    });
    const q1Id = 'qt-seed-0001';
    const rev1Id = 'rev-seed-0001';
    const doc1Id = 'doc-seed-0001';
    const snapshot1 = {
        quotationId: q1Id,
        quotationNumber: 'QT2026120001',
        revisionNo: 1,
        issueDate: '2026-12-20',
        validUntil: '2027-01-19',
        currency: 'THB',
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        seller: DEFAULT_SELLER,
        customer: {
            id: customers[0].id,
            code: customers[0].code,
            name: customers[0].name,
            contactName: customers[0].contactName,
            email: customers[0].email,
            phone: customers[0].phone,
            address: customers[0].address,
            taxId: customers[0].taxId,
            branch: customers[0].branch
        },
        items: calc1.items,
        subtotal: calc1.subtotal,
        itemDiscountTotal: calc1.itemDiscountTotal,
        billDiscountPercent: calc1.billDiscountPercent,
        billDiscountAmount: calc1.billDiscountAmount,
        totalBeforeTax: calc1.totalBeforeTax,
        taxAmount: calc1.taxAmount,
        grandTotal: calc1.grandTotal,
        grandTotalThaiText: calc1.grandTotalThaiText,
        paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
        deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
        remarks: DEFAULT_COMMERCIAL.defaultRemarks,
        approvedById: 'system-seed',
        approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
        approvedAt: '2026-12-20T09:15:00.000Z'
    };
    const checksum1 = sha256Json(snapshot1);
    const revisions = [
        {
            id: rev1Id,
            quotationId: q1Id,
            revisionNo: 1,
            status: 'APPROVED',
            snapshot: snapshot1,
            snapshotChecksum: checksum1,
            approvedById: 'system-seed',
            approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            approvedAt: '2026-12-20T09:15:00.000Z',
            acceptedAt: null,
            acceptanceEvidence: null,
            reason: 'อนุมัติเอกสารตัวอย่างเริ่มต้น'
        }
    ];
    const documents = [
        {
            id: doc1Id,
            quotationId: q1Id,
            revisionId: rev1Id,
            revisionNo: 1,
            fileName: 'QT2026120001_Rev1.pdf',
            mimeType: 'application/pdf',
            checksum: checksum1,
            storageProvider: 'PRIVATE_LOCAL',
            storageKey: 'snapshot:rev-seed-0001',
            generatedById: 'system-seed',
            generatedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            generatedAt: '2026-12-20T09:15:10.000Z'
        }
    ];
    const calc2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[1].id,
                skuSnapshot: products[1].sku,
                nameSnapshot: products[1].name,
                descriptionSnapshot: products[1].description,
                unitSnapshot: products[1].unit,
                qty: 2,
                unitPrice: products[1].unitPrice,
                discountPercent: 3
            },
            {
                productId: products[3].id,
                skuSnapshot: products[3].sku,
                nameSnapshot: products[3].name,
                descriptionSnapshot: products[3].description,
                unitSnapshot: products[3].unit,
                qty: 12,
                unitPrice: products[3].unitPrice,
                discountPercent: 5
            },
            {
                productId: products[4].id,
                skuSnapshot: products[4].sku,
                nameSnapshot: products[4].name,
                descriptionSnapshot: products[4].description,
                unitSnapshot: products[4].unit,
                qty: 1,
                unitPrice: products[4].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 2,
        currency: 'THB',
        generateId: makeId
    });
    const calc3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: [
            {
                productId: products[3].id,
                skuSnapshot: products[3].sku,
                nameSnapshot: products[3].name,
                descriptionSnapshot: products[3].description,
                unitSnapshot: products[3].unit,
                qty: 8,
                unitPrice: products[3].unitPrice,
                discountPercent: 0
            }
        ],
        taxMode: 'EXCLUDED',
        taxRate: '7.00',
        billDiscountPercent: 0,
        currency: 'THB',
        generateId: makeId
    });
    const quotations = [
        {
            id: q1Id,
            number: 'QT2026120001',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[0].id,
            status: 'GENERATED',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc1.billDiscountPercent,
            billDiscountAmount: calc1.billDiscountAmount,
            subtotal: calc1.subtotal,
            itemDiscountTotal: calc1.itemDiscountTotal,
            totalBeforeTax: calc1.totalBeforeTax,
            taxAmount: calc1.taxAmount,
            grandTotal: calc1.grandTotal,
            issueDate: '2026-12-20',
            validUntil: '2027-01-19',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: DEFAULT_COMMERCIAL.defaultRemarks,
            referencePo: 'PR-SMF-2026-089',
            items: calc1.items,
            latestRevisionId: rev1Id,
            latestDocumentId: doc1Id,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: '2026-12-20T09:00:00.000Z',
            approvedById: 'system-seed',
            approvedByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            approvedAt: '2026-12-20T09:15:00.000Z',
            createdAt: '2026-12-20T08:40:00.000Z',
            updatedAt: '2026-12-20T09:15:10.000Z'
        },
        {
            id: 'qt-seed-0002',
            number: 'QT2026120002',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[1].id,
            status: 'PENDING_REVIEW',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc2.billDiscountPercent,
            billDiscountAmount: calc2.billDiscountAmount,
            subtotal: calc2.subtotal,
            itemDiscountTotal: calc2.itemDiscountTotal,
            totalBeforeTax: calc2.totalBeforeTax,
            taxAmount: calc2.taxAmount,
            grandTotal: calc2.grandTotal,
            issueDate: '2026-12-24',
            validUntil: '2027-01-23',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: 'รวมอุปกรณ์ติดตั้งในอาคารคลังสินค้า A และ B',
            referencePo: 'RFQ-BKKL-441',
            items: calc2.items,
            latestRevisionId: null,
            latestDocumentId: null,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: '2026-12-24T10:30:00.000Z',
            approvedById: null,
            approvedByName: null,
            approvedAt: null,
            createdAt: '2026-12-24T09:45:00.000Z',
            updatedAt: '2026-12-24T10:30:00.000Z'
        },
        {
            id: 'qt-seed-0003',
            number: 'QT2026120003',
            revisionNo: 1,
            parentQuotationId: null,
            customerId: customers[2].id,
            status: 'DRAFT',
            currency: 'THB',
            taxMode: 'EXCLUDED',
            taxRate: '7.00',
            billDiscountPercent: calc3.billDiscountPercent,
            billDiscountAmount: calc3.billDiscountAmount,
            subtotal: calc3.subtotal,
            itemDiscountTotal: calc3.itemDiscountTotal,
            totalBeforeTax: calc3.totalBeforeTax,
            taxAmount: calc3.taxAmount,
            grandTotal: calc3.grandTotal,
            issueDate: '2026-12-26',
            validUntil: '2027-01-25',
            paymentTerms: DEFAULT_COMMERCIAL.defaultPaymentTerms,
            deliveryTerms: DEFAULT_COMMERCIAL.defaultDeliveryTerms,
            remarks: 'รอทีมวิศวกรยืนยันจำนวนจุดติดตั้งเพิ่มเติมบริเวณสระว่ายน้ำ',
            referencePo: '',
            items: calc3.items,
            latestRevisionId: null,
            latestDocumentId: null,
            acceptedAt: null,
            acceptanceEvidence: null,
            failureReason: null,
            createdById: 'system-seed',
            createdByName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            submittedAt: null,
            approvedById: null,
            approvedByName: null,
            approvedAt: null,
            createdAt: '2026-12-26T01:30:00.000Z',
            updatedAt: '2026-12-26T01:30:00.000Z'
        }
    ];
    const auditLogs = [
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'SYSTEM_SEEDED',
            entityType: 'SYSTEM',
            entityId: 'bootstrap',
            entityLabel: 'ตั้งค่าข้อมูลเริ่มต้น บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด (THB / VAT 7%)',
            statusBefore: null,
            statusAfter: 'READY',
            reason: 'สร้างข้อมูลบริษัทผู้ขาย สกุลเงินบาท อัตราภาษี 7% และเอกสารตัวอย่าง',
            changes: null,
            createdAt: now
        },
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'QUOTATION_APPROVED_SNAPSHOT',
            entityType: 'QUOTATION',
            entityId: q1Id,
            entityLabel: 'QT2026120001 (Rev.1)',
            statusBefore: 'PENDING_REVIEW',
            statusAfter: 'APPROVED',
            reason: 'ยืนยันรายละเอียดและสร้าง Immutable Snapshot',
            changes: null,
            createdAt: '2026-12-20T09:15:00.000Z'
        },
        {
            id: makeId(),
            actorId: 'system-seed',
            actorName: 'ผู้ดูแลระบบ (ตัวอย่าง)',
            actorRole: 'OWNER',
            action: 'DOCUMENT_GENERATED',
            entityType: 'QUOTATION_DOCUMENT',
            entityId: doc1Id,
            entityLabel: 'QT2026120001_Rev1.pdf',
            statusBefore: 'APPROVED',
            statusAfter: 'GENERATED',
            reason: 'สร้างไฟล์เอกสารจาก Immutable Approved Snapshot',
            changes: null,
            createdAt: '2026-12-20T09:15:10.000Z'
        }
    ];
    return {
        version: 1,
        users: [],
        customers,
        products,
        files: [],
        quotations,
        revisions,
        documents,
        sequences: [
            {
                periodYYYYMM: '202612',
                lastNumber: 3
            }
        ],
        auditLogs,
        settings: {
            seller: DEFAULT_SELLER,
            commercial: DEFAULT_COMMERCIAL,
            googleDrive: DEFAULT_GOOGLE_DRIVE,
            aiProvider: DEFAULT_AI_PROVIDER
        }
    };
}
}),"[project]/src/modules/shared/store.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "loadDb",
    ()=>loadDb,
    "nextCustomerCode",
    ()=>nextCustomerCode,
    "nextQuotationNumber",
    ()=>nextQuotationNumber,
    "withDbTransaction",
    ()=>withDbTransaction
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/config/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/seed.ts [app-route] (ecmascript)");
;
;
;
;
const DB_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir, 'quotation-db.json');
function ensureDirs() {
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir)) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].dataDir, {
            recursive: true
        });
    }
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].privateStorageDir)) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$config$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverEnv"].privateStorageDir, {
            recursive: true
        });
    }
}
function loadDb() {
    if (globalThis._autoQuoteDbCache) return globalThis._autoQuoteDbCache;
    ensureDirs();
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(DB_FILE)) {
        try {
            const raw = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].readFileSync(DB_FILE, 'utf8');
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && Array.isArray(parsed.quotations)) {
                if (!parsed.settings.aiProvider) {
                    parsed.settings.aiProvider = {
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DEFAULT_AI_PROVIDER"]
                    };
                }
                globalThis._autoQuoteDbCache = parsed;
                return parsed;
            }
        } catch (err) {
            console.error('Failed to load DB snapshot, reinitializing:', err);
        }
    }
    const initial = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$seed$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createInitialSeedData"])();
    persistSync(initial);
    globalThis._autoQuoteDbCache = initial;
    return initial;
}
function persistSync(data) {
    ensureDirs();
    const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
    __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf8');
    __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].renameSync(tmpFile, DB_FILE);
}
async function withDbTransaction(mutator) {
    const prev = globalThis._autoQuoteWriteQueue ?? Promise.resolve();
    let release;
    globalThis._autoQuoteWriteQueue = new Promise((resolve)=>{
        release = resolve;
    });
    await prev;
    try {
        const db = loadDb();
        const result = await mutator(db);
        persistSync(db);
        return result;
    } finally{
        release();
    }
}
function nextQuotationNumber(db, issueDate) {
    const prefix = (db.settings.commercial.numberPrefix || 'QT').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'QT';
    const periodMatch = /^(\d{4})-(\d{2})/.exec(issueDate);
    const now = new Date();
    const periodYYYYMM = periodMatch ? `${periodMatch[1]}${periodMatch[2]}` : `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    let seq = db.sequences.find((s)=>s.periodYYYYMM === periodYYYYMM);
    if (!seq) {
        seq = {
            periodYYYYMM,
            lastNumber: 0
        };
        db.sequences.push(seq);
    }
    seq.lastNumber += 1;
    return `${prefix}${periodYYYYMM}${String(seq.lastNumber).padStart(4, '0')}`;
}
function nextCustomerCode(db) {
    const maxNum = db.customers.reduce((max, c)=>{
        const m = /^CUS-(\d+)$/.exec(c.code);
        const val = m ? Number.parseInt(m[1], 10) : 0;
        return val > max ? val : max;
    }, 0);
    return `CUS-${String(maxNum + 1).padStart(4, '0')}`;
}
}),"[project]/src/modules/voice-quotation/voice-quotation.matcher.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "matchTranscriptToCatalog",
    ()=>matchTranscriptToCatalog
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/decimal.js/decimal.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.registry.ts [app-route] (ecmascript)");
;
;
;
const EXTRACTION_JSON_SCHEMA = {
    type: 'object',
    properties: {
        customerId: {
            type: 'string',
            nullable: true,
            description: 'Exact customer id from the catalog list, or null if not mentioned or uncertain.'
        },
        spokenCustomerText: {
            type: 'string',
            description: 'Customer name phrase spoken by the user, or empty string.'
        },
        customerConfidence: {
            type: 'number',
            description: 'Confidence score from 0 to 1 for the customer match.'
        },
        candidateCustomerIds: {
            type: 'array',
            items: {
                type: 'string'
            },
            description: 'Up to 3 possible customer IDs from the catalog if ambiguous.'
        },
        remarks: {
            type: 'string',
            description: 'Optional quotation remarks/delivery notes extracted from speech.'
        },
        referencePo: {
            type: 'string',
            description: 'Optional reference PO or project code mentioned in speech.'
        },
        items: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    spokenText: {
                        type: 'string',
                        description: 'Original phrase describing this item from the transcript.'
                    },
                    productId: {
                        type: 'string',
                        nullable: true,
                        description: 'Exact product id from the catalog, or null if unmatched/ambiguous.'
                    },
                    qty: {
                        type: 'number',
                        description: 'Positive numeric quantity. Convert Thai number words (เช่น สิบห้า = 15, สอง = 2). Default to 1 if omitted.'
                    },
                    discountPercent: {
                        type: 'number',
                        description: 'Optional item discount percentage (0-100), default 0.'
                    },
                    matchStatus: {
                        type: 'string',
                        enum: [
                            'MATCHED',
                            'AMBIGUOUS',
                            'UNMATCHED'
                        ]
                    },
                    confidence: {
                        type: 'number',
                        description: 'Match confidence between 0 and 1.'
                    },
                    note: {
                        type: 'string',
                        description: 'Brief Thai explanation if ambiguous, unmatched, or assumed qty=1.'
                    },
                    candidateProductIds: {
                        type: 'array',
                        items: {
                            type: 'string'
                        },
                        description: 'Up to 3 possible catalog product IDs when ambiguous.'
                    }
                },
                required: [
                    'spokenText',
                    'productId',
                    'qty',
                    'matchStatus',
                    'confidence'
                ]
            }
        },
        warnings: {
            type: 'array',
            items: {
                type: 'string'
            },
            description: 'Brief Thai warnings about missing details or assumptions.'
        }
    },
    required: [
        'customerId',
        'items',
        'warnings'
    ]
};
async function matchTranscriptToCatalog(params) {
    const activeProducts = params.products.filter((p)=>p.isActive);
    const productById = new Map(activeProducts.map((p)=>[
            p.id,
            p
        ]));
    const customerById = new Map(params.customers.map((c)=>[
            c.id,
            c
        ]));
    const compactProducts = activeProducts.map((p)=>({
            id: p.id,
            sku: p.sku,
            name: p.name,
            unit: p.unit,
            category: p.category
        }));
    const compactCustomers = params.customers.map((c)=>({
            id: c.id,
            code: c.code,
            name: c.name,
            contactName: c.contactName
        }));
    const hintedCustomer = params.customerIdHint ? customerById.get(params.customerIdHint) ?? null : null;
    const systemInstruction = [
        'คุณเป็นผู้ช่วยคัดแยกคำสั่งซื้อและจับคู่สินค้าสำหรับระบบใบเสนอราคา B2B ภาษาไทย',
        'หน้าที่ของคุณ:',
        '1. อ่านข้อความที่ถอดจากเสียงพูด (อาจมีภาษาไทยปนอังกฤษ ชื่อสินค้าไม่เต็ม หรือคำเลขภาษาไทย)',
        '2. จับคู่ชื่อลูกค้ากับรายการ Customers ที่ให้มา โดยคืนเฉพาะ id ที่มีอยู่จริงเท่านั้น ห้ามสร้าง id ขึ้นเอง',
        '3. จับคู่สินค้าทุกรายการกับรายการ Products ที่ให้มา โดยคืนเฉพาะ id ที่มีอยู่จริงเท่านั้น',
        '   - ถ้ามั่นใจว่าเป็นสินค้ารายการนั้น ให้ matchStatus = "MATCHED"',
        '   - ถ้ามีหลายรายการใกล้เคียงกัน ให้ matchStatus = "AMBIGUOUS", ระบุ productId เป็น null หรือรายการใกล้สุด และใส่ candidateProductIds',
        '   - ถ้าไม่มีในคลังสินค้า ให้ matchStatus = "UNMATCHED" และ productId = null',
        '4. แปลงจำนวนสินค้าเป็นตัวเลขบวกเสมอ (ถ้าไม่ระบุจำนวนให้ใช้ 1 และใส่ note แจ้งผู้ใช้)',
        '5. แยกส่วนลดเปอร์เซ็นต์ต่อรายการ (ถ้ามีพูดถึง เช่น ลด 5%), หมายเหตุ และเลข PO อ้างอิง (ถ้ามี)',
        '6. ห้ามคำนวณหรือแต่งราคาสินค้าเอง ระบบฝั่งเซิร์ฟเวอร์จะดึงราคาจริงจากฐานข้อมูล',
        '7. ตอบกลับเป็น JSON ตาม schema ที่กำหนดเท่านั้น'
    ].join('\n');
    const userPrompt = JSON.stringify({
        transcript: params.transcript,
        customerIdHint: hintedCustomer ? {
            id: hintedCustomer.id,
            name: hintedCustomer.name
        } : null,
        customers: compactCustomers,
        products: compactProducts
    });
    const activeSettings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getActiveAiSettings"])();
    const adapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAiAdapter"])(activeSettings);
    let parsed;
    const jsonText = await adapter.generateStructuredJson({
        model: activeSettings.extractionModel,
        systemInstruction,
        userPrompt,
        jsonSchema: EXTRACTION_JSON_SCHEMA
    });
    if (!jsonText) {
        throw {
            status: 502,
            message: 'AI ไม่สามารถแยกข้อมูลรายการสินค้าจากข้อความนี้ได้'
        };
    }
    try {
        parsed = JSON.parse(jsonText);
    } catch  {
        throw {
            status: 502,
            message: 'รูปแบบผลลัพธ์จาก AI ไม่ถูกต้อง กรุณาลองประมวลผลใหม่อีกครั้ง'
        };
    }
    // Deterministic server-side verification against real catalog records
    const warnings = Array.isArray(parsed.warnings) ? parsed.warnings.filter((w)=>typeof w === 'string' && w.trim().length > 0) : [];
    let resolvedCustomer = parsed.customerId && customerById.get(parsed.customerId) || hintedCustomer || null;
    const candidateCustomerIds = Array.isArray(parsed.candidateCustomerIds) ? parsed.candidateCustomerIds.filter((id)=>customerById.has(id)).slice(0, 3) : [];
    const customerMatch = {
        customerId: resolvedCustomer?.id ?? null,
        customerCode: resolvedCustomer?.code ?? null,
        customerName: resolvedCustomer?.name ?? null,
        spokenCustomerText: (parsed.spokenCustomerText ?? '').trim(),
        confidence: resolvedCustomer ? Math.max(0, Math.min(1, Number(parsed.customerConfidence ?? (hintedCustomer ? 1 : 0.8)))) : 0,
        candidateCustomerIds
    };
    if (!resolvedCustomer) {
        warnings.push('ยังไม่พบข้อมูลลูกค้าที่ตรงกัน กรุณาเลือกลูกค้าก่อนสร้างใบเสนอราคา');
    }
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const items = rawItems.map((raw)=>{
        const product = raw.productId ? productById.get(raw.productId) ?? null : null;
        const validCandidates = Array.isArray(raw.candidateProductIds) ? raw.candidateProductIds.filter((id)=>productById.has(id)).slice(0, 3) : [];
        let qtyDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](1);
        try {
            const candidateQty = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.qty ?? 1);
            if (candidateQty.isFinite() && candidateQty.gt(0)) {
                qtyDec = candidateQty.toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
            }
        } catch  {
            qtyDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](1);
        }
        let discPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
        try {
            const candidateDisc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](raw.discountPercent ?? 0);
            if (candidateDisc.isFinite()) {
                discPctDec = candidateDisc.clamp(0, 100).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
            }
        } catch  {
            discPctDec = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
        }
        const matchStatus = product ? raw.matchStatus === 'AMBIGUOUS' ? 'AMBIGUOUS' : 'MATCHED' : validCandidates.length > 0 ? 'AMBIGUOUS' : 'UNMATCHED';
        const unitPriceDec = product ? new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](product.unitPrice) : new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"](0);
        const lineSubtotalDec = qtyDec.mul(unitPriceDec).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineDiscountDec = lineSubtotalDec.mul(discPctDec).div(100).toDecimalPlaces(2, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ROUND_HALF_UP);
        const lineTotalDec = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$decimal$2e$js$2f$decimal$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].max(0, lineSubtotalDec.minus(lineDiscountDec));
        return {
            tempId: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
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
            note: (raw.note ?? '').trim() || (matchStatus === 'UNMATCHED' ? 'ไม่พบสินค้านี้ในคลัง กรุณาเลือกรายการที่ต้องการหรือลบออก' : matchStatus === 'AMBIGUOUS' ? 'พบสินค้าใกล้เคียงหลายรายการ กรุณาตรวจสอบก่อนยืนยัน' : ''),
            candidateProductIds: validCandidates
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
        extractionModel: `${activeSettings.provider}:${activeSettings.extractionModel}`
    };
}
}),"[project]/src/modules/voice-quotation/voice-quotation.service.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "confirmVoiceQuotation",
    ()=>confirmVoiceQuotation,
    "processVoiceQuotation",
    ()=>processVoiceQuotation,
    "transcribeVoiceInput",
    ()=>transcribeVoiceInput
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/shared/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/audit/audit.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$customer$2f$customer$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/customer/customer.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$product$2f$product$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/product/product.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/quotation/pricing.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$quotation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/quotation/quotation.service.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$transcription$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/voice-quotation/voice-quotation.transcription.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$matcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/voice-quotation/voice-quotation.matcher.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
function addDaysIso(isoDate, days) {
    const dt = new Date(`${isoDate}T00:00:00.000Z`);
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
}
async function transcribeVoiceInput(actor, params) {
    const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$transcription$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transcribeVoiceAudio"])({
        audioBase64: params.audioBase64,
        mimeType: params.mimeType
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((db)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(db, {
            actor,
            action: 'VOICE_AUDIO_TRANSCRIBED',
            entityType: 'VOICE_AI',
            entityId: __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID(),
            entityLabel: params.fileName ?? 'voice-recording',
            statusAfter: `${result.model} (${result.sizeBytes} bytes)`
        });
    });
    return result;
}
async function processVoiceQuotation(actor, params) {
    let finalTranscript = (params.transcript ?? '').trim();
    let transcriptionModel = null;
    if (!finalTranscript && params.audioBase64 && params.mimeType) {
        const transcribed = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$transcription$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transcribeVoiceAudio"])({
            audioBase64: params.audioBase64,
            mimeType: params.mimeType
        });
        finalTranscript = transcribed.transcript;
        transcriptionModel = transcribed.model;
    }
    if (finalTranscript.length < 2) {
        throw {
            status: 400,
            message: 'ไม่พบข้อความสำหรับวิเคราะห์ กรุณาพูดหรือพิมพ์คำสั่งอีกครั้ง'
        };
    }
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const commercial = db.settings.commercial;
    const currency = params.currency ?? commercial.defaultCurrency;
    const taxMode = params.taxMode ?? commercial.defaultTaxMode;
    const taxRate = commercial.defaultTaxRate;
    const issueDate = new Date().toISOString().slice(0, 10);
    const validUntil = addDaysIso(issueDate, commercial.defaultValidityDays);
    const customers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$customer$2f$customer$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listCustomers"])('');
    const products = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$product$2f$product$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listProducts"])('');
    const match = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$voice$2d$quotation$2f$voice$2d$quotation$2e$matcher$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["matchTranscriptToCatalog"])({
        transcript: finalTranscript,
        products,
        customers,
        customerIdHint: params.customerIdHint
    });
    // Server-side Decimal.js preview calculation for matched items only
    const matchedPricedInputs = match.items.filter((item)=>item.productId !== null && item.matchStatus === 'MATCHED').map((item)=>({
            productId: item.productId,
            skuSnapshot: item.skuSnapshot,
            nameSnapshot: item.nameSnapshot,
            descriptionSnapshot: item.descriptionSnapshot,
            unitSnapshot: item.unitSnapshot,
            qty: item.qty,
            unitPrice: item.unitPrice,
            discountPercent: item.discountPercent,
            imageId: item.imageId
        }));
    const totals = matchedPricedInputs.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateQuotationTotals"])({
        items: matchedPricedInputs,
        taxMode,
        taxRate,
        billDiscountPercent: '0',
        billDiscountAmount: '0',
        currency,
        roundingPrecision: commercial.roundingPrecision,
        generateId: ()=>__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID()
    }) : {
        subtotal: '0.00',
        itemDiscountTotal: '0.00',
        totalBeforeTax: '0.00',
        taxAmount: '0.00',
        grandTotal: '0.00'
    };
    const proposal = {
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
        grandTotalThaiText: currency === 'THB' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$pricing$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["numberToThaiBahtText"])(totals.grandTotal) : '',
        warnings: match.warnings,
        transcriptionModel,
        extractionModel: match.extractionModel,
        processedAt: new Date().toISOString()
    };
    // Mode B: AUTO_CREATE_DRAFT — only create automatically if customer & all items are unambiguously matched
    if (params.confirmMode === 'AUTO_CREATE_DRAFT') {
        const hasCustomer = Boolean(match.customerMatch.customerId);
        const hasItems = match.items.length > 0;
        const hasUnresolvedItems = match.items.some((i)=>!i.productId || i.matchStatus !== 'MATCHED');
        if (hasCustomer && hasItems && !hasUnresolvedItems) {
            const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$quotation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createQuotation"])(actor, {
                customerId: match.customerMatch.customerId,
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
                items: matchedPricedInputs
            });
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((txDb)=>{
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(txDb, {
                    actor,
                    action: 'VOICE_QUOTATION_AUTO_CREATED',
                    entityType: 'QUOTATION',
                    entityId: created.id,
                    entityLabel: `${created.number} (Draft จากเสียง AI)`,
                    statusAfter: created.status,
                    reason: `โหมด ${params.inputMode}: "${finalTranscript.slice(0, 120)}"`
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
                    grandTotal: created.grandTotal
                }
            };
        }
        const fallbackReason = !hasCustomer ? 'ยังไม่สามารถระบุลูกค้าได้แน่ชัด จึงแสดงเป็น Draft Proposal เพื่อให้คุณเลือกลูกค้าก่อนสร้างเอกสาร' : !hasItems ? 'ยังไม่พบรายการสินค้าที่ชัดเจน จึงแสดงเป็น Draft Proposal ให้ตรวจสอบก่อน' : 'มีรายการสินค้าที่ยังไม่ตรงกับคลังหรือมีความกำกวม จึงสลับเป็น Draft Proposal เพื่อให้คุณยืนยันก่อนสร้างใบเสนอราคาจริง';
        return {
            resultType: 'PROPOSAL',
            proposal,
            fallbackReason,
            createdQuotation: null
        };
    }
    return {
        resultType: 'PROPOSAL',
        proposal,
        fallbackReason: null,
        createdQuotation: null
    };
}
async function confirmVoiceQuotation(actor, params) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loadDb"])();
    const productById = new Map(db.products.map((p)=>[
            p.id,
            p
        ]));
    // Re-bind unit prices strictly from authoritative catalog when productId matches
    const authoritativeItems = params.items.map((item)=>{
        const product = item.productId ? productById.get(item.productId) : undefined;
        if (!product) return item;
        return {
            ...item,
            skuSnapshot: product.sku,
            nameSnapshot: product.name,
            unitSnapshot: product.unit,
            unitPrice: product.unitPrice,
            imageId: item.imageId ?? product.imageId
        };
    });
    const created = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$quotation$2f$quotation$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createQuotation"])(actor, {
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
        items: authoritativeItems
    });
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$shared$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withDbTransaction"])((txDb)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$audit$2f$audit$2e$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["appendAuditLog"])(txDb, {
            actor,
            action: 'VOICE_QUOTATION_CONFIRMED',
            entityType: 'QUOTATION',
            entityId: created.id,
            entityLabel: `${created.number} (ยืนยันจาก Draft Proposal)`,
            statusAfter: created.status,
            reason: `โหมด ${params.inputMode}: "${params.transcript.slice(0, 120)}"`
        });
    });
    return created;
}
}),"[project]/src/modules/voice-quotation/voice-quotation.transcription.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "transcribeVoiceAudio",
    ()=>transcribeVoiceAudio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/modules/ai/ai-provider.registry.ts [app-route] (ecmascript)");
;
const MAX_AUDIO_BYTES = 10 * 1024 * 1024; // 10 MB
const MIME_NORMALIZATION = {
    'audio/x-wav': 'audio/wav',
    'audio/mpeg': 'audio/mp3',
    'audio/x-m4a': 'audio/m4a',
    'audio/mp4': 'audio/mp4',
    'audio/webm': 'audio/webm',
    'audio/wav': 'audio/wav',
    'audio/mp3': 'audio/mp3',
    'audio/m4a': 'audio/m4a',
    'audio/ogg': 'audio/ogg',
    'audio/aac': 'audio/aac',
    'audio/flac': 'audio/flac'
};
function stripDataUrlPrefix(input) {
    const commaIndex = input.indexOf(',');
    if (input.startsWith('data:') && commaIndex !== -1) {
        return input.slice(commaIndex + 1).trim();
    }
    return input.trim();
}
async function transcribeVoiceAudio(params) {
    const startedAt = Date.now();
    const base64Clean = stripDataUrlPrefix(params.audioBase64);
    const rawBuffer = Buffer.from(base64Clean, 'base64');
    if (!rawBuffer.length || rawBuffer.length < 128) {
        throw {
            status: 400,
            message: 'ไฟล์เสียงว่างเปล่าหรือสั้นเกินไป กรุณาอัดเสียงใหม่อีกครั้ง'
        };
    }
    if (rawBuffer.length > MAX_AUDIO_BYTES) {
        throw {
            status: 413,
            message: 'ไฟล์เสียงมีขนาดเกิน 10 MB กรุณาอัดข้อความที่กระชับขึ้น'
        };
    }
    const baseMime = params.mimeType.split(';')[0].trim().toLowerCase();
    const normalizedMime = MIME_NORMALIZATION[baseMime];
    if (!normalizedMime) {
        throw {
            status: 400,
            message: `ไม่รองรับรูปแบบไฟล์เสียง (${baseMime})`
        };
    }
    const activeSettings = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getActiveAiSettings"])();
    const adapter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$modules$2f$ai$2f$ai$2d$provider$2e$registry$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAiAdapter"])(activeSettings);
    if (!adapter.transcriptionSupported || !activeSettings.transcriptionModel) {
        throw {
            status: 400,
            message: `ผู้ให้บริการ ${activeSettings.provider} หรือโมเดลปัจจุบันไม่รองรับการถอดความไฟล์เสียงโดยตรง กรุณาใช้ Web Speech API หรือระบุโมเดลถอดความในหน้าตั้งค่า AI`
        };
    }
    const transcript = (await adapter.transcribeAudio({
        audioBase64: base64Clean,
        mimeType: normalizedMime,
        model: activeSettings.transcriptionModel,
        prompt: 'ถอดความเสียงพูดนี้ให้ตรงคำพูดมากที่สุด รองรับภาษาไทยปนภาษาอังกฤษ ชื่อสินค้า รุ่น รหัส SKU และจำนวนตัวเลข ให้แสดงผลเป็นข้อความที่ถอดได้เท่านั้นโดยไม่เพิ่มคำอธิบายอื่น'
    })).trim();
    if (!transcript) {
        throw {
            status: 422,
            message: 'ไม่พบข้อความเสียงที่ถอดความได้ กรุณาพูดให้ชัดเจนขึ้นและลองใหม่อีกครั้ง'
        };
    }
    return {
        transcript,
        model: `${activeSettings.provider}:${activeSettings.transcriptionModel}`,
        mimeType: normalizedMime,
        sizeBytes: rawBuffer.length,
        durationMs: Date.now() - startedAt
    };
}
})]})(),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),"[externals]/child_process [external] (child_process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/fs/promises [external] (fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:fs [external] (node:fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/node:stream/promises [external] (node:stream/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream/promises", () => require("node:stream/promises"));

module.exports = mod;
}),"[externals]/os [external] (os, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/process [external] (process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),"[externals]/querystring [external] (querystring, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1a7p8ldfjakqx._.js.map