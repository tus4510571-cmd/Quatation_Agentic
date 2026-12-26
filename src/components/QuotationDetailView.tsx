import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Pencil,
  Send,
  ShieldCheck,
  FileDown,
  GitBranch,
  CheckCircle2,
  RotateCcw,
  Lock,
} from 'lucide-react';
import { apiFetch } from '../lib/api.ts';
import type { QuotationDetail, SafeUser } from '../types/index.ts';
import {
  formatCurrency,
  formatThaiDate,
  formatThaiDateTime,
  TAX_MODE_LABELS,
} from '../lib/format.ts';
import { StatusText } from './StatusText.tsx';
import { PrivateImage } from './PrivateImage.tsx';

interface QuotationDetailViewProps {
  quotationId: string;
  user: SafeUser;
  onBack: () => void;
  onEdit: (id: string) => void;
  onOpenNewRevision: (id: string) => void;
  onOpenDocumentPreview: (quotation: QuotationDetail) => void;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function QuotationDetailView({
  quotationId,
  user,
  onBack,
  onEdit,
  onOpenNewRevision,
  onOpenDocumentPreview,
  onNotify,
}: QuotationDetailViewProps) {
  const [qt, setQt] = useState<QuotationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Explicit Review / Approve Confirmation Modal State
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [approveNote, setApproveNote] = useState('ตรวจสอบลูกค้า รายการสินค้า จำนวน ราคา ส่วนลด และภาษีเรียบร้อยแล้ว');

  // Customer Acceptance Modal State
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [acceptEvidence, setAcceptEvidence] = useState('');

  const canApprove = user.role === 'OWNER' || user.role === 'ADMIN';

  const loadDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}`);
      setQt(res.quotation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ไม่พบใบเสนอราคา');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [quotationId]);

  const runAction = async (label: string, fn: () => Promise<QuotationDetail>, successMsg: string) => {
    setBusyAction(label);
    setError(null);
    try {
      const updated = await fn();
      setQt(updated);
      onNotify(successMsg, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ดำเนินการไม่สำเร็จ';
      setError(msg);
      onNotify(msg, 'error');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSubmitReview = () =>
    runAction(
      'submit',
      async () => {
        const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/submit`, {
          method: 'POST',
        });
        return res.quotation;
      },
      'ส่งใบเสนอราคาเพื่อรอการตรวจสอบจาก Admin/Owner แล้ว',
    );

  const handleReturnDraft = () =>
    runAction(
      'return',
      async () => {
        const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/return-draft`, {
          method: 'POST',
          body: JSON.stringify({ reason: 'ส่งกลับเพื่อแก้ไขรายละเอียดก่อนอนุมัติ' }),
        });
        return res.quotation;
      },
      'ส่งกลับเป็นฉบับร่าง (Draft) เรียบร้อยแล้ว',
    );

  const handleConfirmApprove = async () => {
    setShowApproveModal(false);
    await runAction(
      'approve',
      async () => {
        const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/approve`, {
          method: 'POST',
          body: JSON.stringify({ reason: approveNote }),
        });
        return res.quotation;
      },
      'อนุมัติและสร้าง Immutable Snapshot เรียบร้อยแล้ว',
    );
  };

  const handleGeneratePdf = () =>
    runAction(
      'pdf',
      async () => {
        const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/generate-pdf`, {
          method: 'POST',
        });
        return res.quotation;
      },
      'สร้างเอกสาร PDF จาก Immutable Approved Snapshot สำเร็จ',
    );

  const handleConfirmAccept = async () => {
    if (acceptEvidence.trim().length < 3) return;
    setShowAcceptModal(false);
    await runAction(
      'accept',
      async () => {
        const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/accept`, {
          method: 'POST',
          body: JSON.stringify({ evidence: acceptEvidence.trim() }),
        });
        return res.quotation;
      },
      'บันทึกหลักฐานลูกค้ายอมรับใบเสนอราคาและล็อก Revision เรียบร้อยแล้ว',
    );
    setAcceptEvidence('');
  };

  const handleCreateRevision = async () => {
    setBusyAction('revise');
    setError(null);
    try {
      const res = await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}/revise`, {
        method: 'POST',
      });
      onNotify(`สร้าง Revision ใหม่ (Rev.${res.quotation.revisionNo}) เรียบร้อยแล้ว`, 'success');
      onOpenNewRevision(res.quotation.id);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'ไม่สามารถสร้าง Revision ใหม่ได้';
      setError(msg);
      onNotify(msg, 'error');
    } finally {
      setBusyAction(null);
    }
  };

  if (loading) {
    return <div className="h-96 bg-white border border-slate-200 rounded-lg animate-pulse" />;
  }

  if (!qt) {
    return (
      <div className="p-6 bg-white border border-red-200 rounded-lg text-sm text-red-700">
        {error ?? 'ไม่พบข้อมูลใบเสนอราคา'}
      </div>
    );
  }

  const latestRevision = qt.revisions.find((r) => r.id === qt.latestRevisionId) ?? qt.revisions[0] ?? null;
  const isLocked = qt.status !== 'DRAFT' && qt.status !== 'PENDING_REVIEW';

  return (
    <div className="space-y-6">
      {/* Header & Workflow Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            onClick={onBack}
            className="p-2 mt-0.5 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg cursor-pointer"
            aria-label="กลับหน้ารายการ"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-2xl font-semibold font-mono text-slate-900 tabular-nums">
                {qt.number}
              </h1>
              <span className="text-xs font-mono text-slate-500">Rev.{qt.revisionNo}</span>
              <span className="text-slate-300">·</span>
              <StatusText status={qt.status} />
            </div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              ออกวันที่ {formatThaiDate(qt.issueDate)} · ยืนราคาถึง {formatThaiDate(qt.validUntil)} · สร้างโดย {qt.createdByName}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isLocked && (
            <button
              onClick={() => onEdit(qt.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>แก้ไข</span>
            </button>
          )}

          {qt.status === 'DRAFT' && (
            <button
              disabled={busyAction !== null}
              onClick={handleSubmitReview}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>ส่งตรวจสอบอนุมัติ</span>
            </button>
          )}

          {qt.status === 'PENDING_REVIEW' && canApprove && (
            <>
              <button
                disabled={busyAction !== null}
                onClick={handleReturnDraft}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ส่งกลับแก้ไข</span>
              </button>
              <button
                disabled={busyAction !== null}
                onClick={() => setShowApproveModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg disabled:opacity-60 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>ยืนยันอนุมัติ & สร้าง Snapshot</span>
              </button>
            </>
          )}

          {qt.status === 'APPROVED' && canApprove && (
            <button
              disabled={busyAction !== null}
              onClick={handleGeneratePdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>{busyAction === 'pdf' ? 'กำลังสร้าง PDF...' : 'สร้างไฟล์ PDF จาก Snapshot'}</span>
            </button>
          )}

          {(qt.status === 'GENERATED' || qt.status === 'ACCEPTED' || (qt.status === 'SUPERSEDED' && latestRevision)) && (
            <button
              onClick={() => onOpenDocumentPreview(qt)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>ดูตัวอย่าง / ดาวน์โหลด PDF</span>
            </button>
          )}

          {qt.status === 'GENERATED' && canApprove && (
            <button
              disabled={busyAction !== null}
              onClick={() => setShowAcceptModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>บันทึกลูกค้ายอมรับ</span>
            </button>
          )}

          {(qt.status === 'APPROVED' || qt.status === 'GENERATED' || qt.status === 'ACCEPTED') && (
            <button
              disabled={busyAction !== null}
              onClick={handleCreateRevision}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>สร้าง Revision ใหม่</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Lock / Snapshot Info Notice */}
      {isLocked && (
        <div className="px-4 py-3 bg-[#f3f6fa] border border-[#1e3a5f]/20 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#1e3a5f] shrink-0" />
            <span>
              {qt.status === 'ACCEPTED'
                ? `ลูกค้ายอมรับเอกสารแล้วเมื่อ ${formatThaiDateTime(qt.acceptedAt)} — ล็อก Revision ห้ามแก้ไขทับ (หลักฐาน: ${qt.acceptanceEvidence})`
                : qt.status === 'SUPERSEDED'
                  ? 'Revision นี้ถูกแทนที่ด้วยฉบับใหม่แล้ว เปิดอ่านย้อนหลังได้อย่างเดียว'
                  : `เอกสารผ่านการอนุมัติและสร้าง Immutable Snapshot แล้วโดย ${qt.approvedByName ?? '-'} เมื่อ ${formatThaiDateTime(qt.approvedAt)}`}
            </span>
          </div>
          {latestRevision && (
            <span className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
              SHA-256: {latestRevision.snapshotChecksum.slice(0, 14)}…
            </span>
          )}
        </div>
      )}

      {qt.status === 'PENDING_REVIEW' && !canApprove && (
        <div className="px-4 py-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
          เอกสารนี้อยู่ระหว่างรอการตรวจสอบจากผู้มีสิทธิ์ระดับ ADMIN หรือ OWNER ก่อนอนุมัติสร้าง PDF
        </div>
      )}

      {/* Main Detail Card */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">ข้อมูลลูกค้า</p>
            <p className="mt-1 text-base font-semibold text-slate-900">{qt.customer?.name ?? '-'}</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {qt.customer?.address || '-'}
            </p>
            <p className="mt-2 text-xs text-slate-500 tabular-nums">
              เลขผู้เสียภาษี: <span className="font-mono">{qt.customer?.taxId || '-'}</span> ({qt.customer?.branch || 'สำนักงานใหญ่'})
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              ผู้ติดต่อ: {qt.customer?.contactName || '-'} · โทร {qt.customer?.phone || '-'}
            </p>
          </div>
          <div className="md:text-right space-y-1.5 text-xs text-slate-600">
            <p>
              สกุลเงิน: <span className="font-medium text-slate-900">{qt.currency}</span>
            </p>
            <p>
              รูปแบบภาษี: <span className="font-medium text-slate-900">{TAX_MODE_LABELS[qt.taxMode]} ({qt.taxRate}%)</span>
            </p>
            {qt.referencePo && (
              <p>
                อ้างอิงเอกสารลูกค้า: <span className="font-mono font-medium text-slate-900">{qt.referencePo}</span>
              </p>
            )}
            <div className="pt-3">
              <p className="text-xs text-slate-500">ยอดรวมสุทธิ</p>
              <p className="text-2xl font-semibold font-mono text-[#1e3a5f] tabular-nums">
                {formatCurrency(qt.grandTotal, qt.currency)}
              </p>
              {qt.grandTotalThaiText && (
                <p className="text-xs text-slate-500 mt-0.5">({qt.grandTotalThaiText})</p>
              )}
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="py-2.5 px-5 text-left w-12">#</th>
                <th className="py-2.5 px-4 text-left">สินค้า / รายละเอียด</th>
                <th className="py-2.5 px-4 text-right">จำนวน</th>
                <th className="py-2.5 px-4 text-right">ราคา/หน่วย</th>
                <th className="py-2.5 px-4 text-right">ส่วนลด</th>
                <th className="py-2.5 px-5 text-right">จำนวนเงิน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {qt.items.map((item, idx) => (
                <tr key={item.id}>
                  <td className="py-3.5 px-5 text-xs font-mono text-slate-400 tabular-nums align-top">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <div className="flex items-start gap-3">
                      <PrivateImage
                        imageId={item.imageId}
                        alt={item.nameSnapshot}
                        className="w-10 h-10 rounded-md object-cover border border-slate-200 shrink-0"
                        iconClassName="w-4 h-4 text-slate-400"
                      />
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">
                          <span className="font-mono text-xs text-slate-500 mr-2">{item.skuSnapshot}</span>
                          {item.nameSnapshot}
                        </p>
                        {item.descriptionSnapshot && (
                          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                            {item.descriptionSnapshot}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap align-top">
                    {item.qty} <span className="font-sans text-xs text-slate-500">{item.unitSnapshot}</span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap align-top">
                    {formatCurrency(item.unitPrice, qt.currency)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-500 whitespace-nowrap align-top">
                    {Number.parseFloat(item.discountPercent) > 0
                      ? `${item.discountPercent}%`
                      : '-'}
                  </td>
                  <td className="py-3.5 px-5 text-right font-mono font-medium text-slate-900 tabular-nums whitespace-nowrap align-top">
                    {formatCurrency(item.lineTotal, qt.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals & Commercial Terms Footer */}
        <div className="p-5 sm:p-6 bg-slate-50/50 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-2 text-xs text-slate-600">
            <p><span className="font-semibold text-slate-800">เงื่อนไขการชำระเงิน:</span> {qt.paymentTerms || '-'}</p>
            <p><span className="font-semibold text-slate-800">เงื่อนไขการส่งมอบ:</span> {qt.deliveryTerms || '-'}</p>
            <p><span className="font-semibold text-slate-800">หมายเหตุ:</span> {qt.remarks || '-'}</p>
          </div>
          <div className="lg:col-span-5 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>รวมเป็นเงิน</span>
              <span className="font-mono tabular-nums">{formatCurrency(qt.subtotal, qt.currency)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ส่วนลดรายการ</span>
              <span className="font-mono tabular-nums">-{formatCurrency(qt.itemDiscountTotal, qt.currency)}</span>
            </div>
            {Number.parseFloat(qt.billDiscountAmount) > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>ส่วนลดท้ายบิล ({qt.billDiscountPercent}%)</span>
                <span className="font-mono tabular-nums">-{formatCurrency(qt.billDiscountAmount, qt.currency)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-700 pt-2 border-t border-slate-200">
              <span>มูลค่าก่อนภาษี</span>
              <span className="font-mono tabular-nums">{formatCurrency(qt.totalBeforeTax, qt.currency)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ภาษีมูลค่าเพิ่ม ({qt.taxMode === 'EXEMPT' ? '0%' : `${qt.taxRate}%`})</span>
              <span className="font-mono tabular-nums">{formatCurrency(qt.taxAmount, qt.currency)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-300 font-semibold text-slate-900">
              <span>ยอดรวมสุทธิทั้งสิ้น</span>
              <span className="font-mono text-lg text-[#1e3a5f] tabular-nums">
                {formatCurrency(qt.grandTotal, qt.currency)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Revision & Document History */}
      {(qt.revisions.length > 0 || qt.documents.length > 0) && (
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">
            ประวัติ Immutable Snapshot และไฟล์เอกสาร
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {qt.revisions.map((rev) => (
              <div key={rev.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-semibold text-slate-800">Rev.{rev.revisionNo}</span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-slate-600">{rev.status}</span>
                  <span className="mx-2 text-slate-300">·</span>
                  <span className="text-slate-500">อนุมัติโดย {rev.approvedByName}</span>
                </div>
                <div className="font-mono text-slate-400 tabular-nums">
                  {formatThaiDateTime(rev.approvedAt)} · {rev.snapshotChecksum.slice(0, 10)}…
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Explicit Admin Approval Confirmation Modal */}
      {showApproveModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              ยืนยันการอนุมัติและสร้าง Immutable Snapshot
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              เมื่อยืนยันแล้ว ระบบจะล็อกข้อมูลลูกค้า รายการสินค้า จำนวน ราคา ส่วนลด ภาษี และยอดสุทธิ
              <strong className="font-mono text-[#1e3a5f] mx-1">{formatCurrency(qt.grandTotal, qt.currency)}</strong>
              เป็น Snapshot ถาวรสำหรับสร้างไฟล์ PDF ฉบับสมบูรณ์
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">หมายเหตุการอนุมัติ</label>
              <textarea
                rows={2}
                value={approveNote}
                onChange={(e) => setApproveNote(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowApproveModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmApprove}
                className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
              >
                ยืนยันอนุมัติ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Acceptance Evidence Modal */}
      {showAcceptModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              บันทึกการตอบรับใบเสนอราคาจากลูกค้า
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              เมื่อบันทึกแล้ว Revision นี้จะถูกล็อกถาวร หากมีการเปลี่ยนสินค้า ราคา หรือเงื่อนไขภายหลังจะต้องสร้าง Revision ใหม่
            </p>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                หลักฐานการยอมรับจากลูกค้า (เช่น เลขที่ PO, อ้างอิงอีเมล หรือวันที่ลงนาม) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={acceptEvidence}
                onChange={(e) => setAcceptEvidence(e.target.value)}
                placeholder="เช่น PO-SMF-2026-102 ลงนามวันที่ 26 ธ.ค. 2026"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowAcceptModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                disabled={acceptEvidence.trim().length < 3}
                onClick={handleConfirmAccept}
                className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50 cursor-pointer"
              >
                บันทึกการยอมรับ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
