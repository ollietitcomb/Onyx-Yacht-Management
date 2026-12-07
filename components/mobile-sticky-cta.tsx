'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { siteConfig, whatsappHref } from '@/content/site-config';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function MobileStickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.paddingBottom = visible ? '4.5rem' : '';
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white p-3 md:hidden">
      <div className="flex items-center gap-2">
        <Link
          href={siteConfig.nav.headerCta.href}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-ink bg-ink px-4 text-[12px] font-medium uppercase tracking-[0.1em] text-white"
        >
          {siteConfig.nav.headerCta.text}
        </Link>
        <a
          href={whatsappHref("Hi, I'd like to book a £95 check.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-ink text-ink"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
