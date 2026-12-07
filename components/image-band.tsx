import Image from 'next/image';
import { siteConfig, type SiteImage } from '@/content/site-config';

export function ImageBand({ image }: { image: SiteImage }) {
  if (!siteConfig.images.showBands) return null;

  return (
    <section className="relative h-[42vw] min-h-[220px] max-h-[420px] w-full overflow-hidden bg-ink">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover"
        style={{ objectPosition: image.objectPosition ?? 'center' }}
        sizes="100vw"
      />
    </section>
  );
}
