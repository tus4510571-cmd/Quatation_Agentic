import type { AiProviderType } from '@shared-types/index';
import {
  AI_PROVIDER_DEFAULTS,
  AI_PROVIDER_ENV_VARS,
  extractJsonText,
  getProviderApiKey,
  normalizeSafeBaseUrl,
  type AiProviderAdapter,
  type AiStructuredJsonParams,
  type AiTranscribeParams,
} from './ai-provider.interface.ts';

function mimeToExt(mimeType: string): string {
  if (mimeType.includes('wav')) return 'wav';
  if (mimeType.includes('mp3') || mimeType.includes('mpeg')) return 'mp3';
  if (mimeType.includes('mp4') || mimeType.includes('m4a')) return 'm4a';
  if (mimeType.includes('ogg')) return 'ogg';
  if (mimeType.includes('flac')) return 'flac';
  return 'webm';
}

export function createOpenAiCompatibleAdapter(
  provider: Extract<AiProviderType, 'OPENAI' | 'OPENAI_COMPATIBLE'>,
  configuredBaseUrl: string,
): AiProviderAdapter {
  const envVarName = AI_PROVIDER_ENV_VARS[provider];
  const fallbackBase =
    provider === 'OPENAI_COMPATIBLE'
      ? (process.env.CUSTOM_AI_BASE_URL?.trim() || AI_PROVIDER_DEFAULTS.OPENAI_COMPATIBLE.baseUrl)
      : AI_PROVIDER_DEFAULTS.OPENAI.baseUrl;

  const getKeyOrThrow = (): string => {
    const key = getProviderApiKey(provider);
    if (!key) {
      throw {
        status: 503,
        message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`,
      };
    }
    return key;
  };

  return {
    provider,
    transcriptionSupported: true,

    async transcribeAudio(params: AiTranscribeParams): Promise<string> {
      const apiKey = getKeyOrThrow();
      const baseUrl = normalizeSafeBaseUrl(configuredBaseUrl, fallbackBase);
      const buffer = Buffer.from(params.audioBase64, 'base64');
      const ext = mimeToExt(params.mimeType);
      const formData = new FormData();
      formData.append(
        'file',
        new Blob([buffer], { type: params.mimeType }),
        `voice-command.${ext}`,
      );
      formData.append('model', params.model);
      formData.append('language', 'th');
      formData.append('prompt', params.prompt);

      const res = await fetch(`${baseUrl}/audio/transcriptions`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: formData,
        signal: AbortSignal.timeout(45_000),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        throw {
          status: res.status === 401 || res.status === 403 ? res.status : 502,
          message: `ไม่สามารถถอดความเสียงผ่าน ${provider} ได้ (${res.status})${errBody ? '' : ''}`,
        };
      }

      const data = (await res.json()) as { text?: string };
      return (data.text ?? '').trim();
    },

    async generateStructuredJson(params: AiStructuredJsonParams): Promise<string> {
      const apiKey = getKeyOrThrow();
      const baseUrl = normalizeSafeBaseUrl(configuredBaseUrl, fallbackBase);

      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: params.model,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: `${params.systemInstruction}\n\nJSON Schema ที่ต้องตอบกลับ:\n${JSON.stringify(params.jsonSchema)}`,
            },
            {
              role: 'user',
              content: params.userPrompt,
            },
          ],
        }),
        signal: AbortSignal.timeout(45_000),
      });

      if (!res.ok) {
        throw {
          status: res.status === 401 || res.status === 403 ? res.status : 502,
          message: `ไม่สามารถวิเคราะห์รายการผ่าน ${provider} (${params.model}) ได้ (${res.status})`,
        };
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      return extractJsonText(data.choices?.[0]?.message?.content ?? '');
    },

    async testConnection(params: { extractionModel: string; baseUrl?: string }): Promise<string> {
      const apiKey = getKeyOrThrow();
      const baseUrl = normalizeSafeBaseUrl(params.baseUrl || configuredBaseUrl, fallbackBase);

      const res = await fetch(`${baseUrl}/models`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(12_000),
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw {
            status: res.status,
            message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`,
          };
        }
        // Fallback lightweight probe for endpoints that do not expose GET /models
        const pingRes = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: params.extractionModel,
            messages: [{ role: 'user', content: 'ping' }],
            max_tokens: 4,
          }),
          signal: AbortSignal.timeout(12_000),
        });
        if (!pingRes.ok) {
          throw {
            status: pingRes.status === 401 || pingRes.status === 403 ? pingRes.status : 502,
            message: `เชื่อมต่อ ${provider} ไม่สำเร็จ (${pingRes.status})`,
          };
        }
      }

      return `เชื่อมต่อ ${provider} (${params.extractionModel}) สำเร็จ`;
    },
  };
}
