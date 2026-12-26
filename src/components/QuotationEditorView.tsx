import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, Plus, Trash2, Upload, Save } from 'lucide-react';
import { apiFetch, apiUploadImage } from '../lib/api.ts';
import type {
  CommercialSettings,
  CurrencyCode,
  Customer,
  Product,
  QuotationDetail,
  TaxMode,
} from '../types/index.ts';
import {
  addDaysIso,
  CURRENCY_LABELS,
  formatCurrency,
  TAX_MODE_LABELS,
  todayIso,
} from '../lib/format.ts';
import { PrivateImage } from './PrivateImage.tsx';

interface DraftLine {
  key: string;
  productId: string | null;
  skuSnapshot: string;
  nameSnapshot: string;
  descriptionSnapshot: string;
  unitSnapshot: string;
  qty: string;
  unitPrice: string;
  discountPercent: string;
  imageId: string | null;
}

interface QuotationEditorViewProps {
  quotationId?: string | null;
  onCancel: () => void;
  onSaved: (saved: QuotationDetail) => void;
}

export function QuotationEditorView({
  quotationId,
  onCancel,
  onSaved,
}: QuotationEditorViewProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const [customerId, setCustomerId] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('THB');
  const [taxMode, setTaxMode] = useState<TaxMode>('EXCLUDED');
  const [taxRate, setTaxRate] = useState('7.00');
  const [billDiscountPercent, setBillDiscountPercent] = useState('0');
  const [issueDate, setIssueDate] = useState(todayIso());
  const [validUntil, setValidUntil] = useState(addDaysIso(todayIso(), 30));
  const [paymentTerms, setPaymentTerms] = useState('');
  const [deliveryTerms, setDeliveryTerms] = useState('');
  const [remarks, setRemarks] = useState('');
  const [referencePo, setReferencePo] = useState('');
  const [items, setItems] = useState<DraftLine[]>([]);
  const [catalogPickId, setCatalogPickId] = useState('');
  const [editMeta, setEditMeta] = useState<{ number: string; revisionNo: number } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const loads: Promise<unknown>[] = [
      apiFetch<{ customers: Customer[] }>('/api/customers'),
      apiFetch<{ products: Product[] }>('/api/products'),
      apiFetch<{ commercial: CommercialSettings }>('/api/settings'),
    ];
    if (quotationId) {
      loads.push(apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}`));
    }

    Promise.all(loads)
      .then((results) => {
        if (!active) return;
        const custRes = results[0] as { customers: Customer[] };
        const prodRes = results[1] as { products: Product[] };
        const settRes = results[2] as { commercial: CommercialSettings };

        setCustomers(custRes.customers);
        setProducts(prodRes.products.filter((p) => p.isActive));

        if (quotationId && results[3]) {
          const qt = (results[3] as { quotation: QuotationDetail }).quotation;
          setEditMeta({ number: qt.number, revisionNo: qt.revisionNo });
          setCustomerId(qt.customerId);
          setCurrency(qt.currency);
          setTaxMode(qt.taxMode);
          setTaxRate(qt.taxRate);
          setBillDiscountPercent(qt.billDiscountPercent);
          setIssueDate(qt.issueDate);
          setValidUntil(qt.validUntil);
          setPaymentTerms(qt.paymentTerms);
          setDeliveryTerms(qt.deliveryTerms);
          setRemarks(qt.remarks);
          setReferencePo(qt.referencePo);
          setItems(
            qt.items.map((it) => ({
              key: it.id,
              productId: it.productId,
              skuSnapshot: it.skuSnapshot,
              nameSnapshot: it.nameSnapshot,
              descriptionSnapshot: it.descriptionSnapshot,
              unitSnapshot: it.unitSnapshot,
              qty: it.qty,
              unitPrice: it.unitPrice,
              discountPercent: it.discountPercent,
              imageId: it.imageId,
            })),
          );
        } else {
          const c = settRes.commercial;
          setCustomerId(custRes.customers[0]?.id ?? '');
          setCurrency(c.defaultCurrency);
          setTaxMode(c.defaultTaxMode);
          setTaxRate(c.defaultTaxRate);
          const today = todayIso();
          setIssueDate(today);
          setValidUntil(addDaysIso(today, c.defaultValidityDays));
          setPaymentTerms(c.defaultPaymentTerms);
          setDeliveryTerms(c.defaultDeliveryTerms);
          setRemarks(c.defaultRemarks);
          if (prodRes.products[0]) {
            const p = prodRes.products[0];
            setItems([
              {
                key: crypto.randomUUID(),
                productId: p.id,
                skuSnapshot: p.sku,
                nameSnapshot: p.name,
                descriptionSnapshot: p.description,
                unitSnapshot: p.unit,
                qty: '1',
                unitPrice: p.unitPrice,
                discountPercent: '0',
                imageId: p.imageId,
              },
            ]);
          }
        }
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'ไม่สามารถโหลดข้อมูลได้');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quotationId]);

  const handleAddFromCatalog = (prodId: string) => {
    const p = products.find((x) => x.id === prodId);
    if (!p) return;
    setItems((prev) => [
      ...prev,
      {
        key: crypto.randomUUID(),
        productId: p.id,
        skuSnapshot: p.sku,
        nameSnapshot: p.name,
        descriptionSnapshot: p.description,
        unitSnapshot: p.unit,
        qty: '1',
        unitPrice: p.unitPrice,
        discountPercent: '0',
        imageId: p.imageId,
      },
    ]);
    setCatalogPickId('');
  };

  const handleAddBlankLine = () => {
    setItems((prev) => [
      ...prev,
      {
        key: crypto.randomUUID(),
        productId: null,
        skuSnapshot: 'CUSTOM',
        nameSnapshot: '',
        descriptionSnapshot: '',
        unitSnapshot: 'ชิ้น',
        qty: '1',
        unitPrice: '0.00',
        discountPercent: '0',
        imageId: null,
      },
    ]);
  };

  const updateLine = (key: string, patch: Partial<DraftLine>) => {
    setItems((prev) => prev.map((it) => (it.key === key ? { ...it, ...patch } : it)));
  };

  const removeLine = (key: string) => {
    setItems((prev) => prev.filter((it) => it.key !== key));
  };

  const handleUploadLineImage = async (key: string, file: File | null) => {
    if (!file) return;
    setUploadingKey(key);
    setError(null);
    try {
      const uploaded = await apiUploadImage(file, 'QUOTATION_ITEM', quotationId ?? 'draft');
      updateLine(key, { imageId: uploaded.id });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'อัปโหลดรูปภาพไม่สำเร็จ');
    } finally {
      setUploadingKey(null);
    }
  };

  // Client-side preview only (Server ALWAYS recomputes exact Decimal values on save & approve!)
  const preview = useMemo(() => {
    let subtotal = 0;
    let itemDiscount = 0;
    for (const it of items) {
      const q = Number.parseFloat(it.qty) || 0;
      const p = Number.parseFloat(it.unitPrice) || 0;
      const d = Math.min(Math.max(Number.parseFloat(it.discountPercent) || 0, 0), 100);
      const lineSub = q * p;
      const lineDisc = lineSub * (d / 100);
      subtotal += lineSub;
      itemDiscount += lineDisc;
    }
    const netAfterItem = Math.max(0, subtotal - itemDiscount);
    const billPct = Math.min(Math.max(Number.parseFloat(billDiscountPercent) || 0, 0), 100);
    const billDisc = netAfterItem * (billPct / 100);
    const net = Math.max(0, netAfterItem - billDisc);
    const rate = taxMode === 'EXEMPT' ? 0 : Math.min(Math.max(Number.parseFloat(taxRate) || 0, 0), 100);

    let beforeTax = net;
    let tax = 0;
    let grand = net;
    if (taxMode === 'INCLUDED' && rate > 0) {
      beforeTax = net / (1 + rate / 100);
      tax = net - beforeTax;
      grand = net;
    } else if (taxMode === 'EXCLUDED' && rate > 0) {
      tax = net * (rate / 100);
      grand = net + tax;
    }

    return { subtotal, itemDiscount, billDisc, beforeTax, tax, grand };
  }, [items, taxMode, taxRate, billDiscountPercent]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!customerId) {
      setError('กรุณาเลือกลูกค้า');
      return;
    }
    if (items.length === 0) {
      setError('กรุณาเพิ่มรายการสินค้าอย่างน้อย 1 รายการ');
      return;
    }
    if (items.some((it) => !it.nameSnapshot.trim())) {
      setError('กรุณากรอกชื่อรายการสินค้าให้ครบทุกบรรทัด');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        customerId,
        currency,
        taxMode,
        taxRate,
        billDiscountPercent,
        issueDate,
        validUntil,
        paymentTerms,
        deliveryTerms,
        remarks,
        referencePo,
        items: items.map((it) => ({
          id: it.key,
          productId: it.productId,
          skuSnapshot: it.skuSnapshot.trim() || 'ITEM',
          nameSnapshot: it.nameSnapshot.trim(),
          descriptionSnapshot: it.descriptionSnapshot.trim(),
          unitSnapshot: it.unitSnapshot.trim() || 'หน่วย',
          qty: it.qty,
          unitPrice: it.unitPrice,
          discountPercent: it.discountPercent || '0',
          imageId: it.imageId,
        })),
      };

      const res = quotationId
        ? await apiFetch<{ quotation: QuotationDetail }>(`/api/quotations/${quotationId}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          })
        : await apiFetch<{ quotation: QuotationDetail }>('/api/quotations', {
            method: 'POST',
            body: JSON.stringify(payload),
          });
      onSaved(res.quotation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'บันทึกใบเสนอราคาไม่สำเร็จ');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-64 bg-slate-200 rounded animate-pulse" />
        <div className="h-96 bg-white border border-slate-200 rounded-lg animate-pulse" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg cursor-pointer"
            aria-label="ย้อนกลับ"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900">
              {editMeta
                ? `แก้ไขใบเสนอราคา ${editMeta.number} (Rev.${editMeta.revisionNo})`
                : 'สร้างใบเสนอราคาใหม่'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              ยอดเงินและภาษีจะถูกคำนวณซ้ำฝั่ง Server ด้วยความแม่นยำทศนิยม (Decimal) ทุกครั้งที่บันทึก
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            ยกเลิก
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'กำลังบันทึก...' : 'บันทึกร่าง'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Document Info */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            ลูกค้า <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          >
            <option value="">-- เลือกลูกค้า --</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} · {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">วันที่ออกเอกสาร</label>
          <input
            type="date"
            required
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">ยืนราคาถึงวันที่</label>
          <input
            type="date"
            required
            value={validUntil}
            onChange={(e) => setValidUntil(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">สกุลเงิน</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          >
            {(Object.keys(CURRENCY_LABELS) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {CURRENCY_LABELS[code]}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1.5">รูปแบบภาษีมูลค่าเพิ่ม (VAT)</label>
          <select
            value={taxMode}
            onChange={(e) => setTaxMode(e.target.value as TaxMode)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          >
            {(Object.keys(TAX_MODE_LABELS) as TaxMode[]).map((m) => (
              <option key={m} value={m}>
                {TAX_MODE_LABELS[m]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">อัตราภาษี (%)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            max="99.99"
            disabled={taxMode === 'EXEMPT'}
            value={taxMode === 'EXEMPT' ? '0' : taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono tabular-nums disabled:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1.5">เลขที่เอกสารอ้างอิงลูกค้า (PR/RFQ/PO)</label>
          <input
            type="text"
            value={referencePo}
            onChange={(e) => setReferencePo(e.target.value)}
            placeholder="เช่น RFQ-2026-089"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
          />
        </div>
      </div>

      {/* Line Items Builder */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900">รายการสินค้าและบริการ</h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={catalogPickId}
              onChange={(e) => handleAddFromCatalog(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
            >
              <option value="">+ เพิ่มจากคลังสินค้า</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.sku} · {p.name} ({formatCurrency(p.unitPrice, 'THB')})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleAddBlankLine}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1e3a5f] border border-[#1e3a5f]/30 rounded-lg hover:bg-[#f3f6fa] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มรายการกำหนดเอง</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {items.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              ยังไม่มีรายการสินค้า กรุณาเลือกจากคลังสินค้าหรือกดเพิ่มรายการกำหนดเอง
            </div>
          ) : (
            items.map((line, index) => {
              const q = Number.parseFloat(line.qty) || 0;
              const p = Number.parseFloat(line.unitPrice) || 0;
              const d = Math.min(Math.max(Number.parseFloat(line.discountPercent) || 0, 0), 100);
              const lineTotal = Math.max(0, q * p * (1 - d / 100));

              return (
                <div key={line.key} className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* Index + Private Image Thumbnail Upload */}
                  <div className="lg:col-span-1 flex lg:flex-col items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      #{index + 1}
                    </span>
                    <label className="cursor-pointer group relative" title="แนบรูปภาพสินค้า (Private Storage)">
                      <PrivateImage
                        imageId={line.imageId}
                        alt={line.nameSnapshot || 'Product'}
                        className="w-12 h-12 rounded-md object-cover border border-slate-200"
                      />
                      <span className="absolute -bottom-1 -right-1 p-1 bg-white border border-slate-200 rounded-full shadow-sm text-slate-500 group-hover:text-[#1e3a5f]">
                        <Upload className="w-2.5 h-2.5" />
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        className="sr-only"
                        disabled={uploadingKey === line.key}
                        onChange={(e) => handleUploadLineImage(line.key, e.target.files?.[0] ?? null)}
                      />
                    </label>
                  </div>

                  {/* SKU + Name + Description */}
                  <div className="lg:col-span-5 space-y-2">
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={line.skuSnapshot}
                        onChange={(e) => updateLine(line.key, { skuSnapshot: e.target.value })}
                        placeholder="SKU"
                        className="col-span-1 px-2.5 py-1.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:bg-white focus:border-[#1e3a5f]"
                      />
                      <input
                        type="text"
                        required
                        value={line.nameSnapshot}
                        onChange={(e) => updateLine(line.key, { nameSnapshot: e.target.value })}
                        placeholder="ชื่อสินค้า / บริการ"
                        className="col-span-2 px-2.5 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={line.descriptionSnapshot}
                      onChange={(e) => updateLine(line.key, { descriptionSnapshot: e.target.value })}
                      placeholder="รายละเอียดสเปก / ขอบเขตงาน"
                      className="w-full px-2.5 py-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                    />
                  </div>

                  {/* Qty / Unit / Price / Discount */}
                  <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">จำนวน</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        value={line.qty}
                        onChange={(e) => updateLine(line.key, { qty: e.target.value })}
                        className="w-full px-2 py-1.5 text-sm font-mono tabular-nums text-right border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">หน่วย</label>
                      <input
                        type="text"
                        required
                        value={line.unitSnapshot}
                        onChange={(e) => updateLine(line.key, { unitSnapshot: e.target.value })}
                        className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">ราคา/หน่วย</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        required
                        value={line.unitPrice}
                        onChange={(e) => updateLine(line.key, { unitPrice: e.target.value })}
                        className="w-full px-2 py-1.5 text-sm font-mono tabular-nums text-right border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-500 mb-1">ส่วนลด %</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        value={line.discountPercent}
                        onChange={(e) => updateLine(line.key, { discountPercent: e.target.value })}
                        className="w-full px-2 py-1.5 text-sm font-mono tabular-nums text-right border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                      />
                    </div>
                  </div>

                  {/* Line Total + Delete */}
                  <div className="lg:col-span-2 flex items-center justify-between lg:flex-col lg:items-end gap-2">
                    <div className="text-right">
                      <p className="text-[11px] text-slate-400">รวมรายการ</p>
                      <p className="text-sm font-semibold font-mono text-slate-900 tabular-nums">
                        {formatCurrency(lineTotal, currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line.key)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md cursor-pointer"
                      aria-label="ลบรายการ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Terms + Summary Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-900">เงื่อนไขการค้าและหมายเหตุ</h3>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">เงื่อนไขการชำระเงิน</label>
            <input
              type="text"
              value={paymentTerms}
              onChange={(e) => setPaymentTerms(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">เงื่อนไขการส่งมอบ</label>
            <input
              type="text"
              value={deliveryTerms}
              onChange={(e) => setDeliveryTerms(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">หมายเหตุท้ายเอกสาร</label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1e3a5f]"
            />
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold text-slate-900 pb-2 border-b border-slate-100">
              สรุปยอดเบื้องต้น (Server ยืนยันอีกครั้งเมื่อบันทึก)
            </h3>
            <div className="flex justify-between text-slate-600">
              <span>รวมเป็นเงิน</span>
              <span className="font-mono tabular-nums">{formatCurrency(preview.subtotal, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ส่วนลดรายการ</span>
              <span className="font-mono tabular-nums">-{formatCurrency(preview.itemDiscount, currency)}</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-slate-600">
              <div className="flex items-center gap-2">
                <span>ส่วนลดท้ายบิล (%)</span>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  value={billDiscountPercent}
                  onChange={(e) => setBillDiscountPercent(e.target.value)}
                  className="w-20 px-2 py-1 text-xs font-mono text-right border border-slate-300 rounded-md focus:outline-none focus:border-[#1e3a5f]"
                />
              </div>
              <span className="font-mono tabular-nums">-{formatCurrency(preview.billDisc, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-700 pt-2 border-t border-slate-100">
              <span>มูลค่าก่อนภาษี</span>
              <span className="font-mono tabular-nums">{formatCurrency(preview.beforeTax, currency)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ภาษีมูลค่าเพิ่ม ({taxMode === 'EXEMPT' ? '0%' : `${taxRate}%`})</span>
              <span className="font-mono tabular-nums">{formatCurrency(preview.tax, currency)}</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 flex items-baseline justify-between">
            <span className="text-sm font-semibold text-slate-900">ยอดรวมสุทธิทั้งสิ้น</span>
            <span className="text-2xl font-semibold font-mono text-[#1e3a5f] tabular-nums">
              {formatCurrency(preview.grand, currency)}
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
