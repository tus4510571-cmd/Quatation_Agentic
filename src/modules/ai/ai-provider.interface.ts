import type { AiProviderType } from '@shared-types/index';

export interface AiTranscribeParams {
  audioBase64: string;
  mimeType: string;
  model: string;
  prompt: string;
}

export interface AiStructuredJsonParams {
  model: string;
  systemInstruction: string;
  userPrompt: string;
  jsonSchema: Record<string, unknown>;
}

export interface AiProviderAdapter {
  readonly provider: AiProviderType;
  readonly transcriptionSupported: boolean;
  transcribeAudio(params: AiTranscribeParams): Promise<string>;
  generateStructuredJson(params: AiStructuredJsonParams): Promise<string>;
  testConnection(params: { extractionModel: string; baseUrl?: string }): Promise<string>;
}

export const AI_PROVIDER_ENV_VARS: Record<AiProviderType, string> = {
  GEMINI: 'GEMINI_API_KEY',
  OPENAI: 'OPENAI_API_KEY',
  ANTHROPIC: 'ANTHROPIC_API_KEY',
  OPENAI_COMPATIBLE: 'CUSTOM_AI_API_KEY',
};

export const AI_PROVIDER_DEFAULTS: Record<
  AiProviderType,
  { extractionModel: string; transcriptionModel: string; baseUrl: string; transcriptionSupported: boolean }
> = {
  GEMINI: {
    extractionModel: 'gemini-helium',
    transcriptionModel: 'gemini-3.5-transcribe',
    baseUrl: '',
    transcriptionSupported: true,
  },
  OPENAI: {
    extractionModel: 'gpt-4o-mini',
    transcriptionModel: 'whisper-1',
    baseUrl: 'https://api.openai.com/v1',
    transcriptionSupported: true,
  },
  ANTHROPIC: {
    extractionModel: 'claude-sonnet-4-20250514',
    transcriptionModel: '',
    baseUrl: 'https://api.anthropic.com/v1',
    transcriptionSupported: false,
  },
  OPENAI_COMPATIBLE: {
    extractionModel: 'llama-3.3-70b-versatile',
    transcriptionModel: 'whisper-large-v3-turbo',
    baseUrl: 'https://api.groq.com/openai/v1',
    transcriptionSupported: true,
  },
};

export function getProviderApiKey(provider: AiProviderType): string | null {
  const envName = AI_PROVIDER_ENV_VARS[provider];
  const val = process.env[envName]?.trim();
  return val ? val : null;
}

export function normalizeSafeBaseUrl(rawUrl: string | undefined, fallback: string): string {
  const candidate = (rawUrl ?? '').trim() || fallback;
  if (!candidate) {
    throw { status: 400, message: 'กรุณาระบุ Base URL สำหรับผู้ให้บริการ OpenAI-Compatible' };
  }
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw { status: 400, message: 'รูปแบบ Base URL ไม่ถูกต้อง' };
  }
  const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && isLocal)) {
    throw {
      status: 400,
      message: 'Base URL ต้องขึ้นต้นด้วย https:// (อนุญาต http:// เฉพาะ localhost)',
    };
  }
  return candidate.replace(/\/+$/, '');
}

/**
 * Safely extracts JSON object/array text even when a non-Gemini provider wraps output in markdown fences.
 */
export function extractJsonText(rawText: string): string {
  const trimmed = rawText.trim();
  if (!trimmed) return '';
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenced && fenced[1]) return fenced[1].trim();
  return trimmed;
}
