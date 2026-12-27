import { productSchema } from '@validation/index';
import { requireAuthUser, requireRoleUser } from '@/modules/identity/auth.service.ts';
import { deleteProduct, updateProduct } from '@/modules/product/product.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAuthUser(req.headers);
    const { id } = await context.params;
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลสินค้าไม่ถูกต้อง', 400);
    }
    const product = await updateProduct(actor, id, parsed.data);
    return jsonOk({ product });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireRoleUser(req.headers, 'OWNER', 'ADMIN');
    const { id } = await context.params;
    const deletedId = await deleteProduct(actor, id);
    return jsonOk({ ok: true, id: deletedId });
  } catch (err) {
    return handleServiceError(err);
  }
}
