import { Metadata } from 'next';
import { Pricing } from '@/components/pricing';
import { QuickBook } from '@/components/quick-book';
import { siteConfig } from '@/content/site-config';

export const metadata: Metadata = {
  title: 'Pricing',
  description: siteConfig.description,
};

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <QuickBook />
    </>
  );
}
