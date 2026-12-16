export interface WorkVideoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  posterUrl?: string;
  mp4Url?: string;
  webmUrl?: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  isVertical?: boolean;
}

export const WORK_UI_LABELS = {
  watchButtonLabel: '▶ Watch Video',
  closeButtonLabel: 'Close ✕',
};

function parseYoutubeShort(url: string) {
  const match = url.match(
    /(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  const videoId = match ? match[1] : '';
  const isVertical = url.includes('/shorts/');

  return {
    youtubeUrl: url,
    youtubeEmbedUrl: videoId
      ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`
      : undefined,
    posterUrl: videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : undefined,
    isVertical,
  };
}

export const MY_WORK_PROJECTS: WorkVideoProject[] = [
  {
    id: 'project-01',
    number: '[01]',
    title: 'Comment-Reply UGC Story Ad',
    category: 'UGC & Hook Testing',
    ...parseYoutubeShort('https://youtube.com/shorts/16PwFM8MF0Q'),
  },
  {
    id: 'project-02',
    number: '[02]',
    title: 'Yoga Leggings Fit & Offer Creative',
    category: 'Meta Ads • Activewear',
    ...parseYoutubeShort('https://youtube.com/shorts/Yma_s-Cvsog'),
  },
  {
    id: 'project-03',
    number: '[03]',
    title: 'Seamless Scrunch Shorts Demo',
    category: 'AI Creative Production',
    ...parseYoutubeShort('https://youtube.com/shorts/F0GdpuQepG4'),
  },
  {
    id: 'project-04',
    number: '[04]',
    title: 'Activewear Stretch & Fabric Showcase',
    category: 'E-commerce Video Ad',
    ...parseYoutubeShort('https://youtube.com/shorts/vC2O2hupiqI'),
  },
];
