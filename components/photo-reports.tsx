import Image from 'next/image';
import { siteConfig } from '@/content/site-config';

export function PhotoReports() {
  const { photoReports } = siteConfig;

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
            {photoReports.label}
          </p>
          <h2 className="mt-3 font-sans text-[38px] font-light tracking-[-0.02em] text-ink sm:text-5xl">
            {photoReports.heading}
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {photoReports.photos.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[16/10] overflow-hidden bg-fog"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                className="object-cover"
                style={{ objectPosition: photo.objectPosition ?? 'center' }}
                sizes="(min-width: 640px) 33vw, 100vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
