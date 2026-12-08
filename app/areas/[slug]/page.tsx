import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LocationPage } from '@/components/location-page';
import { locationBySlug, locationPages } from '@/content/seo-pages';
import { pageMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return locationPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const location = locationBySlug(params.slug);
  if (!location) {
    return {};
  }

  return pageMetadata({
    title: location.title,
    description: location.description,
    path: `/areas/${location.slug}`,
  });
}

export default function AreaLocationPage({
  params,
}: {
  params: { slug: string };
}) {
  const location = locationBySlug(params.slug);
  if (!location) {
    notFound();
  }

  return <LocationPage location={location} />;
}
