import { requireRoleUser } from '@/modules/identity/auth.service';
import { handleServiceError, jsonOk } from '@/modules/shared/http';
import { testAiConnection } from '@/modules/ai/ai-provider.registry';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const status = await testAiConnection();
    return jsonOk({ status }, 200);
  } catch (err) {
    return handleServiceError(err);
  }
}
