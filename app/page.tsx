import Image from 'next/image';
import { Hero } from '@/components/hero';
import { ValueGrid } from '@/components/value-grid';
import { Process } from '@/components/process';
import { Stats } from '@/components/stats';
import { TestimonialSection } from '@/components/testimonial';
import { LogosMarquee } from '@/components/logos-marquee';
import { Pricing } from '@/components/pricing';
import { ImageBand } from '@/components/image-band';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ServiceCard } from '@/components/service-card';
import { siteConfig, type SiteImage } from '@/content/site-config';
import {
  Wrench,
  FileText,
  Users,
  Sparkles,
  Ship,
  MessageSquare,
} from 'lucide-react';

const { images } = siteConfig;

const services = [
  {
    icon: Wrench,
    title: 'Technical Management',
    description: 'Oversight and coordination to keep your vessel reliable and well maintained.',
    bullets: [
      'Planned maintenance scheduling & coordination',
      'Refit and yard period oversight',
      'Safety equipment checks & compliance support',
      'Surveyor and specialist liaison',
    ],
    href: '/services/technical-management',
    image: images.services.technical,
  },
  {
    icon: FileText,
    title: 'Operational Support',
    description: 'Clear, efficient coordination of the key operational elements that matter most.',
    bullets: [
      'Insurance liaison and claims support',
      'Budget planning & cost visibility',
      'Supplier coordination and oversight',
      'Maintenance documentation & reporting',
    ],
    href: '/services/operational-management',
    image: images.services.operational,
  },
  {
    icon: Users,
    title: 'Crew Coordination',
    description: 'Light-touch crew support focused on operations, not HR.',
    bullets: [
      'Crew scheduling and day-to-day coordination',
      'Relief crew sourcing (where required)',
      'Training and certification tracking',
      'Operational support for owner-run vessels',
    ],
    href: '/services/crew-management',
    image: images.services.crew,
  },
  {
    icon: Sparkles,
    title: 'Vessel Logistics',
    description: 'Practical support for berthing, movements, and general logistics.',
    bullets: [
      'Marina and berth coordination',
      'Fuel, services, and supplier access',
      'Pre-arrival and pre-departure preparation',
      'Local operational support',
    ],
    href: '/services/concierge',
    image: images.services.logistics,
  },
  {
    icon: Ship,
    title: 'Charter Support (Optional)',
    description: 'Charter-ready oversight without full charter management.',
    bullets: [
      'Charter compliance coordination',
      'Liaison with charter managers and agents',
      'Pre- and post-charter condition checks',
      'Maintenance and readiness support',
    ],
    href: '/services/charter-management',
    image: images.services.charter,
  },
  {
    icon: MessageSquare,
    title: 'Owner Support & Advisory',
    description: 'Clear guidance and decision support whenever you need it.',
    bullets: [
      'Independent advice on maintenance and upgrades',
      'Second-opinion reviews on quotes and proposed works',
      'Purchase, pre-survey, and handover support',
      'Ongoing owner guidance without obligation',
    ],
    href: '/contact',
    image: images.services.advisory,
  },
];

const reportShots: SiteImage[] = [
  images.reports.galley,
  images.reports.electrics,
  images.reports.sample,
];

export default function HomePage() {
  return (
    <>
      <Hero
        headline="Yacht management, made personal."
        subcopy="From day boats to yachts. Clear costs, one contact, and the vessel kept ready to use across the Solent, South Coast, and beyond."
        primaryCta={{ text: 'Enquire', href: '/contact' }}
        secondaryCta={{ text: 'Explore services', href: '/services' }}
      />

      <ValueGrid />

      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              Services
            </p>
            <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
              Full-scope yacht management
            </h2>
            <p className="mt-4 text-lg font-light text-slate">
              Practical care that keeps your vessel safe, maintained, and ready to use. One contact, no unnecessary admin.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Process />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              Photo reports
            </p>
            <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
              From a typical vessel check
            </h2>
            <p className="mt-4 text-lg font-light text-slate">
              You get the pictures the same day, so you can see what we saw.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {reportShots.map((shot) => (
              <div key={shot.src} className="relative aspect-[4/3] overflow-hidden bg-fog">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover"
                  style={{ objectPosition: shot.objectPosition ?? 'center' }}
                  sizes="(min-width: 640px) 33vw, 100vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImageBand image={images.bands.hoist} />

      <Stats />

      <TestimonialSection />

      <ImageBand image={images.bands.pontoon} />

      <LogosMarquee />

      <Pricing />

      {/* Final CTA */}
      <section className="section-padding bg-onyx grain-overlay">
        <div className="container-custom relative z-10 text-center">
          <h2 className="font-sans text-[38px] font-light tracking-[-0.02em] text-white sm:text-5xl">
            Tell us about your vessel.
          </h2>
          <p className="mt-4 text-lg font-light text-white/70">
            Every enquiry answered personally.
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-ink"
            >
              <Link href="/contact">Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
