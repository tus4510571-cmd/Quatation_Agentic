import { Printer, X, ShieldCheck } from 'lucide-react';
import type { QuotationDetail } from '../types/index.ts';
import { formatCurrency, formatThaiDate, formatThaiDateTime } from '../lib/format.ts';
import { CompanyLogoMark, PrivateImage } from './PrivateImage.tsx';

interface DocumentPreviewModalProps {
  quotation: QuotationDetail;
  onClose: () => void;
}

/**
 * Renders the A4 Thai Quotation strictly from the Immutable Approved Snapshot (Blueprint §11).
 * Uses native browser HarfBuzz Thai shaping via window.print() so vowel/tone marks never overlap.
 */
export function DocumentPreviewModal({ quotation, onClose }: DocumentPreviewModalProps) {
  const revision =
    quotation.revisions.find((r) => r.id === quotation.latestRevisionId) ??
    quotation.revisions[0];

  if (!revision) {
    return null;
  }

  const snap = revision.snapshot;

  const handlePrint = () => {
    const prevTitle = document.title;
    document.title = `${snap.quotationNumber}_Rev${snap.revisionNo}`;
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 overflow-y-auto p-3 sm:p-6 print-modal-backdrop">
      {/* Toolbar (hidden during print) */}
      <div className="max-w-[210mm] mx-auto mb-3 flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg px-4 py-2.5 shadow-sm no-print">
        <div className="flex items-center gap-2 text-xs text-slate-600 min-w-0">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
          <span className="truncate font-mono">
            Immutable Snapshot · {snap.quotationNumber} Rev.{snap.revisionNo} · {revision.snapshotChecksum.slice(0, 12)}…
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-md cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>พิมพ์ / บันทึกเป็น PDF</span>
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
            aria-label="ปิดหน้าต่าง"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* A4 Sheet */}
      <article className="max-w-[210mm] min-h-[297mm] mx-auto bg-white border border-slate-200 shadow-xl p-[14mm] sm:p-[16mm] text-slate-900 flex flex-col justify-between print-only-sheet">
        <div>
          {/* Seller Header */}
          <header className="flex justify-between items-start gap-6 pb-6 border-b-2 border-[#1e3a5f]">
            <div className="flex items-start gap-3.5 max-w-[62%]">
              {snap.seller.logoImageId ? (
                <PrivateImage
                  imageId={snap.seller.logoImageId}
                  alt={snap.seller.companyNameTh}
                  className="w-14 h-14 object-contain rounded-md shrink-0"
                />
              ) : (
                <CompanyLogoMark className="w-12 h-12 shrink-0" />
              )}
              <div>
                <h1 className="text-base font-bold text-slate-900 leading-tight">
                  {snap.seller.companyNameTh}
                </h1>
                {snap.seller.companyNameEn && (
                  <p className="text-xs font-medium text-slate-600 mt-0.5">{snap.seller.companyNameEn}</p>
                )}
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1.5">
                  {snap.seller.address}
                </p>
                <p className="text-[11px] text-slate-600 mt-1 tabular-nums">
                  เลขประจำตัวผู้เสียภาษี {snap.seller.taxId} ({snap.seller.branch})
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  โทร {snap.seller.phone} · {snap.seller.email} {snap.seller.website ? `· ${snap.seller.website}` : ''}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-xl font-bold text-[#1e3a5f] tracking-tight">ใบเสนอราคา</p>
              <p className="text-xs font-semibold text-slate-500 tracking-wider uppercase">QUOTATION</p>
              <div className="mt-3 space-y-1 text-[11px] tabular-nums">
                <p>
                  <span className="text-slate-500">เลขที่เอกสาร:</span>{' '}
                  <strong className="font-mono text-slate-900">{snap.quotationNumber}</strong>
                </p>
                <p>
                  <span className="text-slate-500">ฉบับแก้ไข (Rev):</span>{' '}
                  <strong className="font-mono text-slate-900">{snap.revisionNo}</strong>
                </p>
                <p>
                  <span className="text-slate-500">วันที่ออก:</span>{' '}
                  <span className="font-medium">{formatThaiDate(snap.issueDate)}</span>
                </p>
                <p>
                  <span className="text-slate-500">ยืนราคาถึง:</span>{' '}
                  <span className="font-medium">{formatThaiDate(snap.validUntil)}</span>
                </p>
              </div>
            </div>
          </header>

          {/* Customer Block */}
          <section className="py-5 grid grid-cols-2 gap-6 border-b border-slate-200 text-xs">
            <div>
              <p className="text-[10px] font-semibold text-[#1e3a5f] uppercase tracking-wider mb-1">
                ลูกค้า / Customer
              </p>
              <p className="font-semibold text-slate-900 text-sm">{snap.customer.name}</p>
              <p className="text-slate-600 leading-relaxed mt-1">{snap.customer.address || '-'}</p>
              <p className="text-slate-600 mt-1 tabular-nums">
                เลขประจำตัวผู้เสียภาษี {snap.customer.taxId || '-'} ({snap.customer.branch || 'สำนักงานใหญ่'})
              </p>
            </div>
            <div className="space-y-1 text-slate-600 self-end">
              <p><span className="text-slate-400">รหัสลูกค้า:</span> <span className="font-mono">{snap.customer.code}</span></p>
              <p><span className="text-slate-400">ผู้ติดต่อ:</span> {snap.customer.contactName || '-'}</p>
              <p><span className="text-slate-400">โทรศัพท์:</span> {snap.customer.phone || '-'}</p>
              <p><span className="text-slate-400">อีเมล:</span> {snap.customer.email || '-'}</p>
            </div>
          </section>

          {/* Items Table */}
          <table className="w-full mt-5 text-xs border-collapse">
            <thead>
              <tr className="bg-[#f3f6fa] text-[#1e3a5f] border-y border-[#1e3a5f]/30">
                <th className="py-2.5 px-2 text-center w-9 font-semibold">ลำดับ</th>
                <th className="py-2.5 px-2 text-left w-14 font-semibold">ภาพ</th>
                <th className="py-2.5 px-2 text-left font-semibold">รายการสินค้า / รายละเอียด</th>
                <th className="py-2.5 px-2 text-right w-16 font-semibold">จำนวน</th>
                <th className="py-2.5 px-2 text-center w-14 font-semibold">หน่วย</th>
                <th className="py-2.5 px-2 text-right w-24 font-semibold">ราคา/หน่วย</th>
                <th className="py-2.5 px-2 text-right w-16 font-semibold">ส่วนลด</th>
                <th className="py-2.5 px-2 text-right w-24 font-semibold">จำนวนเงิน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 border-b border-slate-300">
              {snap.items.map((item, idx) => (
                <tr key={item.id}>
                  <td className="py-3 px-2 text-center font-mono text-slate-500 align-top tabular-nums">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-2 align-top">
                    <PrivateImage
                      imageId={item.imageId}
                      alt={item.nameSnapshot}
                      className="w-10 h-10 object-cover rounded border border-slate-200"
                      iconClassName="w-4 h-4 text-slate-300"
                    />
                  </td>
                  <td className="py-3 px-2 align-top">
                    <p className="font-semibold text-slate-900">{item.nameSnapshot}</p>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">{item.skuSnapshot}</p>
                    {item.descriptionSnapshot && (
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                        {item.descriptionSnapshot}
                      </p>
                    )}
                  </td>
                  <td className="py-3 px-2 text-right font-mono align-top tabular-nums">{item.qty}</td>
                  <td className="py-3 px-2 text-center align-top text-slate-600">{item.unitSnapshot}</td>
                  <td className="py-3 px-2 text-right font-mono align-top tabular-nums">
                    {formatCurrency(item.unitPrice, snap.currency)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono align-top tabular-nums text-slate-500">
                    {Number.parseFloat(item.discountPercent) > 0 ? `${item.discountPercent}%` : '-'}
                  </td>
                  <td className="py-3 px-2 text-right font-mono font-semibold align-top tabular-nums text-slate-900">
                    {formatCurrency(item.lineTotal, snap.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary & Thai Baht Wording */}
          <div className="mt-4 grid grid-cols-12 gap-5 items-start">
            <div className="col-span-7 space-y-3 text-[11px]">
              {snap.grandTotalThaiText && (
                <div className="px-3.5 py-2.5 bg-[#f3f6fa] border border-[#1e3a5f]/20 rounded-md">
                  <span className="text-slate-500 mr-2">จำนวนเงินตัวอักษร:</span>
                  <strong className="text-slate-900">({snap.grandTotalThaiText})</strong>
                </div>
              )}
              <div className="space-y-1 text-slate-600 leading-relaxed">
                <p><strong className="text-slate-800">เงื่อนไขการชำระเงิน:</strong> {snap.paymentTerms || '-'}</p>
                <p><strong className="text-slate-800">ระยะเวลาส่งมอบ:</strong> {snap.deliveryTerms || '-'}</p>
                <p><strong className="text-slate-800">หมายเหตุ:</strong> {snap.remarks || '-'}</p>
              </div>
              {snap.seller.bankAccountNumber && (
                <div className="pt-2 border-t border-slate-200 text-slate-600">
                  <p className="font-semibold text-slate-800">ข้อมูลการโอนชำระเงิน</p>
                  <p>
                    {snap.seller.bankName} ({snap.seller.bankBranch}) · ชื่อบัญชี {snap.seller.bankAccountName}
                  </p>
                  <p className="font-mono text-slate-900 font-medium tabular-nums">
                    เลขที่บัญชี {snap.seller.bankAccountNumber}
                  </p>
                </div>
              )}
            </div>

            <div className="col-span-5 text-xs space-y-1.5">
              <div className="flex justify-between py-0.5 text-slate-600">
                <span>รวมเป็นเงิน (Subtotal)</span>
                <span className="font-mono tabular-nums">{formatCurrency(snap.subtotal, snap.currency)}</span>
              </div>
              <div className="flex justify-between py-0.5 text-slate-600">
                <span>ส่วนลดรายการ (Item Disc.)</span>
                <span className="font-mono tabular-nums">-{formatCurrency(snap.itemDiscountTotal, snap.currency)}</span>
              </div>
              {Number.parseFloat(snap.billDiscountAmount) > 0 && (
                <div className="flex justify-between py-0.5 text-slate-600">
                  <span>ส่วนลดท้ายบิล ({snap.billDiscountPercent}%)</span>
                  <span className="font-mono tabular-nums">-{formatCurrency(snap.billDiscountAmount, snap.currency)}</span>
                </div>
              )}
              <div className="flex justify-between py-1 border-t border-slate-200 text-slate-800">
                <span>มูลค่าก่อนภาษี</span>
                <span className="font-mono tabular-nums">{formatCurrency(snap.totalBeforeTax, snap.currency)}</span>
              </div>
              <div className="flex justify-between py-0.5 text-slate-600">
                <span>
                  ภาษีมูลค่าเพิ่ม {snap.taxMode === 'EXEMPT' ? '0%' : `${snap.taxRate}%`}
                  {snap.taxMode === 'INCLUDED' ? ' (รวมในราคา)' : ''}
                </span>
                <span className="font-mono tabular-nums">{formatCurrency(snap.taxAmount, snap.currency)}</span>
              </div>
              <div className="flex justify-between py-2.5 mt-1 border-y-2 border-[#1e3a5f] font-bold text-slate-900 text-sm">
                <span>ยอดรวมสุทธิ ({snap.currency})</span>
                <span className="font-mono text-[#1e3a5f] tabular-nums">
                  {formatCurrency(snap.grandTotal, snap.currency)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Signatures & Snapshot Footer */}
        <footer className="mt-10 pt-4">
          <div className="grid grid-cols-2 gap-12 text-center text-xs">
            <div className="pt-10 border-t border-slate-300 mt-8">
              <p className="font-medium text-slate-800">ผู้รับใบเสนอราคา / ยืนยันสั่งซื้อ</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{snap.customer.name}</p>
              <p className="text-[11px] text-slate-400 mt-2">วันที่ _____ / _____ / ________</p>
            </div>
            <div className="pt-10 border-t border-slate-300 mt-8">
              <p className="font-medium text-slate-800">{snap.seller.signatoryName || 'ผู้มีอำนาจลงนาม'}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{snap.seller.signatoryTitle || snap.seller.companyNameTh}</p>
              <p className="text-[11px] text-slate-400 mt-2 tabular-nums">
                อนุมัติเมื่อ {formatThaiDateTime(snap.approvedAt)}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-[9px] text-slate-400 font-mono">
            <span>Generated from Immutable Approved Snapshot · {snap.quotationNumber} Rev.{snap.revisionNo}</span>
            <span>SHA-256: {revision.snapshotChecksum.slice(0, 24)}</span>
          </div>
        </footer>
      </article>
    </div>
  );
}
