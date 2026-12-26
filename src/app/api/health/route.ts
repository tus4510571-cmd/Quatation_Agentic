import { jsonOk } from '@/modules/shared/http.ts';

export async function GET() {
  return jsonOk({
    status: 'ok',
    service: 'auto-quotation-nextjs-api',
    timestamp: new Date().toISOString(),
  });
}
