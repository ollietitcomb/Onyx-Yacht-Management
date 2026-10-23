import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Users2, MessageSquare, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Onyx Yacht Management is the owner-facing arm of the Onyx family. One contact, honest advice, no surprises.',
};

const pillars = [
  {
    icon: Users2,
    title: 'One person, throughout',
    description:
      'From the first conversation onwards, you deal with one person who knows you, the vessel and the plan. We stay involved and take responsibility for the details.',
  },
  {
    icon: MessageSquare,
    title: 'Advice before the work',
    description:
      "Our job is not to sell you a package. It is to understand how you use the boat and recommend what actually helps. We'll always tell you what we genuinely think.",
  },
  {
    icon: Shield,
    title: 'No surprises',
    description:
      'Clear scope and cost before anything starts. Fixed retainers, open communication, and honest reporting. Always.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-padding bg-onyx grain-overlay">
        <div className="container-custom relative z-10">
        <h1 className="font-sans text-5xl font-bold text-white sm:text-6xl">
          Built for UK coastal owners.
          <br />No superyacht overheads.
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-neutral-200">
          Onyx Yacht Management looks after the vessels owners actually use.
          One contact, considered care, and the boat kept ready when you want it.
        </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-sans text-4xl font-bold text-ink">
                Sister brand. Distinct purpose.
              </h2>
              <div className="mt-6 space-y-4 text-slate">
                <p>
                  We share Collection&apos;s restraint and Yacht Solutions&apos; standards:
                  short statements, a clear process, and a personal response. Management
                  is for owners. Collection curates charter. Solutions sources and
                  coordinates for the people who run vessels day to day.
                </p>
                <p>
                  The UK market was underserved. Larger firms wanted bigger yachts.
                  Smaller owners were left with fragmented yard work, forgotten
                  maintenance, and surprise bills. Most do not need a full-time captain.
                  They need considered oversight that fits how they use the boat.
                </p>
                <p>
                  Our clients are weekend cruisers, family boaters, and occasional
                  charterers. Axopars, Sunseekers, Princess yachts, Fairlines: vessels
                  that spend most of the year on a mooring or in a marina, not at sea
                  with permanent crew. We stay small on purpose.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-sans text-4xl font-bold text-ink">
                How we work
              </h2>
              <div className="mt-6 space-y-6">
                {pillars.map((pillar) => (
                  <div key={pillar.title} className="flex gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gold/10">
                      <pillar.icon className="h-6 w-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-ink">{pillar.title}</h3>
                      <p className="mt-1 text-sm text-slate">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom">
          <Card className="border-gold/20">
            <CardContent className="p-8 text-center lg:p-12">
              <MapPin className="mx-auto h-12 w-12 text-gold" />
              <h2 className="mt-6 font-sans text-3xl font-bold text-ink">
                Coverage
              </h2>
              <p className="mt-4 text-lg text-slate">
                Based in the <span className="font-semibold text-gold">Solent</span> with
                extensive South Coast coverage: Hamble, Ocean Village, Lymington, Poole, Brighton.
              </p>
              <p className="mt-2 text-sm text-slate">
                We also support seasonal Med cruising for clients who take their vessels across the Channel.
              </p>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="gold">
              <Link href="/contact">Tell us about your vessel</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
