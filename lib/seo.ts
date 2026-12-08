import { Metadata } from 'next';
import { siteConfig } from '@/content/site-config';

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://onyxyachtmanagement.com';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: siteUrl,
    siteName: siteConfig.name,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const noIndexRobots: Metadata['robots'] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};

export function absoluteUrl(path = '/') {
  if (!path || path === '/') {
    return siteUrl;
  }
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  absolute = true,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
    },
    twitter: {
      title,
      description,
    },
  };
}

function offerJsonLd(offer: (typeof siteConfig.offers)[number]) {
  return {
    '@type': 'Offer' as const,
    name: offer.name,
    price: offer.price,
    priceCurrency: 'GBP',
    ...('unitText' in offer && offer.unitText
      ? {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: offer.price,
            priceCurrency: 'GBP',
            unitText: offer.unitText,
          },
        }
      : {}),
  };
}

export function generateJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.name,
    url: siteUrl,
    telephone: siteConfig.contact.phoneTel,
    email: siteConfig.contact.email,
    description:
      'Boat and yacht management for motorboats and motor yachts across the Solent, South Coast and London.',
    priceRange: '££',
    parentOrganization: {
      '@type': 'Organization',
      name: 'Onyx Formula Ltd',
    },
    areaServed: [
      { '@type': 'Place', name: 'The Solent' },
      { '@type': 'Place', name: 'River Hamble' },
      { '@type': 'City', name: 'Southampton' },
      { '@type': 'City', name: 'Lymington' },
      { '@type': 'City', name: 'Gosport' },
      { '@type': 'City', name: 'Chichester' },
      { '@type': 'City', name: 'Brighton' },
      { '@type': 'City', name: 'Shoreham-by-Sea' },
      { '@type': 'City', name: 'Eastbourne' },
      { '@type': 'City', name: 'London' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Boat management services',
      itemListElement: siteConfig.offers.map(offerJsonLd),
    },
    makesOffer: siteConfig.offers.map(offerJsonLd),
  };
}

export function generateFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateArticleJsonLd(article: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image || `${siteUrl}/og-image.png`,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': article.url,
    },
  };
}
