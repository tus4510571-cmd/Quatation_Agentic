import { useEffect, useState, type FormEvent } from 'react';
import { Save, Upload, UserPlus, Shield, HardDrive, Building2, Coins, Cpu, RefreshCw, Loader2 } from 'lucide-react';
import { apiFetch, apiUploadImage } from '../lib/api.ts';
import type {
  AiConnectionStatus,
  AiProviderSettings,
  AiProviderType,
  CommercialSettings,
  CurrencyCode,
  EnvStatus,
  GoogleDriveSettings,
  SafeUser,
  SellerProfile,
  TaxMode,
  UserRole,
} from '../types/index.ts';
import { AI_PROVIDER_LABELS, CURRENCY_LABELS, ROLE_LABELS, TAX_MODE_LABELS } from '../lib/format.ts';
import { CompanyLogoMark, PrivateImage } from './PrivateImage.tsx';

type SettingsTab = 'seller' | 'commercial' | 'drive' | 'ai' | 'users';

const PROVIDER_DEFAULTS_UI: Record<
  AiProviderType,
  { extractionModel: string; transcriptionModel: string; baseUrl: string; envVar: string }
> = {
  GEMINI: {
    extractionModel: 'gemini-helium',
    transcriptionModel: 'gemini-3.5-transcribe',
    baseUrl: '',
    envVar: 'GEMINI_API_KEY',
  },
  OPENAI: {
    extractionModel: 'gpt-4o-mini',
    transcriptionModel: 'whisper-1',
    baseUrl: 'https://api.openai.com/v1',
    envVar: 'OPENAI_API_KEY',
  },
  ANTHROPIC: {
    extractionModel: 'claude-sonnet-4-20250514',
    transcriptionModel: '',
    baseUrl: 'https://api.anthropic.com/v1',
    envVar: 'ANTHROPIC_API_KEY',
  },
  OPENAI_COMPATIBLE: {
    extractionModel: 'llama-3.3-70b-versatile',
    transcriptionModel: 'whisper-large-v3-turbo',
    baseUrl: 'https://api.groq.com/openai/v1',
    envVar: 'CUSTOM_AI_API_KEY',
  },
};

interface SettingsViewProps {
  user: SafeUser;
  onNotify: (msg: string, tone?: 'success' | 'error') => void;
}

export function SettingsView({ user, onNotify }: SettingsViewProps) {
  const [tab, setTab] = useState<SettingsTab>('seller');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [seller, setSeller] = useState<SellerProfile | null>(null);
  const [commercial, setCommercial] = useState<CommercialSettings | null>(null);
  const [drive, setDrive] = useState<GoogleDriveSettings | null>(null);
  const [aiProvider, setAiProvider] = useState<AiProviderSettings | null>(null);
  const [aiStatus, setAiStatus] = useState<AiConnectionStatus | null>(null);
  const [testingAi, setTestingAi] = useState(false);
  const [envStatus, setEnvStatus] = useState<EnvStatus | null>(null);
  const [users, setUsers] = useState<SafeUser[]>([]);

  // New User Form
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    title: 'เจ้าหน้าที่ฝ่ายขาย',
    role: 'STAFF' as UserRole,
    password: '',
  });

  const canEdit = user.role === 'OWNER' || user.role === 'ADMIN';

  const loadAll = async () => {
    setLoading(true);
    try {
      const res = await apiFetch<{
        seller: SellerProfile;
        commercial: CommercialSettings;
        googleDrive: GoogleDriveSettings;
        aiProvider: AiProviderSettings;
        aiConnectionStatus: AiConnectionStatus;
        envStatus: EnvStatus;
      }>('/api/settings');
      setSeller(res.seller);
      setCommercial(res.commercial);
      setDrive(res.googleDrive);
      setAiProvider(res.aiProvider);
      setAiStatus(res.aiConnectionStatus);
      setEnvStatus(res.envStatus);

      if (canEdit) {
        const usersRes = await apiFetch<{ users: SafeUser[] }>('/api/users');
        setUsers(usersRes.users);
      }
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ไม่สามารถโหลดการตั้งค่าได้', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSaveSeller = async (e: FormEvent) => {
    e.preventDefault();
    if (!seller) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ seller: SellerProfile }>('/api/settings/seller', {
        method: 'PUT',
        body: JSON.stringify(seller),
      });
      setSeller(res.seller);
      onNotify('บันทึกข้อมูลบริษัทผู้ขายเรียบร้อยแล้ว', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (file: File | null) => {
    if (!file || !seller) return;
    try {
      const img = await apiUploadImage(file, 'COMPANY_LOGO', 'seller');
      setSeller({ ...seller, logoImageId: img.id });
      onNotify('อัปโหลดโลโก้บริษัทเรียบร้อยแล้ว (กดบันทึกเพื่อยืนยัน)', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'อัปโหลดโลโก้ไม่สำเร็จ', 'error');
    }
  };

  const handleSaveCommercial = async (e: FormEvent) => {
    e.preventDefault();
    if (!commercial) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ commercial: CommercialSettings }>('/api/settings/commercial', {
        method: 'PUT',
        body: JSON.stringify(commercial),
      });
      setCommercial(res.commercial);
      onNotify('บันทึกตั้งค่าภาษี สกุลเงินบาท และเงื่อนไขการค้าแล้ว', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveDrive = async (e: FormEvent) => {
    e.preventDefault();
    if (!drive) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ googleDrive: GoogleDriveSettings }>('/api/settings/google-drive', {
        method: 'PUT',
        body: JSON.stringify({
          mode: drive.mode,
          driveType: drive.driveType,
          folderId: drive.folderId,
          folderName: drive.folderName,
          connectedEmail: drive.connectedEmail,
          pickerConfigured: drive.pickerConfigured,
          enforcePrivateOnly: drive.enforcePrivateOnly,
        }),
      });
      setDrive(res.googleDrive);
      onNotify('บันทึกการตั้งค่า Google Drive Private เรียบร้อยแล้ว', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAiProvider = async (e: FormEvent) => {
    e.preventDefault();
    if (!aiProvider) return;
    setSaving(true);
    try {
      const res = await apiFetch<{
        aiProvider: AiProviderSettings;
        aiConnectionStatus: AiConnectionStatus;
      }>('/api/settings/ai-provider', {
        method: 'PUT',
        body: JSON.stringify({
          provider: aiProvider.provider,
          extractionModel: aiProvider.extractionModel,
          transcriptionModel: aiProvider.transcriptionModel,
          baseUrl: aiProvider.baseUrl,
        }),
      });
      setAiProvider(res.aiProvider);
      setAiStatus(res.aiConnectionStatus);
      onNotify('บันทึกการตั้งค่าผู้ให้บริการ AI เรียบร้อยแล้ว', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'บันทึกไม่สำเร็จ', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleTestAiConnection = async () => {
    setTestingAi(true);
    try {
      const res = await apiFetch<{ status: AiConnectionStatus }>('/api/settings/ai-provider/test', {
        method: 'POST',
      });
      setAiStatus(res.status);
      onNotify(res.status.message, res.status.connected ? 'success' : 'error');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ทดสอบการเชื่อมต่อไม่สำเร็จ', 'error');
    } finally {
      setTestingAi(false);
    }
  };

  const handleAddUser = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch('/api/users', {
        method: 'POST',
        body: JSON.stringify(newUser),
      });
      setNewUser({ name: '', email: '', title: 'เจ้าหน้าที่ฝ่ายขาย', role: 'STAFF', password: '' });
      const usersRes = await apiFetch<{ users: SafeUser[] }>('/api/users');
      setUsers(usersRes.users);
      onNotify('เพิ่มผู้ใช้งานใหม่เรียบร้อยแล้ว', 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'ไม่สามารถเพิ่มผู้ใช้งานได้', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleUser = async (u: SafeUser) => {
    try {
      await apiFetch(`/api/users/${u.id}`, {
        method: 'PUT',
        body: JSON.stringify({ isActive: !u.isActive }),
      });
      const usersRes = await apiFetch<{ users: SafeUser[] }>('/api/users');
      setUsers(usersRes.users);
      onNotify(u.isActive ? `ระงับบัญชี ${u.name} แล้ว` : `เปิดใช้งานบัญชี ${u.name} แล้ว`, 'success');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'อัปเดตสถานะผู้ใช้ไม่สำเร็จ', 'error');
    }
  };

  if (loading || !seller || !commercial || !drive || !aiProvider) {
    return <div className="h-96 bg-white border border-slate-200 rounded-lg animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">ตั้งค่าระบบและผู้ใช้งาน</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            จัดการข้อมูลบริษัทผู้ขาย ภาษีมูลค่าเพิ่ม สกุลเงินบาท (THB) Google Drive Private ผู้ให้บริการ AI และสิทธิ์ทีมงาน
          </p>
        </div>

        {/* Always-visible compact AI Connection Status Box */}
        {aiStatus && (
          <div
            className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border text-xs font-medium shrink-0 ${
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
            <span>AI: {aiStatus.connected ? 'Connected' : 'Disconnected'}</span>
            <span className="text-slate-500 font-normal">
              ({AI_PROVIDER_LABELS[aiStatus.provider].split(' ')[0]})
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg overflow-x-auto max-w-fit">
        {[
          { id: 'seller' as const, label: 'ข้อมูลบริษัทผู้ขาย', icon: Building2 },
          { id: 'commercial' as const, label: 'ภาษี & สกุลเงิน (THB)', icon: Coins },
          { id: 'drive' as const, label: 'Google Drive Private', icon: HardDrive },
          { id: 'ai' as const, label: 'ผู้ให้บริการ AI', icon: Cpu },
          ...(canEdit ? [{ id: 'users' as const, label: 'ผู้ใช้งานและสิทธิ์', icon: Shield }] : []),
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                active ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Seller Profile */}
      {tab === 'seller' && (
        <form onSubmit={handleSaveSeller} className="bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-w-3xl">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
            {seller.logoImageId ? (
              <PrivateImage
                imageId={seller.logoImageId}
                alt="Company Logo"
                className="w-16 h-16 rounded-lg object-contain border border-slate-200 bg-slate-50"
              />
            ) : (
              <CompanyLogoMark className="w-16 h-16 shrink-0" />
            )}
            <div>
              <p className="text-sm font-semibold text-slate-900">โลโก้บริษัทบนใบเสนอราคา PDF</p>
              {canEdit && (
                <label className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1e3a5f] border border-[#1e3a5f]/30 rounded-lg hover:bg-[#f3f6fa] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>เปลี่ยนโลโก้</span>
                  <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => handleLogoUpload(e.target.files?.[0] ?? null)} />
                </label>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อบริษัท (ภาษาไทย)</label>
              <input disabled={!canEdit} value={seller.companyNameTh} onChange={(e) => setSeller({ ...seller, companyNameTh: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อบริษัท (ภาษาอังกฤษ)</label>
              <input disabled={!canEdit} value={seller.companyNameEn} onChange={(e) => setSeller({ ...seller, companyNameEn: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">เลขประจำตัวผู้เสียภาษี</label>
              <input disabled={!canEdit} value={seller.taxId} onChange={(e) => setSeller({ ...seller, taxId: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">สาขา</label>
              <input disabled={!canEdit} value={seller.branch} onChange={(e) => setSeller({ ...seller, branch: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">ที่อยู่บริษัท</label>
              <textarea rows={2} disabled={!canEdit} value={seller.address} onChange={(e) => setSeller({ ...seller, address: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">โทรศัพท์</label>
              <input disabled={!canEdit} value={seller.phone} onChange={(e) => setSeller({ ...seller, phone: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">อีเมลติดต่อฝ่ายขาย</label>
              <input disabled={!canEdit} value={seller.email} onChange={(e) => setSeller({ ...seller, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ธนาคารสำหรับโอนชำระ</label>
              <input disabled={!canEdit} value={seller.bankName} onChange={(e) => setSeller({ ...seller, bankName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">สาขาธนาคาร</label>
              <input disabled={!canEdit} value={seller.bankBranch} onChange={(e) => setSeller({ ...seller, bankBranch: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อบัญชี</label>
              <input disabled={!canEdit} value={seller.bankAccountName} onChange={(e) => setSeller({ ...seller, bankAccountName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">เลขที่บัญชี</label>
              <input disabled={!canEdit} value={seller.bankAccountNumber} onChange={(e) => setSeller({ ...seller, bankAccountNumber: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อผู้ลงนาม</label>
              <input disabled={!canEdit} value={seller.signatoryName} onChange={(e) => setSeller({ ...seller, signatoryName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ตำแหน่งผู้ลงนาม</label>
              <input disabled={!canEdit} value={seller.signatoryTitle} onChange={(e) => setSeller({ ...seller, signatoryTitle: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
          </div>

          {canEdit && (
            <div className="pt-2">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
                <Save className="w-4 h-4" />
                <span>{saving ? 'กำลังบันทึก...' : 'บันทึกข้อมูลบริษัทผู้ขาย'}</span>
              </button>
            </div>
          )}
        </form>
      )}

      {/* Tab 2: Tax & Currency (THB) */}
      {tab === 'commercial' && (
        <form onSubmit={handleSaveCommercial} className="bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-w-3xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">สกุลเงินเริ่มต้น</label>
              <select disabled={!canEdit} value={commercial.defaultCurrency} onChange={(e) => setCommercial({ ...commercial, defaultCurrency: e.target.value as CurrencyCode })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50">
                {(Object.keys(CURRENCY_LABELS) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>{CURRENCY_LABELS[c]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">คำนำหน้าเลขที่เอกสาร (Prefix)</label>
              <input disabled={!canEdit} value={commercial.numberPrefix} onChange={(e) => setCommercial({ ...commercial, numberPrefix: e.target.value.toUpperCase() })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">รูปแบบภาษีมูลค่าเพิ่มเริ่มต้น</label>
              <select disabled={!canEdit} value={commercial.defaultTaxMode} onChange={(e) => setCommercial({ ...commercial, defaultTaxMode: e.target.value as TaxMode })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50">
                {(Object.keys(TAX_MODE_LABELS) as TaxMode[]).map((m) => (
                  <option key={m} value={m}>{TAX_MODE_LABELS[m]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">อัตราภาษีมูลค่าเพิ่ม VAT (%)</label>
              <input disabled={!canEdit} value={commercial.defaultTaxRate} onChange={(e) => setCommercial({ ...commercial, defaultTaxRate: e.target.value })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ระยะเวลายืนราคาเริ่มต้น (วัน)</label>
              <input type="number" min={1} max={365} disabled={!canEdit} value={commercial.defaultValidityDays} onChange={(e) => setCommercial({ ...commercial, defaultValidityDays: Number.parseInt(e.target.value, 10) || 30 })} className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">เงื่อนไขการชำระเงินเริ่มต้น</label>
              <input disabled={!canEdit} value={commercial.defaultPaymentTerms} onChange={(e) => setCommercial({ ...commercial, defaultPaymentTerms: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">เงื่อนไขการส่งมอบเริ่มต้น</label>
              <input disabled={!canEdit} value={commercial.defaultDeliveryTerms} onChange={(e) => setCommercial({ ...commercial, defaultDeliveryTerms: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">หมายเหตุท้ายเอกสารเริ่มต้น</label>
              <textarea rows={2} disabled={!canEdit} value={commercial.defaultRemarks} onChange={(e) => setCommercial({ ...commercial, defaultRemarks: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
          </div>

          {canEdit && (
            <div className="pt-2">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
                <Save className="w-4 h-4" />
                <span>{saving ? 'กำลังบันทึก...' : 'บันทึกค่าภาษีและสกุลเงิน'}</span>
              </button>
            </div>
          )}
        </form>
      )}

      {/* Tab 3: Google Drive Private & Picker Settings */}
      {tab === 'drive' && (
        <form onSubmit={handleSaveDrive} className="bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-w-3xl">
          <div>
            <h2 className="text-base font-semibold text-slate-900">การเชื่อมต่อ Google Drive Private & Picker</h2>
            <p className="text-xs text-slate-500 mt-1">
              ค่า Client Secret, Refresh Token และ Encryption Key จะถูกเก็บไว้ที่ Server Environment Variables เท่านั้น และไม่ถูกส่งมายัง Browser
            </p>
          </div>

          {envStatus && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div>
                <p className="text-slate-500">Client ID</p>
                <p className={`font-medium mt-0.5 ${envStatus.googleClientIdConfigured ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {envStatus.googleClientIdConfigured ? 'ตั้งค่าแล้ว' : 'รอใส่ใน .env'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Client Secret</p>
                <p className={`font-medium mt-0.5 ${envStatus.googleClientSecretConfigured ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {envStatus.googleClientSecretConfigured ? 'ตั้งค่าแล้ว' : 'รอใส่ใน .env'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Redirect URI</p>
                <p className={`font-medium mt-0.5 ${envStatus.googleRedirectUriConfigured ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {envStatus.googleRedirectUriConfigured ? 'ตั้งค่าแล้ว' : 'รอใส่ใน .env'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Encryption Key</p>
                <p className={`font-medium mt-0.5 ${envStatus.googleTokenEncryptionConfigured ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {envStatus.googleTokenEncryptionConfigured ? 'ตั้งค่าแล้ว' : 'รอใส่ใน .env'}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Storage Adapter Mode</label>
              <select disabled={!canEdit} value={drive.mode} onChange={(e) => setDrive({ ...drive, mode: e.target.value as GoogleDriveSettings['mode'] })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50">
                <option value="GOOGLE_DRIVE_PRIVATE">Google Drive Private API</option>
                <option value="PRIVATE_LOCAL_ADAPTER">Private Local Adapter (Prototype)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ประเภทพื้นที่จัดเก็บ</label>
              <select disabled={!canEdit} value={drive.driveType} onChange={(e) => setDrive({ ...drive, driveType: e.target.value as GoogleDriveSettings['driveType'] })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50">
                <option value="SHARED_DRIVE">Shared Drive (บัญชีกลางองค์กร)</option>
                <option value="MY_DRIVE">My Drive</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อโฟลเดอร์ปลายทาง</label>
              <input disabled={!canEdit} value={drive.folderName} onChange={(e) => setDrive({ ...drive, folderName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Google Drive Folder ID (จาก Picker)</label>
              <input disabled={!canEdit} value={drive.folderId} onChange={(e) => setDrive({ ...drive, folderId: e.target.value })} placeholder="1A2B3C..." className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">บัญชี Google ที่เชื่อมต่อ</label>
              <input disabled={!canEdit} value={drive.connectedEmail} onChange={(e) => setDrive({ ...drive, connectedEmail: e.target.value })} placeholder="drive-storage@company.co.th" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50" />
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-700">
              <input type="checkbox" disabled={!canEdit} checked={drive.pickerConfigured} onChange={(e) => setDrive({ ...drive, pickerConfigured: e.target.checked })} />
              <span>ตั้งค่า Google Picker เรียบร้อยแล้ว</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-slate-700">
              <input type="checkbox" disabled={!canEdit} checked={drive.enforcePrivateOnly} onChange={(e) => setDrive({ ...drive, enforcePrivateOnly: e.target.checked })} />
              <span>บังคับ Private Proxy (ห้าม Public URL)</span>
            </label>
          </div>

          {canEdit && (
            <div className="pt-2">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
                <Save className="w-4 h-4" />
                <span>{saving ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า Drive'}</span>
              </button>
            </div>
          )}
        </form>
      )}

      {/* Tab 3.5: Provider-Agnostic AI Settings (Non-secret config only) */}
      {tab === 'ai' && (
        <form onSubmit={handleSaveAiProvider} className="bg-white border border-slate-200 rounded-lg p-6 space-y-5 max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                ผู้ให้บริการ AI (Multi-Provider / ไม่ล็อกโมเดล)
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                สลับผู้ให้บริการหรือชื่อโมเดลได้อิสระ โดย API Key จะถูกอ่านจาก Environment Variables ฝั่งเซิร์ฟเวอร์เท่านั้น ไม่มีการจัดเก็บในฐานข้อมูลหรือส่งมายัง Browser
              </p>
            </div>
            {aiStatus && (
              <div
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold shrink-0 ${
                  aiStatus.connected
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    aiStatus.connected ? 'bg-emerald-600' : 'bg-red-600'
                  }`}
                />
                <span>{aiStatus.connected ? 'Connected' : 'Disconnected'}</span>
              </div>
            )}
          </div>

          {aiStatus && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div>
                <p className="text-slate-500">Server Env Variable</p>
                <p className="font-mono font-medium text-slate-900 mt-0.5">{aiStatus.envVarName}</p>
              </div>
              <div>
                <p className="text-slate-500">สถานะคีย์ฝั่งเซิร์ฟเวอร์</p>
                <p className={`font-medium mt-0.5 ${aiStatus.configured ? 'text-emerald-700' : 'text-red-700'}`}>
                  {aiStatus.configured ? 'ตั้งค่าไว้แล้ว' : 'ยังไม่พบค่าใน Environment'}
                </p>
              </div>
              <div>
                <p className="text-slate-500">ถอดความไฟล์เสียงโดยตรง</p>
                <p className="font-medium text-slate-900 mt-0.5">
                  {aiStatus.transcriptionSupported ? 'รองรับ (Server STT)' : 'ใช้ Web Speech API แทน'}
                </p>
              </div>
              <div className="sm:col-span-3 pt-2 border-t border-slate-200 text-slate-600">
                {aiStatus.message}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">ผู้ให้บริการ AI (Provider)</label>
              <select
                disabled={!canEdit}
                value={aiProvider.provider}
                onChange={(e) => {
                  const nextProvider = e.target.value as AiProviderType;
                  const defs = PROVIDER_DEFAULTS_UI[nextProvider];
                  setAiProvider({
                    ...aiProvider,
                    provider: nextProvider,
                    extractionModel: defs.extractionModel,
                    transcriptionModel: defs.transcriptionModel,
                    baseUrl: defs.baseUrl,
                  });
                }}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg disabled:bg-slate-50"
              >
                {(Object.keys(AI_PROVIDER_LABELS) as AiProviderType[]).map((key) => (
                  <option key={key} value={key}>
                    {AI_PROVIDER_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                ชื่อโมเดลวิเคราะห์สินค้า (Extraction Model)
              </label>
              <input
                disabled={!canEdit}
                required
                value={aiProvider.extractionModel}
                onChange={(e) => setAiProvider({ ...aiProvider, extractionModel: e.target.value })}
                placeholder="เช่น gemini-helium, gpt-4o-mini, claude-sonnet-4-20250514"
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                ชื่อโมเดลถอดความเสียง (Transcription Model)
              </label>
              <input
                disabled={!canEdit || aiProvider.provider === 'ANTHROPIC'}
                value={aiProvider.transcriptionModel}
                onChange={(e) => setAiProvider({ ...aiProvider, transcriptionModel: e.target.value })}
                placeholder={
                  aiProvider.provider === 'ANTHROPIC'
                    ? 'ไม่รองรับ (ใช้ Web Speech API)'
                    : 'เช่น gemini-3.5-transcribe, whisper-1'
                }
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50"
              />
            </div>

            {aiProvider.provider !== 'GEMINI' && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Endpoint Base URL (รองรับ https:// หรือ http://localhost)
                </label>
                <input
                  disabled={!canEdit}
                  value={aiProvider.baseUrl}
                  onChange={(e) => setAiProvider({ ...aiProvider, baseUrl: e.target.value })}
                  placeholder={PROVIDER_DEFAULTS_UI[aiProvider.provider].baseUrl || 'https://api.openai.com/v1'}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg disabled:bg-slate-50"
                />
              </div>
            )}
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
            เพื่อความปลอดภัย ระบบไม่เปิดช่องกรอกหรือจัดเก็บ API Key ในหน้าเว็บ กรุณาตั้งค่า{' '}
            <span className="font-mono font-semibold text-slate-800">
              {PROVIDER_DEFAULTS_UI[aiProvider.provider].envVar}
            </span>{' '}
            ในแผง <strong>Settings &gt; Secrets</strong> หรือ Environment Variables ของเซิร์ฟเวอร์ (ดูรายชื่อทั้งหมดในไฟล์{' '}
            <span className="font-mono">.env.example</span>)
          </div>

          {canEdit && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'กำลังบันทึก...' : 'บันทึกการตั้งค่า AI'}</span>
              </button>
              <button
                type="button"
                disabled={testingAi}
                onClick={handleTestAiConnection}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg disabled:opacity-60 cursor-pointer"
              >
                {testingAi ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                <span>ทดสอบการเชื่อมต่อ</span>
              </button>
            </div>
          )}
        </form>
      )}

      {/* Tab 4: Multi-User / RBAC Management */}
      {tab === 'users' && canEdit && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">รายชื่อผู้ใช้งานในระบบ</h2>
              <p className="text-xs text-slate-500 mt-0.5">สิทธิ์ OWNER / ADMIN สามารถอนุมัติใบเสนอราคา สร้าง PDF และตั้งค่าระบบได้</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                    <th className="py-2.5 px-5 text-left">ชื่อ-นามสกุล</th>
                    <th className="py-2.5 px-4 text-left">บทบาท</th>
                    <th className="py-2.5 px-4 text-left">สถานะ</th>
                    <th className="py-2.5 px-5 text-right">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 px-5">
                        <p className="font-medium text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-700">{ROLE_LABELS[u.role]}</td>
                      <td className="py-3 px-4 text-xs font-medium">
                        <span className={u.isActive ? 'text-emerald-700' : 'text-red-600'}>
                          {u.isActive ? 'ใช้งานปกติ' : 'ระงับการใช้งาน'}
                        </span>
                      </td>
                      <td className="py-3 px-5 text-right">
                        {u.id !== user.id && (u.role !== 'OWNER' || user.role === 'OWNER') && (
                          <button
                            onClick={() => handleToggleUser(u)}
                            className="text-xs font-medium text-slate-600 hover:text-[#1e3a5f] hover:underline cursor-pointer"
                          >
                            {u.isActive ? 'ระงับบัญชี' : 'เปิดใช้งาน'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <form onSubmit={handleAddUser} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3.5 h-fit">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <UserPlus className="w-4 h-4 text-[#1e3a5f]" />
              <span>เพิ่มผู้ใช้งานใหม่</span>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ชื่อ-นามสกุล *</label>
              <input required value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">อีเมล *</label>
              <input type="email" required value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ตำแหน่ง</label>
              <input value={newUser.title} onChange={(e) => setNewUser({ ...newUser, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ระดับสิทธิ์</label>
              <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value as UserRole })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg">
                <option value="STAFF">เจ้าหน้าที่ฝ่ายขาย (Staff)</option>
                <option value="ADMIN">ผู้ดูแลระบบ (Admin)</option>
                {user.role === 'OWNER' && <option value="OWNER">เจ้าของระบบ (Owner)</option>}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">รหัสผ่านเริ่มต้น (อย่างน้อย 8 ตัวอักษร) *</label>
              <input type="password" minLength={8} required value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <button type="submit" disabled={saving} className="w-full py-2 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg disabled:opacity-60 cursor-pointer">
              {saving ? 'กำลังเพิ่ม...' : 'สร้างบัญชีผู้ใช้'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
