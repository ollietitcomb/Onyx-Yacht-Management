import Link from 'next/link';
import { Check, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/site-config';

export function Pricing() {
  const { pricing } = siteConfig;

  return (
    <section id="pricing" className="section-padding scroll-mt-24 bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {pricing.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {pricing.heading}
          </h2>
          <p className="mt-3 text-sm font-normal text-[#444]">{pricing.vat}</p>
          <p className="mt-3 text-lg font-normal text-[#444]">{pricing.subcopy}</p>
        </div>

        <div className="card-grid mt-12">
          {pricing.cards.map((card) => {
            const featured = 'featured' in card && card.featured;

            return (
              <Card
                key={card.id}
                className={`flex h-full flex-col rounded-none ${
                  featured ? 'border-[1.5px] border-ink' : ''
                }`}
              >
                <CardHeader className="flex-shrink-0">
                  {featured && 'featuredLabel' in card && card.featuredLabel ? (
                    <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink">
                      {card.featuredLabel}
                    </p>
                  ) : (
                    <p
                      className="mb-3 min-h-[1.25rem] text-[11px]"
                      aria-hidden="true"
                    />
                  )}
                  <CardTitle className="text-2xl">{card.name}</CardTitle>
                  <p className="mt-2 card-body">{card.tagline}</p>
                  <p className="mt-4 font-sans text-4xl font-light tracking-[-0.02em] text-ink">
                    {card.price}
                  </p>
                  <p className="mt-1 text-sm font-normal text-[#444]">
                    {card.priceNote}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <ul className="flex-1 space-y-3">
                    {card.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" />
                        <span className="card-body">{item}</span>
                      </li>
                    ))}
                    {'addOns' in card && card.addOns
                      ? card.addOns.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <Plus className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" />
                            <span className="card-body">{item}</span>
                          </li>
                        ))
                      : null}
                  </ul>
                  <Button
                    asChild
                    variant={card.cta.variant === 'solid' ? 'default' : 'outline'}
                    className="mt-8 w-full rounded-none"
                  >
                    <Link href={card.cta.href}>{card.cta.text}</Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 grid gap-3 text-sm font-normal text-[#444] sm:grid-cols-2">
          <p>{pricing.arranged}</p>
          <p className="sm:text-right">{pricing.london}</p>
        </div>
      </div>
    </section>
  );
}
