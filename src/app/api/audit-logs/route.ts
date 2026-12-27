import { listAuditLogs } from '@/modules/audit/audit.service.ts';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    const { searchParams } = new URL(req.url);
    const limitRaw = searchParams.get('limit');
    const limit = limitRaw ? Number.parseInt(limitRaw, 10) : 100;
    const logs = listAuditLogs({
      limit: Number.isFinite(limit) ? limit : 100,
      entityId: searchParams.get('entityId') ?? '',
    });
    return jsonOk({ logs });
  } catch (err) {
    return handleServiceError(err);
  }
}
