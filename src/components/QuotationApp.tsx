'use client';

import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { apiFetch, setAuthToken, setUnauthorizedHandler } from '../lib/api.ts';
import type { AppView, QuotationDetail, QuotationStatus, SafeUser } from '../types/index.ts';
import { AuthScreen } from './AuthScreen.tsx';
import { Layout } from './Layout.tsx';
import { DashboardView } from './DashboardView.tsx';
import { QuotationListView } from './QuotationListView.tsx';
import { QuotationEditorView } from './QuotationEditorView.tsx';
import { QuotationDetailView } from './QuotationDetailView.tsx';
import { CustomersView } from './CustomersView.tsx';
import { ProductsView } from './ProductsView.tsx';
import { AuditLogView } from './AuditLogView.tsx';
import { SettingsView } from './SettingsView.tsx';
import { DocumentPreviewModal } from './DocumentPreviewModal.tsx';
import { VoiceQuotationView } from '../features/voice-quotation/components/VoiceQuotationView.tsx';

interface Toast {
  id: number;
  message: string;
  tone: 'success' | 'error';
}

export function QuotationApp() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [companyInfo, setCompanyInfo] = useState({
    th: 'บริษัท นอร์ธเทค โซลูชั่นส์ จำกัด',
    en: 'Northtech Solutions Co., Ltd.',
  });
  const [user, setUser] = useState<SafeUser | null>(null);

  const [view, setView] = useState<AppView>('dashboard');
  const [listStatusFilter, setListStatusFilter] = useState<QuotationStatus | 'ALL'>('ALL');
  const [selectedQuotationId, setSelectedQuotationId] = useState<string | null>(null);
  const [previewQuotation, setPreviewQuotation] = useState<QuotationDetail | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);

  const notify = useCallback((message: string, tone: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      notify('เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่อีกครั้ง', 'error');
    });

    apiFetch<{ needsSetup: boolean; companyNameTh: string; companyNameEn: string }>('/api/auth/status')
      .then((res) => {
        setNeedsSetup(res.needsSetup);
        setCompanyInfo({ th: res.companyNameTh, en: res.companyNameEn });
      })
      .catch((err) => {
        setStatusError(err instanceof Error ? err.message : 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้');
      })
      .finally(() => setCheckingAuth(false));
  }, [notify]);

  const handleLogout = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore logout network error
    }
    setAuthToken(null);
    setUser(null);
    setView('dashboard');
    setSelectedQuotationId(null);
    setPreviewQuotation(null);
  };

  const openQuotation = (id: string) => {
    setSelectedQuotationId(id);
    setView('quotation-detail');
  };

  const breadcrumb = (() => {
    switch (view) {
      case 'dashboard': return 'ภาพรวมระบบ';
      case 'voice-ai': return 'ใบเสนอราคา / สั่งงานด้วยเสียง AI';
      case 'quotations': return 'ใบเสนอราคา / รายการทั้งหมด';
      case 'quotation-new': return 'ใบเสนอราคา / สร้างฉบับใหม่';
      case 'quotation-edit': return 'ใบเสนอราคา / แก้ไขเอกสาร';
      case 'quotation-detail': return 'ใบเสนอราคา / รายละเอียดและตรวจสอบ';
      case 'customers': return 'ฐานข้อมูลลูกค้า';
      case 'products': return 'คลังสินค้าและบริการ';
      case 'audit': return 'ประวัติการทำรายการ (Audit Trail)';
      case 'settings': return 'ตั้งค่าระบบและผู้ใช้งาน';
    }
  })();

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-sm text-slate-500">กำลังเตรียมระบบ...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <AuthScreen
        statusError={statusError}
        needsSetup={needsSetup}
        companyNameTh={companyInfo.th}
        companyNameEn={companyInfo.en}
        onAuthenticated={(authedUser) => {
          setUser(authedUser);
          setNeedsSetup(false);
          setView('dashboard');
        }}
      />
    );
  }

  return (
    <Layout
      user={user}
      activeView={view}
      breadcrumb={breadcrumb}
      onNavigate={(next) => {
        if (next === 'quotations') setListStatusFilter('ALL');
        setView(next);
      }}
      onCreateQuotation={() => {
        setSelectedQuotationId(null);
        setView('quotation-new');
      }}
      onLogout={handleLogout}
    >
      {view === 'dashboard' && (
        <DashboardView
          onOpenQuotation={openQuotation}
          onNavigateList={(status) => {
            setListStatusFilter(status ?? 'ALL');
            setView('quotations');
          }}
          onCreateNew={() => {
            setSelectedQuotationId(null);
            setView('quotation-new');
          }}
          onNavigateSettings={() => setView('settings')}
        />
      )}

      {view === 'voice-ai' && (
        <VoiceQuotationView
          onOpenQuotation={openQuotation}
          onNotify={notify}
        />
      )}

      {view === 'quotations' && (
        <QuotationListView
          initialStatus={listStatusFilter}
          onOpenQuotation={openQuotation}
          onCreateNew={() => {
            setSelectedQuotationId(null);
            setView('quotation-new');
          }}
        />
      )}

      {view === 'quotation-new' && (
        <QuotationEditorView
          quotationId={null}
          onCancel={() => setView('quotations')}
          onSaved={(saved) => {
            notify(`สร้างใบเสนอราคา ${saved.number} เรียบร้อยแล้ว`, 'success');
            openQuotation(saved.id);
          }}
        />
      )}

      {view === 'quotation-edit' && selectedQuotationId && (
        <QuotationEditorView
          quotationId={selectedQuotationId}
          onCancel={() => setView('quotation-detail')}
          onSaved={(saved) => {
            notify(`บันทึกการแก้ไข ${saved.number} แล้ว`, 'success');
            openQuotation(saved.id);
          }}
        />
      )}

      {view === 'quotation-detail' && selectedQuotationId && (
        <QuotationDetailView
          quotationId={selectedQuotationId}
          user={user}
          onBack={() => setView('quotations')}
          onEdit={(id) => {
            setSelectedQuotationId(id);
            setView('quotation-edit');
          }}
          onOpenNewRevision={(newId) => openQuotation(newId)}
          onOpenDocumentPreview={(qt) => setPreviewQuotation(qt)}
          onNotify={notify}
        />
      )}

      {view === 'customers' && <CustomersView user={user} onNotify={notify} />}
      {view === 'products' && <ProductsView user={user} onNotify={notify} />}
      {view === 'audit' && <AuditLogView />}
      {view === 'settings' && <SettingsView user={user} onNotify={notify} />}

      {previewQuotation && (
        <DocumentPreviewModal
          quotation={previewQuotation}
          onClose={() => setPreviewQuotation(null)}
        />
      )}

      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 px-4 py-3 text-sm font-medium rounded-lg shadow-lg border no-print ${
            toast.tone === 'error'
              ? 'bg-red-50 text-red-800 border-red-200'
              : 'bg-slate-900 text-white border-slate-800'
          }`}
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-2 opacity-70 hover:opacity-100 cursor-pointer"
            aria-label="ปิดการแจ้งเตือน"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </Layout>
  );
}
