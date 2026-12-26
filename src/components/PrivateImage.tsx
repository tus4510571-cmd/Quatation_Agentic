import { useEffect, useState } from 'react';
import { Package, Server, Network, Zap, Wifi, Wrench } from 'lucide-react';
import { apiFetchPrivateImageBlobUrl } from '../lib/api.ts';

interface PrivateImageProps {
  imageId: string | null | undefined;
  alt: string;
  iconKey?: string;
  className?: string;
  iconClassName?: string;
}

const ICONS = {
  server: Server,
  network: Network,
  power: Zap,
  wifi: Wifi,
  service: Wrench,
  package: Package,
};

export function PrivateImage({
  imageId,
  alt,
  iconKey = 'package',
  className = 'w-12 h-12 rounded-md object-cover bg-slate-100 border border-slate-200',
  iconClassName = 'w-5 h-5 text-slate-400',
}: PrivateImageProps) {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let currentUrl: string | null = null;
    setBlobUrl(null);
    setFailed(false);

    if (!imageId) return;

    apiFetchPrivateImageBlobUrl(imageId)
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        currentUrl = url;
        setBlobUrl(url);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
      if (currentUrl) URL.revokeObjectURL(currentUrl);
    };
  }, [imageId]);

  if (blobUrl && !failed) {
    return (
      <img
        src={blobUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    );
  }

  const Icon = ICONS[iconKey as keyof typeof ICONS] ?? Package;
  return (
    <div
      className={`${className} flex items-center justify-center bg-slate-100 text-slate-400 shrink-0`}
      title={alt}
    >
      <Icon className={iconClassName} />
    </div>
  );
}

/** Brand mark SVG for Northtech Solutions / AutoQuote TH (zero broken external image dependencies) */
export function CompanyLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Company Logo"
    >
      <rect width="40" height="40" rx="8" fill="#1e3a5f" />
      <path d="M11 28V12h4.2l8.4 10.7V12H27v16h-4.1l-8.5-10.8V28H11Z" fill="#ffffff" />
      <path d="M27 12h2v16h-2V12Z" fill="#93c5fd" />
    </svg>
  );
}
