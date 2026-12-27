import { logoutToken, requireAuthUser } from '@/modules/identity/auth.service.ts';
import { getBearerTokenFromHeaders, handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request) {
  try {
    const user = await requireAuthUser(req.headers);
    await logoutToken(getBearerTokenFromHeaders(req.headers), user);
    return jsonOk({ ok: true });
  } catch (err) {
    return handleServiceError(err);
  }
}
