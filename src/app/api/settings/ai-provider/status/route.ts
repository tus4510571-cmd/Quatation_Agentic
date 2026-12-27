import { requireAuthUser } from '@/modules/identity/auth.service';
import { handleServiceError, jsonOk } from '@/modules/shared/http';
import { getAiConnectionStatus } from '@/modules/ai/ai-provider.registry';

export const runtime = 'nodejs';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    return jsonOk({ status: getAiConnectionStatus() }, 200);
  } catch (err) {
    return handleServiceError(err);
  }
}
