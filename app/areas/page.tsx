import { Metadata } from 'next';
import Link from 'next/link';
import { PageCta } from '@/components/page-cta';
import { areasIndexPage, locationPages } from '@/content/seo-pages';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: areasIndexPage.title,
  description: areasIndexPage.description,
  path: areasIndexPage.path,
});

export default function AreasIndexPage() {
  const locations = locationPages.map((location) => ({
    href: `/areas/${location.slug}`,
    title: location.h1,
    summary: location.intro[0],
  }));

  return (
    <>
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Coverage
          </p>
          <h1 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {areasIndexPage.h1}
          </h1>
          <p className="mt-6 text-[16px] font-normal leading-relaxed text-[#444]">
            {areasIndexPage.intro}
          </p>
          <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#444]">
            Start with{' '}
            <Link
              href="/boat-management-solent"
              className="underline-offset-4 hover:text-ink hover:underline"
            >
              boat management in the Solent
            </Link>
            , or pick the marina below.
          </p>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2">
            <article className="border border-[#e5e5e5] bg-white p-8">
              <h2 className="font-sans text-[22px] font-light tracking-[-0.02em] text-ink">
                Boat management in the Solent
              </h2>
              <p className="mt-3 text-[16px] font-normal leading-relaxed text-[#444]">
                Checks, engine runs, wash-downs and contractor coordination
                across the Solent, from the Hamble to Lymington and Gosport.
              </p>
              <Link
                href="/boat-management-solent"
                className="mt-5 inline-block text-[13px] font-medium uppercase tracking-[0.1em] text-ink underline-offset-4 hover:underline"
              >
                Read more
              </Link>
            </article>
            {locations.map((location) => (
              <article
                key={location.href}
                className="border border-[#e5e5e5] bg-white p-8"
              >
                <h2 className="font-sans text-[22px] font-light tracking-[-0.02em] text-ink">
                  {location.title}
                </h2>
                <p className="mt-3 text-[16px] font-normal leading-relaxed text-[#444]">
                  {location.summary}
                </p>
                <Link
                  href={location.href}
                  className="mt-5 inline-block text-[13px] font-medium uppercase tracking-[0.1em] text-ink underline-offset-4 hover:underline"
                >
                  Read more
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <PageCta
              href={areasIndexPage.cta.href}
              text={areasIndexPage.cta.text}
            />
          </div>
        </div>
      </section>
    </>
  );
}
