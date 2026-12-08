import { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/hero';
import { ServiceCard } from '@/components/service-card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/site-config';
import { areaNav } from '@/content/seo-pages';
import {
  Wrench,
  FileText,
  Users,
  Sparkles,
  Ship,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Technical, operational, crew and logistics support for UK coastal vessels. One contact. No surprises.',
  alternates: { canonical: '/services' },
};

const services = [
  {
    icon: Wrench,
    title: 'Technical Management',
    description:
      'Planned maintenance, yard periods, and the work checked through to sign-off.',
    bullets: [
      'Planned maintenance scheduling & execution',
      'Refit & yard period management',
      'Safety audits & compliance checks',
      'Surveyor coordination',
    ],
    href: '/services/technical-management',
  },
  {
    icon: FileText,
    title: 'Operational Management',
    description:
      'Insurance, budgets and suppliers, kept on top of so you do not have to.',
    bullets: [
      'Insurance procurement & claims',
      'VAT & flag state compliance',
      'Budget forecasting & control',
      'Supplier contract negotiations',
    ],
    href: '/services/operational-management',
  },
  {
    icon: Users,
    title: 'Crew Management',
    description:
      'Light-touch crew support for owner-run vessels: scheduling and relief cover.',
    bullets: [
      'Crew recruitment & vetting',
      'Payroll & contract administration',
      'MLC & employment law compliance',
      'Training & certification tracking',
    ],
    href: '/services/crew-management',
  },
  {
    icon: Sparkles,
    title: 'Concierge',
    description:
      'Berthing, provisioning, and the details that make time aboard feel effortless.',
    bullets: [
      'Marina & berth bookings',
      'Provisioning & logistics',
      'Guest itinerary planning',
      'Local expertise & recommendations',
    ],
    href: '/services/concierge',
  },
  {
    icon: Ship,
    title: 'Charter Management',
    description:
      'Optional charter support when you want the vessel to earn. Honest advice first.',
    bullets: [
      'Charter marketing & listings',
      'Guest booking coordination',
      'Charter compliance & contracts',
      'Revenue optimization',
    ],
    href: '/services/charter-management',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        eyebrow={siteConfig.servicesPage.eyebrow}
        headline={siteConfig.servicesPage.headline}
        subcopy={siteConfig.servicesPage.subcopy}
        backgroundImage={siteConfig.images.pages.services.src}
        imageAlt={siteConfig.images.pages.services.alt}
        objectPosition={siteConfig.images.pages.services.objectPosition}
      />

      {/* Services Grid */}
      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="card-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Areas
          </p>
          <h2 className="mt-3 font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            Boat management in the Solent
          </h2>
          <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#444]">
            We look after motorboats and motor yachts across the Solent and
            South Coast. Start with a £95 check, or read about the marinas we
            cover.
          </p>
          <ul className="mt-6 space-y-2">
            <li>
              <Link
                href="/boat-management-solent"
                className="text-[16px] font-normal text-[#444] underline-offset-4 hover:text-ink hover:underline"
              >
                Boat management in the Solent
              </Link>
            </li>
            {areaNav
              .filter((link) => link.href !== '/boat-management-solent')
              .map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[16px] font-normal text-[#444] underline-offset-4 hover:text-ink hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-fog">
        <div className="container-custom text-center">
          <h2 className="font-sans text-4xl font-bold text-ink">
            Not sure what you need?
          </h2>
          <p className="mt-4 text-lg text-slate">
            Tell us about the vessel. We will recommend what actually helps.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" variant="gold">
              <Link href="/contact">Tell us about your vessel</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
