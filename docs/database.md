# Database Schema (`prisma/schema.prisma`)

ตารางหลักสำหรับ Railway PostgreSQL ตาม Blueprint v1.0 Section 8:

- `User` (`OWNER`, `ADMIN`, `STAFF`)
- `Customer`
- `Product` & `ProductImage`
- `Quotation` & `QuotationItem`
- `QuotationRevision` (Immutable Snapshot JSON + SHA-256 Checksum)
- `QuotationSequence` (`periodYYYYMM` — Atomic increment สำหรับเลขเอกสาร `QTYYYYMM####`)
- `QuotationDocument` (ผูกไฟล์ PDF กับ Approved Snapshot)
- `AuditLog` (Append-only)
- `GoogleDriveConnection` (Encrypted refresh token — Server-side only)
- `StorageFolderSetting` (Folder ID จาก Google Picker — ห้ามเก็บ Public URL)

หมายเหตุ MVP: ในสภาพแวดล้อมพรีวิวที่ยังไม่ได้เชื่อมฐานข้อมูลภายนอก `src/modules/shared/store.ts` ทำหน้าที่เป็น Atomic Repository Adapter เพื่อให้ระบบใช้งานได้ครบทุก Workflow และพร้อมสลับเป็น Prisma Client + PostgreSQL ด้วย `prisma/schema.prisma` ได้ทันที โดยไม่ทำ Dual-write ไปยัง ERP/Supabase
