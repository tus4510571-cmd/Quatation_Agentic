import { GoogleGenAI } from '@google/genai';

/**
 * Shared server-side Gemini SDK adapter (Modular Monolith shared AI infrastructure).
 * Never import this module from client components.
 */
const globalForGemini = globalThis as unknown as {
  __autoQuoteGeminiAi?: GoogleGenAI;
  __autoQuoteGeminiAudioAi?: GoogleGenAI;
};

export const GEMINI_EXTRACTION_MODEL = 'gemini-helium';
export const GEMINI_TRANSCRIBE_MODEL = 'gemini-3.5-transcribe';

function getApiKey(): string {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) {
    throw {
      status: 503,
      message:
        'ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาตรวจสอบค่าคีย์ใน Settings > Secrets หรือเลือกใช้โหมด Web Speech API บนเบราว์เซอร์',
    };
  }
  return key;
}

/**
 * Standard Interactions API client (default version).
 * Used for structured JSON extraction (`gemini-helium`).
 */
export function getGeminiClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!globalForGemini.__autoQuoteGeminiAi) {
    globalForGemini.__autoQuoteGeminiAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return globalForGemini.__autoQuoteGeminiAi;
}

/**
 * Dedicated v1beta Interactions API client for Audio Transcription (`gemini-3.5-transcribe`).
 * Required because `@google/genai >= 3.0` defaults to `v1` where transcription models return 404.
 */
export function getGeminiAudioClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!globalForGemini.__autoQuoteGeminiAudioAi) {
    globalForGemini.__autoQuoteGeminiAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return globalForGemini.__autoQuoteGeminiAudioAi;
}

/**
 * Converts upstream Gemini API errors into clear, safe Thai messages for the UI.
 */
export function mapGeminiError(err: unknown): { status: number; message: string } {
  if (err && typeof err === 'object' && 'status' in err && 'message' in err) {
    const rawStatus = Number((err as { status: unknown }).status);
    const rawMsg = String((err as { message: unknown }).message || '');

    // Preserve structured domain errors thrown by our own guards (e.g., 503 missing key)
    if (rawStatus === 503 || rawStatus === 400 || rawStatus === 413) {
      if (rawMsg.includes('API_KEY_INVALID') || rawMsg.toLowerCase().includes('api key')) {
        return {
          status: 401,
          message: 'คีย์ Gemini API ไม่ถูกต้อง กรุณาตรวจสอบค่าใน Settings > Secrets',
        };
      }
      if (/^[\u0E00-\u0E7F]/.test(rawMsg)) {
        return { status: rawStatus, message: rawMsg };
      }
    }

    if (rawStatus === 403 || rawMsg.includes('PERMISSION_DENIED')) {
      return {
        status: 403,
        message: 'ไม่สามารถเข้าถึงบริการ Gemini API ได้ กรุณาตรวจสอบสิทธิ์ API Key ใน Settings > Secrets',
      };
    }
    if (rawStatus === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      return {
        status: 429,
        message: 'เกินขีดจำกัดการใช้งาน Gemini API ชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง',
      };
    }
    if (rawStatus === 404 || rawMsg.includes('NOT_FOUND')) {
      return {
        status: 502,
        message: 'ไม่พบโมเดล AI ที่ระบุบนปลายทาง API กรุณาตรวจสอบเวอร์ชัน SDK หรือการตั้งค่า',
      };
    }
  }

  return {
    status: 502,
    message: 'ไม่สามารถประมวลผลคำสั่งเสียงผ่าน Gemini API ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง',
  };
}
