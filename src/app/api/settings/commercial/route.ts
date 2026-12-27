import { commercialSettingsSchema } from '@validation/index';
import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { updateCommercialSettings } from '@/modules/settings/settings.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const body = await req.json();
    const parsed = commercialSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลภาษี/สกุลเงินไม่ถูกต้อง', 400);
    }
    return jsonOk({ commercial: await updateCommercialSettings(actor, parsed.data) });
  } catch (err) {
    return handleServiceError(err);
  }
}
