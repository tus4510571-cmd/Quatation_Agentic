# Architecture Decision Records

1. **ADR-001 (Next.js App Router + Fastify Modular Monolith):** ใช้ Next.js App Router สำหรับ Frontend/API ในสภาพแวดล้อมเดียวกัน พร้อม Fastify Entry Point (`apps/api/src/server.ts`) ที่แชร์ Business Modules จาก `src/modules/*` เพื่อรองรับการแยก Deploy Vercel + Railway ตามพิมพ์เขียว
2. **ADR-002 (Decimal Financial Math):** ใช้ `decimal.js` แทน Floating Point สำหรับทุกการคำนวณราคา ส่วนลด VAT และยอดสุทธิ พร้อมคำอ่านเงินไทย `บาทถ้วน`
3. **ADR-003 (Immutable Approved Snapshot):** บันทึก Snapshot + SHA-256 Checksum ทันทีเมื่อ Admin/Owner กดอนุมัติ และ Render A4 PDF จาก Snapshot เท่านั้นเพื่อป้องกันเอกสารเปลี่ยนเมื่อแก้ราคาสินค้าภายหลัง
4. **ADR-004 (Standalone MVP Database Boundary):** ไม่ทำ Dual-write ไปยัง ERP/Supabase ในระยะ MVP โดยแยก `prisma/schema.prisma` และ Atomic `QTYYYYMM####` sequence ชัดเจน
