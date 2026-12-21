export type ReelCategory = 'On Stage' | 'Behind the Stage' | 'Weddings' | 'Events';
export type ReelSourceType = 'mp4' | 'instagram' | 'youtube';

export interface ReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: ReelCategory;
  badgeColor: string;
  duration: string;
  /** 'mp4' for local/direct video, 'instagram' for IG Reel URL, 'youtube' for YT Shorts/video URL */
  sourceType: ReelSourceType;
  /** Direct .mp4 path/URL OR full Instagram Reel / YouTube Shorts URL */
  videoUrl: string;
  /** Poster / cover image displayed before playback */
  posterImage: string;
  /** Optional link to the original post */
  externalUrl?: string;
}

export const REELS: ReelItem[] = [
  {
    id: 'reel-DfHsU4nzLvx',
    title: 'Stage Reel 01',
    subtitle: 'Watch on Instagram',
    category: 'On Stage',
    badgeColor: '#601d39',
    duration: 'Reel',
    sourceType: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DfHsU4nzLvx/',
    posterImage: '/images/event-weddings.jpg',
    externalUrl: 'https://www.instagram.com/reel/DfHsU4nzLvx/',
  },
  {
    id: 'reel-DeTVnfuJTwk',
    title: 'Stage Reel 02',
    subtitle: 'Watch on Instagram',
    category: 'Weddings',
    badgeColor: '#3a4f30',
    duration: 'Reel',
    sourceType: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DeTVnfuJTwk/',
    posterImage: '/images/event-engagements.jpg',
    externalUrl: 'https://www.instagram.com/reel/DeTVnfuJTwk/',
  },
  {
    id: 'reel-DeZLuiDpMT3',
    title: 'Stage Reel 03',
    subtitle: 'Watch on Instagram',
    category: 'Events',
    badgeColor: '#162fb0',
    duration: 'Reel',
    sourceType: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DeZLuiDpMT3/',
    posterImage: '/images/event-cultural.jpg',
    externalUrl: 'https://www.instagram.com/reel/DeZLuiDpMT3/',
  },
  {
    id: 'reel-DcvyJ7pGlID',
    title: 'Stage Reel 04',
    subtitle: 'Watch on Instagram',
    category: 'Behind the Stage',
    badgeColor: '#a83a17',
    duration: 'Reel',
    sourceType: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/DcvyJ7pGlID/',
    posterImage: '/images/journal-backstage.jpg',
    externalUrl: 'https://www.instagram.com/reel/DcvyJ7pGlID/',
  },
  {
    id: 'reel-Dcvtw2btpCh',
    title: 'Stage Reel 05',
    subtitle: 'Watch on Instagram',
    category: 'On Stage',
    badgeColor: '#601d39',
    duration: 'Reel',
    sourceType: 'instagram',
    videoUrl: 'https://www.instagram.com/reel/Dcvtw2btpCh/',
    posterImage: '/images/event-special.jpg',
    externalUrl: 'https://www.instagram.com/reel/Dcvtw2btpCh/',
  },
];

/** Converts Instagram Reel or YouTube Shorts URLs to embeddable iframe URLs */
export function getReelEmbedUrl(item: ReelItem): string {
  if (item.sourceType === 'instagram') {
    const clean = item.videoUrl.split('?')[0].replace(/\/$/, '');
    return `${clean}/embed/`;
  }
  if (item.sourceType === 'youtube') {
    const shortMatch = item.videoUrl.match(/youtu\.be\/([^?&]+)/);
    const shortsMatch = item.videoUrl.match(/youtube\.com\/shorts\/([^?&]+)/);
    const watchMatch = item.videoUrl.match(/[?&]v=([^&]+)/);
    const id = shortMatch?.[1] || shortsMatch?.[1] || watchMatch?.[1] || '';
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : item.videoUrl;
  }
  return item.videoUrl;
}
