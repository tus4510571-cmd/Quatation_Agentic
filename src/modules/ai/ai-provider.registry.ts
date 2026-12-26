import type { AiConnectionStatus, AiProviderSettings } from '@shared-types/index';
import { loadDb } from '../shared/store.ts';
import {
  AI_PROVIDER_DEFAULTS,
  AI_PROVIDER_ENV_VARS,
  getProviderApiKey,
  type AiProviderAdapter,
  type AiStructuredJsonParams,
  type AiTranscribeParams,
} from './ai-provider.interface.ts';
import {
  getGeminiAudioClient,
  getGeminiClient,
  mapGeminiError,
} from './gemini.client.ts';
import { createOpenAiCompatibleAdapter } from './openai-compatible.adapter.ts';
import { createAnthropicAdapter } from './anthropic.adapter.ts';

function createGeminiAdapter(): AiProviderAdapter {
  return {
    provider: 'GEMINI',
    transcriptionSupported: true,

    async transcribeAudio(params: AiTranscribeParams): Promise<string> {
      try {
        const audioAi = getGeminiAudioClient();
        const interaction = await audioAi.interactions.create({
          model: params.model,
          input: [
            {
              type: 'audio',
              data: params.audioBase64,
              mime_type: params.mimeType,
            },
            {
              type: 'text',
              text: params.prompt,
            },
          ],
          store: false,
        });
        return (interaction.output_text ?? '').trim();
      } catch (err) {
        throw mapGeminiError(err);
      }
    },

    async generateStructuredJson(params: AiStructuredJsonParams): Promise<string> {
      try {
        const ai = getGeminiClient();
        const interaction = await ai.interactions.create({
          model: params.model,
          input: params.userPrompt,
          system_instruction: params.systemInstruction,
          generation_config: {
            thinking_level: 'low',
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: params.jsonSchema,
          },
          store: false,
        });
        return (interaction.output_text ?? '').trim();
      } catch (err) {
        throw mapGeminiError(err);
      }
    },

    async testConnection(params: { extractionModel: string }): Promise<string> {
      try {
        const ai = getGeminiClient();
        await ai.interactions.create({
          model: params.extractionModel,
          input: 'Reply with OK',
          generation_config: { thinking_level: 'low' },
          store: false,
        });
        return `เชื่อมต่อ Google Gemini (${params.extractionModel}) สำเร็จ`;
      } catch (err) {
        throw mapGeminiError(err);
      }
    },
  };
}

export function getActiveAiSettings(): AiProviderSettings {
  const db = loadDb();
  const cfg = db.settings.aiProvider;
  const defaults = AI_PROVIDER_DEFAULTS[cfg.provider];
  return {
    ...cfg,
    extractionModel: cfg.extractionModel || defaults.extractionModel,
    transcriptionModel: cfg.transcriptionModel ?? defaults.transcriptionModel,
    baseUrl: cfg.baseUrl || defaults.baseUrl,
  };
}

export function getAiAdapter(settings?: AiProviderSettings): AiProviderAdapter {
  const active = settings ?? getActiveAiSettings();
  switch (active.provider) {
    case 'OPENAI':
      return createOpenAiCompatibleAdapter('OPENAI', active.baseUrl);
    case 'OPENAI_COMPATIBLE':
      return createOpenAiCompatibleAdapter('OPENAI_COMPATIBLE', active.baseUrl);
    case 'ANTHROPIC':
      return createAnthropicAdapter(active.baseUrl);
    case 'GEMINI':
    default:
      return createGeminiAdapter();
  }
}

/**
 * In-memory cache of last live probe result so UI status badges stay instant without spamming paid APIs.
 */
const globalForAiStatus = globalThis as unknown as {
  __autoQuoteLastAiStatus?: AiConnectionStatus;
};

export function getAiConnectionStatus(): AiConnectionStatus {
  const settings = getActiveAiSettings();
  const envVarName = AI_PROVIDER_ENV_VARS[settings.provider];
  const configured = Boolean(getProviderApiKey(settings.provider));
  const defaults = AI_PROVIDER_DEFAULTS[settings.provider];

  const cached = globalForAiStatus.__autoQuoteLastAiStatus;
  if (
    cached &&
    cached.provider === settings.provider &&
    cached.extractionModel === settings.extractionModel &&
    cached.configured === configured
  ) {
    return cached;
  }

  return {
    connected: configured,
    configured,
    provider: settings.provider,
    extractionModel: settings.extractionModel,
    transcriptionModel: settings.transcriptionModel,
    envVarName,
    transcriptionSupported: defaults.transcriptionSupported,
    checkedAt: new Date().toISOString(),
    message: configured
      ? `พบ ${envVarName} บนเซิร์ฟเวอร์ (พร้อมใช้งาน)`
      : `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์`,
  };
}

export async function testAiConnection(): Promise<AiConnectionStatus> {
  const settings = getActiveAiSettings();
  const envVarName = AI_PROVIDER_ENV_VARS[settings.provider];
  const configured = Boolean(getProviderApiKey(settings.provider));
  const defaults = AI_PROVIDER_DEFAULTS[settings.provider];
  const checkedAt = new Date().toISOString();

  if (!configured) {
    const status: AiConnectionStatus = {
      connected: false,
      configured: false,
      provider: settings.provider,
      extractionModel: settings.extractionModel,
      transcriptionModel: settings.transcriptionModel,
      envVarName,
      transcriptionSupported: defaults.transcriptionSupported,
      checkedAt,
      message: `ไม่พบ ${envVarName} บนเซิร์ฟเวอร์ กรุณาตั้งค่า Environment Variable`,
    };
    globalForAiStatus.__autoQuoteLastAiStatus = status;
    return status;
  }

  try {
    const adapter = getAiAdapter(settings);
    const msg = await adapter.testConnection({
      extractionModel: settings.extractionModel,
      baseUrl: settings.baseUrl,
    });
    const status: AiConnectionStatus = {
      connected: true,
      configured: true,
      provider: settings.provider,
      extractionModel: settings.extractionModel,
      transcriptionModel: settings.transcriptionModel,
      envVarName,
      transcriptionSupported: defaults.transcriptionSupported,
      checkedAt,
      message: msg,
    };
    globalForAiStatus.__autoQuoteLastAiStatus = status;
    return status;
  } catch (err) {
    const message =
      err && typeof err === 'object' && 'message' in err
        ? String((err as { message: unknown }).message)
        : 'เชื่อมต่อผู้ให้บริการ AI ไม่สำเร็จ';
    const status: AiConnectionStatus = {
      connected: false,
      configured: true,
      provider: settings.provider,
      extractionModel: settings.extractionModel,
      transcriptionModel: settings.transcriptionModel,
      envVarName,
      transcriptionSupported: defaults.transcriptionSupported,
      checkedAt,
      message,
    };
    globalForAiStatus.__autoQuoteLastAiStatus = status;
    return status;
  }
}

export function clearCachedAiStatus(): void {
  globalForAiStatus.__autoQuoteLastAiStatus = undefined;
}
