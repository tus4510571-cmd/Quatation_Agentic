import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Search, Pencil, Trash2, Upload, X } from 'lucide-react';
import { apiFetch, apiUploadImage } from '../lib/api.ts';
import type { Product, SafeUser } from '../types/index.ts';
import { formatCurrency } from '../lib/format.ts';
import { PrivateImage } from './PrivateImage.tsx';

interface ProductsViewProps {
  user: SafeUser;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

const EMPTY_FORM = {
  sku: '',
  name: '',
  description: '',
  unit: 'ชุด',
  unitPrice: '0.00',
  category: 'ทั่วไป',
  imageId: null as string | null,
  iconKey: 'package',
  isActive: true,
};

export function ProductsView({ user, onNotify }: ProductsViewProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canDelete = user.role === 'OWNER' || user.role === 'ADMIN';

  const load = async (q = '') => {
    setLoading(true);
    try {
      const qs = q.trim() ? `?q=${encodeURIComponent(q.trim())}` : '';
      const res = await apiFetch<{ products: Product[] }>(`/api/products${qs}`);
      setProducts(res.products);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'โหลดข้อมูลสินค้าไม่สำเร็จ', 'error');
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

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      sku: p.sku,
      name: p.name,
      description: p.description,
      unit: p.unit,
      unitPrice: p.unitPrice,
      category: p.category,
      imageId: p.imageId,
      iconKey: p.iconKey,
      isActive: p.isActive,
    });
    setError(null);
    setModalOpen(true);
  };

  const handleUploadImage = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const img = await apiUploadImage(file, 'PRODUCT', editingId ?? 'new');
      setForm((prev) => ({ ...prev, imageId: img.id }));
      onNotify('อัปโหลดรูปสินค้าเข้า Private Storage เรียบร้อยแล้ว', 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'อัปโหลดรูปภาพไม่สำเร็จ');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (editingId) {
        await apiFetch(`/api/products/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(form),
        });
        onNotify('อัปเดตข้อมูลสินค้าแล้ว', 'success');
      } else {
        await apiFetch('/api/products', {
          method: 'POST',
          body: JSON.stringify(form),
        });
        onNotify('เพิ่มสินค้าใหม่แล้ว', 'success');
      }
      setModalOpen(false);
      await load(search);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: Product) => {
    try {
      await apiFetch(`/api/products/${p.id}`, { method: 'DELETE' });
      onNotify(`ลบสินค้า ${p.name} แล้ว`, 'success');
      await load(search);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ไม่สามารถลบสินค้าได้', 'error');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">คลังสินค้าและบริการ</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            รูปภาพสินค้าถูกจัดเก็บแบบ Private และเรียกดูผ่าน Backend Image Proxy ที่ตรวจสิทธิ์ทุกครั้ง
          </p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มสินค้าใหม่</span>
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อสินค้า, SKU, หมวดหมู่"
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-12 bg-slate-100 rounded animate-pulse" />)}
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">ไม่พบรายการสินค้า</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                  <th className="py-3 px-5 text-left">สินค้า / บริการ</th>
                  <th className="py-3 px-4 text-left">SKU</th>
                  <th className="py-3 px-4 text-left">หมวดหมู่</th>
                  <th className="py-3 px-4 text-center">หน่วย</th>
                  <th className="py-3 px-4 text-right">ราคาตั้ง (THB)</th>
                  <th className="py-3 px-5 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-3">
                        <PrivateImage
                          imageId={p.imageId}
                          alt={p.name}
                          iconKey={p.iconKey}
                          className="w-11 h-11 rounded-md object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500 truncate max-w-md">{p.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-slate-600 whitespace-nowrap">{p.sku}</td>
                    <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">{p.category}</td>
                    <td className="py-3 px-4 text-center text-xs text-slate-600 whitespace-nowrap">{p.unit}</td>
                    <td className="py-3 px-4 text-right font-mono font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(p.unitPrice, 'THB')}
                    </td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <button
                        onClick={() => openEdit(p)}
                        className="p-1.5 text-slate-500 hover:text-[#1e3a5f] rounded cursor-pointer"
                        aria-label="แก้ไขสินค้า"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      {canDelete && (
                        <button
                          onClick={() => handleDelete(p)}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded ml-1 cursor-pointer"
                          aria-label="ลบสินค้า"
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
                {editingId ? 'แก้ไขสินค้า / บริการ' : 'เพิ่มสินค้า / บริการใหม่'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && <div className="px-3 py-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">{error}</div>}

            <div className="flex items-center gap-4 pb-2 border-b border-slate-100">
              <PrivateImage
                imageId={form.imageId}
                alt={form.name || 'Preview'}
                iconKey={form.iconKey}
                className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
              />
              <div>
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1e3a5f] border border-[#1e3a5f]/30 rounded-lg hover:bg-[#f3f6fa] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? 'กำลังอัปโหลด...' : 'อัปโหลดรูปสินค้า (Private)'}</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="sr-only"
                    disabled={uploading}
                    onChange={(e) => handleUploadImage(e.target.files?.[0] ?? null)}
                  />
                </label>
                <p className="text-[11px] text-slate-400 mt-1">
                  รองรับ PNG, JPG, WEBP, GIF (ตรวจ Magic Byte ฝั่ง Server ทุกไฟล์)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">รหัสสินค้า (SKU) *</label>
                <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">หมวดหมู่</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อสินค้า / บริการ *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">รายละเอียด / สเปก</label>
                <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">หน่วยนับ *</label>
                <input required value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">ราคาต่อหน่วย (บาท THB) *</label>
                <input type="number" step="0.01" min="0" required value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} className="w-full px-3 py-2 text-sm font-mono text-right border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]" />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer">
                ยกเลิก
              </button>
              <button type="submit" disabled={saving || uploading} className="px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
                {saving ? 'กำลังบันทึก...' : 'บันทึก'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
