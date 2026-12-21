export const SITE = {
  brandName: 'Aishwarya Powar',
  photographerName: 'Aishwarya Powar',
  heroName: 'Aishwarya',
  role: 'Event Anchor • Host',
  location: 'Kolhapur, Maharashtra, India',
  copyright: '© Aishwarya Powar',
  footerCredit: '© 2026 Aishwarya Powar • Kolhapur, Maharashtra, India',
  footerDescription:
    'Event anchor and host from Kolhapur with 6+ years of experience and 500+ events hosted, known publicly for an energetic, engaging and audience-focused approach to live events.',
  responseTime: 'Kolhapur, Maharashtra, India',
};

export const HERO_ASSETS = {
  sky: '/images/pMd4SDTzuamCixIwDM3a5RZA2Oo.jpeg',
  cloud: '/images/X4gSdanUUyEPGHq2JTLqcfnxhoQ.png',
  head: '/images/hero-aishwarya.png',
};

export const WREATH_IMAGES = [
  '/images/event-weddings.jpg',
  '/images/event-engagements.jpg',
  '/images/event-cultural.jpg',
  '/images/event-special.jpg',
  '/images/journal-reel.jpg',
];

export const INTRO_IMAGES = [
  { src: '/images/event-weddings.jpg', alt: 'Wedding reception stage lighting' },
  { src: '/images/event-engagements.jpg', alt: 'Intimate engagement venue setup' },
  { src: '/images/journal-reel.jpg', alt: 'Wireless microphone under warm spotlights' },
  { src: '/images/journal-backstage.jpg', alt: 'Backstage cue cards and ear-piece monitor' },
  { src: '/images/event-cultural.jpg', alt: 'Cultural festival stage energy' },
  { src: '/images/stage-wings-wide.jpg', alt: 'View from backstage wings onto lit live stage' },
];

export const AUDIENCE_THEMES = [
  'Energetic',
  'Humorous',
  'Enthusiastic',
  'Versatile',
  'Stage Presence',
  'Good Voice',
  'Positive',
  'Presence of Mind',
  'Audience-Friendly',
];

export const SERVICES_INCLUDED = [
  'High-Energy Audience Interaction',
  'Confidence, Timing & Live Composure',
  'Humour, Warmth & Spontaneous Hosting',
];

export const SERVICES = [
  {
    title: 'Weddings & Engagements',
    description:
      'Celebrations where audience interaction, humour, personality, and controlled energy are central.',
    image: '/images/event-weddings.jpg',
    alt: 'Wedding and engagement stage lighting',
  },
  {
    title: 'Cultural & Community',
    description:
      'Public reviews highlight cultural activities, social events, and community get-togethers hosted with warmth.',
    image: '/images/event-cultural.jpg',
    alt: 'Cultural festival and community event stage',
  },
  {
    title: 'Special Events',
    description:
      'Large gatherings and customized live event experiences built to keep the crowd part of the show.',
    image: '/images/event-special.jpg',
    alt: 'Special live event auditorium stage',
  },
];

export const BENEFIT_CARDS = {
  lensImage: '/images/bento-microphone.jpg',
  editingImages: [
    '/images/feP2ZZQx9vG9ajMRPfeb0N3UDk.jpg',
    '/images/3WwYqzhCzeuAA0tSlhUw9w1oc.jpeg',
  ],
  handsImage1: '/images/OIzB8fQXyXz8OotmDRN02uCnHA.png',
  handsImage2: '/images/ZtA4VF8S7kOqVsdUxpXeP6f0d6A.png',
  storytellingImage: '/images/ayArigtJs7wxBDIWCtTdvtdTJQ.png',
  retentionAvatars: [
    '/images/event-weddings.jpg',
    '/images/event-engagements.jpg',
    '/images/event-cultural.jpg',
    '/images/event-special.jpg',
  ],
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

/* Public review themes from Justdial (4.8 rating across 35 ratings) — no fabricated quotes */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Energetic — recurring public review theme reflecting lively, fast-moving stage presence that keeps audiences engaged.',
    name: 'Energy',
    role: 'Public Review Theme',
  },
  {
    quote:
      'Humorous — audiences consistently note spontaneous humour and playful moments that bring warmth to live celebrations.',
    name: 'Humour',
    role: 'Public Review Theme',
  },
  {
    quote:
      'Enthusiastic & Positive — warm, approachable stage energy rather than rigid, overly formal announcements.',
    name: 'Enthusiasm',
    role: 'Public Review Theme',
  },
  {
    quote:
      'Versatile — comfortable across weddings, engagements, cultural programs, community gatherings, and special events.',
    name: 'Versatility',
    role: 'Public Review Theme',
  },
  {
    quote:
      'Stage Presence & Good Voice — clear, confident command that holds attention from stage entrance to final applause.',
    name: 'Stage Presence',
    role: 'Public Review Theme',
  },
  {
    quote:
      'Presence of Mind & Audience-Friendly — natural reactions to changing live situations while keeping the crowd involved.',
    name: 'Spontaneity',
    role: 'Public Review Theme',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What types of events does Aishwarya Powar host?',
    answer:
      'Public listings and reviews reference weddings, engagements, cultural events, social and community get-togethers, and customized special events.',
  },
  {
    question: 'Where is Aishwarya Powar based?',
    answer:
      'Based in Kolhapur, Maharashtra, India, and actively associated with the Kolhapur live event ecosystem. Reach out through the contact form for availability.',
  },
  {
    question: 'How much hosting experience does she have?',
    answer:
      'Public LinkedIn profile information states 6+ years of experience and 500+ events hosted, while the public Justdial listing shows an establishment year of 2016.',
  },
  {
    question: 'What is her public rating?',
    answer:
      'The public Justdial business listing displays a 4.8 rating based on 35 ratings alongside 103 photos. Figures may change as new reviews are posted.',
  },
  {
    question: 'What makes her hosting style stand out?',
    answer:
      'Two-way audience interaction, natural spontaneity, humour, composure under live conditions, and an approachable energy where the crowd becomes part of the show.',
  },
];

export const FAQ_VIDEO = '/videos/bgkWXKVRlcwNNjlEWNOmQqschAM.mp4';

export const CTA_IMAGES = [
  '/images/event-weddings.jpg',
  '/images/journal-reel.jpg',
  '/images/event-cultural.jpg',
];

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/anchoraishwarya_' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aishwarya-powar-020857326' },
];

export const FOOTER_PAGES = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/portfolio' },
  { label: 'Journal', to: '/blog' },
  { label: 'About', to: '/about' },
];

export const FOOTER_INFO = [
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms', to: '/terms-and-conditions' },
];

export const ABOUT_IMAGES = {
  portrait: '/images/hero-aishwarya.png',
  secondary: '/images/stage-wings-wide.jpg',
};

/* Section 07 — Social Personality from Brand Profile */
export const ABOUT_GEAR = [
  {
    name: 'High Energy',
    description: 'Fast-moving, expressive, and visually dynamic stage presence',
  },
  {
    name: 'Warm',
    description: 'Approachable and human rather than overly formal or corporate',
  },
  {
    name: 'Confident',
    description: 'Comfortable owning the spotlight, timing, and live room energy',
  },
  {
    name: 'Playful',
    description: 'Natural humour and spontaneous reactions in changing moments',
  },
  {
    name: 'Elegant',
    description: 'Poised and refined for weddings, engagements, and premium celebrations',
  },
  {
    name: 'Authentic',
    description: 'A real personality that feels the same off stage as in front of a crowd',
  },
];

export const CONTACT_IMAGE = '/images/event-engagements.jpg';

export const NOT_FOUND_IMAGE = '/images/stage-wings-wide.jpg';
