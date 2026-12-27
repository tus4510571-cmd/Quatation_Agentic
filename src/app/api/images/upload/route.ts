import { uploadImageSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';
import { uploadPrivateImage } from '@/modules/storage/storage.provider.ts';

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = uploadImageSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError('รูปแบบข้อมูลรูปภาพไม่ถูกต้อง', 400);
    }
    const image = await uploadPrivateImage(actor, parsed.data);
    return jsonOk({ image }, 201);
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถบันทึกไฟล์รูปภาพได้');
  }
}
