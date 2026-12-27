import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { returnQuotationToDraft } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const reason = typeof body?.reason === 'string' ? body.reason : undefined;
    return jsonOk({ quotation: await returnQuotationToDraft(actor, id, reason) });
  } catch (err) {
    return handleServiceError(err);
  }
}
