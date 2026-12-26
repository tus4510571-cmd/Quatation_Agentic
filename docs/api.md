# API Contract

ทุก Endpoint บังคับ Schema Validation (Zod), Authentication (`Authorization: Bearer`), และ Role Authorization ตาม Blueprint v1.0 Section 10:

| Method | Endpoint (Next.js / Fastify) | หน้าที่ | สิทธิ์ |
|---|---|---|---|
| GET | `/api/health` / `/health` | Health Check | Public |
| GET | `/api/auth/status` | ตรวจสอบการตั้งค่า Owner คนแรก | Public |
| POST | `/api/auth/setup` | ลงทะเบียน Owner คนแรก (ล็อกถาวรหลังสร้าง) | Public (One-time) |
| POST | `/api/auth/login` | เข้าสู่ระบบ | Public |
| POST | `/api/auth/logout` | ออกจากระบบ (Revoke session) | Authenticated |
| GET | `/api/auth/me` | ข้อมูลผู้ใช้ปัจจุบัน | Authenticated |
| GET/POST | `/api/users` | จัดการสมาชิกทีม | OWNER / ADMIN |
| PUT | `/api/users/:id` | แก้ไขสิทธิ์ / ระงับบัญชี | OWNER / ADMIN |
| GET/POST | `/api/customers` | รายการ / เพิ่มลูกค้า | Authenticated |
| PUT/DELETE | `/api/customers/:id` | แก้ไข / ลบลูกค้า | Auth / ADMIN+ |
| GET/POST | `/api/products` | รายการ / เพิ่มสินค้า | Authenticated |
| PUT/DELETE | `/api/products/:id` | แก้ไข / ลบสินค้า | Auth / ADMIN+ |
| GET/POST | `/api/quotations` | รายการ / สร้างใบเสนอราคา (Atomic QT#) | Authenticated |
| GET/PUT | `/api/quotations/:id` | ดู / แก้ไขใบเสนอราคา (ล็อกหลัง Approve) | Authenticated |
| POST | `/api/quotations/:id/submit` | `DRAFT` → `PENDING_REVIEW` | Authenticated |
| POST | `/api/quotations/:id/return-draft` | ส่งกลับแก้ไข (`DRAFT`) | OWNER / ADMIN |
| POST | `/api/quotations/:id/approve` | ยืนยันอนุมัติ + สร้าง Immutable Snapshot | OWNER / ADMIN |
| POST | `/api/quotations/:id/generate-pdf` | สร้าง PDF จาก Snapshot (Idempotent) | OWNER / ADMIN |
| POST | `/api/quotations/:id/accept` | บันทึกลูกค้ายอมรับ + ล็อก Revision | OWNER / ADMIN |
| POST | `/api/quotations/:id/revise` | สร้าง Revision ใหม่ (ฉบับเดิม `SUPERSEDED`) | Authenticated |
| POST | `/api/images/upload` | อัปโหลดรูปภาพเข้า Private Storage (Magic-byte check) | Authenticated |
| GET | `/api/images/:id` | Private Image Proxy (`private, no-store`) | Authenticated |
| GET | `/api/dashboard` | ข้อมูลสรุปภาพรวม | Authenticated |
| GET | `/api/audit-logs` | ประวัติเหตุการณ์ Append-only | Authenticated |
| GET/PUT | `/api/settings/*` | ตั้งค่าบริษัทผู้ขาย, VAT/THB, Google Drive Private | Auth / ADMIN+ |
| POST | `/api/voice-quotation/transcribe` | ถอดความ Audio Blob (`gemini-3.5-transcribe`, `v1beta`) | Authenticated |
| POST | `/api/voice-quotation/process` | วิเคราะห์คำสั่งเสียงและจับคู่คลังสินค้า (`DRAFT_PROPOSAL` / `AUTO_CREATE_DRAFT`) | Authenticated |
| POST | `/api/voice-quotation/confirm` | ยืนยัน `Draft Proposal` → สร้าง `DRAFT` Quotation (ดึงราคาจริงฝั่ง Server) | Authenticated |

