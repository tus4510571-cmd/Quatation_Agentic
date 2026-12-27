import { sellerSettingsSchema } from '@validation/index';
import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { updateSellerProfile } from '@/modules/settings/settings.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const body = await req.json();
    const parsed = sellerSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลบริษัทไม่ถูกต้อง', 400);
    }
    const seller = await updateSellerProfile(actor, {
      ...parsed.data,
      logoImageId: parsed.data.logoImageId ?? null,
    });
    return jsonOk({ seller });
  } catch (err) {
    return handleServiceError(err);
  }
}
