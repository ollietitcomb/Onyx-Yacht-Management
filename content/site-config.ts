export type SiteImage = {
  src: string;
  alt: string;
  objectPosition?: string;
  objectPositionMobile?: string;
};

export type StatItem = {
  value: number | null;
  label: string;
  suffix: string;
};

export type TestimonialItem = {
  quote: string;
  name: string;
  vessel: string;
  location: string;
};

export const siteConfig = {
  name: 'Onyx Yacht Management',
  title: 'Onyx Yacht Management | Yacht management, made personal',
  description:
    'Yacht management for day boats to 90ft. Clear costs, one contact, and the boat kept ready to use. Solent and Sussex.',
  ogDescription:
    'Day boats to 90ft, looked after from Solent and Sussex. One contact, clear costs, the vessel ready when you are.',
  themeColor: '#111111',
  backgroundColor: '#ffffff',
  // true = 1px #e5e5e5 card outline; false = borderless columns
  cardBorder: true,
  nav: {
    showOwnerLogin: false,
    showCaseStudies: false,
    showBlog: false,
    items: [
      { name: 'Services', href: '/services' },
      { name: 'Pricing', href: '/#pricing' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    headerCta: { text: 'Book a £95 check', href: '/#quick-book' },
  },
  vesselRange: 'day boats to 90ft',
  coverage: {
    label: 'Solent & Sussex',
    founderBase: 'Hove',
    solent: [
      'Swanwick',
      'Hamble',
      'Port Hamble',
      'Mercury',
      'Gosport',
      'Lymington',
      'Southampton',
    ],
    sussex: [
      'Brighton Marina',
      'Shoreham',
      'Newhaven',
      'Eastbourne (Sovereign Harbour)',
      'Chichester',
      'Littlehampton',
    ],
  },
  travelLine:
    "Further afield? We'll travel. Deliveries, inspections and support anywhere in the UK, Europe or the Med, quoted per job.",
  contact: {
    email: 'info@onyxyachtmanagement.com',
    phoneDisplay: '07950 228858',
    phoneTel: '+447950228858',
    whatsapp: '447950228858',
  },
  quickBook: {
    heading: 'Book a £95 check',
    subcopy:
      'Vessel, post-storm or winter. We visit, send you photos the same day, and tell you what needs doing.',
    submitLabel: 'Book this check',
    whatsappLabel: 'WhatsApp us',
    checks: [
      { id: 'vessel', label: 'Vessel check' },
      { id: 'post-storm', label: 'Post-storm check' },
      { id: 'winter', label: 'Winter check' },
    ],
  },
  collectionUrl: 'https://www.onyxcollection.co',
  retainers: {
    label: 'Pricing',
    heading: 'Monthly management',
    subcopy: 'A fixed monthly fee, agreed up front. One contact for everything.',
    footnote:
      "Guide prices for UK-based boats. We'll confirm a fixed fee once we've seen the boat and how you use it. Just need a one-off check?",
    footnoteLink: { text: 'Checks start at £95.', href: '#quick-book' },
    cta: { text: 'Talk about management', href: '/contact' },
    tiers: [
      {
        name: 'Day boats & sports cruisers',
        size: 'Up to 40ft',
        price: 'From £350',
        period: '/month',
        intro:
          "We keep your boat ready to use all season, and sort the jobs you don't have time for.",
        features: [
          'A visit every month, with photos',
          'Servicing, antifouling, valeting and winter lay-up booked and managed',
          'Safety kit checked and kept in date',
          'We deal with insurers and surveyors',
          'A condition report every quarter, with what needs doing and what can wait',
        ],
      },
      {
        name: 'Coastal cruisers',
        size: '40–65ft',
        price: 'From £950',
        period: '/month',
        intro:
          'For motor yachts with more systems, more paperwork and more to go wrong.',
        features: [
          'Everything in Day boats, plus:',
          'We manage all technical work and contractors',
          'MCA coding support',
          'Berth and marina admin handled',
          'Crew arranged when you need them',
        ],
        highlighted: true,
      },
      {
        name: 'Large yachts',
        size: '65–90ft',
        price: 'From £2,200',
        period: '/month',
        intro:
          'For bigger yachts with crew, refits and a proper annual budget.',
        features: [
          'Everything in Coastal cruisers, plus:',
          'Crew management',
          'Refit and yard periods overseen on your behalf',
          'Annual budget and spend tracking',
          {
            prefix: 'Charter set-up through ',
            linkText: 'Onyx Collection',
            suffix: ', if you want the boat to earn',
          },
        ],
      },
    ],
  },
  payg: {
    heading: 'Pay-as-you-go checks',
    subcopy: 'From £95. No monthly retainer. We visit, send photos the same day, and tell you what needs doing.',
    items: [
      {
        id: 'vessel',
        name: 'Vessel check',
        price: 'From £95',
        description: 'A visit, photos the same day, and a note of what needs doing.',
      },
      {
        id: 'post-storm',
        name: 'Post-storm check',
        price: 'From £95',
        description: 'After a blow: lines, covers, fenders, and anything obvious.',
      },
      {
        id: 'winter',
        name: 'Winter check',
        price: 'From £95',
        description: 'How she is lying through the winter, with photos to you the same day.',
      },
      {
        id: 'pre-season',
        name: 'Pre-season check',
        price: null,
        description: 'Before you launch. Price on the boat, not a guess.',
      },
      {
        id: 'pre-sale',
        name: 'Pre-sale check',
        price: null,
        description: 'Before you list her. Price on the boat, not a guess.',
      },
    ],
  },
  hero: {
    eyebrow: 'Solent & Sussex',
    headline: "We look after your boat, so it's ready when you are.",
    subcopy:
      "Checks, servicing, yard work and paperwork for day boats to 90ft. We visit, send you photos the same day, and deal with the yards.",
    primaryCta: { text: 'Book a £95 check', href: '#quick-book' },
    secondaryCta: { text: 'See management plans', href: '#pricing' },
  },
  founder: {
    showFounder: false,
    name: 'Ollie Titcomb',
    credentials: 'RYA Yachtmaster Offshore and Powerboat Instructor',
    hasPhoto: false,
    paragraphs: [
      "I'm Ollie Titcomb. RYA Yachtmaster Offshore and Powerboat Instructor. I live in Hove, with Brighton Marina on the doorstep, and I'm on the pontoon at Swanwick every week covering the Solent and Sussex.",
      'You deal with me, not a rota. A larger firm will pass your vessel between desks. I know the boat, I know the yards, and I pick up the phone.',
    ],
  },
  stats: [
    { value: null, label: 'Vessels under management', suffix: '+' },
    { value: null, label: 'Average vessel size', suffix: 'ft' },
    { value: null, label: 'Average response time', suffix: 'h' },
    { value: null, label: 'Client retention', suffix: '%' },
  ] satisfies StatItem[],
  testimonials: [
    {
      quote: 'TODO',
      name: 'TODO',
      vessel: 'TODO',
      location: 'TODO',
    },
    {
      quote: 'TODO',
      name: 'TODO',
      vessel: 'TODO',
      location: 'TODO',
    },
  ] satisfies TestimonialItem[],
  images: {
    showBands: false,
    hero: {
      src: '/images/hero-yacht.jpg',
      alt: 'Dark-hulled motor yacht alongside at dusk',
      objectPosition: 'center',
    } satisfies SiteImage,
    founder: {
      src: '/images/founder.jpg',
      alt: 'TODO: photograph of Ollie Titcomb',
    } satisfies SiteImage,
    services: {
      technical: {
        src: '/images/service-technical.webp',
        alt: 'Twin outboards on a coastal motor yacht during a yard visit',
        objectPosition: 'center 22%',
      },
      operational: {
        src: '/images/service-operational.webp',
        alt: 'Battery bank photographed during a vessel check',
        objectPosition: 'center 45%',
      },
      crew: {
        src: '/images/service-crew.webp',
        alt: 'Motor yacht alongside a marina pontoon, ready to go',
        objectPosition: 'center',
      },
      logistics: {
        src: '/images/service-logistics.webp',
        alt: 'Motor yacht in a travel hoist above a South Coast marina',
        objectPosition: 'center 38%',
      },
      charter: {
        src: '/images/service-charter.webp',
        alt: 'Motor yacht on a marina berth, ready between trips',
        objectPosition: 'center',
      },
      advisory: {
        src: '/images/service-advisory.webp',
        alt: 'Motor yacht on her berth between marina pontoons',
        objectPosition: 'center 40%',
      },
    } satisfies Record<string, SiteImage>,
    reports: {
      galley: {
        src: '/images/report-galley.webp',
        alt: 'Galley sink and hob photographed on a vessel check',
        objectPosition: 'center',
      },
      yard: {
        src: '/images/report-yard.webp',
        alt: 'Motor yacht on the hard during a yard visit',
        objectPosition: 'center',
      },
      covers: {
        src: '/images/report-covers.webp',
        alt: 'Cockpit covers on during a vessel check',
        objectPosition: 'center',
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

export function statsAreReady(
  stats: StatItem[] = siteConfig.stats
): stats is Array<StatItem & { value: number }> {
  return stats.length > 0 && stats.every((stat) => typeof stat.value === 'number');
}

export function publishedTestimonials(
  items: TestimonialItem[] = siteConfig.testimonials
) {
  return items.filter((item) => item.quote !== 'TODO' && item.name !== 'TODO');
}

export function marinaList() {
  return [
    ...new Set([
      ...siteConfig.coverage.solent,
      ...siteConfig.coverage.sussex,
    ]),
  ];
}

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
