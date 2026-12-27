import { productSchema } from '@validation/index';
import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { createProduct, listProducts } from '@/modules/product/product.service.ts';
import { handleServiceError, jsonError, jsonOk } from '@/modules/shared/http.ts';

export async function GET(req: Request) {
  try {
    await requireAuthUser(req.headers);
    const { searchParams } = new URL(req.url);
    return jsonOk({ products: listProducts(searchParams.get('q') ?? '') });
  } catch (err) {
    return handleServiceError(err);
  }
}

export async function POST(req: Request) {
  try {
    const actor = await requireAuthUser(req.headers);
    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message ?? 'ข้อมูลสินค้าไม่ถูกต้อง', 400);
    }
    const product = await createProduct(actor, parsed.data);
    return jsonOk({ product }, 201);
  } catch (err) {
    return handleServiceError(err);
  }
}
