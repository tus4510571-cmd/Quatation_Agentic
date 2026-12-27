import { googleDriveSettingsSchema } from '@validation/index';
import { updateGoogleDriveSettings } from '@/modules/google-drive/google-drive.service.ts';
import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const body = await req.json();
    const parsed = googleDriveSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError('ข้อมูลตั้งค่า Google Drive ไม่ถูกต้อง', 400);
    }
    return jsonOk({ googleDrive: await updateGoogleDriveSettings(actor, parsed.data) });
  } catch (err) {
    return handleServiceError(err);
  }
}
