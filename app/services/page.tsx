import { Metadata } from 'next';
import Link from 'next/link';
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
    image: siteConfig.images.services.technical,
  },
  {
    icon: FileText,
    title: 'Operational Management',
    description:
      'Insurance, paperwork, budgets and suppliers, kept on top of so you do not have to.',
    bullets: [
      'Insurance procurement & claims',
      'VAT & flag state compliance',
      'Budget forecasting & control',
      'Supplier contract negotiations',
    ],
    href: '/services/operational-management',
    image: siteConfig.images.services.operational,
  },
  {
    icon: Users,
    title: 'Crew Management',
    description:
      'Light-touch crew support for owner-run vessels: scheduling, relief cover, and paperwork.',
    bullets: [
      'Crew recruitment & vetting',
      'Payroll & contract administration',
      'MLC & employment law compliance',
      'Training & certification tracking',
    ],
    href: '/services/crew-management',
    image: siteConfig.images.services.crew,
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
    image: siteConfig.images.services.logistics,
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
    image: siteConfig.images.services.charter,
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-padding bg-onyx grain-overlay">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-sans text-5xl font-bold text-white sm:text-6xl">
              Full-Scope Yacht Management
            </h1>
            <p className="mt-6 text-lg text-neutral-200">
              We look after the vessel day to day, and find the right people for
              anything it needs. You deal with one contact: us.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2">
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
