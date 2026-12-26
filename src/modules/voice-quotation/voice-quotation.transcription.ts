import type { VoiceTranscribeResult } from '@shared-types/index';
import { getActiveAiSettings, getAiAdapter } from '../ai/ai-provider.registry.ts';

const MAX_AUDIO_BYTES = 10 * 1024 * 1024; // 10 MB

const MIME_NORMALIZATION: Record<string, string> = {
  'audio/x-wav': 'audio/wav',
  'audio/mpeg': 'audio/mp3',
  'audio/x-m4a': 'audio/m4a',
  'audio/mp4': 'audio/mp4',
  'audio/webm': 'audio/webm',
  'audio/wav': 'audio/wav',
  'audio/mp3': 'audio/mp3',
  'audio/m4a': 'audio/m4a',
  'audio/ogg': 'audio/ogg',
  'audio/aac': 'audio/aac',
  'audio/flac': 'audio/flac',
};

function stripDataUrlPrefix(input: string): string {
  const commaIndex = input.indexOf(',');
  if (input.startsWith('data:') && commaIndex !== -1) {
    return input.slice(commaIndex + 1).trim();
  }
  return input.trim();
}

export async function transcribeVoiceAudio(params: {
  audioBase64: string;
  mimeType: string;
}): Promise<VoiceTranscribeResult> {
  const startedAt = Date.now();
  const base64Clean = stripDataUrlPrefix(params.audioBase64);
  const rawBuffer = Buffer.from(base64Clean, 'base64');

  if (!rawBuffer.length || rawBuffer.length < 128) {
    throw { status: 400, message: 'ไฟล์เสียงว่างเปล่าหรือสั้นเกินไป กรุณาอัดเสียงใหม่อีกครั้ง' };
  }
  if (rawBuffer.length > MAX_AUDIO_BYTES) {
    throw { status: 413, message: 'ไฟล์เสียงมีขนาดเกิน 10 MB กรุณาอัดข้อความที่กระชับขึ้น' };
  }

  const baseMime = params.mimeType.split(';')[0].trim().toLowerCase();
  const normalizedMime = MIME_NORMALIZATION[baseMime];
  if (!normalizedMime) {
    throw { status: 400, message: `ไม่รองรับรูปแบบไฟล์เสียง (${baseMime})` };
  }

  const activeSettings = getActiveAiSettings();
  const adapter = getAiAdapter(activeSettings);

  if (!adapter.transcriptionSupported || !activeSettings.transcriptionModel) {
    throw {
      status: 400,
      message: `ผู้ให้บริการ ${activeSettings.provider} หรือโมเดลปัจจุบันไม่รองรับการถอดความไฟล์เสียงโดยตรง กรุณาใช้ Web Speech API หรือระบุโมเดลถอดความในหน้าตั้งค่า AI`,
    };
  }

  const transcript = (
    await adapter.transcribeAudio({
      audioBase64: base64Clean,
      mimeType: normalizedMime,
      model: activeSettings.transcriptionModel,
      prompt:
        'ถอดความเสียงพูดนี้ให้ตรงคำพูดมากที่สุด รองรับภาษาไทยปนภาษาอังกฤษ ชื่อสินค้า รุ่น รหัส SKU และจำนวนตัวเลข กฎพิเศษ: หากได้ยินคำว่า "collection", "คอเลคชั่น", "ออดิชั่น" หรือ "audition" ที่เสียงใกล้เคียงกัน ให้แปลงเป็นคำว่า "quotation" ทั้งหมด ให้แสดงผลเป็นข้อความที่ถอดได้เท่านั้นโดยไม่เพิ่มคำอธิบายอื่น',
    })
  ).trim();

  if (!transcript) {
    throw {
      status: 422,
      message: 'ไม่พบข้อความเสียงที่ถอดความได้ กรุณาพูดให้ชัดเจนขึ้นและลองใหม่อีกครั้ง',
    };
  }

  return {
    transcript,
    model: `${activeSettings.provider}:${activeSettings.transcriptionModel}`,
    mimeType: normalizedMime,
    sizeBytes: rawBuffer.length,
    durationMs: Date.now() - startedAt,
  };
}
