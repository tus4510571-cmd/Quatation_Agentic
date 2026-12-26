import { NextResponse } from 'next/server';

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    },
  });
}

export function jsonError(error: string, status = 400) {
  return NextResponse.json(
    { error },
    {
      status,
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'no-store',
      },
    },
  );
}

export function getBearerTokenFromHeaders(headers: Headers): string | null {
  const authHeader = headers.get('authorization') ?? '';
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice('Bearer '.length).trim();
  return token || null;
}

export function handleServiceError(err: unknown, fallback = 'เกิดข้อผิดพลาดภายในระบบ') {
  if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
    const status = Number((err as { status: unknown }).status) || 400;
    const message = String((err as { message: unknown }).message) || fallback;
    return jsonError(message, status);
  }
  console.error('API route error:', err);
  return jsonError(fallback, 500);
}
