export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  description: string;
  coverImage: string;
  gallery: string[];
  client: string;
  location: string;
  year: string;
}

/* Event categories documented in Aishwarya Powar's Brand Profile (no fabricated event names) */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'weddings',
    slug: 'wild-bloom',
    title: 'Weddings',
    category: 'Weddings & Engagements',
    date: 'Since 2016',
    description:
      'Celebrations where audience interaction, humour, and high energy are central — keeping families, guests, and the stage effortlessly connected from entrance to final applause.',
    coverImage: '/images/event-weddings.jpg',
    gallery: [
      '/images/event-weddings.jpg',
      '/images/event-engagements.jpg',
      '/images/journal-reel.jpg',
      '/images/stage-wings-wide.jpg',
      '/images/journal-backstage.jpg',
      '/images/event-special.jpg',
    ],
    client: 'Wedding Celebrations',
    location: 'Kolhapur, Maharashtra',
    year: '2016–Present',
  },
  {
    id: 'engagements',
    slug: 'soft-metals',
    title: 'Engagements',
    category: 'Weddings & Engagements',
    date: 'Since 2016',
    description:
      'More intimate celebrations requiring warmth, elegance, personality, and controlled audience interaction tailored to the mood of the evening.',
    coverImage: '/images/event-engagements.jpg',
    gallery: [
      '/images/event-engagements.jpg',
      '/images/event-weddings.jpg',
      '/images/journal-backstage.jpg',
      '/images/journal-reel.jpg',
      '/images/event-special.jpg',
      '/images/stage-wings-wide.jpg',
    ],
    client: 'Intimate Celebrations',
    location: 'Kolhapur, Maharashtra',
    year: '2016–Present',
  },
  {
    id: 'cultural-events',
    slug: 'coastal-slow',
    title: 'Cultural & Community',
    category: 'Cultural & Community',
    date: 'Since 2016',
    description:
      'Public reviews reference cultural activities, social events, and community get-togethers hosted with versatility, enthusiasm, and approachable stage presence.',
    coverImage: '/images/event-cultural.jpg',
    gallery: [
      '/images/event-cultural.jpg',
      '/images/stage-wings-wide.jpg',
      '/images/event-special.jpg',
      '/images/journal-reel.jpg',
      '/images/journal-backstage.jpg',
      '/images/event-weddings.jpg',
    ],
    client: 'Cultural & Social Gatherings',
    location: 'Kolhapur, Maharashtra',
    year: '2016–Present',
  },
  {
    id: 'special-events',
    slug: 'sun-veil',
    title: 'Special Events',
    category: 'Special Events',
    date: 'Since 2016',
    description:
      'Large gatherings and customized event experiences where the lights come alive, Aishwarya enters, and the crowd responds as part of the show.',
    coverImage: '/images/event-special.jpg',
    gallery: [
      '/images/event-special.jpg',
      '/images/stage-wings-wide.jpg',
      '/images/event-cultural.jpg',
      '/images/journal-reel.jpg',
      '/images/event-weddings.jpg',
      '/images/journal-backstage.jpg',
    ],
    client: 'Customized Live Experiences',
    location: 'Kolhapur, Maharashtra',
    year: '2016–Present',
  },
];
