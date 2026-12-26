// Auth token is held strictly in JS memory (never localStorage or sessionStorage!)
let inMemoryToken: string | null = null;
let onUnauthorizedCallback: (() => void) | null = null;

export function setAuthToken(token: string | null): void {
  inMemoryToken = token;
}

export function getAuthToken(): string | null {
  return inMemoryToken;
}

export function setUnauthorizedHandler(handler: () => void): void {
  onUnauthorizedCallback = handler;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  if (inMemoryToken) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }
  if (typeof options.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(path, { ...options, headers });

  if (res.status === 401 && inMemoryToken && !path.startsWith('/api/auth/login')) {
    inMemoryToken = null;
    onUnauthorizedCallback?.();
  }

  let data: unknown = null;
  const contentType = res.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    data = await res.json();
  }

  if (!res.ok) {
    const errMsg =
      data && typeof data === 'object' && 'error' in data && typeof (data as { error: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `คำขอล้มเหลว (${res.status})`;
    throw new ApiError(res.status, errMsg);
  }

  return data as T;
}

export async function apiUploadImage(
  file: File,
  linkedType: 'PRODUCT' | 'QUOTATION_ITEM' | 'COMPANY_LOGO',
  linkedId = 'unlinked',
): Promise<{ id: string; originalName: string; mimeType: string; size: number; proxyUrl: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์ได้'));
    reader.readAsDataURL(file);
  });

  const res = await apiFetch<{
    image: { id: string; originalName: string; mimeType: string; size: number; proxyUrl: string };
  }>('/api/images/upload', {
    method: 'POST',
    body: JSON.stringify({
      fileName: file.name,
      dataBase64: dataUrl,
      linkedType,
      linkedId,
    }),
  });
  return res.image;
}

/**
 * Fetches private images using the Authorization Bearer header so zero tokens appear in URLs or history.
 */
export async function apiFetchPrivateImageBlobUrl(imageId: string): Promise<string> {
  const headers = new Headers();
  if (inMemoryToken) {
    headers.set('Authorization', `Bearer ${inMemoryToken}`);
  }
  const res = await fetch(`/api/images/${encodeURIComponent(imageId)}`, {
    headers,
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Image access denied');
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}
