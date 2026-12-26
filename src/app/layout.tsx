import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Sans_Thai, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const ibmPlexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-thai',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AutoQuote TH — ระบบสร้างใบเสนอราคาอัตโนมัติ',
  description:
    'แพลตฟอร์มสร้างและอนุมัติใบเสนอราคา B2B พร้อมการคำนวณภาษีแม่นยำ Immutable Snapshot, Private Image Proxy และบันทึก Audit Trail ครบวงจร',
  openGraph: {
    title: 'AutoQuote TH — ระบบสร้างใบเสนอราคาอัตโนมัติ',
    description:
      'แพลตฟอร์มสร้างและอนุมัติใบเสนอราคา B2B พร้อมการคำนวณภาษีแม่นยำ Immutable Snapshot, Private Image Proxy และบันทึก Audit Trail ครบวงจร',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="th"
      className={`${ibmPlexThai.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
