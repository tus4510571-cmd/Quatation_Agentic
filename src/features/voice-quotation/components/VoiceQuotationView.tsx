'use client';

import { useEffect, useMemo, useState } from 'react';
import Decimal from 'decimal.js';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  CurrencyCode,
  TaxMode,
  VoiceConfirmMode,
  VoiceInputMode,
  VoiceMatchStatus,
  VoiceProcessResponse,
  VoiceProposalItem,
  VoiceQuotationProposal,
  VoiceTranscribeResult,
} from '@shared-types/index';
import { apiFetch } from '../../../lib/api.ts';
import { AI_PROVIDER_LABELS, formatCurrency } from '../../../lib/format.ts';
import type { AiConnectionStatus, Customer, Product } from '../../../types/index.ts';
import { useVoiceCapture } from '../hooks/useVoiceCapture.ts';

interface VoiceQuotationViewProps {
  onOpenQuotation: (id: string) => void;
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

const MATCH_STATUS_LABEL: Record<VoiceMatchStatus, { label: string; className: string }> = {
  MATCHED: { label: 'ตรงคลังสินค้า', className: 'text-emerald-700' },
  AMBIGUOUS: { label: 'ต้องตรวจสอบ', className: 'text-amber-700' },
  UNMATCHED: { label: 'ไม่พบในคลัง', className: 'text-red-700' },
};

const QUICK_EXAMPLES = [
  'ออกใบเสนอราคาให้บริษัท เอสซีจี จำนวน Dell Latitude 5440 ห้าเครื่อง และ จอ Dell 27 นิ้ว 5 จอ',
  'สร้างใบเสนอราคาลูกค้ารายแรก ขอ Firewall FortiGate 1 ชุด พร้อมบริการติดตั้ง 1 งาน ลด 5%',
];

function formatTimer(totalSec: number): string {
  const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function VoiceQuotationView({ onOpenQuotation, onNotify }: VoiceQuotationViewProps) {
  const [inputMode, setInputMode] = useState<VoiceInputMode>('GEMINI_AUDIO');
  const [confirmMode, setConfirmMode] = useState<VoiceConfirmMode>('DRAFT_PROPOSAL');

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [aiStatus, setAiStatus] = useState<AiConnectionStatus | null>(null);
  const [customerIdHint, setCustomerIdHint] = useState('');
  const [loadingCatalog, setLoadingCatalog] = useState(true);

  const [transcribing, setTranscribing] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const [transcriptionMeta, setTranscriptionMeta] = useState<string | null>(null);
  const [proposal, setProposal] = useState<VoiceQuotationProposal | null>(null);
  const [fallbackReason, setFallbackReason] = useState<string | null>(null);
  const [createdDraft, setCreatedDraft] = useState<VoiceProcessResponse['createdQuotation']>(null);

  // Editable review state derived from Draft Proposal
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [editableItems, setEditableItems] = useState<VoiceProposalItem[]>([]);
  const [taxMode, setTaxMode] = useState<TaxMode>('EXCLUDED');
  const [taxRate, setTaxRate] = useState('7.00');
  const [currency, setCurrency] = useState<CurrencyCode>('THB');
  const [referencePo, setReferencePo] = useState('');
  const [remarks, setRemarks] = useState('');

  const capture = useVoiceCapture(inputMode);

  useEffect(() => {
    let active = true;
    Promise.all([
      apiFetch<{ customers: Customer[] }>('/api/customers'),
      apiFetch<{ products: Product[] }>('/api/products'),
      apiFetch<{ status: AiConnectionStatus }>('/api/settings/ai-provider/status'),
    ])
      .then(([custRes, prodRes, statusRes]) => {
        if (!active) return;
        setCustomers(custRes.customers);
        setProducts(prodRes.products.filter((p) => p.isActive));
        setAiStatus(statusRes.status);
      })
      .catch(() => {
        if (active) onNotify('ไม่สามารถโหลดข้อมูลลูกค้าหรือสินค้าได้', 'error');
      })
      .finally(() => {
        if (active) setLoadingCatalog(false);
      });
    return () => {
      active = false;
    };
  }, [onNotify]);

  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const liveTotals = useMemo(() => {
    let subtotal = new Decimal(0);
    let itemDiscount = new Decimal(0);
    const rateDec = taxMode === 'EXEMPT' ? new Decimal(0) : new Decimal(taxRate || '7');

    for (const item of editableItems) {
      if (!item.productId) continue;
      let q = new Decimal(0);
      let d = new Decimal(0);
      try {
        q = Decimal.max(0, new Decimal(item.qty || '0'));
        d = new Decimal(item.discountPercent || '0').clamp(0, 100);
      } catch {
        continue;
      }
      const lineSub = q.mul(new Decimal(item.unitPrice || '0')).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
      const lineDisc = lineSub.mul(d).div(100).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
      subtotal = subtotal.plus(lineSub);
      itemDiscount = itemDiscount.plus(lineDisc);
    }

    const net = Decimal.max(0, subtotal.minus(itemDiscount));
    if (taxMode === 'INCLUDED') {
      const divisor = new Decimal(1).plus(rateDec.div(100));
      const beforeTax = net.div(divisor).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
      const tax = net.minus(beforeTax);
      return {
        subtotal: subtotal.toFixed(2),
        itemDiscount: itemDiscount.toFixed(2),
        totalBeforeTax: beforeTax.toFixed(2),
        taxAmount: tax.toFixed(2),
        grandTotal: net.toFixed(2),
      };
    }

    const tax = net.mul(rateDec).div(100).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
    return {
      subtotal: subtotal.toFixed(2),
      itemDiscount: itemDiscount.toFixed(2),
      totalBeforeTax: net.toFixed(2),
      taxAmount: tax.toFixed(2),
      grandTotal: net.plus(tax).toFixed(2),
    };
  }, [editableItems, taxMode, taxRate]);

  const handleUploadAudioFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      capture.setError('ไฟล์เสียงต้องมีขนาดไม่เกิน 10 MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const cleanMime = (file.type || 'audio/webm').split(';')[0].trim().toLowerCase();
      capture.setCapturedAudio({
        base64: String(reader.result ?? ''),
        mimeType: cleanMime,
        sizeBytes: file.size,
        durationSec: 0,
      });
      setInputMode('GEMINI_AUDIO');
      capture.setError(null);
      setTranscriptionMeta(null);
    };
    reader.onerror = () => capture.setError('ไม่สามารถอ่านไฟล์เสียงได้');
    reader.readAsDataURL(file);
  };

  const handleTranscribeOnly = async () => {
    if (!capture.capturedAudio) return;
    setTranscribing(true);
    capture.setError(null);
    try {
      const res = await apiFetch<VoiceTranscribeResult>('/api/voice-quotation/transcribe', {
        method: 'POST',
        body: JSON.stringify({
          audioBase64: capture.capturedAudio.base64,
          mimeType: capture.capturedAudio.mimeType,
          fileName: 'voice-command',
        }),
      });
      capture.setFinalTranscript(res.transcript);
      setTranscriptionMeta(`ถอดความด้วย ${res.model} (${(res.durationMs / 1000).toFixed(1)} วินาที)`);
      onNotify('ถอดความไฟล์เสียงเรียบร้อยแล้ว ตรวจสอบข้อความก่อนกดวิเคราะห์ได้ครับ', 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ไม่สามารถถอดความไฟล์เสียงได้';
      capture.setError(msg);
      onNotify(msg, 'error');
    } finally {
      setTranscribing(false);
    }
  };

  const handleProcessVoice = async () => {
    const trimmedTranscript = capture.finalTranscript.trim();
    const hasAudio = Boolean(capture.capturedAudio?.base64);

    if (!trimmedTranscript && !hasAudio) {
      capture.setError('กรุณาบันทึกเสียง เลือกไฟล์เสียง หรือพิมพ์คำสั่งก่อนกดวิเคราะห์');
      return;
    }

    setProcessing(true);
    setFallbackReason(null);
    setCreatedDraft(null);
    capture.setError(null);

    try {
      const payload = {
        inputMode,
        confirmMode,
        transcript: trimmedTranscript || undefined,
        audioBase64: !trimmedTranscript && hasAudio ? capture.capturedAudio?.base64 : undefined,
        mimeType: !trimmedTranscript && hasAudio ? capture.capturedAudio?.mimeType : undefined,
        customerIdHint: customerIdHint || null,
      };

      const res = await apiFetch<VoiceProcessResponse>('/api/voice-quotation/process', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      capture.setFinalTranscript(res.proposal.transcript);
      if (res.proposal.transcriptionModel) {
        setTranscriptionMeta(`ถอดความด้วย ${res.proposal.transcriptionModel}`);
      }
      setProposal(res.proposal);
      setFallbackReason(res.fallbackReason);
      setCreatedDraft(res.createdQuotation);

      setSelectedCustomerId(res.proposal.customerMatch.customerId ?? customerIdHint ?? '');
      setEditableItems(res.proposal.items);
      setTaxMode(res.proposal.taxMode);
      setTaxRate(res.proposal.taxRate);
      setCurrency(res.proposal.currency);
      setReferencePo(res.proposal.referencePo);
      setRemarks(res.proposal.remarks);

      if (res.resultType === 'CREATED_DRAFT' && res.createdQuotation) {
        onNotify(`สร้างใบเสนอราคาฉบับร่าง ${res.createdQuotation.number} เรียบร้อยแล้ว`, 'success');
      } else if (res.fallbackReason) {
        onNotify('สลับเป็น Draft Proposal เพื่อให้คุณตรวจสอบข้อมูลที่ยังไม่ชัดเจนก่อนสร้าง', 'error');
      } else {
        onNotify('สร้าง Draft Proposal เรียบร้อยแล้ว กรุณาตรวจสอบก่อนยืนยัน', 'success');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ไม่สามารถวิเคราะห์คำสั่งเสียงได้';
      capture.setError(msg);
      onNotify(msg, 'error');
    } finally {
      setProcessing(false);
    }
  };

  const handleSwapProduct = (tempId: string, nextProductId: string) => {
    const product = productById.get(nextProductId);
    setEditableItems((prev) =>
      prev.map((item) => {
        if (item.tempId !== tempId) return item;
        if (!product) {
          return {
            ...item,
            productId: null,
            skuSnapshot: 'UNMATCHED',
            unitPrice: '0.00',
            matchStatus: 'UNMATCHED',
            note: 'ยังไม่ได้เลือกสินค้าจากคลัง',
          };
        }
        return {
          ...item,
          productId: product.id,
          skuSnapshot: product.sku,
          nameSnapshot: product.name,
          descriptionSnapshot: product.description,
          unitSnapshot: product.unit,
          unitPrice: product.unitPrice,
          imageId: product.imageId,
          matchStatus: 'MATCHED',
          confidence: 1,
          note: 'เลือกจากคลังสินค้าโดยผู้ใช้',
        };
      }),
    );
  };

  const handleUpdateQty = (tempId: string, qty: string) => {
    setEditableItems((prev) => prev.map((i) => (i.tempId === tempId ? { ...i, qty } : i)));
  };

  const handleUpdateDiscount = (tempId: string, discountPercent: string) => {
    setEditableItems((prev) =>
      prev.map((i) => (i.tempId === tempId ? { ...i, discountPercent } : i)),
    );
  };

  const handleRemoveItem = (tempId: string) => {
    setEditableItems((prev) => prev.filter((i) => i.tempId !== tempId));
  };

  const handleConfirmDraft = async () => {
    if (!proposal) return;
    if (!selectedCustomerId) {
      onNotify('กรุณาเลือกลูกค้าก่อนยืนยันสร้างใบเสนอราคา', 'error');
      return;
    }
    const validItems = editableItems.filter((item) => item.productId !== null);
    if (validItems.length === 0) {
      onNotify('กรุณาเลือกสินค้าที่ตรงกับคลังอย่างน้อย 1 รายการ', 'error');
      return;
    }

    setConfirming(true);
    try {
      const res = await apiFetch<{ quotation: { id: string; number: string } }>(
        '/api/voice-quotation/confirm',
        {
          method: 'POST',
          body: JSON.stringify({
            customerId: selectedCustomerId,
            currency,
            taxMode,
            taxRate,
            issueDate: proposal.issueDate,
            validUntil: proposal.validUntil,
            referencePo,
            remarks,
            transcript: proposal.transcript,
            inputMode: proposal.inputMode,
            items: validItems.map((i) => ({
              productId: i.productId,
              skuSnapshot: i.skuSnapshot,
              nameSnapshot: i.nameSnapshot,
              descriptionSnapshot: i.descriptionSnapshot,
              unitSnapshot: i.unitSnapshot,
              qty: i.qty,
              unitPrice: i.unitPrice,
              discountPercent: i.discountPercent || '0',
              imageId: i.imageId,
            })),
          }),
        },
      );
      onNotify(`ยืนยันสร้างใบเสนอราคา ${res.quotation.number} เรียบร้อยแล้ว`, 'success');
      onOpenQuotation(res.quotation.id);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ไม่สามารถสร้างใบเสนอราคาได้', 'error');
    } finally {
      setConfirming(false);
    }
  };

  const handleResetAll = () => {
    capture.resetCapture();
    setProposal(null);
    setFallbackReason(null);
    setCreatedDraft(null);
    setEditableItems([]);
    setSelectedCustomerId('');
    setTranscriptionMeta(null);
  };

  const unresolvedCount = editableItems.filter((i) => !i.productId || i.matchStatus !== 'MATCHED').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
            สั่งงานด้วยเสียง AI (Voice-to-Quotation)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            พูดชื่อลูกค้า สินค้า และจำนวนเพื่อให้ระบบจับคู่กับคลังสินค้าและจัดเตรียมใบเสนอราคาฉบับร่าง
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {aiStatus && (
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap ${
                aiStatus.connected
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
              title={aiStatus.message}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  aiStatus.connected ? 'bg-emerald-600' : 'bg-red-600'
                }`}
              />
              <span>{aiStatus.connected ? 'Connected' : 'Disconnected'}</span>
              <span className="text-slate-500 font-normal">
                · {AI_PROVIDER_LABELS[aiStatus.provider].split(' ')[0]} ({aiStatus.extractionModel})
              </span>
            </div>
          )}
          {(proposal || capture.finalTranscript || capture.capturedAudio) && (
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ล้างเพื่อเริ่มใหม่</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column: Capture Controls */}
        <section className="xl:col-span-5 bg-white border border-slate-200 rounded-lg p-5 space-y-5">
          {/* Input Mode Toggle */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              1. รูปแบบการรับเสียง
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (capture.isRecording) capture.stopRecording();
                  setInputMode('GEMINI_AUDIO');
                  capture.setError(null);
                }}
                className={`px-3 py-2.5 text-left rounded-lg border transition-colors cursor-pointer ${
                  inputMode === 'GEMINI_AUDIO'
                    ? 'border-[#1e3a5f] bg-[#f3f6fa] text-[#1e3a5f]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-semibold">AI Audio Blob</p>
                <p className="text-xs opacity-80 mt-0.5">ส่งไฟล์เสียง · แม่นไทย/อังกฤษ</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (capture.isRecording) capture.stopRecording();
                  setInputMode('WEB_SPEECH');
                  capture.setError(null);
                }}
                className={`px-3 py-2.5 text-left rounded-lg border transition-colors cursor-pointer ${
                  inputMode === 'WEB_SPEECH'
                    ? 'border-[#1e3a5f] bg-[#f3f6fa] text-[#1e3a5f]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-semibold">Web Speech API</p>
                <p className="text-xs opacity-80 mt-0.5">เร็ว/ฟรี · Chrome & Edge</p>
              </button>
            </div>
            {inputMode === 'WEB_SPEECH' && !capture.speechSupported && (
              <p className="text-xs text-amber-700">
                เบราว์เซอร์นี้ไม่รองรับ Web Speech API แนะนำให้เลือกโหมด Gemini Audio ด้านซ้ายครับ
              </p>
            )}
          </div>

          {/* Confirmation Mode Toggle */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
              2. โหมด Human-in-the-Loop
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmMode('DRAFT_PROPOSAL')}
                className={`px-3 py-2.5 text-left rounded-lg border transition-colors cursor-pointer ${
                  confirmMode === 'DRAFT_PROPOSAL'
                    ? 'border-[#1e3a5f] bg-[#f3f6fa] text-[#1e3a5f]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-semibold">Draft Proposal</p>
                <p className="text-xs opacity-80 mt-0.5">ตรวจสอบ/แก้ไขก่อนบันทึก</p>
              </button>
              <button
                type="button"
                onClick={() => setConfirmMode('AUTO_CREATE_DRAFT')}
                className={`px-3 py-2.5 text-left rounded-lg border transition-colors cursor-pointer ${
                  confirmMode === 'AUTO_CREATE_DRAFT'
                    ? 'border-[#1e3a5f] bg-[#f3f6fa] text-[#1e3a5f]'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-semibold">Auto-Draft ทันที</p>
                <p className="text-xs opacity-80 mt-0.5">บันทึก Draft เมื่อข้อมูลครบ</p>
              </button>
            </div>
          </div>

          {/* Optional Customer Hint */}
          <div className="space-y-1.5">
            <label htmlFor="voice-customer-hint" className="text-xs font-semibold text-slate-700">
              ลูกค้าระบุล่วงหน้า (ไม่บังคับ)
            </label>
            <select
              id="voice-customer-hint"
              value={customerIdHint}
              onChange={(e) => setCustomerIdHint(e.target.value)}
              disabled={loadingCatalog}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-[#1e3a5f]"
            >
              <option value="">ให้ AI จับคู่ชื่อลูกค้าจากเสียงอัตโนมัติ</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Recorder / Mic Action */}
          <div className="border border-slate-200 rounded-lg bg-slate-50 p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => (capture.isRecording ? capture.stopRecording() : capture.startRecording())}
                disabled={processing || transcribing}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 ${
                  capture.isRecording
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-[#1e3a5f] hover:bg-[#152b47] text-white'
                }`}
              >
                {capture.isRecording ? (
                  <>
                    <Square className="w-4 h-4 fill-current" />
                    <span>หยุดบันทึกเสียง</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    <span>เริ่มพูดสั่งงาน</span>
                  </>
                )}
              </button>

              <span className="font-mono text-sm tabular-nums text-slate-700">
                {capture.isRecording ? `กำลังบันทึก ${formatTimer(capture.seconds)}` : formatTimer(capture.seconds)}
              </span>
            </div>

            {inputMode === 'GEMINI_AUDIO' && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1e3a5f] hover:underline cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>หรืออัปโหลดไฟล์เสียง (wav, mp3, m4a, webm)</span>
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => handleUploadAudioFile(e.target.files?.[0])}
                  />
                </label>

                {capture.capturedAudio && (
                  <button
                    type="button"
                    onClick={handleTranscribeOnly}
                    disabled={transcribing || processing}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded hover:bg-slate-100 cursor-pointer disabled:opacity-50"
                  >
                    {transcribing ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    <span>ถอดความอย่างเดียว</span>
                  </button>
                )}
              </div>
            )}

            {capture.capturedAudio && (
              <p className="text-xs text-emerald-700">
                พร้อมส่งไฟล์เสียง ({capture.capturedAudio.mimeType} ·{' '}
                {(capture.capturedAudio.sizeBytes / 1024).toFixed(1)} KB)
              </p>
            )}

            {capture.interimText && (
              <p className="text-xs text-slate-500 italic">กำลังฟัง: {capture.interimText}</p>
            )}
          </div>

          {/* Editable Transcript */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="voice-transcript" className="text-xs font-semibold text-slate-700">
                ข้อความคำสั่ง (ตรวจสอบ/แก้ไขก่อนวิเคราะห์ได้)
              </label>
              {transcriptionMeta && (
                <span className="text-xs text-slate-500">{transcriptionMeta}</span>
              )}
            </div>
            <textarea
              id="voice-transcript"
              rows={4}
              value={capture.finalTranscript}
              onChange={(e) => capture.setFinalTranscript(e.target.value)}
              placeholder="ตัวอย่าง: ออกใบเสนอราคาให้ลูกค้า Dell Latitude 5440 จำนวน 5 เครื่อง และจอ 27 นิ้ว จำนวน 5 จอ"
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-[#1e3a5f]"
            />
            <div className="space-y-1">
              <p className="text-xs text-slate-500">ตัวอย่างคำสั่งทดสอบ:</p>
              <div className="flex flex-col gap-1">
                {QUICK_EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => {
                      capture.setFinalTranscript(ex);
                      capture.setError(null);
                    }}
                    className="text-left text-xs text-[#1e3a5f] hover:underline cursor-pointer truncate"
                  >
                    + {ex}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {capture.error && (
            <div className="flex items-start gap-2 p-3 text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{capture.error}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleProcessVoice}
            disabled={processing || transcribing || capture.isRecording || loadingCatalog}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            {processing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>กำลังวิเคราะห์และจับคู่คลังสินค้า...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  {confirmMode === 'AUTO_CREATE_DRAFT'
                    ? 'วิเคราะห์และสร้าง Draft ทันที'
                    : 'วิเคราะห์และสร้าง Draft Proposal'}
                </span>
              </>
            )}
          </button>
        </section>

        {/* Right Column: Review & Confirmation Panel */}
        <section className="xl:col-span-7 bg-white border border-slate-200 rounded-lg p-5 min-h-[420px] flex flex-col">
          {!proposal ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 px-6">
              <MicOff className="w-8 h-8 text-slate-300 mb-3" />
              <p className="text-sm font-medium text-slate-700">ยังไม่มีรายการข้อเสนอจากเสียง</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                บันทึกเสียงหรือพิมพ์คำสั่งทางด้านซ้ายแล้วกดวิเคราะห์ ระบบจะจับคู่สินค้าจริงจากคลังพร้อมคำนวณยอดภาษีด้วย Decimal.js ฝั่งเซิร์ฟเวอร์
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Auto-Draft Success Banner */}
              {createdDraft && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        สร้างใบเสนอราคาฉบับร่าง {createdDraft.number} เรียบร้อยแล้ว
                      </p>
                      <p className="text-xs text-emerald-800 mt-0.5">
                        สถานะ: DRAFT (ยังไม่อนุมัติและยังไม่ออก PDF) · ยอดสุทธิ{' '}
                        <span className="font-mono tabular-nums font-medium">
                          {formatCurrency(createdDraft.grandTotal, currency)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenQuotation(createdDraft.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>เปิดตรวจสอบเอกสาร</span>
                  </button>
                </div>
              )}

              {/* Safe Fallback Notice */}
              {fallbackReason && (
                <div className="flex items-start gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{fallbackReason}</span>
                </div>
              )}

              {/* Warnings */}
              {proposal.warnings.length > 0 && !createdDraft && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <p className="text-xs font-semibold text-slate-700">ข้อสังเกตที่ควรตรวจสอบ</p>
                  <ul className="text-xs text-slate-600 list-disc pl-4 space-y-0.5">
                    {proposal.warnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Header Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="proposal-customer" className="text-xs font-semibold text-slate-700">
                    ลูกค้า *
                  </label>
                  <select
                    id="proposal-customer"
                    value={selectedCustomerId}
                    disabled={Boolean(createdDraft)}
                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-[#1e3a5f] disabled:bg-slate-50"
                  >
                    <option value="">-- กรุณาเลือกลูกค้า --</option>
                    {customers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                  {proposal.customerMatch.spokenCustomerText && (
                    <p className="text-xs text-slate-500">
                      คำที่ได้ยิน: &ldquo;{proposal.customerMatch.spokenCustomerText}&rdquo;
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label htmlFor="proposal-taxmode" className="text-xs font-semibold text-slate-700">
                      ภาษีมูลค่าเพิ่ม
                    </label>
                    <select
                      id="proposal-taxmode"
                      value={taxMode}
                      disabled={Boolean(createdDraft)}
                      onChange={(e) => setTaxMode(e.target.value as TaxMode)}
                      className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 disabled:bg-slate-50"
                    >
                      <option value="EXCLUDED">แยก VAT 7%</option>
                      <option value="INCLUDED">รวม VAT 7%</option>
                      <option value="EXEMPT">ยกเว้น VAT</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="proposal-po" className="text-xs font-semibold text-slate-700">
                      เลขที่ PO อ้างอิง
                    </label>
                    <input
                      id="proposal-po"
                      type="text"
                      value={referencePo}
                      disabled={Boolean(createdDraft)}
                      onChange={(e) => setReferencePo(e.target.value)}
                      placeholder="ถ้ามี"
                      className="w-full px-2.5 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 disabled:bg-slate-50"
                    />
                  </div>
                </div>
              </div>

              {/* Editable Line Items Table */}
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-2.5 px-3 text-left font-medium">สินค้า / สถานะการจับคู่</th>
                      <th className="py-2.5 px-2 text-right font-medium w-20">จำนวน</th>
                      <th className="py-2.5 px-2 text-right font-medium w-20">ส่วนลด %</th>
                      <th className="py-2.5 px-3 text-right font-medium w-28">ราคา/หน่วย</th>
                      <th className="py-2.5 px-3 text-right font-medium w-28">รวม</th>
                      {!createdDraft && <th className="py-2.5 px-2 w-10" aria-label="ลบ" />}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {editableItems.length === 0 ? (
                      <tr>
                        <td colSpan={createdDraft ? 5 : 6} className="py-8 text-center text-xs text-slate-500">
                          ไม่มีรายการสินค้า
                        </td>
                      </tr>
                    ) : (
                      editableItems.map((item) => {
                        const statusMeta = MATCH_STATUS_LABEL[item.matchStatus];
                        let qtyVal = new Decimal(0);
                        let discVal = new Decimal(0);
                        try {
                          qtyVal = Decimal.max(0, new Decimal(item.qty || '0'));
                          discVal = new Decimal(item.discountPercent || '0').clamp(0, 100);
                        } catch {
                          qtyVal = new Decimal(0);
                        }
                        const lineSub = qtyVal.mul(new Decimal(item.unitPrice || '0'));
                        const lineTotal = item.productId
                          ? Decimal.max(0, lineSub.minus(lineSub.mul(discVal).div(100)))
                          : new Decimal(0);

                        return (
                          <tr key={item.tempId} className="align-top">
                            <td className="py-2.5 px-3 space-y-1.5 min-w-[230px]">
                              <select
                                value={item.productId ?? ''}
                                disabled={Boolean(createdDraft)}
                                onChange={(e) => handleSwapProduct(item.tempId, e.target.value)}
                                className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white text-slate-900 disabled:bg-slate-50"
                              >
                                <option value="">-- เลือกสินค้าจากคลัง --</option>
                                {products.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.sku} — {p.name} ({formatCurrency(p.unitPrice, currency)}/{p.unit})
                                  </option>
                                ))}
                              </select>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                                <span className={`font-medium ${statusMeta.className}`}>
                                  {statusMeta.label}
                                </span>
                                <span className="text-slate-500">
                                  พูดว่า: &ldquo;{item.spokenText}&rdquo;
                                </span>
                              </div>
                              {item.note && <p className="text-xs text-slate-500">{item.note}</p>}
                            </td>
                            <td className="py-2.5 px-2">
                              <input
                                type="number"
                                min="0.01"
                                step="any"
                                value={item.qty}
                                disabled={Boolean(createdDraft)}
                                onChange={(e) => handleUpdateQty(item.tempId, e.target.value)}
                                className="w-full px-2 py-1 text-right text-xs font-mono tabular-nums border border-slate-300 rounded bg-white disabled:bg-slate-50"
                              />
                            </td>
                            <td className="py-2.5 px-2">
                              <input
                                type="number"
                                min="0"
                                max="100"
                                step="any"
                                value={item.discountPercent}
                                disabled={Boolean(createdDraft)}
                                onChange={(e) => handleUpdateDiscount(item.tempId, e.target.value)}
                                className="w-full px-2 py-1 text-right text-xs font-mono tabular-nums border border-slate-300 rounded bg-white disabled:bg-slate-50"
                              />
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-xs tabular-nums text-slate-700 pt-4">
                              {item.productId ? formatCurrency(item.unitPrice, currency) : '-'}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-xs tabular-nums font-medium text-slate-900 pt-4">
                              {item.productId ? formatCurrency(lineTotal.toFixed(2), currency) : '-'}
                            </td>
                            {!createdDraft && (
                              <td className="py-2.5 px-2 pt-3">
                                <button
                                  type="button"
                                  onClick={() => handleRemoveItem(item.tempId)}
                                  aria-label="ลบรายการ"
                                  className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            )}
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Remarks + Totals */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-7 space-y-1">
                  <label htmlFor="proposal-remarks" className="text-xs font-semibold text-slate-700">
                    หมายเหตุเอกสาร
                  </label>
                  <textarea
                    id="proposal-remarks"
                    rows={2}
                    value={remarks}
                    disabled={Boolean(createdDraft)}
                    onChange={(e) => setRemarks(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-900 disabled:bg-slate-50"
                  />
                </div>
                <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>ยอดรวมก่อนส่วนลด</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(liveTotals.subtotal, currency)}
                    </span>
                  </div>
                  {new Decimal(liveTotals.itemDiscount).gt(0) && (
                    <div className="flex justify-between text-slate-600">
                      <span>ส่วนลดรายการ</span>
                      <span className="font-mono tabular-nums">
                        -{formatCurrency(liveTotals.itemDiscount, currency)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>
                      ภาษีมูลค่าเพิ่ม ({taxMode === 'EXEMPT' ? '0%' : `${taxRate}%`})
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(liveTotals.taxAmount, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-slate-900 pt-1.5 border-t border-slate-200">
                    <span>ยอดรวมสุทธิ</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(liveTotals.grandTotal, currency)}
                    </span>
                  </div>
                </div>
              </div>

              {!createdDraft && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200">
                  <p className="text-xs text-slate-500">
                    {unresolvedCount > 0
                      ? `มี ${unresolvedCount} รายการที่ยังไม่ผูกกับคลังสินค้า (จะถูกข้ามหากไม่เลือกสินค้า)`
                      : 'เมื่อยืนยัน ระบบจะสร้างเป็นใบเสนอราคาสถานะ DRAFT และคำนวณราคาจริงฝั่งเซิร์ฟเวอร์อีกครั้ง'}
                  </p>
                  <button
                    type="button"
                    onClick={handleConfirmDraft}
                    disabled={confirming || !selectedCustomerId || editableItems.filter((i) => i.productId).length === 0}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    {confirming ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    <span>ยืนยันสร้างใบเสนอราคา (Draft)</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
