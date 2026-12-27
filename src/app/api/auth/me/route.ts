import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    const user = await requireAuthUser(req.headers);
    return jsonOk({ user });
  } catch (err) {
    return handleServiceError(err);
  }
}
