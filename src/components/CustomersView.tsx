import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import { apiFetch } from '../lib/api.ts';
import type { Customer, SafeUser } from '../types/index.ts';

interface CustomersViewProps {
  user: SafeUser;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

const EMPTY_FORM = {
  name: '',
  contactName: '',
  email: '',
  phone: '',
  address: '',
  taxId: '',
  branch: 'สำนักงานใหญ่',
  notes: '',
};

export function CustomersView({ user, onNotify }: CustomersViewProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canDelete = user.role === 'OWNER' || user.role === 'ADMIN';

  const load = async (q = '') => {
    setLoading(true);
    try {
      const qs = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
      const res = await apiFetch<{ customers: Customer[] }>(`/api/customers${qs}`);
      setCustomers(res.customers);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'โหลดข้อมูลลูกค้าไม่สำเร็จ', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(() => load(search), 150);
    return () => clearTimeout(t);
  }, [search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (c: Customer) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      contactName: c.contactName,
      email: c.email,
      phone: c.phone,
      address: c.address,
      taxId: c.taxId,
      branch: c.branch,
      notes: c.notes,
    });
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        await apiFetch(`/api/customers/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
        onNotify('อัปเดตข้อมูลลูกค้าแล้ว', 'success');
      } else {
        await apiFetch('/api/customers', {
          method: 'POST',
          body: JSON.stringify(form),
        });
        onNotify('เพิ่มข้อมูลลูกค้าใหม่แล้ว', 'success');
      }
      setModalOpen(false);
      await load(search);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: Customer) => {
    try {
      await apiFetch(`/api/customers/${c.id}`, { method: 'DELETE' });
      onNotify(`ลบลูกค้า ${c.name} แล้ว`, 'success');
      await load(search);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ไม่สามารถลบลูกค้าได้', 'error');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">ฐานข้อมูลลูกค้า</h1>
          <p className="text-sm text-slate-500 mt-0.5">จัดเก็บชื่อบริษัท เลขผู้เสียภาษี ที่อยู่ออกเอกสาร และผู้ติดต่อ</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มลูกค้าใหม่</span>
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อบริษัท, รหัส, เลขผู้เสียภาษี"
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-10 bg-slate-100 rounded animate-pulse" />)}
          </div>
        ) : customers.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">ไม่พบข้อมูลลูกค้า</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5 text-left">รหัส</th>
                  <th className="py-3 px-4 text-left">ชื่อบริษัท / ลูกค้า</th>
                  <th className="py-3 px-4 text-left">เลขผู้เสียภาษี</th>
                  <th className="py-3 px-4 text-left">ผู้ติดต่อ</th>
                  <th className="py-3 px-4 text-left">โทรศัพท์</th>
                  <th className="py-3 px-5 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-5 font-mono text-xs text-slate-500 whitespace-nowrap">{c.code}</td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-500 truncate max-w-xs">{c.branch}</p>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {c.taxId || '-'}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">{c.contactName || '-'}</td>
                    <td className="py-3 px-4 text-slate-600 font-mono text-xs whitespace-nowrap">{c.phone || '-'}</td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(c)}
                        className="p-1.5 text-slate-500 hover:text-[#1e3a5f] rounded cursor-pointer"
                        aria-label="แก้ไขลูกค้า"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDelete(c)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded ml-1 cursor-pointer"
                          aria-label="ลบลูกค้า"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSave} className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {editingId ? 'แก้ไขข้อมูลลูกค้า' : 'เพิ่มข้อมูลลูกค้าใหม่'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && <div className="px-3 py-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">{error}</div>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อบริษัท / ลูกค้า *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">เลขประจำตัวผู้เสียภาษี</label>
                <input value={form.taxId} onChange={(e) => setForm({ ...form, taxId: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">สาขา</label>
                <input value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อผู้ติดต่อ</label>
                <input value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">เบอร์โทรศัพท์</label>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">อีเมล</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">ที่อยู่ออกใบเสนอราคา / ใบกำกับภาษี</label>
                <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">หมายเหตุภายใน</label>
                <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" disabled={saving} className="px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
                {saving ? 'กำลังบันทึก...' : 'บันทึก'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
