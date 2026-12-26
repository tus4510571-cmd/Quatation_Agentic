import type { GoogleDriveSettings, SafeUser } from '@shared-types/index';
import { serverEnv } from '../config/env.ts';
import { loadDb, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog, diffFields } from '../audit/audit.service.ts';

export function getGoogleDriveEnvStatus() {
  return {
    googleClientIdConfigured: serverEnv.googleDrive.hasClientId,
    googleClientSecretConfigured: serverEnv.googleDrive.hasClientSecret,
    googleRedirectUriConfigured: serverEnv.googleDrive.hasRedirectUri,
    googleTokenEncryptionConfigured: serverEnv.googleDrive.hasTokenEncryptionKey,
  };
}

export function getGoogleDriveSettings(): GoogleDriveSettings {
  return loadDb().settings.googleDrive;
}

export async function updateGoogleDriveSettings(
  actor: SafeUser,
  data: Omit<GoogleDriveSettings, 'updatedAt' | 'updatedBy'>,
) {
  return withDbTransaction((db) => {
    const before = { ...db.settings.googleDrive };
    db.settings.googleDrive = {
      ...data,
      updatedAt: new Date().toISOString(),
      updatedBy: actor.name,
    };
    appendAuditLog(db, {
      actor,
      action: 'GOOGLE_DRIVE_FOLDER_UPDATED',
      entityType: 'SETTINGS',
      entityId: 'google-drive',
      entityLabel: data.folderName || data.folderId,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        db.settings.googleDrive as unknown as Record<string, unknown>,
        ['mode', 'driveType', 'folderId', 'folderName', 'pickerConfigured', 'enforcePrivateOnly'],
      ),
    });
    return db.settings.googleDrive;
  });
}
