import Image from 'next/image';
import { siteConfig } from '@/content/site-config';

export function Founder() {
  const { founder, images } = siteConfig;

  if (!founder.showFounder) return null;

  return (
    <section className="section-padding bg-fog">
      <div className="container-custom">
        <div
          className={`grid items-center gap-12 ${
            founder.hasPhoto ? 'lg:grid-cols-2 lg:gap-16' : ''
          }`}
        >
          {founder.hasPhoto ? (
            <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200 sm:max-w-md">
              <Image
                src={images.founder.src}
                alt={images.founder.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          ) : null}

          <div className={founder.hasPhoto ? '' : 'max-w-2xl'}>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              The person you deal with
            </p>
            <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
              {founder.name}
            </h2>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-slate">
              {founder.credentials}
            </p>
            <div className="mt-6 space-y-4 text-lg font-light leading-relaxed text-slate">
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
