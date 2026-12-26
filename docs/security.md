# Security Controls

- **Zero Secret Leakage:** ค่า `GOOGLE_CLIENT_SECRET`, Refresh Token และ Encryption Key อยู่ฝั่ง Server (`process.env`) เท่านั้น
- **Authentication & Sessions:** แฮชรหัสผ่านด้วย `scrypt` + random salt + `timingSafeEqual`; Token เก็บในหน่วยความจำฝั่ง Client (ไม่เก็บใน `localStorage` / `sessionStorage`)
- **Private Image Proxy:** ตรวจสิทธิ์ `401` ก่อนเสิร์ฟรูปทุกครั้ง, ตรวจ Magic Byte จริง (`PNG`/`JPEG`/`WEBP`/`GIF`), จำกัดขนาดไฟล์และอัตราอัปโหลด, ป้องกัน Path Traversal และใส่ `Cache-Control: private, no-store`
- **Financial Integrity:** คำนวณด้วย `decimal.js` ฝั่ง Server ทุกครั้ง และบังคับ Human-in-the-Loop Gate ก่อนสร้างเอกสาร PDF
- **Audit Trail:** บันทึก Append-only ทุกเหตุการณ์สำคัญ
