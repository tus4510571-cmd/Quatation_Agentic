import { useEffect, useState } from 'react';
import { ArrowRight, FileCheck2, Clock, Users, Package } from 'lucide-react';
import { apiFetch } from '../lib/api.ts';
import type { DashboardData, QuotationStatus } from '../types/index.ts';
import {
  ACTION_LABELS_TH,
  formatCurrency,
  formatThaiDateTime,
  TAX_MODE_LABELS,
} from '../lib/format.ts';
import { StatusText } from './StatusText.tsx';

interface DashboardViewProps {
  onOpenQuotation: (id: string) => void;
  onNavigateList: (statusFilter?: QuotationStatus | 'ALL') => void;
  onCreateNew: () => void;
  onNavigateSettings: () => void;
}

export function DashboardView({
  onOpenQuotation,
  onNavigateList,
  onCreateNew,
  onNavigateSettings,
}: DashboardViewProps) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    apiFetch<DashboardData>('/api/dashboard')
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลภาพรวมได้');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-white border border-slate-200 rounded-lg animate-pulse" />
          ))}
        </div>
        <div className="h-72 bg-white border border-slate-200 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 bg-white border border-red-200 rounded-lg text-sm text-red-700">
        {error ?? 'ไม่พบข้อมูล'}
      </div>
    );
  }

  const { metrics, recentQuotations, recentAuditLogs, seller, commercial } = data;

  return (
    <div className="space-y-8">
      {/* Header Summary Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            {seller.companyNameTh}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            เลขผู้เสียภาษี <span className="font-mono tabular-nums">{seller.taxId}</span>
            <span className="mx-2 text-slate-300">·</span>
            สกุลเงินเริ่มต้น {commercial.defaultCurrency}
            <span className="mx-2 text-slate-300">·</span>
            VAT {commercial.defaultTaxRate}% ({TAX_MODE_LABELS[commercial.defaultTaxMode].split(' ')[0]})
          </p>
        </div>
        <button
          onClick={onNavigateSettings}
          className="text-sm font-medium text-[#1e3a5f] hover:underline whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          แก้ไขข้อมูลบริษัทและภาษี
        </button>
      </div>

      {/* 4-column flat KPI strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
        <button
          onClick={() => onNavigateList('ALL')}
          className="p-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <p className="text-xs font-medium text-slate-500">มูลค่าใบเสนอราคาทั้งหมด (เทียบ THB)</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {formatCurrency(metrics.totalPipelineThb, 'THB')}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            ทั้งหมด {metrics.totalQuotations} ฉบับ (ไม่รวมฉบับถูกแทนที่)
          </p>
        </button>

        <button
          onClick={() => onNavigateList('PENDING_REVIEW')}
          className="p-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">รอตรวจสอบอนุมัติ</p>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-amber-700 font-mono tabular-nums">
            {metrics.pendingReviewCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            ต้องให้ Admin/Owner ยืนยันก่อนสร้าง PDF
          </p>
        </button>

        <button
          onClick={() => onNavigateList('GENERATED')}
          className="p-5 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">อนุมัติ / สร้าง PDF แล้ว</p>
            <FileCheck2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {formatCurrency(metrics.approvedValueThb, 'THB')}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {metrics.generatedCount} ฉบับพร้อมดาวน์โหลดส่งลูกค้า
          </p>
        </button>

        <div className="p-5 text-left">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">ฐานข้อมูลหลัก</p>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-4">
            <p className="text-2xl font-semibold text-slate-900 font-mono tabular-nums">
              {metrics.customerCount}
              <span className="ml-1 text-xs font-sans font-normal text-slate-500">ลูกค้า</span>
            </p>
            <p className="text-2xl font-semibold text-slate-900 font-mono tabular-nums flex items-baseline">
              <Package className="w-3.5 h-3.5 text-slate-400 mr-1 self-center" />
              {metrics.productCount}
              <span className="ml-1 text-xs font-sans font-normal text-slate-500">สินค้า</span>
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-500">พร้อมใช้งานในใบเสนอราคา</p>
        </div>
      </div>

      {/* Main 2-column split: Recent Quotations + Recent Audit Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <section className="xl:col-span-2 bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-900">ใบเสนอราคาล่าสุด</h2>
            <button
              onClick={() => onNavigateList('ALL')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1e3a5f] hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentQuotations.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-slate-500">ยังไม่มีใบเสนอราคาในระบบ</p>
              <button
                onClick={onCreateNew}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152b47] cursor-pointer"
              >
                สร้างใบเสนอราคาฉบับแรก
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="py-2.5 px-5 text-left">เลขที่เอกสาร</th>
                    <th className="py-2.5 px-4 text-left">ลูกค้า</th>
                    <th className="py-2.5 px-4 text-left">สถานะ</th>
                    <th className="py-2.5 px-5 text-right">ยอดสุทธิ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentQuotations.map((row) => (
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
                      <td className="py-3 px-4 text-slate-800 max-w-[260px] truncate">
                        {row.customerName}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <StatusText status={row.status} compact />
                      </td>
                      <td className="py-3 px-5 text-right font-mono font-medium text-slate-900 tabular-nums whitespace-nowrap">
                        {formatCurrency(row.grandTotal, row.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200">
            <h2 className="text-base font-semibold text-slate-900">ความเคลื่อนไหวล่าสุด</h2>
            <p className="text-xs text-slate-500 mt-0.5">บันทึกเหตุการณ์แบบ Append-only</p>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentAuditLogs.map((log) => (
              <li key={log.id} className="px-5 py-3.5">
                <p className="text-sm font-medium text-slate-800 leading-snug">
                  {ACTION_LABELS_TH[log.action] ?? log.action}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{log.entityLabel}</p>
                <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                  {log.actorName} · {formatThaiDateTime(log.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
