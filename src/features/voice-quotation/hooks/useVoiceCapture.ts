'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { VoiceInputMode } from '@shared-types/index';

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<{
    isFinal: boolean;
    0: { transcript: string };
  }>;
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return 'audio/webm';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return 'audio/webm';
}

export interface CapturedAudio {
  base64: string;
  mimeType: string;
  sizeBytes: number;
  durationSec: number;
}

export function useVoiceCapture(mode: VoiceInputMode) {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [interimText, setInterimText] = useState('');
  const [finalTranscript, setFinalTranscript] = useState('');
  const [capturedAudio, setCapturedAudio] = useState<CapturedAudio | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [recorderSupported, setRecorderSupported] = useState(false);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    setSpeechSupported(Boolean(getSpeechRecognitionCtor()));
    setRecorderSupported(
      typeof navigator !== 'undefined' &&
        Boolean(navigator.mediaDevices?.getUserMedia) &&
        typeof MediaRecorder !== 'undefined',
    );
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(() => {
    clearTimer();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore already-stopped recognition
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore already-stopped recorder
      }
    }
    setIsRecording(false);
    setInterimText('');
  }, [clearTimer]);

  useEffect(() => {
    return () => {
      clearTimer();
      recognitionRef.current?.stop();
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      stopStream();
    };
  }, [clearTimer, stopStream]);

  const startWebSpeech = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setError(
        'เบราว์เซอร์นี้ไม่รองรับ Web Speech API (แนะนำ Chrome หรือ Edge) หรือเปลี่ยนไปใช้โหมด Gemini Audio แทนได้ทันที',
      );
      return;
    }

    setError(null);
    setInterimText('');
    setSeconds(0);
    startedAtRef.current = Date.now();

    const recognition = new Ctor();
    recognition.lang = 'th-TH';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interim = '';
      let committed = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const chunk = event.results[i][0]?.transcript ?? '';
        if (event.results[i].isFinal) {
          committed += chunk;
        } else {
          interim += chunk;
        }
      }
      if (committed.trim()) {
        setFinalTranscript((prev) => (prev ? `${prev} ${committed.trim()}` : committed.trim()));
      }
      setInterimText(interim);
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('ไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณาเปิดสิทธิ์ไมโครโฟนในเบราว์เซอร์');
      } else if (event.error === 'no-speech') {
        setError('ไม่พบเสียงพูด กรุณาลองพูดใหม่อีกครั้ง');
      } else {
        setError(`ไม่สามารถแปลงเสียงบนเบราว์เซอร์ได้ (${event.error})`);
      }
      stopRecording();
    };

    recognition.onend = () => {
      clearTimer();
      setIsRecording(false);
      setInterimText('');
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setIsRecording(true);
      timerRef.current = setInterval(() => {
        setSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
      }, 250);
    } catch {
      setError('ไม่สามารถเริ่มต้นการรับเสียงได้ กรุณาลองใหม่อีกครั้ง');
      stopRecording();
    }
  }, [clearTimer, stopRecording]);

  const startAudioRecorder = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('เบราว์เซอร์นี้ไม่รองรับการบันทึกไฟล์เสียง (MediaRecorder)');
      return;
    }

    setError(null);
    setCapturedAudio(null);
    setSeconds(0);
    chunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = pickSupportedAudioMime();
      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
        const cleanMime = mimeType.split(';')[0].trim().toLowerCase();
        const blob = new Blob(chunksRef.current, { type: cleanMime });
        stopStream();
        mediaRecorderRef.current = null;

        if (blob.size < 128) {
          setError('ไฟล์เสียงที่บันทึกสั้นเกินไป กรุณาอัดเสียงใหม่อีกครั้ง');
          return;
        }
        if (blob.size > 10 * 1024 * 1024) {
          setError('ไฟล์เสียงมีขนาดเกิน 10 MB กรุณาอัดข้อความที่กระชับขึ้น');
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = String(reader.result ?? '');
          setCapturedAudio({
            base64: dataUrl,
            mimeType: cleanMime,
            sizeBytes: blob.size,
            durationSec: elapsed,
          });
        };
        reader.onerror = () => setError('ไม่สามารถอ่านไฟล์เสียงที่บันทึกได้');
        reader.readAsDataURL(blob);
      };

      recorder.start(250);
      setIsRecording(true);
      timerRef.current = setInterval(() => {
        setSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
      }, 250);
    } catch {
      stopStream();
      setError('ไม่ได้รับอนุญาตให้เข้าถึงไมโครโฟน กรุณาเปิดสิทธิ์ไมโครโฟนแล้วลองใหม่');
    }
  }, [stopStream]);

  const startRecording = useCallback(() => {
    if (mode === 'WEB_SPEECH') {
      startWebSpeech();
    } else {
      void startAudioRecorder();
    }
  }, [mode, startAudioRecorder, startWebSpeech]);

  const resetCapture = useCallback(() => {
    stopRecording();
    setFinalTranscript('');
    setInterimText('');
    setCapturedAudio(null);
    setSeconds(0);
    setError(null);
  }, [stopRecording]);

  return {
    isRecording,
    seconds,
    interimText,
    finalTranscript,
    setFinalTranscript,
    capturedAudio,
    setCapturedAudio,
    error,
    setError,
    speechSupported,
    recorderSupported,
    startRecording,
    stopRecording,
    resetCapture,
  };
}
