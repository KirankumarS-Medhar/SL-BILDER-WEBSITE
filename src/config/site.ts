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

const MAP_QUERY = encodeURIComponent(
  'S.L Builders and Developers, Harapanahalli Rd, Guttur, Harihar, Karnataka 577601'
);

export const SITE = {
  brandLine1: 'S.L. Builders &',
  brandLine2: 'Developers',
  brandFull: 'S.L. Builders & Developers',
  tagline: 'Satisfaction with work',
  subtitle: 'Civil Construction • Architecture • Real Estate',
  phoneDisplay: '+91 88840 61419',
  phoneRaw: '+918884061419',
  whatsappNumber: '918884061419',
  address: 'Harapanahalli Rd, Guttur, Harihar, Karnataka 577601',
  addressShort: 'Harapanahalli Rd, Guttur, Harihar 577601',
  serviceArea: 'Harihar and Davanagere',
  founderName: 'Rakesh Talvar',
  founderCredentials: 'B.E. Civil, M.Tech in CAD Structures',
  founderCredentialsShort: 'B.E. Civil, M.Tech',
  foundedDate: 'March 2021',
  googleRating: '5.0★',
  googleReviewsCount: '45 Reviews',
  googleReviewsLabel: '45 Google Reviews',
  copyright: '© 2021–2027 S.L. Builders & Developers, Harihar.',
  mapEmbedUrl: `https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  mapExternalUrl: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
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

/* 6 strictly unique images on Home: no duplicates, exact subject match */
export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'construction',
    title: 'Construction',
    image: '/images/project-5.jpg',
    alt: 'Active RCC slab construction site with steel reinforcement and engineers',
  },
  {
    id: 'architecture',
    title: 'Architecture',
    image: '/images/project-1.jpg',
    alt: 'Modern architectural villa exterior with warm lighting',
  },
  {
    id: 'land-development',
    title: 'Land Development',
    image: '/images/service-land.jpg',
    alt: 'Aerial view of a planned residential layout with paved roads and trees',
  },
  {
    id: 'elevations',
    title: '2D/3D Elevations',
    image: '/images/service-elevation.jpg',
    alt: '3D exterior elevation render of a modern two-story house',
  },
  {
    id: 'plan-approvals',
    title: 'Plan Approvals',
    image: '/images/service-approvals.jpg',
    alt: 'Printed architectural floor plan alongside a wooden house scale model',
  },
  {
    id: 'interior-works',
    title: 'Interior Works',
    image: '/images/service-interior.jpg',
    alt: 'Modern warm living room interior with sofa and recessed lighting',
  },
];

/* 6 strictly unique images on Services: no duplicates, exact subject match */
export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-commercial-construction',
    title: 'Residential & Commercial Construction',
    shortDesc: 'Complete RCC building construction using verified materials and daily site supervision.',
    image: '/images/service-construction.jpg',
    alt: 'Completed modern duplex house exterior with stone and wood finishes',
    icon: 'home',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Residential and Commercial Construction.',
  },
  {
    id: 'structural-details-estimation',
    title: 'Structural Details & Estimation',
    shortDesc: 'Structural drawings, reinforcement schedules, and clear item-wise cost estimates.',
    image: '/images/service-estimation.jpg',
    alt: 'Structural blueprints, yellow safety helmet, and drafting scale on a desk',
    icon: 'ruler',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Structural Details and Estimation.',
  },
  {
    id: 'land-development-conversion',
    title: 'Land Development & Conversion',
    shortDesc: 'Layout planning, plot marking, road formation, and land conversion support.',
    image: '/images/service-land.jpg',
    alt: 'Aerial view of a plotted residential layout with roads and park area',
    icon: 'map',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Land Development and Conversion.',
  },
  {
    id: 'civil-plans-approvals',
    title: 'Civil Plans & Plan Approvals',
    shortDesc: 'Vastu-aligned sanction drawings and local authority plan approval documentation.',
    image: '/images/service-approvals.jpg',
    alt: 'Floor plan drawing next to a wooden scale model of a house',
    icon: 'fileCheck',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Civil Plans and Plan Approvals.',
  },
  {
    id: '2d-3d-house-plans-elevations',
    title: '2D/3D House Plans & Elevations',
    shortDesc: 'Practical floor layouts paired with clear 3D front and side elevation views.',
    image: '/images/service-elevation.jpg',
    alt: '3D exterior elevation view of a modern two-story residence',
    icon: 'box',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about 2D/3D House Plans and Elevations.',
  },
  {
    id: 'interior-exterior-design',
    title: 'Interior & Exterior Design',
    shortDesc: 'Functional interiors, false ceilings, facade cladding, and outdoor lighting plans.',
    image: '/images/service-interior.jpg',
    alt: 'Modern living room interior with warm wood accents and lighting',
    icon: 'palette',
    whatsappMessage:
      'Hello S.L. Builders & Developers, I would like to enquire about Interior and Exterior Design.',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  'House / Commercial Construction',
  'Structural Details and Estimation',
  'Land Development and Conversion',
  'Civil Plans and Approvals',
  '2D/3D Plans and Elevations',
  'Interior and Exterior Design',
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
    title: 'Duplex House Design',
    category: 'Residential',
    location: 'Harihar',
    image: '/images/project-1.jpg',
    alt: 'Modern duplex house exterior with warm lighting and landscaped yard',
    summary:
      'Two-story family residence built with stone cladding, wood soffit panels, and practical exterior lighting.',
    scope: 'Civil Construction and Exterior Lighting',
  },
  {
    id: 'project-2',
    title: 'Commercial Building',
    category: 'Commercial',
    location: 'Harihar',
    image: '/images/project-2.jpg',
    alt: 'Multi-story commercial building facade with dark cladding and glass balconies',
    summary:
      'Multi-floor commercial complex with open floor layouts, strong RCC framing, and clean street frontage.',
    scope: 'Structural Design and Turnkey Construction',
  },
  {
    id: 'project-3',
    title: 'Modern Living Room Interior',
    category: 'Interiors',
    location: 'Davanagere',
    image: '/images/project-3.jpg',
    alt: 'Warm modern living room interior with sofa, coffee table, and floor lamp',
    summary:
      'Practical living room layout finished with muted wall tones, wood furniture, and soft warm lighting.',
    scope: 'Interior Layout and Custom Woodwork',
  },
  {
    id: 'project-4',
    title: '3-Floor Residential House',
    category: 'Residential',
    location: 'Harihar',
    image: '/images/project-4.jpg',
    alt: 'Contemporary white and wood three-floor residential house exterior',
    summary:
      'Spacious multi-floor home featuring wide balconies, wood ceiling accents, and bright daylight rooms.',
    scope: '2D/3D Elevation, Approvals and Construction',
  },
  {
    id: 'project-5',
    title: 'Ongoing RCC Slab Work',
    category: 'Ongoing',
    location: 'Guttur, Harihar',
    image: '/images/project-5.jpg',
    alt: 'Engineers inspecting steel reinforcement during RCC slab construction',
    summary:
      'Reinforced concrete slab preparation and steel binding currently progressing under daily engineering checks.',
    scope: 'Structural Engineering and Site Supervision',
  },
  {
    id: 'project-6',
    title: 'Contemporary Home Exterior',
    category: 'Residential',
    location: 'Davanagere',
    image: '/images/project-6.jpg',
    alt: 'Modern white, charcoal, and wood residential house exterior',
    summary:
      'Clean contemporary exterior combining plastered walls, dark metal fascia, and vertical wood cladding.',
    scope: 'Architectural Planning and Construction',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Share your plot details, budget range, and building requirements with our team.',
    icon: 'message',
  },
  {
    number: '02',
    title: 'Site Visit and Requirements',
    description: 'We visit your site in Harihar or Davanagere to check measurements and ground conditions.',
    icon: 'mapPin',
  },
  {
    number: '03',
    title: 'Planning and 2D/3D Design',
    description: 'Clear floor plans, structural layouts, and 3D exterior elevation views.',
    icon: 'layers',
  },
  {
    number: '04',
    title: 'Estimate and Approval',
    description: 'Detailed cost estimation, municipal plan approvals, and confirmed schedule.',
    icon: 'clipboard',
  },
  {
    number: '05',
    title: 'Construction and Execution',
    description: 'Quality construction with verified materials and regular on-site engineering checks.',
    icon: 'hardHat',
  },
  {
    number: '06',
    title: 'Handover',
    description: 'Final walkthrough, finishing checks, and scheduled handover of your completed building.',
    icon: 'key',
  },
];

export const VALUE_ITEMS: ValueItem[] = [
  { title: 'Quality First', icon: 'award' },
  { title: 'On-Time Delivery', icon: 'clock' },
  { title: 'Transparent Process', icon: 'searchCheck' },
  { title: 'Customer Satisfaction', icon: 'thumbsUp' },
];
