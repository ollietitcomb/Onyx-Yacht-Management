import { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/hero';
import { ServiceCard } from '@/components/service-card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/site-config';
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

      {/* CTA */}
      <section className="section-padding bg-white">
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
