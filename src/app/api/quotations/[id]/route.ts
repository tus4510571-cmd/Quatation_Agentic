import { quotationInputSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { getQuotationById, updateQuotation } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAuthUser(req.headers);
    const { id } = await context.params;
    return jsonOk({ quotation: getQuotationById(id) });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAuthUser(req.headers);
    const { id } = await context.params;
    const body = await req.json();
    const parsed = quotationInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลใบเสนอราคาไม่ถูกต้อง', 400);
    }
    const quotation = await updateQuotation(actor, id, parsed.data);
    return jsonOk({ quotation });
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถบันทึกการแก้ไขได้');
  }
}
