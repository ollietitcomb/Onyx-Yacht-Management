import Link from 'next/link';
import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/site-config';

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
      'Budget tracking and seasonal planning',
    ],
  },
];

export function Pricing() {
  const pricedChecks = siteConfig.payg.items.filter((item) => item.price);
  const quoteChecks = siteConfig.payg.items.filter((item) => !item.price);

  return (
    <section id="pricing" className="section-padding scroll-mt-24 bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Checks
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {siteConfig.payg.heading}
          </h2>
          <p className="mt-4 text-lg font-normal text-[#444]">
            {siteConfig.payg.subcopy}
          </p>
        </div>

        <div className="card-grid mt-12">
          {pricedChecks.map((item) => (
            <Card key={item.id} className="flex h-full flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-2xl">{item.name}</CardTitle>
                <p className="mt-4 font-sans text-4xl font-light tracking-[-0.02em] text-ink">
                  {item.price}
                </p>
                <p className="mt-3 card-body">{item.description}</p>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button asChild variant="outline" className="w-full rounded-none">
                  <Link href="#quick-book">Book a check</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {quoteChecks.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {quoteChecks.map((item) => (
              <Card key={item.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <CardHeader>
                  <CardTitle className="text-xl">{item.name}</CardTitle>
                  <p className="mt-2 card-body">{item.description}</p>
                </CardHeader>
                <CardContent className="sm:flex-shrink-0">
                  <Button asChild variant="outline" className="w-full rounded-none sm:w-auto">
                    <Link href="#quick-book">Ask us</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : null}

        <div className="mt-20 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Monthly
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            Transparent retainers
          </h2>
          <p className="mt-4 text-lg font-normal text-[#444]">
            Clear pricing. No surprises. Packages built around how you use the boat.
          </p>
        </div>

        <div className="card-grid mt-12">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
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
                  <span className="text-[#444]">{tier.period}</span>
                </div>
                <p className="mt-2 card-body">{tier.description}</p>
                {tier.benefit ? (
                  <p className="mt-3 card-body">{tier.benefit}</p>
                ) : null}
              </CardHeader>
              <CardContent className="flex flex-1 flex-col space-y-6">
                <ul className="flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" />
                      <span className="card-body">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={tier.highlighted ? 'gold' : 'outline'}
                  className="mt-auto w-full rounded-none"
                >
                  <Link href="/contact">Talk about management</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-[#444]">
          All prices are guide retainers for UK-based vessels. Final packages tailored to your vessel, usage pattern, and requirements.
        </p>
      </div>
    </section>
  );
}
