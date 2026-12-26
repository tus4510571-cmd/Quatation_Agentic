# Developer & Operator Handbook — Voice-to-Quotation AI

คู่มือนักพัฒนาและผู้ดูแลระบบสำหรับฟังก์ชันสั่งงานด้วยเสียง AI ของ **AutoQuote TH**

---

## 1. โครงสร้างไฟล์ (Directory Map)

```text
packages/
├── shared-types/src/index.ts        # Shared Voice DTOs & Domain Types
└── validation/src/index.ts          # Shared Zod Schemas & Audio MIME Allowlist

src/
├── modules/
│   ├── ai/
│   │   └── gemini.client.ts         # Shared @google/genai client (ai + audioAi v1beta)
│   └── voice-quotation/
│       ├── voice-quotation.transcription.ts  # Audio Blob -> Gemini 3.5 Transcribe
│       ├── voice-quotation.matcher.ts        # Transcript -> Catalog Matching (JSON Schema)
│       └── voice-quotation.service.ts        # Orchestrator + Dual HITL + Audit Log
├── app/api/voice-quotation/
│   ├── transcribe/route.ts          # POST /api/voice-quotation/transcribe
│   ├── process/route.ts             # POST /api/voice-quotation/process
│   └── confirm/route.ts             # POST /api/voice-quotation/confirm
└── features/voice-quotation/
    ├── hooks/useVoiceCapture.ts     # Web Speech API & MediaRecorder Hook
    └── components/VoiceQuotationView.tsx

apps/api/src/server.ts               # Fastify parity routes (/voice-quotation/*)
```

---

## 2. รายละเอียด API Contract

ทุก Endpoint ต้องแนบ Header `Authorization: Bearer <token>` และส่งกลับ `Cache-Control: no-store`

### `POST /api/voice-quotation/transcribe`
ถอดความไฟล์เสียงผ่าน **`gemini-3.5-transcribe`** (`v1beta`, `store: false`)
- **Request Body:** `{ audioBase64: string, mimeType: string, fileName?: string }`
- **Response `200`:** `{ transcript, model, mimeType, sizeBytes, durationMs }`
- **Audit Log:** `VOICE_AUDIO_TRANSCRIBED`

### `POST /api/voice-quotation/process`
รับข้อความจาก Web Speech API หรือ Audio Blob จาก Gemini Audio แล้วจับคู่สินค้ากับคลังจริง
- **Request Body:**
  ```json
  {
    "inputMode": "GEMINI_AUDIO | WEB_SPEECH",
    "confirmMode": "DRAFT_PROPOSAL | AUTO_CREATE_DRAFT",
    "transcript": "optional string",
    "audioBase64": "optional base64 string",
    "mimeType": "optional audio MIME",
    "customerIdHint": "optional customer id"
  }
  ```
- **Response:**
  - `200 OK` เมื่อ `resultType: "PROPOSAL"` (รวมกรณี `AUTO_CREATE_DRAFT` fallback)
  - `201 Created` เมื่อ `resultType: "CREATED_DRAFT"` (สร้าง `DRAFT` ในฐานข้อมูลแล้ว)
- **Audit Log (เมื่อสร้าง Draft อัตโนมัติ):** `VOICE_QUOTATION_AUTO_CREATED`

### `POST /api/voice-quotation/confirm`
ยืนยัน `Draft Proposal` หลังผู้ใช้ตรวจสอบ/แก้ไข เพื่อสร้างใบเสนอราคาจริงสถานะ `DRAFT`
- **Request Body:** `voiceConfirmQuotationSchema` (ลูกค้า, รายการสินค้า, จำนวน, ส่วนลด, เงื่อนไขภาษี, `transcript`, `inputMode`)
- **Response `201`:** `{ quotation }`
- **Server Authority:** ดึง `unitPrice`, `skuSnapshot`, `nameSnapshot`, `unitSnapshot` จากคลังสินค้าจริงฝั่ง Server อีกครั้งเมื่อมี `productId` และคำนวณยอดทั้งหมดด้วย `Decimal.js`
- **Audit Log:** `VOICE_QUOTATION_CONFIRMED`

### `PUT /api/settings/ai-provider` (`OWNER` / `ADMIN`)
ตั้งค่าผู้ให้บริการและโมเดลแบบ Non-secret (`provider`, `extractionModel`, `transcriptionModel`, `baseUrl`) — **ไม่รับหรือจัดเก็บ API Key ดิบในฐานข้อมูล**

### `GET /api/settings/ai-provider/status` (`Authenticated`)
คืนสถานะ `Connected` / `Disconnected` พร้อมชื่อ Environment Variable (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `CUSTOM_AI_API_KEY`) สำหรับแสดงกล่องสถานะในหน้าตั้งค่าและหน้าสั่งงานด้วยเสียง

### `POST /api/settings/ai-provider/test` (`OWNER` / `ADMIN`)
ทดสอบการเชื่อมต่อจริงกับผู้ให้บริการที่เลือกและอัปเดตสถานะ `Connected` / `Disconnected`

---

## 3. มาตรการความปลอดภัย (Security Controls)

1. **Server-side API Key Only**: อ่านคีย์จาก Environment Variables ฝั่งเซิร์ฟเวอร์เท่านั้น (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `CUSTOM_AI_API_KEY`) ไม่มีช่องกรอกคีย์หรือจัดเก็บ API Key ดิบในหน้าเว็บหรือฐานข้อมูล
2. **SSRF-Safe Custom Base URL**: `aiProviderSettingsSchema` อนุญาตเฉพาะ `https://` (หรือ `http://localhost` / `127.0.0.1` สำหรับทดสอบภายใน)
3. **Privacy-by-Default (`store: false`)**: คำขอไปยัง Gemini Interactions API ตั้งค่า `store: false` เพื่อไม่จัดเก็บไฟล์เสียงหรือข้อความคำสั่งไว้บนปลายทางโดยไม่จำเป็น
4. **Authentication & Validation**: ทุก Endpoint บังคับตรวจ `requireAuthUser()` / `requireRoleUser()` และ Validate Payload ด้วย Zod Shared Schema (`ALLOWED_AUDIO_MIME_TYPES`, จำกัดขนาดไฟล์เสียงสูงสุด `10 MB`)
5. **Zero AI Price Trust**: แม้โมเดล AI จะวิเคราะห์ชื่อสินค้าและจำนวน ระบบจะไม่เชื่อราคาที่ส่งมาจาก AI หรือ Browser แต่จะดึงราคาจริงจากฐานข้อมูลและคำนวณด้วย `Decimal.js`
6. **Approval Gate Preserved**: โหมด `AUTO_CREATE_DRAFT` สร้างเฉพาะ `DRAFT` เท่านั้น ห้ามข้ามขั้นตอน Review/Approve ก่อนออก PDF

---

## 4. การจัดการ Error (Error Matrix)

| HTTP Status | สาเหตุ | พฤติกรรมที่ระบบแจ้งผู้ใช้ |
| --- | --- | --- |
| `400` | รูปแบบไฟล์เสียงไม่รองรับ / Payload ไม่ครบ | แจ้งให้บันทึกเสียงใหม่หรือตรวจสอบข้อความ |
| `401` | ไม่มี Bearer Token หรือเซสชันหมดอายุ | บังคับกลับหน้าเข้าสู่ระบบ |
| `403` | สิทธิ์ Gemini API Key ไม่เพียงพอ | แจ้งให้ตรวจสอบสิทธิ์คีย์ใน Settings > Secrets |
| `413` | ไฟล์เสียงเกิน 10 MB | แจ้งให้บันทึกข้อความที่กระชับขึ้น |
| `422` | ถอดความแล้วไม่พบข้อความเสียงพูด | แจ้งให้พูดชัดเจนขึ้นแล้วลองใหม่ |
| `429` | เกิน Rate Limit / Quota ของ Gemini API | แจ้งให้รอสักครู่แล้วลองใหม่ |
| `503` | ยังไม่ได้ตั้งค่า `GEMINI_API_KEY` บนเซิร์ฟเวอร์ | แนะนำให้ตรวจสอบ Settings > Secrets หรือสลับไปใช้ Web Speech API |

---

## 5. แนวทางการทดสอบ (Verification Checklist)

1. **Build & Type Check**: `npm run lint` (`tsc --noEmit`) และ `npm run build` (`next build`)
2. **Unauthorized Protection**: เรียก `POST /api/voice-quotation/process` โดยไม่มี Token ต้องได้ `401`
3. **Web Speech Mode**: เปิดผ่าน Chrome/Edge กด `เริ่มพูดสั่งงาน` พูดชื่อสินค้า + จำนวน ตรวจสอบว่าข้อความขึ้นและสามารถแก้ไขก่อนกดวิเคราะห์ได้
4. **Gemini Audio Mode**: บันทึกเสียงภาษาไทยปนอังกฤษ (เช่น รุ่นสินค้า + จำนวน) หรืออัปโหลดไฟล์ `.wav`/`.mp3`/`.m4a`/`.webm` ทดสอบทั้งปุ่ม **ถอดความอย่างเดียว** และ **วิเคราะห์และสร้าง Draft Proposal**
5. **Auto-Draft & Safe Fallback**:
   - พูดชื่อลูกค้าครบ + สินค้าตรงคลังทั้งหมด -> สร้าง `DRAFT` และมี Audit Log `VOICE_QUOTATION_AUTO_CREATED`
   - พูดสินค้าที่ไม่มีในคลังหรือลืมระบุลูกค้า -> ต้อง Fallback กลับมาที่ `Draft Proposal` พร้อมข้อความแจ้งเหตุผล
6. **Price Tamper Check**: เปลี่ยนราคาสินค้าฝั่ง Client ก่อนกด `confirm` -> ยอดที่บันทึกจริงต้องอ้างอิงราคาจากคลังฝั่ง Server เท่านั้น

---

## 6. การแก้ไขปัญหาเบื้องต้น (Troubleshooting)

- **Web Speech API ใช้งานไม่ได้บน Safari/Firefox**: เปลี่ยนปุ่มรูปแบบการรับเสียงเป็น **Gemini Audio** เพื่อบันทึกผ่าน `MediaRecorder` หรืออัปโหลดไฟล์เสียงแทน
- **ไมโครโฟนขึ้น Permission Denied**: ตรวจสอบสิทธิ์ไมโครโฟนของเว็บไซต์ในเบราว์เซอร์ (และต้องเปิดผ่าน `https://` หรือ `localhost`)
- **ได้ Error `404` จาก Gemini Transcription**: ตรวจสอบว่าใช้ `getGeminiAudioClient()` ที่ตั้งค่า `apiVersion: 'v1beta'` เสมอ
- **Deploy แยกบริการ Vercel + Railway**: ตรวจสอบว่าตั้งค่า `GEMINI_API_KEY` บน Railway API แล้ว และเปิด Route `/voice-quotation/*` ใน `apps/api/src/server.ts` ให้ตรงกัน
