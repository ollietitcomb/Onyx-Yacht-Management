'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const tiers = [
  {
    name: 'Day Boats & Sports Cruisers',
    price: 'From £350',
    period: '/month',
    description: '8–12m vessels · Axopar · Saxdor · Finnmaster',
    benefit: 'Hands-on management for modern day boats, keeping your vessel safe, reliable, and ready to use throughout the season.',
    features: [
      'Seasonal maintenance planning & service coordination',
      'Antifouling, valeting & winterisation arrangements',
      'Safety equipment checks & compliance tracking',
      'Insurance and surveyor liaison',
      'Monthly physical vessel visits',
      'Quarterly condition reports with clear recommendations',
    ],
  },
  {
    name: 'Coastal Cruisers',
    price: 'From £950',
    period: '/month',
    description: '12–20m motor yachts · Fairline · Princess · Sunseeker',
    benefit: 'Comprehensive management for coastal motor yachts, covering technical oversight, compliance, and day-to-day coordination.',
    features: [
      'Everything in Day Boats & Sports Cruisers',
      'Full technical management',
      'MCA coding support',
      'Monthly vessel inspections',
      'Crew coordination (where applicable)',
      'Marina & berthing liaison',
    ],
    highlighted: true,
  },
  {
    name: 'Premium Yachts',
    price: 'From £2,200',
    period: '/month',
    description: '20m+ yachts · Sunseeker 80+ · Princess 75+ · Fairline Squadron',
    benefit: 'Dedicated, full-scope management for larger yachts requiring structured oversight and experienced coordination.',
    features: [
      'Everything in Coastal Cruisers',
      'Dedicated management contact',
      'Crew management & operational coordination',
      'Refit & yard period oversight',
      'Charter management (optional)',
      'Budget tracking & Med season coordination',
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Pricing
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            Transparent retainers
          </h2>
          <p className="mt-4 text-lg font-light text-slate">
            Clear pricing. No surprises. Packages built around how you use the boat.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`flex h-full flex-col ${
                  tier.highlighted ? 'border-ink' : ''
                }`}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <div className="mt-4">
                    <span className="font-sans text-4xl font-light tracking-[-0.02em] text-ink">
                      {tier.price}
                    </span>
                    <span className="text-slate">{tier.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate">{tier.description}</p>
                  {tier.benefit && (
                    <p className="mt-3 text-sm text-slate leading-relaxed">{tier.benefit}</p>
                  )}
                </CardHeader>
                <CardContent className="flex flex-1 flex-col space-y-6">
                  <ul className="flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" />
                        <span className="text-sm text-slate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={tier.highlighted ? 'gold' : 'outline'}
                    className="mt-auto w-full"
                  >
                    <Link href="/contact">Request Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate">
          All prices are guide retainers for UK-based vessels. Final packages tailored to your vessel, usage pattern, and requirements.
        </p>
      </div>
    </section>
  );
}
