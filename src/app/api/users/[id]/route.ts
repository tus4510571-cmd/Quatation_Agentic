import { updateUserSchema } from '@validation/index';
import { requireRoleUser, updateTeamUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    const body = await req.json();
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลผู้ใช้ไม่ถูกต้อง', 400);
    }
    const user = await updateTeamUser(actor, id, parsed.data);
    return jsonOk({ user });
  } catch (err) {
    return handleServiceError(err);
  }
}
