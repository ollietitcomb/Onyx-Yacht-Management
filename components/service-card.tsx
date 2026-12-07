import Link from 'next/link';
import Image from 'next/image';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { SiteImage } from '@/content/site-config';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  href: string;
  image?: SiteImage;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  bullets,
  href,
  image,
}: ServiceCardProps) {
  return (
    <Card className="group h-full overflow-hidden">
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-fog">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
            style={{ objectPosition: image.objectPosition ?? 'center' }}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
        </div>
      )}
      <CardHeader>
        <Icon className="mb-4 h-6 w-6 text-ink" strokeWidth={1.5} />
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="card-body">{description}</p>
        <ul className="space-y-2">
          {bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-2 card-body">
              <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ink"></span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-sm text-[12px] font-medium uppercase tracking-[0.1em] text-ink transition-all focus-ring group-hover:gap-3"
        >
          Learn more
          <ArrowRight className="h-4 w-4" />
        </Link>
      </CardContent>
    </Card>
  );
}
