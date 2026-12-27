import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { getAllSettings } from '@/modules/settings/settings.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    return jsonOk(getAllSettings());
  } catch (err) {
    return handleServiceError(err);
  }
}
