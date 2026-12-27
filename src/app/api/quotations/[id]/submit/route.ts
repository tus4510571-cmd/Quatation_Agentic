import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { submitQuotation } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAuthUser(req.headers);
    const { id } = await context.params;
    return jsonOk({ quotation: await submitQuotation(actor, id) });
  } catch (err) {
    return handleServiceError(err);
  }
}
