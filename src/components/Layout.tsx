import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  History,
  Settings,
  LogOut,
  Plus,
  Menu,
  X,
  Mic,
} from 'lucide-react';
import type { AppView, SafeUser } from '../types/index.ts';
import { ROLE_LABELS } from '../lib/format.ts';
import { CompanyLogoMark } from './PrivateImage.tsx';

interface LayoutProps {
  user: SafeUser;
  activeView: AppView;
  breadcrumb: string;
  onNavigate: (view: AppView) => void;
  onCreateQuotation: () => void;
  onLogout: () => void;
  children: ReactNode;
}

const NAV_ITEMS: Array<{ id: AppView; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: 'ภาพรวมระบบ', icon: LayoutDashboard },
  { id: 'voice-ai', label: 'สั่งงานด้วยเสียง AI', icon: Mic },
  { id: 'quotations', label: 'ใบเสนอราคา', icon: FileText },
  { id: 'customers', label: 'ลูกค้า', icon: Users },
  { id: 'products', label: 'สินค้าและบริการ', icon: Package },
  { id: 'audit', label: 'ประวัติการทำรายการ', icon: History },
  { id: 'settings', label: 'ตั้งค่าและผู้ใช้งาน', icon: Settings },
];

export function Layout({
  user,
  activeView,
  breadcrumb,
  onNavigate,
  onCreateQuotation,
  onLogout,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (id: AppView) => {
    if (id === 'quotations') {
      return (
        activeView === 'quotations' ||
        activeView === 'quotation-new' ||
        activeView === 'quotation-edit' ||
        activeView === 'quotation-detail'
      );
    }
    return activeView === id;
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="px-5 h-16 flex items-center justify-between border-b border-slate-200 shrink-0">
        <button
          onClick={() => {
            onNavigate('dashboard');
            setMobileOpen(false);
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <CompanyLogoMark className="w-8 h-8 shrink-0" />
          <span className="text-base font-semibold tracking-tight text-slate-900 whitespace-nowrap">
            AutoQuote TH
          </span>
        </button>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800"
          aria-label="ปิดเมนู"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#f3f6fa] text-[#1e3a5f]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#1e3a5f]' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{ROLE_LABELS[user.role]}</p>
          </div>
          <button
            onClick={onLogout}
            title="ออกจากระบบ"
            aria-label="ออกจากระบบ"
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 fixed inset-y-0 left-0 z-20 no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[264px] max-w-[82vw] h-full z-50">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[248px] flex flex-col min-w-0">
        <header className="sticky top-0 z-10 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg"
              aria-label="เปิดเมนู"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="text-sm font-medium text-slate-800 truncate">{breadcrumb}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onCreateQuotation}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-white bg-[#1e3a5f] hover:bg-[#152b47] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>สร้างใบเสนอราคา</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
