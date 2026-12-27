import { useState, type FormEvent } from 'react';
import { ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { apiFetch, setAuthToken } from '../lib/api.ts';
import type { SafeUser } from '../types/index.ts';
import { CompanyLogoMark } from './PrivateImage.tsx';

interface AuthScreenProps {
  statusError: string | null;
  needsSetup: boolean;
  companyNameTh: string;
  companyNameEn: string;
  onAuthenticated: (user: SafeUser) => void;
}

export function AuthScreen({
  statusError,
  needsSetup,
  companyNameTh,
  companyNameEn,
  onAuthenticated,
}: AuthScreenProps) {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('กรรมการผู้จัดการ / เจ้าของระบบ');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(statusError);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsSetup) {
      if (password.length < 8) {
        setError('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร');
        return;
      }
      if (password !== confirmPassword) {
        setError('รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน');
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/auth/setup' : '/api/auth/login';
      const payload = needsSetup
        ? { name, title, email, password }
        : { email, password };

      const res = await apiFetch<{ user: SafeUser; token: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setAuthToken(res.token);
      onAuthenticated(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ไม่สามารถดำเนินการได้');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Brand / Blueprint Summary Panel */}
      <div className="lg:w-[46%] bg-[#1e3a5f] text-white p-8 lg:p-14 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3">
            <CompanyLogoMark className="w-10 h-10 shrink-0" />
            <div>
              <p className="text-base font-semibold tracking-tight leading-tight">AutoQuote TH</p>
              <p className="text-xs text-slate-300 leading-tight mt-0.5">{companyNameEn || 'Auto-Quotation Platform'}</p>
            </div>
          </div>

          <div className="mt-12 lg:mt-20 max-w-md">
            <p className="text-xs font-medium tracking-wider text-sky-200 uppercase">
              ระบบสร้างใบเสนอราคาอัตโนมัติ
            </p>
            <h1 className="mt-3 text-3xl lg:text-4xl font-semibold leading-tight text-balance">
              ควบคุมราคา ภาษี และการอนุมัติเอกสารอย่างเป็นระบบ
            </h1>
            <p className="mt-4 text-sm text-slate-200 leading-relaxed">
              จัดการข้อมูลลูกค้า สินค้า ใบเสนอราคา และสร้างเอกสาร PDF จาก Immutable Approved Snapshot
              พร้อมบันทึก Audit Trail และสิทธิ์การใช้งานระดับองค์กรสำหรับ {companyNameTh}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-200">
          <div>
            <p className="font-semibold text-white">การคำนวณฝั่ง Server</p>
            <p className="mt-1 text-slate-300">ใช้ Decimal แม่นยำ รองรับสกุลเงินบาท (THB) และ VAT 7% พร้อมแปลงคำอ่านบาทถ้วน</p>
          </div>
          <div>
            <p className="font-semibold text-white">Human-in-the-Loop</p>
            <p className="mt-1 text-slate-300">ล็อกเอกสารและสร้าง PDF ได้หลัง Admin/Owner ยืนยันอนุมัติเท่านั้น</p>
          </div>
        </div>
      </div>

      {/* Right Login / First-Run Owner Setup Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-14">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 text-xs font-medium text-[#1e3a5f]">
            {needsSetup ? <ShieldCheck className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{needsSetup ? 'ตั้งค่าผู้ดูแลระบบหลักครั้งแรก' : 'เข้าสู่ระบบสำหรับผู้ใช้งาน'}</span>
          </div>

          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            {needsSetup ? 'สร้างบัญชี Owner คนแรก' : 'ยินดีต้อนรับกลับสู่ระบบ'}
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            {needsSetup
              ? 'บัญชีนี้จะได้รับสิทธิ์ OWNER เพื่อจัดการทีม ผู้ใช้งาน ข้อมูลบริษัท และการอนุมัติใบเสนอราคา (เมื่อตั้งค่าแล้วจะปิดฟอร์มนี้ทันที)'
              : 'กรอกอีเมลและรหัสผ่านของคุณเพื่อเข้าจัดการใบเสนอราคา'}
          </p>

          {error && (
            <div className="mt-5 px-4 py-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {needsSetup && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    ชื่อ-นามสกุล
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="เช่น ธนากร วรวัฒนกุล"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    ตำแหน่ง
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="เช่น กรรมการผู้จัดการ"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                อีเมล
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.co.th"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                รหัสผ่าน
              </label>
              <input
                type="password"
                required
                autoComplete={needsSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={needsSetup ? 'อย่างน้อย 8 ตัวอักษร' : 'กรอกรหัสผ่าน'}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
              />
            </div>

            {needsSetup && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  ยืนยันรหัสผ่าน
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่านอีกครั้ง"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
            >
              <span>{submitting ? 'กำลังดำเนินการ...' : needsSetup ? 'สร้างบัญชีและเข้าสู่ระบบ' : 'เข้าสู่ระบบ'}</span>
              {!submitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="mt-6 text-xs text-slate-400">
            ข้อมูลเริ่มต้นที่เตรียมไว้ให้: {companyNameTh} · สกุลเงินบาท (THB) · ภาษีมูลค่าเพิ่ม 7%
          </p>
        </div>
      </div>
    </div>
  );
}
