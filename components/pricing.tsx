import Link from 'next/link';
import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/site-config';

type LinkedFeature = {
  prefix: string;
  linkText: string;
  suffix: string;
};

function isLinkedFeature(feature: string | LinkedFeature): feature is LinkedFeature {
  return typeof feature !== 'string';
}

export function Pricing() {
  const pricedChecks = siteConfig.payg.items.filter((item) => item.price);
  const quoteChecks = siteConfig.payg.items.filter((item) => !item.price);
  const retainers = siteConfig.retainers;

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
            {retainers.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {retainers.heading}
          </h2>
          <p className="mt-4 text-lg font-normal text-[#444]">
            {retainers.subcopy}
          </p>
        </div>

        <div className="card-grid mt-12">
          {retainers.tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`flex h-full flex-col ${
                'highlighted' in tier && tier.highlighted ? 'border-ink' : ''
              }`}
            >
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <p className="mt-2 card-body">{tier.size}</p>
                <div className="mt-4">
                  <span className="font-sans text-4xl font-light tracking-[-0.02em] text-ink">
                    {tier.price}
                  </span>
                  <span className="text-[#444]">{tier.period}</span>
                </div>
                <p className="mt-3 card-body">{tier.intro}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col space-y-6">
                <ul className="flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={
                        isLinkedFeature(feature)
                          ? feature.linkText
                          : feature
                      }
                      className="flex items-start gap-3"
                    >
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-ink" />
                      <span className="card-body">
                        {isLinkedFeature(feature) ? (
                          <>
                            {feature.prefix}
                            <a
                              href={siteConfig.collectionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="whitespace-nowrap underline underline-offset-2"
                            >
                              {feature.linkText}
                            </a>
                            {feature.suffix}
                          </>
                        ) : (
                          feature
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  variant={
                    'highlighted' in tier && tier.highlighted ? 'gold' : 'outline'
                  }
                  className="mt-auto w-full rounded-none"
                >
                  <Link href={retainers.cta.href}>{retainers.cta.text}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-[#444]">
          {retainers.footnote}{' '}
          <Link
            href={retainers.footnoteLink.href}
            className="underline underline-offset-2"
          >
            {retainers.footnoteLink.text}
          </Link>
        </p>
      </div>
    </section>
  );
}
