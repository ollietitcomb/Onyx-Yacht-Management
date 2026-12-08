import { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/hero';
import { siteConfig } from '@/content/site-config';

export const metadata: Metadata = {
  title: 'About',
  description: siteConfig.about.subcopy,
};

export default function AboutPage() {
  const { about, images } = siteConfig;

  return (
    <>
      <Hero
        eyebrow={about.eyebrow}
        headline={about.headline}
        subcopy={about.subcopy}
        backgroundImage={images.pages.about.src}
        imageAlt={images.pages.about.alt}
        objectPosition={images.pages.about.objectPosition}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
                {about.forOwners.heading}
              </h2>
              <div className="mt-6 space-y-4">
                {about.forOwners.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[16px] font-normal leading-relaxed text-[#444]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
                {about.howWeWork.heading}
              </h2>
              <ul className="mt-6 space-y-6">
                {about.howWeWork.items.map((item) => (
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
          </div>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl border border-[#e5e5e5] bg-white px-8 py-10 text-center sm:px-12 sm:py-12">
            <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
              {about.coverage.heading}
            </h2>
            <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#444]">
              {about.coverage.line}
            </p>
            <p className="mt-3 text-sm font-normal text-[#444]">
              {about.coverage.note}
            </p>
          </div>
          <div className="mt-10 text-center">
            <Link
              href={about.cta.href}
              className="inline-flex min-h-[44px] items-center justify-center border border-ink bg-ink px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-colors duration-150 hover:bg-transparent hover:text-ink"
            >
              {about.cta.text}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
