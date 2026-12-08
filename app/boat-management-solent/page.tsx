import { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/hero';
import { PageCta } from '@/components/page-cta';
import { PricingSummary } from '@/components/pricing-summary';
import { solentPage } from '@/content/seo-pages';
import { generateFaqJsonLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: solentPage.title,
  description: solentPage.description,
  path: solentPage.path,
});

export default function BoatManagementSolentPage() {
  const faqJsonLd = generateFaqJsonLd(solentPage.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero
        eyebrow={solentPage.eyebrow}
        headline={solentPage.h1}
        subcopy={solentPage.intro[0]}
        primaryCta={solentPage.cta}
        backgroundImage={solentPage.image.src}
        imageAlt={solentPage.image.alt}
        objectPosition={solentPage.image.objectPosition}
      />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            {solentPage.includesHeading}
          </h2>
          <ul className="mt-8 space-y-6">
            {solentPage.includes.map((item) => (
              <li key={item.title}>
                <h3 className="font-sans text-[17px] font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[16px] font-normal leading-relaxed text-[#444]">
                  {item.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom max-w-3xl">
          <PricingSummary heading={solentPage.pricingHeading} />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            {solentPage.marinasHeading}
          </h2>
          <ul className="mt-8 space-y-6">
            {solentPage.marinas.map((marina) => (
              <li key={marina.href}>
                <h3 className="font-sans text-[17px] font-medium text-ink">
                  {marina.title}
                </h3>
                <p className="mt-2 text-[16px] font-normal leading-relaxed text-[#444]">
                  {marina.line} →{' '}
                  <Link
                    href={marina.href}
                    className="underline-offset-4 hover:text-ink hover:underline"
                  >
                    {marina.linkLabel}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            {solentPage.whyHeading}
          </h2>
          <ul className="mt-8 space-y-6">
            {solentPage.why.map((item) => (
              <li key={item.title}>
                <h3 className="font-sans text-[17px] font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[16px] font-normal leading-relaxed text-[#444]">
                  {item.line}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            {solentPage.faqHeading}
          </h2>
          <dl className="mt-8 space-y-8">
            {solentPage.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-sans text-[17px] font-medium text-ink">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-[16px] font-normal leading-relaxed text-[#444]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <PageCta
              href={solentPage.cta.href}
              text={solentPage.cta.text}
            />
          </div>
        </div>
      </section>
    </>
  );
}
