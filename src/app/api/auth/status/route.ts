import { getAuthStatus } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function GET() {
  try {
    return jsonOk(await getAuthStatus());
  } catch (err) {
    return handleServiceError(err);
  }
}
