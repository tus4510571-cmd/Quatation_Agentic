import {
  AI_PROVIDER_DEFAULTS,
  AI_PROVIDER_ENV_VARS,
  extractJsonText,
  getProviderApiKey,
  normalizeSafeBaseUrl,
  type AiProviderAdapter,
  type AiStructuredJsonParams,
} from './ai-provider.interface.ts';

export function createAnthropicAdapter(configuredBaseUrl: string): AiProviderAdapter {
  const envVarName = AI_PROVIDER_ENV_VARS.ANTHROPIC;

  const getKeyOrThrow = (): string => {
    const key = getProviderApiKey('ANTHROPIC');
    if (!key) {
      throw {
        status: 503,
        message: `ยังไม่ได้ตั้งค่า ${envVarName} บนเซิร์ฟเวอร์ กรุณาเพิ่มค่าใน Environment Variables หรือเปลี่ยนผู้ให้บริการในหน้าตั้งค่า`,
      };
    }
    return key;
  };

  return {
    provider: 'ANTHROPIC',
    transcriptionSupported: false,

    async transcribeAudio(): Promise<string> {
      throw {
        status: 400,
        message:
          'ผู้ให้บริการ Anthropic ไม่รองรับการถอดความไฟล์เสียงโดยตรง กรุณาใช้โหมด Web Speech API หรือสลับผู้ให้บริการเป็น Google Gemini / OpenAI',
      };
    },

    async generateStructuredJson(params: AiStructuredJsonParams): Promise<string> {
      const apiKey = getKeyOrThrow();
      const baseUrl = normalizeSafeBaseUrl(configuredBaseUrl, AI_PROVIDER_DEFAULTS.ANTHROPIC.baseUrl);

      const res = await fetch(`${baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: params.model,
          max_tokens: 2048,
          system: `${params.systemInstruction}\n\nตอบกลับเฉพาะ JSON เท่านั้นตาม Schema นี้:\n${JSON.stringify(params.jsonSchema)}`,
          messages: [{ role: 'user', content: params.userPrompt }],
        }),
        signal: AbortSignal.timeout(45_000),
      });

      if (!res.ok) {
        throw {
          status: res.status === 401 || res.status === 403 ? res.status : 502,
          message: `ไม่สามารถวิเคราะห์รายการผ่าน Anthropic (${params.model}) ได้ (${res.status})`,
        };
      }

      const data = (await res.json()) as {
        content?: Array<{ type: string; text?: string }>;
      };
      const text = (data.content ?? [])
        .filter((part) => part.type === 'text' && part.text)
        .map((part) => part.text ?? '')
        .join('');
      return extractJsonText(text);
    },

    async testConnection(params: { extractionModel: string; baseUrl?: string }): Promise<string> {
      const apiKey = getKeyOrThrow();
      const baseUrl = normalizeSafeBaseUrl(
        params.baseUrl || configuredBaseUrl,
        AI_PROVIDER_DEFAULTS.ANTHROPIC.baseUrl,
      );

      const res = await fetch(`${baseUrl}/messages`, {
        method: 'POST',
        headers: {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: params.extractionModel,
          max_tokens: 8,
          messages: [{ role: 'user', content: 'ping' }],
        }),
        signal: AbortSignal.timeout(12_000),
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw {
            status: res.status,
            message: `คีย์ ${envVarName} ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (${res.status})`,
          };
        }
        throw { status: 502, message: `เชื่อมต่อ Anthropic ไม่สำเร็จ (${res.status})` };
      }

      return `เชื่อมต่อ Anthropic (${params.extractionModel}) สำเร็จ`;
    },
  };
}
