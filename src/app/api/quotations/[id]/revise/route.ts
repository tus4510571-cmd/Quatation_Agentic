import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { reviseQuotation } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAuthUser(req.headers);
    const { id } = await context.params;
    return jsonOk({ quotation: await reviseQuotation(actor, id) }, 201);
  } catch (err) {
    return handleServiceError(err);
  }
}
