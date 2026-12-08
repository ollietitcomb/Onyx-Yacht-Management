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
  title: 'Boat & Yacht Management in the Solent | Onyx Yacht Management',
  description:
    'Boat management across the Solent and South Coast. Boat checks from £95, monthly care from £195, VAT included. Hamble, Swanwick, Southampton, Lymington.',
  ogDescription:
    'Boat management across the Solent and South Coast. Boat checks from £95, monthly care from £195, VAT included. Hamble, Swanwick, Southampton, Lymington.',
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
      { name: 'Pricing', href: '/pricing' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ],
    headerCta: { text: 'Book a £95 check', href: '/#quick-book' },
  },
  vesselRange: 'day boats to 90ft',
  coverage: {
    label: 'South Coast & London',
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
    london: ['London'],
  },
  travelLine:
    "Further afield? We'll travel. Deliveries, inspections and support anywhere in the UK, Europe or the Med, quoted per job.",
  contact: {
    email: 'info@onyxyachtmanagement.com',
    phoneDisplay: '07950 228858',
    phoneTel: '+447950228858',
    whatsapp: '447950228858',
  },
  banner: {
    show: true,
    text: 'Winter boat checks from £95. Photos the same day.',
    href: '/?service=boat-check#quick-book',
  },
  quickBook: {
    heading: 'Book a visit',
    subcopy:
      'Choose a service, tell us the marina and boat length. We will come back the same day.',
    submitLabel: 'Send',
    whatsappLabel: 'WhatsApp us',
    services: [
      { id: 'boat-check', label: 'Boat check' },
      { id: 'boat-check-engine', label: 'Boat check + engine run' },
      { id: 'monthly-care', label: 'Monthly care' },
      { id: 'full-management', label: 'Full management' },
      { id: 'valet', label: 'Valet / cleaning' },
      { id: 'other', label: 'Something else' },
    ],
  },
  collectionUrl: 'https://www.onyxcollection.co',
  pricing: {
    label: 'Pricing',
    heading: 'How much help do you want?',
    subcopy:
      'Motorboats and motor yachts on the South Coast and in London. All prices include VAT.',
    sizeLine:
      'Prices are for boats up to 30ft, like an Axopar 29. Larger boats are quoted.',
    arranged: 'Also arranged: valets, lift-outs, antifouling, boat moves',
    london: 'London: £30 travel per visit',
    cards: [
      {
        id: 'boat-check',
        name: 'Boat check',
        tagline: 'One visit, when you need it',
        price: '£95',
        includes: [
          'Keys collected from the marina office',
          'Lines, fenders and covers',
          'Interior, bilges and engine bay',
          'Photos the same day',
        ],
        addOns: ['Engine run £40', 'Wash-down, quoted'],
        cta: {
          text: 'Book a check',
          href: '?service=boat-check#quick-book',
          variant: 'outline' as const,
        },
      },
      {
        id: 'monthly-care',
        name: 'Monthly care',
        tagline: 'Checked, started and cleaned',
        price: 'From £195/month',
        featured: true,
        featuredLabel: 'MOST POPULAR',
        includes: [
          'The full boat check',
          'Engines run every visit',
          'Wash-down every visit',
          'Photos the same day',
          'We arrange any work and deal with the contractors',
        ],
        cta: {
          text: 'Start monthly care',
          href: '?service=monthly-care#quick-book',
          variant: 'solid' as const,
        },
      },
      {
        id: 'full-management',
        name: 'Full management',
        tagline: 'Step on and go',
        price: 'On application',
        includes: [
          'A visit every week',
          'Engines run, boat kept clean',
          'Yards and contractors coordinated for you',
          'Crew arranged when you need them',
        ],
        cta: {
          text: 'Arrange a call',
          href: '?service=full-management#quick-book',
          variant: 'outline' as const,
        },
      },
    ],
  },
  offers: [
    { name: 'Boat check', price: '95' },
    { name: 'Engine run add-on', price: '40' },
    { name: 'Monthly care', price: '195', unitText: 'MONTH' },
  ],
  trustStrip: [
    { icon: 'user', text: 'One person who knows your boat' },
    { icon: 'camera', text: 'Photos after every visit' },
    { icon: 'wrench', text: 'We deal with the yards and contractors' },
  ],
  photoReports: {
    label: 'Photo reports',
    heading: 'What you get after every visit',
    photos: [
      {
        src: '/images/report-berth.webp',
        alt: 'Cockpit and berth photographed during a visit',
        objectPosition: 'center',
      },
      {
        src: '/images/report-engine.webp',
        alt: 'Outboard photographed during a visit',
        objectPosition: 'center',
      },
      {
        src: '/images/report-helm.webp',
        alt: 'Helm screens on and keys in the cup during a visit',
        objectPosition: 'center',
      },
    ] satisfies SiteImage[],
  },
  lookAfter: {
    label: 'Services',
    heading: 'What we look after',
    cards: [
      {
        title: 'Checks and engine runs',
        line: 'Keys collected, boat checked, engines started.',
        href: '/services/technical-management',
        image: {
          src: '/images/look-after-checks.webp',
          alt: 'Twin outboards photographed during an engine run',
          objectPosition: 'center',
        } satisfies SiteImage,
      },
      {
        title: 'Cleaning and valeting',
        line: 'Wash-downs, interior cleans and full valets.',
        href: '/services/concierge',
        image: {
          src: '/images/look-after-valet.webp',
          alt: 'Hull in soap, with wash and bucket on the pontoon',
          objectPosition: 'center',
        } satisfies SiteImage,
      },
      {
        title: 'Yard work and servicing',
        line: 'Lift-outs, antifouling and servicing, booked and overseen.',
        href: '/services/technical-management',
        image: {
          src: '/images/look-after-yard.webp',
          alt: 'Motor boat in a travel hoist during yard work',
          objectPosition: 'center',
        } satisfies SiteImage,
      },
      {
        title: 'Moves and handovers',
        line: 'Boat moves, deliveries, and help buying or selling.',
        href: '/services/operational-management',
        image: {
          src: '/images/look-after-moves.webp',
          alt: 'At the helm on passage, looking out to sea',
          objectPosition: 'center',
        } satisfies SiteImage,
      },
    ],
  },
  howItStarts: {
    label: 'How it works',
    heading: 'Simple from the first call',
    steps: [
      {
        number: '01',
        title: 'Book',
        description:
          'Tell us the boat, the marina and when. WhatsApp, phone or the form.',
      },
      {
        number: '02',
        title: 'We visit',
        description:
          'We collect the keys, check the boat over and run the engines if you want.',
      },
      {
        number: '03',
        title: 'You get photos',
        description:
          'Pictures and a short note the same day, so you see what we saw.',
      },
      {
        number: '04',
        title: 'We sort it',
        description:
          'We quote it, book the yard or contractor, and check the work. Nothing happens without your OK.',
      },
    ],
  },
  areas: {
    label: 'Coverage',
    heading: 'Areas we cover',
    intro:
      "We're based on the Solent and look after motorboats and motor yachts at marinas from Lymington to the Hamble, Southampton and Gosport, and along the Sussex coast. Further afield? We'll quote travel per job.",
    solentHref: '/boat-management-solent',
    solentLinkLabel: 'Boat management in the Solent',
  },
  hero: {
    eyebrow: 'South Coast & London',
    headline: 'We look after your boat.',
    supportLine:
      'Boat and yacht management across the Solent and South Coast, from the Hamble to Brighton.',
    subcopy:
      "Checked, started and cleaned while you're away. Photos the same day.",
    primaryCta: { text: 'Book a £95 check', href: '#quick-book' },
    secondaryCta: { text: 'See prices', href: '#pricing' },
  },
  about: {
    eyebrow: 'About',
    headline: 'We look after boats people actually use.',
    subcopy:
      "Day boats to motor yachts, kept checked, clean and ready while you're busy.",
    forOwners: {
      heading: "Who we're for",
      paragraphs: [
        "Owners who love their boat but can't be at the marina every week. Weekend boaters, family cruisers and owners who live a few hours away.",
        'You get one person who knows your boat, regular photos, and someone to deal with the yards and contractors when work\'s needed.',
      ],
    },
    howWeWork: {
      heading: 'How we work',
      items: [
        {
          title: 'One person, start to finish',
          line: 'The same person visits, reports and sorts the work.',
        },
        {
          title: 'Photos after every visit',
          line: 'You see what we saw, the same day.',
        },
        {
          title: 'Your OK first',
          line: 'We quote it and you approve it before any work starts.',
        },
      ],
    },
    coverage: {
      heading: 'Where we work',
      line: 'Based on the Solent, covering the South Coast and London.',
      note: "Further afield? We'll travel, quoted per job.",
    },
    cta: { text: 'Book a £95 check', href: '/#quick-book' },
  },
  servicesPage: {
    eyebrow: 'Services',
    headline: 'Full-scope yacht management',
    subcopy:
      'We look after the vessel day to day, and find the right people for anything it needs. You deal with one contact: us.',
  },
  contactPage: {
    eyebrow: 'Contact',
    headline: 'Tell us about your vessel.',
    subcopy:
      'Every enquiry answered personally. No accounts, no call centres. One conversation with people who know these waters.',
  },
  founder: {
    showFounder: false,
    name: 'Ollie Titcomb',
    credentials: 'RYA Yachtmaster Offshore and Powerboat Instructor',
    hasPhoto: false,
    paragraphs: [
      "I'm Ollie Titcomb. RYA Yachtmaster Offshore and Powerboat Instructor. I live in Hove, with Brighton Marina on the doorstep, and I'm on the pontoon at Swanwick every week covering the South Coast and London.",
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
        src: '/images/page-about.jpg',
        alt: 'Motor yacht alongside a marina pontoon, ready to go',
        objectPosition: 'center',
      },
      logistics: {
        src: '/images/service-logistics.webp',
        alt: 'Motor yacht in a travel hoist above a South Coast marina',
        objectPosition: 'center 38%',
      },
      charter: {
        src: '/images/page-services.jpg',
        alt: 'Motor yacht on a marina berth, ready between trips',
        objectPosition: 'center',
      },
      advisory: {
        src: '/images/page-contact.jpg',
        alt: 'Motor yacht on her berth between marina pontoons',
        objectPosition: 'center',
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
    pages: {
      about: {
        src: '/images/page-about.jpg',
        alt: 'Motor yacht alongside a marina pontoon',
        objectPosition: 'center',
      },
      services: {
        src: '/images/page-services.jpg',
        alt: 'Motor boats on marina berths',
        objectPosition: 'center',
      },
      contact: {
        src: '/images/page-contact.jpg',
        alt: 'Motor yacht on her berth between marina pontoons',
        objectPosition: 'center',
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
      ...siteConfig.coverage.london,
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
