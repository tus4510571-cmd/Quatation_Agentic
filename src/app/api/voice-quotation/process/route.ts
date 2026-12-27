import { voiceProcessSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http';
import { processVoiceQuotation } from '@/modules/voice-quotation/voice-quotation.service';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = voiceProcessSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลคำสั่งเสียงไม่ถูกต้อง', 400);
    }
    const result = await processVoiceQuotation(actor, parsed.data);
    return jsonOk(result, result.resultType === 'CREATED_DRAFT' ? 201 : 200);
  } catch (err) {
    return handleServiceError(err);
  }
}
