import video2 from '../assets/2.mp4';
import videoSnaptik from '../assets/snaptik.vn_7717632272425585951.mp4';
import videoHi from '../assets/vid2=hi.mp4';

export interface MarqueeVideoItem {
  id: string;
  posterUrl?: string;
  mp4Url: string;
  webmUrl?: string;
  videoIds: [string, string];
}

export interface WorkVideoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  posterUrl?: string;
  mp4Url: string;
  webmUrl?: string;
  youtubeEmbedUrl?: string;
}

export const WORK_UI_LABELS = {
  watchButtonLabel: '▶ Watch Video',
  closeButtonLabel: 'Close ✕',
};

export const MARQUEE_VIDEOS: MarqueeVideoItem[] = [
  {
    id: 'marquee-video-1',
    mp4Url: video2,
    videoIds: ['marquee-video-1a', 'marquee-video-1b'],
  },
  {
    id: 'marquee-video-2',
    mp4Url: videoSnaptik,
    videoIds: ['marquee-video-2a', 'marquee-video-2b'],
  },
  {
    id: 'marquee-video-3',
    mp4Url: videoHi,
    videoIds: ['marquee-video-3a', 'marquee-video-3b'],
  },
];

export const MY_WORK_PROJECTS: WorkVideoProject[] = [
  {
    id: 'project-01',
    number: '[01]',
    title: 'moc029 - Project 01 Title',
    category: 'moc030 - Category 01',
    mp4Url: video2,
  },
  {
    id: 'project-02',
    number: '[02]',
    title: 'moc033 - Project 02 Title',
    category: 'moc034 - Category 02',
    mp4Url: videoSnaptik,
  },
  {
    id: 'project-03',
    number: '[03]',
    title: 'moc037 - Project 03 Title',
    category: 'moc038 - Category 03',
    mp4Url: videoHi,
  },
  {
    id: 'project-04',
    number: '[04]',
    title: 'moc041 - Project 04 Title',
    category: 'moc042 - Category 04',
    mp4Url: video2,
  },
];