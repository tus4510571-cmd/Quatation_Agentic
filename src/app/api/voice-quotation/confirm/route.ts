import { voiceConfirmQuotationSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http';
import { confirmVoiceQuotation } from '@/modules/voice-quotation/voice-quotation.service';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = voiceConfirmQuotationSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลใบเสนอราคาไม่ถูกต้อง', 400);
    }
    const quotation = await confirmVoiceQuotation(actor, parsed.data);
    return jsonOk({ quotation }, 201);
  } catch (err) {
    return handleServiceError(err);
  }
}
