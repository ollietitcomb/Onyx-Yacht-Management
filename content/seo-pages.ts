export type SeoFaq = {
  question: string;
  answer: string;
};

export type SeoLocation = {
  slug: string;
  place: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  image: { src: string; alt: string };
  intro: string[];
  whatHeading: string;
  whatParagraphs: string[];
  whatPoints: { title: string; line: string }[];
};

export const areaNav = [
  { href: '/boat-management-solent', label: 'The Solent' },
  { href: '/areas/hamble-swanwick', label: 'Hamble & Swanwick' },
  { href: '/areas/southampton', label: 'Southampton' },
  { href: '/areas/lymington', label: 'Lymington' },
  { href: '/areas/gosport-portsmouth', label: 'Gosport' },
  { href: '/areas/sussex', label: 'Sussex' },
] as const;

export const marinaAreaHrefs: Record<string, string> = {
  Swanwick: '/areas/hamble-swanwick',
  Hamble: '/areas/hamble-swanwick',
  'Port Hamble': '/areas/hamble-swanwick',
  Mercury: '/areas/hamble-swanwick',
  Gosport: '/areas/gosport-portsmouth',
  Lymington: '/areas/lymington',
  Southampton: '/areas/southampton',
  'Brighton Marina': '/areas/sussex',
  Shoreham: '/areas/sussex',
  Newhaven: '/areas/sussex',
  'Eastbourne (Sovereign Harbour)': '/areas/sussex',
  Chichester: '/areas/sussex',
  Littlehampton: '/areas/sussex',
};

export const solentPage = {
  path: '/boat-management-solent',
  title: 'Boat Management in the Solent | Checks from £95 | Onyx',
  description:
    'Hands-on boat and yacht management across the Solent. Regular checks, engine runs and wash-downs. Checks from £95, care from £195/month.',
  eyebrow: 'The Solent',
  h1: 'Boat management in the Solent',
  intro: [
    "You can't get to the marina every week. We can. Onyx Yacht Management looks after motorboats and motor yachts across the Solent, from day boats to motor yachts. You get one point of contact, photos after every visit and no surprise bills.",
  ],
  image: {
    src: '/images/page-about.jpg',
    alt: 'Motor yacht alongside a marina pontoon on the Solent',
    objectPosition: 'center',
  },
  includesHeading: 'What Solent boat management includes',
  includes: [
    {
      title: 'Boat checks',
      line: 'We collect the keys from the marina office, check the interior, bilges and engine bay, check the mooring lines and fenders, and send you photos.',
    },
    {
      title: 'Engine runs',
      line: "We start up regularly so your engines, batteries and systems don't sit idle.",
    },
    {
      title: 'Wash-downs',
      line: 'Salt, bird mess and Solent grime off before they do damage.',
    },
    {
      title: 'Contractors and yards',
      line: 'We find, brief and chase engineers, valeters, canvas makers and yards, and quote you before any work starts.',
    },
    {
      title: 'Getting ready for the season',
      line: 'We have the boat fuelled, clean and ready when you want to go out.',
    },
  ],
  pricingHeading: 'Pick the level of help you want',
  pricingRows: [
    {
      name: 'Boat check',
      what: 'One visit: full check, start-up and photo report',
      price: '£95',
    },
    {
      name: 'Monthly care',
      what: 'Monthly check, engine run and wash-down',
      price: 'From £195/month',
    },
    {
      name: 'Full management',
      what: 'Weekly visits, plus we handle contractors, yards and season prep',
      price: 'On application',
    },
  ],
  pricingNote: 'All prices include VAT.',
  marinasHeading: 'Marinas we cover in the Solent',
  marinas: [
    {
      title: 'River Hamble',
      line: 'Swanwick, Port Hamble, Hamble Point and Mercury',
      href: '/areas/hamble-swanwick',
      linkLabel: 'Hamble & Swanwick boat management',
    },
    {
      title: 'Southampton',
      line: 'Southampton marinas',
      href: '/areas/southampton',
      linkLabel: 'Southampton boat management',
    },
    {
      title: 'Lymington',
      line: 'Lymington marinas',
      href: '/areas/lymington',
      linkLabel: 'Lymington boat management',
    },
    {
      title: 'Gosport',
      line: 'Gosport and the east Solent',
      href: '/areas/gosport-portsmouth',
      linkLabel: 'Gosport boat management',
    },
    {
      title: 'Sussex coast',
      line: 'Chichester, Littlehampton, Shoreham, Brighton, Newhaven and Eastbourne',
      href: '/areas/sussex',
      linkLabel: 'Sussex boat management',
    },
  ],
  whyHeading: 'Why owners use Onyx',
  why: [
    {
      title: 'One person, start to finish.',
      line: 'The person who checks your boat is the one who briefs the contractors.',
    },
    {
      title: 'Photos after every visit.',
      line: 'You see exactly what we see.',
    },
    {
      title: 'We quote before anything happens.',
      line: 'No work starts without your OK.',
    },
    {
      title: "We're on the Solent every week.",
      line: "It's our home water, not a long drive away.",
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'How much does boat management cost in the Solent?',
      answer:
        'A one-off boat check costs £95. Monthly care (a check, engine run and wash-down) starts from £195 a month. Full management with weekly visits is quoted per boat. All prices include VAT.',
    },
    {
      question: 'Which marinas do you cover?',
      answer:
        "All the main Solent marinas, including Swanwick, Port Hamble, Hamble Point, Mercury, Southampton, Lymington and Gosport, plus Chichester and the Sussex coast. If you're somewhere else, ask and we'll quote for travel.",
    },
    {
      question: 'What size boats do you look after?',
      answer: 'Motorboats and motor yachts, from day boats up to motor yachts.',
    },
    {
      question: 'Do I need to be there for visits?',
      answer:
        'No. We collect the keys from the marina office and send you photos and notes afterwards.',
    },
    {
      question: 'Can you organise repairs and servicing?',
      answer:
        'Yes. We arrange and supervise engineers, yards and other trades, and quote you before any work goes ahead.',
    },
    {
      question: 'Can I book a single check before committing?',
      answer: 'Yes. Most owners start with a £95 boat check.',
    },
  ] satisfies SeoFaq[],
  cta: { text: 'Book a £95 boat check', href: '/#quick-book' },
};

export const locationPages: SeoLocation[] = [
  {
    slug: 'hamble-swanwick',
    place: 'Hamble & Swanwick',
    navLabel: 'Hamble & Swanwick',
    title: 'Boat Management Hamble & Swanwick | Onyx Yacht Management',
    description:
      'Boat management on the River Hamble. Checks at Swanwick, Port Hamble, Hamble Point and Mercury from £95. Monthly care from £195, VAT included.',
    h1: 'Boat management in Hamble & Swanwick',
    image: {
      src: '/images/page-services.jpg',
      alt: 'Motor yacht alongside a marina pontoon on the River Hamble',
    },
    intro: [
      "The Hamble is our home river. We're at Swanwick every week, so boats at Swanwick, Port Hamble, Hamble Point and Mercury get checked by someone who's already on site, without paying extra for travel.",
      "The river is busy. Boats come and go all week, wash from passing traffic moves lines, and a fender that looked fine on Saturday can be chewing the hull by Wednesday. A regular check here isn't a luxury. It's how you stop a small thing becoming a yard bill.",
    ],
    whatHeading: 'What we do at Hamble & Swanwick',
    whatParagraphs: [
      'We collect the keys from the marina office, walk the berth, and check lines, fenders and covers. Then the interior, bilges and engine bay. You get photos the same day, so you see the boat as it actually is, not as you last left it.',
      "If you want engines run, we start them so batteries, cooling and systems don't sit idle between weekends. Salt, bird mess and river grime come off before they sit on the gelcoat. Say if you want the boat ready for a Friday night arrival: covers off, started, usable.",
      "The Hamble is also where a lot of the work happens. Lift-outs, antifouling, servicing and winterisation are all on the river, so we can coordinate a yard visit around a check rather than as a separate trip from the other side of the county. We find the engineer or the yard, quote you before anything starts, book the slot and check the work. You approve it. Then we deal with it.",
      'A lot of owners on this river use the boat at weekends and leave it midweek. Monthly care fits that: a check, an engine run and a wash-down, with photos so you know it has been done. Full management is weekly visits, plus we handle contractors, yards and getting the boat ready for the season. That is quoted per boat.',
      'You do not need to be there. Most visits start and finish at the marina office. If something is wrong, you hear it from us the same day, with pictures, not a surprise when you next step on board.',
    ],
    whatPoints: [
      {
        title: 'Checks on the river',
        line: 'Swanwick, Port Hamble, Hamble Point and Mercury, with photos after every visit.',
      },
      {
        title: 'Lines and fenders',
        line: 'This river moves. We check they are still doing their job.',
      },
      {
        title: 'Engine runs and wash-downs',
        line: "So the boat isn't left sitting, and Solent salt doesn't sit on the hull.",
      },
      {
        title: 'Yards and contractors',
        line: 'Lift-outs and servicing on the river, quoted before any work starts.',
      },
    ],
  },
  {
    slug: 'southampton',
    place: 'Southampton',
    navLabel: 'Southampton',
    title: 'Boat Management Southampton | Onyx Yacht Management',
    description:
      'Boat management in Southampton. Regular checks, engine runs and wash-downs, with photos after every visit. Checks from £95, monthly care from £195.',
    h1: 'Boat management in Southampton',
    image: {
      src: '/images/page-contact.jpg',
      alt: 'Motor boats on marina berths in Southampton',
    },
    intro: [
      'Boats berthed in Southampton get regular checks, engine runs and wash-downs, with photos after every visit.',
      'City marinas suit owners who live away and come down when they can. You should not have to spend the first evening of a trip chasing keys, covers and a flat battery.',
    ],
    whatHeading: 'What we do in Southampton',
    whatParagraphs: [
      'Southampton is easy to reach and easy to leave sitting. That is the point of a city berth: you are close to the train, the road and the rest of life, and the boat waits. The risk is the waiting. Batteries go flat. Covers lift. Bilges collect water. A visit catches that before it becomes a Monday morning phone call.',
      'We collect the keys from the marina office, check the interior, bilges and engine bay, walk the lines and fenders, and send you photos the same day. If you want engines run, we start them so the boat is ready when you arrive, not recovering from sitting still. Wash-downs take off salt and city grime before they mark the gelcoat.',
      'Tell us when you are coming. We can have the boat fuelled, clean and usable before you get there, so Saturday is for going out, not for jobs you thought you had left behind. If you only get down once a month, monthly care is built for that: a check, an engine run and a wash-down, with pictures so you know it happened.',
      'When something needs an engineer, a valet or a yard, we find the right people, quote you first, and see the job through. Nothing starts without your OK. You deal with one person, not a rota of suppliers.',
      'We look after motorboats and motor yachts, from day boats up. A one-off boat check is £95 if you want to try us before monthly care. You do not need to be on board for visits.',
      'Southampton is also a practical place to get work done. If the boat needs a valet, an engine service or a spell ashore, we can arrange it around a check so you are not coordinating three diaries from the office. You see the quote. You say yes. Then we make the calls.',
    ],
    whatPoints: [
      {
        title: 'Regular checks',
        line: 'Interior, bilges, engine bay, lines and fenders, with photos the same day.',
      },
      {
        title: 'Engine runs',
        line: 'So batteries and systems are not left idle between weekends.',
      },
      {
        title: 'Ready for the weekend',
        line: 'Washed, started and usable before you arrive.',
      },
      {
        title: 'Work quoted first',
        line: 'Valets, engineers and yards arranged, with your OK before anything starts.',
      },
    ],
  },
  {
    slug: 'lymington',
    place: 'Lymington',
    navLabel: 'Lymington',
    title: 'Boat Management Lymington | Onyx Yacht Management',
    description:
      'Boat management in Lymington and the western Solent. Checks, engine runs and monthly care while you are away. From £95, VAT included.',
    h1: 'Boat management in Lymington',
    image: {
      src: '/images/band-pontoon.webp',
      alt: 'Day boat alongside a wooden marina pontoon in the western Solent',
    },
    intro: [
      'Western Solent boat management for owners at Lymington.',
      'It is a good base for Yarmouth and the Isle of Wight, and a quiet place to leave a boat if you are not down every week. We keep it checked, started and clean while you are away.',
    ],
    whatHeading: 'What we do in Lymington',
    whatParagraphs: [
      'Lymington sits at the western end of the Solent. The boat is close to open water and to the Island, which is why people berth here. It is also far enough from the Hamble that a problem left for “next time” can wait a long time if you live elsewhere.',
      'We visit Lymington as part of looking after boats on the Solent. Keys from the marina office, a walk of the berth, interior, bilges and engine bay, then photos the same day. Engine runs stop batteries and systems sitting idle. A wash-down takes off salt before a week of westerlies bakes it on.',
      'If you use the boat for Island trips, say when you next want it. We can have it fuelled, covers off and ready, rather than you arriving to a damp cockpit and a flat battery. Monthly care is a check, an engine run and a wash-down. Weekly visits sit under full management, quoted per boat.',
      'When something needs a contractor — canvas, an engineer, a valet, a yard period — we find them, brief them and quote you before any work starts. You are not chasing trades from a train home.',
      'A one-off boat check is £95 if you want to see the report before you commit to monthly care. All prices include VAT. You do not need to be there for the visit.',
      'Winter on this stretch of the Solent is when boats sit longest. That is when covers lift, batteries go, and a small leak becomes a damp cabin. A monthly visit through the off-season is cheaper than finding out in April. If you want the boat laid up, we can coordinate the yard work and check it once it is ashore.',
    ],
    whatPoints: [
      {
        title: 'Western Solent checks',
        line: 'Regular visits at Lymington, with photos after every one.',
      },
      {
        title: 'Ready for the Island',
        line: 'Fuelled, started and clean before a Yarmouth or Isle of Wight trip.',
      },
      {
        title: 'Care while you are away',
        line: 'Monthly or weekly visits so the boat is not left sitting.',
      },
      {
        title: 'Contractors quoted first',
        line: 'Engineers, valeters and yards arranged, with your OK before they start.',
      },
    ],
  },
  {
    slug: 'gosport-portsmouth',
    place: 'Gosport',
    navLabel: 'Gosport',
    title: 'Boat Management Gosport | Onyx Yacht Management',
    description:
      'Boat management in Gosport. Regular boat checks, engine runs and wash-downs, with photos after every visit. Checks from £95, VAT included.',
    h1: 'Boat management in Gosport',
    image: {
      src: '/images/service-logistics.webp',
      alt: 'Motor yacht in a travel hoist above a South Coast marina',
    },
    intro: [
      'Boat checks and monthly care for boats in Gosport.',
      'Gosport is on our east Solent round. If you cannot get to the marina every week, we collect the keys, check the boat and send you photos the same day.',
    ],
    whatHeading: 'What we do in Gosport',
    whatParagraphs: [
      'Gosport is a working harbour town, and boats here sit in a busy stretch of water. Lines and fenders take more wash than they would up a quiet creek. A cover that was tight last month can be lifting. We check the berth as carefully as the engine bay.',
      'A visit is straightforward. Keys from the marina office, interior, bilges, engine bay, mooring lines and fenders, then photos so you see what we saw. Engine runs keep batteries and systems from sitting still. Wash-downs take off salt before it sits.',
      'Owners here often live inland or up in London and come down when the diary allows. Monthly care is built for that: a check, an engine run and a wash-down each month. If you want the boat ready for a specific weekend, tell us. We can have it started, washed and usable before you arrive.',
      'When work is needed we find the engineer, the valet or the yard, quote you, and only start once you have said yes. You get one person from the check through to the job, not a chain of emails.',
      'We look after motorboats and motor yachts. A one-off boat check is £95. Monthly care starts from £195 a month. Full management with weekly visits is on application. All prices include VAT. If your berth is nearby and not listed, ask. We will quote travel if we need to.',
      'Gosport is on our usual east Solent round, so a check here is not a special trip. That matters if you want someone who is already in the area, not driving in from the other side of the county and adding the miles to your bill. If you keep the boat here and use it on the Solent, we can also pick up wash-downs and engine runs after a weekend out, so you are not leaving salt on the hull until next month.',
    ],
    whatPoints: [
      {
        title: 'East Solent checks',
        line: 'Regular visits in Gosport, with photos the same day.',
      },
      {
        title: 'Lines, fenders and covers',
        line: 'Harbour wash moves things. We check they are still doing their job.',
      },
      {
        title: 'Engine runs and wash-downs',
        line: 'So the boat is not left idle, and salt is not left on the hull.',
      },
      {
        title: 'Work on your say-so',
        line: 'Contractors and yards quoted before anything starts.',
      },
    ],
  },
  {
    slug: 'sussex',
    place: 'Sussex',
    navLabel: 'Sussex',
    title: 'Boat Management Sussex | Onyx Yacht Management',
    description:
      'Boat management on the Sussex coast: Chichester, Littlehampton, Shoreham, Brighton, Newhaven and Eastbourne. Checks from £95, VAT included.',
    h1: 'Boat management on the Sussex coast',
    image: {
      src: '/images/look-after-moves.webp',
      alt: 'At the helm on passage along the Sussex coast',
    },
    intro: [
      'Boat checks and care at Chichester, Littlehampton, Shoreham, Brighton Marina, Newhaven and Eastbourne (Sovereign Harbour).',
      'We are based locally in Sussex, so Brighton Marina, Shoreham and Newhaven are easy to reach quickly. You still get the same thing as on the Solent: one person, photos after every visit, and no work without your OK.',
    ],
    whatHeading: 'What we do on the Sussex coast',
    whatParagraphs: [
      'Sussex marinas sit on a different stretch of coast from the Hamble, but the problems are the same. A boat left between weekends collects water, salt and bird mess. Batteries go flat. A line chafes. If you live in London, or you only get down in school holidays, that sits unnoticed until you next step on board.',
      'We collect the keys, check the interior, bilges and engine bay, walk the lines and fenders, and send you photos the same day. Engine runs keep systems from sitting idle. Wash-downs take off Channel salt and harbour grime. If you want the boat ready for a weekend at Brighton or a trip out of Chichester, say when. We will have it fuelled, clean and usable.',
      'Chichester is a short hop from the Solent round. Littlehampton, Shoreham, Brighton Marina, Newhaven and Eastbourne sit along the same coast we already work. You are not paying for someone to discover the marina. We know how the offices work, and we know how to get keys, get on, and get you a report the same day.',
      'When a boat needs an engineer, a valet, canvas work or a yard period, we find the right people locally, quote you, and only start when you approve it. Full management adds weekly visits and someone to handle that work through the season.',
      'Boat checks from £95. Monthly care from £195 a month. VAT included. Prices are for boats up to 30ft; larger boats are quoted. Most owners start with a single check. You do not need to be there.',
    ],
    whatPoints: [
      {
        title: 'Sussex marinas',
        line: 'Chichester, Littlehampton, Shoreham, Brighton Marina, Newhaven and Eastbourne.',
      },
      {
        title: 'Close enough to get there',
        line: 'Brighton, Shoreham and Newhaven are local, so a check is not a long expedition.',
      },
      {
        title: 'The same visit you get on the Solent',
        line: 'Keys, a full check, photos the same day, engines run and wash-downs if you want them.',
      },
      {
        title: 'Local trades, quoted first',
        line: 'Engineers, valeters and yards arranged, with your OK before they start.',
      },
    ],
  },
];

export const areasIndexPage = {
  path: '/areas',
  title: 'Boat Management Areas | Onyx Yacht Management',
  description:
    'Boat management across the Solent and South Coast. Hamble, Swanwick, Southampton, Lymington, Gosport and the Sussex coast. Checks from £95.',
  h1: 'Areas we cover',
  intro:
    "We're based on the Solent and look after motorboats and motor yachts at marinas from Lymington to the Hamble, Southampton and Gosport, and along the Sussex coast. Further afield? We'll quote travel per job.",
  cta: { text: 'Book a £95 check', href: '/#quick-book' },
};

export function locationBySlug(slug: string) {
  return locationPages.find((page) => page.slug === slug);
}
