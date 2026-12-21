export type BlogCategory = 'On Stage' | 'Behind the Stage' | 'Personality' | 'Event Memories';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  badgeColor: string;
  image: string;
  mustRead: boolean;
  date: string;
  readTime: string;
  author: string;
  headings: string[];
  subheadings: string[];
  paragraphs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'OXThbr6D4',
    slug: 'the-reel-identity',
    title: 'The Reel Identity: Making Viewers Wish They Were There',
    description:
      'How live hosting translates into unforgettable visual stories through Hook → Personality → Crowd → Energy → Moment.',
    category: 'On Stage',
    badgeColor: '#601d39',
    image: '/images/journal-reel.jpg',
    mustRead: true,
    date: 'Brand Profile',
    readTime: '3 min read',
    author: 'Aishwarya Powar',
    headings: ['HOOK → PERSONALITY → CROWD → ENERGY → MOMENT'],
    subheadings: [
      'Stage Entrances & Crowd Reactions',
      'Microphone Close-Ups & Spontaneous Moments',
      'Dramatic Lighting & Final Applause',
    ],
    paragraphs: [
      'The goal of every highlight reel is simple: make viewers feel, “I wish I was at that event.”',
      'Strong visual moments begin with stage entrances, crowd reactions, and microphone close-ups that capture authentic energy rather than stiff announcements.',
      'Laughter, spontaneous interaction, dance moments, and audience participation reveal the two-way connection that turns a gathering into a memory.',
      'Paired with dramatic lighting, outfit reveals, backstage preparation, and final applause, every reel tells a complete live story.',
    ],
  },
  {
    id: 'Vx1o6TDiU',
    slug: 'energy-of-the-room',
    title: 'More Than Speaking on Stage: Creating the Energy of the Room',
    description:
      'Moving from “I host events” to “People remember the energy I bring to events” through genuine connection.',
    category: 'Personality',
    badgeColor: '#3a4f30',
    image: '/images/event-cultural.jpg',
    mustRead: false,
    date: 'Brand Essence',
    readTime: '3 min read',
    author: 'Aishwarya Powar',
    headings: ['Energy, Presence, Connection, Spontaneity, Personality'],
    subheadings: ['Two-Way Stage Communication', 'Humour & Approachability'],
    paragraphs: [
      'Great hosting is never one-way communication. It blends high-energy stage presence with confidence, timing, and composure in live environments.',
      'Connection happens when an audience responds naturally to humour, enthusiasm, and an approachable stage persona.',
      'Spontaneity keeps live events human — natural reactions to changing situations make moments feel real and memorable.',
      'She isn’t simply part of the event. She helps create the moment people remember.',
    ],
  },
  {
    id: 'jxoU6epQP',
    slug: 'behind-the-stage',
    title: 'Behind the Stage: Preparation Before the Lights Come Alive',
    description:
      'Getting ready, venue arrival, mic checks, and the calm backstage moments before stepping into the spotlight.',
    category: 'Behind the Stage',
    badgeColor: '#a83a17',
    image: '/images/journal-backstage.jpg',
    mustRead: false,
    date: 'Content Pillar',
    readTime: '2 min read',
    author: 'Aishwarya Powar',
    headings: ['01 The Lights Are Off. 02 The Stage Comes Alive.'],
    subheadings: ['Venue Arrival & Mic Checks', 'Ready for the Entrance'],
    paragraphs: [
      'Every live experience begins long before the crowd hears the first welcome. Getting ready, arriving at the venue, and completing mic checks set the tone for the entire evening.',
      'Backstage moments reveal the human side of anchoring — blending calm focus with anticipation.',
      'When the cue lands and Aishwarya enters, all that preparation turns into effortless presence and energy.',
    ],
  },
  {
    id: 'DiQYr3kJH',
    slug: 'portfolio-story-arc',
    title: 'The Portfolio Story: From Stage Entrance to The Next Stage',
    description:
      'Eight chapters that define the live event experience: lights off, stage alive, crowd responds, and lasting memories.',
    category: 'Event Memories',
    badgeColor: '#162fb0',
    image: '/images/stage-wings-wide.jpg',
    mustRead: false,
    date: 'Story Arc',
    readTime: '2 min read',
    author: 'Aishwarya Powar',
    headings: ['Eight Chapters of Every Live Experience'],
    subheadings: ['500+ Events. 6+ Years.', 'The Next Stage'],
    paragraphs: [
      '01 The lights are off. 02 The stage comes alive. 03 Aishwarya enters. 04 The crowd responds.',
      '05 500+ events. 6+ years. 06 The memories. 07 The showreel. 08 The next stage.',
      'Every wedding, engagement, cultural program, social gathering, and special event adds a new chapter built on energy, connection, and presence.',
    ],
  },
];
