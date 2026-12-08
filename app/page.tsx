import { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { TrustStrip } from '@/components/trust-strip';
import { Pricing } from '@/components/pricing';
import { PhotoReports } from '@/components/photo-reports';
import { LookAfter } from '@/components/look-after';
import { HowItStarts } from '@/components/how-it-starts';
import { Areas } from '@/components/areas';
import { QuickBook } from '@/components/quick-book';
import { siteConfig } from '@/content/site-config';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={siteConfig.hero.eyebrow}
        headline={siteConfig.hero.headline}
        supportLine={siteConfig.hero.supportLine}
        subcopy={siteConfig.hero.subcopy}
        primaryCta={siteConfig.hero.primaryCta}
        secondaryCta={siteConfig.hero.secondaryCta}
      />
      <TrustStrip />
      <Pricing />
      <PhotoReports />
      <LookAfter />
      <HowItStarts />
      <Areas />
      <QuickBook />
    </>
  );
}
