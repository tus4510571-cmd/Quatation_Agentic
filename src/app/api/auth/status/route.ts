import { getAuthStatus } from '@/modules/identity/auth.service.ts';
import { jsonOk } from '@/modules/shared/http.ts';

export async function GET() {
  return jsonOk(getAuthStatus());
}
