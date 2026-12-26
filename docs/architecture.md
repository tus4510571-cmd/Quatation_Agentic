# Architecture & Module Boundaries

ตาม Blueprint v1.0 Section 4–5:

- **Frontend (Vercel):** Next.js App Router (`src/app/` + `src/components/`) รับผิดชอบ UI, Forms และการแสดงผล A4 PDF จาก Immutable Snapshot
- **Backend API (Next.js Route Handlers & Fastify Railway Entry):**
  - `src/app/api/**/route.ts` ให้บริการ API ครบทุก Endpoint ในสภาพแวดล้อม Preview / Single Deployment
  - `apps/api/src/server.ts` เป็น Fastify Standalone Server ที่เรียกใช้ Business Services ชุดเดียวกันจาก `src/modules/*` เมื่อต้องแยก Deploy Frontend (Vercel) และ Backend (Railway)
- **Validation Layer:** `packages/validation` (Zod schemas) ใช้ร่วมกันทั้งสอง Entry Points
- **Financial Engine:** `src/modules/quotation/pricing.ts` ใช้ `decimal.js` คำนวณใหม่ฝั่ง Server ทุกครั้ง ไม่เชื่อยอดรวมจาก Browser
- **Storage Abstraction:** `src/modules/storage/storage.provider.ts` แยก Business Logic ออกจาก Google Drive SDK เพื่อให้สลับระหว่าง Private Local Adapter (Prototype) กับ Google Drive Private API ได้โดยไม่แก้โค้ดหลัก
- **Voice-to-Quotation AI Domain:** `src/modules/voice-quotation/` และ `src/features/voice-quotation/` แยกส่วนถอดความเสียง (`gemini-3.5-transcribe` บน `v1beta`), การจับคู่คลังสินค้า (`gemini-helium` JSON Schema) และ Orchestration (`DRAFT_PROPOSAL` / `AUTO_CREATE_DRAFT`) โดยใช้ Shared AI Client (`src/modules/ai/gemini.client.ts`) และไม่ละเมิดขั้นตอน Human-in-the-Loop Approval Gate ดูรายละเอียดเพิ่มเติมที่ `docs/voice-ai-architecture.md` และ `docs/voice-ai-handbook.md`

