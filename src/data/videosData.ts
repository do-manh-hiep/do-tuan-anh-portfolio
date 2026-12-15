export interface MarqueeVideoItem {
  id: string;
  posterUrl: string;
  mp4Url: string;
  webmUrl: string;
  videoIds: [string, string];
}

export interface WorkVideoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  posterUrl: string;
  mp4Url: string;
  webmUrl: string;
  youtubeEmbedUrl: string;
}

export const WORK_UI_LABELS = {
  watchButtonLabel: '▶ Watch Video',
  closeButtonLabel: 'Close ✕',
};

export const MARQUEE_VIDEOS: MarqueeVideoItem[] = [
  {
    id: 'marquee-video-1',
    posterUrl: '/videos/moc021-marquee-01-poster.jpg',
    mp4Url: '/videos/moc022-marquee-01.mp4',
    webmUrl: '',
    videoIds: ['marquee-video-1a', 'marquee-video-1b'],
  },
  {
    id: 'marquee-video-2',
    posterUrl: '/videos/moc023-marquee-02-poster.jpg',
    mp4Url: '/videos/moc024-marquee-02.mp4',
    webmUrl: '',
    videoIds: ['marquee-video-2a', 'marquee-video-2b'],
  },
  {
    id: 'marquee-video-3',
    posterUrl: '/videos/moc025-marquee-03-poster.jpg',
    mp4Url: '/videos/moc026-marquee-03.mp4',
    webmUrl: '',
    videoIds: ['marquee-video-3a', 'marquee-video-3b'],
  },
  {
    id: 'marquee-video-4',
    posterUrl: '/videos/moc027-marquee-04-poster.jpg',
    mp4Url: '/videos/moc028-marquee-04.mp4',
    webmUrl: '',
    videoIds: ['marquee-video-4a', 'marquee-video-4b'],
  },
];

export const MY_WORK_PROJECTS: WorkVideoProject[] = [
  {
    id: 'project-01',
    number: '[01]',
    title: 'moc029 - Project 01 Title',
    category: 'moc030 - Category 01',
    posterUrl: '/videos/moc031-work-01-poster.jpg',
    mp4Url: '/videos/moc032-work-01.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
  {
    id: 'project-02',
    number: '[02]',
    title: 'moc033 - Project 02 Title',
    category: 'moc034 - Category 02',
    posterUrl: '/videos/moc035-work-02-poster.jpg',
    mp4Url: '/videos/moc036-work-02.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
  {
    id: 'project-03',
    number: '[03]',
    title: 'moc037 - Project 03 Title',
    category: 'moc038 - Category 03',
    posterUrl: '/videos/moc039-work-03-poster.jpg',
    mp4Url: '/videos/moc040-work-03.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
  {
    id: 'project-04',
    number: '[04]',
    title: 'moc041 - Project 04 Title',
    category: 'moc042 - Category 04',
    posterUrl: '/videos/moc043-work-04-poster.jpg',
    mp4Url: '/videos/moc044-work-04.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
  {
    id: 'project-05',
    number: '[05]',
    title: 'moc045 - Project 05 Title',
    category: 'moc046 - Category 05',
    posterUrl: '/videos/moc047-work-05-poster.jpg',
    mp4Url: '/videos/moc048-work-05.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
  {
    id: 'project-06',
    number: '[06]',
    title: 'moc049 - Project 06 Title',
    category: 'moc050 - Category 06',
    posterUrl: '/videos/moc051-work-06-poster.jpg',
    mp4Url: '/videos/moc052-work-06.mp4',
    webmUrl: '',
    youtubeEmbedUrl: '',
  },
];
