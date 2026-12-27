import { acceptQuotationSchema } from '@validation/index';
import { requireRoleUser } from '@/modules/identity/auth.service.ts';
import { acceptQuotation } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    const body = await req.json();
    const parsed = acceptQuotationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'กรุณาระบุหลักฐานการตอบรับจากลูกค้า', 400);
    }
    return jsonOk({ quotation: await acceptQuotation(actor, id, parsed.data.evidence) });
  } catch (err) {
    return handleServiceError(err);
  }
}
