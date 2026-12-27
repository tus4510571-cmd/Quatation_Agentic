import { customerSchema } from '@validation/index';
import { deleteCustomer, updateCustomer } from '@/modules/customer/customer.service.ts';
import { requireAuthUser, requireRoleUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAuthUser(req.headers);
    const { id } = await context.params;
    const body = await req.json();
    const parsed = customerSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลลูกค้าไม่ถูกต้อง', 400);
    }
    const customer = await updateCustomer(actor, id, parsed.data);
    return jsonOk({ customer });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    const deletedId = await deleteCustomer(actor, id);
    return jsonOk({ ok: true, id: deletedId });
  } catch (err) {
    return handleServiceError(err);
  }
}
