import { generateQuotationDocument } from '@/modules/document/document.service.ts';
import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    return jsonOk(await generateQuotationDocument(actor, id));
  } catch (err) {
    return handleServiceError(err);
  }
}
