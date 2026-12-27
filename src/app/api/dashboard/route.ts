import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { getDashboardSummary } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    return jsonOk(getDashboardSummary());
  } catch (err) {
    return handleServiceError(err);
  }
}
