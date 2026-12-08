import Image from 'next/image';
import Link from 'next/link';
import { type SeoLocation } from '@/content/seo-pages';
import { AreaNavLinks } from '@/components/area-nav-links';
import { PageCta } from '@/components/page-cta';
import { PricingSummary } from '@/components/pricing-summary';

function LinkedCopy({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <Link
        key={match.index}
        href={match[2]}
        className="underline-offset-4 hover:text-ink hover:underline"
      >
        {match[1]}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}

export function LocationPage({ location }: { location: SeoLocation }) {
  return (
    <>
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            Areas
          </p>
          <h1 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {location.h1}
          </h1>
          <div className="mt-6 space-y-4">
            {location.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[16px] font-normal leading-relaxed text-[#444]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden">
            <Image
              src={location.image.src}
              alt={location.image.alt}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 768px, 100vw"
            />
          </div>
          <div className="mt-8">
            <PageCta />
          </div>
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            {location.whatHeading}
          </h2>
          <div className="mt-6 space-y-4">
            {location.whatParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-[16px] font-normal leading-relaxed text-[#444]"
              >
                <LinkedCopy text={paragraph} />
              </p>
            ))}
          </div>
          <ul className="mt-10 space-y-6">
            {location.whatPoints.map((item) => (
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
          <PricingSummary />
        </div>
      </section>

      <section className="section-padding bg-fog">
        <div className="container-custom max-w-3xl">
          <h2 className="font-sans text-[28px] font-light tracking-[-0.02em] text-ink sm:text-[32px]">
            Other areas we cover
          </h2>
          <p className="mt-4 text-[16px] font-normal leading-relaxed text-[#444]">
            We also look after boats across the Solent and the South Coast.
          </p>
          <AreaNavLinks
            excludeHref={`/areas/${location.slug}`}
            className="mt-6 space-y-3"
          />
          <p className="mt-6 text-[16px] font-normal leading-relaxed text-[#444]">
            See all{' '}
            <Link
              href="/areas"
              className="underline-offset-4 hover:text-ink hover:underline"
            >
              areas we cover
            </Link>
            , or read about{' '}
            <Link
              href="/boat-management-solent"
              className="underline-offset-4 hover:text-ink hover:underline"
            >
              boat management in the Solent
            </Link>
            .
          </p>
          <div className="mt-10">
            <PageCta />
          </div>
        </div>
      </section>
    </>
  );
}
