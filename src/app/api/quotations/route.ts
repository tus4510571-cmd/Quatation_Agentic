import { quotationInputSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { createQuotation, listQuotations } from '@/modules/quotation/quotation.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    const { searchParams } = new URL(req.url);
    return jsonOk({
      quotations: listQuotations({
        status: searchParams.get('status') ?? '',
        q: searchParams.get('q') ?? '',
      }),
    });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = quotationInputSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลใบเสนอราคาไม่ถูกต้อง', 400);
    }
    const quotation = await createQuotation(actor, parsed.data);
    return jsonOk({ quotation }, 201);
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถสร้างใบเสนอราคาได้');
  }
}
