export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  description: string;
  scopePoints: string[];
  image: string;
  imageAlt: string;
}

export type ProjectCategory =
  | 'All'
  | 'HT Line Projects'
  | 'LT Line Projects'
  | 'Substation Projects'
  | 'Distribution Line Projects'
  | 'Rehabilitation Projects';

export interface ProjectGalleryItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'tall' | 'wide' | 'standard';
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'ANURA ELECTRICALS',
  tagline: 'POWERING A BRIGHTER TOMORROW.',
  companyTagline: 'RELIABLE SOLUTIONS, POWERING YOUR FUTURE.',
  logoPath: '/images/anura-logo.jpg',
  logoTransparentPath: '/images/anura-logo-transparent.png',
  credentials: [
    'Electrical Contractors – C.E.B. 1998',
    'Nearly 30 Years of Experience',
    '3,000+ Projects Completed',
    'Registered No. 404',
  ],
  addressLines: ['41/3, Marawanagoda,', 'Warallagama,', 'Sri Lanka.'],
  phoneDisplay: '076 809 5666',
  phoneHref: 'tel:+94768095666',
  landlineDisplay: '081 246 3633',
  landlineHref: 'tel:+94812463633',
  whatsappHref: 'https://wa.me/94768095666',
  registrationNo: '404',
  copyright: '© 2026 ANURA ELECTRICALS. ALL RIGHTS RESERVED.',
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  label: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-ht-towers',
    image: '/images/hero-transmission.jpg',
    alt: 'High-voltage transmission towers across a scenic Sri Lankan highland landscape',
    label: 'High-Voltage Transmission Infrastructure',
    objectPosition: 'center center',
  },
  {
    id: 'slide-substation',
    image: '/images/service-substation.jpg',
    alt: '33 kV electrical substation switchyard and power transformer infrastructure',
    label: '33 kV Electrical Substations & Switchyards',
    objectPosition: 'center center',
  },
  {
    id: 'slide-lt-lines',
    image: '/images/service-lt-lines.jpg',
    alt: 'Low-tension electrical distribution lines and utility pole infrastructure',
    label: 'LT Distribution Networks & Utility Lines',
    objectPosition: 'center center',
  },
  {
    id: 'slide-rehabilitation',
    image: '/images/service-rehabilitation.jpg',
    alt: 'Electrical power line construction and infrastructure rehabilitation',
    label: 'Power Line Construction & Rehabilitation',
    objectPosition: 'center center',
  },
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ht-line-works',
    number: '01',
    categoryLabel: 'HT LINE WORKS',
    title: 'High Tension Lines',
    description:
      'High-tension electrical power line construction and rehabilitation.',
    scopePoints: [
      'Overhead 33 kV conductor stringing and tensioning',
      'Concrete and steel pole erection with precision alignment',
      'Cross-arm, insulator, and stay-wire assembly',
    ],
    image: '/images/service-ht-lines.jpg',
    imageAlt:
      'High-tension 33 kV overhead electrical power lines on utility poles in Sri Lanka',
  },
  {
    id: 'lt-line-works',
    number: '02',
    categoryLabel: 'LT LINE WORKS',
    title: 'Low Tension Lines',
    description:
      'Low-tension electrical power line construction and rehabilitation.',
    scopePoints: [
      'Aerial bundled conductor (ABC) and bare conductor networks',
      'Service connection drops and pole-mounted hardware',
      'Structured feeder routing for reliable local supply',
    ],
    image: '/images/service-lt-lines.jpg',
    imageAlt:
      'Low-tension aerial bundled conductor electrical distribution lines along a Sri Lankan road',
  },
  {
    id: 'substation-works',
    number: '03',
    categoryLabel: 'SUBSTATION WORKS',
    title: '33 kV Substation Construction',
    description:
      'Electrical substation construction and rehabilitation works.',
    scopePoints: [
      'Power transformer installation, earthing, and protection',
      'Switchyard busbars, isolators, and circuit breaker bays',
      'Galvanized steel gantry erection and civil foundations',
    ],
    image: '/images/service-substation.jpg',
    imageAlt:
      '33 kV electrical substation switchyard with power transformers and steel busbar structures',
  },
  {
    id: 'distribution-line-works',
    number: '04',
    categoryLabel: 'DISTRIBUTION LINE WORKS',
    title: 'Power Distribution Lines',
    description:
      'Electrical power distribution network construction, including private power line works.',
    scopePoints: [
      'Pole-mounted distribution transformers and drop-out fuses',
      'Dedicated private power line construction for facilities',
      'Surge arresters, earthing grids, and feeder commissioning',
    ],
    image: '/images/service-distribution.jpg',
    imageAlt:
      'Pole-mounted electrical distribution transformer and overhead conductors in a tropical landscape',
  },
  {
    id: 'rehabilitation-works',
    number: '05',
    categoryLabel: 'REHABILITATION',
    title: 'Electrical Infrastructure Rehabilitation',
    description:
      'Rehabilitation and improvement of existing HT/LT lines, substations and distribution infrastructure.',
    scopePoints: [
      'Replacement of aged conductors, poles, and insulators',
      'Substation bay refurbishment and protective upgrades',
      'Network reinforcement to improve reliability and safety',
    ],
    image: '/images/service-rehabilitation.jpg',
    imageAlt:
      'Upgraded galvanized cross-arms, insulators, and overhead conductors during electrical infrastructure rehabilitation',
  },
  {
    id: 'boom-truck-hiring',
    number: '06',
    categoryLabel: 'BOOM TRUCK HIRING',
    title: 'Boom Truck Hiring',
    description:
      'Reliable boom truck rental services for electrical infrastructure projects, equipment transportation, lifting operations and specialized on-site handling.',
    scopePoints: [
      'HINO truck equipped with TADANO 290 hydraulic boom crane',
      'Pole, transformer, and heavy electrical equipment lifting',
      'Safe on-site material handling and project transportation',
    ],
    image: '/images/service-boom-truck.jpg',
    imageAlt:
      'HINO 500 truck equipped with a TADANO 290 boom crane for electrical infrastructure lifting operations',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'HT Line Projects',
  'LT Line Projects',
  'Substation Projects',
  'Distribution Line Projects',
  'Rehabilitation Projects',
];

export const PROJECT_GALLERY: ProjectGalleryItem[] = [
  {
    id: 'proj-ht-01',
    title: '33 kV High-Tension Corridor',
    category: 'HT Line Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/service-ht-lines.jpg',
    imageAlt: 'High-tension overhead power line corridor',
    aspect: 'tall',
  },
  {
    id: 'proj-sub-01',
    title: '33 kV Switchyard & Transformer Bay',
    category: 'Substation Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/service-substation.jpg',
    imageAlt: 'Electrical substation switchyard with transformers and busbars',
    aspect: 'wide',
  },
  {
    id: 'proj-lt-01',
    title: 'Low-Tension ABC Network',
    category: 'LT Line Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/service-lt-lines.jpg',
    imageAlt: 'Low-tension aerial bundled conductor network',
    aspect: 'standard',
  },
  {
    id: 'proj-dist-01',
    title: 'Distribution Transformer & Feeder Line',
    category: 'Distribution Line Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/service-distribution.jpg',
    imageAlt: 'Distribution transformer and overhead power distribution line',
    aspect: 'standard',
  },
  {
    id: 'proj-rehab-01',
    title: 'HT/LT Line Hardware Rehabilitation',
    category: 'Rehabilitation Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/service-rehabilitation.jpg',
    imageAlt: 'Rehabilitated overhead line cross-arms and polymer insulators',
    aspect: 'wide',
  },
  {
    id: 'proj-sub-02',
    title: 'Substation Gantry & Earthing Infrastructure',
    category: 'Substation Projects',
    caption:
      'Representative electrical infrastructure visual — placeholder ready for ANURA ELECTRICALS project photography.',
    image: '/images/about-engineering.jpg',
    imageAlt: 'Substation steel gantry structure against tropical sky',
    aspect: 'standard',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Professional Electrical Contracting',
    description:
      'Structured project execution backed by C.E.B. 1998 electrical contractor registration (No. 404) and nearly 30 years of industry experience.',
  },
  {
    number: '02',
    title: 'Reliable Infrastructure Solutions',
    description:
      'End-to-end capability across HT and LT power lines, 33 kV substations, private power lines, and distribution network construction.',
  },
  {
    number: '03',
    title: 'Quality-Focused Workmanship',
    description:
      'Precision pole erection, conductor stringing, transformer installation, and hardware assembly built for long-term grid durability.',
  },
  {
    number: '04',
    title: 'Commitment to Safety',
    description:
      'Strict adherence to electrical safety protocols, earthing integrity, and regulatory compliance across every active work site.',
  },
];
