import type { QuotationStatus } from '../types/index.ts';
import { STATUS_META } from '../lib/format.ts';

interface StatusTextProps {
  status: QuotationStatus;
  compact?: boolean;
}

/**
 * Clean unboxed typographic status label (follows zero-pill discipline — no rounded-full capsule clutter).
 */
export function StatusText({ status, compact = false }: StatusTextProps) {
  const meta = STATUS_META[status] ?? {
    labelTh: status,
    labelEn: status,
    textClass: 'text-slate-600',
    bgSubtle: 'bg-slate-100',
  };

  return (
    <span className={`inline-flex items-center text-xs font-medium whitespace-nowrap ${meta.textClass}`}>
      {compact ? meta.labelTh : `${meta.labelTh} · ${meta.labelEn}`}
    </span>
  );
}
