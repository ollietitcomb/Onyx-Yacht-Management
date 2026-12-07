export type SiteImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

export const siteConfig = {
  name: 'Onyx Yacht Management',
  title: 'Onyx Yacht Management | Yacht management, made personal',
  description:
    'Yacht management for UK coastal vessels. Clear costs, one contact, and the boat kept ready to use. Solent and South Coast specialists.',
  ogDescription:
    'Day boats to 90ft, looked after from Solent and Sussex. One contact, clear costs, the vessel ready when you are.',
  themeColor: '#111111',
  backgroundColor: '#ffffff',
  images: {
    hero: {
      src: '/images/hero-yacht.webp',
      alt: 'Motor yacht on a marina berth in late sun',
    } satisfies SiteImage,
    founder: {
      src: '/images/founder.jpg',
      alt: 'TODO: photograph of Ollie Titcomb',
    } satisfies SiteImage,
    services: {
      technical: {
        src: '/images/service-technical.webp',
        alt: 'Twin outboards on a coastal motor yacht during a yard visit',
        objectPosition: 'center 28%',
      },
      operational: {
        src: '/images/service-operational.webp',
        alt: 'Battery bank photographed during a vessel check',
        objectPosition: 'center 48%',
      },
      crew: {
        src: '/images/service-crew.webp',
        alt: 'Motor yacht alongside a marina pontoon, ready to go',
        objectPosition: 'center 48%',
      },
      logistics: {
        src: '/images/service-logistics.webp',
        alt: 'Motor yacht in a travel hoist above a South Coast marina',
        objectPosition: 'center 32%',
      },
      charter: {
        src: '/images/service-charter.webp',
        alt: 'Dark-hulled motor yacht alongside in a marina',
        objectPosition: 'center 45%',
      },
      advisory: {
        src: '/images/service-advisory.webp',
        alt: 'Motor yacht on her berth between marina pontoons',
        objectPosition: 'center 42%',
      },
    } satisfies Record<string, SiteImage>,
    reports: {
      galley: {
        src: '/images/report-galley.webp',
        alt: 'Galley sink and hob photographed on a vessel check',
        objectPosition: 'center',
      },
      electrics: {
        src: '/images/report-electrics.webp',
        alt: '12V batteries photographed during a vessel check',
        objectPosition: 'center 48%',
      },
      sample: {
        src: '/images/report-sample.webp',
        alt: 'Fluid sample taken during a vessel check on the pontoon',
        objectPosition: 'center 40%',
      },
    } satisfies Record<string, SiteImage>,
    bands: {
      hoist: {
        src: '/images/band-hoist.webp',
        alt: 'Pontoon leading to a yacht in a travel hoist',
        objectPosition: 'center 40%',
      },
      pontoon: {
        src: '/images/band-pontoon.webp',
        alt: 'Day boat alongside a wooden marina pontoon',
        objectPosition: 'center 45%',
      },
    } satisfies Record<string, SiteImage>,
  },
};
