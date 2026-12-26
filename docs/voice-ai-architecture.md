# สถาปัตยกรรมฟังก์ชันสั่งงานด้วยเสียง AI (Voice-to-Quotation)

เอกสารนี้ออกแบบตามหลักการ **Modular Monolith Architecture + Domain Separation + Shared Libraries** ต่อยอดจาก **MVP Auto-Quotation System Blueprint v1.0** โดยไม่ละเมิดขอบเขตของโดเมนเดิม (`identity`, `customer`, `product`, `quotation`, `audit`)

---

## 1. ภาพรวมสถาปัตยกรรม (High-Level Architecture)

```text
+-------------------------------------------------------------------------+
|                       Frontend (Next.js App Router)                     |
|  src/features/voice-quotation/                                          |
|   ├── hooks/useVoiceCapture.ts       (Web Speech API | MediaRecorder)   |
|   └── components/VoiceQuotationView.tsx (Review / Edit / Dual Mode UI)  |
+------------------------------------+------------------------------------+
                                     |  Authorization: Bearer <token>
                                     |  (Shared Zod Validation Contracts)
                                     v
+-------------------------------------------------------------------------+
|              API Transport Layer (Contract Parity 100%)                 |
|  Next.js Route Handlers: /api/voice-quotation/{transcribe,process,confirm}
|  Standalone Fastify API: /voice-quotation/{transcribe,process,confirm}  |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|         Modular Monolith — Voice Quotation Domain & Shared AI           |
|  src/modules/voice-quotation/                                           |
|   ├── voice-quotation.service.ts       (Orchestrator & HITL Policies)   |
|   ├── voice-quotation.transcription.ts (Audio validation + Gemini STT)  |
|   └── voice-quotation.matcher.ts       (Structured JSON + Catalog Verify)
|                                                                         |
|  src/modules/ai/                                                        |
|   └── gemini.client.ts (Shared SDK Adapter: ai + audioAi v1beta)        |
+------------------+------------------------+-----------------------------+
                   |                        |
                   v                        v
+----------------------------------+  +-----------------------------------+
|      Existing Domain Services    |  |      Shared Libraries Packages    |
|  - customer.service.ts           |  |  - packages/shared-types/         |
|  - product.service.ts            |  |  - packages/validation/ (Zod)     |
|  - quotation/pricing.ts (Decimal)|  |  - src/modules/shared/http.ts     |
|  - quotation.service.ts          |  +-----------------------------------+
|  - audit.service.ts (Append-only)|
+----------------------------------+
```

---

## 2. การแยกโดเมนและความรับผิดชอบ (Domain Separation)

| Layer / Module | ตำแหน่งไฟล์ | หน้าที่รับผิดชอบ | ข้อห้าม (Boundaries) |
| --- | --- | --- | --- |
| **Shared Contracts** | `packages/shared-types/src/index.ts` | กำหนด Type กลาง (`VoiceInputMode`, `VoiceConfirmMode`, `VoiceQuotationProposal`, `VoiceProcessResponse`) | ห้าม Import โค้ด Runtime หรือ SDK ฝั่ง Server |
| **Shared Validation** | `packages/validation/src/index.ts` | Zod Schemas (`voiceTranscribeSchema`, `voiceProcessSchema`, `voiceConfirmQuotationSchema`) | ใช้ร่วมกันทั้ง Next.js และ Fastify |
| **Shared AI Infrastructure** | `src/modules/ai/` (`ai-provider.interface.ts`, `ai-provider.registry.ts`, `gemini.client.ts`, `openai-compatible.adapter.ts`, `anthropic.adapter.ts`) | Adapter Layer แบบ Provider-Agnostic ไม่ล็อกโมเดล รองรับ `GEMINI`, `OPENAI`, `ANTHROPIC` และ `OPENAI_COMPATIBLE` (OpenRouter/Groq/Ollama) พร้อมระบบตรวจสถานะการเชื่อมต่อ | ห้าม Import จาก Client Components, ห้าม Hardcode API Key และห้ามรับ/เก็บ API Key ดิบผ่าน Browser UI |
| **Transcription Sub-domain** | `src/modules/voice-quotation/voice-quotation.transcription.ts` | ตรวจขนาด/MIME ของ Audio Blob และเรียก `gemini-3.5-transcribe` | ไม่รู้เรื่องสินค้า ราคา หรือใบเสนอราคา |
| **Catalog Matching Sub-domain** | `src/modules/voice-quotation/voice-quotation.matcher.ts` | เรียก `gemini-helium` ด้วย JSON Schema เพื่อคัดแยกชื่อลูกค้า สินค้า จำนวน ส่วนลด และ **ตรวจสอบ ID กับคลังจริงฝั่ง Server** | ห้ามใช้ราคาหรือชื่อสินค้าที่ AI แต่งเอง |
| **Orchestration Service** | `src/modules/voice-quotation/voice-quotation.service.ts` | ประสานงาน Transcription, Matcher, Pricing (`Decimal.js`), Quotation และ Audit Log ตามโหมด `DRAFT_PROPOSAL` / `AUTO_CREATE_DRAFT` | ห้ามแก้ไขไฟล์ฐานข้อมูลตรงๆ ต้องผ่าน `customer`, `product`, `quotation`, `audit` services |
| **UI Feature Module** | `src/features/voice-quotation/` | แยก Hook จับเสียง (`useVoiceCapture.ts`) ออกจาก View (`VoiceQuotationView.tsx`) | ห้ามเรียก Gemini SDK โดยตรง และห้ามเก็บ Auth Token ใน `localStorage` |

---

## 3. รูปแบบการรับเสียง 2 แบบ (Dual Input Strategy)

| คุณสมบัติ | Web Speech API (`WEB_SPEECH`) | Gemini Audio Blob (`GEMINI_AUDIO`) |
| --- | --- | --- |
| **การทำงาน** | แปลงเสียงเป็นข้อความบนเบราว์เซอร์ (`th-TH`) | อัดไฟล์เสียงด้วย `MediaRecorder` / อัปโหลดไฟล์ แล้วส่งไปถอดความที่เซิร์ฟเวอร์ผ่าน `gemini-3.5-transcribe` |
| **ความเร็ว / ค่าใช้จ่าย** | เร็วมาก และไม่มีค่าถอดความฝั่ง API | ช้ากว่าเล็กน้อยตามขนาดไฟล์ แต่ประมวลผลบน Server ที่เดียว |
| **ความแม่นยำ (ไทยปนอังกฤษ / SKU)** | ปานกลาง (ขึ้นกับเบราว์เซอร์) | **สูงกว่า** เหมาะกับชื่อรุ่น รหัส SKU และตัวเลขภาษาไทย |
| **การรองรับเบราว์เซอร์** | Chrome / Edge เป็นหลัก | เบราว์เซอร์สมัยใหม่ที่รองรับ `MediaRecorder` หรืออัปโหลดไฟล์เสียง |

> ไม่ว่าจะเลือกวิธีรับเสียงแบบใด ขั้นตอนถัดไปจะรวมเข้าสู่ Pipeline เดียวกันคือ `matchTranscriptToCatalog()` + `calculateQuotationTotals()` บนเซิร์ฟเวอร์เสมอ

---

## 4. โหมดยืนยัน 2 แบบ (Dual Human-in-the-Loop Modes)

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant API as Next.js / Fastify API
    participant STT as Gemini 3.5 Transcribe
    participant LLM as Gemini Helium (JSON Schema)
    participant Q as Quotation Service (Decimal.js)

    U->>API: POST /voice-quotation/process (audio หรือ transcript + confirmMode)
    alt ไม่มี transcript แต่มี Audio Blob
        API->>STT: Transcribe (v1beta, store: false)
        STT-->>API: transcript
    end
    API->>LLM: Match transcript กับ Catalog (store: false)
    LLM-->>API: Structured IDs + qty + matchStatus + warnings
    API->>Q: คำนวณยอด Preview ด้วย Decimal.js (ราคาจริงจากฐานข้อมูลเท่านั้น)

    alt confirmMode == DRAFT_PROPOSAL
        API-->>U: 200 OK (Draft Proposal ให้แก้ไข/ยืนยัน)
        U->>API: POST /voice-quotation/confirm
        API->>Q: createQuotation(status = DRAFT) + Audit Log
        API-->>U: 201 Created (Draft Quotation)
    else confirmMode == AUTO_CREATE_DRAFT
        alt ลูกค้าชัดเจน และสินค้าทุกตัว MATCHED
            API->>Q: createQuotation(status = DRAFT) + Audit Log
            API-->>U: 201 Created (CREATED_DRAFT)
        else มีข้อมูลกำกวมหรือไม่พบในคลัง
            API-->>U: 200 OK (Fallback เป็น PROPOSAL + fallbackReason)
        end
    end
```

### กฎความปลอดภัยสำคัญ (Blueprint Invariant)
- แม้ในโหมด **`AUTO_CREATE_DRAFT`** เอกสารที่สร้างขึ้นจะมีสถานะเป็น **`DRAFT` เท่านั้น**
- ระบบจะ **ไม่อนุมัติ (`APPROVED`) และไม่สร้าง PDF (`GENERATED`) อัตโนมัติ** ผู้มีสิทธิ์ (`OWNER`/`ADMIN`) ต้องตรวจสอบและกดยืนยันอนุมัติตามขั้นตอน Human-in-the-Loop เดิมของระบบเสมอ
- เมื่อ AI ตอบ `AMBIGUOUS`, `UNMATCHED` หรือไม่พบลูกค้าในโหมด `AUTO_CREATE_DRAFT` ระบบจะ **Fallback กลับเป็น `DRAFT_PROPOSAL` อัตโนมัติ** พร้อมเหตุผลภาษาไทย เพื่อป้องกันข้อมูลผิดพลาดเข้าฐานข้อมูล

---

## 5. แนวทางการขยายระบบในอนาคต (Extensibility)

- **เปลี่ยนฐานข้อมูลเป็น PostgreSQL/Prisma**: เปลี่ยนเฉพาะภายใน `customer`, `product`, `quotation`, `audit` โดยไม่ต้องแก้ `voice-quotation.transcription.ts` หรือ `voice-quotation.matcher.ts`
- **เพิ่มผู้ให้บริการ STT ใหม่**: เพิ่ม Adapter ใหม่ใน `voice-quotation.transcription.ts` ภายใต้ Interface เดิม
- **รองรับ Multi-language**: ปรับค่า `recognition.lang` ใน `useVoiceCapture.ts` และข้อความคำแนะนำใน `voice-quotation.transcription.ts`
