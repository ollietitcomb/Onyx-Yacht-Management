import type { MetadataRoute } from 'next';
import { locationPages } from '@/content/seo-pages';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const paths = [
    '/',
    '/about',
    '/services',
    '/pricing',
    '/contact',
    '/boat-management-solent',
    '/areas',
    ...locationPages.map((page) => `/areas/${page.slug}`),
    '/services/technical-management',
    '/services/operational-management',
    '/services/crew-management',
    '/services/concierge',
    '/services/charter-management',
    '/legal/privacy',
    '/legal/terms',
  ];

  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority:
      path === '/'
        ? 1
        : path === '/boat-management-solent'
          ? 0.9
          : path.startsWith('/areas')
            ? 0.8
            : 0.7,
  }));
}
