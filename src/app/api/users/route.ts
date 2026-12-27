import { createUserSchema } from '@validation/index';
import { createTeamUser, listUsers, requireRoleUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    return jsonOk({ users: listUsers() });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function POST(req: Request) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลผู้ใช้ไม่ถูกต้อง', 400);
    }
    const user = await createTeamUser(actor, parsed.data);
    return jsonOk({ user }, 201);
  } catch (err) {
    return handleServiceError(err);
  }
}
