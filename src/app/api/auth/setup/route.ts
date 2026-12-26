import { setupSchema } from '@validation/index';
import { setupFirstOwner } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = setupSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลไม่ถูกต้อง', 400);
    }
    const result = await setupFirstOwner(parsed.data);
    return jsonOk(result, 201);
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถสร้างบัญชีผู้ดูแลได้');
  }
}
