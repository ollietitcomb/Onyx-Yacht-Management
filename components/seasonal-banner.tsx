import Link from 'next/link';
import { siteConfig } from '@/content/site-config';

export function SeasonalBanner() {
  if (!siteConfig.banner.show) {
    return null;
  }

  return (
    <div className="bg-ink text-white">
      <Link
        href={siteConfig.banner.href}
        className="block px-4 py-2.5 text-center text-[13px] font-normal leading-snug tracking-wide"
      >
        {siteConfig.banner.text}
      </Link>
    </div>
  );
}
