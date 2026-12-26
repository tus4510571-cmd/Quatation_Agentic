# Developer Handbook — AutoQuote TH

เอกสารคู่มือนักพัฒนาตาม **Blueprint v1.0 Section 17**

## 1. Conventions & Module Boundaries

- **Frontend (`src/app/`, `src/components/`, `src/lib/`)**: รับผิดชอบการแสดงผลและ UX เท่านั้น ห้ามเชื่อยอดคำนวณจาก Browser เป็นแหล่งข้อมูลจริง และห้ามเก็บ Auth Token ใน `localStorage` หรือ `sessionStorage`
- **Shared Contracts (`packages/shared-types/`, `packages/validation/`)**: รวม TypeScript types และ Zod schemas ที่ใช้ร่วมกันระหว่าง Next.js API Route Handlers และ Fastify Standalone API
- **Modular Monolith (`src/modules/`)**:
  - `identity/` — Authentication (`scrypt` + `timingSafeEqual`), Server-side Sessions, RBAC (`OWNER`, `ADMIN`, `STAFF`)
  - `customer/` — CRUD ข้อมูลลูกค้า (ห้ามคำนวณราคา)
  - `product/` — CRUD ข้อมูลสินค้าและราคา Decimal (ห้ามเปิดไฟล์ Private โดยตรง)
  - `quotation/` — Pricing (`decimal.js`), Thai Baht text, เลขเอกสาร `QTYYYYMM####` แบบ Atomic, Revision Lock, Human-in-the-Loop Approval Snapshot
  - `document/` — Idempotent document generation จาก Immutable Approved Snapshot เท่านั้น
  - `storage/` — `StorageProvider` abstraction, Magic-byte MIME verification, Private Image Proxy (`Cache-Control: private, no-store`)
  - `google-drive/` — ตั้งค่า Folder ID และสถานะการเชื่อมต่อโดยไม่ส่ง Secret/Token สู่ Browser
  - `settings/` — ข้อมูลบริษัทผู้ขาย ภาษี VAT 7% สกุลเงิน THB และเงื่อนไขการค้า
  - `audit/` — Append-only Audit Trail

## 2. การทดสอบที่จำเป็นก่อน Release

1. **Type-check & Build**: รัน `npm run lint` (`tsc --noEmit`) และ `npm run build` (`next build`)
2. **Pricing Test**: ตรวจสอบการคำนวณหลายรายการ ส่วนลดต่อรายการ/ท้ายเอกสาร และ VAT 7% (Excluded/Included/Exempt) ด้วย `decimal.js`
3. **Approval Gate Test**: ตรวจสอบว่าเรียก `POST /api/quotations/:id/generate-pdf` ก่อน `APPROVED` จะถูกปฏิเสธ (`400`/`409`)
4. **Private Image Proxy Test**: เรียก `GET /api/images/:id` โดยไม่มี Bearer Token ต้องได้ `401 Unauthorized` และเมื่อมี Token ต้องได้ Header `Cache-Control: private, no-store`
5. **Immutable Snapshot Test**: แก้ไขข้อมูลสินค้าหรือสร้าง Revision ใหม่แล้ว PDF ของ Revision เดิมต้องไม่เปลี่ยนแปลง

## 3. Debugging & Troubleshooting

- **Port 3000**: Next.js App Router (`npm run dev`)
- **Port 4000**: Fastify Standalone API (`npm run api:dev`) — ใช้คู่กับ Vercel + Railway ตามพิมพ์เขียว
- **Environment Variables**: ตรวจสอบ `.env.example` โดยห้ามนำ `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, หรือ `DATABASE_URL` ไปไว้ใน `NEXT_PUBLIC_*`
- **Database Migration (Railway PostgreSQL)**: เมื่อผูก `DATABASE_URL` จริงแล้วให้รัน `npx prisma migrate deploy` กับ `prisma/schema.prisma`

## 4. ขั้นตอนการหมุนเวียน (Rotate/Revoke) Credentials

- **Google OAuth**: Revoke token จาก Google Account Security และออก Secret ใหม่ใน Google Cloud Console จากนั้นอัปเดต Environment Variable ฝั่ง Server เท่านั้น
- **Session Secret**: เปลี่ยนค่า `SESSION_SECRET` บน Railway/Server เพื่อให้ Session เดิมทั้งหมดหมดอายุพร้อมกัน
- **Database Restore**: ทดสอบ Restore PostgreSQL backup บน Staging environment ก่อนใช้งานจริง
