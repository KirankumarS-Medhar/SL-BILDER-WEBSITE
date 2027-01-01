export type ProjectCategory = 'All' | 'Residential' | 'Commercial' | 'Interiors' | 'Ongoing';

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  alt: string;
  icon: 'home' | 'ruler' | 'map' | 'fileCheck' | 'box' | 'palette';
  whatsappMessage: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  image: string;
  alt: string;
  summary: string;
  scope: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'message' | 'mapPin' | 'layers' | 'clipboard' | 'hardHat' | 'key';
}

export interface ValueItem {
  title: string;
  icon: 'award' | 'clock' | 'searchCheck' | 'thumbsUp';
}

export const SITE = {
  brandLine1: 'S.L. BUILDERS &',
  brandLine2: 'DEVELOPERS',
  brandFull: 'S.L. Builders & Developers',
  tagline: 'Satisfaction with work',
  subtitle: 'Civil Construction • Architecture • Real Estate',
  phoneDisplay: '+91 88840 61419',
  phoneRaw: '+918884061419',
  whatsappNumber: '918884061419',
  address: 'Harapanahalli Rd, Guttur, Harihar, Karnataka 577601',
  addressShort: 'Harapanahalli Rd, Guttur, Harihar 577601',
  serviceArea: 'Harihar & Davanagere',
  founderName: 'Rakesh Talvar',
  founderCredentials: 'B.E. Civil, M.Tech in CAD Structures',
  founderCredentialsShort: 'B.E. Civil, M.Tech',
  foundedDate: 'March 2021',
  googleRating: '5.0★',
  googleReviewsCount: '45 Reviews',
  googleReviewsLabel: '45 Google Reviews',
  copyrightYear: 2027,
  copyright: '© 2027 S.L. Builders & Developers, Harihar.',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Guttur,+Harihar,+Karnataka+577601&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Harapanahalli+Rd,+Guttur,+Harihar,+Karnataka+577601',
  socials: {
    instagram: 'https://www.instagram.com/sl_builders_and_developers/',
    facebook: '',
  },
} as const;

export function buildPhoneUrl(): string {
  return `tel:${SITE.phoneRaw}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello S.L. Builders & Developers, I would like to enquire about a construction or design project.';
  const text = encodeURIComponent(message?.trim() ? message.trim() : defaultMsg);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_IMAGES = {
  home: '/images/hero-home.jpg',
  about: '/images/hero-about.jpg',
  services: '/images/hero-services.jpg',
  projects: '/images/hero-projects.jpg',
  process: '/images/hero-process.jpg',
  contact: '/images/hero-contact.jpg',
  aboutHouse: '/images/about-house.jpg',
  processVilla: '/images/process-villa.jpg',
} as const;

export const HOME_STATS = [
  {
    id: 'rating',
    title: `${SITE.googleRating} Google Rating`,
    subtitle: SITE.googleReviewsCount,
    icon: 'star' as const,
  },
  {
    id: 'founded',
    title: 'Established',
    subtitle: SITE.foundedDate,
    icon: 'calendar' as const,
  },
  {
    id: 'leader',
    title: `Led by ${SITE.founderName}`,
    subtitle: SITE.founderCredentialsShort,
    icon: 'user' as const,
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'construction',
    title: 'Construction',
    image: '/images/service-construction.jpg',
    alt: 'Modern completed duplex house built with warm architectural finishes',
  },
  {
    id: 'architecture',
    title: 'Architecture',
    image: '/images/service-elevation.jpg',
    alt: 'Contemporary architectural elevation design for a luxury two-story residence',
  },
  {
    id: 'land-development',
    title: 'Land Development',
    image: '/images/service-land.jpg',
    alt: 'Aerial view of a planned plotted residential layout with green avenues',
  },
  {
    id: 'elevations',
    title: '2D/3D Elevations',
    image: '/images/service-estimation.jpg',
    alt: 'Architectural plans, scale ruler, and yellow safety helmet on a drafting desk',
  },
  {
    id: 'plan-approvals',
    title: 'Plan Approvals',
    image: '/images/service-approvals.jpg',
    alt: 'Floor plan drawing alongside a wooden architectural scale model',
  },
  {
    id: 'interior-works',
    title: 'Interior Works',
    image: '/images/service-interior.jpg',
    alt: 'Warm luxury modern living room interior with soft gold cove lighting',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-commercial-construction',
    title: 'Residential & Commercial Construction',
    shortDesc: 'End-to-end RCC turnkey construction built with quality materials and disciplined supervision.',
    image: '/images/service-construction.jpg',
    alt: 'Completed modern Indian duplex residential exterior under golden light',
    icon: 'home',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Residential & Commercial Construction.',
  },
  {
    id: 'structural-details-estimation',
    title: 'Structural Details & Estimation',
    shortDesc: 'Engineered structural drawings, steel bar bending schedules, and transparent cost estimates.',
    image: '/images/service-estimation.jpg',
    alt: 'Architectural blueprints, yellow hard hat, and drafting scale on a wooden desk',
    icon: 'ruler',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Structural Details & Estimation.',
  },
  {
    id: 'land-development-conversion',
    title: 'Land Development & Conversion',
    shortDesc: 'Layout planning, plot demarcation, site leveling, and land conversion assistance.',
    image: '/images/service-land.jpg',
    alt: 'Aerial drone view of a developed plotted residential layout with paved roads',
    icon: 'map',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Land Development & Conversion.',
  },
  {
    id: 'civil-plans-approvals',
    title: 'Civil Plans & Plan Approvals',
    shortDesc: 'Vastu-aligned municipal sanction drawings and hassle-free local authority approvals.',
    image: '/images/service-approvals.jpg',
    alt: 'Architectural floor plan drawing beside a minimalist wooden house model',
    icon: 'fileCheck',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Civil Plans & Plan Approvals.',
  },
  {
    id: '2d-3d-house-plans-elevations',
    title: '2D/3D House Plans & Elevations',
    shortDesc: 'Practical floor layouts paired with photorealistic 3D exterior elevation renders.',
    image: '/images/service-elevation.jpg',
    alt: 'Realistic 3D exterior elevation render of a modern two-story home',
    icon: 'box',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about 2D/3D House Plans & Elevations.',
  },
  {
    id: 'interior-exterior-design',
    title: 'Interior & Exterior Design',
    shortDesc: 'Warm, timeless living interiors, false ceilings, facade cladding, and lighting design.',
    image: '/images/service-interior.jpg',
    alt: 'Warm beige and gold luxury modern living room interior design',
    icon: 'palette',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Interior & Exterior Design.',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Other',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Interiors',
  'Ongoing',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-1',
    title: 'Dusk Courtyard Villa',
    category: 'Residential',
    location: 'Guttur, Harihar',
    image: '/images/project-1.jpg',
    alt: 'Modern warm-lit luxury two-story villa exterior at dusk',
    summary:
      'A two-story contemporary residence featuring natural stone cladding, warm timber soffits, and recessed architectural lighting.',
    scope: 'Full Civil Construction & Exterior Lighting',
  },
  {
    id: 'project-2',
    title: 'Harapanahalli Commercial Hub',
    category: 'Commercial',
    location: 'Harihar',
    image: '/images/project-2.jpg',
    alt: 'Sleek glass and concrete commercial office building at golden hour',
    summary:
      'Three-story modern commercial office complex engineered with bronze-tinted glazing, column-free floor plates, and clean facade geometry.',
    scope: 'Structural Design & Turnkey Execution',
  },
  {
    id: 'project-3',
    title: 'Ivory & Brass Living Suite',
    category: 'Interiors',
    location: 'Davanagere',
    image: '/images/project-3.jpg',
    alt: 'Warm luxury modern living room with sofa and ceiling cove lighting',
    summary:
      'Calm open-plan living and dining interior dressed in ivory marble, warm oak paneling, and subtle brushed gold cove lighting.',
    scope: 'Interior Architecture & Custom Woodwork',
  },
  {
    id: 'project-4',
    title: 'Tri-Level Urban Duplex',
    category: 'Residential',
    location: 'Harihar',
    image: '/images/project-4.jpg',
    alt: 'Contemporary three-floor duplex white and wood facade residence',
    summary:
      'Space-optimized three-floor family duplex combining crisp ivory plasterwork, vertical teak louvers, and glass balconies.',
    scope: '2D/3D Elevation, Approvals & Construction',
  },
  {
    id: 'project-5',
    title: 'Guttur RCC Framework Site',
    category: 'Ongoing',
    location: 'Guttur, Harihar',
    image: '/images/project-5.jpg',
    alt: 'Active multi-floor RCC concrete pillar and slab construction site with scaffolding',
    summary:
      'Multi-level reinforced concrete construction currently advancing through structural slab and masonry stages under daily supervision.',
    scope: 'Structural Engineering & Site Supervision',
  },
  {
    id: 'project-6',
    title: 'Cantilevered Modern Residence',
    category: 'Residential',
    location: 'Davanagere',
    image: '/images/project-6.jpg',
    alt: 'Modern minimalist white and charcoal residential house exterior',
    summary:
      'Minimalist white and charcoal home characterized by crisp cantilevered overhangs, warm timber entry accents, and soft wall lighting.',
    scope: 'Architecture & Turnkey Construction',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Share your plot details, ideas, and project requirements with our team.',
    icon: 'message',
  },
  {
    number: '02',
    title: 'Site Visit & Requirements',
    description: 'We visit the site in Harihar/Davanagere to assess measurements and conditions.',
    icon: 'mapPin',
  },
  {
    number: '03',
    title: 'Planning & 2D/3D Design',
    description: 'Detailed civil plans, floor layouts, and realistic 3D elevations.',
    icon: 'layers',
  },
  {
    number: '04',
    title: 'Estimate & Approval',
    description: 'Transparent structural estimation, plan approvals, and final timeline.',
    icon: 'clipboard',
  },
  {
    number: '05',
    title: 'Construction & Execution',
    description: 'Skilled execution using quality materials and regular site supervision.',
    icon: 'hardHat',
  },
  {
    number: '06',
    title: 'Handover',
    description: 'Final inspection and on-time handover of your completed dream space.',
    icon: 'key',
  },
];

export const VALUE_ITEMS: ValueItem[] = [
  { title: 'Quality First', icon: 'award' },
  { title: 'On-Time Delivery', icon: 'clock' },
  { title: 'Transparent Process', icon: 'searchCheck' },
  { title: 'Customer Satisfaction', icon: 'thumbsUp' },
];
