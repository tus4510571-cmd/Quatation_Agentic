import { useEffect, useState } from 'react';
import { apiFetch } from '../lib/api.ts';
import type { AuditLog } from '../types/index.ts';
import { ACTION_LABELS_TH, formatThaiDateTime } from '../lib/format.ts';

export function AuditLogView() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    setLoading(true);
    apiFetch<{ logs: AuditLog[] }>('/api/audit-logs?limit=200')
      .then((res) => setLogs(res.logs))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const visible = filter.trim()
    ? logs.filter((l) => {
        const q = filter.trim().toLowerCase();
        return (
          l.entityLabel.toLowerCase().includes(q) ||
          l.actorName.toLowerCase().includes(q) ||
          l.action.toLowerCase().includes(q) ||
          (ACTION_LABELS_TH[l.action]?.toLowerCase().includes(q) ?? false)
        );
      })
    : logs;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">ประวัติการทำรายการ (Audit Trail)</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            บันทึกเหตุการณ์สำคัญแบบ Append-only พร้อมผู้ดำเนินการ เวลา และการเปลี่ยนแปลงสถานะ
          </p>
        </div>
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="กรองตามผู้ใช้, เอกสาร, เหตุการณ์"
          className="w-full sm:w-72 px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />)}
          </div>
        ) : visible.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">ไม่พบบันทึกประวัติตามเงื่อนไข</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5 text-left">วัน-เวลา</th>
                  <th className="py-3 px-4 text-left">ผู้ดำเนินการ</th>
                  <th className="py-3 px-4 text-left">เหตุการณ์</th>
                  <th className="py-3 px-4 text-left">รายการที่เกี่ยวข้อง</th>
                  <th className="py-3 px-5 text-left">สถานะ / รายละเอียด</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {visible.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50">
                    <td className="py-3 px-5 font-mono text-slate-500 whitespace-nowrap tabular-nums align-top">
                      {formatThaiDateTime(log.createdAt)}
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <p className="font-medium text-slate-900">{log.actorName}</p>
                      <p className="text-[11px] text-slate-400">{log.actorRole}</p>
                    </td>
                    <td className="py-3 px-4 align-top">
                      <p className="font-medium text-slate-800">{ACTION_LABELS_TH[log.action] ?? log.action}</p>
                      <p className="font-mono text-[10px] text-slate-400">{log.entityType}</p>
                    </td>
                    <td className="py-3 px-4 align-top text-slate-700 max-w-xs">
                      <p className="font-medium truncate">{log.entityLabel}</p>
                      {log.reason && <p className="text-slate-500 mt-0.5 leading-snug">{log.reason}</p>}
                    </td>
                    <td className="py-3 px-5 align-top font-mono text-[11px] text-slate-600">
                      {log.statusBefore || log.statusAfter ? (
                        <span>
                          {log.statusBefore ?? '-'} → <strong className="text-slate-900">{log.statusAfter ?? '-'}</strong>
                        </span>
                      ) : log.changes ? (
                        <span>แก้ไข {Object.keys(log.changes).join(', ')}</span>
                      ) : (
                        '-'
                      )}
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
