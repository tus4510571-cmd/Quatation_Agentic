# AutoQuote TH — MVP Auto-Quotation System

ระบบสร้างและอนุมัติใบเสนอราคาอัตโนมัติ (Blueprint v1.0) พัฒนาด้วย **Next.js App Router + TypeScript** พร้อม **Fastify Standalone API (`apps/api/src/server.ts`)**, **Prisma PostgreSQL Schema (`prisma/schema.prisma`)**, **Zod Validation Package (`packages/validation`)** และ **Modular Monolith Backend (`src/modules/*`)**

## โครงสร้างโปรเจกต์ตามพิมพ์เขียว

- `src/app/` — Next.js App Router Pages, Layout และ API Route Handlers (`/api/*`)
- `src/components/` — UI Components (Dashboard, Quotation Builder, Review/Approve, A4 PDF Preview, Customers, Products, Audit Trail, Settings)
- `src/modules/` — Modular Monolith Backend:
  - `identity/` — Authentication (`scrypt` + Timing-safe), Server-side Sessions, RBAC (`OWNER` / `ADMIN` / `STAFF`)
  - `customer/` — ข้อมูลลูกค้าและประวัติ
  - `product/` — ข้อมูลสินค้าและราคา Decimal
  - `quotation/` — คำนวณยอดด้วย `decimal.js`, เลขเอกสาร Atomic `QTYYYYMM####`, Revision Lock, Immutable Snapshot
  - `document/` — สร้างเอกสาร PDF จาก Immutable Approved Snapshot แบบ Idempotent
  - `storage/` — `StorageProvider` abstraction + Magic-byte MIME verification + Private Image Proxy
  - `google-drive/` — ตั้งค่า Google Drive Private & Picker โดยไม่เปิดเผย Secret สู่ Browser
  - `settings/` — ข้อมูลบริษัทผู้ขาย ภาษีมูลค่าเพิ่ม (VAT 7%) และสกุลเงินบาท (THB)
  - `audit/` — Append-only Audit Trail
- `apps/api/src/server.ts` — Fastify Backend แยกบริการสำหรับ Deploy บน Railway
- `packages/shared-types/` — Shared TypeScript Types
- `packages/validation/` — Shared Zod Validation Schemas
- `prisma/schema.prisma` — Logical Data Model สำหรับ Railway PostgreSQL
- `docs/` — Developer Handbook ตาม Blueprint Section 17

## ข้อมูลเริ่มต้นที่เตรียมไว้ให้

- บริษัทผู้ขาย: **บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด** (`0105568012345`)
- สกุลเงินเริ่มต้น: **บาท (`THB`)** พร้อมคำอ่านจำนวนเงินภาษาไทย (`บาทถ้วน`)
- อัตราภาษีเริ่มต้น: **VAT 7% (แยกภาษี / Excluded)**
- ยืนราคาเริ่มต้น: **30 วัน** · รูปแบบเลขที่เอกสาร: `QTYYYYMM####`

## คำสั่งหลัก

- `npm run dev` — เปิด Next.js App Router ที่พอร์ต `3000`
- `npm run api:dev` — เปิด Fastify Standalone API ที่พอร์ต `4000` (สำหรับ Railway)
- `npm run build` — Build Next.js Production
- `npm run lint` — ตรวจสอบ TypeScript (`tsc --noEmit`)
