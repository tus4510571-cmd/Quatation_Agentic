import path from 'node:path';

const parsePositiveInt = (raw: string | undefined, fallback: number): number => {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const serverEnv = {
  port: parsePositiveInt(process.env.PORT, 3000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  dataDir: path.resolve(process.cwd(), 'data'),
  privateStorageDir: path.resolve(process.cwd(), 'storage_private'),
  maxUploadBytes: parsePositiveInt(process.env.MAX_UPLOAD_BYTES, 5 * 1024 * 1024),
  sessionTtlMs: 12 * 60 * 60 * 1000,
  allowedOrigin: (process.env.ALLOWED_ORIGIN ?? process.env.FRONTEND_URL ?? '').trim(),
  googleDrive: {
    hasClientId: Boolean(process.env.GOOGLE_CLIENT_ID),
    hasClientSecret: Boolean(process.env.GOOGLE_CLIENT_SECRET),
    hasRedirectUri: Boolean(process.env.GOOGLE_REDIRECT_URI),
    hasTokenEncryptionKey: Boolean(process.env.GOOGLE_TOKEN_ENCRYPTION_KEY),
    defaultFolderId: (process.env.GOOGLE_DRIVE_FOLDER_ID ?? '').trim(),
  },
};
