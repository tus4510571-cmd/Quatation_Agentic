import { requireAuthUser } from '@/modules/identity/auth.service.ts';
import { handleServiceError } from '@/modules/shared/http.ts';
import { readPrivateImageById } from '@/modules/storage/storage.provider.ts';

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await requireAuthUser(req.headers);
    const { id } = await context.params;
    const { fileRecord, data } = await readPrivateImageById(id);
    return new Response(new Uint8Array(data), {
      status: 200,
      headers: {
        'Content-Type': fileRecord.mimeType,
        'Content-Length': String(data.length),
        'Cache-Control': 'private, no-store, max-age=0',
        Pragma: 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Content-Disposition': 'inline',
      },
    });
  } catch (err) {
    return handleServiceError(err, 'ไม่สามารถอ่านไฟล์จาก Private Storage ได้');
  }
}
