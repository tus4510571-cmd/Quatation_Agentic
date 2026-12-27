import { aiProviderSettingsSchema } from '@validation/index';
import { requireRoleUser } from '@/modules/identity/auth.service';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http';
import { updateAiProviderSettings } from '@/modules/settings/settings.service';

export const runtime = 'nodejs';

export async function PUT(req: Request) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const body = await req.json();
    const parsed = aiProviderSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลผู้ให้บริการ AI ไม่ถูกต้อง', 400);
    }
    const result = await updateAiProviderSettings(actor, parsed.data);
    return jsonOk(result, 200);
  } catch (err) {
    return handleServiceError(err);
  }
}
