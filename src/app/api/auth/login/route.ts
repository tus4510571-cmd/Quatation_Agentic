import { loginSchema } from '@validation/index';
import { loginWithPassword } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError('กรุณากรอกอีเมลและรหัสผ่านให้ถูกต้อง', 400);
    }
    const result = await loginWithPassword(parsed.data.email, parsed.data.password);
    return jsonOk(result);
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถเข้าสู่ระบบได้');
  }
}
