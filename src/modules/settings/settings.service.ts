import type {
  AiProviderSettings,
  AiProviderType,
  CommercialSettings,
  SafeUser,
  SellerProfile,
} from '@shared-types/index';
import { loadDb, withDbTransaction } from '../shared/store.ts';
import { appendAuditLog, diffFields } from '../audit/audit.service.ts';
import { getGoogleDriveEnvStatus } from '../google-drive/google-drive.service.ts';
import {
  clearCachedAiStatus,
  getActiveAiSettings,
  getAiConnectionStatus,
} from '../ai/ai-provider.registry.ts';

export function getAllSettings() {
  const db = loadDb();
  return {
    seller: db.settings.seller,
    commercial: db.settings.commercial,
    googleDrive: db.settings.googleDrive,
    aiProvider: getActiveAiSettings(),
    aiConnectionStatus: getAiConnectionStatus(),
    envStatus: getGoogleDriveEnvStatus(),
  };
}

export async function updateSellerProfile(actor: SafeUser, data: SellerProfile) {
  return withDbTransaction((db) => {
    const before = { ...db.settings.seller };
    db.settings.seller = {
      ...db.settings.seller,
      ...data,
      logoImageId:
        data.logoImageId !== undefined ? data.logoImageId : db.settings.seller.logoImageId,
    };
    appendAuditLog(db, {
      actor,
      action: 'SELLER_SETTINGS_UPDATED',
      entityType: 'SETTINGS',
      entityId: 'seller',
      entityLabel: db.settings.seller.companyNameTh,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        db.settings.seller as unknown as Record<string, unknown>,
        ['companyNameTh', 'taxId', 'branch', 'address', 'phone', 'email', 'bankAccountNumber', 'logoImageId'],
      ),
    });
    return db.settings.seller;
  });
}

export async function updateCommercialSettings(
  actor: SafeUser,
  data: Omit<CommercialSettings, 'exchangeRates'>,
) {
  return withDbTransaction((db) => {
    const before = { ...db.settings.commercial };
    db.settings.commercial = {
      ...db.settings.commercial,
      ...data,
      numberPrefix: data.numberPrefix.toUpperCase(),
    };
    appendAuditLog(db, {
      actor,
      action: 'COMMERCIAL_SETTINGS_UPDATED',
      entityType: 'SETTINGS',
      entityId: 'commercial',
      entityLabel: `${db.settings.commercial.defaultCurrency} / VAT ${db.settings.commercial.defaultTaxRate}%`,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        db.settings.commercial as unknown as Record<string, unknown>,
        ['defaultCurrency', 'defaultTaxMode', 'defaultTaxRate', 'defaultValidityDays', 'numberPrefix'],
      ),
    });
    return db.settings.commercial;
  });
}

export async function updateAiProviderSettings(
  actor: SafeUser,
  data: {
    provider: AiProviderType;
    extractionModel: string;
    transcriptionModel: string;
    baseUrl: string;
  },
): Promise<{ aiProvider: AiProviderSettings; aiConnectionStatus: ReturnType<typeof getAiConnectionStatus> }> {
  const updated = await withDbTransaction((db) => {
    const before = { ...db.settings.aiProvider };
    const next: AiProviderSettings = {
      provider: data.provider,
      extractionModel: data.extractionModel.trim(),
      transcriptionModel: data.transcriptionModel.trim(),
      baseUrl: data.baseUrl.trim(),
      updatedAt: new Date().toISOString(),
      updatedBy: actor.name,
    };
    db.settings.aiProvider = next;
    appendAuditLog(db, {
      actor,
      action: 'AI_PROVIDER_SETTINGS_UPDATED',
      entityType: 'SETTINGS',
      entityId: 'ai-provider',
      entityLabel: `${next.provider} · ${next.extractionModel}`,
      changes: diffFields(
        before as unknown as Record<string, unknown>,
        next as unknown as Record<string, unknown>,
        ['provider', 'extractionModel', 'transcriptionModel', 'baseUrl'],
      ),
    });
    return next;
  });

  clearCachedAiStatus();
  return {
    aiProvider: updated,
    aiConnectionStatus: getAiConnectionStatus(),
  };
}

