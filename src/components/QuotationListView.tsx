import { useEffect, useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { apiFetch } from '../lib/api.ts';
import type { QuotationStatus, QuotationSummaryRow } from '../types/index.ts';
import { formatCurrency, formatThaiDate } from '../lib/format.ts';
import { StatusText } from './StatusText.tsx';

interface QuotationListViewProps {
  initialStatus?: QuotationStatus | 'ALL';
  onOpenQuotation: (id: string) => void;
  onCreateNew: () => void;
}

const FILTER_TABS: Array<{ id: QuotationStatus | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'ทั้งหมด' },
  { id: 'DRAFT', label: 'ฉบับร่าง' },
  { id: 'PENDING_REVIEW', label: 'รอตรวจสอบ' },
  { id: 'APPROVED', label: 'อนุมัติแล้ว' },
  { id: 'GENERATED', label: 'สร้าง PDF แล้ว' },
  { id: 'ACCEPTED', label: 'ลูกค้ายอมรับ' },
  { id: 'SUPERSEDED', label: 'ถูกแทนที่' },
];

export function QuotationListView({
  initialStatus = 'ALL',
  onOpenQuotation,
  onCreateNew,
}: QuotationListViewProps) {
  const [statusFilter, setStatusFilter] = useState<QuotationStatus | 'ALL'>(initialStatus);
  const [search, setSearch] = useState('');
  const [rows, setRows] = useState<QuotationSummaryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatusFilter(initialStatus);
  }, [initialStatus]);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      const params = new URLSearchParams();
      if (statusFilter !== 'ALL') params.set('status', statusFilter);
      if (search.trim()) params.set('q', search.trim());

      apiFetch<{ quotations: QuotationSummaryRow[] }>(`/api/quotations?${params.toString()}`)
        .then((res) => {
          if (active) setRows(res.quotations);
        })
        .catch((err) => {
          if (active) setError(err instanceof Error ? err.message : 'โหลดรายการไม่สำเร็จ');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [statusFilter, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">รายการใบเสนอราคา</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            เลขที่เอกสารออกอัตโนมัติแบบ Atomic รูปแบบ QTYYYYMM####
          </p>
        </div>
        <button
          onClick={onCreateNew}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>สร้างใบเสนอราคาใหม่</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg overflow-x-auto max-w-full">
          {FILTER_TABS.map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ค้นหาเลขที่เอกสาร, ลูกค้า, อ้างอิง PO"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          />
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Quotations Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />
            ))}
          </div>
        ) : rows.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm text-slate-600">ไม่พบใบเสนอราคาตามเงื่อนไขที่เลือก</p>
            <button
              onClick={onCreateNew}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#1e3a5f] border border-[#1e3a5f]/30 rounded-lg hover:bg-[#f3f6fa] cursor-pointer"
            >
              สร้างใบเสนอราคาใหม่
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5 text-left">เลขที่เอกสาร</th>
                  <th className="py-3 px-4 text-left">ลูกค้า</th>
                  <th className="py-3 px-4 text-left">วันที่ออก</th>
                  <th className="py-3 px-4 text-left">ยืนราคาถึง</th>
                  <th className="py-3 px-4 text-right">รายการ</th>
                  <th className="py-3 px-4 text-left">สถานะ</th>
                  <th className="py-3 px-5 text-right">ยอดรวมสุทธิ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => onOpenQuotation(row.id)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="py-3 px-5 whitespace-nowrap">
                      <span className="font-mono font-medium text-[#1e3a5f] tabular-nums">
                        {row.number}
                      </span>
                      <span className="ml-1.5 text-xs text-slate-400 font-mono">
                        Rev.{row.revisionNo}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-slate-900 font-medium truncate max-w-[260px]">
                        {row.customerName}
                      </p>
                      {row.referencePo && (
                        <p className="text-xs text-slate-400 font-mono truncate">
                          Ref: {row.referencePo}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap tabular-nums">
                      {formatThaiDate(row.issueDate)}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap tabular-nums">
                      {formatThaiDate(row.validUntil)}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600 font-mono tabular-nums">
                      {row.itemCount}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusText status={row.status} compact />
                    </td>
                    <td className="py-3 px-5 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(row.grandTotal, row.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
