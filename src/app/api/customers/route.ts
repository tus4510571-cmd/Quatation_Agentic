import { customerSchema } from '@validation/index';
import { createCustomer, listCustomers } from '@/modules/customer/customer.service.ts';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    const { searchParams } = new URL(req.url);
    return jsonOk({ customers: listCustomers(searchParams.get('q') ?? '') });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = customerSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลลูกค้าไม่ถูกต้อง', 400);
    }
    const customer = await createCustomer(actor, parsed.data);
    return jsonOk({ customer }, 201);
  } catch (err) {
    return handleServiceError(err);
  }
}
