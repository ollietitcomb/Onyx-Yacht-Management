'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/content/site-config';

interface HeroProps {
  eyebrow?: string;
  headline: string;
  supportLine?: string;
  subcopy: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  backgroundImage?: string;
  imageAlt?: string;
  objectPosition?: string;
}

export function Hero({
  eyebrow = siteConfig.hero.eyebrow,
  headline,
  supportLine,
  subcopy,
  primaryCta,
  secondaryCta,
  backgroundImage = siteConfig.images.hero.src,
  imageAlt = siteConfig.images.hero.alt,
  objectPosition = siteConfig.images.hero.objectPosition,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={imageAlt}
          fill
          className="hero-bg-image object-cover"
          priority
          quality={90}
          sizes="100vw"
        />
        <style>{`
          .hero-bg-image {
            object-position: ${objectPosition ?? 'center'};
          }
        `}</style>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.22)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-white/70">
            {eyebrow}
          </p>
          <h1 className="text-[38px] font-light leading-[1.12] tracking-[-0.02em] text-white md:text-[52px] lg:text-[58px]">
            {headline}
          </h1>
          {supportLine ? (
            <p className="mt-4 max-w-lg text-[17px] font-light leading-relaxed text-white md:text-[19px]">
              {supportLine}
            </p>
          ) : null}
          <p className="mt-6 max-w-md text-[16px] font-light leading-relaxed text-white/80 md:text-[17px]">
            {subcopy}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex min-h-[44px] items-center justify-center border border-white bg-white px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-colors duration-150 hover:bg-transparent hover:text-white"
                >
                  {primaryCta.text}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex min-h-[44px] items-center justify-center border border-white/80 bg-transparent px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-colors duration-150 hover:bg-white hover:text-ink"
                >
                  {secondaryCta.text}
                </Link>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
