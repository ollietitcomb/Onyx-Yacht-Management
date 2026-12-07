import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/content/site-config';

export function LookAfter() {
  const { lookAfter } = siteConfig;

  return (
    <section className="section-padding bg-fog">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {lookAfter.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {lookAfter.heading}
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {lookAfter.cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group flex h-full flex-col overflow-hidden rounded-none bg-white ${
                siteConfig.cardBorder ? 'border border-[#e5e5e5]' : ''
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-fog">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  loading="eager"
                  className="object-cover"
                  style={{
                    objectPosition: card.image.objectPosition ?? 'center',
                  }}
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 py-5">
                <h3 className="font-sans text-[17px] font-medium tracking-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-[16px] font-normal leading-relaxed text-[#444]">
                  {card.line}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
